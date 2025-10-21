import React from 'react';
import { XIcon, OIcon } from './Icons';

type SquareValue = 'X' | 'O' | null;

interface SquareProps {
  value: SquareValue;
  onClick: () => void;
}

const Square: React.FC<SquareProps> = ({ value, onClick }) => {
  return (
    <button
      className="w-full h-full bg-black/30 rounded-md flex justify-center items-center transition-all duration-200 hover:bg-black/50 active:scale-90"
      onClick={onClick}
      aria-label={`Square ${value ? `with ${value}` : 'empty'}`}
    >
        {value === 'X' && <XIcon className="w-3/4 h-3/4 text-primary" />}
        {value === 'O' && <OIcon className="w-3/4 h-3/4 text-secondary" />}
    </button>
  );
};

export default Square;
