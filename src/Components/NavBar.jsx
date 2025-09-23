import React, { useState } from "react";
import logo from "../assets/logo.png";
import currency from "../assets/currency.png";

const Navbar = ({ availableBalance }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="navbar max-w-[1200px] mx-auto px-4 py-2 flex justify-between items-center">
      
      <div className="flex-1">
        <a className="text-xl flex items-center">
          <img
            className="w-[45px] h-[45px] sm:w-[60px] sm:h-[60px]"
            src={logo}
            alt="Logo"
          />
        </a>
      </div>

     
      <div className="hidden md:flex items-center text-sm sm:text-base font-semibold">
        <div className="mr-4 text-gray-400 font-semibold">
          <a className="mr-4 hover:underline" href="#">
            Home
          </a>
          <a className="mr-4 hover:underline" href="#">
            Fixture
          </a>
          <a className="mr-4 hover:underline" href="#">
            Teams
          </a>
          <a className="mr-4 hover:underline" href="#">
            Schedules
          </a>
        </div>
        <span className="mr-1">{availableBalance}</span>
        <span className="mr-1">Coin</span>
        <img
          className="w-[18px] h-[18px] sm:w-[22px] sm:h-[22px]"
          src={currency}
          alt="Coin"
        />
      </div>

     
      <div className="md:hidden">
        <button onClick={() => setIsOpen(!isOpen)} className="focus:outline-none">
          
          <svg
            className="w-6 h-6 text-gray-700"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

     
      {isOpen && (
        <div className="absolute top-16 right-4 bg-white shadow-lg rounded-lg px-6 py-4 flex flex-col space-y-3 text-gray-600 font-semibold md:hidden z-50">
          <a className="hover:text-black" href="#">
            Home
          </a>
          <a className="hover:text-black" href="#">
            Fixture
          </a>
          <a className="hover:text-black" href="#">
            Teams
          </a>
          <a className="hover:text-black" href="#">
            Schedules
          </a>
          <div className="flex items-center justify-start pt-2 border-t">
            <span className="mr-1">{availableBalance}</span>
            <span className="mr-1">Coin</span>
            <img className="w-5 h-5" src={currency} alt="Coin" />
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
