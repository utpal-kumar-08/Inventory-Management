import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Define user schema (simplified version)
const userSchema = new mongoose.Schema({
    username: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['admin', 'manager', 'staff', 'user'], default: 'user' },
    photo: { type: String, default: "https://i.ibb.co/4pDNDk1/avatar.png" }
}, { timestamps: true });

// Hash password before saving
userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) {
        return next();
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

const User = mongoose.model("User", userSchema);

const createAdminUser = async () => {
    try {
        // Connect to MongoDB
        const mongoUrl = process.env.DB_URL || 'mongodb://localhost:27017/inventory';
        await mongoose.connect(mongoUrl);
        console.log('✅ Connected to MongoDB');

        // Check if admin user already exists
        const existingAdmin = await User.findOne({ email: 'admin@example.com' });
        if (existingAdmin) {
            console.log('⚠️  Admin user already exists');
            console.log('📧 Email: admin@example.com');
            console.log('🔑 Password: admin123');
            console.log('👤 Role: admin');
            return;
        }

        // Create admin user
        const adminUser = new User({
            username: 'Admin User',
            email: 'admin@example.com',
            password: 'admin123',
            role: 'admin'
        });

        // Save admin user
        await adminUser.save();
        console.log('✅ Admin user created successfully!');
        console.log('📧 Email: admin@example.com');
        console.log('🔑 Password: admin123');
        console.log('👤 Role: admin');
        console.log('\n🎯 Now you can login as administrator!');

    } catch (error) {
        console.error('❌ Error creating admin user:', error.message);
        console.log('\n💡 Make sure:');
        console.log('1. MongoDB is running');
        console.log('2. Your .env file has DB_URL configured');
    } finally {
        await mongoose.disconnect();
        console.log('🔌 Disconnected from MongoDB');
    }
};

createAdminUser(); 