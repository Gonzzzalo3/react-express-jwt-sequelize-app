import { Router } from "express";
import { changePassword, deleteUser, editUser, getUser } from "../controllers/user.controller.js";
import verifyToken from "../middlewares/tokenVerification.js";

const router = Router();

router.get("/profile", verifyToken, getUser);
router.put("/editProfile", verifyToken, editUser);
router.delete("/deleteAccount", verifyToken, deleteUser);
router.put("/changePassword", verifyToken, changePassword);

export default router;