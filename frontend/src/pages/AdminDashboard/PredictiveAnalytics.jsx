import React, { useState, useEffect } from 'react';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler);

const PredictiveAnalytics = () => {
    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedAlgorithm, setSelectedAlgorithm] = useState('weighted');
    const [timeRange, setTimeRange] = useState(30);
    const [activeTab, setActiveTab] = useState('forecast');
    const [showForecastModal, setShowForecastModal] = useState(false);
    const [showDetailsModal, setShowDetailsModal] = useState(false);
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    useEffect(() => {
        fetchAnalytics();
    }, [timeRange, selectedAlgorithm]);

    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const fetchAnalytics = async () => {
        try {
            setLoading(true);
            console.log('Fetching analytics data...');
            const response = await fetch(`/api/v1/predictive/dashboard?timeRange=${timeRange}`, {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });
            const data = await response.json();
            console.log('Received analytics data:', data);
            
            if (data.success) {
                console.log('Setting analytics data:', data.data);
                setAnalytics(data.data);
            } else {
                console.error('Analytics API returned error:', data);
            }
        } catch (error) {
            console.error('Error fetching analytics:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchReorderRecommendations = async () => {
        try {
            const response = await fetch('/api/v1/predictive/reorder-recommendations', {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });
            const data = await response.json();
            return data.success ? data.data : [];
        } catch (error) {
            console.error('Error fetching reorder recommendations:', error);
            return [];
        }
    };

    const generateForecastChartData = (forecast) => {
        if (!forecast) return null;

        return {
            labels: ['Current', 'Forecast'],
            datasets: [
                {
                    label: 'Total Products',
                    data: [analytics?.metrics?.totalProducts || 0, forecast.forecast.totalProducts],
                    borderColor: 'rgb(75, 192, 192)',
                    backgroundColor: 'rgba(75, 192, 192, 0.2)',
                    tension: 0.1
                },
                {
                    label: 'Low Stock Items',
                    data: [analytics?.metrics?.lowStockProducts || 0, forecast.forecast.lowStockCount],
                    borderColor: 'rgb(255, 99, 132)',
                    backgroundColor: 'rgba(255, 99, 132, 0.2)',
                    tension: 0.1
                }
            ]
        };
    };

    const generateAlgorithmComparisonData = () => {
        console.log('Generating algorithm comparison data...');
        console.log('Analytics data:', analytics);
        
        if (!analytics?.forecasts) {
            console.log('No forecasts data available');
            return null;
        }

        const algorithms = Object.keys(analytics.forecasts);
        console.log('Available algorithms:', algorithms);
        
        if (algorithms.length === 0) {
            console.log('No algorithms found in forecasts');
            return null;
        }

        const datasets = [
            {
                label: 'Total Products',
                data: algorithms.map(algo => {
                    const value = analytics.forecasts[algo]?.forecast?.totalProducts || 0;
                    console.log(`Algorithm ${algo} total products:`, value);
                    return value;
                }),
                backgroundColor: 'rgba(54, 162, 235, 0.8)',
                borderColor: 'rgb(54, 162, 235)',
                borderWidth: 1
            },
            {
                label: 'Low Stock Count',
                data: algorithms.map(algo => {
                    const value = analytics.forecasts[algo]?.forecast?.lowStockCount || 0;
                    console.log(`Algorithm ${algo} low stock count:`, value);
                    return value;
                }),
                backgroundColor: 'rgba(255, 99, 132, 0.8)',
                borderColor: 'rgb(255, 99, 132)',
                borderWidth: 1
            }
        ];

        const chartData = {
            labels: algorithms.map(algo => algo.replace('_', ' ').toUpperCase()),
            datasets
        };
        
        console.log('Generated chart data:', chartData);
        return chartData;
    };

    const generateRecommendationsChart = () => {
        if (!analytics?.reorderRecommendations) return null;

        const urgencyLevels = {
            'Critical': 0,
            'High': 0,
            'Medium': 0,
            'Low': 0
        };

        analytics.reorderRecommendations.forEach(rec => {
            if (rec.urgency >= 0.9) urgencyLevels['Critical']++;
            else if (rec.urgency >= 0.7) urgencyLevels['High']++;
            else if (rec.urgency >= 0.5) urgencyLevels['Medium']++;
            else urgencyLevels['Low']++;
        });

        return {
            labels: Object.keys(urgencyLevels),
            datasets: [{
                data: Object.values(urgencyLevels),
                backgroundColor: [
                    'rgba(255, 99, 132, 0.8)',
                    'rgba(255, 159, 64, 0.8)',
                    'rgba(255, 205, 86, 0.8)',
                    'rgba(75, 192, 192, 0.8)'
                ],
                borderColor: [
                    'rgb(255, 99, 132)',
                    'rgb(255, 159, 64)',
                    'rgb(255, 205, 86)',
                    'rgb(75, 192, 192)'
                ],
                borderWidth: 2
            }]
        };
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
                labels: {
                    padding: 10,
                    font: {
                        size: window.innerWidth < 768 ? 10 : 12
                    }
                }
            },
            title: {
                display: true,
                text: 'Predictive Analytics Dashboard',
                font: {
                    size: window.innerWidth < 768 ? 14 : 16
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    font: {
                        size: window.innerWidth < 768 ? 10 : 12
                    }
                }
            },
            x: {
                ticks: {
                    font: {
                        size: window.innerWidth < 768 ? 10 : 12
                    }
                }
            }
        }
    };

    const doughnutOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    padding: 10,
                    font: {
                        size: window.innerWidth < 768 ? 10 : 12
                    }
                }
            },
            title: {
                display: true,
                text: 'Reorder Recommendations by Urgency',
                font: {
                    size: window.innerWidth < 768 ? 14 : 16
                }
            }
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-theme-secondary flex items-center justify-center p-4">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 sm:h-32 sm:w-32 border-b-2 border-fuchsia-600 mx-auto"></div>
                    <p className="mt-4 text-theme-primary text-sm sm:text-base">Loading predictive analytics...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-theme-secondary p-2 sm:p-4 lg:p-8 overflow-x-hidden">
            <div className="max-w-7xl mx-auto w-full">
                {/* Mobile Responsiveness Indicator - Remove this in production */}
                <div className="mb-4 p-2 bg-blue-100 dark:bg-blue-900 rounded text-xs text-center">
                    <span className="block sm:hidden">📱 Mobile View</span>
                    <span className="hidden sm:block md:hidden">📱 Tablet View</span>
                    <span className="hidden md:block lg:hidden">💻 Small Desktop</span>
                    <span className="hidden lg:block">🖥️ Desktop View</span>
                    <span className="ml-2">Width: {windowWidth}px</span>
                </div>

                {/* Header */}
                <div className="mb-4 sm:mb-8">
                    <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-theme-primary mb-2">
                        Predictive Analytics Dashboard
                    </h1>
                    <p className="text-sm sm:text-base text-theme-secondary">
                        Advanced demand forecasting and inventory optimization
                    </p>
                </div>

                {/* Controls */}
                <div className="bg-theme-primary rounded-lg shadow-theme-primary p-3 sm:p-6 mb-4 sm:mb-8">
                    <div className="flex flex-col gap-3 sm:flex-row sm:gap-4 items-start sm:items-center justify-between">
                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
                            <div className="w-full sm:w-auto">
                                <label className="block text-xs sm:text-sm font-medium text-theme-primary mb-1 sm:mb-2">
                                    Time Range (Days)
                                </label>
                                <select
                                    value={timeRange}
                                    onChange={(e) => setTimeRange(parseInt(e.target.value))}
                                    className="w-full sm:w-auto px-2 sm:px-3 py-1 sm:py-2 text-sm border border-theme-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                >
                                    <option value={7}>7 Days</option>
                                    <option value={14}>14 Days</option>
                                    <option value={30}>30 Days</option>
                                    <option value={60}>60 Days</option>
                                    <option value={90}>90 Days</option>
                                </select>
                            </div>
                            <div className="w-full sm:w-auto">
                                <label className="block text-xs sm:text-sm font-medium text-theme-primary mb-1 sm:mb-2">
                                    Algorithm
                                </label>
                                <select
                                    value={selectedAlgorithm}
                                    onChange={(e) => setSelectedAlgorithm(e.target.value)}
                                    className="w-full sm:w-auto px-2 sm:px-3 py-1 sm:py-2 text-sm border border-theme-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                >
                                    <option value="weighted">Weighted Average</option>
                                    <option value="moving_average">Moving Average</option>
                                    <option value="exponential_smoothing">Exponential Smoothing</option>
                                    <option value="linear_regression">Linear Regression</option>
                                    <option value="seasonal">Seasonal</option>
                                </select>
                            </div>
                        </div>
                        <button
                            onClick={fetchAnalytics}
                            className="w-full sm:w-auto px-3 sm:px-4 py-2 bg-fuchsia-600 text-white text-sm rounded-lg hover:bg-fuchsia-700 transition-colors"
                        >
                            Refresh Data
                        </button>
                    </div>
                </div>

                {/* Tabs */}
                <div className="mb-4 sm:mb-6">
                    <div className="flex flex-wrap sm:flex-nowrap space-x-1 bg-theme-primary rounded-lg p-1">
                        {['forecast', 'comparison', 'recommendations', 'accuracy'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`flex-1 py-2 px-2 sm:px-4 rounded-md text-xs sm:text-sm font-medium transition-colors ${
                                    activeTab === tab
                                        ? 'bg-fuchsia-600 text-white'
                                        : 'text-theme-secondary hover:text-theme-primary'
                                }`}
                            >
                                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Tab Content */}
                {activeTab === 'forecast' && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                        {/* Forecast Chart */}
                        <div className="bg-theme-primary rounded-lg shadow-theme-primary p-3 sm:p-6">
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
                                <h3 className="text-base sm:text-lg font-semibold text-theme-primary">
                                    Demand Forecast
                                </h3>
                                <button
                                    onClick={() => setShowForecastModal(true)}
                                    className="px-2 sm:px-3 py-1 bg-fuchsia-600 text-white text-xs sm:text-sm rounded hover:bg-fuchsia-700 transition-colors"
                                >
                                    View Details
                                </button>
                            </div>
                            {analytics?.forecasts?.[selectedAlgorithm] && (
                                <div>
                                    <div className="h-64 sm:h-80">
                                        <Line
                                            data={generateForecastChartData(analytics.forecasts[selectedAlgorithm])}
                                            options={chartOptions}
                                        />
                                    </div>
                                    <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-800 rounded">
                                        <p className="text-xs sm:text-sm text-theme-secondary">
                                            <strong>Current Forecast:</strong> {analytics.forecasts[selectedAlgorithm].forecast.totalProducts} products
                                        </p>
                                        <p className="text-xs sm:text-sm text-theme-secondary">
                                            <strong>Confidence:</strong> {(analytics.forecasts[selectedAlgorithm].confidenceIntervals?.confidence * 100 || 0).toFixed(1)}%
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Forecast Details */}
                        <div className="bg-theme-primary rounded-lg shadow-theme-primary p-3 sm:p-6">
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
                                <h3 className="text-base sm:text-lg font-semibold text-theme-primary">
                                    Forecast Details
                                </h3>
                                <button
                                    onClick={() => setShowDetailsModal(true)}
                                    className="px-2 sm:px-3 py-1 bg-fuchsia-600 text-white text-xs sm:text-sm rounded hover:bg-fuchsia-700 transition-colors"
                                >
                                    Full Report
                                </button>
                            </div>
                            {analytics?.forecasts?.[selectedAlgorithm] && (
                                <div className="space-y-3 sm:space-y-4">
                                    <div className="grid grid-cols-2 gap-2 sm:gap-4">
                                        <div className="text-center p-2 sm:p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
                                            <p className="text-lg sm:text-2xl font-bold text-blue-600 dark:text-blue-400">
                                                {analytics.forecasts[selectedAlgorithm].forecast.totalProducts}
                                            </p>
                                            <p className="text-xs sm:text-sm text-blue-600 dark:text-blue-400">Total Products</p>
                                        </div>
                                        <div className="text-center p-2 sm:p-4 bg-red-50 dark:bg-red-900 rounded-lg">
                                            <p className="text-lg sm:text-2xl font-bold text-red-600 dark:text-red-400">
                                                {analytics.forecasts[selectedAlgorithm].forecast.lowStockCount}
                                            </p>
                                            <p className="text-xs sm:text-sm text-red-600 dark:text-red-400">Low Stock</p>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2 sm:gap-4">
                                        <div className="text-center p-2 sm:p-4 bg-green-50 dark:bg-green-900 rounded-lg">
                                            <p className="text-base sm:text-xl font-bold text-green-600 dark:text-green-400">
                                                ${analytics.forecasts[selectedAlgorithm].forecast.totalValue?.toLocaleString() || '0'}
                                            </p>
                                            <p className="text-xs sm:text-sm text-green-600 dark:text-green-400">Total Value</p>
                                        </div>
                                        <div className="text-center p-2 sm:p-4 bg-purple-50 dark:bg-purple-900 rounded-lg">
                                            <p className="text-base sm:text-xl font-bold text-purple-600 dark:text-purple-400">
                                                {analytics.forecasts[selectedAlgorithm].forecast.categories || 0}
                                            </p>
                                            <p className="text-xs sm:text-sm text-purple-600 dark:text-purple-400">Categories</p>
                                        </div>
                                    </div>
                                    <div className="text-xs sm:text-sm text-theme-secondary space-y-1">
                                        <p><strong>Accuracy:</strong> {(analytics.forecasts[selectedAlgorithm].accuracy * 100).toFixed(1)}%</p>
                                        <p><strong>Algorithm:</strong> {selectedAlgorithm.replace('_', ' ').toUpperCase()}</p>
                                        <p><strong>Time Range:</strong> {timeRange} days</p>
                                        <p><strong>Data Points:</strong> {analytics.forecasts[selectedAlgorithm].dataPoints || 0}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {activeTab === 'comparison' && (
                    <div className="bg-theme-primary rounded-lg shadow-theme-primary p-3 sm:p-6">
                        <h3 className="text-base sm:text-lg font-semibold text-theme-primary mb-4">
                            Algorithm Comparison
                        </h3>
                        {(() => {
                            console.log('Rendering comparison tab...');
                            console.log('Full analytics object:', analytics);
                            console.log('Forecasts object:', analytics?.forecasts);
                            
                            const chartData = generateAlgorithmComparisonData();
                            console.log('Chart data for comparison:', chartData);
                            
                            if (!chartData) {
                                return (
                                    <div className="text-center py-8">
                                        <div className="mb-4">
                                            <p className="text-theme-secondary mb-2">No comparison data available.</p>
                                            <p className="text-sm text-theme-secondary">Debug info:</p>
                                            <pre className="text-xs bg-gray-100 dark:bg-gray-800 p-2 rounded mt-2 overflow-auto">
                                                {JSON.stringify({
                                                    hasAnalytics: !!analytics,
                                                    hasForecasts: !!analytics?.forecasts,
                                                    forecastKeys: analytics?.forecasts ? Object.keys(analytics.forecasts) : [],
                                                    sampleForecast: analytics?.forecasts ? Object.keys(analytics.forecasts)[0] : null,
                                                    sampleData: analytics?.forecasts ? analytics.forecasts[Object.keys(analytics.forecasts)[0]] : null
                                                }, null, 2)}
                                            </pre>
                                        </div>
                                    </div>
                                );
                            }
                            
                            return (
                                <div>
                                    <div className="mb-4 p-4 bg-gray-100 dark:bg-gray-800 rounded">
                                        <p className="text-sm font-medium mb-2">Debug: Chart Data Structure</p>
                                        <pre className="text-xs overflow-auto">
                                            {JSON.stringify(chartData, null, 2)}
                                        </pre>
                                    </div>
                                    <div className="h-64 sm:h-80">
                                        <Bar
                                            data={chartData}
                                            options={chartOptions}
                                        />
                                    </div>
                                </div>
                            );
                        })()}
                    </div>
                )}

                {activeTab === 'recommendations' && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                        {/* Recommendations Chart */}
                        <div className="bg-theme-primary rounded-lg shadow-theme-primary p-3 sm:p-6">
                            <h3 className="text-base sm:text-lg font-semibold text-theme-primary mb-4">
                                Reorder Recommendations
                            </h3>
                            {generateRecommendationsChart() && (
                                <div className="h-64 sm:h-80">
                                    <Doughnut
                                        data={generateRecommendationsChart()}
                                        options={doughnutOptions}
                                    />
                                </div>
                            )}
                        </div>

                        {/* Recommendations List */}
                        <div className="bg-theme-primary rounded-lg shadow-theme-primary p-3 sm:p-6">
                            <h3 className="text-base sm:text-lg font-semibold text-theme-primary mb-4">
                                Priority Recommendations
                            </h3>
                            <div className="space-y-2 sm:space-y-3 max-h-64 sm:max-h-96 overflow-y-auto">
                                {analytics?.reorderRecommendations?.slice(0, 10).map((rec, index) => (
                                    <div
                                        key={index}
                                        className={`p-2 sm:p-3 rounded-lg border-l-4 ${
                                            rec.urgency >= 0.9
                                                ? 'bg-red-50 dark:bg-red-900 border-red-500'
                                                : rec.urgency >= 0.7
                                                ? 'bg-orange-50 dark:bg-orange-900 border-orange-500'
                                                : rec.urgency >= 0.5
                                                ? 'bg-yellow-50 dark:bg-yellow-900 border-yellow-500'
                                                : 'bg-green-50 dark:bg-green-900 border-green-500'
                                        }`}
                                    >
                                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                                            <div className="flex-1">
                                                <p className="font-medium text-theme-primary text-sm sm:text-base">{rec.productName}</p>
                                                <p className="text-xs sm:text-sm text-theme-secondary">{rec.category}</p>
                                                <p className="text-xs text-theme-secondary">
                                                    Current: {rec.currentStock} | Recommended: {rec.recommendedQuantity}
                                                </p>
                                            </div>
                                            <span className={`px-2 py-1 rounded text-xs font-medium self-start ${
                                                rec.urgency >= 0.9
                                                    ? 'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100'
                                                    : rec.urgency >= 0.7
                                                    ? 'bg-orange-100 text-orange-800 dark:bg-orange-800 dark:text-orange-100'
                                                    : rec.urgency >= 0.5
                                                    ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100'
                                                    : 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100'
                                            }`}>
                                                {rec.urgency >= 0.9 ? 'Critical' : rec.urgency >= 0.7 ? 'High' : rec.urgency >= 0.5 ? 'Medium' : 'Low'}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'accuracy' && (
                    <div className="bg-theme-primary rounded-lg shadow-theme-primary p-3 sm:p-6">
                        <h3 className="text-base sm:text-lg font-semibold text-theme-primary mb-4">
                            Forecast Accuracy Metrics
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
                            <div className="text-center p-3 sm:p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
                                <p className="text-2xl sm:text-3xl font-bold text-blue-600 dark:text-blue-400">
                                    {analytics?.metrics?.totalProducts || 0}
                                </p>
                                <p className="text-xs sm:text-sm text-blue-600 dark:text-blue-400">Total Products</p>
                            </div>
                            <div className="text-center p-3 sm:p-4 bg-red-50 dark:bg-red-900 rounded-lg">
                                <p className="text-2xl sm:text-3xl font-bold text-red-600 dark:text-red-400">
                                    {analytics?.metrics?.lowStockProducts || 0}
                                </p>
                                <p className="text-xs sm:text-sm text-red-600 dark:text-red-400">Low Stock Items</p>
                            </div>
                            <div className="text-center p-3 sm:p-4 bg-green-50 dark:bg-green-900 rounded-lg">
                                <p className="text-2xl sm:text-3xl font-bold text-green-600 dark:text-green-400">
                                    ${(analytics?.metrics?.totalValue || 0).toLocaleString()}
                                </p>
                                <p className="text-xs sm:text-sm text-green-600 dark:text-green-400">Total Value</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Forecast Details Modal */}
            {showForecastModal && (
                <div 
                    className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2 sm:p-4"
                    onClick={() => setShowForecastModal(false)}
                >
                    <div 
                        className="bg-theme-primary rounded-lg p-3 sm:p-6 max-w-4xl w-full mx-2 sm:mx-4 max-h-[90vh] overflow-y-auto"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-lg sm:text-2xl font-bold text-theme-primary">Demand Forecast Analysis</h2>
                            <button
                                onClick={() => setShowForecastModal(false)}
                                className="text-theme-secondary hover:text-theme-primary text-xl sm:text-2xl"
                            >
                                ×
                            </button>
                        </div>
                        
                        {analytics?.forecasts?.[selectedAlgorithm] && (
                            <div className="space-y-4 sm:space-y-6">
                                {/* Algorithm Information */}
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                                    <div className="p-3 sm:p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
                                        <h3 className="font-semibold text-blue-600 dark:text-blue-400 mb-2 text-sm sm:text-base">Algorithm</h3>
                                        <p className="text-sm sm:text-lg">{selectedAlgorithm.replace('_', ' ').toUpperCase()}</p>
                                    </div>
                                    <div className="p-3 sm:p-4 bg-green-50 dark:bg-green-900 rounded-lg">
                                        <h3 className="font-semibold text-green-600 dark:text-green-400 mb-2 text-sm sm:text-base">Accuracy</h3>
                                        <p className="text-sm sm:text-lg">{(analytics.forecasts[selectedAlgorithm].accuracy * 100).toFixed(1)}%</p>
                                    </div>
                                    <div className="p-3 sm:p-4 bg-purple-50 dark:bg-purple-900 rounded-lg">
                                        <h3 className="font-semibold text-purple-600 dark:text-purple-400 mb-2 text-sm sm:text-base">Data Points</h3>
                                        <p className="text-sm sm:text-lg">{analytics.forecasts[selectedAlgorithm].dataPoints}</p>
                                    </div>
                                </div>

                                {/* Forecast Chart */}
                                <div className="bg-gray-50 dark:bg-gray-800 p-3 sm:p-4 rounded-lg">
                                    <h3 className="font-semibold mb-4 text-sm sm:text-base">Forecast Visualization</h3>
                                    <div className="h-64 sm:h-80">
                                        <Line
                                            data={generateForecastChartData(analytics.forecasts[selectedAlgorithm])}
                                            options={{
                                                ...chartOptions,
                                                plugins: {
                                                    ...chartOptions.plugins,
                                                    title: {
                                                        display: true,
                                                        text: `${selectedAlgorithm.replace('_', ' ').toUpperCase()} Forecast Analysis`,
                                                        font: {
                                                            size: window.innerWidth < 768 ? 12 : 14
                                                        }
                                                    }
                                                }
                                            }}
                                        />
                                    </div>
                                </div>

                                {/* Confidence Intervals */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                                    <div className="p-3 sm:p-4 bg-yellow-50 dark:bg-yellow-900 rounded-lg">
                                        <h3 className="font-semibold text-yellow-600 dark:text-yellow-400 mb-2 text-sm sm:text-base">Lower Bound</h3>
                                        <p className="text-sm sm:text-lg">{analytics.forecasts[selectedAlgorithm].confidenceIntervals?.lower?.totalProducts || 0} products</p>
                                        <p className="text-xs sm:text-sm">${analytics.forecasts[selectedAlgorithm].confidenceIntervals?.lower?.totalValue?.toLocaleString() || 0}</p>
                                    </div>
                                    <div className="p-3 sm:p-4 bg-orange-50 dark:bg-orange-900 rounded-lg">
                                        <h3 className="font-semibold text-orange-600 dark:text-orange-400 mb-2 text-sm sm:text-base">Upper Bound</h3>
                                        <p className="text-sm sm:text-lg">{analytics.forecasts[selectedAlgorithm].confidenceIntervals?.upper?.totalProducts || 0} products</p>
                                        <p className="text-xs sm:text-sm">${analytics.forecasts[selectedAlgorithm].confidenceIntervals?.upper?.totalValue?.toLocaleString() || 0}</p>
                                    </div>
                                </div>

                                {/* Recommendations */}
                                <div className="bg-gray-50 dark:bg-gray-800 p-3 sm:p-4 rounded-lg">
                                    <h3 className="font-semibold mb-4 text-sm sm:text-base">Recommendations</h3>
                                    <div className="space-y-2">
                                        {analytics.forecasts[selectedAlgorithm].recommendations?.map((rec, index) => (
                                            <div key={index} className="flex items-start space-x-3">
                                                <div className={`w-2 h-2 rounded-full mt-2 ${
                                                    rec.type === 'success' ? 'bg-green-500' :
                                                    rec.type === 'warning' ? 'bg-yellow-500' :
                                                    rec.type === 'error' ? 'bg-red-500' : 'bg-blue-500'
                                                }`}></div>
                                                <div>
                                                    <p className="font-medium text-sm sm:text-base">{rec.message}</p>
                                                    <p className="text-xs sm:text-sm text-theme-secondary">Priority: {rec.priority} | Action: {rec.action}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Forecast Details Modal */}
            {showDetailsModal && (
                <div 
                    className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2 sm:p-4"
                    onClick={() => setShowDetailsModal(false)}
                >
                    <div 
                        className="bg-theme-primary rounded-lg p-3 sm:p-6 max-w-4xl w-full mx-2 sm:mx-4 max-h-[90vh] overflow-y-auto"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-lg sm:text-2xl font-bold text-theme-primary">Detailed Forecast Report</h2>
                            <button
                                onClick={() => setShowDetailsModal(false)}
                                className="text-theme-secondary hover:text-theme-primary text-xl sm:text-2xl"
                            >
                                ×
                            </button>
                        </div>
                        
                        {analytics?.forecasts?.[selectedAlgorithm] && (
                            <div className="space-y-4 sm:space-y-6">
                                {/* Summary Metrics */}
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4">
                                    <div className="text-center p-2 sm:p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
                                        <p className="text-xl sm:text-3xl font-bold text-blue-600 dark:text-blue-400">
                                            {analytics.forecasts[selectedAlgorithm].forecast.totalProducts}
                                        </p>
                                        <p className="text-xs sm:text-sm text-blue-600 dark:text-blue-400">Total Products</p>
                                    </div>
                                    <div className="text-center p-2 sm:p-4 bg-red-50 dark:bg-red-900 rounded-lg">
                                        <p className="text-xl sm:text-3xl font-bold text-red-600 dark:text-red-400">
                                            {analytics.forecasts[selectedAlgorithm].forecast.lowStockCount}
                                        </p>
                                        <p className="text-xs sm:text-sm text-red-600 dark:text-red-400">Low Stock Items</p>
                                    </div>
                                    <div className="text-center p-2 sm:p-4 bg-green-50 dark:bg-green-900 rounded-lg">
                                        <p className="text-xl sm:text-3xl font-bold text-green-600 dark:text-green-400">
                                            ${analytics.forecasts[selectedAlgorithm].forecast.totalValue?.toLocaleString() || '0'}
                                        </p>
                                        <p className="text-xs sm:text-sm text-green-600 dark:text-green-400">Total Value</p>
                                    </div>
                                    <div className="text-center p-2 sm:p-4 bg-purple-50 dark:bg-purple-900 rounded-lg">
                                        <p className="text-xl sm:text-3xl font-bold text-purple-600 dark:text-purple-400">
                                            {analytics.forecasts[selectedAlgorithm].forecast.categories || 0}
                                        </p>
                                        <p className="text-xs sm:text-sm text-purple-600 dark:text-purple-400">Categories</p>
                                    </div>
                                </div>

                                {/* Detailed Analysis */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                                    <div className="bg-gray-50 dark:bg-gray-800 p-3 sm:p-4 rounded-lg">
                                        <h3 className="font-semibold mb-4 text-sm sm:text-base">Forecast Parameters</h3>
                                        <div className="space-y-2 text-xs sm:text-sm">
                                            <div className="flex justify-between">
                                                <span>Algorithm:</span>
                                                <span className="font-medium">{selectedAlgorithm.replace('_', ' ').toUpperCase()}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Time Range:</span>
                                                <span className="font-medium">{timeRange} days</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Data Points:</span>
                                                <span className="font-medium">{analytics.forecasts[selectedAlgorithm].dataPoints}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Accuracy:</span>
                                                <span className="font-medium">{(analytics.forecasts[selectedAlgorithm].accuracy * 100).toFixed(1)}%</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Confidence Level:</span>
                                                <span className="font-medium">{(analytics.forecasts[selectedAlgorithm].confidenceIntervals?.confidence * 100 || 0).toFixed(1)}%</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-gray-50 dark:bg-gray-800 p-3 sm:p-4 rounded-lg">
                                        <h3 className="font-semibold mb-4 text-sm sm:text-base">Performance Metrics</h3>
                                        <div className="space-y-2 text-xs sm:text-sm">
                                            <div className="flex justify-between">
                                                <span>Average Value:</span>
                                                <span className="font-medium">${analytics.forecasts[selectedAlgorithm].forecast.averageValue?.toLocaleString() || '0'}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Low Stock %:</span>
                                                <span className="font-medium">{((analytics.forecasts[selectedAlgorithm].forecast.lowStockCount / analytics.forecasts[selectedAlgorithm].forecast.totalProducts) * 100).toFixed(1)}%</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Forecast Date:</span>
                                                <span className="font-medium">{analytics.forecasts[selectedAlgorithm].forecast.date}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span>Last Updated:</span>
                                                <span className="font-medium">{analytics.lastUpdated ? new Date(analytics.lastUpdated).toLocaleDateString() : 'N/A'}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Action Items */}
                                <div className="bg-gray-50 dark:bg-gray-800 p-3 sm:p-4 rounded-lg">
                                    <h3 className="font-semibold mb-4 text-sm sm:text-base">Recommended Actions</h3>
                                    <div className="space-y-2 sm:space-y-3">
                                        {analytics.forecasts[selectedAlgorithm].recommendations?.map((rec, index) => (
                                            <div key={index} className={`p-2 sm:p-3 rounded-lg border-l-4 ${
                                                rec.type === 'success' ? 'bg-green-50 dark:bg-green-900 border-green-500' :
                                                rec.type === 'warning' ? 'bg-yellow-50 dark:bg-yellow-900 border-yellow-500' :
                                                rec.type === 'error' ? 'bg-red-50 dark:bg-red-900 border-red-500' : 'bg-blue-50 dark:bg-blue-900 border-blue-500'
                                            }`}>
                                                <p className="font-medium text-sm sm:text-base">{rec.message}</p>
                                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mt-2 text-xs sm:text-sm text-theme-secondary">
                                                    <span>Priority: {rec.priority}</span>
                                                    <span>Action: {rec.action}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default PredictiveAnalytics; 