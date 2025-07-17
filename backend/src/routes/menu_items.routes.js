import { Router } from "express";
import {getAllMenuItems, MenuItemDetails, getMenuByCategory} from "../controllers/menu_items.controller.js"

const router = Router();

//obtener todo el menu
router.get("/menu", getAllMenuItems);
router.get("/menu/:id", MenuItemDetails);
router.get("/menu/category/:name", getMenuByCategory);

export default router;