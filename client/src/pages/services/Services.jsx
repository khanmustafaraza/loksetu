import React from "react";
import { FaLaptopCode, FaUniversity, FaRegIdCard } from "react-icons/fa";

const Services = () => {
  const services = [
    { title: "CSC Services", description: "सरकारी और डिजिटल सेवाओं का आसान समाधान", icon: FaRegIdCard },
    { title: "Web Development", description: "React, Node.js और full-stack प्रोजेक्ट्स पर काम करें", icon: FaLaptopCode },
    { title: "Internships", description: "रीयल-वर्ल्ड प्रोजेक्ट अनुभव प्राप्त करें", icon: FaUniversity },
  ];

  return (
    <section className="bg-[#f3e0be] py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-[#cc0066] mb-12">Our Services / हमारी सेवाएँ</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div key={idx} className="p-8 text-center shadow rounded-xl transition hover:scale-105 hover:shadow-lg border-t-4 border-[#cc0066] bg-white">
                <div className="text-black text-4xl mb-4">
                  <Icon />
                </div>
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-gray-700">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
