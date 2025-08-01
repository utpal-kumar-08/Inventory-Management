import React from 'react';
import { Link } from 'react-router-dom';

// menu item data
const menuItem = [
    {
        href: "/inventory-management/admin",
        title: "Home",
        iconUrl: "https://cdn-icons-png.flaticon.com/128/845/845022.png"
    },
    {
        href: "/inventory-management/admin-dashboard",
        title: "Admin Dashboard",
        iconUrl: "https://cdn-icons-png.flaticon.com/128/1827/1827933.png"
    },
    {
        href: "/inventory-management/admin/category",
        title: "Category",
        iconUrl: "https://cdn-icons-png.flaticon.com/128/4013/4013399.png"
    },
    {
        href: "/inventory-management/admin/subcategory",
        title: "Sub Category",
        iconUrl: "https://cdn-icons-png.flaticon.com/128/9131/9131997.png"
    },
    {
        href: "/inventory-management/admin/product",
        title: "Product",
        iconUrl: "https://cdn-icons-png.flaticon.com/128/1601/1601366.png"
    },
    {
        href: "/inventory-management/admin/chatbot",
        title: "Chatbot",
        iconUrl: "https://cdn-icons-png.flaticon.com/128/1086/1086741.png"
    },
    {
        href: "/inventory-management/admin/predictive-analytics",
        title: "Predictive Analytics",
        iconUrl: "https://cdn-icons-png.flaticon.com/128/747/747310.png"
    },
    {
        href: "/inventory-management/admin/settings",
        title: "Settings",
        iconUrl: "https://cdn-icons-png.flaticon.com/128/1827/1827933.png"
    }
]

const Sidebar = ({ onClose }) => {
    const handleLinkClick = () => {
        // Close sidebar on mobile when a link is clicked
        if (onClose) {
            onClose();
        }
    };

    return (
        <>
            <div className="h-full w-full px-3 py-4 overflow-y-auto bg-gray-50 dark:bg-gray-800">
                {/* Mobile Close Button */}
                <div className="lg:hidden flex justify-end mb-4">
                    <button
                        onClick={onClose}
                        className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-purple-500"
                        aria-label="Close sidebar"
                    >
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <ul className="space-y-2 font-medium">
                    {
                        menuItem.map((item, index) => (
                            <li key={index}>
                                <Link
                                    to={item.href}
                                    onClick={handleLinkClick}
                                    className="focus:bg-indigo-300 dark:focus:bg-indigo-600 flex items-center gap-4 p-3 text-gray-900 dark:text-white rounded-lg dark:hover:bg-gray-700 group hover:bg-gray-100 transition-colors duration-200"
                                >
                                    <img 
                                        src={item.iconUrl} 
                                        alt={item.title} 
                                        className="w-6 h-6 flex-shrink-0" 
                                    />
                                    <span className="flex-1 ms-3 whitespace-nowrap text-sm lg:text-base">
                                        {item.title}
                                    </span>
                                    <img 
                                        src="https://cdn-icons-png.flaticon.com/128/59/59385.png" 
                                        alt="arrow" 
                                        className="w-4 h-4 flex-shrink-0" 
                                    />
                                </Link>
                            </li>
                        ))
                    }
                </ul>
            </div>
        </>
    )
}

export default Sidebar;