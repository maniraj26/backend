import express from "express";
import {
  createOrder,
  getMyOrders,
  getSingleOrder,
  getAllOrders,
  updateOrderStatus,
  cancelOrder,
} from "../controllers/orderController.js";
import { authenticate, isAdmin } from "../middleware/auth.js";

const router = express.Router();

router.post("/", authenticate, createOrder);
router.get("/my-orders", authenticate, getMyOrders);
router.get("/:id", authenticate, getSingleOrder);
router.get("/", authenticate, isAdmin, getAllOrders);
router.put("/:id/status", authenticate, isAdmin, updateOrderStatus);
router.put("/:id/cancel", authenticate, cancelOrder);

export default router;
