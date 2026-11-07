import { Router } from "express";

import {
    getProductos,
    getProductoPorId,
    postProducto,
    putProducto,
    deleteProducto
} from "../controllers/productoController.js";

import { validarProducto } from "../middleware/validarProductos.js";

const router = Router();

router.get("/", getProductos);

router.get("/:id", getProductoPorId);

router.post("/", validarProducto, postProducto);

router.put("/:id", validarProducto, putProducto);

router.delete("/:id", deleteProducto);

export default router;
