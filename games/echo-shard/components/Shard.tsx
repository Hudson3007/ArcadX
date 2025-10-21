import React from 'react';

interface ShardProps {
  onClick: () => void;
  isActive: boolean;
  color: string;
  disabled: boolean;
  className?: string;
}

const Shard: React.FC<ShardProps> = ({ onClick, isActive, color, disabled, className }) => {
  const activeClasses = isActive 
    ? 'opacity-100 scale-105 shadow-2xl' 
    : 'opacity-70 hover:opacity-90';

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-full h-full transition-all duration-200 ease-in-out focus:outline-none ${className}`}
      aria-label="Game shard"
    >
      <div
        className={`w-full h-full rounded-2xl ${activeClasses} active:scale-95`}
        style={{
          backgroundColor: color,
          boxShadow: isActive ? `0 0 25px ${color}` : `0 4px 10px rgba(0,0,0,0.2)`,
          transition: 'all 0.15s ease-in-out',
        }}
      />
    </button>
  );
};

export default Shard;
