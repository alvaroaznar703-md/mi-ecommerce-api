import Categoria from "../db/models/categoria.js";

export const obtenerCategorias = async () => {
    return await Categoria.findAll();
};

export const obtenerCategoriaPorId = async (id) => {
    return await Categoria.findByPk(id);
};

export const crearCategoria = async (datos) => {
    return await Categoria.create(datos);
};

export const actualizarCategoria = async (id, datos) => {
    const categoria = await Categoria.findByPk(id);

    if (!categoria) {
        return null;
    }

    return await categoria.update(datos);
};

export const eliminarCategoria = async (id) => {
    const categoria = await Categoria.findByPk(id);

    if (!categoria) {
        return null;
    }

    await categoria.destroy();

    return categoria;
};
