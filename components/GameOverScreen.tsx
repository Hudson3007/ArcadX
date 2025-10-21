import React from 'react';
import Button from './Button';

interface GameOverScreenProps {
  score: number;
  highScore: number;
  onRestart: () => void;
  onHome: () => void;
  gameId: string;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ score, highScore, onRestart, onHome, gameId }) => {
  const isNewHighScore = score > 0 && score === highScore && gameId !== 'glow_tac_toe';

  const getGlowTacToeTitle = () => {
    switch (score) {
      case 1: return "PLAYER 1 WINS!";
      case 2: return "PLAYER 2 WINS!";
      case 3: return "COMPUTER WINS!"; // New case for AI victory
      case 0: return "IT'S A DRAW!";
      default: return "GAME OVER";
    }
  };
  
  let title = "GAME OVER";
  if (isNewHighScore) title = "NEW HIGH SCORE!";
  if (gameId === 'glow_tac_toe') title = getGlowTacToeTitle();

  return (
    <div className="absolute inset-0 bg-black/70 flex justify-center items-center z-30">
      <div className="bg-dark-bg p-8 rounded-2xl shadow-lg border-2 border-primary/50 text-center w-full max-w-sm font-orbitron animate-slide-in">
        <h2 className={`text-4xl font-bold mb-8 ${isNewHighScore || (gameId === 'glow_tac_toe' && score > 0) ? 'text-secondary animate-pulse' : 'text-primary'}`}>
          {title}
        </h2>
        
        {gameId !== 'glow_tac_toe' && (
          <>
            <p className="text-lg text-gray-300 mb-2">SCORE</p>
            <p className="text-6xl font-black text-white mb-6">{score}</p>
            <p className="text-md text-gray-400">HIGH SCORE</p>
            <p className="text-2xl font-bold text-secondary mb-8">{highScore}</p>
          </>
        )}
        
        <div className="flex flex-col space-y-4">
          <Button onClick={onRestart} size="lg">
            {gameId === 'glow_tac_toe' ? 'Play Again' : 'Restart'}
          </Button>
          <Button onClick={onHome} variant="secondary" size="md">
            Return to Home
          </Button>
        </div>
      </div>
    </div>
  );
};

export default GameOverScreen;