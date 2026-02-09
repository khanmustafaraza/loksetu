import React from "react";
import { FaFileAlt, FaCheckCircle, FaSms } from "react-icons/fa";

const HowItWorks = () => {
  const steps = [
    { icon: FaFileAlt, title: "फॉर्म सबमिट करें", desc: "डिजिटल फॉर्म भरें या वॉइस असिस्टेंट के जरिए आवेदन करें।" },
    { icon: FaCheckCircle, title: "Approval प्रक्रिया", desc: "एडमिन द्वारा आपकी रिक्वेस्ट को अनुमोदित किया जाएगा।" },
    { icon: FaSms, title: "रियल-टाइम अपडेट", desc: "एसएमएस, व्हाट्सएप या ईमेल से सूचनाएँ प्राप्त करें।" },
  ];

  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-[#cc0066] mb-12">How It Works / प्रक्रिया</h2>
        <div className="grid md:grid-cols-3 gap-10">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={idx} className="p-8 shadow rounded-xl hover:shadow-lg transition bg-gradient-to-tr from-[#f3e0be] to-white">
                <div className="text-black text-4xl mb-4">
                  <Icon />
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-700">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
