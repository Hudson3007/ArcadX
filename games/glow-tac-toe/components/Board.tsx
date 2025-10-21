import React from 'react';
import Square from './Square';

type SquareValue = 'X' | 'O' | null;

interface BoardProps {
  squares: SquareValue[];
  onClick: (i: number) => void;
  winningLine: number[] | null;
}

const Board: React.FC<BoardProps> = ({ squares, onClick, winningLine }) => {
  const getLineCoordinates = () => {
    if (!winningLine) return null;

    // Center points of each square as percentages
    const centers = [
      { x: 16.66, y: 16.66 }, { x: 50, y: 16.66 }, { x: 83.33, y: 16.66 },
      { x: 16.66, y: 50 },    { x: 50, y: 50 },    { x: 83.33, y: 50 },
      { x: 16.66, y: 83.33 }, { x: 50, y: 83.33 }, { x: 83.33, y: 83.33 },
    ];

    const start = centers[winningLine[0]];
    const end = centers[winningLine[2]];

    return { x1: start.x, y1: start.y, x2: end.x, y2: end.y };
  };

  const lineCoords = getLineCoordinates();

  return (
    <div className="relative w-full max-w-sm md:max-w-md aspect-square">
        <style>{`
            .winning-line {
                stroke-dasharray: 1000;
                stroke-dashoffset: 1000;
                animation: draw-line 1.2s ease-out forwards;
                animation-delay: 0.1s;
            }
            @keyframes draw-line {
                to {
                    stroke-dashoffset: 0;
                }
            }
        `}</style>

        <div className="grid grid-cols-3 grid-rows-3 gap-3 md:gap-4 p-3 md:p-4 bg-black/20 rounded-lg aspect-square w-full h-full shadow-lg border border-primary/20 animate-pulse-glow">
            {squares.map((square, i) => (
                <Square key={i} value={square} onClick={() => onClick(i)} />
            ))}
        </div>

        {lineCoords && (
            <svg className="absolute top-0 left-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                <line
                    x1={lineCoords.x1} y1={lineCoords.y1}
                    x2={lineCoords.x2} y2={lineCoords.y2}
                    stroke="rgba(255, 255, 255, 0.9)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    className="winning-line"
                    style={{ filter: 'drop-shadow(0 0 6px rgba(255,255,255,0.7))' }}
                />
            </svg>
        )}
    </div>
  );
};

export default Board;