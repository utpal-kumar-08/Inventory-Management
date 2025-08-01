// Utility function to get the full image URL
export const getImageUrl = (imagePath) => {
    if (!imagePath) {
        return 'https://via.placeholder.com/40x40?text=No+Image';
    }
    
    // If it's already a full URL, return as is
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
        return imagePath;
    }
    
    // If it's a relative path, prepend the backend URL
    const backendUrl = 'http://localhost:5050';
    return `${backendUrl}${imagePath}`;
}; 