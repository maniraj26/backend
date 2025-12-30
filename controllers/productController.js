import Product from "../models/Product.js";
import asyncHandler from "../utils/asyncHandler.js";
import { uploadBuffer } from "../services/cloudinaryService.js";

export const getProducts = async (req, res) => {
  try {
    const { category, subCategory, search, includeUnavailable } = req.query;
    const query = {};

    if (!includeUnavailable) query.isAvailable = true;
    if (category) query.category = category;
    if (subCategory) query.subCategory = subCategory;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    const products = await Product.find(query).sort({ createdAt: -1 });
    res.json({ success: true, products });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch products",
      error: error.message,
    });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }
    res.json({ success: true, product });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch product",
      error: error.message,
    });
  }
};



export const createProduct = asyncHandler(async (req, res) => {
  const { name, description, price, category, subCategory, stock } = req.body;

  if (!name || !price || !category) {
    return res.status(400).json({
      success: false,
      message: "Name, price, and category are required",
    });
  }

  let imageUrl = req.body.image || "";
  if (req.file && req.file.buffer) {
    const uploaded = await uploadBuffer({ buffer: req.file.buffer, folder: "products" });
    imageUrl = uploaded.secure_url;
  }

  const product = new Product({
    name,
    description,
    price,
    image: imageUrl,
    category,
    subCategory,
    stock: stock || 100,
  });

  await product.save();

  res.status(201).json({
    success: true,
    message: "Product created successfully",
    product,
  });
});// createProduct replaced with asyncHandler
export const updateProduct = asyncHandler(async (req, res) => {
  const updateData = { ...req.body };

  if (req.file && req.file.buffer) {
    const uploaded = await uploadBuffer({ buffer: req.file.buffer, folder: "products" });
    updateData.image = uploaded.secure_url;
  }

  const product = await Product.findByIdAndUpdate(req.params.id, updateData, {
    new: true,
    runValidators: true,
  });

  if (!product) {
    return res.status(404).json({ success: false, message: "Product not found" });
  }

  res.json({
    success: true,
    message: "Product updated successfully",
    product,
  });
});

export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    res.json({ success: true, message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete product",
      error: error.message,
    });
  }
};
