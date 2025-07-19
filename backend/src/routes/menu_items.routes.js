import { Router } from "express";
import {getAllMenuItems, MenuItemDetails, getMenuByCategory} from "../controllers/menu_items.controller.js"
import requireVerification from "../middlewares/isVerfied.js";
import verifyToken from "../middlewares/tokenVerification.js";

const router = Router();

//obtener todo el menu
router.get("/menu", verifyToken ,requireVerification , getAllMenuItems);
router.get("/menu/:id", verifyToken,requireVerification , MenuItemDetails);
router.get("/menu/category/:name", verifyToken ,requireVerification , getMenuByCategory);

export default router;