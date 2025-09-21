import React from 'react';
import { CheckCircle, Star, Truck } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="bg-gradient-to-br from-yellow-50 via-white to-green-50 py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              🥚 Farm Fresh Daily
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              <span className="text-yellow-500">10,000</span> Fresh Eggs
              <br />Every Day
            </h1>
            
            <p className="text-xl text-gray-600 mb-4">
              <strong>From Farm to Your Table</strong>
            </p>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              From Aaisha Fresh Eggs - Experience the richness of naturally yellowish yolks from healthy hens fed with 
              balanced herbal diets. Pure nutrition in every shell.
            </p>

            {/* Key Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="flex items-center space-x-2 text-green-700">
                <CheckCircle size={20} />
                <span className="font-medium">100% Natural</span>
              </div>
              <div className="flex items-center space-x-2 text-green-700">
                <Star size={20} />
                <span className="font-medium">Premium Quality</span>
              </div>
              <div className="flex items-center space-x-2 text-green-700">
                <Truck size={20} />
                <span className="font-medium">Daily Fresh Delivery</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-green-600 hover:to-green-700 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
                Order Fresh Eggs Now
              </button>
              <button className="border-2 border-yellow-400 text-yellow-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-yellow-50 transition-all">
                Subscribe for Daily Delivery
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center justify-center lg:justify-start space-x-8 mt-8 text-sm text-gray-500">
              <div className="text-center">
                <div className="font-bold text-2xl text-green-600">10K+</div>
                <div>Daily Production</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-2xl text-yellow-500">5⭐</div>
                <div>Customer Rating</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-2xl text-blue-600">500+</div>
                <div>Happy Families</div>
              </div>
            </div>
          </div>

          {/* Right Content - Image */}
          <div className="relative">
            <div className="relative z-10">
              <img 
                src="https://images.pexels.com/photos/2280545/pexels-photo-2280545.jpeg" 
                alt="Fresh eggs from Aaisha Fresh Eggs"
                className="rounded-2xl shadow-2xl w-full"
              />
              
              {/* Floating Cards */}
              <div className="absolute -top-4 -left-4 bg-white p-4 rounded-xl shadow-xl">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="font-semibold text-sm">Live from Farm</span>
                </div>
              </div>
              
              <div className="absolute -bottom-6 -right-6 bg-yellow-400 text-white p-4 rounded-xl shadow-xl">
                <div className="text-center">
                  <div className="font-bold text-lg">Fresh Today</div>
                  <div className="text-sm opacity-90">Just Collected</div>
                </div>
              </div>
            </div>

            {/* Background Decoration */}
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-200 to-green-200 rounded-2xl transform rotate-6 scale-105 -z-10 opacity-20"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;