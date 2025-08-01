<<<<<<< HEAD
import DataTable from 'react-data-table-component';


const customStyles = {

    headCells: {
        style: {
            paddingLeft: '8px',
            paddingRight: '8px',
            fontSize: '20px',
            color: "white",
            backgroundColor: "orchid"
        },

    },
};



const ProductTable = (props) => {

    const { data, updateProductHandler, deleteProductHandler } = props;

=======
import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import { getImageUrl } from '../../utils/imageUtils';
import ImageModal from '../../components/ImageModal';

const customStyles = {
    headCells: {
        style: {
            paddingLeft: '16px',
            paddingRight: '16px',
            fontSize: '14px',
            fontWeight: '600',
            color: "white",
            backgroundColor: "#8b5cf6",
            borderBottom: '2px solid #7c3aed'
        },
    },
    cells: {
        style: {
            paddingLeft: '16px',
            paddingRight: '16px',
            paddingTop: '12px',
            paddingBottom: '12px',
        },
    },
    rows: {
        style: {
            fontSize: '14px',
            '&:hover': {
                backgroundColor: '#f8fafc',
            },
        },
    },
};

const ProductTable = (props) => {
    const { data, updateProductHandler, deleteProductHandler } = props;
    const [imageModal, setImageModal] = useState({ isOpen: false, imageUrl: '', imageAlt: '' });

    const handleImageClick = (imageUrl, productName) => {
        if (imageUrl && imageUrl !== 'https://via.placeholder.com/40x40?text=No+Image') {
            setImageModal({
                isOpen: true,
                imageUrl: getImageUrl(imageUrl),
                imageAlt: `${productName} image`
            });
        }
    };

    const closeImageModal = () => {
        setImageModal({ isOpen: false, imageUrl: '', imageAlt: '' });
    };

    // Status badge component
    const StatusBadge = ({ isActive }) => (
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
            isActive 
                ? 'bg-green-100 text-green-800' 
                : 'bg-red-100 text-red-800'
        }`}>
            {isActive ? 'Active' : 'Inactive'}
        </span>
    );

    // Stock status component
    const StockStatus = ({ quantity }) => {
        if (quantity === 0) {
            return <span className="px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800">Out of Stock</span>;
        } else if (quantity < 10) {
            return <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800">Low Stock</span>;
        } else {
            return <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">In Stock</span>;
        }
    };
>>>>>>> master

    const columns = [
        {
            name: 'ID',
<<<<<<< HEAD
            selector: row => row.id,
            sortable: true,
        },
        {
            name: 'Product Name',
            selector: row => row.productName,
            sortable: true,
        },
        {
            name: 'Image',
            selector: row => (
                <img
                    src={row.imgUrl}
                    width={40}
                    height={40}
                    alt='product'
                />
            ),
            sortable: true,
        },
        {
            name: 'Sub Category',
            selector: row => row.subCategory,
            sortable: true,
        },
        {
            name: 'Category',
            selector: row => row.category,
            sortable: true,
        },
        {
            name: 'Status',
            selector: row => row.status,
            sortable: true,
        },
        {
            name: 'Action',
            selector: row => row.action,
            cell: () => <>
                <button onClick={updateProductHandler}>
                    <img src="https://cdn-icons-png.flaticon.com/128/1827/1827933.png" alt="edit" height={15} width={15} />
                </button>
                &nbsp;&nbsp;&nbsp;
                <button onClick={deleteProductHandler}>
                    <img src="https://cdn-icons-png.flaticon.com/128/3405/3405244.png" alt="delete" height={15} width={15} />
                </button>
            </>,
            button: true,
        },
    ];



=======
            selector: row => row._id,
            sortable: true,
            width: '80px',
            cell: row => (
                <span className="text-xs text-gray-500 font-mono">
                    {row._id?.slice(-6) || 'N/A'}
                </span>
            ),
        },
        {
            name: 'Product',
            selector: row => row.name,
            sortable: true,
            cell: row => (
                <div className="flex flex-col">
                    <span className="font-medium text-gray-900">{row.name || 'N/A'}</span>
                    {row.description && (
                        <span className="text-xs text-gray-500 truncate max-w-xs">
                            {row.description}
                        </span>
                    )}
                </div>
            ),
            grow: 2,
        },
        {
            name: 'Category',
            selector: row => row.category?.name || 'N/A',
            sortable: true,
            cell: row => (
                <div className="flex flex-col">
                    <span className="font-medium text-gray-900">{row.category?.name || 'N/A'}</span>
                    {row.subcategory?.name && (
                        <span className="text-xs text-gray-500">
                            {row.subcategory.name}
                        </span>
                    )}
                </div>
            ),
        },
        {
            name: 'Price',
            selector: row => row.price || 0,
            sortable: true,
            cell: row => (
                <span className="font-semibold text-green-600">
                    ${row.price ? row.price.toLocaleString() : '0'}
                </span>
            ),
        },
        {
            name: 'Stock',
            selector: row => row.quantity || 0,
            sortable: true,
            cell: row => (
                <div className="flex flex-col items-start">
                    <span className="font-medium text-gray-900">{row.quantity || 0}</span>
                    <StockStatus quantity={row.quantity} />
                </div>
            ),
        },
        {
            name: 'Image',
            selector: row => {
                const imageUrl = getImageUrl(row.imgUrl);
                const hasValidImage = row.imgUrl && row.imgUrl.trim() !== '';
                
                return (
                    <div 
                        className={`cursor-pointer transition-transform hover:scale-105 ${hasValidImage ? 'hover:shadow-lg' : ''}`}
                        onClick={() => handleImageClick(row.imgUrl, row.name)}
                        title={hasValidImage ? 'Click to view full image' : 'No image available'}
                    >
                        <img
                            src={imageUrl}
                            width={40}
                            height={40}
                            alt={`${row.name} product`}
                            style={{ 
                                objectFit: 'cover', 
                                borderRadius: '8px',
                                border: hasValidImage ? '2px solid #e5e7eb' : '2px solid #d1d5db'
                            }}
                            onError={(e) => {
                                e.target.src = 'https://via.placeholder.com/40x40?text=No+Image';
                                e.target.style.border = '2px solid #d1d5db';
                            }}
                        />
                    </div>
                );
            },
            sortable: true,
            width: '80px',
        },
        {
            name: 'Status',
            selector: row => row.isActive,
            sortable: true,
            cell: row => <StatusBadge isActive={row.isActive} />,
            width: '100px',
        },
        {
            name: 'Actions',
            cell: (row) => (
                <div className="flex items-center gap-2">
                    <button 
                        onClick={() => updateProductHandler(row)}
                        className="p-1 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded transition-colors"
                        title="Edit product"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                    </button>
                    <button 
                        onClick={() => deleteProductHandler(row)}
                        className="p-1 text-red-600 hover:text-red-800 hover:bg-red-50 rounded transition-colors"
                        title="Delete product"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </button>
                </div>
            ),
            ignoreRowClick: true,
            allowOverflow: true,
            width: '100px',
        },
    ];

>>>>>>> master
    return (
        <>
            <DataTable
                columns={columns}
                data={data}
                customStyles={customStyles}
                pagination
<<<<<<< HEAD
=======
                responsive
                highlightOnHover
                pointerOnHover
                noDataComponent={
                    <div className="text-center py-8">
                        <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                        <h3 className="mt-2 text-sm font-medium text-gray-900">No products</h3>
                        <p className="mt-1 text-sm text-gray-500">Get started by adding your first product.</p>
                    </div>
                }
            />
            
            <ImageModal
                isOpen={imageModal.isOpen}
                imageUrl={imageModal.imageUrl}
                imageAlt={imageModal.imageAlt}
                onClose={closeImageModal}
>>>>>>> master
            />
        </>
    )
}

<<<<<<< HEAD
export default ProductTable
=======
export default ProductTable;
>>>>>>> master
