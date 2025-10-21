
import React, { useState, useEffect, useCallback, useRef, useContext } from 'react';
// FIX: Corrected import path from ../../../ to ../../
import { AppContext } from '../../App';
import { playTone } from '../../../services/soundService';
import { chronoFillLevels } from './levels';

// --- MATTER.JS MODULES ---
// Access Matter.js from the global window object
const Matter = (window as any).Matter;
const { Engine, Runner, Composite, Events, Bodies, Body } = Matter;

// --- CONSTANTS ---
const ORB_SIZE = 14;
const SPAWN_INTERVAL = 100; // ms between each new orb when holding

// --- TYPES ---
type GameState = 'idle' | 'playing' | 'levelComplete' | 'gameover';

interface Orb {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
}

interface UseChronoFillLogicProps {
  onGameOver: (score: number) => void;
  gameContainerRef: React.RefObject<HTMLDivElement>;
  isPaused: boolean;
}

// --- LOGIC HOOK ---
const useChronoFillLogic = ({ onGameOver, gameContainerRef, isPaused }: UseChronoFillLogicProps) => {
  const context = useContext(AppContext);
  const soundEnabled = context?.soundEnabled ?? false;

  const [gameState, setGameState] = useState<GameState>('idle');
  const [levelIndex, setLevelIndex] = useState(0);
  const [orbs, setOrbs] = useState<Orb[]>([]);
  const [timeLeft, setTimeLeft] = useState(0);

  // FIX: The Matter.js library is loaded from a script tag and its types are not
  // available as a TypeScript namespace. Using `any` to resolve the compilation errors.
  const engineRef = useRef<any | null>(null);
  const runnerRef = useRef<any | null>(null);

  const isInteracting = useRef(false);
  const lastTapX = useRef(0);
  const scoreRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const spawnIntervalRef = useRef<number | null>(null);

  const cleanup = useCallback(() => {
    if (spawnIntervalRef.current) clearInterval(spawnIntervalRef.current);
    if (timerRef.current) clearInterval(timerRef.current);
    if (engineRef.current) {
      if(runnerRef.current) Runner.stop(runnerRef.current);
      Engine.clear(engineRef.current);
      engineRef.current = null;
    }
  }, []);

  const gameOver = useCallback((reason: 'spill' | 'time') => {
    if (gameState === 'gameover') return;
    setGameState('gameover');
    if (soundEnabled) playTone(164.81, 0.5);
    onGameOver(scoreRef.current);
  }, [onGameOver, soundEnabled, gameState]);

  const setupPhysics = useCallback(() => {
    const container = gameContainerRef.current;
    if (!container) return;
    const { width, height } = container.getBoundingClientRect();

    const engine = Engine.create({ gravity: { x: 0, y: 1 } });
    engineRef.current = engine;
    runnerRef.current = Runner.create();

    const currentLevel = chronoFillLevels[levelIndex];
    const vesselPoints = currentLevel.vesselShape.map(p => ({ x: p.x * width / 100, y: p.y * height / 100 }));

    // Create walls from the vessel points
    const walls = [];
    for (let i = 0; i < vesselPoints.length - 1; i++) {
        const p1 = vesselPoints[i];
        const p2 = vesselPoints[i + 1];
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const length = Math.sqrt(dx*dx + dy*dy);
        const angle = Math.atan2(dy, dx);
        const wall = Bodies.rectangle(
            p1.x + dx/2, p1.y + dy/2,
            length, 10,
            { isStatic: true, angle, restitution: 0.3, friction: 0.1 }
        );
        walls.push(wall);
    }
    Composite.add(engine.world, walls);

    // Update loop
    Events.on(engine, 'afterUpdate', () => {
      const updatedOrbs = Composite.allBodies(engine.world)
        .filter(body => body.label === 'orb')
        .map(body => {
            if (body.position.y > height + ORB_SIZE) { // Spill detection
                gameOver('spill');
            }
            return {
                id: body.id,
                x: body.position.x,
                y: body.position.y,
                color: body.render.fillStyle as string,
                size: ORB_SIZE,
            };
        });
      setOrbs(updatedOrbs);
    });

  }, [gameContainerRef, levelIndex, gameOver]);
  
  const loadLevel = useCallback((index: number) => {
    cleanup();
    if (index >= chronoFillLevels.length) {
      setGameState('gameover');
      onGameOver(scoreRef.current);
      return;
    }
    setLevelIndex(index);
    setOrbs([]);
    const level = chronoFillLevels[index];
    setTimeLeft(level.timeLimit);
    setupPhysics();
    setGameState('playing');
  }, [onGameOver, cleanup, setupPhysics]);

  const startGame = useCallback(() => {
    scoreRef.current = 0;
    loadLevel(0);
  }, [loadLevel]);

  const checkWinCondition = useCallback(() => {
    const container = gameContainerRef.current;
    if (!container || orbs.length < 5) return;
    const { height } = container.getBoundingClientRect();
    const level = chronoFillLevels[levelIndex];
    const fillLinePx = level.fillLineY * height / 100;
    
    const highestPoint = orbs.reduce((minY, p) => Math.min(minY, p.y), height);
    
    if (highestPoint < fillLinePx) {
      setGameState('levelComplete');
      scoreRef.current = levelIndex + 1;
      if (soundEnabled) playTone(523.25, 0.3);
      setTimeout(() => loadLevel(levelIndex + 1), 2000);
    }
  }, [gameContainerRef, orbs, levelIndex, loadLevel, soundEnabled]);
  
  useEffect(() => {
      if (gameState === 'playing' && !isPaused) {
          if (runnerRef.current && engineRef.current) Runner.run(runnerRef.current, engineRef.current);
          timerRef.current = window.setInterval(() => {
              setTimeLeft(prev => {
                  if (prev <= 1) {
                      gameOver('time');
                      return 0;
                  }
                  return prev - 1;
              });
          }, 1000);
      } else {
           if (runnerRef.current) Runner.stop(runnerRef.current);
           if (timerRef.current) clearInterval(timerRef.current);
      }
      return () => {
          if(timerRef.current) clearInterval(timerRef.current);
      }
  }, [gameState, isPaused, gameOver]);

  // Check for win after interactions stop to let orbs settle
  useEffect(() => {
    if (!isInteracting.current && gameState === 'playing' && orbs.length > 0) {
        const checkTimeout = setTimeout(checkWinCondition, 1000);
        return () => clearTimeout(checkTimeout);
    }
  }, [isInteracting.current, gameState, orbs.length, checkWinCondition]);

  const handleInteractionStart = (e: React.MouseEvent | React.TouchEvent) => {
    if (gameState === 'idle') {
      startGame();
    }
    if (gameState !== 'playing' || isPaused) return;

    const spawnOrb = (event: React.MouseEvent | React.TouchEvent | Touch) => {
        const container = gameContainerRef.current;
        const engine = engineRef.current;
        if (!container || !engine) return;

        const rect = container.getBoundingClientRect();
        const clientX = 'clientX' in event ? event.clientX : 0;
        const spawnX = clientX - rect.left;
        
        const newOrbBody = Bodies.circle(
            spawnX + (Math.random() - 0.5) * 5,
            -ORB_SIZE,
            ORB_SIZE / 2,
            { 
              label: 'orb',
              restitution: 0.5,
              friction: 0.05,
              density: 0.01,
              render: { fillStyle: `hsl(${200 + Math.random() * 120}, 90%, 70%)` }
            }
        );
        Composite.add(engine.world, newOrbBody);
    }

    isInteracting.current = true;
    spawnOrb(e as React.MouseEvent); // Initial spawn
    if (spawnIntervalRef.current) clearInterval(spawnIntervalRef.current);
    spawnIntervalRef.current = window.setInterval(() => spawnOrb(e as React.MouseEvent), SPAWN_INTERVAL);
  };

  const handleInteractionEnd = () => {
    isInteracting.current = false;
    if (spawnIntervalRef.current) clearInterval(spawnIntervalRef.current);
  };
  
  // Cleanup effect
  useEffect(() => cleanup, [cleanup]);

  return { 
    gameState, levelIndex, timeLeft, 
    orbs,
    handleInteractionStart, 
    handleInteractionEnd 
  };
};

export default useChronoFillLogic;
