import { Router } from "express";
import {
    getCategorias,
    getCategoriaPorId,
    postCategoria,
    putCategoria,
    deleteCategoria
} from "../controllers/categoriaController.js";

const router = Router();

router.get("/", getCategorias);

router.get("/:id", getCategoriaPorId);

router.post("/", postCategoria);

router.put("/:id", putCategoria);

router.delete("/:id", deleteCategoria);

export default router;
