import Producto from "../db/models/producto.js";
import sequelize from "../db/conexión.js";

const productos = [
    {
        nombre: "Notebook Lenovo IdeaPad 3",
        descripcion: "Notebook con procesador Ryzen 5, 8GB de RAM y 512GB SSD.",
        imagen: "https://placehold.co/600x400?text=Lenovo+IdeaPad",
        precio: 850000,
        stock: 15
    },
    {
        nombre: "Notebook HP Pavilion",
        descripcion: "Notebook Intel Core i5, 16GB de RAM y 512GB SSD.",
        imagen: "https://placehold.co/600x400?text=HP+Pavilion",
        precio: 1150000,
        stock: 10
    },
    {
        nombre: "Notebook Asus VivoBook",
        descripcion: "Notebook Intel Core i7, 16GB de RAM y 1TB SSD.",
        imagen: "https://placehold.co/600x400?text=Asus+VivoBook",
        precio: 1450000,
        stock: 8
    },
    {
        nombre: "PC Gamer Ryzen 5",
        descripcion: "Computadora de escritorio Ryzen 5, 16GB RAM y SSD 1TB.",
        imagen: "https://placehold.co/600x400?text=PC+Gamer+Ryzen",
        precio: 1250000,
        stock: 5
    },
    {
        nombre: "PC Gamer Intel Core i7",
        descripcion: "Computadora gamer Intel Core i7, 32GB RAM y SSD 1TB.",
        imagen: "https://placehold.co/600x400?text=PC+Gamer+i7",
        precio: 1850000,
        stock: 4
    },
    {
        nombre: "PC de escritorio Dell",
        descripcion: "Computadora Dell Intel Core i5, 8GB RAM y SSD 512GB.",
        imagen: "https://placehold.co/600x400?text=PC+Dell",
        precio: 950000,
        stock: 12
    },
    {
        nombre: "Notebook Acer Aspire 5",
        descripcion: "Notebook Intel Core i5, 8GB RAM y 512GB SSD.",
        imagen: "https://placehold.co/600x400?text=Acer+Aspire",
        precio: 980000,
        stock: 7
    },
    {
        nombre: "PC Oficina Intel Core i3",
        descripcion: "Computadora de escritorio para tareas administrativas, 8GB RAM y SSD 256GB.",
        imagen: "https://placehold.co/600x400?text=PC+Oficina",
        precio: 650000,
        stock: 10
    },
    {
    nombre: "Mouse Logitech M170",
    descripcion: "Mouse inalámbrico Logitech con conexión USB, diseño ergonómico y sensor óptico.",
    imagen: "https://placehold.co/600x400?text=Mouse+Logitech",
    precio: 18000,
    stock: 25,
    categoriaId: 3
  },
  {
    nombre: "Mouse Gamer Redragon",
    descripcion: "Mouse gamer con iluminación RGB, botones programables y sensor de alta precisión.",
    imagen: "https://placehold.co/600x400?text=Mouse+Gamer",
    precio: 35000,
    stock: 15,
    categoriaId: 2
  },
  {
    nombre: "Teclado Logitech K120",
    descripcion: "Teclado USB de tamaño completo, resistente a salpicaduras y cómodo para trabajar.",
    imagen: "https://placehold.co/600x400?text=Teclado+Logitech",
    precio: 22000,
    stock: 20,
    categoriaId: 3
  },
  {
    nombre: "Teclado Mecánico Redragon",
    descripcion: "Teclado mecánico gamer con iluminación RGB y switches mecánicos.",
    imagen: "https://placehold.co/600x400?text=Teclado+Gamer",
    precio: 75000,
    stock: 10,
    categoriaId: 2
  },
   {
    nombre: "Parlantes Logitech Z120",
    descripcion: "Parlantes estéreo compactos USB, ideales para computadoras de escritorio y notebooks.",
    imagen: "https://placehold.co/600x400?text=Parlantes+Logitech",
    precio: 32000,
    stock: 12,
    categoriaId: 3
  },
  {
    nombre: "Parlantes Genius SP-HF",
    descripcion: "Sistema de parlantes estéreo con sonido claro y diseño compacto.",
    imagen: "https://placehold.co/600x400?text=Parlantes+Genius",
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
      const [cantidad] = await Producto.update(
        { imagen: producto.imagen },
        {
          where: { nombre: producto.nombre }
        }
      );

      console.log(
        `${producto.nombre}: ${cantidad} registro(s) actualizado(s)`
      );
    }

    console.log("Imágenes actualizadas correctamente");

  } catch (error) {
    console.error("Error al actualizar imágenes:", error);
  } finally {
    await sequelize.close();
  }
};

cargarProductos();

