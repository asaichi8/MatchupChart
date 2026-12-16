import type { CellState } from "./matchup";

function base64ToUrlSafe(base64: string): string {
  return base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function urlSafeToBase64(urlSafe: string): string {
  let base64 = urlSafe.replace(/-/g, "+").replace(/_/g, "/");
  
  while (base64.length % 4 !== 0) {
    base64 += "=";
  }

  return base64;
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
