import React from 'react';
import { CollectibleState } from '../useOrbDodgeLogic';

const Collectible: React.FC<CollectibleState> = ({ type, position, size }) => {
  const style: React.CSSProperties = {
    position: 'absolute',
    left: `${position.x}px`,
    top: `${position.y}px`,
    width: `${size.width}px`,
    height: `${size.height}px`,
  };

  const renderCollectible = () => {
    switch (type) {
      case 'slow-time':
        return (
          <div
            className="w-full h-full bg-green-400 rounded-md"
            style={{ boxShadow: '0 0 8px #4ade80' }}
          >
            <svg viewBox="0 0 24 24" fill="white"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm4.2 14.2L11 13V7h1.5v5.2l4.5 2.7-.8 1.3z" /></svg>
          </div>
        );
      case 'phase-shift':
        return (
            <div
                className="w-full h-full bg-purple-400 rounded-full opacity-80"
                style={{ boxShadow: '0 0 8px #c084fc' }}
            >
                <div className="w-full h-full border-2 border-white rounded-full scale-75"/>
            </div>
        );
      default:
        return null;
    }
  };

  return <div style={style}>{renderCollectible()}</div>;
};

export default Collectible;
