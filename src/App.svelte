<script lang="ts">
  import Grid from "./Grid.svelte";
  import { SSBM_CHARACTERS } from "./lib/ssbm";
</script>

<div class="flex flex-col gap-2">
  <h1 class="font-bold">Super Smash Bros. Melee Character Matchups</h1>

  <Grid
    characters={SSBM_CHARACTERS}
    shouldNullDittos={true}
    shouldMirror={true}
  />
</div>
