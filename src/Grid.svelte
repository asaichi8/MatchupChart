<script lang="ts">
  import { onMount } from "svelte";
  import Cell from "./Cell.svelte";
  import type { Character, CellState } from "./lib/matchup";
  import { createGrid } from "./lib/grid";
  import { encodeMatchupGrid, decodeMatchupGrid } from "./lib/url";

  let {
    characters,
    shouldNullDittos,
    shouldMirror,
  }: {
    characters: Character[];
    shouldNullDittos: boolean;
    shouldMirror: boolean;
  } = $props();

  let grid = $state(createGrid(characters.length, shouldNullDittos));

  function updateCell(row: number, col: number, newValue: CellState) {
    if (newValue === null) {
      return;
    }

    grid[row][col] = newValue;

    if (shouldMirror) {
      grid[col][row] = newValue * -1;
    }
  }

  function isDefaultGrid(): boolean {
    return (
      JSON.stringify(grid) ===
      JSON.stringify(createGrid(characters.length, shouldNullDittos))
    );
  }

  function resetGrid() {
    grid = createGrid(characters.length, shouldNullDittos);
  }

  function loadGridFromHash() {
    const encodedGrid = window.location.hash.slice(1);

    if (encodedGrid) {
      loadGridFromUrl(encodedGrid);
    }
  }

  function saveGridToUrl() {
    // empty url if the grid is unchanged
    if (isDefaultGrid()) {
      window.location.hash = "";
      return;
    }

    try {
      window.location.hash = encodeMatchupGrid(grid);
    } catch (e) {
      console.error("Failed to save grid to URL:", e);
    }
  }

  function loadGridFromUrl(encodedGrid: string) {
    try {
      const decodedGrid = decodeMatchupGrid(encodedGrid);

      if (
        Array.isArray(decodedGrid) &&
        decodedGrid.length === characters.length
      ) {
        grid = decodedGrid;
      }
    } catch (e) {
      // TODO: popup?
      console.error("Failed to load grid from URL:", e);
    }
  }

  $effect(() => {
    saveGridToUrl(); // change url every time grid is affected
  });

  // load grid directly from URL on page load
  onMount(() => {
    // https://developer.mozilla.org/en-US/docs/Web/API/Window/hashchange_event
    loadGridFromHash();
    window.addEventListener("hashchange", loadGridFromHash);

    return () => window.removeEventListener("hashchange", loadGridFromHash);
  });
</script>

<div class="max-w-full overflow-auto">
  <div
    class="w-max border-t border-l border-neutral-300 dark:border-neutral-500"
  >
    <div class="flex">
      <button
        class="size-[25px] shrink-0 border-r border-b border-neutral-300 bg-neutral-200 dark:border-neutral-500 dark:bg-neutral-700 dark:text-neutral-100"
        onclick={resetGrid}
        title="Reset grid"
      >
        ↺
      </button>
      {#each characters as character}
        <div
          class="size-[25px] shrink-0 border-r border-b border-neutral-300 bg-neutral-200 dark:border-neutral-500 dark:bg-neutral-700"
        >
          <img
            src={character.icon}
            alt={character.name}
            title={character.name}
          />
        </div>
      {/each}
    </div>

    {#each characters as rowCharacter, row}
      <div class="flex">
        <div
          class="size-[25px] shrink-0 border-r border-b border-neutral-300 bg-neutral-200 dark:border-neutral-500 dark:bg-neutral-700"
        >
          <img
            src={rowCharacter.icon}
            alt={rowCharacter.name}
            title={rowCharacter.name}
          />
        </div>

        {#each characters as colCharacter, col}
          <Cell
            value={grid[row][col]}
            onChange={(newValue: CellState) => updateCell(row, col, newValue)}
            title={`${rowCharacter.name} vs ${colCharacter.name}`}
          />
        {/each}
      </div>
    {/each}
  </div>
</div>
