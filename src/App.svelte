<script lang="ts">
  import Grid from "./Grid.svelte";
  import { SSBM_CHARACTERS } from "./lib/ssbm";
</script>

<div class="flex min-h-screen flex-col items-center justify-center gap-2 p-4">
  <h1 class="font-bold">Super Smash Bros. Melee Character Matchup Maker</h1>

  <Grid
    characters={SSBM_CHARACTERS}
    shouldNullDittos={true}
    shouldMirror={true}
  />
</div>
