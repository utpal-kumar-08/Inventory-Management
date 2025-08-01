import { Router } from "express";
import isAuthorised from "../middleware/authMiddleware.js";
import { getChatSession, sendMessage, getChatHistory, clearChatHistory } from "../controllers/chatController.js";

const chatRoutes = Router();

// Chat routes
chatRoutes.get('/session', isAuthorised, getChatSession);
chatRoutes.post('/send', isAuthorised, sendMessage);
chatRoutes.get('/history', isAuthorised, getChatHistory);
chatRoutes.delete('/clear', isAuthorised, clearChatHistory);

export default chatRoutes; 