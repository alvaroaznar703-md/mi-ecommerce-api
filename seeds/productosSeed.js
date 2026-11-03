import Producto from "../db/models/producto.js";

const productos = [
 {
    nombre: "Mouse Logitech M170",
    descripcion: "Mouse inalámbrico Logitech con conexión USB, diseño ergonómico y sensor óptico.",
    imagen: "https://placehold.co/600x400?text=Mouse+Logitech",
    precio: 18000,
    stock: 25,
    categoriaId: 4
  },
  {
    nombre: "Mouse Gamer Redragon",
    descripcion: "Mouse gamer con iluminación RGB, botones programables y sensor de alta precisión.",
    imagen: "https://placehold.co/600x400?text=Mouse+Gamer",
    precio: 35000,
    stock: 15,
    categoriaId: 4
  },
  {
    nombre: "Teclado Logitech K120",
    descripcion: "Teclado USB de tamaño completo, resistente a salpicaduras y cómodo para trabajar.",
    imagen: "https://placehold.co/600x400?text=Teclado+Logitech",
    precio: 22000,
    stock: 20,
    categoriaId: 4
  },
  {
    nombre: "Teclado Mecánico Redragon",
    descripcion: "Teclado mecánico gamer con iluminación RGB y switches mecánicos.",
    imagen: "https://placehold.co/600x400?text=Teclado+Gamer",
    precio: 75000,
    stock: 10,
    categoriaId: 4
  },
   {
    nombre: "Parlantes Logitech Z120",
    descripcion: "Parlantes estéreo compactos USB, ideales para computadoras de escritorio y notebooks.",
    imagen: "https://placehold.co/600x400?text=Parlantes+Logitech",
    precio: 32000,
    stock: 12,
    categoriaId: 4
  },
  {
    nombre: "Parlantes Genius SP-HF",
    descripcion: "Sistema de parlantes estéreo con sonido claro y diseño compacto.",
    imagen: "https://placehold.co/600x400?text=Parlantes+Genius",
    precio: 45000,
    stock: 8,
    categoriaId: 4
  },
];
const cargarProductos = async () => {
  try {
    await Producto.bulkCreate(productos);
    console.log("Productos agregados correctamente");
  } catch (error) {
    console.error("Error:", error);
  }
};

cargarProductos();