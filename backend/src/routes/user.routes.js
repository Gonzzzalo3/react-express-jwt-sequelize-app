import { Router } from "express";
import { changePassword, deleteUser, editUser, getUser } from "../controllers/user.controller.js";
import verifyToken from "../middlewares/tokenVerification.js";
import requireVerification from "../middlewares/isVerfied.js";

const router = Router();

router.get("/profile", verifyToken, requireVerification ,getUser);
router.put("/editProfile", verifyToken, requireVerification, editUser);
router.delete("/deleteAccount", verifyToken, requireVerification, deleteUser);
router.put("/changePassword", verifyToken, requireVerification, changePassword);

export default router;