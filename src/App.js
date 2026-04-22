import React, { useState } from 'react';
import MainPage from './components/MainPage';
import GamePage from './components/GamePage';
import GameOverPage from './components/GameOverPage.js';

function App() {
  const [currentPage, setCurrentPage] = useState('main'); // Pagina atual
  const [score, setScore] = useState(0); // Score final

  const startGame = () => {
    setCurrentPage('game');
  };

  const endGame = (finalScore) => {
    setScore(finalScore);
    setCurrentPage('gameover');
  };

  return (
    <div className="App">
      {currentPage === 'main' && <MainPage startGame={startGame} />}
      {currentPage === 'game' && <GamePage endGame={endGame} />}
      {currentPage === 'gameover' && <GameOverPage score={score} />}
    </div>
  );
}

export default App;
