import React from 'react';
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Brand Column */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-gradient-to-br from-yellow-400 to-orange-400 p-3 rounded-full">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <div className="w-5 h-5 bg-yellow-400 rounded-full"></div>
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold">Aaisha Fresh</h1>
                <p className="text-green-400 font-semibold">Eggs</p>
              </div>
            </div>
            
            <p className="text-gray-300 mb-6 leading-relaxed">
              Premium quality eggs from Aaisha Fresh Eggs. Fresh, nutritious, 
              and delivered daily to your doorstep with care and commitment.
            </p>
            
            <div className="text-sm text-yellow-400 font-semibold mb-4">
              "Nutrition in Every Shell"
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-blue-600 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-pink-600 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-blue-400 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-green-600 transition-colors">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-6">Contact Us</h3>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Phone className="text-green-400 mt-1" size={18} />
                <div>
                  <div className="font-semibold">Call Us</div>
                  <div className="text-gray-300">+91- 7631528729</div>
                  <div className="text-gray-300">+91- 9931688709</div>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Mail className="text-green-400 mt-1" size={18} />
                <div>
                  <div className="font-semibold">Email Us</div>
                  <div className="text-gray-300">tnedevillaman@gmail.com</div>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <MapPin className="text-green-400 mt-1" size={18} />
                <div>
                  <div className="font-semibold">Visit Our Farm</div>
                  <div className="text-gray-300">Vill+PO.- Lanka Kachhuara</div>
                  <div className="text-gray-300">Gaurichak, Patna, Bihar 804453</div>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Clock className="text-green-400 mt-1" size={18} />
                <div>
                  <div className="font-semibold">Business Hours</div>
                  <div className="text-gray-300">Mon-Fri: 2:00 PM - 8:00 PM</div>
                  <div className="text-gray-300">Sat-Sun: 10:00 AM - 8:00 PM</div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6">Quick Links</h3>
            
            <div className="space-y-3">
              <a href="#home" className="block text-gray-300 hover:text-green-400 transition-colors">Home</a>
              <a href="#about" className="block text-gray-300 hover:text-green-400 transition-colors">About Our Farm</a>
              <a href="#benefits" className="block text-gray-300 hover:text-green-400 transition-colors">Nutritional Benefits</a>
              <a href="#reviews" className="block text-gray-300 hover:text-green-400 transition-colors">Customer Reviews</a>
              <a href="#" className="block text-gray-300 hover:text-green-400 transition-colors">Bulk Orders</a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-6">Our Services</h3>
            
            <div className="space-y-3">
              <a href="#" className="block text-gray-300 hover:text-green-400 transition-colors">Daily Fresh Delivery</a>
              <a href="#" className="block text-gray-300 hover:text-green-400 transition-colors">Subscription Plans</a>
              <a href="#" className="block text-gray-300 hover:text-green-400 transition-colors">WhatsApp Ordering</a>
              <a href="#" className="block text-gray-300 hover:text-green-400 transition-colors">Restaurant Supply</a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © 2024 Aaisha Fresh Eggs. All rights reserved.
            </div>
            
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Return Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;