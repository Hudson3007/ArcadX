import React, { useContext } from 'react';
import { AppContext, AppContextType } from '../App';
import { Screen } from '../types';
import { BackIcon, LogoutIcon } from '../components/Icons';

const SettingsScreen: React.FC = () => {
  const context = useContext(AppContext) as AppContextType;

  if (!context) return null;
  const { setView, soundEnabled, setSoundEnabled, theme, setTheme, logout } = context;

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const Toggle: React.FC<{ checked: boolean; onChange: () => void }> = ({ checked, onChange }) => (
    <button
      onClick={onChange}
      className={`relative inline-flex items-center h-8 w-14 rounded-full transition-colors duration-300 ease-in-out ${
        checked ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'
      }`}
    >
      <span
        className={`inline-block w-6 h-6 transform bg-white rounded-full transition-transform duration-300 ease-in-out ${
          checked ? 'translate-x-7' : 'translate-x-1'
        }`}
      />
    </button>
  );

  return (
    <div className="flex flex-col min-h-screen p-4 bg-light-bg dark:bg-dark-bg">
      <div className="w-full max-w-md relative flex justify-center items-center mb-8">
        <button onClick={() => setView(Screen.HOME)} className="absolute left-0 p-2">
          <BackIcon className="w-8 h-8"/>
        </button>
        <h1 className="font-orbitron text-4xl font-bold">Settings</h1>
      </div>
      
      <div className="w-full max-w-md space-y-6">
        <div className="flex justify-between items-center p-4 bg-light-card dark:bg-dark-card rounded-lg">
          <span className="font-semibold text-lg">Sound Effects</span>
          <Toggle checked={soundEnabled} onChange={() => setSoundEnabled(!soundEnabled)} />
        </div>
        <div className="flex justify-between items-center p-4 bg-light-card dark:bg-dark-card rounded-lg">
          <span className="font-semibold text-lg">Dark Mode</span>
          <Toggle checked={theme === 'dark'} onChange={toggleTheme} />
        </div>
         <div className="mt-8 pt-6 border-t border-gray-300 dark:border-gray-700/50">
            <h2 className="font-orbitron text-2xl font-bold mb-4">Account</h2>
            <button
                onClick={logout}
                className="w-full flex items-center justify-center p-4 bg-red-500/10 dark:bg-red-500/20 text-red-500 dark:text-red-400 rounded-lg hover:bg-red-500/20 dark:hover:bg-red-500/30 transition-colors"
            >
                <LogoutIcon className="w-6 h-6 mr-3" />
                <span className="font-semibold text-lg">Log Out</span>
            </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsScreen;