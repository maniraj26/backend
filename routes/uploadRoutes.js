import express from "express";
import upload from "../middleware/upload.js";
import { authenticate, isAdmin } from "../middleware/auth.js";
import {
  uploadSingle,
  uploadMultiple,
  deleteFile,
  replaceExisting,
} from "../controllers/uploadController.js";
import validate from "../middleware/validateRequest.js";
import {
  singleUploadSchema,
  multipleUploadSchema,
  deleteSchema,
  replaceSchema,
} from "../validators/upload.schema.js";

const router = express.Router();

// Single upload (keep compatibility: field name 'image')
router.post(
  "/product-image",
  authenticate,
  isAdmin,
  upload.single("image"),
  validate(singleUploadSchema),
  uploadSingle
);

// Multiple files
router.post(
  "/multiple",
  authenticate,
  isAdmin,
  upload.array("files", 10),
  validate(multipleUploadSchema),
  uploadMultiple
);

// Replace
router.post(
  "/replace",
  authenticate,
  isAdmin,
  upload.single("file"),
  validate(replaceSchema),
  replaceExisting
);

// Delete by public id
router.delete("/:publicId", authenticate, isAdmin, validate(deleteSchema), deleteFile);

export default router;
