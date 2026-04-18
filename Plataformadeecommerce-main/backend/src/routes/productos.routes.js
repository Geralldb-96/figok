const express = require("express");
const router = express.Router();
const pool = require("../config/db");

// GET productos
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM productos");
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener productos" });
  }
});

// POST producto
router.post("/", async (req, res) => {
  try {
    const { nombre, precio } = req.body;

    const result = await pool.query(
      "INSERT INTO productos (nombre, precio) VALUES ($1, $2) RETURNING *",
      [nombre, precio]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al crear producto" });
  }
});

module.exports = router;