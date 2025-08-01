import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import path from 'path';

import errorHandler from './middleware/errorMiddleware.js';
import userRoutes from './routes/userRoutes.js';
import productRoutes from './routes/productRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import subcategoryRoutes from './routes/subcategoryRoutes.js';
import chatRoutes from './routes/chatRoutes.js';
import predictiveRoutes from './routes/predictiveRoutes.js';
import connectToMongoDB from './database/connectToMongoDB.js';

const server = express();

// Connect to MongoDB
connectToMongoDB();

// Middlewares
server.use(cors({
    origin: ['http://localhost:3030', 'http://localhost:3031', 'http://localhost:8080'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept', 'Origin']
}));
server.use(express.json());
server.use(express.urlencoded({ extended: true }));
server.use(cookieParser());
server.use(bodyParser.json());

// Static files
server.use('/uploads', express.static(path.resolve('src', 'uploads')));

// Routes
server.get('/', (req, res) => res.send("Hello developer!"));
server.use('/api/v1/user', userRoutes);
server.use('/api/v1/product', productRoutes);
server.use('/api/v1/category', categoryRoutes);
server.use('/api/v1/subcategory', subcategoryRoutes);
server.use('/api/v1/chat', chatRoutes);
server.use('/api/v1/predictive', predictiveRoutes);

// Error handler
server.use(errorHandler);

export default server;
