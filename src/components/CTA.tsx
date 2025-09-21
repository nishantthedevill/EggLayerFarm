import React from 'react';
import { MessageCircle, Truck, Star, Gift } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-green-600 via-yellow-500 to-green-600">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Main CTA */}
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Ready to Experience Premium Eggs?
            </h2>
            <p className="text-xl text-white opacity-90 mb-8 max-w-3xl mx-auto">
              Join thousands of families who have made the switch to Aaisha Fresh eggs. 
              Fresh, nutritious, and delivered right to your doorstep.
            </p>
            
            {/* Main Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <button className="bg-white text-green-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1 flex items-center justify-center space-x-2">
                <Truck size={20} />
                <span>Order Fresh Eggs Now</span>
              </button>
              
              <button className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-green-600 transition-all flex items-center justify-center space-x-2">
                <Star size={20} />
                <span>Subscribe for Daily Delivery</span>
              </button>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* WhatsApp Quick Order */}
            <div className="bg-white bg-opacity-10 backdrop-blur-sm p-8 rounded-2xl text-center hover:bg-opacity-20 transition-all">
              <div className="bg-white bg-opacity-20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">WhatsApp Quick Order</h3>
              <p className="text-white opacity-80 mb-6">
                Order instantly via WhatsApp for fastest service and real-time updates.
              </p>
              <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full font-semibold transition-all w-full">
                Order on WhatsApp
              </button>
            </div>

            {/* Loyalty Program */}
            <div className="bg-white bg-opacity-10 backdrop-blur-sm p-8 rounded-2xl text-center hover:bg-opacity-20 transition-all">
              <div className="bg-white bg-opacity-20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Gift className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Loyalty Rewards</h3>
              <p className="text-white opacity-80 mb-6">
                Earn points with every purchase and get free eggs, discounts & exclusive offers.
              </p>
              <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-full font-semibold transition-all w-full">
                Join Loyalty Program
              </button>
            </div>

            {/* Subscription */}
            <div className="bg-white bg-opacity-10 backdrop-blur-sm p-8 rounded-2xl text-center hover:bg-opacity-20 transition-all">
              <div className="bg-white bg-opacity-20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Daily Subscription</h3>
              <p className="text-white opacity-80 mb-6">
                Never run out! Get fresh eggs delivered daily, weekly, or monthly to your door.
              </p>
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-full font-semibold transition-all w-full">
                Start Subscription
              </button>
            </div>
          </div>

          {/* Special Offer Banner */}
          <div className="bg-white bg-opacity-15 backdrop-blur-sm rounded-2xl p-8 text-center">
            <div className="max-w-3xl mx-auto">
              <h3 className="text-2xl font-bold text-white mb-4">🎉 Special Launch Offer!</h3>
              <p className="text-lg text-white opacity-90 mb-6">
                Get 20% off your first order + FREE delivery when you try Aaisha Fresh eggs. 
                Limited time offer for new customers!
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-8 py-3 rounded-full font-bold transition-all">
                  Claim 20% Discount
                </button>
                <div className="text-white text-sm self-center opacity-75">
                  Use code: SUNNY20 | Valid until month end
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;