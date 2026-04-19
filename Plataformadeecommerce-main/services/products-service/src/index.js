const express = require("express");
const cors = require("cors");
require("dotenv").config();

const productosRoutes = require("./routes/productos.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    mensaje: "Products-service funcionando correctamente",
  });
});

app.use("/api/productos", productosRoutes);

const PORT = process.env.PORT || 3002;

app.listen(PORT, () => {
  console.log(`Products-service corriendo en http://localhost:${PORT}`);
});