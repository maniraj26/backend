import express from "express";
import {
  createPaymentOrder,
  verifyPayment,
  getPaymentStatus,
} from "../controllers/paymentController.js";
import { authenticate } from "../middleware/auth.js";

const router = express.Router();

router.post("/create-order", authenticate, createPaymentOrder);
router.post("/verify-payment", authenticate, verifyPayment);
router.get("/status/:orderId", authenticate, getPaymentStatus);

export default router;
