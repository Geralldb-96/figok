const pool = require("../config/db");

const obtenerProductos = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        p.id_producto,
        p.nombre,
        p.descripcion,
        p.precio,
        p.stock,
        p.marca,
        p.imagen_url,
        p.estado,
        p.fecha_creacion,
        p.id_categoria,
        c.nombre AS categoria
      FROM productos p
      INNER JOIN categorias c 
        ON p.id_categoria = c.id_categoria
      ORDER BY p.id_producto ASC
    `);

    res.status(200).json(result.rows);
  } catch (error) {
    console.error("Error al obtener productos:", error.message);
    res.status(500).json({ error: "Error al obtener productos" });
  }
};

const obtenerProductoPorId = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `
      SELECT 
        p.id_producto,
        p.nombre,
        p.descripcion,
        p.precio,
        p.stock,
        p.marca,
        p.imagen_url,
        p.estado,
        p.fecha_creacion,
        p.id_categoria,
        c.nombre AS categoria
      FROM productos p
      INNER JOIN categorias c 
        ON p.id_categoria = c.id_categoria
      WHERE p.id_producto = $1
      `,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error("Error al obtener producto por ID:", error.message);
    res.status(500).json({ error: "Error al obtener producto por ID" });
  }
};

const crearProducto = async (req, res) => {
  try {
    const {
      nombre,
      descripcion,
      precio,
      stock,
      marca,
      imagen_url,
      id_categoria,
    } = req.body;

    const result = await pool.query(
      `
      INSERT INTO productos
      (nombre, descripcion, precio, stock, marca, imagen_url, id_categoria)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
      `,
      [nombre, descripcion, precio, stock, marca, imagen_url, id_categoria]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Error al crear producto:", error.message);
    res.status(500).json({ error: "Error al crear producto" });
  }
};

const actualizarProducto = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      nombre,
      descripcion,
      precio,
      stock,
      marca,
      imagen_url,
      id_categoria,
      estado,
    } = req.body;

    const result = await pool.query(
      `
      UPDATE productos
      SET nombre = $1,
          descripcion = $2,
          precio = $3,
          stock = $4,
          marca = $5,
          imagen_url = $6,
          id_categoria = $7,
          estado = $8
      WHERE id_producto = $9
      RETURNING *
      `,
      [nombre, descripcion, precio, stock, marca, imagen_url, id_categoria, estado, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error("Error al actualizar producto:", error.message);
    res.status(500).json({ error: "Error al actualizar producto" });
  }
};

const eliminarProducto = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `DELETE FROM productos WHERE id_producto = $1 RETURNING *`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    res.status(200).json({ mensaje: "Producto eliminado correctamente" });
  } catch (error) {
    console.error("Error al eliminar producto:", error.message);
    res.status(500).json({ error: "Error al eliminar producto" });
  }
};

module.exports = {
  obtenerProductos,
  obtenerProductoPorId,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
};