import React, { useState } from 'react';
import { Search, Bell } from 'lucide-react';

const Header = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="bg-gray-300 px-6 py-4 flex items-center justify-between">
      {/* Page Title */}
      <div className="text-lg font-medium text-gray-800">
        Page / Dasborde
      </div>

      {/* Search Bar */}
      <div className="flex items-center space-x-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Recherche ici les element"
            className="pl-10 pr-4 py-2 w-96 rounded-full bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* User Profile & Notifications */}
      <div className="flex items-center space-x-4">
        {/* Notification Bell */}
        <button className="p-2 rounded-full bg-red-600 text-white hover:bg-red-700 transition-colors duration-200">
          <Bell className="w-6 h-6" />
        </button>

        {/* User Profile */}
        <div className="flex items-center space-x-3">
          <img 
            src="https://placehold.co/40x40" 
            alt="User Avatar" 
            className="w-10 h-10 rounded-full border-2 border-white"
          />
          <span className="font-medium text-gray-800">Addie Gomes</span>
          <span className="text-gray-800">v</span>
        </div>
      </div>
    </header>
  );
};

export default Header;