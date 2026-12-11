<script lang="ts">
  import { CHARACTERS, type CellState } from './lib/matchup';
  import Cell from './Cell.svelte';

  let grid = $state(Array.from({ length: CHARACTERS.length }, () => Array<CellState>(CHARACTERS.length).fill(0)));

  function updateCell(row: number, col: number, newValue: CellState) {
    grid[row][col] = newValue;
  }
</script>


<div class="flex flex-col gap-2">
  <h1 class="font-bold">Matchup chart</h1>

  <div class="overflow-auto">
    <div class="w-max">
        {#each CHARACTERS as _, row}
          <div class="flex">
            {#each CHARACTERS as _, col}
              <Cell
                value={grid[row][col]}
                onChange={(newValue: CellState) => updateCell(row, col, newValue)}
              />
            {/each}
          </div>
        {/each}
    </div>
  </div>
</div>