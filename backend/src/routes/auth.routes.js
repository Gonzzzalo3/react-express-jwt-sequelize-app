import {Router} from "express"
import { registerUser, loginUser, verifyAccount } from "../controllers/auth.controller.js"
import verifyToken from "../middlewares/tokenVerification.js";

const router = Router();

//endpoint para registrarse
router.post("/register", registerUser)

//endpoint para logearse
router.post("/login", loginUser)

router.post("/verify-account", verifyToken, verifyAccount)

export default router;