import React, { useState } from 'react';
import { Search, Menu, X, Command } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-cream/90 backdrop-blur-sm border-b border-transparent transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <Command className="w-6 h-6" />
            <span className="font-medium text-xl tracking-tight">Prospect</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-sm font-medium hover:text-gray-600 transition-colors">Home</a>
            <a href="#" className="text-sm font-medium hover:text-gray-600 transition-colors">Pages</a>
            <a href="#" className="text-sm font-medium hover:text-gray-600 transition-colors">More Pages</a>
            <a href="#" className="text-sm font-medium hover:text-gray-600 transition-colors">Information</a>
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center space-x-6">
            <button className="text-dark hover:opacity-70 transition-opacity flex items-center gap-1 text-sm font-medium">
              <Search className="w-4 h-4" />
              Search
            </button>
            <a href="#" className="text-sm font-medium hover:text-gray-600 transition-colors">Templates</a>
            <button className="bg-dark text-white px-5 py-2.5 rounded text-sm font-medium hover:bg-gray-800 transition-colors">
              Buy Template
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-dark p-2">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-cream border-t border-gray-200">
          <div className="px-4 pt-2 pb-6 space-y-4">
            <a href="#" className="block py-2 text-base font-medium">Home</a>
            <a href="#" className="block py-2 text-base font-medium">Pages</a>
            <a href="#" className="block py-2 text-base font-medium">More Pages</a>
            <a href="#" className="block py-2 text-base font-medium">Information</a>
            <div className="pt-4 border-t border-gray-200 flex flex-col gap-4">
               <button className="text-left flex items-center gap-2 text-base font-medium">
                <Search className="w-4 h-4" /> Search
              </button>
              <button className="bg-dark text-white w-full py-3 rounded text-base font-medium">
                Buy Template
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;