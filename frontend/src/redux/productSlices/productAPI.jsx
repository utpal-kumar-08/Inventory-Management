import axios from 'axios';

// Backend URL - Updated to match your backend port and API structure
const PRODUCT_API_URL = "http://localhost:5050/api/v1/product";

// Create new product API 
const addProductApiHandler = async (formData) => {
    const response = await axios.post(PRODUCT_API_URL, formData);
    return response.data;
};

// Get all products 
const getAllProductApiHandler = async () => { 
    const response = await axios.get(PRODUCT_API_URL);
    return response.data;
};

// Get product by ID 
const getProductApiHandler = async (productId) => { 
    const response = await axios.get(`${PRODUCT_API_URL}/${productId}`);
    return response.data;
};

// Delete product based on ID 
const deleteProductApiHandler = async (productId) => { 
    const response = await axios.delete(`${PRODUCT_API_URL}/${productId}`);
    return response.data;
};

// Update product based on ID 
const updateProductApiHandler = async (productId, formData) => {
    const response = await axios.patch(`${PRODUCT_API_URL}/${productId}`, formData);
    return response.data;
};

// Export API services 
export {
    addProductApiHandler,
    getProductApiHandler,
    getAllProductApiHandler,
    deleteProductApiHandler,
    updateProductApiHandler
};
