import React from 'react';
import { Check, X } from 'lucide-react';

const Comparison = () => {
  const comparisonData = [
    {
      feature: "Freshness",
      aaishafresh: "Collected & delivered same day",
      ordinary: "Days to weeks old",
      aaishafreshGood: true
    },
    {
      feature: "Yolk Color",
      aaishafresh: "Rich, naturally golden yellow",
      ordinary: "Pale, artificial color",
      aaishafreshGood: true
    },
    {
      feature: "Nutrition",
      aaishafresh: "High protein, vitamins & omega-3",
      ordinary: "Standard nutritional value",
      aaishafreshGood: true
    },
    {
      feature: "Hygiene Standards",
      aaishafresh: "Strict sanitization protocols",
      ordinary: "Basic hygiene measures",
      aaishafreshGood: true
    },
    {
      feature: "Feed Quality",
      aaishafresh: "Balanced herbal diet",
      ordinary: "Standard commercial feed",
      aaishafreshGood: true
    },
    {
      feature: "Price",
      aaishafresh: "Premium but fair pricing",
      ordinary: "Lower cost",
      aaishafreshGood: false
    },
    {
      feature: "Taste",
      aaishafresh: "Rich, creamy, flavorful",
      ordinary: "Bland, watery",
      aaishafreshGood: true
    },
    {
      feature: "Farm to Table",
      aaishafresh: "Direct supply chain",
      ordinary: "Multiple middlemen",
      aaishafreshGood: true
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-yellow-50 to-green-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            <span className="text-yellow-500">Aaisha Fresh</span> vs Ordinary Eggs
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See the clear difference that makes Aaisha Fresh eggs the superior choice for your family's health and satisfaction.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            {/* Table Header */}
            <div className="grid grid-cols-3 bg-gradient-to-r from-green-600 to-yellow-500 text-white">
              <div className="p-6 text-center font-bold text-lg">
                Feature
              </div>
              <div className="p-6 text-center font-bold text-lg border-l border-white border-opacity-20">
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <div className="w-5 h-5 bg-yellow-400 rounded-full"></div>
                  </div>
                  <span>Aaisha Fresh Eggs</span>
                </div>
              </div>
              <div className="p-6 text-center font-bold text-lg border-l border-white border-opacity-20">
                Ordinary Eggs
              </div>
            </div>

            {/* Table Body */}
            <div>
              {comparisonData.map((row, index) => (
                <div 
                  key={index}
                  className={`grid grid-cols-3 ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-yellow-50 transition-colors`}
                >
                  <div className="p-6 font-semibold text-gray-900 border-b border-gray-200">
                    {row.feature}
                  </div>
                  
                  <div className="p-6 border-b border-gray-200 border-l">
                    <div className="flex items-center space-x-3">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                        row.aaishafreshGood ? 'bg-green-100' : 'bg-yellow-100'
                      }`}>
                        <Check className={`${
                          row.aaishafreshGood ? 'text-green-600' : 'text-yellow-600'
                        }`} size={14} />
                      </div>
                      <span className="text-gray-800">{row.aaishafresh}</span>
                    </div>
                  </div>
                  
                  <div className="p-6 border-b border-gray-200 border-l">
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center">
                        <X className="text-red-600" size={14} />
                      </div>
                      <span className="text-gray-600">{row.ordinary}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <div className="bg-white p-8 rounded-2xl shadow-lg inline-block">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Experience the Difference?
            </h3>
            <p className="text-gray-600 mb-6 max-w-md">
              Join thousands of families who have already made the switch to premium nutrition.
            </p>
            <button className="bg-gradient-to-r from-green-500 to-yellow-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-green-600 hover:to-yellow-600 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
              Try SunnyFresh Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Comparison;