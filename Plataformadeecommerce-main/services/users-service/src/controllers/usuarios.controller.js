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

const loginUsuario = async (req, res) => {
  try {
    const { correo, contrasena } = req.body;

    const result = await pool.query(
      `
      SELECT 
        id_usuario,
        nombre,
        apellido,
        correo,
        contrasena,
        telefono,
        direccion,
        rol,
        fecha_creacion
      FROM usuarios
      WHERE correo = $1
      `,
      [correo]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    const usuario = result.rows[0];

    if (usuario.contrasena !== contrasena) {
      return res.status(401).json({ error: "Contraseña incorrecta" });
    }

    return res.status(200).json({
      mensaje: "Login exitoso",
      usuario: {
        id_usuario: usuario.id_usuario,
        nombre: usuario.nombre,
        apellido: usuario.apellido,
        correo: usuario.correo,
        telefono: usuario.telefono,
        direccion: usuario.direccion,
        rol: usuario.rol,
        fecha_creacion: usuario.fecha_creacion,
      },
    });
  } catch (error) {
    console.error("Error en login:", error.message);
    return res.status(500).json({ error: "Error en login" });
  }
};

const obtenerUsuarioPorId = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `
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
      WHERE id_usuario = $1
      `,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error("Error al obtener usuario por ID:", error.message);
    res.status(500).json({ error: "Error al obtener usuario por ID" });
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
      RETURNING 
        id_usuario,
        nombre,
        apellido,
        correo,
        telefono,
        direccion,
        rol,
        fecha_creacion
      `,
      [
        nombre,
        apellido,
        correo,
        contrasena,
        telefono || null,
        direccion || null,
        rol || "cliente",
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Error al crear usuario:", error.message);
    res.status(500).json({ error: "Error al crear usuario" });
  }
};

const actualizarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      nombre,
      apellido,
      correo,
      telefono,
      direccion,
      rol,
    } = req.body;

    const result = await pool.query(
      `
      UPDATE usuarios
      SET nombre = $1,
          apellido = $2,
          correo = $3,
          telefono = $4,
          direccion = $5,
          rol = $6
      WHERE id_usuario = $7
      RETURNING 
        id_usuario,
        nombre,
        apellido,
        correo,
        telefono,
        direccion,
        rol,
        fecha_creacion
      `,
      [nombre, apellido, correo, telefono, direccion, rol, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error("Error al actualizar usuario:", error.message);
    res.status(500).json({ error: "Error al actualizar usuario" });
  }
};

const eliminarUsuario = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `DELETE FROM usuarios WHERE id_usuario = $1 RETURNING id_usuario`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    res.status(200).json({ mensaje: "Usuario eliminado correctamente" });
  } catch (error) {
    console.error("Error al eliminar usuario:", error.message);
    res.status(500).json({ error: "Error al eliminar usuario" });
  }
};



module.exports = {
  obtenerUsuarios,
  obtenerUsuarioPorId,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario,
  loginUsuario,
};