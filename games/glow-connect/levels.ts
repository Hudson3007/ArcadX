
export interface LevelData {
  gridSize: number;
  pairs: {
    start: [number, number];
    end: [number, number];
    color: string;
    glow: string;
  }[];
}

export const glowConnectLevels: LevelData[] = [
  // Level 1: 5x5 - Solvable
  {
    gridSize: 5,
    pairs: [
      { start: [0, 0], end: [2, 1], color: '#F4C2F4', glow: 'shadow-[0_0_12px_#F4C2F4]' },
      { start: [0, 1], end: [2, 2], color: '#AEE3F5', glow: 'shadow-[0_0_12px_#AEE3F5]' },
      { start: [0, 2], end: [3, 3], color: '#C1F4C4', glow: 'shadow-[0_0_12px_#C1F4C4]' },
      { start: [1, 0], end: [3, 1], color: '#F4E0C2', glow: 'shadow-[0_0_12px_#F4E0C2]' },
      { start: [4, 0], end: [4, 3], color: '#D4C2F4', glow: 'shadow-[0_0_12px_#D4C2F4]' },
    ],
  },
  // Level 2: 5x5 - Solvable
  {
    gridSize: 5,
    pairs: [
      { start: [0, 0], end: [3, 1], color: '#F4C2F4', glow: 'shadow-[0_0_12px_#F4C2F4]' },
      { start: [0, 2], end: [2, 2], color: '#AEE3F5', glow: 'shadow-[0_0_12px_#AEE3F5]' },
      { start: [1, 1], end: [3, 2], color: '#C1F4C4', glow: 'shadow-[0_0_12px_#C1F4C4]' },
      { start: [1, 4], end: [4, 4], color: '#F4E0C2', glow: 'shadow-[0_0_12px_#F4E0C2]' },
      { start: [2, 0], end: [4, 1], color: '#D4C2F4', glow: 'shadow-[0_0_12px_#D4C2F4]' },
    ],
  },
  // Level 3: 6x6 - Solvable
  {
    gridSize: 6,
    pairs: [
      { start: [0, 0], end: [3, 3], color: '#F4C2F4', glow: 'shadow-[0_0_12px_#F4C2F4]' },
      { start: [0, 1], end: [2, 1], color: '#AEE3F5', glow: 'shadow-[0_0_12px_#AEE3F5]' },
      { start: [0, 2], end: [3, 0], color: '#C1F4C4', glow: 'shadow-[0_0_12px_#C1F4C4]' },
      { start: [1, 2], end: [3, 2], color: '#F4E0C2', glow: 'shadow-[0_0_12px_#F4E0C2]' },
      { start: [1, 3], end: [4, 4], color: '#D4C2F4', glow: 'shadow-[0_0_12px_#D4C2F4]' },
      { start: [5, 0], end: [5, 2], color: '#FFADAD', glow: 'shadow-[0_0_12px_#FFADAD]' },
    ],
  },
  // Level 4: 6x6 - Solvable
  {
    gridSize: 6,
    pairs: [
        { start: [0,0], end: [3,4], color: '#F4C2F4', glow: 'shadow-[0_0_12px_#F4C2F4]' },
        { start: [0,1], end: [2,1], color: '#AEE3F5', glow: 'shadow-[0_0_12px_#AEE3F5]' },
        { start: [0,2], end: [2,2], color: '#C1F4C4', glow: 'shadow-[0_0_12px_#C1F4C4]' },
        { start: [0,4], end: [3,1], color: '#F4E0C2', glow: 'shadow-[0_0_12px_#F4E0C2]' },
        { start: [4,2], end: [5,5], color: '#D4C2F4', glow: 'shadow-[0_0_12px_#D4C2F4]' },
    ]
  },
  // Level 5: 7x7 - Solvable
  {
    gridSize: 7,
    pairs: [
        { start: [0,0], end: [5,1], color: '#F4C2F4', glow: 'shadow-[0_0_12px_#F4C2F4]' },
        { start: [1,1], end: [4,2], color: '#AEE3F5', glow: 'shadow-[0_0_12px_#AEE3F5]' },
        { start: [1,3], end: [3,3], color: '#C1F4C4', glow: 'shadow-[0_0_12px_#C1F4C4]' },
        { start: [2,0], end: [6,0], color: '#F4E0C2', glow: 'shadow-[0_0_12px_#F4E0C2]' },
        { start: [4,1], end: [6,2], color: '#D4C2F4', glow: 'shadow-[0_0_12px_#D4C2F4]' },
        { start: [4,5], end: [6,5], color: '#FFADAD', glow: 'shadow-[0_0_12px_#FFADAD]' },
    ]
  },
  // Level 6: 7x7 - Solvable
  {
    gridSize: 7,
    pairs: [
        { start: [0,0], end: [6,6], color: '#F4C2F4', glow: 'shadow-[0_0_12px_#F4C2F4]' },
        { start: [0,2], end: [2,1], color: '#AEE3F5', glow: 'shadow-[0_0_12px_#AEE3F5]' },
        { start: [1,1], end: [3,2], color: '#C1F4C4', glow: 'shadow-[0_0_12px_#C1F4C4]' },
        { start: [2,3], end: [4,3], color: '#F4E0C2', glow: 'shadow-[0_0_12px_#F4E0C2]' },
        { start: [3,6], end: [6,3], color: '#D4C2F4', glow: 'shadow-[0_0_12px_#D4C2F4]' },
        { start: [4,5], end: [6,5], color: '#FFADAD', glow: 'shadow-[0_0_12px_#FFADAD]' },
    ]
  },
];
