// Boot Keepword Carve. Mouse clicks a letter. Keys 1–4 strike the ✓ candidates
// in marked order. ENTER confirms the first ✓. U undoes. N next. R restart.
// ?shot=cover|play|miss|end paints a fixed frame and sets window.__shotReady.

import { puzzleAt, puzzleCount } from './puzzleBank.js';
import { startRound, tryStrike, undoStrike } from './playRound.js';
import { candidateKeyIndex, paintBoard } from './paintBoard.js';
import { shotName, stageShot } from './stageShot.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '1', 10);
const seed = Number.isInteger(seedParam) ? seedParam : 1;

const board = document.getElementById('board');
let puzzleIndex = 0;
let state = startRound(puzzleAt(puzzleIndex), puzzleIndex, puzzleCount());

function render() {
  paintBoard(board, state);
}

function restart() {
  state = startRound(puzzleAt(puzzleIndex), puzzleIndex, puzzleCount());
  render();
}

function nextPuzzle() {
  puzzleIndex = (puzzleIndex + 1) % puzzleCount();
  restart();
}

function strike(index) {
  if (index === undefined) return;
  state = tryStrike(state, index);
  render();
}

function onClick(event) {
  const button = event.target.closest('.letter');
  if (!button || button.disabled) return;
  strike(Number(button.dataset.index));
}

function onKey(event) {
  const key = event.key.toLowerCase();
  if (key === 'u') {
    state = undoStrike(state);
    render();
    return;
  }
  if (key === 'r') {
    restart();
    return;
  }
  if (key === 'n') {
    nextPuzzle();
    return;
  }
  if (key === 'enter') {
    strike(candidateKeyIndex(state, 1));
    event.preventDefault();
    return;
  }
  if (key >= '1' && key <= '4') {
    strike(candidateKeyIndex(state, Number(key)));
    event.preventDefault();
  }
}

function armLive() {
  board.addEventListener('click', onClick);
  document.getElementById('btn-undo').addEventListener('click', () => {
    state = undoStrike(state);
    render();
  });
  document.getElementById('btn-restart').addEventListener('click', restart);
  document.getElementById('btn-next').addEventListener('click', nextPuzzle);
  window.addEventListener('keydown', onKey);
  render();
}

function armShot(name) {
  state = stageShot(shotName(name), seed);
  puzzleIndex = state.puzzleIndex;
  let painted = 0;
  function paint() {
    render();
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

if (shot) armShot(shot);
else armLive();
