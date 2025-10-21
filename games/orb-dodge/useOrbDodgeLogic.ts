// Fix: The React namespace was missing for React.RefObject.
import React, { useState, useEffect, useRef, useCallback } from 'react';

// Type definitions
export type CollectibleType = 'slow-time' | 'phase-shift';
export type GameState = 'idle' | 'playing' | 'gameover';
export type PowerUpState = { type: CollectibleType | null; duration: number; timeLeft: number };

interface GameObject {
  id: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
}
export interface PlayerState extends GameObject { }
export interface ObstacleState extends GameObject { dodged: boolean; }
export interface CollectibleState extends GameObject { type: CollectibleType; }

interface UseOrbDodgeLogicProps {
  onGameOver: (score: number) => void;
  gameContainerRef: React.RefObject<HTMLDivElement>;
  isPaused: boolean;
}

// Game Constants
const PLAYER_SIZE = 30;
const PLAYER_Y_POSITION = 85; // % from top
const PLAYER_SPEED = 400; // pixels per second
const OBSTACLE_MIN_WIDTH = 40;
const OBSTACLE_MAX_WIDTH = 80;
const OBSTACLE_HEIGHT = 20;
const COLLECTIBLE_SIZE = 20;
const BASE_GAME_SPEED = 150; // pixels per second
const POWERUP_DURATION = 5000; // 5 seconds in ms

const useOrbDodgeLogic = ({ onGameOver, gameContainerRef, isPaused }: UseOrbDodgeLogicProps) => {
  const [gameState, setGameState] = useState<GameState>('idle');
  const [player, setPlayer] = useState<PlayerState>({ id: 0, position: { x: 50, y: PLAYER_Y_POSITION }, size: { width: PLAYER_SIZE, height: PLAYER_SIZE }});
  const [obstacles, setObstacles] = useState<ObstacleState[]>([]);
  const [collectibles, setCollectibles] = useState<CollectibleState[]>([]);
  const [score, setScore] = useState(0);
  const [activePowerUp, setActivePowerUp] = useState<PowerUpState>({ type: null, duration: 0, timeLeft: 0 });

  const gameLoopRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const timeToNextObstacleRef = useRef(1000);
  const timeToNextCollectibleRef = useRef(2000);
  const gameSpeed = useRef(BASE_GAME_SPEED);
  const scoreRef = useRef(score);
  scoreRef.current = score;

  const movePlayer = useCallback((deltaX: number) => {
    setPlayer(p => {
      // Create a 10% margin on each side to prevent corner camping
      const L_BOUND = 10;
      const R_BOUND = 90;
      const newX = Math.max(L_BOUND, Math.min(R_BOUND, p.position.x + deltaX));
      return { ...p, position: { ...p.position, x: newX } };
    });
  }, []);

  const resetGame = useCallback(() => {
    setPlayer({ id: 0, position: { x: 50, y: PLAYER_Y_POSITION }, size: { width: PLAYER_SIZE, height: PLAYER_SIZE }});
    setObstacles([]);
    setCollectibles([]);
    setScore(0);
    scoreRef.current = 0;
    setActivePowerUp({ type: null, duration: 0, timeLeft: 0 });
    gameSpeed.current = BASE_GAME_SPEED;
    timeToNextObstacleRef.current = 1500;
    timeToNextCollectibleRef.current = 2500;
    lastTimeRef.current = 0;
    setGameState('playing');
  }, []);

  const handleInteraction = useCallback((e: TouchEvent | MouseEvent) => {
    if (gameState === 'idle' || gameState === 'gameover') {
      resetGame();
    }
  }, [gameState, resetGame]);

  useEffect(() => {
    const container = gameContainerRef.current;
    if (!container) return;

    // Touch controls
    let lastTouchX: number | null = null;
    const handleTouchStart = (e: TouchEvent) => {
      if (isPaused) return;
      e.preventDefault();
      handleInteraction(e);
      lastTouchX = e.touches[0].clientX;
    };
    const handleTouchMove = (e: TouchEvent) => {
      if (isPaused) return;
      e.preventDefault();
      if (lastTouchX !== null) {
        const deltaX = e.touches[0].clientX - lastTouchX;
        const gameWidth = container.clientWidth;
        movePlayer((deltaX / gameWidth) * 100);
        lastTouchX = e.touches[0].clientX;
      }
    };
    const handleTouchEnd = () => { lastTouchX = null; };

    // Keyboard controls
    const keysPressed = new Set<string>();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        keysPressed.add(e.key);
      }
      if (e.key === ' ' || e.key === 'Enter') {
        if (gameState === 'idle' || gameState === 'gameover') {
            e.preventDefault();
            resetGame();
        }
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => keysPressed.delete(e.key);

    const keyMovementLoop = () => {
        if (gameState === 'playing' && !isPaused) {
            if (keysPressed.has('ArrowLeft')) movePlayer(-PLAYER_SPEED * (16/1000) / container.clientWidth * 100);
            if (keysPressed.has('ArrowRight')) movePlayer(PLAYER_SPEED * (16/1000) / container.clientWidth * 100);
        }
        requestAnimationFrame(keyMovementLoop);
    };
    keyMovementLoop();

    container.addEventListener('touchstart', handleTouchStart, { passive: false });
    container.addEventListener('touchmove', handleTouchMove, { passive: false });
    container.addEventListener('touchend', handleTouchEnd);
    container.addEventListener('click', handleInteraction);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    container.focus();

    return () => {
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchmove', handleTouchMove);
      container.removeEventListener('touchend', handleTouchEnd);
      container.removeEventListener('click', handleInteraction);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [gameContainerRef, gameState, movePlayer, resetGame, handleInteraction, isPaused]);

  const gameLoop = useCallback((time: number) => {
    if (gameState !== 'playing') {
      lastTimeRef.current = time;
      gameLoopRef.current = requestAnimationFrame(gameLoop);
      return;
    }

    if (isPaused) {
        lastTimeRef.current = time; // This prevents a large deltaTime jump when resuming
        gameLoopRef.current = requestAnimationFrame(gameLoop);
        return;
    }
    
    if (!lastTimeRef.current) lastTimeRef.current = time;
    const deltaTime = time - lastTimeRef.current;
    lastTimeRef.current = time;

    const gameWidth = gameContainerRef.current?.clientWidth || window.innerWidth;
    const gameHeight = gameContainerRef.current?.clientHeight || window.innerHeight;
    
    // Power-up logic
    let currentSpeed = gameSpeed.current;
    if (activePowerUp.type) {
      const timeLeft = activePowerUp.timeLeft - deltaTime;
      if (timeLeft <= 0) {
        setActivePowerUp({ type: null, duration: 0, timeLeft: 0 });
      } else {
        setActivePowerUp(p => ({ ...p, timeLeft }));
        if (activePowerUp.type === 'slow-time') currentSpeed *= 0.5;
      }
    }

    // Spawn new objects
    timeToNextObstacleRef.current -= deltaTime;
    if (timeToNextObstacleRef.current <= 0) {
      const spawnPatternChance = Math.random();
      // After score 15, introduce wall patterns that block the sides
      if (spawnPatternChance < 0.25 && scoreRef.current > 15) {
          const gapWidth = PLAYER_SIZE * 3 + Math.random() * 20; // A gap for the player
          const gapX = Math.random() * (gameWidth - gapWidth);
          
          const leftWallWidth = gapX;
          const rightWallX = gapX + gapWidth;
          const rightWallWidth = gameWidth - rightWallX;

          const newObstacles: ObstacleState[] = [];
          if (leftWallWidth > OBSTACLE_MIN_WIDTH / 2) {
               newObstacles.push({ id: time, dodged: false, size: { width: leftWallWidth, height: OBSTACLE_HEIGHT }, position: { x: 0, y: -OBSTACLE_HEIGHT }});
          }
          if (rightWallWidth > OBSTACLE_MIN_WIDTH / 2) {
              newObstacles.push({ id: time + 1, dodged: false, size: { width: rightWallWidth, height: OBSTACLE_HEIGHT }, position: { x: rightWallX, y: -OBSTACLE_HEIGHT }});
          }
          if(newObstacles.length > 0) setObstacles(prev => [...prev, ...newObstacles]);

      } else {
          // Spawn a single obstacle
          const width = OBSTACLE_MIN_WIDTH + Math.random() * (OBSTACLE_MAX_WIDTH - OBSTACLE_MIN_WIDTH);
          setObstacles(prev => [...prev, { id: time, dodged: false, size: { width, height: OBSTACLE_HEIGHT }, position: { x: Math.random() * (gameWidth - width), y: -OBSTACLE_HEIGHT }}]);
      }
      timeToNextObstacleRef.current = Math.max(300, 1500 - scoreRef.current * 10);
    }

    timeToNextCollectibleRef.current -= deltaTime;
    if (timeToNextCollectibleRef.current <= 0) {
        const rand = Math.random();
        // 15% chance to spawn a power-up.
        if (rand > 0.85) { 
            const type: CollectibleType = rand > 0.925 ? 'phase-shift' : 'slow-time';
            setCollectibles(prev => [...prev, { id: time, type, size: { width: COLLECTIBLE_SIZE, height: COLLECTIBLE_SIZE }, position: { x: Math.random() * (gameWidth - COLLECTIBLE_SIZE), y: -COLLECTIBLE_SIZE }}]);
        }
        timeToNextCollectibleRef.current = Math.max(1000, 3000 - scoreRef.current * 5);
    }
    
    // Move existing objects and update score for dodged obstacles
    const playerYPositionPx = (player.position.y / 100) * gameHeight;
    // FIX: Make moveFn generic to preserve all properties of the object being moved.
    const moveFn = <T extends GameObject>(o: T): T => ({ ...o, position: { ...o.position, y: o.position.y + currentSpeed * (deltaTime / 1000) }});

    setObstacles(prev => {
        let scoreToAdd = 0;
        const updatedObstacles = prev.map(obs => {
            const newObs = moveFn(obs);
            if (!obs.dodged && newObs.position.y > playerYPositionPx) {
                scoreToAdd++;
                return { ...newObs, dodged: true };
            }
            return newObs;
        });

        if (scoreToAdd > 0) {
            setScore(s => {
                const newTotal = s + scoreToAdd;
                scoreRef.current = newTotal; // Keep ref in sync
                gameSpeed.current = BASE_GAME_SPEED + newTotal * 0.5;
                return newTotal;
            });
        }

        return updatedObstacles.filter(o => o.position.y < gameHeight);
    });
    setCollectibles(prev => prev.map(moveFn).filter(o => o.position.y < gameHeight));
    
    // Collision detection
    const playerRect = {
        x: (player.position.x / 100) * gameWidth - player.size.width / 2,
        y: (player.position.y / 100) * gameHeight - player.size.height / 2,
        ...player.size
    };
    
    for (const obs of obstacles) {
        if (activePowerUp.type !== 'phase-shift' &&
            playerRect.x < obs.position.x + obs.size.width &&
            playerRect.x + playerRect.width > obs.position.x &&
            playerRect.y < obs.position.y + obs.size.height &&
            playerRect.y + playerRect.height > obs.position.y) {
            setGameState('gameover');
            onGameOver(scoreRef.current);
            return;
        }
    }

    const remainingCollectibles = [];
    for (const col of collectibles) {
      if (
        playerRect.x < col.position.x + col.size.width &&
        playerRect.x + playerRect.width > col.position.x &&
        playerRect.y < col.position.y + col.size.height &&
        playerRect.y + playerRect.height > col.position.y
      ) {
        setActivePowerUp({ type: col.type, duration: POWERUP_DURATION, timeLeft: POWERUP_DURATION });
      } else {
        remainingCollectibles.push(col);
      }
    }
    setCollectibles(remainingCollectibles);

    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }, [gameState, gameContainerRef, player, obstacles, collectibles, activePowerUp, onGameOver, isPaused]);

  useEffect(() => {
    gameLoopRef.current = requestAnimationFrame(gameLoop);
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [gameLoop]);

  return { gameState, player, obstacles, collectibles, score, activePowerUp };
};

export default useOrbDodgeLogic;
