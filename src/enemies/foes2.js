// ---------- the later dead, each with a way of fighting that nobody else has ----------
import { G } from '../core/state.js';
import { rnd, clamp, chance } from '../core/util.js';
import { floorAhead, sees } from '../world/tiles.js';
import { shoot, reach, quake } from '../systems/combat.js';
import { FX } from '../core/fx.js';
import { Snd } from '../core/audio.js';
const st2 = (f, st, t) => { f.st = st; f.t = t; };
const edge2 = (f, n = 4) => f.wall || !floorAhead(f, f.face, n);
const beat2 = (f, dt, sp, n) => { if (f.ground && edge2(f, n)) { f.face *= -1; f.vx = 0; } f.vx += (f.face * sp - f.vx) * Math.min(1, dt * 6); }; // walk up and down
const chase2 = (f, P, dt, go, n = 4) => { f.face = Math.sign(P.x - f.x) || 1; const dir = Math.sign(go) * f.face || f.face; if (f.ground && (f.wall === dir || !floorAhead(f, dir, n))) f.vx = 0; else f.vx += (f.face * go - f.vx) * Math.min(1, dt * 6); };
const drift2 = (f, tx, ty, k, dt) => { f.vx += clamp((tx - f.x) * 2.4 - f.vx, -240 * dt, 240 * dt) * k; f.vy += clamp((ty - f.y) * 2.4 - f.vy, -240 * dt, 240 * dt) * k; };
const spent = (f, a = .5, b = 1) => { f.vx *= .85; if (f.fly) f.vy *= .85; if (f.t <= 0) st2(f, 'idle', rnd(a, b)); };
export const AI2 = {
  crab(f, P, dt) { // scuttles at you, then straight back to where it began
    const dx = P.x - f.x, d = Math.abs(dx);
    if (f.st === 'idle') { beat2(f, dt, 20, 3); if (d < 120 && Math.abs(P.y - f.y) < 30 && f.t <= 0) { st2(f, 'raise', .55); f.face = Math.sign(dx) || 1; f.vx = 0; f.n = 2; Snd.play('warn'); } }
    else if (f.st === 'raise') { f.vx = 0; if (f.t <= 0) { st2(f, 'rush', .62); Snd.play('dash'); } }
    else if (f.st === 'rush') { f.vx = f.face * 175; if (chance(.4)) FX.smoke(f.x, f.y, 1, '#5398c1'); if (f.t <= 0 || edge2(f, 5)) { f.vx = 0; if (--f.n > 0) { f.face *= -1; st2(f, 'raise', .26); Snd.play('clink'); } else st2(f, 'tired', 1.2); } }
    else spent(f, .5, .9);
  },
  bellwraith(f, P, dt) { // hangs above you and peals: sharp notes fall in a fan
    const dx = P.x - f.x, see = Math.hypot(dx, P.y - f.y) < 180;
    if (f.st === 'idle') { const T = see ? [P.x - Math.sign(dx) * 46, P.y - 66] : [f.home.x + Math.sin(f.age * .6) * 24, f.home.y]; drift2(f, T[0], T[1] + Math.sin(f.age * 2) * 6, 3, dt); if (see) f.face = Math.sign(dx) || 1; if (see && f.t <= 0) { st2(f, 'shiver', .6); Snd.play('warn'); } }
    else if (f.st === 'shiver') { f.vx *= .8; f.vy *= .8; if (f.t <= 0) { st2(f, 'shock', .25); Snd.play('bell'); FX.ring(f.x, f.y - 6, 30, '#e6d7ff', .3, 3); for (let i = -2; i <= 2; i++) shoot('peal', f.x, f.y - 4, i * 42, -50 + Math.abs(i) * 12); } }
    else if (f.st === 'shock') { if (f.t <= 0) st2(f, 'tired', 1.3); } else spent(f);
  },
  cogwheel(f, P, dt) { // spins up, then bounces from wall to wall until it runs down
    const dx = P.x - f.x; f.spin = (f.spin || 0) + f.vx * dt / 8;
    if (f.st === 'idle') { beat2(f, dt, 40, 2); if (Math.abs(dx) < 160 && Math.abs(P.y - f.y) < 30 && f.t <= 0 && f.ground) { f.face = Math.sign(dx) || 1; f.vx = 0; f.n = f.elite ? 5 : 3; st2(f, 'brace', .5); Snd.play('warn'); } }
    else if (f.st === 'brace') { f.vx = 0; f.spin += f.face * dt * 26; if (chance(.5)) FX.smoke(f.x, f.y, 1, '#8a6d45'); if (f.t <= 0) { st2(f, 'rush', 2.6); Snd.play('dash'); } }
    else if (f.st === 'rush') { if (f.ground && (f.wall || !floorAhead(f, f.face, 3))) { if (--f.n <= 0) { f.vx = 0; st2(f, 'tired', 1.5); return; } f.face *= -1; f.vy = -235; f.y -= 1; f.ground = false; quake(2); Snd.play('clink'); FX.burst(f.x, f.y - 8, 5, ['#ffd08a', '#c9a36a'], 80, .3); } else if (f.wall) f.face = -f.wall; f.vx = f.face * 175; if (f.t <= 0 && f.ground) st2(f, 'tired', 1.4); }
    else spent(f, .5, .9);
  },
  vaultkeeper(f, P, dt) { // throws one great fist down the hall on its chain, and hauls it back. Close up it claps
    const dx = P.x - f.x, d = Math.abs(dx), see = d < 190 && Math.abs(P.y - f.y) < 60 && sees(f.x, f.y - 20, P.x, P.y - 8);
    if (f.st === 'idle') { if (see) chase2(f, P, dt, d < 50 ? 0 : 20, 6); else beat2(f, dt, 10, 6); if (see && f.t <= 0 && f.ground) { f.vx = 0; f.n = d < 46 ? 1 : 0; st2(f, 'heave', f.n ? .55 : .7); Snd.play('warn'); } }
    else if (f.st === 'heave') { f.vx = 0; if (f.t <= 0) { Snd.play('heavy'); if (f.n) { st2(f, 'slam', .25); quake(4); reach({ x: f.x - 34, y: f.y - 30, w: 68, h: 30 }, 1, f.x); FX.ring(f.x + f.face * 16, f.y - 16, 22, '#dbe6ee', .25, 4); } else { st2(f, 'slam', 1.25); shoot('fist', f.x + f.face * 14, f.y - 12, f.face); } } }
    else if (f.st === 'slam') { if (f.t <= 0) st2(f, 'tired', 1); } else spent(f, .6, 1);
  },
  kite(f, P, dt) { // flies one whole loop that passes through where you stood
    const dx = P.x - f.x, dy = P.y - 8 - f.y, d = Math.hypot(dx, dy) || 1;
    if (f.st === 'idle') { drift2(f, f.home.x + Math.sin(f.age * .8) * 40, f.home.y + Math.sin(f.age * 1.6) * 12, 2, dt); f.face = Math.sign(f.vx) || f.face; if (d < 150 && f.t <= 0 && sees(f.x, f.y, P.x, P.y - 8)) { st2(f, 'aim', .55); f.r2 = d / 2; f.a2 = Math.atan2(-dy, -dx); f.c2 = Math.sign(dx) || 1; f.cx2 = f.x + dx / 2; f.cy2 = f.y + dy / 2; Snd.play('warn'); } }
    else if (f.st === 'aim') { f.vx *= .85; f.vy *= .85; f.face = Math.sign(dx) || 1; if (chance(.5) && f.r2) { const a = f.a2 - f.c2 * rnd(0, 6.28); FX.soul(f.cx2 + Math.cos(a) * f.r2, f.cy2 + Math.sin(a) * f.r2, '#e6f4ff', 1); } if (f.t <= 0) { f.u2 = 0; st2(f, 'dive', 1.3); Snd.play('dash'); } }
    else if (f.st === 'dive') { const w = 6.28 / 1.3; f.u2 = (f.u2 || 0) + w * dt; const a = f.a2 - f.c2 * f.u2, r = f.r2 || 40; f.vx = clamp((f.cx2 + Math.cos(a) * r - f.x) / dt, -420, 420); f.vy = clamp((f.cy2 + Math.sin(a) * r - f.y) / dt, -420, 420); f.face = Math.sign(f.vx) || f.face; reach({ x: f.x - 7, y: f.y - 10, w: 14, h: 12 }, 1, f.x); if (f.t <= 0 || !Number.isFinite(f.vx)) { f.vx = f.vy = 0; st2(f, 'tired', .9); } }
    else { drift2(f, f.home.x, f.home.y, 2, dt); if (f.t <= 0) st2(f, 'idle', rnd(.8, 1.4)); }
  },
  gustwarden(f, P, dt) { // stirs the air into a whirlwind that sways across the ground
    const dx = P.x - f.x, d = Math.abs(dx), see = d < 210 && Math.abs(P.y - f.y) < 90; f.vy = (f.home.y - 6 + Math.sin(f.age * 2) * 4 - f.y) * 3;
    if (f.st === 'idle') { if (see) f.face = Math.sign(dx) || 1; const go = see ? (d < 80 ? -26 : d > 140 ? 24 : 0) : Math.sin(f.age * .5) * 14; f.vx += (f.face * go - f.vx) * Math.min(1, dt * 3); if (f.wall) f.vx = 0; if (see && f.t <= 0) { st2(f, 'gather', .75); Snd.play('warn'); } }
    else if (f.st === 'gather') { f.vx *= .8; if (chance(.6)) FX.soul(f.x + rnd(-14, 14), f.y - rnd(0, 24), '#e6f4ff', 1); if (f.t <= 0) { st2(f, 'cast', .4); shoot('twister', f.x + f.face * 14, f.home.y, f.face); if (f.elite) shoot('twister', f.x - f.face * 14, f.home.y, -f.face); Snd.play('breath'); } }
    else if (f.st === 'cast') { f.vx = -f.face * 30; if (f.t <= 0) st2(f, 'tired', 1.3); } else { f.vx *= .85; if (f.t <= 0) st2(f, 'idle', rnd(.6, 1.2)); }
  },
  skater(f, P, dt) { // glides in fast, leaps over your head in a spin, and cuts from the other side
    const dx = P.x - f.x, d = Math.abs(dx), ahead = Math.sign(dx) === f.face && d < 140 && Math.abs(P.y - f.y) < 34;
    if (f.st === 'idle') { if (f.ground && edge2(f, 6)) { f.face *= -1; f.vx *= -.3; } f.vx += (f.face * 70 - f.vx) * Math.min(1, dt * 2); if (ahead && f.t <= 0 && f.ground) { st2(f, 'crouch', .42); Snd.play('warn'); } else if (!ahead && d < 90 && f.t <= 0 && Math.abs(P.y - f.y) < 30) f.face = Math.sign(dx) || f.face; }
    else if (f.st === 'crouch') { f.vx *= .9; if (f.t <= 0) { st2(f, 'ram', 1.1); f.n = 0; Snd.play('dash'); } }
    else if (f.st === 'ram') { f.vx = f.face * (f.n ? 150 : 215); if (chance(.4)) FX.burst(f.x, f.y, 1, ['#c3e6f4', '#ffffff'], 40, .3); if (!f.n && f.ground && d < 58 && floorAhead(f, f.face, 60)) { f.n = 1; f.vy = -270; f.y -= 1; f.ground = false; Snd.play('toss'); } else if (f.n && f.ground && f.vy >= 0) { f.vx = 0; f.face = Math.sign(dx) || 1; st2(f, 'raise', .24); return; } if (edge2(f) && f.ground || f.t <= 0) { f.vx = 0; st2(f, 'tired', .9); } }
    else if (f.st === 'raise') { f.vx = 0; if (f.t <= 0) { st2(f, 'swing', .18); Snd.play('swing'); FX.slash(f.x + f.face * 4, f.y - 10, f.face > 0 ? 0 : Math.PI, 28, 2.4, '#c3e6f4', f.face, .18); } }
    else if (f.st === 'swing') { reach({ x: f.face > 0 ? f.x : f.x - 28, y: f.y - 20, w: 28, h: 20 }, 1, f.x); if (f.t <= 0) st2(f, 'tired', .9); } else spent(f, .4, .8);
  },
  wickling(f, P, dt) { // a coward: it scampers off, and leaves burning wax behind it
    const dx = P.x - f.x, d = Math.abs(dx), see = d < 120 && Math.abs(P.y - f.y) < 50;
    if (f.st === 'idle') { beat2(f, dt, 20, 3); if (see && f.t <= 0 && f.ground) { st2(f, 'lit', .4); f.vx = 0; f.face = -Math.sign(dx) || 1; Snd.play('flare'); } }
    else if (f.st === 'lit') { f.vx = 0; if (f.t <= 0) { st2(f, 'chase', 1.5); f.n = 0; Snd.play('bone'); } }
    else if (f.st === 'chase') { if (f.ground && edge2(f, 5)) f.face *= -1; f.vx = f.face * 105; if (Math.floor((1.5 - f.t) / .24) > f.n) { f.n++; if (f.ground) shoot('wax', f.x - f.face * 8, f.y); } if (f.t <= 0) st2(f, 'tired', 1.1); }
    else spent(f, .5, 1);
  },
  burrower(f, P, dt) { // sinks into the floor. The earth moves toward you, stops, and it comes up
    const dx = P.x - f.x, d = Math.abs(dx);
    if (f.st === 'idle') { beat2(f, dt, 16, 3); if (d < 150 && Math.abs(P.y - f.y) < 34 && f.t <= 0 && f.ground) { st2(f, 'sink', .5); f.vx = 0; Snd.play('dig'); } }
    else if (f.st === 'sink') { f.vx = 0; if (chance(.6)) FX.smoke(f.x, f.y, 1, '#4a3229'); if (f.t <= 0) st2(f, 'under', 2.2); }
    else if (f.st === 'under') { const s = Math.sign(dx) || 1; f.face = s; const go = f.t > .45 && d > 5 && floorAhead(f, s, 4) && !(f.wall === s); f.vx = go ? s * 118 : 0; if (chance(.7)) FX.burst(f.x + rnd(-6, 6), f.y - 2, 1, ['#4a3229', '#6f4d37'], 50, .3); if (f.t > .45 && d <= 6) { f.t = .45; Snd.play('warn'); } if (f.t <= 0) { st2(f, 'erupt', .9); f.vx = 0; f.vy = -210; f.y -= 1; f.ground = false; quake(3); Snd.play('crash'); FX.burst(f.x, f.y, 12, ['#4a3229', '#6f4d37', '#8a7d6a'], 130, .5); } }
    else if (f.st === 'erupt') { if (f.vy < 60) reach({ x: f.x - 13, y: f.y - 18, w: 26, h: 24 }, 1, f.x); if (f.ground && f.t < .8 || f.t <= 0) { st2(f, 'tired', 1.5); Snd.play('land'); } }
    else spent(f, .8, 1.4);
  },
  bellfish(f, P, dt) { // swims rings around you and lets out bubbles that wander after you
    const dx = P.x - f.x, see = Math.abs(dx) < 170 && Math.abs(P.y - f.y) < 90 && sees(f.x, f.y - 4, P.x, P.y - 8);
    if (f.st === 'idle') { const a = f.age * 1.2; drift2(f, see ? P.x + Math.cos(a) * 80 : f.home.x + Math.cos(a) * 30, see ? P.y - 34 + Math.sin(a) * 24 : f.home.y + Math.sin(a) * 8, 3, dt); f.face = see ? Math.sign(dx) || 1 : Math.sign(f.vx) || f.face; if (see && f.t <= 0) { st2(f, 'shiver', .55); Snd.play('bell'); } }
    else if (f.st === 'shiver') { f.vx *= .85; f.vy *= .85; if (f.t <= 0) { for (let i = 0; i < 3; i++) shoot('bubble', f.x + f.face * (8 + i * 6), f.y - 6 - i * 6, f.face * (46 + i * 16), i * 2.1); Snd.play('soul'); st2(f, 'tired', 1.6); } }
    else spent(f, .6, 1.2);
  },
  glassjelly(f, P, dt) { // floats over your head, then lets one long thread down to the floor and drags it along
    const dx = P.x - f.x, see = Math.abs(dx) < 150 && P.y > f.y - 10 && P.y - f.y < 140;
    if (f.st === 'idle') { drift2(f, see ? P.x : f.home.x + Math.sin(f.age * .5) * 20, (see ? Math.min(f.home.y + 20, P.y - 62) : f.home.y) + Math.sin(f.age * 1.8) * 6, 1.6, dt); if (see) f.face = Math.sign(dx) || 1; if (see && Math.abs(dx) < 26 && f.t <= 0) { st2(f, 'shiver', .55); Snd.play('charge'); } }
    else if (f.st === 'shiver') { f.vx *= .8; f.vy *= .8; if (f.t <= 0) { f.face = Math.sign(dx) || 1; st2(f, 'sting', .95); Snd.play('magic'); } }
    else if (f.st === 'sting') { f.vx = f.face * 52; f.vy = 0; reach({ x: f.x - 4, y: f.y - 2, w: 8, h: Math.min(110, (.95 - f.t) * 420) }, 1, f.x); if (f.t <= 0) st2(f, 'tired', 1.4); }
    else spent(f, .5, 1);
  },
  brineguard(f, P, dt) { // walks behind its shield, then leaps right over you and cuts at your back
    const dx = P.x - f.x, d = Math.abs(dx), see = d < 150 && Math.abs(P.y - f.y) < 40;
    if (f.st === 'idle') { if (see) { chase2(f, P, dt, d > 40 ? 30 : 0, 3); if (d < 74 && f.t <= 0 && f.ground) { f.vx = 0; st2(f, 'shiver', .5); Snd.play('warn'); } } else beat2(f, dt, 14, 3); }
    else if (f.st === 'shiver') { f.vx = 0; if (f.t <= 0) { const far = d + 30, ok = floorAhead(f, f.face, far); st2(f, 'jump', 1.2); f.vy = -330; f.y -= 1; f.ground = false; f.vx = ok ? f.face * far / .73 : 0; Snd.play('toss'); } }
    else if (f.st === 'jump') { if (f.ground && f.t < 1.1 || f.t <= 0) { f.vx = 0; f.face = Math.sign(dx) || 1; st2(f, 'raise', .3); Snd.play('land'); } }
    else if (f.st === 'raise') { f.vx = 0; if (f.t <= 0) { st2(f, 'swing', .2); f.vx = f.face * 110; Snd.play('heavy'); FX.slash(f.x + f.face * 4, f.y - 12, f.face > 0 ? .2 : Math.PI - .2, 32, 2.6, '#9fe8ff', f.face, .2); } }
    else if (f.st === 'swing') { f.vx *= .86; reach({ x: f.face > 0 ? f.x : f.x - 33, y: f.y - 26, w: 33, h: 26 }, 1, f.x); if (f.t <= 0) st2(f, 'tired', 1.1); } else spent(f, .4, .8);
  },
  hermit(f, P, dt) { // pulls its head in and rolls. Only two walls, or an edge, will stop it
    const dx = P.x - f.x;
    if (f.st === 'idle') { beat2(f, dt, 18, 3); if (Math.abs(dx) < 140 && Math.abs(P.y - f.y) < 34 && f.t <= 0 && f.ground) { st2(f, 'raise', .6); f.face = Math.sign(dx) || 1; f.vx = 0; f.n = 2; Snd.play('warn'); } }
    else if (f.st === 'raise') { f.vx = 0; if (f.t <= 0) { st2(f, 'roll', 3.4); f.v2 = 60; Snd.play('dash'); } }
    else if (f.st === 'roll') { f.v2 = Math.min(215, (f.v2 || 60) + 210 * dt); f.vx = f.face * f.v2; if (chance(.3)) FX.smoke(f.x, f.y, 1, '#8a7d6a'); if (f.ground && edge2(f, 5) || f.t <= 0) { quake(3); Snd.play('bonk'); if (--f.n > 0 && f.t > 0) { f.face *= -1; f.v2 = 120; f.vx = 0; } else { f.vx = 0; st2(f, 'stun', 1.7); } } }
    else if (f.st === 'stun') { f.vx = 0; if (f.t <= 0) st2(f, 'idle', .8); } else spent(f, .5, .9);
  },
  inkblot(f, P, dt) { // falls on you like a drop from a pen, and leaves a pool behind when it climbs
    const dx = P.x - f.x, see = Math.abs(dx) < 160 && P.y > f.y - 20 && P.y - f.y < 150;
    if (f.st === 'idle') { drift2(f, see ? P.x : f.home.x + Math.sin(f.age * .6) * 26, (see ? P.y - 78 : f.home.y) + Math.sin(f.age * 2) * 5, 3, dt); if (see) f.face = Math.sign(dx) || 1; if (see && Math.abs(dx) < 14 && f.t <= 0) { st2(f, 'shiver', .42); Snd.play('warn'); } }
    else if (f.st === 'shiver') { f.vx *= .6; f.vy = -16; if (f.t <= 0) { st2(f, 'drop', .7); Snd.play('dash'); } }
    else if (f.st === 'drop') { f.vx = 0; f.vy = 330; if (f.ground || f.t <= 0) { if (f.ground) { shoot('inkpool', f.x, f.y); FX.burst(f.x, f.y - 2, 12, ['#241b3d', '#3a2e5c', '#5c4a8a'], 120, .5); Snd.play('splash'); } f.vy = 0; st2(f, 'tired', 1.2); } }
    else { f.vx *= .9; f.vy = f.t < .5 ? -70 : 0; if (f.t <= 0) st2(f, 'idle', rnd(.5, 1)); }
  },
  scrivener(f, P, dt) { // underlines you. The thin line shows where the ink will cut
    const dx = P.x - f.x, d = Math.abs(dx), see = d < 190 && Math.abs(P.y - f.y) < 110;
    if (f.st === 'idle') { drift2(f, see ? P.x - Math.sign(dx) * 100 : f.home.x + Math.sin(f.age * .5) * 24, (see ? P.y - 26 : f.home.y) + Math.sin(f.age * 1.7) * 5, 2, dt); if (see) f.face = Math.sign(dx) || 1; if (see && f.t <= 0) { st2(f, 'aim', .5); f.ang = Math.atan2(P.y - 8 - (f.y - 14), dx); f.n = f.elite ? 3 : 2; Snd.play('magic'); } }
    else if (f.st === 'aim') { f.vx *= .85; f.vy *= .85; f.ang = Math.atan2(P.y - 8 - (f.y - 14), dx); f.face = Math.sign(dx) || 1; if (f.t <= 0) { shoot('script', P.x, P.y - (f.n % 2 ? 22 : 7), .62); Snd.play('arrow'); if (--f.n > 0) st2(f, 'aim', .5); else st2(f, 'tired', 1.6); } }
    else spent(f, .4, .9);
  },
  aureate(f, P, dt) { // stamps its pole, and lamplight strikes up through the floor, one step at a time
    const dx = P.x - f.x, d = Math.abs(dx), see = d < 170 && Math.abs(P.y - f.y) < 50;
    if (f.st === 'idle') { if (see) { chase2(f, P, dt, d > 110 ? 32 : d < 40 ? -30 : 0); if (f.t <= 0 && f.ground) { f.vx = 0; st2(f, 'raise', .55); Snd.play('warn'); } } else beat2(f, dt, 16, 4); }
    else if (f.st === 'raise') { f.vx = 0; if (f.t <= 0) { st2(f, 'thrust', .5); quake(2); Snd.play('bell'); for (let i = 0; i < 4; i++) shoot('lampray', f.x + f.face * (26 + i * 34), f.y, .3 + i * .2); } }
    else if (f.st === 'thrust') { f.vx = 0; if (f.t <= 0) st2(f, 'tired', 1.2); } else spent(f, .5, .9);
  },
  drownling(f, P, dt) { // fades out of sight, and its cold hands come back behind you
    const dx = P.x - f.x, see = Math.abs(dx) < 170 && Math.abs(P.y - f.y) < 90;
    if (f.st === 'idle') { drift2(f, f.home.x + Math.sin(f.age * .6) * 40, f.home.y + Math.sin(f.age) * 8, 2, dt); if (see) f.face = Math.sign(dx) || 1; if (see && f.t <= 0) { st2(f, 'fade', .7); Snd.play('phantom'); } }
    else if (f.st === 'fade') { f.vx *= .8; f.vy *= .8; if (f.t <= 0) { const s = -(P.face || 1), X = P.x + s * 34; if (sees(P.x, P.y - 8, X, P.y - 8)) { f.x = f.px = X; f.y = f.py = P.y - 3; } f.vx = f.vy = 0; f.face = Math.sign(P.x - f.x) || 1; FX.soul(f.x, f.y - 6, '#9fe8ff', 8); st2(f, 'shiver', .46); Snd.play('warn'); } }
    else if (f.st === 'shiver') { f.vx = f.vy = 0; if (f.t <= 0) { st2(f, 'dart', .26); f.vx = f.face * 190; Snd.play('dash'); } }
    else if (f.st === 'dart') { reach({ x: f.face > 0 ? f.x : f.x - 20, y: f.y - 14, w: 20, h: 14 }, 1, f.x); if (f.t <= 0 || f.wall) { f.vx = 0; st2(f, 'tired', 1.4); } }
    else { drift2(f, f.home.x, f.home.y, 1, dt); if (f.t <= 0) st2(f, 'idle', rnd(.8, 1.4)); }
  }
};
