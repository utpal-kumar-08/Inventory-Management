import { Router } from "express";
import isAuthorised from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";
import { 
    createCategory, 
    getAllCategories, 
    getCategoryById, 
    updateCategory, 
    deleteCategory 
} from "../controllers/categoryController.js";

const categoryRoutes = Router();

// Public routes
categoryRoutes.get('/', getAllCategories);
categoryRoutes.get('/:categoryId', getCategoryById);

// Protected routes (require authentication)
categoryRoutes.post('/', isAuthorised, upload.single('image'), createCategory);
categoryRoutes.put('/:categoryId', isAuthorised, upload.single('image'), updateCategory);
categoryRoutes.delete('/:categoryId', isAuthorised, deleteCategory);

export default categoryRoutes; 