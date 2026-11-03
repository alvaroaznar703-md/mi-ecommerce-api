export const validarProducto = (req, res, next) => {
    const { nombre, precio, descripcion, imagen } = req.body;

     if (!nombre || nombre.trim() === "") {
        return res.status(400).json({
            mensaje: "El nombre del producto es obligatorio"
        });
    }

    if (precio === undefined || precio === null || precio === "") {
        return res.status(400).json({
            mensaje: "El precio es obligatorio"
        });
    }

    if (!Number.isFinite(Number(precio)) || Number(precio) <= 0) {
        return res.status(400).json({
            mensaje: "El precio debe ser un número mayor a cero"
        });
    }

    if (!descripcion || descripcion.trim() === "") {
        return res.status(400).json({
            mensaje: "La descripción es obligatoria"
        });
    }

     if (!imagen || imagen.trim() === "") {
        return res.status(400).json({
            mensaje: "La imagen es obligatoria"
        });
    }

     next();
};

