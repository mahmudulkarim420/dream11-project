import React from 'react';
import logo from '../assets/logo.png';
import currency from '../assets/Currency.png'
const NavBar = ({availableBalance}) => {
  return (
      <div class="navbar max-w-[1200px] mx-auto">
        <div class="flex-1">
          <a class="text-xl">
            <img className='w-[60px] h-[60px]' src={logo} alt="" />
          </a>
        </div>
        <div class="flex items-center">
        <span className='mr-1'>{availableBalance}</span>
        <span className='mr-1'>Coin</span>
        <img src={currency} alt=""/>
        </div>
      </div>
  );
};

export default NavBar;