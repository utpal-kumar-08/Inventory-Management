import { Link } from 'react-router-dom'
<<<<<<< HEAD


const Navbar = (props) => {

  const { openLogoutModal } = props;

  return (
    <>
        <div className=" flex flex-wrap items-center justify-between mx-auto p-4">
          {/* company logo with name  */}
          <Link
            to={''}
            className="flex items-center space-x-3 rtl:space-x-reverse"
          >
            <img
              src="https://cdn-icons-png.flaticon.com/128/4300/4300058.png"
              className="h-8"
              alt="Flowbite Logo"
            />
            <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
              My Company
            </span>
          </Link>

          {/* user profile icon  */}
          <div className="flex items-center md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
            <img
              className="w-8 h-8 rounded-full"
              src="https://cdn-icons-png.flaticon.com/128/3135/3135715.png"
              alt="user photo"
              onClick={openLogoutModal}
            />
=======
import { useTheme } from '../../context/ThemeContext';

const Navbar = (props) => {
  const { openLogoutModal, toggleSidebar, isSidebarOpen } = props;
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <>
        <div className="flex flex-wrap items-center justify-between mx-auto p-4">
          {/* Company logo with name */}
          <div className="flex items-center space-x-3">
            {/* Mobile Menu Button */}
            <button
              onClick={toggleSidebar}
              className="lg:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-purple-500"
              aria-label="Toggle sidebar"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            <Link
              to={''}
              className="flex items-center space-x-3 rtl:space-x-reverse"
            >
              <img
                src="https://cdn-icons-png.flaticon.com/128/4300/4300058.png"
                className="h-8 w-8"
                alt="Company Logo"
              />
              <span className="self-center text-lg sm:text-xl lg:text-2xl font-semibold whitespace-nowrap dark:text-white">
                My Company
              </span>
            </Link>
          </div>

          {/* User profile icon and theme toggle */}
          <div className="flex items-center space-x-3 md:space-x-0 rtl:space-x-reverse">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-fuchsia-500 focus:ring-offset-2"
              aria-label="Toggle dark mode"
              title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDarkMode ? (
                <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-gray-700" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
              )}
            </button>

            <button
              onClick={openLogoutModal}
              className="flex items-center space-x-2 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
              aria-label="User menu"
            >
              <img
                className="w-8 h-8 rounded-full"
                src="https://cdn-icons-png.flaticon.com/128/3135/3135715.png"
                alt="user photo"
              />
              <span className="hidden sm:block text-sm font-medium text-gray-700 dark:text-gray-300">
                User
              </span>
            </button>
>>>>>>> master
          </div>
        </div>
    </>
  )
}

export default Navbar;
