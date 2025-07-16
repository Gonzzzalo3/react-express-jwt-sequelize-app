import { Router } from "express";
import {getAllMenuItems, MenuItemDetails} from "../controllers/menu_items.controller.js"

const router = Router();

//obtener todo el menu
router.get("/menu", getAllMenuItems);
router.get("/menu/:id", MenuItemDetails)

export default router;