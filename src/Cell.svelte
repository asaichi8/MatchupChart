<script lang="ts">
    import { MATCHUP_MIN, MATCHUP_MAX } from './lib/matchup';

    let { value, onChange } = $props();

    function increase() {
        if (value === null) return;

        if (value === MATCHUP_MAX)
            onChange(MATCHUP_MIN);
        else
            onChange(value + 1);
    }

    function decrease() {
        if (value === null) return;

        if (value === MATCHUP_MIN)
            onChange(MATCHUP_MAX);
        else
            onChange(value - 1);
    }
</script>

<button
  class="flex size-[25px] items-center justify-center" onclick={increase}>
    -
</button>