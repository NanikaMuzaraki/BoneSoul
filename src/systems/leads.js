// ---------- leads: what the player has seen and could not get past. The journal lists them and the map marks them ----------
import { G, flag } from '../core/state.js';
import { ROOMS } from '../data/rooms.js';
import { LIGHTS } from '../data/ways.js';
import { areaOf } from '../data/areas.js';
const LEAD = { // shape: [what it is, the skill that opens it]. Nothing here names a hidden wall
  V: ['A pale veil', 'dash'], C: ['A floor of black glass', 'breaker'], I: ['A wall of ice', 'breath'], B: ['A cracked wall', ''], D: ['A barred way', 'way']
};
const wayDoor = k => typeof k === 'string' && k.startsWith('way.');
// everything still in the way in one room: { k, x, y, n: what, can: the player can open it now }
export function leadsIn(id) {
  const L = [], seen = new Set(), s = G.save; for (const [k, x, y, w = 1, h = 1, key] of ROOMS[id].shape || []) {
    const T = LEAD[k]; if (!T || k === 'D' && !wayDoor(key) || seen.has(k + (key || ''))) continue; const skill = T[1];
    if (k === 'V' ? s.abilities.includes('dash') : flag((k === 'D' ? 'door.' : 'wall.') + key)) continue; seen.add(k + (key || ''));
    L.push({ k, x: x + w / 2, y: y + h / 2, n: T[0], lever: k === 'D' && ROOMS[id].things.some(t => t[0] === 'lever' && t[3].door === key), can: k === 'B' || k !== 'D' && s.abilities.includes(skill) });
  } return L;
}
export function leads() { // the newest chances first: what can be opened now, then what is still closed
  const out = []; for (const id of Object.keys(G.save.rooms)) if (ROOMS[id]) for (const q of leadsIn(id)) out.push({ ...q, id, room: ROOMS[id].n, area: areaOf(ROOMS[id]).n }); return out.sort((a, b) => b.can - a.can);
}
export const leadsFor = skill => { const k = { dash: 'V', breaker: 'C', breath: 'I' }[skill]; return k ? Object.keys(G.save.rooms).filter(id => ROOMS[id] && (ROOMS[id].shape || []).some(q => q[0] === k && (k === 'V' || !flag('wall.' + q[5])))) : []; };
// ---------- waylights ----------
export const lightsLit = () => LIGHTS.filter(l => flag('waylight.' + l[0])).length;
export const lightsOf = area => LIGHTS.filter(l => (ROOMS[l[0]].region || 'yard') === area);
export const bossCount = () => Object.keys(G.save.flags).filter(k => k.startsWith('boss.') && G.save.flags[k]).length;
// a light draws someone in once another boss has fallen since it was lit
export const visitorAt = id => flag('waylight.' + id) && !flag('guest.' + id) && bossCount() >= G.save.flags['waylight.' + id];
export function nearestSecret(from) { // the closest unopened chest, or way that is still barred, for a waylight to point at
  const R = ROOMS[from], a = R.region || 'yard', mid = q => [q.at[0] + q.size[0] / 2, q.at[1] + q.size[1] / 2], [x, y] = mid(R); let best = null, bd = 1e9;
  for (const id in ROOMS) { const q = ROOMS[id]; if (id === from || (q.region || 'yard') !== a || q.showOnMap === false || (q.act || 1) > (G.save.actState || 1) || G.save.rooms[id]) continue; const chest = q.things.some(t => ['chest', 'cache', 'memory', 'fragment'].includes(t[0])); const [u, v] = mid(q), d = Math.hypot(u - x, v - y) - (chest ? 40 : 0); if (d < bd) { bd = d; best = [q, u - x, v - y, chest]; } }
  if (!best) return ''; const [q, u, v, chest] = best, side = Math.abs(u) > 12 ? (u > 0 ? 'east' : 'west') : '', up = Math.abs(v) > 8 ? (v > 0 ? 'below' : 'above') : ''; return `Something ${chest ? 'glints' : 'waits'} ${[up, side && (up ? 'to the ' : 'further ') + side].filter(Boolean).join(', ') || 'close by'}`;
}
export const GUESTS = [
  'I saw it from three rooms away. I had stopped looking for lights.', 'I was going to turn back here. Then there was a lamp.', 'Did you climb all the way up there for a stranger? Take this.', 'My brother went ahead. If he passed your light, he is all right.',
  'I have walked by this spot for years. It never had a corner before.', 'You can sit under it and hear nothing at all. It is lovely.', 'The big one fell, and the road went quiet. So I came to see it.', 'I counted your lights on the way. I lost count, happily.',
  'I keep the moths company. They say thank you.', 'I found this on the road. It is yours, I think. Most things are, lately.'
];
