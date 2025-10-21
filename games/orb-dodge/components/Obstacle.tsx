import React from 'react';
import { ObstacleState } from '../useOrbDodgeLogic';

const Obstacle: React.FC<ObstacleState> = ({ position, size }) => {
  const style: React.CSSProperties = {
    position: 'absolute',
    left: `${position.x}px`,
    top: `${position.y}px`,
    width: `${size.width}px`,
    height: `${size.height}px`,
    backgroundColor: '#ff005d',
    boxShadow: '0 0 8px #ff005d, 0 0 12px #ff005d',
    borderRadius: '4px',
  };

  return <div style={style} />;
};

export default Obstacle;