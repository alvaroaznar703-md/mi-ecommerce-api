import {
    obtenerCategorias,
    obtenerCategoriaPorId,
    crearCategoria,
    actualizarCategoria,
    eliminarCategoria
} from "../services/categoriaService.js";

export const getCategorias = async (req, res) => {
    try {
        const categorias = await obtenerCategorias();

        res.status(200).json({
    mensaje: "Obtención de categorías correcta",
    categorias
});

    return res.status(404).json({
    mensaje: "No se encontraron las categorías"
});

    } catch (error) {
        res.status(500).json({ mensaje: "Error interno del servidor" });
    }
};

export const getCategoriaPorId = async (req, res) => {
    try {
        const { id } = req.params;

        const categoria = await obtenerCategoriaPorId(id);

        if (!categoria) {
            return res.status(404).json({
                mensaje: "Categoría no encontrada"
            });
        }

        res.status(200).json({mensaje:"Categoria encontrada por su ID", categoria});

    } catch (error) {
        res.status(500).json({ mensaje: "Error interno problemas con el servidor" });
    }
};

export const postCategoria = async (req, res) => {
    try {
        const datos = req.body;

        const nuevaCategoria = await crearCategoria(datos);

        res.status(201).json({mensaje:"Categoria nueva creada correctamente", nuevaCategoria});
        
    } catch (error) {
        res.status(500).json({
            mensaje: "No se pudo crear nueva categoría",
            error: error.message
        });
    }
};

export const putCategoria = async (req, res) => {
    try {
        const { id } = req.params;
        const datos = req.body;

        const categoriaActualizada = await actualizarCategoria(id, datos);

        if (!categoriaActualizada) {
            return res.status(404).json({
                mensaje: "Categoría no encontrada"
            });
        }

        res.status(200).json({mensaje:"Categoria actualizada correctamente", categoriaActualizada});

    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

export const deleteCategoria = async (req, res) => {
    try {
        const { id } = req.params;

        const categoriaEliminada = await eliminarCategoria(id);

        if (!categoriaEliminada) {
            return res.status(404).json({
                mensaje: "Categoría no encontrada"
            });
        }

        res.status(200).json({
            mensaje: "Categoría eliminada correctamente"
        });

    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};