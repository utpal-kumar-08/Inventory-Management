import React from 'react';

const ImageModal = ({ isOpen, imageUrl, imageAlt, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
            <div className="relative max-w-4xl max-h-[90vh] p-4">
                {/* Close button */}
                <button
                    onClick={onClose}
                    className="absolute top-2 right-2 text-white hover:text-gray-300 z-10 bg-black bg-opacity-50 rounded-full p-2"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
                
                {/* Image */}
                <div className="bg-white rounded-lg overflow-hidden shadow-2xl">
                    <img
                        src={imageUrl}
                        alt={imageAlt || 'Full size image'}
                        className="w-full h-auto max-h-[80vh] object-contain"
                        onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/400x300?text=Image+Not+Available';
                        }}
                    />
                </div>
                
                {/* Click outside to close */}
                <div 
                    className="absolute inset-0 -z-10" 
                    onClick={onClose}
                />
            </div>
        </div>
    );
};

export default ImageModal; 