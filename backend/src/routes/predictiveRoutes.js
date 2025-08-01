import { Router } from "express";
import isAuthorised from "../middleware/authMiddleware.js";
import {
    getDemandForecast,
    getCategoryForecast,
    getReorderRecommendations,
    getForecastAccuracy,
    getAnalyticsDashboard,
    clearForecastCache
} from "../controllers/predictiveController.js";

const predictiveRoutes = Router();

// All routes require authentication
predictiveRoutes.use(isAuthorised);

// Demand forecasting
predictiveRoutes.get('/forecast', getDemandForecast);
predictiveRoutes.get('/forecast/category/:categoryId', getCategoryForecast);

// Reorder recommendations
predictiveRoutes.get('/reorder-recommendations', getReorderRecommendations);

// Analytics and accuracy
predictiveRoutes.get('/accuracy', getForecastAccuracy);
predictiveRoutes.get('/dashboard', getAnalyticsDashboard);

// Cache management
predictiveRoutes.delete('/cache', clearForecastCache);

export default predictiveRoutes; 