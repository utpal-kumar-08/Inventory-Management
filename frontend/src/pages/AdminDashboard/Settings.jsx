import React from 'react';
import { useTheme } from '../../context/ThemeContext';

const Settings = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-theme-secondary">
      <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-theme-primary mb-2">
            Settings
          </h1>
          <p className="text-theme-secondary">
            Customize your application preferences and appearance
          </p>
        </div>

        {/* Settings Cards */}
        <div className="space-y-6">
          {/* Appearance Settings */}
          <div className="bg-theme-primary rounded-lg shadow-theme-primary border border-theme-primary p-6">
            <h2 className="text-xl font-semibold text-theme-primary mb-4">
              Appearance
            </h2>
            
            {/* Dark Mode Toggle */}
            <div className="flex items-center justify-between py-4 border-b border-theme-primary last:border-b-0">
              <div className="flex-1">
                <h3 className="font-medium text-theme-primary mb-1">
                  Dark Mode
                </h3>
                <p className="text-sm text-theme-secondary">
                  Use dark theme
                </p>
              </div>
              <button
                onClick={toggleTheme}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-fuchsia-500 focus:ring-offset-2 ${
                  isDarkMode ? 'bg-fuchsia-600' : 'bg-gray-200'
                }`}
                role="switch"
                aria-checked={isDarkMode}
                aria-label="Toggle dark mode"
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    isDarkMode ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Language Setting */}
            <div className="flex items-center justify-between py-4 border-b border-theme-primary last:border-b-0">
              <div className="flex-1">
                <h3 className="font-medium text-theme-primary mb-1">
                  Language
                </h3>
                <p className="text-sm text-theme-secondary">
                  Choose your preferred language
                </p>
              </div>
              <select className="px-3 py-2 border border-theme-primary rounded-lg bg-theme-primary text-theme-primary focus:outline-none focus:ring-2 focus:ring-fuchsia-500">
                <option value="en">English</option>
                <option value="es">Español</option>
                <option value="fr">Français</option>
                <option value="de">Deutsch</option>
              </select>
            </div>

            {/* Font Size Setting */}
            <div className="flex items-center justify-between py-4 border-b border-theme-primary last:border-b-0">
              <div className="flex-1">
                <h3 className="font-medium text-theme-primary mb-1">
                  Font Size
                </h3>
                <p className="text-sm text-theme-secondary">
                  Adjust text size for better readability
                </p>
              </div>
              <select className="px-3 py-2 border border-theme-primary rounded-lg bg-theme-primary text-theme-primary focus:outline-none focus:ring-2 focus:ring-fuchsia-500">
                <option value="small">Small</option>
                <option value="medium" selected>Medium</option>
                <option value="large">Large</option>
              </select>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="bg-theme-primary rounded-lg shadow-theme-primary border border-theme-primary p-6">
            <h2 className="text-xl font-semibold text-theme-primary mb-4">
              Notifications
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-medium text-theme-primary mb-1">
                    Email Notifications
                  </h3>
                  <p className="text-sm text-theme-secondary">
                    Receive email alerts for important updates
                  </p>
                </div>
                <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-fuchsia-600 transition-colors focus:outline-none focus:ring-2 focus:ring-fuchsia-500 focus:ring-offset-2">
                  <span className="inline-block h-4 w-4 transform rounded-full bg-white translate-x-6" />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-medium text-theme-primary mb-1">
                    Push Notifications
                  </h3>
                  <p className="text-sm text-theme-secondary">
                    Get real-time notifications in your browser
                  </p>
                </div>
                <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-fuchsia-500 focus:ring-offset-2">
                  <span className="inline-block h-4 w-4 transform rounded-full bg-white translate-x-1" />
                </button>
              </div>
            </div>
          </div>

          {/* Privacy Settings */}
          <div className="bg-theme-primary rounded-lg shadow-theme-primary border border-theme-primary p-6">
            <h2 className="text-xl font-semibold text-theme-primary mb-4">
              Privacy & Security
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-medium text-theme-primary mb-1">
                    Two-Factor Authentication
                  </h3>
                  <p className="text-sm text-theme-secondary">
                    Add an extra layer of security to your account
                  </p>
                </div>
                <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-fuchsia-500 focus:ring-offset-2">
                  <span className="inline-block h-4 w-4 transform rounded-full bg-white translate-x-1" />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-medium text-theme-primary mb-1">
                    Activity Log
                  </h3>
                  <p className="text-sm text-theme-secondary">
                    Keep track of your account activity
                  </p>
                </div>
                <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-fuchsia-600 transition-colors focus:outline-none focus:ring-2 focus:ring-fuchsia-500 focus:ring-offset-2">
                  <span className="inline-block h-4 w-4 transform rounded-full bg-white translate-x-6" />
                </button>
              </div>
            </div>
          </div>

          {/* Data & Storage */}
          <div className="bg-theme-primary rounded-lg shadow-theme-primary border border-theme-primary p-6">
            <h2 className="text-xl font-semibold text-theme-primary mb-4">
              Data & Storage
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-medium text-theme-primary mb-1">
                    Auto Backup
                  </h3>
                  <p className="text-sm text-theme-secondary">
                    Automatically backup your data
                  </p>
                </div>
                <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-fuchsia-600 transition-colors focus:outline-none focus:ring-2 focus:ring-fuchsia-500 focus:ring-offset-2">
                  <span className="inline-block h-4 w-4 transform rounded-full bg-white translate-x-6" />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-medium text-theme-primary mb-1">
                    Clear Cache
                  </h3>
                  <p className="text-sm text-theme-secondary">
                    Free up storage space
                  </p>
                </div>
                <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors">
                  Clear
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings; 