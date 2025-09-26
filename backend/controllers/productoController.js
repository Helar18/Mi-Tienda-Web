    import pool from "../config/db.js";

    // Obtener todos los productos
    export const getProductos = async (req, res, next) => {
    try {
        const result = await pool.query("SELECT * FROM productos ORDER BY id ASC");
        res.json(result.rows);
    } catch (error) {
        next(error);
    }
    };

    // Obtener un producto por id
    export const getProductoById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const result = await pool.query("SELECT * FROM productos WHERE id = $1", [
        id,
        ]);
        if (result.rows.length === 0) {
        return res.status(404).json({ message: "Producto no encontrado" });
        }
        res.json(result.rows[0]);
    } catch (error) {
        next(error);
    }
    };
