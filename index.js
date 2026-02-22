import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { pool } from './db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());


app.get("/", (req, res) => {
    res.json({ message: "Servidor funcionando correctamente 🚀" });
});

app.get("/movie", async (req, res) => {
    try {
        const [rows] = await pool.query("SELECT * FROM movies");
        res.json(rows);
    } catch (error) {
        console.error("Error en GET /movie:", error);
        res.status(500).json({ error: "Houston, tenemos un problema 👿", details: error.message });
    }
});

app.post("/movies", async (req, res) => {
    const { title, year, genre } = req.body;

    if (!title || !year || !genre) {
        return res.status(400).json({ msg: "Faltan campos: title, year o genre" });
    }

    try {
        const query = "INSERT INTO movies (title, year, genre) VALUES (?, ?, ?)";
        const [result] = await pool.query(query, [title, year, genre]);

        res.status(201).json({ 
            msg: "Película creada con éxito",
            id: result.insertId 
        });
    } catch (error) {
        console.error("Error en POST /movies:", error);
        res.status(500).json({ msg: "Falló la inserción", error: error.message });
    }
});

app.delete("/movies/:id", async (req, res) => {
    const { id } = req.params;

    try {
        const query = "DELETE FROM movies WHERE id = ?";
        const [result] = await pool.query(query, [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ msg: "Película no encontrada" });
        }

        res.json({ msg: "Película eliminada con éxito" });
    } catch (error) {
        console.error("Error en DELETE /movies/:id:", error);
        res.status(500).json({ msg: "Falló la eliminación", error: error.message });
    }
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});