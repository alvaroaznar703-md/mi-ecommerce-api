import "dotenv/config";
import express from "express";
import { sequelize } from "./db/conexión.js";


const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());




async function iniciar() {
  try {
    await sequelize.authenticate();
    console.log("Conexion exitosa");

    await sequelize.sync({ force: false });
    console.log("Tablas sincronizadas");

    app.listen(PORT, () => {
      console.log("servidor corriendo en http://localhost:${PORT}");
    });
  } catch (error) {
    console.error("Error al iniciar:", error.message);
    process.exit(1);
  }
}

iniciar();