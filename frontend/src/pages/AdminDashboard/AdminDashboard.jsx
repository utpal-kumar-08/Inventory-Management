import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';

// Import components
import CategoryManagement from './CategoryManagement';
import SubcategoryManagement from './SubcategoryManagement';
import ProductManagement from './ProductManagement';
import UserManagement from './UserManagement';
import Analytics from './Analytics';
import Settings from './Settings';

// Import permission utilities
import { getAccessibleMenuItems, getUserRole, ROLES } from '../../utils/rolePermissions';
import PermissionGuard from '../../components/PermissionGuard';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const { user, isLoggedIn } = useSelector((state) => state.user);
    const [activeTab, setActiveTab] = useState('dashboard');
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

    // Check authentication
    useEffect(() => {
        if (!isLoggedIn || !user) {
            navigate('/inventory-management');
            toast.error('Please log in to access admin dashboard');
        }
    }, [isLoggedIn, user, navigate]);

    // Get accessible menu items based on user role
    const accessibleMenuItems = getAccessibleMenuItems(user);
    const userRole = getUserRole(user);

    // Define tabs based on user permissions
    const getTabs = () => {
        const tabs = [];
        
        // Dashboard - available to all authenticated users
        tabs.push({
            id: 'dashboard',
            name: 'Dashboard',
            icon: '📊',
            component: <Analytics />
        });

        // Categories - check permissions
        if (accessibleMenuItems.find(item => item.id === 'categories')) {
            tabs.push({
                id: 'categories',
                name: 'Categories',
                icon: '📁',
                component: (
                    <PermissionGuard permission="view_categories">
                        <CategoryManagement />
                    </PermissionGuard>
                )
            });
        }

        // Subcategories - check permissions
        if (accessibleMenuItems.find(item => item.id === 'subcategories')) {
            tabs.push({
                id: 'subcategories',
                name: 'Subcategories',
                icon: '📂',
                component: (
                    <PermissionGuard permission="view_subcategories">
                        <SubcategoryManagement />
                    </PermissionGuard>
                )
            });
        }

        // Products - check permissions
        if (accessibleMenuItems.find(item => item.id === 'products')) {
            tabs.push({
                id: 'products',
                name: 'Products',
                icon: '📦',
                component: (
                    <PermissionGuard permission="view_products">
                        <ProductManagement />
                    </PermissionGuard>
                )
            });
        }

        // Users - only for admin and manager
        if (userRole === ROLES.ADMIN || userRole === ROLES.MANAGER) {
            tabs.push({
                id: 'users',
                name: 'Users',
                icon: '👥',
                component: (
                    <PermissionGuard permission="view_users">
                        <UserManagement />
                    </PermissionGuard>
                )
            });
        }

        // Settings - only for admin
        if (userRole === ROLES.ADMIN) {
            tabs.push({
                id: 'settings',
                name: 'Settings',
                icon: '⚙️',
                component: (
                    <PermissionGuard permission="view_settings">
                        <Settings />
                    </PermissionGuard>
                )
            });
        }

        return tabs;
    };

    const tabs = getTabs();

    const handleLogout = () => {
        localStorage.removeItem('userData');
        navigate('/inventory-management');
        toast.success('Logged out successfully');
    };

    if (!isLoggedIn || !user) {
        return null;
    }

    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar */}
            <div className={`bg-white shadow-lg transition-all duration-300 ${sidebarCollapsed ? 'w-16' : 'w-64'}`}>
                <div className="p-4 border-b">
                    <div className="flex items-center justify-between">
                        {!sidebarCollapsed && (
                            <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-fuchsia-600 rounded-lg flex items-center justify-center">
                                    <span className="text-white font-bold">A</span>
                                </div>
                                <div>
                                    <h2 className="text-lg font-semibold text-gray-900">Admin Panel</h2>
                                    <p className="text-sm text-gray-500">Inventory Management</p>
                                </div>
                            </div>
                        )}
                        <button
                            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                            className="p-2 rounded-lg hover:bg-gray-100"
                        >
                            {sidebarCollapsed ? '→' : '←'}
                        </button>
                    </div>
                </div>

                <nav className="p-4">
                    <ul className="space-y-2">
                        {tabs.map((tab) => (
                            <li key={tab.id}>
                                <button
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                                        activeTab === tab.id
                                            ? 'bg-fuchsia-100 text-fuchsia-700 border-l-4 border-fuchsia-600'
                                            : 'text-gray-600 hover:bg-gray-50'
                                    }`}
                                >
                                    <span className="text-lg">{tab.icon}</span>
                                    {!sidebarCollapsed && <span>{tab.name}</span>}
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* User Info */}
                {!sidebarCollapsed && (
                    <div className="absolute bottom-4 left-4 right-4">
                        <div className="bg-gray-50 rounded-lg p-3">
                            <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-fuchsia-600 rounded-full flex items-center justify-center">
                                    <span className="text-white text-sm font-semibold">
                                        {user?.name?.charAt(0) || 'A'}
                                    </span>
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-gray-900">
                                        {user?.name || 'Admin User'}
                                    </p>
                                    <p className="text-xs text-gray-500">{user?.email}</p>
                                    <p className="text-xs text-fuchsia-600 font-medium capitalize">
                                        {userRole}
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="w-full mt-2 px-3 py-1 text-xs text-red-600 hover:bg-red-50 rounded transition-colors"
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Header */}
                <header className="bg-white shadow-sm border-b px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">
                                {tabs.find(tab => tab.id === activeTab)?.name || 'Dashboard'}
                            </h1>
                            <p className="text-sm text-gray-500">
                                Welcome back, {user?.name || 'Admin'}! ({userRole})
                            </p>
                        </div>
                        <div className="flex items-center space-x-4">
                            <div className="text-sm text-gray-500">
                                {new Date().toLocaleDateString()}
                            </div>
                            <button
                                onClick={() => navigate('/inventory-management/admin')}
                                className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
                            >
                                ← Back to Main
                            </button>
                        </div>
                    </div>
                </header>

                {/* Content Area */}
                <main className="flex-1 overflow-auto p-6">
                    <div className="max-w-7xl mx-auto">
                        {tabs.find(tab => tab.id === activeTab)?.component}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminDashboard; 