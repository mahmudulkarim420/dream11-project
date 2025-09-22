import React from 'react';
import deleteIcon from '../assets/Vector.png';
const SelectedCard = ({players, removePlayer}) => {
  const handleRemove = () => {
    removePlayer(players)
  }
  return (
      <div  className='flex justify-between items-center bg-white p-3 mt-5 rounded-xl text-black'>
        <div className='flex items-center'>
          <img className='w-[80px] h-[80px] rounded-xl object-fill' src={players.player_image} alt="" />
          <div className='ml-3'>
            <h1>{players.player_name}</h1>
            <p className='text-[12px] mt-2 text-gray-400'>{players.player_role}</p>
          </div>
        </div>
        <div onClick={handleRemove}>
          <img src={deleteIcon} alt="" />
        </div>
      </div>
  );
};

export default SelectedCard;