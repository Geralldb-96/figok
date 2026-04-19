const express = require("express");
const cors = require("cors");
require("dotenv").config();

const categoriasRoutes = require("./routes/categorias.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    mensaje: "Categories-service funcionando correctamente",
  });
});

app.use("/api/categorias", categoriasRoutes);

const PORT = process.env.PORT || 3003;

app.listen(PORT, () => {
  console.log(`Categories-service corriendo en http://localhost:${PORT}`);
});