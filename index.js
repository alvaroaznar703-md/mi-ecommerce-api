import "dotenv/config";
import express from "express";
import sequelize from "./db/conexión.js";
import productoRoutes from "./routes/productoRoutes.js";
import categoriaRoutes from "./routes/categoriaRoutes.js";
import cors from "cors";
import path from "path";

const app = express();

const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());


app.use(
  "/imagenes",
  express.static(path.join(process.cwd(), "public", "imagenes"))
);

app.use("/api/productos", productoRoutes);
app.use("/api/categorias", categoriaRoutes);

async function iniciar() {
  try {
    await sequelize.authenticate();
    console.log("Conexion exitosa");

    await sequelize.sync({ force: false });
    console.log("Tablas sincronizadas");

    app.listen(PORT, () => {
      console.log(`servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Error al iniciar:", error.message);
    process.exit(1);
  }
}

iniciar();
