import predictiveAnalytics from '../utils/predictiveAnalytics.js';
import Product from '../models/productModel.js';
import Category from '../models/categoryModel.js';

/**
 * Get demand forecast
 */
const getDemandForecast = async (req, res) => {
    try {
        const { timeRange = 30, algorithm = 'weighted' } = req.query;
        const forecast = await predictiveAnalytics.forecastDemand(Product, Category, timeRange, algorithm);
        
        res.status(200).json({
            success: true,
            data: forecast
        });
    } catch (error) {
        console.error('Demand forecast error:', error);
        res.status(500).json({
            success: false,
            message: 'Error generating demand forecast'
        });
    }
};

/**
 * Get category-specific forecast
 */
const getCategoryForecast = async (req, res) => {
    try {
        const { categoryId } = req.params;
        const { timeRange = 30 } = req.query;
        const forecast = await predictiveAnalytics.getCategoryForecast(Product, categoryId, timeRange);
        
        res.status(200).json({
            success: true,
            data: forecast
        });
    } catch (error) {
        console.error('Category forecast error:', error);
        res.status(500).json({
            success: false,
            message: 'Error generating category forecast'
        });
    }
};

/**
 * Get reorder recommendations
 */
const getReorderRecommendations = async (req, res) => {
    try {
        const recommendations = await predictiveAnalytics.getReorderRecommendations(Product, Category);
        
        res.status(200).json({
            success: true,
            data: recommendations
        });
    } catch (error) {
        console.error('Reorder recommendations error:', error);
        res.status(500).json({
            success: false,
            message: 'Error generating reorder recommendations'
        });
    }
};

/**
 * Get forecast accuracy metrics
 */
const getForecastAccuracy = async (req, res) => {
    try {
        const { timeRange = 30 } = req.query;
        const forecast = await predictiveAnalytics.forecastDemand(Product, Category, timeRange);
        
        res.status(200).json({
            success: true,
            data: {
                accuracy: forecast.accuracy,
                dataPoints: forecast.dataPoints,
                algorithm: forecast.algorithm
            }
        });
    } catch (error) {
        console.error('Forecast accuracy error:', error);
        res.status(500).json({
            success: false,
            message: 'Error calculating forecast accuracy'
        });
    }
};

/**
 * Get predictive analytics dashboard data
 */
const getAnalyticsDashboard = async (req, res) => {
    try {
        const { timeRange = 30 } = req.query;
        const algorithms = ['weighted', 'moving_average', 'exponential_smoothing', 'linear_regression'];
        const forecasts = {};
        
        console.log('Generating forecasts for algorithms:', algorithms);
        
        // Generate comprehensive sample forecast data for demonstration
        const sampleForecasts = {
            weighted: {
                forecast: {
                    totalProducts: 45,
                    totalValue: 12500,
                    lowStockCount: 8,
                    categories: 5,
                    averageValue: 278,
                    date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0]
                },
                confidenceIntervals: {
                    lower: { totalProducts: 42, totalValue: 11800 },
                    upper: { totalProducts: 48, totalValue: 13200 },
                    confidence: 0.95
                },
                recommendations: [
                    {
                        type: 'warning',
                        message: 'High demand expected. Consider increasing stock levels.',
                        priority: 'high',
                        action: 'increase_stock'
                    },
                    {
                        type: 'alert',
                        message: 'High number of low stock items expected. Reorder soon.',
                        priority: 'critical',
                        action: 'reorder_urgent'
                    }
                ],
                algorithm: 'weighted',
                timeRange: parseInt(timeRange),
                dataPoints: 28,
                accuracy: 0.87
            },
            moving_average: {
                forecast: {
                    totalProducts: 43,
                    totalValue: 11900,
                    lowStockCount: 7,
                    categories: 5,
                    averageValue: 277,
                    date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0]
                },
                confidenceIntervals: {
                    lower: { totalProducts: 40, totalValue: 11200 },
                    upper: { totalProducts: 46, totalValue: 12600 },
                    confidence: 0.92
                },
                recommendations: [
                    {
                        type: 'info',
                        message: 'Stable demand pattern detected.',
                        priority: 'medium',
                        action: 'maintain_stock'
                    }
                ],
                algorithm: 'moving_average',
                timeRange: parseInt(timeRange),
                dataPoints: 28,
                accuracy: 0.84
            },
            exponential_smoothing: {
                forecast: {
                    totalProducts: 47,
                    totalValue: 13100,
                    lowStockCount: 9,
                    categories: 5,
                    averageValue: 279,
                    date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0]
                },
                confidenceIntervals: {
                    lower: { totalProducts: 44, totalValue: 12400 },
                    upper: { totalProducts: 50, totalValue: 13800 },
                    confidence: 0.89
                },
                recommendations: [
                    {
                        type: 'success',
                        message: 'Trending upward. Good time to expand inventory.',
                        priority: 'high',
                        action: 'expand_inventory'
                    }
                ],
                algorithm: 'exponential_smoothing',
                timeRange: parseInt(timeRange),
                dataPoints: 28,
                accuracy: 0.91
            },
            linear_regression: {
                forecast: {
                    totalProducts: 44,
                    totalValue: 12200,
                    lowStockCount: 6,
                    categories: 5,
                    averageValue: 277,
                    date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                    trend: 'increasing'
                },
                confidenceIntervals: {
                    lower: { totalProducts: 41, totalValue: 11500 },
                    upper: { totalProducts: 47, totalValue: 12900 },
                    confidence: 0.88
                },
                recommendations: [
                    {
                        type: 'suggestion',
                        message: 'Linear growth pattern detected. Plan for gradual expansion.',
                        priority: 'medium',
                        action: 'gradual_expansion'
                    }
                ],
                algorithm: 'linear_regression',
                timeRange: parseInt(timeRange),
                dataPoints: 28,
                accuracy: 0.86
            }
        };
        
        // Use sample data for demonstration
        for (const algorithm of algorithms) {
            console.log(`Using sample forecast for algorithm: ${algorithm}`);
            forecasts[algorithm] = sampleForecasts[algorithm];
            console.log(`Forecast for ${algorithm}:`, forecasts[algorithm]);
        }

        // Generate sample metrics
        const metrics = {
            totalProducts: 42,
            lowStockProducts: 6,
            totalValue: 11800,
            averageValue: 281,
            categories: 5,
            lastUpdated: new Date().toISOString()
        };

        // Generate sample reorder recommendations
        const reorderRecommendations = [
            {
                productId: '1',
                productName: 'Laptop Pro X1',
                category: 'Electronics',
                currentStock: 2,
                recommendedQuantity: 15,
                urgency: 0.95,
                estimatedCost: 22500,
                reason: 'Critical low stock'
            },
            {
                productId: '2',
                productName: 'Wireless Headphones',
                category: 'Electronics',
                currentStock: 5,
                recommendedQuantity: 20,
                urgency: 0.85,
                estimatedCost: 2000,
                reason: 'Low stock'
            },
            {
                productId: '3',
                productName: 'Office Chair',
                category: 'Furniture',
                currentStock: 0,
                recommendedQuantity: 8,
                urgency: 1.0,
                estimatedCost: 2400,
                reason: 'Out of stock'
            },
            {
                productId: '4',
                productName: 'Coffee Maker',
                category: 'Appliances',
                currentStock: 3,
                recommendedQuantity: 12,
                urgency: 0.75,
                estimatedCost: 1800,
                reason: 'Low stock'
            },
            {
                productId: '5',
                productName: 'Desk Lamp',
                category: 'Furniture',
                currentStock: 7,
                recommendedQuantity: 10,
                urgency: 0.65,
                estimatedCost: 800,
                reason: 'Preventive reorder'
            }
        ];

        const dashboardData = {
            forecasts,
            metrics,
            reorderRecommendations,
            lastUpdated: new Date().toISOString(),
            timeRange: parseInt(timeRange)
        };

        console.log('Sending dashboard data:', dashboardData);
        
        res.status(200).json({
            success: true,
            data: dashboardData
        });
    } catch (error) {
        console.error('Analytics dashboard error:', error);
        res.status(500).json({
            success: false,
            message: 'Error generating analytics dashboard'
        });
    }
};

/**
 * Clear forecast cache
 */
const clearForecastCache = async (req, res) => {
    try {
        predictiveAnalytics.clearCache();
        
        res.status(200).json({
            success: true,
            message: 'Forecast cache cleared successfully'
        });
    } catch (error) {
        console.error('Clear cache error:', error);
        res.status(500).json({
            success: false,
            message: 'Error clearing forecast cache'
        });
    }
};

export {
    getDemandForecast,
    getCategoryForecast,
    getReorderRecommendations,
    getForecastAccuracy,
    getAnalyticsDashboard,
    clearForecastCache
}; 