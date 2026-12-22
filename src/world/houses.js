// ---------- the houses. They belong to the scenery, so ledges and walls pass in front of them ----------
import { TS } from '../core/state.js';
import { RAMP, INK, mkCanvas } from '../core/paint.js';
import { HOMES } from '../data/npcs.js';
const HW = 172, HH = 196; // the sheet one house is drawn on. Its feet stand at HW / 2, HH - 6
const tint = (a, b, k) => { const n = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), A = n(a), C = n(b); return '#' + A.map((v, i) => Math.round(v + (C[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
// w: how wide the upper floor is. low, up, roof: how tall each part is. kind: 0 one steep gable, 1 a gable and a round tower, 2 a dome on ribs, 3 two gables
function house(kind, lit, W, T, w, low, up, roof, mark) {
  const cv = mkCanvas(HW, HH), g = cv.getContext('2d'), X = HW / 2, F = HH - 6, q = (x, y, a, b, col) => { g.fillStyle = col; g.fillRect(Math.round(x), Math.round(y), Math.round(a), Math.round(b)); }, poly = (pts, col) => { g.fillStyle = col; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.fill(); };
  const glow = ['#7a4426', '#c87c3c', '#ffc27a', '#fff0c0'], dark = ['#07080f', tint(W[0], '#07080f', .4), W[0], W[1]], L = lit ? glow : dark, bone = lit ? ['#867c62', '#cdc09c', '#fff6dc'] : ['#5e5a58', '#918b80', '#bdb6a4'];
  const wall = (x, y, a, b) => { q(x, y, a, b, W[2]); for (let r = 0; r * 9 < b; r++) { q(x, y + r * 9, a, 1, W[1]); for (let c = (r % 2) * 9 + 5; c < a - 1; c += 18) q(x + c, y + r * 9, 1, Math.min(9, b - r * 9), W[1]); if ((r * 7) % 3 === 0) q(x + (r * 23) % (a - 14) + 2, y + r * 9 + 2, 9, 5, W[3]); } q(x, y, 2, b, W[4]); q(x + a - 5, y, 5, b, W[1]); };
  const win = (x, y, a, b) => { q(x - 2, y - a / 2 - 2, a + 4, b + a / 2 + 4, bone[0]); q(x - 1, y - a / 2 - 1, a + 2, 1, bone[2]); q(x, y - 1, a, b + 1, L[1]); g.fillStyle = L[1]; g.beginPath(); g.arc(x + a / 2, y, a / 2, Math.PI, 0); g.fill(); q(x + 1, y + 1, a - 2, b - 3, L[2]); if (lit) q(x + 2, y + b * .45, a - 4, b * .4, L[3]); q(x + a / 2 - .5, y - a / 2, 1, b + a / 2, bone[0]); q(x, y + b * .4, a, 1, bone[0]); q(x - 4, y + b, a + 8, 3, bone[1]); q(x - 4, y + b, a + 8, 1, bone[2]); };
  const tiles = (cx, base, half, h, sag = .72) => { for (let i = 0; i <= h; i++) { const k = i / h, r = half * (k * sag + (1 - sag) * k * k * k) + 1.5, y = base - h + i, row = Math.floor(i / 6), n = i % 6; for (let x = -Math.round(r); x <= r; x++) { const e = ((x + row * 4 + 400) % 8), edge = n === 5 || e === 0; const s = x / (r + 1); q(cx + x, y, 1, 1, edge ? T[0] : n === 0 ? T[3] : s < -.35 ? T[3] : s > .4 ? T[1] : T[2]); } } q(cx - half - 1, base + 1, half * 2 + 3, 3, T[0]); q(cx - half - 1, base + 1, half * 2 + 3, 1, T[3]); };
  const spike = (x, y) => { q(x - 1, y - 13, 3, 14, bone[1]); q(x - 1, y - 13, 1, 14, bone[2]); q(x - 4, y - 9, 9, 2, bone[1]); q(x - 2, y - 18, 5, 5, bone[1]); q(x - 1, y - 18, 3, 1, bone[2]); q(x - 1, y - 16, 1, 1, INK); q(x + 1, y - 16, 1, 1, INK); };
  const top = F - 7 - low, high = top - up, lw = w - 16;
  // steps, and the two floors: the upper one leans out over the street on bone brackets
  q(X - w / 2 - 2, F - 4, w + 4, 4, W[2]); q(X - w / 2 - 2, F - 4, w + 4, 1, W[4]); q(X - lw / 2 - 3, F - 8, lw + 6, 4, W[3]); q(X - lw / 2 - 3, F - 8, lw + 6, 1, W[4]); wall(X - lw / 2, top, lw, low);
  // chimney, behind the roof
  if (kind !== 2) { const cx = X + w * (kind === 1 ? -.3 : .3), cy = high - roof * .72; q(cx - 5, cy, 11, roof * .6, W[2]); q(cx - 5, cy, 2, roof * .6, W[4]); q(cx - 7, cy - 3, 15, 4, W[3]); q(cx - 7, cy - 3, 15, 1, W[4]); }
  if (kind === 2) { const r = w / 2 - 2; for (let i = 0; i <= roof; i++) { const k = 1 - i / roof, a = r * Math.sqrt(Math.max(0, 1 - k * k)); for (let x = -Math.round(a); x <= a; x++) q(X + x, high - roof + i, 1, 1, x < -a * .4 ? T[3] : x > a * .45 ? T[1] : T[2]); } for (let j = -2; j <= 2; j++) for (let i = 0; i < roof; i++) { const k = 1 - i / roof, a = r * Math.sqrt(Math.max(0, 1 - k * k)); q(X + a * j / 2.3 - 1, high - roof + i, 3, 1, bone[1]); q(X + a * j / 2.3 - 1, high - roof + i, 1, 1, bone[2]); } q(X - w / 2 - 1, high - 1, w + 2, 4, bone[0]); q(X - w / 2 - 1, high - 1, w + 2, 1, bone[2]); q(X - 7, high - roof - 6, 14, 8, W[3]); q(X - 5, high - roof - 4, 10, 5, L[2]); q(X - 9, high - roof - 8, 18, 2, bone[1]); spike(X, high - roof - 8); }
  else if (kind === 3) { tiles(X, high, w / 2 + 3, roof * .62); for (const s of [-1, 1]) { tiles(X + s * w * .25, high, w * .25 + 3, roof); win(X + s * w * .25 - 4, high - roof * .34, 8, 10); spike(X + s * w * .25, high - roof); } }
  else { tiles(X, high, w / 2 + 5, roof); win(X - 5, high - roof * .36, 10, 11); spike(X, high - roof); }
  wall(X - w / 2, high + 3, w, up - 3); const n = w > 110 ? 4 : 3; for (let i = 0; i < n; i++) win(X - w / 2 + w * (i + .5) / n - 6, high + 15, 12, up - 23);
  q(X - w / 2 - 1, top - 1, w + 2, 4, bone[0]); q(X - w / 2 - 1, top - 1, w + 2, 1, bone[2]);
  for (const s of [-1, 1]) for (let i = 0; i < 22; i++) { const k = i / 21, r = 8 * (1 - k * k); q(X + s * (lw / 2 + r) - 1.5, top + 3 + i, 3, 1, i % 5 === 4 ? bone[0] : bone[1]); } // ribs that hold it up
  if (kind === 1) { const tx = X + w / 2 - 10, tw = 30, ty = high - 12; wall(tx - tw / 2, ty, tw, F - 7 - ty); tiles(tx, ty, tw / 2 + 4, roof * .8, .85); spike(tx, ty - roof * .8); win(tx - 5, ty + 14, 10, 18); win(tx - 5, top + 16, 10, 18); q(tx - tw / 2 - 1, top - 1, tw + 2, 3, bone[1]); }
  // the door: an arch the height of one and a half skeletons, with a skull for a keystone
  const dx = kind === 1 ? X - 12 : X, dh = 36, dw = 24; q(dx - dw / 2 - 5, F - 7 - dh, dw + 10, dh, bone[0]); g.fillStyle = bone[0]; g.beginPath(); g.arc(dx, F - 7 - dh, dw / 2 + 5, Math.PI, 0); g.fill(); q(dx - dw / 2 - 5, F - 7 - dh, 2, dh, bone[2]); q(dx - dw / 2, F - 7 - dh, dw, dh, INK); g.fillStyle = INK; g.beginPath(); g.arc(dx, F - 7 - dh, dw / 2, Math.PI, 0); g.fill();
  const dc = lit ? RAMP.wood : [W[0], W[1], W[1], W[2]]; for (let i = 0; i < 4; i++) { q(dx - 10 + i * 5, F - 5 - dh - (i % 3 ? 7 : 3), 4, dh - 2 + (i % 3 ? 7 : 3), dc[i % 2 ? 2 : 1]); } q(dx - 10, F - 32, 19, 2, dc[3]); q(dx - 10, F - 15, 19, 2, dc[3]); q(dx + 5, F - 24, 3, 3, lit ? '#ffe28a' : W[3]); if (!lit) { q(dx - 11, F - 28, 22, 4, W[3]); q(dx - 11, F - 28, 22, 1, W[4]); }
  q(dx - 6, F - 27 - dh, 12, 9, bone[1]); q(dx - 6, F - 27 - dh, 12, 2, bone[2]); q(dx - 4, F - 18 - dh, 8, 3, bone[1]); q(dx - 4, F - 23 - dh, 3, 3, lit ? '#ffb45e' : INK); q(dx + 1, F - 23 - dh, 3, 3, lit ? '#ffb45e' : INK);
  if (kind !== 1) for (const s of [-1, 1]) { const wx = X + s * (lw / 2 - 13); if (lw > 86) win(wx - 6, top + 17, 12, low - 34); } else win(X - lw / 2 + 5, top + 17, 11, low - 34);
  if (mark) { const sx = dx - 24; q(sx - 13, top + 6, 26, 2, bone[1]); for (const o of [-8, 7]) q(sx + o, top + 8, 1, 4, bone[0]); q(sx - 11, top + 12, 22, 16, RAMP.wood[0]); q(sx - 10, top + 13, 20, 14, RAMP.wood[2]); }
  // one dark line round all of it
  const out = mkCanvas(HW, HH), o = out.getContext('2d'); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) o.drawImage(cv, a, b); o.globalCompositeOperation = 'source-in'; o.fillStyle = INK; o.fillRect(0, 0, HW, HH); o.globalCompositeOperation = 'source-over'; o.drawImage(cv, 0, 0); return out;
}
export const isHouse = (d, t) => d.biome !== 'inside' && (t.k === 'tomb' || t.k === 'entry' && !t.out);
const sizeOf = k => k === 'tomb' ? [116, 60, 34, 42] : [102, 58, 32, 36];
export const signAt = p => { const [, low] = sizeOf(p.k), kind = Math.floor(p.x / TS) % 4; return [(kind === 1 ? -12 : 0) - 24, -7 - low + 20]; }; // where the sign of a shop hangs, from its feet
export function drawHouses(g, r, B) {
  for (const [k, tx, ty, o = {}] of r.d.things) { const t = { k, out: o.out }; if (!isHouse(r.d, t)) continue; const lit = k === 'tomb' ? !!o.home && HOMES[o.home]() : !o.home || HOMES[o.home](), [w, low, up, roof] = sizeOf(k);
    const W = k === 'tomb' ? ['#161a2a', '#2a3046', '#434b66', '#565f7c', '#8a94b0'] : [0, 1, 2, 3, 4].map(i => tint(B.rock[Math.min(5, i + 1)], '#8a7a70', .18)), T = k === 'tomb' ? ['#141726', '#2c2f4c', '#454870', '#6a6f9c'] : [B.rock[1], tint(B.top[0], '#5a3a40', .3), tint(B.top[1], '#7a4a4c', .3), tint(B.top[2], '#a06a60', .3)];
    g.drawImage(house(Math.floor(tx) % 4, lit, W, T, w, low, up, roof, o.sign && lit), Math.round(tx * TS + 8 - HW / 2), (ty + 1) * TS - HH + 6); }
}
