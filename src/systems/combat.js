// ---------- hits, damage and death, in both directions ----------
import { SHOTS2 } from '../enemies/shots2.js';
import { sawHits } from '../world/platforms.js';
import { G, SET, TS, later, setFlag, flag } from '../core/state.js';
import { rnd, irnd, clamp } from '../core/util.js';
import { FX } from '../core/fx.js';
import { Snd } from '../core/audio.js';
import { FOES } from '../data/items.js';
import { gainSoul, learnFoe, wears, holds, addMat } from './progress.js';
import { store } from './save.js';
import { tileAt, SPIKE, breakCrack, onSpikes, groundBelow } from '../world/tiles.js';
import { bossDown, bossHurt, FLOOR, LEFT, RIGHT } from '../enemies/gravekeeper.js';
import { hitProp } from '../world/props.js';
import { dieNow } from '../world/world.js';
import { foeShape } from '../enemies/art.js';
export const boxOf = e => ({ x: e.x - e.w / 2, y: e.y - e.h, w: e.w, h: e.h });
// where the hero can be hurt: most of the skull counts too. The movement box (8 by 14) still decides gaps, ceilings and floors
export const hurtOf = P => ({ x: P.x - 4.5, y: P.y - 20, w: 9, h: 20 });
// where an enemy can be hit: its drawn body, not only its movement box. A little generous to the player, but never the full length of a held spear
export function foeHurt(f) { const b = boxOf(f), s = f.k ? foeShape(f) : null; if (!s) return b; const half = f.w / 2, top = Math.max(f.h, Math.min(-s[1], f.h * 2.2)), bot = clamp(s[3], 0, 14), l = Math.max(half, Math.min(-s[0], half + 10)), r = Math.max(half, Math.min(s[2], half + 10)), L = f.face < 0 ? r : l, R = f.face < 0 ? l : r; return { x: f.x - L, y: f.y - top, w: L + R, h: top + bot }; }
// deeper in, everything bites harder: the last region and all of the city, and every guardian from the forge on
const bite = () => (G.room.d.act || 1) > 1 || G.room.d.region === 'soul' || G.boss && !['gravekeeper', 'briar', 'ringer'].includes(G.boss.k) ? 1 : 0;
const gone = f => f.st === 'under' || f.st === 'snuffed'; // below the ground, or not there at all
export const over = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
export const quake = n => { G.shake = Math.max(G.shake, n); if (G.co && G.co.scope === 'foe') G.co.push(['q', n]); };
export function spill(x, y, n) { while (n > 0) { const v = n >= 10 ? 5 : 1; n -= v; G.picks.push({ x: x + rnd(-4, 4), y: y - 6, w: 4, h: 4, vx: rnd(-70, 70), vy: rnd(-190, -90), v, t: 0, px: x, py: y }); } }
export const away = e => Number.isFinite(e.realm) && e.realm !== G.P.shift; // it is in the other world, so nothing touches
// strike everything inside a box. seen keeps one swing from hitting twice. Returns what was struck
export function strike(b, dmg, o = {}) {
  const seen = o.seen || new Set(); let hit = null;
  for (const f of [...G.foes]) if (!f.dead && !f.asleep && !gone(f) && !seen.has(f) && over(b, foeHurt(f))) { seen.add(f); let n = dmg; if (away(f)) { if (!wears('sight')) { FX.soul(f.x, f.y - f.h / 2, f.realm ? '#c08bff' : '#f0c457', 4); Snd.play('phantom'); continue; } n = Math.max(1, Math.round(dmg / 2)); } hit = hurtFoe(f, n, o) || hit || 'foe'; }
  if (o.toss) for (const f of [...G.foes]) if (f.node && !f.dead && !f.asleep && f.st !== 'stun' && !seen.has(f) && over(b, nodeBox(f))) { seen.add(f); hit = hurtFoe(f, 0, { ...o, node: true }) || hit; } // the lamp on a Mossback's head: only something thrown reaches it
  for (const q of G.props) if (q.hit && !q.gone && !seen.has(q) && !(q.k === 'target' && !o.toss) && over(b, q.k === 'target' ? { x: q.x - 8, y: q.y - 8, w: 16, h: 16 } : { x: q.x - 9, y: q.y - 18, w: 18, h: 18 })) { seen.add(q); hitProp(q); hit = hit || 'prop'; }
  for (const k of G.room.cracks) if (!k.gone && !seen.has(k) && (!k.slab || o.slam || o.down) && !(k.ice && o.slam) && over(b, { x: k.x * TS, y: k.y * TS, w: k.w * TS, h: k.h * TS })) { seen.add(k); if (k.slab && !o.slam) { hit = hit || 'spike'; continue; } if (k.ice) { const cx = (k.x + k.w / 2) * TS, cy = (k.y + k.h / 2) * TS; if (!o.melt) { hit = 'wall'; Snd.play('block'); FX.burst(b.x + b.w / 2, b.y + b.h / 2, 5, ['#c3dfea', '#f4fdff'], 70, .3); continue; } breakCrack(G.room, k); G.room.dirty = true; setFlag('wall.' + k.id); hit = 'wall'; Snd.play('shatter'); quake(3); FX.burst(cx, cy, 26, ['#c3dfea', '#f4fdff', '#7da4bd'], 130, .7); FX.smoke(cx, cy + 16, 16, '#a9c8de'); store(); continue; } k.hp -= o.heavy ? 2 : 1; hit = 'wall'; const cx = (k.x + k.w / 2) * TS, cy = (k.y + k.h / 2) * TS; FX.burst(cx, cy, 14, ['#565562', '#7f7d87', '#33313c'], 110, .7); Snd.play('boom'); quake(3); if (k.hp <= 0) { breakCrack(G.room, k); G.room.dirty = true; setFlag('wall.' + k.id); FX.smoke(cx, cy + 20, 24, '#565562'); quake(7); store(); } }
  for (const s of G.shots) if (s.foe && s.cut && !s.dead && over(b, { x: s.x - 4, y: s.y - 4, w: 8, h: 8 })) { s.dead = true; if (G.co) G.co.push(['cut', s.id]); FX.burst(s.x, s.y, 5, '#e6d7b0'); Snd.play('clink'); hit = hit || 'shot'; }
  if (o.down && !hit && G.movers.some(m => m.kind === 'saw' && sawHits(m, b, 0))) hit = 'spike'; // a wheel can be bounced on, by the brave
  if (o.down && !hit) for (let tx = Math.floor(b.x / TS); tx <= (b.x + b.w) / TS; tx++) for (let ty = Math.floor(b.y / TS); ty <= (b.y + b.h) / TS; ty++) if (tileAt(tx, ty) === SPIKE) { hit = 'spike'; }
  return hit;
}
export const nodeBox = f => { const k = 1.5 * (f.elite ? 1.25 : 1); return { x: f.x + f.face * 9 * k - 6 * k / 1.5, y: f.y - 33 * k - 6 * k / 1.5, w: 12 * k / 1.5, h: 12 * k / 1.5 }; }; // the lamp on a Mossback's stalk, drawn 1.5 times larger
const guarded = (f, dir, o) => f.shell && f.st !== 'stun' && !o.node && (o.down || -dir === f.face) || f.lid && o.down && f.st !== 'tired' && f.st !== 'stun' || f.shield && !['swing', 'tired', 'stun'].includes(f.st) && !o.down && !o.up && -dir === f.face;
const clang = (f, dir) => { FX.burst(f.x - dir * 8, f.y - 13, 6, '#dbe6ee', 90, .25); Snd.play('block'); G.P.vx = -dir * 120; G.stop = Math.max(G.stop, .04); };
function landed(f, o) { // what a hit looks, sounds and pays like, for the one who struck
  f.flash = .11; if (o.by) return; G.stop = Math.max(G.stop, o.heavy ? .09 : .045); quake(o.heavy ? 4 : 1.5); Snd.play(o.heavy ? 'crit' : 'hit');
  if (!o.noSoul) gainSoul(11 * G.st.pace * (1 + G.st.gain / 100)); const cy = f.y - f.h / 2; FX.burst(f.x, cy, o.heavy ? 12 : 6, f.soft ? ['#83dccb', '#d9fff0'] : ['#efe4c6', '#cdbb9b', '#ffffff'], 120, .35); if (!o.noSoul) FX.soul(f.x, cy, '#83dccb', 2);
}
export function hurtFoe(f, dmg, o = {}) { // o.by: a friend struck, and has already seen it land
  const dir = o.dir || Math.sign(f.x - (o.sx ?? G.P.x)) || 1; if (f.boss && f.st === 'intro') return 'foe'; const shut = guarded(f, dir, o);
  if (G.co && !G.co.owns()) { G.co.hit(f, dmg, o); if (o.node) { f.st = 'stun'; f.t = 2.6; FX.ring(f.x + f.face * 13, f.y - 50, 30, '#d8f08a', .4, 4); Snd.play('crit'); return 'foe'; } if (shut && !o.breaks) { clang(f, dir); return 'block'; } landed(f, o); return 'foe'; }
  f.awake = true; if (o.node) { f.st = 'stun'; f.t = 2.6; f.vx = 0; f.flash = .2; FX.ring(f.x + f.face * 13, f.y - 50, 30, '#d8f08a', .4, 4); FX.burst(f.x + f.face * 13, f.y - 50, 14, ['#d8f08a', '#fffbea'], 120, .5); Snd.play('crit'); if (!o.by) { G.stop = Math.max(G.stop, .07); quake(3); } return 'foe'; }
  if (shut) {
    if (o.breaks) { f.st = 'stun'; f.t = 1.3; f.vx = dir * 90; FX.ring(f.x, f.y - 12, 22, '#a5b4c4'); Snd.play('crit'); dmg *= .6; }
    else { f.vx = dir * 40; if (!o.by) clang(f, dir); return 'block'; }
  }
  if (f.shell && f.st === 'stun') dmg = Math.round(dmg * 1.5); // knocked over, everything is soft
  f.hp -= dmg; landed(f, o);
  if (f.boss) bossHurt(f, dmg, o); else if (!f.heavy) { f.vx = dir * (o.heavy ? 190 : 110); if (f.fly) f.vy = (o.up ? -90 : -20); if (!(f.age - (f.shook ?? -9) < .55)) { f.hurtT = .16; f.shook = f.age; } if (f.st === 'aim' || f.st === 'shiver') { if (o.heavy) { f.st = 'idle'; f.t = .5; } } }
  if (f.hp <= 0 && !f.dead) killFoe(f); return 'foe';
}
const hired = f => String(f.key).includes('#'); // the guards of a sealed chest leave nothing: the chest is what they leave
export function killFoe(f) { if (G.co) G.co.tell('kill', f.key); G.save.stats.kills++; fellFoe(f); }
export function fellFoe(f) { // runs on the screen of everyone in the room, so each of them gets the shards
  f.dead = true; learnFoe(f.k); const d = FOES[f.k], was = G.co && G.co.scope; if (G.co) G.co.scope = null; if (G.save.mats && !(f.boss && G.rematch) && !hired(f)) { addMat('dust', (f.boss ? 10 : f.elite ? 3 : 1) * (holds('dust') ? 2 : 1)); if (f.boss || f.elite && !flag('elite.' + G.room.id)) addMat('ember', f.boss ? 2 : 1); /* an elite's ember only comes the first time, so a returning elite cannot be farmed */ if (G.room.d.region === 'moss') addMat('moss', f.elite ? 6 : f.k === 'mossback' ? 3 : 1); } if (f.boss) bossDown(f); else {
    FX.smoke(f.x, f.y - 6, 8); /* the pieces: enemies/deaths.js */ FX.ring(f.x, f.y - f.h / 2, 18, f.soft ? '#83dccb' : '#efe4c6', .3); FX.soul(f.x, f.y - f.h / 2, '#5fe3d0', 6);
    Snd.play('die'); Snd.play('soul'); if (!hired(f)) spill(f.x, f.y - f.h / 2, Math.round((f.shards || d.shards) * (holds('greed') ? 1.25 : 1))); G.felled.add(f.key); if (f.elite && !hired(f)) { setFlag('elite.' + G.room.id); store(); }
  } if (G.co) G.co.scope = was;
}
export function hurtPlayer(n, sx, o = {}) { if (!G.co) return takeHit(n, sx, o); const was = G.co.scope; G.co.scope = 'me'; try { return takeHit(n, sx, o); } finally { G.co.scope = was; } }
function takeHit(n, sx, o) {
  const P = G.P, s = G.save.player; if (P.dead || (P.inv > 0 && !o.hazard) || (P.roll > 0 || P.dash > 0 || P.slam > 0) && !o.hazard) return false;
  if (SET.assist || G.room.d.trial && o.hazard) n = o.hazard ? 0 : 1; else n += G.st.frail + (o.hazard ? 0 : bite()); if (o.hazard) { G.slips = (G.slips || 0) + 1; if (G.room.d.kind) n = Math.min(n, Math.max(0, s.health - 1)); } s.health -= n; // kind: a room to learn in, where a fall never takes the last heart
  P.mend = 0; P.charge = 0; P.atk = null;
  if (s.health <= 0 && wears('breath') && !P.breath) { P.breath = true; s.health = 1; FX.ring(P.x, P.y - 8, 70, '#91cde2', .7, 6); Snd.play('altar'); G.white = .5; }
  P.inv = 1.15; P.hurt = .2; P.dash = 0; P.slam = 0; P.sit = 0; P.idle = 0; const d = Math.sign(P.x - sx) || -P.face; P.vx = d * 165; P.vy = -175; P.jumping = false; G.stop = .13; G.red = 1; quake(6); Snd.play('hurt'); FX.bones(P.x, P.y - 8, 4); FX.burst(P.x, P.y - 8, 8, ['#efe4c6', '#ffffff'], 130, .4);
  if (s.health <= 0) dieNow(); else if (o.hazard) hazardBack(); return true;
}
export function hazardBack() { G.P.lock = 9; G.P.vx = 0; G.P.vy = 0; G.fadeTo = { t: .28, fn: () => { const P = G.P; P.x = P.safe.x; P.y = P.safe.y; P.px = P.x; P.py = P.y; P.vx = P.vy = 0; P.lock = .15; P.ride = null; } }; }
// everything enemies throw, made from plain numbers so that it can also be made on a friend's screen
const shot = o => ({ foe: true, dmg: 1, t: 4, r: 3, vx: 0, vy: 0, g: 0, px: o.x, py: o.y, ...o });
export const SHOTS = {
  arrow: (x, y, a) => shot({ x, y, vx: Math.cos(a) * 235, vy: Math.sin(a) * 235, art: 'arrow', cut: true }),
  wave: (x, dir, sp = 165) => shot({ x, y: FLOOR, base: FLOOR, vx: dir * sp, wave: true, art: 'wave', t: 3, box: s => ({ x: s.x - 6, y: s.y - 15, w: 12, h: 15 }) }),
  hand: (x, wait) => shot({ x: clamp(x, LEFT, RIGHT), y: FLOOR, wait, t: wait + .5, stay: true, ghost: true, art: 'hand', wake: s => { Snd.play('dig'); quake(2); FX.burst(s.x, s.y, 9, ['#33313c', '#565562', '#4a6a40'], 120, .5); }, box: s => s.t > .08 ? { x: s.x - 8, y: s.y - 34, w: 16, h: 34 } : null }),
  flame: (x, y, vx, vy) => shot({ x, y, vx, vy, g: 420, r: 4, t: 4, art: 'flame', c: '#83dccb', cut: true, pop: s => { FX.burst(s.x, s.y, 8, ['#83dccb', '#d9fff0'], 80, .4); } }),
  spore: (x, y, vx, vy) => shot({ x, y, vx, vy, g: -6, r: 5, t: 2.4, art: 'spore', c: '#a8c85a', cut: true }),
  dust: (x, y, vx) => shot({ x, y, vx, vy: 60, g: 60, r: 3, art: 'dust', c: '#cfa3f0', cut: true }),
  root: (x, wait) => shot({ x: clamp(x, LEFT, RIGHT), y: FLOOR, wait, t: wait + .45, stay: true, ghost: true, art: 'root', wake: s => { Snd.play('dig'); FX.burst(s.x, s.y, 8, ['#4a3229', '#6f4d37', '#578052'], 120, .5); }, box: s => s.t > .06 ? { x: s.x - 7, y: s.y - 38, w: 14, h: 38 } : null }),
  seed: (x, wait) => shot({ x: clamp(x, LEFT, RIGHT), y: FLOOR - 172, vy: 120, g: 260, wait, r: 4, t: wait + 3, art: 'seed', c: '#a8c85a', cut: true }),
  note: (x, y, vx, vy) => shot({ x, y, vx, vy, r: 4, t: 3.2, art: 'note', c: '#91cde2', cut: true }),
  drop: (x, wait) => shot({ x: clamp(x, LEFT, RIGHT), y: FLOOR - 172, vy: 90, g: 320, wait, r: 4, t: wait + 3, art: 'drop', c: '#91cde2' }),
  anchor: (x, dir) => shot({ x, y: FLOOR - 9, vx: dir * 310, ax: -dir * 300, t: 2.05, ghost: true, stay: true, art: 'anchor', dir, home: x, box: s => ({ x: s.x - 9, y: s.y - 7, w: 18, h: 15 }) }),
  pick: (x, y, vx, vy) => shot({ x, y, vx, vy, g: 420, r: 4, t: 4, art: 'pick', c: '#d9c9a3', cut: true, pop: s => { FX.burst(s.x, s.y, 6, ['#a5b4c4', '#cdbb9b'], 70, .3); } }),
  swell: (x, y, dir) => shot({ x, y, base: y, vx: dir * 140, wave: true, art: 'swell', t: 1.7, box: s => ({ x: s.x - 6, y: s.y - 14, w: 12, h: 14 }) }),
  ember: (x, y, wait) => shot({ x, y, vy: 110, g: 300, wait, r: 5, t: wait + 3, art: 'cinder', c: '#ff9f5a', cut: true }),
  scorch: (x, y, dir) => shot({ x, y, base: y, vx: dir * 150, wave: true, art: 'fire', t: 1.6, box: s => ({ x: s.x - 6, y: s.y - 16, w: 12, h: 16 }) }),
  gust: (x, y, dir, vy) => shot({ x, y, vx: dir * 130, vy, r: 6, t: 2.2, art: 'gust', c: '#e6f4ff', cut: true }),
  spark: (x, y, vx, vy) => shot({ x, y, vx, vy, g: 420, r: 3, t: 4, art: 'spark', c: '#ffd08a', cut: true, pop: s => { FX.burst(s.x, s.y, 6, ['#ffd08a', '#fff0c0'], 70, .3); } }),
  song: (x, y, dir, dy) => shot({ x, y, base: y, vx: dir * 62, vy: dy, r: 4, t: 4.5, art: 'note', c: '#e6d7ff', bob: 1 }),
  bolt: (x, y) => shot({ x, y, vy: 30, g: 640, r: 3, t: 3, art: 'bolt', c: '#c9a36a', cut: true, pop: s => { FX.burst(s.x, s.y, 5, ['#c9a36a', '#e6d7b0'], 70, .3); Snd.play('clink'); } }),
  quake: (x, y, dir) => shot({ x, y, base: y, vx: dir * 120, wave: true, art: 'quake', t: 2.2, box: s => ({ x: s.x - 6, y: s.y - 12, w: 12, h: 12 }) }),
  coal: (x, y, vx, vy) => shot({ x, y, vx, vy, g: 420, r: 4, t: 4, art: 'coal', c: '#ff9f5a', cut: true, pop: s => { FX.burst(s.x, s.y, 8, ['#ff9f5a', '#ffe0a8', '#7c1f22'], 80, .4); } }),
  cinder: (x, wait) => shot({ x: clamp(x, LEFT, RIGHT), y: FLOOR - 172, vy: 110, g: 300, wait, r: 5, t: wait + 3, art: 'cinder', c: '#ff9f5a', cut: true }),
  fire: (x, dir, sp = 150) => shot({ x, y: FLOOR, base: FLOOR, vx: dir * sp, wave: true, art: 'fire', t: 3, box: s => ({ x: s.x - 6, y: s.y - 16, w: 12, h: 16 }) }),
  pillar: (x, wait) => shot({ x: clamp(x, LEFT, RIGHT), y: FLOOR, wait, t: wait + .42, stay: true, ghost: true, art: 'pillar', wake: s => { Snd.play('flare'); FX.burst(s.x, s.y, 8, ['#ff9f5a', '#ffe0a8', '#565562'], 130, .5); }, box: s => s.t > .06 ? { x: s.x - 7, y: s.y - 46, w: 14, h: 46 } : null }),
  sleet: (x, y, a, sp = 185) => shot({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: 3, art: 'sleet', c: '#c3dfea', cut: true }),
  hail: (x, wait) => shot({ x: clamp(x, LEFT, RIGHT), y: FLOOR - 172, vy: 60, g: 520, wait, r: 5, t: wait + 3, art: 'hail', c: '#c3dfea', cut: true, pop: s => { FX.burst(s.x, s.y, 9, ['#c3dfea', '#f4fdff'], 100, .4); Snd.play('clink'); } }),
  rime: (x, dir, sp = 155) => shot({ x, y: FLOOR, base: FLOOR, vx: dir * sp, wave: true, art: 'rime', t: 3, box: s => ({ x: s.x - 6, y: s.y - 17, w: 12, h: 17 }) }),
  orb: (x, y, a, sp, realm) => shot({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: 4, t: 5, art: 'orb', realm, c: realm ? '#c08bff' : '#f0c457', ghost: true }),
  tidal: (x, dir, sp, realm, wait) => shot({ wait, x, y: FLOOR, base: FLOOR, vx: dir * sp, wave: true, art: 'tidal', realm, t: wait + 4, box: s => ({ x: s.x - 6, y: s.y - 78, w: 12, h: 78 }) }),
  ray: (x, wait, realm) => shot({ x: clamp(x, LEFT - 16, RIGHT + 16), y: FLOOR, wait, t: wait + .4, stay: true, ghost: true, art: 'ray', realm, box: s => s.t > .08 ? { x: s.x - 15, y: s.y - 172, w: 30, h: 172 } : null }),
  gale: (x, dir) => shot({ x, y: FLOOR, base: FLOOR, vx: dir * 150, wave: true, art: 'gale', t: 5, box: s => ({ x: s.x - 6, y: s.y - 62, w: 12, h: 62 }) })
};
export const shotOf = k => Object.hasOwn(SHOTS2, k) ? SHOTS2[k] : Object.hasOwn(SHOTS, k) ? SHOTS[k] : null;
export function shoot(k, ...a) { const s = shotOf(k)(...a); if (G.co) s.id = G.co.threw(k, a); G.shots.push(s); }
export function reach(b, n, sx) { if (G.co) G.co.push(['h', b, n, sx]); if (over(b, hurtOf(G.P))) hurtPlayer(n, sx); } // an enemy's swing, for whoever stands in it
export function updShots(dt) {
  const P = G.P; for (const s of G.shots) {
    s.px = s.x; s.py = s.y; s.t -= dt; s.age = (s.age || 0) + dt; if (s.wait > 0) { s.wait -= dt; if (s.wait <= 0 && s.wake) s.wake(s); continue; } if (s.mv) s.mv(s, dt); s.vy += (s.g || 0) * dt; if (s.ax) s.vx += s.ax * dt; if (s.bob) s.vy = Math.cos(s.age * 5) * 40 + (s.drift || 0); s.x += s.vx * dt; s.y += s.vy * dt; if (s.t <= 0) s.dead = true;
    if (s.wave) { s.y = s.base; const ahead = tileAt(Math.floor((s.x + Math.sign(s.vx) * 6) / TS), Math.floor((s.y - 6) / TS)); if (ahead === 1 || ahead === 5) s.dead = true; if (!s.dead && irnd(0, 2) === 0) FX.burst(s.x, s.y, 1, ['#565562', '#83dccb'], 50, .3); }
    else if (!s.ghost && tileAt(Math.floor(s.x / TS), Math.floor(s.y / TS)) === 1 || tileAt(Math.floor(s.x / TS), Math.floor(s.y / TS)) === 5) { s.dead = true; if (s.pop) s.pop(s); else FX.burst(s.x, s.y, 5, s.c || '#e6d7b0', 60, .3); }
    const b = s.box ? s.box(s) : { x: s.x - s.r, y: s.y - s.r, w: s.r * 2, h: s.r * 2 }; if (!s.dead && b && over(b, hurtOf(P)) && !away(s) && hurtPlayer(s.dmg, s.x - s.vx * .1) && !s.wave && !s.stay) s.dead = true;
  } G.shots = G.shots.filter(s => !s.dead);
}
