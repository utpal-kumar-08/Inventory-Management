<<<<<<< HEAD
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { data } from '../../db/db';
=======
import React, { useState, useEffect } from 'react';
>>>>>>> master
import ProductTable from './ProductTable';
import AddNewProduct from './AddNewProduct';
import UpdateProduct from './UpdateProduct';
import DeleteProduct from './DeleteProduct';
<<<<<<< HEAD
import { getAllProduct, productSelector } from '../../redux/productSlices/productSlice';


const ProductPage = () => {

  const [addProductModal, setAddProductModal] = useState(false);
  const [updateProductModal, setUpdateProductModal] = useState(false);
  const [deleteProductModal, setDeleteProductModal] = useState(false);
  const dispatch = useDispatch();
  const allProduct = useSelector(productSelector);
  console.log(allProduct);

  useEffect(() => {
    dispatch(getAllProduct());
  }, [])


  const updateProductHandler = () => {
    setUpdateProductModal(!updateProductModal);
  };


  const deleteProductHandler = () => {
    setDeleteProductModal(!deleteProductModal);
  };

  return (
    <>
      {
        (addProductModal && <AddNewProduct addProductModal={addProductModal} setAddProductModal={setAddProductModal} />) ||
        (updateProductModal && <UpdateProduct updateProductModal={updateProductModal} setUpdateProductModal={setUpdateProductModal} />) ||
        (deleteProductModal && <DeleteProduct deleteProductModal={deleteProductModal} setDeleteProductModal={setDeleteProductModal} />) ||
        (
          <div className="">
            <header className=' flex h-28 justify-around items-center'>
              {/* icon and title */}
              <div className='flex gap-4 items-center'>
                <img src="https://cdn-icons-png.flaticon.com/128/2989/2989545.png" alt="Icon" width={40} height={40} />
                <h1 className='text-xl font-bold'>Product</h1>
              </div>

              {/* search field */}
              <div className='w-[350px]'>
                <form className="max-w-md mx-auto">
                  <div className="relative">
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
                      className="block p-2 ps-10 w-full border text-gray-900 rounded-lg bg-gray-50"
                      placeholder="Search Products"
                      required=""
                    />
                  </div>
                </form>
              </div>

              <div>
                <button
                  className="text-white p-2 rounded-lg font-bold bg-fuchsia-600 hover:bg-fuchsia-700 focus:outline-none focus:ring"
                  onClick={() => setAddProductModal(!addProductModal)}
                >
                  Add New
                </button>
              </div>
            </header>

            {/* table body  */}
            <main className='w-full'>
              <ProductTable data={data} updateProductHandler={updateProductHandler} deleteProductHandler={deleteProductHandler} />
            </main>
=======
import { getProducts, addProductApiHandler, getCategories, getSubcategories } from '../../api';
import { toast } from 'react-toastify';

const ProductPage = () => {
  const [addProductModal, setAddProductModal] = useState(false);
  const [updateProductModal, setUpdateProductModal] = useState(false);
  const [deleteProductModal, setDeleteProductModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);

  // Fetch products from API
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await getProducts();
      setProducts(response.products || []);
    } catch (error) {
      console.error('Error fetching products:', error);
      toast.error('Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  // Fetch categories and subcategories for filters
  const fetchCategoriesAndSubcategories = async () => {
    try {
      const [categoriesResponse, subcategoriesResponse] = await Promise.all([
        getCategories(),
        getSubcategories()
      ]);
      setCategories(categoriesResponse.categories || []);
      setSubcategories(subcategoriesResponse.subcategories || []);
    } catch (error) {
      console.error('Error fetching categories/subcategories:', error);
    }
  };

  // Load data on component mount
  useEffect(() => {
    fetchProducts();
    fetchCategoriesAndSubcategories();
  }, []);

  // Add sample products function
  const addSampleProducts = async () => {
    try {
      console.log('🚀 Starting to add sample products...');
      
      // Get categories and subcategories
      const categoriesResponse = await getCategories();
      const subcategoriesResponse = await getSubcategories();
      
      const categories = categoriesResponse.categories || [];
      const subcategories = subcategoriesResponse.subcategories || [];
      
      if (categories.length === 0) {
        toast.error('No categories found. Please create some categories first.');
        return;
      }
      
      if (subcategories.length === 0) {
        toast.error('No subcategories found. Please create some subcategories first.');
        return;
      }
      
      // Sample products data
      const sampleProducts = [
        {
          name: 'iPhone 15 Pro',
          category: categories[0]._id,
          subcategory: subcategories[0]._id,
          price: 999,
          quantity: 50,
          description: 'Latest iPhone with advanced features and titanium design',
          isActive: true
        },
        {
          name: 'MacBook Air M2',
          category: categories[0]._id,
          subcategory: subcategories[1]._id,
          price: 1199,
          quantity: 30,
          description: 'Ultra-thin laptop with M2 chip for exceptional performance',
          isActive: true
        },
        {
          name: 'iPad Air',
          category: categories[0]._id,
          subcategory: subcategories[2]._id,
          price: 599,
          quantity: 75,
          description: 'Powerful tablet perfect for creativity and productivity',
          isActive: true
        },
        {
          name: 'AirPods Pro',
          category: categories[0]._id,
          subcategory: subcategories[3]._id,
          price: 249,
          quantity: 100,
          description: 'Wireless earbuds with active noise cancellation',
          isActive: true
        },
        {
          name: 'PlayStation 5',
          category: categories[0]._id,
          subcategory: subcategories[4]._id,
          price: 499,
          quantity: 25,
          description: 'Next-generation gaming console with stunning graphics',
          isActive: true
        }
      ];
      
      console.log('📝 Adding sample products...');
      
      // Add each product
      for (const product of sampleProducts) {
        try {
          const formData = new FormData();
          formData.append('name', product.name);
          formData.append('category', product.category);
          formData.append('subcategory', product.subcategory);
          formData.append('price', product.price);
          formData.append('quantity', product.quantity);
          formData.append('description', product.description);
          
          await addProductApiHandler(formData);
          console.log(`✅ Added product: ${product.name}`);
        } catch (error) {
          console.log(`❌ Error adding ${product.name}:`, error.message);
        }
      }
      
      toast.success('Sample products added successfully!');
      fetchProducts(); // Refresh the list
      
    } catch (error) {
      console.error('❌ Error adding sample products:', error);
      toast.error('Failed to add sample products');
    }
  };

  // Update product handler
  const updateProductHandler = (rowData) => {
    console.log('Update product:', rowData);
    setSelectedProduct(rowData);
    setUpdateProductModal(true);
  };

  // Delete product handler
  const deleteProductHandler = (rowData) => {
    console.log('Delete product:', rowData);
    setSelectedProduct(rowData);
    setDeleteProductModal(true);
  };

  // Search handler
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  // Filter by category
  const handleCategoryFilter = (e) => {
    setFilterCategory(e.target.value);
  };

  // Filter data based on search term and category
  const filteredData = products.filter(item => {
    const matchesSearch = 
      item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.subcategory?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item._id?.toString().includes(searchTerm);
    
    const matchesCategory = !filterCategory || item.category?._id === filterCategory;
    
    return matchesSearch && matchesCategory;
  });

  // Modal close handlers that reset selected product
  const handleCloseModals = () => {
    setAddProductModal(false);
    setDeleteProductModal(false);
    setUpdateProductModal(false);
    setSelectedProduct(null);
  };

  // Refresh products after operations
  const handleProductUpdated = () => {
    fetchProducts();
  };

  // Calculate statistics
  const totalProducts = products.length;
  const activeProducts = products.filter(p => p.isActive).length;
  const totalValue = products.reduce((sum, p) => sum + (p.price * p.quantity), 0);
  const lowStock = products.filter(p => p.quantity < 10).length;

  return (
    <>
      {
        (addProductModal && <AddNewProduct 
          addProductModal={addProductModal} 
          setAddProductModal={setAddProductModal}
          onProductAdded={handleProductUpdated}
        />) ||
        (updateProductModal && selectedProduct && <UpdateProduct 
          updateProductModal={updateProductModal} 
          setUpdateProductModal={setUpdateProductModal}
          productData={selectedProduct}
          onClose={handleCloseModals}
          onProductUpdated={handleProductUpdated}
        />) ||
        (deleteProductModal && selectedProduct && <DeleteProduct 
          deleteProductModal={deleteProductModal} 
          setDeleteProductModal={setDeleteProductModal}
          productData={selectedProduct}
          onClose={handleCloseModals}
          onProductDeleted={handleProductUpdated}
        />) ||
        (
          <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className='bg-white shadow-sm border-b'>
              <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                <div className='flex flex-col lg:flex-row lg:h-20 justify-between items-start lg:items-center py-4 lg:py-0 space-y-4 lg:space-y-0'>
                  {/* icon and title */}
                  <div className='flex gap-4 items-center'>
                    <div className='bg-fuchsia-100 p-2 rounded-lg'>
                      <img src="https://cdn-icons-png.flaticon.com/128/2989/2989545.png" alt="Icon" className="w-8 h-8" />
                    </div>
                    <div>
                      <h1 className='text-xl lg:text-2xl font-bold text-gray-900'>Products</h1>
                      <p className='text-sm text-gray-500'>Manage your inventory products</p>
                    </div>
                  </div>

                  {/* search and filters */}
                  <div className='flex flex-col sm:flex-row gap-4 items-start sm:items-center w-full lg:w-auto'>
                    {/* Category Filter */}
                    <select
                      value={filterCategory}
                      onChange={handleCategoryFilter}
                      className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-transparent w-full sm:w-auto bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="">All Categories</option>
                      {categories.map(category => (
                        <option key={category._id} value={category._id}>
                          {category.name}
                        </option>
                      ))}
                    </select>

                    {/* Search field */}
                    <div className='w-full sm:w-64'>
                      <div className="relative">
                        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                          <svg
                            className="w-4 h-4 text-gray-400"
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
                          value={searchTerm}
                          onChange={handleSearch}
                          className="block p-2 ps-10 w-full border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white bg-white dark:bg-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-transparent"
                          placeholder="Search products..."
                        />
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className='flex flex-col sm:flex-row gap-2 w-full sm:w-auto'>
                      <button 
                        className="text-white px-4 py-2 rounded-lg font-medium bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors text-sm"
                        onClick={addSampleProducts}
                      >
                        Add Sample Data
                      </button>
                      <button 
                        className="text-white px-4 py-2 rounded-lg font-medium bg-fuchsia-600 hover:bg-fuchsia-700 focus:outline-none focus:ring-2 focus:ring-fuchsia-500 transition-colors text-sm"
                        onClick={() => setAddProductModal(true)}
                      >
                        Add New Product
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </header>

            {/* Statistics Cards */}
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6'>
              <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6'>
                <div className='bg-white rounded-lg shadow p-6'>
                  <div className='flex items-center'>
                    <div className='bg-blue-100 p-3 rounded-lg'>
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                      </svg>
                    </div>
                    <div className='ml-4'>
                      <p className='text-sm font-medium text-gray-600'>Total Products</p>
                      <p className='text-2xl font-bold text-gray-900'>{totalProducts}</p>
                    </div>
                  </div>
                </div>

                <div className='bg-white rounded-lg shadow p-6'>
                  <div className='flex items-center'>
                    <div className='bg-green-100 p-3 rounded-lg'>
                      <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div className='ml-4'>
                      <p className='text-sm font-medium text-gray-600'>Active Products</p>
                      <p className='text-2xl font-bold text-gray-900'>{activeProducts}</p>
                    </div>
                  </div>
                </div>

                <div className='bg-white rounded-lg shadow p-6'>
                  <div className='flex items-center'>
                    <div className='bg-yellow-100 p-3 rounded-lg'>
                      <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                      </svg>
                    </div>
                    <div className='ml-4'>
                      <p className='text-sm font-medium text-gray-600'>Total Value</p>
                      <p className='text-2xl font-bold text-gray-900'>${totalValue.toLocaleString()}</p>
                    </div>
                  </div>
                </div>

                <div className='bg-white rounded-lg shadow p-6'>
                  <div className='flex items-center'>
                    <div className='bg-red-100 p-3 rounded-lg'>
                      <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                      </svg>
                    </div>
                    <div className='ml-4'>
                      <p className='text-sm font-medium text-gray-600'>Low Stock</p>
                      <p className='text-2xl font-bold text-gray-900'>{lowStock}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Table */}
              <div className='bg-white rounded-lg shadow'>
                {loading ? (
                  <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-fuchsia-600"></div>
                  </div>
                ) : (
                  <ProductTable 
                    data={filteredData} 
                    updateProductHandler={updateProductHandler} 
                    deleteProductHandler={deleteProductHandler}
                  />
                )}
              </div>
            </div>
>>>>>>> master
          </div>
        )
      }
    </>
  )
}

<<<<<<< HEAD
export default ProductPage
=======
export default ProductPage;
>>>>>>> master
