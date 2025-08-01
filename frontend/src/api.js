<<<<<<< HEAD
// src/api.js
const apiUrl = import.meta.env.VITE_API_URL;

export const getProducts = async () => {
  const response = await fetch(`${apiUrl}/api/products`);
  return response.json();
};
=======
// Update your api.js file
import axios from 'axios';

const API_BASE_URL = "http://localhost:5050";

// Create axios instance with interceptors
const apiClient = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true // Always include credentials for cookie-based auth
});

// Add response interceptor to handle 401 errors
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Clear any stored user data and redirect to login
            localStorage.removeItem('userData');
            window.location.href = '/inventory-management'; // Your login route
        }
        return Promise.reject(error);
    }
);

export const updateCategoryApiHandler = async (categoryId, formData) => {
    try {
        const response = await apiClient.put(`/api/v1/category/${categoryId}`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error updating category:', error);
        throw error;
    }
};


// Update your API functions to use the authenticated client
export const getProducts = async () => {
    try {
        const response = await apiClient.get('/api/v1/product');
        return response.data;
    } catch (error) {
        console.error('Error fetching products:', error);
        throw error;
    }
};

export const addProductApiHandler = async (formData) => {
    const response = await apiClient.post('/api/v1/product', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
};

export const deleteProductApiHandler = async (productId) => {
    const response = await apiClient.delete(`/api/v1/product/${productId}`);
    return response.data;
};

export const updateProductApiHandler = async (productId, formData) => {
    try {
        const response = await apiClient.put(`/api/v1/product/${productId}`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error updating product:', error);
        throw error;
    }
};

export const getProductById = async (productId) => {
    try {
        const response = await apiClient.get(`/api/v1/product/${productId}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching product:', error);
        throw error;
    }
};

export const addCategoryApiHandler = async (formData) => {
    const response = await apiClient.post('/api/v1/category', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
};

export const deleteCategoryApiHandler = async (categoryId) => {
    const response = await apiClient.delete(`/api/v1/category/${categoryId}`);
    return response.data;
};

export const getCategories = async () => {
    try {
        const response = await apiClient.get('/api/v1/category');
        return response.data;
    } catch (error) {
        console.error('Error fetching categories:', error);
        throw error;
    }
};

export const getCategoryById = async (categoryId) => {
    try {
        const response = await apiClient.get(`/api/v1/category/${categoryId}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching category:', error);
        throw error;
    }
};

// Subcategory API functions
export const addSubcategoryApiHandler = async (formData) => {
    const response = await apiClient.post('/api/v1/subcategory', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
};

export const deleteSubcategoryApiHandler = async (subcategoryId) => {
    const response = await apiClient.delete(`/api/v1/subcategory/${subcategoryId}`);
    return response.data;
};

export const getSubcategories = async () => {
    try {
        const response = await apiClient.get('/api/v1/subcategory');
        return response.data;
    } catch (error) {
        console.error('Error fetching subcategories:', error);
        throw error;
    }
};

export const getSubcategoryById = async (subcategoryId) => {
    try {
        const response = await apiClient.get(`/api/v1/subcategory/${subcategoryId}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching subcategory:', error);
        throw error;
    }
};

export const updateSubcategoryApiHandler = async (subcategoryId, formData) => {
    try {
        const response = await apiClient.put(`/api/v1/subcategory/${subcategoryId}`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error updating subcategory:', error);
        throw error;
    }
};

// User management API functions
export const getAllUsers = async () => {
    try {
        const response = await apiClient.get('/api/v1/user/all');
        return response.data;
    } catch (error) {
        console.error('Error fetching users:', error);
        throw error;
    }
};

export const updateUserStatus = async (userId, status) => {
    try {
        const response = await apiClient.put(`/api/v1/user/${userId}/status`, { status });
        return response.data;
    } catch (error) {
        console.error('Error updating user status:', error);
        throw error;
    }
};

export const deleteUser = async (userId) => {
    try {
        const response = await apiClient.delete(`/api/v1/user/${userId}`);
        return response.data;
    } catch (error) {
        console.error('Error deleting user:', error);
        throw error;
    }
};

// Chat API functions
export const getChatSession = async () => {
    try {
        const response = await apiClient.get('/api/v1/chat/session');
        return response.data;
    } catch (error) {
        console.error('Error getting chat session:', error);
        throw error;
    }
};

export const sendChatMessage = async (message) => {
    try {
        const response = await apiClient.post('/api/v1/chat/send', { message });
        return response.data;
    } catch (error) {
        console.error('Error sending chat message:', error);
        throw error;
    }
};

export const getChatHistory = async () => {
    try {
        const response = await apiClient.get('/api/v1/chat/history');
        return response.data;
    } catch (error) {
        console.error('Error getting chat history:', error);
        throw error;
    }
};

export const clearChatHistory = async () => {
    try {
        const response = await apiClient.delete('/api/v1/chat/clear');
        return response.data;
    } catch (error) {
        console.error('Error clearing chat history:', error);
        throw error;
    }
};
>>>>>>> master
