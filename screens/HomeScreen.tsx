import React, { useContext, useState } from 'react';
import { AppContext } from '../App';
import { Screen, Game } from '../types';
import { allGames } from '../services/gameManager';
import { GameConsoleIcon, SettingsIcon, TrophyIcon, AboutIcon, UserIcon, QuestionMarkCircleIcon } from '../components/Icons';
import { initAudio } from '../services/soundService';
import TutorialModal from '../components/TutorialModal';

const HomeScreen: React.FC = () => {
    const context = useContext(AppContext);
    const [selectedGameForModal, setSelectedGameForModal] = useState<Game | null>(null);
    const [tutorialGame, setTutorialGame] = useState<Game | null>(null);

    if (!context) return null;
    const { setView } = context;

    const handleGameSelect = (game: Game) => {
        // Initialize audio context on user interaction to comply with autoplay policies.
        initAudio();
        // This is where we would show the "vs Human" / "vs Computer" modal for GlowTacToe
        if (game.id === 'glow_tac_toe') {
            setSelectedGameForModal(game);
        } else {
            setView(Screen.GAME, game);
        }
    };
    
    const startGame = (mode: 'human' | 'ai') => {
        // Initialize audio context on user interaction to comply with autoplay policies.
        initAudio();
        if (selectedGameForModal) {
            // Create a temporary component that passes the gameMode prop
            const GameComponentWithMode: React.FC<{ onGameOver: (score: number) => void }> = 
                ({ onGameOver }) => React.createElement(selectedGameForModal.component, { onGameOver, gameMode: mode });

            const gameWithMode = { ...selectedGameForModal, component: GameComponentWithMode };
            setView(Screen.GAME, gameWithMode);
            setSelectedGameForModal(null);
        }
    };

    const GameCard: React.FC<{ game: Game }> = ({ game }) => {
        const Art = game.artComponent;
        return (
            <div className="bg-light-card dark:bg-dark-card rounded-2xl shadow-lg overflow-hidden group transform transition-transform duration-300 hover:-translate-y-2 flex flex-col relative aspect-square">
                <button
                    onClick={() => handleGameSelect(game)}
                    className="w-full h-full flex flex-col absolute inset-0 z-0"
                    aria-label={`Play ${game.name}`}
                >
                    <div className="relative w-full h-3/5 overflow-hidden">
                        <Art className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
                    </div>
                    <div className="p-4 flex-grow flex flex-col justify-center">
                        <h3 className="font-orbitron text-lg font-bold text-gray-800 dark:text-white truncate text-center">{game.name}</h3>
                    </div>
                </button>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        setTutorialGame(game);
                    }}
                    className="absolute top-2 right-2 z-10 p-1.5 bg-black/30 rounded-full text-white/70 hover:text-white hover:bg-black/50 transition-all"
                    aria-label={`How to play ${game.name}`}
                >
                    <QuestionMarkCircleIcon className="w-5 h-5" />
                </button>
            </div>
        );
    };
    
    const NavItem: React.FC<{ icon: React.ReactNode; label: string; onClick: () => void; }> = ({ icon, label, onClick }) => (
        <button onClick={onClick} className="flex flex-col items-center gap-1 text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-secondary transition-colors">
            {icon}
            <span className="text-xs font-semibold">{label}</span>
        </button>
    );

    return (
        <div className="min-h-screen flex flex-col">
            {/* Header */}
            <header className="px-4 pt-6 pb-4 flex justify-between items-start">
                <div>
                    <div className="flex items-center gap-3">
                        <GameConsoleIcon className="w-8 h-8 text-primary" />
                        <h1 className="font-orbitron text-2xl font-bold">ArcadX</h1>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">Run beyond limits. Break your own record.</p>
                </div>
            </header>

            {/* Game Grid */}
            <main className="flex-grow p-4 pb-24">
                <div className="grid grid-cols-2 gap-4 md:gap-6">
                    {allGames.map((game) => (
                        <GameCard key={game.id} game={game} />
                    ))}
                </div>
            </main>

            {/* Bottom Navigation */}
            <nav className="fixed bottom-0 left-0 right-0 h-20 bg-light-nav dark:bg-dark-nav backdrop-blur-md border-t border-gray-200 dark:border-gray-700/50">
                <div className="h-full max-w-md mx-auto flex justify-around items-center">
                    <NavItem icon={<UserIcon className="w-6 h-6"/>} label="Profile" onClick={() => setView(Screen.PROFILE)} />
                    <NavItem icon={<TrophyIcon className="w-6 h-6"/>} label="Scores" onClick={() => setView(Screen.HIGH_SCORES)} />
                    <NavItem icon={<SettingsIcon className="w-6 h-6"/>} label="Settings" onClick={() => setView(Screen.SETTINGS)} />
                    <NavItem icon={<AboutIcon className="w-6 h-6"/>} label="About" onClick={() => setView(Screen.ABOUT)} />
                </div>
            </nav>

            {/* Game Mode Selection Modal */}
            {selectedGameForModal && (
                <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50 p-4">
                    <div className="bg-light-card dark:bg-dark-card p-6 rounded-2xl shadow-lg w-full max-w-xs text-center font-orbitron animate-slide-in">
                        <h3 className="text-xl font-bold mb-6">Choose Opponent</h3>
                        <div className="flex flex-col gap-4">
                            <button onClick={() => startGame('human')} className="w-full p-4 bg-primary text-white rounded-lg hover:bg-violet-500 transition-colors">vs. Human</button>
                            <button onClick={() => startGame('ai')} className="w-full p-4 bg-secondary text-white rounded-lg hover:bg-cyan-300 transition-colors">vs. Computer</button>
                        </div>
                        <button onClick={() => setSelectedGameForModal(null)} className="mt-6 text-sm text-gray-500 hover:text-gray-800 dark:hover:text-white">Cancel</button>
                    </div>
                </div>
            )}

            {/* Tutorial Modal */}
            <TutorialModal game={tutorialGame} onClose={() => setTutorialGame(null)} />
        </div>
    );
};

export default HomeScreen;