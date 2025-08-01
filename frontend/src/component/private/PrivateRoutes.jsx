import React from 'react'
import { Navigate } from 'react-router-dom';
import { userSelector } from '../../redux/userSlices/userSlice';
<<<<<<< HEAD
import { useSelector, useDispatch } from 'react-redux';


const PrivateRoutes = ({ children }) => {
    const userStatus = useSelector(userSelector);
    const isAuthenticated = true;
=======
import { useSelector } from 'react-redux';

const PrivateRoutes = ({ children }) => {
    const userStatus = useSelector(userSelector);
    const isAuthenticated = userStatus.isLoggedIn;
>>>>>>> master
    return isAuthenticated ? children : <Navigate to={'/inventory-management'}/>
}

export default PrivateRoutes;