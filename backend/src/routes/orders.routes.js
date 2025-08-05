import { Router } from "express";
import {
  createOrder,
  getUserOrders,
  getOrderDetails,
  cancelOrder,
} from "../controllers/orders.controller.js";
import verifyToken from "../middlewares/tokenVerification.js";
import requireVerification from "../middlewares/isVerfied.js";

const router = Router();

/**
 * Rutas protegidas para gestión de órdenes.
 * Requieren:
 * - Token JWT válido
 * - Cuenta verificada
 */

// Crear una nueva orden
router.post("/create-order", verifyToken, requireVerification, createOrder);

// Obtener todas las órdenes del usuario autenticado
router.get("/user-orders", verifyToken, requireVerification, getUserOrders);

// Obtener los detalles de una orden específica
router.get("/order-detail/:orderId", verifyToken, requireVerification, getOrderDetails);

// Cancelar una orden específica
router.put("/cancel-order/:orderId", verifyToken, requireVerification, cancelOrder);

export default router;