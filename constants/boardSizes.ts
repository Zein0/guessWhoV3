export const BOARD_SIZES = {
  12: { rows: 3, cols: 4 },
  16: { rows: 4, cols: 4 },
  20: { rows: 4, cols: 5 },
  24: { rows: 6, cols: 4 },
  28: { rows: 7, cols: 4 },
} as const;

export type BoardSize = keyof typeof BOARD_SIZES;

export const BOARD_SIZE_OPTIONS: BoardSize[] = [12, 16, 20, 24, 28];
