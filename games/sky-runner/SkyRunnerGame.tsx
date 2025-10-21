
import React, { useRef } from 'react';
import useGameLogic from './useGameLogic';
import Player from './components/Player';
import Obstacle from './components/Obstacle';
import Background from './components/Background';
// FIX: Corrected import path from ../../../ to ../../
import { TrophyIcon } from '../../components/Icons';

interface SkyRunnerGameProps {
  onGameOver: (score: number) => void;
  isPaused: boolean;
}

const SkyRunnerGame: React.FC<SkyRunnerGameProps> = ({ onGameOver, isPaused }) => {
  // Fix: Corrected the TypeScript type for the game container's ref from `HTMLDivDivElement` to the valid `HTMLDivElement`.
  const gameContainerRef = useRef<HTMLDivElement>(null);
  const { player, obstacles, score, highScore, isGameRunning, isInitialState } = useGameLogic({
    onGameOver,
    gameContainerRef,
    isPaused,
  });

  return (
    <div 
      ref={gameContainerRef} 
      className="w-full h-full overflow-hidden relative bg-[#0c0a1f] focus:outline-none" 
      tabIndex={0}
    >
      <Background isGameRunning={isGameRunning} />
      
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-6 font-orbitron text-white text-2xl" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
        <div>Score: {score}</div>
        <div className="flex items-center gap-2 text-yellow-300">
            <TrophyIcon className="w-6 h-6" />
            {highScore}
        </div>
      </div>
      
      {isInitialState && (
        <div className="absolute inset-0 flex flex-col justify-center items-center z-10 text-white font-orbitron">
          <h2 className="text-5xl font-bold animate-pulse">Sky Runner</h2>
          <p className="mt-4 text-xl">Click or Press Space to Start</p>
        </div>
      )}

      <div className="absolute bottom-0 left-0 w-full h-1/4">
        <Player position={player.position} isJumping={player.isJumping} />
        {obstacles.map(obstacle => (
          <Obstacle key={obstacle.id} position={obstacle.position} size={obstacle.size} />
        ))}
      </div>
    </div>
  );
};

export default SkyRunnerGame;
