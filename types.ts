import React from 'react';

export enum Screen {
  HOME,
  GAME,
  HIGH_SCORES,
  SETTINGS,
  ABOUT,
  PROFILE,
  LOGIN,
  SIGNUP,
}

export interface Game {
  id: string;
  name: string;
  description: string;
  component: React.FC<{ onGameOver: (score: number) => void; isPaused?: boolean; gameMode?: 'human' | 'ai' }>;
  artComponent: React.FC<{ className?: string }>;
  tutorial: string;
}

export interface HighScore {
  gameId: string;
  score: number;
}

export interface User {
  username: string;
  email: string;
}
