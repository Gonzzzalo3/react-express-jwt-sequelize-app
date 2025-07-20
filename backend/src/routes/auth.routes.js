import {Router} from "express"
import { registerUser, loginUser, verifyAccount, requestPasswordReset, resetPassword } from "../controllers/auth.controller.js"
import verifyToken from "../middlewares/tokenVerification.js";

const router = Router();

router.post("/register", registerUser)
router.post("/login", loginUser)
router.post("/verify-account", verifyToken, verifyAccount)
router.post("/reset-password", requestPasswordReset)
router.post("/reset-password/input", resetPassword)

export default router;