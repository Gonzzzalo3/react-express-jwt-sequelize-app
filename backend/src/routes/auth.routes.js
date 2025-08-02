import {Router} from "express"
import { registerUser, loginUser, verifyAccount, requestPasswordReset, resetPassword, verifyResetCode} from "../controllers/auth.controller.js"
import verifyToken from "../middlewares/tokenVerification.js";

const router = Router();

router.post("/register", registerUser)
router.post("/login", loginUser)
router.post("/verify-account", verifyToken, verifyAccount)
router.post("/reset-password", requestPasswordReset)
router.post("/reset-password/input", resetPassword)
router.post("/reset-password/verify", verifyResetCode);

export default router;