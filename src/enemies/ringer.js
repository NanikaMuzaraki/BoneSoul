// ---------- the Drowned Bellringer. Swings, tolls and throws his anchor. At half health he lets the sea in (see "tide" in world/props.js) ----------
import { G } from '../core/state.js';
import { rnd, clamp, chance } from '../core/util.js';
import { shoot, reach, quake } from '../systems/combat.js';
import { FX } from '../core/fx.js';
import { Snd } from '../core/audio.js';
import { FLOOR, LEFT, RIGHT } from './gravekeeper.js';
const turnTo = (f, st, t) => { f.st = st; f.t = t; f.T = t; f.did = 0; };
export const whirlAt = f => { const s = Math.max(0, f.T - f.t), a = s * (s < .55 ? 6 : 7.5) + 1.6, r = 22 + Math.min(1, s / 2.2) * 74; return [f.x + Math.cos(a) * r * f.face, f.y - 30 + Math.sin(a) * Math.min(24, r * .45)]; }; // where the anchor is on its chain. The picture uses it too
export function updRinger(f, P, dt) {
  f.g = 900; if (f.asleep) return; const dx = P.x - f.x, d = Math.abs(dx), two = f.hp < f.max * .5, q = two ? .88 : 1; f.x = clamp(f.x, LEFT, RIGHT); f.mad = two;
  switch (f.st) {
    case 'intro': f.vx = 0; f.face = Math.sign(dx) || -1; if (f.t <= 0) turnTo(f, 'idle', .5); break;
    case 'idle': {
      const side = Math.sign(dx) || 1; f.face = side; f.vx += ((d > 56 ? side * (two ? 48 : 38) : 0) - f.vx) * Math.min(1, dt * 5);
      if (two && !f.turned) { f.turned = true; turnTo(f, 'turned', 2); f.vx = 0; G.shots.length = 0; if (G.co) G.co.push(['clear']); Snd.play('boss'); Snd.play('toll'); quake(8); break; }
      if (f.t > 0) break; const L = [['whirl', d < 110 ? 4 : .8], ['toll', 2.4], ['climb', 2.4], ['haul', d > 80 ? 2.8 : .8], ['drip', 2]].filter(k => k[0] !== f.last); let r = rnd(L.reduce((a, k) => a + k[1], 0)), k = L[0][0]; for (const e of L) { r -= e[1]; if (r <= 0) { k = e[0]; break; } } f.last = k;
      if (k === 'whirl') { turnTo(f, 'whirl', 2.7); Snd.play('charge'); } if (k === 'toll') { turnTo(f, 'toll', 1 * q); Snd.play('warn'); } if (k === 'climb') { turnTo(f, 'climb', .8); f.n = two ? 2 : 1; Snd.play('clink'); } if (k === 'haul') { turnTo(f, 'haul', .7 * q); Snd.play('charge'); } if (k === 'drip') { turnTo(f, 'drip', 2); Snd.play('magic'); } break; }
    case 'whirl': { f.vx = f.T - f.t > .7 ? Math.sign(dx) * 26 : 0; const b = whirlAt(f); if (f.T - f.t > .55) reach({ x: b[0] - 9, y: b[1] - 8, w: 18, h: 16 }, 1, f.x); if (Math.floor((f.T - f.t) / .42) > f.did) { f.did++; Snd.play('swing'); } if (f.t <= 0) turnTo(f, 'rest', 1.3 * q); break; } // the anchor goes round him, wider and wider. Close to him it passes overhead
    case 'climb': f.g = 0; f.vx = 0; f.vy = f.T - f.t > .25 ? (FLOOR - 96 - f.y) * 7 : 0; if (f.t <= 0) { f.x0 = f.x; f.x1 = clamp(P.x + (Math.sign(dx) || 1) * 120, LEFT, RIGHT); if (Math.abs(f.x1 - f.x0) < 150) f.x1 = clamp(f.x0 + (f.x0 < 320 ? 220 : -220), LEFT, RIGHT); f.face = Math.sign(f.x1 - f.x0) || 1; turnTo(f, 'pend', 1.25); Snd.play('toss'); } break; // up the bell rope
    case 'pend': { f.g = 0; const u = clamp(1 - f.t / f.T, 0, 1), X = f.x0 + (f.x1 - f.x0) * (.5 - Math.cos(u * Math.PI) / 2), w = Math.cos(u * Math.PI); f.vx = clamp((X - f.x) / dt, -700, 700); f.vy = clamp((FLOOR - 4 - 92 * w * w - f.y) / dt, -700, 700); if (f.t <= 0 || !Number.isFinite(f.x0)) { f.vx = 0; if (--f.n > 0) { f.x0 = f.x; f.x1 = clamp(f.x + (f.x > P.x ? -1 : 1) * 260, LEFT, RIGHT); f.face = Math.sign(f.x1 - f.x0) || 1; turnTo(f, 'pend', 1.15); Snd.play('toss'); } else { f.g = 900; f.vy = 0; turnTo(f, 'drop', 1.5); } } break; } // and across the whole hall. Under him is the middle; the ends are safe
    case 'drop': if (f.ground || f.t <= 0) { quake(6); Snd.play('land'); f.low = 1; turnTo(f, 'rest', 1.3 * q); } break;
    case 'drip': f.vx = 0; { const n = two ? 4 : 3, k = Math.floor((2 - f.t - .3) / .42); if (k >= f.did && f.did < n) { f.did++; shoot('knell', P.x + P.vx * .2, .85); Snd.play('clink'); } } if (f.t <= 0) turnTo(f, 'rest', .8 * q); break; // bells fall where you stood
    case 'toll': f.vx = 0; if (f.t <= 0) { Snd.play('toll'); quake(6); FX.ring(f.x, f.y - 26, 80, '#91cde2', .6, 6); const n = two ? 9 : 7; for (let i = 0; i < n; i++) { const a = Math.PI + (i + .5) / n * Math.PI; shoot('note', f.x, f.y - 26, Math.cos(a) * 92, Math.sin(a) * 92); } turnTo(f, 'rest', 1.2 * q); f.low = 1; } break;
    case 'haul': f.vx *= .8; if (f.t > .25) f.face = Math.sign(dx) || 1; if (f.t <= 0) { shoot('anchor', f.x + f.face * 18, f.face); Snd.play('heavy'); turnTo(f, 'hauling', 2.1); } break; // out low, and back again
    case 'hauling': f.vx = 0; if (f.t <= 0) turnTo(f, 'rest', .5 * q); break;
    case 'turned': if (chance(.6)) FX.soul(f.x + rnd(-20, 20), f.y - rnd(0, 46), '#91cde2', 1); if (f.t < 1 && !f.did) { f.did = 1; FX.ring(f.x, f.y - 24, 110, '#91cde2', .8, 8); quake(9); Snd.play('boom'); } if (f.t <= 0) turnTo(f, 'idle', .3); break;
    case 'rest': f.vx *= .85; if (f.t <= 0) { f.low = 0; turnTo(f, 'idle', rnd(.2, .5) * q); } break;
    case 'stagger': f.vx = 0; if (f.t <= 0) { f.low = 0; turnTo(f, 'idle', .2); } break;
    case 'dying': f.vx = 0; break;
  }
}
