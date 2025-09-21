import React from 'react';
import { Brain, Zap, Dumbbell, Baby, Shield, Heart } from 'lucide-react';

const NutritionalBenefits = () => {
  const benefits = [
    {
      icon: Shield,
      title: "Boosts Immunity",
      description: "Rich in selenium and zinc to strengthen your immune system and fight off infections."
    },
    {
      icon: Brain,
      title: "Improves Brain Health",
      description: "High in choline and B12 vitamins essential for cognitive function and memory."
    },
    {
      icon: Dumbbell,
      title: "Supports Muscle Growth",
      description: "Complete protein source with all essential amino acids for muscle development."
    },
    {
      icon: Baby,
      title: "Perfect for Kids",
      description: "Essential nutrients for growing children including vitamin D for bone development."
    },
    {
      icon: Zap,
      title: "Energy Powerhouse",
      description: "B-complex vitamins provide sustained energy throughout the day."
    },
    {
      icon: Heart,
      title: "Heart Healthy",
      description: "Omega-3 fatty acids support cardiovascular health and reduce inflammation."
    }
  ];

  const nutritionFacts = [
    { nutrient: "Protein", amount: "6g", percentage: "12%" },
    { nutrient: "Vitamin D", amount: "20mcg", percentage: "100%" },
    { nutrient: "Vitamin B12", amount: "0.6mcg", percentage: "25%" },
    { nutrient: "Omega-3", amount: "180mg", percentage: "11%" },
    { nutrient: "Choline", amount: "147mg", percentage: "27%" },
    { nutrient: "Selenium", amount: "15.4mcg", percentage: "28%" }
  ];

  return (
    <section id="benefits" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Nutritional <span className="text-yellow-500">Powerhouse</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Every Aaisha Fresh egg is packed with essential nutrients your body needs for optimal health and vitality.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Benefits Grid */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Health Benefits</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => {
                const IconComponent = benefit.icon;
                return (
                  <div 
                    key={index}
                    className="group p-6 rounded-xl hover:bg-gradient-to-br hover:from-yellow-50 hover:to-green-50 transition-all duration-300"
                  >
                    <div className="flex items-center mb-3">
                      <div className="bg-gradient-to-br from-yellow-400 to-green-400 p-2 rounded-lg mr-3 group-hover:scale-110 transition-transform">
                        <IconComponent className="text-white" size={20} />
                      </div>
                      <h4 className="font-bold text-gray-900 group-hover:text-green-600 transition-colors">
                        {benefit.title}
                      </h4>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Nutrition Facts */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Nutrition Facts (Per Egg)</h3>
            <div className="bg-gradient-to-br from-yellow-50 to-green-50 p-8 rounded-2xl shadow-lg">
              <div className="space-y-4">
                {nutritionFacts.map((fact, index) => (
                  <div key={index} className="flex justify-between items-center py-3 border-b border-gray-200 last:border-b-0">
                    <span className="font-semibold text-gray-900">{fact.nutrient}</span>
                    <div className="text-right">
                      <span className="font-bold text-green-600">{fact.amount}</span>
                      <span className="text-sm text-gray-500 ml-2">({fact.percentage} DV*)</span>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 pt-4 border-t border-gray-200">
                <p className="text-xs text-gray-500">
                  *Percent Daily Values are based on a 2,000 calorie diet
                </p>
              </div>

              {/* Visual Highlight */}
              <div className="mt-6 bg-white p-4 rounded-xl text-center">
                <div className="text-2xl font-bold text-yellow-500 mb-1">Premium Quality</div>
                <div className="text-sm text-gray-600">Naturally Rich Golden Yolks</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Image */}
        <div className="mt-16 text-center">
          <img 
            src="https://images.pexels.com/photos/1556707/pexels-photo-1556707.jpeg" 
            alt="Nutritious breakfast with Aaisha Fresh eggs"
            className="rounded-2xl shadow-2xl mx-auto max-w-4xl w-full"
          />
        </div>
      </div>
    </section>
  );
};

export default NutritionalBenefits;