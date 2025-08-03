import { Router } from "express";
import {getAllMenuItems, MenuItemDetails, getMenuByCategory, searchMenuItems} from "../controllers/menu_items.controller.js"
import requireVerification from "../middlewares/isVerfied.js";
import verifyToken from "../middlewares/tokenVerification.js";

const router = Router();

//obtener todo el menu
router.get("/menu/search", verifyToken ,requireVerification, searchMenuItems)
router.get("/menu/category/:name", verifyToken ,requireVerification , getMenuByCategory);
router.get("/menu/:id", verifyToken,requireVerification , MenuItemDetails);
router.get("/menu", verifyToken ,requireVerification , getAllMenuItems);




export default router;