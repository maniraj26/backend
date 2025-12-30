import { ZodError } from "zod";
import multer from "multer";

export const errorHandler = (err, req, res, next) => {
  // Zod validation errors
  if (err instanceof ZodError) {
    const errors = err.errors.map((e) => ({ path: e.path.join("."), message: e.message }));
    return res.status(400).json({ success: false, message: "Validation error", errors });
  }

  // Multer errors
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ success: false, message: "File upload error", errors: [err.message] });
  }

  // Cloudinary errors have name and message
  if (err.name === "Error" && err.http_code) {
    return res.status(err.http_code).json({ success: false, message: err.message });
  }

  // Generic errors
  const status = err.status || 500;
  const message = err.message || "Internal Server Error";

  if (process.env.NODE_ENV === "development") {
    return res.status(status).json({ success: false, message, stack: err.stack });
  }

  return res.status(status).json({ success: false, message });
};

export default errorHandler;