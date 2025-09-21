import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "Why are your egg yolks naturally yellowish?",
      answer: "Our hens are fed a balanced herbal diet rich in natural carotenoids, which gives the yolks their beautiful golden-yellow color. This indicates higher nutritional value compared to pale yolks."
    },
    {
      question: "How long do Aaisha Fresh eggs stay fresh?",
      answer: "Our eggs stay fresh for up to 3-4 weeks when stored properly in the refrigerator. However, for optimal taste and nutrition, we recommend consuming them within 1-2 weeks of purchase."
    },
    {
      question: "What makes your eggs different from store-bought eggs?",
      answer: "Our eggs are collected fresh daily, come from hens fed premium herbal diets, and reach you within 24 hours of collection. Store-bought eggs can be weeks old by the time you purchase them."
    },
    {
      question: "Do you offer home delivery?",
      answer: "Yes! We provide fresh daily delivery within our service area. You can also subscribe for regular deliveries to ensure you never run out of fresh eggs."
    },
    {
      question: "Are your farming practices sustainable?",
      answer: "Absolutely! We follow eco-friendly farming practices, ensure proper animal welfare, use renewable energy where possible, and maintain sustainable feed sourcing for our hens."
    },
    {
      question: "Can I visit your farm?",
      answer: "We offer guided farm tours by appointment! It's a great way to see our operations firsthand and meet our happy hens. Contact us to schedule your visit."
    },
    {
      question: "Do you offer bulk orders for restaurants or businesses?",
      answer: "Yes, we provide wholesale pricing for restaurants, bakeries, and other businesses. Contact us for custom pricing based on your volume requirements."
    },
    {
      question: "What if I'm not satisfied with my order?",
      answer: "We offer a 100% satisfaction guarantee! If you're not completely happy with your eggs, contact us within 24 hours and we'll make it right with a full refund or replacement."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 bg-gradient-to-br from-green-50 to-yellow-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked <span className="text-green-600">Questions</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Got questions about our eggs? We've got answers! Find everything you need to know about Aaisha Fresh eggs.
          </p>
        </div>

        {/* FAQ List */}
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-gray-900 pr-8">
                    {faq.question}
                  </h3>
                  <div className="flex-shrink-0">
                    {openIndex === index ? (
                      <ChevronUp className="text-green-600" size={24} />
                    ) : (
                      <ChevronDown className="text-gray-400" size={24} />
                    )}
                  </div>
                </button>
                
                {openIndex === index && (
                  <div className="px-8 pb-6">
                    <div className="border-t pt-6">
                      <p className="text-gray-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-12">
          <div className="bg-white p-8 rounded-2xl shadow-lg inline-block">
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Still Have Questions?
            </h3>
            <p className="text-gray-600 mb-6">
              We're here to help! Reach out to us for any additional information.
            </p>
            <button className="bg-gradient-to-r from-green-500 to-yellow-500 text-white px-6 py-3 rounded-full font-semibold hover:from-green-600 hover:to-yellow-600 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
              Contact Us Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;