import React from 'react'

const HomePage = () => {
  return (
    <>
<<<<<<< HEAD
      <div className=" flex flex-1 flex-col h-full place-content-center place-items-center">
        <div className='object-contain'>
          <img src="https://digitalflake.com/wp-content/uploads/2023/04/DF_logo-transparent2.png" alt="company logo" width={350} height={400} />
        </div>
        <h3 className=''>Welcome to Inventory management Admin</h3>
=======
      <div className="flex flex-1 flex-col h-full place-content-center place-items-center p-4 sm:p-6 lg:p-8">
        <div className='object-contain max-w-full'>
          <img 
            src="https://digitalflake.com/wp-content/uploads/2023/04/DF_logo-transparent2.png" 
            alt="company logo" 
            className="w-64 h-auto sm:w-80 lg:w-96 max-w-full"
          />
        </div>
        <h3 className='text-lg sm:text-xl lg:text-2xl font-semibold text-gray-800 dark:text-gray-200 mt-4 sm:mt-6 text-center'>
          Welcome to Inventory Management Admin
        </h3>
        <p className='text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-2 text-center max-w-md'>
          Manage your inventory efficiently with our comprehensive admin dashboard
        </p>
        
        {/* Responsive Features Showcase */}
        <div className="mt-8 w-full max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {/* Mobile Responsive */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 sm:p-6 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center mb-3">
                <div className="bg-blue-100 dark:bg-blue-900 p-2 rounded-lg mr-3">
                  <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <h4 className="font-semibold text-gray-900 dark:text-gray-100">Mobile First</h4>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Fully responsive design that works perfectly on all devices from mobile to desktop.
              </p>
            </div>

            {/* Chatbot */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 sm:p-6 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center mb-3">
                <div className="bg-fuchsia-100 dark:bg-fuchsia-900 p-2 rounded-lg mr-3">
                  <svg className="w-6 h-6 text-fuchsia-600 dark:text-fuchsia-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <h4 className="font-semibold text-gray-900 dark:text-gray-100">Smart Chatbot</h4>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                AI-powered chatbot assistant available on all pages with responsive design.
              </p>
            </div>

            {/* Navigation */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 sm:p-6 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center mb-3">
                <div className="bg-green-100 dark:bg-green-900 p-2 rounded-lg mr-3">
                  <svg className="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </div>
                <h4 className="font-semibold text-gray-900 dark:text-gray-100">Smart Navigation</h4>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Collapsible sidebar with mobile-friendly navigation and smooth transitions.
              </p>
            </div>

            {/* Performance */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 sm:p-6 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center mb-3">
                <div className="bg-yellow-100 dark:bg-yellow-900 p-2 rounded-lg mr-3">
                  <svg className="w-6 h-6 text-yellow-600 dark:text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h4 className="font-semibold text-gray-900 dark:text-gray-100">Fast Performance</h4>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Optimized for speed with smooth animations and efficient data loading.
              </p>
            </div>

            {/* Accessibility */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 sm:p-6 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center mb-3">
                <div className="bg-purple-100 dark:bg-purple-900 p-2 rounded-lg mr-3">
                  <svg className="w-6 h-6 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                </div>
                <h4 className="font-semibold text-gray-900 dark:text-gray-100">Accessible Design</h4>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Built with accessibility in mind, including proper ARIA labels and keyboard navigation.
              </p>
            </div>

            {/* Real-time */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 sm:p-6 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center mb-3">
                <div className="bg-red-100 dark:bg-red-900 p-2 rounded-lg mr-3">
                  <svg className="w-6 h-6 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4 className="font-semibold text-gray-900 dark:text-gray-100">Real-time Updates</h4>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Live data updates and real-time inventory management across all devices.
              </p>
            </div>
          </div>
        </div>
>>>>>>> master
      </div>
    </>
  )
}

export default HomePage