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
      if (f.t > 0) break; const L = [['lift', d < 96 ? 3.4 : 1], ['inhale', d < 110 ? 2.6 : .5], ['stomp', 2.4], ['lob', d > 80 ? 2.6 : 1], ['crouch', d > 100 ? 2.4 : 1], ['rain', two ? 2 : 0]].filter(k => k[0] !== f.last); let r = rnd(L.reduce((a, k) => a + k[1], 0)), k = L[0][0]; for (const e of L) { r -= e[1]; if (r <= 0) { k = e[0]; break; } } f.last = k;
      if (k === 'lift') { forgeTo(f, 'lift', .74 * q); Snd.play('warn'); } if (k === 'inhale') { forgeTo(f, 'inhale', .8 * q); Snd.play('charge'); } if (k === 'stomp') { forgeTo(f, 'stomp', .7 * q); Snd.play('warn'); } if (k === 'lob') { forgeTo(f, 'lob', 1.5); Snd.play('magic'); } if (k === 'crouch') forgeTo(f, 'crouch', .55 * q); if (k === 'rain') { forgeTo(f, 'rain', 2); Snd.play('magic'); } break; }
    case 'lift': f.vx = d > 60 && f.t > .35 ? f.face * 46 : f.vx * .82; if (f.t > .28) f.face = Math.sign(dx) || 1; if (f.t <= 0) { const x = f.x + f.face * 38; quake(8); Snd.play('slam'); Snd.play('forge'); FX.burst(x, FLOOR, 16, ['#ff9f5a', '#ffe0a8', '#565562'], 170, .6); FX.smoke(x, FLOOR, 12, '#565562'); reach({ x: x - 22, y: FLOOR - 42, w: 44, h: 42 }, 1, f.x); shoot('fire', x + f.face * 10, f.face, two ? 175 : 150); if (two) shoot('fire', f.x - f.face * 20, -f.face, 150); f.low = 1; forgeTo(f, 'rest', 1.15 * q); } break;
    case 'inhale': f.vx = 0; if (f.t > .3) f.face = Math.sign(dx) || 1; if (chance(.6)) { const x = f.x + f.face * rnd(30, 90); FX.soul(x, f.y - rnd(8, 30), '#ff9f5a', 1); } if (f.t <= 0) { forgeTo(f, 'breath', .95); Snd.play('flare'); Snd.play('boom'); } break;
    case 'breath': f.vx = 0; { const n = breathLen(f); reach({ x: f.face > 0 ? f.x + 10 : f.x - 10 - n, y: f.y - 32, w: n, h: 32 }, 1, f.x); if (chance(.7)) FX.burst(f.x + f.face * (10 + rnd(0, n)), f.y - rnd(4, 26), 2, ['#ff9f5a', '#ffe0a8'], 70, .35); if (f.t > .1 && Math.floor(f.t / .2) !== f.did) { f.did = Math.floor(f.t / .2); Snd.play('flare'); quake(2); } } if (f.t <= 0) forgeTo(f, 'rest', 1.1 * q); break;
    case 'stomp': f.vx = 0; if (f.t <= 0) { quake(6); Snd.play('slam'); const n = two ? 7 : 6; for (let i = 0; i < n; i++) { shoot('pillar', f.x + f.face * (44 + i * 46), .42 + i * .13); if (two) shoot('pillar', f.x - f.face * (44 + i * 46), .42 + i * .13); } f.low = 1; forgeTo(f, 'rest', 1.5 * q); } break; // the gaps between the fires are wide enough to stand in
    case 'lob': f.vx = 0; f.face = Math.sign(dx) || 1; { const k = Math.floor((1.5 - f.t - .5) / .22), m = two ? 4 : 3; if (k >= f.did && f.did < m) { f.did++; const t = 1, tx = P.x + (f.did - (m + 1) / 2) * 42 - f.x; shoot('coal', f.x + f.face * 6, f.y - 34, tx / t, -(420 * t / 2) + (P.y - f.y + 28) / t); Snd.play('toss'); } } if (f.t <= 0) forgeTo(f, 'rest', .6 * q); break;
    case 'crouch': f.vx *= .8; if (f.t <= 0) { const T = .84; f.vy = -900 * T / 2; f.vx = (clamp(P.x + P.vx * .2, LEFT, RIGHT) - f.x) / T; forgeTo(f, 'hop', 2); f.y -= 2; f.ground = false; Snd.play('toss'); } break;
    case 'hop': if (f.ground && f.T - f.t > .1) { forgeTo(f, 'rest', 1.15 * q); f.vx = 0; f.low = 1; quake(9); Snd.play('slam'); FX.smoke(f.x, FLOOR, 18, '#756a62'); for (const s of [-1, 1]) shoot('fire', f.x + s * 18, s, 135); } break;
    case 'rain': f.vx = 0; { const k = Math.floor((2 - f.t - .3) / .22); if (k >= f.did && f.did < 7) { f.did++; shoot('cinder', f.did % 2 ? P.x + P.vx * .3 : P.x + rnd(-130, 130), .62); } } if (f.t <= 0) forgeTo(f, 'rest', .6 * q); break;
    case 'turned': if (chance(.7)) FX.burst(f.x + rnd(-18, 18), f.y - rnd(0, 46), 1, ['#ff9f5a', '#ffe0a8'], 60, .6); if (f.t < 1 && !f.did) { f.did = 1; FX.ring(f.x, f.y - 24, 110, '#ff9f5a', .8, 8); quake(9); Snd.play('boom'); } if (f.t <= 0) forgeTo(f, 'idle', .3); break;
    case 'rest': f.vx *= .85; if (f.t <= 0) { f.low = 0; forgeTo(f, 'idle', rnd(.2, .5) * q); } break;
    case 'stagger': f.vx = 0; if (f.t <= 0) { f.low = 0; forgeTo(f, 'idle', .2); } break;
    case 'dying': f.vx = 0; break;
  }
}
