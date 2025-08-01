import mongoose from 'mongoose';

class PredictiveAnalytics {
    constructor() {
        this.models = new Map();
        this.forecastCache = new Map();
        this.cacheTimeout = 10 * 60 * 1000; // 10 minutes
    }

    /**
     * Main demand forecasting method
     */
    async forecastDemand(Product, Category, timeRange = 30, algorithm = 'weighted') {
        try {
            console.log('Starting demand forecasting...');
            
            // Get historical data
            const historicalData = await this.getHistoricalData(Product, timeRange);
            
            if (!historicalData || historicalData.length === 0) {
                return this.generateDefaultForecast();
            }

            // Apply selected forecasting algorithm
            let forecast;
            switch (algorithm) {
                case 'moving_average':
                    forecast = this.calculateMovingAverage(historicalData);
                    break;
                case 'exponential_smoothing':
                    forecast = this.calculateExponentialSmoothing(historicalData);
                    break;
                case 'linear_regression':
                    forecast = this.calculateLinearRegression(historicalData);
                    break;
                case 'seasonal':
                    forecast = this.calculateSeasonalForecast(historicalData);
                    break;
                case 'weighted':
                default:
                    forecast = this.calculateWeightedForecast(historicalData);
                    break;
            }

            // Calculate confidence intervals
            const confidenceIntervals = this.calculateConfidenceIntervals(forecast, historicalData);
            
            // Generate recommendations
            const recommendations = this.generateRecommendations(forecast, historicalData);
            
            // Cache results
            this.setCachedData('demand_forecast', {
                forecast,
                confidenceIntervals,
                recommendations,
                timestamp: new Date().toISOString()
            });

            return {
                forecast,
                confidenceIntervals,
                recommendations,
                algorithm,
                timeRange,
                dataPoints: historicalData.length,
                accuracy: this.calculateAccuracy(forecast, historicalData)
            };

        } catch (error) {
            console.error('Demand forecasting error:', error);
            return this.generateDefaultForecast();
        }
    }

    /**
     * Get historical sales data for forecasting
     */
    async getHistoricalData(Product, timeRange) {
        try {
            const endDate = new Date();
            const startDate = new Date();
            startDate.setDate(startDate.getDate() - timeRange);

            const products = await Product.find({
                createdAt: { $gte: startDate, $lte: endDate }
            }).select('name stock price category createdAt updatedAt').lean();

            // Group by day and calculate daily metrics
            const dailyData = {};
            products.forEach(product => {
                const date = new Date(product.createdAt).toISOString().split('T')[0];
                if (!dailyData[date]) {
                    dailyData[date] = {
                        date,
                        totalProducts: 0,
                        totalValue: 0,
                        lowStockCount: 0,
                        categories: new Set()
                    };
                }
                
                dailyData[date].totalProducts++;
                dailyData[date].totalValue += product.price * product.stock;
                if (product.stock < 10) dailyData[date].lowStockCount++;
                dailyData[date].categories.add(product.category);
            });

            // Convert to array and sort by date
            return Object.values(dailyData)
                .map(day => ({
                    ...day,
                    categories: day.categories.size,
                    averageValue: day.totalValue / day.totalProducts
                }))
                .sort((a, b) => new Date(a.date) - new Date(b.date));

        } catch (error) {
            console.error('Error getting historical data:', error);
            return [];
        }
    }

    /**
     * Weighted moving average forecasting
     */
    calculateWeightedForecast(data) {
        if (data.length < 3) return this.calculateSimpleAverage(data);

        const weights = [0.5, 0.3, 0.2]; // Recent data gets higher weight
        const recentData = data.slice(-3);
        
        const forecast = {
            totalProducts: 0,
            totalValue: 0,
            lowStockCount: 0,
            categories: 0
        };

        recentData.forEach((day, index) => {
            const weight = weights[index];
            forecast.totalProducts += day.totalProducts * weight;
            forecast.totalValue += day.totalValue * weight;
            forecast.lowStockCount += day.lowStockCount * weight;
            forecast.categories += day.categories * weight;
        });

        return {
            ...forecast,
            averageValue: forecast.totalValue / forecast.totalProducts,
            date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0] // Tomorrow
        };
    }

    /**
     * Simple moving average
     */
    calculateMovingAverage(data) {
        if (data.length < 7) return this.calculateSimpleAverage(data);

        const window = 7; // 7-day moving average
        const recentData = data.slice(-window);
        
        const forecast = {
            totalProducts: 0,
            totalValue: 0,
            lowStockCount: 0,
            categories: 0
        };

        recentData.forEach(day => {
            forecast.totalProducts += day.totalProducts;
            forecast.totalValue += day.totalValue;
            forecast.lowStockCount += day.lowStockCount;
            forecast.categories += day.categories;
        });

        const count = recentData.length;
        return {
            totalProducts: Math.round(forecast.totalProducts / count),
            totalValue: Math.round(forecast.totalValue / count),
            lowStockCount: Math.round(forecast.lowStockCount / count),
            categories: Math.round(forecast.categories / count),
            averageValue: forecast.totalValue / (forecast.totalProducts * count),
            date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0]
        };
    }

    /**
     * Exponential smoothing
     */
    calculateExponentialSmoothing(data) {
        if (data.length < 2) return this.calculateSimpleAverage(data);

        const alpha = 0.3; // Smoothing factor
        let smoothed = { ...data[0] };

        for (let i = 1; i < data.length; i++) {
            smoothed.totalProducts = alpha * data[i].totalProducts + (1 - alpha) * smoothed.totalProducts;
            smoothed.totalValue = alpha * data[i].totalValue + (1 - alpha) * smoothed.totalValue;
            smoothed.lowStockCount = alpha * data[i].lowStockCount + (1 - alpha) * smoothed.lowStockCount;
            smoothed.categories = alpha * data[i].categories + (1 - alpha) * smoothed.categories;
        }

        return {
            ...smoothed,
            averageValue: smoothed.totalValue / smoothed.totalProducts,
            date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0]
        };
    }

    /**
     * Linear regression forecasting
     */
    calculateLinearRegression(data) {
        if (data.length < 3) return this.calculateSimpleAverage(data);

        const n = data.length;
        const xValues = Array.from({ length: n }, (_, i) => i);
        
        // Calculate means
        const xMean = xValues.reduce((sum, x) => sum + x, 0) / n;
        const yMean = data.reduce((sum, day) => sum + day.totalProducts, 0) / n;
        
        // Calculate slope and intercept
        let numerator = 0;
        let denominator = 0;
        
        for (let i = 0; i < n; i++) {
            numerator += (xValues[i] - xMean) * (data[i].totalProducts - yMean);
            denominator += (xValues[i] - xMean) ** 2;
        }
        
        const slope = denominator !== 0 ? numerator / denominator : 0;
        const intercept = yMean - slope * xMean;
        
        // Forecast next value
        const nextX = n;
        const forecastValue = slope * nextX + intercept;
        
        return {
            totalProducts: Math.max(0, Math.round(forecastValue)),
            totalValue: Math.round(forecastValue * (data[n-1]?.averageValue || 100)),
            lowStockCount: Math.round(forecastValue * 0.1), // Assume 10% low stock
            categories: Math.round(data[n-1]?.categories || 1),
            averageValue: data[n-1]?.averageValue || 100,
            date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            trend: slope > 0 ? 'increasing' : slope < 0 ? 'decreasing' : 'stable'
        };
    }

    /**
     * Seasonal forecasting (weekly patterns)
     */
    calculateSeasonalForecast(data) {
        if (data.length < 7) return this.calculateSimpleAverage(data);

        // Group by day of week
        const weeklyPattern = {};
        data.forEach(day => {
            const dayOfWeek = new Date(day.date).getDay();
            if (!weeklyPattern[dayOfWeek]) {
                weeklyPattern[dayOfWeek] = [];
            }
            weeklyPattern[dayOfWeek].push(day);
        });

        // Calculate average for each day of week
        const seasonalAverages = {};
        Object.keys(weeklyPattern).forEach(dayOfWeek => {
            const days = weeklyPattern[dayOfWeek];
            seasonalAverages[dayOfWeek] = {
                totalProducts: days.reduce((sum, day) => sum + day.totalProducts, 0) / days.length,
                totalValue: days.reduce((sum, day) => sum + day.totalValue, 0) / days.length,
                lowStockCount: days.reduce((sum, day) => sum + day.lowStockCount, 0) / days.length,
                categories: days.reduce((sum, day) => sum + day.categories, 0) / days.length
            };
        });

        // Forecast for tomorrow
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const dayOfWeek = tomorrow.getDay();
        const forecast = seasonalAverages[dayOfWeek] || seasonalAverages[0];

        return {
            ...forecast,
            averageValue: forecast.totalValue / forecast.totalProducts,
            date: tomorrow.toISOString().split('T')[0],
            pattern: 'seasonal'
        };
    }

    /**
     * Simple average fallback
     */
    calculateSimpleAverage(data) {
        if (data.length === 0) return this.generateDefaultForecast();

        const total = data.reduce((sum, day) => ({
            totalProducts: sum.totalProducts + day.totalProducts,
            totalValue: sum.totalValue + day.totalValue,
            lowStockCount: sum.lowStockCount + day.lowStockCount,
            categories: sum.categories + day.categories
        }), { totalProducts: 0, totalValue: 0, lowStockCount: 0, categories: 0 });

        const count = data.length;
        return {
            totalProducts: Math.round(total.totalProducts / count),
            totalValue: Math.round(total.totalValue / count),
            lowStockCount: Math.round(total.lowStockCount / count),
            categories: Math.round(total.categories / count),
            averageValue: total.totalValue / (total.totalProducts * count),
            date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0]
        };
    }

    /**
     * Calculate confidence intervals
     */
    calculateConfidenceIntervals(forecast, historicalData) {
        if (historicalData.length < 2) {
            return {
                lower: { ...forecast, totalProducts: Math.max(0, forecast.totalProducts - 2) },
                upper: { ...forecast, totalProducts: forecast.totalProducts + 2 },
                confidence: 0.8
            };
        }

        // Calculate standard deviation
        const values = historicalData.map(day => day.totalProducts);
        const mean = values.reduce((sum, val) => sum + val, 0) / values.length;
        const variance = values.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / values.length;
        const stdDev = Math.sqrt(variance);

        return {
            lower: {
                ...forecast,
                totalProducts: Math.max(0, Math.round(forecast.totalProducts - 1.96 * stdDev)),
                totalValue: Math.max(0, Math.round(forecast.totalValue - 1.96 * stdDev * forecast.averageValue))
            },
            upper: {
                ...forecast,
                totalProducts: Math.round(forecast.totalProducts + 1.96 * stdDev),
                totalValue: Math.round(forecast.totalValue + 1.96 * stdDev * forecast.averageValue)
            },
            confidence: 0.95
        };
    }

    /**
     * Generate recommendations based on forecast
     */
    generateRecommendations(forecast, historicalData) {
        const recommendations = [];
        const recentData = historicalData.slice(-7);
        const avgProducts = recentData.reduce((sum, day) => sum + day.totalProducts, 0) / recentData.length;

        // Stock level recommendations
        if (forecast.totalProducts > avgProducts * 1.2) {
            recommendations.push({
                type: 'warning',
                message: 'High demand expected. Consider increasing stock levels.',
                priority: 'high',
                action: 'increase_stock'
            });
        } else if (forecast.totalProducts < avgProducts * 0.8) {
            recommendations.push({
                type: 'info',
                message: 'Lower demand expected. Consider reducing stock levels.',
                priority: 'medium',
                action: 'reduce_stock'
            });
        }

        // Low stock alerts
        if (forecast.lowStockCount > avgProducts * 0.15) {
            recommendations.push({
                type: 'alert',
                message: 'High number of low stock items expected. Reorder soon.',
                priority: 'critical',
                action: 'reorder_urgent'
            });
        }

        // Category diversification
        if (forecast.categories < 3) {
            recommendations.push({
                type: 'suggestion',
                message: 'Consider diversifying product categories.',
                priority: 'low',
                action: 'diversify_categories'
            });
        }

        // Value optimization
        if (forecast.averageValue < 50) {
            recommendations.push({
                type: 'suggestion',
                message: 'Consider adding higher-value products.',
                priority: 'medium',
                action: 'add_premium_products'
            });
        }

        return recommendations;
    }

    /**
     * Calculate forecast accuracy
     */
    calculateAccuracy(forecast, historicalData) {
        if (historicalData.length < 2) return 0.7;

        const recentData = historicalData.slice(-5);
        const actualValues = recentData.map(day => day.totalProducts);
        const predictedValues = actualValues.map((_, index) => {
            const data = historicalData.slice(0, -5 + index);
            return this.calculateWeightedForecast(data).totalProducts;
        });

        const mape = this.calculateMAPE(actualValues, predictedValues);
        return Math.max(0, 1 - mape);
    }

    /**
     * Calculate Mean Absolute Percentage Error
     */
    calculateMAPE(actual, predicted) {
        if (actual.length !== predicted.length) return 0.3;

        const errors = actual.map((actualVal, index) => {
            const predictedVal = predicted[index];
            return actualVal !== 0 ? Math.abs((actualVal - predictedVal) / actualVal) : 0;
        });

        return errors.reduce((sum, error) => sum + error, 0) / errors.length;
    }

    /**
     * Generate default forecast when no data available
     */
    generateDefaultForecast() {
        return {
            forecast: {
                totalProducts: 10,
                totalValue: 1000,
                lowStockCount: 1,
                categories: 2,
                averageValue: 100,
                date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0]
            },
            confidenceIntervals: {
                lower: { totalProducts: 8, totalValue: 800 },
                upper: { totalProducts: 12, totalValue: 1200 },
                confidence: 0.8
            },
            recommendations: [{
                type: 'info',
                message: 'Insufficient data for accurate forecasting. Add more products to improve predictions.',
                priority: 'medium',
                action: 'add_more_data'
            }],
            algorithm: 'default',
            timeRange: 30,
            dataPoints: 0,
            accuracy: 0.5
        };
    }

    /**
     * Cache management
     */
    getCachedData(key) {
        const cached = this.forecastCache.get(key);
        if (cached && Date.now() - new Date(cached.timestamp).getTime() < this.cacheTimeout) {
            return cached.data;
        }
        return null;
    }

    setCachedData(key, data) {
        this.forecastCache.set(key, {
            data,
            timestamp: new Date().toISOString()
        });
    }

    clearCache() {
        this.forecastCache.clear();
    }

    /**
     * Get forecast for specific product category
     */
    async getCategoryForecast(Product, categoryId, timeRange = 30) {
        try {
            const endDate = new Date();
            const startDate = new Date();
            startDate.setDate(startDate.getDate() - timeRange);

            const products = await Product.find({
                category: categoryId,
                createdAt: { $gte: startDate, $lte: endDate }
            }).select('name stock price createdAt').lean();

            if (products.length === 0) {
                return this.generateDefaultForecast();
            }

            // Group by day
            const dailyData = {};
            products.forEach(product => {
                const date = new Date(product.createdAt).toISOString().split('T')[0];
                if (!dailyData[date]) {
                    dailyData[date] = { count: 0, totalValue: 0, lowStock: 0 };
                }
                dailyData[date].count++;
                dailyData[date].totalValue += product.price * product.stock;
                if (product.stock < 10) dailyData[date].lowStock++;
            });

            const data = Object.values(dailyData).sort((a, b) => new Date(a.date) - new Date(b.date));
            const forecast = this.calculateWeightedForecast(data);

            return {
                categoryId,
                forecast,
                confidenceIntervals: this.calculateConfidenceIntervals(forecast, data),
                recommendations: this.generateRecommendations(forecast, data),
                dataPoints: data.length
            };

        } catch (error) {
            console.error('Category forecast error:', error);
            return this.generateDefaultForecast();
        }
    }

    /**
     * Get reorder recommendations
     */
    async getReorderRecommendations(Product, Category) {
        try {
            const products = await Product.find({ stock: { $lt: 10 } }).lean();
            const categories = await Category.find().lean();
            
            const recommendations = products.map(product => {
                const category = categories.find(cat => cat._id.toString() === product.category?.toString());
                const forecast = this.calculateReorderQuantity(product.stock, product.price);
                
                return {
                    productId: product._id,
                    productName: product.name,
                    category: category?.name || 'Unknown',
                    currentStock: product.stock,
                    recommendedQuantity: forecast.quantity,
                    urgency: forecast.urgency,
                    estimatedCost: forecast.quantity * product.price,
                    reason: forecast.reason
                };
            });

            return recommendations.sort((a, b) => b.urgency - a.urgency);

        } catch (error) {
            console.error('Reorder recommendations error:', error);
            return [];
        }
    }

    /**
     * Calculate reorder quantity
     */
    calculateReorderQuantity(currentStock, price) {
        const baseQuantity = Math.max(10, Math.ceil(50 / price)); // Minimum 10 units or $50 worth
        
        if (currentStock === 0) {
            return {
                quantity: baseQuantity * 2,
                urgency: 1.0,
                reason: 'Out of stock'
            };
        } else if (currentStock <= 2) {
            return {
                quantity: baseQuantity * 1.5,
                urgency: 0.9,
                reason: 'Critical low stock'
            };
        } else if (currentStock <= 5) {
            return {
                quantity: baseQuantity,
                urgency: 0.7,
                reason: 'Low stock'
            };
        } else {
            return {
                quantity: Math.ceil(baseQuantity * 0.5),
                urgency: 0.3,
                reason: 'Preventive reorder'
            };
        }
    }
}

// Create singleton instance
const predictiveAnalytics = new PredictiveAnalytics();

export default predictiveAnalytics; 