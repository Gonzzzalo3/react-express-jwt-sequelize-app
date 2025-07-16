import {Router} from "express"
import { registerUser, loginUser } from "../controllers/auth.controller.js"

const router = Router();

//endpoint para registrarse
router.post("/register", registerUser)

//endpoint para logearse
router.post("/login", loginUser)

export default router;