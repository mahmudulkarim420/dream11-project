import React from "react";
import logo from "../assets/logo.png"; // cricket logo (replace with your logo)

const Footer = () => {
  return (
    <div className="bg-[#0A0E2C] text-white mt-40">
     
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="bg-gradient-to-r from-pink-100 via-yellow-50 to-blue-100 rounded-xl shadow-lg py-20 text-center -translate-y-16">
          <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-black">
            Subscribe to our Newsletter
          </h2>
          <p className="mb-6 text-gray-400">
            Get the latest updates and news right in your inbox!
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full sm:w-[300px] px-4 py-2 rounded-lg border text-gray-500 border-gray-300 focus:outline-none"
            />
            <button className="bg-gradient-to-r from-pink-400 to-yellow-400 text-black font-semibold px-6 py-2 rounded-lg hover:opacity-90 transition">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      
      <footer className="max-w-[1200px] mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-sm pt-10 pb-6 border-t border-gray-700">
        {/* Logo */}
        <div className="flex flex-col items-center md:items-start">
          <img src={logo} alt="Logo" className="w-24 h-24 mb-3" />
        </div>

       
        <div>
          <h3 className="font-bold mb-2">About Us</h3>
          <p className="text-gray-400">
            We are a passionate team dedicated to providing the best services to
            our customers.
          </p>
        </div>

        
        <div>
          <h3 className="font-bold mb-2">Quick Links</h3>
          <ul className="space-y-1 text-gray-400">
            <li>
              <a href="#" className="hover:text-white">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Services
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                About
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white">
                Contact
              </a>
            </li>
          </ul>
        </div>

        
        <div>
          <h3 className="font-bold mb-2">Subscribe</h3>
          <p className="text-gray-400 mb-3">
            Subscribe to our newsletter for the latest updates.
          </p>
          <div className="flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-white px-3 py-2 rounded-l-lg border border-gray-600 focus:outline-none text-black"
            />
            <button className="bg-gradient-to-r from-pink-400 to-yellow-400 text-black font-semibold px-4 py-2 rounded-r-lg hover:opacity-90 transition">
              Subscribe
            </button>
          </div>
        </div>
      </footer>

     
      <div className="text-center text-gray-500 text-xs border-t border-gray-800 py-4">
        ©2024 Your Company All Rights Reserved.
      </div>
    </div>
  );
};

export default Footer;
