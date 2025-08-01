import axios from 'axios';

<<<<<<< HEAD

// backend url
const PRODUCT_API_URL = "https://inventory-management-sopan.onrender.com/api/v1/product";


// create new product api 
=======
// Backend URL - Updated to match your backend port and API structure
const PRODUCT_API_URL = "http://localhost:5050/api/v1/product";

// Create new product API 
>>>>>>> master
const addProductApiHandler = async (formData) => {
    const response = await axios.post(PRODUCT_API_URL, formData);
    return response.data;
};

<<<<<<< HEAD

// get all products 
=======
// Get all products 
>>>>>>> master
const getAllProductApiHandler = async () => { 
    const response = await axios.get(PRODUCT_API_URL);
    return response.data;
};

<<<<<<< HEAD

// get product by id 
const getProductApiHandler = async (productId) => { 
    const response = await axios.get(PRODUCT_API_URL + productId);
    return response.data;
};


// delete product based on id 
const deleteProductApiHandler = async (productId) => { 
    const response = await axios.delete(PRODUCT_API_URL + productId);
    return response.data;
};


// update product based on id 
const updateProductApiHandler = async (productId, formData) => {
    const response = await axios.patch(`${PRODUCT_API_URL}${productId}`, formData);
    return response.data;
};


// export API services 
=======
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
>>>>>>> master
export {
    addProductApiHandler,
    getProductApiHandler,
    getAllProductApiHandler,
    deleteProductApiHandler,
    updateProductApiHandler
};
