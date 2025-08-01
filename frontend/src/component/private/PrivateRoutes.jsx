import React from 'react'
import { Navigate } from 'react-router-dom';
import { userSelector } from '../../redux/userSlices/userSlice';
import { useSelector } from 'react-redux';

const PrivateRoutes = ({ children }) => {
    const userStatus = useSelector(userSelector);
    const isAuthenticated = userStatus.isLoggedIn;
    return isAuthenticated ? children : <Navigate to={'/inventory-management'}/>
}

export default PrivateRoutes;