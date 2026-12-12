import type { Character } from "./matchup";

const CHARACTERS = [
  "Fox",
  "Marth",
  "Jigglypuff",
  "Falco",
  "Sheik",
  "Captain Falcon",
  "Peach",
  "Ice Climbers",
  "Pikachu",
  "Yoshi",
  "Samus",
  "Luigi",
  "Dr. Mario",
  "Ganondorf",
  "Mario",
  "Donkey Kong",
  "Young Link",
  "Link",
  "Mr. Game & Watch",
  "Mewtwo",
  "Roy",
  "Pichu",
  "Ness",
  "Zelda",
  "Kirby",
  "Bowser",
];

const IMAGES = import.meta.glob("../assets/characters/*.png", {
  eager: true,
  import: "default",
}) as Record<string, string>;

export const SSBM_CHARACTERS: Character[] = CHARACTERS.map((name) => ({
  name,
  icon: IMAGES[`../assets/characters/${name}.png`],
}));
