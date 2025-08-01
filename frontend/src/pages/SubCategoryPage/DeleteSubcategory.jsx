<<<<<<< HEAD
import React from 'react'

const DeleteSubcategory = (props) => {
    const { deleteSubCategoryModal, setDeleteSubCategoryModal } = props;

    return (
        <>
            <div
                className="overflow-y-auto overflow-x-hidden flex justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full"
            >
                <div className="relative p-4 w-full max-w-md max-h-full">
                    <div className="relative bg-white rounded-lg shadow dark:bg-gray-700">
                        
                        <div className="p-4 md:p-5 text-center">
                            <svg
                                className="mx-auto mb-4 text-gray-400 w-12 h-12 dark:text-gray-200"
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 20 20"
                            >
                                <path
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M10 11V6m0 8h.01M19 10a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                                />
                            </svg>
                            <h3 className="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">
                                Are you sure you want to delete this product?
                            </h3>
                            <button
                                
                                type="button"
                                className="text-white bg-red-600 hover:bg-red-800 focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 font-medium rounded-lg text-sm inline-flex items-center px-5 py-2.5 text-center"
                            >
                                Yes, I'm sure
                            </button>
                            <button
                                onClick={() => setDeleteSubCategoryModal(!deleteSubCategoryModal)}
                                type="button"
                                className="py-2.5 px-5 ms-3 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700"
                            >
                                No, cancel
                            </button>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}

export default DeleteSubcategory
=======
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
>>>>>>> master
