import React from 'react';
import { PlayIcon, ArrowPathIcon, HomeIcon } from './Icons';

interface PauseMenuProps {
  onResume: () => void;
  onRestart: () => void;
  onHome: () => void;
}

const PauseMenu: React.FC<PauseMenuProps> = ({ onResume, onRestart, onHome }) => {
  return (
    <div className="absolute inset-0 bg-black/70 flex justify-center items-center z-30">
      <div className="bg-dark-bg p-8 rounded-2xl shadow-lg border-2 border-primary/50 text-center w-full max-w-sm font-orbitron animate-slide-in">
        <h2 className="text-4xl font-bold mb-8 text-primary">PAUSED</h2>
        <div className="flex flex-col space-y-4">
          <button
            onClick={onResume}
            className="flex items-center justify-center w-full p-4 bg-primary text-white rounded-lg hover:bg-violet-500 transition-colors text-xl"
          >
            <PlayIcon className="w-6 h-6 mr-3" />
            Resume
          </button>
          <button
            onClick={onRestart}
            className="flex items-center justify-center w-full p-4 bg-secondary text-white rounded-lg hover:bg-cyan-300 transition-colors text-xl"
          >
            <ArrowPathIcon className="w-6 h-6 mr-3" />
            Restart
          </button>
          <button
            onClick={onHome}
            className="flex items-center justify-center w-full p-4 bg-gray-600 text-white rounded-lg hover:bg-gray-500 transition-colors text-xl"
          >
            <HomeIcon className="w-6 h-6 mr-3" />
            Main Menu
          </button>
        </div>
      </div>
    </div>
  );
};

export default PauseMenu;
