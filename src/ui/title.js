// ---------- the picture behind the main menu: someone small, sitting on a grave, watching the moon ----------
import { G, VW, VH } from '../core/state.js';
import { RAMP, INK, blit, drawGlow, whenArtLost } from '../core/paint.js';
import { drawBack, drawFog, veil } from '../world/scene.js';
import { BIOME } from '../world/terrain.js';
import { drawBones, PLAIN, restPose } from '../player/art.js';
import { Wear, wearLook } from '../systems/wardrobe.js';
import { mkCanvas, hexRGB } from '../core/paint.js';
import { makeNoise, clamp, rng } from '../core/util.js';
let hill = null, T = 0; whenArtLost(() => { hill = null; });
const SX = 335, SY = 157; // the middle of the stone's round top
function makeStone(N) { // an old headstone, lit from the right, where the moon is. It is taller than what shows: its foot is under the grass
  const c = mkCanvas(VW, VH), g = c.getContext('2d'), P = ['#20283c', '#46536e', '#5f6e8a', '#7888a2', '#94a4ba', '#c2d0dc'], inside = (x, y, r) => y > SY ? Math.abs(x - SX) <= r : Math.hypot(x - SX, y - SY) <= r + .3, px = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(SX + x, SY + y, w, h); };
  for (let y = SY - 18; y < 214; y++) for (let x = SX - 18; x <= SX + 18; x++) {
    if (!inside(x, y, 17)) continue; let col = P[3];
    if (!inside(x, y, 16)) col = INK; else if (!inside(x + 1, y - 1, 16)) col = P[5]; else if (!inside(x + 3, y - 2, 16)) col = P[4]; else if (!inside(x - 4, y, 16)) col = P[1]; else if (!inside(x - 5, y, 16)) col = P[2]; else if (y > SY + 22 && N(x / 5, y / 4) > .6) col = P[2];
    g.fillStyle = col; g.fillRect(x, y, 1, 1);
  }
  for (const [x, y, w] of [[-5, 10, 12], [-7, 16, 16], [-4, 22, 10]]) { px(x, y, w, 2, P[0]); px(x, y + 2, w, 1, P[4]); } // a name nobody can read any more
  for (const [x, y] of [[13, 1], [12, 2], [12, 3], [11, 4], [12, 5], [11, 6]]) px(x, y, 1, 1, P[0]); // a crack
  const M = BIOME.yard.top; for (const [x, y, w] of [[-16, -3, 2], [-16, -1, 4], [-16, 1, 3], [-16, 3, 2], [11, 31, 5], [8, 33, 8], [-16, 30, 4], [-16, 32, 7], [-16, 34, 10]]) { px(x, y, w, 2, M[1]); px(x, y, Math.max(1, w - 1), 1, M[2]); } // moss
  return c;
}
function makeHill() {
  const c = mkCanvas(VW, VH), g = c.getContext('2d'), im = g.createImageData(VW, VH), N = makeNoise(8), B = BIOME.yard, P = B.rock.map(hexRGB), Q = B.top.map(hexRGB), away = Math.abs;
  const topAt = x => 232 - 34 * Math.exp(-(((x - SX) / 105) ** 2)) - N(x / 30, 1) * 8; // a hill
  for (let x = 0; x < VW; x++) { const top = topAt(x), by = away(x - SX + 5) < 21 ? 1 : 0; for (let y = Math.floor(top); y < VH; y++) { const d = y - top, i = (y * VW + x) * 4, k = d < 5 + N(x / 5, 2) * 4 ? Q[clamp(3 - by - Math.floor(d / 2.2), 0, 3)] : P[clamp(Math.round(3.6 - d * .12 + (N(x / 9, y / 7) - .5) * 1.6), 0, 5)]; im.data.set([...k, 255], i); } }
  g.putImageData(im, 0, 0); const R = rng(5), blade = (x, h, col) => { g.fillStyle = col; g.fillRect(x, Math.floor(topAt(x)) - h, 1, h + 2); };
  for (let i = 0; i < 160; i++) { const x = Math.floor(R() * VW), h = Math.round(2 + R() * 6); if (away(x - SX) < 17 && h > 4) continue; blade(x, h, B.top[1 + Math.floor(R() * 3)]); }
  for (let x = SX - 21; x <= SX + 21; x++) { const e = away(x - SX) / 21, h = Math.round((1 + R() * 3) + (e > .6 ? R() * 7 * e : 0)); if (R() < .8) blade(x, h, B.top[R() < .5 ? 1 : 2]); if (R() < .16) blade(x, h + 1, B.top[3]); } // grass grown up against the foot of the stone
  for (const [x, h, col] of [[313, 7, '#d8d4ec'], [317, 5, '#b8b0dc'], [356, 6, '#d8d4ec']]) { blade(x, h, B.top[1]); const y = Math.floor(topAt(x)) - h; g.fillStyle = col; g.fillRect(x - 1, y - 1, 3, 1); g.fillRect(x, y - 2, 1, 3); } // somebody left flowers
  g.globalCompositeOperation = 'destination-over'; g.drawImage(makeStone(N), 0, 0); g.globalCompositeOperation = 'source-over'; return c; // the stone goes in last, behind the ground
}
export function paintMenu(c, dt) {
  T += dt; hill = hill || makeHill(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; drawBack(c, 'yard', 60 + Math.sin(T * .05) * 30, T); drawFog(c, T * 3, T, '#fff', .3, 130); c.drawImage(hill, 0, 0);
  const q = restPose(T), look = Math.sin(T * .37), nod = T % 11 > 9.6; q.sit = 1; q.l1 = 1.15 + Math.sin(T * 2.1) * .28; q.l2 = 1.15 - Math.sin(T * 2.1) * .28; q.k1 = q.k2 = .9;  q.tilt = nod ? Math.sin(T * 9) * .18 : look * .14; q.ey = look > .3 ? -1 : 0; q.shut = T % 4.3 < .12; const L = { ...PLAIN, ...wearLook(Wear) }, h = drawBones(c, SX + 1, SY - 14, 1, L, q);
  c.globalCompositeOperation = 'multiply'; c.fillStyle = '#a9b3cf'; c.fillRect(0, 0, VW, VH); c.globalCompositeOperation = 'lighter'; drawGlow(c, L.eye, h.x, h.y, 24, .22); drawGlow(c, '#c7dbcd', 388, 62, 120, .18); for (let i = 0; i < 24; i++) { const a = i * 61.7, X = (a * 7 + T * (3 + i % 4)) % VW, Y = VH - ((a * 5 + T * (6 + i % 6)) % 190); c.globalAlpha = .35 + Math.sin(T * 2 + i) * .3; c.fillStyle = '#9ff0e0'; c.fillRect(X | 0, Y | 0, 1 + (i % 7 === 0), 1); } c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; drawFog(c, 90 - T * 4, T, '#fff', .2, 196); G.fade = 0; G.white = 0; G.red = 0; veil(c);
}
