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
function makeHill() { const c = mkCanvas(VW, VH), g = c.getContext('2d'), im = g.createImageData(VW, VH), N = makeNoise(8), B = BIOME.yard, P = B.rock.map(hexRGB), Q = B.top.map(hexRGB); for (let x = 0; x < VW; x++) { const top = 232 - 34 * Math.exp(-(((x - 335) / 105) ** 2)) - N(x / 30, 1) * 8; for (let y = Math.floor(top); y < VH; y++) { const d = y - top, i = (y * VW + x) * 4, k = d < 5 + N(x / 5, 2) * 4 ? Q[clamp(3 - Math.floor(d / 2.2), 0, 3)] : P[clamp(Math.round(3.6 - d * .12 + (N(x / 9, y / 7) - .5) * 1.6), 0, 5)]; im.data.set([...k, 255], i); } } g.putImageData(im, 0, 0); const R = rng(5); for (let i = 0; i < 160; i++) { const x = Math.floor(R() * VW), top = 232 - 34 * Math.exp(-(((x - 335) / 105) ** 2)) - N(x / 30, 1) * 8, h = 2 + R() * 6; g.fillStyle = B.top[1 + Math.floor(R() * 3)]; g.fillRect(x, top - h, 1, h + 1); } g.fillStyle = INK; g.fillRect(318, 168, 34, 32); g.beginPath(); g.arc(335, 168, 17, 0, 7); g.fill(); g.fillStyle = B.rock[3]; g.fillRect(319, 168, 32, 31); g.beginPath(); g.arc(335, 168, 16, 0, 7); g.fill(); g.fillStyle = B.rock[4]; g.fillRect(319, 168, 3, 31); g.fillStyle = B.rock[1]; for (const [w, y] of [[16, 172], [20, 177], [11, 182]]) g.fillRect(327, y, w, 2); return c; }
export function paintMenu(c, dt) {
  T += dt; hill = hill || makeHill(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; drawBack(c, 'yard', 60 + Math.sin(T * .05) * 30, T); drawFog(c, T * 3, T, '#fff', .3, 130); c.drawImage(hill, 0, 0);
  const q = restPose(T), look = Math.sin(T * .37), nod = T % 11 > 9.6; q.sit = 1; q.l1 = 1.15 + Math.sin(T * 2.1) * .28; q.l2 = 1.15 - Math.sin(T * 2.1) * .28; q.k1 = q.k2 = .9;  q.tilt = nod ? Math.sin(T * 9) * .18 : look * .14; q.ey = look > .3 ? -1 : 0; q.shut = T % 4.3 < .12; const L = { ...PLAIN, ...wearLook(Wear) }, h = drawBones(c, 336, 154, 1, L, q);
  c.globalCompositeOperation = 'multiply'; c.fillStyle = '#a9b3cf'; c.fillRect(0, 0, VW, VH); c.globalCompositeOperation = 'lighter'; drawGlow(c, L.eye, h.x, h.y, 24, .22); drawGlow(c, '#c7dbcd', 388, 62, 120, .18); for (let i = 0; i < 24; i++) { const a = i * 61.7, X = (a * 7 + T * (3 + i % 4)) % VW, Y = VH - ((a * 5 + T * (6 + i % 6)) % 190); c.globalAlpha = .35 + Math.sin(T * 2 + i) * .3; c.fillStyle = '#9ff0e0'; c.fillRect(X | 0, Y | 0, 1 + (i % 7 === 0), 1); } c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; drawFog(c, 90 - T * 4, T, '#fff', .2, 196); G.fade = 0; G.white = 0; G.red = 0; veil(c);
}
