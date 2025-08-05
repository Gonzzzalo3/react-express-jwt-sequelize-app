import { Router } from "express";
import {
  changePassword,
  deleteUser,
  editUser,
  getUser,
} from "../controllers/user.controller.js";
import verifyToken from "../middlewares/tokenVerification.js";
import requireVerification from "../middlewares/isVerfied.js";

const router = Router();

/**
 * Rutas protegidas para gestión del perfil de usuario.
 * Requieren:
 * - Token JWT válido
 * - Cuenta verificada
 */

// Obtener datos del perfil del usuario autenticado
router.get("/profile", verifyToken, requireVerification, getUser);

// Editar información del perfil
router.put("/edit-profile", verifyToken, requireVerification, editUser);

// Eliminar cuenta del usuario
router.delete("/delete-account", verifyToken, requireVerification, deleteUser);

// Cambiar contraseña del usuario
router.put("/change-password", verifyToken, requireVerification, changePassword);

export default router;