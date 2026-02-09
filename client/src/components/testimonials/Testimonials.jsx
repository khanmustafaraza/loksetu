import React from "react";
import { FaQuoteLeft } from "react-icons/fa";

const Testimonials = () => {
  const reviews = [
    { name: "Anita Sharma", role: "Student / छात्रा", message: "LOKSETU ने मेरी CSC प्रक्रिया बहुत आसान बना दी!" },
    { name: "Ravi Kumar", role: "Intern / इंटर्न", message: "इंटर्नशिप और वेब डेवलपमेंट के लिए शानदार प्लेटफ़ॉर्म।" },
    { name: "Sunita Joshi", role: "Citizen / नागरिक", message: "मैं तुरंत अपडेट प्राप्त करता हूँ। बहुत मददगार!" },
  ];

  return (
    <section className="bg-[#f3e0be] py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-[#cc0066] mb-12">Testimonials / प्रशंसापत्र</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div key={idx} className="p-8 shadow rounded-xl hover:shadow-lg transition bg-white">
              <FaQuoteLeft className="text-black text-3xl mb-4 mx-auto" />
              <p className="text-gray-700 mb-4">"{review.message}"</p>
              <h3 className="font-semibold text-gray-900">{review.name}</h3>
              <p className="text-gray-500 text-sm">{review.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
