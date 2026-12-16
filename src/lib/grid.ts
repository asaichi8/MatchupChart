import type { CellState } from "./matchup";

export function createGrid(
  size: number,
  shouldNullDittos: boolean,
): CellState[][] {
  let grid = Array.from({ length: size }, () => Array<CellState>(size).fill(0));

  if (shouldNullDittos) {
    for (let i = 0; i < size; i++) {
      grid[i][i] = null;
    }
  }

  return grid;
}
