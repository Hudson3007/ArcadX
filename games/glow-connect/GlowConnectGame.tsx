import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { glowConnectLevels } from './levels';

interface GlowConnectGameProps {
  onGameOver: (score: number) => void;
  isPaused: boolean;
}

type CellData = {
  color: string | null;
  isEndpoint: boolean;
  endpointColor?: string;
  glow?: string;
};
type Grid = CellData[][];
type Path = {
  coords: [number, number][];
  isComplete: boolean;
};

const GlowConnectGame: React.FC<GlowConnectGameProps> = ({ onGameOver, isPaused }) => {
  const [levelIndex, setLevelIndex] = useState(0);
  const [grid, setGrid] = useState<Grid>([]);
  const [paths, setPaths] = useState<Record<string, Path>>({});
  const [isDrawing, setIsDrawing] = useState(false);
  const [activeColor, setActiveColor] = useState<string | null>(null);
  const [isWon, setIsWon] = useState(false);
  
  const gameContainerRef = useRef<HTMLDivElement>(null);
  const level = useMemo(() => glowConnectLevels[levelIndex], [levelIndex]);

  const initializeLevel = useCallback(() => {
    const newGrid: Grid = Array.from({ length: level.gridSize }, () =>
      Array.from({ length: level.gridSize }, () => ({
        color: null,
        isEndpoint: false,
      }))
    );
    const newPaths: Record<string, Path> = {};

    level.pairs.forEach(pair => {
      newGrid[pair.start[0]][pair.start[1]] = { color: pair.color, isEndpoint: true, endpointColor: pair.color, glow: pair.glow };
      newGrid[pair.end[0]][pair.end[1]] = { color: null, isEndpoint: true, endpointColor: pair.color, glow: pair.glow };
      newPaths[pair.color] = { coords: [pair.start], isComplete: false };
    });

    setGrid(newGrid);
    setPaths(newPaths);
    setIsWon(false);
  }, [level]);

  useEffect(() => {
    initializeLevel();
  }, [initializeLevel]);

  const checkWinCondition = useCallback(() => {
    if (Object.keys(paths).length === 0 || level.pairs.length === 0) return false;
    if (Object.keys(paths).length !== level.pairs.length) return false;
    // Fix: Explicitly type `p` as `Path` to help TypeScript's type inference.
    return Object.values(paths).every((p: Path) => p.isComplete);
  }, [paths, level.pairs]);

  useEffect(() => {
    if (checkWinCondition()) {
      setIsWon(true);
      setTimeout(() => {
        const nextLevelIndex = levelIndex + 1;
        if (nextLevelIndex < glowConnectLevels.length) {
          setLevelIndex(nextLevelIndex);
        } else {
          onGameOver(nextLevelIndex);
        }
      }, 1500);
    }
  }, [paths, checkWinCondition, onGameOver, levelIndex]);
  
  const getCellFromEvent = (e: React.PointerEvent<HTMLDivElement>): [number, number] | null => {
      const rect = gameContainerRef.current?.getBoundingClientRect();
      if (!rect) return null;
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cellSize = rect.width / level.gridSize;
      const col = Math.floor(x / cellSize);
      const row = Math.floor(y / cellSize);
      if (row >= 0 && row < level.gridSize && col >= 0 && col < level.gridSize) {
          return [row, col];
      }
      return null;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isPaused || isWon || !e.isPrimary) return;
    const cell = getCellFromEvent(e);
    if (!cell) return;
    const [row, col] = cell;
    const cellData = grid[row][col];

    if (cellData.isEndpoint) {
      const color = cellData.endpointColor!;
      const currentPath = paths[color];
      const newGrid = grid.map(r => [...r]);

      // Erase the old path trail from the grid
      currentPath.coords.forEach(([r, c]) => {
        if (!newGrid[r][c].isEndpoint) {
          newGrid[r][c].color = null;
        }
      });
      
      // If path was complete, clear the color from the other endpoint
      if (currentPath.isComplete) {
        const otherEndpoint = currentPath.coords[0][0] === row && currentPath.coords[0][1] === col
          ? currentPath.coords[currentPath.coords.length - 1]
          : currentPath.coords[0];
        newGrid[otherEndpoint[0]][otherEndpoint[1]].color = null;
      }
      
      // Reset path for new drawing
      currentPath.coords = [[row, col]];
      currentPath.isComplete = false;
      newGrid[row][col].color = color;

      setGrid(newGrid);
      setPaths({ ...paths });
      setActiveColor(color);
      setIsDrawing(true);
    }
  };
  
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDrawing || !activeColor || !e.isPrimary) return;
    const cell = getCellFromEvent(e);
    if (!cell) return;
    
    const [row, col] = cell;
    const path = paths[activeColor];
    const [lastRow, lastCol] = path.coords[path.coords.length - 1];

    if (row === lastRow && col === lastCol) return;

    const isAdjacent = Math.abs(row - lastRow) + Math.abs(col - lastCol) === 1;
    if (!isAdjacent) return;
    
    const cellData = grid[row][col];

    const isBacktracking = path.coords.length > 1 && path.coords[path.coords.length - 2][0] === row && path.coords[path.coords.length - 2][1] === col;
    if (isBacktracking) {
      const newGrid = [...grid];
      const [removedRow, removedCol] = path.coords.pop()!;
      if (!newGrid[removedRow][removedCol].isEndpoint) {
        newGrid[removedRow][removedCol].color = null;
      }
      setGrid(newGrid);
      setPaths({ ...paths });
      return;
    }
    
    const isTargetEndpoint = cellData.isEndpoint && cellData.endpointColor === activeColor;
    const canMoveToCell = !cellData.color && !cellData.isEndpoint;

    if (canMoveToCell || isTargetEndpoint) {
      const newGrid = [...grid];
      newGrid[row][col].color = activeColor;
      path.coords.push([row, col]);
      
      if (isTargetEndpoint) {
        path.isComplete = true;
        setIsDrawing(false);
        setActiveColor(null);
      }
      
      setGrid(newGrid);
      setPaths({ ...paths });
    }
  };

  const handleEndDrawing = () => {
    if (activeColor) {
      // FIX: Using a type assertion because the type of `paths` is lost, likely due to state mutation elsewhere.
      const path = paths[activeColor] as Path | undefined;
      if (path && !path.isComplete) {
        const newGrid = grid.map(r => [...r]);
        // Erase the incomplete path from the grid
        path.coords.forEach(([r, c]) => {
          if (!newGrid[r][c].isEndpoint) {
            newGrid[r][c].color = null;
          }
        });
        
        // Reset the path to its starting point immutably
        const updatedPaths = {
          ...paths,
          [activeColor]: { ...path, coords: [path.coords[0]] },
        };
        
        setGrid(newGrid);
        setPaths(updatedPaths);
      }
    }
    setIsDrawing(false);
    setActiveColor(null);
  };
  
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#0c0a1f] to-[#1e1a4b] flex flex-col justify-center items-center p-4 touch-none">
      <div className="text-center mb-6">
        <h1 className="font-orbitron text-4xl font-bold text-white mb-2" style={{ filter: 'drop-shadow(0 0 10px #fff)' }}>
            Glow Connect
        </h1>
        <p className="text-xl text-secondary font-orbitron">Level {levelIndex + 1}</p>
      </div>
      
      <div
        ref={gameContainerRef}
        className="w-full max-w-sm md:max-w-md aspect-square p-2 bg-black/20 rounded-lg shadow-lg grid gap-1 relative"
        style={{ gridTemplateColumns: `repeat(${level.gridSize}, 1fr)`}}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handleEndDrawing}
        onPointerLeave={handleEndDrawing}
      >
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
          viewBox={`0 0 ${level.gridSize} ${level.gridSize}`}
          preserveAspectRatio="none"
        >
          {Object.entries(paths).map(([color, path]) => {
            // FIX: The `path` variable was inferred as `unknown` by TypeScript, causing an error when accessing `path.coords`.
            // This is likely due to a strict TypeScript configuration. Explicitly casting `path` to the `Path` type resolves the issue.
            const currentPath = path as Path;
            if (currentPath.coords.length < 2) return null;
            const pathData = currentPath.coords.map(([r, c], i) => `${i === 0 ? 'M' : 'L'} ${c + 0.5} ${r + 0.5}`).join(' ');
            return (
              <path
                key={color}
                d={pathData}
                fill="none"
                stroke={color}
                strokeWidth={0.4}
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ filter: `drop-shadow(0 0 2px ${color})` }}
              />
            );
          })}
        </svg>

        {grid.map((row, r) => row.map((cell, c) => (
          <div key={`${r}-${c}`} className="relative w-full h-full bg-dark-card rounded-sm flex justify-center items-center z-0">
             {cell.isEndpoint && (
                <div 
                    className={`w-3/5 h-3/5 rounded-full transition-all duration-300 ${cell.glow}`}
                    style={{ backgroundColor: cell.endpointColor }}
                />
             )}
          </div>
        )))}

        {isWon && (
            <div className="absolute inset-0 bg-black/70 flex justify-center items-center rounded-lg animate-slide-in z-20">
                <p className="font-orbitron text-5xl font-bold text-secondary animate-pulse">COMPLETE!</p>
            </div>
        )}
      </div>
       <p className="text-gray-400 mt-8 text-sm text-center">
          Connect the matching dots without crossing lines.
      </p>
    </div>
  );
};

export default GlowConnectGame;
