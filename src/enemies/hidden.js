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

// The Root Mother: huge and slow. A low lash and a high one, pods that burst, whips from the ceiling, and a breath that drags you to her mouth
export function updMother(f, P, dt) {
  f.g = 900; if (f.asleep) return; const dx = P.x - f.x, d = Math.abs(dx), two = f.hp < f.max * .5, q = two ? .82 : 1; f.x = clamp(f.x, LEFT + 10, RIGHT - 10); f.mad = two; if (hcommon(f, dt)) { if (f.st === 'intro') f.face = Math.sign(dx) || -1; return; }
  switch (f.st) {
    case 'idle': { const s = Math.sign(dx) || 1; f.face = s; f.vx += ((d > 90 ? s * 22 : 0) - f.vx) * Math.min(1, dt * 4); if (two && !f.turned) { hturn(f, '#b9e08a'); break; } if (f.t > 0) break;
      const k = hchoose(f, [['lash', d < 130 ? 3.4 : .6], ['pods', 2.6], ['vines', 2.4], ['gulp', d > 60 ? 2.4 : 1.4], ['bloom', two ? 2.6 : 0]]);
      if (k === 'lash') { hgo(f, 'lash', .75 * q); f.n = 0; Snd.play('warn'); } if (k === 'pods') { hgo(f, 'pods', .9 * q); Snd.play('charge'); } if (k === 'vines') { hgo(f, 'vines', 1.9); Snd.play('dig'); } if (k === 'gulp') { hgo(f, 'gulp', 1.9); shoot('pull', f.x, 1.9); Snd.play('breath'); } if (k === 'bloom') { hgo(f, 'bloom', 3); Snd.play('charge'); } break; }
    case 'lash': f.vx *= .8; if (f.t > .3) f.face = Math.sign(dx) || 1; if (f.t <= 0) { hgo(f, 'lashed', .25); Snd.play('heavy'); FX.slash(f.x + f.face * 14, f.n ? f.y - 48 : f.y - 8, f.face > 0 ? 0 : Math.PI, 104, f.n ? .9 : .5, '#b9e08a', f.face, .25); } break;
    case 'lashed': reach({ x: f.face > 0 ? f.x : f.x - 108, y: f.n ? f.y - 72 : f.y - 13, w: 108, h: f.n ? 48 : 13 }, 1, f.x); if (f.t <= 0) { if (!f.n) { f.n = 1; hgo(f, 'lash', .46); } else { f.low = 1; hgo(f, 'rest', 1.2 * q); } } break; // the first goes along the ground, the second over your head
    case 'pods': f.vx = 0; if (f.t <= 0) { for (const o of two ? [-100, -34, 34, 100] : [-64, 0, 64]) shoot('pod', f.x, f.y - 40, clamp((P.x + o - f.x) / 1.05, -330, 330), -290); Snd.play('toss'); hgo(f, 'rest', 1 * q); } break;
    case 'vines': f.vx = 0; { const n = two ? 11 : 9, k = Math.floor((1.9 - f.t - .2) / .13); if (!f.did) f.gap = 2 + (f.age * 7 | 0) % (n - 4); if (k >= f.did && f.did < n) { const i = f.did++; if (i !== f.gap && i !== f.gap + 1) shoot('vine', LEFT + 20 + i * ((RIGHT - LEFT - 40) / (n - 1)), .8); } } if (f.t <= 0) hgo(f, 'rest', .9 * q); break; // from one wall to the other, with one place left open
    case 'gulp': f.vx = 0; if (chance(.6)) FX.soul(f.x + f.face * rnd(40, 150), f.y - rnd(4, 40), '#b9e08a', 1); if (f.t <= 0) { hgo(f, 'bite', .25); Snd.play('bonk'); Snd.play('heavy'); quake(5); } break;
    case 'bite': reach({ x: f.x - 46, y: f.y - 44, w: 92, h: 44 }, 1, f.x); if (f.t <= 0) { f.low = 1; hgo(f, 'rest', 1.4 * q); } break;
    case 'bloom': f.vx = 0; { const k = Math.floor((3 - f.t - .5) / .11); if (k >= f.did && f.did < 20) { const i = f.did++; for (const o of [0, Math.PI]) shoot('petal', f.x, f.y - 40, i * .43 + o, 78); if (i % 5 === 0) Snd.play('soul'); } } if (f.t <= 0) { f.low = 1; hgo(f, 'rest', 1.4); } break;
    case 'turned': if (chance(.6)) FX.burst(f.x + rnd(-30, 30), f.y - rnd(0, 40), 1, '#b9e08a', 40, .5); if (f.t < .9 && !f.did) { f.did = 1; for (const s of [-1, 1]) shoot('vine', f.x + s * 80, .6); quake(9); Snd.play('boom'); } if (f.t <= 0) hgo(f, 'idle', .3); break;
  }
}

// The Ninth Lamplighter: a spinning pole, a dash that leaves the floor alight, lamps that burn along a line, and moths that love you
export function updNinth(f, P, dt) {
  f.g = 900; if (f.asleep) return; const dx = P.x - f.x, d = Math.abs(dx), two = f.hp < f.max * .5, q = two ? .85 : 1; f.x = clamp(f.x, LEFT, RIGHT); f.mad = two; if (hcommon(f, dt)) { if (f.st === 'intro') f.face = Math.sign(dx) || -1; return; }
  switch (f.st) {
    case 'idle': { const s = Math.sign(dx) || 1; f.face = s; f.vx += ((d > 64 ? s * (two ? 58 : 44) : d < 30 ? -s * 30 : 0) - f.vx) * Math.min(1, dt * 5); if (two && !f.turned) { hturn(f, '#ffd08a'); break; } if (f.t > 0) break;
      const k = hchoose(f, [['twirl', d < 130 ? 3.4 : 1], ['streak', d > 70 ? 2.8 : 1.4], ['lamps', 2.6], ['moths', 2], ['snuff', two ? 2.8 : 0]]);
      if (k === 'twirl') { hgo(f, 'twirl', .6 * q); Snd.play('warn'); } if (k === 'streak') { hgo(f, 'streak', .6 * q); f.n = two ? 2 : 1; Snd.play('flare'); } if (k === 'lamps') { hgo(f, 'lamps', 1.1); Snd.play('magic'); } if (k === 'moths') { hgo(f, 'moths', .9 * q); Snd.play('charge'); } if (k === 'snuff') { hgo(f, 'snuff', .6); Snd.play('phantom'); } break; }
    case 'twirl': f.vx = 0; if (f.t > .25) f.face = Math.sign(dx) || 1; if (f.t <= 0) { hgo(f, 'spin', two ? 1.9 : 1.5); Snd.play('dash'); } break;
    case 'spin': f.vx = f.face * (two ? 128 : 108); reach({ x: f.x - 42, y: f.y - 62, w: 84, h: 56 }, 1, f.x); if (Math.floor((f.T - f.t) / .2) > f.did) { f.did++; Snd.play('swing'); } if (f.t <= 0 || f.x <= LEFT + 1 && f.face < 0 || f.x >= RIGHT - 1 && f.face > 0) { f.vx = 0; f.low = 1; hgo(f, 'rest', 1.5 * q); } break; // the pole turns like a wheel. Roll or dash through, then strike
    case 'streak': f.vx = 0; if (f.t > .2) f.face = Math.sign(dx) || 1; if (f.t <= 0) { hgo(f, 'streaked', .75); Snd.play('dash'); } break;
    case 'streaked': f.vx = f.face * 370; reach({ x: f.x - 12, y: f.y - 40, w: 24, h: 40 }, 1, f.x); if (Math.floor((.75 - f.t) / .075) > f.did) { f.did++; shoot('burn', f.x, .25); } if (f.t <= 0 || f.x <= LEFT + 1 && f.face < 0 || f.x >= RIGHT - 1 && f.face > 0) { f.vx = 0; if (--f.n > 0) { f.face *= -1; hgo(f, 'streak', .5); f.t = .19; } else hgo(f, 'rest', 1.2 * q); } break;
    case 'lamps': f.vx = 0; if (f.t < .8 && !f.did) { f.did = 1; const o = (f.age | 0) % 2; for (let i = 0; i < (two ? 4 : 3); i++) shoot('lamp', P.x + [-70, 10, 80, -10][i], FLOOR - [34, 10, 56, 90][i], .85 + i * .22, (i + o) % 2); } if (f.t <= 0) hgo(f, 'rest', 1 * q); break;
    case 'moths': f.vx = 0; if (f.t <= 0) { for (let i = 0; i < (two ? 5 : 3); i++) shoot('fmoth', f.x + f.face * 14, f.y - 46, (i - 1) * 40, i); Snd.play('soul'); hgo(f, 'rest', 1 * q); } break;
    case 'snuff': f.vx = 0; if (f.t <= 0) { FX.soul(f.x, f.y - 26, '#ffd08a', 14); hgo(f, 'snuffed', 2.3); const o = (f.age | 0) % 2; for (let i = 0; i < 6; i++) { const j = o ? 5 - i : i; shoot('lamp', LEFT + 45 + j * 91, FLOOR - 40, .7 + i * .24, 1); } } break; // he goes out, and the lamps light one after another. He comes back at the last
    case 'snuffed': f.vx = 0; if (f.t <= .5 && !f.did) { f.did = 1; f.x = f.px = clamp(P.x < 320 ? RIGHT - 60 : LEFT + 60, LEFT, RIGHT); f.face = Math.sign(P.x - f.x) || 1; FX.ring(f.x, f.y - 26, 40, '#ffd08a', .4, 4); Snd.play('magic'); } if (f.t <= 0) hgo(f, 'rest', 1.1); break;
    case 'turned': if (chance(.6)) FX.soul(f.x + rnd(-18, 18), f.y - rnd(0, 50), '#ffd08a', 1); if (f.t < .9 && !f.did) { f.did = 1; quake(9); Snd.play('boom'); } if (f.t <= 0) hgo(f, 'idle', .3); break;
  }
}

// Provost Aurel: a judge. He reads a sentence and carries it out in the same order, throws coins, turns lights around himself, and lets the gavel fall
export function updProvost(f, P, dt) {
  f.g = 900; if (f.asleep) return; const dx = P.x - f.x, d = Math.abs(dx), two = f.hp < f.max * .5, q = two ? .85 : 1; f.x = clamp(f.x, LEFT, RIGHT); f.mad = two; if (hcommon(f, dt)) { if (f.st === 'intro') f.face = Math.sign(dx) || -1; return; }
  switch (f.st) {
    case 'idle': { const s = Math.sign(dx) || 1; f.face = s; f.vx += ((d > 80 ? s * (two ? 50 : 38) : d < 36 ? -s * 34 : 0) - f.vx) * Math.min(1, dt * 5); if (two && !f.turned) { hturn(f, '#fff0a8'); break; } if (f.t > 0) break;
      const k = hchoose(f, [['decree', 2.8], ['coins', 2.4], ['orbit', d < 100 ? 3.2 : 1.4], ['gavel', 2.4], ['gates', two ? 2.6 : 0]]), n = two ? 4 : 3;
      if (k === 'decree') { hgo(f, 'decree', n * 1.15 + .6); f.n = Math.floor(rnd(1, 15)); if (f.n === 15 || !(f.n & 7)) f.n = 5; Snd.play('toll'); } if (k === 'coins') { hgo(f, 'coins', 1.3); Snd.play('magic'); } if (k === 'orbit') { hgo(f, 'orbit', 1.5); Snd.play('charge'); for (let i = 0; i < 6; i++) shoot('guardorb', f.x, f.y - 26, i, 1.5 + i * .22); } if (k === 'gavel') { hgo(f, 'gavel', 2.2); Snd.play('warn'); } if (k === 'gates') { hgo(f, 'gates', 1); Snd.play('charge'); } break; }
    case 'decree': { f.vx = 0; const n = two ? 4 : 3, k = Math.floor((f.T - f.t) / .5); if (k > f.did && f.did < n) { const i = f.did++; shoot('row', f.n >> i & 1, .35, n * .5 + i * .15); Snd.play(f.n >> i & 1 ? 'chime' : 'bonk'); } if (f.t <= 0) hgo(f, 'rest', 1 * q); break; } // each line is shown, low or high. Then they fall in the same order
    case 'coins': f.vx = 0; { const n = two ? 9 : 6, k = Math.floor((1.3 - f.t - .35) / .1); if (k >= f.did && f.did < n) { const i = f.did++; shoot('coin', f.x + f.face * 10, f.y - 44, f.face * (50 + i * 24), -190 - (i % 3) * 40); Snd.play('clink'); } } if (f.t <= 0) hgo(f, 'rest', 1 * q); break;
    case 'orbit': f.vx = 0; if (f.t <= 0) hgo(f, 'rest', 1.8 * q); break; // the lights circle him, then come for you one by one
    case 'gavel': f.vx = 0; { const n = two ? 4 : 3, k = Math.floor((2.2 - f.t - .2) / .48); if (k >= f.did && f.did < n) { f.did++; shoot('gavel', P.x + P.vx * .3, .75); Snd.play('warn'); } } if (f.t <= 0) hgo(f, 'rest', 1 * q); break;
    case 'gates': f.vx = 0; if (f.t <= 0) { shoot('gate', LEFT - 10, 1); shoot('gate', RIGHT + 10, -1); quake(6); Snd.play('gate'); f.low = 1; hgo(f, 'rest', 1.8); } break; // two walls of light close from both ends
    case 'turned': if (chance(.7)) FX.soul(f.x + rnd(-20, 20), f.y - rnd(0, 54), '#fff0a8', 1); if (f.t < .9 && !f.did) { f.did = 1; FX.ring(f.x, f.y - 30, 160, '#fff0a8', .9, 9); quake(9); Snd.play('boom'); } if (f.t <= 0) hgo(f, 'idle', .3); break;
  }
}

// The Nameless fights like you do: it tumbles through you, throws bones, falls like a stone, lets its soul burst, and walks again where you have walked
export function updNameless(f, P, dt) {
  f.g = 900; if (f.asleep) return; const dx = P.x - f.x, d = Math.abs(dx), two = f.hp < f.max * .5, q = two ? .8 : 1; f.x = clamp(f.x, LEFT, RIGHT); f.mad = two;
  const T = f.trail || (f.trail = []); f.trailT = (f.trailT || 0) - dt; if (f.trailT <= 0) { f.trailT = .09; T.push([P.x, P.y]); if (T.length > 26) T.shift(); }
  if (hcommon(f, dt)) { if (f.st === 'intro') f.face = Math.sign(dx) || -1; return; }
  switch (f.st) {
    case 'idle': { const s = Math.sign(dx) || 1; f.face = s; f.vx += ((d > 60 ? s * (two ? 78 : 58) : 0) - f.vx) * Math.min(1, dt * 6); if (two && !f.turned) { hturn(f, '#d9fff0'); break; } if (f.t > 0) break;
      const k = hchoose(f, [['tumble', 3], ['sling', d > 70 ? 2.8 : 1.2], ['up', 2.4], ['swell', d < 90 ? 3 : 1], ['echo', two ? 3.4 : 2.4]]);
      if (k === 'tumble') { hgo(f, 'tumble', .42 * q); f.n = two ? 4 : 3; Snd.play('warn'); } if (k === 'sling') { hgo(f, 'sling', 1.2); Snd.play('swing'); } if (k === 'up') { hgo(f, 'crouch', .4 * q); Snd.play('warn'); } if (k === 'swell') { hgo(f, 'swell', .85 * q); Snd.play('charge'); } if (k === 'echo') { hgo(f, 'echo', 1); Snd.play('phantom'); } break; }
    case 'tumble': f.vx = 0; f.face = Math.sign(dx) || f.face; if (f.t <= 0) { hgo(f, 'dashcut', .3); Snd.play('dash'); } break;
    case 'dashcut': f.vx = f.face * 400; FX.soul(f.x, f.y - 12, '#d9fff0', 1); reach({ x: f.x - 14, y: f.y - 26, w: 28, h: 26 }, 1, f.x); if (f.t <= 0) { f.vx = 0; if (--f.n > 0) hgo(f, 'tumble', .32); else hgo(f, 'rest', 1.2 * q); } break;
    case 'sling': f.vx *= .8; f.face = Math.sign(dx) || 1; { const n = two ? 5 : 3, k = Math.floor((1.2 - f.t - .3) / (two ? .16 : .26)); if (k >= f.did && f.did < n) { f.did++; const a = Math.atan2(P.y - 9 - (f.y - 24), dx); shoot('oldbone', f.x + f.face * 10, f.y - 24, Math.cos(a) * 240, Math.sin(a) * 240); Snd.play('toss'); } } if (f.t <= 0) hgo(f, 'rest', .8 * q); break;
    case 'crouch': f.vx = 0; if (f.t <= 0) { hgo(f, 'up', .8); f.vy = -640; f.y -= 2; f.ground = false; Snd.play('leap'); } break;
    case 'up': f.vx = clamp((P.x - f.x) * 7, -330, 330); if (f.vy > -60) { f.g = 0; f.vy = 0; } if (f.t <= .14) f.vx = 0; if (f.t <= 0) { hgo(f, 'plunge', 1); f.vx = 0; Snd.play('dash'); } break; // it hangs above you for a moment
    case 'plunge': f.vx = 0; f.vy = 620; reach({ x: f.x - 13, y: f.y - 28, w: 26, h: 30 }, 1, f.x); if (f.ground || f.t <= 0) { f.vy = 0; quake(8); Snd.play('slam'); FX.ring(f.x, f.y - 4, 50, '#d9fff0', .35, 6); reach({ x: f.x - 42, y: f.y - 20, w: 84, h: 20 }, 1, f.x); if (two && f.n !== -9) { f.n = -9; hgo(f, 'crouch', .22); } else { f.n = 0; f.low = 1; hgo(f, 'rest', 1.3 * q); } } break;
    case 'swell': f.vx = Math.sign(dx) * 34; if (chance(.7)) { const a = rnd(0, 6.28); FX.soul(f.x + Math.cos(a) * 66, f.y - 18 + Math.sin(a) * 50, '#83dccb', 1); } if (f.t <= 0) { f.vx = 0; reach({ x: f.x - 66, y: f.y - 70, w: 132, h: 78 }, 1, f.x); FX.ring(f.x, f.y - 18, 68, '#5fe3d0', .4, 8); FX.ring(f.x, f.y - 18, 46, '#d9fff0', .3, 5); Snd.play('boom'); quake(7); f.low = 1; hgo(f, 'rest', 1.4 * q); } break;
    case 'echo': f.vx = 0; if (f.t < .8 && !f.did) { f.did = 1; T.slice(two ? -26 : -16).forEach(([x, y], i) => shoot('shade', x, y, .8 + i * .09)); } if (f.t <= 0) hgo(f, 'rest', .7 * q); break; // your own footsteps, a moment later
    case 'turned': if (chance(.7)) FX.soul(f.x + rnd(-16, 16), f.y - rnd(0, 44), '#d9fff0', 1); if (f.t < .9 && !f.did) { f.did = 1; FX.ring(f.x, f.y - 24, 110, '#d9fff0', .8, 8); quake(8); Snd.play('boom'); } if (f.t <= 0) hgo(f, 'idle', .2); break;
  }
}
