// ---------- the Abbess of Names. Staff, sleet and hail, and she is never where you left her. At half health the floor freezes over ----------
import { G } from '../core/state.js';
import { rnd, clamp, chance } from '../core/util.js';
import { shoot, reach, quake } from '../systems/combat.js';
import { FX } from '../core/fx.js';
import { Snd } from '../core/audio.js';
import { FLOOR, LEFT, RIGHT } from './gravekeeper.js';
const pray = (f, st, t) => { f.st = st; f.t = t; f.T = t; f.did = 0; };
export function updAbbess(f, P, dt) {
  f.g = 900; if (f.asleep) return; const dx = P.x - f.x, d = Math.abs(dx), two = f.hp < f.max * .5, q = two ? .88 : 1; f.x = clamp(f.x, LEFT, RIGHT); f.mad = two;
  switch (f.st) {
    case 'intro': f.vx = 0; f.face = Math.sign(dx) || -1; if (f.t <= 0) pray(f, 'idle', .5); break;
    case 'idle': {
      const side = Math.sign(dx) || 1; f.face = side; f.vx += ((d > 70 ? side * (two ? 46 : 36) : d < 34 ? -side * 30 : 0) - f.vx) * Math.min(1, dt * 5);
      if (two && !f.turned) { f.turned = true; pray(f, 'turned', 1.9); f.vx = 0; G.shots.length = 0; if (G.co) G.co.push(['clear']); Snd.play('boss'); Snd.play('shatter'); quake(8); break; }
      if (f.t > 0) break; const L = [['fan', d > 70 ? 2.8 : 1.2], ['hail', 2.2], ['fade', d < 92 ? 3.4 : 2], ['kneel', 2.4], ['ring', two ? 2.6 : 1.4]].filter(k => k[0] !== f.last); let r = rnd(L.reduce((a, k) => a + k[1], 0)), k = L[0][0]; for (const e of L) { r -= e[1]; if (r <= 0) { k = e[0]; break; } } f.last = k;
      if (k === 'fan') { pray(f, 'fan', .85 * q); f.n = two ? 2 : 1; Snd.play('magic'); } if (k === 'hail') { pray(f, 'hail', two ? 2.6 : 2.1); Snd.play('magic'); } if (k === 'fade') { pray(f, 'fade', .5 * q); Snd.play('phantom'); } if (k === 'kneel') { pray(f, 'kneel', .72 * q); Snd.play('charge'); } if (k === 'ring') { pray(f, 'ring', 1); Snd.play('charge'); } break; }
    case 'sweep': f.vx = d > 58 && f.t > .3 ? f.face * 54 : f.vx * .84; if (f.t <= 0) { pray(f, 'swept', .22); f.vx = f.face * 100; Snd.play('heavy'); FX.slash(f.x + f.face * 6, f.y - 20, f.face > 0 ? .1 : Math.PI - .1, 58, 2.6, '#f4fdff', f.face, .24); } break;
    case 'swept': f.vx *= .87; reach({ x: f.face > 0 ? f.x : f.x - 58, y: f.y - 34, w: 58, h: 34 }, 1, f.x); if (f.t <= 0) pray(f, 'rest', 1.05 * q); break;
    case 'fan': f.vx *= .8; if (f.t > .22) { f.face = Math.sign(dx) || 1; f.ang = Math.atan2(P.y - 8 - (f.y - 34), dx); } if (f.t <= 0) { for (let i = -2; i <= 2; i++) shoot('sleet', f.x + f.face * 14, f.y - 34, f.ang + i * .3, 175); Snd.play('arrow'); Snd.play('clink'); if (--f.n > 0) pray(f, 'fan', .6); else pray(f, 'rest', .9 * q); } break;
    case 'hail': f.vx = 0; { const n = two ? 8 : 6, k = Math.floor((f.T - f.t - .3) / .27); if (k >= f.did && f.did < n) { const i = f.did++, s = i % 2 ? 1 : -1; shoot('page', s < 0 ? LEFT - 8 : RIGHT + 8, FLOOR - [12, 12, 52, 30, 12, 52, 30, 12][i], -s, .45); Snd.play('arrow'); } } if (f.t <= 0) pray(f, 'rest', .8 * q); break; // pages from the book, from both walls, high and low
    case 'fade': f.vx = 0; if (f.t <= 0) { const from = f.x, s = Math.sign(P.x - from) || 1; let x = P.x + s * 52; if (x < LEFT + 6 || x > RIGHT - 6) x = P.x - s * 52; FX.soul(from, f.y - 22, '#c3dfea', 14); f.x = f.px = clamp(x, LEFT, RIGHT); f.face = Math.sign(P.x - f.x) || 1; FX.ring(f.x, f.y - 24, 40, '#f4fdff', .35, 4); FX.soul(f.x, f.y - 22, '#c3dfea', 14); Snd.play('soul'); f.n = 1; pray(f, 'sweep', .66 * q); f.last = 'fade'; } break;
    case 'kneel': f.vx = 0; if (f.t <= 0) { Snd.play('shatter'); quake(4); for (const s of [-1, 1]) shoot('image', clamp(P.x + s * 62, LEFT, RIGHT), P.x, .8); if (two) shoot('image', f.x + f.face * 40, P.x, 1.35); FX.ring(f.x, f.y - 24, 60, '#f4fdff', .4, 5); f.low = 1; pray(f, 'rest', 1.7 * q); } break; // two more of her step out of the glass
    case 'ring': f.vx = 0; if (f.t <= 0) { const n = two ? 9 : 7; for (let i = 0; i < n; i++) { const a = Math.PI + (i + .5) / n * Math.PI; shoot('flake', P.x + Math.cos(a) * 84, P.y - 8 + Math.sin(a) * 84, P.x, P.y - 8, .8 + i * .05); } Snd.play('clink'); pray(f, 'rest', 1.3 * q); } break; // flakes hang around you, and then close in
    case 'turned': if (chance(.7)) FX.soul(f.x + rnd(-22, 22), f.y - rnd(0, 48), '#f4fdff', 1); if (f.t < 1 && !f.did) { f.did = 1; FX.ring(f.x, f.y - 6, 150, '#c3dfea', .9, 8); quake(9); Snd.play('boom'); Snd.play('shatter'); } if (f.t <= 0) pray(f, 'idle', .3); break;
    case 'rest': f.vx *= .85; if (f.t <= 0) { f.low = 0; pray(f, 'idle', rnd(.2, .5) * q); } break;
    case 'stagger': f.vx = 0; if (f.t <= 0) { f.low = 0; pray(f, 'idle', .2); } break;
    case 'dying': f.vx = 0; break;
  }
}
