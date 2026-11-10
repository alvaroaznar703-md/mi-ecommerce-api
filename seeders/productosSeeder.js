import Producto from "../db/models/producto.js";
import sequelize from "../db/conexión.js";

const productos = [
    {
        nombre: "Notebook Lenovo IdeaPad 3",
        descripcion: "Notebook con procesador Ryzen 5, 8GB de RAM y 512GB SSD.",
        imagen: "/imagenes/lenovo.png",
        precio: 850000,
        stock: 15
    },
    {
        nombre: "Notebook HP Pavilion",
        descripcion: "Notebook Intel Core i5, 16GB de RAM y 512GB SSD.",
        imagen: "/imagenes/hp.png",
        precio: 1150000,
        stock: 10
    },
    {
        nombre: "Notebook Asus VivoBook",
        descripcion: "Notebook Intel Core i7, 16GB de RAM y 1TB SSD.",
        imagen: "/imagenes/asus.png",
        precio: 1450000,
        stock: 8
    },
    {
        nombre: "PC Gamer Ryzen 5",
        descripcion: "Computadora de escritorio Ryzen 5, 16GB RAM y SSD 1TB.",
        imagen: "/imagenes/pc-gamer-amd-ryzen-5.png",
        precio: 1250000,
        stock: 5
    },
    {
        nombre: "PC Gamer Intel Core i7",
        descripcion: "Computadora gamer Intel Core i7, 32GB RAM y SSD 1TB.",
        imagen: "/imagenes/pcgameri7.png",
        precio: 1850000,
        stock: 4
    },
    {
        nombre: "PC de escritorio Dell",
        descripcion: "Computadora Dell Intel Core i5, 8GB RAM y SSD 512GB.",
        imagen: "/imagenes/PC-Dell.png",
        precio: 950000,
        stock: 12
    },
    {
        nombre: "Notebook Acer Aspire 5",
        descripcion: "Notebook Intel Core i5, 8GB RAM y 512GB SSD.",
        imagen: "/imagenes/Acer.png",
        precio: 980000,
        stock: 7
    },
    {
        nombre: "PC Oficina Intel Core i3",
        descripcion: "Computadora de escritorio para tareas administrativas, 8GB RAM y SSD 256GB.",
        imagen: "/imagenes/PCinteli3.png",
        precio: 650000,
        stock: 10
    },
    {
        nombre: "Mouse Logitech M170",
        descripcion: "Mouse inalámbrico Logitech con conexión USB, diseño ergonómico y sensor óptico.",
        imagen: "/imagenes/mauselogitech.png",
        precio: 18000,
        stock: 25,
        categoriaId: 3
    },
    {
        nombre: "Mouse Gamer Redragon",
        descripcion: "Mouse gamer con iluminación RGB, botones programables y sensor de alta precisión.",
        imagen: "/imagenes/mausegammer.png",
        precio: 35000,
        stock: 15,
        categoriaId: 2
    },
    {
        nombre: "Teclado Logitech K120",
        descripcion: "Teclado USB de tamaño completo, resistente a salpicaduras y cómodo para trabajar.",
        imagen: "/imagenes/tecladologitech.png",
        precio: 22000,
        stock: 20,
        categoriaId: 3
    },
    {
        nombre: "Teclado Mecánico Redragon",
        descripcion: "Teclado mecánico gamer con iluminación RGB y switches mecánicos.",
        imagen: "/imagenes/tecladomecanico.png",
        precio: 75000,
        stock: 10,
        categoriaId: 2
    },
    {
        nombre: "Parlantes Logitech Z120",
        descripcion: "Parlantes estéreo compactos USB, ideales para computadoras de escritorio y notebooks.",
        imagen: "/imagenes/parlantes1.png",
        precio: 32000,
        stock: 12,
        categoriaId: 3
    },
    {
        nombre: "Parlantes Genius SP-HF",
        descripcion: "Sistema de parlantes estéreo con sonido claro y diseño compacto.",
        imagen: "/imagenes/parlantesgenius.png",
        precio: 45000,
        stock: 8,
        categoriaId: 3
    },
];

const cargarProductos = async () => {
  try {
    await sequelize.authenticate();
    console.log("Conexión a MySQL exitosa");

    await Producto.sync();

    console.log("Tabla productos verificada");

    for (const producto of productos) {
      const [registro, creado] = await Producto.findOrCreate({
        where: {
          nombre: producto.nombre
        },
        defaults: producto
      });

      if (creado) {
        console.log(`${producto.nombre}: producto creado`);
      } else {
        console.log(`${producto.nombre}: ya existe, no se duplicó`);
      }
    }

    console.log("Carga de productos finalizada");

  } catch (error) {
    console.error("Error al cargar productos:", error);
  } finally {
    await sequelize.close();
  }
};

cargarProductos();

