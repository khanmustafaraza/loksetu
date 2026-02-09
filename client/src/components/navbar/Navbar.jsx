import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        <Link to="/" className="text-2xl font-bold text-[#cc0066]">
          LOKSETU
        </Link>

        <div className="hidden md:flex items-center gap-8 text-gray-900 font-medium">
          <Link to="/" className="hover:text-[#cc0066] transition">Home</Link>
          <Link to="/services" className="hover:text-[#cc0066] transition">Services</Link>
          <Link to="/internships" className="hover:text-[#cc0066] transition">Internships</Link>
          <Link to="/contact" className="hover:text-[#cc0066] transition">Contact</Link>
        </div>

        <div className="hidden md:flex">
          <Link
            to="/signup"
            className="bg-gradient-to-r from-[#cc0066] to-[#f3e0be] text-white px-4 py-2 rounded hover:from-[#f3e0be] hover:to-[#cc0066] transition font-medium"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
