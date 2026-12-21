// ---------- what the player owns and what it adds up to ----------
import { G, SET, flag, setFlag, later } from '../core/state.js';
import { BONES, CHARMS, WEAPONS, ABILITIES, MEMORIES, KEYITEMS, NOTCHES, FOES, STATS } from '../data/items.js';
import { store } from './save.js';
import { Snd } from '../core/audio.js';
import { UI } from '../ui/ui.js';
export function stats() {
  const o = { hp: 5, soul: 99, dmg: 0, spd: 0, asp: 0, gain: 0, burst: 0, reach: 0, charge: 0, frail: 0 }, s = G.save, add = t => { for (const k in t) o[k] += t[k]; };
  for (const k in s.equipment) if (k !== 'weapon') add(BONES[s.equipment[k]].st); for (const c of s.worn) if (CHARMS[c].st) add(CHARMS[c].st);
  o.hp = Math.max(1, o.hp + Math.floor(s.fragments / 2) + (SET.assist ? 3 : 0)); o.weapon = WEAPONS[s.equipment.weapon]; o.dmg = Math.max(1, o.weapon.dmg + o.dmg); return o;
}
export const refresh = () => { G.st = stats(); const p = G.save.player; p.health = Math.min(p.health, G.st.hp); p.soul = Math.min(p.soul, G.st.soul); };
export const has = a => G.save.abilities.includes(a);
export const wears = c => G.save.worn.includes(c);
export const gainSoul = n => { const p = G.save.player; p.soul = Math.min(G.st.soul, p.soul + n); };
export const addShards = n => { G.save.player.shards += n; };
export const notchesLeft = () => NOTCHES - G.save.worn.reduce((a, c) => a + CHARMS[c].cost, 0);
export function equipBone(id) { const s = BONES[id].slot, e = G.save.equipment; if (e[s] === id) delete e[s]; else e[s] = id; refresh(); store(); }
export function wearCharm(id) { const w = G.save.worn; if (w.includes(id)) w.splice(w.indexOf(id), 1); else if (CHARMS[id].cost <= notchesLeft()) w.push(id); else return false; refresh(); store(); return true; }
export function award(kind, id, quiet) { // everything permanent passes through here, and is saved at once
  const s = G.save, L = { bone: s.bones, charm: s.charms, weapon: s.weapons, ability: s.abilities, memory: s.memories, key: s.keys }[kind]; if (L && L.includes(id)) return; if (L) L.push(id);
  const T = { bone: BONES, charm: CHARMS, weapon: WEAPONS, ability: ABILITIES, key: KEYITEMS }[kind]; if (kind === 'key') setFlag('key.' + id);
  if (kind === 'fragment') { s.fragments++; refresh(); if (s.fragments % 2 === 0) s.player.health = G.st.hp; if (!quiet) UI.got('fragment', { n: s.fragments % 2 ? 'Soul Fragment' : 'Your soul is whole again', d: s.fragments % 2 ? 'Half of something. Find the other half to gain one health.' : 'Two halves close around each other. You have one more health.' }); }
  else if (kind === 'memory') { if (!quiet) UI.got('memory', { n: MEMORIES[id].t, d: MEMORIES[id].d }); }
  else if (!quiet) UI.got(kind, T[id], id);
  Snd.play(kind === 'ability' ? 'evolve' : 'legend'); if (G.P) G.P.joy = 1.1; refresh(); store();
}
export function quest(id, step) { const q = G.save.quests; if ((q[id] ?? -1) >= step) return; q[id] = step; UI.toast(step ? 'Journal updated' : 'Added to your journal', '#5fe3d0'); }
export const learnFoe = k => { const f = G.save.foes; f[k] = (f[k] || 0) + 1; if (f[k] === 1 && FOES[k]) UI.toast(FOES[k].n + ' added to your journal', '#ad78cc'); };
export const statText = st => Object.entries(st || {}).map(([k, v]) => ({ good: k === 'frail' ? v < 0 : v > 0, t: `${v > 0 ? '+' : ''}${v}${STATS[k].startsWith('%') ? '' : ' '}${STATS[k]}` }));
