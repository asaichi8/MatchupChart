<script lang="ts">
  import type { Character, CellState } from "./lib/matchup";
  import Cell from "./Cell.svelte";
  import { encodeMatchupGrid, decodeMatchupGrid } from "./lib/url";
  import { onMount } from "svelte";

  let {
    characters,
    shouldNullDittos,
    shouldMirror,
  }: {
    characters: Character[];
    shouldNullDittos: boolean;
    shouldMirror: boolean;
  } = $props();

  //const STORED_GRID_KEY = "matchup-grid";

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

  /*function loadGridFromLocalStorage(): CellState[][] {
    const storedGrid = localStorage.getItem(STORED_GRID_KEY);

    if (storedGrid) {
      try {
        const parsedGrid = JSON.parse(storedGrid);
        if (
          Array.isArray(parsedGrid) &&
          parsedGrid.length === characters.length
        ) {
          return parsedGrid;
        }
      } catch (e) {
        console.error("Failed to parse stored grid:", e);
      }
    }

    return createGrid(shouldNullDittos);
  }*/

  //let grid = $state(loadGridFromLocalStorage());
  let grid = $state(createGrid(shouldNullDittos));

  $effect(() => {
    saveGridToUrl();
    //localStorage.setItem(STORED_GRID_KEY, JSON.stringify(grid)); // save grid to localStorage on change
  });

  onMount(() => {
    // https://developer.mozilla.org/en-US/docs/Web/API/Window/hashchange_event
    loadGridFromHash();
    window.addEventListener("hashchange", loadGridFromHash);
  });

  function loadGridFromHash() {
    const encodedGrid = window.location.hash.slice(1);

    if (encodedGrid) {
      loadGridFromUrl(encodedGrid);
    }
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
