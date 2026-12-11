<script lang="ts">
  import { CHARACTERS, type CellState } from './lib/matchup';
  import Cell from './Cell.svelte';

  let value = $state(0);
</script>

<Cell value={value} onChange={(newValue: number) => value = newValue} />