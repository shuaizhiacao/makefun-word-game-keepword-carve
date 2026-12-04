// Round state for one preset puzzle. A strike advances only when its index is
// in the current step's prechecked legal set. Undo restores the previous word.

import { applyStrike, refuseStrike } from './carveStep.js';

export function startRound(puzzle, puzzleIndex, puzzleTotal) {
  return {
    puzzle,
    puzzleIndex,
    puzzleTotal,
    word: puzzle.start,
    target: puzzle.target,
    tray: '',
    chain: [puzzle.start],
    step: 0,
    solved: false,
    lastFlag: '',
    lastNote: `Strike a ✓ letter in ${puzzle.start}. Struck letters must spell ${puzzle.target}.`,
    history: [],
  };
}

export function legalNow(state) {
  if (state.solved) return [];
  return state.puzzle.legal[state.step] ?? [];
}

export function offerNow(state) {
  if (state.solved) return [];
  return state.puzzle.offer[state.step] ?? legalNow(state);
}

export function tryStrike(state, index) {
  if (state.solved) return state;
  if (index === undefined || index < 0 || index >= state.word.length) return state;
  const offer = offerNow(state);
  if (!offer.includes(index)) return state;
  const legal = legalNow(state);
  if (!legal.includes(index)) return refuseStrike(state, index);
  const snapshot = {
    word: state.word,
    tray: state.tray,
    chain: state.chain.slice(),
    step: state.step,
    solved: state.solved,
    lastFlag: state.lastFlag,
    lastNote: state.lastNote,
  };
  const next = applyStrike(state, index);
  next.history = state.history.concat(snapshot);
  if (next.solved) {
    next.lastNote = `✓ Carved. ${next.chain.join(' → ')}. Tray spells ${next.target}.`;
  }
  return next;
}

export function undoStrike(state) {
  if (state.history.length === 0) {
    return { ...state, lastFlag: '', lastNote: 'Nothing to undo.' };
  }
  const previous = state.history[state.history.length - 1];
  return {
    ...state,
    ...previous,
    chain: previous.chain.slice(),
    history: state.history.slice(0, -1),
    lastFlag: '',
    lastNote: `Undid. Back to ${previous.word}.`,
  };
}
