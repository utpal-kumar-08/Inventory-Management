import React, { useState, useEffect } from 'react';
import { Line, Bar, Doughnut, Pie } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js';

// Register Chart.js components
ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

const AdvancedDashboard = () => {
    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedTimeframe, setSelectedTimeframe] = useState('7d');
    const [selectedMetric, setSelectedMetric] = useState('stock');
    const [realTimeData, setRealTimeData] = useState({
        activeUsers: 0,
        systemLoad: 0,
        databaseConnections: 0,
        apiRequests: 0
    });

    useEffect(() => {
        fetchAnalytics();
        startRealTimeUpdates();
    }, [selectedTimeframe]);

    const fetchAnalytics = async () => {
        try {
            setLoading(true);
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            const mockAnalytics = generateMockAnalytics();
            setAnalytics(mockAnalytics);
        } catch (error) {
            console.error('Error fetching analytics:', error);
        } finally {
            setLoading(false);
        }
    };

    const startRealTimeUpdates = () => {
        const interval = setInterval(() => {
            setRealTimeData(prev => ({
                activeUsers: Math.floor(Math.random() * 50) + 10,
                systemLoad: Math.random() * 100,
                databaseConnections: Math.floor(Math.random() * 20) + 5,
                apiRequests: Math.floor(Math.random() * 1000) + 100
            }));
        }, 5000);

        return () => clearInterval(interval);
    };

    const generateMockAnalytics = () => {
        const timeframes = {
            '7d': 7,
            '30d': 30,
            '90d': 90
        };

        const days = timeframes[selectedTimeframe];
        const labels = Array.from({ length: days }, (_, i) => {
            const date = new Date();
            date.setDate(date.getDate() - (days - i - 1));
            return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        });

        return {
            stockMovement: {
                labels,
                datasets: [{
                    label: 'Stock Level',
                    data: Array.from({ length: days }, () => Math.floor(Math.random() * 1000) + 500),
                    borderColor: 'rgb(59, 130, 246)',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            salesTrends: {
                labels,
                datasets: [{
                    label: 'Sales',
                    data: Array.from({ length: days }, () => Math.floor(Math.random() * 10000) + 5000),
                    backgroundColor: 'rgba(34, 197, 94, 0.8)',
                    borderColor: 'rgb(34, 197, 94)',
                    borderWidth: 2
                }]
            },
            categoryDistribution: {
                labels: ['Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports'],
                datasets: [{
                    data: [30, 25, 15, 20, 10],
                    backgroundColor: [
                        'rgba(59, 130, 246, 0.8)',
                        'rgba(34, 197, 94, 0.8)',
                        'rgba(251, 191, 36, 0.8)',
                        'rgba(239, 68, 68, 0.8)',
                        'rgba(168, 85, 247, 0.8)'
                    ],
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            performanceMetrics: {
                labels: ['CPU', 'Memory', 'Disk', 'Network'],
                datasets: [{
                    data: [65, 45, 80, 30],
                    backgroundColor: [
                        'rgba(239, 68, 68, 0.8)',
                        'rgba(251, 191, 36, 0.8)',
                        'rgba(34, 197, 94, 0.8)',
                        'rgba(59, 130, 246, 0.8)'
                    ],
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            }
        };
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-theme-secondary flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-fuchsia-600 mx-auto"></div>
                    <p className="mt-4 text-theme-primary">Loading advanced analytics...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-theme-secondary p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-theme-primary mb-2">
                        Advanced Dashboard
                    </h1>
                    <p className="text-theme-secondary">
                        Real-time analytics and performance monitoring
                    </p>
                </div>

                {/* Controls */}
                <div className="bg-theme-primary rounded-lg shadow-theme-primary p-6 mb-8">
                    <div className="flex flex-wrap gap-4 items-center justify-between">
                        <div className="flex gap-4">
                            <select
                                value={selectedTimeframe}
                                onChange={(e) => setSelectedTimeframe(e.target.value)}
                                className="px-4 py-2 border border-theme-primary rounded-lg bg-theme-primary text-theme-primary focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                            >
                                <option value="7d">Last 7 Days</option>
                                <option value="30d">Last 30 Days</option>
                                <option value="90d">Last 90 Days</option>
                            </select>
                            <select
                                value={selectedMetric}
                                onChange={(e) => setSelectedMetric(e.target.value)}
                                className="px-4 py-2 border border-theme-primary rounded-lg bg-theme-primary text-theme-primary focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                            >
                                <option value="stock">Stock Levels</option>
                                <option value="sales">Sales Trends</option>
                                <option value="performance">System Performance</option>
                            </select>
                        </div>
                        <div className="flex gap-2">
                            <button className="px-4 py-2 bg-fuchsia-600 text-white rounded-lg hover:bg-fuchsia-700 transition-colors">
                                Export Report
                            </button>
                            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                                Generate Insights
                            </button>
                        </div>
                    </div>
                </div>

                {/* Real-time Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="bg-theme-primary rounded-lg shadow-theme-primary p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-theme-secondary text-sm">Active Users</p>
                                <p className="text-2xl font-bold text-theme-primary">{realTimeData.activeUsers}</p>
                            </div>
                            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div className="bg-theme-primary rounded-lg shadow-theme-primary p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-theme-secondary text-sm">System Load</p>
                                <p className="text-2xl font-bold text-theme-primary">{realTimeData.systemLoad.toFixed(1)}%</p>
                            </div>
                            <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div className="bg-theme-primary rounded-lg shadow-theme-primary p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-theme-secondary text-sm">DB Connections</p>
                                <p className="text-2xl font-bold text-theme-primary">{realTimeData.databaseConnections}</p>
                            </div>
                            <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-yellow-600 dark:text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div className="bg-theme-primary rounded-lg shadow-theme-primary p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-theme-secondary text-sm">API Requests</p>
                                <p className="text-2xl font-bold text-theme-primary">{realTimeData.apiRequests}</p>
                            </div>
                            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Charts Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                    {/* Stock Movement Chart */}
                    <div className="bg-theme-primary rounded-lg shadow-theme-primary p-6">
                        <h3 className="text-lg font-semibold text-theme-primary mb-4">Stock Movement</h3>
                        <Line
                            data={analytics.stockMovement}
                            options={{
                                responsive: true,
                                plugins: {
                                    legend: {
                                        position: 'top',
                                        labels: {
                                            color: '#6b7280'
                                        }
                                    }
                                },
                                scales: {
                                    y: {
                                        beginAtZero: true,
                                        grid: {
                                            color: '#374151'
                                        },
                                        ticks: {
                                            color: '#6b7280'
                                        }
                                    },
                                    x: {
                                        grid: {
                                            color: '#374151'
                                        },
                                        ticks: {
                                            color: '#6b7280'
                                        }
                                    }
                                }
                            }}
                        />
                    </div>

                    {/* Sales Trends Chart */}
                    <div className="bg-theme-primary rounded-lg shadow-theme-primary p-6">
                        <h3 className="text-lg font-semibold text-theme-primary mb-4">Sales Trends</h3>
                        <Bar
                            data={analytics.salesTrends}
                            options={{
                                responsive: true,
                                plugins: {
                                    legend: {
                                        position: 'top',
                                        labels: {
                                            color: '#6b7280'
                                        }
                                    }
                                },
                                scales: {
                                    y: {
                                        beginAtZero: true,
                                        grid: {
                                            color: '#374151'
                                        },
                                        ticks: {
                                            color: '#6b7280'
                                        }
                                    },
                                    x: {
                                        grid: {
                                            color: '#374151'
                                        },
                                        ticks: {
                                            color: '#6b7280'
                                        }
                                    }
                                }
                            }}
                        />
                    </div>
                </div>

                {/* Additional Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Category Distribution */}
                    <div className="bg-theme-primary rounded-lg shadow-theme-primary p-6">
                        <h3 className="text-lg font-semibold text-theme-primary mb-4">Category Distribution</h3>
                        <Doughnut
                            data={analytics.categoryDistribution}
                            options={{
                                responsive: true,
                                plugins: {
                                    legend: {
                                        position: 'bottom',
                                        labels: {
                                            color: '#6b7280'
                                        }
                                    }
                                }
                            }}
                        />
                    </div>

                    {/* Performance Metrics */}
                    <div className="bg-theme-primary rounded-lg shadow-theme-primary p-6">
                        <h3 className="text-lg font-semibold text-theme-primary mb-4">System Performance</h3>
                        <Pie
                            data={analytics.performanceMetrics}
                            options={{
                                responsive: true,
                                plugins: {
                                    legend: {
                                        position: 'bottom',
                                        labels: {
                                            color: '#6b7280'
                                        }
                                    }
                                }
                            }}
                        />
                    </div>
                </div>

                {/* Advanced Features */}
                <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Predictive Analytics */}
                    <div className="bg-theme-primary rounded-lg shadow-theme-primary p-6">
                        <h3 className="text-lg font-semibold text-theme-primary mb-4">Predictive Analytics</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-theme-secondary">Demand Forecast</span>
                                <span className="text-green-600 font-semibold">+15.3%</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-theme-secondary">Stock Prediction</span>
                                <span className="text-blue-600 font-semibold">85% Accuracy</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-theme-secondary">Trend Analysis</span>
                                <span className="text-purple-600 font-semibold">Growing</span>
                            </div>
                        </div>
                    </div>

                    {/* Risk Assessment */}
                    <div className="bg-theme-primary rounded-lg shadow-theme-primary p-6">
                        <h3 className="text-lg font-semibold text-theme-primary mb-4">Risk Assessment</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-theme-secondary">Stockout Risk</span>
                                <span className="text-red-600 font-semibold">Medium</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-theme-secondary">Overstock Risk</span>
                                <span className="text-yellow-600 font-semibold">Low</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-theme-secondary">System Health</span>
                                <span className="text-green-600 font-semibold">Excellent</span>
                            </div>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="bg-theme-primary rounded-lg shadow-theme-primary p-6">
                        <h3 className="text-lg font-semibold text-theme-primary mb-4">Quick Actions</h3>
                        <div className="space-y-3">
                            <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                                Generate Report
                            </button>
                            <button className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
                                Export Data
                            </button>
                            <button className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm">
                                Run Analysis
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdvancedDashboard; 