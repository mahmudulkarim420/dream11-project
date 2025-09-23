import { Suspense, useState } from 'react';
import './App.css';
import AvailablePlayers from './Components/AvailablePlayers';
import NavBar from './Components/NavBar';
import SelectedPlayers from './Components/SelectedPlayers';
import { ToastContainer } from 'react-toastify';
import Banner from './Components/Banner';
import Footer from './Components/Footer';

const playersPromise = async () => {
  const res = await fetch('/players.json');
  return res.json();
};
const players = playersPromise();
function App() {
  const [toggle, setToggle] = useState(true);
  const [availableBalance, setAvailableBalance] = useState(6000000);
  const [purchasedPlayers, setPurchasedPlayers] = useState([]);
  const removePlayer = (p) => {
  const filterData = purchasedPlayers.filter(ply => ply.id !== p.id)
  console.log(filterData)
  setPurchasedPlayers(filterData)
  setAvailableBalance(availableBalance + parseInt(p.price))
  }
  
  return (
    <>
      <NavBar availableBalance={availableBalance}></NavBar>
      <Banner></Banner>
      <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row justify-between items-center mb-4 gap-4 sm:gap-0 px-4 mt-5">
  {/* Title */}
  <h1 className="font-bold text-lg sm:text-xl text-center sm:text-left">
    {toggle === true
      ? "Available Players"
      : `Selected Player (${purchasedPlayers.length}/6)`}
  </h1>

  
  <div className="flex">
    <button
      onClick={() => setToggle(true)}
      className={`px-4 py-2 border border-r-0 border-gray-400 rounded-l-xl text-sm sm:text-base font-bold ${
        toggle === true ? "bg-[#E7FE29]" : "bg-white"
      } text-black`}
    >
      Available
    </button>
    <button
      onClick={() => setToggle(false)}
      className={`px-4 py-2 border border-l-0 border-gray-400 rounded-r-xl text-sm sm:text-base ${
        toggle === false ? "bg-[#E7FE29] text-black font-bold" : "bg-white text-black font-light"
      }`}
    >
      Selected <span>({purchasedPlayers.length})</span>
    </button>
  </div>
</div>

      {toggle === true ? (
        <Suspense
          fallback={
            <div className="flex items-center justify-center min-h-screen">
              <span className="loading loading-spinner text-info"></span>
            </div>
          }
        >
          <AvailablePlayers players={players} availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} purchasedPlayers={purchasedPlayers} setPurchasedPlayers={setPurchasedPlayers}></AvailablePlayers>
        </Suspense>
      ) : (
        <SelectedPlayers purchasedPlayers={purchasedPlayers} removePlayer={removePlayer}></SelectedPlayers>
      )};
      <Footer></Footer>
      <ToastContainer></ToastContainer>
    </>
  );
}

export default App;
