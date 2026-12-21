// ---------- the smallest skeleton in the kingdom, drawn joint by joint so every bone you equip shows ----------
import { G } from '../core/state.js';
import { RAMP, INK, headSprite, limb, Paint, memo } from '../core/paint.js';
import { BONES } from '../data/items.js';
import { lerp, clamp } from '../core/util.js';
export const lookOf = s => { const e = s.equipment, r = k => e[k] ? BONES[e[k]].ramp : 'bone'; return { skull: r('skull'), style: e.skull ? BONES[e.skull].look || '' : '', arms: r('arms'), ribs: r('ribs'), spine: r('spine'), hands: r('hands'), legs: r('legs'), big: !!e.arms, weapon: e.weapon }; };
export const PLAIN = { skull: 'bone', style: '', arms: 'bone', ribs: 'bone', spine: 'bone', hands: 'bone', legs: 'bone', weapon: 'femur' };
export const weaponSprite = k => memo('w.' + k, () => { if (k === 'spade') { const p = new Paint(26, 12); p.cap(3, 6, 15, 6, 1.1, RAMP.wood); p.blob(3, 6, 1.6, 2.2, RAMP.wood); p.poly([[14, 2], [20, 1.5], [24.5, 6], [20, 10.5], [14, 10]], (x, y) => y < 5 ? RAMP.iron[4] : y < 7 ? RAMP.iron[3] : RAMP.iron[2]); p.line(15, 6, 21, 6, RAMP.iron[1]); return p.outline().done(5, 6.5); } const p = new Paint(20, 10); p.bone(4, 5, 15, 5, 1.9, RAMP.bone); return p.outline().done(5, 5); });
// q: one pose. Everything is measured from the feet, facing right
export function drawBones(c, x, y, face, L, q, alpha = 1) {
  c.save(); c.globalAlpha = alpha; c.translate(Math.round(x), Math.round(y)); c.scale(face * (1 - q.sq * .5), 1 + q.sq * .5); if (q.spin) { c.translate(0, -8); c.rotate(q.spin); c.translate(0, 8); }
  const hy = -6 + q.sit * 4.5 + q.bob, sx = q.lean * 3, sy = hy - 5, R = k => RAMP[L[k]]; const leg = (a, k, front) => { const kx = Math.sin(a) * 3.2, ky = Math.cos(a) * 3, fx = kx + Math.sin(a - k) * 3.4, fy = Math.min(-.5 - hy, ky + Math.cos(a - k) * 3.2); limb(c, 0 + front, hy, front + kx, hy + ky, 1, R('legs')); limb(c, front + kx, hy + ky, front + fx, hy + fy, 1, R('legs')); c.fillStyle = INK; c.fillRect(Math.round(front + fx) - 2, Math.round(hy + fy) - 1, 5, 3); c.fillStyle = R('legs')[3]; c.fillRect(Math.round(front + fx) - 1, Math.round(hy + fy) - 1, 3, 1); };
  const arm = (a, b, off, hold) => { const w = L.big && hold !== undefined ? 1.6 : 1, ex = sx + off + Math.sin(a) * 3.4, ey = sy + 1 + Math.cos(a) * 3.4, hx = ex + Math.sin(b) * 3.8, hY = ey + Math.cos(b) * 3.8; limb(c, sx + off, sy + 1, ex, ey, w, R('arms')); limb(c, ex, ey, hx, hY, w, R('arms')); if (hold !== undefined && L.weapon && !q.back) { const s = weaponSprite(L.weapon); c.save(); c.translate(Math.round(hx), Math.round(hY)); c.rotate(hold); c.drawImage(s, -s.ax, -s.ay); c.restore(); } c.fillStyle = INK; c.fillRect(Math.round(hx) - 2, Math.round(hY) - 2, 4, 4); c.fillStyle = R('hands')[3]; c.fillRect(Math.round(hx) - 1, Math.round(hY) - 1, 2, 2); };
  if (q.back && L.weapon) { const s = weaponSprite(L.weapon), hx = sx - 1.5 + Math.sin(q.a1) * 3.4 + Math.sin(q.b1) * 3.8, hY = sy + 1 + Math.cos(q.a1) * 3.4 + Math.cos(q.b1) * 3.8; c.save(); c.translate(Math.round(hx), Math.round(hY)); c.rotate(q.w); c.drawImage(s, -s.ax, -s.ay); c.restore(); }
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
  if (P.roll > 0) { q.spin = (1 - P.roll / .27) * Math.PI * 2; q.sit = 1; q.l1 = q.l2 = 1.9; q.k1 = q.k2 = 2; q.a1 = q.a2 = 1; q.w = .4; } return q;
}
export function drawHero(c, x, y, P, L, t, alpha = 1) { const q = heroPose(P, t); if (P.eye && !q.eye) q.eye = P.eye; return drawBones(c, x, y, P.face, L, q, alpha); }
