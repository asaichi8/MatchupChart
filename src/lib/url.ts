import type { CellState } from "./matchup";

function base64ToUrlSafe(base64: string): string {
  return base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function urlSafeToBase64(urlSafe: string): string {
  return urlSafe.replace(/-/g, "+").replace(/_/g, "/");
}

export function encodeMatchupGrid(grid: CellState[][]): string {
  const base64 = btoa(JSON.stringify(grid));

  return base64ToUrlSafe(base64);
}

export function decodeMatchupGrid(encoded: string): CellState[][] {
  const base64 = urlSafeToBase64(encoded);
  const json = atob(base64);

  return JSON.parse(json);
}
