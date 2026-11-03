import {
    obtenerProductos,
    obtenerProductoPorId,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} from "../services/productoService.js";

export const getProductos = async (req, res) =>{
    try {
        const productos = await obtenerProductos();

        res.status(200).json({
            mensaje: "Productos disponibles",
            productos: productos
        });

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al obtener los productos",
            error: error.message
        });
    }
};

export const getProductoPorId = async (req, res) => {
    try {
        const { id } = req.params;

        const producto = await obtenerProductoPorId(id);

        if (!producto) {
            return res.status(404).json({
                mensaje: "Producto no encontrado"
            });
        }

        res.status(200).json({
            mensaje: "Producto encontrado por su ID",
            producto: producto
        });

    } catch (error) {
        res.status(500).json({
            mensaje: error.message
        });
    }
};

export const postProducto = async (req, res) => {
    try {
        const datos = req.body;

        const nuevoProducto = await crearProducto(datos);

        res.status(201).json({
            mensaje: "Producto creado correctamente",
            nuevoProducto
        });

    } catch (error) {
        res.status(500).json({
            mensaje: error.message
        });
    }
};

export const putProducto = async (req, res) => {
    try {
        const { id } = req.params;
        const datos = req.body;

        const productoActualizado = await actualizarProducto(id, datos);

        if (!productoActualizado) {
            return res.status(404).json({
                mensaje: "Producto no encontrado"
            });
        }

        res.status(200).json({
            mensaje: "Actualización completada",
            productoActualizado
        });

    } catch (error) {
        res.status(500).json({
            mensaje: error.message
        });
    }
};

export const deleteProducto = async (req, res) => {
    try {
        const { id } = req.params;

        const productoEliminado = await eliminarProducto(id);

        if (!productoEliminado) {
            return res.status(404).json({
                mensaje: "Producto no encontrado"
            });
        }

        res.status(200).json({
            mensaje: "Producto eliminado correctamente"
        });

    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};
