import axios from "axios";
import { toast } from "react-toastify";

// backend url
const BACKEND_BASE_URL = "http://localhost:5050/api/v1/user";

// email validation
const validateEmail = async (email) => {
    return await email.match(/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/);
};


// register user
const registerUserApiHandler = async (userData) => {
    try {
        const response = await axios.post(`${BACKEND_BASE_URL}/register`, userData, {
            withCredentials: true
        });
        if (response.statusText === 'OK') {
            toast.success("User Registered successfully.");
        }
        return response.data;
    } catch (error) {
        const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
        toast.error(message);
        throw error; // Re-throw to handle in the slice
    }
};


//  login user
const loginUserApiHandler = async (userData) => { 
    try {
        const response = await axios.post(`${BACKEND_BASE_URL}/login`, userData, {
            withCredentials: true // This ensures cookies are sent and received
        });
        if (response.statusText === "OK") {
            toast.success("User Login Successfully.");
            // Store user data in localStorage for frontend use
            if (response.data && response.data._id) {
                localStorage.setItem('userData', JSON.stringify(response.data));
            }
        }
        return response.data;
    } catch (error) {
        const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
        toast.error(message);
        throw error; // Re-throw to handle in the slice
    }
};


//logout user
const logoutUserApiHandler = async () => {
    try {
        await axios.post(`${BACKEND_BASE_URL}/logout`, {}, {
            withCredentials: true
        });
        // Clear localStorage on logout
        localStorage.removeItem('userData');
        toast.success("Logged out successfully");
    } catch (error) {
        const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
        toast.error(message);
    }
};


// forgot password
const forgotPasswordApiHandler = async (userData) => {
    try {
        const response = await axios.post(`${BACKEND_BASE_URL}/forgot-password`, userData);
        toast.success(response.data.message);
    } catch (error) {
        const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
        toast.error(message);
    }
};


// reset password
const resetPasswordApiHandler = async (userData, resetToken) => { 
    try {
        const response = await axios.put(`${BACKEND_BASE_URL}/reset-password/${resetToken}`, userData);
        return response.data;
    } catch (error) {
        const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
        toast.error(message);
    }
};


// get login status
const getLoginStatusApiHandler = async () => { 
    try {
        const response = await axios.get(`${BACKEND_BASE_URL}/logged`, {
            withCredentials: true
        });
        
        // Handle new response format that includes user data
        if (response.data && response.data.isLoggedIn && response.data.user) {
            // Store user data in localStorage
            localStorage.setItem('userData', JSON.stringify(response.data.user));
            return response.data;
        } else if (response.data === true) {
            // Handle old format for backward compatibility
            return { isLoggedIn: true, user: null };
        } else {
            return { isLoggedIn: false, user: null };
        }
    } catch (error) {
        const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
        console.log(message);
        return { isLoggedIn: false, user: null };
    }
};


// get user
const getUserApiHandler = async () => {
    try {
        const response = await axios.get(`${BACKEND_BASE_URL}/get-user`, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
        toast.error(message);
    }
};


// update user profile
const updateUserApiHandler = async (formData) => { 
    try {
        const response = await axios.patch(`${BACKEND_BASE_URL}/update-user`, formData, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
        toast.error(message);
    }
};


// change password
const changePasswordApiHandler = async (formData) => {
    try {
        const response = await axios.patch(`${BACKEND_BASE_URL}/change-password`, formData, {
            withCredentials: true
        });
        return response.data;
    } catch (error) {
        const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
        toast.error(message);
    }
};


export {
    validateEmail,
    registerUserApiHandler,
    loginUserApiHandler,
    logoutUserApiHandler,
    getLoginStatusApiHandler,
    getUserApiHandler,
    updateUserApiHandler,
    changePasswordApiHandler,
    forgotPasswordApiHandler,
    resetPasswordApiHandler
};