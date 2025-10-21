
import React from 'react';
import useEchoShardLogic from './useEchoShardLogic';
import Shard from './components/Shard';
// FIX: Corrected import path from ../../../ to ../../
import { initAudio } from '../../services/soundService';

interface EchoShardGameProps {
  onGameOver: (score: number) => void;
  isPaused: boolean;
}

const SHARD_COLORS = ['#F4C2F4', '#AEE3F5', '#C1F4C4', '#F4E0C2']; // Pastel Pink, Blue, Green, Cream from PastelPop

const EchoShardGame: React.FC<EchoShardGameProps> = ({ onGameOver, isPaused }) => {
  const { gameState, score, activeShard, startGame, handlePlayerClick } = useEchoShardLogic({ onGameOver, isPaused });

  const handleStartGame = () => {
    initAudio();
    startGame();
  };

  const getStatusText = () => {
    switch (gameState) {
      case 'idle':
        return 'Press Start to Play';
      case 'showing':
        return 'Watch Closely...';
      case 'playing':
        return 'Your Turn!';
      case 'gameover':
        return 'Game Over';
      default:
        return '';
    }
  };

  const isInputDisabled = gameState !== 'playing' || isPaused;

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#2B3044] to-[#1e1a4b] flex flex-col justify-center items-center p-4">
      <div className="text-center mb-6">
        <h1 className="font-orbitron text-4xl font-bold text-white mb-2" style={{ filter: 'drop-shadow(0 0 10px #fff)' }}>
            Echo Shard
        </h1>
        <p className="text-xl text-secondary font-orbitron transition-opacity duration-300 min-h-[28px]">{getStatusText()}</p>
      </div>

      <div className="w-full max-w-sm aspect-square relative">
        {gameState === 'idle' ? (
          <div className="absolute inset-0 flex justify-center items-center">
            <button
              onClick={handleStartGame}
              className="font-orbitron text-2xl bg-primary text-white py-4 px-8 rounded-full shadow-lg transition-transform hover:scale-105 active:scale-95 animate-pulse-glow"
            >
              START
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 grid-rows-2 gap-4 w-full h-full">
            <Shard
              color={SHARD_COLORS[0]}
              onClick={() => handlePlayerClick(0)}
              isActive={activeShard === 0}
              disabled={isInputDisabled}
              className="rounded-tl-3xl"
            />
            <Shard
              color={SHARD_COLORS[1]}
              onClick={() => handlePlayerClick(1)}
              isActive={activeShard === 1}
              disabled={isInputDisabled}
              className="rounded-tr-3xl"
            />
            <Shard
              color={SHARD_COLORS[2]}
              onClick={() => handlePlayerClick(2)}
              isActive={activeShard === 2}
              disabled={isInputDisabled}
              className="rounded-bl-3xl"
            />
            <Shard
              color={SHARD_COLORS[3]}
              onClick={() => handlePlayerClick(3)}
              isActive={activeShard === 3}
              disabled={isInputDisabled}
              className="rounded-br-3xl"
            />
          </div>
        )}
      </div>

      <div className="mt-8 text-2xl text-gray-200 font-bold bg-black/20 px-6 py-3 rounded-lg w-full max-w-sm text-center">
        Score: <span className="font-orbitron text-white">{score}</span>
      </div>
    </div>
  );
};

export default EchoShardGame;
