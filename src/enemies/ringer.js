// ---------- the Drowned Bellringer. Swings, tolls and throws his anchor. At half health he lets the sea in (see "tide" in world/props.js) ----------
import { G } from '../core/state.js';
import { rnd, clamp, chance } from '../core/util.js';
import { shoot, reach, quake } from '../systems/combat.js';
import { FX } from '../core/fx.js';
import { Snd } from '../core/audio.js';
import { FLOOR, LEFT, RIGHT } from './gravekeeper.js';
const turnTo = (f, st, t) => { f.st = st; f.t = t; f.T = t; f.did = 0; };
export function updRinger(f, P, dt) {
  f.g = 900; if (f.asleep) return; const dx = P.x - f.x, d = Math.abs(dx), two = f.hp < f.max * .5, q = two ? .88 : 1; f.x = clamp(f.x, LEFT, RIGHT); f.mad = two;
  switch (f.st) {
    case 'intro': f.vx = 0; f.face = Math.sign(dx) || -1; if (f.t <= 0) turnTo(f, 'idle', .5); break;
    case 'idle': {
      const side = Math.sign(dx) || 1; f.face = side; f.vx += ((d > 56 ? side * (two ? 48 : 38) : 0) - f.vx) * Math.min(1, dt * 5);
      if (two && !f.turned) { f.turned = true; turnTo(f, 'turned', 2); f.vx = 0; G.shots.length = 0; if (G.co) G.co.push(['clear']); Snd.play('boss'); Snd.play('toll'); quake(8); break; }
      if (f.t > 0) break; const L = [['swing', d < 85 ? 4 : .3], ['toll', 2.4], ['crouch', d > 90 ? 2.6 : 1.4], ['haul', d > 80 ? 2.8 : .8], ['drip', two ? 1.4 : 1.8]].filter(k => k[0] !== f.last); let r = rnd(L.reduce((a, k) => a + k[1], 0)), k = L[0][0]; for (const e of L) { r -= e[1]; if (r <= 0) { k = e[0]; break; } } f.last = k;
      if (k === 'swing') { turnTo(f, 'swing', .66 * q); f.n = two ? 2 : 1; Snd.play('warn'); } if (k === 'toll') { turnTo(f, 'toll', 1 * q); Snd.play('warn'); } if (k === 'crouch') turnTo(f, 'crouch', .55 * q); if (k === 'haul') { turnTo(f, 'haul', .7 * q); Snd.play('charge'); } if (k === 'drip') { turnTo(f, 'drip', 2); Snd.play('magic'); } break; }
    case 'swing': f.vx = d > 54 && f.t > .35 ? f.face * 50 : f.vx * .85; if (f.t <= 0) { turnTo(f, 'swung', .22); f.vx = f.face * 90; Snd.play('heavy'); FX.slash(f.x + f.face * 6, f.y - 20, f.face > 0 ? .1 : Math.PI - .1, 54, 2.6, '#91cde2', f.face, .24); } break;
    case 'swung': f.vx *= .88; reach({ x: f.face > 0 ? f.x : f.x - 54, y: f.y - 34, w: 54, h: 34 }, 1, f.x); if (f.t <= 0) { if (--f.n > 0) { f.face = Math.sign(dx) || f.face; turnTo(f, 'swing', .46); } else turnTo(f, 'rest', 1.1 * q); } break;
    case 'toll': f.vx = 0; if (f.t <= 0) { Snd.play('toll'); quake(6); FX.ring(f.x, f.y - 26, 80, '#91cde2', .6, 6); const n = two ? 9 : 7; for (let i = 0; i < n; i++) { const a = Math.PI + (i + .5) / n * Math.PI; shoot('note', f.x, f.y - 26, Math.cos(a) * 92, Math.sin(a) * 92); } for (const s of [-1, 1]) shoot('wave', f.x + s * 20, s, 135); turnTo(f, 'rest', 1.2 * q); f.low = 1; } break;
    case 'crouch': f.vx *= .8; if (f.t <= 0) { const T = .82; f.vy = -900 * T / 2; f.vx = (clamp(P.x + P.vx * .2, LEFT, RIGHT) - f.x) / T; turnTo(f, 'hop', 2); f.y -= 2; f.ground = false; Snd.play('toss'); } break;
    case 'hop': if (f.ground && f.T - f.t > .1) { turnTo(f, 'rest', 1.1 * q); f.vx = 0; f.low = 1; quake(9); Snd.play('slam'); FX.smoke(f.x, FLOOR, 18, '#5398c1'); for (const s of [-1, 1]) shoot('wave', f.x + s * 16, s, 140); } break;
    case 'haul': f.vx *= .8; if (f.t > .25) f.face = Math.sign(dx) || 1; if (f.t <= 0) { shoot('anchor', f.x + f.face * 18, f.face); Snd.play('heavy'); turnTo(f, 'hauling', 2.1); } break; // out low, and back again
    case 'hauling': f.vx = 0; if (f.t <= 0) turnTo(f, 'rest', .5 * q); break;
    case 'drip': f.vx = 0; { const n = two ? 7 : 6, k = Math.floor((2 - f.t - .3) / .24); if (k >= f.did && f.did < n) { f.did++; shoot('drop', f.did % 2 ? P.x + P.vx * .3 : P.x + rnd(-130, 130), .6); } } if (f.t <= 0) turnTo(f, 'rest', .6 * q); break;
    case 'turned': if (chance(.6)) FX.soul(f.x + rnd(-20, 20), f.y - rnd(0, 46), '#91cde2', 1); if (f.t < 1 && !f.did) { f.did = 1; FX.ring(f.x, f.y - 24, 110, '#91cde2', .8, 8); quake(9); Snd.play('boom'); } if (f.t <= 0) turnTo(f, 'idle', .3); break;
    case 'rest': f.vx *= .85; if (f.t <= 0) { f.low = 0; turnTo(f, 'idle', rnd(.2, .5) * q); } break;
    case 'stagger': f.vx = 0; if (f.t <= 0) { f.low = 0; turnTo(f, 'idle', .2); } break;
    case 'dying': f.vx = 0; break;
  }
}
