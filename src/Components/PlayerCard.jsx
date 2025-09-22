import React, { useState } from 'react';
import userIcon from '../assets/user 1.png';
import flagIcon from '../assets/Group.png';
import { toast } from 'react-toastify';

const PlayerCard = ({ player, availableBalance, setAvailableBalance,purchasedPlayers, setPurchasedPlayers }) => {
  const [selected, setSelected] = useState(false);
  return (
    <div className="card bg-white text-black shadow-sm p-4 rounded-2xl w-full sm:w-[300px] md:w-[350px] lg:w-[400px] mx-auto">
  <figure>
    <img
      className="rounded-2xl w-full h-[220px] sm:h-[250px] md:h-[280px] lg:h-[300px] object-cover"
      src={player.player_image}
      alt={player.player_name}
    />
  </figure>
  <div className="mt-4">
    <div className="flex items-center">
      <img className="w-5 h-5" src={userIcon} alt="user" />
      <h2 className="card-title ml-2 text-sm sm:text-base md:text-lg">
        {player.player_name}
      </h2>
    </div>

    <div className="flex flex-col sm:flex-row justify-between mt-4 border-b pb-2 border-gray-400 gap-2">
      <div className="flex items-center">
        <img className="w-5 h-5" src={flagIcon} alt="flag" />
        <span className="ml-2 text-sm sm:text-base">{player.player_country}</span>
      </div>
      <button className="btn btn-outline text-xs sm:text-sm px-2 sm:px-4">
        {player.player_role}
      </button>
    </div>

    <div className="flex justify-between items-center font-bold text-sm sm:text-base mt-2">
      <span>Rating</span>
      <span>{player.rating}</span>
    </div>

    <div className="flex justify-between items-center mt-3 text-sm sm:text-base">
      <span className="font-bold">{player.batting_style}</span>
      <span>{player.bowling_style}</span>
    </div>

    <div className="flex flex-col sm:flex-row justify-between items-center mt-3 gap-3">
      <span className="font-semibold text-sm sm:text-base">
        Price: ${player.price}
      </span>
      <button
        disabled={selected}
        onClick={() => {
          if (availableBalance < parseInt(player.price)) {
            toast("Not enough money");
            return;
          }
          if (purchasedPlayers.length === 6) {
            toast("Already selected 6 players!!");
            return;
          }
          setSelected(true);
          setAvailableBalance(availableBalance - parseInt(player.price));
          setPurchasedPlayers([...purchasedPlayers, player]);
          toast("Player Successfully purchased!!");
        }}
        className="btn btn-outline text-xs sm:text-sm px-3 sm:px-5"
      >
        {selected ? "Selected" : "Choose Player"}
      </button>
    </div>
  </div>
</div>

  );
};

export default PlayerCard;
