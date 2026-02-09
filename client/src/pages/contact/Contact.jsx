import React from "react";

const Contact = () => {
  return (
    <section className="bg-white py-20">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-[#cc0066] mb-8">Contact Us / संपर्क करें</h2>
        <p className="text-gray-700 mb-12">संदेश भेजें और हम जल्दी जवाब देंगे।</p>
        <form className="bg-gradient-to-tr from-[#f3e0be] to-white p-8 shadow rounded-xl space-y-6">
          <input type="text" placeholder="आपका नाम" className="w-full p-3 border border-gray-300 rounded" />
          <input type="email" placeholder="आपका ईमेल" className="w-full p-3 border border-gray-300 rounded" />
          <textarea placeholder="संदेश लिखें" className="w-full p-3 border border-gray-300 rounded" rows={5}></textarea>
          <button className="bg-gradient-to-r from-[#cc0066] to-[#f3e0be] text-white px-6 py-3 rounded-lg hover:from-[#f3e0be] hover:to-[#cc0066] transition font-medium w-full">
            संदेश भेजें
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
