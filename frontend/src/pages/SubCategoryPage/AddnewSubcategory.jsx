<<<<<<< HEAD
import React from 'react'

const AddnewSubcategory = (props) => {

    const { addSubCategorymodal, setAddSubCategorymodal } = props;

    return (
        <>
            <div

                className=" overflow-y-auto overflow-x-hidden  z-50 justify-center items-center w-full md:inset-0 h-modal md:h-full"
            >
                <div className="relative p-4 w-full max-w-2xl h-full md:h-auto">
=======
import { useState, useEffect } from 'react';
import { addSubcategoryApiHandler, getCategories } from '../../api';
import { toast } from 'react-toastify';

const AddnewSubcategory = (props) => {
    const { setAddSubCategorymodal, addSubCategorymodal, onSubcategoryAdded } = props;

    // Form state management
    const [formData, setFormData] = useState({
        name: '',
        category: '',
        description: '',
        image: null
    });

    const [categories, setCategories] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [loading, setLoading] = useState(true);

    // Load categories for dropdown
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await getCategories();
                setCategories(response.categories || []);
            } catch (error) {
                console.error('Error fetching categories:', error);
                toast.error('Failed to fetch categories');
            } finally {
                setLoading(false);
            }
        };

        fetchCategories();
    }, []);

    // Handle input changes
    const handleInputChange = (e) => {
        const { name, value, files } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: files ? files[0] : value
        }));
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        try {
            // Validate required fields
            if (!formData.name || !formData.category) {
                toast.error('Subcategory name and category are required');
                return;
            }

            // Create FormData for file upload
            const submitData = new FormData();
            submitData.append('name', formData.name);
            submitData.append('category', formData.category);
            submitData.append('description', formData.description);
            
            if (formData.image) {
                submitData.append('image', formData.image);
            }

            // API call
            const result = await addSubcategoryApiHandler(submitData);
            console.log('Subcategory added successfully:', result);
            
            // Success handling
            toast.success('Subcategory added successfully!');
            setAddSubCategorymodal(false);
            setFormData({ name: '', category: '', description: '', image: null });
            
            // Refresh parent component data
            if (onSubcategoryAdded) {
                onSubcategoryAdded();
            }
            
        } catch (error) {
            console.error('Error adding subcategory:', error);
            toast.error(error.response?.data?.message || 'Failed to add subcategory');
        } finally {
            setIsSubmitting(false);
        }
    };

    // Close modal handler
    const handleClose = () => {
        if (isSubmitting) return;
        setAddSubCategorymodal(false);
        setFormData({ name: '', category: '', description: '', image: null });
    };

    // Don't render if modal is not open
    if (!addSubCategorymodal) return null;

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
>>>>>>> master
                    {/* Modal content */}
                    <div className="relative p-4 bg-white rounded-lg shadow dark:bg-gray-800 sm:p-5">
                        {/* Modal header */}
                        <div className="flex justify-between items-center pb-4 mb-4 rounded-t border-b sm:mb-5 dark:border-gray-600">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
<<<<<<< HEAD
                                Add Category
                            </h3>

                        </div>
                        {/* Modal body */}
                        <form action="">
=======
                                Add Subcategory
                            </h3>
                            {/* Close button */}
                            <button
                                type="button"
                                onClick={handleClose}
                                disabled={isSubmitting}
                                className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center dark:hover:bg-gray-600 dark:hover:text-white disabled:opacity-50"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"></path>
                                </svg>
                            </button>
                        </div>

                        {/* Modal body - Form */}
                        <form onSubmit={handleSubmit}>
>>>>>>> master
                            <div className="grid gap-4 mb-4 sm:grid-cols-2">
                                <div>
                                    <label
                                        htmlFor="name"
                                        className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                                    >
<<<<<<< HEAD
                                        Category Name
=======
                                        Subcategory Name <span className="text-red-500">*</span>
>>>>>>> master
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        id="name"
<<<<<<< HEAD
                                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                                        placeholder="Type product name"
                                        required=""
=======
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        disabled={isSubmitting}
                                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500 disabled:opacity-50"
                                        placeholder="Type subcategory name"
                                        required
>>>>>>> master
                                    />
                                </div>

                                <div>
                                    <label
<<<<<<< HEAD
=======
                                        htmlFor="category"
                                        className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                                    >
                                        Category <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        name="category"
                                        id="category"
                                        value={formData.category}
                                        onChange={handleInputChange}
                                        disabled={isSubmitting || loading}
                                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500 disabled:opacity-50"
                                        required
                                    >
                                        <option value="">Select a category</option>
                                        {categories.map((category) => (
                                            <option key={category._id} value={category._id}>
                                                {category.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="sm:col-span-2">
                                    <label
                                        htmlFor="description"
                                        className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                                    >
                                        Description
                                    </label>
                                    <textarea
                                        name="description"
                                        id="description"
                                        value={formData.description}
                                        onChange={handleInputChange}
                                        disabled={isSubmitting}
                                        rows="3"
                                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500 disabled:opacity-50"
                                        placeholder="Type description (optional)"
                                    />
                                </div>

                                <div className="sm:col-span-2">
                                    <label
>>>>>>> master
                                        htmlFor="image"
                                        className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                                    >
                                        Image
                                    </label>
                                    <input
                                        type="file"
                                        name="image"
                                        id="image"
<<<<<<< HEAD
                                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"

                                    />
                                </div>
                            </div>
                            <div className="flex  justify-end items-center gap-4">

                                <button
                                    type="button"
                                    onClick={() => setAddSubCategorymodal(!addSubCategorymodal)}
                                    className="text-red-600 inline-flex items-center hover:text-white border border-red-600 hover:bg-red-600 focus:ring-4 focus:outline-none focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:border-red-500 dark:text-red-500 dark:hover:text-white dark:hover:bg-red-600 dark:focus:ring-red-900"
                                >

=======
                                        onChange={handleInputChange}
                                        disabled={isSubmitting}
                                        accept="image/*"
                                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500 disabled:opacity-50"
                                    />
                                </div>
                            </div>

                            <div className="flex justify-end items-center gap-4">
                                <button
                                    type="button"
                                    onClick={handleClose}
                                    disabled={isSubmitting}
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
                                    Save
=======
                                    disabled={!formData.name.trim() || !formData.category || isSubmitting}
                                    className="text-white inline-flex items-center bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed focus:ring-4 focus:outline-none focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Adding...
                                        </>
                                    ) : (
                                        'Save'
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

export default AddnewSubcategory
=======
    );
};

export default AddnewSubcategory;
>>>>>>> master
