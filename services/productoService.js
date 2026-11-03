import Producto from "../db/models/producto.js";


export const obtenerProductos = async () => {
    return await Producto.findAll();
};


export const obtenerProductoPorId = async (id) => {
    return await Producto.findByPk(id);
};


export const crearProducto = async (datos) => {
    return await Producto.create(datos);
};


export const actualizarProducto = async (id, datos) => {
    const producto = await Producto.findByPk(id);

    if (!producto) {
        return null;
    }

    return await producto.update(datos);
};



export const eliminarProducto = async (id) => {
    const producto = await Producto.findByPk(id);

    if (!producto) {
        return null;
    }

    await producto.destroy();

    return producto;
}