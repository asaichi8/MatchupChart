<script lang="ts">
  import Grid from "./Grid.svelte";
  import { SSBM_CHARACTERS } from "./lib/SSBM";
</script>

<div class="flex flex-col gap-2">
  <h1 class="font-bold">Matchup chart</h1>

  <Grid
    characters={SSBM_CHARACTERS}
    shouldNullDittos={true}
    shouldMirror={true}
  />
</div>
