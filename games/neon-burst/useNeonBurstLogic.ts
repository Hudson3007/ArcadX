import React, { useState, useRef, useCallback, useEffect } from 'react';

// --- TYPES ---
type GameState = 'idle' | 'playing' | 'gameover';
type TargetType = 'good' | 'trap';

interface Target {
  id: number;
  x: number;
  y: number;
  size: number;
  type: TargetType;
  createdAt: number;
  lifespan: number;
}

interface UseNeonBurstLogicProps {
  onGameOver: (score: number) => void;
  gameContainerRef: React.RefObject<HTMLDivElement>;
  isPaused: boolean;
}

// --- CONSTANTS ---
const INITIAL_SPAWN_RATE = 1200; // ms
const MIN_SPAWN_RATE = 350; // ms
const INITIAL_LIFESPAN = 2200; // ms
const MIN_LIFESPAN = 900; // ms
const TRAP_CHANCE = 0.15; // 15%
const INITIAL_LIVES = 3;

// --- LOGIC HOOK ---
const useNeonBurstLogic = ({ onGameOver, gameContainerRef, isPaused }: UseNeonBurstLogicProps) => {
  const [gameState, setGameState] = useState<GameState>('idle');
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [lives, setLives] = useState(INITIAL_LIVES);
  const [targets, setTargets] = useState<Target[]>([]);

  const gameLoopRef = useRef<number | null>(null);
  const lastTimeRef = useRef(0);
  const timeToNextSpawn = useRef(INITIAL_SPAWN_RATE);
  const scoreRef = useRef(score);
  scoreRef.current = score;

  const spawnTarget = useCallback(() => {
    const s = scoreRef.current;
    const size = 40 + Math.random() * 30;
    const newTarget: Target = {
      id: Date.now() + Math.random(),
      x: 10 + Math.random() * 80, // % - Horizontal padding
      y: 25 + Math.random() * 65, // % - Vertical padding to avoid HUD
      size: size,
      type: Math.random() < TRAP_CHANCE ? 'trap' : 'good',
      createdAt: Date.now(),
      lifespan: Math.max(MIN_LIFESPAN, INITIAL_LIFESPAN - s * 2),
    };
    setTargets(prev => [...prev, newTarget]);
  }, []);
  
  const stopGame = useCallback(() => {
    if (gameState === 'gameover') return;
    setGameState('gameover');
    onGameOver(scoreRef.current);
  }, [onGameOver, gameState]);
  
  const handleTargetTap = useCallback((id: number) => {
    if (gameState !== 'playing') return;

    const target = targets.find(t => t.id === id);
    if (!target) return;

    if (target.type === 'trap') {
      stopGame();
      return;
    }

    if (target.type === 'good') {
      const newCombo = combo + 1;
      const points = 10 + (newCombo * 5);
      setScore(prev => {
        const newTotal = prev + points;
        scoreRef.current = newTotal;
        return newTotal;
      });
      setCombo(newCombo);
      setTargets(prev => prev.filter(t => t.id !== id));
    }
  }, [gameState, targets, combo, stopGame]);

  const handleBgTap = useCallback(() => {
    setCombo(0);
  }, []);

  const startGame = useCallback(() => {
    setScore(0);
    scoreRef.current = 0;
    setCombo(0);
    setLives(INITIAL_LIVES);
    setTargets([]);
    timeToNextSpawn.current = INITIAL_SPAWN_RATE;
    lastTimeRef.current = 0;
    setGameState('playing');
  }, []);

  const gameLoop = useCallback((time: number) => {
    if (gameState !== 'playing') {
      gameLoopRef.current = requestAnimationFrame(gameLoop);
      return;
    }
    
    if (lastTimeRef.current === 0) lastTimeRef.current = time;
    
    if (isPaused) {
      lastTimeRef.current = time; // Prevents time jump on resume
    } else {
      const deltaTime = time - lastTimeRef.current;
      lastTimeRef.current = time;

      // Update targets (check for expiration)
      const now = Date.now();
      const expiredTargets = targets.filter(t => now > t.createdAt + t.lifespan);
      if (expiredTargets.length > 0) {
        if (expiredTargets.some(t => t.type === 'good')) {
          setCombo(0); // Reset combo if a good target is missed
          setLives(prev => prev - 1); // Lose a life
        }
        setTargets(prev => prev.filter(t => now <= t.createdAt + t.lifespan));
      }

      // Spawn new targets
      timeToNextSpawn.current -= deltaTime;
      if (timeToNextSpawn.current <= 0) {
        spawnTarget();
        const spawnRate = Math.max(MIN_SPAWN_RATE, INITIAL_SPAWN_RATE - scoreRef.current);
        timeToNextSpawn.current = spawnRate;
      }
    }

    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }, [gameState, isPaused, targets, spawnTarget]);
  
  // Effect to end game when lives run out
  useEffect(() => {
    if (gameState === 'playing' && lives <= 0) {
      stopGame();
    }
  }, [lives, gameState, stopGame]);

  useEffect(() => {
    gameLoopRef.current = requestAnimationFrame(gameLoop);
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [gameLoop]);

  return {
    gameState,
    score,
    combo,
    lives,
    targets,
    handleTargetTap,
    handleBgTap,
    startGame,
  };
};

export default useNeonBurstLogic;