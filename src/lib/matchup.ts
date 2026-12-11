export const CHARACTERS = [
  'Fox', 'Marth', 'Jigglypuff', 'Falco', 'Sheik', 'Captain Falcon', 'Peach', 'Ice Climbers', 'Pikachu', 'Yoshi', 'Samus', 'Luigi', 'Dr. Mario', 'Ganondorf', 'Mario', 'Donkey Kong', 'Young Link', 'Link', 'Mr. Game & Watch', 'Mewtwo', 'Roy', 'Pichu', 'Ness', 'Zelda', 'Kirby', 'Bowser',
];

export const MATCHUP_MIN = -3;
export const MATCHUP_MAX = 3;

export type CellState = number | null;

/*
export function advance(state: CellState): CellState {
    if (state === null)   return null;
    if (state === 3)      return -3;
    
    return state + 1;
}

export function previous(state: CellState): CellState {
    if (state === null)   return null;
    if (state === -3)      return 3;
    
    return state - 1;
}*/