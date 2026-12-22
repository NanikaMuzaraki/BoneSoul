// ---------- the hidden bosses of phase 5: the Root Mother, the Ninth Lamplighter, Provost Aurel and the Nameless ----------
// Each uses the shared arena (FLOOR, LEFT, RIGHT) and the shared shots. Every attack winds up first (warn, charge or magic sound).
import { G } from '../core/state.js';
import { rnd, clamp, chance } from '../core/util.js';
import { shoot, reach, quake } from '../systems/combat.js';
import { FX } from '../core/fx.js';
import { Snd } from '../core/audio.js';
import { FLOOR, LEFT, RIGHT } from './gravekeeper.js';
const hgo = (f, st, t) => { f.st = st; f.t = t; f.T = t; f.did = 0; };
const hchoose = (f, L) => { L = L.filter(k => k[0] !== f.last && k[1] > 0); let r = rnd(L.reduce((a, k) => a + k[1], 0)), k = L[0][0]; for (const e of L) { r -= e[1]; if (r <= 0) { k = e[0]; break; } } f.last = k; return k; };
const hcommon = (f, dt) => { // the states every hidden boss shares
  switch (f.st) {
    case 'intro': f.vx = 0; if (f.t <= 0) hgo(f, 'idle', .5); return true;
    case 'rest': f.vx *= .85; if (f.t <= 0) { f.low = 0; hgo(f, 'idle', rnd(.2, .5) * (f.mad ? .85 : 1)); } return true;
    case 'stagger': f.vx = 0; if (f.t <= 0) { f.low = 0; hgo(f, 'idle', .2); } return true;
    case 'dying': f.vx = 0; return true;
  }
  return false;
};
const hturn = (f, col) => { f.turned = true; hgo(f, 'turned', 1.8); f.vx = 0; G.shots.length = 0; if (G.co) G.co.push(['clear']); Snd.play('boss'); quake(8); FX.ring(f.x, f.y - 24, 120, col, .9, 8); };

// The Root Mother: huge, slow, rooted to one spot for long stretches. Roots come up under you, seeds rain, and at half health she blooms
export function updMother(f, P, dt) {
  f.g = 900; if (f.asleep) return; const dx = P.x - f.x, d = Math.abs(dx), two = f.hp < f.max * .5, q = two ? .82 : 1; f.x = clamp(f.x, LEFT + 10, RIGHT - 10); f.mad = two; if (hcommon(f, dt)) { if (f.st === 'intro') f.face = Math.sign(dx) || -1; return; }
  switch (f.st) {
    case 'idle': { const s = Math.sign(dx) || 1; f.face = s; f.vx += ((d > 90 ? s * 22 : 0) - f.vx) * Math.min(1, dt * 4); if (two && !f.turned) { hturn(f, '#b9e08a'); break; } if (f.t > 0) break;
      const k = hchoose(f, [['roots', 3], ['seeds', 2.4], ['lash', d < 100 ? 3.4 : .5], ['spores', 2], ['bloom', two ? 2.2 : 0]]);
      if (k === 'roots') { hgo(f, 'roots', 1.7); Snd.play('dig'); } if (k === 'seeds') { hgo(f, 'seeds', 1.9); Snd.play('magic'); } if (k === 'lash') { hgo(f, 'lash', .75 * q); Snd.play('warn'); } if (k === 'spores') { hgo(f, 'spores', .9 * q); Snd.play('charge'); } if (k === 'bloom') { hgo(f, 'bloom', 1.1); Snd.play('charge'); } break; }
    case 'roots': f.vx = 0; { const n = two ? 5 : 4, k = Math.floor((1.7 - f.t - .2) / (two ? .26 : .34)); if (k >= f.did && f.did < n) { f.did++; shoot('root', clamp(P.x + P.vx * .25, LEFT, RIGHT), .55); } } if (f.t <= 0) hgo(f, 'rest', .6 * q); break;
    case 'seeds': f.vx = 0; { const n = two ? 7 : 5, k = Math.floor((1.9 - f.t - .3) / .24); if (k >= f.did && f.did < n) { f.did++; shoot('seed', f.did % 2 ? P.x + P.vx * .3 : P.x + rnd(-120, 120), .55); } } if (f.t <= 0) hgo(f, 'rest', .6 * q); break;
    case 'lash': f.vx *= .8; if (f.t > .3) f.face = Math.sign(dx) || 1; if (f.t <= 0) { hgo(f, 'lashed', .25); Snd.play('heavy'); FX.slash(f.x + f.face * 10, f.y - 16, f.face > 0 ? .1 : Math.PI - .1, 70, 2.6, '#b9e08a', f.face, .25); } break;
    case 'lashed': reach({ x: f.face > 0 ? f.x : f.x - 74, y: f.y - 30, w: 74, h: 30 }, 1, f.x); if (f.t <= 0) { f.low = 1; hgo(f, 'rest', 1.2 * q); } break;
    case 'spores': f.vx = 0; if (f.t <= 0) { for (let i = -2; i <= 2; i++) shoot('spore', f.x, f.y - 36, i * 70 + f.face * 20, -260 - Math.abs(i) * 20); Snd.play('toss'); hgo(f, 'rest', .9 * q); } break;
    case 'bloom': f.vx = 0; if (f.t <= 0) { for (const s of [-1, 1]) { shoot('wave', f.x + s * 24, s, 150); shoot('root', f.x + s * 90, .4); } for (let i = 0; i < 8; i++) shoot('spore', f.x, f.y - 30, Math.cos(i / 8 * 6.28) * 110, -200 - Math.sin(i) * 40); quake(7); Snd.play('slam'); f.low = 1; hgo(f, 'rest', 1.3); } break;
    case 'turned': if (chance(.6)) FX.burst(f.x + rnd(-30, 30), f.y - rnd(0, 40), 1, '#b9e08a', 40, .5); if (f.t < .9 && !f.did) { f.did = 1; for (let i = 0; i < 6; i++) shoot('root', LEFT + 30 + i * ((RIGHT - LEFT - 60) / 5), .6 + i * .08); quake(9); Snd.play('boom'); } if (f.t <= 0) hgo(f, 'idle', .3); break;
  }
}

// The Ninth Lamplighter: a long pole with a lantern. Wide sweeps, thrown fire that follows the swing, and at half health it fades and comes back behind you
export function updNinth(f, P, dt) {
  f.g = 900; if (f.asleep) return; const dx = P.x - f.x, d = Math.abs(dx), two = f.hp < f.max * .5, q = two ? .85 : 1; f.x = clamp(f.x, LEFT, RIGHT); f.mad = two; if (hcommon(f, dt)) { if (f.st === 'intro') f.face = Math.sign(dx) || -1; return; }
  switch (f.st) {
    case 'idle': { const s = Math.sign(dx) || 1; f.face = s; f.vx += ((d > 64 ? s * (two ? 58 : 44) : d < 30 ? -s * 30 : 0) - f.vx) * Math.min(1, dt * 5); if (two && !f.turned) { hturn(f, '#ffd08a'); break; } if (f.t > 0) break;
      const k = hchoose(f, [['sweep', d < 110 ? 3.6 : .4], ['fire', 2.6], ['rain', 2], ['pillars', d > 80 ? 2.4 : 1], ['fade', two ? 2.6 : 0]]);
      if (k === 'sweep') { hgo(f, 'sweep', .66 * q); f.n = two ? 2 : 1; Snd.play('warn'); } if (k === 'fire') { hgo(f, 'fire', .8 * q); Snd.play('flare'); } if (k === 'rain') { hgo(f, 'rain', 1.8); Snd.play('magic'); } if (k === 'pillars') { hgo(f, 'pillars', .8 * q); Snd.play('charge'); } if (k === 'fade') { hgo(f, 'fade', .55 * q); Snd.play('phantom'); } break; }
    case 'sweep': f.vx = d > 60 && f.t > .3 ? f.face * 70 : f.vx * .85; if (f.t <= 0) { hgo(f, 'swept', .24); f.vx = f.face * 120; Snd.play('heavy'); FX.slash(f.x + f.face * 8, f.y - 26, f.face > 0 ? .1 : Math.PI - .1, 66, 2.8, '#ffd08a', f.face, .24); } break;
    case 'swept': f.vx *= .88; reach({ x: f.face > 0 ? f.x : f.x - 66, y: f.y - 40, w: 66, h: 40 }, 1, f.x); if (f.t <= 0) { if (--f.n > 0) { f.face = Math.sign(dx) || f.face; hgo(f, 'sweep', .44); } else hgo(f, 'rest', 1 * q); } break;
    case 'fire': f.vx *= .8; if (f.t > .25) f.face = Math.sign(dx) || 1; if (f.t <= 0) { shoot('fire', f.x + f.face * 20, f.face, 150); if (two) shoot('fire', f.x - f.face * 20, -f.face, 110); Snd.play('flare'); hgo(f, 'rest', .9 * q); } break;
    case 'rain': f.vx = 0; { const n = two ? 6 : 4, k = Math.floor((1.8 - f.t - .3) / .28); if (k >= f.did && f.did < n) { f.did++; const t = .9, tx = P.x + (f.did - n / 2) * 30 - f.x; shoot('flame', f.x, f.y - 50, tx / t, -(420 * t / 2) + (P.y - f.y + 40) / t); Snd.play('magic'); } } if (f.t <= 0) hgo(f, 'rest', .6 * q); break;
    case 'pillars': f.vx = 0; if (f.t <= 0) { for (let i = 0; i < 3; i++) shoot('pillar', clamp(f.x + f.face * (50 + i * 50), LEFT, RIGHT), .4 + i * .14); Snd.play('flare'); hgo(f, 'rest', 1 * q); } break;
    case 'fade': f.vx = 0; if (f.t <= 0) { const s = Math.sign(P.x - f.x) || 1; let x = P.x + s * 56; if (x < LEFT + 6 || x > RIGHT - 6) x = P.x - s * 56; FX.soul(f.x, f.y - 26, '#ffd08a', 14); f.x = f.px = clamp(x, LEFT, RIGHT); f.face = Math.sign(P.x - f.x) || 1; FX.ring(f.x, f.y - 26, 40, '#ffd08a', .35, 4); Snd.play('soul'); f.n = 1; hgo(f, 'sweep', .62 * q); f.last = 'fade'; } break;
    case 'turned': if (chance(.6)) FX.soul(f.x + rnd(-18, 18), f.y - rnd(0, 50), '#ffd08a', 1); if (f.t < .9 && !f.did) { f.did = 1; for (const s of [-1, 1]) shoot('fire', f.x + s * 20, s, 170); quake(9); Snd.play('boom'); } if (f.t <= 0) hgo(f, 'idle', .3); break;
  }
}

// Provost Aurel: gold. Lines of light fall in turn, orbs spread from his hands, and at half health he lifts the crown and the light rings out
export function updProvost(f, P, dt) {
  f.g = 900; if (f.asleep) return; const dx = P.x - f.x, d = Math.abs(dx), two = f.hp < f.max * .5, q = two ? .85 : 1; f.x = clamp(f.x, LEFT, RIGHT); f.mad = two; if (hcommon(f, dt)) { if (f.st === 'intro') f.face = Math.sign(dx) || -1; return; }
  switch (f.st) {
    case 'idle': { const s = Math.sign(dx) || 1; f.face = s; f.vx += ((d > 80 ? s * (two ? 50 : 38) : d < 36 ? -s * 34 : 0) - f.vx) * Math.min(1, dt * 5); if (two && !f.turned) { hturn(f, '#fff0a8'); break; } if (f.t > 0) break;
      const k = hchoose(f, [['rays', 3], ['orbs', 2.6], ['sweep', d < 96 ? 3.2 : .4], ['bolt', 2], ['crown', two ? 2.4 : 0]]);
      if (k === 'rays') { hgo(f, 'rays', 1.2); Snd.play('magic'); } if (k === 'orbs') { hgo(f, 'orbs', .9 * q); Snd.play('charge'); } if (k === 'sweep') { hgo(f, 'sweep', .64 * q); Snd.play('warn'); } if (k === 'bolt') { hgo(f, 'bolt', .7 * q); Snd.play('magic'); } if (k === 'crown') { hgo(f, 'crown', 1.2); Snd.play('charge'); } break; }
    case 'rays': f.vx = 0; if (!f.did) { f.did = 1; const o = chance(.5) ? 0 : 1; for (let i = o; i * 32 < RIGHT - LEFT + 32; i += 2) shoot('ray', LEFT - 16 + i * 32, .95); } if (f.t <= 0) hgo(f, 'rest', .6 * q); break;
    case 'orbs': f.vx = 0; if (f.t <= 0) { const n = two ? 10 : 7, o = f.age % 1; for (let i = 0; i < n; i++) shoot('orb', f.x, f.y - 30, o + i / n * Math.PI * 2, 95); FX.ring(f.x, f.y - 30, 40, '#fff0a8', .4, 5); Snd.play('shatter'); hgo(f, 'rest', 1 * q); } break;
    case 'sweep': f.vx = d > 56 && f.t > .3 ? f.face * 60 : f.vx * .85; if (f.t <= 0) { hgo(f, 'swept', .22); f.vx = f.face * 105; Snd.play('heavy'); FX.slash(f.x + f.face * 6, f.y - 24, f.face > 0 ? .1 : Math.PI - .1, 60, 2.6, '#fff0a8', f.face, .24); } break;
    case 'swept': f.vx *= .87; reach({ x: f.face > 0 ? f.x : f.x - 60, y: f.y - 38, w: 60, h: 38 }, 1, f.x); if (f.t <= 0) hgo(f, 'rest', 1 * q); break;
    case 'bolt': f.vx = 0; if (f.t <= 0) { shoot('pillar', clamp(P.x + P.vx * .3, LEFT, RIGHT), .5); if (two) shoot('pillar', clamp(P.x - P.vx * .3 + rnd(-60, 60), LEFT, RIGHT), .7); Snd.play('flare'); hgo(f, 'rest', .8 * q); } break;
    case 'crown': f.vx = 0; if (f.t <= 0) { for (const s of [-1, 1]) shoot('wave', f.x + s * 16, s, 160); for (let i = 0; i < 12; i++) shoot('orb', f.x, f.y - 40, i / 12 * Math.PI * 2, 120); quake(8); Snd.play('boom'); f.low = 1; hgo(f, 'rest', 1.3); } break;
    case 'turned': if (chance(.7)) FX.soul(f.x + rnd(-20, 20), f.y - rnd(0, 54), '#fff0a8', 1); if (f.t < .9 && !f.did) { f.did = 1; FX.ring(f.x, f.y - 30, 160, '#fff0a8', .9, 9); quake(9); Snd.play('boom'); } if (f.t <= 0) hgo(f, 'idle', .3); break;
  }
}

// The Nameless: it fights with everything every boss fought with, one at a time, and faster once it remembers
export function updNameless(f, P, dt) {
  f.g = 900; if (f.asleep) return; const dx = P.x - f.x, d = Math.abs(dx), two = f.hp < f.max * .5, q = two ? .8 : 1; f.x = clamp(f.x, LEFT, RIGHT); f.mad = two; if (hcommon(f, dt)) { if (f.st === 'intro') f.face = Math.sign(dx) || -1; return; }
  switch (f.st) {
    case 'idle': { const s = Math.sign(dx) || 1; f.face = s; f.vx += ((d > 60 ? s * (two ? 70 : 52) : 0) - f.vx) * Math.min(1, dt * 6); if (two && !f.turned) { hturn(f, '#d9fff0'); break; } if (f.t > 0) break;
      const k = hchoose(f, [['sweep', d < 90 ? 3.4 : .4], ['graves', 2], ['slam', 2.2], ['fan', d > 70 ? 2.4 : 1], ['roots', 1.8], ['fade', 2.2], ['rays', two ? 2 : 0]]);
      if (k === 'sweep') { hgo(f, 'sweep', .56 * q); f.n = two ? 3 : 2; Snd.play('warn'); } if (k === 'graves') { hgo(f, 'graves', 1.6); Snd.play('dig'); } if (k === 'slam') { hgo(f, 'slam', .7 * q); Snd.play('warn'); } if (k === 'fan') { hgo(f, 'fan', .75 * q); Snd.play('magic'); } if (k === 'roots') { hgo(f, 'roots', 1.4); Snd.play('dig'); } if (k === 'fade') { hgo(f, 'fade', .45 * q); Snd.play('phantom'); } if (k === 'rays') { hgo(f, 'rays', 1.2); Snd.play('magic'); } break; }
    case 'sweep': f.vx = d > 46 && f.t > .3 ? f.face * 80 : f.vx * .85; if (f.t <= 0) { hgo(f, 'swept', .2); f.vx = f.face * 130; Snd.play('heavy'); FX.slash(f.x + f.face * 6, f.y - 18, f.face > 0 ? .1 : Math.PI - .1, 50, 2.7, '#d9fff0', f.face, .22); } break;
    case 'swept': f.vx *= .88; reach({ x: f.face > 0 ? f.x : f.x - 50, y: f.y - 32, w: 50, h: 32 }, 1, f.x); if (f.t <= 0) { if (--f.n > 0) { f.face = Math.sign(dx) || f.face; hgo(f, 'sweep', .38); } else hgo(f, 'rest', .9 * q); } break;
    case 'graves': f.vx = 0; { const n = two ? 5 : 3, k = Math.floor((1.6 - f.t - .3) / (two ? .26 : .4)); if (k >= f.did && f.did < n) { f.did++; shoot('hand', P.x + P.vx * .22, two ? .6 : .72); Snd.play('bone'); } } if (f.t <= 0) hgo(f, 'rest', .5 * q); break;
    case 'slam': f.vx *= .8; if (f.t > .25) f.face = Math.sign(dx) || 1; if (f.t <= 0) { const x = f.x + f.face * 30; quake(8); Snd.play('slam'); FX.smoke(x, FLOOR, 12, '#565562'); reach({ x: x - 20, y: FLOOR - 40, w: 40, h: 40 }, 1, f.x); shoot('wave', x, 1); shoot('wave', x, -1); f.low = 1; hgo(f, 'rest', 1.1 * q); } break;
    case 'fan': f.vx *= .8; if (f.t > .22) { f.face = Math.sign(dx) || 1; f.ang = Math.atan2(P.y - 8 - (f.y - 30), dx); } if (f.t <= 0) { for (let i = -2; i <= 2; i++) shoot('sleet', f.x + f.face * 12, f.y - 30, f.ang + i * .3, 175); Snd.play('arrow'); hgo(f, 'rest', .9 * q); } break;
    case 'roots': f.vx = 0; { const n = two ? 4 : 3, k = Math.floor((1.4 - f.t - .2) / .32); if (k >= f.did && f.did < n) { f.did++; shoot('root', clamp(P.x + P.vx * .25, LEFT, RIGHT), .55); } } if (f.t <= 0) hgo(f, 'rest', .5 * q); break;
    case 'fade': f.vx = 0; if (f.t <= 0) { const s = Math.sign(P.x - f.x) || 1; let x = P.x + s * 50; if (x < LEFT + 6 || x > RIGHT - 6) x = P.x - s * 50; FX.soul(f.x, f.y - 22, '#d9fff0', 14); f.x = f.px = clamp(x, LEFT, RIGHT); f.face = Math.sign(P.x - f.x) || 1; FX.ring(f.x, f.y - 22, 40, '#d9fff0', .35, 4); Snd.play('soul'); f.n = 1; hgo(f, 'sweep', .6 * q); f.last = 'fade'; } break;
    case 'rays': f.vx = 0; if (!f.did) { f.did = 1; const o = chance(.5) ? 0 : 1; for (let i = o; i * 32 < RIGHT - LEFT + 32; i += 2) shoot('ray', LEFT - 16 + i * 32, 1); } if (f.t <= 0) hgo(f, 'rest', .6 * q); break;
    case 'turned': if (chance(.7)) FX.soul(f.x + rnd(-16, 16), f.y - rnd(0, 44), '#d9fff0', 1); if (f.t < .9 && !f.did) { f.did = 1; shoot('hand', f.x - 90, .5); shoot('hand', f.x + 90, .5); FX.ring(f.x, f.y - 24, 110, '#d9fff0', .8, 8); quake(8); Snd.play('boom'); } if (f.t <= 0) hgo(f, 'idle', .2); break;
  }
}
