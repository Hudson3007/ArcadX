
import { useState, useEffect, useCallback, useRef, useContext } from 'react';
// FIX: Corrected import path from ../../../ to ../../
import { AppContext } from '../../App';
import { initAudio, playTone } from '../../../services/soundService';

type GameState = 'idle' | 'showing' | 'playing' | 'gameover';

const SEQUENCE_DELAY = 600; // ms between showing each shard
const INPUT_TIMEOUT = 3000; // ms to make a move before game over
const SHARD_FREQUENCIES = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5 tones

export const useEchoShardLogic = ({ onGameOver, isPaused }: { onGameOver: (score: number) => void; isPaused: boolean }) => {
  const context = useContext(AppContext);
  const soundEnabled = context?.soundEnabled ?? false;

  const [gameState, setGameState] = useState<GameState>('idle');
  const [sequence, setSequence] = useState<number[]>([]);
  const [playerSequence, setPlayerSequence] = useState<number[]>([]);
  const [activeShard, setActiveShard] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const scoreRef = useRef(score);
  scoreRef.current = score;
  
  const timeoutsRef = useRef<number[]>([]);
  const sequenceIndexRef = useRef(0);

  const cleanupTimeouts = useCallback(() => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
  }, []);

  const startGame = () => {
    cleanupTimeouts();
    setSequence([]);
    setPlayerSequence([]);
    setScore(0);
    setGameState('showing');
  };

  const nextRound = useCallback(() => {
    cleanupTimeouts();
    setPlayerSequence([]);
    const nextShard = Math.floor(Math.random() * 4);
    setSequence(prev => [...prev, nextShard]);
    setGameState('showing');
  }, [cleanupTimeouts]);

  const showSequence = useCallback(() => {
      let delay = 0;
      for (let i = sequenceIndexRef.current; i < sequence.length; i++) {
        const shardIndex = sequence[i];
        timeoutsRef.current.push(window.setTimeout(() => {
          if (isPaused) return;
          setActiveShard(shardIndex);
          if (soundEnabled) playTone(SHARD_FREQUENCIES[shardIndex]);
          sequenceIndexRef.current = i + 1;
        }, delay));
        delay += SEQUENCE_DELAY / 2;
        timeoutsRef.current.push(window.setTimeout(() => {
          if (isPaused) return;
          setActiveShard(null);
        }, delay));
        delay += SEQUENCE_DELAY / 2;
      }
      timeoutsRef.current.push(window.setTimeout(() => {
        if (isPaused) return;
        setGameState('playing');
      }, delay));
  }, [sequence, isPaused, soundEnabled]);


  // Effect for showing the sequence
  useEffect(() => {
    if (isPaused || gameState !== 'showing') {
        cleanupTimeouts();
        return;
    }
    
    if (sequence.length === 0) { // First round
        timeoutsRef.current.push(window.setTimeout(() => nextRound(), 500));
    } else {
        sequenceIndexRef.current = 0;
        showSequence();
    }

    return cleanupTimeouts;
  }, [gameState, sequence, nextRound, isPaused, showSequence, cleanupTimeouts]);

  // Effect for handling player input timeout
  useEffect(() => {
    if (gameState === 'playing' && !isPaused) {
      const timeoutId = window.setTimeout(() => {
        setGameState('gameover');
      }, INPUT_TIMEOUT);
      timeoutsRef.current.push(timeoutId);
      return () => clearTimeout(timeoutId);
    }
  }, [gameState, playerSequence, isPaused]);

  const handlePlayerClick = (shardIndex: number) => {
    if (gameState !== 'playing' || isPaused) return;

    initAudio(); // Ensure audio context is active on every user input for robustness
    cleanupTimeouts();
    if (soundEnabled) {
        playTone(SHARD_FREQUENCIES[shardIndex]);
    }
    setActiveShard(shardIndex);
    setTimeout(() => setActiveShard(null), 150);

    const newPlayerSequence = [...playerSequence, shardIndex];
    
    if (sequence[newPlayerSequence.length - 1] !== shardIndex) {
      setGameState('gameover');
      return;
    }

    setPlayerSequence(newPlayerSequence);

    if (newPlayerSequence.length === sequence.length) {
      setScore(sequence.length);
      timeoutsRef.current.push(window.setTimeout(() => nextRound(), 800));
    }
  };

  // Game over effect
  useEffect(() => {
    if (gameState === 'gameover') {
      onGameOver(scoreRef.current);
    }
  }, [gameState, onGameOver]);

  return { gameState, score, activeShard, startGame, handlePlayerClick };
};

export default useEchoShardLogic;
