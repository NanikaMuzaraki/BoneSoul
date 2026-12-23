// ---------- what the player owns and what it adds up to ----------
import { G, SET, flag, setFlag, later } from '../core/state.js';
import { BONES, CHARMS, WEAPONS, ABILITIES, MEMORIES, KEYITEMS, NOTCHES, FOES, STATS, RELICS, TRINKETS, MATS, sharper, tenth } from '../data/items.js';
import { store } from './save.js';
import { Snd } from '../core/audio.js';
import { UI } from '../ui/ui.js';
import { ROOMS } from '../data/rooms.js';
import { WEAR_KINDS } from '../data/cosmetics.js';
import { wearOwns } from './wardrobe.js';
import { leadsFor } from './leads.js';
import { AREAS, AREA, areaOf } from '../data/areas.js';
export function stats() {
  const o = { hp: 5, soul: 99, dmg: 0, spd: 0, asp: 0, gain: 0, burst: 0, reach: 0, charge: 0, frail: 0 }, s = G.save, add = t => { for (const k in t) o[k] += t[k]; };
  for (const k in s.equipment) if (k !== 'weapon') add(BONES[s.equipment[k]].st); for (const c of s.worn) if (CHARMS[c].st) add(CHARMS[c].st); for (const k of s.relics) if (RELICS[k].st) add(RELICS[k].st);
  o.hp = Math.max(1, o.hp + Math.floor(s.fragments / 2) + (SET.assist ? 3 : 0)); o.lv = s.wlv[s.equipment.weapon] || 0; o.weapon = { ...WEAPONS[s.equipment.weapon], dmg: sharper(s.equipment.weapon, o.lv) }; // a bonus is worth the same each second in any hands: less a blow with a needle, more with a maul. The first few points count in full, the rest a little less
  const few = (v, n, k) => v > n ? n + (v - n) * k : v; o.asp = Math.round(few(o.asp, 20, .5)); o.pace = Math.min(1.5, Math.max(.5, o.weapon.rate / .3)); o.dmg = Math.max(1, tenth(o.weapon.dmg + few(o.dmg, 3, .6) * o.pace)); return o;
}
export const refresh = () => { G.st = stats(); const p = G.save.player; p.health = Math.min(p.health, G.st.hp); p.soul = Math.min(p.soul, G.st.soul); syncWorld(); };
// ---------- acts, area maps and the Quill ----------
// The act only ever goes up: 2 once King Oswin is laid to rest, 3 once the act.3 flag is set (reading your page in the Inkwell Galleries)
export const actNow = () => Math.max(G.save.actState || 1, flag('boss.king') ? 2 : 1, flag('act.3') ? 3 : 1);
export function syncWorld() { // keeps the act, the maps and the Quill in step with what is owned. Safe to call any time
  const s = G.save; if (!s || !s.unlockedAreaMaps) return; const was = s.actState || 1; s.actState = actNow();
  for (const a of AREAS) if (s.keys.includes(a.map) && !s.unlockedAreaMaps.includes(a.id)) s.unlockedAreaMaps.push(a.id); if (s.keys.includes('inkQuill')) s.hasQuill = true;
  if (s.actState > was && G.mode === 'play' && !G.sim) UI.banner(s.actState === 2 ? 'Act Two' : 'Act Three', s.actState === 2 ? 'Far above, a city of bone unbars its gate' : 'The summit and the deep are open');
}
export const mapOwned = id => G.save.unlockedAreaMaps.includes(id);
export const drawn = id => G.save.discoveredRooms.includes(id);
export const unsketched = () => Object.keys(G.save.rooms).some(id => { const R = ROOMS[id], a = R && areaOf(R); return a && a.sketch && mapOwned(a.id) && !drawn(id); });
export function sketch(all) { // rooms you have walked through go onto the maps you own. Areas without "sketch" draw themselves
  const s = G.save; let n = 0; for (const id of Object.keys(s.rooms)) { const R = ROOMS[id], a = R && areaOf(R); if (!a || s.discoveredRooms.includes(id)) continue; if (!a.sketch || all && s.hasQuill && mapOwned(a.id)) { s.discoveredRooms.push(id); if (a.sketch) n++; } } return n;
}
export const has = a => G.save.abilities.includes(a);
export const wears = c => G.save.worn.includes(c);
export const holds = fx => G.save.relics.some(k => RELICS[k].fx === fx);
export function addMat(k, n) { const m = G.save.mats; m[k] += n; if (!flag('seen.' + k)) { setFlag('seen.' + k); UI.toast(k === 'dust' ? 'Grave Dust. The Bone Smith in the Apprentice\'s Lantern can use it' : k === 'moss' ? 'Grotto Moss. Hob can weave it, and Mister Penny buys it' : 'A Soul Ember. The Bone Smith will want to see it', '#d9c9a3'); } else if (k === 'ember') UI.toast(`Soul Ember (${m.ember})`, '#ffb45e'); }
export const gainSoul = n => { const p = G.save.player; p.soul = Math.min(G.st.soul, p.soul + n); };
export const addShards = n => { G.save.player.shards += n; };
export const notchesLeft = () => NOTCHES - G.save.worn.reduce((a, c) => a + CHARMS[c].cost, 0);
export function equipBone(id) { const s = BONES[id].slot, e = G.save.equipment; if (e[s] === id) delete e[s]; else e[s] = id; refresh(); store(); }
export function wearCharm(id) { const w = G.save.worn; if (w.includes(id)) w.splice(w.indexOf(id), 1); else if (CHARMS[id].cost <= notchesLeft()) w.push(id); else return false; refresh(); store(); return true; }
export function award(kind, id, quiet) { // everything permanent passes through here, and is saved at once
  if (kind === 'wear') { const [w, k] = id.split('.'), it = WEAR_KINDS[w][k]; setFlag('found.' + k); wearOwns(w, k); UI.banner(it.n, 'Yours to wear, in the Wardrobe'); Snd.play('legend'); if (G.P) G.P.joy = .7; store(); return; } // looks only
  const s = G.save, L = { bone: s.bones, charm: s.charms, weapon: s.weapons, ability: s.abilities, memory: s.memories, key: s.keys, relic: s.relics, trinket: s.trinkets }[kind]; if (kind === 'trinket' && s.sold.includes(id)) return; if (L && L.includes(id)) return; if (L) L.push(id);
  const T = { bone: BONES, charm: CHARMS, weapon: WEAPONS, ability: ABILITIES, key: KEYITEMS, relic: RELICS, trinket: TRINKETS }[kind]; if (kind === 'key') setFlag('key.' + id);
  if (kind === 'fragment') { s.fragments++; refresh(); if (s.fragments % 2 === 0) s.player.health = G.st.hp; if (!quiet) UI.got('fragment', { n: s.fragments % 2 ? 'Soul Fragment' : 'Your soul is whole again', d: s.fragments % 2 ? 'Half of something. Find the other half to gain one health.' : 'Two halves close around each other. You have one more health.' }); }
  else if (kind === 'memory') { if (!quiet) UI.got('memory', { n: MEMORIES[id].t, d: MEMORIES[id].d }); }
  else if (!quiet) UI.got(kind, T[id], id);
  if (kind === 'ability') { const n = leadsFor(id).length; if (n) later(2.5, () => UI.toast(`${ABILITIES[id].n}: ${n} ${n === 1 ? 'place' : 'places'} you have seen can be opened now. See your journal`, '#5fe3d0')); }
  Snd.play(kind === 'ability' ? 'evolve' : 'legend'); if (G.P) G.P.joy = .7; refresh(); store();
}
export function quest(id, step) { const q = G.save.quests; if ((q[id] ?? -1) >= step) return; q[id] = step; UI.toast(step ? 'Journal updated' : 'Added to your journal', '#5fe3d0'); }
export const learnFoe = k => { const f = G.save.foes; f[k] = (f[k] || 0) + 1; if (f[k] === 1 && FOES[k]) UI.toast(FOES[k].n + ' added to your journal', '#ad78cc'); };
export const statText = st => Object.entries(st || {}).map(([k, v]) => ({ good: k === 'frail' ? v < 0 : v > 0, t: `${v > 0 ? '+' : ''}${v}${STATS[k].startsWith('%') ? '' : ' '}${STATS[k]}` }));
