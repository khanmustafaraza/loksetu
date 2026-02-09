import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#f3e0be] py-12 border-t border-[#cc0066]">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        
        {/* Logo + About */}
        <div>
          <h2 className="text-2xl font-bold text-[#cc0066] mb-4">LOKSETU</h2>
          <p className="text-gray-800">
            डिजिटल और सरकारी सेवाओं तक आसान पहुँच।  
            CSC सेवा, इंटर्नशिप और एडुकेशन सपोर्ट।
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-xl font-semibold text-[#cc0066] mb-4">Quick Links / जल्दी लिंक</h3>
          <ul className="space-y-2 text-gray-800">
            <li>
              <Link to="/" className="hover:text-[#cc0066] transition">Home</Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-[#cc0066] transition">Services</Link>
            </li>
            <li>
              <Link to="/internships" className="hover:text-[#cc0066] transition">Internships</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-[#cc0066] transition">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold text-[#cc0066] mb-4">Contact / संपर्क करें</h3>
          <p className="text-gray-800 mb-2">Email: support@loksetu.com</p>
          <p className="text-gray-800 mb-2">Phone: +91 98765 43210</p>
          <p className="text-gray-800">Address: 123, Digital Lane, India</p>
        </div>
      </div>

      <div className="mt-10 border-t border-[#cc0066] pt-6 text-center text-gray-700 text-sm">
        &copy; 2026 LOKSETU. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
