    import pg from "pg";
    import dotenv from "dotenv";

    dotenv.config();

    const { Pool } = pg;

    const pool = new Pool({
    host: process.env.DB_HOST,      // 52.203.132.172 o localhost si la app corre en EC2
    user: process.env.DB_USER,      // helar
    password: process.env.DB_PASSWORD, // Helar@123
    database: process.env.DB_NAME,  // mi_tienda
    port: process.env.DB_PORT || 5432,
    });

    pool.on("connect", () => {
    console.log("Conectado a PostgreSQL ✅");
    });

    export default pool;
