import { Router } from "express";
import {getAllMenuItems} from "../controllers/menu_items.controller.js"

const router = Router();

//obtener todo el menu
router.get("/menu", getAllMenuItems);

export default router;