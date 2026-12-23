// ---------- the ordinary dead. Every attack shows itself before it can hurt ----------
import { G, TS, SET, flag } from '../core/state.js';
import { rnd, clamp, chance } from '../core/util.js';
import { FOES } from '../data/items.js';
import { moveBody, tileAt, blocks, boxHits, PLAT, floorAhead, sees, solidPx, onSpikes } from '../world/tiles.js';
import { boxOf, hurtOf, over, hurtPlayer, shoot, reach, away, quake } from '../systems/combat.js';
import { FX } from '../core/fx.js';
import { Snd } from '../core/audio.js';
import { updGravekeeper } from './gravekeeper.js';
import { updBriar } from './briar.js';
import { updRinger } from './ringer.js';
import { updSmith } from './smith.js';
import { updAbbess } from './abbess.js';
import { updKing } from './king.js';
import { updMother, updNinth, updProvost, updNameless } from './hidden.js';
export function makeFoe(k, x, y, o = {}) {
  const d = FOES[k], L = d.like || k, tough = G.co ? G.co.tough(d.boss) : 1, hp = Math.round(d.hp * (o.elite ? 2 : 1) * tough); return { k, x, y, px: x, py: y, w: d.w, h: d.h, vx: 0, vy: 0, hp, max: hp, tough, face: o.face || -1, st: 'idle', t: rnd(.4, 1.2), age: rnd(9), flash: 0, hurtT: 0, touch: L === 'fuse' ? 0 : 1, home: { x, y }, soft: !!d.soft, fly: !!d.fly, shield: L === 'guard', shell: k === 'mossback', node: k === 'mossback', lid: L === 'crab', heavy: d.heavy || d.boss, realm: d.realm, boss: d.boss, elite: o.elite, shards: d.shards * (o.elite ? 4 : 1), ...o };
}
const to = (f, st, t) => { f.st = st; f.t = t; };
export const AI = {
  mossback(f, P, dt) { // slow, and slow to turn. The shell faces you; the soft back and the lamp on its head do not
    const dx = P.x - f.x, d = Math.abs(dx), side = Math.sign(dx) || 1, lvl = Math.abs(P.y - f.y) < 40, q = f.elite ? .75 : 1;
    if (f.st === 'idle') { f.vx += (f.face * 16 - f.vx) * Math.min(1, dt * 4); if (f.ground && (f.wall || !floorAhead(f, f.face, 4))) { f.face *= -1; f.vx = 0; }
      if (d < 150 && lvl) { if (side !== f.face) { f.turn = (f.turn || 0) + dt; if (f.turn > .95 * q) { f.face = side; f.turn = 0; f.vx = 0; Snd.play('bonk'); } } else { f.turn = 0; if (d < 96 && f.t <= 0) { to(f, 'brace', .6 * q); f.vx = 0; Snd.play('warn'); } } } else f.turn = 0; }
    else if (f.st === 'brace') { f.vx = -f.face * 10; if (f.t <= 0) { to(f, 'ram', .75); Snd.play('heavy'); } }
    else if (f.st === 'ram') { f.vx = f.face * (f.elite ? 150 : 125); if (chance(.5)) FX.smoke(f.x - f.face * 12, f.y, 1, '#3f6b55'); reach({ x: f.face > 0 ? f.x + 8 : f.x - 32, y: f.y - 28, w: 24, h: 26 }, 1, f.x); if (f.t <= 0 || f.wall || !floorAhead(f, f.face, 4)) { if (f.wall) { quake(3); Snd.play('boom'); } f.vx = 0; to(f, 'tired', 1.1 * q); } }
    else if (f.st === 'stun') { f.vx *= .85; if (f.t <= 0) { to(f, 'tired', .4); Snd.play('bone'); } }
    else { f.vx *= .85; if (f.t <= 0) to(f, 'idle', .6); }
  },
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
  warder(f, P, dt) { // keeps the gate with a lantern pole: lifts it high, then sweeps over and in front of itself
    const dx = P.x - f.x, d = Math.abs(dx), see = d < 150 && Math.abs(P.y - f.y) < 50 && sees(f.x, f.y - 14, P.x, P.y - 8);
    if (f.st === 'idle') { if (see) f.face = Math.sign(dx) || 1; const go = see ? (d < 34 ? 0 : 34) : 16; if (f.ground && (f.wall || !floorAhead(f, f.face, 4))) { if (!see) f.face *= -1; f.vx = 0; } else f.vx += (f.face * go - f.vx) * Math.min(1, dt * 6);
      if (see && f.t <= 0 && f.ground && d < 54) { f.vx = 0; to(f, 'raise', .5); Snd.play('warn'); } }
    else if (f.st === 'raise') { f.vx *= .7; if (f.t <= 0) { to(f, 'swing', .26); Snd.play('heavy'); } }
    else if (f.st === 'swing') { reach({ x: f.face > 0 ? f.x - 8 : f.x - 38, y: f.y - 44, w: 46, h: 44 }, 1, f.x); if (f.t <= 0) to(f, 'tired', .8); }
    else { f.vx *= .85; if (f.t <= 0) to(f, 'idle', rnd(.4, .8)); }
  },
  linkboy(f, P, dt) { // a torch bearer: keeps its distance and lobs sparks over the gap
    const dx = P.x - f.x, d = Math.abs(dx), see = d < 180 && Math.abs(P.y - f.y) < 80 && sees(f.x, f.y - 10, P.x, P.y - 8);
    if (f.st === 'idle') { if (see) f.face = Math.sign(dx) || 1; const go = see ? (d < 70 ? -46 : d > 120 ? 30 : 0) : 14, dir = Math.sign(go) * f.face || f.face; if (f.ground && (f.wall || !floorAhead(f, dir, 4))) { f.vx = 0; if (!see) f.face *= -1; } else f.vx += (f.face * go - f.vx) * Math.min(1, dt * 7);
      if (see && f.t <= 0 && f.ground) { f.vx = 0; to(f, 'aim', .45); Snd.play('flare'); } }
    else if (f.st === 'aim') { f.vx = 0; if (f.t <= 0) { const T = .75; shoot('spark', f.x + f.face * 6, f.y - 14, dx / T, -(420 * T / 2) + (P.y - f.y + 10) / T); Snd.play('toss'); to(f, 'tired', 1); } }
    else { f.vx *= .85; if (f.t <= 0) to(f, 'idle', rnd(.6, 1.1)); }
  },
  cantor(f, P, dt) { // sings slow bobbing notes, three at a time, then stops for breath
    const dx = P.x - f.x, d = Math.abs(dx), see = d < 190 && Math.abs(P.y - f.y) < 90 && sees(f.x, f.y - 16, P.x, P.y - 8);
    if (f.st === 'idle') { if (see) f.face = Math.sign(dx) || 1; const go = see ? (d < 60 ? -18 : d > 140 ? 20 : 0) : 12; if (f.ground && (f.wall || !floorAhead(f, Math.sign(go) * f.face || f.face, 4))) { f.vx = 0; if (!see) f.face *= -1; } else f.vx += (f.face * go - f.vx) * Math.min(1, dt * 5);
      if (see && f.t <= 0) { f.vx = 0; to(f, 'gather', .7); Snd.play('warn'); } }
    else if (f.st === 'gather') { f.vx = 0; if (chance(.4)) FX.soul(f.x + rnd(-6, 6), f.y - 24, '#e6d7ff', 1); if (f.t <= 0) { to(f, 'cast', .9); f.n = 3; f.nt = 0; } }
    else if (f.st === 'cast') { f.nt -= dt; if (f.nt <= 0 && f.n > 0) { f.n--; f.nt = .28; shoot('note', f.x + f.face * 8, f.y - 9, f.face, 0); Snd.play('chime'); } if (f.t <= 0) to(f, 'tired', 1.1); }
    else { f.vx *= .85; if (f.t <= 0) to(f, 'idle', rnd(.6, 1.2)); }
  },
  bellwraith(f, P, dt) { // drifts close, shivers, and rings: a shock ring all round it
    const dx = P.x - f.x, dy = P.y - 10 - f.y, d = Math.hypot(dx, dy), see = d < 170;
    if (f.st === 'idle') { const tx = see ? P.x - Math.sign(dx) * 30 : f.home.x + Math.sin(f.age * .6) * 24, ty = (see ? P.y - 34 : f.home.y) + Math.sin(f.age * 2) * 6; f.vx += clamp((tx - f.x) * 2 - f.vx, -200 * dt, 200 * dt) * 4; f.vy += clamp((ty - f.y) * 2 - f.vy, -200 * dt, 200 * dt) * 4; if (see) f.face = Math.sign(dx) || 1; if (see && d < 64 && f.t <= 0) { to(f, 'shiver', .55); Snd.play('warn'); } }
    else if (f.st === 'shiver') { f.vx *= .8; f.vy *= .8; if (f.t <= 0) { to(f, 'shock', .2); Snd.play('bell'); FX.ring(f.x, f.y - 6, 44, '#e6d7ff', .3, 3); reach({ x: f.x - 40, y: f.y - 46, w: 80, h: 80 }, 1, f.x); } }
    else if (f.st === 'shock') { if (f.t <= 0) to(f, 'tired', 1.2); }
    else { f.vx *= .9; f.vy = (f.home.y - f.y) * .5; if (f.t <= 0) to(f, 'idle', rnd(.5, 1)); }
  },
  cogwheel(f, P, dt) { // rolls its track; when you are level with it, it braces and rushes
    const dx = P.x - f.x, d = Math.abs(dx), see = d < 160 && Math.abs(P.y - f.y) < 26;
    f.spin = (f.spin || 0) + f.vx * dt / 8;
    if (f.st === 'idle') { f.vx += (f.face * 40 - f.vx) * Math.min(1, dt * 5); if (f.ground && (f.wall || !floorAhead(f, f.face, 2))) { f.face *= -1; f.vx = 0; } if (see && f.t <= 0 && f.ground) { f.face = Math.sign(dx) || 1; f.vx = 0; to(f, 'brace', .5); Snd.play('warn'); } }
    else if (f.st === 'brace') { f.vx = -f.face * 10; if (chance(.4)) FX.smoke(f.x, f.y, 1, '#8a6d45'); if (f.t <= 0) { to(f, 'rush', 1.1); Snd.play('dash'); } }
    else if (f.st === 'rush') { f.vx = f.face * 190; if (f.wall || !floorAhead(f, f.face, 2)) { f.vx = 0; quake(2); to(f, 'tired', 1); } else if (f.t <= 0) to(f, 'tired', .9); }
    else { f.vx *= .9; if (f.t <= 0) to(f, 'idle', rnd(.5, .9)); }
  },
  tinker(f, P, dt) { // a brass bird: flies over you, stops dead, and drops a bolt
    const dx = P.x - f.x, see = Math.abs(dx) < 200 && P.y > f.y && P.y - f.y < 160;
    if (f.st === 'idle') { const tx = see ? P.x : f.home.x + Math.sin(f.age * .7) * 40, ty = f.home.y + Math.sin(f.age * 2.4) * 5; f.vx += clamp((tx - f.x) * 2.4 - f.vx, -260 * dt, 260 * dt) * 3; f.vy = (ty - f.y) * 3; if (see) f.face = Math.sign(dx) || f.face; if (see && Math.abs(dx) < 10 && f.t <= 0) { to(f, 'aim', .4); Snd.play('clink'); } }
    else if (f.st === 'aim') { f.vx *= .7; f.vy *= .7; if (f.t <= 0) { shoot('bolt', f.x, f.y + 4); to(f, 'tired', .9); } }
    else { f.vx *= .9; f.vy = (f.home.y - f.y) * 2; if (f.t <= 0) to(f, 'idle', rnd(.5, 1)); }
  },
  vaultkeeper(f, P, dt) { // slow and huge: raises both fists and slams, and the floor shakes both ways
    const dx = P.x - f.x, d = Math.abs(dx), see = d < 170 && Math.abs(P.y - f.y) < 60 && sees(f.x, f.y - 20, P.x, P.y - 8);
    if (f.st === 'idle') { if (see) f.face = Math.sign(dx) || 1; const go = see ? (d < 40 ? 0 : 20) : 10; if (f.ground && (f.wall || !floorAhead(f, f.face, 6))) { if (!see) f.face *= -1; f.vx = 0; } else f.vx += (f.face * go - f.vx) * Math.min(1, dt * 4);
      if (see && f.t <= 0 && f.ground && d < 110) { f.vx = 0; to(f, 'heave', .75); Snd.play('warn'); } }
    else if (f.st === 'heave') { f.vx = 0; if (f.t <= 0) { to(f, 'slam', .3); quake(6); Snd.play('crash'); for (const s of [-1, 1]) shoot('quake', f.x + s * 14, f.y, s); reach({ x: f.x - 18, y: f.y - 20, w: 36, h: 20 }, 1, f.x); FX.smoke(f.x, f.y, 8, '#8a7d6a'); } }
    else if (f.st === 'slam') { if (f.t <= 0) to(f, 'tired', 1.2); }
    else { f.vx *= .85; if (f.t <= 0) to(f, 'idle', rnd(.6, 1)); }
  },
  pickwight(f, P, dt) { // walks its beat, throws its pick from afar, swings it up close. It always winds up first
    const dx = P.x - f.x, d = Math.abs(dx), see = d < 170 && Math.abs(P.y - f.y) < 70 && sees(f.x, f.y - 12, P.x, P.y - 8); f.thrown = Math.max(0, (f.thrown || 0) - dt);
    if (f.st === 'idle') { if (see) f.face = Math.sign(dx) || 1; const go = see ? (d > 90 ? 34 : d < 30 ? 0 : 20) : 18; if (f.ground && (f.wall || !floorAhead(f, f.face, 4))) { if (!see) f.face *= -1; f.vx = 0; } else f.vx += (f.face * go - f.vx) * Math.min(1, dt * 6);
      if (see && f.t <= 0 && f.ground) { if (d < 40) { f.vx = 0; to(f, 'raise', .45); Snd.play('warn'); } else if (d > 60) { f.vx = 0; to(f, 'aim', .6); Snd.play('bone'); } } }
    else if (f.st === 'raise') { f.vx *= .7; if (f.t <= 0) { to(f, 'swing', .2); Snd.play('heavy'); } }
    else if (f.st === 'swing') { reach({ x: f.face > 0 ? f.x : f.x - 34, y: f.y - 26, w: 34, h: 26 }, 1, f.x); if (f.t <= 0) to(f, 'tired', .7); }
    else if (f.st === 'aim') { f.vx = 0; if (f.t <= 0) { const T = .8; shoot('pick', f.x + f.face * 6, f.y - 22, dx / T, -(420 * T / 2) + (P.y - f.y + 14) / T); Snd.play('toss'); f.thrown = 1.1; to(f, 'tired', 1.1); } }
    else { f.vx *= .85; if (f.t <= 0) to(f, 'idle', rnd(.5, 1)); }
  },
  dockhand(f, P, dt) { // walks the wharf with a boathook. Close up it draws back, then thrusts low and long. Jump it
    const dx = P.x - f.x, d = Math.abs(dx), see = d < 150 && Math.abs(P.y - f.y) < 40 && sees(f.x, f.y - 12, P.x, P.y - 8);
    if (f.st === 'idle') { if (see) f.face = Math.sign(dx) || 1; const go = see ? (d < 36 ? 0 : 30) : 16; if (f.ground && (f.wall || !floorAhead(f, f.face, 4))) { if (!see) f.face *= -1; f.vx = 0; } else f.vx += (f.face * go - f.vx) * Math.min(1, dt * 6);
      if (see && f.t <= 0 && f.ground && d < 64) { f.vx = 0; to(f, 'draw', .5); Snd.play('warn'); } }
    else if (f.st === 'draw') { f.vx *= .7; if (f.t <= 0) { to(f, 'thrust', .22); Snd.play('heavy'); f.vx = f.face * 90; } }
    else if (f.st === 'thrust') { f.vx *= .85; reach({ x: f.face > 0 ? f.x : f.x - 48, y: f.y - 13, w: 48, h: 11 }, 1, f.x); if (f.t <= 0) to(f, 'tired', .75); }
    else { f.vx *= .85; if (f.t <= 0) to(f, 'idle', rnd(.4, .8)); }
  },
  bargeman(f, P, dt) { // a drowned bargeman with an anchor on a chain. He heaves it up, slams it down, and the slam runs along the floor both ways
    const dx = P.x - f.x, d = Math.abs(dx), see = d < 190 && Math.abs(P.y - f.y) < 80;
    if (f.st === 'idle') { if (see) f.face = Math.sign(dx) || 1; const go = see ? (d < 50 ? 0 : 26) : 12; if (f.ground && (f.wall || !floorAhead(f, f.face, 6))) { if (!see) f.face *= -1; f.vx = 0; } else f.vx += (f.face * go - f.vx) * Math.min(1, dt * 4);
      if (see && f.t <= 0 && f.ground) { if (d < 64 || d < 170 && chance(.5)) { f.vx = 0; to(f, 'heave', .72); Snd.play('warn'); } else f.t = .5; } }
    else if (f.st === 'heave') { f.vx *= .7; if (f.t <= 0) { to(f, 'slam', .5); quake(4); Snd.play('heavy'); const X = f.x + f.face * 22; reach({ x: X - 16, y: f.y - 20, w: 32, h: 20 }, 1, f.x); shoot('swell', X, f.y, 1); shoot('swell', X, f.y, -1); FX.burst(X, f.y, 10, ['#91cde2', '#e0f8ff', '#565562'], 120, .5); } }
    else if (f.st === 'slam') { f.vx = 0; if (f.t <= 0) to(f, 'tired', .9); }
    else { f.vx *= .85; if (f.t <= 0) to(f, 'idle', rnd(.6, 1.1)); }
  },
  slagling(f, P, dt) { // lives in the slag. It comes up, spits a glob of it at you, and sinks again
    f.vx = 0; f.vy = 0; const dx = P.x - f.x, d = Math.abs(dx), see = d < 160 && P.y < f.y + 20 && f.y - P.y < 130;
    if (f.st === 'idle') { f.y = f.home.y; if (see && f.t <= 0) { f.face = Math.sign(dx) || 1; to(f, 'rise', .5); Snd.play('flare'); } else if (!see) f.x += (f.home.x + Math.sin(f.age * .7) * 20 - f.x) * Math.min(1, dt); }
    else if (f.st === 'rise') { if (chance(.5)) FX.burst(f.x + rnd(-5, 5), f.y - 2, 1, ['#ff9f5a', '#ffe0a8'], 40, .3); if (f.t <= 0) { to(f, 'spit', .35); const T = .9; shoot('coal', f.x, f.y - 14, dx / T, -(420 * T / 2) + (P.y - f.y + 10) / T); Snd.play('toss'); } }
    else if (f.st === 'spit') { if (f.t <= 0) to(f, 'tired', .7); }
    else { if (f.t <= 0) to(f, 'idle', rnd(1, 1.8)); }
  },
  cinderhulk(f, P, dt) { // a furnace that learned to walk on four legs. It lowers its head and charges, and the wall it hits rains embers. Close up it stamps
    const dx = P.x - f.x, d = Math.abs(dx), see = d < 200 && Math.abs(P.y - f.y) < 60;
    if (f.st === 'idle') { if (see) f.face = Math.sign(dx) || 1; const go = see ? 20 : 12; if (f.ground && (f.wall || !floorAhead(f, f.face, 6))) { if (!see) f.face *= -1; f.vx = 0; } else f.vx += (f.face * go - f.vx) * Math.min(1, dt * 4);
      if (see && f.t <= 0 && f.ground) { f.vx = 0; if (d > 44) { to(f, 'brace', .7); Snd.play('warn'); } else { to(f, 'stamp', .6); Snd.play('warn'); } } }
    else if (f.st === 'brace') { f.vx = -f.face * 10; if (f.t <= 0) { to(f, 'charge', 1.4); Snd.play('heavy'); } }
    else if (f.st === 'charge') { f.vx = f.face * 190; reach({ x: f.x - f.w / 2 - 4, y: f.y - f.h, w: f.w + 8, h: f.h }, 1, f.x); if (chance(.5)) FX.burst(f.x - f.face * 10, f.y - 4, 1, ['#ff9f5a', '#565562'], 50, .3);
      if (f.wall || !floorAhead(f, f.face, 4) || f.t <= 0) { const hit = f.wall; f.vx = 0; to(f, 'tired', 1.2); if (hit) { quake(5); Snd.play('heavy'); for (let i = 0; i < 4; i++) shoot('ember', P.x + rnd(-70, 70), f.y - 170, i * .2); } } }
    else if (f.st === 'stamp') { f.vx = 0; if (f.t <= 0) { to(f, 'tired', .8); quake(3); Snd.play('heavy'); shoot('scorch', f.x + 14, f.y, 1); shoot('scorch', f.x - 14, f.y, -1); } }
    else { f.vx *= .8; if (f.t <= 0) to(f, 'idle', rnd(.5, 1)); }
  },
  kite(f, P, dt) { // a kite of bone and old sailcloth that flies itself. It circles, lines you up, then dives along a straight line
    const dx = P.x - f.x, dy = P.y - 8 - f.y, d = Math.hypot(dx, dy) || 1;
    if (f.st === 'idle') { const tx = f.home.x + Math.sin(f.age * .8) * 40, ty = f.home.y + Math.sin(f.age * 1.6) * 12; f.vx += ((tx - f.x) * 1.5 - f.vx) * Math.min(1, dt * 2); f.vy += ((ty - f.y) * 1.5 - f.vy) * Math.min(1, dt * 2); f.face = Math.sign(f.vx) || f.face; if (d < 130 && f.t <= 0 && sees(f.x, f.y, P.x, P.y - 8)) { to(f, 'aim', .55); f.dx2 = dx / d; f.dy2 = dy / d; Snd.play('warn'); } }
    else if (f.st === 'aim') { f.vx *= .85; f.vy = f.vy * .85 - 20 * dt; f.face = Math.sign(dx) || 1; if (f.t <= 0) { to(f, 'dive', .65); f.vx = f.dx2 * 220; f.vy = f.dy2 * 220; Snd.play('dash'); } }
    else if (f.st === 'dive') { reach({ x: f.x - 7, y: f.y - 10, w: 14, h: 12 }, 1, f.x); if (f.wall || f.ceil || f.ground || f.t <= 0) to(f, 'tired', .8); }
    else { f.vx *= .92; f.vy = f.vy * .92 - 40 * dt; if (f.t <= 0) to(f, 'idle', rnd(.8, 1.4)); }
  },
  gustwarden(f, P, dt) { // a hooded keeper of the heights. It hovers, gathers the wind into its sleeves, and throws it at you three at a time
    const dx = P.x - f.x, d = Math.abs(dx), see = d < 200 && Math.abs(P.y - f.y) < 90; f.vy = (f.home.y - 6 + Math.sin(f.age * 2) * 4 - f.y) * 3;
    if (f.st === 'idle') { if (see) f.face = Math.sign(dx) || 1; const go = see ? (d < 70 ? -20 : d > 130 ? 24 : 0) : Math.sin(f.age * .5) * 14; f.vx += (f.face * go - f.vx) * Math.min(1, dt * 3); if (f.wall) f.vx = 0; if (see && f.t <= 0) { to(f, 'gather', .6); Snd.play('warn'); } }
    else if (f.st === 'gather') { f.vx *= .8; if (chance(.5)) FX.soul(f.x + rnd(-10, 10), f.y - 14 + rnd(-8, 8), '#e6f4ff', 1); if (f.t <= 0) { to(f, 'cast', .4); for (const k of [-1, 0, 1]) shoot('gust', f.x + f.face * 10, f.y - 14, f.face, k * 40); Snd.play('breath'); } }
    else if (f.st === 'cast') { f.vx = -f.face * 30; if (f.t <= 0) to(f, 'tired', .9); }
    else { f.vx *= .85; if (f.t <= 0) to(f, 'idle', rnd(.6, 1.2)); }
  },
  skater(f, P, dt) { // a skeleton on bone skates. It glides its beat fast, and when you are ahead of it, it crouches and rams
    const dx = P.x - f.x, d = Math.abs(dx), ahead = Math.sign(dx) === f.face && d < 130 && Math.abs(P.y - f.y) < 30;
    if (f.st === 'idle') { if (f.ground && (f.wall || !floorAhead(f, f.face, 6))) { f.face *= -1; f.vx *= -.3; } f.vx += (f.face * 70 - f.vx) * Math.min(1, dt * 2); if (ahead && f.t <= 0 && f.ground) { to(f, 'crouch', .45); Snd.play('warn'); } else if (!ahead && d < 90 && f.t <= 0 && Math.abs(P.y - f.y) < 30) f.face = Math.sign(dx) || f.face; }
    else if (f.st === 'crouch') { f.vx *= .9; if (f.t <= 0) { to(f, 'ram', .8); f.vx = f.face * 240; Snd.play('dash'); } }
    else if (f.st === 'ram') { f.vx = f.face * 240; reach({ x: f.x - 8, y: f.y - 20, w: 16, h: 20 }, 1, f.x); if (chance(.4)) FX.burst(f.x, f.y, 1, ['#c3e6f4', '#ffffff'], 40, .3); if (f.wall || !floorAhead(f, f.face, 4) || f.t <= 0) { f.vx = 0; to(f, 'tired', .9); } }
    else { f.vx *= .9; if (f.t <= 0) to(f, 'idle', rnd(.4, .8)); }
  },
  bogmaw(f, P, dt) { // sits on the bottom of the bog, comes up in bubbles, lunges, then lies on the surface for a moment
    const dx = P.x - f.x, d = Math.abs(dx);
    if (f.st === 'idle') { f.vx = 0; if (d < 46 && P.y < f.y + 4 && f.y - P.y < 110 && f.t <= 0) { f.face = Math.sign(dx) || 1; to(f, 'rise', .55); Snd.play('splash'); } }
    else if (f.st === 'rise') { f.vx = 0; if (chance(.6)) FX.burst(f.x + rnd(-8, 8), f.y - 14 - rnd(0, 20), 1, '#9fb8a8', 30, .4); if (f.t <= 0) { to(f, 'lunge', .7); f.vy = -330; f.y -= 1; f.ground = false; f.vx = f.face * Math.min(90, d * 1.6); Snd.play('heavy'); } }
    else if (f.st === 'lunge') { reach({ x: f.x - 13, y: f.y - 16, w: 26, h: 18 }, 1, f.x); if (f.ground && f.t < .55) { f.vx = 0; to(f, 'tired', 1.3); Snd.play('land'); } }
    else { f.vx *= .8; if (f.t <= 0) { f.vx = 0; to(f, 'idle', .9); } }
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
  sporeling(f, P, dt) {
    const dx = P.x - f.x, d = Math.abs(dx);
    if (f.st === 'idle') { f.vx += (f.face * 18 - f.vx) * Math.min(1, dt * 6); if (f.ground && (f.wall || !floorAhead(f, f.face, 2))) { f.face *= -1; f.vx = 0; } if (f.ground && d < 96 && Math.abs(P.y - f.y) < 44 && f.t <= 0) { to(f, 'shiver', .52); f.face = Math.sign(dx) || 1; f.vx = 0; Snd.play('charge'); } }
    else if (f.st === 'shiver') { f.vx *= .8; if (f.t <= 0) { to(f, 'jump', 1.4); f.vy = -235; f.y -= 1; f.ground = false; f.vx = floorAhead(f, f.face, 40) ? f.face * 95 : 0; Snd.play('toss'); } }
    else if (f.st === 'jump') { if (f.ground && f.t < 1.3 || f.t <= 0) { for (const a of [-1, 0, 1]) shoot('spore', f.x + a * 5, f.y - 9, a * 42, a ? -14 : -34); Snd.play('dig'); f.vx = 0; to(f, 'tired', 1); } }
    else { f.vx *= .85; if (f.t <= 0) to(f, 'idle', rnd(.6, 1.2)); }
  },
  snapper(f, P, dt) { // rooted: it never moves, and hides until you are close
    const dx = P.x - f.x, d = Math.abs(dx); f.vx = 0;
    if (f.st === 'idle') { if (d < 62) f.face = Math.sign(dx) || 1; if (d < 54 && Math.abs(P.y - f.y) < 40 && f.t <= 0) { to(f, 'raise', .5); Snd.play('warn'); } }
    else if (f.st === 'raise') { if (f.t <= 0) { to(f, 'snap', .2); Snd.play('heavy'); Snd.play('bonk'); } }
    else if (f.st === 'snap') { reach({ x: f.face > 0 ? f.x : f.x - 46, y: f.y - 28, w: 46, h: 26 }, 1, f.x); if (f.t <= 0) to(f, 'tired', 1.05); }
    else if (f.t <= 0) to(f, 'idle', .45);
  },
  moth(f, P, dt) {
    const dx = P.x - f.x, see = Math.abs(dx) < 170 && Math.abs(P.y - f.y) < 130 && sees(f.x, f.y - 6, P.x, P.y - 8);
    if (f.st === 'idle' || f.st === 'tired') { const tx = see ? P.x + Math.sin(f.age * 1.3) * 46 : f.home.x + Math.sin(f.age * .8) * 34, ty = (see ? P.y - (f.st === 'tired' ? 38 : 66) : f.home.y) + Math.sin(f.age * 3) * 6; f.vx += clamp((tx - f.x) * 3, -80, 80) * dt * 3 - f.vx * dt * 2.2; f.vy += clamp((ty - f.y) * 3, -70, 70) * dt * 3 - f.vy * dt * 2.6; if (Math.abs(dx) > 4) f.face = Math.sign(dx); if (f.t <= 0) { if (f.st === 'tired') to(f, 'idle', rnd(.5, 1)); else if (see && Math.abs(dx) < 44 && P.y > f.y + 20) { to(f, 'shiver', .45); f.did = 0; Snd.play('magic'); } } }
    else if (f.st === 'shiver') { f.vx *= .86; f.vy *= .86; if (f.t <= 0) { to(f, 'shed', .55); f.vx = (Math.sign(dx) || 1) * 95; f.did = 0; } }
    else { f.vy *= .9; if (Math.floor((.55 - f.t) / .15) >= f.did && f.did < 4) { f.did++; shoot('dust', f.x, f.y, f.vx * .2); Snd.play('soul'); } if (f.t <= 0) to(f, 'tired', 1.5); }
  },
  jelly(f, P, dt) { // floats after you slowly, then lights up everything around it
    const dx = P.x - f.x, dy = P.y - 8 - f.y, d = Math.hypot(dx, dy) || 1, see = d < 150 && sees(f.x, f.y - 6, P.x, P.y - 8);
    if (f.st === 'idle') { const tx = see ? P.x : f.home.x + Math.sin(f.age * .5) * 20, ty = (see ? P.y - 4 : f.home.y) + Math.sin(f.age * 1.8) * 8; f.vx += clamp((tx - f.x) * 2, -34, 34) * dt * 2 - f.vx * dt * 1.6; f.vy += clamp((ty - f.y) * 2, -34, 34) * dt * 2 - f.vy * dt * 1.6; if (see && d < 46 && f.t <= 0) { to(f, 'shiver', .62); Snd.play('charge'); } }
    else if (f.st === 'shiver') { f.vx *= .9; f.vy *= .9; if (f.t <= 0) { to(f, 'shock', .24); Snd.play('magic'); Snd.play('crit'); FX.ring(f.x, f.y - 7, 38, '#e0f8ff', .3, 5); } }
    else if (f.st === 'shock') { reach({ x: f.x - 34, y: f.y - 40, w: 68, h: 66 }, 1, f.x); if (f.t <= 0) to(f, 'tired', 1.5); }
    else { f.vx *= .95; f.vy = f.vy * .95 - .6; if (f.t <= 0) to(f, 'idle', rnd(.4, .9)); }
  },
  crab(f, P, dt) {
    const dx = P.x - f.x, d = Math.abs(dx);
    if (f.st === 'idle') { f.vx += (f.face * 20 - f.vx) * Math.min(1, dt * 6); if (f.ground && (f.wall || !floorAhead(f, f.face, 3))) { f.face *= -1; f.vx = 0; } if (d < 120 && Math.abs(P.y - f.y) < 30 && f.t <= 0) { to(f, 'raise', .55); f.face = Math.sign(dx) || 1; f.vx = 0; Snd.play('warn'); } }
    else if (f.st === 'raise') { f.vx = 0; if (f.t <= 0) { to(f, 'rush', .75); Snd.play('dash'); } }
    else if (f.st === 'rush') { f.vx = f.face * 165; if (chance(.4)) FX.smoke(f.x, f.y, 1, '#5398c1'); if (f.t <= 0 || f.wall || !floorAhead(f, f.face, 5)) { f.vx = 0; to(f, 'tired', 1.2); } }
    else { f.vx *= .85; if (f.t <= 0) to(f, 'idle', rnd(.5, .9)); }
  },
  eel(f, P, dt) {
    const dx = P.x - f.x, dy = P.y - 6 - f.y, see = Math.abs(dx) < 165 && Math.abs(dy) < 70 && sees(f.x, f.y - 4, P.x, P.y - 8);
    if (f.st === 'idle') { const ty = see ? P.y - 4 : f.home.y + Math.sin(f.age) * 6; f.vx += ((see ? 0 : Math.sign(f.home.x + Math.sin(f.age * .6) * 50 - f.x) * 34) - f.vx) * Math.min(1, dt * 3); f.vy += (clamp((ty - f.y) * 3, -55, 55) - f.vy) * Math.min(1, dt * 4); f.face = see ? Math.sign(dx) || 1 : Math.sign(f.vx) || f.face; if (see && Math.abs(dy) < 16 && f.t <= 0) { to(f, 'shiver', .46); Snd.play('bone'); } }
    else if (f.st === 'shiver') { f.vx = -f.face * 24; f.vy *= .8; if (f.t <= 0) { to(f, 'dart', .6); f.vx = f.face * 265; f.vy = 0; Snd.play('dash'); } }
    else if (f.st === 'dart') { f.vx = f.face * 265; f.vy = 0; if (f.wall || f.t <= 0) to(f, 'tired', .95); }
    else { f.vx *= .9; f.vy *= .9; if (f.t <= 0) to(f, 'idle', rnd(.4, .8)); }
  },
  hound(f, P, dt) {
    const dx = P.x - f.x, d = Math.abs(dx), see = d < 140 && Math.abs(P.y - f.y) < 56 && sees(f.x, f.y - 8, P.x, P.y - 8);
    if (f.st === 'idle') { if (see && f.ground) f.face = Math.sign(dx) || 1; const go = see ? d > 60 ? 78 : 0 : 26; if (f.ground && (f.wall || !floorAhead(f, f.face, 5))) { if (!see) f.face *= -1; f.vx = 0; } else f.vx += (f.face * go - f.vx) * Math.min(1, dt * 7); if (see && f.ground && d < 92 && f.t <= 0) { to(f, 'shiver', .44); f.vx = 0; Snd.play('warn'); } }
    else if (f.st === 'shiver') { f.vx *= .7; if (f.t <= 0) { to(f, 'pounce', 1.2); f.vy = -225; f.y -= 1; f.ground = false; f.vx = f.face * (floorAhead(f, f.face, 74) ? 185 : 60); Snd.play('dash'); } }
    else if (f.st === 'pounce') { if (chance(.5)) FX.burst(f.x, f.y - 6, 1, '#ff9f5a', 30, .4); if (f.ground && f.t < 1.1 || f.t <= 0) { f.vx = 0; to(f, 'tired', .85); Snd.play('land'); } }
    else { f.vx *= .85; if (f.t <= 0) to(f, 'idle', rnd(.3, .7)); }
  },
  kiln(f, P, dt) { // far away it lobs coals, close by it opens its door
    const dx = P.x - f.x, d = Math.abs(dx), see = d < 200 && Math.abs(P.y - f.y) < 90 && sees(f.x, f.y - 16, P.x, P.y - 8);
    if (f.st === 'idle') { if (see) f.face = Math.sign(dx) || 1; f.vx += ((f.ground && floorAhead(f, f.face, 4) && !f.wall ? f.face * (see ? d > 70 ? 16 : 0 : 9) : 0) - f.vx) * Math.min(1, dt * 5); if (!see && f.ground && (f.wall || !floorAhead(f, f.face, 4))) f.face *= -1; if (see && f.t <= 0) { if (d < 46 && Math.abs(P.y - f.y) < 30) { to(f, 'raise', .55); Snd.play('charge'); } else { to(f, 'aim', .8); Snd.play('warn'); } f.vx = 0; } }
    else if (f.st === 'aim') { f.vx = 0; if (f.t <= 0) { const T = .95; for (const k of [-1, 0, 1]) shoot('coal', f.x, f.y - 26, (dx + k * 32) / T, -(420 * T / 2) + (P.y - f.y + 20) / T); Snd.play('toss'); Snd.play('flare'); to(f, 'tired', 1.5); } }
    else if (f.st === 'raise') { f.vx = 0; if (f.t <= 0) { to(f, 'puff', .35); Snd.play('flare'); } }
    else if (f.st === 'puff') { if (chance(.8)) FX.burst(f.x + f.face * rnd(12, 40), f.y - rnd(4, 18), 2, ['#ff9f5a', '#ffe0a8'], 50, .3); reach({ x: f.face > 0 ? f.x : f.x - 46, y: f.y - 24, w: 46, h: 24 }, 1, f.x); if (f.t <= 0) to(f, 'tired', 1.1); }
    else { f.vx *= .85; if (f.t <= 0) to(f, 'idle', rnd(.4, .8)); }
  },
  fuse(f, P, dt) { // runs up to you and goes off. Hitting it knocks it away
    const dx = P.x - f.x, d = Math.abs(dx), see = d < 130 && Math.abs(P.y - f.y) < 50 && sees(f.x, f.y - 6, P.x, P.y - 8);
    if (f.st === 'idle') { f.vx += (f.face * 20 - f.vx) * Math.min(1, dt * 6); if (f.ground && (f.wall || !floorAhead(f, f.face, 3))) { f.face *= -1; f.vx = 0; } if (see && f.t <= 0) { to(f, 'chase', 3); f.face = Math.sign(dx) || 1; Snd.play('bone'); } }
    else if (f.st === 'chase') { f.face = Math.sign(dx) || f.face; f.vx += ((floorAhead(f, f.face, 4) ? f.face * 92 : 0) - f.vx) * Math.min(1, dt * 6); if (d < 26 && Math.abs(P.y - f.y) < 26) { to(f, 'lit', .66); Snd.play('charge'); } else if (!see && f.t <= 0) to(f, 'idle', .5); }
    else { f.vx *= .86; if (chance(.5)) FX.burst(f.x, f.y - 14, 1, '#ffe0a8', 40, .3); if (f.t <= 0) { reach({ x: f.x - 34, y: f.y - 38, w: 68, h: 44 }, 1, f.x); FX.ring(f.x, f.y - 7, 36, '#ff9f5a', .35, 7); FX.burst(f.x, f.y - 7, 18, ['#ff9f5a', '#ffe0a8', '#565562'], 170, .5); FX.smoke(f.x, f.y - 4, 12); Snd.play('boom'); f.hp = 0; } }
  },
  acolyte(f, P, dt) { // drifts at a distance, points, and throws three shards of ice
    const dx = P.x - f.x, d = Math.abs(dx), see = d < 190 && Math.abs(P.y - f.y) < 110 && sees(f.x, f.y - 14, P.x, P.y - 8);
    if (f.st === 'idle' || f.st === 'tired') { const tx = see ? P.x - Math.sign(dx) * 96 : f.home.x + Math.sin(f.age * .5) * 24, ty = (see ? P.y - (f.st === 'tired' ? 2 : 30) : f.home.y) + Math.sin(f.age * 1.7) * 5; f.vx += clamp((tx - f.x) * 2, -52, 52) * dt * 3 - f.vx * dt * 2.6; f.vy += clamp((ty - f.y) * 3, -60, 60) * dt * 3 - f.vy * dt * 3; if (see) f.face = Math.sign(dx) || 1; if (f.t <= 0) { if (f.st === 'tired') to(f, 'idle', rnd(.4, .9)); else if (see) { to(f, 'aim', .78); Snd.play('magic'); } } }
    else { f.vx *= .88; f.vy *= .88; if (f.t > .2) { f.face = Math.sign(dx) || 1; f.ang = Math.atan2(P.y - 8 - (f.y - 14), dx); } if (f.t <= 0) { for (const k of [-1, 0, 1]) shoot('sleet', f.x + f.face * 6, f.y - 14, f.ang + k * .27); Snd.play('arrow'); f.vx = -f.face * 60; to(f, 'tired', 1.5); } }
  },
  owl(f, P, dt) { // hangs still, then swoops down past you and up again
    const dx = P.x - f.x, dy = P.y - 6 - f.y, see = Math.abs(dx) < 150 && dy > -20 && dy < 130 && sees(f.x, f.y - 6, P.x, P.y - 8), S = .95;
    if (f.st === 'idle') { const tx = see ? P.x - Math.sign(dx) * 70 : f.home.x, ty = (see ? P.y - 62 : f.home.y) + Math.sin(f.age * 2) * 3; f.vx += clamp((tx - f.x) * 2.4, -70, 70) * dt * 3 - f.vx * dt * 2.8; f.vy += clamp((ty - f.y) * 3, -70, 70) * dt * 3 - f.vy * dt * 3; if (see) f.face = Math.sign(dx) || 1; if (see && f.t <= 0 && Math.abs(dx) > 34) { to(f, 'shiver', .46); Snd.play('bone'); } }
    else if (f.st === 'shiver') { f.vx *= .85; f.vy = f.vy * .85 - 1; if (f.t <= 0) { f.dv = clamp(4 * dy / S, 60, 420); to(f, 'swoop', S); f.vx = f.face * 165; Snd.play('dash'); } }
    else if (f.st === 'swoop') { f.vx = f.face * 165; f.vy = (f.dv || 0) * (2 * f.t / S - 1); if (f.wall || f.t <= 0 || f.ceil) to(f, 'tired', 1.2); }
    else { f.vx *= .92; f.vy *= .9; if (f.t <= 0) to(f, 'idle', rnd(.4, .8)); }
  },
  mimic(f, P, dt) { // looks like a chest until somebody comes close
    const dx = P.x - f.x, d = Math.abs(dx), lvl = Math.abs(P.y - f.y) < 40;
    if (!f.awake) { f.vx = 0; f.st = 'idle'; if (d < 38 && lvl) { f.awake = true; f.face = Math.sign(dx) || 1; to(f, 'raise', .5); Snd.play('warn'); } return; }
    if (f.st === 'idle') { f.face = Math.sign(dx) || 1; f.vx *= .8; if (f.t <= 0 && f.ground && lvl && d < 170) { if (d < 74) { to(f, 'raise', .42); Snd.play('bone'); } else { f.vy = -120; f.y -= 1; f.ground = false; f.vx = floorAhead(f, f.face, 26) ? f.face * 80 : 0; f.t = .5; Snd.play('land'); } } }
    else if (f.st === 'raise') { f.vx = 0; if (f.t <= 0) { to(f, 'bite', .5); f.vy = -140; f.y -= 1; f.ground = false; f.vx = floorAhead(f, f.face, 46) ? f.face * 175 : 0; Snd.play('heavy'); } }
    else if (f.st === 'bite') { reach({ x: f.face > 0 ? f.x : f.x - 24, y: f.y - 24, w: 24, h: 24 }, 1, f.x); if (f.ground && f.t < .4 || f.t <= 0) { f.vx = 0; to(f, 'tired', 1.15); Snd.play('bonk'); } }
    else { f.vx *= .85; if (f.t <= 0) to(f, 'idle', rnd(.2, .6)); }
  },
  gravekeeper: updGravekeeper, briar: updBriar, ringer: updRinger, smith: updSmith, abbess: updAbbess, king: updKing, mother: updMother, ninth: updNinth, provost: updProvost, nameless: updNameless,
  chorister(f, P, dt) { // sings from the other world. Its notes come through to this one
    const dx = P.x - f.x, see = Math.abs(dx) < 180 && Math.abs(P.y - f.y) < 110 && sees(f.x, f.y - 10, P.x, P.y - 8);
    if (f.st === 'idle' || f.st === 'tired') { const tx = see ? P.x - Math.sign(dx) * 84 : f.home.x + Math.sin(f.age * .6) * 26, ty = (see ? P.y - (f.st === 'tired' ? 4 : 34) : f.home.y) + Math.sin(f.age * 2) * 6; f.vx += clamp((tx - f.x) * 2, -56, 56) * dt * 3 - f.vx * dt * 2.6; f.vy += clamp((ty - f.y) * 3, -60, 60) * dt * 3 - f.vy * dt * 3; if (see) f.face = Math.sign(dx) || 1; if (f.t <= 0) { if (f.st === 'tired') to(f, 'idle', rnd(.4, .9)); else if (see) { to(f, 'aim', .7); Snd.play('magic'); } } }
    else { f.vx *= .88; f.vy *= .88; f.face = Math.sign(dx) || 1; if (f.t <= 0) { const a = Math.atan2(P.y - 8 - (f.y - 10), dx); for (const k of [-.16, .16]) shoot('note', f.x + f.face * 6, f.y - 10, Math.cos(a + k) * 118, Math.sin(a + k) * 118); Snd.play('talk'); to(f, 'tired', 1.7); } }
  },
  censer(f, P, dt) { // swings by, then opens and lets out embers of both worlds
    const dx = P.x - f.x, see = Math.abs(dx) < 170 && Math.abs(P.y - f.y) < 130 && sees(f.x, f.y - 8, P.x, P.y - 8);
    if (f.st === 'shiver') { f.vx *= .85; f.vy *= .85; if (f.t <= 0) { const o = f.n = (f.n || 0) ^ 1; for (let i = 0; i < 8; i++) shoot('orb', f.x, f.y - 8, i / 8 * Math.PI * 2 + .2, 72, (i + o) % 2); Snd.play('flare'); to(f, 'tired', 2.1); } }
    else { const tx = (see ? P.x : f.home.x) + Math.sin(f.age * 1.5) * 46, ty = Math.max(f.home.y - 30, Math.min(f.home.y + 30, see ? P.y - 58 : f.home.y)) - Math.abs(Math.cos(f.age * 1.5)) * 8; f.vx += clamp((tx - f.x) * 2.4, -70, 70) * dt * 3 - f.vx * dt * 2.6; f.vy += clamp((ty - f.y) * 3, -60, 60) * dt * 3 - f.vy * dt * 3; if (see) f.face = Math.sign(dx) || 1; if (see && f.t <= 0) { to(f, 'shiver', .75); Snd.play('charge'); } }
  },
  warden(f, P, dt) { // charges with a lance, then steps into the other world
    const dx = P.x - f.x, d = Math.abs(dx), lvl = Math.abs(P.y - f.y) < 36;
    if (f.st === 'idle') { const see = d < 165 && lvl; if (see) f.face = Math.sign(dx) || 1; else if (f.wall || f.ground && !floorAhead(f, f.face, 4) || Math.abs(f.x - f.home.x) > 60 && Math.sign(f.x - f.home.x) === f.face) f.face *= -1; f.vx += ((see && d < 60 || !floorAhead(f, f.face, 4) ? 0 : f.face * (see ? 36 : 14)) - f.vx) * Math.min(1, dt * 6); if (see && d < 120 && f.t <= 0) { to(f, 'raise', .6); Snd.play('warn'); } }
    else if (f.st === 'raise') { f.vx *= .8; if (f.t <= 0) { to(f, 'charge', .42); Snd.play('heavy'); } }
    else if (f.st === 'charge') { f.vx = floorAhead(f, f.face, 6) ? f.face * 215 : 0; if (chance(.5)) FX.smoke(f.x, f.y, 1, '#4b4f63'); reach({ x: f.face > 0 ? f.x : f.x - 30, y: f.y - 20, w: 30, h: 12 }, 1, f.x); if (f.t <= 0 || f.wall) { f.vx = 0; to(f, 'tired', 1.15); } }
    else { f.vx *= .85; if (f.t <= 0) { f.realm = f.realm ? 0 : 1; FX.ring(f.x, f.y - 14, 26, f.realm ? '#c08bff' : '#f0c457', .35, 4); Snd.play(f.realm ? 'shiftOut' : 'shiftIn'); to(f, 'idle', rnd(.5, .9)); } }
  }
};
const HIDES = new Set(['snapper', 'bogmaw', 'slagling', 'mimic']), HOPS = new Set(['warder', 'pickwight', 'dockhand', 'skater', 'hound']), BUSY = new Set(['shiver', 'raise', 'aim', 'brace', 'crouch', 'gather', 'draw', 'swing', 'rush', 'ram', 'dive', 'thrust', 'swoop', 'lunge', 'pounce', 'dart', 'slam', 'charge']);
const likeOf = f => FOES[f.k].like || f.k;
// a walker that wants to reach you hops up a step of one or two tiles, or over a gap of up to three, but only if there is somewhere to land
function hop(f, P) {
  if (!HOPS.has(likeOf(f)) || f.st !== 'idle' || !f.ground || f.age < (f.hopAt || 0) || Math.sign(P.x - f.x) !== f.face || Math.abs(P.x - f.x) < 30 || Math.abs(P.x - f.x) > 170 || Math.abs(P.y - f.y) > 70 || !(f.wall === f.face || !floorAhead(f, f.face, 7))) return;
  const row = Math.floor((f.y + 1) / TS), col = Math.floor(f.x / TS); f.hopAt = f.age + .5;
  for (let n = 1; n < 5; n++) for (let up = 2; up > -2; up--) { const r = row - up, X = (col + f.face * n) * TS + 8, v = tileAt(col + f.face * n, r); if (!(blocks(v) || v === PLAT) || n === 1 && up <= 0 || tileAt(col + f.face * n, r - 1) || boxHits(X, r * TS, f.w, f.h)) continue;
    const T = (300 + Math.sqrt(90000 - 1800 * up * TS)) / 900, vx = f.face * Math.max(70, Math.abs(X - f.x) / T); let x = f.x, ok = false; for (let t = 0; t < T + .1; t += 1 / 60) { const y = f.y - 1 - 300 * t + 450 * t * t; if (boxHits(x, y, f.w, f.h)) { ok = t > .33 && Math.floor((x + f.face * f.w / 4) / TS) === col + f.face * n; break; } if (!boxHits(x + vx / 60, y, f.w, f.h)) x += vx / 60; } if (!ok && !(v === PLAT && Math.abs(x - X) < 20)) continue; // along a wall it rises first, then goes over the edge
    f.vy = -300; f.y -= 1; f.ground = false; f.leap = vx; f.hopAt = f.age + 1.2; FX.smoke(f.x, f.y, 3, '#4b4f63'); return; }
}
const notice = (f, P) => { if (!f.seen && !f.boss && !f.asleep && !HIDES.has(likeOf(f)) && Math.hypot(P.x - f.x, P.y - f.y) < 140 && !away(f) && sees(f.x, f.y - f.h * .6, P.x, P.y - 10)) { f.seen = true; f.noteAt = f.age; } }; // the moment it sees you. Drawn over its head
const touching = (f, P) => { notice(f, P); if (!f.dead && f.touch && !f.asleep && !(f.k === 'mimic' && !f.awake) && !away(f) && over({ x: f.x - f.w / 2 + 2, y: f.y - f.h + 2, w: f.w - 4, h: f.h - 3 }, hurtOf(P)) && f.st !== 'stun' && !(P.atk && P.atk.dir === 'down')) hurtPlayer(1, f.x); };
function followFoes(dt) { // a friend runs this room's enemies: move them toward where they were last reported
  for (const f of G.foes) { f.px = f.x; f.py = f.y; f.age += dt; f.t -= dt; f.flash = Math.max(0, f.flash - dt); if (f.dead || f.tx === undefined) continue; f.tx += f.vx * dt; if (!f.ground) f.ty += f.vy * dt; f.x += (f.tx - f.x) * .35; f.y += (f.ty - f.y) * .4; if (!(f.rise > 0)) touching(f, G.P); }
}
export function updFoes(dt) {
  if (G.co) { if (!G.co.owns()) return followFoes(dt); G.co.scope = 'foe'; } const P = G.P; for (const f of G.foes) {
    if (f.dead && !f.boss) continue; f.px = f.x; f.py = f.y; f.age += dt; f.t -= dt; f.flash = Math.max(0, f.flash - dt); f.hurtT = Math.max(0, f.hurtT - dt); if (f.rise > 0) { f.rise -= dt; if (chance(.5)) FX.burst(f.x + rnd(-8, 8), f.y, 1, '#565562', 60, .4); continue; }
    if (!f.boss && (G.co ? G.co.far(f) : Math.abs(f.x - G.cam.x - G.vw / 2) > G.vw / 2 + 180)) continue; // far outside the picture: rest
    if (f.leap) { f.vx = f.leap; if (f.ground || f.hurtT > 0) { f.leap = 0; f.vx = 0; } } if (!f.boss && f.st === 'idle' && f.t < .05 && G.foes.reduce((n, q) => n + (q !== f && !q.dead && !q.boss && BUSY.has(q.st) && Math.abs(q.x - f.x) < 190), 0) > 1) f.t = .3; // two at a time: the others wait for their turn
    if ((f.hurtT <= 0 || f.boss) && !f.leap) { const who = G.co ? G.co.target(f) : P; hop(f, who); if (!f.leap) AI[FOES[f.k].like || f.k](f, who, dt); } if (!f.fly) f.vy = Math.min(330, f.vy + (f.g ?? 900) * dt); if (!f.ghosty) { if (!f.fly && !f.boss && f.ground && f.hurtT > 0 && !floorAhead(f, Math.sign(f.vx), 1)) f.vx = 0; moveBody(f, dt); if (f.x < 12 || f.x > G.room.pw - 12) { f.x = clamp(f.x, 12, G.room.pw - 12); f.wall = f.x < 100 ? -1 : 1; f.vx = 0; } }
    if (!f.fly && onSpikes(f)) f.hp = 0; if (f.hp <= 0 && !f.dead) f.dead = true;
    touching(f, P);
  } G.foes = G.foes.filter(f => !f.dead || f.boss); if (G.co) G.co.scope = null;
}
