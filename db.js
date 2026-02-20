import mysql from 'mysql2/promise';
import 'dotenv/config';

// Creamos el pool de conexiones
export const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: 3306, // Puerto estándar de MySQL
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Prueba rápida de conexión al iniciar
pool.getConnection()
    .then(connection => {
        console.log("✅ Conexión a MySQL exitosa (movies_db)");
        connection.release();
    })
    .catch(err => {
        console.error("❌ Error conectando a la base de datos:", err.message);
    });