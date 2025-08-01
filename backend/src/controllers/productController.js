import Product from "../models/productModel.js";
import Category from "../models/categoryModel.js";
import Subcategory from "../models/subcategoryModel.js";

/**
 * Add new product.
 * 
 * @param {Object} req - The request object from the client.
 * @param {Object} req.body - The body of the request containing the new product data.
 * @param {string} req.body.name - The name of the product.
 * @param {string} req.body.category - The category ID of the product.
 * @param {string} req.body.subcategory - The subcategory ID of the product.
 * @param {number} req.body.price - The price of the product.
 * @param {number} req.body.quantity - The quantity of the product.
 * @param {string} req.body.description - The description of the product.
 * @param {boolean} req.body.isActive - The active status of the product.
 * @param {Object} req.file - The uploaded image file.
 * @param {Object} res - The response object to send the response to the client.
 * @returns {Object} - Returns a JSON response with a message and the newly created product if successful.
 * @throws {Error} - Returns a JSON response with an error message and a status code if an error occurs.
 * @desc    Creates a new product in the database.
 * @route   POST /api/v1/product
 * @access  Private
 */
const addNewProduct = async (req, res) => {
    try {
        const { name, category, subcategory, price, quantity, description, isActive } = req.body;

        // Check if all required fields are provided
        if (!name || !category || !subcategory || !price || !quantity) {
            return res.status(400).json({ 
                message: "Please fill in all required fields: name, category, subcategory, price, quantity" 
            });
        }

        // Check if category exists
        const categoryExists = await Category.findById(category);
        if (!categoryExists) {
            return res.status(404).json({
                message: "Category not found"
            });
        }

        // Check if subcategory exists
        const subcategoryExists = await Subcategory.findById(subcategory);
        if (!subcategoryExists) {
            return res.status(404).json({
                message: "Subcategory not found"
            });
        }

        // Handle image upload
        const imageUrl = req.file ? `/uploads/${req.file.filename}` : "";

        // Create new product
        const newProduct = await Product.create({
            name: name.trim(),
            category: category,
            subcategory: subcategory,
            price: parseFloat(price),
            quantity: parseInt(quantity),
            description: description || "",
            imgUrl: imageUrl,
            isActive: isActive !== undefined ? isActive : true
        });

        // Populate category and subcategory details
        await newProduct.populate('category', 'name');
        await newProduct.populate('subcategory', 'name');

        res.status(201).json({
            message: "Product added successfully.",
            product: newProduct
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal server issue!",
            error: error.message
        });
    }
};

/**
 * Update product by ID.
 * 
 * @param {Object} req - The request object from the client.
 * @param {Object} req.params - The parameters from the request.
 * @param {string} req.params.id - The ID of the product to be updated.
 * @param {Object} req.body - The updated product data.
 * @param {Object} res - The response object to send the response to the client.
 * @returns {Object} - Returns a JSON response with the updated product or an error message.
 * @throws {Error} - Returns a JSON response with an error message and a status code if an error occurs.
 * @desc    Updates a product by its ID with the new data.
 * @route   PUT /api/v1/product/:id
 * @access  Private
 */
const updateProduct = async (req, res) => {
    try {
        const productId = req.params.id;
        const { name, category, subcategory, price, quantity, description, isActive } = req.body;

        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({
                message: "Product not found!"
            });
        }

        // Update fields if provided
        if (name) product.name = name.trim();
        if (category) {
            const categoryExists = await Category.findById(category);
            if (!categoryExists) {
                return res.status(404).json({
                    message: "Category not found"
                });
            }
            product.category = category;
        }
        if (subcategory) {
            const subcategoryExists = await Subcategory.findById(subcategory);
            if (!subcategoryExists) {
                return res.status(404).json({
                    message: "Subcategory not found"
                });
            }
            product.subcategory = subcategory;
        }
        if (price) product.price = parseFloat(price);
        if (quantity !== undefined) product.quantity = parseInt(quantity);
        if (description !== undefined) product.description = description;
        if (isActive !== undefined) product.isActive = isActive;

        // Handle image upload
        if (req.file) {
            product.imgUrl = `/uploads/${req.file.filename}`;
        }

        const updatedProduct = await product.save();
        
        // Populate category and subcategory details
        await updatedProduct.populate('category', 'name');
        await updatedProduct.populate('subcategory', 'name');

        res.status(200).json({
            message: "Product updated successfully.",
            product: updatedProduct
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Internal Server Error!",
            error: error.message
        });
    }
};

/**
 * Delete product by ID.
 * 
 * @param {Object} req - The request object from the client.
 * @param {Object} req.params - The parameters from the request.
 * @param {string} req.params.id - The ID of the product to be deleted.
 * @param {Object} res - The response object to send the response to the client.
 * @returns {Object} - Returns a JSON response with a success message if the product is deleted or an error message if not.
 * @throws {Error} - Returns a JSON response with an error message and a status code if an error occurs.
 * @desc    Deletes a product by its ID from the database.
 * @route   DELETE /api/v1/product/:id
 * @access  Private
 */
const deleteProduct = async (req, res) => {
    try {
        const productId = req.params.id;

        // Find the product by ID and delete it
        const product = await Product.findByIdAndDelete(productId);

        if (product) {
            res.status(200).json({
                message: "Product deleted successfully."
            });
        } else {
            res.status(404).json({
                message: "Product not found!"
            });
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal Server Error!",
            error: error.message
        });
    }
};

/**
 * Find product by ID.
 * 
 * @param {Object} req - The request object from the client.
 * @param {Object} req.params - The parameters from the request.
 * @param {string} req.params.id - The ID of the product to be retrieved.
 * @param {Object} res - The response object to send the response to the client.
 * @returns {Object} - Returns a JSON response with the found product or an error message.
 * @throws {Error} - Returns a JSON response with an error message and a status code if an error occurs.
 * @desc    Retrieves a product by its ID from the database.
 * @route   GET /api/v1/product/:id
 * @access  Public
 */
const getProductById = async (req, res) => {
    try {
        const productId = req.params.id;

        const product = await Product.findById(productId)
            .populate('category', 'name')
            .populate('subcategory', 'name');
            
        if (product) {
            res.status(200).json({
                message: "Product found.",
                product: product
            });
        } else {
            res.status(404).json({
                message: "Product not found!"
            });
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal Server Error!"
        });
    }
};

/**
 * Get all products.
 * 
 * @param {Object} req - The request object from the client.
 * @param {Object} res - The response object to send the response to the client.
 * @returns {Object} - Returns a JSON response with a list of all products.
 * @throws {Error} - Returns a JSON response with an error message and a status code if an error occurs.
 * @desc    Retrieves all products from the database.
 * @route   GET /api/v1/product
 * @access  Public
 */
const getAllProduct = async (req, res) => {
    try {
        const allProducts = await Product.find()
            .populate('category', 'name')
            .populate('subcategory', 'name')
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Products retrieved successfully.",
            products: allProducts
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal Server Error!"
        });
    }
};

export {
    addNewProduct,
    updateProduct,
    deleteProduct,
    getProductById,
    getAllProduct,
};