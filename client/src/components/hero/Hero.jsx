import React from "react";
// import heroImg from "../assets/hero-banner.png";

const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-[#cc0066] to-[#f3e0be] py-20">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-5xl font-bold text-white mb-6">
            LOKSETU – Your Digital Bridge / डिजिटल ब्रिज
          </h1>
          <p className="text-white mb-8">
            सरकारी और डिजिटल सेवाओं तक आसानी से पहुँचें – सभी एक ही प्लेटफ़ॉर्म पर।
          </p>
          <div className="flex gap-4 justify-center md:justify-start">
            <a
              href="/services"
              className="bg-gradient-to-r from-[#cc0066] to-[#f3e0be] text-white px-6 py-3 rounded-lg hover:from-[#f3e0be] hover:to-[#cc0066] transition font-medium"
            >
              सेवाएँ देखें
            </a>
            <a
              href="/contact"
              className="border-2 border-white text-white px-6 py-3 rounded-lg hover:bg-gradient-to-r hover:from-[#cc0066] hover:to-[#f3e0be] hover:text-white transition font-medium"
            >
              संपर्क करें
            </a>
          </div>
        </div>

        <div className="flex-1 flex justify-center md:justify-end">
          <img src="hero.png" alt="Digital Services Banner" className="w-full max-w-lg" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
