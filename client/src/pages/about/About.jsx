import React from "react";
import { FaLightbulb, FaUsers, FaGlobe } from "react-icons/fa";

const About = () => {
  const values = [
    { icon: FaLightbulb, title: "Our Vision / हमारा दृष्टिकोण", desc: "हर नागरिक को डिजिटल सेवाओं तक आसानी से पहुँचाना।" },
    { icon: FaUsers, title: "Our Mission / हमारा मिशन", desc: "CSC सेवाओं, इंटर्नशिप और शिक्षा समर्थन को प्रभावी ढंग से प्रदान करना।" },
    { icon: FaGlobe, title: "Global Approach / वैश्विक दृष्टिकोण", desc: "तकनीक और नवाचार के माध्यम से seamless अनुभव प्रदान करना।" },
  ];

  return (
    <section className="bg-[#f3e0be] py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-[#cc0066] mb-12">About Us / हमारे बारे में</h2>
        <div className="grid md:grid-cols-3 gap-10">
          {values.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="p-8 shadow rounded-xl hover:shadow-lg transition bg-white">
                <div className="text-black text-4xl mb-4">
                  <Icon />
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-700">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
