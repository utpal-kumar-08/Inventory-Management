import Subcategory from '../models/subcategoryModel.js';
import Category from '../models/categoryModel.js';

// Create new subcategory
const createSubcategory = async (req, res) => {
    try {
        const { name, category, description } = req.body;

        if (!name || !category) {
            return res.status(400).json({
                message: "Subcategory name and category are required"
            });
        }

        // Check if category exists
        const categoryExists = await Category.findById(category);
        if (!categoryExists) {
            return res.status(404).json({
                message: "Category not found"
            });
        }

        // Check if subcategory already exists in this category
        const existingSubcategory = await Subcategory.findOne({ 
            name: name.toLowerCase(),
            category: category
        });
        
        if (existingSubcategory) {
            return res.status(409).json({
                message: "Subcategory with this name already exists in this category"
            });
        }

        // Handle image upload
        const imageUrl = req.file ? `/uploads/${req.file.filename}` : "";

        const subcategory = await Subcategory.create({
            name: name.toLowerCase(),
            category: category,
            description: description || "",
            image: imageUrl
        });

        // Populate category details
        await subcategory.populate('category', 'name');

        return res.status(201).json({
            message: "Subcategory created successfully",
            subcategory
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: error.message
        });
    }
};

// Get all subcategories
const getAllSubcategories = async (req, res) => {
    try {
        const subcategories = await Subcategory.find({})
            .populate('category', 'name')
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Subcategories fetched successfully",
            subcategories
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: error.message
        });
    }
};

// Get subcategory by ID
const getSubcategoryById = async (req, res) => {
    try {
        const { subcategoryId } = req.params;

        const subcategory = await Subcategory.findById(subcategoryId)
            .populate('category', 'name');
            
        if (!subcategory) {
            return res.status(404).json({
                message: "Subcategory not found"
            });
        }

        return res.status(200).json({
            message: "Subcategory fetched successfully",
            subcategory
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: error.message
        });
    }
};

// Update subcategory
const updateSubcategory = async (req, res) => {
    try {
        const { subcategoryId } = req.params;
        const { name, category, description, isActive } = req.body;

        const subcategory = await Subcategory.findById(subcategoryId);
        if (!subcategory) {
            return res.status(404).json({
                message: "Subcategory not found"
            });
        }

        if (name) {
            // Check if subcategory already exists in this category
            const existingSubcategory = await Subcategory.findOne({ 
                name: name.toLowerCase(),
                category: category || subcategory.category,
                _id: { $ne: subcategoryId }
            });
            
            if (existingSubcategory) {
                return res.status(409).json({
                    message: "Subcategory with this name already exists in this category"
                });
            }
            subcategory.name = name.toLowerCase();
        }

        if (category) {
            // Check if category exists
            const categoryExists = await Category.findById(category);
            if (!categoryExists) {
                return res.status(404).json({
                    message: "Category not found"
                });
            }
            subcategory.category = category;
        }

        if (description !== undefined) {
            subcategory.description = description;
        }

        if (isActive !== undefined) {
            subcategory.isActive = isActive;
        }

        // Handle image upload
        if (req.file) {
            subcategory.image = `/uploads/${req.file.filename}`;
        }

        const updatedSubcategory = await subcategory.save();
        await updatedSubcategory.populate('category', 'name');

        return res.status(200).json({
            message: "Subcategory updated successfully",
            subcategory: updatedSubcategory
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: error.message
        });
    }
};

// Delete subcategory
const deleteSubcategory = async (req, res) => {
    try {
        const { subcategoryId } = req.params;

        const subcategory = await Subcategory.findById(subcategoryId);
        if (!subcategory) {
            return res.status(404).json({
                message: "Subcategory not found"
            });
        }

        await Subcategory.findByIdAndDelete(subcategoryId);

        return res.status(200).json({
            message: "Subcategory deleted successfully"
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: error.message
        });
    }
};

export {
    createSubcategory,
    getAllSubcategories,
    getSubcategoryById,
    updateSubcategory,
    deleteSubcategory
}; 