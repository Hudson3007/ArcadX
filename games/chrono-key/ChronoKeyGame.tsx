
import React, { useState, useEffect, useRef } from 'react';
import useChronoKeyLogic from './useChronoKeyLogic';

interface ChronoKeyGameProps {
  onGameOver: (score: number) => void;
  isPaused: boolean;
}

const ChronoKeyGame: React.FC<ChronoKeyGameProps> = ({ onGameOver, isPaused }) => {
  const gameContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [inputValue, setInputValue] = useState('');

  const {
    gameState,
    score,
    lives,
    words,
    handleCorrectWord,
    startGame,
  } = useChronoKeyLogic({ onGameOver, gameContainerRef, isPaused });
  
  useEffect(() => {
    // Auto-focus the input when the game starts or resumes
    if (gameState === 'playing' && !isPaused) {
      inputRef.current?.focus();
    }
  }, [gameState, isPaused]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const typedWord = inputValue.trim().toLowerCase();
      if (handleCorrectWord(typedWord)) {
        setInputValue('');
      }
    }
  };

  return (
    <div
      ref={gameContainerRef}
      className="w-full h-full bg-dark-bg relative select-none overflow-hidden font-mono"
      onClick={() => inputRef.current?.focus()}
      style={{
        backgroundImage: 'linear-gradient(rgba(174, 227, 245, 0.05) 1px, transparent 1px), linear-gradient(to right, rgba(174, 227, 245, 0.05) 1px, transparent 1px)',
        backgroundSize: '20px 20px'
      }}
    >
      {/* HUD */}
      <div className="absolute top-16 left-4 right-4 z-20 flex justify-center items-center gap-8 font-orbitron text-white text-lg">
        <div>Score: {score}</div>
        <div className="flex items-center gap-2">
          <span>Lives: </span>
          <div className="flex gap-1.5">
            <span className={`w-3 h-5 rounded-sm bg-red-500 transition-opacity ${lives >= 1 ? 'opacity-100' : 'opacity-25'}`} />
            <span className={`w-3 h-5 rounded-sm bg-red-500 transition-opacity ${lives >= 2 ? 'opacity-100' : 'opacity-25'}`} />
            <span className={`w-3 h-5 rounded-sm bg-red-500 transition-opacity ${lives >= 3 ? 'opacity-100' : 'opacity-25'}`} />
          </div>
        </div>
      </div>
      
      {gameState === 'idle' && (
        <div 
            className="absolute inset-0 flex flex-col justify-center items-center z-10 text-white font-orbitron animate-pulse cursor-pointer"
            onClick={startGame}
        >
          <h2 className="text-5xl font-bold text-shadow">Chrono Key</h2>
          <p className="mt-4 text-xl">Tap to Start</p>
        </div>
      )}
      
      {/* Falling Words */}
      {gameState === 'playing' && words.map(word => (
        <div
          key={word.id}
          className="absolute text-primary text-xl"
          style={{
            left: `${word.x}%`,
            top: `${word.y}px`,
            transform: 'translateX(-50%)',
            textShadow: '0 0 8px #F4C2F4'
          }}
        >
          {word.text}
        </div>
      ))}

      {/* Input Field */}
      {gameState === 'playing' && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-4/5 max-w-md">
            <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                className="w-full p-4 bg-black/50 border-2 border-secondary rounded-lg text-secondary text-2xl text-center font-mono placeholder:text-secondary/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/50"
                placeholder=">"
                autoCapitalize="off"
                autoComplete="off"
                autoCorrect="off"
                spellCheck="false"
            />
        </div>
      )}
    </div>
  );
};

export default ChronoKeyGame;
