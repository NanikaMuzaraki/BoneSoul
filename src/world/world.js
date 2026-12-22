// ---------- which room is alive, moving between rooms, the camera, and one tick of the world ----------
import { G, TS, VW, VH, SET, TICK, later, flag, setFlag } from '../core/state.js';
import { isDown } from '../core/input.js';
import { clamp, lerp, rnd } from '../core/util.js';
import { wasHit, clearInput } from '../core/input.js';
import { FX } from '../core/fx.js';
import { Snd } from '../core/audio.js';
import { ROOMS, REGIONS } from '../data/rooms.js';
import { AREA } from '../data/areas.js';
import { FOES } from '../data/items.js';
import { buildRoom, setDoors, solidPx } from './tiles.js';
import { spawnThings, updProps, useProp } from './props.js';
import { newPlayer, updPlayer } from '../player/player.js';
import { updFoes } from '../enemies/foes.js';
import { updShots } from '../systems/combat.js';
import { refresh, sketch } from '../systems/progress.js';
import { store } from '../systems/save.js';
import { UI } from '../ui/ui.js';
import { skinOf } from './skins.js';
FX.solid = (x, y) => !!G.room && solidPx(x, y);
export const roomAt = (wx, wy) => Object.keys(ROOMS).find(k => { if ((ROOMS[k].act || 1) > (G.save.actState || 1)) return false; const [x, y] = ROOMS[k].at, [w, h] = ROOMS[k].size; return wx >= x * TS && wx < (x + w) * TS && wy >= y * TS && wy < (y + h) * TS; });
export const songOf = r => ({ yard: 'graveyard', high: 'heights', city: 'hallowmere', inside: 'home', grove: 'forest', citadel: 'ossgate' }[skinOf(r.d)] || skinOf(r.d)); // every area has its own piece: core/music.js
export function enterRoom(id, x, y) {
  if (G.co) G.co.entered(id); G.slips = 0; G.race = null; G.later.length = 0; FX.l.length = 0; const r = G.room = buildRoom(id), P = G.P; P.x = P.px = x; P.y = P.py = y; P.ride = null; P.ground = false; P.shift = 0; if (!P.keep) P.safe = { x, y }; spawnThings(r); G.near = null; G.focus = null; G.fade = 1; G.look = 0; if (G.zoom > zoomGoal()) setZoom(zoomGoal()); snapCam(); const s = G.save;
  if (!s.rooms[id]) { s.rooms[id] = 1; sketch(SET.mapSync); if (id !== 'grave') UI.banner(r.d.n, id === 'path' ? REGIONS.yard : id === 'rootgate' ? REGIONS.forest : id === 'landing' ? REGIONS.sea : id === 'kilngate' ? REGIONS.ash : id === 'rimegate' ? REGIONS.frost : id === 'vestibule' ? REGIONS.soul : r.d.town || newArea(id)); } Snd.music(songOf(r));
}
// the camera pulls back in rooms big enough to hold the wider view, so it never shows past a room's edge. Settings, Camera: 1 close, 2 up to 1.4, 3 up to 1.7
export const zoomGoal = (r = G.room) => { const z = r ? Math.min([1, 1, 1.4, 1.7][SET.cam] || 1, r.pw / VW, r.ph / VH) : 1; return z < 1.1 ? 1 : z; }; // rooms barely bigger than the screen keep the normal view
export const setZoom = z => { G.zoom = z; G.vw = Math.round(VW * z / 2) * 2; G.vh = Math.round(G.vw * VH / VW); };
const newArea = id => { const a = AREA[ROOMS[id].region || 'yard']; return a && a.sketch && !Object.keys(G.save.rooms).some(k => k !== id && ROOMS[k] && (ROOMS[k].region || 'yard') === a.id) ? a.n : ''; }; // the first room you enter in a new area announces it
const camGoal = () => { const P = G.P, r = G.room, f = G.focus, W = G.vw, H = G.vh; const x = f ? f.x : P.x + P.face * 26 + P.vx * .16, y = f ? f.y : P.y - 26 + G.look; return [clamp(x - W / 2, 0, Math.max(0, r.pw - W)), clamp(y - H / 2, 0, Math.max(0, r.ph - H))]; };
function lookAhead(dt) { // hold Up or Down while standing still to look, and the camera leads you down a long fall
  const P = G.P; let goal = 0; if (P.ground && !P.lock && Math.abs(P.vx) < 5 && !P.atk) { const u = isDown('up'), d = isDown('down'); P.lookT = u || d ? (P.lookT || 0) + dt : 0; if (P.lookT > .4) goal = u ? -78 : d ? 78 : 0; } else P.lookT = 0; if (!P.ground && P.vy > 240) goal = Math.min(90, (P.vy - 240) * .6);
  G.look += (goal - G.look) * Math.min(1, dt * (goal ? 3 : 5)); }
export const snapCam = () => { const [x, y] = camGoal(), c = G.cam; c.x = c.px = x; c.y = c.py = y; };
function updZoom(dt) { const g = zoomGoal(); if (g < G.zoom) setZoom(g); else if (g > G.zoom) setZoom(Math.min(g, G.zoom + (g - G.zoom) * Math.min(1, dt * 2.2) + dt * .02)); }
function cross() { // walked, fell or jumped out of the room
  const P = G.P, r = G.room, cy = P.y - P.h / 2; if (P.dead || (P.x >= 0 && P.x < r.pw && cy >= 0 && cy < r.ph)) return; const wx = r.x + P.x, wy = r.y + cy, id = roomAt(wx, wy); if (!id) { P.x = clamp(P.x, 4, r.pw - 4); if (cy < 0) P.vy = Math.max(0, P.vy); if (cy >= r.ph) { P.x = P.safe.x; P.y = P.safe.y; P.vy = 0; } return; }
  const n = ROOMS[id], x = wx - n.at[0] * TS, up = cy < 0; let y = wy + P.h / 2 - n.at[1] * TS; const side = cy >= 0 && cy < r.ph; enterRoom(id, side ? clamp(x, 6, n.size[0] * TS - 6) : x, y); if (up) { P.vy = Math.min(P.vy, -400); P.jumping = false; P.leapt = false; } if (side) P.safe = { x: P.x < 100 ? 8 : G.room.pw - 8, y }; P.inv = Math.max(P.inv, .35); store();
}
export const altarSpot = (a = G.save.player.altar) => { for (const id in ROOMS) for (const [k, x, y, o] of ROOMS[id].things) if (k === 'altar' && o.id === a) return [id, x * TS + 24 + (G.co ? G.co.spot() : 0), (y + 1) * TS]; return ['grave', 5 * TS + 8 + (G.co ? G.co.spot() - 14 : 0), 12 * TS]; };
// ---------- Boss Remembrance: fight a beaten boss again from a remembrance stone. Nothing is lost if you fall ----------
export const BOSSROOM = { gravekeeper: 'arena', briar: 'court', ringer: 'bellhall', smith: 'forge', abbess: 'lectern', king: 'throne', mother: 'motherden', ninth: 'ninthvault', provost: 'smthrone', nameless: 'namegrave' };
export function remember(id, hard) {
  const P = G.P; if (!BOSSROOM[id] || !flag('boss.' + id) || G.co || P.dead || G.fadeTo || G.room.fight.size) return false;
  G.rematch = { id, hard: !!hard, back: { room: G.room.id, x: P.x, y: P.y }, t0: 0 }; P.vx = 0; P.lock = 9; Snd.play('altar'); FX.soul(P.x, P.y - 8, '#c08bff', 26);
  G.fadeTo = { t: .8, fn: () => { const R = ROOMS[BOSSROOM[id]]; enterRoom(BOSSROOM[id], 6 * TS, (R.size[1] - 4) * TS); P.vx = P.vy = 0; P.lock = .5; P.inv = 1; P.face = 1; UI.toast(hard ? 'A harder memory. It remembers you too' : 'You remember the fight', '#c08bff'); } }; return true;
}
// Boss Rush: every boss you have beaten, back to back in story order, from a remembrance stone. Opens once three are beaten. A third of your health
// comes back between fights. Falling costs nothing, like any memory. The best time is kept for the most bosses you have rushed
export const rushList = () => Object.keys(BOSSROOM).filter(b => flag('boss.' + b));
export function bossRush(hard) {
  const L = rushList(), P = G.P; if (L.length < 3 || G.co || P.dead || G.fadeTo || G.room.fight.size) return false; const back = { room: G.room.id, x: P.x, y: P.y };
  if (!remember(L[0], hard)) return false; G.rematch.rush = { list: L, i: 0, t0: G.time, back }; G.save.player.health = G.st.hp; UI.banner('Boss Rush', `${L.length} bosses, one after another`, 1); return true;
}
function rushOn(f, r) {
  const R = r.rush, s = G.save, P = G.P; r.won = true; R.i++;
  if (R.i < R.list.length) {
    const nx = R.list[R.i]; s.player.health = Math.min(G.st.hp, s.player.health + Math.ceil(G.st.hp / 3));
    later(1.5, () => UI.toast(`Next, ${FOES[nx].n}. ${R.list.length - R.i} to go`, '#c08bff'));
    later(4, () => { if (G.rematch !== r) return; G.fadeTo = { t: .8, fn: () => { G.rematch = { id: nx, hard: r.hard, back: r.back, t0: 0, rush: R }; const RM = ROOMS[BOSSROOM[nx]]; enterRoom(BOSSROOM[nx], 6 * TS, (RM.size[1] - 4) * TS); P.vx = P.vy = 0; P.lock = .5; P.inv = 1; P.face = 1; } }; });
    return true;
  }
  const t = Math.max(1, Math.round((G.time - R.t0) * 10) / 10), n = R.list.length, B = r.hard ? s.bestHard : s.best, best = n > (B.rushN || 0) || t < B.rush; if (best) { B.rush = t; B.rushN = n; }
  s.stats.rematches++; const won = 'rush.won.' + n + (r.hard ? '.hard' : ''); if (!flag(won)) { setFlag(won); const e = r.hard ? n : Math.ceil(n / 2); s.mats.ember += e; later(3, () => UI.toast(`${e} Soul Embers, for the whole rush`, '#ff9a52')); }
  later(1.5, () => UI.banner('The rush is over', `${n} bosses in ${t} seconds${best ? ', your best' : ''}`, 1));
  later(6, () => { if (G.rematch !== r) return; const b = R.back; G.fadeTo = { t: .8, fn: () => { G.rematch = null; enterRoom(b.room, b.x, b.y); P.vx = P.vy = 0; P.lock = .4; } }; }); store(); return true;
}
export function rememberWon(f) { // the boss falls again: keep the time, give a little, and wake back where you were
  const r = G.rematch, s = G.save; if (!r || r.id !== f.k) return false; if (r.rush) return rushOn(f, r); r.won = true; const t = Math.max(1, Math.round((G.time - (r.t0 || G.time)) * 10) / 10), B = r.hard ? s.bestHard : s.best, first = !B[f.k];
  if (first || t < B[f.k]) B[f.k] = t; s.stats.rematches++; if (first) { s.mats.ember += r.hard ? 5 : 2; UI.toast(`${r.hard ? 5 : 2} Soul Embers, for remembering`, '#ff9a52'); }
  later(1.5, () => UI.toast(`${t} ${t === 1 ? 'second' : 'seconds'}${t <= B[f.k] ? ', your best' : ''}`, '#c08bff')); later(5, () => { const b = r.back; G.fadeTo = { t: .8, fn: () => { G.rematch = null; enterRoom(b.room, b.x, b.y); G.P.vx = G.P.vy = 0; G.P.lock = .4; } }; }); store(); return true;
}
// G.felled: what has been beaten or broken, and when. Resting or falling brings it all back; on top of that, each one comes back on its own
// once its time is up (Settings, Enemies return), the next time anyone walks into its room. Bosses and trials stay beaten: they are flags
export const respawnAfter = () => [Infinity, 60, 120][SET.respawn] ?? 120;
class Felled extends Map {
  add(k) { this.set(k, G.time); return this; }
  has(k) { const t = this.get(k); if (t === undefined) return false; if (G.time - t >= respawnAfter()) { this.delete(k); return false; } return true; }
}
export function beginPlay(fresh) { G.felled = new Felled(); G.P = newPlayer(0, 0); G.mode = 'play'; G.stop = 0; G.fadeTo = null; G.time = 0; refresh(); const [id, x, y] = altarSpot(); if (!fresh) G.save.player.health = G.st.hp; enterRoom(id, x, y); clearInput(); if (fresh) { G.P.sit = 1; G.P.idle = 9; G.P.lock = 1.2; later(1.3, () => UI.banner('BONESOUL', 'The Forgotten Graveyard')); } }
export function dieNow() {
  if (G.co) return G.co.down();
  const P = G.P, s = G.save; P.dead = .01; P.atk = null; G.race = null; if (G.rematch) { G.rematch = null; G.boss = null; Snd.music('none'); Snd.play('over'); G.stop = .3; FX.soul(P.x, P.y - 8, '#c08bff', 20); UI.banner('The memory fades', 'Nothing was lost', 1); return; } s.deaths++; if (s.player.shards > 0) s.remains = { room: G.room.id, x: P.safe.x, y: P.safe.y, n: s.player.shards }; s.player.shards = 0; s.player.soul = 0; G.boss = null; Snd.music('none'); Snd.play('over'); G.stop = .3; FX.bones(P.x, P.y - 8, 16); FX.soul(P.x, P.y - 8, '#83dccb', 20); store(); UI.banner('You came apart', s.remains ? 'Your shards are waiting where you fell' : 'It has happened before', 1);
  G.reborn = 2.4;
}
// ---------- the Lantern Stair: a cage on a great rope between stations. The Hallowmere end only works once the quarry end is found ----------
export const stairSpot = id => { for (const rid in ROOMS) for (const [k, x, y, o] of ROOMS[rid].things) if (k === 'stair' && o.id === id) return [rid, x * TS + 8 - 30, (y + 1) * TS]; return null; };
export function ride(id) {
  const P = G.P, other = id === 'hm' ? 'quarry' : 'hm'; setFlag('stair.' + id); if (P.dead || G.fadeTo || G.room.fight.size) return false;
  if (!flag('stair.' + other) && id === 'hm') { Snd.play('no'); UI.toast('The rope runs down into the dark. Nobody has opened the far end', '#a79d8c'); return false; }
  P.vx = 0; P.lock = 9; P.inv = 2; Snd.play('lever'); Snd.play('gate'); quakeLite();
  G.fadeTo = { t: .7, fn: () => { const [room, x, y] = stairSpot(other); setFlag('stair.' + other); enterRoom(room, x, y); P.vx = P.vy = 0; P.lock = .5; P.inv = 1; P.face = 1; Snd.play('gate'); if (other === 'hm' && !flag('door.stairDoor')) UI.toast('The doors are barred from this side. There is a lever', '#f0c457'); store(); } }; return true;
}
const quakeLite = () => { G.shake = Math.max(G.shake, 2); };
export const canTravel = id => id !== G.save.player.altar && flag('altar.' + id) && altarSpot(id)[0] !== 'grave';
export function travel(id) { // from the altar you rest at to any other you have rested at
  const P = G.P, s = G.save; if (!canTravel(id) || P.dead || G.fadeTo || G.room.fight.size || !G.props.some(p => p.k === 'altar' && Math.abs(p.x - P.x) < 48)) return false; P.vx = 0; P.lock = 9; P.inv = 2; P.sit = 1; Snd.play('altar'); FX.soul(P.x, P.y - 8, '#83dccb', 26); FX.ring(P.x, P.y - 12, 40, '#83dccb', .5, 4);
  G.fadeTo = { t: .45, fn: () => { const [room, x, y] = altarSpot(id); s.player.altar = id; s.player.room = room; enterRoom(room, x, y); P.vx = P.vy = 0; P.lock = .6; P.sit = 1; P.inv = 1.5; const a = G.props.find(p => p.k === 'altar'); if (a) { a.lit = 1; a.use = 'Travel'; } FX.soul(P.x, P.y - 8, '#83dccb', 20); Snd.play('soul'); store(); } }; return true;
}
export function rebirth() { const s = G.save; G.felled.clear(); s.player.health = G.st.hp; G.P = newPlayer(0, 0); const [id, x, y] = altarSpot(); enterRoom(id, x, y); G.P.sit = 1; G.P.lock = .7; FX.soul(G.P.x, G.P.y - 6, '#83dccb', 18); Snd.play('altar'); store(); }
export function tick(dt = TICK) {
  const c = G.cam; c.px = c.x; c.py = c.y; G.white = Math.max(0, G.white - dt * 1.6); G.red = Math.max(0, G.red - dt * 2.4); G.shake *= Math.pow(.004, dt); if (G.shake < .2) G.shake = 0; if (G.flashL && (G.flashL.t -= dt) <= 0) G.flashL = null;
  if (G.fadeTo) { G.fade = Math.min(1, G.fade + dt / G.fadeTo.t); if (G.fade >= 1) { const f = G.fadeTo.fn; G.fadeTo = null; f(); snapCam(); } } else G.fade = Math.max(0, G.fade - dt * 3.4);
  if (G.stop > 0) { G.stop -= dt; const P = G.P; P.px = P.x; P.py = P.y; for (const f of G.foes) { f.px = f.x; f.py = f.y; } if (G.co) G.co.still(); return; }
  G.time += dt; G.save.played += dt; for (let i = G.later.length - 1; i >= 0; i--) { const q = G.later[i]; if (!q) continue; q.t -= dt; if (q.t <= 0) { G.later.splice(i, 1); q.fn(); } }
  if (G.reborn > 0) { G.reborn -= dt; if (G.reborn < .5 && !G.fadeTo) G.fadeTo = { t: .4, fn: rebirth }; if (G.fadeTo) G.reborn = 0; }
  updProps(dt); if (G.co) G.co.scope = 'me'; updPlayer(dt); if (G.co) G.co.scope = null; if (G.near && wasHit('use') && !G.P.lock && !G.P.hurt && !G.P.dead) useProp(G.near); updFoes(dt); updShots(dt); FX.upd(dt); for (const o of G.room.doors) o.t = Math.min(1, o.t + dt * 4); cross(); if (G.co) G.co.tick(dt);
  if (G.focus && (G.focus.t -= dt) <= 0) G.focus = null; lookAhead(dt); updZoom(dt); const [x, y] = camGoal(), k = 1 - Math.pow(.004, dt); c.x += (x - c.x) * k; c.y += (y - c.y) * k; c.x = clamp(c.x, 0, Math.max(0, G.room.pw - G.vw)); c.y = clamp(c.y, 0, Math.max(0, G.room.ph - G.vh)); // never past the edge of the room, not even while the view widens
}
