export enum Player {
  WHITE = 'WHITE',
  BLACK = 'BLACK',
}

export enum Phase {
  PLACING = 'PLACING',
  MOVING = 'MOVING',
  FLYING = 'FLYING',
  REMOVING = 'REMOVING', // Removing opponent's piece
  GAME_OVER = 'GAME_OVER',
}

// Adjacency list for the 24 positions
export const ADJACENCY: { [key: number]: number[] } = {
  0: [1, 7],
  1: [0, 2, 9],
  2: [1, 3],
  3: [2, 4, 11],
  4: [3, 5],
  5: [4, 6, 13],
  6: [5, 7],
  7: [0, 6, 15],
  8: [9, 15],
  9: [8, 10, 1, 17],
  10: [9, 11],
  11: [10, 12, 3, 19],
  12: [11, 13],
  13: [12, 14, 5, 21],
  14: [13, 15],
  15: [14, 8, 7, 23],
  16: [17, 23],
  17: [16, 18, 9],
  18: [17, 19],
  19: [18, 20, 11],
  20: [19, 21],
  21: [20, 22, 13],
  22: [21, 23],
  23: [22, 16, 15],
};

// Possible mills (lines of 3)
export const MILLS = [
  // Outer ring
  [0, 1, 2],
  [2, 3, 4],
  [4, 5, 6],
  [6, 7, 0],
  // Middle ring
  [8, 9, 10],
  [10, 11, 12],
  [12, 13, 14],
  [14, 15, 8],
  // Inner ring
  [16, 17, 18],
  [18, 19, 20],
  [20, 21, 22],
  [22, 23, 16],
  // Cross connections
  [1, 9, 17],
  [3, 11, 19],
  [5, 13, 21],
  [7, 15, 23],
];

// Visual coordinates (x, y in percentages 0-100) for rendering
export const POSITIONS = [
  // Outer ring (0-7)
  { x: 0, y: 0 },   // 0
  { x: 50, y: 0 },  // 1
  { x: 100, y: 0 }, // 2
  { x: 100, y: 50 },// 3
  { x: 100, y: 100 },// 4
  { x: 50, y: 100 }, // 5
  { x: 0, y: 100 },  // 6
  { x: 0, y: 50 },   // 7

  // Middle ring (8-15)
  { x: 16.66, y: 16.66 }, // 8
  { x: 50, y: 16.66 },    // 9
  { x: 83.33, y: 16.66 }, // 10
  { x: 83.33, y: 50 },    // 11
  { x: 83.33, y: 83.33 }, // 12
  { x: 50, y: 83.33 },    // 13
  { x: 16.66, y: 83.33 }, // 14
  { x: 16.66, y: 50 },    // 15

  // Inner ring (16-23)
  { x: 33.33, y: 33.33 }, // 16
  { x: 50, y: 33.33 },    // 17
  { x: 66.66, y: 33.33 }, // 18
  { x: 66.66, y: 50 },    // 19
  { x: 66.66, y: 66.66 }, // 20
  { x: 50, y: 66.66 },    // 21
  { x: 33.33, y: 66.66 }, // 22
  { x: 33.33, y: 50 },    // 23
];
