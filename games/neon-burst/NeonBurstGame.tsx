
import React from 'react';
import useNeonBurstLogic from './useNeonBurstLogic';

interface NeonBurstGameProps {
  onGameOver: (score: number) => void;
  isPaused: boolean;
}

const NeonBurstGame: React.FC<NeonBurstGameProps> = ({ onGameOver, isPaused }) => {
  const gameContainerRef = React.useRef<HTMLDivElement>(null);
  const {
    gameState,
    score,
    combo,
    lives,
    targets,
    handleTargetTap,
    handleBgTap,
    startGame,
  } = useNeonBurstLogic({ onGameOver, gameContainerRef, isPaused });

  return (
    <div
      ref={gameContainerRef}
      className="w-full h-full bg-black relative select-none overflow-hidden"
      onClick={gameState === 'playing' ? handleBgTap : startGame}
      role="button"
      tabIndex={0}
      aria-label="Game Area"
    >
      <style>{`
        @keyframes fade-in-out {
          0% { opacity: 0; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.05); }
          100% { opacity: 0; transform: scale(1); }
        }
        .target-anim {
          animation: fade-in-out forwards;
        }
        @keyframes combo-pop {
            0% { transform: scale(1); }
            50% { transform: scale(1.2); }
            100% { transform: scale(1); }
        }
        .combo-pop-anim {
            animation: combo-pop 0.2s ease-out;
        }
      `}</style>
      
      {/* HUD */}
      <div className="absolute top-16 left-4 right-4 z-20 flex justify-center items-start font-orbitron text-white">
        
        {/* Centered Score/Combo */}
        <div className="text-center">
            <p className="text-lg">SCORE</p>
            <p className="text-4xl font-bold">{score}</p>
            <p className={`text-2xl font-bold transition-colors ${combo > 1 ? 'text-cyan-400 combo-pop-anim' : 'text-white'}`} key={combo}>
                x{combo}
            </p>
        </div>

        {/* Lives indicator on the right */}
        <div className="absolute top-0 right-0 flex flex-col items-center">
            <p className="text-lg">CHANCES</p>
            <div className="flex gap-2 mt-2">
                <span className={`text-3xl font-bold text-red-500 transition-opacity duration-300 ${lives >= 1 ? 'opacity-100' : 'opacity-20'}`} style={{textShadow: '0 0 5px #ff0000'}}>X</span>
                <span className={`text-3xl font-bold text-red-500 transition-opacity duration-300 ${lives >= 2 ? 'opacity-100' : 'opacity-20'}`} style={{textShadow: '0 0 5px #ff0000'}}>X</span>
                <span className={`text-3xl font-bold text-red-500 transition-opacity duration-300 ${lives >= 3 ? 'opacity-100' : 'opacity-20'}`} style={{textShadow: '0 0 5px #ff0000'}}>X</span>
            </div>
        </div>

      </div>

      {gameState === 'idle' && (
        <div className="absolute inset-0 flex flex-col justify-center items-center z-10 text-white font-orbitron animate-pulse">
          <h2 className="text-5xl font-bold text-shadow">Neon Burst</h2>
          <p className="mt-4 text-xl">Tap to Start</p>
        </div>
      )}

      {/* Targets */}
      {gameState === 'playing' && targets.map(target => (
        <div
          key={target.id}
          className="absolute rounded-full cursor-pointer target-anim"
          style={{
            left: `${target.x}%`,
            top: `${target.y}%`,
            width: `${target.size}px`,
            height: `${target.size}px`,
            transform: 'translate(-50%, -50%)',
            background: target.type === 'good' ? '#00FFFF' : '#FF005D',
            boxShadow: `0 0 15px ${target.type === 'good' ? '#00FFFF' : '#FF005D'}, 0 0 25px ${target.type === 'good' ? '#00FFFF' : '#FF005D'}`,
            animationDuration: `${target.lifespan}ms`,
          }}
          onClick={(e) => {
            e.stopPropagation(); // Prevent background tap from firing
            handleTargetTap(target.id);
          }}
        />
      ))}
    </div>
  );
};

export default NeonBurstGame;
