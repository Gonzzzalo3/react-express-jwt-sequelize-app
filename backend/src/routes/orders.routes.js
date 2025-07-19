import { Router } from "express"
import { createOrder, getUserOrders, getOrderDetails, cancelOrder} from "../controllers/orders.controller.js"
import verifyToken from "../middlewares/tokenVerification.js";
import requireVerification from "../middlewares/isVerfied.js";

const router = Router();

router.post("/create-order", verifyToken, requireVerification ,createOrder);
router.get("/user-orders", verifyToken, requireVerification ,getUserOrders);
router.get("/order-detail/:orderId", verifyToken, requireVerification ,getOrderDetails);
router.put("/cancel-order/:orderId", verifyToken, requireVerification, cancelOrder);

export default router;
