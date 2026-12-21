// ---------- the ordinary dead. Every attack shows itself before it can hurt ----------
import { G, TS, SET, flag } from '../core/state.js';
import { rnd, clamp, chance } from '../core/util.js';
import { FOES } from '../data/items.js';
import { moveBody, floorAhead, sees, solidPx, onSpikes } from '../world/tiles.js';
import { boxOf, over, hurtPlayer, shoot, reach } from '../systems/combat.js';
import { FX } from '../core/fx.js';
import { Snd } from '../core/audio.js';
import { updGravekeeper } from './gravekeeper.js';
export function makeFoe(k, x, y, o = {}) {
  const d = FOES[k], tough = G.co ? G.co.tough(d.boss) : 1, hp = Math.round(d.hp * (o.elite ? 2 : 1) * tough); return { k, x, y, px: x, py: y, w: d.w, h: d.h, vx: 0, vy: 0, hp, max: hp, tough, face: o.face || -1, st: 'idle', t: rnd(.4, 1.2), age: rnd(9), flash: 0, hurtT: 0, touch: 1, home: { x, y }, soft: k === 'wisp', fly: k === 'wisp', shield: k === 'guard', heavy: k === 'guard' || d.boss, boss: d.boss, elite: o.elite, shards: d.shards * (o.elite ? 4 : 1), ...o };
}
const to = (f, st, t) => { f.st = st; f.t = t; };
export const AI = {
  crawler(f, P, dt, near) {
    if (f.st === 'idle') { f.vx += (f.face * 24 - f.vx) * Math.min(1, dt * 8); if (f.ground && (f.wall || !floorAhead(f, f.face, 2))) f.face *= -1, f.vx = 0; const d = (P.x - f.x) * f.face; if (f.ground && d > 0 && d < 78 && Math.abs(P.y - f.y) < 20 && f.t <= 0) { to(f, 'shiver', .42); f.vx = 0; Snd.play('bone'); } }
    else if (f.st === 'shiver') { f.vx *= .8; if (f.t <= 0) { to(f, 'rush', .62); f.vx = f.face * 150; Snd.play('dash'); } }
    else if (f.st === 'rush') { f.vx = f.face * 140; if (chance(.4)) FX.smoke(f.x, f.y, 1, '#4b4f63'); if (f.t <= 0 || f.wall || !floorAhead(f, f.face, 3)) { to(f, 'tired', .65); f.vx = 0; } }
    else { f.vx *= .85; if (f.t <= 0) { to(f, 'idle', .5); if (Math.sign(P.x - f.x) !== f.face && Math.abs(P.x - f.x) < 90) f.face *= -1; } }
  },
  wisp(f, P, dt, near) {
    const dx = P.x - f.x, dy = P.y - 10 - f.y, d = Math.hypot(dx, dy) || 1;
    if (f.st === 'idle') { const see = d < 135 && sees(f.x, f.y - 6, P.x, P.y - 8), tx = see ? P.x - Math.sign(dx) * 52 : f.home.x + Math.sin(f.age * .7) * 22, ty = (see ? P.y - 46 : f.home.y) + Math.sin(f.age * 2.2) * 7; f.vx += clamp((tx - f.x) * 3, -60, 60) * dt * 3 - f.vx * dt * 2.5; f.vy += clamp((ty - f.y) * 3, -60, 60) * dt * 3 - f.vy * dt * 2.5; if (Math.abs(dx) > 4 && see) f.face = Math.sign(dx); if (see && f.t <= 0 && d < 105) { to(f, 'shiver', .5); Snd.play('magic'); } }
    else if (f.st === 'shiver') { f.vx *= .86; f.vy = f.vy * .86 - 1; if (f.t <= 0) { to(f, 'dive', .5); f.vx = dx / d * 205; f.vy = dy / d * 205; Snd.play('dash'); } }
    else if (f.st === 'dive') { if (!G.sim && chance(.6)) FX.soul(f.x, f.y - 6, '#83dccb', 1); if (f.t <= 0 || f.wall || f.ground || f.ceil) to(f, 'tired', .7); }
    else { f.vx *= .93; f.vy = f.vy * .93 - 1.4; if (f.t <= 0) to(f, 'idle', rnd(.5, 1.1)); }
  },
  archer(f, P, dt, near) {
    const dx = P.x - f.x, d = Math.abs(dx), see = d < 215 && Math.abs(P.y - f.y) < 90 && sees(f.x, f.y - 14, P.x, P.y - 8);
    if (f.st === 'idle') { f.vx *= .8; if (see) { f.face = Math.sign(dx) || 1; if (d < 42 && f.ground && f.hop <= 0 && floorAhead(f, -f.face, 26)) { f.vx = -f.face * 130; f.vy = -170; f.hop = 1.6; f.t = .45; } else if (f.t <= 0) { to(f, 'aim', .78); Snd.play('bone'); } } }
    else if (f.st === 'aim') { f.vx *= .8; if (f.t > .22) { f.face = Math.sign(dx) || 1; f.ang = Math.atan2(P.y - 8 - (f.y - 13), dx); } if (f.t <= 0) { shoot('arrow', f.x + Math.cos(f.ang) * 9, f.y - 13 + Math.sin(f.ang) * 9, f.ang); Snd.play('arrow'); f.vx = -f.face * 40; to(f, 'tired', .5); } }
    else { f.vx *= .85; if (f.t <= 0) to(f, 'idle', rnd(.7, 1.3)); } f.hop = (f.hop || 0) - dt;
  },
  guard(f, P, dt, near) {
    const dx = P.x - f.x, d = Math.abs(dx), lvl = Math.abs(P.y - f.y) < 34, q = f.elite ? .78 : 1, see = d < 150 && lvl;
    if (f.st === 'idle') { const side = Math.sign(dx) || 1; if (see) { if (side !== f.face) { f.turn = (f.turn || 0) + dt; if (f.turn > .42 * q) { f.face = side; f.turn = 0; } } else f.turn = 0; const go = d > 27 && floorAhead(f, f.face, 3) ? 1 : 0; f.vx += (f.face * 34 / q * go - f.vx) * Math.min(1, dt * 6); if (d < 36 && side === f.face && f.t <= 0) { to(f, 'raise', .56 * q); f.n = f.elite ? 2 : 1; Snd.play('warn'); } } else { f.vx += (f.face * 14 - f.vx) * dt * 4; if (f.wall || f.ground && !floorAhead(f, f.face, 3) || Math.abs(f.x - f.home.x) > 60 && Math.sign(f.x - f.home.x) === f.face) f.face *= -1; } }
    else if (f.st === 'raise') { f.vx *= .8; if (f.t <= 0) { to(f, 'swing', .2); f.vx = f.face * 150; if (!floorAhead(f, f.face, 14)) f.vx = 0; Snd.play('heavy'); FX.slash(f.x + f.face * 4, f.y - 12, f.face > 0 ? .2 : Math.PI - .2, 31, 2.6, '#dbe6ee', f.face, .2); } }
    else if (f.st === 'swing') { f.vx *= .86; reach({ x: f.face > 0 ? f.x : f.x - 32, y: f.y - 26, w: 32, h: 26 }, 1, f.x); if (f.t <= 0) { if (--f.n > 0) { f.face = Math.sign(dx) || f.face; to(f, 'raise', .3); } else to(f, 'tired', .95 * q); } }
    else { f.vx *= .85; if (f.t <= 0) to(f, 'idle', .35); }
  },
  gravekeeper: updGravekeeper
};
const touching = (f, P) => { if (!f.dead && f.touch && !f.asleep && over({ x: f.x - f.w / 2 + 2, y: f.y - f.h + 2, w: f.w - 4, h: f.h - 3 }, boxOf(P)) && f.st !== 'stun' && !(P.atk && P.atk.dir === 'down')) hurtPlayer(1, f.x); };
function followFoes(dt) { // a friend runs this room's enemies: move them toward where they were last reported
  for (const f of G.foes) { f.px = f.x; f.py = f.y; f.age += dt; f.t -= dt; f.flash = Math.max(0, f.flash - dt); if (f.dead || f.tx === undefined) continue; f.tx += f.vx * dt; if (!f.ground) f.ty += f.vy * dt; f.x += (f.tx - f.x) * .35; f.y += (f.ty - f.y) * .4; if (!(f.rise > 0)) touching(f, G.P); }
}
export function updFoes(dt) {
  if (G.co) { if (!G.co.owns()) return followFoes(dt); G.co.scope = 'foe'; } const P = G.P; for (const f of G.foes) {
    if (f.dead && !f.boss) continue; f.px = f.x; f.py = f.y; f.age += dt; f.t -= dt; f.flash = Math.max(0, f.flash - dt); f.hurtT = Math.max(0, f.hurtT - dt); if (f.rise > 0) { f.rise -= dt; if (chance(.5)) FX.burst(f.x + rnd(-8, 8), f.y, 1, '#565562', 60, .4); continue; }
    if (!f.boss && (G.co ? G.co.far(f) : Math.abs(f.x - G.cam.x - 240) > 420)) continue; // far outside the picture: rest
    if (f.hurtT <= 0 || f.boss) AI[f.k](f, G.co ? G.co.target(f) : P, dt); if (!f.fly) f.vy = Math.min(330, f.vy + (f.g ?? 900) * dt); if (!f.ghosty) { if (!f.fly && !f.boss && f.ground && f.hurtT > 0 && !floorAhead(f, Math.sign(f.vx), 1)) f.vx = 0; moveBody(f, dt); if (f.x < 12 || f.x > G.room.pw - 12) { f.x = clamp(f.x, 12, G.room.pw - 12); f.wall = f.x < 100 ? -1 : 1; f.vx = 0; } }
    if (!f.fly && onSpikes(f)) f.hp = 0; if (f.hp <= 0 && !f.dead) f.dead = true;
    touching(f, P);
  } G.foes = G.foes.filter(f => !f.dead || f.boss); if (G.co) G.co.scope = null;
}
