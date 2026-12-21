// THE FINE PRINT — ep 01. One idea, one turn: everyone can see what people really call them.
// Shot language: medium and close only (this format lives on faces), wides carry the street with no actors.
// Every beat is tied to a narration word time.
PROD.pack = 'editorial'; PROD.mood = 'mystery';

// 1 — 0.00 → 7.24: the town, then the board. A new slip appears on it.
shot3d(0, (X) => {
  fineprintStreet(X);
  X.camera([[0, { pos: [-1.2, 2.2, 6.4], look: [0, 1.6, -3.2], fov: 30 }], [T(14), { pos: [-0.6, 1.9, 3.4], look: [0, 1.7, -3.4], fov: 26 }, 1.0]]);
}, { tr: 'fade' });

// 2 — 7.24 → 19.04: Dan reaches the board, reads it; the street behind him fills with people.
{ const a = T(16);
  shot3d(a, (X) => {
    const s = fineprintStreet(X);
    const A = X.card(HERO, { at: [s.board[0] - 0.1, s.board[1] + 1.5], face: 0, expr: [[a, 'neutral'], [T(23), 'worry']], armR: [[a, 'reach'], [T(23), 'down']] });
    X.camera([[a, { on: A, shot: 'close', face: 0, yaw: 8, pitch: 2 }], [T(23), { on: A, shot: 'ecu', face: 0, yaw: 14, pitch: 0 }, 0.9]]);
  }, { tr: 'cut' });
}

// 3 — 19.04 → 32.12: the diner. NEIGHBOUR over the neighbour, then STRANGER over Dan.
{ const a = T(42);
  shot3d(a, (X) => {
    const s = fineprintDiner(X);
    const A = X.card(HERO, { at: s.stoolB, face: 0, moves: [[a, 'sit', { y: 0.83 }]], expr: [[a, 'neutral'], [T(60), 'worry'], [T(65), 'shock']], armR: [[a, 'relax'], [T(61), 'hold']] });
    const D = X.card(DAD, { at: s.stoolC, face: 0, moves: [[a, 'sit', { y: 0.83 }]], expr: [[a, 'happy']], armR: [[a, 'hold']] });
    X.camera([[a, { on: A, shot: 'close', face: 0, yaw: 8, pitch: 2 }], [T(60), { on: D, shot: 'close', face: 0, yaw: 10 }, 0.9], [T(65), { on: A, shot: 'ecu', face: 0, yaw: 8 }, 0.8]]);
  }, { ui: (u, X) => {
    fpWord(X, X.cards[1], 'NEIGHBOUR', T(60), T(61) + 1.6)(u);
    fpWord(X, X.cards[0], 'STRANGER', T(65), T(66) + 0.6)(u);
  } });
}

// 4 — 32.12 → 49.60: the street. Everybody has one. The old man at the end of the block has none.
{ const a = T(66);
  shot3d(a, (X) => {
    const s = fineprintStreet(X);
    const A = X.card(HERO, { at: [-0.4, 1.2], face: 0, expr: [[a, 'sad']], armR: [[a, 'pocket']] });
    const O = X.card(GRAN, { at: [s.oldMan[0] - 1.2, s.oldMan[1] + 0.9], face: -30, expr: [[a, 'neutral']], armR: [[a, 'down']] });
    X.camera([[a, { on: A, shot: 'close', face: 0, yaw: -8, pitch: 2 }], [T(87), { on: O, shot: 'close', face: 0, yaw: 16, pitch: 2 }, 1.0]]);
  }, { tr: 'cut' });
}

// 5 — 49.60 → 53.18: the old man's slip. It is not a word. It is a name.
{ const a = T(105);
  shot3d(a, (X) => {
    const s = fineprintStreet(X);
    const O = X.card(GRAN, { at: [s.oldMan[0] - 0.6, s.oldMan[1] + 0.7], face: -20, expr: [[a, 'neutral'], [T(109), 'happy']], armR: [[a, 'hold']] });
    X.camera([[a, { on: O, shot: 'close', face: 0, yaw: 10, pitch: 0 }], [T(109), { on: O, shot: 'ecu', face: 0, yaw: 6 }, 0.9]]);
  }, { tr: 'push', ui: (u, X) => fpWord(X, X.cards[0], 'DAN', T(109), T(111) + 0.5)(u) });
}

// 6 — 53.18 → end: the rule expires. Locked, clean, nothing moving.
{ const a = T(111);
  shot3d(a, (X) => {
    fineprintStreet(X);
    X.card(HERO, { at: [0.2, 1.4], face: 0, expr: [[a, 'tired']], armR: [[a, 'pocket']] });
    X.camera([[a, { on: X.cards[0], shot: 'close', face: 0, yaw: 0, pitch: 0 }]]);
  }, { tr: 'cut', drift: 0, push: 0, settle: 0 });
}
