    import express from "express";
    import cors from "cors";
    import dotenv from "dotenv";
    import path from "path";
    import { fileURLToPath } from "url";

    import productoRoutes from "./routes/productoRoutes.js";
    import pedidoRoutes from "./routes/pedidoRoutes.js";
    import usuarioRoutes from "./routes/usuarioRoutes.js";
    import errorHandler from "./middleware/errorHandler.js";
    import pool from "./config/db.js";

    dotenv.config();

    const app = express();
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);

    // Middlewares
    app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5174",
    credentials: true
    }));
    app.use(express.json());

    // Carpeta pública para imágenes
    app.use("/images", express.static(path.join(__dirname, "public/images")));

    // Rutas principales
    app.use("/api/productos", productoRoutes);
    app.use("/api/pedidos", pedidoRoutes);
    app.use("/api/usuarios", usuarioRoutes);

    // Ruta de prueba para verificar conexión a la BD
    app.get("/api/ping", async (req, res) => {
    try {
        const result = await pool.query("SELECT NOW()");
        res.json({ status: "ok", time: result.rows[0].now });
    } catch (err) {
        console.error("Error al consultar la BD:", err.message);
        res.status(500).json({ status: "error", message: err.message });
    }
    });

    // Middleware de errores
    app.use(errorHandler);

    // Servidor
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, async () => {
    try {
        const result = await pool.query("SELECT NOW()");
        console.log(`Conectado a PostgreSQL ✅ Hora del servidor: ${result.rows[0].now}`);
    } catch (err) {
        console.error("Error conectando a la BD ❌", err.message);
    }
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
