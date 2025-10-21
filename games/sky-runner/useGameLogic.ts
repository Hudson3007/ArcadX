
import React, { useState, useEffect, useRef, useCallback, useContext } from 'react';
import { getHighScore } from '../../services/storageService';
import { AppContext } from '../../App';

// Game constants
const PLAYER_X_POSITION = 50;
const PLAYER_INITIAL_Y = 0;
const PLAYER_WIDTH = 60; // Adjusted for new sprite
const PLAYER_HEIGHT = 70; // Adjusted for new sprite
const JUMP_VELOCITY = 16; // Lowered for a less floaty jump
const GRAVITY = -0.9; // Increased for a faster fall
const GAME_SPEED_START = 5;
const GAME_SPEED_INCREMENT = 0.001;
const OBSTACLE_INTERVAL_MIN = 800;
const OBSTACLE_INTERVAL_MAX = 2000;
const OBSTACLE_WIDTH_MIN = 30;
const OBSTACLE_WIDTH_MAX = 50;
const OBSTACLE_HEIGHT_MIN = 30;
const OBSTACLE_HEIGHT_MAX = 60;

interface PlayerState {
  position: { x: number; y: number };
  velocity: { y: number };
  isJumping: boolean;
}

interface ObstacleState {
  id: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
  scored: boolean;
}

interface UseGameLogicProps {
  onGameOver: (score: number) => void;
  // Fix: The React namespace was missing for React.RefObject. Importing React above fixes this.
  gameContainerRef: React.RefObject<HTMLDivElement>;
  isPaused: boolean;
}

const useGameLogic = ({ onGameOver, gameContainerRef, isPaused }: UseGameLogicProps) => {
  const context = useContext(AppContext);
  const [isInitialState, setIsInitialState] = useState(true);
  const [isGameRunning, setIsGameRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const [player, setPlayer] = useState<PlayerState>({
    position: { x: PLAYER_X_POSITION, y: PLAYER_INITIAL_Y },
    velocity: { y: 0 },
    isJumping: false,
  });

  const [obstacles, setObstacles] = useState<ObstacleState[]>([]);

  // Fix: Initialize useRef with null. The overload of useRef without an argument might not be supported in the project's environment, causing the "Expected 1 arguments, but got 0" error.
  const gameLoopRef = useRef<number | null>(null);
  const gameSpeedRef = useRef(GAME_SPEED_START);
  const timeToNextObstacleRef = useRef(0);
  const scoreRef = useRef(0);
  const isGameRunningRef = useRef(isGameRunning);
  isGameRunningRef.current = isGameRunning;

  useEffect(() => {
    // FIX: getHighScore requires a username. Get it from context.
    if (context?.currentUser) {
      setHighScore(getHighScore(context.currentUser.username, 'sky_runner'));
    }
  }, [context?.currentUser]);

  const resetGame = useCallback(() => {
    setIsInitialState(false);
    setIsGameRunning(true);
    setScore(0);
    scoreRef.current = 0;
    setPlayer({
      position: { x: PLAYER_X_POSITION, y: PLAYER_INITIAL_Y },
      velocity: { y: 0 },
      isJumping: false,
    });
    setObstacles([]);
    gameSpeedRef.current = GAME_SPEED_START;
    timeToNextObstacleRef.current = OBSTACLE_INTERVAL_MAX;
  }, []);

  const handleJump = useCallback(() => {
    if (isPaused) return;
    if (isInitialState) {
      resetGame();
      return;
    }
    if (!isGameRunningRef.current) return;

    setPlayer(p => {
      if (p.position.y === PLAYER_INITIAL_Y) { // Can only jump from the ground
        return { ...p, velocity: { y: JUMP_VELOCITY }, isJumping: true };
      }
      return p;
    });
  }, [isInitialState, resetGame, isPaused]);
  
  useEffect(() => {
    const container = gameContainerRef.current;
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        handleJump();
      }
    };

    if (container) {
      container.addEventListener('click', handleJump);
      container.addEventListener('touchstart', handleJump, { passive: true });
      window.addEventListener('keydown', handleKeyDown);
      container.focus();
    }
    return () => {
      if (container) {
        container.removeEventListener('click', handleJump);
        container.removeEventListener('touchstart', handleJump);
      }
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [gameContainerRef, handleJump]);

  const gameLoop = useCallback((timestamp: number) => {
    if (!isGameRunningRef.current) {
        gameLoopRef.current = requestAnimationFrame(gameLoop);
        return;
    }

    if (isPaused) {
        gameLoopRef.current = requestAnimationFrame(gameLoop);
        return;
    }
    
    const gameWidth = gameContainerRef.current?.clientWidth || window.innerWidth;

    // Update Player Position (Gravity)
    setPlayer(p => {
      let newY = p.position.y + p.velocity.y;
      let newVelY = p.velocity.y + GRAVITY;
      let newIsJumping = p.isJumping;

      if (newY <= PLAYER_INITIAL_Y) {
        newY = PLAYER_INITIAL_Y;
        newVelY = 0;
        newIsJumping = false;
      }
      
      const playerBox = { x: p.position.x, y: newY, width: PLAYER_WIDTH, height: PLAYER_HEIGHT };

      for (const obstacle of obstacles) {
          const obstacleBox = { x: obstacle.position.x, y: obstacle.position.y, width: obstacle.size.width, height: obstacle.size.height };
          if (
              playerBox.x < obstacleBox.x + obstacleBox.width &&
              playerBox.x + playerBox.width > obstacleBox.x &&
              playerBox.y < obstacleBox.y + obstacleBox.height &&
              playerBox.y + playerBox.height > obstacleBox.y
          ) {
              if(isGameRunningRef.current) {
                  setIsGameRunning(false);
                  onGameOver(scoreRef.current);
              }
              return p; // Return current player state without updating
          }
      }

      return { ...p, position: { ...p.position, y: newY }, velocity: { y: newVelY }, isJumping: newIsJumping };
    });

    // Update Obstacles and Score
    let scoreGained = 0;
    const updatedObstacles = obstacles.map(o => {
        const newPositionX = o.position.x - gameSpeedRef.current;
        let hasScored = o.scored;
        if (!hasScored && (newPositionX + o.size.width) < PLAYER_X_POSITION) {
            scoreGained++;
            hasScored = true;
        }
        return { ...o, position: { ...o.position, x: newPositionX }, scored: hasScored };
    });

    if (scoreGained > 0) {
        scoreRef.current += scoreGained;
        setScore(scoreRef.current);
    }
    
    timeToNextObstacleRef.current -= 16.67;
    if (timeToNextObstacleRef.current <= 0) {
        updatedObstacles.push({
          id: Date.now(),
          position: { x: gameWidth, y: PLAYER_INITIAL_Y },
          size: {
            width: OBSTACLE_WIDTH_MIN + Math.random() * (OBSTACLE_WIDTH_MAX - OBSTACLE_WIDTH_MIN),
            height: OBSTACLE_HEIGHT_MIN + Math.random() * (OBSTACLE_HEIGHT_MAX - OBSTACLE_HEIGHT_MIN),
          },
          scored: false,
        });
        timeToNextObstacleRef.current = (OBSTACLE_INTERVAL_MIN + Math.random() * (OBSTACLE_INTERVAL_MAX - OBSTACLE_INTERVAL_MIN)) / (gameSpeedRef.current / GAME_SPEED_START);
    }
    
    setObstacles(updatedObstacles.filter(o => o.position.x > -o.size.width));
    
    // Update Speed
    gameSpeedRef.current += GAME_SPEED_INCREMENT;
    
    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }, [onGameOver, gameContainerRef, obstacles, isPaused]);

  useEffect(() => {
    if (isGameRunning) {
      gameLoopRef.current = requestAnimationFrame(gameLoop);
    }
    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [isGameRunning, gameLoop]);

  return { player, obstacles, score, highScore, isGameRunning, isInitialState };
};

export default useGameLogic;