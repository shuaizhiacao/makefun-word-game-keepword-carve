// Hand-checked Keepword Carve puzzles. Built in this session from offline word lists.
// legal[step] is every index whose removal leaves a real word.
// offer[step] is the 2–4 marked candidates (legal strikes plus a decoy when a step has only one legal strike).
// The game accepts a strike only if its index is in legal[step]. It never loads a dictionary.

export const PUZZLE_BANK = [
  {
    id: "planets-set",
    start: "PLANETS",
    target: "SET",
    solution: [6, 4, 4],
    legal: [[4, 5, 6], [4, 5], [1, 3, 4]],
    offer: [[4, 5, 6], [4, 5], [1, 3, 4]],
  },
  {
    id: "friends-res",
    start: "FRIENDS",
    target: "RES",
    solution: [1, 2, 4],
    legal: [[1, 6], [1, 2, 5], [2, 3, 4]],
    offer: [[1, 6], [1, 2, 5], [2, 3, 4]],
  },
  {
    id: "pleased-del",
    start: "PLEASED",
    target: "DEL",
    solution: [6, 5, 1],
    legal: [[0, 6], [0, 1, 5], [0, 1, 4]],
    offer: [[0, 6], [0, 1, 5], [0, 1, 4]],
  },
  {
    id: "stripes-ess",
    start: "STRIPES",
    target: "ESS",
    solution: [5, 0, 4],
    legal: [[0, 2, 5, 6], [0, 5], [0, 1, 4]],
    offer: [[0, 2, 5, 6], [0, 5], [0, 1, 4]],
  },
  {
    id: "created-dec",
    start: "CREATED",
    target: "DEC",
    solution: [6, 2, 0],
    legal: [[2, 6], [2, 3], [0, 1]],
    offer: [[2, 6], [2, 3], [0, 1]],
  },
  {
    id: "showing-how",
    start: "SHOWING",
    target: "HOW",
    solution: [1, 1, 1],
    legal: [[1], [0, 1], [0, 1, 3]],
    offer: [[1, 2, 4], [0, 1], [0, 1, 3]],
  },
  {
    id: "stories-ist",
    start: "STORIES",
    target: "IST",
    solution: [4, 5, 1],
    legal: [[0, 4], [0, 1, 5], [0, 1]],
    offer: [[0, 4], [0, 1, 5], [0, 1]],
  },
  {
    id: "changes-sec",
    start: "CHANGES",
    target: "SEC",
    solution: [6, 5, 0],
    legal: [[5, 6], [5], [0, 4]],
    offer: [[5, 6], [2, 4, 5], [0, 4]],
  },
  {
    id: "statute-tue",
    start: "STATUTE",
    target: "TUE",
    solution: [5, 4, 4],
    legal: [[5], [4], [0, 1, 4]],
    offer: [[4, 5, 6], [2, 4, 5], [0, 1, 4]],
  },
  {
    id: "derived-der",
    start: "DERIVED",
    target: "DER",
    solution: [6, 1, 1],
    legal: [[6], [1], [0, 1]],
    offer: [[3, 5, 6], [1, 3, 5], [0, 1]],
  },
  {
    id: "posters-str",
    start: "POSTERS",
    target: "STR",
    solution: [6, 3, 4],
    legal: [[3, 6], [3], [4]],
    offer: [[3, 6], [1, 3, 4], [1, 3, 4]],
  },
  {
    id: "playing-pay",
    start: "PLAYING",
    target: "PAY",
    solution: [0, 1, 1],
    legal: [[0, 1, 2], [1], [1]],
    offer: [[0, 1, 2], [1, 3, 5], [1, 2, 4]],
  },
  {
    id: "starting-tar",
    start: "STARTING",
    target: "TAR",
    solution: [4, 2, 2],
    legal: [[0, 3, 4], [0, 2], [2]],
    offer: [[0, 3, 4], [0, 2], [2, 3, 5]],
  },
  {
    id: "heather-here",
    start: "HEATHER",
    target: "HERE",
    solution: [4, 1, 4, 3],
    legal: [[4], [0, 1], [4], [0, 2, 3]],
    offer: [[2, 4, 5], [0, 1], [1, 3, 4], [0, 2, 3]],
  },
  {
    id: "estates-see",
    start: "ESTATES",
    target: "SEE",
    solution: [6, 0, 4],
    legal: [[0, 6], [0], [0, 1, 4]],
    offer: [[0, 6], [0, 3, 5], [0, 1, 4]],
  },
  {
    id: "managers-sam",
    start: "MANAGERS",
    target: "SAM",
    solution: [7, 3, 0],
    legal: [[3, 6, 7], [3, 6], [0, 5]],
    offer: [[3, 6, 7], [3, 6], [0, 5]],
  },
  {
    id: "courses-sos",
    start: "COURSES",
    target: "SOS",
    solution: [6, 1, 3],
    legal: [[1, 2, 6], [1, 2], [3, 4]],
    offer: [[1, 2, 6], [1, 2], [3, 4]],
  },
  {
    id: "theater-ter",
    start: "THEATER",
    target: "TER",
    solution: [0, 1, 4],
    legal: [[0], [0, 1], [4]],
    offer: [[0, 3, 5], [0, 1], [1, 3, 4]],
  },
  {
    id: "soldiers-sis",
    start: "SOLDIERS",
    target: "SIS",
    solution: [7, 4, 0],
    legal: [[4, 7], [4], [0]],
    offer: [[4, 7], [1, 4, 5], [0, 1, 4]],
  },
  {
    id: "careers-ers",
    start: "CAREERS",
    target: "ERS",
    solution: [3, 4, 4],
    legal: [[3, 4, 6], [3, 4, 5], [0, 3, 4]],
    offer: [[3, 4, 6], [3, 4, 5], [0, 3, 4]],
  },
];

export function puzzleCount() {
  return PUZZLE_BANK.length;
}

export function puzzleAt(index) {
  const count = PUZZLE_BANK.length;
  const safe = ((index % count) + count) % count;
  return PUZZLE_BANK[safe];
}
