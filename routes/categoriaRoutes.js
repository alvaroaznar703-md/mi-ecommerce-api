import { Router } from "express";
import {
    getCategorias,
    getCategoriaPorId,
    postCategoria,
    putCategoria,
    deleteCategoria
} from "../controllers/categoriaController.js";
import { validarCategoria } from "../middleware/validarCategorias.js";

const router = Router();

router.get("/", getCategorias);

router.get("/:id", getCategoriaPorId);

router.post("/", validarCategoria, postCategoria);

router.put("/:id", validarCategoria, putCategoria);

router.delete("/:id", deleteCategoria);

export default router;
