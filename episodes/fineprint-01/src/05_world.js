// THE FINE PRINT — episode 01. World built for this episode only: one small-town main street
// (diner, post office, notice board with pinned slips) and the diner counter inside it.
// The hero outfit is PINNED here on purpose: never let heroFor(seed) pick it (a random outfit can break the body rig).
import { bx, cyl, sph } from './3d/world3d.js';
import { mat } from './3d/char3d.js';

HERO = heroIn({
  top: { kind: 'flannel', col: '#2f5d50' },
  legs: { kind: 'jeans', col: '#2b3a55' },
  shoes: { kind: 'sneaker', col: '#e8e2d6' },
  acc: ['cap'], hat: '#b4413a',
});

const FP = {
  road: '#4b4f55', walk: '#b9b2a4', diner: '#8d3b34', trim: '#f1e9d8',
  glass: '#b9d2d8', brick: '#b98a72', slip: '#f7f3e6', ink: '#22201d', wood: '#7d6a4f',
};
const FPM = (c, o) => mat(c, o || {});
// place a box with its base at y0 (X.put positions by centre)
const boxAt = (X, w, h, d, m, x, y0, z, o) => X.put(bx(w, h, d, m, o || { r: 0.02 }), x, z, { y: y0 + h / 2 });

/** the street: diner left, post office right, notice board centre, lamps, bench, one parked car */
function fineprintStreet(X) {
  X.light({ tod: 'day', sunFrom: [-1, 0.7], center: [0, 0], size: 20 });
  X.world.room = { w: 28, d: 16, h: 10 };
  boxAt(X, 28, 0.16, 16, FPM(FP.road, {}), 0, -0.16, 0);      // road
  boxAt(X, 28, 0.22, 2.8, FPM(FP.walk, {}), 0, -0.06, -3.8); // far walk
  boxAt(X, 28, 0.22, 2.8, FPM(FP.walk, {}), 0, -0.06, 3.8);    // near walk
  // diner, left of frame
  boxAt(X, 9, 5.2, 6, FPM(FP.diner, {}), -6.6, 0, -6.2);
  boxAt(X, 9.2, 1.3, 0.3, FPM(FP.trim), -6.6, 3.9, -3.15);
  for (let i = 0; i < 4; i++) boxAt(X, 1.5, 2.0, 0.12, FPM(FP.glass, { r: 0.08, m: 0.2 }), -9.9 + i * 2.2, 1.3, -3.1);
  boxAt(X, 1.5, 2.7, 0.18, FPM('#5c4632'), -3.6, 0, -3.1);                                    // diner door
  // post office, right of frame
  boxAt(X, 8, 6, 6, FPM(FP.brick, {}), 7.4, 0, -6.4);
  boxAt(X, 1.7, 2.8, 0.2, FPM('#5c4632'), 7.4, 0, -3.3);
  boxAt(X, 8.2, 0.4, 0.24, FPM(FP.trim), 7.4, 3.2, -3.25);
  // notice board: two posts, a board, slips pinned on it
  cyl(0.08, 0.08, 2.0, FPM(FP.wood)).position.set(0, 0, 0);
  const p1 = cyl(0.08, 0.08, 2.0, FPM(FP.wood)); X.put(p1, -0.55, -3.5, { y: 1.0 });
  const p2 = cyl(0.08, 0.08, 2.0, FPM(FP.wood)); X.put(p2, 0.55, -3.5, { y: 1.0 });
  boxAt(X, 1.8, 1.15, 0.1, FPM(FP.wood, {}), 0, 1.45, -3.5);
  for (let i = 0; i < 6; i++) boxAt(X, 0.32, 0.42, 0.02, FPM(FP.slip), -0.55 + (i % 3) * 0.55, 1.62 + Math.floor(i / 3) * 0.5, -3.43);
  // street lamps, bench, planters
  for (const x of [-4.6, 4.6]) { const p = cyl(0.07, 0.07, 3.4, FPM('#3c4046')); X.put(p, x, -3.4, { y: 1.7 }); const hd = sph(0.2, FPM('#f3e2c0', { em: '#ffd9a0', ei: 0.5 })); X.put(hd, x, -3.4, { y: 3.5 }); }
  const bench = X.prop('bench'); X.put(bench, 3.0, -3.0, { y: 0.2, ry: 0.1 });
  const planter = X.prop('plant'); X.put(planter, -2.2, -2.9);
  const car = X.prop('car', { col: '#5d6b7a' }); X.put(car, 8.2, 1.6, { ry: -0.08 });
  X.world.colliders.push({ min: [-13, 0, -9], max: [13, 5, -2.9] });
  X.world.colliders.push({ min: [-1.2, 0, -3.8], max: [1.2, 2.6, -3.2] });
  X.world.spots = { board: [0, -2.6], kerb: [0, 2.4], door: [-3.6, -2.2], walkMid: [-1.2, 1.2], oldMan: [5.6, 0.6] };
  return X.world.spots;
}

/** the diner counter: stools, counter, pie case, street light through the window */
function fineprintDiner(X) {
  X.light({ tod: 'day', interior: true, center: [0, 0], size: 9 });
  X.world.room = { w: 12, d: 10, h: 4.4 };
  boxAt(X, 12, 0.18, 10, FPM('#8f7f66', {}), 0, -0.18, 0);
  boxAt(X, 12, 4.4, 0.3, FPM('#e6dcc8', {}), 0, 0, -4.9);
  boxAt(X, 8, 1.0, 1.0, FPM('#9a3f36', { r: 0.05 }), 0, 0, -0.9);
  boxAt(X, 8.3, 0.1, 1.2, FPM(FP.trim), 0, 1.0, -0.9);
  for (let i = 0; i < 5; i++) {
    const seat = cyl(0.3, 0.3, 0.1, FPM('#2c2a28')); X.put(seat, -3.2 + i * 1.6, 0.45, { y: 0.78 });
    const stem = cyl(0.06, 0.06, 0.72, FPM('#7a7268')); X.put(stem, -3.2 + i * 1.6, 0.45, { y: 0.4 });
  }
  boxAt(X, 4.4, 2.1, 0.1, FPM(FP.glass, { r: 0.06, m: 0.15 }), 2.6, 1.2, -4.7);
  const caseG = boxAt(X, 1.5, 1.0, 0.85, FPM(FP.glass, { op: 0.5, r: 0.04 }), -3.5, 1.1, -1.9);
  const pie = cyl(0.4, 0.4, 0.12, FPM('#c98a4b')); X.put(pie, -3.5, -1.9, { y: 1.28 });
  X.world.spots = { stoolA: [-1.7, 0.5], stoolB: [0.0, 0.5], stoolC: [1.7, 0.5], front: [0, 2.0] };
  return X.world.spots;
}

/** a printed line over someone's head: the word people use behind their back (world text, never a caption) */
const fpWord = (X, card, txt, t0, t1) => (u) => {
  if (u < t0 || u > t1) return;
  const k = Math.min(1, (u - t0) / 0.3) * Math.min(1, (t1 - u) / 0.3);
  if (!card || !card.headAt) return;
  const hp = card.headAt(); hp.y += 0.62;
  const [hx, hy, vis] = X.toScreen(hp);
  if (!vis) return;
  const sx = Math.max(220, Math.min(W - 220, hx));
  const sy = Math.max(96, Math.min(H * 0.82, hy));
  ui(() => { g.globalAlpha = k; text(txt, sx, sy, 34, FP.ink); g.globalAlpha = 1; });
};
