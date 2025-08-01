import { Router } from "express";
import isAuthorised from "../middleware/authMiddleware.js";
<<<<<<< HEAD
import { addNewProduct, updateProduct, deleteProduct, getAllProduct, getProductById } from "../controllers/productController.js";


const productRoutes = Router();

//  all get routes
productRoutes.get('/:id', isAuthorised, getProductById);
productRoutes.get('/', isAuthorised, getAllProduct);

//  all post routes 
productRoutes.post('/create', isAuthorised, addNewProduct);

//  all put/update routes 
productRoutes.patch('/update/:id', isAuthorised, updateProduct);

//  all delete routes 
productRoutes.delete('/delete/:id', isAuthorised, deleteProduct);


=======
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
>>>>>>> master

export default productRoutes;