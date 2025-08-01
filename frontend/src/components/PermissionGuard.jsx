import React from 'react';
import { useSelector } from 'react-redux';
import { hasPermission, hasAnyPermission, hasAllPermissions, getUserRole, PERMISSIONS } from '../utils/rolePermissions';

const PermissionGuard = ({ 
    children, 
    permission, 
    permissions = [], 
    requireAll = false,
    fallback = null,
    showAccessDenied = true 
}) => {
    const { user } = useSelector((state) => state.user);
    const userRole = getUserRole(user);

    // Check if user has the required permission(s)
    let hasAccess = false;
    
    if (permission) {
        hasAccess = hasPermission(userRole, permission);
    } else if (permissions.length > 0) {
        hasAccess = requireAll 
            ? hasAllPermissions(userRole, permissions)
            : hasAnyPermission(userRole, permissions);
    } else {
        // If no permission specified, allow access
        hasAccess = true;
    }

    if (!hasAccess) {
        if (showAccessDenied) {
            return (
                <div className="flex items-center justify-center h-64">
                    <div className="text-center">
                        <div className="text-6xl mb-4">🚫</div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Access Denied</h3>
                        <p className="text-gray-600">
                            You don't have permission to access this feature.
                        </p>
                        <p className="text-sm text-gray-500 mt-2">
                            Required role: {permission || permissions.join(', ')}
                        </p>
                    </div>
                </div>
            );
        }
        return fallback;
    }

    return children;
};

export default PermissionGuard; 