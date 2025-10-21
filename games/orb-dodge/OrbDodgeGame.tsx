
import React from 'react';
import useOrbDodgeLogic from './useOrbDodgeLogic';
import { Player, Obstacle, Collectible } from './components';

interface OrbDodgeGameProps {
  onGameOver: (score: number) => void;
  isPaused: boolean;
}

const OrbDodgeGame: React.FC<OrbDodgeGameProps> = ({ onGameOver, isPaused }) => {
  const gameContainerRef = React.useRef<HTMLDivElement>(null);
  const {
    gameState,
    player,
    obstacles,
    collectibles,
    score,
    activePowerUp,
  } = useOrbDodgeLogic({ onGameOver, gameContainerRef, isPaused });

  const getPowerUpText = () => {
    if (!activePowerUp.type) return null;
    const text = activePowerUp.type === 'slow-time' ? 'SLOW TIME' : 'PHASE SHIFT';
    const durationPercent = (activePowerUp.timeLeft / activePowerUp.duration) * 100;
    return (
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-48 text-center">
        <p className="font-orbitron text-lg text-yellow-300 animate-pulse">{text}</p>
        <div className="h-2 bg-black/50 rounded-full mt-1 overflow-hidden">
          <div className="h-full bg-yellow-300 rounded-full" style={{ width: `${durationPercent}%` }}></div>
        </div>
      </div>
    );
  };

  return (
    <div
      ref={gameContainerRef}
      className="w-full h-full bg-gradient-to-b from-[#1d1145] to-[#4a00e0] overflow-hidden relative select-none focus:outline-none"
      tabIndex={0}
    >
      {/* Game State UI */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 font-orbitron text-white text-2xl" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
        Score: {score}
      </div>

      {gameState === 'idle' && (
        <div className="absolute inset-0 flex flex-col justify-center items-center z-10 text-white font-orbitron">
          <h2 className="text-5xl font-bold animate-pulse">Orb Dodge</h2>
          <p className="mt-4 text-xl">Swipe or Use Arrow Keys</p>
          <p className="text-lg">Tap to Start</p>
        </div>
      )}

      {/* Game Elements */}
      {gameState === 'playing' && (
        <>
          <Player position={player.position} isPhasing={activePowerUp.type === 'phase-shift'} />
          {obstacles.map(obs => <Obstacle key={obs.id} {...obs} />)}
          {collectibles.map(col => <Collectible key={col.id} {...col} />)}
        </>
      )}

      {/* Power-Up UI */}
      {getPowerUpText()}
    </div>
  );
};

export default OrbDodgeGame;
