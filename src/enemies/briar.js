// ---------- Old Briar, who guarded the forest until it grew over him. Charges into walls, calls roots, and later the wind ----------
import { G } from '../core/state.js';
import { rnd, clamp, chance } from '../core/util.js';
import { shoot, reach, quake } from '../systems/combat.js';
import { FX } from '../core/fx.js';
import { Snd } from '../core/audio.js';
import { FLOOR, LEFT, RIGHT } from './gravekeeper.js';
const next = (f, st, t) => { f.st = st; f.t = t; f.T = t; f.did = 0; };
export function updBriar(f, P, dt) {
  f.g = 900; if (f.asleep) return; const dx = P.x - f.x, d = Math.abs(dx), two = f.hp < f.max * .5, q = two ? .82 : 1; f.x = clamp(f.x, LEFT, RIGHT); f.mad = two;
  switch (f.st) {
    case 'intro': f.vx = 0; f.face = Math.sign(dx) || -1; if (f.t <= 0) next(f, 'idle', .5); break;
    case 'idle': {
      const side = Math.sign(dx) || 1; f.face = side; f.vx += ((d > 52 ? side * (two ? 58 : 42) : 0) - f.vx) * Math.min(1, dt * 5);
      if (two && !f.turned) { f.turned = true; next(f, 'turned', 1.6); f.vx = 0; G.shots.length = 0; if (G.co) G.co.push(['clear']); Snd.play('boss'); quake(7); break; }
      if (f.t > 0) break; const L = [['gore', d < 80 ? 4 : .3], ['lower', d > 90 ? 3.4 : 1.2], ['roots', 2.2], ['plant', 2.2], ['howl', two ? 2.4 : 0]].filter(k => k[0] !== f.last); let r = rnd(L.reduce((a, k) => a + k[1], 0)), k = L[0][0]; for (const e of L) { r -= e[1]; if (r <= 0) { k = e[0]; break; } } f.last = k;
      if (k === 'gore') { next(f, 'gore', .58 * q); f.n = two ? 2 : 1; Snd.play('warn'); } if (k === 'lower') { next(f, 'lower', .8 * q); f.n = two ? 1 : 0; Snd.play('warn'); } if (k === 'roots') { next(f, 'roots', 1.8); Snd.play('dig'); } if (k === 'plant') { next(f, 'plant', 1.3); Snd.play('magic'); } if (k === 'howl') { next(f, 'howl', .95); Snd.play('boss'); } break; }
    case 'gore': f.vx *= .85; if (f.t <= 0) { next(f, 'gored', .22); f.vx = f.face * 120; Snd.play('heavy'); FX.slash(f.x + f.face * 8, f.y - 24, f.face > 0 ? -.1 : Math.PI + .1, 50, 2.5, '#cfe0a0', -f.face, .24); } break;
    case 'gored': f.vx *= .88; if (!f.did) { f.did = 1; for (const v of two ? [70, 125, 180, 235] : [95, 160, 225]) shoot('thorn', f.x + f.face * 20, f.y - 48, f.face * v, -230); } reach({ x: f.face > 0 ? f.x + 4 : f.x - 42, y: f.y - 66, w: 38, h: 66 }, 1, f.x); if (f.t <= 0) next(f, 'rest', 1.1 * q); break; // he tosses his head: thorns fly up, and come down again
    case 'lower': f.vx *= .8; if (f.t > .3) f.face = Math.sign(dx) || 1; if (chance(.4)) FX.smoke(f.x - f.face * 12, FLOOR, 1, '#4a3229'); if (f.t <= 0) { next(f, 'charge', 3); Snd.play('dash'); } break;
    case 'charge': f.vx = f.face * (two ? 265 : 230); if (chance(.7)) FX.smoke(f.x - f.face * 10, FLOOR, 1, '#4a3229'); if (f.t <= 0 || (f.face > 0 ? f.x >= RIGHT - 2 : f.x <= LEFT + 2)) { f.vx = 0; quake(9); Snd.play('slam'); FX.burst(f.x + f.face * 18, f.y - 26, 16, ['#4a3229', '#6f4d37', '#578052'], 150, .6); for (const v of [60, 130, 200]) shoot('thorn', f.x - f.face * 10, f.y - 60, -f.face * v, -170); if (f.n > 0) { f.n--; f.face *= -1; next(f, 'lower', .55); f.t = .29; f.T = .55; f.back = 1; break; } next(f, 'rest', 1.7 * q); f.low = 1; } break; // the wall is the moment to strike
    case 'roots': f.vx = 0; { const k = Math.floor((1.8 - f.t - .35) / .17); if (k >= f.did && f.did < 6) { const i = f.did++; shoot('root', f.x + f.face * (38 + i * 40), .55); if (two) shoot('root', f.x - f.face * (38 + i * 40), .55); Snd.play('bone'); } } if (f.t <= 0) next(f, 'rest', .6 * q); break;
    case 'plant': f.vx = 0; if (f.t < .7 && !f.did) { f.did = 1; for (const o of two ? [-130, -45, 45, 130] : [-85, 0, 85]) shoot('bramble', P.x + o, .75); Snd.play('dig'); } if (f.t <= 0) next(f, 'rest', .5 * q); break; // brambles close the ground for a while
    case 'howl': f.vx = 0; f.face = Math.sign(dx) || 1; if (f.t <= 0) { shoot('gale', f.x + f.face * 20, f.face); quake(5); Snd.play('phantom'); Snd.play('magic'); next(f, 'rest', 1.1); } break; // too tall for one jump: leap over it or dash through
    case 'turned': if (chance(.5)) FX.soul(f.x + rnd(-18, 18), f.y - rnd(0, 46), '#ff9f5a', 1); if (f.t < .8 && !f.did) { f.did = 1; for (const s of [-1, 1]) shoot('root', f.x + s * 60, .5); FX.ring(f.x, f.y - 24, 90, '#b9e08a', .7, 7); quake(8); Snd.play('boom'); } if (f.t <= 0) next(f, 'idle', .2); break;
    case 'rest': f.vx *= .85; if (f.t <= 0) { f.low = 0; next(f, 'idle', rnd(.15, .5) * q); } break;
    case 'stagger': f.vx = 0; if (f.t <= 0) { f.low = 0; next(f, 'idle', .2); } break;
    case 'dying': f.vx = 0; break;
  }
}
