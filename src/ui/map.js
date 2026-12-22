// ---------- the map, drawn from the same shapes the rooms are built from ----------
// Two views: the area you are in, or the whole world. Scroll or use + and - to zoom, drag to pan.
// The first six regions draw every room you walk through. The new areas need their map, and a Quill to sketch what you have seen (see sketch() in progress.js).
import { ROOMS, REGIONS } from '../data/rooms.js';
import { AREAS, AREA, areaOf, onMap, TIERS } from '../data/areas.js';
import { clamp } from '../core/util.js';
import { G, TS, flag } from '../core/state.js';
import { buildRoom, SOLID, PLAT } from '../world/tiles.js';
import { mapOwned, drawn } from '../systems/progress.js';
import { leadsIn, visitorAt } from '../systems/leads.js';
export const MAPV = { view: 'area', k: 1, px: 0, py: 0, chests: true, area: null };
const _shape = {};
const shape = id => _shape[id] || (_shape[id] = (() => { const r = buildRoom(id), a = []; for (let y = 0; y < r.H; y++) for (let x = 0; x < r.W; x++) { const v = r.g[y * r.W + x]; if (v !== SOLID && v !== 4 && v !== 6 && v !== 8 && v < 10) a.push([x, y, v === PLAT]); } return a; })());
const COL = { yard: ['#3d4d66', '#5d7391'], high: ['#3a5f60', '#5d8a86'], crypt: ['#4a3d5c', '#6e5d84'], grove: ['#38573f', '#5d8a5a'], sea: ['#2f5674', '#4f86a8'], ash: ['#6b3f2e', '#a8623c'], frost: ['#56728c', '#8fb4cc'], soul: ['#6b5596', '#a88bd0'], moss: ['#2f5a4e', '#5fa58a'], city: ['#3b4055', '#8d93a8'], quarry: ['#5a4a3c', '#c2a988'], fen: ['#323d34', '#748268'], docks: ['#2b4148', '#6f969a'], slag: ['#5a2a22', '#c8603a'], gale: ['#4a5a6e', '#a8bcd0'], bay: ['#2e4a5c', '#8ab4c4'], citadel: ['#5a4a38', '#d2bf94'] };
const FIGHT = ['arenaL', 'arenaR', 'keyL', 'loomL', 'briarL', 'briarR', 'choirL', 'ringL', 'ringR', 'anvilL', 'smithL', 'smithR', 'fontL', 'abbessL', 'abbessR', 'mirrorL', 'kingL', 'kingR', 'motherL', 'motherR', 'ninthL', 'ninthR', 'provostL', 'provostR', 'nameL', 'nameR', 'mossL', 'mossR', 'works', 'hull', 'furnace', 'eyrie', 'proving'];
// how a room shows: 2 seen or drawn, 1 faint (on a map you own, not walked yet), 0 not at all
export function showsAs(id) {
  const R = ROOMS[id], s = G.save, a = areaOf(R); if (!a || !onMap(R)) return 0; const here = G.room && G.room.id === id;
  if (!a.sketch) { if (s.rooms[id]) return 2; return s.keys.includes(a.map) && !R.secret ? 1 : 0; }
  if (!mapOwned(a.id)) return 0; if (drawn(id)) return 2; return R.secret && !here ? 0 : 1;
}
export const areaHere = () => MAPV.area || (G.room && G.room.d.region) || 'yard';
function mapFrame(c, list) { // the zoom and offset that fit these rooms, times the player's own zoom and pan
  const x0 = Math.min(...list.map(R => R.at[0])), y0 = Math.min(...list.map(R => R.at[1])), w = Math.max(...list.map(R => R.at[0] + R.size[0])) - x0, h = Math.max(...list.map(R => R.at[1] + R.size[1])) - y0;
  const fit = Math.min((c.width - 10) / w, (c.height - 44) / h), base = MAPV.view === 'area' ? Math.min(4, Math.max(1, Math.floor(fit))) : fit, Z = clamp(base * MAPV.k, .15, 12);
  return { Z, ox: Math.round(c.width / 2 - (x0 + w / 2 + MAPV.px) * Z), oy: Math.round((c.height + 24) / 2 - (y0 + h / 2 + MAPV.py) * Z) };
}
export function drawMap(c) {
  if (!c) return; const g = c.getContext('2d'), s = G.save, reg = areaHere(), world = MAPV.view === 'world'; g.clearRect(0, 0, c.width, c.height);
  const ids = Object.keys(ROOMS).filter(id => (world || (ROOMS[id].region || 'yard') === reg) && showsAs(id)); const all = Object.keys(ROOMS).filter(id => world || (ROOMS[id].region || 'yard') === reg);
  g.font = '600 13px "Iowan Old Style", Palatino, Georgia, serif'; g.textAlign = 'left'; g.fillStyle = '#a79d8c'; const A = AREA[reg];
  g.fillText(world ? 'The whole world' : `${A.n}  ·  ${TIERS[A.tier]}${A.act > 1 ? `  ·  Act ${A.act}` : ''}`, 8, 16);
  if (!ids.length) { g.textAlign = 'center'; g.fillStyle = '#a79d8c'; g.fillText(A.sketch && !mapOwned(reg) ? `You have no map of ${A.n} yet. ${/^Found/.test(A.src) ? A.src + '.' : A.src + ' sells one.'}` : 'Nothing here is on a map yet.', c.width / 2, c.height / 2); return; }
  const { Z, ox, oy } = mapFrame(c, (ids.length ? ids : all).map(id => ROOMS[id])); MAPV.Z = Z; const names = [], tiny = Z < 1.6;
  for (const id of ids) { const R = ROOMS[id], how = showsAs(id), X = ox + R.at[0] * Z, Y = oy + R.at[1] * Z, W = R.size[0] * Z, H = R.size[1] * Z, here = G.room && G.room.id === id, C = COL[R.biome] || COL.yard;
    if (X > c.width || Y > c.height || X + W < 0 || Y + H < 0) continue; g.globalAlpha = how === 2 ? 1 : .35;
    if (tiny) { g.fillStyle = here ? C[1] : C[0]; g.fillRect(X, Y, Math.max(1, W), Math.max(1, H)); } else for (const [x, y, p] of shape(id)) { g.fillStyle = p ? C[1] : here ? C[1] : C[0]; g.fillRect(X + x * Z, Y + y * Z, Z, p ? Math.min(2, Z) : Z); }
    g.globalAlpha = 1; if (how < 2 && !here) continue;
    const dot = (x, y, col, r = 5) => { r = Math.max(2, Math.min(r, r * Z / 3)); g.fillStyle = '#120f1a'; g.beginPath(); g.arc(X + x * Z, Y + y * Z, r + 2, 0, 7); g.fill(); g.fillStyle = col; g.beginPath(); g.arc(X + x * Z, Y + y * Z, r, 0, 7); g.fill(); };
    const box = (x, y, col) => { const r = Math.max(3, Math.min(6, 2 * Z)); g.fillStyle = '#120f1a'; g.fillRect(X + x * Z - r - 2, Y + y * Z - r - 2, r * 2 + 4, r * 2 + 4); g.fillStyle = col; g.fillRect(X + x * Z - r, Y + y * Z - r, r * 2, r * 2); };
    for (const [k, x, y, o] of R.things) { if (k === 'altar') { dot(x, y - 1, '#ffc27a'); if (flag('altar.' + o.id)) { g.strokeStyle = '#ffc27a'; g.lineWidth = 1.5; g.beginPath(); g.arc(X + x * Z, Y + (y - 1) * Z, Math.max(5, Math.min(9, 3 * Z)), 0, 7); g.stroke(); } }
      if (k === 'npc') { if (o.npc === 'smith') box(x, y - 1, '#ff9a52'); else if (o.npc === 'collector') box(x, y - 1, '#f0c457'); else dot(x, y - 1, '#ad78cc'); }
      if (k === 'boss' && !flag('boss.' + o.id)) dot(x, y - 2, '#ff8b74', 6); if (k === 'stair') box(x, y - 2, flag('stair.' + o.id) ? '#9fd0ff' : '#4a5a70'); if (k === 'chest' && MAPV.chests && G.save.keys.includes('pinChests') && !flag('got.' + id + '.chest.' + o.id)) box(x, y - 1, '#d9c9a3'); }
    for (const q of R.shape) if (q[0] === 'D' && !FIGHT.includes(q[5]) && !(/^act\d/.test(q[5]) ? (s.actState || 1) >= +q[5][3] : flag('door.' + q[5]))) dot(q[1] + q[3] / 2, q[2] + q[4] / 2, /^act\d/.test(q[5]) ? '#9fd0ff' : '#f0c457', 4);
    for (const q of leadsIn(id)) if (q.k !== 'D') dot(q.x, q.y, q.can ? '#7dff9a' : '#8a7f95', 4); // something in the way: green once you can open it
    for (const [k, x, y] of R.things) if (k === 'waylight') { const lit = flag('waylight.' + id); if (lit && visitorAt(id)) dot(x, y - 1, '#d9fff0', 5); else box(x, y - 1, lit ? '#ffd08a' : '#5a4d3a'); }
    if (s.remains && s.remains.room === id) dot(s.remains.x / TS, s.remains.y / TS - .8, '#fffbea', 5);
    if (G.co) for (const m of G.co.mates.values()) if (m.on && m.room === id) dot(m.x / TS, m.y / TS - .8, m.eye); if (here && G.P) { dot(G.P.x / TS, G.P.y / TS - .8, '#fffbea', 8); dot(G.P.x / TS, G.P.y / TS - .8, '#5fe3d0', 6); } // you: ringed in white, so a friend in the same colour never looks like you
    if (!tiny && how === 2) names[here ? 'unshift' : 'push']([R.n, X + W / 2, Y, H, here]);
  }
  if (G.co) for (const m of G.co.mates.values()) if (m.on && m.room && ROOMS[m.room] && !ids.includes(m.room) && (world || (ROOMS[m.room].region || 'yard') === reg)) { const R = ROOMS[m.room], X = ox + R.at[0] * Z + m.x / TS * Z, Y = oy + R.at[1] * Z + m.y / TS * Z; g.fillStyle = m.eye; g.beginPath(); g.arc(X, Y, 5, 0, 7); g.fill(); } // a friend in a room you cannot see yet still shows
  const used = []; g.textAlign = 'center'; const label = (n, x, y, h, here, col) => { const w = g.measureText(n).width / 2 + 3, X = clamp(x, w, c.width - w), at = [y - 3, y + h + 12, y - 17, y + h + 26, y - 31, y + h + 40, y - 45].find(Y => Y > 28 && Y < c.height - 3 && !used.some(u => Math.abs(u[0] - X) < u[2] + w && Math.abs(u[1] - Y) < 13)); if (!at) return; used.push([X, at, w]); g.fillStyle = col || (here ? '#efe4c6' : '#a79d8c'); g.lineWidth = 3; g.lineJoin = 'round'; g.strokeStyle = '#120f1a'; g.strokeText(n, X, at); g.fillText(n, X, at); };
  if (world && Z < 2.2) { for (const a of AREAS) { const L = ids.filter(id => (ROOMS[id].region || 'yard') === a.id).map(id => ROOMS[id]); if (!L.length) continue; const x0 = Math.min(...L.map(R => R.at[0])), x1 = Math.max(...L.map(R => R.at[0] + R.size[0])), y0 = Math.min(...L.map(R => R.at[1])), y1 = Math.max(...L.map(R => R.at[1] + R.size[1])); label(a.n, ox + (x0 + x1) / 2 * Z, oy + y0 * Z, (y1 - y0) * Z, a.id === (G.room && G.room.d.region), a.id === (G.room && G.room.d.region) ? '#efe4c6' : '#c9b98f'); } }
  else for (const [n, x, y, h, here] of names) label(n, x, y, h, here); // each name takes the nearest free place. The room you are in goes first
}
export function wireMap(c, redraw) { // scroll to zoom, drag to pan
  if (!c || c.wired) return; c.wired = 1; let drag = null, gap = 0; const on = new Map(), k = () => c.width / c.getBoundingClientRect().width;
  c.addEventListener('wheel', e => { e.preventDefault(); MAPV.k = clamp(MAPV.k * (e.deltaY < 0 ? 1.2 : 1 / 1.2), .3, 8); redraw(); }, { passive: false });
  const apart = () => { const [a, b] = [...on.values()]; return Math.hypot(a.x - b.x, a.y - b.y); }; // two fingers: pinch to zoom
  c.addEventListener('pointerdown', e => { on.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (on.size === 2) { drag = null; gap = apart(); return; } drag = { x: e.clientX, y: e.clientY, px: MAPV.px, py: MAPV.py }; c.setPointerCapture(e.pointerId); });
  c.addEventListener('pointermove', e => { if (on.has(e.pointerId)) on.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (on.size === 2) { const d = apart(); if (gap > 0) MAPV.k = clamp(MAPV.k * d / gap, .3, 8); gap = d; redraw(); return; } if (!drag || !MAPV.Z) return; MAPV.px = drag.px - (e.clientX - drag.x) * k() / MAPV.Z; MAPV.py = drag.py - (e.clientY - drag.y) * k() / MAPV.Z; redraw(); });
  for (const n of ['pointerup', 'pointercancel']) c.addEventListener(n, e => { on.delete(e.pointerId); drag = null; });
}
export const mapReset = () => { MAPV.k = 1; MAPV.px = MAPV.py = 0; MAPV.area = null; };
