const pool = require("../config/db");

const obtenerCategorias = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM categorias ORDER BY id_categoria ASC`
    );

    res.status(200).json(result.rows);
  } catch (error) {
    console.error("Error al obtener categorías:", error.message);
    res.status(500).json({ error: "Error al obtener categorías" });
  }
};

const crearCategoria = async (req, res) => {
  try {
    const { nombre, descripcion } = req.body;

    const result = await pool.query(
      `
      INSERT INTO categorias (nombre, descripcion)
      VALUES ($1, $2)
      RETURNING *
      `,
      [nombre, descripcion]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Error al crear categoría:", error.message);
    res.status(500).json({ error: "Error al crear categoría" });
  }
};

module.exports = {
  obtenerCategorias,
  crearCategoria,
};