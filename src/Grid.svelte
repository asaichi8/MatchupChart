<script lang="ts">
  import { onMount } from "svelte";
  import Cell from "./Cell.svelte";
  import type { Character, CellState } from "./lib/matchup";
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

  let grid = $state(createGrid(shouldNullDittos));

  function createGrid(shouldNullDittos: boolean): CellState[][] {
    let grid = Array.from({ length: characters.length }, () =>
      Array<CellState>(characters.length).fill(0),
    );

    if (shouldNullDittos) {
      for (let i = 0; i < characters.length; i++) {
        grid[i][i] = null;
      }
    }

    return grid;
  }

  function isDefaultGrid(): boolean {
    return (
      JSON.stringify(grid) === JSON.stringify(createGrid(shouldNullDittos))
    );
  }

  function updateCell(row: number, col: number, newValue: CellState) {
    if (newValue === null) {
      return;
    }

    grid[row][col] = newValue;

    if (shouldMirror) {
      grid[col][row] = newValue * -1;
    }
  }

  function resetGrid() {
    grid = createGrid(shouldNullDittos);
  }

  function loadGridFromHash() {
    const encodedGrid = window.location.hash.slice(1);

    if (encodedGrid) {
      loadGridFromUrl(encodedGrid);
    }
  }

  function saveGridToUrl() {
    if (isDefaultGrid()) {
      window.location.hash = "";
      return;
    }

    window.location.hash = encodeMatchupGrid(grid);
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
    saveGridToUrl();
  });

  onMount(() => {
    // https://developer.mozilla.org/en-US/docs/Web/API/Window/hashchange_event
    loadGridFromHash();
    window.addEventListener("hashchange", loadGridFromHash);
  });
</script>

<div class="overflow-auto">
  <div class="w-max">
    <div class="flex">
      <button
        class="size-[25px] shrink-0"
        onclick={resetGrid}
        title="Reset grid"
      >
        ↺
      </button>
      {#each characters as character}
        <div class="size-[25px] shrink-0">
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
        <div class="size-[25px] shrink-0">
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

  <button
    class="size-[25px] shrink-0"
    onclick={saveGridToUrl}
    title="Share grid"
  >
    Share
  </button>
</div>
