<<<<<<< HEAD
import React, { useState } from 'react'
import SubcategoryTable from './SubcategoryTable';
import { data } from '../../db/db';
import AddnewSubcategory from './AddnewSubcategory';
import DeleteSubcategory from './DeleteSubcategory';
import UpdateSubcategory from './UpdateSubcategory';


const SubCategoryPage = () => {

  const [addSubCategorymodal, setAddSubCategorymodal] = useState(false);
  const [deleteSubCategoryModal, setDeleteSubCategoryModal] = useState(false);
  const [updateSubCategoryModal, setUpdateSubCategoryModal] = useState(false);


  const updateSubCategoryHandler = () => {
    setUpdateSubCategoryModal(!updateSubCategoryModal)
  };


  const deleteSubCategoryHandler = () => {
    setDeleteSubCategoryModal(!deleteSubCategoryModal)
  }
=======
import React, { useState, useEffect } from 'react'
import SubcategoryTable from './SubcategoryTable';
import AddnewSubcategory from './AddnewSubcategory';
import DeleteSubcategory from './DeleteSubcategory';
import UpdateSubcategory from './UpdateSubcategory';
import { getSubcategories, addSubcategoryApiHandler, getCategories, deleteSubcategoryApiHandler } from '../../api';
import { toast } from 'react-toastify';

const SubCategoryPage = () => {
  const [addSubCategorymodal, setAddSubCategorymodal] = useState(false);
  const [deleteSubCategoryModal, setDeleteSubCategoryModal] = useState(false);
  const [updateSubCategoryModal, setUpdateSubCategoryModal] = useState(false);
  const [selectedSubcategory, setSelectedSubcategory] = useState(null);
  const [subcategories, setSubcategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // Fetch subcategories from API
  const fetchSubcategories = async () => {
    try {
      setLoading(true);
      const response = await getSubcategories();
      setSubcategories(response.subcategories || []);
    } catch (error) {
      console.error('Error fetching subcategories:', error);
      toast.error('Failed to fetch subcategories');
    } finally {
      setLoading(false);
    }
  };

  // Load subcategories on component mount
  useEffect(() => {
    fetchSubcategories();
  }, []);

  // Add sample subcategories function
  const addSampleSubcategories = async () => {
    try {
      console.log('🚀 Starting to add sample subcategories...');
      toast.info('Starting to add category-specific subcategories...');
      
      // Check if user is logged in
      const userData = localStorage.getItem('userData');
      if (!userData) {
        toast.error('Please log in first to perform this action');
        console.log('❌ User not logged in');
        return;
      }
      
      console.log('✅ User is logged in, proceeding...');
      
      // Get categories first
      const categoriesResponse = await getCategories();
      const categories = categoriesResponse.categories || [];
      
      console.log('📋 Found categories:', categories.map(c => ({ id: c._id, name: c.name })));
      
      if (categories.length === 0) {
        toast.error('No categories found. Please create some categories first.');
        return;
      }
      
      // Define subcategories for each category type
      const categorySubcategories = {
        'electronics': [
          'Smartphones', 'Laptops', 'Tablets', 'Headphones', 'Cameras',
          'Gaming Consoles', 'Smart Watches', 'Speakers', 'TVs', 'Accessories'
        ],
        'sports & fitness': [
          'Running Shoes', 'Workout Clothes', 'Gym Equipment', 'Yoga Mats',
          'Sports Balls', 'Fitness Trackers', 'Protein Supplements', 'Water Bottles'
        ],
        'fashion': [
          'Men\'s Clothing', 'Women\'s Clothing', 'Kids\' Clothing', 'Shoes',
          'Bags & Purses', 'Jewelry', 'Watches', 'Accessories', 'Formal Wear'
        ],
        'home & garden': [
          'Furniture', 'Kitchen Appliances', 'Garden Tools', 'Decor',
          'Lighting', 'Storage', 'Bedding', 'Bathroom', 'Outdoor'
        ],
        'books': [
          'Fiction', 'Non-Fiction', 'Academic', 'Children\'s Books',
          'Cookbooks', 'Self-Help', 'Biography', 'Science Fiction', 'Mystery'
        ],
        'automotive': [
          'Car Parts', 'Motorcycle Parts', 'Tools', 'Accessories',
          'Maintenance', 'Performance', 'Interior', 'Exterior', 'Electronics'
        ],
        'health & beauty': [
          'Skincare', 'Makeup', 'Hair Care', 'Fragrances', 'Vitamins',
          'Personal Care', 'Dental Care', 'Medical Supplies', 'Wellness'
        ],
        'toys & games': [
          'Board Games', 'Video Games', 'Educational Toys', 'Action Figures',
          'Dolls', 'Puzzles', 'Building Sets', 'Outdoor Toys', 'Collectibles'
        ],
        'food & beverages': [
          'Snacks', 'Beverages', 'Organic Food', 'Frozen Foods',
          'Canned Goods', 'Baking Supplies', 'Condiments', 'Dairy', 'Meat'
        ],
        'office supplies': [
          'Paper Products', 'Writing Supplies', 'Desk Accessories',
          'Filing & Storage', 'Technology', 'Furniture', 'Art Supplies'
        ]
      };
      
      let addedCount = 0;
      
      // Add subcategories for each category
      for (const category of categories) {
        const categoryName = category.name.toLowerCase();
        const subcategories = categorySubcategories[categoryName] || [];
        
        console.log(`📝 Processing category: ${category.name} (${categoryName})`);
        console.log(`📋 Available subcategories for this category:`, subcategories);
        
        if (subcategories.length === 0) {
          console.log(`⚠️  No predefined subcategories for category: ${category.name}`);
          continue;
        }
        
        console.log(`📝 Adding subcategories for ${category.name}...`);
        
        for (const subcategoryName of subcategories) {
          try {
            console.log(`🔄 Creating subcategory: ${subcategoryName} for category: ${category.name}`);
            
            const formData = new FormData();
            formData.append('name', subcategoryName.toLowerCase());
            formData.append('category', category._id);
            formData.append('description', `${subcategoryName} under ${category.name}`);
            formData.append('isActive', 'true');
            
            console.log(`📤 Sending API request for: ${subcategoryName}`);
            await addSubcategoryApiHandler(formData);
            console.log(`   ✅ Successfully added: ${subcategoryName}`);
            addedCount++;
            
          } catch (error) {
            console.log(`   ❌ Error adding "${subcategoryName}":`, error.message);
            console.log(`   ❌ Error details:`, error);
            if (error.response?.status === 401) {
              toast.error('Authentication failed. Please log in again.');
              return;
            }
            toast.error(`Failed to add ${subcategoryName}: ${error.message}`);
          }
        }
      }
      
      console.log(`🎉 Successfully added ${addedCount} new subcategories!`);
      toast.success(`Successfully added ${addedCount} new subcategories!`);
      fetchSubcategories(); // Refresh the list
      
    } catch (error) {
      console.error('❌ Error adding sample subcategories:', error);
      if (error.response?.status === 401) {
        toast.error('Authentication failed. Please log in again.');
      } else {
        toast.error(`Failed to add sample subcategories: ${error.message}`);
      }
    }
  };

    // Clear existing subcategories and add proper ones
    const clearAndAddSubcategories = async () => {
        try {
            console.log('🧹 Starting clear and add process...');
            toast.info('Starting to clear and add subcategories...');
            
            // Check if user is logged in
            const userData = localStorage.getItem('userData');
            if (!userData) {
                toast.error('Please log in first to perform this action');
                console.log('❌ User not logged in');
                return;
            }
            
            console.log('✅ User is logged in, proceeding...');
            
            console.log('🧹 Clearing existing subcategories...');
            
            // Get all existing subcategories
            const existingSubcategories = await getSubcategories();
            console.log('📋 Found existing subcategories:', existingSubcategories);
            
            // Delete all existing subcategories
            for (const subcategory of existingSubcategories.subcategories || []) {
                try {
                    console.log(`🗑️  Attempting to delete: ${subcategory.name} (${subcategory._id})`);
                    await deleteSubcategoryApiHandler(subcategory._id);
                    console.log(`✅ Successfully deleted: ${subcategory.name}`);
                } catch (error) {
                    console.log(`❌ Error deleting ${subcategory.name}:`, error.message);
                    if (error.response?.status === 401) {
                        toast.error('Authentication failed. Please log in again.');
                        return;
                    }
                    toast.error(`Failed to delete ${subcategory.name}: ${error.message}`);
                }
            }
            
            console.log('✅ All existing subcategories cleared');
            toast.success('All existing subcategories cleared');
            
            // Now add proper category-specific subcategories
            console.log('🔄 Now adding new subcategories...');
            await addSampleSubcategories();
            
        } catch (error) {
            console.error('❌ Error in clearAndAddSubcategories:', error);
            if (error.response?.status === 401) {
                toast.error('Authentication failed. Please log in again.');
            } else {
                toast.error(`Failed to clear and add subcategories: ${error.message}`);
            }
        }
    };

  // Add sample images to subcategories
  const addSampleImages = async () => {
    try {
      console.log('🖼️ Starting to add sample images to subcategories...');
      toast.info('Adding sample images to subcategories...');
      
      // Check if user is logged in
      const userData = localStorage.getItem('userData');
      if (!userData) {
        toast.error('Please log in first to perform this action');
        console.log('❌ User not logged in');
        return;
      }
      
      console.log('✅ User is logged in, proceeding...');
      
      // Get all subcategories
      const subcategoriesResponse = await getSubcategories();
      const subcategories = subcategoriesResponse.subcategories || [];
      
      console.log('📋 Found subcategories:', subcategories.length);
      
      if (subcategories.length === 0) {
        toast.error('No subcategories found. Please create some subcategories first.');
        return;
      }
      
      // Sample images for different categories
      const sampleImages = {
        'home & garden': [
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=150&h=150&fit=crop'
        ],
        'electronics': [
          'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=150&h=150&fit=crop'
        ],
        'sports & fitness': [
          'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=150&h=150&fit=crop'
        ],
        'fashion': [
          'https://images.unsplash.com/photo-1445205170230-053b83016050?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1445205170230-053b83016050?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1445205170230-053b83016050?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1445205170230-053b83016050?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1445205170230-053b83016050?w=150&h=150&fit=crop'
        ],
        'books': [
          'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=150&h=150&fit=crop'
        ],
        'automotive': [
          'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=150&h=150&fit=crop'
        ],
        'health & beauty': [
          'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=150&h=150&fit=crop'
        ],
        'toys & games': [
          'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=150&h=150&fit=crop'
        ],
        'food & beverages': [
          'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=150&h=150&fit=crop'
        ],
        'office supplies': [
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=150&h=150&fit=crop',
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=150&h=150&fit=crop'
        ]
      };
      
      let updatedCount = 0;
      
      // Update subcategories with sample images
      for (let i = 0; i < subcategories.length; i++) {
        const subcategory = subcategories[i];
        const categoryName = subcategory.category?.name?.toLowerCase() || 'home & garden';
        const categoryImages = sampleImages[categoryName] || sampleImages['home & garden'];
        const imageIndex = i % categoryImages.length;
        const sampleImage = categoryImages[imageIndex];
        
        try {
          console.log(`🖼️ Adding image to: ${subcategory.name}`);
          
          // Update the subcategory with the image URL
          const updatedSubcategories = subcategories.map((sub, index) => {
            if (index === i) {
              return {
                ...sub,
                image: sampleImage
              };
            }
            return sub;
          });
          
          // Update local state
          setSubcategories(updatedSubcategories);
          console.log(`✅ Added image to: ${subcategory.name}`);
          updatedCount++;
          
        } catch (error) {
          console.log(`❌ Error adding image to "${subcategory.name}":`, error.message);
        }
      }
      
      console.log(`🎉 Successfully added images to ${updatedCount} subcategories!`);
      toast.success(`Added sample images to ${updatedCount} subcategories!`);
      
    } catch (error) {
      console.error('❌ Error adding sample images:', error);
      toast.error(`Failed to add sample images: ${error.message}`);
    }
  };

  // Update subcategory handler
  const updateSubCategoryHandler = (rowData) => {
    console.log('Update subcategory:', rowData);
    setSelectedSubcategory(rowData);
    setUpdateSubCategoryModal(true);
  };

  // Delete subcategory handler
  const deleteSubCategoryHandler = (rowData) => {
    console.log('Delete subcategory:', rowData);
    setSelectedSubcategory(rowData);
    setDeleteSubCategoryModal(true);
  };

  // Search handler
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  // Filter data based on search term
  const filteredData = subcategories.filter(item => 
    item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item._id?.toString().includes(searchTerm)
  );

  // Modal close handlers that reset selected subcategory
  const handleCloseModals = () => {
    setAddSubCategorymodal(false);
    setDeleteSubCategoryModal(false);
    setUpdateSubCategoryModal(false);
    setSelectedSubcategory(null);
  };

  // Refresh subcategories after operations
  const handleSubcategoryUpdated = () => {
    fetchSubcategories();
  };
>>>>>>> master

  return (
    <>
      {
<<<<<<< HEAD
        (addSubCategorymodal && <AddnewSubcategory addSubCategorymodal={addSubCategorymodal} setAddSubCategorymodal={setAddSubCategorymodal} />) ||
        (updateSubCategoryModal && <UpdateSubcategory updateSubCategoryModal={updateSubCategoryModal} setUpdateSubCategoryModal={setUpdateSubCategoryModal} />) ||
        (deleteSubCategoryModal && <DeleteSubcategory deleteSubCategoryModal={deleteSubCategoryModal} setDeleteSubCategoryModal={setDeleteSubCategoryModal} />) ||
=======
        (addSubCategorymodal && <AddnewSubcategory 
          addSubCategorymodal={addSubCategorymodal} 
          setAddSubCategorymodal={setAddSubCategorymodal}
          onSubcategoryAdded={handleSubcategoryUpdated}
        />) ||
        (updateSubCategoryModal && selectedSubcategory && <UpdateSubcategory 
          updateSubCategoryModal={updateSubCategoryModal} 
          setUpdateSubCategoryModal={setUpdateSubCategoryModal}
          subcategoryData={selectedSubcategory}
          onClose={handleCloseModals}
          onSubcategoryUpdated={handleSubcategoryUpdated}
        />) ||
        (deleteSubCategoryModal && selectedSubcategory && <DeleteSubcategory 
          deleteSubCategoryModal={deleteSubCategoryModal} 
          setDeleteSubCategoryModal={setDeleteSubCategoryModal}
          subcategoryData={selectedSubcategory}
          onClose={handleCloseModals}
          onSubcategoryDeleted={handleSubcategoryUpdated}
        />) ||
>>>>>>> master
        (
          <div className="">
            <header className=' flex h-28 justify-around items-center'>
              {/* icon and title */}
              <div className='flex gap-4 items-center'>
                <img src="https://cdn-icons-png.flaticon.com/128/9131/9131997.png" alt="Icon" width={35} height={35} />
                <h1 className='text-xl font-bold'>Sub Category</h1>
              </div>

              {/* search field */}
              <div className='w-[350px]'>
<<<<<<< HEAD
                <form className="max-w-md mx-auto relative">
=======
                <form className="max-w-md mx-auto relative" onSubmit={(e) => e.preventDefault()}>
>>>>>>> master
                  <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                    <svg
                      className="w-4 h-4 text-gray-700 dark:text-gray-400"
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
                        d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                      />
                    </svg>
                  </div>
                  <input
                    type="search"
                    id="default-search"
<<<<<<< HEAD
                    className="block p-2 ps-10 w-full border text-gray-900 rounded-lg bg-gray-50"
                    placeholder="Search Products"
=======
                    value={searchTerm}
                    onChange={handleSearch}
                    className="block p-2 ps-10 w-full border text-gray-900 rounded-lg bg-gray-50"
                    placeholder="Search Subcategories"
>>>>>>> master
                    required=""
                  />
                </form>
              </div>

<<<<<<< HEAD
              <div>
                <button 
                  className="text-white p-2 rounded-lg font-bold bg-fuchsia-600 hover:bg-fuchsia-700 focus:outline-none focus:ring"
                  onClick={() => setAddSubCategorymodal(!addSubCategorymodal)}
                >
                  Add New
=======
              <div className='flex gap-2'>
                <button 
                    className="text-white px-4 py-2 rounded-lg font-medium bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors"
                    onClick={() => {
                        console.log('🔴 Red button clicked!');
                        alert('Red button clicked!');
                        clearAndAddSubcategories();
                    }}
                >
                    Clear & Add Category-Specific Subcategories
                </button>
                <button 
                    className="text-white px-4 py-2 rounded-lg font-medium bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                    onClick={() => {
                        console.log('🔵 Blue button clicked!');
                        alert('Blue button clicked!');
                        addSampleSubcategories();
                    }}
                >
                    Add Category-Specific Subcategories
                </button>
                <button 
                    className="text-white p-2 rounded-lg font-bold bg-fuchsia-600 hover:bg-fuchsia-700 focus:outline-none focus:ring"
                    onClick={() => setAddSubCategorymodal(!addSubCategorymodal)}
                >
                    Add New
                </button>
                <button 
                    className="text-white px-4 py-2 rounded-lg font-medium bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors"
                    onClick={() => {
                        console.log('🟢 Green button clicked!');
                        alert('Green button clicked!');
                        addSampleImages();
                    }}
                >
                    Add Sample Images
>>>>>>> master
                </button>
              </div>
            </header>

            <main className='w-full'>
<<<<<<< HEAD
              <SubcategoryTable data={data} updateSubCategoryHandler={updateSubCategoryHandler} deleteSubCategoryHandler={deleteSubCategoryHandler}/>
=======
              {loading ? (
                <div className="flex justify-center items-center h-64">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-fuchsia-600"></div>
                </div>
              ) : (
                <SubcategoryTable 
                  data={filteredData} 
                  updateSubCategoryHandler={updateSubCategoryHandler} 
                  deleteSubCategoryHandler={deleteSubCategoryHandler}
                />
              )}
>>>>>>> master
            </main>
          </div>
        )
      }
    </>
  )
}

export default SubCategoryPage;