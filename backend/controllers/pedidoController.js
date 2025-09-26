    import pool from "../config/db.js";

    // Crear un pedido
    export const createPedido = async (req, res, next) => {
    const client = await pool.connect();
    try {
        const { usuario_id, productos } = req.body; 
        // productos: [{ id, cantidad }]

        await client.query("BEGIN");

        // Calcular total
        let total = 0;
        for (const p of productos) {
        const result = await client.query(
            "SELECT precio, stock FROM productos WHERE id = $1",
            [p.id]
        );

        if (result.rows.length === 0) {
            throw new Error(`Producto con id ${p.id} no existe`);
        }

        const { precio, stock } = result.rows[0];
        if (stock < p.cantidad) {
            throw new Error(`Stock insuficiente para producto ${p.id}`);
        }

        total += precio * p.cantidad;

        // Reducir stock
        await client.query("UPDATE productos SET stock = stock - $1 WHERE id = $2", [
            p.cantidad,
            p.id,
        ]);
        }

        // Insertar pedido
        const pedido = await client.query(
        "INSERT INTO pedidos (usuario_id, total) VALUES ($1, $2) RETURNING id",
        [usuario_id || null, total]
        );
        const pedidoId = pedido.rows[0].id;

        // Insertar detalle pedido
        for (const p of productos) {
        const result = await client.query("SELECT precio FROM productos WHERE id = $1", [
            p.id,
        ]);
        const precio = result.rows[0].precio;
        const subtotal = precio * p.cantidad;

        await client.query(
            "INSERT INTO detalle_pedido (pedido_id, producto_id, cantidad, subtotal) VALUES ($1, $2, $3, $4)",
            [pedidoId, p.id, p.cantidad, subtotal]
        );
        }

        await client.query("COMMIT");
        res.status(201).json({ message: "Pedido creado", pedidoId, total });
    } catch (error) {
        await client.query("ROLLBACK");
        next(error);
    } finally {
        client.release();
    }
    };

    // Obtener todos los pedidos
    export const getPedidos = async (req, res, next) => {
    try {
        const result = await pool.query("SELECT * FROM pedidos ORDER BY fecha DESC");
        res.json(result.rows);
    } catch (error) {
        next(error);
    }
    };

    // Obtener detalle de un pedido
    export const getPedidoById = async (req, res, next) => {
    try {
        const { id } = req.params;

        const pedido = await pool.query("SELECT * FROM pedidos WHERE id = $1", [id]);
        if (pedido.rows.length === 0) {
        return res.status(404).json({ message: "Pedido no encontrado" });
        }

        const detalles = await pool.query(
        `SELECT d.*, p.nombre, p.precio 
        FROM detalle_pedido d
        JOIN productos p ON d.producto_id = p.id
        WHERE d.pedido_id = $1`,
        [id]
        );

        res.json({
        pedido: pedido.rows[0],
        detalles: detalles.rows,
        });
    } catch (error) {
        next(error);
    }
    };
