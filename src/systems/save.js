// ---------- three save slots in LocalStorage, checked and repaired when read ----------
import { G, SET, DEFAULT_SET } from '../core/state.js';
import { ROOMS } from '../data/rooms.js';
import { BONES, CHARMS, WEAPONS, SLOTS, ABILITIES, MEMORIES, NOTCHES } from '../data/items.js';
export const SAVE_V = 1, SLOT_COUNT = 3; const KEY = i => `bonesoul.adventure.${i}`, SKEY = 'bonesoul.adventure.settings';
export const freshSave = () => ({ version: SAVE_V, created: Date.now(), played: 0, at: 0, deaths: 0, player: { health: 5, soul: 0, shards: 0, room: 'grave', altar: null }, abilities: ['tumble', 'mend'], bones: [], weapons: ['femur'], charms: [], worn: [], equipment: { weapon: 'femur' }, fragments: 0, memories: [], keys: [], rooms: {}, foes: {}, npcs: {}, quests: { gate: 0 }, flags: {}, remains: null, done: false });
const isObj = v => v && typeof v === 'object' && !Array.isArray(v), num = (v, a, b, d) => Number.isFinite(v) ? Math.min(b, Math.max(a, v)) : d;
export function repair(d) { // older, edited or damaged saves become usable ones. Unknown things are dropped
  if (!isObj(d) || !isObj(d.player)) throw new Error('not a save'); const f = freshSave(), list = (v, T) => Array.isArray(v) ? [...new Set(v.filter(k => typeof k === 'string' && Object.hasOwn(T, k)))] : [];
  f.created = num(d.created, 0, 1e15, f.created); f.played = num(d.played, 0, 1e9, 0); f.at = num(d.at, 0, 1e15, 0); f.deaths = num(d.deaths, 0, 1e6, 0) | 0; f.done = !!d.done; if (typeof d.wid === 'string' && /^[A-Z0-9]{6,20}$/.test(d.wid)) f.wid = d.wid; // which shared journey this is
  f.player = { health: num(d.player.health, 1, 30, 5), soul: num(d.player.soul, 0, 300, 0), shards: num(d.player.shards, 0, 1e6, 0) | 0, room: Object.hasOwn(ROOMS, d.player.room) ? d.player.room : 'grave', altar: typeof d.player.altar === 'string' ? d.player.altar : null };
  f.abilities = [...new Set([...f.abilities, ...list(d.abilities, ABILITIES)])]; f.bones = list(d.bones, BONES); f.weapons = [...new Set(['femur', ...list(d.weapons, WEAPONS)])]; f.charms = list(d.charms, CHARMS); f.memories = list(d.memories, MEMORIES); f.fragments = num(d.fragments, 0, 20, 0) | 0; f.keys = Array.isArray(d.keys) ? d.keys.filter(k => typeof k === 'string').slice(0, 50) : [];
  let n = NOTCHES; f.worn = list(d.worn, CHARMS).filter(k => f.charms.includes(k) && CHARMS[k].cost <= n && (n -= CHARMS[k].cost, true)); if (isObj(d.equipment)) { for (const s in SLOTS) { const b = d.equipment[s]; if (f.bones.includes(b) && BONES[b].slot === s) f.equipment[s] = b; } if (f.weapons.includes(d.equipment.weapon)) f.equipment.weapon = d.equipment.weapon; }
  for (const k of ['rooms', 'foes', 'npcs', 'flags', 'quests']) if (isObj(d[k])) for (const q of Object.keys(d[k]).slice(0, 400)) if (['number', 'boolean'].includes(typeof d[k][q])) f[k][q] = d[k][q]; for (const r in f.rooms) if (!Object.hasOwn(ROOMS, r)) delete f.rooms[r]; if (!Number.isFinite(f.quests.gate)) f.quests.gate = 0;
  if (isObj(d.remains) && Object.hasOwn(ROOMS, d.remains.room)) f.remains = { room: d.remains.room, x: num(d.remains.x, 0, 5000, 40), y: num(d.remains.y, 0, 5000, 40), n: num(d.remains.n, 0, 1e6, 0) | 0 }; return f;
}
const read = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
export function loadSlot(i) { // returns { save, note }. A slot that cannot be read falls back to its last good copy
  const raw = read(KEY(i)); if (!raw) return { save: null }; try { return { save: repair(JSON.parse(raw)) }; } catch (e) { const b = read(KEY(i) + '.backup'); if (b) try { return { save: repair(JSON.parse(b)), note: 'This save was damaged. The previous copy was used.' }; } catch (_) { } return { save: null, note: 'This save is damaged and cannot be read.', broken: true }; }
}
export function store() { if (!G.save || G.sim) return false; G.save.at = Date.now(); try { const k = KEY(G.slot), old = read(k), now = JSON.stringify(G.save); if (old) try { repair(JSON.parse(old)); localStorage.setItem(k + '.backup', old); } catch (e) { /* keep the older good copy */ } localStorage.setItem(k, now); return true; } catch (e) { return false; } }
export const eraseSlot = i => { try { localStorage.removeItem(KEY(i)); localStorage.removeItem(KEY(i) + '.backup'); } catch (e) { } };
export const lastSlot = () => { let b = -1, t = -1; for (let i = 0; i < SLOT_COUNT; i++) { const s = loadSlot(i).save; if (s && s.at > t) { t = s.at; b = i; } } return b; };
export const exportSlot = i => { const s = loadSlot(i).save; return s ? btoa(unescape(encodeURIComponent(JSON.stringify(s)))) : ''; };
export function importSlot(i, text) { const s = repair(JSON.parse(decodeURIComponent(escape(atob(String(text).trim()))))), old = read(KEY(i)); if (old) localStorage.setItem(KEY(i) + '.backup', old); localStorage.setItem(KEY(i), JSON.stringify(s)); } // the save it replaces is kept as the backup
export function loadSettings() { try { const d = JSON.parse(read(SKEY)); if (isObj(d)) for (const k in DEFAULT_SET) if (typeof d[k] === typeof DEFAULT_SET[k]) SET[k] = d[k]; for (const k in SET.keys) if (typeof SET.keys[k] !== 'string') delete SET.keys[k]; } catch (e) { } }
export const storeSettings = () => { try { localStorage.setItem(SKEY, JSON.stringify(SET)); } catch (e) { } };
