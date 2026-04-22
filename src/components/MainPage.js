import React from 'react';

function MainPage({ startGame }) {
  return (
    <div className="main-page" style={{
      backgroundColor: 'black', 
      color: 'lime', 
      textAlign: 'center', 
      padding: '50px 20px', 
      borderRadius: '10px',
    }}>
      <h1 style={{ fontSize: '3em', textShadow: '2px 2px 5px rgba(0, 255, 0, 0.5)' }}>Snake Game</h1>
      <button 
        onClick={startGame} 
        style={{
          backgroundColor: 'lime', 
          color: 'black', 
          padding: '10px 20px', 
          fontSize: '1.5em',
          border: 'none', 
          borderRadius: '5px',
          cursor: 'pointer',
          transition: '0.3s',
        }} 
        onMouseOver={(e) => e.target.style.backgroundColor = 'darkgreen'}
        onMouseOut={(e) => e.target.style.backgroundColor = 'lime'}
      >
        Start
      </button>
    </div>
  );
}

export default MainPage;
