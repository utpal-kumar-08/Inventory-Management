<<<<<<< HEAD
import React, { useState } from 'react'

const DeleteProduct = (props) => {

    const { deleteCategoryModal, setDeleteCategoryModal } = props;

    return (
        <>
            <div
                className="overflow-y-auto overflow-x-hidden flex justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full"
            >
                <div className="relative p-4 w-full max-w-md max-h-full">
                    <div className="relative bg-white rounded-lg shadow dark:bg-gray-700">
                        
=======
import { useState } from 'react';
import { deleteCategoryApiHandler } from '../../api'; // Import API function
import { toast } from 'react-toastify'; // For notifications

const DeleteProduct = (props) => {
    const { 
        deleteCategoryModal, 
        setDeleteCategoryModal, 
        categoryData, 
        onClose,
        onCategoryDeleted // Add this prop for refreshing parent data
    } = props;

    const [isDeleting, setIsDeleting] = useState(false); // Loading state

    // Handle delete confirmation
    const handleDelete = async () => {
        setIsDeleting(true);
        
        try {
            // Log the category data for debugging
            console.log('Deleting category with data:', categoryData);
            console.log('Category ID:', categoryData._id);
            
            if (!categoryData._id) {
                throw new Error('Category ID is missing');
            }
            
            // Actual API call - replace the TODO
            await deleteCategoryApiHandler(categoryData._id);
            console.log('Category deleted successfully:', categoryData);
            
            // Show success notification
            toast.success('Category deleted successfully!');
            
            // Close modal after successful deletion
            if (onClose) {
                onClose();
            } else {
                setDeleteCategoryModal(false);
            }
            
            // Refresh parent component data
            if (onCategoryDeleted) {
                onCategoryDeleted(); // This will refresh the category list
            }
            
        } catch (error) {
            console.error('Error deleting category:', error);
            // Show error notification
            toast.error(error.response?.data?.message || error.message || 'Failed to delete category');
        } finally {
            setIsDeleting(false);
        }
    };

    // Handle cancel
    const handleCancel = () => {
        if (isDeleting) return; // Prevent closing while deleting
        
        if (onClose) {
            onClose();
        } else {
            setDeleteCategoryModal(false);
        }
    };

    // Don't render if modal is not open
    if (!deleteCategoryModal) return null;

    return (
        <>
            {/* Modal backdrop */}
            <div 
                className="fixed inset-0 z-50 flex justify-center items-center overflow-x-hidden overflow-y-auto bg-black bg-opacity-50"
                onClick={handleCancel} // Close on backdrop click
            >
                <div 
                    className="relative p-4 w-full max-w-md max-h-full"
                    onClick={(e) => e.stopPropagation()} // Prevent close on modal content click
                >
                    <div className="relative bg-white rounded-lg shadow dark:bg-gray-700">
                        {/* Close button */}
                        <button
                            type="button"
                            onClick={handleCancel}
                            disabled={isDeleting}
                            className="absolute top-3 end-2.5 text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white disabled:opacity-50"
                        >
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 14 14">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"/>
                            </svg>
                            <span className="sr-only">Close modal</span>
                        </button>

>>>>>>> master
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
<<<<<<< HEAD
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
                                onClick={() => setDeleteCategoryModal(!deleteCategoryModal)}
                                type="button"
                                className="py-2.5 px-5 ms-3 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700"
                            >
                                No, cancel
                            </button>
=======
                            
                            <h3 className="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">
                                Are you sure you want to delete the category 
                                <span className="font-semibold text-gray-900 dark:text-white">
                                    {categoryData ? ` "${categoryData.name}"` : ''}
                                </span>?
                            </h3>
                            
                            <div className="flex justify-center gap-4">
                                <button
                                    onClick={handleDelete}
                                    disabled={isDeleting}
                                    type="button"
                                    className="text-white bg-red-600 hover:bg-red-800 disabled:bg-gray-400 disabled:cursor-not-allowed focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 font-medium rounded-lg text-sm inline-flex items-center px-5 py-2.5 text-center"
                                >
                                    {isDeleting ? (
                                        <>
                                            <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Deleting...
                                        </>
                                    ) : (
                                        "Yes, I'm sure"
                                    )}
                                </button>
                                <button
                                    onClick={handleCancel}
                                    disabled={isDeleting}
                                    type="button"
                                    className="py-2.5 px-5 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700 disabled:opacity-50"
                                >
                                    No, cancel
                                </button>
                            </div>
>>>>>>> master
                        </div>
                    </div>
                </div>
            </div>
<<<<<<< HEAD

        </>
    )
}

export default DeleteProduct
=======
        </>
    );
};

export default DeleteProduct;
>>>>>>> master
