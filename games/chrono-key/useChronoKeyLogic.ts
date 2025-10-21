
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { wordlist } from './wordlist';

type GameState = 'idle' | 'playing' | 'gameover';

interface Word {
  id: number;
  text: string;
  x: number; // percentage
  y: number; // pixels
}

interface UseChronoKeyLogicProps {
  onGameOver: (score: number) => void;
  gameContainerRef: React.RefObject<HTMLDivElement>;
  isPaused: boolean;
}

const INITIAL_LIVES = 3;
const INITIAL_SPEED = 40; // pixels per second
const INITIAL_SPAWN_RATE = 3000; // ms

const useChronoKeyLogic = ({ onGameOver, gameContainerRef, isPaused }: UseChronoKeyLogicProps) => {
  const [gameState, setGameState] = useState<GameState>('idle');
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(INITIAL_LIVES);
  const [words, setWords] = useState<Word[]>([]);

  const gameLoopRef = useRef<number | null>(null);
  const lastTimeRef = useRef(0);
  const timeToNextWordRef = useRef(INITIAL_SPAWN_RATE);
  
  const scoreRef = useRef(score);
  scoreRef.current = score;
  
  const livesRef = useRef(lives);
  livesRef.current = lives;

  const spawnWord = useCallback(() => {
    const text = wordlist[Math.floor(Math.random() * wordlist.length)];
    const newWord: Word = {
      id: Date.now() + Math.random(),
      text,
      x: 10 + Math.random() * 80,
      y: 0,
    };
    setWords(prev => [...prev, newWord]);
  }, []);

  const startGame = useCallback(() => {
    setScore(0);
    scoreRef.current = 0;
    setLives(INITIAL_LIVES);
    livesRef.current = INITIAL_LIVES;
    setWords([]);
    timeToNextWordRef.current = INITIAL_SPAWN_RATE;
    lastTimeRef.current = 0;
    setGameState('playing');
    spawnWord();
  }, [spawnWord]);

  const stopGame = useCallback(() => {
    if (gameState === 'gameover') return;
    setGameState('gameover');
    onGameOver(scoreRef.current);
  }, [onGameOver, gameState]);
  
  const gameLoop = useCallback((time: number) => {
    if (lastTimeRef.current === 0) lastTimeRef.current = time;
    
    if (isPaused || gameState !== 'playing') {
      lastTimeRef.current = time;
    } else {
      const deltaTime = time - lastTimeRef.current;
      lastTimeRef.current = time;
      
      const containerHeight = gameContainerRef.current?.clientHeight || window.innerHeight;
      const speed = INITIAL_SPEED + scoreRef.current * 1.5;

      // Move words and check for misses
      setWords(prevWords => {
        const newWords: Word[] = [];
        let livesLost = 0;
        for (const word of prevWords) {
          const newY = word.y + (speed / 1000) * deltaTime;
          if (newY > containerHeight) {
            livesLost++;
          } else {
            newWords.push({ ...word, y: newY });
          }
        }
        if (livesLost > 0) {
          setLives(prev => prev - livesLost);
          livesRef.current -= livesLost;
        }
        return newWords;
      });

      // Spawn new words
      timeToNextWordRef.current -= deltaTime;
      if (timeToNextWordRef.current <= 0) {
        spawnWord();
        const spawnRate = Math.max(800, INITIAL_SPAWN_RATE - scoreRef.current * 30);
        timeToNextWordRef.current = spawnRate;
      }
    }
    
    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }, [isPaused, gameState, gameContainerRef, spawnWord]);
  
  useEffect(() => {
      if (lives <= 0 && gameState === 'playing') {
          stopGame();
      }
  }, [lives, gameState, stopGame]);

  useEffect(() => {
    gameLoopRef.current = requestAnimationFrame(gameLoop);
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [gameLoop]);

  const handleCorrectWord = (typedWord: string): boolean => {
    const wordIndex = words.findIndex(w => w.text === typedWord);
    if (wordIndex !== -1) {
      setWords(prev => prev.filter((_, i) => i !== wordIndex));
      setScore(prev => {
          const newScore = prev + 1;
          scoreRef.current = newScore;
          return newScore;
      });
      return true;
    }
    return false;
  };
  
  return { gameState, score, lives, words, handleCorrectWord, startGame };
};

export default useChronoKeyLogic;
