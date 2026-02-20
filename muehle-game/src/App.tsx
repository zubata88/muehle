import React, { useState } from 'react';
import './App.css';
import Game from './components/Game';
import { Player } from './constants';

function App() {
  const [wins, setWins] = useState({ [Player.WHITE]: 0, [Player.BLACK]: 0 });

  const handleWin = (winner: Player) => {
    setWins(prevWins => ({
      ...prevWins,
      [winner]: prevWins[winner] + 1
    }));
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Mills Game (Mühle)</h1>
      </header>
      <main>
        <Game wins={wins} onWin={handleWin} />
      </main>
    </div>
  );
}

export default App;
