export type Tile = { id: string; faceUp: boolean; matched: boolean };
export type State = {
  grid: Tile[];
  players: string[];
  currentPlayer: number;
  revealedIdx: number[];
  turn: number;
};

function seededRandom(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 0xffffffff;
    return seed / 0xffffffff;
  };
}

export function makeDeck(pairs = 8, seed = 42): Tile[] {
  const ids = Array.from({ length: pairs }, (_, i) => `E${i + 1}`);
  const deck: Tile[] = ids.flatMap(id => ([
    { id, faceUp: false, matched: false },
    { id, faceUp: false, matched: false }
  ]));
  const rand = seededRandom(seed);
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tileI = deck[i];
    const tileJ = deck[j];
    if (tileI && tileJ) {
      [deck[i], deck[j]] = [tileJ, tileI];
    }
  }
  return deck;
}

export function newState(players: string[], seed = 42): State {
  return { grid: makeDeck(8, seed), players, currentPlayer: 0, revealedIdx: [], turn: 0 };
}

export function flip(state: State, idx: number) {
  const t = state.grid[idx];
  if (!t || t.matched || t.faceUp) return;
  t.faceUp = true;
  state.revealedIdx.push(idx);
}

export function resolveIfPair(state: State) {
  if (state.revealedIdx.length !== 2) return { matched: false };
  const [a, b] = state.revealedIdx;
  if (a === undefined || b === undefined) return { matched: false };
  const A = state.grid[a], B = state.grid[b];
  if (!A || !B) return { matched: false };
  if (A.id === B.id) {
    A.matched = B.matched = true;
    state.revealedIdx = [];
    return { matched: true };
  } else {
    return { matched: false };
  }
}

export function hideMismatchAndPass(state: State) {
  if (state.revealedIdx.length !== 2) return;
  const [a, b] = state.revealedIdx;
  if (a === undefined || b === undefined) return;
  const A = state.grid[a], B = state.grid[b];
  if (!A || !B) return;
  if (A.id !== B.id) {
    A.faceUp = false; B.faceUp = false;
    state.revealedIdx = [];
    state.currentPlayer = (state.currentPlayer + 1) % state.players.length;
    state.turn += 1;
  }
}

export function isWin(state: State) {
  return state.grid.every(t => t.matched);
}