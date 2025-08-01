import React, { useState } from 'react'
import { Outlet } from "react-router-dom";
import Navbar from '../Navbar/Navbar';
import LogoutModal from '../userComponents/LogoutModal';
import Sidebar from '../aside/Sidebar';
<<<<<<< HEAD

const LayoutComponent = () => {

    const [isLogoutModalOpen, setIsLogoutmodalOpen] = useState(false);
=======
import Chatbot from '../../components/Chatbot';

const LayoutComponent = () => {
    const [isLogoutModalOpen, setIsLogoutmodalOpen] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
>>>>>>> master

    const openLogoutModalHandler = () => {
        setIsLogoutmodalOpen(!isLogoutModalOpen);
    }

<<<<<<< HEAD
    return (
        <div className='m-0 p-0'>
            {/* navbar */}
            <nav className="bg-purple-200 border-gray-200 w-screen dark:bg-gray-900">
                <Navbar openLogoutModal={openLogoutModalHandler} />
            </nav>

            <div className='relative h-screen w-screen'>
                {/* aside  */}
                <aside className="h-full w-1/5 absolute ">
                    <Sidebar />
                </aside>

                {/* main content  */}
                <main className='absolute h-full ml-80 w-4/5'>
                    {
                        isLogoutModalOpen ? <LogoutModal isLogoutModalOpen={isLogoutModalOpen} setIsLogoutmodalOpen={setIsLogoutmodalOpen} /> : <Outlet />
                    }
                </main>
            </div>
=======
    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    }

    return (
        <div className='m-0 p-0 min-h-screen bg-theme-secondary'>
            {/* Mobile Overlay */}
            {isSidebarOpen && (
                <div 
                    className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Navbar */}
            <nav className="bg-purple-200 dark:bg-gray-800 border-gray-200 dark:border-gray-700 w-full dark:bg-gray-900 sticky top-0 z-30">
                <Navbar 
                    openLogoutModal={openLogoutModalHandler} 
                    toggleSidebar={toggleSidebar}
                    isSidebarOpen={isSidebarOpen}
                />
            </nav>

            <div className='relative flex min-h-[calc(100vh-4rem)]'>
                {/* Sidebar - Mobile */}
                <aside className={`
                    fixed lg:static inset-y-0 left-0 z-50 w-64 bg-gray-50 dark:bg-gray-800 transform transition-transform duration-300 ease-in-out
                    ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
                    lg:block
                `}>
                    <Sidebar onClose={() => setIsSidebarOpen(false)} />
                </aside>

                {/* Main Content */}
                <main className='flex-1 overflow-x-hidden bg-theme-secondary'>
                    <div className="w-full">
                        {
                            isLogoutModalOpen ? 
                            <LogoutModal 
                                isLogoutModalOpen={isLogoutModalOpen} 
                                setIsLogoutmodalOpen={setIsLogoutmodalOpen} 
                            /> : 
                            <Outlet />
                        }
                    </div>
                </main>
            </div>

            {/* Chatbot */}
            <Chatbot />
>>>>>>> master
        </div>
    );
}

export default LayoutComponent