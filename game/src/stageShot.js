// Deterministic frames for ?shot=. Each name paints a real round of puzzle 1.

import { puzzleAt, puzzleCount } from './puzzleBank.js';
import { startRound, tryStrike } from './playRound.js';

const SHOTS = {
  cover: 'cover',
  start: 'cover',
  play: 'play',
  miss: 'miss',
  end: 'end',
};

export function shotName(raw) {
  return SHOTS[raw] ?? 'cover';
}

function playSolution(state, steps) {
  const indexes = state.puzzle.solution;
  let next = state;
  const count = Math.min(steps, indexes.length);
  for (let i = 0; i < count; i += 1) next = tryStrike(next, indexes[i]);
  return next;
}

function firstDecoy(state) {
  const legal = new Set(state.puzzle.legal[state.step] ?? []);
  const offer = state.puzzle.offer[state.step] ?? [];
  return offer.find((index) => !legal.has(index));
}

function puzzleIndexFor(name) {
  if (name === 'cover' || name === 'miss') return 5;
  return 0;
}

export function stageShot(name, seed) {
  const puzzleIndex = puzzleIndexFor(name);
  let state = startRound(puzzleAt(puzzleIndex), puzzleIndex, puzzleCount());
  if (name === 'cover') {
    state.lastFlag = '✓';
    state.lastNote = '✓ H keeps SOWING. ✗ O is refused and the word stays SHOWING. Tray must spell HOW.';
    return state;
  }
  if (name === 'play') {
    return playSolution(state, 1);
  }
  if (name === 'miss') {
    const decoy = firstDecoy(state);
    if (decoy === undefined) {
      state.lastFlag = '✗';
      state.lastNote = '✗ refused. That letter is not a legal strike. Board unchanged.';
      return state;
    }
    return tryStrike(state, decoy);
  }
  if (name === 'end') {
    return playSolution(state, state.puzzle.solution.length);
  }
  return state;
}
