import React from 'react';
import { Clock, Heart, Shield, Truck, Users, Award } from 'lucide-react';

const WhyChooseUs = () => {
  const benefits = [
    {
      icon: Clock,
      title: "Freshly Collected Daily",
      description: "Eggs collected every morning and delivered the same day for maximum freshness."
    },
    {
      icon: Heart,
      title: "Naturally Yellowish Yolk",
      description: "Rich, golden yolks packed with nutrients from our herbal-fed healthy hens."
    },
    {
      icon: Shield,
      title: "Rich in Essential Nutrients",
      description: "High in Protein, Vitamin D, B12, and Omega-3 for optimal health benefits."
    },
    {
      icon: Truck,
      title: "Hygienically Packed & Delivered",
      description: "Strict hygiene standards with temperature-controlled packaging and delivery."
    },
    {
      icon: Users,
      title: "Direct Farm to Customer",
      description: "No middlemen means fresher eggs and better prices for our customers."
    },
    {
      icon: Award,
      title: "Premium Quality Guarantee",
      description: "100% satisfaction guaranteed with our commitment to excellence."
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Why Choose <span className="text-yellow-500">Aaisha Fresh</span> Eggs?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover what makes our eggs special and why thousands of families trust us for their daily nutrition needs.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <div 
                key={index}
                className="group bg-gradient-to-br from-yellow-50 to-green-50 p-8 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="bg-gradient-to-br from-yellow-400 to-green-400 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <IconComponent className="text-white" size={28} />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-green-600 transition-colors">
                  {benefit.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-block bg-gradient-to-r from-green-500 to-yellow-500 p-1 rounded-full">
            <button className="bg-white text-green-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-50 transition-colors">
              Experience the Aaisha Fresh Difference
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;