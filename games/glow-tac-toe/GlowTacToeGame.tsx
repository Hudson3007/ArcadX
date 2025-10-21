import React, { useState, useEffect, useCallback, useMemo } from 'react';
import Board from './components/Board';

type SquareValue = 'X' | 'O' | null;
type GameMode = 'human' | 'ai';

interface GlowTacToeGameProps {
  onGameOver: (score: number) => void;
  gameMode: GameMode;
  isPaused: boolean;
}

const GlowTacToeGame: React.FC<GlowTacToeGameProps> = ({ onGameOver, gameMode, isPaused }) => {
  const [squares, setSquares] = useState<SquareValue[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);

  const calculateWinner = (currentSquares: SquareValue[]): { winner: SquareValue; line: number[] } | null => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
      [0, 4, 8], [2, 4, 6],           // diagonals
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (currentSquares[a] && currentSquares[a] === currentSquares[b] && currentSquares[a] === currentSquares[c]) {
        return { winner: currentSquares[a], line: lines[i] };
      }
    }
    return null;
  };

  const winnerInfo = useMemo(() => calculateWinner(squares), [squares]);
  const winner = winnerInfo?.winner;
  const isDraw = !winner && squares.every(square => square !== null);

  const getStatus = () => {
    if (winner) {
        if (gameMode === 'human') return `Player ${winner === 'X' ? 1 : 2} Wins!`;
        return winner === 'X' ? 'You Win!' : 'Computer Wins!';
    }
    if (isDraw) return "Gridlock! It's a Draw.";
    if (gameMode === 'human') return `Player ${isXNext ? 1 : 2}'s Turn (${isXNext ? 'X' : 'O'})`;
    return isXNext ? "Awaiting your mark..." : "Computer is thinking...";
  };

  const findBestMove = (board: SquareValue[]): number => {
    // AI Logic (same as before)
    for (let i = 0; i < 9; i++) { if (!board[i]) { const temp = [...board]; temp[i] = 'O'; if (calculateWinner(temp)?.winner === 'O') return i; } }
    for (let i = 0; i < 9; i++) { if (!board[i]) { const temp = [...board]; temp[i] = 'X'; if (calculateWinner(temp)?.winner === 'X') return i; } }
    if (!board[4]) return 4;
    const corners = [0, 2, 6, 8].filter(i => !board[i]);
    if (corners.length > 0) return corners[Math.floor(Math.random() * corners.length)];
    const sides = [1, 3, 5, 7].filter(i => !board[i]);
    if (sides.length > 0) return sides[Math.floor(Math.random() * sides.length)];
    const available = board.map((s, i) => s === null ? i : -1).filter(i => i !== -1);
    return available[0];
  };
  
  const handleComputerMove = useCallback((currentSquares: SquareValue[]) => {
      const bestMove = findBestMove(currentSquares);
      const newSquares = [...currentSquares];
      newSquares[bestMove] = 'O';
      setSquares(newSquares);
      setIsXNext(true);
  }, []);

  useEffect(() => {
    if (winner || isDraw) {
      let result = 0; // Draw
      if (winner === 'X') {
        result = 1; // P1 wins
      } else if (winner === 'O') {
        result = gameMode === 'ai' ? 3 : 2; // 3 for AI win, 2 for P2 win
      }
      setTimeout(() => onGameOver(result), 1500);
    } else if (!isXNext && gameMode === 'ai' && !isPaused) {
        const timeoutId = setTimeout(() => handleComputerMove(squares), 800);
        return () => clearTimeout(timeoutId);
    }
  }, [squares, winner, isDraw, isXNext, onGameOver, handleComputerMove, gameMode, isPaused]);
  
  const handleClick = (i: number) => {
    if (isPaused || winner || squares[i]) {
      return;
    }
    // In AI mode, only allow player 'X' to move
    if (gameMode === 'ai' && !isXNext) {
        return;
    }

    const newSquares = squares.slice();
    newSquares[i] = isXNext ? 'X' : 'O';
    setSquares(newSquares);
    setIsXNext(!isXNext);
  };

  const statusText = getStatus();

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#0c0a1f] to-[#1e1a4b] flex flex-col justify-center items-center p-4">
      <div className="text-center mb-6">
        <h1 className="font-orbitron text-4xl font-bold text-white mb-2" style={{ filter: 'drop-shadow(0 0 10px #fff)' }}>
            Glow Tac Toe
        </h1>
        <p className="text-xl text-secondary font-orbitron transition-opacity duration-300" key={statusText}>{statusText}</p>
      </div>
      <Board squares={squares} onClick={handleClick} winningLine={winnerInfo?.line || null}/>
      {gameMode === 'ai' && <p className="text-gray-400 mt-8 text-sm">You are <span className="text-primary font-bold">X</span>. The AI is <span className="text-secondary font-bold">O</span>.</p>}
    </div>
  );
};

export default GlowTacToeGame;