import { useState, useRef, useCallback, useEffect } from 'react';

// --- TYPES ---
type GameState = 'idle' | 'playing' | 'gameover';
interface Problem {
  text: string;
  answer: number;
}
interface Feedback {
  status: 'correct' | 'incorrect' | 'none';
  index: number | null;
}
interface UseQuickMathNeonLogicProps {
  onGameOver: (score: number) => void;
  isPaused: boolean;
}

// --- CONSTANTS ---
const INITIAL_TIME = 8000; // 8 seconds
const MIN_TIME = 2000; // 2 seconds
const TIME_DECREMENT_PER_POINT = 200; // 0.2 seconds

// --- LOGIC HOOK ---
const useQuickMathNeonLogic = ({ onGameOver, isPaused }: UseQuickMathNeonLogicProps) => {
  const [gameState, setGameState] = useState<GameState>('idle');
  const [score, setScore] = useState(0);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [options, setOptions] = useState<number[]>([]);
  const [maxTime, setMaxTime] = useState(INITIAL_TIME);
  const [timeLeft, setTimeLeft] = useState(INITIAL_TIME);
  const [feedback, setFeedback] = useState<Feedback>({ status: 'none', index: null });
  
  const timerRef = useRef<number | null>(null);
  const scoreRef = useRef(score);
  scoreRef.current = score;

  const generateProblem = useCallback((): Problem => {
    const s = scoreRef.current;
    let num1 = Math.floor(Math.random() * 9) + 1;
    let num2 = Math.floor(Math.random() * 9) + 1;
    let num3 = Math.floor(Math.random() * 5) + 1;

    // Difficulty scaling
    if (s < 5) { // Level 1: Simple Addition/Subtraction
      const op = Math.random() > 0.5 ? '+' : '-';
      if (op === '-' && num1 < num2) [num1, num2] = [num2, num1]; // Ensure positive result
      const text = `${num1} ${op} ${num2}`;
      return { text, answer: eval(text) };
    } else if (s < 15) { // Level 2: Simple Multiplication
      num1 = Math.floor(Math.random() * 8) + 2; // Use slightly larger numbers
      num2 = Math.floor(Math.random() * 8) + 2;
      const text = `${num1} × ${num2}`.replace('×', '*');
      return { text: text.replace('*', '×'), answer: eval(text) };
    } else { // Level 3: Order of Operations
      const text = `${num1} + ${num2} × ${num3}`.replace('×', '*');
      return { text: text.replace('*', '×'), answer: eval(text) };
    }
  }, []);
  
  const generateOptions = useCallback((correctAnswer: number) => {
    const opts = new Set([correctAnswer]);
    while (opts.size < 4) {
      const offset = Math.floor(Math.random() * 5) + 1;
      const wrongAnswer = Math.random() > 0.5 ? correctAnswer + offset : Math.max(0, correctAnswer - offset);
      opts.add(wrongAnswer);
    }
    return Array.from(opts).sort(() => Math.random() - 0.5); // Shuffle
  }, []);

  const nextTurn = useCallback(() => {
    const newProblem = generateProblem();
    setProblem(newProblem);
    setOptions(generateOptions(newProblem.answer));
    const newMaxTime = Math.max(MIN_TIME, INITIAL_TIME - scoreRef.current * TIME_DECREMENT_PER_POINT);
    setMaxTime(newMaxTime);
    setTimeLeft(newMaxTime);
    setFeedback({ status: 'none', index: null });
  }, [generateProblem, generateOptions]);

  const startGame = useCallback(() => {
    setScore(0);
    scoreRef.current = 0;
    setGameState('playing');
    nextTurn();
  }, [nextTurn]);

  const handleAnswer = (answer: number, index: number) => {
    if (gameState !== 'playing' || feedback.status !== 'none') return;

    if (answer === problem?.answer) {
      setFeedback({ status: 'correct', index });
      setTimeout(() => {
        const newScore = score + 1;
        setScore(newScore);
        scoreRef.current = newScore;
        nextTurn();
      }, 300);
    } else {
      setFeedback({ status: 'incorrect', index });
      setGameState('gameover');
      onGameOver(scoreRef.current);
    }
  };

  useEffect(() => {
    if (gameState !== 'playing' || isPaused) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = window.setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 100) {
          setGameState('gameover');
          onGameOver(scoreRef.current);
          return 0;
        }
        return prev - 100;
      });
    }, 100);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [gameState, isPaused, onGameOver]);

  return {
    gameState,
    score,
    problem,
    options,
    timerPercentage: (timeLeft / maxTime) * 100,
    feedback,
    handleAnswer,
    startGame,
  };
};

export default useQuickMathNeonLogic;