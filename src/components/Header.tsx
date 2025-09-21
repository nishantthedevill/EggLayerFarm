import React, { useState } from 'react';
import { Menu, X, Phone, MapPin } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-green-600 text-white py-2 px-4 text-sm">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Phone size={14} />
              <span>+91 7631528729</span>
            </div>
            <div className="flex items-center space-x-1">
              <MapPin size={14} />
              <span>Fresh Daily Delivery Available</span>
            </div>
          </div>
          <div className="hidden md:block">
            <span className="font-semibold">10,000 Fresh Eggs Daily!</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-yellow-400 to-orange-400 p-3 rounded-full shadow-lg">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <div className="w-5 h-5 bg-yellow-400 rounded-full"></div>
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Aaisha Fresh</h1>
                <p className="text-sm text-green-600 font-semibold">Eggs</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-green-600 font-medium transition-colors">Home</a>
              <a href="#about" className="text-gray-700 hover:text-green-600 font-medium transition-colors">About</a>
              <a href="#benefits" className="text-gray-700 hover:text-green-600 font-medium transition-colors">Benefits</a>
              <a href="#reviews" className="text-gray-700 hover:text-green-600 font-medium transition-colors">Reviews</a>
              <a href="#faq" className="text-gray-700 hover:text-green-600 font-medium transition-colors">FAQ</a>
            </nav>

            {/* CTA Button */}
            <div className="hidden md:block">
              <button className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-2 rounded-full font-semibold hover:from-green-600 hover:to-green-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                Order Now
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 py-4 border-t">
              <nav className="flex flex-col space-y-3">
                <a href="#home" className="text-gray-700 hover:text-green-600 font-medium">Home</a>
                <a href="#about" className="text-gray-700 hover:text-green-600 font-medium">About</a>
                <a href="#benefits" className="text-gray-700 hover:text-green-600 font-medium">Benefits</a>
                <a href="#reviews" className="text-gray-700 hover:text-green-600 font-medium">Reviews</a>
                <a href="#faq" className="text-gray-700 hover:text-green-600 font-medium">FAQ</a>
                <button className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-2 rounded-full font-semibold mt-3 w-full">
                  Order Now
                </button>
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;