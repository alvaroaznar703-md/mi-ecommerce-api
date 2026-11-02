import sequelize from "../db/conexión.js";
import Categoria from "../db/models/categoria.js";

const categorias = [
  {
    nombre: "Notebooks",
    descripcion: "Computadoras portátiles."
  },
  {
    nombre: "Computadoras de escritorio",
    descripcion: "Equipos de escritorio para uso personal y profesional."
  },
  {
    nombre: "Gaming",
    descripcion: "Computadoras y equipos para videojuegos."
  },
]
const cargarCategorias = async () => {
  try {
    await sequelize.authenticate();

    await Categoria.sync();

    await Categoria.bulkCreate(categorias);

    console.log("Categorías cargadas correctamente");

  } catch (error) {
    console.error("Error al cargar categorías:", error);
  } finally {
    await sequelize.close();
  }
};

cargarCategorias();
