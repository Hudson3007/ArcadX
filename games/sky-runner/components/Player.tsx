import React from 'react';

interface PlayerProps {
  position: { x: number; y: number };
  isJumping: boolean;
}

const PLAYER_WIDTH = 60;
const PLAYER_HEIGHT = 70;

const Player: React.FC<PlayerProps> = ({ position, isJumping }) => {
  const animationClass = isJumping ? 'jump-pose' : 'skate-animation';

  const styles = `
    .skater-container {
        animation-play-state: running;
    }
    .skater-container.jump-pose {
        animation-play-state: paused;
        transform: translateY(-5px) rotate(-8deg);
    }
    @keyframes skate-cycle {
        0%, 100% { transform: translateY(0px) rotate(2deg); }
        50% { transform: translateY(-3px) rotate(-2deg); }
    }
    @keyframes leg-push-front {
        0%, 100% { transform: rotate(20deg) translateX(5px); }
        50% { transform: rotate(-25deg) translateX(-5px); }
    }
    @keyframes leg-push-back {
        0%, 100% { transform: rotate(-20deg) translateX(-5px); }
        50% { transform: rotate(25deg) translateX(5px); }
    }
    @keyframes arm-swing-front {
        0%, 100% { transform: rotate(-25deg); }
        50% { transform: rotate(20deg); }
    }
    @keyframes arm-swing-back {
        0%, 100% { transform: rotate(20deg); }
        50% { transform: rotate(-25deg); }
    }
    .skate-animation .skater-body { animation: skate-cycle 0.6s ease-in-out infinite; }
    .skate-animation .leg-front { animation: leg-push-front 0.6s ease-in-out infinite; }
    .skate-animation .leg-back { animation: leg-push-back 0.6s ease-in-out infinite; }
    .skate-animation .arm-front { animation: arm-swing-front 0.6s ease-in-out infinite; }
    .skate-animation .arm-back { animation: arm-swing-back 0.6s ease-in-out infinite; }
    
    .jump-pose .leg-front, .jump-pose .leg-back {
        transform: rotate(40deg);
    }
     .jump-pose .board {
        transform: translateY(5px) rotate(-15deg);
    }
  `;

  return (
    <div
      style={{
        position: 'absolute',
        left: `${position.x}px`,
        bottom: `${position.y}px`,
        width: `${PLAYER_WIDTH}px`,
        height: `${PLAYER_HEIGHT}px`,
      }}
      className={`skater-container ${animationClass}`}
    >
        <style>{styles}</style>
        <svg viewBox="0 0 60 70" className="w-full h-full" style={{ filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.3))' }}>
            <g className="skater-body" style={{ transformOrigin: '25px 40px' }}>
                {/* Back Arm */}
                <rect x="23" y="28" width="8" height="20" rx="4" fill="#a1a1aa" className="arm-back" style={{ transformOrigin: '27px 32px' }}/>
                {/* Back Leg */}
                <rect x="22" y="45" width="10" height="22" rx="5" fill="#a1a1aa" className="leg-back" style={{ transformOrigin: '27px 48px' }}/>
                {/* Torso */}
                <rect x="20" y="25" width="18" height="25" rx="8" fill="#d4d4d8"/>
                {/* Helmet */}
                <rect x="15" y="5" width="28" height="22" rx="12" fill="#F4C2F4"/>
                <rect x="15" y="15" width="28" height="8" fill="#F4C2F4"/>
                <rect x="38" y="12" width="5" height="10" rx="2.5" fill="#E8B3E8"/>
                {/* Front Leg */}
                <rect x="26" y="45" width="10" height="22" rx="5" fill="#e5e5e5" className="leg-front" style={{ transformOrigin: '31px 48px' }}/>
                {/* Front Arm */}
                <rect x="27" y="28" width="8" height="20" rx="4" fill="#e5e5e5" className="arm-front" style={{ transformOrigin: '31px 32px' }}/>
            </g>
            {/* Hoverboard */}
            <g className="board" style={{ transition: 'transform 0.2s ease-out' }}>
                <rect x="5" y="60" width="50" height="10" rx="5" fill="#AEE3F5"/>
                <rect x="10" y="58" width="40" height="4" rx="2" fill="#9CD8EE"/>
                <circle cx="15" cy="68" r="3" fill="#2B3044"/>
                <circle cx="45" cy="68" r="3" fill="#2B3044"/>
            </g>
        </svg>
    </div>
  );
};

export default Player;
