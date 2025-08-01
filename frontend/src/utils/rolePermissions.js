// Role-based permissions system
export const ROLES = {
    ADMIN: 'admin',
    MANAGER: 'manager',
    STAFF: 'staff',
    USER: 'user'
};

// Define permissions for each role
export const PERMISSIONS = {
    // Dashboard & Analytics
    VIEW_DASHBOARD: 'view_dashboard',
    VIEW_ANALYTICS: 'view_analytics',
    VIEW_STATISTICS: 'view_statistics',
    
    // Category Management
    VIEW_CATEGORIES: 'view_categories',
    CREATE_CATEGORIES: 'create_categories',
    EDIT_CATEGORIES: 'edit_categories',
    DELETE_CATEGORIES: 'delete_categories',
    
    // Subcategory Management
    VIEW_SUBCATEGORIES: 'view_subcategories',
    CREATE_SUBCATEGORIES: 'create_subcategories',
    EDIT_SUBCATEGORIES: 'edit_subcategories',
    DELETE_SUBCATEGORIES: 'delete_subcategories',
    
    // Product Management
    VIEW_PRODUCTS: 'view_products',
    CREATE_PRODUCTS: 'create_products',
    EDIT_PRODUCTS: 'edit_products',
    DELETE_PRODUCTS: 'delete_products',
    
    // User Management
    VIEW_USERS: 'view_users',
    CREATE_USERS: 'create_users',
    EDIT_USERS: 'edit_users',
    DELETE_USERS: 'delete_users',
    
    // System Settings
    VIEW_SETTINGS: 'view_settings',
    EDIT_SETTINGS: 'edit_settings',
    SYSTEM_ADMIN: 'system_admin',
    
    // Data Operations
    EXPORT_DATA: 'export_data',
    IMPORT_DATA: 'import_data',
    BACKUP_DATA: 'backup_data',
    RESTORE_DATA: 'restore_data'
};

// Role-based permission mapping
export const ROLE_PERMISSIONS = {
    [ROLES.ADMIN]: [
        // Full access to everything
        PERMISSIONS.VIEW_DASHBOARD,
        PERMISSIONS.VIEW_ANALYTICS,
        PERMISSIONS.VIEW_STATISTICS,
        PERMISSIONS.VIEW_CATEGORIES,
        PERMISSIONS.CREATE_CATEGORIES,
        PERMISSIONS.EDIT_CATEGORIES,
        PERMISSIONS.DELETE_CATEGORIES,
        PERMISSIONS.VIEW_SUBCATEGORIES,
        PERMISSIONS.CREATE_SUBCATEGORIES,
        PERMISSIONS.EDIT_SUBCATEGORIES,
        PERMISSIONS.DELETE_SUBCATEGORIES,
        PERMISSIONS.VIEW_PRODUCTS,
        PERMISSIONS.CREATE_PRODUCTS,
        PERMISSIONS.EDIT_PRODUCTS,
        PERMISSIONS.DELETE_PRODUCTS,
        PERMISSIONS.VIEW_USERS,
        PERMISSIONS.CREATE_USERS,
        PERMISSIONS.EDIT_USERS,
        PERMISSIONS.DELETE_USERS,
        PERMISSIONS.VIEW_SETTINGS,
        PERMISSIONS.EDIT_SETTINGS,
        PERMISSIONS.SYSTEM_ADMIN,
        PERMISSIONS.EXPORT_DATA,
        PERMISSIONS.IMPORT_DATA,
        PERMISSIONS.BACKUP_DATA,
        PERMISSIONS.RESTORE_DATA
    ],
    
    [ROLES.MANAGER]: [
        // Can manage products and categories, view analytics
        PERMISSIONS.VIEW_DASHBOARD,
        PERMISSIONS.VIEW_ANALYTICS,
        PERMISSIONS.VIEW_STATISTICS,
        PERMISSIONS.VIEW_CATEGORIES,
        PERMISSIONS.CREATE_CATEGORIES,
        PERMISSIONS.EDIT_CATEGORIES,
        PERMISSIONS.VIEW_SUBCATEGORIES,
        PERMISSIONS.CREATE_SUBCATEGORIES,
        PERMISSIONS.EDIT_SUBCATEGORIES,
        PERMISSIONS.VIEW_PRODUCTS,
        PERMISSIONS.CREATE_PRODUCTS,
        PERMISSIONS.EDIT_PRODUCTS,
        PERMISSIONS.DELETE_PRODUCTS,
        PERMISSIONS.VIEW_USERS,
        PERMISSIONS.VIEW_SETTINGS,
        PERMISSIONS.EXPORT_DATA
    ],
    
    [ROLES.STAFF]: [
        // Can view and edit products, limited category access
        PERMISSIONS.VIEW_DASHBOARD,
        PERMISSIONS.VIEW_STATISTICS,
        PERMISSIONS.VIEW_CATEGORIES,
        PERMISSIONS.VIEW_SUBCATEGORIES,
        PERMISSIONS.VIEW_PRODUCTS,
        PERMISSIONS.CREATE_PRODUCTS,
        PERMISSIONS.EDIT_PRODUCTS
    ],
    
    [ROLES.USER]: [
        // Read-only access to products and categories
        PERMISSIONS.VIEW_DASHBOARD,
        PERMISSIONS.VIEW_CATEGORIES,
        PERMISSIONS.VIEW_SUBCATEGORIES,
        PERMISSIONS.VIEW_PRODUCTS
    ]
};

// Helper functions
export const hasPermission = (userRole, permission) => {
    if (!userRole || !ROLE_PERMISSIONS[userRole]) {
        return false;
    }
    return ROLE_PERMISSIONS[userRole].includes(permission);
};

export const hasAnyPermission = (userRole, permissions) => {
    return permissions.some(permission => hasPermission(userRole, permission));
};

export const hasAllPermissions = (userRole, permissions) => {
    return permissions.every(permission => hasPermission(userRole, permission));
};

// Get user role from user data
export const getUserRole = (user) => {
    return user?.role || ROLES.USER;
};

// Check if user is admin
export const isAdmin = (user) => {
    return getUserRole(user) === ROLES.ADMIN;
};

// Check if user is manager or higher
export const isManagerOrHigher = (user) => {
    const role = getUserRole(user);
    return role === ROLES.ADMIN || role === ROLES.MANAGER;
};

// Get accessible menu items based on role
export const getAccessibleMenuItems = (user) => {
    const role = getUserRole(user);
    const baseItems = [
        {
            id: 'dashboard',
            name: 'Dashboard',
            icon: '📊',
            href: '/inventory-management/admin-dashboard',
            permission: PERMISSIONS.VIEW_DASHBOARD
        }
    ];

    const adminItems = [
        {
            id: 'analytics',
            name: 'Analytics',
            icon: '📈',
            href: '/inventory-management/admin-dashboard?tab=analytics',
            permission: PERMISSIONS.VIEW_ANALYTICS
        },
        {
            id: 'categories',
            name: 'Categories',
            icon: '📁',
            href: '/inventory-management/admin/category',
            permission: PERMISSIONS.VIEW_CATEGORIES
        },
        {
            id: 'subcategories',
            name: 'Subcategories',
            icon: '📂',
            href: '/inventory-management/admin/subcategory',
            permission: PERMISSIONS.VIEW_SUBCATEGORIES
        },
        {
            id: 'products',
            name: 'Products',
            icon: '📦',
            href: '/inventory-management/admin/product',
            permission: PERMISSIONS.VIEW_PRODUCTS
        },
        {
            id: 'users',
            name: 'Users',
            icon: '👥',
            href: '/inventory-management/admin-dashboard?tab=users',
            permission: PERMISSIONS.VIEW_USERS
        },
        {
            id: 'settings',
            name: 'Settings',
            icon: '⚙️',
            href: '/inventory-management/admin-dashboard?tab=settings',
            permission: PERMISSIONS.VIEW_SETTINGS
        }
    ];

    const allItems = [...baseItems, ...adminItems];
    
    return allItems.filter(item => hasPermission(role, item.permission));
}; 