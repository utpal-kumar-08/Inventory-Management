<<<<<<< HEAD
import React from 'react'

const AddNewProduct = (props) => {
    const { addProductModal, setAddProductModal } = props;
    return (
        <div

            className=" overflow-y-auto overflow-x-hidden  z-50 justify-center items-center w-full md:inset-0 h-modal md:h-full"
        >
            <div className="relative p-4 w-full max-w-2xl h-full md:h-auto">
                {/* Modal content */}
                <div className="relative p-4 bg-white rounded-lg shadow dark:bg-gray-800 sm:p-5">
                    {/* Modal header */}
                    <div className="flex justify-between items-center pb-4 mb-4 rounded-t border-b sm:mb-5 dark:border-gray-600">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                            Add Category
                        </h3>

                    </div>
                    {/* Modal body */}
                    <form action="">
                        <div className="grid gap-4 mb-4 sm:grid-cols-2">
                            <div>
                                <label
                                    htmlFor="name"
                                    className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                                >
                                    Category Name
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    id="name"
                                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                                    placeholder="Type product name"
                                    required=""
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="image"
                                    className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                                >
                                    Image
                                </label>
                                <input
                                    type="file"
                                    name="image"
                                    id="image"
                                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"

                                />
                            </div>
                        </div>
                        <div className="flex  justify-end items-center gap-4">

                            <button
                                type="button"
                                onClick={() => setAddProductModal(!addProductModal)}
                                className="text-red-600 inline-flex items-center hover:text-white border border-red-600 hover:bg-red-600 focus:ring-4 focus:outline-none focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:border-red-500 dark:text-red-500 dark:hover:text-white dark:hover:bg-red-600 dark:focus:ring-red-900"
                            >

                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="text-black inline-flex items-center hover:text-white border border-green-600 hover:bg-green-600 focus:ring-4 focus:outline-none focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:border-red-500 dark:text-red-500 dark:hover:text-white dark:hover:bg-red-600 dark:focus:ring-red-900"

                            >
                                Save
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default AddNewProduct
=======
import React, { useState, useEffect } from 'react';
import { addProductApiHandler, getCategories, getSubcategories } from '../../api';
import { toast } from 'react-toastify';

const AddNewProduct = ({ addProductModal, setAddProductModal, onProductAdded }) => {
    const [formData, setFormData] = useState({
        name: '',
        category: '',
        subcategory: '',
        price: '',
        quantity: '',
        description: '',
        isActive: true
    });
    const [categories, setCategories] = useState([]);
    const [subcategories, setSubcategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);

    // Load categories and subcategories
    useEffect(() => {
        const loadData = async () => {
            try {
                const [categoriesResponse, subcategoriesResponse] = await Promise.all([
                    getCategories(),
                    getSubcategories()
                ]);
                setCategories(categoriesResponse.categories || []);
                setSubcategories(subcategoriesResponse.subcategories || []);
            } catch (error) {
                console.error('Error loading data:', error);
                toast.error('Failed to load categories and subcategories');
            }
        };

        if (addProductModal) {
            loadData();
        }
    }, [addProductModal]);

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        
        // If category is changing, reset subcategory
        if (name === 'category') {
            setFormData(prev => ({
                ...prev,
                [name]: value,
                subcategory: '' // Reset subcategory when category changes
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: type === 'checkbox' ? checked : value
            }));
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedImage(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!formData.name.trim()) {
            toast.error('Product name is required');
            return;
        }

        if (!formData.category) {
            toast.error('Please select a category');
            return;
        }

        if (!formData.subcategory) {
            toast.error('Please select a subcategory');
            return;
        }

        if (!formData.price || formData.price <= 0) {
            toast.error('Please enter a valid price');
            return;
        }

        if (!formData.quantity || formData.quantity < 0) {
            toast.error('Please enter a valid quantity');
            return;
        }

        try {
            setLoading(true);
            
            const dataToSend = new FormData();
            dataToSend.append('name', formData.name.trim());
            dataToSend.append('category', formData.category);
            dataToSend.append('subcategory', formData.subcategory);
            dataToSend.append('price', formData.price);
            dataToSend.append('quantity', formData.quantity);
            dataToSend.append('description', formData.description);
            dataToSend.append('isActive', formData.isActive);

            if (selectedImage) {
                dataToSend.append('image', selectedImage);
            }

            await addProductApiHandler(dataToSend);
            
            toast.success('Product added successfully!');
            onProductAdded();
            handleClose();
        } catch (error) {
            console.error('Error adding product:', error);
            toast.error(`Failed to add product: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    const handleClose = () => {
        setAddProductModal(false);
        setFormData({
            name: '',
            category: '',
            subcategory: '',
            price: '',
            quantity: '',
            description: '',
            isActive: true
        });
        setSelectedImage(null);
    };

    // Filter subcategories based on selected category
    const filteredSubcategories = subcategories.filter(sub => {
        // Handle both ObjectId and populated category references
        const subCategoryId = sub.category?._id || sub.category;
        return subCategoryId === formData.category;
    });

    // Fallback: if no subcategories found for selected category, show all subcategories
    // but only if they have valid category associations
    const availableSubcategories = formData.category && filteredSubcategories.length === 0 
        ? subcategories.filter(sub => sub.category && (sub.category._id || sub.category)) // Only show subcategories with valid category associations
        : filteredSubcategories;

    // Add debug logging
    console.log('Categories:', categories);
    console.log('Subcategories:', subcategories);
    console.log('Selected category:', formData.category);
    console.log('Filtered subcategories:', filteredSubcategories);
    console.log('Available subcategories:', availableSubcategories);
    console.log('Subcategories with valid categories:', subcategories.filter(sub => sub.category && (sub.category._id || sub.category)));

    if (!addProductModal) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-semibold text-gray-900">
                        Add New Product
                    </h3>
                    <button
                        onClick={handleClose}
                        className="text-gray-400 hover:text-gray-600"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Product Name */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Product Name *
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-transparent"
                                placeholder="Enter product name"
                                required
                            />
                        </div>

                        {/* Price */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Price *
                            </label>
                            <input
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleInputChange}
                                min="0"
                                step="0.01"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-transparent"
                                placeholder="0.00"
                                required
                            />
                        </div>

                        {/* Category */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Category *
                            </label>
                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-transparent"
                                required
                            >
                                <option value="">Select a category</option>
                                {categories.map(category => (
                                    <option key={category._id} value={category._id}>
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Subcategory */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Subcategory *
                            </label>
                            <select
                                name="subcategory"
                                value={formData.subcategory}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-transparent"
                                required
                                disabled={!formData.category}
                            >
                                <option value="">
                                    {!formData.category 
                                        ? "Please select a category first" 
                                        : availableSubcategories.length === 0 
                                            ? "No subcategories available" 
                                            : `Select a subcategory (${availableSubcategories.length} available)`
                                    }
                                </option>
                                {availableSubcategories.map(subcategory => (
                                    <option key={subcategory._id} value={subcategory._id}>
                                        {subcategory.name}
                                    </option>
                                ))}
                            </select>
                            {!formData.category && (
                                <p className="text-sm text-gray-500 mt-1">
                                    Please select a category first to see available subcategories
                                </p>
                            )}
                            {formData.category && availableSubcategories.length > 0 && (
                                <p className="text-sm text-green-600 mt-1">
                                    ✓ {availableSubcategories.length} subcategory(ies) available for this category
                                </p>
                            )}
                            {formData.category && availableSubcategories.length === 0 && (
                                <div className="text-sm text-yellow-600 mt-1">
                                    <p>⚠️ No relevant subcategories found for this category</p>
                                    <p className="text-xs mt-1">
                                        This might be because:
                                        <br />• Subcategories don't have proper category associations
                                        <br />• No subcategories exist for this category
                                        <br />
                                        <br />💡 Solution: Go to Subcategories page and click 
                                        <strong>"Clear & Add Category-Specific Subcategories"</strong> 
                                        to fix this issue
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Quantity */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Quantity *
                            </label>
                            <input
                                type="number"
                                name="quantity"
                                value={formData.quantity}
                                onChange={handleInputChange}
                                min="0"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-transparent"
                                placeholder="0"
                                required
                            />
                        </div>

                        {/* Image */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Product Image
                            </label>
                            <input
                                type="file"
                                name="image"
                                onChange={handleImageChange}
                                accept="image/*"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-transparent"
                            />
                            {selectedImage && (
                                <p className="text-sm text-green-600 mt-1">
                                    ✓ {selectedImage.name} selected
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Description
                        </label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleInputChange}
                            rows="3"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-transparent"
                            placeholder="Enter product description (optional)"
                        />
                    </div>

                    {/* Active Status */}
                    <div className="flex items-center">
                        <input
                            type="checkbox"
                            name="isActive"
                            checked={formData.isActive}
                            onChange={handleInputChange}
                            className="h-4 w-4 text-fuchsia-600 focus:ring-fuchsia-500 border-gray-300 rounded"
                        />
                        <label className="ml-2 block text-sm text-gray-900">
                            Active Product
                        </label>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-end space-x-3 pt-4">
                        <button
                            type="button"
                            onClick={handleClose}
                            className="px-4 py-2 text-gray-600 bg-gray-200 rounded-lg hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-4 py-2 text-white bg-fuchsia-600 rounded-lg hover:bg-fuchsia-700 focus:outline-none focus:ring-2 focus:ring-fuchsia-500 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Adding...' : 'Add Product'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddNewProduct;
>>>>>>> master
