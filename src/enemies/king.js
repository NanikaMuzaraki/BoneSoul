// ---------- King Oswin. Gold light burns the living and violet light burns souls. At half health he starts to change worlds himself ----------
import { G } from '../core/state.js';
import { rnd, clamp, chance } from '../core/util.js';
import { shoot, reach, quake } from '../systems/combat.js';
import { FX } from '../core/fx.js';
import { Snd } from '../core/audio.js';
import { FLOOR, LEFT, RIGHT } from './gravekeeper.js';
const reign = (f, st, t) => { f.st = st; f.t = t; f.T = t; f.did = 0; };
const cross2 = f => { f.realm = f.realm ? 0 : 1; FX.ring(f.x, f.y - 26, 56, f.realm ? '#c08bff' : '#f0c457', .45, 6); FX.soul(f.x, f.y - 26, f.realm ? '#c08bff' : '#f0c457', 16); Snd.play(f.realm ? 'shiftOut' : 'shiftIn'); };
export function updKing(f, P, dt) {
  f.g = 900; if (f.asleep) return; const dx = P.x - f.x, d = Math.abs(dx), two = f.hp < f.max * .5, q = two ? .88 : 1; f.x = clamp(f.x, LEFT, RIGHT); f.mad = two;
  switch (f.st) {
    case 'intro': f.vx = 0; f.face = Math.sign(dx) || -1; if (f.t <= 0) reign(f, 'idle', .6); break;
    case 'idle': {
      const side = Math.sign(dx) || 1; f.face = side; f.vx += ((d > 62 ? side * (two ? 52 : 40) : 0) - f.vx) * Math.min(1, dt * 5);
      if (two && !f.turned) { f.turned = true; reign(f, 'turned', 2); f.vx = 0; G.shots.length = 0; if (G.co) G.co.push(['clear']); Snd.play('boss'); Snd.play('toll'); quake(8); break; }
      if (f.t > 0) break; const L = [['sweep', d < 96 ? 3.4 : .3], ['lunge', d > 80 ? 2.8 : .8], ['rays', 2.4], ['tides', 2.2], ['halo', two ? 2.4 : 1.2]].filter(k => k[0] !== f.last); let r = rnd(L.reduce((a, k) => a + k[1], 0)), k = L[0][0]; for (const e of L) { r -= e[1]; if (r <= 0) { k = e[0]; break; } } f.last = k;
      if (k === 'sweep') { reign(f, 'sweep', .64 * q); f.n = two ? 2 : 1; Snd.play('warn'); } if (k === 'lunge') { reign(f, 'lunge', .66 * q); Snd.play('warn'); } if (k === 'rays') { reign(f, 'rays', two ? 2.5 : 1.5); Snd.play('toll'); } if (k === 'tides') { reign(f, 'tides', .8 * q); Snd.play('charge'); } if (k === 'halo') { reign(f, 'halo', .95); Snd.play('magic'); } break; }
    case 'sweep': f.vx = d > 58 && f.t > .3 ? f.face * 56 : f.vx * .84; if (f.t <= 0) { reign(f, 'swept', .22); f.vx = f.face * 110; Snd.play('heavy'); FX.slash(f.x + f.face * 6, f.y - 20, f.face > 0 ? .1 : Math.PI - .1, 58, 2.7, '#fff0a8', f.face, .24); } break;
    case 'swept': f.vx *= .87; if (!f.did) { f.did = 1; const o = (f.age | 0) % 2; for (let i = 0; i < f.n + 1; i++) shoot('cut', f.x + f.face * 4, f.y, f.face, (i + o) % 2, i * .5); } if (f.t <= 0) reign(f, 'rest', (1 + f.n * .5) * q); break;
    case 'lunge': f.vx *= .8; if (f.t > .2) f.face = Math.sign(dx) || 1; if (f.t <= 0) { reign(f, 'thrust', .42); Snd.play('dash'); Snd.play('heavy'); } break;
    case 'thrust': f.vx = f.face * 330; if (chance(.6)) FX.smoke(f.x - f.face * 8, FLOOR, 1, '#8f6a2c'); reach({ x: f.face > 0 ? f.x : f.x - 44, y: f.y - 24, w: 44, h: 14 }, 1, f.x); if (f.t <= 0 || f.wall || f.x <= LEFT + 1 && f.face < 0 || f.x >= RIGHT - 1 && f.face > 0) { f.vx = 0; f.low = 1; reign(f, 'rest', 1.25 * q); } break;
    case 'rays': f.vx = 0; { const n = two ? 2 : 1, k = Math.floor((f.T - f.t - .15) / 1.05); if (k >= f.did && f.did < n) { const o = (f.did + (f.age | 0)) % 2; f.did++; for (let i = 0; i < 20; i++) shoot('ray', LEFT - 16 + i * 32, .95, (i + o) % 2); Snd.play('magic'); } } if (f.t <= 0) reign(f, 'rest', .8 * q); break;
    case 'tides': f.vx = 0; if (f.t <= 0) { quake(7); Snd.play('slam'); FX.burst(f.x + f.face * 14, FLOOR, 16, ['#f0c457', '#c08bff'], 150, .5); const o = (f.age | 0) % 2; for (const s of [-1, 1]) { shoot('tidal', f.x + s * 16, s, 165, o, 0); shoot('tidal', f.x + s * 16, s, 165, o ^ 1, .55); } f.low = 1; reign(f, 'rest', 1.7 * q); } break;
    case 'halo': f.vx = 0; if (f.t <= 0) { const n = two ? 16 : 12, o = f.age % 1 * .5; for (let i = 0; i < n; i++) shoot('orb', f.x, f.y - 28, o + i / n * Math.PI * 2, 105, i % 2); FX.ring(f.x, f.y - 28, 50, '#fff0a8', .4, 5); Snd.play('flare'); quake(4); reign(f, 'rest', 1.1 * q); } break;
    case 'turned': if (chance(.7)) FX.soul(f.x + rnd(-24, 24), f.y - rnd(0, 50), chance(.5) ? '#f0c457' : '#c08bff', 1); if (f.t < 1 && !f.did) { f.did = 1; f.realm = 0; cross2(f); quake(9); Snd.play('boom'); } if (f.t <= 0) reign(f, 'idle', .5); break;
    case 'rest': f.vx *= .85; if (f.t <= 0) { f.low = 0; if (two && f.turned) { f.turn = (f.turn || 0) + 1; if (f.turn >= 2) { f.turn = 0; cross2(f); } } reign(f, 'idle', rnd(.25, .5) * q); } break;
    case 'stagger': f.vx = 0; if (f.t <= 0) { f.low = 0; reign(f, 'idle', .2); } break;
    case 'dying': f.vx = 0; f.realm = undefined; break;
  }
}
