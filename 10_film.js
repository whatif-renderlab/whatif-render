// smoke test — one 4 s shot: the hero in a living room, a two-word hud, a slow push-in
PROD.pack = 'classic'; PROD.mood = 'home';
shot3d(0, (X) => {
  const W = X.set('room', { kind: 'living', tod: 'day' }), s = W.spots;
  const A = X.card(HERO, { at: [s.sofa[0] - 1.7, s.sofa[1] + 0.9], face: 25, expr: [[0, 'happy'], [1.6, 'wow']], armR: [[0, 'down'], [1.4, 'wave']] });
  X.camera([[0, { on: A, shot: 'full', face: 0, yaw: 12, pitch: 6 }], [3.4, { on: A, shot: 'medium', face: 0, yaw: 18 }, 1.0]]);
}, { ui: (u) => hud(['SMOKE TEST'], 0.15, 3.0) });
