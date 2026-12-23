// ---------- your outfit. It belongs to you, not to a journey: kept in the browser beside your name, worn in every slot and in co-op ----------
// What a boss or an ending gives stays yours once any journey has earned it. Bought pieces are paid with the Bone Shards of the journey you are in.
import { G, flag } from '../core/state.js';
import { CLOTH, WEAR_KINDS } from '../data/cosmetics.js';
import { store } from './save.js';
import { lightsLit } from './leads.js';
const WKEY = 'bonesoul.adventure.wear', COLS = ['hatCol', 'backCol'];
const pickOf = (T, v, d) => typeof v === 'string' && Object.hasOwn(T, v) ? v : d;
// anything from storage or from a friend passes through here, so only known pieces are ever drawn
export const cleanWear = w => { w = w && typeof w === 'object' ? w : {}; return { hat: pickOf(WEAR_KINDS.hat, w.hat, ''), back: pickOf(WEAR_KINDS.back, w.back, ''), eye: pickOf(WEAR_KINDS.eye, w.eye, 'soul'), body: pickOf(WEAR_KINDS.body, w.body, 'plain'), hatCol: pickOf(CLOTH, w.hatCol, 'night'), backCol: pickOf(CLOTH, w.backCol, 'ember') }; };
export const Wear = { ...cleanWear(null), owned: [] };
try { const d = JSON.parse(localStorage.getItem(WKEY)); Object.assign(Wear, cleanWear(d)); if (d && Array.isArray(d.owned)) Wear.owned = d.owned.filter(k => typeof k === 'string' && /^(hat|back|eye|body)\.\w+$/.test(k) && Object.hasOwn(WEAR_KINDS[k.split('.')[0]], k.split('.')[1])).slice(0, 100); } catch (e) { /* nothing kept yet, or storage blocked */ }
const keepWear = () => { try { localStorage.setItem(WKEY, JSON.stringify(Wear)); } catch (e) { /* storage blocked: it lasts until the page closes */ } };
// what the drawing needs: piece names and the actual colours
export const wearLook = w => { const c = cleanWear(w); return { hat: c.hat, back: c.back, eye: WEAR_KINDS.eye[c.eye].c, body: c.body, hatC: CLOTH[c.hatCol].c, backC: CLOTH[c.backCol].c }; };
export const wearNow = () => cleanWear(Wear);
// free, bought, or earned in this journey (then kept for good)
export function wearOwns(kind, id) {
  const it = WEAR_KINDS[kind] && WEAR_KINDS[kind][id]; if (!it) return false; if (!it.price && !it.boss && !it.end && !it.find && !it.lights) return true; const k = kind + '.' + id; if (Wear.owned.includes(k)) return true;
  if (G.save && (it.boss && flag('boss.' + it.boss) || it.end && flag('end.' + it.end) || it.find && flag('found.' + id) || it.lights && lightsLit() >= it.lights)) { Wear.owned.push(k); keepWear(); return true; } return false;
}
export function putOn(kind, id) { // the same piece again takes it off. Eyes always have a colour, and a body always has a shape
  if (!WEAR_KINDS[kind]) return false; if (kind !== 'eye' && kind !== 'body' && (!id || Wear[kind] === id)) { Wear[kind] = ''; keepWear(); return true; } if (!wearOwns(kind, id)) return false; Wear[kind] = id; keepWear(); return true;
}
export function dye(which, col) { if (!COLS.includes(which) || !Object.hasOwn(CLOTH, col)) return false; Wear[which] = col; keepWear(); return true; }
export function buyWear(kind, id) {
  const it = WEAR_KINDS[kind] && WEAR_KINDS[kind][id], p = G.save && G.save.player; if (!it || !it.price || !p || wearOwns(kind, id) || p.shards < it.price) return false;
  p.shards -= it.price; Wear.owned.push(kind + '.' + id); Wear[kind] = id; keepWear(); store(); return true;
}
