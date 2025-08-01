import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { getCategories, addCategoryApiHandler, deleteCategoryApiHandler, updateCategoryApiHandler } from '../../api';
import { toast } from 'react-toastify';
import { getImageUrl } from '../../utils/imageUtils';
import { hasPermission, getUserRole, PERMISSIONS } from '../../utils/rolePermissions';
import PermissionGuard from '../../components/PermissionGuard';

const CategoryManagement = () => {
    const { user } = useSelector((state) => state.user);
    const userRole = getUserRole(user);
    
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [showAddModal, setShowAddModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        isActive: true
    });
    const [selectedImage, setSelectedImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            setLoading(true);
            const response = await getCategories();
            setCategories(response.categories || []);
        } catch (error) {
            console.error('Error fetching categories:', error);
            toast.error('Failed to fetch categories');
        } finally {
            setLoading(false);
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedImage(file);
            // Create preview
            const reader = new FileReader();
            reader.onload = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleAddCategory = async (e) => {
        e.preventDefault();
        try {
            const dataToSend = new FormData();
            dataToSend.append('name', formData.name.trim());
            dataToSend.append('description', formData.description);
            dataToSend.append('isActive', formData.isActive);
            
            if (selectedImage) {
                dataToSend.append('image', selectedImage);
            }

            await addCategoryApiHandler(dataToSend);
            toast.success('Category added successfully!');
            setShowAddModal(false);
            setFormData({ name: '', description: '', isActive: true });
            setSelectedImage(null);
            setImagePreview(null);
            fetchCategories();
        } catch (error) {
            console.error('Error adding category:', error);
            toast.error(`Failed to add category: ${error.message}`);
        }
    };

    const handleEditCategory = async (e) => {
        e.preventDefault();
        try {
            const dataToSend = new FormData();
            dataToSend.append('name', formData.name.trim());
            dataToSend.append('description', formData.description);
            dataToSend.append('isActive', formData.isActive);
            
            if (selectedImage) {
                dataToSend.append('image', selectedImage);
            }

            await updateCategoryApiHandler(selectedCategory._id, dataToSend);
            toast.success('Category updated successfully!');
            setShowEditModal(false);
            setSelectedCategory(null);
            setFormData({ name: '', description: '', isActive: true });
            setSelectedImage(null);
            setImagePreview(null);
            fetchCategories();
        } catch (error) {
            console.error('Error updating category:', error);
            toast.error(`Failed to update category: ${error.message}`);
        }
    };

    const handleDeleteCategory = async () => {
        try {
            await deleteCategoryApiHandler(selectedCategory._id);
            toast.success('Category deleted successfully!');
            setShowDeleteModal(false);
            setSelectedCategory(null);
            fetchCategories();
        } catch (error) {
            console.error('Error deleting category:', error);
            toast.error(`Failed to delete category: ${error.message}`);
        }
    };

    const filteredCategories = categories.filter(category =>
        category.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Category Management</h2>
                    <p className="text-gray-600">Manage your product categories</p>
                </div>
                <PermissionGuard 
                    permission={PERMISSIONS.CREATE_CATEGORIES}
                    fallback={<div className="text-sm text-gray-500">No permission to add categories</div>}
                    showAccessDenied={false}
                >
                    <button
                        onClick={() => setShowAddModal(true)}
                        className="px-4 py-2 bg-fuchsia-600 text-white rounded-lg hover:bg-fuchsia-700 transition-colors"
                    >
                        Add Category
                    </button>
                </PermissionGuard>
            </div>

            {/* Search */}
            <div className="bg-white rounded-lg shadow p-4">
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search categories..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                    />
                </div>
            </div>

            {/* Categories Grid */}
            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-fuchsia-600"></div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredCategories.map((category) => (
                        <div key={category._id} className="bg-white rounded-lg shadow p-6">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center space-x-3">
                                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
                                        {category.image ? (
                                            <img
                                                src={getImageUrl(category.image)}
                                                alt={category.name}
                                                className="w-full h-full object-cover"
                                                onError={(e) => {
                                                    e.target.style.display = 'none';
                                                    e.target.nextSibling.style.display = 'flex';
                                                }}
                                            />
                                        ) : null}
                                        <div className={`w-full h-full flex items-center justify-center text-gray-400 ${category.image ? 'hidden' : ''}`}>
                                            <span className="text-lg">📁</span>
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-900">{category.name}</h3>
                                        <p className="text-sm text-gray-500">{category.description || 'No description'}</p>
                                    </div>
                                </div>
                                <span className={`px-2 py-1 text-xs rounded-full ${
                                    category.isActive 
                                        ? 'bg-green-100 text-green-800' 
                                        : 'bg-red-100 text-red-800'
                                }`}>
                                    {category.isActive ? 'Active' : 'Inactive'}
                                </span>
                            </div>
                            
                            <div className="flex space-x-2">
                                <PermissionGuard 
                                    permission={PERMISSIONS.EDIT_CATEGORIES}
                                    fallback={<div className="flex-1 px-3 py-2 text-sm bg-gray-100 text-gray-400 rounded-lg cursor-not-allowed">Edit</div>}
                                    showAccessDenied={false}
                                >
                                    <button
                                        onClick={() => {
                                            setSelectedCategory(category);
                                            setFormData({
                                                name: category.name,
                                                description: category.description || '',
                                                isActive: category.isActive
                                            });
                                            setSelectedImage(null);
                                            setImagePreview(null);
                                            setShowEditModal(true);
                                        }}
                                        className="flex-1 px-3 py-2 text-sm bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
                                    >
                                        Edit
                                    </button>
                                </PermissionGuard>
                                
                                <PermissionGuard 
                                    permission={PERMISSIONS.DELETE_CATEGORIES}
                                    fallback={<div className="flex-1 px-3 py-2 text-sm bg-gray-100 text-gray-400 rounded-lg cursor-not-allowed">Delete</div>}
                                    showAccessDenied={false}
                                >
                                    <button
                                        onClick={() => {
                                            setSelectedCategory(category);
                                            setShowDeleteModal(true);
                                        }}
                                        className="flex-1 px-3 py-2 text-sm bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
                                    >
                                        Delete
                                    </button>
                                </PermissionGuard>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Add Modal */}
            <PermissionGuard permission={PERMISSIONS.CREATE_CATEGORIES}>
                {showAddModal && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                        <div className="bg-white rounded-lg p-6 w-full max-w-md">
                            <h3 className="text-lg font-semibold mb-4">Add Category</h3>
                            <form onSubmit={handleAddCategory}>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                                        <input
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                        <textarea
                                            value={formData.description}
                                            onChange={(e) => setFormData({...formData, description: e.target.value})}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                                            rows="3"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleImageChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                                        />
                                        {imagePreview && (
                                            <div className="mt-2">
                                                <img
                                                    src={imagePreview}
                                                    alt="Preview"
                                                    className="w-20 h-20 object-cover rounded-lg"
                                                />
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={formData.isActive}
                                            onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
                                            className="h-4 w-4 text-fuchsia-600 focus:ring-fuchsia-500 border-gray-300 rounded"
                                        />
                                        <label className="ml-2 text-sm text-gray-900">Active</label>
                                    </div>
                                </div>
                                <div className="flex justify-end space-x-3 mt-6">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setShowAddModal(false);
                                            setSelectedImage(null);
                                            setImagePreview(null);
                                        }}
                                        className="px-4 py-2 text-gray-600 bg-gray-200 rounded-lg hover:bg-gray-300"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="px-4 py-2 bg-fuchsia-600 text-white rounded-lg hover:bg-fuchsia-700"
                                    >
                                        Add Category
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </PermissionGuard>

            {/* Edit Modal */}
            <PermissionGuard permission={PERMISSIONS.EDIT_CATEGORIES}>
                {showEditModal && selectedCategory && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                        <div className="bg-white rounded-lg p-6 w-full max-w-md">
                            <h3 className="text-lg font-semibold mb-4">Edit Category</h3>
                            <form onSubmit={handleEditCategory}>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                                        <input
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                        <textarea
                                            value={formData.description}
                                            onChange={(e) => setFormData({...formData, description: e.target.value})}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                                            rows="3"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleImageChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
                                        />
                                        {(imagePreview || selectedCategory.image) && (
                                            <div className="mt-2">
                                                <img
                                                    src={imagePreview || getImageUrl(selectedCategory.image)}
                                                    alt="Preview"
                                                    className="w-20 h-20 object-cover rounded-lg"
                                                />
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={formData.isActive}
                                            onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
                                            className="h-4 w-4 text-fuchsia-600 focus:ring-fuchsia-500 border-gray-300 rounded"
                                        />
                                        <label className="ml-2 text-sm text-gray-900">Active</label>
                                    </div>
                                </div>
                                <div className="flex justify-end space-x-3 mt-6">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setShowEditModal(false);
                                            setSelectedImage(null);
                                            setImagePreview(null);
                                        }}
                                        className="px-4 py-2 text-gray-600 bg-gray-200 rounded-lg hover:bg-gray-300"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="px-4 py-2 bg-fuchsia-600 text-white rounded-lg hover:bg-fuchsia-700"
                                    >
                                        Update Category
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </PermissionGuard>

            {/* Delete Modal */}
            <PermissionGuard permission={PERMISSIONS.DELETE_CATEGORIES}>
                {showDeleteModal && selectedCategory && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                        <div className="bg-white rounded-lg p-6 w-full max-w-md">
                            <h3 className="text-lg font-semibold mb-4">Delete Category</h3>
                            <p className="text-gray-600 mb-6">
                                Are you sure you want to delete "{selectedCategory.name}"? This action cannot be undone.
                            </p>
                            <div className="flex justify-end space-x-3">
                                <button
                                    onClick={() => setShowDeleteModal(false)}
                                    className="px-4 py-2 text-gray-600 bg-gray-200 rounded-lg hover:bg-gray-300"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleDeleteCategory}
                                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </PermissionGuard>
        </div>
    );
};

export default CategoryManagement; 