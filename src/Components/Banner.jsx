import React from 'react';
import bannerImg from '../assets/banner-main.png';
import bgImg from '../assets/bg-shadow.png';
const Banner = () => {
  return (
<div 
  className="max-w-[1200px] mx-auto bg-cover bg-center h-screen rounded-xl flex flex-col items-center justify-center text-center text-white"
  style={{ backgroundImage: `url(${bgImg})` }}
>
  <div>
    <img src={bannerImg} alt="" className="mx-auto mb-6" />
    <h1 className="text-3xl font-bold mb-4">
      Assemble Your Ultimate Dream 11 Cricket Team
    </h1>
    <p className="mb-6 text-lg text-gray-400">Beyond Boundaries Beyond Limits</p>
    <button className="bg-[#E7FE29] text-black px-6 py-2 rounded-lg font-semibold hover:bg-[#aebc36] transition">
      Claim Free Credit
    </button>
  </div>
</div>

  );
};

export default Banner;