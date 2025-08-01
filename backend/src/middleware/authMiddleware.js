import jwt from 'jsonwebtoken';
import processEnvVar from '../utils/processEnvVariable.js';
import userModel from '../models/userModel.js';


const isAuthorised = async (req, res, next) => {
    let token;
    
    // Check for token in Authorization header (Bearer token)
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
        token = authHeader.substring(7); // Remove 'Bearer ' prefix
    }
    
    // If no token in header, check cookies
    if (!token && req.cookies && req.cookies.jwt) {
        token = req.cookies.jwt;
    }

    if (!token) {
        return res.status(401).json({ message: 'Not authorized, no token' });
    }

    try {
        // Verify token
        const decoded = jwt.verify(token, processEnvVar.JWT_SECRET);

        // Get user from the token
        req.user = await userModel.findById(decoded.userId).select('-password'); // exclude password

        if (!req.user) {
            return res.status(401).json({ message: "User not found!" });
        }

        next();
    } catch (error) {
        console.error(error);
        res.status(401).json({ message: 'Not authorized, token failed' });
    }
};


export default isAuthorised;
