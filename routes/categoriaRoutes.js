import { Router } from "express";
import {
    getCategorias,
    getCategoriaPorId,
    postCategoria,
    putCategoria,
    deleteCategoria
} from "../controllers/categoriaController.js";
import { validarCategorias } from "../middleware/validarCategorias.js";

const router = Router();

router.get("/", getCategorias);

router.get("/:id", getCategoriaPorId);

router.post("/", validarCategorias, postCategoria);

router.put("/:id", validarCategorias, putCategoria);

router.delete("/:id", deleteCategoria);

export default router;
