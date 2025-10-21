import React from 'react';

// Color palette to match the app's "Dreamy Pastel" theme, with improved differentiation
export const COLORS = ['#F4C2F4', '#AEE3F5', '#C1F4C4', '#F4E0C2', '#D4C2F4']; // Pastel Pink, Blue, Green, Cream, and a new distinct Lavender

interface BlockProps {
  colorIndex: number;
  onClick: () => void;
  isSelected: boolean;
}

const Block: React.FC<BlockProps> = ({ colorIndex, onClick, isSelected }) => {
  const color = COLORS[colorIndex % COLORS.length];

  const baseClasses = 'w-full h-full rounded-md transition-all duration-200 transform';
  const scaleClass = isSelected ? 'scale-105' : 'hover:scale-105';
  
  // New theme-aware border logic.
  // When selected, the border is dark in light mode and light in dark mode for high contrast.
  const borderClass = isSelected 
    ? 'border-2 border-dark-bg dark:border-light-bg' 
    : 'border-2 border-transparent';

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${scaleClass} ${borderClass}`}
      style={{
        backgroundColor: color,
        // Keep a very subtle default shadow for depth, but the flashy hover glow is gone.
        boxShadow: `0 2px 4px ${color}33`,
      }}
      aria-label={`Block of color ${color}`}
    />
  );
};

export default Block;