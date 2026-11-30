
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect((err) => {
    if (err) {
        console.error("MySQL connection failed:", err.message);
        return;
    }

    console.log("Connected to MySQL");
});

// Get all notes
app.get("/api/notes", (req, res) => {
    db.query("SELECT * FROM notes ORDER BY id DESC", (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// Create a note
app.post("/api/notes", (req, res) => {
    const { title, content } = req.body;

    if (!title || !content) {
        return res.status(400).json({ error: "Title and content are required" });
    }

    db.query(
        "INSERT INTO notes (title, content) VALUES (?, ?)",
        [title, content],
        (err, result) => {
            if (err) return res.status(500).json({ error: err.message });

            res.status(201).json({
                message: "Note created",
                id: result.insertId
            });
        }
    );
});
// Delete a note
app.delete("/api/notes/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: "Invalid note ID"
        });
    }

    db.query(
        "DELETE FROM notes WHERE id = ?",
        [id],
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    error: "Failed to delete note"
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    error: "Note not found"
                });
            }

            res.status(200).json({
                message: "Note deleted successfully",
                id
            });
        }
    );
});

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});
// Testing our pull request CI workflow