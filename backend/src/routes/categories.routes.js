import { Router } from "express";
import {getAllCategories} from "../controllers/categories.controller.js"

const router = Router();

router.get("/viewCategories", getAllCategories);

export default router;