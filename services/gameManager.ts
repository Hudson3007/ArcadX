import React from 'react';
import { Game } from '../types';

// Game Component Imports
import SkyRunnerGame from '../games/sky-runner/SkyRunnerGame';
import GlowTacToeGame from '../games/glow-tac-toe/GlowTacToeGame';
import PastelPopGame from '../games/pastel-pop/PastelPopGame';
import EchoShardGame from '../games/echo-shard/EchoShardGame';
import ColorClashGame from '../games/color-clash/ColorClashGame';
import OrbDodgeGame from '../games/orb-dodge/OrbDodgeGame';
import StackRushGame from '../games/stack-rush/StackRushGame';
import QuickMathNeonGame from '../games/quick-math-neon/QuickMathNeonGame';
import NeonBurstGame from '../games/neon-burst/NeonBurstGame';
import ChronoKeyGame from '../games/chrono-key/ChronoKeyGame';


// --- Art Components ---

const SkyRunnerArt: React.FC<{ className?: string }> = ({ className }) => {
    const styles = `
        @keyframes shooting-star {
            0% { transform: translate(110px, -10px) scaleX(0); opacity: 1; }
            70% { transform: translate(-20px, 80px) scaleX(1); opacity: 1; }
            100% { transform: translate(-40px, 90px) scaleX(1); opacity: 0; }
        }
        .shooting-star {
            animation: shooting-star 4s ease-in-out infinite;
            animation-delay: 1.5s;
        }
        @keyframes twinkle {
            0%, 100% { opacity: 0.5; }
            50% { opacity: 1; }
        }
        .twinkle-1 { animation: twinkle 3s infinite; animation-delay: 0.2s; }
        .twinkle-2 { animation: twinkle 3s infinite; animation-delay: 1s; }
        .twinkle-3 { animation: twinkle 3s infinite; animation-delay: 2.5s; }
        .twinkle-4 { animation: twinkle 3s infinite; animation-delay: 1.8s; }
        @keyframes hoverboard-bob {
            0%, 100% { transform: translate(10px, 60px) rotate(-25deg) translateY(0); }
            50% { transform: translate(10px, 60px) rotate(-25deg) translateY(-2px); }
        }
        .skater-bob {
            animation: hoverboard-bob 2.5s ease-in-out infinite;
        }
    `;

    return React.createElement('div', { className: `w-full h-full bg-gradient-to-b from-[#0c0a1f] to-[#2B3044] flex items-center justify-center p-4 overflow-hidden relative ${className}` },
        React.createElement('style', {}, styles),
        React.createElement('svg', { viewBox: '0 0 100 100', className: 'w-full h-full', preserveAspectRatio: 'xMidYMid slice' },
            // Definitions for gradients and filters
            React.createElement('defs', {},
                React.createElement('radialGradient', { id: 'moonGradient', cx: '30%', cy: '30%', r: '70%' },
                    React.createElement('stop', { offset: '0%', 'stop-color': '#FEFEFE' }),
                    React.createElement('stop', { offset: '100%', 'stop-color': '#D8D8D8' })
                ),
                React.createElement('filter', { id: 'moonGlow' },
                    React.createElement('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: '4' }) // Enhanced glow
                ),
                React.createElement('linearGradient', { id: 'trailGrad', x1: '0', y1: '0', x2: '1', y2: '0'},
                     React.createElement('stop', { offset: '0%', 'stop-color': '#AEE3F5', 'stop-opacity': '0' }),
                     React.createElement('stop', { offset: '100%', 'stop-color': '#AEE3F5', 'stop-opacity': '0.9' }) // More vibrant trail
                )
            ),

            // Stars with twinkle animation
            React.createElement('circle', { cx: '15', cy: '50', r: '0.5', fill: 'white', className: 'twinkle-1' }),
            React.createElement('circle', { cx: '50', cy: '80', r: '0.7', fill: 'white', className: 'twinkle-2' }),
            React.createElement('circle', { cx: '85', cy: '60', r: '0.5', fill: 'white', className: 'twinkle-3' }),
            React.createElement('circle', { cx: '90', cy: '15', r: '0.6', fill: 'white', className: 'twinkle-4' }),

            // New Shooting Star
            React.createElement('path', {
                d: 'M -10 -10 L 0 0 L -10 10 L -20 0 Z',
                fill: 'rgba(255, 255, 255, 0.7)',
                className: 'shooting-star',
                style: { filter: 'drop-shadow(0 0 6px white)' }
            }),
            
            // Moon - a large glowing orb in the top right
            React.createElement('g', { transform: 'translate(80, 20)' },
                 React.createElement('circle', { r: '25', fill: '#AEE3F5', filter: 'url(#moonGlow)', opacity: '0.4' }), // Enhanced glow
                 React.createElement('circle', { r: '25', fill: 'url(#moonGradient)' }),
                 // Craters
                 React.createElement('circle', { cx: '-10', cy: '5', r: '5', fill: '#BFBFBF', opacity: '0.6' }),
                 React.createElement('circle', { cx: '8', cy: '-12', r: '3', fill: '#BFBFBF', opacity: '0.6' }),
                 React.createElement('circle', { cx: '12', cy: '10', r: '2', fill: '#BFBFBF', opacity: '0.6' })
            ),

            // Mountains
            React.createElement('path', {
                d: 'M -5 100 L -5 80 L 20 85 L 45 75 L 70 88 L 105 78 L 105 100 Z',
                fill: '#1e1a4b'
            }),
            React.createElement('path', {
                d: 'M -5 100 L -5 90 L 15 93 L 35 85 L 55 95 L 80 88 L 105 92 L 105 100 Z',
                fill: '#282363'
            }),

            // Skater Trail
            React.createElement('path', {
                d: 'M 70 90 C 50 80, 30 75, 15 68',
                fill: 'none',
                stroke: 'url(#trailGrad)',
                strokeWidth: '4',
                strokeLinecap: 'round'
            }),

            // Skater with bobbing animation
            React.createElement('g', { className: 'skater-bob' },
                 // Main body parts
                 React.createElement('rect', { x: '0', y: '0', width: '12', height: '18', rx: '6', fill: '#4A5568' }), // Torso
                 React.createElement('circle', { cx: '6', cy: '-5', r: '6', fill: '#F4C2F4' }), // Helmeted Head
                 // Limbs (suggesting motion)
                 React.createElement('rect', { x: '8', y: '15', width: '4', height: '12', rx: '2', fill: '#2D3748', transform: 'rotate(15, 10, 21)' }), // Front Leg
                 React.createElement('rect', { x: '2', y: '15', width: '4', height: '10', rx: '2', fill: '#2D3748', transform: 'rotate(-20, 4, 20)' }), // Back Leg
                // Hoverboard
                 React.createElement('ellipse', { cx: '10', cy: '28', rx: '15', ry: '4', fill: '#AEE3F5', style: { filter: 'drop-shadow(0px 2px 6px #AEE3F5)' } }) // Enhanced glow
            )
        )
    );
};


const EchoShardArt: React.FC<{ className?: string }> = ({ className }) => (
    React.createElement('div', { className: `w-full h-full bg-gradient-to-br from-[#2B3044] to-[#1e1a4b] grid grid-cols-2 grid-rows-2 gap-1 p-4 ${className}` },
        React.createElement('div', { className: 'bg-[#F4C2F4] rounded-tl-xl' }),
        React.createElement('div', { className: 'bg-[#AEE3F5] rounded-tr-xl' }),
        React.createElement('div', { className: 'bg-[#C1F4C4] rounded-bl-xl' }),
        React.createElement('div', { className: 'bg-[#F4E0C2] rounded-br-xl' })
    )
);

const GlowTacToeArt: React.FC<{ className?: string }> = ({ className }) => (
    React.createElement('div', { className: `w-full h-full bg-gradient-to-br from-[#0c0a1f] to-[#1e1a4b] flex items-center justify-center p-4 ${className}` },
        React.createElement('div', { className: 'text-primary text-6xl font-black' }, 'X'),
        React.createElement('div', { className: 'text-secondary text-6xl font-black' }, 'O')
    )
);

const PastelPopArt: React.FC<{ className?: string }> = ({ className }) => (
    React.createElement('div', { className: `w-full h-full bg-light-bg dark:bg-dark-bg grid grid-cols-4 gap-1 p-4 ${className}` },
        React.createElement('div', { className: 'bg-[#F4C2F4] rounded-md' }),
        React.createElement('div', { className: 'bg-[#AEE3F5] rounded-md' }),
        React.createElement('div', { className: 'bg-[#C1F4C4] rounded-md' }),
        React.createElement('div', { className: 'bg-[#F4E0C2] rounded-md' }),
        React.createElement('div', { className: 'bg-[#AEE3F5] rounded-md' }),
        React.createElement('div', { className: 'bg-[#D4C2F4] rounded-md' }),
        React.createElement('div', { className: 'bg-[#F4C2F4] rounded-md' }),
        React.createElement('div', { className: 'bg-[#C1F4C4] rounded-md' })
    )
);

const ColorClashArt: React.FC<{ className?: string }> = ({ className }) => (
    React.createElement('div', { className: `w-full h-full bg-dark-bg flex items-center justify-center p-4 relative ${className}` },
        React.createElement('div', { className: 'w-24 h-24 rounded-full border-8 border-cyan-400' }),
        React.createElement('div', { className: 'absolute w-8 h-8 rounded-full bg-pink-500 top-5' })
    )
);

const OrbDodgeArt: React.FC<{ className?: string }> = ({ className }) => (
    React.createElement('div', { className: `w-full h-full bg-gradient-to-b from-[#1d1145] to-[#4a00e0] flex items-center justify-center p-4 relative overflow-hidden ${className}` },
        React.createElement('div', { className: 'w-10 h-10 rounded-full bg-cyan-300', style: { boxShadow: '0 0 12px #00FFFF' } }),
        React.createElement('div', { className: 'absolute w-12 h-4 bg-red-500 rounded-sm top-4 left-10' }),
        React.createElement('div', { className: 'absolute w-12 h-4 bg-red-500 rounded-sm top-12 right-8' })
    )
);

const StackRushArt: React.FC<{ className?: string }> = ({ className }) => (
    React.createElement('div', { className: `w-full h-full bg-dark-bg flex flex-col-reverse items-center p-4 ${className}` },
        React.createElement('div', { className: 'w-24 h-4 rounded-sm', style: { background: 'hsl(180, 80%, 60%)' } }),
        React.createElement('div', { className: 'w-20 h-4 rounded-sm', style: { background: 'hsl(195, 80%, 60%)' } }),
        React.createElement('div', { className: 'w-22 h-4 rounded-sm', style: { background: 'hsl(210, 80%, 60%)' } })
    )
);

const QuickMathNeonArt: React.FC<{ className?: string }> = ({ className }) => (
    React.createElement('div', { className: `w-full h-full bg-dark-bg flex items-center justify-center p-4 ${className}` },
        React.createElement('div', { className: 'font-orbitron text-3xl text-secondary animate-pulse', style: { textShadow: '0 0 10px #AEE3F5' } }, '2+2=?')
    )
);

const NeonBurstArt: React.FC<{ className?: string }> = ({ className }) => (
    React.createElement('div', { className: `w-full h-full bg-black flex items-center justify-center p-4 relative ${className}` },
        React.createElement('div', { className: 'w-10 h-10 rounded-full bg-cyan-400', style: { boxShadow: '0 0 15px cyan' } }),
        React.createElement('div', { className: 'absolute w-8 h-8 rounded-full bg-red-500 top-5 right-5', style: { boxShadow: '0 0 15px red' } })
    )
);

const ChronoKeyArt: React.FC<{ className?: string }> = ({ className }) => (
    React.createElement('div', { className: `w-full h-full bg-dark-bg flex flex-col items-center justify-center p-4 font-mono relative overflow-hidden ${className}`,
        style: {
            backgroundImage: 'linear-gradient(rgba(174, 227, 245, 0.1) 1px, transparent 1px), linear-gradient(to right, rgba(174, 227, 245, 0.1) 1px, transparent 1px)',
            backgroundSize: '20px 20px'
        }
    },
        React.createElement('span', { className: 'text-secondary text-5xl font-bold animate-pulse' }, '_'),
        React.createElement('span', { className: 'text-primary text-lg mt-2' }, '> CHRONO_KEY')
    )
);


// --- Game Definitions ---

export const SKY_RUNNER: Game = {
  id: 'sky_runner',
  name: 'Sky Runner',
  description: 'An endless runner game set in a futuristic cityscape.',
  component: SkyRunnerGame,
  artComponent: SkyRunnerArt,
  tutorial: 'Tap or press Space to jump over the futuristic buildings. The longer you survive, the faster you go!',
};

export const ECHO_SHARD: Game = {
    id: 'echo_shard',
    name: 'Echo Shard',
    description: 'Memorize the sequence of glowing shards.',
    component: EchoShardGame,
    artComponent: EchoShardArt,
    tutorial: "Watch the sequence of glowing shards, then repeat it back. The sequence gets one shard longer each round. Don't miss a beat!",
};

export const GLOW_TAC_TOE: Game = {
    id: 'glow_tac_toe',
    name: 'Glow Tac Toe',
    description: 'The classic game with a neon twist.',
    component: GlowTacToeGame,
    artComponent: GlowTacToeArt,
    tutorial: "The classic game of Tic-Tac-Toe with a neon twist. Get three 'X's or 'O's in a row to win. Play against a friend or the computer!",
};

export const PASTEL_POP: Game = {
    id: 'pastel_pop',
    name: 'Pastel Pop',
    description: 'Find and pop groups of matching pastel blocks.',
    component: PastelPopGame,
    artComponent: PastelPopArt,
    tutorial: "Find groups of 3 or more matching blocks. Hover over a block to see the connected group, then click to pop them and score points!",
};

export const COLOR_CLASH: Game = {
    id: 'color_clash',
    name: 'Color Clash',
    description: 'Tap when the moving color matches the base!',
    component: ColorClashGame,
    artComponent: ColorClashArt,
    tutorial: "Tap the screen at the exact moment the spinning orb's color matches the color of the outer ring. Timing is everything!",
};

export const ORB_DODGE: Game = {
    id: 'orb_dodge',
    name: 'Orb Dodge',
    description: 'Control a glowing orb dodging obstacles.',
    component: OrbDodgeGame,
    artComponent: OrbDodgeArt,
    tutorial: "Swipe or use the Arrow Keys to move your orb left and right. Dodge the red laser walls and collect glowing power-ups for an advantage!",
};

export const STACK_RUSH: Game = {
    id: 'stack_rush',
    name: 'Stack Rush',
    description: 'Stack falling glowing blocks perfectly.',
    component: StackRushGame,
    artComponent: StackRushArt,
    tutorial: "Tap to stop the moving block directly on top of the stack below. Misaligned blocks will shrink your next piece. Stack as high as you can!",
};

export const QUICK_MATH_NEON: Game = {
    id: 'quick_math_neon',
    name: 'Neon Math',
    description: 'Solve simple math problems under time pressure.',
    component: QuickMathNeonGame,
    artComponent: QuickMathNeonArt,
    tutorial: "Solve the math problem as quickly as you can by choosing the correct answer. The problems get harder and the timer gets faster as you score!",
};

export const NEON_BURST: Game = {
    id: 'neon_burst',
    name: 'Neon Burst',
    description: 'Tap glowing circles before they fade.',
    component: NeonBurstGame,
    artComponent: NeonBurstArt,
    tutorial: "Tap the glowing cyan circles before they fade away to score points and build your combo. Tapping a red trap or missing a cyan circle will cost you a life!",
};

export const CHRONO_KEY: Game = {
  id: 'chrono_key',
  name: 'Chrono Key',
  description: 'Type the falling code words before they hit the bottom.',
  component: ChronoKeyGame,
  artComponent: ChronoKeyArt,
  tutorial: 'Type the words that appear on the screen and press Enter to score. Don\'t let them reach the bottom of the screen or you will lose a life!',
};


export const allGames: Game[] = [
  SKY_RUNNER,
  ECHO_SHARD,
  GLOW_TAC_TOE,
  PASTEL_POP,
  COLOR_CLASH,
  ORB_DODGE,
  STACK_RUSH,
  QUICK_MATH_NEON,
  NEON_BURST,
  CHRONO_KEY,
];