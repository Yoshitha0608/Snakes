import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: 0 };
const GAME_SPEED = 60;

type Point = { x: number; y: number };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 15, y: 10 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isStarted, setIsStarted] = useState(false);
  
  const directionRef = useRef(direction);
  directionRef.current = direction;

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setIsStarted(false);
    setFood(generateFood(INITIAL_SNAKE));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
        e.preventDefault();
      }

      if (gameOver) {
        if (e.key === 'Enter' || e.key === ' ') resetGame();
        return;
      }

      const currentDir = directionRef.current;
      
      if (!isStarted && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "w", "a", "s", "d"].includes(e.key)) {
        setIsStarted(true);
      }

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (currentDir.y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (currentDir.y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (currentDir.x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (currentDir.x !== -1) setDirection({ x: 1, y: 0 });
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver, isStarted]);

  useEffect(() => {
    if (!isStarted || gameOver) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y
        };

        if (
          newHead.x < 0 || 
          newHead.x >= GRID_SIZE || 
          newHead.y < 0 || 
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => {
            const newScore = s + 10;
            if (newScore > highScore) setHighScore(newScore);
            return newScore;
          });
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const gameLoop = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(gameLoop);
  }, [isStarted, gameOver, food, highScore, generateFood]);

  return (
    <div className="flex flex-col items-center w-full max-w-md">
      <div className="flex justify-between w-full px-2 mb-4 font-pixel text-[10px] md:text-xs">
        <div className="flex flex-col items-start text-cyan-400">
          <span>MEM_ALLOC:</span>
          <span className="text-fuchsia-500">{score.toString().padStart(4, '0')}</span>
        </div>
        <div className="flex flex-col items-end text-cyan-400">
          <span>PEAK_MEM:</span>
          <span className="text-fuchsia-500">{highScore.toString().padStart(4, '0')}</span>
        </div>
      </div>

      <div className="relative border-4 border-cyan-500 bg-black p-1">
        <div 
          className="bg-black relative overflow-hidden"
          style={{ 
            width: `${GRID_SIZE * 15}px`, 
            height: `${GRID_SIZE * 15}px`,
            backgroundImage: 'linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)',
            backgroundSize: '15px 15px'
          }}
        >
          {!isStarted && !gameOver && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-10">
              <p className="text-fuchsia-500 font-pixel text-[10px] md:text-xs text-center animate-pulse leading-loose">
                AWAITING<br/>INPUT_STREAM
              </p>
            </div>
          )}

          {gameOver && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 z-10">
              <h2 className="text-fuchsia-500 font-pixel text-sm md:text-lg mb-4 text-center glitch-text" data-text="FATAL_ERR">FATAL_ERR</h2>
              <p className="text-cyan-400 font-terminal text-2xl mb-6">DUMP: {score}</p>
              <button 
                onClick={resetGame}
                className="px-4 py-2 bg-black border-2 border-cyan-500 text-cyan-500 hover:bg-cyan-500 hover:text-black transition-none font-pixel text-[10px] md:text-xs uppercase"
              >
                REBOOT
              </button>
            </div>
          )}

          {/* Food */}
          <div 
            className="absolute bg-fuchsia-500"
            style={{
              width: '15px',
              height: '15px',
              left: `${food.x * 15}px`,
              top: `${food.y * 15}px`,
            }}
          />

          {/* Snake */}
          {snake.map((segment, index) => {
            const isHead = index === 0;
            return (
              <div 
                key={`${segment.x}-${segment.y}-${index}`}
                className={`absolute ${isHead ? 'bg-cyan-300 z-10' : 'bg-cyan-500'}`}
                style={{
                  width: '15px',
                  height: '15px',
                  left: `${segment.x * 15}px`,
                  top: `${segment.y * 15}px`,
                }}
              />
            );
          })}
        </div>
      </div>
      
      <div className="text-fuchsia-500 font-terminal text-xl mt-4 uppercase animate-pulse">
        [ W A S D ] // [ ARROWS ]
      </div>
    </div>
  );
}
