import React from 'react';
import logo from '../assets/logo.png';
import currency from '../assets/Currency.png'
const NavBar = ({availableBalance}) => {
  return (
      <div className="navbar max-w-[1200px] mx-auto px-4 py-2 flex justify-between items-center">
  {/* Logo */}
  <div className="flex-1">
    <a className="text-xl flex items-center">
      <img
        className="w-[45px] h-[45px] sm:w-[60px] sm:h-[60px]"
        src={logo}
        alt="Logo"
      />
    </a>
  </div>

  {/* Balance */}
  <div className="flex items-center text-sm sm:text-base font-semibold">
    <span className="mr-1">{availableBalance}</span>
    <span className="mr-1">Coin</span>
    <img className="w-[18px] h-[18px] sm:w-[22px] sm:h-[22px]" src={currency} alt="Coin" />
  </div>
</div>

  );
};

export default NavBar;