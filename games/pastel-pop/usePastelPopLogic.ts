import { useState, useEffect, useCallback, useRef } from 'react';
import { COLORS } from './components/Block';

const GRID_SIZE = 8;
const MIN_GROUP_SIZE = 3;

export interface BlockData {
  id: number;
  colorIndex: number;
}

interface PastelPopLogicProps {
    onGameOver: (score: number) => void;
    isPaused: boolean;
}

const createGrid = (): (BlockData | null)[][] => {
  return Array.from({ length: GRID_SIZE }, () =>
    Array.from({ length: GRID_SIZE }, () => ({
      id: Math.random(),
      colorIndex: Math.floor(Math.random() * COLORS.length),
    }))
  );
};

const usePastelPopLogic = ({ onGameOver, isPaused }: PastelPopLogicProps) => {
  const [grid, setGrid] = useState<(BlockData | null)[][]>(createGrid());
  const [selectedGroup, setSelectedGroup] = useState<[number, number][]>([]);
  const [score, setScore] = useState(0);
  const scoreRef = useRef(score);
  scoreRef.current = score;

  const findConnectedBlocks = useCallback((row: number, col: number): [number, number][] => {
    if (row < 0 || row >= GRID_SIZE || col < 0 || col >= GRID_SIZE || !grid[row][col]) {
      return [];
    }

    const targetColor = grid[row][col]!.colorIndex;
    const stack: [number, number][] = [[row, col]];
    const visited = new Set<string>();
    const group: [number, number][] = [];

    while (stack.length > 0) {
      const [r, c] = stack.pop()!;
      const key = `${r},${c}`;

      if (r < 0 || r >= GRID_SIZE || c < 0 || c >= GRID_SIZE || visited.has(key) || !grid[r][c] || grid[r][c]!.colorIndex !== targetColor) {
        continue;
      }
      
      visited.add(key);
      group.push([r, c]);

      stack.push([r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]);
    }

    return group;
  }, [grid]);

  const handleBlockHover = (row: number, col: number) => {
    if (isPaused) return;
    if (row === -1) { // Handle mouse leave
      setSelectedGroup([]);
      return;
    }
    const group = findConnectedBlocks(row, col);
    if (group.length >= MIN_GROUP_SIZE) {
      setSelectedGroup(group);
    } else {
      setSelectedGroup([]);
    }
  };

  const popBlocks = (group: [number, number][]) => {
    if (isPaused || group.length < MIN_GROUP_SIZE) return;

    const newGrid = grid.map(r => [...r]);
    group.forEach(([r, c]) => {
      newGrid[r][c] = null;
    });
    
    // Gravity
    for (let c = 0; c < GRID_SIZE; c++) {
      let emptyRow = GRID_SIZE - 1;
      for (let r = GRID_SIZE - 1; r >= 0; r--) {
        if (newGrid[r][c]) {
          if (emptyRow !== r) {
            [newGrid[emptyRow][c], newGrid[r][c]] = [newGrid[r][c], newGrid[emptyRow][c]];
          }
          emptyRow--;
        }
      }
    }

    // Refill with new blocks from the top
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        if (newGrid[r][c] === null) {
          newGrid[r][c] = {
            id: Math.random(),
            colorIndex: Math.floor(Math.random() * COLORS.length),
          };
        }
      }
    }

    setGrid(newGrid);
    
    // New balanced scoring logic
    const baseScore = 50;
    const bonusPerBlock = 25;
    const scoreForThisMove = baseScore + (group.length - MIN_GROUP_SIZE) * bonusPerBlock;
    setScore(prev => prev + scoreForThisMove);

    setSelectedGroup([]);
  };

  const checkForMoves = useCallback((): boolean => {
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        if (grid[r][c]) {
          const group = findConnectedBlocks(r, c);
          if (group.length >= MIN_GROUP_SIZE) {
            return true;
          }
        }
      }
    }
    return false;
  }, [grid, findConnectedBlocks]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setTimeout(() => {
        if (grid.flat().every(cell => cell !== null) && !checkForMoves()) {
            onGameOver(scoreRef.current);
        }
    }, 500);
    return () => clearTimeout(timer);
  }, [grid, checkForMoves, onGameOver, isPaused]);

  return { grid, score, handleBlockHover, popBlocks, selectedGroup };
};

export default usePastelPopLogic;