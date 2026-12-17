<script lang="ts">
  import { MATCHUP_MIN, MATCHUP_MAX } from "./lib/matchup";
  import type { CellState } from "./lib/matchup";

  let {
    value,
    onChange,
    title,
  }: {
    value: CellState;
    onChange: (newValue: CellState) => void;
    title: string;
  } = $props();

  const LEVEL_IMAGES = import.meta.glob("./assets/levels/*.png", {
    eager: true,
    import: "default",
  });

  function numToImage(i: CellState): string {
    let file = "";

    if (i === null) {
      file = `M.png`;
    } else {
      file = i > 0 ? `+${i}.png` : `${i}.png`;
    }

    return LEVEL_IMAGES[`./assets/levels/${file}`] as string;
  }

  function increase() {
    if (value === null) return;

    if (value === MATCHUP_MAX) onChange(MATCHUP_MIN);
    else onChange(value + 1);
  }

  function decrease() {
    if (value === null) return;

    if (value === MATCHUP_MIN) onChange(MATCHUP_MAX);
    else onChange(value - 1);
  }

  function reset() {
    onChange(0);
  }
</script>

<button
  class="flex size-[25px] items-center justify-center border-r border-b border-neutral-300 bg-neutral-200 dark:border-neutral-500 dark:bg-neutral-700"
  onclick={increase}
  oncontextmenu={(e) => {
    e.preventDefault();
    decrease();
  }}
  onauxclick={(e) => {
    if (e.button == 1) reset();
  }}
  {title}
>
  <img
    src={numToImage(value)}
    alt={value === null ? "Mirror" : value.toString()}
  />
</button>
