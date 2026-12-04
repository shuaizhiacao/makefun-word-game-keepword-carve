// One strike on the current word. Legality comes only from the puzzle's
// prechecked legal set for this step. No dictionary is consulted.

export function removeAt(word, index) {
  return word.slice(0, index) + word.slice(index + 1);
}

/**
 * Marks the 2–4 offered letters. An offered index that is also in `legalIndexes`
 * is ✓. An offered index outside that set is a decoy and is ✗.
 */
export function markOffered(word, offerIndexes, legalIndexes) {
  const legal = new Set(legalIndexes);
  return offerIndexes.map((index) => ({
    index,
    letter: word[index],
    allowed: legal.has(index),
    flag: legal.has(index) ? '✓' : '✗',
    remain: removeAt(word, index),
  }));
}

export function isLegalStrike(legalIndexes, index) {
  return legalIndexes.includes(index);
}

/** Apply a legal strike. Caller must already know the index is in the legal set. */
export function applyStrike(state, index) {
  const letter = state.word[index];
  const nextWord = removeAt(state.word, index);
  const tray = state.tray + letter;
  const chain = state.chain.concat(nextWord);
  const step = state.step + 1;
  const solved = tray === state.target && step === state.target.length;
  return {
    ...state,
    word: nextWord,
    tray,
    chain,
    step,
    solved,
    lastFlag: '✓',
    lastNote: `✓ ${letter} struck. ${nextWord} stays a word. Tray ${formatTray(tray)}.`,
  };
}

export function refuseStrike(state, index) {
  const letter = state.word[index] ?? '?';
  const remain = index >= 0 && index < state.word.length ? removeAt(state.word, index) : state.word;
  return {
    ...state,
    lastFlag: '✗',
    lastNote: `✗ ${letter} refused. ${remain} is not a kept word. Board unchanged.`,
  };
}

export function formatTray(tray) {
  if (!tray) return '· · ·';
  return tray.split('').join('·');
}

export function formatTargetSlots(target, tray) {
  return target.split('').map((letter, index) => (index < tray.length ? tray[index] : '·'));
}
