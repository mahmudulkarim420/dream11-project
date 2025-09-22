import React, { use } from 'react';
import PlayerCard from './PlayerCard';
const AvailablePlayers = ({ players, availableBalance, setAvailableBalance,purchasedPlayers, setPurchasedPlayers }) => {
  const playersData = use(players);
 
  return (
    <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">

    {
      playersData.map(player => <PlayerCard player={player} availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} purchasedPlayers={purchasedPlayers} setPurchasedPlayers={setPurchasedPlayers}></PlayerCard>)
    }

    </div>
  );
};

export default AvailablePlayers;
