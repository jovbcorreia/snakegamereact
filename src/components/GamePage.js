import React, { useEffect, useState, useRef } from 'react';

const gridSize = 20; // Tamanho da grid
const initialSnake = [{ x: 2, y: 2 }]; // Posição inicial da snake
const initialDirection = { x: 1, y: 0 }; // Movimento inicial

function GamePage({ endGame }) {
  const [snake, setSnake] = useState(initialSnake);
  const [food, setFood] = useState(() => generateFood(initialSnake, gridSize)); // Corrigido aqui
  const [direction, setDirection] = useState(initialDirection);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);

  const gameBoardRef = useRef(null);

  useEffect(() => {
    const handleKeyPress = (e) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
        default:
          break;
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction]);

  useEffect(() => {
    if (isGameOver) return;
    const gameInterval = setInterval(() => {
      moveSnake();
    }, 200);

    return () => clearInterval(gameInterval);
  }, [snake, direction, food, score, isGameOver]);

  const moveSnake = () => {
    const newSnake = [...snake];
    const head = { x: newSnake[0].x + direction.x, y: newSnake[0].y + direction.y };

    // Verificar se a snake colide com as paredes ou com ela mesma
    if (checkCollision(head, newSnake)) {
      setIsGameOver(true);
      endGame(score);
      return;
    }

    newSnake.unshift(head);

    // Se a snake comer a comida
    if (head.x === food.x && head.y === food.y) {
      setFood(generateFood(newSnake, gridSize)); // Gerar nova comida
      setScore(score + 1);
    } else {
      newSnake.pop();
    }

    setSnake(newSnake);
  };

  const checkCollision = (head, snake) => {
    // Verificar se a snake bate na parede
    if (head.x < 0 || head.x >= gridSize || head.y < 0 || head.y >= gridSize) return true;

    // Verificar se a snake bate nela mesma
    for (let i = 1; i < snake.length; i++) {
      if (snake[i].x === head.x && snake[i].y === head.y) return true;
    }

    return false;
  };

  function generateFood(snake, gridSize) {
    let newFood;
    do {
      newFood = {
        x: Math.floor(Math.random() * gridSize),
        y: Math.floor(Math.random() * gridSize)
      };
    } while (snake.some(segment => segment.x === newFood.x && segment.y === newFood.y));
    return newFood;
  }

  return (
    <div>
      <h2>Score: {score}</h2>
      <div
        ref={gameBoardRef}
        className="game-board"
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${gridSize}, 20px)`,
          gridTemplateRows: `repeat(${gridSize}, 20px)`,
          border: '2px solid black',
          margin: '20px auto',
          position: 'relative',
        }}
      >
        {snake.map((segment, index) => (
          <div
            key={index}
            style={{
              gridColumnStart: segment.x + 1,
              gridRowStart: segment.y + 1,
              backgroundColor: 'green',
              width: '20px',
              height: '20px',
            }}
          />
        ))}
        <div
          style={{
            gridColumnStart: food.x + 1,
            gridRowStart: food.y + 1,
            backgroundColor: 'red',
            width: '20px',
            height: '20px',
          }}
        />
      </div>
    </div>
  );
}

export default GamePage;
