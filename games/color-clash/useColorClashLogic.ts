import { useState, useRef, useCallback, useEffect } from 'react';

// Shared color palette for the game
export const NEON_COLORS = ['#FF00FF', '#00FFFF', '#00FF00', '#FFFF00', '#FF0000']; // Magenta, Cyan, Green, Yellow, Red

interface UseColorClashLogicProps {
  onGameOver: (score: number) => void;
  isPaused: boolean;
}

type GameState = 'idle' | 'playing' | 'gameover';

const INITIAL_SPEED = 60; // degrees per second
const SPEED_INCREMENT = 5; // degrees per second, per point
const INITIAL_COLOR_INTERVAL = 1500; // ms
const MIN_COLOR_INTERVAL = 400; // ms
const COLOR_INTERVAL_DECREMENT = 50; // ms

const useColorClashLogic = ({ onGameOver, isPaused }: UseColorClashLogicProps) => {
  const [gameState, setGameState] = useState<GameState>('idle');
  const [score, setScore] = useState(0);
  const [baseColorIndex, setBaseColorIndex] = useState(0);
  const [spinnerColorIndex, setSpinnerColorIndex] = useState(1);
  const [rotation, setRotation] = useState(0);

  const animationFrameId = useRef<number | null>(null);
  const lastTimestamp = useRef<number>(0);
  const colorChangeTimeout = useRef<{ id: number | null; start: number; remaining: number }>({ id: null, start: 0, remaining: 0 });
  const speed = useRef(INITIAL_SPEED);
  const scoreRef = useRef(score);
  scoreRef.current = score;

  const getRandomColorIndex = (excludeIndex: number = -1): number => {
    let newIndex;
    do {
      newIndex = Math.floor(Math.random() * NEON_COLORS.length);
    } while (newIndex === excludeIndex);
    return newIndex;
  };

  const scheduleColorChange = useCallback((overrideInterval?: number) => {
    const interval = overrideInterval || Math.max(
        MIN_COLOR_INTERVAL,
        INITIAL_COLOR_INTERVAL - scoreRef.current * COLOR_INTERVAL_DECREMENT
    );

    colorChangeTimeout.current.start = Date.now();
    colorChangeTimeout.current.remaining = interval;

    colorChangeTimeout.current.id = window.setTimeout(() => {
      setSpinnerColorIndex(prevIndex => getRandomColorIndex(prevIndex));
      scheduleColorChange();
    }, interval);
  }, []);

  const stopGameLoop = useCallback(() => {
    if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
    if (colorChangeTimeout.current.id) clearTimeout(colorChangeTimeout.current.id);
    animationFrameId.current = null;
    colorChangeTimeout.current.id = null;
  }, []);
  
  const gameOver = useCallback(() => {
    setGameState('gameover');
    stopGameLoop();
    onGameOver(scoreRef.current);
  }, [onGameOver, stopGameLoop]);

  const gameLoop = useCallback((timestamp: number) => {
    if (lastTimestamp.current === 0) lastTimestamp.current = timestamp;

    if (isPaused) {
        lastTimestamp.current = timestamp; // Prevent time jump
    } else {
        const deltaTime = (timestamp - lastTimestamp.current) / 1000;
        setRotation(prev => (prev + speed.current * deltaTime) % 360);
        lastTimestamp.current = timestamp;
    }
    animationFrameId.current = requestAnimationFrame(gameLoop);
  }, [isPaused]);

  useEffect(() => {
    if (gameState !== 'playing') return;

    if (isPaused) {
        if (colorChangeTimeout.current.id) {
            clearTimeout(colorChangeTimeout.current.id);
            const elapsed = Date.now() - colorChangeTimeout.current.start;
            colorChangeTimeout.current.remaining -= elapsed;
            colorChangeTimeout.current.id = null;
        }
    } else {
        // Resuming
        if (colorChangeTimeout.current.remaining > 0 && !colorChangeTimeout.current.id) {
            scheduleColorChange(colorChangeTimeout.current.remaining);
        }
    }
  }, [isPaused, gameState, scheduleColorChange]);

  const startGame = useCallback(() => {
    setScore(0);
    scoreRef.current = 0;
    speed.current = INITIAL_SPEED;
    setRotation(0);
    setBaseColorIndex(getRandomColorIndex());
    setSpinnerColorIndex(getRandomColorIndex(baseColorIndex));
    setGameState('playing');
    lastTimestamp.current = 0;
    
    stopGameLoop();
    animationFrameId.current = requestAnimationFrame(gameLoop);
    scheduleColorChange();
  }, [gameLoop, scheduleColorChange, baseColorIndex, stopGameLoop]);

  const handleTap = useCallback(() => {
    if (isPaused) return;
    if (gameState === 'idle' || gameState === 'gameover') {
      startGame();
      return;
    }

    if (gameState === 'playing') {
      if (baseColorIndex === spinnerColorIndex) {
        const newScore = score + 1;
        setScore(newScore);
        scoreRef.current = newScore;
        speed.current = INITIAL_SPEED + newScore * SPEED_INCREMENT;
        
        const newBaseColor = getRandomColorIndex(baseColorIndex);
        setBaseColorIndex(newBaseColor);
        if(spinnerColorIndex === newBaseColor) setSpinnerColorIndex(getRandomColorIndex(newBaseColor));

      } else {
        gameOver();
      }
    }
  }, [gameState, baseColorIndex, spinnerColorIndex, score, startGame, gameOver, isPaused]);

  useEffect(() => stopGameLoop, [stopGameLoop]);

  return { gameState, score, baseColorIndex, spinnerColorIndex, rotation, handleTap };
};

export default useColorClashLogic;