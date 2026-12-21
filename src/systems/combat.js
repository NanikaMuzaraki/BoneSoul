// ---------- hits, damage and death, in both directions ----------
import { G, SET, TS, later, setFlag, flag } from '../core/state.js';
import { rnd, irnd, clamp } from '../core/util.js';
import { FX } from '../core/fx.js';
import { Snd } from '../core/audio.js';
import { FOES } from '../data/items.js';
import { gainSoul, learnFoe, wears } from './progress.js';
import { store } from './save.js';
import { tileAt, SPIKE, breakCrack, onSpikes, groundBelow } from '../world/tiles.js';
import { bossDown, bossHurt } from '../enemies/gravekeeper.js';
import { hitProp } from '../world/props.js';
import { dieNow } from '../world/world.js';
export const boxOf = e => ({ x: e.x - e.w / 2, y: e.y - e.h, w: e.w, h: e.h });
export const over = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
export const quake = n => { G.shake = Math.max(G.shake, n); };
export function spill(x, y, n) { while (n > 0) { const v = n >= 10 ? 5 : 1; n -= v; G.picks.push({ x: x + rnd(-4, 4), y: y - 6, w: 4, h: 4, vx: rnd(-70, 70), vy: rnd(-190, -90), v, t: 0, px: x, py: y }); } }
// strike everything inside a box. seen keeps one swing from hitting twice. Returns what was struck
export function strike(b, dmg, o = {}) {
  const seen = o.seen || new Set(); let hit = null;
  for (const f of [...G.foes]) if (!f.dead && !f.asleep && !seen.has(f) && over(b, boxOf(f))) { seen.add(f); hit = hurtFoe(f, dmg, o) || hit || 'foe'; }
  for (const q of G.props) if (q.hit && !q.gone && !seen.has(q) && over(b, { x: q.x - 9, y: q.y - 18, w: 18, h: 18 })) { seen.add(q); hitProp(q); hit = hit || 'prop'; }
  for (const k of G.room.cracks) if (!k.gone && !seen.has(k) && over(b, { x: k.x * TS, y: k.y * TS, w: k.w * TS, h: k.h * TS })) { seen.add(k); k.hp -= o.heavy ? 2 : 1; hit = 'wall'; const cx = (k.x + k.w / 2) * TS, cy = (k.y + k.h / 2) * TS; FX.burst(cx, cy, 14, ['#565562', '#7f7d87', '#33313c'], 110, .7); Snd.play('boom'); quake(3); if (k.hp <= 0) { breakCrack(G.room, k); G.room.dirty = true; setFlag('wall.' + k.id); FX.smoke(cx, cy + 20, 24, '#565562'); quake(7); store(); } }
  for (const s of G.shots) if (s.foe && s.cut && !s.dead && over(b, { x: s.x - 4, y: s.y - 4, w: 8, h: 8 })) { s.dead = true; FX.burst(s.x, s.y, 5, '#e6d7b0'); Snd.play('clink'); hit = hit || 'shot'; }
  if (o.down && !hit) for (let tx = Math.floor(b.x / TS); tx <= (b.x + b.w) / TS; tx++) for (let ty = Math.floor(b.y / TS); ty <= (b.y + b.h) / TS; ty++) if (tileAt(tx, ty) === SPIKE) { hit = 'spike'; }
  return hit;
}
export function hurtFoe(f, dmg, o = {}) {
  const dir = o.dir || Math.sign(f.x - G.P.x) || 1, from = -dir; if (f.boss && f.st === 'intro') return 'foe'; f.awake = true;
  if (f.shield && f.st !== 'swing' && f.st !== 'tired' && f.st !== 'stun' && !o.down && !o.up && from === f.face) {
    if (o.breaks) { f.st = 'stun'; f.t = 1.3; f.vx = dir * 90; FX.ring(f.x, f.y - 12, 22, '#a5b4c4'); Snd.play('crit'); dmg *= .6; }
    else { f.vx = dir * 40; FX.burst(f.x - dir * 8, f.y - 13, 6, '#dbe6ee', 90, .25); Snd.play('block'); G.P.vx = -dir * 120; G.stop = Math.max(G.stop, .04); return 'block'; }
  }
  f.hp -= dmg; f.flash = .11; G.stop = Math.max(G.stop, o.heavy ? .09 : .045); quake(o.heavy ? 4 : 1.5); Snd.play(o.heavy ? 'crit' : 'hit');
  if (!o.noSoul) gainSoul(11 * (1 + G.st.gain / 100)); const cy = f.y - f.h / 2; FX.burst(f.x, cy, o.heavy ? 12 : 6, f.soft ? ['#83dccb', '#d9fff0'] : ['#efe4c6', '#cdbb9b', '#ffffff'], 120, .35); if (!o.noSoul) FX.soul(f.x, cy, '#83dccb', 2);
  if (f.boss) bossHurt(f, dmg, o); else if (!f.heavy) { f.vx = dir * (o.heavy ? 190 : 110); if (f.fly) f.vy = (o.up ? -90 : -20); f.hurtT = .16; if (f.st === 'aim' || f.st === 'shiver') { if (o.heavy) { f.st = 'idle'; f.t = .5; } } }
  if (f.hp <= 0 && !f.dead) killFoe(f); return 'foe';
}
export function killFoe(f) {
  f.dead = true; learnFoe(f.k); const d = FOES[f.k]; if (f.boss) { bossDown(f); return; }
  FX.smoke(f.x, f.y - 6, 8); if (!f.soft) FX.bones(f.x, f.y - f.h / 2, f.k === 'guard' ? 12 : 7, f.k === 'guard' ? 'iron' : 'old'); FX.ring(f.x, f.y - f.h / 2, 18, f.soft ? '#83dccb' : '#efe4c6', .3); FX.soul(f.x, f.y - f.h / 2, '#5fe3d0', 6);
  Snd.play('die'); Snd.play('soul'); spill(f.x, f.y - f.h / 2, f.shards || d.shards); G.felled.add(f.key); if (f.elite) { setFlag('elite.' + G.room.id); store(); }
}
export function hurtPlayer(n, sx, o = {}) {
  const P = G.P, s = G.save.player; if (P.dead || (P.inv > 0 && !o.hazard) || P.roll > 0 && !o.hazard) return false;
  if (SET.assist) n = o.hazard ? 0 : 1; else n += G.st.frail; s.health -= n; P.mend = 0; P.charge = 0; P.atk = null;
  if (s.health <= 0 && wears('breath') && !P.breath) { P.breath = true; s.health = 1; FX.ring(P.x, P.y - 8, 70, '#91cde2', .7, 6); Snd.play('altar'); G.white = .5; }
  P.inv = 1.15; P.hurt = .2; P.sit = 0; P.idle = 0; const d = Math.sign(P.x - sx) || -P.face; P.vx = d * 165; P.vy = -175; P.jumping = false; G.stop = .13; G.red = 1; quake(6); Snd.play('hurt'); FX.bones(P.x, P.y - 8, 4); FX.burst(P.x, P.y - 8, 8, ['#efe4c6', '#ffffff'], 130, .4);
  if (s.health <= 0) dieNow(); else if (o.hazard) hazardBack(); return true;
}
export function hazardBack() { G.P.lock = 9; G.P.vx = 0; G.P.vy = 0; G.fadeTo = { t: .28, fn: () => { const P = G.P; P.x = P.safe.x; P.y = P.safe.y; P.px = P.x; P.py = P.y; P.vx = P.vy = 0; P.lock = .15; P.ride = null; } }; }
export function shoot(o) { G.shots.push({ foe: true, dmg: 1, t: 4, r: 3, vx: 0, vy: 0, g: 0, px: o.x, py: o.y, ...o }); }
export function updShots(dt) {
  const P = G.P; for (const s of G.shots) {
    s.px = s.x; s.py = s.y; s.t -= dt; s.age = (s.age || 0) + dt; if (s.wait > 0) { s.wait -= dt; if (s.wait <= 0 && s.wake) s.wake(s); continue; } s.vy += s.g * dt; s.x += s.vx * dt; s.y += s.vy * dt; if (s.t <= 0) s.dead = true;
    if (s.wave) { s.y = s.base; const ahead = tileAt(Math.floor((s.x + Math.sign(s.vx) * 6) / TS), Math.floor((s.y - 6) / TS)); if (ahead === 1 || ahead === 5) s.dead = true; if (!s.dead && irnd(0, 2) === 0) FX.burst(s.x, s.y, 1, ['#565562', '#83dccb'], 50, .3); }
    else if (!s.ghost && tileAt(Math.floor(s.x / TS), Math.floor(s.y / TS)) === 1 || tileAt(Math.floor(s.x / TS), Math.floor(s.y / TS)) === 5) { s.dead = true; if (s.pop) s.pop(s); else FX.burst(s.x, s.y, 5, s.c || '#e6d7b0', 60, .3); }
    const b = s.box ? s.box(s) : { x: s.x - s.r, y: s.y - s.r, w: s.r * 2, h: s.r * 2 }; if (!s.dead && b && over(b, boxOf(P)) && hurtPlayer(s.dmg, s.x - s.vx * .1) && !s.wave && !s.stay) s.dead = true;
  } G.shots = G.shots.filter(s => !s.dead);
}
