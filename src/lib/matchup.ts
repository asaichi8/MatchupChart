// must be in the ranges -127 to 127!
export const MATCHUP_MIN = -3;
export const MATCHUP_MAX = 3;

export type CellState = number | null;

export interface Character {
  name: string;
  icon: string;
}
