import React from 'react';
import { PlayerState } from '../useOrbDodgeLogic';

interface PlayerProps {
  position: PlayerState['position'];
  isPhasing: boolean;
}

const Player: React.FC<PlayerProps> = ({ position, isPhasing }) => {
  const playerSize = 30;
  const style: React.CSSProperties = {
    position: 'absolute',
    left: `${position.x}%`,
    top: `${position.y}%`,
    width: `${playerSize}px`,
    height: `${playerSize}px`,
    transform: 'translate(-50%, -50%)',
    transition: isPhasing ? 'opacity 0.2s ease-in-out' : 'none',
    opacity: isPhasing ? 0.5 : 1,
  };

  return (
    <div style={style}>
      <div
        className="w-full h-full rounded-full bg-cyan-300"
        style={{
          boxShadow: `0 0 8px #00FFFF, 0 0 16px #00FFFF, 0 0 24px #00FFFF`,
        }}
      />
    </div>
  );
};

export default Player;