import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import { getImageUrl } from '../../utils/imageUtils';
import ImageModal from '../../components/ImageModal';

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

const SubcategoryTable = (props) => {
    const { data, updateSubCategoryHandler, deleteSubCategoryHandler } = props;
    const [imageModal, setImageModal] = useState({ isOpen: false, imageUrl: '', imageAlt: '' });

    const handleImageClick = (imageUrl, subcategoryName) => {
        if (imageUrl && imageUrl !== 'https://via.placeholder.com/40x40?text=No+Image') {
            setImageModal({
                isOpen: true,
                imageUrl: getImageUrl(imageUrl),
                imageAlt: `${subcategoryName} image`
            });
        }
    };

    const closeImageModal = () => {
        setImageModal({ isOpen: false, imageUrl: '', imageAlt: '' });
    };

    const columns = [
        {
            name: 'ID',
            selector: row => row._id,
            sortable: true,
        },
        {
            name: 'Sub Category Name',
            selector: row => row.name,
            sortable: true,
        },
        {
            name: 'Category Name',
            selector: row => row.category?.name || 'N/A',
            sortable: true,
        },
        {
            name: 'Description',
            selector: row => row.description || 'No description',
            sortable: true,
            wrap: true,
        },
        {
            name: 'Image',
            selector: row => {
                const imageUrl = getImageUrl(row.image);
                const hasValidImage = row.image && row.image.trim() !== '';
                
                return (
                    <div 
                        className={`cursor-pointer transition-transform hover:scale-105 ${hasValidImage ? 'hover:shadow-lg' : ''}`}
                        onClick={() => handleImageClick(row.image, row.name)}
                        title={hasValidImage ? 'Click to view full image' : 'No image available'}
                    >
                        {hasValidImage ? (
                            <img
                                src={imageUrl}
                                width={40}
                                height={40}
                                alt={`${row.name} subcategory`}
                                style={{ 
                                    objectFit: 'cover', 
                                    borderRadius: '4px',
                                    border: '1px solid #e5e7eb'
                                }}
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                    e.target.nextSibling.style.display = 'flex';
                                }}
                            />
                        ) : null}
                        <div 
                            className={`w-10 h-10 bg-gray-100 border border-gray-300 rounded flex items-center justify-center text-gray-400 text-xs ${hasValidImage ? 'hidden' : ''}`}
                            style={{ display: hasValidImage ? 'none' : 'flex' }}
                        >
                            📁
                        </div>
                    </div>
                );
            },
            sortable: true,
        },
        {
            name: 'Status',
            selector: row => row.isActive ? 'Active' : 'Inactive',
            sortable: true,
        },
        {
            name: 'Action',
            cell: (row) => (
                <>
                    <button 
                        onClick={() => updateSubCategoryHandler(row)}
                        style={{ marginRight: '8px', border: 'none', background: 'transparent', cursor: 'pointer' }}
                    >
                        <img 
                            src="https://cdn-icons-png.flaticon.com/128/1827/1827933.png" 
                            alt="edit" 
                            height={15} 
                            width={15} 
                        />
                    </button>
                    <button 
                        onClick={() => deleteSubCategoryHandler(row)}
                        style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}
                    >
                        <img 
                            src="https://cdn-icons-png.flaticon.com/128/3405/3405244.png" 
                            alt="delete" 
                            height={15} 
                            width={15} 
                        />
                    </button>
                </>
            ),
            ignoreRowClick: true,
            allowOverflow: true,
        },
    ];

    return (
        <>
            <DataTable
                columns={columns}
                data={data}
                customStyles={customStyles}
                pagination
                responsive
            />
            
            <ImageModal
                isOpen={imageModal.isOpen}
                imageUrl={imageModal.imageUrl}
                imageAlt={imageModal.imageAlt}
                onClose={closeImageModal}
            />
        </>
    )
}

export default SubcategoryTable;