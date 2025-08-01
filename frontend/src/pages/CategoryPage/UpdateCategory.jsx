<<<<<<< HEAD

const UpdateCategory = (props) => {

    const { updateCategoryModal, setUpdateCategoryModal } = props;

    return (
        <>
            <div
                className=""
            >
                <div className="w-full max-w-2xl h-full ">
                    {/* Modal content */}
                    <div className="p-4 bg-white rounded-lg shadow dark:bg-gray-800 sm:p-5">
=======
import { useState, useEffect } from 'react';
import { updateCategoryApiHandler } from '../../api';
import { toast } from 'react-toastify';

const UpdateCategory = (props) => {
    const { 
        updateCategoryModal, 
        setUpdateCategoryModal, 
        categoryData, 
        onClose,
        onCategoryUpdated 
    } = props;

    // Form state management
    const [formData, setFormData] = useState({
        name: '',
        image: null,
        status: 'Active'
    });

    const [isUpdating, setIsUpdating] = useState(false);

    // Pre-populate form with existing category data
    useEffect(() => {
        if (categoryData) {
            setFormData({
                name: categoryData.name || '',
                image: null, // File input always starts empty
                status: categoryData.isActive ? 'Active' : 'Inactive'
            });
        }
    }, [categoryData]);

    // Handle input changes
    const handleInputChange = (e) => {
        const { name, value, files } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: files ? files[0] : value
        }));
    };

    // Handle form submission with API integration
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsUpdating(true);
        
        try {
            // Create FormData for file upload
            const submitData = new FormData();
            submitData.append('name', formData.name);
            submitData.append('isActive', formData.status === 'Active');
            
            // Only append image if a new one is selected
            if (formData.image) {
                submitData.append('image', formData.image);
            }

            // API CALL - Fully integrated
            const result = await updateCategoryApiHandler(categoryData._id, submitData);
            console.log('Category updated successfully:', result);
            
            // Success handling
            toast.success('Category updated successfully!');
            
            if (onClose) {
                onClose();
            } else {
                setUpdateCategoryModal(false);
            }
            
            // Refresh parent component data
            if (onCategoryUpdated) {
                onCategoryUpdated();
            }
            
        } catch (error) {
            console.error('Error updating category:', error);
            toast.error(error.response?.data?.message || 'Failed to update category');
        } finally {
            setIsUpdating(false);
        }
    };

    // Close modal handler
    const handleClose = () => {
        if (isUpdating) return;
        
        if (onClose) {
            onClose();
        } else {
            setUpdateCategoryModal(false);
        }
    };

    // Don't render if modal is not open
    if (!updateCategoryModal) return null;

    return (
        <>
            {/* Modal backdrop */}
            <div 
                className="fixed inset-0 z-50 flex items-center justify-center overflow-x-hidden overflow-y-auto bg-black bg-opacity-50"
                onClick={handleClose}
            >
                <div 
                    className="relative p-4 w-full max-w-2xl h-auto"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Modal content */}
                    <div className="relative p-4 bg-white rounded-lg shadow dark:bg-gray-800 sm:p-5">
>>>>>>> master
                        {/* Modal header */}
                        <div className="flex justify-between items-center pb-4 mb-4 rounded-t border-b sm:mb-5 dark:border-gray-600">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                Update Category
                            </h3>
<<<<<<< HEAD
                        </div>
                        {/* Modal body */}
                        <form action="#">
                            <div className="flex gap-4 mb-10">
=======
                            {/* Close button */}
                            <button
                                type="button"
                                onClick={handleClose}
                                disabled={isUpdating}
                                className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center dark:hover:bg-gray-600 dark:hover:text-white disabled:opacity-50"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"></path>
                                </svg>
                            </button>
                        </div>

                        {/* Modal body */}
                        <form onSubmit={handleSubmit}>
                            <div className="grid gap-4 mb-4 sm:grid-cols-2">
>>>>>>> master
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
<<<<<<< HEAD
                                        
                                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                                        placeholder="Category Name“"
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="name"
                                        className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                                    >
                                        Upload Image
                                    </label>
                                    <input
                                        type="file"
                                        name="name"
                                        id="name"
                                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="category"
                                        className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                                    >
                                        Category
                                    </label>
                                    <select
                                        id="category"
                                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                                    >
                                        <option selected="">Electronics</option>
                                        <option value="TV">TV/Monitors</option>
                                        <option value="PC">PC</option>
                                        <option value="GA">Gaming</option>
                                        <option value="PH">Phones</option>
                                    </select>
                                </div>

                            </div>
                            <div className="flex  justify-end items-center gap-4">

                                <button
                                    type="button"
                                    onClick={() => setUpdateCategoryModal(!updateCategoryModal)}
                                    className="text-red-600 inline-flex items-center hover:text-white border border-red-600 hover:bg-red-600 focus:ring-4 focus:outline-none focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:border-red-500 dark:text-red-500 dark:hover:text-white dark:hover:bg-red-600 dark:focus:ring-red-900"
                                >

=======
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        disabled={isUpdating}
                                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500 disabled:opacity-50"
                                        placeholder="Category Name"
                                        required
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="image"
                                        className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                                    >
                                        Upload New Image (Optional)
                                    </label>
                                    <input
                                        type="file"
                                        name="image"
                                        id="image"
                                        onChange={handleInputChange}
                                        disabled={isUpdating}
                                        accept="image/*"
                                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500 disabled:opacity-50"
                                    />
                                </div>

                                <div className="sm:col-span-2">
                                    <label
                                        htmlFor="status"
                                        className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                                    >
                                        Status
                                    </label>
                                    <select
                                        name="status"
                                        id="status"
                                        value={formData.status}
                                        onChange={handleInputChange}
                                        disabled={isUpdating}
                                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500 disabled:opacity-50"
                                    >
                                        <option value="Active">Active</option>
                                        <option value="Inactive">Inactive</option>
                                    </select>
                                </div>
                            </div>

                            {/* Show current image if exists */}
                            {categoryData?.imgUrl && (
                                <div className="mb-4">
                                    <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                                        Current Image
                                    </label>
                                    <img 
                                        src={categoryData.imgUrl} 
                                        alt="Current category" 
                                        className="w-20 h-20 object-cover rounded border"
                                    />
                                </div>
                            )}

                            <div className="flex justify-end items-center gap-4">
                                <button
                                    type="button"
                                    onClick={handleClose}
                                    disabled={isUpdating}
                                    className="text-red-600 inline-flex items-center hover:text-white border border-red-600 hover:bg-red-600 focus:ring-4 focus:outline-none focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center disabled:opacity-50"
                                >
>>>>>>> master
                                    Cancel
                                </button>
                                <button
                                    type="submit"
<<<<<<< HEAD
                                    className="text-black inline-flex items-center hover:text-white border border-green-600 hover:bg-green-600 focus:ring-4 focus:outline-none focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:border-red-500 dark:text-red-500 dark:hover:text-white dark:hover:bg-red-600 dark:focus:ring-red-900"

                                >
                                    Update
=======
                                    disabled={!formData.name.trim() || isUpdating}
                                    className="text-white inline-flex items-center bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed focus:ring-4 focus:outline-none focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
                                >
                                    {isUpdating ? (
                                        <>
                                            <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Updating...
                                        </>
                                    ) : (
                                        'Update'
                                    )}
>>>>>>> master
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
<<<<<<< HEAD
    )
}

export default UpdateCategory
=======
    );
};

export default UpdateCategory;
>>>>>>> master
