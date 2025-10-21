import React, { useState, createContext, useMemo, useEffect, useContext } from 'react';
import { Screen, Game, User } from './types';
import useLocalStorage from './hooks/useLocalStorage';
import HomeScreen from './screens/HomeScreen';
import GameScreen from './screens/GameScreen';
import HighScoresScreen from './screens/HighScoresScreen';
import SettingsScreen from './screens/SettingsScreen';
import AboutScreen from './screens/AboutScreen';
import ProfileScreen from './screens/ProfileScreen';
import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';
import * as authService from './services/authService';

export interface AppContextType {
  setView: (screen: Screen, game?: Game) => void;
  activeGame: Game | null;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  currentUser: User | null;
  logout: () => void;
}

export const AppContext = createContext<AppContextType | null>(null);

const MainApp: React.FC = () => {
  const [view, setView] = useState(Screen.HOME);
  const [activeGame, setActiveGame] = useState<Game | null>(null);

  const handleSetView = (screen: Screen, game?: Game) => {
    setView(screen);
    if (game) {
      setActiveGame(game);
    } else if (screen === Screen.HOME || screen === Screen.LOGIN) {
      setActiveGame(null);
    }
  };

  const renderContent = () => {
    switch (view) {
      case Screen.GAME:
        return <GameScreen />;
      case Screen.HIGH_SCORES:
        return <HighScoresScreen />;
      case Screen.SETTINGS:
        return <SettingsScreen />;
      case Screen.ABOUT:
        return <AboutScreen />;
      case Screen.PROFILE:
        return <ProfileScreen />;
      case Screen.HOME:
      default:
        return <HomeScreen />;
    }
  };
  
  // This part of the context is only for the main authenticated app
  // FIX: useContext was not defined. Added to import from 'react'.
  const partialContext = useContext(AppContext);
  const contextValue = useMemo(() => ({
    ...partialContext!,
    view,
    setView: handleSetView,
    activeGame,
  }), [partialContext, view, activeGame]);


  return (
    <AppContext.Provider value={contextValue}>
      {renderContent()}
    </AppContext.Provider>
  );
};

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authView, setAuthView] = useState<'login' | 'signup'>('login');
  const [isLoading, setIsLoading] = useState(true);

  const [soundEnabled, setSoundEnabled] = useLocalStorage('soundEnabled', true);
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('theme', 'dark');

  useEffect(() => {
    // FIX: authService.getCurrentUser did not exist. It has been implemented in authService.ts.
    const user = authService.getCurrentUser();
    setCurrentUser(user);
    setIsLoading(false);
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    authService.logout();
    setCurrentUser(null);
    setAuthView('login');
  };

  const contextValue = useMemo(() => ({
    soundEnabled,
    setSoundEnabled,
    theme,
    setTheme,
    currentUser,
    logout: handleLogout,
  }), [soundEnabled, theme, currentUser, setSoundEnabled]);

  if (isLoading) {
    return <div className="bg-dark-bg min-h-screen" />; // Or a splash screen
  }

  return (
    <div className={theme}>
      <div className="bg-light-bg dark:bg-dark-bg text-gray-900 dark:text-gray-100 min-h-screen font-poppins">
        <div className="max-w-md mx-auto min-h-screen">
          <AppContext.Provider value={contextValue as AppContextType}>
            {!currentUser ? (
              authView === 'login' ? (
                <LoginScreen onLoginSuccess={handleLogin} onNavigateToSignup={() => setAuthView('signup')} />
              ) : (
                <SignupScreen onLoginSuccess={handleLogin} onNavigateToLogin={() => setAuthView('login')} />
              )
            ) : (
              <MainApp />
            )}
          </AppContext.Provider>
        </div>
      </div>
    </div>
  );
};

export default App;