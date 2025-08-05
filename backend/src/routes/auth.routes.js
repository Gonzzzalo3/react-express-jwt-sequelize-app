import { Router } from "express";
import {
  registerUser,
  loginUser,
  verifyAccount,
  requestPasswordReset,
  resetPassword,
  verifyResetCode,
} from "../controllers/auth.controller.js";
import verifyToken from "../middlewares/tokenVerification.js";

const router = Router();

/**
 * Rutas de autenticación y recuperación de cuenta
 */

// Registro de nuevo usuario
router.post("/register", registerUser);

// Inicio de sesión
router.post("/login", loginUser);

// Verificación de cuenta (requiere token válido)
router.post("/verify-account", verifyToken, verifyAccount);

// Solicitud de restablecimiento de contraseña
router.post("/reset-password", requestPasswordReset);

// Ingreso de nueva contraseña usando código de recuperación
router.post("/reset-password/input", resetPassword);

// Verificación del código de recuperación
router.post("/reset-password/verify", verifyResetCode);

export default router;