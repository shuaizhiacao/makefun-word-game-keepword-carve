// Paint the board from round state. Offered letters show ✓ or ✗ in text.

import { formatTargetSlots, formatTray, markOffered } from './carveStep.js';
import { legalNow, offerNow } from './playRound.js';

function letterButton(letter, index, extraClass, label, flag, keyNumber) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = `letter ${extraClass}`;
  button.dataset.index = String(index);
  const face = document.createElement('span');
  face.className = 'face';
  face.textContent = letter;
  button.append(face);
  if (flag) {
    const mark = document.createElement('span');
    mark.className = 'mark-flag';
    mark.textContent = flag;
    button.append(mark);
  }
  if (keyNumber) {
    const keycap = document.createElement('span');
    keycap.className = 'keycap';
    keycap.textContent = String(keyNumber);
    button.append(keycap);
  }
  if (label) button.setAttribute('aria-label', label);
  return button;
}

export function paintBoard(root, state) {
  const puzzleLine = root.querySelector('#puzzle-line');
  const letters = root.querySelector('#letters');
  const verdict = root.querySelector('#verdict');
  const chain = root.querySelector('#chain');
  const tray = root.querySelector('#tray');
  const target = root.querySelector('#target');
  const stageLabel = root.querySelector('#stage-label');
  const status = document.getElementById('status');

  const title = state.puzzle.id.replace(/-/g, ' ').toUpperCase();
  puzzleLine.textContent = `PUZZLE ${state.puzzleIndex + 1} / ${state.puzzleTotal} · ${title}`;
  stageLabel.textContent = state.solved
    ? 'CARVED'
    : `NOW · STEP ${state.step + 1} OF ${state.target.length}`;

  letters.replaceChildren();
  if (state.solved) {
    state.word.split('').forEach((letter, index) => {
      const button = letterButton(letter, index, 'idle', letter, '', 0);
      button.disabled = true;
      letters.append(button);
    });
  } else {
    const legal = legalNow(state);
    const offer = offerNow(state);
    const marks = markOffered(state.word, offer, legal);
    const byIndex = new Map(marks.map((mark) => [mark.index, mark]));
    state.word.split('').forEach((letter, index) => {
      const mark = byIndex.get(index);
      if (!mark) {
        const button = letterButton(letter, index, 'idle', `${letter}, not a candidate`, '', 0);
        button.disabled = true;
        letters.append(button);
        return;
      }
      const keyNumber = offer.indexOf(index) + 1;
      const button = letterButton(
        letter,
        index,
        mark.allowed ? 'ok' : 'bad',
        mark.allowed
          ? `${letter}, legal, key ${keyNumber}, leaves ${mark.remain}`
          : `${letter}, illegal, leaves ${mark.remain}`,
        mark.flag,
        keyNumber,
      );
      letters.append(button);
    });
  }

  verdict.className = 'verdict';
  if (state.lastFlag === '✓' || state.solved) verdict.classList.add('ok');
  if (state.lastFlag === '✗') verdict.classList.add('bad');
  if (state.solved) verdict.classList.add('win');
  verdict.textContent = state.lastNote;

  chain.textContent = state.chain.join(' → ');
  tray.replaceChildren();
  const trayText = formatTray(state.tray);
  if (!state.tray) {
    tray.textContent = 'empty — struck letters land here, in order';
  } else {
    state.tray.split('').forEach((letter) => {
      const slot = document.createElement('span');
      slot.className = 'filled';
      slot.textContent = letter;
      tray.append(slot);
    });
  }

  target.replaceChildren();
  formatTargetSlots(state.target, state.tray).forEach((slotText, index) => {
    const slot = document.createElement('span');
    slot.className = index < state.tray.length ? 'filled' : 'empty';
    slot.textContent = slotText;
    target.append(slot);
  });
  const name = document.createElement('span');
  name.className = 'target-name';
  name.textContent = `${state.tray.length}/${state.target.length} ${state.target}`;
  target.append(name);

  root.classList.toggle('won', state.solved);
  if (status) status.textContent = `${state.word}. ${state.lastNote} Tray ${trayText}.`;
}

export function candidateKeyIndex(state, keyNumber) {
  const offer = offerNow(state);
  return offer[keyNumber - 1];
}
