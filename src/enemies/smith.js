// ---------- Orrun, the Last Smith. Hammer, breath, and fire that walks through the floor. At half health the roof comes down as well ----------
import { G } from '../core/state.js';
import { rnd, clamp, chance } from '../core/util.js';
import { shoot, reach, quake } from '../systems/combat.js';
import { FX } from '../core/fx.js';
import { Snd } from '../core/audio.js';
import { FLOOR, LEFT, RIGHT } from './gravekeeper.js';
const forgeTo = (f, st, t) => { f.st = st; f.t = t; f.T = t; f.did = 0; };
export const breathLen = f => Math.min(100, (f.T - f.t) * 330); // how far the flame has come. The picture uses it too
export function updSmith(f, P, dt) {
  f.g = 900; if (f.asleep) return; const dx = P.x - f.x, d = Math.abs(dx), two = f.hp < f.max * .5, q = two ? .86 : 1; f.x = clamp(f.x, LEFT, RIGHT); f.mad = two;
  switch (f.st) {
    case 'intro': f.vx = 0; f.face = Math.sign(dx) || -1; if (f.t <= 0) forgeTo(f, 'idle', .5); break;
    case 'idle': {
      const side = Math.sign(dx) || 1; f.face = side; f.vx += ((d > 58 ? side * (two ? 50 : 40) : 0) - f.vx) * Math.min(1, dt * 5);
      if (two && !f.turned) { f.turned = true; forgeTo(f, 'turned', 1.9); f.vx = 0; G.shots.length = 0; if (G.co) G.co.push(['clear']); Snd.play('boss'); Snd.play('flare'); quake(8); break; }
      if (f.t > 0) break; const L = [['lift', d < 96 ? 3.4 : 1], ['inhale', d < 110 ? 2.6 : .5], ['stomp', 2.4], ['lob', d > 80 ? 2.6 : 1], ['beat', d < 130 ? 2.8 : 1.6], ['heat', two ? 2.8 : 1.6]].filter(k => k[0] !== f.last); let r = rnd(L.reduce((a, k) => a + k[1], 0)), k = L[0][0]; for (const e of L) { r -= e[1]; if (r <= 0) { k = e[0]; break; } } f.last = k;
      if (k === 'lift') { forgeTo(f, 'lift', .74 * q); Snd.play('warn'); } if (k === 'inhale') { forgeTo(f, 'inhale', .8 * q); Snd.play('charge'); } if (k === 'stomp') { forgeTo(f, 'stomp', .7 * q); Snd.play('warn'); } if (k === 'lob') { forgeTo(f, 'lob', 1.5); Snd.play('magic'); } if (k === 'beat') { forgeTo(f, 'beat', .6 * q); f.n = 3; Snd.play('warn'); } if (k === 'heat') { forgeTo(f, 'heat', two ? 3 : 1.7); Snd.play('magic'); } break; }
    case 'lift': f.vx = d > 60 && f.t > .35 ? f.face * 46 : f.vx * .82; if (f.t > .28) f.face = Math.sign(dx) || 1; if (f.t <= 0) { const x = f.x + f.face * 38; quake(8); Snd.play('slam'); Snd.play('forge'); FX.burst(x, FLOOR, 16, ['#ff9f5a', '#ffe0a8', '#565562'], 170, .6); FX.smoke(x, FLOOR, 12, '#565562'); reach({ x: x - 22, y: FLOOR - 42, w: 44, h: 42 }, 1, f.x); shoot('ingot', x + f.face * 10, f.face * (two ? 300 : 250)); if (two) shoot('ingot', f.x - f.face * 20, -f.face * 250); f.low = 1; forgeTo(f, 'rest', 1.15 * q); } break;
    case 'inhale': f.vx = 0; if (f.t > .3) f.face = Math.sign(dx) || 1; if (chance(.6)) { const x = f.x + f.face * rnd(30, 90); FX.soul(x, f.y - rnd(8, 30), '#ff9f5a', 1); } if (f.t <= 0) { forgeTo(f, 'breath', .95); Snd.play('flare'); Snd.play('boom'); } break;
    case 'breath': f.vx = 0; { const n = breathLen(f); reach({ x: f.face > 0 ? f.x + 10 : f.x - 10 - n, y: f.y - 32, w: n, h: 32 }, 1, f.x); if (chance(.7)) FX.burst(f.x + f.face * (10 + rnd(0, n)), f.y - rnd(4, 26), 2, ['#ff9f5a', '#ffe0a8'], 70, .35); if (f.t > .1 && Math.floor(f.t / .2) !== f.did) { f.did = Math.floor(f.t / .2); Snd.play('flare'); quake(2); } } if (f.t <= 0) forgeTo(f, 'rest', 1.1 * q); break;
    case 'stomp': f.vx = 0; if (f.t <= 0) { quake(6); Snd.play('slam'); const n = two ? 7 : 6; for (let i = 0; i < n; i++) { shoot('pillar', f.x + f.face * (44 + i * 46), .42 + i * .13); if (two) shoot('pillar', f.x - f.face * (44 + i * 46), .42 + i * .13); } f.low = 1; forgeTo(f, 'rest', 1.5 * q); } break; // the gaps between the fires are wide enough to stand in
    case 'lob': f.vx = 0; f.face = Math.sign(dx) || 1; { const k = Math.floor((1.5 - f.t - .5) / .22), m = two ? 4 : 3; if (k >= f.did && f.did < m) { f.did++; const t = 1, tx = P.x + (f.did - (m + 1) / 2) * 42 - f.x; shoot('coal', f.x + f.face * 6, f.y - 34, tx / t, -(420 * t / 2) + (P.y - f.y + 28) / t); Snd.play('toss'); } } if (f.t <= 0) forgeTo(f, 'rest', .6 * q); break;
    case 'beat': f.vx = f.t > .16 ? f.face * 74 : 0; if (f.t > .2) f.face = Math.sign(dx) || 1; if (f.t <= 0) { const x = f.x + f.face * 36; f.n--; quake(5); Snd.play('forge'); FX.burst(x, FLOOR, 10, ['#ff9f5a', '#ffe0a8'], 130, .4); reach({ x: x - 20, y: FLOOR - 38, w: 40, h: 38 }, 1, f.x); if (f.n > 0) forgeTo(f, 'beat', .44); else { for (let i = 0; i < (two ? 7 : 5); i++) shoot('slagbit', x, FLOOR - 8, f.face * (40 + i * 38), -300 + i * 22); f.low = 1; forgeTo(f, 'rest', 1.3 * q); } } break; // one, two, and the third throws sparks
    case 'heat': f.vx = 0; { const n = two ? 2 : 1, k = Math.floor((f.T - f.t - .1) / 1.3); if (k >= f.did && f.did < n) { const o = (f.did + (f.age | 0)) % 2; f.did++; for (let i = o; i < 8; i += 2) shoot('plate', LEFT + 34 + i * 68, 1.05); Snd.play('flare'); } } if (f.t <= 0) forgeTo(f, 'rest', .8 * q); break; // every other plate of the floor glows, and then burns
    case 'turned': if (chance(.7)) FX.burst(f.x + rnd(-18, 18), f.y - rnd(0, 46), 1, ['#ff9f5a', '#ffe0a8'], 60, .6); if (f.t < 1 && !f.did) { f.did = 1; FX.ring(f.x, f.y - 24, 110, '#ff9f5a', .8, 8); quake(9); Snd.play('boom'); } if (f.t <= 0) forgeTo(f, 'idle', .3); break;
    case 'rest': f.vx *= .85; if (f.t <= 0) { f.low = 0; forgeTo(f, 'idle', rnd(.2, .5) * q); } break;
    case 'stagger': f.vx = 0; if (f.t <= 0) { f.low = 0; forgeTo(f, 'idle', .2); } break;
    case 'dying': f.vx = 0; break;
  }
}
