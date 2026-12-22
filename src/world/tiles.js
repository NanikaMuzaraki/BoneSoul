// ---------- room grids, doors and collision ----------
import { ROOMS } from '../data/rooms.js';
import '../data/ways.js';
import '../data/city.js';
import './tidy.js';
import { G, TS, flag } from '../core/state.js';
import { clamp } from '../core/util.js';
export const AIR = 0, SOLID = 1, PLAT = 2, SPIKE = 3, CRACK = 4, DOOR = 5, SKY = 6, VEIL = 7, SLAB = 8, LAVA = 9, ICE = 10, GOLD = 11, VIOLET = 12, SLAG = 13, FANG = 14; // SLAG burns like lava, but Ember Stride walks on top of it // SKY blocks like a wall but is never drawn. VEIL lets only a Phantom Dash through
const FIGHT_DOORS = ['works', 'hull', 'furnace', 'eyrie', 'proving', 'mossL', 'mossR', 'arenaL', 'keyL', 'loomL', 'briarL', 'choirL', 'ringL', 'anvilL', 'smithL', 'fontL', 'abbessL', 'mirrorL', 'kingL', 'motherL', 'ninthL', 'provostL', 'nameL']; // open unless a fight shut them
export function buildRoom(id) {
  const d = ROOMS[id], [W, H] = d.size, g = new Uint8Array(W * H), doors = [], cracks = [], veils = [], water = [], lava = [], ash = [], glaze = [], wind = [], twin = [], slag = [], draft = [], ropes = [], open = d.open || '', F = H - 4; // F: the floor row, 13 in a standard room
  const put = (x, y, w, h, v) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (i >= 0 && j >= 0 && i < W && j < H) g[j * W + i] = v; };
  put(0, 0, W, 2, d.sky ? SKY : SOLID); put(0, F, W, 4, SOLID); put(0, 0, 2, H, SOLID); put(W - 2, 0, 2, H, SOLID);
  if (open.includes('L')) put(0, F - 4, 2, 4, AIR); if (open.includes('R')) put(W - 2, F - 4, 2, 4, AIR);
  for (const [k, x, y, w = 1, h = 1, key] of d.shape || []) {
    if (k === 'S') put(x, y, w, h, SOLID); if (k === 'E') put(x, y, w, h, AIR); if (k === 'P') put(x, y, w, 1, PLAT); if (k === 'K') put(x, y, w, 1, SPIKE); if (k === 'F') put(x, y, w, 1, FANG); if (k === 'V') { put(x, y, w, h, VEIL); veils.push({ x, y, w, h }); }
    if (k === 'W') water.push({ x, y, w, h, deep: key === 'deep' }); // deep water pushes you back up without the Tide Lung
    if (k === 'Q') { put(x, y, w, h, SLAG); slag.push({ x, y, w, h }); }
    if (k === 'R') ropes.push({ x, y, w, h }); // hold up to climb
    if (k === 'U') draft.push({ x, y, w, h }); // rising air: the Gale Cloak rides it up
    if (k === 'L') { put(x, y, w, h, LAVA); lava.push({ x, y, w, h }); }
    if (k === 'A') { put(x, y, w, 1, PLAT); ash.push({ x, y, w, t: 0, gone: 0 }); }
    if (k === 'Y') { put(x, y, w, h, key ? VIOLET : GOLD); twin.push({ x, y, w, h, k: key ? 1 : 0 }); }
    if (k === 'G') glaze.push({ x, y, w });
    if (k === 'N') wind.push({ x, y, w, h, dir: key || 1 });
    if (k === 'I') { cracks.push({ id: key, x, y, w, h, hp: 1, gone: flag('wall.' + key), ice: true }); if (!flag('wall.' + key)) put(x, y, w, h, ICE); }
    if (k === 'C') { const u = []; for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) u.push(g[j * W + i]); cracks.push({ id: key, x, y, w, h, hp: 1, gone: flag('wall.' + key), slab: true, u }); if (!flag('wall.' + key)) put(x, y, w, h, SLAB); }
    if (k === 'H') put(x, y, w, h, flag('wall.' + key) ? AIR : SOLID); // a hidden wall: plain rock until the Truesight Bell rings beside it (prop truebell)
    if (k === 'B') { cracks.push({ id: key, x, y, w, h, hp: 3, gone: false }); if (!flag('wall.' + key)) put(x, y, w, h, CRACK); else { put(x, y, w, h, AIR); cracks[cracks.length - 1].gone = true; } } // once broken it stays open, also in a room's outer wall
    if (k === 'D') { const u = []; for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) u.push(g[j * W + i]); doors.push({ id: key, x, y, w, h, u, shut: null, t: 0 }); }
  }
  for (const q of ropes) for (let k = 1; k < q.h; k++) if (g[(q.y + k) * W + q.x] === SOLID || g[(q.y + k) * W + q.x + q.w - 1] === SOLID) { q.h = k; break; } // a rope ends where rock begins
  const r = { id, d, W, H, g, doors, cracks, veils, water, lava, ash, glaze, wind, twin, slag, draft, ropes, tide: 0, x: d.at[0] * TS, y: d.at[1] * TS, pw: W * TS, ph: H * TS, fight: new Set() }; setDoors(r, true); return r;
}
export const doorShut = (r, id) => FIGHT_DOORS.includes(id) ? r.fight.has(id) : /^act\d/.test(id) ? (G.save.actState || 1) < +id[3] : id.startsWith('way.') && r.fight.size ? true : !flag('door.' + id); // act2..., act3...: open from that act on
export function setDoors(r, now = false) { // writes doors into the grid
  let changed = false; for (const o of r.doors) { const s = doorShut(r, o.id); if (s === o.shut) continue; o.shut = s; o.t = now ? 1 : 0; changed = true; let n = 0; for (let j = o.y; j < o.y + o.h; j++) for (let i = o.x; i < o.x + o.w; i++, n++) r.g[j * r.W + i] = s ? DOOR : o.u[n]; } return changed;
}
export function breakCrack(r, k) { let n = 0; for (let j = k.y; j < k.y + k.h; j++) for (let i = k.x; i < k.x + k.w; i++, n++) r.g[j * r.W + i] = k.u ? k.u[n] : AIR; k.gone = true; }
export function updAsh(r, bodies, dt) { // boards of pressed ash: they give way under whoever stands on them, and gather again
  for (const a of r.ash) { const Y = a.y * TS, on = !a.gone && bodies.some(p => !p.dead && p.ground && Math.abs(p.y - Y) < 2 && p.x > a.x * TS - 4 && p.x < (a.x + a.w) * TS + 4); if (a.gone) { a.gone -= dt; if (a.gone <= 0 && !bodies.some(p => p.y > Y && p.y - p.h < Y + 6 && p.x > a.x * TS - 6 && p.x < (a.x + a.w) * TS + 6)) { a.gone = a.t = 0; for (let i = 0; i < a.w; i++) r.g[a.y * r.W + a.x + i] = PLAT; } else a.gone = Math.max(.01, a.gone); } else if (on || a.t > 0) { a.t += dt; if (a.t > .65) { a.gone = 2.2; for (let i = 0; i < a.w; i++) r.g[a.y * r.W + a.x + i] = AIR; return a; } } } return null;
}
export function tileAt(tx, ty, r = G.room) { // past the edge, a wall continues and an opening stays open
  if (tx < 0 || ty < 0 || tx >= r.W || ty >= r.H) { const v = r.g[clamp(ty, 0, r.H - 1) * r.W + clamp(tx, 0, r.W - 1)]; return blocks(v) ? v : AIR; } return r.g[ty * r.W + tx];
}
export const blocks = v => v === SOLID || v === CRACK || v === DOOR || v === SKY || v === VEIL || v === SLAB || v === ICE || v === GOLD || v === VIOLET;
export const onTwin = e => { const ty = Math.floor((e.y + 2) / TS); for (let tx = Math.floor((e.x - e.w / 2) / TS); tx <= Math.floor((e.x + e.w / 2 - .01) / TS); tx++) { const v = tileAt(tx, ty); if (v === GOLD || v === VIOLET) return true; } return false; };
export const wetAt = (x, y, r = G.room) => r.water.some(q => x >= q.x * TS && x < (q.x + q.w) * TS && y >= q.y * TS && y < (q.y + q.h) * TS);
export const deepAt = (x, y, r = G.room) => r.water.some(q => q.deep && x >= q.x * TS && x < (q.x + q.w) * TS && y >= q.y * TS && y < (q.y + q.h) * TS);
export const draftAt = (e, r = G.room) => r.draft.some(q => e.x >= q.x * TS && e.x < (q.x + q.w) * TS && e.y - 7 >= q.y * TS && e.y - 7 < (q.y + q.h) * TS);
export const ropeAt = (e, r = G.room) => r.ropes.find(q => Math.abs(e.x - (q.x + q.w / 2) * TS) < 9 && e.y > q.y * TS + 1 && e.y - 10 < (q.y + q.h) * TS) || null;
export const grips = (e, dir) => [3, 11].every(k => { const v = tileAt(Math.floor((e.x + dir * (e.w / 2 + 1.5)) / TS), Math.floor((e.y - k) / TS)); return v === SOLID || v === CRACK || v === DOOR || v === SLAB; }); // a wall that bone can hold on to
export const slickAt = e => G.room.glaze.some(q => Math.abs(e.y - q.y * TS) < 3 && e.x >= q.x * TS && e.x < (q.x + q.w) * TS); // glazed floor underfoot
export const gust = t => clamp(Math.sin(t * 1.25) * 1.7 - .3, 0, 1); // the wind comes and goes. The picture uses it too
export const windAt = e => { let v = 0; for (const q of G.room.wind) if (e.x >= q.x * TS && e.x < (q.x + q.w) * TS && e.y - 7 >= q.y * TS && e.y - 7 < (q.y + q.h) * TS) v += q.dir * 74 * gust(G.time); return v; };
export const solidPx = (x, y) => blocks(tileAt(Math.floor(x / TS), Math.floor(y / TS)));
// gold blocks stop a skeleton in the living world, violet ones after a Soul Shift. Everything without a "shift" is stopped by both
export const boxHits = (x, y, w, h, phase, shift) => { for (let ty = Math.floor((y - h) / TS); ty <= Math.floor((y - .01) / TS); ty++) for (let tx = Math.floor((x - w / 2) / TS); tx <= Math.floor((x + w / 2 - .01) / TS); tx++) { const v = tileAt(tx, ty); if (blocks(v) && !(phase && v === VEIL) && !(shift !== undefined && v === (shift ? GOLD : VIOLET))) return true; } return false; };
export function onSpikes(e) { for (let tx = Math.floor((e.x - e.w / 2 + 1) / TS); tx <= Math.floor((e.x + e.w / 2 - 1) / TS); tx++) { const ty = Math.floor((e.y - 1) / TS); const v = tileAt(tx, ty); if ((v === SPIKE || v === LAVA || v === SLAG && !e.ember) && e.y > ty * TS + 6) return true; const hy = Math.floor((e.y - e.h) / TS); if (tileAt(tx, hy) === FANG && e.y - e.h < hy * TS + 15) return true; } return false; }
// bodies: x is the middle, y the feet. Moves in small steps, so nothing tunnels through a tile
export function moveBody(e, dt, drop = false) {
  e.wall = 0; e.ceil = false; const was = e.ground; e.ground = false; let dx = e.vx * dt, dy = e.vy * dt;
  if (was && e.ride) { dx += e.ride.vx * dt; if (e.ride.lift && !e.ride.wait) dy += e.ride.vy * dt; } const ride = e.ride; e.ride = null;
  const n = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) / 6)); dx /= n; dy /= n;
  for (let i = 0; i < n; i++) {
    if (dx) { if (!boxHits(e.x + dx, e.y, e.w, e.h, e.phase, e.shift)) e.x += dx; else { const s = Math.sign(dx), edge = s > 0 ? Math.floor((e.x + dx + e.w / 2) / TS) * TS - e.w / 2 : (Math.floor((e.x + dx - e.w / 2) / TS) + 1) * TS + e.w / 2; if (!boxHits(edge, e.y, e.w, e.h, e.phase, e.shift) && Math.abs(edge - e.x) <= Math.abs(dx) + .5) e.x = edge; e.wall = s; e.vx = 0; dx = 0; } }
    if (dy < 0) { if (!boxHits(e.x, e.y + dy, e.w, e.h, e.phase, e.shift)) e.y += dy; else { let ok = false; if (e.nudge) for (const k of [1, -1, 2, -2, 3, -3, 4, -4]) if (!boxHits(e.x + k, e.y + dy, e.w, e.h, false, e.shift)) { e.x += k; e.y += dy; ok = true; break; } if (!ok) { e.y = (Math.floor((e.y + dy - e.h) / TS) + 1) * TS + e.h; e.vy = 0; e.ceil = true; dy = 0; } } }
    else if (dy > 0) {
      const ny = e.y + dy, ty = Math.floor((ny - .01) / TS), top = ty * TS; let land = boxHits(e.x, ny, e.w, e.h, e.phase, e.shift);
      if (!land && !drop && e.y <= top + .01 && !e.fly) for (let tx = Math.floor((e.x - e.w / 2 + .5) / TS); tx <= Math.floor((e.x + e.w / 2 - .5) / TS); tx++) { const v = tileAt(tx, ty); if (v === PLAT || v === SLAG && e.ember) land = true; }
      let m = null; if (!e.fly && !drop) for (const q of G.movers) if (!q.off && e.x + e.w / 2 > q.x && e.x - e.w / 2 < q.x + q.w && e.y <= q.y + 3 && ny >= q.y) m = q;
      if (m && (!land || m.y <= top + .5)) { e.y = m.y; e.ride = m; e.ground = true; e.vy = 0; dy = 0; } else if (land) { e.y = top; e.ground = true; e.vy = 0; dy = 0; } else e.y = ny;
    }
  }
  if (!e.ground && ride && ride.lift && !ride.off && was && e.vy >= 0 && Math.abs(e.y - ride.y) < 5 && e.x + e.w / 2 > ride.x && e.x - e.w / 2 < ride.x + ride.w && !boxHits(e.x, ride.y, e.w, e.h, e.phase, e.shift)) { e.y = ride.y; e.ground = true; e.ride = ride; e.vy = 0; } // a lift carries whoever stands on it, up as well as down
  if (!e.ground && ride && was) e.vx += e.fly ? 0 : ride.vx * .5;
}
export const floorAhead = (e, dir, d = 6) => { const tx = Math.floor((e.x + dir * (e.w / 2 + d)) / TS), ty = Math.floor((e.y + 2) / TS), v = tileAt(tx, ty); return blocks(v) || v === PLAT; };
export const sees = (x, y, x2, y2) => { const n = Math.ceil(Math.hypot(x2 - x, y2 - y) / 8) || 1; for (let i = 1; i < n; i++) if (solidPx(x + (x2 - x) * i / n, y + (y2 - y) * i / n)) return false; return true; };
export const groundBelow = (x, y) => { let ty = Math.floor(y / TS); for (let i = 0; i < 20; i++, ty++) { const v = tileAt(Math.floor(x / TS), ty); if (blocks(v) || v === PLAT) return ty * TS; } return y; };
