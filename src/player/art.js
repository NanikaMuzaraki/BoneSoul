// ---------- the smallest skeleton in the kingdom, drawn joint by joint so every bone you equip shows ----------
import { G } from '../core/state.js';
import { RAMP, INK, headSprite, limb, Paint, memo } from '../core/paint.js';
import { BONES } from '../data/items.js';
import { lerp, clamp } from '../core/util.js';
export const lookOf = s => { const e = s.equipment, r = k => e[k] ? BONES[e[k]].ramp : 'bone'; return { skull: r('skull'), style: e.skull ? BONES[e.skull].look || '' : '', arms: r('arms'), ribs: r('ribs'), spine: r('spine'), hands: r('hands'), legs: r('legs'), big: !!e.arms, weapon: e.weapon }; };
export const PLAIN = { skull: 'bone', style: '', arms: 'bone', ribs: 'bone', spine: 'bone', hands: 'bone', legs: 'bone', weapon: 'femur' };
export const weaponSprite = k => memo('w.' + k, () => { if (k === 'vesper') { const p = new Paint(38, 11); p.poly([[9, 3], [30, 3], [36.5, 5.5], [30, 8], [9, 8]], (x, y) => y < 4 ? RAMP.gold[4] : y < 6 ? RAMP.iron[4] : RAMP.iron[2]); p.line(11, 5, 29, 5, RAMP.curse[3]); p.rect(7, 1, 2, 9, RAMP.gold[3]); p.rect(2, 4, 5, 3, RAMP.curse[1]); return p.outline().done(5, 5.5); } if (k === 'icicle') { const p = new Paint(30, 10); p.poly([[5, 2], [12, 1.5], [28.5, 5], [12, 8.5], [5, 8]], (x, y) => y < 4 ? RAMP.frost[4] : y < 6 ? RAMP.frost[3] : RAMP.frost[2]); p.rect(2, 3, 5, 4, RAMP.robe[2]); return p.outline().done(5, 5); } if (k === 'poker') { const p = new Paint(34, 12); p.cap(3, 6, 28, 6, 1, RAMP.iron); p.cap(28, 6, 31, 6, .9, RAMP.dragon); p.cap(24, 6, 26, 10, .9, RAMP.iron); p.blob(4, 6, 2, 2, RAMP.wood); return p.outline().done(6, 6); } if (k === 'anchor') { const p = new Paint(30, 20); p.cap(3, 10, 22, 10, 1.3, RAMP.iron); p.blob(4, 10, 2.6, 2.6, RAMP.iron); p.cap(7, 6, 7, 14, 1, RAMP.wood); p.cap(24, 10, 20, 3, 1.8, RAMP.iron, .9); p.cap(24, 10, 20, 17, 1.8, RAMP.iron, .9); return p.outline().done(6, 10); } if (k === 'sickle') { const p = new Paint(24, 16); p.cap(2, 11, 12, 11, 1.1, RAMP.wood); for (let i = 0; i <= 12; i++) { const a = 1.9 - i * .27; p.blob(14 + Math.cos(a) * 6, 7 + Math.sin(a) * 5, 1.6 - i * .07, 1.6 - i * .07, i & 1 ? RAMP.iron : RAMP.shade); } return p.outline().done(4, 11); } if (k === 'spade') { const p = new Paint(26, 12); p.cap(3, 6, 15, 6, 1.1, RAMP.wood); p.blob(3, 6, 1.6, 2.2, RAMP.wood); p.poly([[14, 2], [20, 1.5], [24.5, 6], [20, 10.5], [14, 10]], (x, y) => y < 5 ? RAMP.iron[4] : y < 7 ? RAMP.iron[3] : RAMP.iron[2]); p.line(15, 6, 21, 6, RAMP.iron[1]); return p.outline().done(5, 6.5); } const p = new Paint(20, 10); p.bone(4, 5, 15, 5, 1.9, RAMP.bone); return p.outline().done(5, 5); });
// q: one pose. Everything is measured from the feet, facing right
export function drawBones(c, x, y, face, L, q, alpha = 1) {
  c.save(); c.globalAlpha = alpha; c.translate(Math.round(x), Math.round(y)); c.scale(face * (1 - q.sq * .5), 1 + q.sq * .5); if (q.spin) { c.translate(0, -8); c.rotate(q.spin); c.translate(0, 8); }
  const hy = -6 + q.sit * 4.5 + q.bob, sx = q.lean * 3, sy = hy - 5, R = k => RAMP[L[k]]; const leg = (a, k, front) => { const kx = Math.sin(a) * 3.2, ky = Math.cos(a) * 3, fx = kx + Math.sin(a - k) * 3.4, fy = Math.min(-.5 - hy, ky + Math.cos(a - k) * 3.2); limb(c, 0 + front, hy, front + kx, hy + ky, 1, R('legs')); limb(c, front + kx, hy + ky, front + fx, hy + fy, 1, R('legs')); c.fillStyle = INK; c.fillRect(Math.round(front + fx) - 2, Math.round(hy + fy) - 1, 5, 3); c.fillStyle = R('legs')[3]; c.fillRect(Math.round(front + fx) - 1, Math.round(hy + fy) - 1, 3, 1); };
  const arm = (a, b, off, hold) => { const w = L.big && hold !== undefined ? 1.6 : 1, ex = sx + off + Math.sin(a) * 3.4, ey = sy + 1 + Math.cos(a) * 3.4, hx = ex + Math.sin(b) * 3.8, hY = ey + Math.cos(b) * 3.8; limb(c, sx + off, sy + 1, ex, ey, w, R('arms')); limb(c, ex, ey, hx, hY, w, R('arms')); if (hold !== undefined && L.weapon && !q.back) { const s = weaponSprite(L.weapon); c.save(); c.translate(Math.round(hx), Math.round(hY)); c.rotate(hold); c.drawImage(s, -s.ax, -s.ay); c.restore(); } c.fillStyle = INK; c.fillRect(Math.round(hx) - 2, Math.round(hY) - 2, 4, 4); c.fillStyle = R('hands')[3]; c.fillRect(Math.round(hx) - 1, Math.round(hY) - 1, 2, 2); };
  if (q.back && L.weapon) { const s = weaponSprite(L.weapon), hx = sx - 1.5 + Math.sin(q.a1) * 3.4 + Math.sin(q.b1) * 3.8, hY = sy + 1 + Math.cos(q.a1) * 3.4 + Math.cos(q.b1) * 3.8; c.save(); c.translate(Math.round(hx), Math.round(hY)); c.rotate(q.w); c.drawImage(s, -s.ax, -s.ay); c.restore(); }
  if (q.cloak) { const Y = Math.round(sy) - 10; c.fillStyle = '#2c4a5c'; c.fillRect(-9, Y, 18, 2); c.fillRect(-7, Y - 1, 14, 1); c.fillStyle = '#4f7f93'; c.fillRect(-8, Y, 16, 1); c.fillStyle = '#2c4a5c'; for (let i = -9; i < 9; i += 3) c.fillRect(i, Y + 2, 2, 1 + ((i + 9) % 2)); c.fillStyle = '#e6f4ff'; c.fillRect(-1, Y - 1, 2, 1); } // the Gale Cloak, held up like a sail
  arm(q.a2, q.b2, 1.5); leg(q.l2, q.k2, 1);
  limb(c, 0, hy, sx, sy, 1, R('spine')); c.fillStyle = INK; c.fillRect(Math.round(sx) - 4, Math.round(sy) - 1, 8, 6); for (let i = 0; i < 2; i++) { c.fillStyle = R('ribs')[3]; c.fillRect(Math.round(sx) - 3, Math.round(sy) + i * 2, 6, 1); c.fillStyle = R('ribs')[4]; c.fillRect(Math.round(sx) - 3, Math.round(sy) + i * 2, 2, 1); } c.fillStyle = '#5fe3d0'; c.fillRect(Math.round(sx), Math.round(sy) + 1, 2, 2); c.fillStyle = R('legs')[2]; c.fillRect(-2, Math.round(hy) - 1, 4, 2);
  leg(q.l1, q.k1, -1);
  const h = headSprite(13, 12, L.skull, L.style), hx = sx + .5 + q.hx, hY = sy + q.hy; c.save(); c.translate(Math.round(hx), Math.round(hY)); c.rotate(q.tilt); c.drawImage(h, -Math.round(h.ax), -Math.round(h.ay)); if (!q.shut) for (const [ex, ey] of h.eyes) { c.fillStyle = q.eye || '#5fe3d0'; c.fillRect(ex - Math.round(h.ax) + (q.ex || 0), ey - Math.round(h.ay) + (q.ey || 0), 2, 2); c.fillStyle = '#eafff8'; c.fillRect(ex - Math.round(h.ax) + (q.ex || 0), ey - Math.round(h.ay) + (q.ey || 0), 1, 1); } if (q.jaw) { c.fillStyle = INK; c.fillRect(-2, 0, 6, 2); } c.restore();
  arm(q.a1, q.b1, -1.5, q.w); c.restore(); return { x: x + face * hx, y: y + hY - 5 };
}
export const restPose = t => { const b = Math.sin(t * 2.4); return { sq: 0, sit: 0, bob: 0, lean: 0, spin: 0, hx: 0, hy: b * .6, tilt: 0, l1: -.12, k1: 0, l2: .18, k2: 0, a1: .1 + b * .05, b1: 1.9, a2: .3, b2: .5, w: -2.45 + b * .04, back: true }; };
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
  // turning round is a quick flip through edge-on, not an instant mirror
  const f = P.face, sp = quick ? 34 : 16; S.face += clamp(f - S.face, -sp * dt, sp * dt);
  return Math.sign(S.face || f) * Math.max(.3, Math.abs(S.face));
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
