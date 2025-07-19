import { Router } from "express"
import { createOrder, getUserOrders, getOrderDetails, cancelOrder} from "../controllers/orders.controller.js"
import verifyToken from "../middlewares/tokenVerification.js";

const router = Router();

router.post("/createOrder", verifyToken, createOrder);
router.get("/userOrders", verifyToken, getUserOrders);
router.get("/orderDetail/:orderId", verifyToken, getOrderDetails);
router.put("/cancelOrder/:orderId", verifyToken, cancelOrder);

export default router;
