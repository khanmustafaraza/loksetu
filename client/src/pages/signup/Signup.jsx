import React, { useState } from "react";
import { Link } from "react-router-dom";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();
    // TODO: Connect with backend API
    alert(`Signup attempted with Name: ${name}, Email: ${email}`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f3e0be]">
      <div className="bg-white p-10 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-[#cc0066] mb-6">
          Sign Up / साइन अप
        </h2>
        <form onSubmit={handleSignup} className="space-y-5">
          <input
            type="text"
            placeholder="पूरा नाम / Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#cc0066]"
            required
          />
          <input
            type="email"
            placeholder="ईमेल / Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#cc0066]"
            required
          />
          <input
            type="password"
            placeholder="पासवर्ड / Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#cc0066]"
            required
          />
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-[#cc0066] to-[#f3e0be] text-white px-4 py-3 rounded-lg hover:from-[#f3e0be] hover:to-[#cc0066] transition font-medium"
          >
            साइन अप / Sign Up
          </button>
        </form>
        <p className="mt-4 text-center text-gray-700">
          पहले से अकाउंट है?{" "}
          <Link to="/login" className="text-[#cc0066] font-semibold hover:underline">
            लॉगिन करें
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
