import chatModel from "../models/chatModel.js";
import userModel from "../models/userModel.js";
import productModel from "../models/productModel.js";
import categoryModel from "../models/categoryModel.js";
import subcategoryModel from "../models/subcategoryModel.js";
import geminiAI from "../utils/geminiAI.js";

/**
 * Get or create chat session for user
 */
const getChatSession = async (req, res) => {
    try {
        const { _id } = req.user;
        
        let chat = await chatModel.findOne({ userId: _id, isActive: true });
        
        if (!chat) {
            // Create new chat session with welcome message
            chat = new chatModel({
                userId: _id,
                messages: [{
                    sender: 'bot',
                    content: "Hello! 👋 I'm your intelligent inventory management assistant powered by AI. I can help you with:\n\n• 📦 Product information and stock levels\n• 📊 Inventory management and tracking\n• 📂 Category and subcategory organization\n• 👥 User management and permissions\n• 📈 System analytics and reports\n• ⚠️ Low stock alerts and notifications\n\nJust ask me anything about your inventory system!"
                }]
            });
            await chat.save();
        }
        
        res.status(200).json(chat);
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: error.message
        });
    }
};

/**
 * Send message to chatbot and get AI-powered response
 */
const sendMessage = async (req, res) => {
    try {
        const { _id } = req.user;
        const { message } = req.body;
        
        if (!message || message.trim() === '') {
            return res.status(400).json({
                message: "Message cannot be empty"
            });
        }
        
        // Get or create chat session
        let chat = await chatModel.findOne({ userId: _id, isActive: true });
        
        if (!chat) {
            chat = new chatModel({
                userId: _id,
                messages: []
            });
        }
        
        // Add user message
        chat.messages.push({
            sender: 'user',
            content: message.trim()
        });
        
        // Generate AI-powered response using Gemini
        const aiResponse = await geminiAI.generateResponse(_id, message.trim(), {
            userRole: req.user.role,
            businessType: 'inventory_management',
            inventorySize: 'medium'
        });
        
        const botResponse = aiResponse.message;
        
        // Add bot response
        chat.messages.push({
            sender: 'bot',
            content: botResponse
        });
        
        await chat.save();
        
        res.status(200).json({
            message: botResponse,
            chatId: chat._id
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: error.message
        });
    }
};

/**
 * Get chat history for user
 */
const getChatHistory = async (req, res) => {
    try {
        const { _id } = req.user;
        
        const chats = await chatModel.find({ userId: _id })
            .sort({ updatedAt: -1 })
            .limit(10);
        
        res.status(200).json(chats);
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: error.message
        });
    }
};

/**
 * Clear chat history
 */
const clearChatHistory = async (req, res) => {
    try {
        const { _id } = req.user;
        
        await chatModel.updateMany(
            { userId: _id },
            { isActive: false }
        );
        
        res.status(200).json({
            message: "Chat history cleared successfully"
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: error.message
        });
    }
};

export {
    getChatSession,
    sendMessage,
    getChatHistory,
    clearChatHistory
}; 