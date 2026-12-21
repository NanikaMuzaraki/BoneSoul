// ---------- the map, drawn from the same shapes the rooms are built from ----------
import { ROOMS } from '../data/rooms.js';
import { G, TS, flag } from '../core/state.js';
import { buildRoom, SOLID, PLAT, doorShut } from '../world/tiles.js';
const _shape = {};
const shape = id => _shape[id] || (_shape[id] = (() => { const r = buildRoom(id), a = []; for (let y = 0; y < r.H; y++) for (let x = 0; x < r.W; x++) { const v = r.g[y * r.W + x]; if (v !== SOLID && v !== 4 && v !== 6) a.push([x, y, v === PLAT]); } return a; })());
export function drawMap(c) {
  const g = c.getContext('2d'), Z = 4, ox = 8, oy = 98; g.clearRect(0, 0, c.width, c.height); const s = G.save, known = s.keys.includes('map'); g.font = '600 13px "Iowan Old Style", Palatino, Georgia, serif'; g.textAlign = 'center';
  for (const id in ROOMS) { const R = ROOMS[id], seen = s.rooms[id]; if (!seen && (!known || R.secret)) continue; const X = ox + R.at[0] * Z, Y = oy + R.at[1] * Z, W = R.size[0] * Z, H = R.size[1] * Z, here = G.room && G.room.id === id;
    g.globalAlpha = seen ? 1 : .35; const C = { yard: ['#3d4d66', '#5d7391'], high: ['#3a5f60', '#5d8a86'], crypt: ['#4a3d5c', '#6e5d84'] }[R.biome]; for (const [x, y, p] of shape(id)) { g.fillStyle = p ? C[1] : here ? C[1] : C[0]; g.fillRect(X + x * Z, Y + y * Z, Z, p ? 2 : Z); } g.globalAlpha = 1; if (!seen) continue;
    const dot = (x, y, col, r = 5) => { g.fillStyle = '#120f1a'; g.beginPath(); g.arc(X + x * Z, Y + y * Z, r + 2, 0, 7); g.fill(); g.fillStyle = col; g.beginPath(); g.arc(X + x * Z, Y + y * Z, r, 0, 7); g.fill(); };
    for (const [k, x, y, o] of R.things) { if (k === 'altar') dot(x, y - 1, '#ffc27a'); if (k === 'npc') dot(x, y - 1, '#ad78cc'); if (k === 'boss' && !flag('boss.' + o.id)) dot(x, y - 2, '#ff8b74', 6); } for (const q of R.shape) if (q[0] === 'D' && !['arenaL', 'arenaR', 'keyL'].includes(q[5]) && !flag('door.' + q[5])) dot(q[1] + q[3] / 2, q[2] + q[4] / 2, '#f0c457', 4); if (s.remains && s.remains.room === id) dot(s.remains.x / TS, s.remains.y / TS - 1, '#fffbea', 4);
    if (G.co) for (const m of G.co.mates.values()) if (m.on && m.room === id) dot(m.x / TS, m.y / TS - .8, m.eye); if (here && G.P) dot(G.P.x / TS, G.P.y / TS - .8, '#5fe3d0', 6); if (known || here) { g.fillStyle = here ? '#efe4c6' : '#a79d8c'; g.fillText(R.n, X + W / 2, Y - 3); } }
}
