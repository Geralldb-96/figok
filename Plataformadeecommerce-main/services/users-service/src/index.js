const express = require("express");
const cors = require("cors");
require("dotenv").config();

const usuariosRoutes = require("./routes/usuarios.routes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta base (para probar que el servicio está vivo)
app.get("/", (req, res) => {
  res.status(200).json({
    mensaje: "Users-service funcionando correctamente",
  });
});

// Rutas
app.use("/api/usuarios", usuariosRoutes);

// Puerto
const PORT = process.env.PORT || 3004;

app.listen(PORT, () => {
  console.log(`Users-service corriendo en http://localhost:${PORT}`);
});