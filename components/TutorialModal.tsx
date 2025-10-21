
import React from 'react';
import { Game } from '../types';

interface TutorialModalProps {
  game: Game | null;
  onClose: () => void;
}

const TutorialModal: React.FC<TutorialModalProps> = ({ game, onClose }) => {
  if (!game) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/60 flex justify-center items-center z-50 p-4"
      onClick={onClose} 
    >
      <div 
        className="bg-light-card dark:bg-dark-card p-6 rounded-2xl shadow-lg w-full max-w-sm text-left font-poppins animate-slide-in"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-2xl font-bold font-orbitron mb-4 text-center">How to Play: {game.name}</h3>
        <p className="text-gray-700 dark:text-gray-300 mb-6 whitespace-pre-wrap">{game.tutorial}</p>
        <button 
          onClick={onClose} 
          className="w-full p-3 bg-primary text-white rounded-lg font-orbitron hover:bg-violet-500 transition-colors"
        >
          Got It!
        </button>
      </div>
    </div>
  );
};

export default TutorialModal;
