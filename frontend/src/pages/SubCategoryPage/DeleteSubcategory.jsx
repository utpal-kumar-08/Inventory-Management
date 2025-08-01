import React from 'react';
import { deleteSubcategoryApiHandler } from '../../api';
import { toast } from 'react-toastify';

const DeleteSubcategory = ({ deleteSubCategoryModal, setDeleteSubCategoryModal, subcategoryData, onClose, onSubcategoryDeleted }) => {
    const handleDelete = async () => {
        try {
            // Log the subcategory data for debugging
            console.log('Deleting subcategory with data:', subcategoryData);
            console.log('Subcategory ID:', subcategoryData._id);
            
            if (!subcategoryData._id) {
                throw new Error('Subcategory ID is missing');
            }
            
            // Actual API call
            await deleteSubcategoryApiHandler(subcategoryData._id);
            console.log('Subcategory deleted successfully:', subcategoryData);
            
            toast.success('Subcategory deleted successfully!');
            onSubcategoryDeleted(); // Refresh the list
            onClose(); // Close the modal
        } catch (error) {
            console.error('Error deleting subcategory:', error);
            toast.error(`Failed to delete subcategory: ${error.message}`);
        }
    };

    if (!deleteSubCategoryModal) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-96">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">
                        Delete Subcategory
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
                
                <div className="mb-6">
                    <p className="text-gray-600 mb-4">
                        Are you sure you want to delete the subcategory 
                        <span className="font-semibold text-gray-900">
                            {subcategoryData ? ` "${subcategoryData.name}"` : ''}
                        </span>?
                    </p>
                    <p className="text-sm text-gray-500">
                        This action cannot be undone. All associated data will be permanently removed.
                    </p>
                </div>
                
                <div className="flex justify-end space-x-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-gray-600 bg-gray-200 rounded-lg hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleDelete}
                        className="px-4 py-2 text-white bg-red-600 rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DeleteSubcategory;