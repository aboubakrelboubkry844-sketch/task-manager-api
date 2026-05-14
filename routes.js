const express = require("express");
const router = express.Router();
const db = require("./db");

router.get("/", async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM tasks");
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM tasks WHERE id = ?", [req.params.id]);
        if (rows.length === 0) return res.status(404).send("Task not found");
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post("/", async (req, res) => {
    const { title, description } = req.body;
    try {
        await db.query("INSERT INTO tasks(title, description) VALUES(?, ?)", [title, description]);
        res.status(201).send("Task Added");
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.patch("/:id", async (req, res) => {
    const { title, description, completed } = req.body;
    try {
        await db.query(
            "UPDATE tasks SET title = ?, description = ?, completed = ? WHERE id = ?",
            [title, description, completed, req.params.id]
        );
        res.send("Task Updated");
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        await db.query("DELETE FROM tasks WHERE id = ?", [req.params.id]);
        res.send("Task Deleted");
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;