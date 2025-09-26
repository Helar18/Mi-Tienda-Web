import { Router } from "express";
import { registerUsuario, getUsuarios } from "../controllers/usuarioController.js";

const router = Router();

router.post("/register", registerUsuario);
router.get("/", getUsuarios);

export default router;
