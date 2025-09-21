import React from 'react';
import { Users, Award, Leaf, Heart } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              The Story of <span className="text-green-600">Aaisha Fresh Eggs</span>
            </h2>
            
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Founded with a passion for providing the freshest, most nutritious eggs, Aaisha Fresh Eggs 
              has been a trusted name in quality egg production. Our family-owned farm is committed to 
              sustainable practices and the highest standards of animal welfare.
            </p>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Every day, our dedicated team ensures that 10,000 premium eggs are carefully collected, 
              inspected, and delivered fresh to families across the region. We believe in transparency, 
              quality, and building lasting relationships with our customers.
            </p>

            {/* Key Values */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="flex items-start space-x-3">
                <div className="bg-green-100 p-2 rounded-lg mt-1">
                  <Users className="text-green-600" size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Family-Owned Legacy</h4>
                  <p className="text-gray-600 text-sm">Three generations of dedication to quality and customer satisfaction.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="bg-yellow-100 p-2 rounded-lg mt-1">
                  <Award className="text-yellow-600" size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Quality Commitment</h4>
                  <p className="text-gray-600 text-sm">Uncompromising standards in every aspect of our operation.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="bg-green-100 p-2 rounded-lg mt-1">
                  <Leaf className="text-green-600" size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Sustainable Practices</h4>
                  <p className="text-gray-600 text-sm">Eco-friendly farming methods and responsible resource management.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="bg-red-100 p-2 rounded-lg mt-1">
                  <Heart className="text-red-600" size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Animal Welfare</h4>
                  <p className="text-gray-600 text-sm">Our hens are treated with care in spacious, comfortable environments.</p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="bg-gradient-to-r from-yellow-50 to-green-50 p-6 rounded-2xl">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-green-600">10K+</div>
                  <div className="text-sm text-gray-600">Daily Production</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-yellow-500">15+</div>
                  <div className="text-sm text-gray-600">Years Experience</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">500+</div>
                  <div className="text-sm text-gray-600">Happy Families</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Images */}
          <div className="space-y-6">
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/1300975/pexels-photo-1300975.jpeg" 
                alt="Aaisha Fresh Eggs Farm"
                className="rounded-2xl shadow-2xl w-full"
              />
              <div className="absolute top-4 left-4 bg-white p-3 rounded-xl shadow-lg">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="font-semibold text-sm">Family Farm Since 2008</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.pexels.com/photos/1300972/pexels-photo-1300972.jpeg" 
                alt="Happy hens at our farm"
                className="rounded-xl shadow-lg"
              />
              <img 
                src="https://images.pexels.com/photos/2280545/pexels-photo-2280545.jpeg" 
                alt="Fresh eggs collection"
                className="rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>

        {/* Our Promise */}
        <div className="mt-16 bg-gradient-to-r from-green-600 to-yellow-500 text-white p-12 rounded-2xl text-center">
          <h3 className="text-3xl font-bold mb-4">Our Promise to You</h3>
          <p className="text-xl mb-6 max-w-3xl mx-auto opacity-90">
            "We promise to deliver the freshest, most nutritious eggs while maintaining the highest 
            standards of quality, sustainability, and customer satisfaction. Your trust is our greatest reward."
          </p>
          <div className="text-lg font-semibold">
            - The Aaisha Fresh Eggs Family
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;