<script lang="ts">
    import { MATCHUP_MIN, MATCHUP_MAX } from './lib/matchup';

    let { value, onChange } = $props();


    const LEVEL_IMAGES = import.meta.glob('./assets/levels/*.png', {
        eager: true,
        import: 'default'
    })

    function NumToImage(i: number): string {
        const file = i > 0 ? `+${i}.png` : `${i}.png`;
        return LEVEL_IMAGES[`./assets/levels/${file}`] as string;
    }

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
    {#if value !== null}
        <img src={NumToImage(value)} alt={value.toString()} />
    {/if}
</button>