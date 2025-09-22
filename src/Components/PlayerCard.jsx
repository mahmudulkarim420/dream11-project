import React, { useState } from 'react';
import userIcon from '../assets/user 1.png';
import flagIcon from '../assets/Group.png';
import { toast } from 'react-toastify';

const PlayerCard = ({ player, availableBalance, setAvailableBalance,purchasedPlayers, setPurchasedPlayers }) => {
  const [selected, setSelected] = useState(false);
  return (
    <div className="card bg-white text-black  shadow-sm p-4">
      <figure>
        <img
          className="rounded-2xl w-full h-[300px] object-cover"
          src={player.player_image}
          alt="Shoes"
        />
      </figure>
      <div className="mt-4">
        <div className="flex">
          <img src={userIcon} alt="" />
          <h2 className="card-title ml-2">{player.player_name}</h2>
        </div>

        <div className="flex justify-between mt-4 border-b-1 pb-2 border-gray-400">
          <div className="flex items-center">
            <img src={flagIcon} alt="" />
            <span className="ml-2">{player.player_country}</span>
          </div>
          <button class="btn btn-outline">{player.player_role}</button>
        </div>

        <div className="flex justify-between items-center font-bold">
          <span>Rating</span>
          <span>{player.rating}</span>
        </div>
        <div className="flex justify-between items-center mt-3">
          <span className="font-bold">{player.batting_style}</span>
          <span>{player.bowling_style}</span>
        </div>
        <div className="flex justify-between items-center mt-3">
          <span className="font-semibold">Price: ${player.price}</span>
          <button
            disabled={selected}
            onClick={() => {
              if (availableBalance < parseInt(player.price)) {
                toast('Not enough money');
                return;
              }
              if(purchasedPlayers.length === 6) {
                toast("Already selected 6 players!!")
                return
              }
              setSelected(true);
              setAvailableBalance(availableBalance - parseInt(player.price));
              setPurchasedPlayers([...purchasedPlayers,player])
              toast('Player Successfully purchased!!')
            }}
            className="btn btn-outline">
            {selected ? 'Selected' : 'Choose Player'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlayerCard;
