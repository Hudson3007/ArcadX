
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) => {
  const baseClasses = 'font-orbitron font-bold rounded-lg shadow-lg transform transition-all duration-300 ease-in-out focus:outline-none focus:ring-4';
  
  const variantClasses = {
    primary: 'bg-primary text-white hover:bg-violet-500 active:scale-95 focus:ring-violet-400',
    secondary: 'bg-secondary text-white hover:bg-cyan-300 active:scale-95 focus:ring-cyan-200',
    ghost: 'bg-transparent text-primary dark:text-secondary border-2 border-primary dark:border-secondary hover:bg-primary/10 active:scale-95 focus:ring-primary/50'
  };

  const sizeClasses = {
    sm: 'py-2 px-4 text-sm',
    md: 'py-3 px-6 text-base',
    lg: 'py-4 px-8 text-lg',
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
