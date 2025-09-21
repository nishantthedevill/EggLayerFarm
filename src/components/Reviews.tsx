import React from 'react';
import { Star } from 'lucide-react';

const Reviews = () => {
  const reviews = [
    {
      name: "Raju",
      location: "Gaurichak",
      rating: 4.8,
      comment: "यह अंडे सच में बहुत अच्छे हैं! इनका स्वाद बेहतरीन है और पोषण भी भरपूर मिलता है। मेरी पत्नी हमेशा इन्हीं अंडों को खरीदती है।"
    },
    {
      name: "Shivam",
      location: "Patna",
      rating: 5,
      comment: "आयशा फ्रेश के अंडे वास्तव में फ्रेश होते हैं। जर्दी का रंग देखकर ही पता चल जाता है कि ये कितने अच्छे हैं। बच्चों को भी बहुत पसंद आते हैं।"
    },
    {
      name: "Manish",
      location: "Patna",
      rating: 4.5,
      comment: "मैंने अपने रेस्टोरेंट में आयशा फ्रेश अंडे का इस्तेमाल शुरू किया है। ग्राहकों को भी फर्क पता चल गया है। क्वालिटी बहुत बढ़िया है!"
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        size={16}
        className={index < rating ? "text-yellow-400 fill-current" : "text-gray-300"}
      />
    ));
  };

  return (
    <section id="reviews" className="py-16 bg-gradient-to-br from-yellow-50 to-green-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            What Our <span className="text-green-600">Happy Customers</span> Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join thousands of satisfied families who have made Aaisha Fresh eggs their daily choice for premium nutrition.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {reviews.map((review, index) => (
            <div 
              key={index}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              {/* Customer Info */}
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-green-400 flex items-center justify-center mr-3">
                  <span className="text-white font-bold text-lg">{review.name.charAt(0)}</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{review.name}</h4>
                  <p className="text-sm text-gray-500">{review.location}</p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center mb-3">
                {renderStars(review.rating)}
              </div>

              {/* Comment */}
              <p className="text-gray-600 italic leading-relaxed">
                "{review.comment}"
              </p>
            </div>
          ))}
        </div>

        {/* Trust Stats */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-green-600 mb-2">4.9/5</div>
              <div className="text-gray-600">Average Rating</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-yellow-500 mb-2">1,200+</div>
              <div className="text-gray-600">Happy Reviews</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">98%</div>
              <div className="text-gray-600">Repeat Customers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600 mb-2">500+</div>
              <div className="text-gray-600">Families Served</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;