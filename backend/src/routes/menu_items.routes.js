import { Router } from "express";
import {
  getAllMenuItems,
  MenuItemDetails,
  getMenuByCategory,
  searchMenuItems,
} from "../controllers/menu_items.controller.js";
import requireVerification from "../middlewares/isVerfied.js";
import verifyToken from "../middlewares/tokenVerification.js";

const router = Router();

/**
 * Rutas protegidas para acceder a ítems del menú.
 * Requieren:
 * - Token JWT válido
 * - Cuenta verificada
 */

// Buscar ítems del menú por nombre o descripción
router.get("/menu/search", verifyToken, requireVerification, searchMenuItems);

// Obtener ítems del menú por nombre de categoría
router.get("/menu/category/:name", verifyToken, requireVerification, getMenuByCategory);

// Obtener detalles de un ítem específico por ID
router.get("/menu/:id", verifyToken, requireVerification, MenuItemDetails);

// Obtener todos los ítems del menú
router.get("/menu", verifyToken, requireVerification, getAllMenuItems);

export default router;