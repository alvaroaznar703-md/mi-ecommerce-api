import { Router } from "express";
import {
    getProductos,
    getProductoPorId,
    postProducto,
    putProducto,
    deleteProducto
} from "../controllers/productoController.js";
import { validarProductos } from "../middlewares/validarProductos.js";

const router = Router();

router.get("/", getProductos);

router.get("/:id", getProductoPorId);

router.post("/",validarProductos, postProducto);

router.put("/:id",validarProductos, putProducto);

router.delete("/:id", deleteProducto);

export default router;
