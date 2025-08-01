# Predictive Analytics for Demand Forecasting

## 🚀 Overview

This implementation provides advanced predictive analytics for demand forecasting in the inventory management system. It helps prevent stockouts and overstocking by analyzing historical data and predicting future demand patterns.

## ✨ Features

### 🔮 Demand Forecasting
- **Multiple Algorithms**: Weighted Average, Moving Average, Exponential Smoothing, Linear Regression, Seasonal
- **Time Range Flexibility**: 7, 14, 30, 60, 90 days
- **Confidence Intervals**: Statistical confidence bounds for predictions
- **Accuracy Metrics**: MAPE (Mean Absolute Percentage Error) calculation

### 📊 Analytics Dashboard
- **Interactive Charts**: Line, Bar, and Doughnut charts using Chart.js
- **Algorithm Comparison**: Side-by-side comparison of different forecasting methods
- **Real-time Updates**: Live data refresh capabilities
- **Responsive Design**: Works on all device sizes

### 🎯 Reorder Recommendations
- **Smart Prioritization**: Urgency-based recommendations (Critical, High, Medium, Low)
- **Cost Optimization**: Estimated reorder costs and quantities
- **Category Analysis**: Category-specific forecasting
- **Stock Level Monitoring**: Automatic low stock detection

## 🏗️ Architecture

### Backend Components

#### 1. Predictive Analytics Engine (`backend/src/utils/predictiveAnalytics.js`)
```javascript
class PredictiveAnalytics {
    // Core forecasting methods
    async forecastDemand(Product, Category, timeRange, algorithm)
    async getCategoryForecast(Product, categoryId, timeRange)
    async getReorderRecommendations(Product, Category)
    
    // Algorithm implementations
    calculateWeightedForecast(data)
    calculateMovingAverage(data)
    calculateExponentialSmoothing(data)
    calculateLinearRegression(data)
    calculateSeasonalForecast(data)
    
    // Utility methods
    calculateConfidenceIntervals(forecast, historicalData)
    generateRecommendations(forecast, historicalData)
    calculateAccuracy(forecast, historicalData)
}
```

#### 2. API Controller (`backend/src/controllers/predictiveController.js`)
- `getDemandForecast()` - Main forecasting endpoint
- `getCategoryForecast()` - Category-specific forecasts
- `getReorderRecommendations()` - Smart reorder suggestions
- `getForecastAccuracy()` - Accuracy metrics
- `getAnalyticsDashboard()` - Comprehensive dashboard data
- `clearForecastCache()` - Cache management

#### 3. Routes (`backend/src/routes/predictiveRoutes.js`)
```
GET /api/v1/predictive/forecast
GET /api/v1/predictive/forecast/category/:categoryId
GET /api/v1/predictive/reorder-recommendations
GET /api/v1/predictive/accuracy
GET /api/v1/predictive/dashboard
DELETE /api/v1/predictive/cache
```

### Frontend Components

#### 1. Predictive Analytics Dashboard (`frontend/src/pages/AdminDashboard/PredictiveAnalytics.jsx`)
- **Interactive Controls**: Time range and algorithm selection
- **Tabbed Interface**: Forecast, Comparison, Recommendations, Accuracy
- **Real-time Charts**: Chart.js integration with responsive design
- **Dark Mode Support**: Full theme compatibility

## 📈 Algorithms Explained

### 1. Weighted Average
- **Method**: Recent data gets higher weight (50%, 30%, 20%)
- **Best For**: Trending data with recent patterns
- **Formula**: `Forecast = (0.5 × Recent + 0.3 × Medium + 0.2 × Old)`

### 2. Moving Average
- **Method**: Simple average of last N periods
- **Best For**: Stable, non-trending data
- **Formula**: `Forecast = Σ(Last N Values) / N`

### 3. Exponential Smoothing
- **Method**: Weighted average with exponential decay
- **Best For**: Data with trends and seasonality
- **Formula**: `Forecast = α × Current + (1-α) × Previous Forecast`

### 4. Linear Regression
- **Method**: Statistical trend analysis
- **Best For**: Clear linear trends
- **Formula**: `Forecast = Slope × Time + Intercept`

### 5. Seasonal Forecasting
- **Method**: Pattern recognition by day of week
- **Best For**: Weekly patterns and seasonality
- **Formula**: `Forecast = Average(Same Day of Week)`

## 🎯 Reorder Recommendations

### Urgency Levels
- **Critical (≥90%)**: Out of stock or very low stock
- **High (70-89%)**: Low stock requiring immediate attention
- **Medium (50-69%)**: Moderate stock levels
- **Low (<50%)**: Preventive reordering

### Smart Calculations
```javascript
calculateReorderQuantity(currentStock, price) {
    const baseQuantity = Math.max(10, Math.ceil(50 / price));
    
    if (currentStock === 0) {
        return { quantity: baseQuantity * 2, urgency: 1.0 };
    } else if (currentStock <= 2) {
        return { quantity: baseQuantity * 1.5, urgency: 0.9 };
    }
    // ... more logic
}
```

## 📊 Dashboard Features

### 1. Forecast Tab
- **Line Chart**: Current vs Forecasted values
- **Metrics Cards**: Key performance indicators
- **Algorithm Details**: Accuracy and configuration info

### 2. Comparison Tab
- **Bar Chart**: Side-by-side algorithm comparison
- **Performance Metrics**: Accuracy across algorithms
- **Recommendations**: Best algorithm suggestions

### 3. Recommendations Tab
- **Doughnut Chart**: Recommendations by urgency level
- **Priority List**: Detailed reorder suggestions
- **Cost Analysis**: Estimated reorder costs

### 4. Accuracy Tab
- **Metrics Overview**: Total products, low stock, total value
- **Accuracy Score**: MAPE-based accuracy calculation
- **Improvement Tips**: Suggestions for better accuracy

## 🔧 Configuration

### Environment Variables
```env
GEMINI_API_KEY=your_gemini_api_key
DB_URL=your_mongodb_connection_string
```

### API Parameters
```javascript
// Demand Forecast
GET /api/v1/predictive/forecast?timeRange=30&algorithm=weighted

// Category Forecast
GET /api/v1/predictive/forecast/category/:categoryId?timeRange=30

// Dashboard
GET /api/v1/predictive/dashboard?timeRange=30
```

## 📈 Usage Examples

### 1. Basic Forecast Request
```javascript
const response = await fetch('/api/v1/predictive/forecast?timeRange=30&algorithm=weighted', {
    headers: { 'Authorization': `Bearer ${token}` }
});
const forecast = await response.json();
```

### 2. Category-Specific Analysis
```javascript
const response = await fetch('/api/v1/predictive/forecast/category/123?timeRange=60', {
    headers: { 'Authorization': `Bearer ${token}` }
});
const categoryForecast = await response.json();
```

### 3. Reorder Recommendations
```javascript
const response = await fetch('/api/v1/predictive/reorder-recommendations', {
    headers: { 'Authorization': `Bearer ${token}` }
});
const recommendations = await response.json();
```

## 🎨 UI/UX Features

### Responsive Design
- **Mobile-First**: Optimized for all screen sizes
- **Touch-Friendly**: Large touch targets for mobile
- **Smooth Animations**: CSS transitions and loading states

### Dark Mode Support
- **Theme Variables**: CSS custom properties for theming
- **Chart Colors**: Adaptive colors for light/dark themes
- **Consistent Styling**: Matches overall application theme

### Interactive Elements
- **Tab Navigation**: Easy switching between views
- **Filter Controls**: Time range and algorithm selection
- **Refresh Button**: Manual data refresh capability

## 🔍 Error Handling

### Backend Error Handling
```javascript
try {
    const forecast = await predictiveAnalytics.forecastDemand(/* params */);
    return { success: true, data: forecast };
} catch (error) {
    console.error('Forecast error:', error);
    return {
        success: false,
        message: 'Error generating forecast',
        error: error.message
    };
}
```

### Frontend Error States
- **Loading Spinner**: Visual feedback during API calls
- **Error Messages**: User-friendly error notifications
- **Fallback Data**: Default values when API fails

## 🚀 Performance Optimizations

### Caching Strategy
- **Forecast Cache**: 10-minute cache for expensive calculations
- **Historical Data**: Efficient database queries
- **Chart Rendering**: Optimized Chart.js configurations

### Data Processing
- **Efficient Algorithms**: O(n) time complexity for most operations
- **Memory Management**: Proper cleanup of large datasets
- **Batch Processing**: Multiple forecasts in single request

## 📋 API Documentation

### Endpoints

#### GET /api/v1/predictive/forecast
**Parameters:**
- `timeRange` (number): Days to analyze (7, 14, 30, 60, 90)
- `algorithm` (string): Forecasting algorithm

**Response:**
```json
{
    "success": true,
    "data": {
        "forecast": {
            "totalProducts": 25,
            "totalValue": 2500,
            "lowStockCount": 3,
            "categories": 4,
            "averageValue": 100,
            "date": "2024-01-15"
        },
        "confidenceIntervals": {
            "lower": { "totalProducts": 22 },
            "upper": { "totalProducts": 28 },
            "confidence": 0.95
        },
        "recommendations": [...],
        "algorithm": "weighted",
        "timeRange": 30,
        "dataPoints": 30,
        "accuracy": 0.85
    }
}
```

#### GET /api/v1/predictive/reorder-recommendations
**Response:**
```json
{
    "success": true,
    "data": [
        {
            "productId": "123",
            "productName": "Product A",
            "category": "Electronics",
            "currentStock": 2,
            "recommendedQuantity": 15,
            "urgency": 0.9,
            "estimatedCost": 750,
            "reason": "Critical low stock"
        }
    ]
}
```

## 🔮 Future Enhancements

### Planned Features
1. **Machine Learning Integration**: TensorFlow.js for advanced predictions
2. **Seasonal Analysis**: Holiday and seasonal pattern detection
3. **Supplier Integration**: Automatic reorder placement
4. **Real-time Alerts**: Push notifications for critical stock levels
5. **Advanced Visualizations**: 3D charts and interactive dashboards

### Scalability Considerations
- **Database Optimization**: Indexed queries for large datasets
- **Caching Strategy**: Redis for high-performance caching
- **API Rate Limiting**: Prevent abuse and ensure fair usage
- **Horizontal Scaling**: Load balancing for multiple instances

## 🛠️ Installation & Setup

### Backend Dependencies
```bash
npm install mongoose express cors dotenv
```

### Frontend Dependencies
```bash
npm install chart.js react-chartjs-2
```

### Environment Setup
1. Set up MongoDB connection
2. Configure Gemini API key
3. Start backend server
4. Start frontend development server

## 📚 Best Practices

### Data Quality
- **Regular Cleanup**: Remove outdated data
- **Validation**: Ensure data integrity
- **Backup**: Regular database backups

### Performance
- **Monitor Usage**: Track API call patterns
- **Optimize Queries**: Use database indexes
- **Cache Strategically**: Cache expensive calculations

### Security
- **Authentication**: All endpoints require valid tokens
- **Input Validation**: Sanitize all user inputs
- **Rate Limiting**: Prevent API abuse

## 🎯 Success Metrics

### Key Performance Indicators
- **Forecast Accuracy**: Target >80% MAPE
- **Response Time**: <2 seconds for dashboard load
- **User Engagement**: Time spent on analytics pages
- **Reorder Efficiency**: Reduction in stockouts

### Monitoring
- **Error Rates**: Track API failure rates
- **Usage Patterns**: Monitor feature adoption
- **Performance Metrics**: Chart rendering times
- **User Feedback**: Collect user satisfaction scores

---

This predictive analytics system provides a comprehensive solution for demand forecasting and inventory optimization, helping businesses make data-driven decisions and prevent stockouts while optimizing costs. 