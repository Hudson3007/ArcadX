import React from 'react';

type IconProps = { className?: string };

export const XIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 10 L90 90 M90 10 L10 90" stroke="currentColor" strokeWidth="12" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 10px currentColor)' }} />
    </svg>
);

export const OIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="12" style={{ filter: 'drop-shadow(0 0 10px currentColor)' }} />
    </svg>
);
