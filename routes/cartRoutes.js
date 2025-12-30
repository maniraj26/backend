import express from "express";
import {
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem,
  clearCart,
} from "../controllers/cartController.js"; // 👈 adjust path if needed
import { authenticate } from "../middleware/auth.js";

const router = express.Router();

router.get("/", authenticate, getCart);
router.post("/add", authenticate, addToCart);
router.put("/update/:itemId", authenticate, updateCartItem);
router.delete("/remove/:itemId", authenticate, removeCartItem);
router.delete("/clear", authenticate, clearCart);

export default router;
