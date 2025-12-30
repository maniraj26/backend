import express from "express";
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";
import { authenticate, isAdmin } from "../middleware/auth.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.get("/", getProducts);
router.get("/:id", getProductById);

router.post("/", authenticate, isAdmin, upload.single("image"), createProduct);

router.put(
  "/:id",
  authenticate,
  isAdmin,
  upload.single("image"),
  updateProduct
);

router.delete("/:id", authenticate, isAdmin, deleteProduct);

export default router;
