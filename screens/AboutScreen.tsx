
import React, { useContext } from 'react';
import { AppContext } from '../App';
import { Screen } from '../types';
import { BackIcon, GameConsoleIcon } from '../components/Icons';

const AboutScreen: React.FC = () => {
  const context = useContext(AppContext);

  if (!context) return null;
  const { setView } = context;

  return (
    <div className="flex flex-col items-center min-h-screen p-4 bg-light-bg dark:bg-dark-bg">
      <div className="w-full max-w-md relative flex justify-center items-center mb-8">
        <button onClick={() => setView(Screen.HOME)} className="absolute left-0 p-2">
            <BackIcon className="w-8 h-8"/>
        </button>
        <h1 className="font-orbitron text-4xl font-bold">About</h1>
      </div>
      
      <div className="w-full max-w-md text-center space-y-6 p-6 bg-primary/10 dark:bg-primary/20 rounded-lg">
        <GameConsoleIcon className="w-20 h-20 text-primary dark:text-secondary mx-auto"/>
        <h2 className="font-orbitron text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">ArcadX</h2>
        <p className="text-gray-700 dark:text-gray-300">
          <strong>Version:</strong> 1.0.0 (Foundation Build)
        </p>
        <p className="text-gray-700 dark:text-gray-300">
          ArcadX is your portal to an expanding universe of offline mini-games. Designed for quick fun and challenging high scores, with 1000s of games planned for the future!
        </p>
        <p className="font-semibold text-gray-800 dark:text-gray-100">
          Thanks for playing! Keep breaking those records! 🚀
        </p>
      </div>
    </div>
  );
};

export default AboutScreen;