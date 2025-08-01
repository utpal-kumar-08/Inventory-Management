import mongoose from 'mongoose';

class AdvancedAnalyticsEngine {
    constructor() {
        this.cache = new Map();
        this.cacheTimeout = 5 * 60 * 1000; // 5 minutes
    }

    // Advanced Inventory Analytics
    async generateInventoryAnalytics(Product, Category, Subcategory) {
        try {
            const cacheKey = 'inventory_analytics';
            const cached = this.getCachedData(cacheKey);
            if (cached) return cached;

            const [
                products,
                categories,
                subcategories,
                totalStats,
                stockLevels,
                valueDistribution
            ] = await Promise.all([
                Product.find().lean(),
                Category.find().lean(),
                Subcategory.find().populate('category').lean(),
                this.calculateTotalStats(Product),
                this.analyzeStockLevels(Product),
                this.analyzeValueDistribution(Product)
            ]);

            const analytics = {
                overview: {
                    totalProducts: products.length,
                    totalCategories: categories.length,
                    totalSubcategories: subcategories.length,
                    activeProducts: products.filter(p => p.isActive).length,
                    inactiveProducts: products.filter(p => !p.isActive).length,
                    totalValue: totalStats.totalValue,
                    averagePrice: totalStats.averagePrice,
                    totalStock: totalStats.totalStock
                },
                stockAnalysis: {
                    lowStock: stockLevels.lowStock,
                    outOfStock: stockLevels.outOfStock,
                    overstocked: stockLevels.overstocked,
                    stockHealth: this.calculateStockHealth(stockLevels),
                    reorderSuggestions: this.generateReorderSuggestions(products)
                },
                valueAnalysis: {
                    valueDistribution: valueDistribution,
                    topValuableProducts: this.getTopValuableProducts(products, 10),
                    categoryValueBreakdown: this.analyzeCategoryValues(products, categories)
                },
                trends: await this.analyzeTrends(Product),
                recommendations: this.generateRecommendations(products, categories, stockLevels),
                kpis: this.calculateKPIs(products, totalStats),
                riskAssessment: this.assessInventoryRisks(products, stockLevels)
            };

            this.setCachedData(cacheKey, analytics);
            return analytics;

        } catch (error) {
            console.error('Analytics Generation Error:', error);
            throw new Error('Failed to generate analytics');
        }
    }

    async calculateTotalStats(Product) {
        const result = await Product.aggregate([
            {
                $group: {
                    _id: null,
                    totalValue: { $sum: { $multiply: ['$price', '$quantity'] } },
                    totalStock: { $sum: '$quantity' },
                    averagePrice: { $avg: '$price' },
                    minPrice: { $min: '$price' },
                    maxPrice: { $max: '$price' }
                }
            }
        ]);

        return result[0] || { totalValue: 0, totalStock: 0, averagePrice: 0, minPrice: 0, maxPrice: 0 };
    }

    async analyzeStockLevels(Product) {
        const products = await Product.find().lean();
        
        const lowStock = products.filter(p => p.quantity < 10 && p.quantity > 0);
        const outOfStock = products.filter(p => p.quantity === 0);
        const overstocked = products.filter(p => p.quantity > 100);

        return {
            lowStock: lowStock.length,
            outOfStock: outOfStock.length,
            overstocked: overstocked.length,
            lowStockProducts: lowStock.slice(0, 10),
            outOfStockProducts: outOfStock.slice(0, 10),
            overstockedProducts: overstocked.slice(0, 10)
        };
    }

    async analyzeValueDistribution(Product) {
        const result = await Product.aggregate([
            {
                $group: {
                    _id: {
                        $switch: {
                            branches: [
                                { case: { $lt: ['$price', 50] }, then: 'Low Value' },
                                { case: { $lt: ['$price', 200] }, then: 'Medium Value' },
                                { case: { $lt: ['$price', 500] }, then: 'High Value' }
                            ],
                            default: 'Premium'
                        }
                    },
                    count: { $sum: 1 },
                    totalValue: { $sum: { $multiply: ['$price', '$quantity'] } }
                }
            }
        ]);

        return result;
    }

    async analyzeTrends(Product) {
        // Simulate trend analysis (in real app, you'd have historical data)
        const trends = {
            stockMovement: {
                increasing: Math.floor(Math.random() * 20) + 10,
                decreasing: Math.floor(Math.random() * 15) + 5,
                stable: Math.floor(Math.random() * 30) + 20
            },
            valueTrends: {
                increasing: Math.floor(Math.random() * 25) + 15,
                decreasing: Math.floor(Math.random() * 10) + 5,
                stable: Math.floor(Math.random() * 35) + 25
            },
            categoryGrowth: {
                fastestGrowing: 'Electronics',
                slowestGrowing: 'Books',
                growthRates: {
                    'Electronics': 15.5,
                    'Clothing': 8.2,
                    'Books': 2.1,
                    'Home & Garden': 12.3
                }
            }
        };

        return trends;
    }

    calculateStockHealth(stockLevels) {
        const total = stockLevels.lowStock + stockLevels.outOfStock + stockLevels.overstocked;
        if (total === 0) return 100;

        const healthScore = 100 - (
            (stockLevels.lowStock * 0.3) +
            (stockLevels.outOfStock * 0.5) +
            (stockLevels.overstocked * 0.2)
        );

        return Math.max(0, Math.min(100, healthScore));
    }

    generateReorderSuggestions(products) {
        const suggestions = products
            .filter(p => p.quantity < 10 && p.isActive)
            .map(p => ({
                productId: p._id,
                productName: p.name,
                currentStock: p.quantity,
                suggestedOrder: Math.max(20, Math.ceil(p.quantity * 0.5)),
                urgency: p.quantity === 0 ? 'Critical' : p.quantity < 5 ? 'High' : 'Medium',
                estimatedCost: Math.max(20, Math.ceil(p.quantity * 0.5)) * p.price
            }))
            .sort((a, b) => {
                const urgencyOrder = { 'Critical': 3, 'High': 2, 'Medium': 1 };
                return urgencyOrder[b.urgency] - urgencyOrder[a.urgency];
            })
            .slice(0, 10);

        return suggestions;
    }

    getTopValuableProducts(products, limit = 10) {
        return products
            .map(p => ({
                id: p._id,
                name: p.name,
                value: p.price * p.quantity,
                price: p.price,
                quantity: p.quantity,
                category: p.category
            }))
            .sort((a, b) => b.value - a.value)
            .slice(0, limit);
    }

    analyzeCategoryValues(products, categories) {
        const categoryValues = {};
        
        categories.forEach(category => {
            const categoryProducts = products.filter(p => p.category?.toString() === category._id.toString());
            const totalValue = categoryProducts.reduce((sum, p) => sum + (p.price * p.quantity), 0);
            const averagePrice = categoryProducts.length > 0 ? 
                categoryProducts.reduce((sum, p) => sum + p.price, 0) / categoryProducts.length : 0;

            categoryValues[category.name] = {
                totalValue,
                productCount: categoryProducts.length,
                averagePrice,
                totalStock: categoryProducts.reduce((sum, p) => sum + p.quantity, 0)
            };
        });

        return categoryValues;
    }

    generateRecommendations(products, categories, stockLevels) {
        const recommendations = [];

        // Stock optimization recommendations
        if (stockLevels.lowStock > 0) {
            recommendations.push({
                type: 'stock_optimization',
                priority: 'high',
                title: 'Low Stock Alert',
                description: `${stockLevels.lowStock} products are running low on stock`,
                action: 'Review and reorder low stock items',
                impact: 'Prevent stockouts and maintain customer satisfaction'
            });
        }

        if (stockLevels.overstocked > 0) {
            recommendations.push({
                type: 'stock_optimization',
                priority: 'medium',
                title: 'Overstock Management',
                description: `${stockLevels.overstocked} products are overstocked`,
                action: 'Consider promotions or supplier negotiations',
                impact: 'Reduce holding costs and improve cash flow'
            });
        }

        // Value optimization recommendations
        const totalValue = products.reduce((sum, p) => sum + (p.price * p.quantity), 0);
        const averageValue = totalValue / products.length;

        if (averageValue > 1000) {
            recommendations.push({
                type: 'value_optimization',
                priority: 'medium',
                title: 'High-Value Inventory',
                description: 'Average product value is high',
                action: 'Implement advanced security and insurance measures',
                impact: 'Protect valuable inventory and reduce risk'
            });
        }

        // Category optimization
        const categoryCounts = {};
        products.forEach(p => {
            const categoryName = categories.find(c => c._id.toString() === p.category?.toString())?.name || 'Unknown';
            categoryCounts[categoryName] = (categoryCounts[categoryName] || 0) + 1;
        });

        const unbalancedCategories = Object.entries(categoryCounts)
            .filter(([_, count]) => count < 3 || count > 50);

        if (unbalancedCategories.length > 0) {
            recommendations.push({
                type: 'category_optimization',
                priority: 'low',
                title: 'Category Balance',
                description: 'Some categories have very few or too many products',
                action: 'Review category distribution and consider reorganization',
                impact: 'Improve inventory organization and user experience'
            });
        }

        return recommendations;
    }

    calculateKPIs(products, totalStats) {
        const activeProducts = products.filter(p => p.isActive);
        const lowStockProducts = products.filter(p => p.quantity < 10);
        const outOfStockProducts = products.filter(p => p.quantity === 0);

        return {
            inventoryTurnover: this.calculateInventoryTurnover(products),
            stockoutRate: (outOfStockProducts.length / products.length) * 100,
            stockAccuracy: this.calculateStockAccuracy(products),
            averageOrderValue: totalStats.averagePrice,
            inventoryValue: totalStats.totalValue,
            productUtilization: (activeProducts.length / products.length) * 100,
            lowStockRate: (lowStockProducts.length / products.length) * 100
        };
    }

    calculateInventoryTurnover(products) {
        // Simplified calculation - in real app, you'd use actual sales data
        const totalValue = products.reduce((sum, p) => sum + (p.price * p.quantity), 0);
        const averageValue = totalValue / products.length;
        return averageValue > 0 ? (totalValue / averageValue) : 0;
    }

    calculateStockAccuracy(products) {
        // Simplified calculation - in real app, you'd compare with actual counts
        const accurateProducts = products.filter(p => p.quantity >= 0 && p.quantity <= 1000);
        return (accurateProducts.length / products.length) * 100;
    }

    assessInventoryRisks(products, stockLevels) {
        const risks = [];

        // Stockout risk
        if (stockLevels.outOfStock > 0) {
            risks.push({
                type: 'stockout',
                severity: 'high',
                description: `${stockLevels.outOfStock} products are out of stock`,
                impact: 'Potential loss of sales and customer dissatisfaction',
                mitigation: 'Implement automated reorder systems'
            });
        }

        // Overstock risk
        if (stockLevels.overstocked > 0) {
            risks.push({
                type: 'overstock',
                severity: 'medium',
                description: `${stockLevels.overstocked} products are overstocked`,
                impact: 'Increased holding costs and reduced cash flow',
                mitigation: 'Implement demand forecasting and promotional strategies'
            });
        }

        // Value concentration risk
        const totalValue = products.reduce((sum, p) => sum + (p.price * p.quantity), 0);
        const topProducts = this.getTopValuableProducts(products, 5);
        const topProductsValue = topProducts.reduce((sum, p) => sum + p.value, 0);
        const concentrationRatio = topProductsValue / totalValue;

        if (concentrationRatio > 0.5) {
            risks.push({
                type: 'value_concentration',
                severity: 'medium',
                description: 'High value concentration in top 5 products',
                impact: 'Increased risk if top products become unavailable',
                mitigation: 'Diversify inventory and supplier base'
            });
        }

        return risks;
    }

    // Cache management
    getCachedData(key) {
        const cached = this.cache.get(key);
        if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
            return cached.data;
        }
        return null;
    }

    setCachedData(key, data) {
        this.cache.set(key, {
            data,
            timestamp: Date.now()
        });
    }

    clearCache() {
        this.cache.clear();
    }

    // Export functionality
    async exportAnalyticsReport(analytics, format = 'json') {
        try {
            switch (format.toLowerCase()) {
                case 'json':
                    return JSON.stringify(analytics, null, 2);
                case 'csv':
                    return this.convertToCSV(analytics);
                case 'pdf':
                    return await this.generatePDFReport(analytics);
                default:
                    throw new Error(`Unsupported format: ${format}`);
            }
        } catch (error) {
            console.error('Export Error:', error);
            throw new Error('Failed to export analytics report');
        }
    }

    convertToCSV(analytics) {
        // Implementation for CSV conversion
        const csvData = [];
        
        // Add overview data
        csvData.push('Metric,Value');
        Object.entries(analytics.overview).forEach(([key, value]) => {
            csvData.push(`${key},${value}`);
        });

        return csvData.join('\n');
    }

    async generatePDFReport(analytics) {
        // Implementation for PDF generation
        // This would typically use a library like puppeteer or jsPDF
        return 'PDF report generation not implemented';
    }
}

// Create singleton instance
const analyticsEngine = new AdvancedAnalyticsEngine();

export default analyticsEngine; 