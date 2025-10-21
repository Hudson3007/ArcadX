import React, { useContext, useState, useEffect } from 'react';
import { AppContext, AppContextType } from '../App';
import { Screen } from '../types';
import { BackIcon, UserIcon } from '../components/Icons';
import { getHighScores } from '../services/storageService';
import Button from '../components/Button';

const ProfileScreen: React.FC = () => {
  const context = useContext(AppContext) as AppContextType;
  const [totalScore, setTotalScore] = useState(0);

  useEffect(() => {
    if (context.currentUser) {
      const scores = getHighScores(context.currentUser.username);
      const total = scores.reduce((acc, s) => acc + s.score, 0);
      setTotalScore(total);
    }
  }, [context.currentUser]);

  if (!context || !context.currentUser) return null;
  const { setView, currentUser } = context;

  return (
    <div className="flex flex-col min-h-screen p-4 bg-light-bg dark:bg-dark-bg">
      <div className="w-full max-w-md relative flex justify-center items-center mb-8">
        <button onClick={() => setView(Screen.HOME)} className="absolute left-0 p-2">
            <BackIcon className="w-8 h-8"/>
        </button>
        <h1 className="font-orbitron text-4xl font-bold">Profile</h1>
      </div>
      
      <div className="w-full max-w-md space-y-6">
          <div className="p-6 bg-primary/10 dark:bg-primary/20 rounded-lg text-center">
              <UserIcon className="w-20 h-20 text-primary dark:text-secondary mx-auto mb-4"/>
              <h2 className="font-orbitron text-2xl font-bold">{currentUser.username}</h2>
              <p className="text-gray-600 dark:text-gray-400">{currentUser.email}</p>
          </div>
          
          <div className="p-6 bg-light-card dark:bg-dark-card rounded-lg text-center">
              <p className="text-lg text-gray-500 dark:text-gray-400">Total Score</p>
              <p className="font-orbitron text-5xl font-bold text-secondary my-2">{totalScore}</p>
          </div>
      </div>
    </div>
  );
};

export default ProfileScreen;