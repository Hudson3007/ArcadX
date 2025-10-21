import React, { useState, useContext, useEffect } from 'react';
import { AppContext, AppContextType } from '../App';
import { Screen } from '../types';
import GameOverScreen from '../components/GameOverScreen';
import { getHighScore, saveHighScore } from '../services/storageService';
import { BackIcon, QuestionMarkCircleIcon } from '../components/Icons';
import PauseMenu from '../components/PauseMenu';
import TutorialModal from '../components/TutorialModal';

const GameScreen: React.FC = () => {
    const context = useContext(AppContext) as AppContextType;
    const [isGameOver, setIsGameOver] = useState(false);
    const [finalScore, setFinalScore] = useState(0);
    const [highScore, setHighScore] = useState(0);
    
    // New state for pause and tutorial
    const [isPaused, setIsPaused] = useState(false);
    const [isTutorialOpen, setIsTutorialOpen] = useState(false);

    useEffect(() => {
        // Reset pause state when game changes
        setIsPaused(false);
        setIsTutorialOpen(false);
        if (context?.activeGame && context.currentUser) {
            setHighScore(getHighScore(context.currentUser.username, context.activeGame.id));
        }
    }, [context?.activeGame, context.currentUser]);

    if (!context || !context.activeGame) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen p-4">
                <h1 className="text-2xl font-bold">Error: No game selected.</h1>
                <button
                    onClick={() => context?.setView(Screen.HOME)}
                    className="mt-4 px-4 py-2 bg-primary text-white rounded-lg"
                >
                    Return Home
                </button>
            </div>
        );
    }

    const { activeGame, setView, currentUser } = context;
    const GameComponent = activeGame.component;

    const handleGameOver = (score: number) => {
        if (!currentUser) return;
        setFinalScore(score);
        if (score > highScore) {
            saveHighScore(currentUser.username, activeGame.id, score);
            setHighScore(score);
        }
        setIsGameOver(true);
    };

    const handleRestart = () => {
        setIsGameOver(false);
        setIsPaused(false); // Ensure unpaused on restart
        setIsTutorialOpen(false);
        setView(Screen.HOME);
        setTimeout(() => setView(Screen.GAME, activeGame), 50);
    };

    const handleHome = () => {
        setIsPaused(false);
        setIsTutorialOpen(false);
        setView(Screen.HOME);
    };
    
    const handleResume = () => {
        setIsPaused(false);
    }
    
    const effectiveIsPaused = isGameOver || isPaused || isTutorialOpen;

    return (
        <div className="w-full h-screen relative">
            <GameComponent onGameOver={handleGameOver} isPaused={effectiveIsPaused} />
            
            {/* In-Game Controls Overlay */}
            {!isGameOver && (
                <>
                    <button
                        onClick={() => setIsPaused(true)}
                        className="absolute top-4 left-4 z-20 p-2 bg-black/30 rounded-full text-white/80 hover:text-white hover:bg-black/50 transition-colors"
                        aria-label="Pause Game"
                    >
                        <BackIcon className="w-7 h-7" />
                    </button>
                    <button
                        onClick={() => setIsTutorialOpen(true)}
                        className="absolute top-4 right-4 z-20 p-2 bg-black/30 rounded-full text-white/80 hover:text-white hover:bg-black/50 transition-colors"
                        aria-label="How to Play"
                    >
                        <QuestionMarkCircleIcon className="w-7 h-7" />
                    </button>
                </>
            )}

            {isPaused && !isGameOver && (
                <PauseMenu
                    onResume={handleResume}
                    onRestart={handleRestart}
                    onHome={handleHome}
                />
            )}

            {isTutorialOpen && !isGameOver && (
                <TutorialModal
                    game={activeGame}
                    onClose={() => setIsTutorialOpen(false)}
                />
            )}
            
            {isGameOver && (
                <GameOverScreen
                    score={finalScore}
                    highScore={highScore}
                    onRestart={handleRestart}
                    onHome={handleHome}
                    gameId={activeGame.id}
                />
            )}
        </div>
    );
};

export default GameScreen;
