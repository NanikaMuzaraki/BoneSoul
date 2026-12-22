// ---------- how every enemy goes. Drawing only: by now it is already gone from the fight, and everyone in a party sees it on their own screen ----------
// A picture is taken of the enemy as it stood. That picture then moves (MOVES), and at the end it breaks into pieces that fall and roll, or crumbles away (ENDS).
// DEATHS has one line for each enemy: how it moves, how it ends, and what it is made of. A new enemy needs a line here
import { G } from '../core/state.js';
import { mkCanvas } from '../core/paint.js';
import { clamp, rnd, irnd, chance } from '../core/util.js';
import { FX } from '../core/fx.js';
import { Snd } from '../core/audio.js';
import { groundBelow } from '../world/tiles.js';
import { drawFoe } from './art.js';
const MAT = { // colours of the dust and splinters, the sound of it hitting the floor, and the light that leaves it
  bone: [['#cdb98f', '#a89470', '#e6d7b0'], 'bone', '#83dccb'], iron: [['#8b98a8', '#5a6675', '#c4d0dc'], 'clink', '#91cde2'], gold: [['#f0c457', '#b07c2a', '#fff0a8'], 'clink', '#ffe28a'], brass: [['#c99a4a', '#8a5f2a', '#ffd98a'], 'clink', '#ffd08a'],
  wood: [['#7d5734', '#5a3d24', '#b08655'], 'block', '#83dccb'], glass: [['#c3dfea', '#f4fdff', '#7da4bd'], 'shatter', '#d9f6ff'], spore: [['#d8a8e0', '#b878b8', '#ffe0f4'], '', '#e8b8f0'], leaf: [['#4f8a48', '#2f6236', '#a8dc6a'], '', '#a8dc6a'], dust: [['#a89c90', '#7a6f68', '#d8cec0'], '', '#d9fff0'],
  ink: [['#2a2038', '#443058', '#17101f'], '', '#c8a0f0'], stone: [['#6f6d80', '#4c4a5c', '#a5a3b2'], 'block', '#d8f08a'], ember: [['#ff9a52', '#ffd08a', '#5a3a30'], 'block', '#ff9a52'], ash: [['#57505a', '#3a343c', '#ff9a52'], '', '#ff9a52'], mud: [['#4a4a2c', '#6a6a3c', '#2e3020'], '', '#c4e080'], wax: [['#f0e4c8', '#cdb98f', '#ffd98a'], '', '#ffd98a'],
  paper: [['#efe4c6', '#cdbb9b', '#fffbea'], '', '#c8a0f0'], cloth: [['#6a5a80', '#4a3e5c', '#9a88b0'], '', '#d8a8ff'], wind: [['#b8d8f0', '#e8f8ff', '#88a8c8'], '', '#e8f8ff'], soul: [['#83dccb', '#d9fff0', '#3fa9a6'], '', '#83dccb'], other: [['#c08bff', '#e8d0ff', '#7a4ab8'], '', '#c08bff'], deep: [['#7098e8', '#c8dcff', '#3a5498'], '', '#a8c8ff'], shell: [['#d89a78', '#a86848', '#ffe0c0'], 'block', '#ffc8a0']
};
export const DEATHS = {
  crawler: ['jolt', 'apart', 'bone'], wisp: ['rise', 'gone', 'soul'], archer: ['jolt', 'limbs', 'bone'], guard: ['buckle', 'limbs', 'iron'],
  sporeling: ['swell', 'pop', 'spore'], snapper: ['wilt', 'crumble', 'leaf'], moth: ['flutter', 'crumble', 'dust'], mossback: ['flip', 'crumble', 'stone'],
  jelly: ['drop', 'shards', 'glass'], crab: ['flip', 'apart', 'wood'], eel: ['bellyup', 'slices', 'bone'], hound: ['skid', 'crumble', 'ash'], kiln: ['topple', 'apart', 'ember'], fuse: ['swell', 'pop', 'ember'],
  acolyte: ['tremble', 'shards', 'glass'], owl: ['drop', 'shards', 'glass'], mimic: ['swell', 'apart', 'wood'], chorister: ['rise', 'gone', 'other'], censer: ['drop', 'apart', 'ember'], warden: ['buckle', 'halves', 'gold'],
  warder: ['buckle', 'limbs', 'bone'], linkboy: ['topple', 'crumble', 'ember'], cantor: ['crumple', 'crumble', 'cloth'], bellwraith: ['drop', 'apart', 'brass'], cogwheel: ['coin', 'crumble', 'iron'], tinker: ['crash', 'apart', 'brass'],
  vaultkeeper: ['topple', 'apart', 'iron'], pickwight: ['jolt', 'limbs', 'bone'], dockhand: ['topple', 'limbs', 'bone'], bargeman: ['topple', 'apart', 'iron'], slagling: ['drop', 'pop', 'ember'], cinderhulk: ['buckle', 'apart', 'ember'],
  kite: ['flutter', 'slices', 'bone'], gustwarden: ['crumple', 'crumble', 'wind'], skater: ['slip', 'limbs', 'bone'], bogmaw: ['sink', 'gone', 'mud'],
  wickling: ['wilt', 'crumble', 'wax'], burrower: ['flip', 'crumble', 'mud'], bellfish: ['bellyup', 'apart', 'brass'], glassjelly: ['tremble', 'shards', 'glass'], brineguard: ['buckle', 'limbs', 'iron'], hermit: ['flip', 'apart', 'shell'],
  inkblot: ['swell', 'pop', 'ink'], scrivener: ['crumple', 'pages', 'paper'], aureate: ['buckle', 'limbs', 'gold'], drownling: ['rise', 'gone', 'deep']
};
const SW = 176, SH = 144, OX = 88, OY = 118, soft = k => k * k * (3 - 2 * k), out = k => 1 - (1 - k) * (1 - k);
const dying = []; let D_last = [], D_lastRoom = null, D_lastT = 0;
const floorAt = (x, y) => { const g = groundBelow(x, y - 4); return g > y - 4 ? g : Infinity; };
const splinters = (d, n, sp = 90, y = 0) => { const M = MAT[d.m]; FX.burst(d.x + d.ox, d.y + d.oy - d.h / 2 + y, n, M[0], sp, .6); };
const knock = d => { const s = MAT[d.m][1]; if (s) Snd.play(s); };
const lights = (d, n) => FX.soul(d.x + d.ox, d.y + d.oy - d.h / 2, MAT[d.m][2], n);
function begin(f) {
  const D = DEATHS[f.k] || ['topple', 'crumble', 'bone'], big = (f.elite ? 1.25 : 1), cv = mkCanvas(SW, SH), c = cv.getContext('2d', { willReadFrequently: true }); c.imageSmoothingEnabled = false; c.save(); c.translate(OX - Math.round(f.x), OY - Math.round(f.y)); // drawn where it really is, so that its light shines there too
  drawFoe(c, { ...f, flash: 0, st: 'dead', rise: 0, dead: false, vx: 0, vy: 0, _an: null }, f.x, f.y, f.age); c.restore(); let im = null, x0 = SW, y0 = SH, x1 = 0, y1 = 0; const px = [];
  im = c.getImageData(0, 0, SW, SH); for (let y = 0; y < SH; y++) for (let x = 0; x < SW; x++) if (im.data[(y * SW + x) * 4 + 3] > 40) { px.push(y * SW + x); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  if (!px.length) return null; const dir = Math.abs(f.vx || 0) > 50 ? Math.sign(f.vx) : Math.sign(f.x - G.P.x) || 1;
  return { f, cv, im, px, x0, y0, x1, y1, move: D[0], end: D[1], m: D[2], big, x: f.x, y: f.y, h: Math.min(y1 - y0 + 1, OY - y0 + 1), w: x1 - x0 + 1, dir, s: 0, ox: 0, oy: 0, rot: 0, sx: 1, sy: 1, a: 1, pv: 'mid', vx: 0, vy: 0, floor: floorAt(f.x, f.y), pcs: null, seed: rnd(9) };
}
// the picture moves. Each returns true when it is time to end
const fall = (d, dt, g = 700) => { d.vy = Math.min(420, d.vy + g * dt); d.oy += d.vy * dt; d.ox += d.vx * dt; if (d.vy > 0 && d.y + d.oy >= d.floor) { d.oy = d.floor - d.y; return true; } return d.s > 1.6; };
const MOVES = {
  jolt(d) { const k = Math.min(1, d.s / .13); d.rot = d.dir * .3 * out(k); d.ox = d.dir * 5 * k; d.oy = -4 * Math.sin(k * Math.PI * .7); return k >= 1; }, // knocked clean off its feet
  buckle(d) { const k = Math.min(1, d.s / .42); d.pv = 'foot'; d.ox = Math.sin(d.s * 60) * (1 - k); d.sy = 1 - .3 * soft(k); d.sx = 1 + .08 * k; d.rot = d.dir * .12 * soft(k); if (!d.n && k > .5) { d.n = 1; knock(d); FX.smoke(d.x, d.y, 4); } return k >= 1; }, // the knees go first
  swell(d) { const k = Math.min(1, d.s / .36); d.sx = d.sy = 1 + .38 * k * k; d.ox = Math.sin(d.s * 75) * 1.6 * k; return k >= 1; },
  tremble(d) { const k = Math.min(1, d.s / .4); d.ox = Math.sin(d.s * 90) * 1.5 * k; if (chance(.3)) splinters(d, 1, 40); return k >= 1; }, // cracks run through it
  wilt(d, dt) { const k = Math.min(1, d.s / .65); d.pv = 'foot'; d.sy = 1 - .74 * soft(k); d.sx = 1 + .3 * soft(k); d.rot = d.dir * .3 * Math.sin(k * Math.PI); if (chance(dt * 22)) FX.smoke(d.x, d.y - d.h * d.sy, 1, '#5a5560'); return k >= 1; },
  topple(d) { // over it goes, all of it at once, round the edge of its own foot
    const T = .3 + Math.min(.3, d.h / 110), k = Math.min(1, d.s / T); d.pv = 'edge'; d.rot = d.dir * (k < .3 ? -.1 * Math.sin(k / .3 * Math.PI) : 1.5 * ((k - .3) / .7) ** 2.2);
    if (k >= 1 && !d.n) { d.n = 1; knock(d); Snd.play('land'); const X = d.x + d.dir * (d.w / 2 + d.h / 2); FX.smoke(X, d.y, 5 + d.h / 6 | 0); FX.burst(X, d.y - 2, 6, MAT[d.m][0], 70, .4); if (d.h > 28) G.shake = Math.max(G.shake || 0, 2); } if (d.n) { const b = d.s - T; d.rot = d.dir * (1.5 - .13 * Math.abs(Math.sin(Math.min(1, b / .22) * Math.PI))); } return d.s > T + .34; },
  flip(d) { // onto its back, legs in the air, and they kick for a while
    const T = .38, k = Math.min(1, d.s / T); d.pv = 'body'; d.clip = true; d.rot = d.dir * Math.PI * soft(k); d.oy = -Math.sin(k * Math.PI) * 16; if (k >= 1) { if (!d.n) { d.n = 1; knock(d); Snd.play('land'); FX.smoke(d.x, d.y, 6); } const b = d.s - T, q = Math.max(0, 1 - b / .55); d.rot = Math.PI * d.dir + Math.sin(b * 34) * .13 * q; d.oy = -Math.abs(Math.sin(b * 17)) * 2 * q; } return d.s > T + .6; },
  flutter(d, dt) { const y = d.y + d.oy; d.rot = Math.sin(d.s * 7 + d.seed) * .7; d.ox += Math.cos(d.s * 7 + d.seed) * 46 * dt; d.oy += (26 + Math.min(40, d.s * 60)) * dt; d.sx = .7 + Math.abs(Math.sin(d.s * 9)) * .3; if (chance(dt * 16)) splinters(d, 1, 20); if (y >= d.floor) { d.oy = d.floor - d.y; return true; } return d.s > 1.5; }, // down like a leaf
  crash(d, dt) { if (!d.n) { d.n = 1; d.vy = -130; d.vx = d.dir * 50; } d.rot += d.dir * 13 * dt; if (chance(dt * 40)) FX.smoke(d.x + d.ox, d.y + d.oy - d.h / 2, 1, '#57505a'); if (chance(dt * 24)) splinters(d, 1, 60); const e = fall(d, dt, 420); if (e) { FX.ring(d.x + d.ox, d.y + d.oy - 5, 24, '#ffb27a', .3, 4); FX.smoke(d.x + d.ox, d.y + d.oy, 9, '#57505a'); Snd.play('block'); } return e; }, // spinning, smoking, and then the floor
  drop(d, dt) { if (!d.n) { d.n = 1; d.vy = -60; } d.rot = clamp(d.rot + d.dir * 1.6 * dt, -.6, .6); return fall(d, dt, 900); }, // whatever held it up lets go
  bellyup(d, dt) { const k = Math.min(1, d.s / .5); d.rot = d.dir * Math.PI * soft(k); d.oy += (k < 1 ? -14 : 60) * dt; d.ox += Math.sin(d.s * 5) * 10 * dt; if (d.y + d.oy > d.floor) d.oy = d.floor - d.y; return d.s > .8; },
  rise(d, dt) { const k = Math.min(1, d.s / .85); d.sy = 1 + .7 * k * k; d.sx = 1 - .55 * k; d.oy = -20 * k * k; d.ox = Math.sin(d.s * 9) * 2.5 * k; d.a = .95 - .35 * k; crumble(d, k, true); if (chance(dt * 34)) lights(d, 1); return k >= 1; }, // free at D_last
  crumple(d, dt) { const k = Math.min(1, d.s / .6); d.pv = 'foot'; if (d.f.fly) { d.vy = Math.min(200, d.vy + 420 * dt); d.oy = Math.min(d.floor === Infinity ? 40 : d.floor - d.y, d.oy + d.vy * dt); } d.sy = 1 - .78 * soft(k); d.sx = 1 + .28 * Math.sin(k * Math.PI) + .15 * k; d.ox = Math.sin(d.s * 8) * 1.5 * (1 - k); if (chance(dt * 18)) splinters(d, 1, 34); return k >= 1; }, // there was only cloth
  coin(d, dt) { const k = Math.min(1, d.s / .95); d.ox += d.dir * 40 * (1 - k) * dt; d.pv = 'foot'; const w = Math.sin(d.s * d.s * 34); d.rot = w * .5 * (1 - k); d.sy = 1 - .72 * k * k; d.sx = 1 + .1 * k; const q = w > 0; if (q !== d.q) { d.q = q; if (chance(.6)) Snd.play('clink'); } return k >= 1; }, // like a coin that has been spun
  slip(d, dt) { const k = Math.min(1, d.s / .5); d.ox += d.dir * 95 * (1 - k * .6) * dt; d.oy = -Math.sin(k * Math.PI) * 13; d.rot = -d.dir * 1.5 * out(k); if (d.oy > -3 && chance(.5)) FX.burst(d.x + d.ox, d.y - 1, 1, ['#d9f6ff', '#a9c8de'], 50, .3); return k >= 1; }, // both feet, one D_last time
  skid(d, dt) { const k = Math.min(1, d.s / .6); d.pv = 'foot'; d.ox += d.dir * 110 * (1 - k) * dt; d.sy = 1 - .42 * soft(Math.min(1, k * 1.8)); d.sx = 1 + .1 * k; d.rot = d.dir * .16 * Math.sin(Math.min(1, k * 1.5) * Math.PI); if (chance(dt * 40 * (1 - k))) FX.smoke(d.x + d.ox, d.y, 1, '#57505a'); if (chance(dt * 18)) splinters(d, 1, 30); return k >= 1; }, // the legs fold while it is still running
  sink(d, dt) { const k = Math.min(1, d.s / .85); d.pv = 'foot'; d.clip = true; d.oy = (d.h + 4) * k * k; d.rot = Math.sin(d.s * 14) * .1; if (chance(dt * 26)) FX.burst(d.x + rnd(-d.w / 2, d.w / 2), d.y - 2, 1, MAT[d.m][0], 45, .5); return k >= 1; }
};
// pieces: which part of the picture each dot belongs to
const CUTS = {
  limbs: d => { const H = d.f.h * d.big, side = Math.max(6, d.f.w * d.big * .55); return (x, y) => { const v = (OY - y) / H, u = x - OX; return u < -side ? 1 : u > side ? 2 : v > .62 ? 0 : v > .32 ? 3 : u < 0 ? 4 : 5; }; }, // head, whatever each hand held, chest, legs
  halves: d => (x, y) => x < OX + (y - OY + d.f.h / 2) * .25 ? 0 : 1, slices: d => { const n = clamp(Math.round(d.w / 5), 4, 9); return x => Math.min(n - 1, Math.floor((x - d.x0) / d.w * n)); },
  near: n => d => { const S = Array.from({ length: n }, () => { const p = d.px[irnd(0, d.px.length - 1)]; return [p % SW, Math.floor(p / SW)]; }); return (x, y) => { let b = 0, B = 1e9; for (let i = 0; i < n; i++) { const q = (S[i][0] - x) ** 2 + (S[i][1] - y) ** 2; if (q < B) { B = q; b = i; } } return b; }; }
};
CUTS.apart = CUTS.near(7); CUTS.shards = CUTS.near(13);
function cut(d, how, sp, up) { // breaks the picture up where it is now, turned as it is now
  const pick = CUTS[how](d), P = [], px = pivot(d), co = Math.cos(d.rot), si = Math.sin(d.rot);
  for (const p of d.px) { const x = p % SW, y = Math.floor(p / SW), k = pick(x, y), q = P[k] || (P[k] = { px: [], x0: SW, y0: SH, x1: 0, y1: 0 }); q.px.push(p); q.x0 = Math.min(q.x0, x); q.x1 = Math.max(q.x1, x); q.y0 = Math.min(q.y0, y); q.y1 = Math.max(q.y1, y); }
  const mx = d.x + d.ox, my = d.y + d.oy - d.h / 2;
  d.pcs = P.filter(Boolean).map(q => {
    const w = q.x1 - q.x0 + 1, h = q.y1 - q.y0 + 1, cv = mkCanvas(w, h), g = cv.getContext('2d'), im = g.createImageData(w, h); q.px.forEach(p => { const x = p % SW - q.x0, y = Math.floor(p / SW) - q.y0; for (let i = 0; i < 4; i++) im.data[(y * w + x) * 4 + i] = d.im.data[p * 4 + i]; }); g.putImageData(im, 0, 0);
    const X = ((q.x0 + q.x1 + 1) / 2 - OX - px[0]) * d.sx, Y = ((q.y0 + q.y1 + 1) / 2 - OY - px[1]) * d.sy, x = d.x + d.ox + px[0] + X * co - Y * si, y = d.y + d.oy + px[1] + X * si + Y * co, a = Math.atan2(y - my, x - mx), v = sp * rnd(.5, 1.1);
    return { cv, g, dots: q.px.map(p => [p % SW - q.x0, Math.floor(p / SW) - q.y0]).sort(() => Math.random() - .5), done: 0, x, y, vx: Math.cos(a) * v + d.dir * sp * .35, vy: Math.sin(a) * v * .7 - up * rnd(.6, 1.1), a: d.rot, va: rnd(-7, 7) * (w * h > 160 ? .5 : 1), hit: 0 };
  });
}
const ENDS = {
  limbs: d => { cut(d, 'limbs', 46, 90); splinters(d, 6); lights(d, 4); return 1.05; }, halves: d => { cut(d, 'halves', 60, 70); FX.burst(d.x, d.y - d.h / 2, 12, ['#ffe28a', '#fff0a8'], 110, .6); FX.burst(d.x, d.y - d.h / 2, 12, ['#c08bff', '#e8d0ff'], 110, .6); FX.ring(d.x, d.y - d.h / 2, 34, '#c08bff', .4, 4); return 1.2; },
  slices: d => { cut(d, 'slices', 40, 70); lights(d, 5); return 1; }, apart: d => { cut(d, 'apart', 74, 110); splinters(d, 12, 110); knock(d); lights(d, 4); return 1.05; },
  shards: d => { cut(d, 'shards', 100, 90); splinters(d, 16, 140); FX.ring(d.x + d.ox, d.y + d.oy - d.h / 2, 24, '#f4fdff', .25, 3); Snd.play('shatter'); lights(d, 5); return .9; },
  pop: d => { splinters(d, 30, 150); FX.ring(d.x + d.ox, d.y + d.oy - d.h / 2, 28, MAT[d.m][2], .35, 5); FX.smoke(d.x + d.ox, d.y + d.oy - d.h / 2, 12, MAT[d.m][0][1]); Snd.play(d.m === 'ember' ? 'boom' : 'dig'); lights(d, 6); return 0; },
  pages: d => { for (let i = 0; i < 9; i++) d.leaves = (d.leaves || []).concat({ x: d.x + rnd(-8, 8), y: d.y + d.oy - rnd(4, 14), v: rnd(50, 90), s: rnd(9), w: rnd(14, 34) }); return .95; }, crumble: () => .6, gone: () => 0
};
const pivot = d => d.pv === 'foot' ? [0, 0] : d.pv === 'body' ? [0, -d.f.h * d.big / 2] : d.pv === 'edge' ? [d.dir * Math.min(d.w / 2, 12), 0] : [0, (d.y0 + d.y1 + 1) / 2 - OY];
function crumble(d, k, up) { // dot by dot, from the bottom up or in no order, and the light goes up out of it
  if (!d.ord) { d.ord = d.px.map(p => [p % SW, Math.floor(p / SW)]); d.ord.sort((a, b) => (up ? (b[1] - a[1]) * .12 : 0) + (a[2] ??= Math.random() * 1) - (b[2] ??= Math.random() * 1)); d.done = 0; d.c = d.cv.getContext('2d'); }
  const n = Math.floor(d.ord.length * clamp(k, 0, 1)); for (; d.done < n; d.done++) d.c.clearRect(d.ord[d.done][0], d.ord[d.done][1], 1, 1);
}
function stepPiece(p, dt, left, d) {
  p.vy = Math.min(420, p.vy + 640 * dt); const nx = p.x + p.vx * dt; if (!FX.solid(nx, p.y - 2)) p.x = nx; else p.vx *= -.4; p.y += p.vy * dt; p.a += p.va * dt; const fl = floorAt(p.x, p.y - p.vy * dt), r = Math.abs(Math.sin(p.a)) * p.cv.width / 2 + Math.abs(Math.cos(p.a)) * p.cv.height / 2;
  if (p.vy > 0 && p.y + r >= fl) { p.y = fl - r; if (p.vy > 90) { if (!p.hit) { p.hit = 1; if (chance(.4)) knock(d); } p.vy *= -.32; p.va *= .5; p.vx *= .6; } else { p.vy = 0; p.vx *= .8; const flat = p.cv.width >= p.cv.height ? 0 : Math.PI / 2, to = Math.round((p.a - flat) / Math.PI) * Math.PI + flat; /* it comes to rest on its long side */ p.a += (to - p.a) * Math.min(1, dt * 14); p.va = 0; } }
  const k = clamp(1 - left / .45, 0, 1), n = Math.floor(p.dots.length * k); for (; p.done < n; p.done++) { const [x, y] = p.dots[p.done]; p.g.clearRect(x, y, 1, 1); if (chance(.05)) FX.soul(p.x, p.y, MAT[d.m][2], 1); }
}
function step(d, dt) { // returns true once there is nothing left
  d.s += dt; if (d.s < 0) return false;
  if (d.left === undefined) { if (MOVES[d.move](d, d.s, dt) === true) { d.left = d.full = ENDS[d.end](d); if (!d.left) return true; } return false; }
  d.left -= dt; if (d.pcs) for (const p of d.pcs) stepPiece(p, dt, d.left, d); else { crumble(d, 1 - d.left / Math.min(d.full, .6)); if (chance(dt * 26)) lights(d, 1); if (chance(dt * 20)) splinters(d, 1, 24); }
  if (d.leaves) for (const q of d.leaves) { q.s += dt; q.v -= 130 * dt; q.y -= Math.max(-24, q.v) * dt; q.x += Math.sin(q.s * 5) * q.w * dt; } return d.left <= 0;
}
for (const k in MOVES) { const f = MOVES[k]; MOVES[k] = (d, s, dt) => f(d, dt); }
export function drawDying(c, t, flash) {
  if (D_lastRoom === G.room) { for (const f of D_last) if (f.dead && !f.boss && !G.foes.includes(f) && dying.length < 16) { const d = begin(f); if (d) { d.s = -.09; dying.push(d); } } } else dying.length = 0;
  D_lastRoom = G.room; D_last = G.foes.slice(); const dt = clamp(t - D_lastT, 0, .05); D_lastT = t;
  for (let i = dying.length - 1; i >= 0; i--) {
    const d = dying[i]; if (step(d, dt)) { dying.splice(i, 1); continue; }
    if (d.s < 0) { flash(c, { ...d.f, st: 'dead', _an: null }, d.x + (Math.random() < .5 ? -1 : 1), d.y, t); continue; } // one white moment, and then it goes
    if (d.pcs) for (const p of d.pcs) { c.save(); c.translate(Math.round(p.x), Math.round(p.y)); c.rotate(p.a); c.drawImage(p.cv, -Math.round(p.cv.width / 2), -Math.round(p.cv.height / 2)); c.restore(); }
    else { const [px, py] = pivot(d); c.save(); if (d.clip) { c.beginPath(); c.rect(d.x - 100, d.y - 140, 200, 140); c.clip(); } c.globalAlpha = d.a; c.translate(Math.round(d.x + d.ox + px), Math.round(d.y + d.oy + py)); c.rotate(d.rot); c.scale(d.sx, d.sy); c.drawImage(d.cv, -OX - px, -OY - py); c.restore(); }
    if (d.leaves) for (const q of d.leaves) { const w = 2 + Math.abs(Math.sin(q.s * 6)) * 4; c.globalAlpha = Math.min(1, d.left * 2.5); c.fillStyle = '#17131c'; c.fillRect(Math.round(q.x - w / 2) - 1, Math.round(q.y) - 1, Math.round(w) + 2, 6); c.fillStyle = '#efe4c6'; c.fillRect(Math.round(q.x - w / 2), Math.round(q.y), Math.round(w), 4); c.globalAlpha = 1; }
  }
}
export const dyingNow = () => dying;
