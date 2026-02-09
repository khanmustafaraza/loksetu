import React from "react";
import Footer from "../../components/footer/Footer";
import Hero from "../../components/hero/Hero";
import HowItWorks from "../../components/howitworks/HowItWorks";
import Testimonials from "../../components/testimonials/Testimonials";

const Home = () => {
  return (
    <div>
      <Hero />

      {/* Services Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">
            Our Services
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition">
              <h3 className="text-xl font-bold mb-2">CSC Services</h3>
              <p className="text-gray-600">
                Government & digital services at your fingertips for every citizen.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition">
              <h3 className="text-xl font-bold mb-2">Web Development & Internships</h3>
              <p className="text-gray-600">
                Learn, work, and grow with real-world web projects and structured internships.
              </p>
            </div>
          </div>
        </div>
      </section>
      <HowItWorks/>

      {/* CTA */}
      <section className="bg-blue-600 py-20 text-center text-white">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
        <p className="mb-8 text-blue-100 text-lg md:text-xl">
          Join LOKSETU today and access digital services and learning opportunities in one platform.
        </p>
        <a href="/contact" className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition">
          Contact Us
        </a>
      </section>

      <Testimonials/>
      <Footer/>
    </div>
  );
};

export default Home;
