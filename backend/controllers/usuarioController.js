    import pool from "../config/db.js";
    import bcrypt from "bcrypt";

    // Registrar usuario
    export const registerUsuario = async (req, res, next) => {
    try {
        const { nombre, email, password } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        const result = await pool.query(
        "INSERT INTO usuarios (nombre, email, password) VALUES ($1, $2, $3) RETURNING id, nombre, email",
        [nombre, email, hashedPassword]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        next(error);
    }
    };

    // Obtener todos los usuarios
    export const getUsuarios = async (req, res, next) => {
    try {
        const result = await pool.query("SELECT id, nombre, email FROM usuarios");
        res.json(result.rows);
    } catch (error) {
        next(error);
    }
    };
