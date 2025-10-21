
import React, { useRef } from 'react';
import useChronoFillLogic from './usePixelFallLogic';
import { chronoFillLevels } from './levels';

interface ChronoFillGameProps {
  onGameOver: (score: number) => void;
  isPaused: boolean;
}

const Orb: React.FC<{ x: number; y: number; color: string; size: number }> = React.memo(({ x, y, color, size }) => (
  <div
    className="absolute rounded-full"
    style={{
      left: x,
      top: y,
      width: size,
      height: size,
      background: `radial-gradient(circle at 30% 30%, #ffffff, ${color})`,
      boxShadow: `0 0 8px ${color}`,
      transform: 'translate(-50%, -50%)',
    }}
  />
));

const ChronoFillGame: React.FC<ChronoFillGameProps> = ({ onGameOver, isPaused }) => {
  const gameContainerRef = useRef<HTMLDivElement>(null);
  const {
    gameState,
    levelIndex,
    timeLeft,
    orbs,
    handleInteractionStart,
    handleInteractionEnd,
  } = useChronoFillLogic({ onGameOver, gameContainerRef, isPaused });

  const currentLevel = chronoFillLevels[levelIndex];
  const vesselPoints = currentLevel.vesselShape.map(p => `${p.x}%,${p.y}%`).join(' ');

  const getStatusMessage = () => {
    switch (gameState) {
      case 'idle': return 'Tap and Hold to Start';
      case 'levelComplete': return `Level ${levelIndex + 1} Complete!`;
      case 'playing': return 'Hold to Fill!';
      default: return '';
    }
  };

  const timerWidth = (timeLeft / currentLevel.timeLimit) * 100;

  return (
    <div
      className="w-full h-full bg-dark-bg flex flex-col justify-center items-center p-2 sm:p-4 overflow-hidden select-none touch-none"
      onMouseDown={handleInteractionStart}
      onMouseUp={handleInteractionEnd}
      onMouseLeave={handleInteractionEnd}
      onTouchStart={handleInteractionStart}
      onTouchEnd={handleInteractionEnd}
      role="button"
      tabIndex={0}
      aria-label="Game area"
    >
      {/* HUD */}
      <div className="w-full max-w-lg flex justify-center items-center gap-8 p-2 font-orbitron text-white text-xl mb-4">
        <div>Level: {levelIndex + 1}</div>
        <div>Score: {levelIndex}</div>
      </div>
      
      {/* Game Container */}
      <div ref={gameContainerRef} className="w-full max-w-lg aspect-square relative bg-black/30 rounded-lg border-2 border-primary/30 overflow-hidden">
        {/* Vessel Shape */}
        <svg className="w-full h-full absolute inset-0">
          <polygon
            points={vesselPoints}
            className="fill-none stroke-secondary"
            strokeWidth="4"
            style={{ filter: `drop-shadow(0 0 10px #AEE3F5)` }}
          />
          {/* Fill Line */}
           <line
            x1="0"
            x2="100%"
            y1={`${currentLevel.fillLineY}%`}
            y2={`${currentLevel.fillLineY}%`}
            className="stroke-primary/50"
            strokeWidth="2"
            strokeDasharray="10 10"
          />
        </svg>

        {/* Orbs */}
        {orbs.map(p => <Orb key={p.id} x={p.x} y={p.y} color={p.color} size={p.size} />)}
      </div>

      {/* Timer Bar */}
      <div className="w-full max-w-lg h-4 bg-black/30 rounded-full mt-4 border border-secondary/50 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-secondary to-green-400 transition-all duration-100" style={{ width: `${timerWidth}%`}} />
      </div>
      
      {/* Status Message */}
      <div className="mt-4 text-center h-8 font-orbitron text-2xl text-primary animate-pulse">
        {getStatusMessage()}
      </div>
    </div>
  );
};

export default ChronoFillGame;
