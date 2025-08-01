import React, { useState, useEffect } from 'react';
import { updateSubcategoryApiHandler, getCategories } from '../../api';
import { toast } from 'react-toastify';

const UpdateSubcategory = ({ updateSubCategoryModal, setUpdateSubCategoryModal, subcategoryData, onClose, onSubcategoryUpdated }) => {
    const [formData, setFormData] = useState({
        name: '',
        category: '',
        description: '',
        isActive: true
    });
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);

    // Load categories and set initial form data
    useEffect(() => {
        const loadCategories = async () => {
            try {
                const response = await getCategories();
                setCategories(response.categories || []);
            } catch (error) {
                console.error('Error loading categories:', error);
                toast.error('Failed to load categories');
            }
        };

        if (updateSubCategoryModal && subcategoryData) {
            setFormData({
                name: subcategoryData.name || '',
                category: subcategoryData.category?._id || subcategoryData.category || '',
                description: subcategoryData.description || '',
                isActive: subcategoryData.isActive !== undefined ? subcategoryData.isActive : true
            });
            loadCategories();
        }
    }, [updateSubCategoryModal, subcategoryData]);

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!formData.name.trim()) {
            toast.error('Subcategory name is required');
            return;
        }

        if (!formData.category) {
            toast.error('Please select a category');
            return;
        }

        try {
            setLoading(true);
            
            const dataToSend = new FormData();
            dataToSend.append('name', formData.name.trim());
            dataToSend.append('category', formData.category);
            dataToSend.append('description', formData.description);
            dataToSend.append('isActive', formData.isActive);

            await updateSubcategoryApiHandler(subcategoryData._id, dataToSend);
            
            toast.success('Subcategory updated successfully!');
            onSubcategoryUpdated();
            onClose();
        } catch (error) {
            console.error('Error updating subcategory:', error);
            toast.error(`Failed to update subcategory: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    if (!updateSubCategoryModal) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-96 max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">
                        Update Subcategory
                    </h3>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Subcategory Name *
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-transparent"
                            placeholder="Enter subcategory name"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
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

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Description
                        </label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleInputChange}
                            rows="3"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-transparent"
                            placeholder="Enter description (optional)"
                        />
                    </div>

                    <div className="flex items-center">
                        <input
                            type="checkbox"
                            name="isActive"
                            checked={formData.isActive}
                            onChange={handleInputChange}
                            className="h-4 w-4 text-fuchsia-600 focus:ring-fuchsia-500 border-gray-300 rounded"
                        />
                        <label className="ml-2 block text-sm text-gray-900">
                            Active
                        </label>
                    </div>

                    <div className="flex justify-end space-x-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-gray-600 bg-gray-200 rounded-lg hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-4 py-2 text-white bg-fuchsia-600 rounded-lg hover:bg-fuchsia-700 focus:outline-none focus:ring-2 focus:ring-fuchsia-500 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Updating...' : 'Update'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UpdateSubcategory;