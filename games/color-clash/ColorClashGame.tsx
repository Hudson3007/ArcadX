import React from 'react';
import useColorClashLogic, { NEON_COLORS } from './useColorClashLogic';

interface ColorClashGameProps {
  onGameOver: (score: number) => void;
  isPaused: boolean;
}

const ColorClashGame: React.FC<ColorClashGameProps> = ({ onGameOver, isPaused }) => {
  const {
    gameState,
    score,
    baseColorIndex,
    spinnerColorIndex,
    rotation,
    handleTap,
  } = useColorClashLogic({ onGameOver, isPaused });

  const baseColor = NEON_COLORS[baseColorIndex];
  const spinnerColor = NEON_COLORS[spinnerColorIndex];

  return (
    <div
      className="w-full h-full bg-dark-bg flex flex-col justify-center items-center p-4 overflow-hidden select-none"
      onClick={handleTap}
      role="button"
      tabIndex={0}
      aria-label="Game Area"
    >
      <style>{`
        @keyframes background-pulse {
          0%, 100% { background-color: #1a1e33; }
          50% { background-color: #2B3044; }
        }
        .pulsing-bg {
          animation: background-pulse 4s ease-in-out infinite;
        }
      `}</style>

      {/* Score */}
      <div className="absolute top-8 text-center z-10">
        <p className="font-orbitron text-white text-5xl text-shadow" style={{ filter: `drop-shadow(0 0 10px white)` }}>
          {score}
        </p>
      </div>

      {/* Game Area */}
      <div className="relative flex justify-center items-center w-80 h-80 md:w-96 md:h-96">
        {gameState === 'idle' && (
          <div className="absolute inset-0 z-20 flex justify-center items-center">
            <div className="text-center font-orbitron text-white animate-pulse">
              <h2 className="text-4xl font-bold">Color Clash</h2>
              <p className="text-xl mt-2">Tap to Start</p>
            </div>
          </div>
        )}

        {/* Base Color Ring */}
        <div
          className="absolute w-full h-full rounded-full transition-colors duration-300"
          style={{
            border: `12px solid ${baseColor}`,
            boxShadow: `0 0 20px ${baseColor}, inset 0 0 20px ${baseColor}`,
          }}
        />

        {/* Spinner */}
        <div
          className="absolute w-full h-full"
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          <div
            className="absolute top-[-15px] left-1/2 -ml-[25px] w-[50px] h-[50px] rounded-full transition-colors duration-100"
            style={{
              background: spinnerColor,
              boxShadow: `0 0 15px ${spinnerColor}`,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default ColorClashGame;