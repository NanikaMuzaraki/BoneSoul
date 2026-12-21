// ---------- room grids, doors and collision ----------
import { ROOMS } from '../data/rooms.js';
import { G, TS, flag } from '../core/state.js';
import { clamp } from '../core/util.js';
export const AIR = 0, SOLID = 1, PLAT = 2, SPIKE = 3, CRACK = 4, DOOR = 5, SKY = 6; // SKY blocks like a wall but is never drawn
const FIGHT_DOORS = ['arenaL', 'keyL']; // open unless a fight shut them
export function buildRoom(id) {
  const d = ROOMS[id], [W, H] = d.size, g = new Uint8Array(W * H), doors = [], cracks = [], open = d.open || '';
  const put = (x, y, w, h, v) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (i >= 0 && j >= 0 && i < W && j < H) g[j * W + i] = v; };
  put(0, 0, W, 2, d.sky ? SKY : SOLID); put(0, 13, W, H - 13, SOLID); put(0, 0, 2, H, SOLID); put(W - 2, 0, 2, H, SOLID);
  if (open.includes('L')) put(0, 9, 2, 4, AIR); if (open.includes('R')) put(W - 2, 9, 2, 4, AIR);
  for (const [k, x, y, w = 1, h = 1, key] of d.shape || []) {
    if (k === 'S') put(x, y, w, h, SOLID); if (k === 'E') put(x, y, w, h, AIR); if (k === 'P') put(x, y, w, 1, PLAT); if (k === 'K') put(x, y, w, 1, SPIKE);
    if (k === 'B') { cracks.push({ id: key, x, y, w, h, hp: 3, gone: false }); if (!flag('wall.' + key)) put(x, y, w, h, CRACK); else cracks[cracks.length - 1].gone = true; }
    if (k === 'D') { const u = []; for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) u.push(g[j * W + i]); doors.push({ id: key, x, y, w, h, u, shut: null, t: 0 }); }
  }
  const r = { id, d, W, H, g, doors, cracks, x: d.at[0] * TS, y: d.at[1] * TS, pw: W * TS, ph: H * TS, fight: new Set() }; setDoors(r, true); return r;
}
export const doorShut = (r, id) => FIGHT_DOORS.includes(id) ? r.fight.has(id) : !flag('door.' + id);
export function setDoors(r, now = false) { // writes doors into the grid
  let changed = false; for (const o of r.doors) { const s = doorShut(r, o.id); if (s === o.shut) continue; o.shut = s; o.t = now ? 1 : 0; changed = true; let n = 0; for (let j = o.y; j < o.y + o.h; j++) for (let i = o.x; i < o.x + o.w; i++, n++) r.g[j * r.W + i] = s ? DOOR : o.u[n]; } return changed;
}
export function breakCrack(r, k) { for (let j = k.y; j < k.y + k.h; j++) for (let i = k.x; i < k.x + k.w; i++) r.g[j * r.W + i] = AIR; k.gone = true; }
export function tileAt(tx, ty, r = G.room) { // past the edge, a wall continues and an opening stays open
  if (tx < 0 || ty < 0 || tx >= r.W || ty >= r.H) { const v = r.g[clamp(ty, 0, r.H - 1) * r.W + clamp(tx, 0, r.W - 1)]; return v === SOLID || v === CRACK || v === DOOR || v === SKY ? v : AIR; } return r.g[ty * r.W + tx];
}
export const blocks = v => v === SOLID || v === CRACK || v === DOOR || v === SKY;
export const solidPx = (x, y) => blocks(tileAt(Math.floor(x / TS), Math.floor(y / TS)));
export const boxHits = (x, y, w, h) => { for (let ty = Math.floor((y - h) / TS); ty <= Math.floor((y - .01) / TS); ty++) for (let tx = Math.floor((x - w / 2) / TS); tx <= Math.floor((x + w / 2 - .01) / TS); tx++) if (blocks(tileAt(tx, ty))) return true; return false; };
export function onSpikes(e) { for (let tx = Math.floor((e.x - e.w / 2 + 1) / TS); tx <= Math.floor((e.x + e.w / 2 - 1) / TS); tx++) { const ty = Math.floor((e.y - 1) / TS); if (tileAt(tx, ty) === SPIKE && e.y > ty * TS + 6) return true; } return false; }
// bodies: x is the middle, y the feet. Moves in small steps, so nothing tunnels through a tile
export function moveBody(e, dt, drop = false) {
  e.wall = 0; e.ceil = false; const was = e.ground; e.ground = false; let dx = e.vx * dt, dy = e.vy * dt;
  if (was && e.ride) { dx += e.ride.vx * dt; } const ride = e.ride; e.ride = null;
  const n = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) / 6)); dx /= n; dy /= n;
  for (let i = 0; i < n; i++) {
    if (dx) { if (!boxHits(e.x + dx, e.y, e.w, e.h)) e.x += dx; else { const s = Math.sign(dx), edge = s > 0 ? Math.floor((e.x + dx + e.w / 2) / TS) * TS - e.w / 2 : (Math.floor((e.x + dx - e.w / 2) / TS) + 1) * TS + e.w / 2; if (!boxHits(edge, e.y, e.w, e.h) && Math.abs(edge - e.x) <= Math.abs(dx) + .5) e.x = edge; e.wall = s; e.vx = 0; dx = 0; } }
    if (dy < 0) { if (!boxHits(e.x, e.y + dy, e.w, e.h)) e.y += dy; else { let ok = false; if (e.nudge) for (const k of [1, -1, 2, -2, 3, -3, 4, -4]) if (!boxHits(e.x + k, e.y + dy, e.w, e.h)) { e.x += k; e.y += dy; ok = true; break; } if (!ok) { e.y = (Math.floor((e.y + dy - e.h) / TS) + 1) * TS + e.h; e.vy = 0; e.ceil = true; dy = 0; } } }
    else if (dy > 0) {
      const ny = e.y + dy, ty = Math.floor((ny - .01) / TS), top = ty * TS; let land = boxHits(e.x, ny, e.w, e.h);
      if (!land && !drop && e.y <= top + .01 && !e.fly) for (let tx = Math.floor((e.x - e.w / 2 + .5) / TS); tx <= Math.floor((e.x + e.w / 2 - .5) / TS); tx++) if (tileAt(tx, ty) === PLAT) land = true;
      let m = null; if (!land && !e.fly && !drop) for (const q of G.movers) if (e.x + e.w / 2 > q.x && e.x - e.w / 2 < q.x + q.w && e.y <= q.y + 3 && ny >= q.y) m = q;
      if (m) { e.y = m.y; e.ride = m; e.ground = true; e.vy = 0; dy = 0; } else if (land) { e.y = top; e.ground = true; e.vy = 0; dy = 0; } else e.y = ny;
    }
  }
  if (!e.ground && ride && was) e.vx += e.fly ? 0 : ride.vx * .5;
}
export const floorAhead = (e, dir, d = 6) => { const tx = Math.floor((e.x + dir * (e.w / 2 + d)) / TS), ty = Math.floor((e.y + 2) / TS), v = tileAt(tx, ty); return blocks(v) || v === PLAT; };
export const sees = (x, y, x2, y2) => { const n = Math.ceil(Math.hypot(x2 - x, y2 - y) / 8) || 1; for (let i = 1; i < n; i++) if (solidPx(x + (x2 - x) * i / n, y + (y2 - y) * i / n)) return false; return true; };
export const groundBelow = (x, y) => { let ty = Math.floor(y / TS); for (let i = 0; i < 20; i++, ty++) { const v = tileAt(Math.floor(x / TS), ty); if (blocks(v) || v === PLAT) return ty * TS; } return y; };
