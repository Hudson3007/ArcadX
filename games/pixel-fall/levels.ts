export interface Level {
  // Polygon points for the vessel {x, y} in percentages
  vesselShape: { x: number; y: number }[];
  // Y-coordinate of the win condition line, in percentage from top
  fillLineY: number;
  // Time limit in seconds
  timeLimit: number;
}

export const chronoFillLevels: Level[] = [
  // Level 1: Standard Beaker
  {
    vesselShape: [
      { x: 25, y: 95 },
      { x: 30, y: 10 },
      { x: 70, y: 10 },
      { x: 75, y: 95 },
    ],
    fillLineY: 40,
    timeLimit: 15,
  },
  // Level 2: Wider Bowl
  {
    vesselShape: [
      { x: 10, y: 90 },
      { x: 30, y: 50 },
      { x: 70, y: 50 },
      { x: 90, y: 90 },
    ],
    fillLineY: 65,
    timeLimit: 20,
  },
  // Level 3: Flask with a narrow neck
  {
    vesselShape: [
        { x: 20, y: 95 },
        { x: 45, y: 60 },
        { x: 45, y: 10 },
        { x: 55, y: 10 },
        { x: 55, y: 60 },
        { x: 80, y: 95 },
    ],
    fillLineY: 30,
    timeLimit: 25,
  },
  // Level 4: A Martini Glass shape
  {
    vesselShape: [
      { x: 50, y: 95 },
      { x: 20, y: 50 },
      { x: 80, y: 50 },
    ],
    fillLineY: 60,
    timeLimit: 18,
  }
];
