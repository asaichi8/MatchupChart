<script lang="ts">
  import type { Character, CellState } from './lib/matchup';
  import Cell from './Cell.svelte';

  let { characters }: { characters: Character[] } = $props();

  let grid = $state(Array.from({ length: characters.length }, () => Array<CellState>(characters.length).fill(0)));

  function updateCell(row: number, col: number, newValue: CellState) {
    grid[row][col] = newValue;
  }
</script>

<div class="overflow-auto">
    <div class="w-max">
        <div class="flex">
            <div class="size-[25px] shrink-0"></div>
            {#each characters as character}
                <div class="size-[25px] shrink-0">
                    <img src={character.icon} alt={character.name} />
                </div>
            {/each}
        </div>

        {#each characters as rowCharacter, row}
            <div class="flex">
                <div class="size-[25px] shrink-0">
                    <img src={rowCharacter.icon} alt={rowCharacter.name} />
                </div>

                {#each characters as _, col}
                    <Cell
                    value={grid[row][col]}
                    onChange={(newValue: CellState) => updateCell(row, col, newValue)}
                    />
                {/each}
            </div>
        {/each}
    </div>
</div>