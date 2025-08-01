import mongoose from 'mongoose';
import userModel from './src/models/userModel.js';
import bcrypt from 'bcrypt';
import processEnvVar from './src/utils/processEnvVariable.js';

const createAdminUser = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(processEnvVar.DB_URL);
        console.log('Connected to MongoDB');

        // Check if admin user already exists
        const existingAdmin = await userModel.findOne({ email: 'admin@example.com' });
        if (existingAdmin) {
            console.log('Admin user already exists');
            return;
        }

        // Create admin user
        const adminUser = new userModel({
            username: 'Admin User',
            email: 'admin@example.com',
            password: 'admin123',
            role: 'admin',
            status: 'active'
        });

        // Hash password
        const salt = await bcrypt.genSalt(10);
        adminUser.password = await bcrypt.hash(adminUser.password, salt);

        // Save admin user
        await adminUser.save();
        console.log('Admin user created successfully');
        console.log('Email: admin@example.com');
        console.log('Password: admin123');
        console.log('Role: admin');
        console.log('Status: active');

    } catch (error) {
        console.error('Error creating admin user:', error);
    } finally {
        await mongoose.disconnect();
        console.log('Disconnected from MongoDB');
    }
};

createAdminUser(); 