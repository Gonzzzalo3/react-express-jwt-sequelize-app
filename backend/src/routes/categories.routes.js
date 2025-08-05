import { Router } from "express";
import { getAllCategories } from "../controllers/categories.controller.js";
import verifyToken from "../middlewares/tokenVerification.js";
import requireVerification from "../middlewares/isVerfied.js";

const router = Router();

/**
 * Ruta protegida para visualizar todas las categorías disponibles.
 * Requiere:
 * - Token JWT válido (verifyToken)
 * - Cuenta verificada (requireVerification)
 */
router.get("/viewCategories", verifyToken, requireVerification, getAllCategories);

export default router;