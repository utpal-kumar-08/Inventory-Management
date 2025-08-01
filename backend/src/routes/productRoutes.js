import { Router } from "express";
import isAuthorised from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";
import { addNewProduct, updateProduct, deleteProduct, getAllProduct, getProductById } from "../controllers/productController.js";

const productRoutes = Router();

// Public routes (no authentication required)
productRoutes.get('/', getAllProduct);
productRoutes.get('/:id', getProductById);

// Protected routes (require authentication)
productRoutes.post('/', isAuthorised, upload.single('image'), addNewProduct);
productRoutes.put('/:id', isAuthorised, upload.single('image'), updateProduct);
productRoutes.delete('/:id', isAuthorised, deleteProduct);

export default productRoutes;