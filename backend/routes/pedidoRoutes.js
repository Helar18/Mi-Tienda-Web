import { Router } from "express";
import { createPedido, getPedidos, getPedidoById } from "../controllers/pedidoController.js";

const router = Router();

router.get("/", getPedidos);
router.get("/:id", getPedidoById);
router.post("/", createPedido);

export default router;
