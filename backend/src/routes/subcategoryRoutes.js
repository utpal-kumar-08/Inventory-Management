import { Router } from "express";
import isAuthorised from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";
import { 
    createSubcategory, 
    getAllSubcategories, 
    getSubcategoryById, 
    updateSubcategory, 
    deleteSubcategory 
} from "../controllers/subcategoryController.js";

const subcategoryRoutes = Router();

// Public routes
subcategoryRoutes.get('/', getAllSubcategories);
subcategoryRoutes.get('/:subcategoryId', getSubcategoryById);

// Protected routes (require authentication)
subcategoryRoutes.post('/', isAuthorised, upload.single('image'), createSubcategory);
subcategoryRoutes.put('/:subcategoryId', isAuthorised, upload.single('image'), updateSubcategory);
subcategoryRoutes.delete('/:subcategoryId', isAuthorised, deleteSubcategory);

export default subcategoryRoutes; 