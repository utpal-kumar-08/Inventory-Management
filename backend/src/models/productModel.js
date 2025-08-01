import mongoose from 'mongoose';

<<<<<<< HEAD

const productSchema = mongoose.Schema(
    {
        productName: {
            type: String,
            required: [true, "Please add a product name!"],
        },
        productImage: {
            type: String,
            required: [true, "Please add a product image!"]
        },
        subcategory: {
            type: String,
            required: [true, "Please add a subcategory!"],
        },
        category: {
            type: String,
            required: [true, "Please add a category!"],
        },
        status: {
            type: String,
            enum: ["Active", "Inactive"],
            default: "Inactive",
            required: true
        },
        user:{
            type:mongoose.Schema.Types.ObjectId,
            ref: "User"
        },
    },
    {
        timestamp: true
    }
);


const productModel = mongoose.model("Product", productSchema);
export default productModel;
=======
const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Product name is required'],
        trim: true
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: [true, 'Category is required']
    },
    subcategory: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Subcategory',
        required: [true, 'Subcategory is required']
    },
    price: {
        type: Number,
        required: [true, 'Price is required'],
        min: [0, 'Price cannot be negative']
    },
    quantity: {
        type: Number,
        required: [true, 'Quantity is required'],
        min: [0, 'Quantity cannot be negative'],
        default: 0
    },
    description: {
        type: String,
        default: ''
    },
    imgUrl: {
        type: String,
        default: ''
    },
    isActive: {
        type: Boolean,
        default: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
}, {
    timestamps: true
});

// Create indexes for better query performance
productSchema.index({ name: 1, category: 1 });
productSchema.index({ isActive: 1 });
productSchema.index({ quantity: 1 });

const Product = mongoose.model('Product', productSchema);

export default Product;
>>>>>>> master
