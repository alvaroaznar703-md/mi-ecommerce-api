import Producto from "../db/models/producto.js";
import sequelize from "../db/conexión.js";

const productos = [
    {
        nombre: "Notebook Lenovo IdeaPad 3",
        descripcion: "Notebook con procesador Ryzen 5, 8GB de RAM y 512GB SSD.",
        imagen: "lenovo-ideapad.jpg",
        precio: 850000,
        stock: 15
    },
    {
        nombre: "Notebook HP Pavilion",
        descripcion: "Notebook Intel Core i5, 16GB de RAM y 512GB SSD.",
        imagen: "hp-pavilion.jpg",
        precio: 1150000,
        stock: 10
    },
    {
        nombre: "Notebook Asus VivoBook",
        descripcion: "Notebook Intel Core i7, 16GB de RAM y 1TB SSD.",
        imagen: "asus-vivobook.jpg",
        precio: 1450000,
        stock: 8
    },
    {
        nombre: "PC Gamer Ryzen 5",
        descripcion: "Computadora de escritorio Ryzen 5, 16GB RAM y SSD 1TB.",
        imagen: "pc-gamer-ryzen.jpg",
        precio: 1250000,
        stock: 5
    },
    {
        nombre: "PC Gamer Intel Core i7",
        descripcion: "Computadora gamer Intel Core i7, 32GB RAM y SSD 1TB.",
        imagen: "pc-gamer-i7.jpg",
        precio: 1850000,
        stock: 4
    },
    {
        nombre: "PC de escritorio Dell",
        descripcion: "Computadora Dell Intel Core i5, 8GB RAM y SSD 512GB.",
        imagen: "pc-dell.jpg",
        precio: 950000,
        stock: 12
    },
    {
        nombre: "Notebook Acer Aspire 5",
        descripcion: "Notebook Intel Core i5, 8GB RAM y 512GB SSD.",
        imagen: "acer-aspire.jpg",
        precio: 980000,
        stock: 7
    },
    {
        nombre: "PC Oficina Intel Core i3",
        descripcion: "Computadora de escritorio para tareas administrativas, 8GB RAM y SSD 256GB.",
        imagen: "pc-oficina.jpg",
        precio: 650000,
        stock: 10
    }
];

const cargarProductos = async () => {
    try {

        await sequelize.authenticate();
    console.log("Conexión a MySQL exitosa");
    
    
    await Producto.sync();

    console.log("Tabla productos creada");


        await Producto.bulkCreate(productos);
        

        console.log("Productos cargados correctamente");
    } catch (error) {
        console.error("Error al cargar productos:", error);
    }
    finally {
    await sequelize.close();
  }
};

cargarProductos();

