import React, { useMemo } from 'react';

interface ObstacleProps {
  position: { x: number; y: number };
  size: { width: number; height: number };
}

const Obstacle: React.FC<ObstacleProps> = ({ position, size }) => {
  const buildingType = useMemo(() => Math.floor(Math.random() * 3), []);

  const renderBuilding = () => {
    switch(buildingType) {
      case 0: // Tall Spire
        return (
          <g>
            <rect x="0" y="0" width={size.width} height={size.height} fill="#a78bfa"/>
            <rect x={size.width * 0.2} y={size.height * 0.1} width={size.width * 0.6} height={size.height * 0.8} fill="#8b5cf6"/>
            <rect x={size.width * 0.4} y={size.height * 0.05} width={size.width * 0.2} height={size.height * 0.9} fill="#7c3aed"/>
          </g>
        );
      case 1: // Wide Block
        return (
          <g>
            <rect x="0" y="0" width={size.width} height={size.height} fill="#f472b6"/>
            <rect x={size.width * 0.1} y={size.height * 0.2} width={size.width * 0.8} height={size.height * 0.2} fill="#ec4899"/>
            <rect x={size.width * 0.1} y={size.height * 0.6} width={size.width * 0.8} height={size.height * 0.2} fill="#ec4899"/>
          </g>
        );
      case 2: // Antenna Building
      default:
        return (
          <g>
            <rect x="0" y="0" width={size.width} height={size.height} fill="#60a5fa"/>
            <rect x={size.width * 0.3} y="0" width={size.width * 0.4} height={size.height * 0.7} fill="#3b82f6"/>
            <rect x={(size.width / 2) - 2} y={-size.height * 0.2} width="4" height={size.height * 0.2} fill="#93c5fd"/>
          </g>
        )
    }
  }

  return (
    <div
      style={{
        position: 'absolute',
        left: `${position.x}px`,
        bottom: `${position.y}px`,
        width: `${size.width}px`,
        height: `${size.height}px`,
      }}
      className="obstacle"
    >
      <svg viewBox={`0 0 ${size.width} ${size.height}`} className="w-full h-full">
        {renderBuilding()}
      </svg>
    </div>
  );
};

export default Obstacle;
