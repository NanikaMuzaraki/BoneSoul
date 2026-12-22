// ---------- the smallest skeleton in the kingdom, drawn joint by joint so every bone you equip shows ----------
import { G } from '../core/state.js';
import { RAMP, INK, headSprite, limb, Paint, memo } from '../core/paint.js';
import { BONES } from '../data/items.js';
import { lerp, clamp } from '../core/util.js';
import { Wear, wearLook } from '../systems/wardrobe.js';
export const lookOf = (s, w = Wear) => { const e = s.equipment, r = k => e[k] ? BONES[e[k]].ramp : 'bone'; return { skull: r('skull'), style: e.skull ? BONES[e.skull].look || '' : '', arms: r('arms'), ribs: r('ribs'), spine: r('spine'), hands: r('hands'), legs: r('legs'), big: !!e.arms, weapon: e.weapon, ...wearLook(w) }; };
export const PLAIN = { skull: 'bone', style: '', arms: 'bone', ribs: 'bone', spine: 'bone', hands: 'bone', legs: 'bone', weapon: 'femur' };
export const weaponSprite = k => memo('w.' + k, () => { if (k === 'vesper') { const p = new Paint(38, 11); p.poly([[9, 3], [30, 3], [36.5, 5.5], [30, 8], [9, 8]], (x, y) => y < 4 ? RAMP.gold[4] : y < 6 ? RAMP.iron[4] : RAMP.iron[2]); p.line(11, 5, 29, 5, RAMP.curse[3]); p.rect(7, 1, 2, 9, RAMP.gold[3]); p.rect(2, 4, 5, 3, RAMP.curse[1]); return p.outline().done(5, 5.5); } if (k === 'icicle') { const p = new Paint(30, 10); p.poly([[5, 2], [12, 1.5], [28.5, 5], [12, 8.5], [5, 8]], (x, y) => y < 4 ? RAMP.frost[4] : y < 6 ? RAMP.frost[3] : RAMP.frost[2]); p.rect(2, 3, 5, 4, RAMP.robe[2]); return p.outline().done(5, 5); } if (k === 'poker') { const p = new Paint(34, 12); p.cap(3, 6, 28, 6, 1, RAMP.iron); p.cap(28, 6, 31, 6, .9, RAMP.dragon); p.cap(24, 6, 26, 10, .9, RAMP.iron); p.blob(4, 6, 2, 2, RAMP.wood); return p.outline().done(6, 6); } if (k === 'anchor') { const p = new Paint(30, 20); p.cap(3, 10, 22, 10, 1.3, RAMP.iron); p.blob(4, 10, 2.6, 2.6, RAMP.iron); p.cap(7, 6, 7, 14, 1, RAMP.wood); p.cap(24, 10, 20, 3, 1.8, RAMP.iron, .9); p.cap(24, 10, 20, 17, 1.8, RAMP.iron, .9); return p.outline().done(6, 10); } if (k === 'sickle') { const p = new Paint(24, 16); p.cap(2, 11, 12, 11, 1.1, RAMP.wood); for (let i = 0; i <= 12; i++) { const a = 1.9 - i * .27; p.blob(14 + Math.cos(a) * 6, 7 + Math.sin(a) * 5, 1.6 - i * .07, 1.6 - i * .07, i & 1 ? RAMP.iron : RAMP.shade); } return p.outline().done(4, 11); } if (k === 'spade') { const p = new Paint(26, 12); p.cap(3, 6, 15, 6, 1.1, RAMP.wood); p.blob(3, 6, 1.6, 2.2, RAMP.wood); p.poly([[14, 2], [20, 1.5], [24.5, 6], [20, 10.5], [14, 10]], (x, y) => y < 5 ? RAMP.iron[4] : y < 7 ? RAMP.iron[3] : RAMP.iron[2]); p.line(15, 6, 21, 6, RAMP.iron[1]); return p.outline().done(5, 6.5); } const p = new Paint(20, 10); p.bone(4, 5, 15, 5, 1.9, RAMP.bone); return p.outline().done(5, 5); });
// ---------- wardrobe pieces (src/data/cosmetics.js). Looks only. Drawn in the skeleton's own frame, facing right ----------
const box = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), w, h); };
const inked = (c, x, y, w, h, col) => { box(c, x - 1, y - 1, w + 2, h + 2, INK); box(c, x, y, w, h, col); };
// on the skull: x 0 is its middle, its top is y -11, the face looks towards +x
export function drawHat(c, k, C, T) {
  if (k === 'cap') { inked(c, -6, -13, 12, 5, C[1]); box(c, -5, -14, 10, 1, C[1]); box(c, -6, -10, 12, 2, C[0]); for (let i = -5; i < 6; i += 2) box(c, i, -10, 1, 1, C[2]); inked(c, -1, -17, 3, 2, C[2]); }
  else if (k === 'tophat') { inked(c, -8, -10, 16, 2, C[0]); inked(c, -5, -19, 10, 9, C[1]); box(c, -5, -12, 10, 2, C[2]); box(c, -4, -18, 1, 5, C[2]); box(c, -5, -10, 10, 1, C[0]); }
  else if (k === 'flower') { const s = Math.round(Math.sin(T * 2) * .6); box(c, 1, -14, 1, 4, '#2f5a2a'); box(c, 2, -13, 2, 1, '#6fb04a'); inked(c, s, -18, 3, 3, C[2]); box(c, s - 1, -17, 5, 1, C[2]); box(c, s, -17, 3, 1, C[1]); box(c, s + 1, -17, 1, 1, '#f0c457'); }
  else if (k === 'wick') { const f = Math.round(Math.sin(T * 13) * .7); inked(c, -2, -17, 4, 6, '#efe4c6'); box(c, 1, -17, 1, 6, '#cdbb9b'); box(c, -2, -13, 1, 2, '#fffbea'); box(c, 0, -18, 1, 1, INK); box(c, -1 + f, -21, 2, 3, '#ffb45e'); box(c, f, -20, 1, 2, '#fff0a8'); }
  else if (k === 'hood') { const D = '#3a3446', M = '#4a4258'; box(c, -9, -15, 4, 3, INK); box(c, -8, -14, 2, 2, D); for (const [x, y, w] of [[-6, -14, 9], [-7, -13, 12], [-8, -12, 13], [-8, -11, 6], [-9, -10, 5], [-9, -9, 5], [-9, -8, 5], [-9, -7, 4], [-8, -6, 4], [-8, -5, 4], [-7, -4, 3]]) box(c, x - 1, y - 1, w + 2, 3, INK); for (const [x, y, w] of [[-6, -14, 9], [-7, -13, 12], [-8, -12, 13], [-8, -11, 6], [-9, -10, 5], [-9, -9, 5], [-9, -8, 5], [-9, -7, 4], [-8, -6, 4], [-8, -5, 4], [-7, -4, 3]]) box(c, x, y, w, 1, y < -11 ? M : D); box(c, 3, -12, 2, 1, '#6e6584'); }
  else if (k === 'sporecap') { inked(c, -8, -12, 16, 2, '#8f2d3c'); inked(c, -6, -15, 12, 3, '#c0443f'); box(c, -4, -16, 8, 1, '#c0443f'); box(c, -4, -14, 2, 1, '#fff1d6'); box(c, 2, -13, 2, 1, '#fff1d6'); box(c, 0, -15, 1, 1, '#fff1d6'); }
  else if (k === 'tricorn') { inked(c, -8, -11, 16, 2, '#24303a'); inked(c, -5, -15, 10, 4, '#2f4252'); box(c, -9, -13, 2, 2, '#24303a'); box(c, 7, -13, 2, 2, '#24303a'); box(c, -8, -11, 16, 1, '#c9a36a'); box(c, 4, -10, 1, 3, '#4f8a3a'); }
  else if (k === 'helm') { inked(c, -7, -12, 14, 4, '#6e7383'); inked(c, -5, -14, 10, 2, '#8f95a3'); box(c, -7, -9, 14, 1, '#454a58'); box(c, -4, -11, 1, 1, '#c9ccd6'); box(c, 3, -11, 1, 1, '#c9ccd6'); box(c, -1, -15, 2, 1, Math.sin(T * 4) > 0 ? '#ff9f5a' : '#c0602a'); }
  else if (k === 'circlet') { box(c, -7, -10, 14, 2, INK); box(c, -6, -10, 12, 1, '#a9e5ff'); for (const [x, h] of [[-5, 2], [-1, 4], [4, 2]]) { box(c, x - 1, -10 - h - 1, 3, h + 1, INK); box(c, x, -10 - h, 1, h, '#e6f4ff'); } }
  else if (k === 'crown') { inked(c, -6, -13, 12, 3, '#efe4c6'); for (const [x, h] of [[-6, 2], [-1, 3], [4, 2]]) inked(c, x, -13 - h, 2, h, '#efe4c6'); box(c, -4, -12, 7, 1, '#c9a36a'); }
  else if (k === 'halo') { const y = -18 + Math.round(Math.sin(T * 2.2)); box(c, -5, y, 10, 1, '#fff0a8'); box(c, -6, y + 1, 1, 1, '#f0c457'); box(c, 5, y + 1, 1, 1, '#f0c457'); box(c, -5, y + 2, 10, 1, '#c99a2e'); }
}
// behind the body: (sx, sy) is the neck, hy the hips
export function drawWorn(c, L, sx, sy, hy, q) {
  const k = L.back, C = L.backC, T = q.t || 0, X = Math.round(sx), Y = Math.round(sy);
  if (k === 'scarf') { const P = []; for (let i = 0; i < 9; i++) P.push([X - 4 - i * 1.4, Y + Math.sin(T * 8 - i * .8) * (.3 + i * .2) + i * (.75 - q.lean * .6)]); for (const [x, y] of P) box(c, x - 1, y - 1, 4, 4, INK); P.forEach(([x, y], i) => box(c, x, y, 2, 2, i % 3 === 2 ? C[0] : C[1])); }
  else if (k === 'cape') { const n = Math.max(8, Math.round(hy - sy + 7)); for (let j = 0; j <= n; j++) { const f = j / n, w = Math.sin(T * 5 - j * .5) * f, a = Math.round(X - 4 - f * (6 + q.lean * 6) + w), b = Math.round(X + 2 - f * (2 + q.lean * 4)); box(c, a - 1, Y + j, b - a + 2, 1, INK); box(c, a, Y + j, b - a, 1, j === n ? C[0] : f < .2 ? C[2] : C[1]); } }
  else if (k === 'lantern') { const tx = X - 7, ty = Y - 12, s = Math.round(Math.sin(T * 3) * 1.5); for (let i = 0; i <= 12; i++) box(c, Math.round(X - 1 + (tx - X + 1) * i / 12), Math.round(Y + 4 + (ty - Y - 4) * i / 12), 1, 1, '#6b4a2a'); box(c, tx + s, ty + 1, 1, 2, INK); inked(c, tx - 1 + s, ty + 3, 3, 4, '#ffcf6a'); box(c, tx + s, ty + 4, 1, 2, '#fff0a8'); }
  else if (k === 'moth') { const f = (Math.sin(T * 7) + 1) / 2, up = Math.round(6 + f * 3); for (let j = 0; j <= up + 2; j++) { const w = Math.round(3 + (j < up * .45 ? j * 1.6 : (up + 2 - j) * 1.1)), y = Y - up + j; box(c, X - 3 - w, y - 1, w + 2, 3, INK); } for (let j = 0; j <= up + 2; j++) { const w = Math.round(3 + (j < up * .45 ? j * 1.6 : (up + 2 - j) * 1.1)), y = Y - up + j; box(c, X - 2 - w, y, w, 1, '#b9a27c'); if (j === Math.round(up * .45)) box(c, X - w, y, 2, 1, '#5fe3d0'); } for (let j = 0; j < 6; j++) { box(c, X - 8 + j, Y + 2 + j, 7 - j, 2, INK); box(c, X - 7 + j, Y + 2 + j, 6 - j, 1, '#8a7558'); } }
  else if (k === 'wings') { const f = Math.sin(T * 2.5) * 1.5, R = RAMP.bone, ex = X - 9, ey = Y - 7 + f; limb(c, X - 1, Y + 1, ex, ey, 1, R); for (const [dx, dy] of [[-6, 3], [-5, 8], [-3, 12]]) limb(c, ex, ey, ex + dx, ey + dy - f * .5, .6, R); }
}
// q: one pose. Everything is measured from the feet, facing right
export function drawBones(c, x, y, face, L, q, alpha = 1) {
  c.save(); c.globalAlpha = alpha; c.translate(Math.round(x), Math.round(y)); c.scale(face * (1 - q.sq * .5), 1 + q.sq * .5); if (q.spin) { c.translate(0, -8); c.rotate(q.spin); c.translate(0, 8); }
  const hy = -6 + q.sit * 4.5 + q.bob, sx = q.lean * 3, sy = hy - 5, R = k => RAMP[L[k]]; const leg = (a, k, front) => { const kx = Math.sin(a) * 3.2, ky = Math.cos(a) * 3, fx = kx + Math.sin(a - k) * 3.4, fy = Math.min(-.5 - hy, ky + Math.cos(a - k) * 3.2); limb(c, 0 + front, hy, front + kx, hy + ky, 1, R('legs')); limb(c, front + kx, hy + ky, front + fx, hy + fy, 1, R('legs')); c.fillStyle = INK; c.fillRect(Math.round(front + fx) - 2, Math.round(hy + fy) - 1, 5, 3); c.fillStyle = R('legs')[3]; c.fillRect(Math.round(front + fx) - 1, Math.round(hy + fy) - 1, 3, 1); };
  const arm = (a, b, off, hold) => { const w = L.big && hold !== undefined ? 1.6 : 1, ex = sx + off + Math.sin(a) * 3.4, ey = sy + 1 + Math.cos(a) * 3.4, hx = ex + Math.sin(b) * 3.8, hY = ey + Math.cos(b) * 3.8; limb(c, sx + off, sy + 1, ex, ey, w, R('arms')); limb(c, ex, ey, hx, hY, w, R('arms')); if (hold !== undefined && L.weapon && !q.back) { const s = weaponSprite(L.weapon); c.save(); c.translate(Math.round(hx), Math.round(hY)); c.rotate(hold); c.drawImage(s, -s.ax, -s.ay); c.restore(); } c.fillStyle = INK; c.fillRect(Math.round(hx) - 2, Math.round(hY) - 2, 4, 4); c.fillStyle = R('hands')[3]; c.fillRect(Math.round(hx) - 1, Math.round(hY) - 1, 2, 2); };
  if (q.back && L.weapon) { const s = weaponSprite(L.weapon), hx = sx - 1.5 + Math.sin(q.a1) * 3.4 + Math.sin(q.b1) * 3.8, hY = sy + 1 + Math.cos(q.a1) * 3.4 + Math.cos(q.b1) * 3.8; c.save(); c.translate(Math.round(hx), Math.round(hY)); c.rotate(q.w); c.drawImage(s, -s.ax, -s.ay); c.restore(); }
  if (q.cloak) { const Y = Math.round(sy) - 10; c.fillStyle = '#2c4a5c'; c.fillRect(-9, Y, 18, 2); c.fillRect(-7, Y - 1, 14, 1); c.fillStyle = '#4f7f93'; c.fillRect(-8, Y, 16, 1); c.fillStyle = '#2c4a5c'; for (let i = -9; i < 9; i += 3) c.fillRect(i, Y + 2, 2, 1 + ((i + 9) % 2)); c.fillStyle = '#e6f4ff'; c.fillRect(-1, Y - 1, 2, 1); } // the Gale Cloak, held up like a sail
  if (L.back) drawWorn(c, L, sx, sy, hy, q);
  arm(q.a2, q.b2, 1.5); leg(q.l2, q.k2, 1);
  limb(c, 0, hy, sx, sy, 1, R('spine')); c.fillStyle = INK; c.fillRect(Math.round(sx) - 4, Math.round(sy) - 1, 8, 6); for (let i = 0; i < 2; i++) { c.fillStyle = R('ribs')[3]; c.fillRect(Math.round(sx) - 3, Math.round(sy) + i * 2, 6, 1); c.fillStyle = R('ribs')[4]; c.fillRect(Math.round(sx) - 3, Math.round(sy) + i * 2, 2, 1); } c.fillStyle = '#5fe3d0'; c.fillRect(Math.round(sx), Math.round(sy) + 1, 2, 2); c.fillStyle = R('legs')[2]; c.fillRect(-2, Math.round(hy) - 1, 4, 2);
  if (L.back === 'scarf') { const C = L.backC, X = Math.round(sx), Y = Math.round(sy); box(c, X - 5, Y - 2, 10, 4, INK); box(c, X - 4, Y - 1, 8, 2, C[1]); box(c, X - 4, Y - 1, 8, 1, C[2]); } else if (L.back === 'cape') { box(c, Math.round(sx) - 1, Math.round(sy) - 1, 3, 3, INK); box(c, Math.round(sx), Math.round(sy), 1, 1, '#f0c457'); }
  leg(q.l1, q.k1, -1);
  const h = headSprite(13, 12, L.skull, L.style), hx = sx + .5 + q.hx, hY = sy + q.hy; c.save(); c.translate(Math.round(hx), Math.round(hY)); c.rotate(q.tilt); c.drawImage(h, -Math.round(h.ax), -Math.round(h.ay)); if (!q.shut) for (const [ex, ey] of h.eyes) { c.fillStyle = q.eye || L.eye || '#5fe3d0'; c.fillRect(ex - Math.round(h.ax) + (q.ex || 0), ey - Math.round(h.ay) + (q.ey || 0), 2, 2); c.fillStyle = '#eafff8'; c.fillRect(ex - Math.round(h.ax) + (q.ex || 0), ey - Math.round(h.ay) + (q.ey || 0), 1, 1); } if (q.jaw) { c.fillStyle = INK; c.fillRect(-2, 0, 6, 2); } if (L.hat) drawHat(c, L.hat, L.hatC, q.t || 0); c.restore();
  arm(q.a1, q.b1, -1.5, q.w); c.restore(); return { x: x + face * hx, y: y + hY - 5 };
}
export const restPose = t => { const b = Math.sin(t * 2.4); return { t, sq: 0, sit: 0, bob: 0, lean: 0, spin: 0, hx: 0, hy: b * .6, tilt: 0, l1: -.12, k1: 0, l2: .18, k2: 0, a1: .1 + b * .05, b1: 1.9, a2: .3, b2: .5, w: -2.45 + b * .04, back: true }; };
export function heroPose(P, t) {
  const q = restPose(t); q.sq = clamp(P.squash, -.36, .36); q.shut = P.blink < 0; q.tilt = P.tilt * .2;
  if (P.sit > 0) { const s = P.sit; q.sit = s; q.l1 = lerp(q.l1, 1.45, s); q.l2 = lerp(q.l2, 1.3, s); q.k1 = q.k2 = 0; q.hy += s * (Math.sin(t * 1.3) > .6 ? 1 : 0); }
  if (P.look) { q.ey = P.look; q.tilt = P.look * .16; }
  if (P.fear > 0 && P.ground) { q.hx += Math.round(Math.sin(t * 46)) * .5 * P.fear; q.a1 = lerp(q.a1, 1, P.fear); q.b1 = lerp(q.b1, 2, P.fear); q.lean = -.3 * P.fear; }
  if (P.dead) { q.eye = '#33313c'; q.tilt = .5; q.sit = 1; q.l1 = q.l2 = 1.4; return q; }
  if (P.ground && Math.abs(P.vx) > 8 && !P.roll) { const w = P.walk, s = Math.sin(w), k = clamp(Math.abs(P.vx) / 90, .3, 1); q.l1 = s * .95 * k; q.l2 = -s * .95 * k; q.k1 = Math.max(0, Math.cos(w)) * 1.3 * k; q.k2 = Math.max(0, -Math.cos(w)) * 1.3 * k; q.bob = -Math.abs(Math.cos(w)) * 1.4; q.lean = .35 * k; q.hx = 1; q.hy = Math.sin(w * 2 + .6) * .9; q.tilt = Math.sin(w) * .13; q.a2 = s * .9 * k; q.b2 = s * .9 + .5; q.a1 = .1 - s * .15; q.b1 = 1.9; q.w = -2.45 + s * .1; }
  if (!P.ground) { const u = clamp(P.vy / 300, -1, 1); q.l1 = .7 - u * .5; q.k1 = 1.2 + u * .2; q.l2 = -.5 - u * .2; q.k2 = .5; q.a2 = 1.2 + u * 1.3; q.b2 = q.a2 + .3; q.a1 = .2; q.w = -2.3 - u * .3; q.hy = u * 1.2; q.tilt = u * .12; }
  if (P.joy > 0) { const j = Math.abs(Math.sin(P.joy * 9)); q.bob -= j * 5; q.a1 = q.a2 = 2.6; q.b1 = q.b2 = 2.9; q.w = -1.2; q.back = false; q.jaw = 1; q.tilt = Math.sin(P.joy * 9) * .2; }
  if (P.mend > 0) { q.sit = .5; q.l1 = 1.1; q.l2 = 1; q.a1 = q.a2 = 1.9; q.b1 = q.b2 = 2.8; q.w = -1.3; q.back = false; q.shut = true; q.hy = 1; }
  if (P.charge > .2) { q.back = false; q.a1 = -1.6; q.b1 = -1.9; q.w = -2.2 + Math.sin(t * 50) * (P.full ? .1 : .03); q.lean = .3; q.eye = P.full ? '#fff7d0' : undefined; }
  if (P.atk) { q.back = false; const A = P.atk, k = clamp(A.t / .13, 0, 1), e = 1 - (1 - k) * (1 - k); if (A.dir === 'side') { const a = P.combo ? lerp(-2.4, 1.1, e) : lerp(1.5, -1.3, e); q.w = a; q.a1 = Math.PI / 2 - a * .5; q.b1 = Math.PI / 2 - a * .8; q.lean = .5; q.hx = 1; } else if (A.dir === 'up') { q.w = lerp(-.1, -2, e); q.a1 = q.b1 = lerp(1.6, 3.6, e); q.tilt = -.25; } else { q.w = lerp(.1, 1.95, e); q.a1 = q.b1 = lerp(1.2, -.4, e); q.tilt = .25; } }
  if (P.hurt > 0) { q.tilt = -.4; q.lean = -.6; q.jaw = 1; q.a1 = 2.2; q.a2 = 2.4; q.w = -.4; q.back = false; }
  if (P.cling) { q.lean = .4; q.hx = 1; q.tilt = -.12; q.a1 = 2.1; q.b1 = 2.5; q.a2 = 1.7; q.b2 = 2.2; q.l1 = 1.1; q.k1 = 1.4; q.l2 = .5; q.k2 = 1; }
  if (P.glide) { q.a1 = q.a2 = 2.75; q.b1 = q.b2 = 2.95; q.l1 = .5; q.l2 = -.3; q.k1 = q.k2 = .6; q.tilt = .05; q.cloak = 1; }
  if (P.hooked) { const h = hookOf(P); q.a1 = q.a2 = 2.95; q.b1 = q.b2 = 3.1; q.l1 = .3; q.k1 = .4; q.l2 = -.2; q.k2 = .5; q.lean = 0; q.hx = 0; q.back = true; q.bob = 0; if (h) q.spin = -Math.atan2(P.x - h.x, P.y - 12 - h.hy) * (P.face || 1); }
  if (P.slam > 0) { q.back = false; q.l1 = .5; q.k1 = 1; q.l2 = -.35; q.k2 = .9; q.a1 = q.a2 = .3; q.b1 = q.b2 = .1; q.w = 1.6; q.hy = 1; q.eye = '#ff9f5a'; }
  if (P.blow > 0) { q.back = false; q.jaw = 1; q.lean = .45; q.hx = 2; q.tilt = -.08; q.a1 = -.9; q.b1 = -1; q.a2 = -.7; q.b2 = -.9; q.w = -2.6; q.eye = '#dfb6ee'; }
  if (P.dash > 0) { q.lean = 1.1; q.hx = 2; q.tilt = .2; q.l1 = -1.3; q.l2 = -1.1; q.k1 = q.k2 = .3; q.a1 = q.a2 = -1.3; q.b1 = q.b2 = -1.4; q.w = -2.9; q.eye = '#dfb6ee'; }
  if (P.roll > 0) { q.spin = (1 - P.roll / .27) * Math.PI * 2; q.sit = 1; q.l1 = q.l2 = 1.9; q.k1 = q.k2 = 2; q.a1 = q.a2 = 1; q.w = .4; } return q;
}
// ---------- the in-between: each skeleton (you and every friend) keeps its own drawn pose and eases it toward the pose it should have ----------
// Drawing only: nothing here changes where a skeleton is or what it hits.
const SMOOTH = ['sit', 'bob', 'lean', 'hx', 'hy', 'tilt', 'l1', 'k1', 'l2', 'k2', 'a1', 'b1', 'a2', 'b2', 'w', 'sq'];
export function animate(S, q, P, t) {
  let dt = t - S.t; S.t = t;
  if (!(dt >= 0 && dt < .25)) { S.q = { ...q }; S.face = P.face; S.vx = P.vx; S.vy = P.vy; S.hy = S.hyv = S.hx = S.hxv = 0; return P.face; } // first frame, or after a pause: no catching up
  const quick = P.atk || P.dash > 0 || P.hurt > 0 || P.roll > 0 || P.slam > 0 || P.blow > 0, k = 1 - Math.exp(-dt * (quick ? 40 : 15));
  if (!P.ground && !P.glide && !P.wet && !P.cling && !P.roll) q.sq += clamp(Math.abs(P.vy) / 1600, 0, .1) * (q.sq < 0 ? 0 : 1); // a fast fall or rise stretches the bones a little
  q.sq = clamp(q.sq, -.36, .4);
  for (const n of SMOOTH) { const v = S.q[n] ?? q[n]; S.q[n] = v + (q[n] - v) * k; q[n] = S.q[n]; }
  // follow-through: the skull and the weapon on the back lag behind sudden changes of speed, then spring back
  const dvy = clamp(P.vy - S.vy, -500, 500), dvx = clamp(P.vx - S.vx, -300, 300); S.vx = P.vx; S.vy = P.vy;
  S.hyv -= dvy * .02; S.hxv -= dvx * .012 * P.face;
  S.hyv += (-140 * S.hy - 13 * S.hyv) * dt; S.hy = clamp(S.hy + S.hyv * dt, -2.2, 2.2);
  S.hxv += (-110 * S.hx - 11 * S.hxv) * dt; S.hx = clamp(S.hx + S.hxv * dt, -2, 2);
  if (!P.dead && !P.roll) { q.hy += S.hy; q.hx += S.hx * .6; q.tilt += S.hx * .07; if (q.back) q.w += S.hx * .12 - S.hy * .06; }
  // turning round is an instant mirror: players found a flip through edge-on on every turn distracting
  S.face = P.face; return P.face;
}
export const hookOf = P => { if (P.hook) return P.hook.p; let best = null, bd = 90; for (const p of G.props) if (p.k === 'hook') { const d = Math.hypot(p.x - P.x, p.hy - (P.y - 12)); if (d < bd) { bd = d; best = p; } } return best; };
export function drawEmote(c, x, y, k, t) { // a small speech bubble over a skeleton's head
  if (!k) return; const bx = Math.round(x) - 8, by = Math.round(y) - 46 + Math.round(Math.sin(t * 4) * 1.5); c.fillStyle = '#120f1a'; c.fillRect(bx - 1, by - 1, 18, 15); c.fillStyle = '#efe4c6'; c.fillRect(bx, by, 16, 13); c.fillRect(bx + 6, by + 13, 4, 2); c.fillStyle = '#120f1a'; c.fillRect(bx + 7, by + 15, 2, 1);
  const px = (a, b, w = 1, h = 1, col = '#2a2016') => { c.fillStyle = col; c.fillRect(bx + a, by + b, w, h); };
  if (k === 1) { const w = Math.round(Math.sin(t * 10) * 1.5); px(5 + w, 3, 2, 7, '#c9a36a'); px(7 + w, 2, 2, 7, '#c9a36a'); px(9 + w, 3, 2, 6, '#c9a36a'); px(4 + w, 7, 2, 3, '#c9a36a'); px(5 + w, 9, 6, 2, '#c9a36a'); }
  else if (k === 2) { px(7, 2, 2, 6, '#ff8b74'); px(7, 9, 2, 2, '#ff8b74'); px(3, 4, 2, 2, '#f0c457'); px(11, 4, 2, 2, '#f0c457'); px(4, 9, 1, 1, '#f0c457'); px(11, 9, 1, 1, '#f0c457'); }
  else if (k === 3) { const z = Math.floor(t * 2) % 3; for (let i = 0; i <= z; i++) { const ox = 3 + i * 4, oy = 8 - i * 3; px(ox, oy, 4, 1, '#5fa8c8'); px(ox + 2, oy + 1, 1, 1, '#5fa8c8'); px(ox + 1, oy + 2, 1, 1, '#5fa8c8'); px(ox, oy + 3, 4, 1, '#5fa8c8'); } }
  else if (k === 4) { const j = Math.floor(t * 8) & 1; px(3, 3, 3, 2); px(10, 3, 3, 2); px(4, 7 + j, 8, 1); px(3, 6 + j, 1, 1); px(12, 6 + j, 1, 1); px(5, 8 + j, 6, 2, '#ff8b74'); }
}
export function drawHero(c, x, y, P, L, t, alpha = 1) { if (P.hooked) { const h = hookOf(P); if (h) { c.globalAlpha = alpha; c.strokeStyle = '#2a2016'; c.lineWidth = 2; c.beginPath(); c.moveTo(h.x, h.hy + 4); c.lineTo(x, y - 17); c.stroke(); c.strokeStyle = '#c9a36a'; c.lineWidth = 1; c.beginPath(); c.moveTo(h.x, h.hy + 4); c.lineTo(x, y - 17); c.stroke(); c.globalAlpha = 1; } } const q = heroPose(P, t); if (P.eye && !q.eye) q.eye = P.eye; const S = P._anim || (P._anim = { t: -1, q: {} }); const face = animate(S, q, P, t); return drawBones(c, x, y, face, L, q, alpha); }
