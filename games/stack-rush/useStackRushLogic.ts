import { useState, useRef, useCallback, useEffect } from 'react';

// Game Constants
const BLOCK_HEIGHT = 20;
const INITIAL_BLOCK_WIDTH = 150;
const MIN_BLOCK_WIDTH = 10;
const INITIAL_SPEED = 100; // pixels per second - REDUCED from 150
const SPEED_INCREMENT = 5; // pixels per second per point - REDUCED from 8

type GameState = 'idle' | 'playing' | 'gameover';

interface Block {
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
}

interface MovingBlock extends Block {
  direction: 1 | -1;
}

interface UseStackRushLogicProps {
  onGameOver: (score: number) => void;
  isPaused: boolean;
}

const useStackRushLogic = ({ onGameOver, isPaused }: UseStackRushLogicProps) => {
  const [gameState, setGameState] = useState<GameState>('idle');
  const [stack, setStack] = useState<Block[]>([]);
  const [currentBlock, setCurrentBlock] = useState<MovingBlock | null>(null);
  const [score, setScore] = useState(0);
  const [cameraY, setCameraY] = useState(0);

  const animationFrameId = useRef<number | null>(null);
  const lastTimestamp = useRef(0);
  const speed = useRef(INITIAL_SPEED);
  const scoreRef = useRef(score);
  scoreRef.current = score;

  const getNextColor = (level: number) => {
    return `hsl(${180 + level * 15}, 80%, 60%)`;
  };

  const startGame = useCallback(() => {
    const gameWidth = window.innerWidth;
    const initialX = (gameWidth - INITIAL_BLOCK_WIDTH) / 2;

    const baseBlock: Block = {
      x: initialX,
      y: 0,
      width: INITIAL_BLOCK_WIDTH,
      height: BLOCK_HEIGHT,
      color: getNextColor(0),
    };
    
    setStack([baseBlock]);
    setCurrentBlock({
      ...baseBlock,
      y: BLOCK_HEIGHT,
      direction: 1,
      color: getNextColor(1),
    });
    
    setScore(0);
    scoreRef.current = 0;
    speed.current = INITIAL_SPEED;
    setCameraY(0);
    setGameState('playing');
    lastTimestamp.current = 0;
  }, []);

  const stopGameLoop = useCallback(() => {
    if (animationFrameId.current) {
      cancelAnimationFrame(animationFrameId.current);
      animationFrameId.current = null;
    }
  }, []);

  const gameLoop = useCallback((timestamp: number) => {
    if (lastTimestamp.current === 0) lastTimestamp.current = timestamp;

    if (!isPaused) {
      const deltaTime = (timestamp - lastTimestamp.current) / 1000;

      setCurrentBlock(prevBlock => {
        if (!prevBlock) return null;

        const gameWidth = window.innerWidth;
        let newX = prevBlock.x + prevBlock.direction * speed.current * deltaTime;
        let newDirection = prevBlock.direction;

        if (newX < 0) {
          newX = 0;
          newDirection = 1;
        } else if (newX + prevBlock.width > gameWidth) {
          newX = gameWidth - prevBlock.width;
          newDirection = -1;
        }

        return { ...prevBlock, x: newX, direction: newDirection };
      });
    }

    lastTimestamp.current = timestamp;
    animationFrameId.current = requestAnimationFrame(gameLoop);
  }, [isPaused]);

  useEffect(() => {
    if (gameState === 'playing' && !animationFrameId.current) {
      animationFrameId.current = requestAnimationFrame(gameLoop);
    } else if (gameState !== 'playing') {
      stopGameLoop();
    }
    return stopGameLoop;
  }, [gameState, gameLoop, stopGameLoop]);

  const handleTap = useCallback(() => {
    if (isPaused) return;

    if (gameState === 'idle' || gameState === 'gameover') {
      startGame();
      return;
    }

    if (gameState === 'playing' && currentBlock) {
      const prevBlock = stack[stack.length - 1];
      
      const overlapStart = Math.max(currentBlock.x, prevBlock.x);
      const overlapEnd = Math.min(currentBlock.x + currentBlock.width, prevBlock.x + prevBlock.width);
      const overlapWidth = overlapEnd - overlapStart;

      if (overlapWidth < MIN_BLOCK_WIDTH) {
        setGameState('gameover');
        onGameOver(scoreRef.current);
        return;
      }

      const newScore = score + 1;
      setScore(newScore);
      scoreRef.current = newScore;
      speed.current = INITIAL_SPEED + newScore * SPEED_INCREMENT;
      
      const newBlock: Block = {
        x: overlapStart,
        y: currentBlock.y,
        width: overlapWidth,
        height: BLOCK_HEIGHT,
        color: currentBlock.color,
      };

      const newStack = [...stack, newBlock];
      setStack(newStack);

      setCurrentBlock({
        ...currentBlock,
        y: currentBlock.y + BLOCK_HEIGHT,
        width: overlapWidth,
        color: getNextColor(newScore + 1),
      });

      // Adjust camera if stack is high
      if (newStack.length > 5) {
        setCameraY(prev => prev + BLOCK_HEIGHT);
      }
    }
  }, [gameState, currentBlock, stack, score, onGameOver, startGame, isPaused]);

  return { stack, currentBlock, gameState, score, cameraY, handleTap };
};

export default useStackRushLogic;