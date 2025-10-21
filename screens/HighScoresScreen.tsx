import React, { useContext, useMemo } from 'react';
import { AppContext, AppContextType } from '../App';
import { Screen } from '../types';
import { BackIcon, TrophyIcon } from '../components/Icons';
import { allGames } from '../services/gameManager';
import { getHighScores } from '../services/storageService';

const HighScoresScreen: React.FC = () => {
  const context = useContext(AppContext) as AppContextType;
  
  const highScores = useMemo(() => {
    if (!context.currentUser) return [];

    const scores = getHighScores(context.currentUser.username);
    return allGames
      .filter(game => game.id !== 'glow_tac_toe')
      .map(game => {
        const scoreData = scores.find(s => s.gameId === game.id);
        return {
          ...game,
          score: scoreData ? scoreData.score : 0,
        };
      })
      .sort((a, b) => b.score - a.score);
  }, [context.currentUser]);

  if (!context) return null;
  const { setView } = context;

  return (
    <div className="flex flex-col min-h-screen p-4 bg-light-bg dark:bg-dark-bg">
      <div className="w-full max-w-md relative flex justify-center items-center mb-8">
        <button onClick={() => setView(Screen.HOME)} className="absolute left-0 p-2">
            <BackIcon className="w-8 h-8"/>
        </button>
        <h1 className="font-orbitron text-4xl font-bold">High Scores</h1>
      </div>
      
      <div className="w-full max-w-md space-y-4">
        {highScores.map((game, index) => (
          <div key={game.id} className="flex items-center p-4 bg-light-card dark:bg-dark-card rounded-lg shadow-md">
            <div className="flex-shrink-0 w-12 h-12 mr-4 rounded-lg overflow-hidden">
                <game.artComponent />
            </div>
            <div className="flex-grow">
              <p className="font-bold text-lg font-orbitron">{game.name}</p>
            </div>
            <div className="flex items-center text-xl font-bold text-secondary">
              <TrophyIcon className="w-5 h-5 mr-2 text-yellow-400"/>
              <span>{game.score}</span>
            </div>
          </div>
        ))}
        {highScores.length === 0 && (
          <p className="text-center text-gray-500 mt-8">No high scores yet. Go play some games!</p>
        )}
      </div>
    </div>
  );
};

export default HighScoresScreen;