// ---------- one frame. Reads the simulation, never changes it ----------
import { G, VW, VH, TS, SET } from '../core/state.js';
import { mkCanvas, drawGlow, glow, blit, RAMP, INK } from '../core/paint.js';
import { lerp, clamp, TAU, makeNoise } from '../core/util.js';
import { FX } from '../core/fx.js';
import { paintRoom, backdrop, BIOME } from './terrain.js';
import { drawProp, shardSprite } from './propart.js';
import { drawHero, lookOf } from '../player/art.js';
import { drawFoe, drawShot } from '../enemies/art.js';
export const Scene = { cv: null, c: null, light: null, lc: null, white: null, wc: null, paint: null, id: null, fog: null, t: 0 };
let glows = [], lamps = [], off = [0, 0];
export const shine = (x, y, col, r, a = 1) => glows.push(x, y, col, r, a);
export const lampAt = (x, y, r, col) => lamps.push(x, y, r, col);
export function initScene(cv) { Scene.cv = cv; cv.width = VW; cv.height = VH; Scene.c = cv.getContext('2d'); Scene.c.imageSmoothingEnabled = false; Scene.light = mkCanvas(VW / 2, VH / 2); Scene.lc = Scene.light.getContext('2d'); Scene.white = mkCanvas(160, 120); Scene.wc = Scene.white.getContext('2d'); const f = Scene.fog = mkCanvas(512, 64), g = f.getContext('2d'), N = makeNoise(3), im = g.createImageData(512, 64); for (let y = 0; y < 64; y++) for (let x = 0; x < 512; x++) { const b = x / 512, n = lerp(N(x / 46, y / 15), N((x - 512) / 46, y / 15), b), v = clamp((n - .4) * 2.4, 0, 1) * Math.sin(y / 63 * Math.PI); const i = (y * 512 + x) * 4; im.data[i] = im.data[i + 1] = im.data[i + 2] = 255; im.data[i + 3] = Math.round(v * 5) / 5 * 120; } g.putImageData(im, 0, 0); }
function flashDraw(c, f, x, y, t) { // the whole enemy turns white for a moment
  const w = Scene.wc; w.setTransform(1, 0, 0, 1, 0, 0); w.globalCompositeOperation = 'source-over'; w.clearRect(0, 0, 160, 120); w.save(); w.translate(80 - Math.round(x), 100 - Math.round(y)); const n = glows.length; drawFoe(w, f, x, y, t); glows.length = n; w.restore(); w.globalCompositeOperation = 'source-atop'; w.fillStyle = '#fffbea'; w.fillRect(0, 0, 160, 120); c.drawImage(Scene.white, Math.round(x) - 80, Math.round(y) - 100);
}
export function drawBack(c, biome, camx, t) { const L = backdrop(biome); for (const [s, k] of L) c.drawImage(s, -Math.round(camx * k) % 760 - (biome === 'menu' ? 0 : 6), 0); }
export function drawFog(c, camx, t, col, a, y = 150) { c.save(); for (let i = 0; i < 2; i++) { c.globalAlpha = a * (i ? .7 : 1); const X = -(((camx * (.5 + i * .4) + t * (6 + i * 7)) % 512) + 512) % 512, Y = y + i * 34; for (let k = X; k < VW; k += 512) c.drawImage(Scene.fog, Math.round(k), Y, 512, 70); } c.restore(); }
export function render(al, dt) {
  const c = Scene.c, r = G.room, P = G.P, B = BIOME[r.d.biome]; Scene.t += dt; const t = Scene.t; if (Scene.id !== r || r.dirty) { Scene.paint = paintRoom(r); Scene.id = r; r.dirty = false; }
  glows = []; lamps = []; const sh = SET.shake * G.shake, cx = Math.round(clamp(lerp(G.cam.px, G.cam.x, al) + Math.sin(t * 71) * sh, 0, r.pw - VW)), cy = Math.round(lerp(G.cam.py, G.cam.y, al) + Math.cos(t * 83) * sh), I = (e, k) => lerp(e['p' + k] ?? e[k], e[k], al);
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; drawBack(c, r.d.biome, cx + (r.d.biome === 'crypt' ? 0 : r.d.at[0] * .4), t); drawFog(c, cx, t, B.fog, r.d.biome === 'crypt' ? .1 : .22, 120);
  c.setTransform(1, 0, 0, 1, -cx, -cy); const on = (x, w = 60) => x > cx - w && x < cx + VW + w; const behind = p => ['tree', 'mural', 'lamp', 'door', 'gate'].includes(p.k);
  for (const p of G.props) if (p.k === 'tree' && on(p.x, 90)) drawProp(c, p, p.x, p.y, t + p.x); c.drawImage(Scene.paint.main, cx, Math.max(0, cy), VW, VH, cx, Math.max(0, cy), VW, VH);
  for (const p of G.props) if (behind(p) && p.k !== 'tree' && on(p.x)) drawProp(c, p, p.x, p.y, t);
  for (const o of r.doors) drawDoor(c, o); for (const p of G.props) if (!behind(p) && on(p.x)) drawProp(c, p, p.x, p.y, t + (p.age || 0));
  for (const m of G.movers) { const x = Math.round(I(m, 'x')); c.fillStyle = INK; c.fillRect(x - 1, m.y - 1, m.w + 2, 9); for (let i = 0; i < m.w; i += 12) { c.fillStyle = RAMP.old[2]; c.fillRect(x + i, m.y, 11, 7); c.fillStyle = RAMP.old[4]; c.fillRect(x + i, m.y, 11, 1); c.fillStyle = RAMP.old[1]; c.fillRect(x + i, m.y + 5, 11, 2); } c.fillStyle = '#5fe3d0'; c.fillRect(x + m.w / 2 - 2, m.y + 2, 4, 3); shine(x + m.w / 2, m.y + 4, '#5fe3d0', 26, .5); lampAt(x + m.w / 2, m.y, 70, '#8fe8dc'); }
  for (const f of G.foes) if (on(f.x, 80) && !f.gone) { const x = I(f, 'x'), y = I(f, 'y'); f.flash > 0 ? flashDraw(c, f, x, y, t) : drawFoe(c, f, x, y, t); if (f.k === 'wisp') lampAt(x, y - 7, 66, '#8fe8dc'); if (f.boss) lampAt(x - f.face * 8, y - 24, 130, f.mad ? '#ffb27a' : '#8fe8dc'); }
  Scene.cx = cx; Scene.cy = cy; if (G.co) for (const m of G.co.here()) { const x = I(m, 'x'), y = I(m, 'y'), h = drawHero(c, x, y, m, m.bones, t, m.inv && !m.dead ? .7 : 1); if (!m.dead) { shine(h.x, h.y, m.eye, 12, .4); lampAt(x, y - 8, 80, '#bfe9e0'); } }
  FX.draw(c, 1); const L = lookOf(G.save), hx = I(P, 'x'), hy = I(P, 'y'); if (!(P.inv > 0 && !P.hurt && Math.floor(t * 16) & 1 && G.stop <= 0 && !P.lock) || P.roll) { const h = drawHero(c, hx, hy, P, L, t); if (!P.dead) shine(h.x, h.y, P.full ? '#fff7d0' : P.eye || '#5fe3d0', 12, .4); } if (!P.dead) lampAt(hx, hy - 8, P.mend > 0 ? 130 : 92, '#bfe9e0');
  for (const s of G.shots) if (on(s.x)) drawShot(c, s, I(s, 'x'), I(s, 'y'), t); for (const s of G.picks) { blit(c, shardSprite(), I(s, 'x'), I(s, 'y') - 3); shine(s.x, s.y - 3, '#fff0a8', 7, .4); }
  c.drawImage(Scene.paint.over, cx, Math.max(0, cy), VW, VH, cx, Math.max(0, cy), VW, VH);
  // ---- light: a soft dark over everything, with holes where things glow ----
  const l = Scene.lc; l.setTransform(1, 0, 0, 1, 0, 0); l.globalCompositeOperation = 'source-over'; l.globalAlpha = 1; l.fillStyle = B.amb; l.fillRect(0, 0, VW / 2, VH / 2); l.setTransform(.5, 0, 0, .5, -cx / 2, -cy / 2); l.globalCompositeOperation = 'lighter'; for (let i = 0; i < lamps.length; i += 4) if (on(lamps[i], lamps[i + 2])) drawGlow(l, lamps[i + 3], lamps[i], lamps[i + 1], lamps[i + 2], .42); for (const f of [G.flashL]) if (f) drawGlow(l, '#83dccb', f.x, f.y, 160, f.t * 2);
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'multiply'; c.imageSmoothingEnabled = true; c.drawImage(Scene.light, 0, 0, VW, VH); c.imageSmoothingEnabled = false; c.globalCompositeOperation = 'lighter'; c.setTransform(1, 0, 0, 1, -cx, -cy); for (let i = 0; i < glows.length; i += 5) if (on(glows[i])) drawGlow(c, glows[i + 2], glows[i], glows[i + 1], glows[i + 3], glows[i + 4] * .6); c.globalCompositeOperation = 'source-over'; FX.draw(c, 2);
  c.setTransform(1, 0, 0, 1, 0, 0); drawFog(c, cx * 1.2, t + 40, B.fog, r.d.biome === 'crypt' ? .07 : .14, 180);
  for (let i = 0; i < 26; i++) { const a = i * 97.3, X = ((a * 13 + t * (4 + i % 5) - cx * (.6 + (i % 4) * .2)) % VW + VW) % VW, Y = ((a * 7 - t * (5 + i % 7)) % VH + VH) % VH; c.globalAlpha = .25 + Math.sin(t * 2 + i) * .2; c.fillStyle = r.d.biome === 'crypt' ? '#ffb27a' : '#bff5ea'; c.fillRect(Math.round(X), Math.round(Y), 1, 1); } c.globalAlpha = 1; veil(c);
}
let vig = null;
export function veil(c) { if (!vig) { vig = mkCanvas(VW, VH); const g = vig.getContext('2d'), a = g.createRadialGradient(VW / 2, VH / 2, 120, VW / 2, VH / 2, 300); a.addColorStop(0, 'rgba(6,5,12,0)'); a.addColorStop(1, 'rgba(6,5,12,.5)'); g.fillStyle = a; g.fillRect(0, 0, VW, VH); } c.drawImage(vig, 0, 0); const F = SET.flashes ? 1 : .25; if (G.red > 0) { c.fillStyle = `rgba(140,24,30,${G.red * .3 * F})`; c.fillRect(0, 0, VW, VH); } if (G.white > 0) { c.fillStyle = `rgba(217,255,240,${G.white * .6 * F})`; c.fillRect(0, 0, VW, VH); } if (G.fade > 0) { c.fillStyle = `rgba(7,6,12,${G.fade})`; c.fillRect(0, 0, VW, VH); } }
function drawDoor(c, o) { // iron bars that slide
  const k = o.shut ? o.t : 1 - o.t; if (k <= 0) return; const x = o.x * TS, y = o.y * TS, w = o.w * TS, h = o.h * TS, flat = w > h; c.save(); c.beginPath(); c.rect(x - 2, y - 2, w + 4, h + 4); c.clip(); c.translate(flat ? -(1 - k) * w : 0, flat ? 0 : -(1 - k) * h);
  if (flat) { c.fillStyle = INK; c.fillRect(x, y - 1, w, 10); c.fillStyle = RAMP.iron[2]; c.fillRect(x, y, w, 8); c.fillStyle = RAMP.iron[3]; c.fillRect(x, y, w, 2); for (let i = 4; i < w; i += 12) { c.fillStyle = RAMP.iron[1]; c.fillRect(x + i, y + 3, 4, 3); } } else for (let i = 0; i < 3; i++) { const X = x + 1 + i * 5; c.fillStyle = INK; c.fillRect(X - 1, y, 5, h); c.fillStyle = RAMP.iron[2]; c.fillRect(X, y, 3, h); c.fillStyle = RAMP.iron[3]; c.fillRect(X, y, 1, h); for (let j = 10; j < h; j += 24) { c.fillStyle = INK; c.fillRect(x - 1, y + j - 1, 18, 5); c.fillStyle = RAMP.iron[1]; c.fillRect(x, y + j, 16, 3); } } c.restore();
}
