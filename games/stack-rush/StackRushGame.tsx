
import React from 'react';
import useStackRushLogic from './useStackRushLogic';

interface StackRushGameProps {
  onGameOver: (score: number) => void;
  isPaused: boolean;
}

const Block: React.FC<{ x: number; y: number; width: number; height: number; color: string }> = React.memo(({ x, y, width, height, color }) => (
  <div
    className="absolute rounded-sm"
    style={{
      left: `${x}px`,
      bottom: `${y}px`,
      width: `${width}px`,
      height: `${height}px`,
      background: color,
      boxShadow: `0 0 12px ${color}, inset 0 0 5px rgba(255,255,255,0.3)`,
      border: '1px solid rgba(255,255,255,0.5)',
    }}
  />
));

const StackRushGame: React.FC<StackRushGameProps> = ({ onGameOver, isPaused }) => {
  const {
    stack,
    currentBlock,
    gameState,
    score,
    cameraY,
    handleTap,
  } = useStackRushLogic({ onGameOver, isPaused });

  return (
    <div
      className="w-full h-full bg-dark-bg overflow-hidden relative select-none"
      onClick={handleTap}
      role="button"
      tabIndex={0}
      aria-label="Game area"
    >
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 font-orbitron text-white text-3xl" style={{ textShadow: '2px 2px 6px rgba(0,0,0,0.7)' }}>
        Score: {score}
      </div>

      {gameState === 'idle' && (
        <div className="absolute inset-0 flex flex-col justify-center items-center z-10 text-white font-orbitron">
          <h2 className="text-5xl font-bold animate-pulse text-shadow">Stack Rush</h2>
          <p className="mt-4 text-xl">Tap to Start</p>
        </div>
      )}
      
      <div
        className="absolute inset-0 transition-transform duration-300 ease-out"
        style={{ transform: `translateY(${cameraY}px)` }}
      >
        {stack.map((block) => (
          <Block key={block.y} {...block} />
        ))}
        {gameState === 'playing' && currentBlock && (
          <Block {...currentBlock} />
        )}
      </div>
    </div>
  );
};

export default StackRushGame;
