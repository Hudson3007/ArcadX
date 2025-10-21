import React from 'react';
import usePastelPopLogic from './usePastelPopLogic';
import Block from './components/Block';

interface PastelPopGameProps {
  onGameOver: (score: number) => void;
  isPaused: boolean;
}

const PastelPopGame: React.FC<PastelPopGameProps> = ({ onGameOver, isPaused }) => {
  const { grid, score, handleBlockHover, popBlocks, selectedGroup } = usePastelPopLogic({ onGameOver, isPaused });

  const isSelected = (row: number, col: number) => {
    return selectedGroup.some(([r, c]) => r === row && c === col);
  };

  return (
    <div className="w-full h-full bg-light-bg dark:bg-dark-bg flex flex-col justify-center items-center p-4 transition-colors duration-300">
      <div className="text-center mb-6">
        <h1 className="font-orbitron text-4xl font-bold text-primary mb-2" style={{ filter: 'drop-shadow(0 0 8px rgba(244, 194, 244, 0.5))' }}>
            Pastel Pop
        </h1>
        <div className="text-2xl text-gray-800 dark:text-white font-bold bg-primary/10 dark:bg-primary/20 px-4 py-2 rounded-lg">
            Score: <span className="font-orbitron">{score}</span>
        </div>
      </div>
      <div 
        className="w-full max-w-sm md:max-w-md aspect-square p-2 bg-light-card/50 dark:bg-dark-card/50 rounded-lg shadow-lg grid grid-cols-8 gap-1"
        onMouseLeave={() => handleBlockHover(-1, -1)} // Clear selection when mouse leaves grid
      >
        {grid.map((row, r) => (
          row.map((block, c) => (
            block ? (
              <div
                key={block.id}
                onMouseEnter={() => handleBlockHover(r, c)}
                onClick={() => popBlocks(selectedGroup)}
              >
                <Block 
                  colorIndex={block.colorIndex}
                  onClick={() => {}} // Click is handled by the wrapper div
                  isSelected={isSelected(r, c)}
                />
              </div>
            ) : <div key={`${r}-${c}`} className="w-full h-full rounded-md" />
          ))
        ))}
      </div>
      <p className="text-gray-600 dark:text-gray-400 mt-8 text-sm text-center">
          Find groups of 3 or more and pop them!
      </p>
    </div>
  );
};

export default PastelPopGame;