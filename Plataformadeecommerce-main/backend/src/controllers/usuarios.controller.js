const pool = require("../config/db");

const obtenerUsuarios = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        id_usuario,
        nombre,
        apellido,
        correo,
        telefono,
        direccion,
        rol,
        fecha_creacion
      FROM usuarios
      ORDER BY id_usuario ASC
    `);

    res.status(200).json(result.rows);
  } catch (error) {
    console.error("Error al obtener usuarios:", error.message);
    res.status(500).json({ error: "Error al obtener usuarios" });
  }
};

const crearUsuario = async (req, res) => {
  try {
    const {
      nombre,
      apellido,
      correo,
      contrasena,
      telefono,
      direccion,
      rol,
    } = req.body;

    const result = await pool.query(
      `
      INSERT INTO usuarios
      (nombre, apellido, correo, contrasena, telefono, direccion, rol)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING id_usuario, nombre, apellido, correo, telefono, direccion, rol, fecha_creacion
      `,
      [nombre, apellido, correo, contrasena, telefono, direccion, rol]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Error al crear usuario:", error.message);
    res.status(500).json({ error: "Error al crear usuario" });
  }
};

module.exports = {
  obtenerUsuarios,
  crearUsuario,
};