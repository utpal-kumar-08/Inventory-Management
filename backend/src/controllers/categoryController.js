import Category from '../models/categoryModel.js';

// Create new category
const createCategory = async (req, res) => {
    try {
        const { name, description } = req.body;

        if (!name) {
            return res.status(400).json({
                message: "Category name is required"
            });
        }

        const existingCategory = await Category.findOne({ name: name.toLowerCase() });
        if (existingCategory) {
            return res.status(409).json({
                message: "Category with this name already exists"
            });
        }

        // Handle image upload
        const imageUrl = req.file ? `/uploads/${req.file.filename}` : "";

        const category = await Category.create({
            name: name.toLowerCase(),
            description: description || "",
            image: imageUrl
        });

        return res.status(201).json({
            message: "Category created successfully",
            category
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: error.message
        });
    }
};

// Get all categories
const getAllCategories = async (req, res) => {
    try {
        const categories = await Category.find({}).sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Categories fetched successfully",
            categories
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: error.message
        });
    }
};

// Get category by ID
const getCategoryById = async (req, res) => {
    try {
        const { categoryId } = req.params;

        const category = await Category.findById(categoryId);
        if (!category) {
            return res.status(404).json({
                message: "Category not found"
            });
        }

        return res.status(200).json({
            message: "Category fetched successfully",
            category
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: error.message
        });
    }
};

// Update category
const updateCategory = async (req, res) => {
    try {
        const { categoryId } = req.params;
        const { name, description } = req.body;

        const category = await Category.findById(categoryId);
        if (!category) {
            return res.status(404).json({
                message: "Category not found"
            });
        }

        if (name) {
            const existingCategory = await Category.findOne({ 
                name: name.toLowerCase(),
                _id: { $ne: categoryId }
            });
            if (existingCategory) {
                return res.status(409).json({
                    message: "Category with this name already exists"
                });
            }
            category.name = name.toLowerCase();
        }

        if (description !== undefined) {
            category.description = description;
        }

        // Handle image upload
        if (req.file) {
            category.image = `/uploads/${req.file.filename}`;
        }

        const updatedCategory = await category.save();

        return res.status(200).json({
            message: "Category updated successfully",
            category: updatedCategory
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: error.message
        });
    }
};

// Delete category
const deleteCategory = async (req, res) => {
    try {
        const { categoryId } = req.params;

        const category = await Category.findById(categoryId);
        if (!category) {
            return res.status(404).json({
                message: "Category not found"
            });
        }

        await Category.findByIdAndDelete(categoryId);

        return res.status(200).json({
            message: "Category deleted successfully"
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: error.message
        });
    }
};

export {
    createCategory,
    getAllCategories,
    getCategoryById,
    updateCategory,
    deleteCategory
}; 