import "dotenv/config";
import express from "express";
import sequelize from "./db/conexión.js";
import productoRoutes from "./routes/productoRoutes.js";
import categoriaRoutes from "./routes/categoriaRoutes.js";
import cors from "cors";
import path from "path";

const app = express();

const PORT = process.env.PORT || 3000;

const dominiosPermitidos = [
  "http://localhost:5173",
  "http://localhost:5174",
  "https://ecommerce-alva-frontend.vercel.app"
];

app.use(cors({
  origin: (origin, callback) => {
    const esDominioVercel =
      origin && /^https:\/\/ecommerce-alva-frontend-[a-z0-9-]+-alvaroaznar703-mds-projects\.vercel\.app$/.test(origin);

    if (!origin || dominiosPermitidos.includes(origin) || esDominioVercel) {
      callback(null, true);
    } else {
      callback(new Error("Origen no permitido por CORS"));
    }
  }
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
      console.log(`Servidor corriendo en el puerto ${PORT}`);
    });
  } catch (error) {
    console.error("Error al iniciar:", error.message);
    process.exit(1);
  }
}

iniciar();
