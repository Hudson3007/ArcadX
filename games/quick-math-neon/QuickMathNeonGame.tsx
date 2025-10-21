
import React from 'react';
import useQuickMathNeonLogic from './useQuickMathNeonLogic';

interface QuickMathNeonGameProps {
  onGameOver: (score: number) => void;
  isPaused: boolean;
}

const QuickMathNeonGame: React.FC<QuickMathNeonGameProps> = ({ onGameOver, isPaused }) => {
  const {
    gameState,
    score,
    problem,
    options,
    timerPercentage,
    feedback,
    handleAnswer,
    startGame,
  } = useQuickMathNeonLogic({ onGameOver, isPaused });

  const getButtonClass = (index: number) => {
    if (feedback.status === 'correct' && feedback.index === index) {
      return 'bg-green-500 shadow-green-400';
    }
    if (feedback.status === 'incorrect' && feedback.index === index) {
      return 'bg-red-500 shadow-red-400';
    }
    return 'bg-primary/80 hover:bg-primary shadow-primary';
  };

  return (
    <div
      className="w-full h-full bg-dark-bg flex flex-col justify-between items-center p-4 sm:p-8 font-orbitron"
      onClick={gameState === 'idle' ? startGame : undefined}
    >
      {/* HUD */}
      <div className="w-full flex justify-center items-center text-white text-2xl">
        <div>Score: {score}</div>
      </div>

      {/* Game Content */}
      <div className="flex flex-col items-center w-full">
        {gameState === 'idle' && (
          <div className="text-center text-white animate-pulse">
            <h2 className="text-4xl sm:text-5xl font-bold">Neon Math</h2>
            <p className="mt-4 text-xl sm:text-2xl">Tap to Start</p>
          </div>
        )}

        {gameState === 'playing' && problem && (
          <>
            {/* Problem */}
            <div className="mb-8 sm:mb-12 bg-black/30 p-4 rounded-lg border-2 border-secondary/50">
              <p 
                className="text-4xl sm:text-6xl font-black text-secondary tracking-widest" 
                style={{ textShadow: '0 0 15px #AEE3F5' }}
              >
                {problem.text} = ?
              </p>
            </div>

            {/* Answer Buttons */}
            <div className="grid grid-cols-2 gap-4 w-full max-w-md">
              {options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(option, index)}
                  className={`p-6 rounded-lg text-white text-3xl sm:text-4xl font-bold transition-all duration-200 transform active:scale-95 ${getButtonClass(index)}`}
                  style={{ boxShadow: `0 0 15px var(--tw-shadow-color)` }}
                >
                  {option}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Timer Bar */}
      <div className="w-full h-4 bg-black/30 rounded-full mt-8 border border-primary/50 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-primary to-pink-500 transition-all duration-100 ease-linear" 
          style={{ width: `${timerPercentage}%`}} 
        />
      </div>
    </div>
  );
};

export default QuickMathNeonGame;
