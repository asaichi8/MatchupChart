import {
  compressToEncodedURIComponent,
  decompressFromEncodedURIComponent,
} from "lz-string";
import type { CellState } from "./matchup";

/*
// https://stackoverflow.com/a/7139207
function base64ToUrlSafe(base64: string): string {
  return base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function urlSafeToBase64(urlSafe: string): string {
  let base64 = urlSafe.replace(/-/g, "+").replace(/_/g, "/");

  // re-add trailing ='s
  while (base64.length % 4 !== 0) {
    base64 += "=";
  }

  return base64;
}*/

function encodeCell(cell: CellState): number {
  if (cell === null) {
    return 0;
  }

  return cell + 4; // WARNING!! + 4 because it's currently -3 to 3, but that could change in the future
}

function decodeCell(encodedCell: number): CellState {
  if (encodedCell === 0) {
    return null;
  }

  return encodedCell - 4;
}

// compress each matchup into 1 byte each, then compress using lz-string to reduce size
// first byte stored is the size of the grid
// 1 byte per matchup - maybe we can compress even further to 3 bits per matchup?
export function encodeMatchupGrid(grid: CellState[][]): string {
  // we're only using one byte to store the length, so if we ever have a grid greater than the size of a byte we're in trouble
  if (grid.length > 255) {
    console.error(
      "Couldn't encode grid correctly - grid.length was greater than 255!",
    );
    return "ERROR";
  }

  // set length of grid to the first byte, so we can retrieve it when decoding
  const bytes: number[] = [grid.length];

  for (const row of grid) {
    for (const cell of row) {
      bytes.push(encodeCell(cell));
    }
  }

  let binaryString = "";
  for (const byte of bytes) {
    binaryString += String.fromCharCode(byte);
  }

  return compressToEncodedURIComponent(binaryString);
}

// decodes an encoded (lz-string) matchup grid, given that the first byte is the size of the grid
export function decodeMatchupGrid(encoded: string): CellState[][] {
  const binaryString = decompressFromEncodedURIComponent(encoded); // base64 -> byte string
  if (!binaryString) {
    throw new Error("Couldn't decode grid correctly!");
  }

  const size = binaryString.charCodeAt(0);

  const grid: CellState[][] = Array.from({ length: size }, () =>
    Array<CellState>(size).fill(null),
  );

  let i = 1; // skip over first byte, it contains the size

  for (let row = 0; row < size; ++row) {
    for (let col = 0; col < size; ++col) {
      const encodedCell = binaryString.charCodeAt(i);
      grid[row][col] = decodeCell(encodedCell);

      i++;
    }
  }

  return grid;
}
