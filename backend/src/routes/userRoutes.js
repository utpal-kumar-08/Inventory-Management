import { Router } from "express";
import isAuthorised from "../middleware/authMiddleware.js";
<<<<<<< HEAD
import { getUserProfile, isLoggedIn, loginUser, logoutUser, registerNewUser, updateUserProfile } from "../controllers/userController.js";
=======
import { getUserProfile, isLoggedIn, loginUser, logoutUser, registerNewUser, updateUserProfile, getAllUsers, updateUserStatus, deleteUser } from "../controllers/userController.js";
>>>>>>> master


const userRoutes = Router();

userRoutes.post('/register', registerNewUser);
userRoutes.post('/login', loginUser);
userRoutes.post('/logout', isAuthorised, logoutUser);

userRoutes.get('/is-logged-in', isLoggedIn);
userRoutes.get('/profile', isAuthorised, getUserProfile)
<<<<<<< HEAD

userRoutes.put('/profile', isAuthorised, updateUserProfile);
=======
userRoutes.get('/logged', isLoggedIn); // Alias for frontend compatibility
userRoutes.get('/get-user', isAuthorised, getUserProfile); // Alias for frontend compatibility

// Admin user management routes
userRoutes.get('/all', isAuthorised, getAllUsers);
userRoutes.put('/:id/status', isAuthorised, updateUserStatus);
userRoutes.delete('/:id', isAuthorised, deleteUser);

userRoutes.put('/profile', isAuthorised, updateUserProfile);
userRoutes.patch('/update-user', isAuthorised, updateUserProfile); // Alias for frontend compatibility
userRoutes.patch('/change-password', isAuthorised, updateUserProfile); // Alias for frontend compatibility
>>>>>>> master



export default userRoutes;