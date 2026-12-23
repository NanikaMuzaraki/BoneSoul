// ---------- things in rooms: altars, chests, levers, people. Each has "use" (press the key) or "hit" (strike it) ----------
import { G, TS, flag, setFlag, later } from '../core/state.js';
import { clamp, rnd, irnd, chance } from '../core/util.js';
import { FX } from '../core/fx.js';
import { Snd } from '../core/audio.js';
import { FOES, MEMORIES } from '../data/items.js';
import { NPCS, HOMES } from '../data/npcs.js';
import { makeFoe } from '../enemies/foes.js';
import { startBoss, relicOf, BOSSES } from '../enemies/gravekeeper.js';
import { setDoors, solidPx, moveBody, updAsh, groundBelow, blocks } from './tiles.js';
import { spill, quake, over, boxOf, hurtOf, hurtPlayer } from '../systems/combat.js';
import { refillAir } from '../player/player.js';
import { award, quest, addShards, addMat, wears, has, refresh, sketch, unsketched, actNow } from '../systems/progress.js';
import { store } from '../systems/save.js';
import { UI } from '../ui/ui.js';
import { ride, enterRoom } from './world.js';
import { SHRINE } from './propart.js';
import { Cloud } from '../net/cloud.js';
import { wayName } from '../data/ways.js';
import { stepPlat, PLATS, sawHits } from './platforms.js';
import { areaOf } from '../data/areas.js';
import { GUESTS, bossCount, lightsOf, nearestSecret, visitorAt } from '../systems/leads.js';
const px = t => t * TS + 8, py = t => (t + 1) * TS;
export function spawnThings(r) {
  G.props = []; G.foes = []; G.movers = []; G.picks = []; G.shots = []; G.boss = null;
  for (const [k, tx, ty, o = {}] of r.d.things) {
    const x = px(tx), y = py(ty), key = `${r.id}.${k}.${o.id || tx}`;
    if ((o.home && k !== 'tomb' && !HOMES[o.home]()) || (o.not && flag(o.not))) continue; // home: only once they live here. not: gone once that flag is set
    if (FOES[k]) { if (!G.felled.has(key)) G.foes.push(makeFoe(k, x, y, { ...o, key })); continue; }
    if (k === 'boss') { if (!flag('boss.' + o.id) || (G.rematch && G.rematch.id === o.id && !G.rematch.won)) { const f = makeFoe(o.id, x, y, { asleep: true, key }); if (G.rematch && G.rematch.hard) { f.hp = f.max = Math.round(f.hp * 1.6); f.hard = 1; } G.foes.push(f); } else if (BOSSES[o.id].give) { if (!flag('got.relic.' + o.id)) G.props.push(relicOf(o.id, x, y)); } else if (!has('leap')) G.props.push({ k: 'leap', x, y, use: 'Take what he was guarding', age: 0 }); continue; }
    if (k === 'mover' && o.kind === 'saw') { const X = tx * TS + 8, Y = ty * TS + 8; G.movers.push({ ...o, off: true, x: X, y: Y, x0: X, y0: Y, w: 0, px: X, py: Y, vx: 0, vy: 0, t: 0, lift: true, wait: 0 }); continue; } // a turning wheel of the Ordeal: data/ordeal.js
    if (k === 'mover' && o.kind) { const X = tx * TS, Y = (ty + 1) * TS; G.movers.push({ kind: o.kind, ph: o.ph || 0, x: X, y: Y, x0: X, y0: Y, w: o.w * TS, px: X, py: Y, vx: 0, vy: 0, t: 0, lift: true, wait: 0, d: 0, press: 0 }); continue; } // a platform with a mind of its own: world/platforms.js
    if (k === 'mover') { const Y = (ty + 1) * TS, up = (o.up || 0) * TS; G.movers.push({ x: tx * TS, y: Y, w: o.w * TS, a: tx * TS, b: (o.to ?? tx) * TS, vx: o.to === undefined ? 0 : o.sp, sp: o.sp, px: tx * TS, py: Y, t: 0, lift: up > 0, ya: Y - up, yb: Y, vy: up ? -o.sp : 0, wait: 0 }); continue; } // up: a lift that rides that many tiles up and back, resting at each end
    if (k === 'arc') { const w = o.w * TS, n = o.n || Math.round(o.w) + 2, X = tx * TS; G.props.push({ k, x: X + w / 2, y, age: 0, got: 0, pts: Array.from({ length: n }, (_, i) => { const u = (i + .5) / n; return { x: X + w * u, y: y - 8 - o.h * 4 * u * (1 - u), got: 0 }; }) }); continue; } // a trail of lights in the shape of the jump that fits here
    const p = { k, x, y, key, age: rnd(9), ...o }, once = flag('got.' + key);
    if (k === 'urn') { if (G.felled.has(key)) continue; p.hit = true; } if (['shards', 'cache', 'memory', 'fragment', 'bell', 'jar', 'pearl', 'whistle', 'locket', 'toyCrown', 'pedestal', 'ambush'].includes(k) && once) { if (k === 'pedestal') { p.gone = true; } else continue; }
    if (k === 'hook') { p.hy = y - 10; let top = Math.floor((y - 10) / TS) - 1; while (top > 0 && !blocks(r.g[top * r.W + tx])) top--; p.top = (top + 1) * TS; } // a lantern on a chain, hanging from the ceiling above it
    if (k === 'entry') p.use = o.out ? 'Go outside' : 'Go inside'; if (k === 'tomb' && o.to && HOMES[o.home]()) p.use = 'Go inside'; // doors into the small rooms where people live and trade
    if (k === 'remember') p.use = 'Remember a fight'; // Boss Remembrance
    if (k === 'truebell') p.use = has('truesight') && !flag(o.wall ? 'wall.' + o.wall : 'rung.' + o.wake) ? 'Ring the Truesight Bell' : null; // rings a hidden wall open, or wakes something
    if (k === 'gravebell') p.use = has('truesight') && actNow() >= 3 ? 'Ring the Truesight Bell' : null; // under the first grave, the Nameless
    if (k === 'yourpage') p.use = flag('act.3') ? 'Read your page again' : 'Read your page';
    if (k === 'lastcrown') p.use = flag('boss.provost') ? 'Take the crown' : null; if (k === 'tidegate') p.use = 'Open the tide'; if (k === 'nameend') p.use = flag('boss.nameless') ? 'Say your name' : null; // the three endings of Act Three
    if (k === 'racestart') p.use = 'Ring the shrine bell'; // a shrine race: ring the bell, then reach the far stone before par
    if (k === 'citylamp') { p.lit = flag('citylamp.' + o.id); if (!p.lit) p.use = 'Light the lamp'; } // one of the eight lost lamps of the city
    if (k === 'waylight') { p.on = flag('waylight.' + r.id); p.guest = visitorAt(r.id); p.use = !p.on ? 'Light the lamp' : p.guest ? 'Talk' : null; }
    if (k === 'chest') { p.open = once; if (!once) p.use = 'Open'; } if (k === 'altar') p.use = 'Rest'; if (k === 'lever') { p.on = flag('door.' + o.door); p.hit = !p.on; if (!p.on) p.use = 'Pull'; } if (k === 'target') { p.on = flag('door.' + o.door); p.hit = !p.on; } // a target only something thrown can hit
    if (o.npc) p.use = NPCS[o.npc].silent ? 'Look closer' : 'Talk'; if (k === 'gate' && !flag('door.' + o.door)) p.use = 'Open the gate'; if (k === 'door' && !flag('door.' + (o.id || 'forest'))) p.use = o.id === 'cathedral' ? 'Listen at the door' : 'Touch the door'; if (k === 'choir' && !has('cling')) p.use = 'Sing the last note'; if (k === 'anvil' && !has('breaker')) p.use = 'Strike the anvil'; if (k === 'mirror' && !has('shift')) p.use = 'Touch the glass'; if (k === 'soulheart') p.use = flag('end.soul') ? 'Listen' : 'Come home'; if (k === 'font' && !has('breath')) p.use = 'Breathe in'; if (k === 'icicle') { p.home = y; p.vy = 0; p.st = 0; p.w = 0; } if (k === 'loom' && !has('dash')) p.use = 'Touch the threads'; if (k === 'shrine' && !has(o.skill)) p.use = { lung: 'Breathe the black water', gale: 'Take up the cloak', ember: 'Step into the embers', hook: 'Take down the hook' }[o.skill]; if (['memory', 'fragment', 'bell', 'jar', 'pearl', 'whistle', 'locket', 'toyCrown'].includes(k)) p.use = 'Take'; if (k === 'pedestal' && !once) p.use = 'Take the key';
    if (k === 'cache') p.hit = true; if (warded(r, p)) p.ward = 1; if (k === 'stair') p.use = 'Ride the Lantern Stair'; G.props.push(p);
  }
  const m = G.save.remains; if (m && m.room === r.id && m.n > 0) G.props.push({ k: 'remains', x: m.x, y: m.y, n: m.n, age: 0 });
}
function raceDone(p) { // the far stone of a shrine race
  const r = G.race, s = G.save, t = Math.max(.1, Math.round((G.time - r.t0) * 10) / 10), best = s.races[r.id], won = t <= r.par; G.race = null; p.lit = 1;
  if (!best || t < best) s.races[r.id] = t; Snd.play(won ? 'legend' : 'item'); FX.ring(p.x, p.y - 20, 40, won ? '#ffd08a' : '#9fe8ff', .6, 4);
  UI.toast(`${t} seconds${won ? ', under par' : `, par is ${r.par}`}${best && t < best ? ', your best' : ''}`, won ? '#ffd08a' : '#9fe8ff');
  if (won && !flag('race.' + r.id)) { setFlag('race.' + r.id); s.mats.ember += 2; later(1.2, () => UI.toast('2 Soul Embers, from the shrine', '#ff9a52')); }
  store();
}
// ---------- what is worth having is watched. Touch it and it seals itself, and the dead who keep it get up. It opens when they are gone ----------
const WARDENS = { yard: ['crawler', 'archer'], crypt: ['guard', 'crawler'], high: ['archer', 'guard'], moss: ['sporeling', 'crawler'], forest: ['sporeling', 'moth'], sea: ['crab', 'jelly'], ash: ['hound', 'kiln'], frost: ['acolyte', 'owl'], soul: ['warden', 'chorister'], quarry: ['pickwight', 'crawler'], fen: ['crawler', 'wisp'], docks: ['dockhand', 'crab'], slag: ['kiln', 'fuse'], gale: ['kite', 'gustwarden'], hoar: ['skater', 'acolyte'], bay: ['dockhand', 'kite'], ossgate: ['warder', 'linkboy'], ward: ['linkboy', 'warder'], bellchoir: ['cantor', 'bellwraith'], gearwork: ['cogwheel', 'tinker'], strongvault: ['vaultkeeper', 'tinker'], hollows: ['wickling', 'crawler'], rootdeep: ['burrower', 'sporeling'], steeples: ['dockhand', 'bellfish'], reef: ['crab', 'glassjelly'], brine: ['brineguard', 'dockhand'], shellwrack: ['hermit', 'glassjelly'], inkwell: ['scrivener', 'inkblot'], crown: ['aureate', 'warder'], undertow: ['drownling', 'glassjelly'] }, SOFT = ['yard', 'crypt', 'high'];
const wardWaves = p => { const W = WARDENS[G.room.d.region], soft = SOFT.includes(G.room.d.region), g = p.k === 'chest' ? p.give[0] : p.k, [a, b] = W; if (g === 'cache' || g === 'trinket') return [[a]]; if (soft) return [[a, b]]; if (g === 'weapon' || g === 'relic') return [[a, b], [b, a, a]]; if (g === 'bone' || g === 'fragment') return [[a + '!', b]]; return [[a, b, a]]; }; // ! is an elite
const warded = (r, p) => { const d = r.d; if (!WARDENS[d.region] || d.town || d.kind || d.trial || r.id.startsWith('hm') || flag('ward.' + p.key) || flag('got.' + p.key)) return false; if (p.k === 'cache') return p.n >= 40; if (p.k === 'chest') return !!p.give && !(p.give[0] === 'trinket' && SOFT.includes(d.region)); return p.k === 'fragment'; };
const wardAlive = p => G.foes.some(f => !f.dead && String(f.key).startsWith(p.key + '#'));
function callWard(p) { if (p.seal) return; if (G.co) G.co.tell('ward', p.key); wakeWard(p); }
function sealWard(p) { p.seal = 1; p.keepUse = p.use; p.use = null; p.hit = false; p.wave = 0; p.calm = 0; Snd.play('warn'); Snd.play('gate'); FX.ring(p.x, p.y - 8, 40, '#ff8b74', .5, 4); }
export function wakeWard(p) { if (p.seal) return; sealWard(p); quake(3); UI.toast('It is sealed. Its keepers get up', '#ff8b74'); if (!G.co || G.co.owns()) riseWard(p); }
function riseWard(p) { // beside it where there is floor to stand on, and at its foot where there is none
  const r = G.room, row = Math.round(p.y / TS), spots = []; for (const o of [3, -3, 4, -4, 2, -2, 5, -5]) { const tx = Math.floor(p.x / TS) + o, at = y => tx > 0 && tx < r.W - 1 && r.g[y * r.W + tx]; if (at(row) === 1 && !at(row - 1) && !at(row - 2)) spots.push(px(tx)); }
  wardWaves(p)[p.wave].forEach((k, i) => { const x = spots.length ? spots[i % spots.length] : p.x + (i % 2 ? -8 : 8), f = makeFoe(k.replace('!', ''), x, p.y, { rise: .9, key: `${p.key}#${p.wave}${i}`, elite: k.endsWith('!') }); G.foes.push(f); }); p.wave++;
}
function updWard(p, lead) {
  const here = wardAlive(p); if (!p.seal) { if (here) sealWard(p); return; } if (here) { p.calm = 0; p.seen = 1; for (const f of G.foes) if (lead && String(f.key).startsWith(p.key + '#') && f.y > G.room.H * TS + 40) f.dead = true; return; }
  p.calm++; if (p.calm < 30) return; if (lead && p.wave < wardWaves(p).length) { p.calm = 0; riseWard(p); Snd.play('warn'); return; } if (!p.seen || p.calm < (lead ? 30 : 90)) return;
  p.ward = 0; p.seal = 0; p.use = p.keepUse; p.hit = p.k === 'cache'; setFlag('ward.' + p.key); Snd.play('win'); FX.ring(p.x, p.y - 8, 44, '#fff0a8', .6, 5); FX.soul(p.x, p.y - 8, '#fff0a8', 14); UI.toast('The seal breaks', '#fff0a8'); store();
}
const take = p => { setFlag('got.' + p.key); p.gone = true; };
export const CITYLAMPS = ['w1', 'w2', 'c1', 'c2', 'g1', 'g2', 'v1', 'v2']; // two hidden in each district of the city; all eight wake the Ninth Lamplighter (Phase 5)
export function useProp(p) {
  switch (p.k) {
    case 'altar': { if (p.use === 'Travel') { UI.travel(); break; } const s = G.save; s.player.altar = p.id; s.player.room = G.room.id; s.player.health = G.st.hp; G.P.breath = false; G.P.vx = 0; G.P.lock = 1.1; G.P.sit = 1; G.felled.clear(); if (G.co) G.co.tell('rest'); p.lit = 1; Snd.play('altar'); FX.ring(p.x, p.y - 16, 60, '#83dccb', .9, 5); FX.soul(p.x, p.y - 14, '#83dccb', 24); G.white = .25; const drew = sketch(true); if (store()) { UI.toast('Rested. Your journey is saved', '#5fe3d0'); Cloud.rested().then(t => { if (t) UI.toast(t, t.length < 30 ? '#5fe3d0' : '#d9c9a3'); }); } else UI.toast('Rested, but this browser would not save', '#ff8b74'); if (drew) UI.toast(`Your Quill sketched ${drew} room${drew > 1 ? 's' : ''} onto your maps`, '#d9c9a3'); else if (!G.save.hasQuill && unsketched()) UI.toast('Without a Quill, nothing new goes onto your maps', '#a79d8c'); setFlag('altar.' + p.id); if (UI.altars().length > 1) p.use = 'Travel'; break; }
    case 'chest': if (p.ward) { callWard(p); break; } p.open = true; p.use = null; setFlag('got.' + p.key); G.save.stats.chests++; Snd.play('gate'); FX.burst(p.x, p.y - 10, 16, ['#f0c457', '#fff0a8'], 110, .6); G.P.joy = .7; award(...p.give); break;
    case 'entry': case 'tomb': goThrough(p); break;
    case 'lever': pullLever(p); break;
    case 'stair': ride(p.id); break;
    case 'gate': if (G.save.keys.includes('cryptKey')) { setFlag('door.' + p.door); setDoors(G.room); G.room.dirty = true; p.use = null; Snd.play('gate'); Snd.play('lever'); quake(4); UI.toast('The Yard Key turns', '#f0c457'); store(); } else { Snd.play('no'); UI.toast('Locked. The keyhole is as big as your head', '#ff8b74'); } break;
    case 'memory': take(p); award('memory', p.id); break;
    case 'fragment': if (p.ward) { callWard(p); break; } take(p); award('fragment', p.id); break;
    case 'bell': take(p); award('key', 'bell'); quest('bell', 1); break;
    case 'jar': take(p); award('key', 'jar'); quest('jar', 1); break;
    case 'pearl': take(p); award('key', 'pearl'); quest('pearl', 1); break;
    case 'whistle': take(p); award('key', 'whistle'); quest('whistle', 1); break;
    case 'toyCrown': take(p); award('key', 'toyCrown'); quest('toy', 1); break;
    case 'mirror': p.use = null; G.white = .8; Snd.play('shiftOut'); award('ability', 'shift'); quest('soul', 2); store(); break;
    case 'soulheart': G.white = 1; Snd.play('win'); Snd.play('altar'); FX.ring(p.x, p.y - 60, 150, '#fff0a8', 1.2, 9); FX.soul(p.x, p.y - 60, '#fff0a8', 40); quest('soul', 4); setFlag('end.soul'); store(); UI.ending(); break;
    case 'locket': take(p); award('key', 'locket'); quest('locket', 1); break;
    case 'font': p.use = null; G.white = .7; Snd.play('breath'); award('ability', 'breath'); quest('frost', 2); store(); break;
    case 'anvil': p.use = null; G.white = .9; Snd.play('forge'); quake(7); award('ability', 'breaker'); quest('ash', 2); store(); break;
    case 'choir': p.use = null; G.white = .9; award('ability', 'cling'); quest('sea', 2); store(); break;
    case 'relic': take(p); G.white = .5; award(...p.give); break;
    case 'truebell': { p.use = null; Snd.play('altar'); Snd.play('clink'); FX.ring(p.x, p.y - 16, 90, '#e6f4ff', .8, 6); FX.soul(p.x, p.y - 16, '#e6f4ff', 16); if (p.wall) { setFlag('wall.' + p.wall); for (const [k, x, y, w = 1, h = 1, key] of G.room.d.shape) if (k === 'H' && key === p.wall) for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) G.room.g[j * G.room.W + i] = 0; G.room.dirty = true; UI.toast('The wall was only pretending', '#e6f4ff'); } else { setFlag('rung.' + p.wake); quake(5); UI.toast('Something vast stirs in the dark', '#b9e08a'); } store(); break; }
    case 'gravebell': { const n = G.save.memories.filter(m => MEMORIES[m]).length, all = Object.keys(MEMORIES).length; Snd.play('altar'); FX.ring(p.x, p.y - 16, 90, '#d9fff0', .8, 6); if (G.co) { UI.toast('The grave listens only to one bell at a time. Leave the party first', '#d9fff0'); break; } if (n < all) { UI.toast(`Something under the grave stirs, and forgets. ${n} of ${all} memories`, '#d9fff0'); break; } G.P.lock = 9; G.fadeTo = { t: .9, fn: () => { enterRoom('namegrave', 6 * TS, 13 * TS - 1); G.P.vx = 0; G.P.lock = .6; UI.banner('Under the grave', 'You have been here before', 1); } }; break; }
    case 'yourpage': { award('memory', 'record'); if (!flag('act.3')) { setFlag('act.3'); refresh(); } UI.toast('The ink moves. The line through your name is gone', '#c08bff'); store(); break; }
    case 'lastcrown': case 'tidegate': { if (!p.armed) { p.armed = 1; UI.toast(p.k === 'lastcrown' ? 'Take it, and the wilds go dim. Press again to take the crown' : 'Open it, and the city goes dark. Press again to open the tide', '#ffd08a'); later(4, () => { p.armed = 0; }); break; } const e = p.k === 'lastcrown' ? 'crown' : 'tide'; G.white = 1; Snd.play('win'); FX.ring(p.x, p.y - 30, 150, '#fff0a8', 1.2, 9); setFlag('end.' + e); store(); UI.ending(e); break; }
    case 'nameend': G.white = 1; Snd.play('win'); FX.ring(p.x, p.y - 30, 150, '#d9fff0', 1.2, 9); setFlag('end.noname'); store(); UI.ending('noname'); break;
    case 'racestart': { G.race = { id: p.id, par: p.par, t0: G.time, room: G.room.id }; p.lit = 1; Snd.play('altar'); FX.ring(p.x, p.y - 20, 30, '#9fe8ff', .5, 3); UI.toast(`Run! Reach the far stone in ${p.par} seconds`, '#9fe8ff'); break; }
    case 'remember': if (G.co) UI.toast('Remembering is done alone. Leave the party first', '#c08bff'); else UI.remember(); break;
    case 'waylight': lightWay(p); break;
    case 'citylamp': { p.use = null; p.lit = 1; setFlag('citylamp.' + p.id); const n = CITYLAMPS.filter(i => flag('citylamp.' + i)).length; Snd.play('altar'); FX.ring(p.x, p.y - 38, 50, '#ffd08a', .7, 4); FX.burst(p.x, p.y - 38, 14, ['#ffd08a', '#fff0c0'], 90, .5); UI.toast(n + ' of 8 city lamps ' + (n === 1 ? 'is' : 'are') + ' lit', '#ffd08a'); if (n >= CITYLAMPS.length && !flag('lamps.all')) { setFlag('lamps.all'); setFlag('door.ninthdoor'); UI.toast('All eight lamps burn. High in the Strongvaults, something wakes', '#ffb45e'); quake(4); } store(); break; }
    case 'shrine': p.use = null; G.white = .9; Snd.play('altar'); FX.ring(p.x, p.y - 20, 70, SHRINE[p.skill], .8, 6); award('ability', p.skill); store(); break;
    case 'loom': p.use = null; G.white = .9; award('ability', 'dash'); quest('forest', 2); store(); break;
    case 'pedestal': setFlag('got.' + p.key); p.gone = true; p.use = null; award('key', 'cryptKey'); award('ability', 'burst'); G.save.player.soul = Math.max(G.save.player.soul, 66); quest('gate', 2); break;
    case 'leap': p.gone = true; G.white = .9; award('ability', 'leap'); quest('gate', 3); store(); break;
    case 'door': if (p.id === 'cathedral') { quest('frost', 4); setFlag('door.cathedral'); p.use = null; if (setDoors(G.room)) G.room.dirty = true; Snd.play('gate'); Snd.play('toll'); quake(6); FX.burst(p.x, p.y - 24, 24, ['#fff0a8', '#c08bff'], 120, .8); UI.toast('Something behind the doors knows you. They open', '#fff0a8'); quest('soul', 0); store(); break; }
      if (p.id === 'frost') { quest('ash', 4); setFlag('door.frost'); p.use = null; if (setDoors(G.room)) G.room.dirty = true; Snd.play('gate'); Snd.play('shatter'); quake(5); FX.burst(p.x, p.y - 24, 24, ['#c3dfea', '#f4fdff'], 120, .8); UI.toast('The frost cracks. The way east is open', '#c3dfea'); quest('frost', 0); store(); break; }
      if (p.id === 'ash') { quest('sea', 4); setFlag('door.ash'); p.use = null; if (setDoors(G.room)) G.room.dirty = true; Snd.play('gate'); Snd.play('flare'); quake(5); FX.burst(p.x, p.y - 24, 24, ['#ff9f5a', '#ffe0a8'], 120, .8); UI.toast('Dry heat rolls out. The way east is open', '#ff9f5a'); quest('ash', 0); store(); break; }
      if (p.id === 'sunken') { quest('forest', 4); setFlag('door.sunken'); p.use = null; if (setDoors(G.room)) G.room.dirty = true; Snd.play('gate'); Snd.play('splash'); quake(5); FX.soul(p.x, p.y - 24, '#91cde2', 30); UI.toast('Cold air comes up from below. The way east is open', '#91cde2'); quest('sea', 0); store(); break; }
      quest('gate', 4); G.save.done = true; setFlag('door.forest'); p.use = null; if (setDoors(G.room)) G.room.dirty = true; Snd.play('gate'); Snd.play('altar'); quake(5); FX.soul(p.x, p.y - 24, '#b9e08a', 30); UI.toast('The roots let go. The way east is open', '#9fd98a'); quest('forest', 0); store(); break;
    default: if (p.npc) { if (!NPCS[p.npc].silent) G.P.face = Math.sign(p.x - G.P.x) || 1; UI.talk(p.npc); }
  }
}
function goThrough(p) { // a fade, and you are on the other side of the door
  const P = G.P; if (!p.to || G.fadeTo || P.dead || G.room.fight.size) return; P.vx = 0; P.lock = 9; Snd.play('gate'); if (G.co) G.co.scope = null;
  G.fadeTo = { t: .35, fn: () => { enterRoom(p.to, p.at[0] * TS + 8, (p.at[1] + 1) * TS); P.vx = P.vy = 0; P.lock = .25; P.inv = Math.max(P.inv, .5); P.face = p.face || P.face; Snd.play('step'); } };
}
function lightWay(p) { // a light at the top of a climb. It shows where to go next, draws the rooms around it, and brings someone in later on
  const s = G.save, id = G.room.id, a = areaOf(G.room.d);
  if (p.on) { if (!p.guest) return; p.guest = 0; p.use = null; setFlag('guest.' + id); const n = Object.keys(s.flags).filter(k => k.startsWith('guest.')).length; UI.toast('\u201c' + GUESTS[(n * 7 + id.length) % GUESTS.length] + '\u201d', '#d9fff0'); spill(p.x, p.y - 8, 20); if (G.co) G.co.tell('loot', 20, p.x, p.y - 8); if (n % 3 === 0) addMat('ember', 1); else addMat('dust', 2); s.player.health = G.st.hp; FX.soul(p.x, p.y - 12, '#d9fff0', 18); Snd.play('item'); store(); return; }
  p.on = 1; p.use = null; setFlag('waylight.' + id, bossCount() + 1); Snd.play('altar'); FX.ring(p.x, p.y - 20, 70, '#ffe2a0', .8, 5); FX.burst(p.x, p.y - 20, 16, ['#ffd08a', '#fff0c0'], 90, .6); spill(p.x, p.y - 8, 15); if (G.co) G.co.tell('loot', 15, p.x, p.y - 8);
  const all = lightsOf(a.id), n = all.filter(l => flag('waylight.' + l[0])).length, tip = nearestSecret(id); UI.toast(`Waylight ${n} of ${all.length} in ${a.n}`, '#ffd08a'); if (tip) later(1.6, () => UI.toast(tip, '#ffe2a0'));
  if (n === all.length && !flag('waylights.' + a.id)) { setFlag('waylights.' + a.id); later(3, () => { addMat('ember', 2); UI.toast(`Every waylight burns in ${a.n}`, '#ffb45e'); }); } store();
}
function pullLever(p) { if (p.on || G.room.fight.size) return; p.on = true; p.use = null; p.hit = false; setFlag('door.' + p.door); Snd.play('lever'); quake(4); FX.burst(p.x, p.y - 10, 8, '#f0c457', 90, .3); if (setDoors(G.room)) { G.room.dirty = true; Snd.play('gate'); } UI.toast(p.door === 'hatch' ? 'Something opens far above' : p.door === 'loomHatch' ? 'The boards to the village swing open' : p.door === 'stairDoor' ? 'The bar lifts. Hallowmere is through the doors' : p.door === 'culvert' ? 'The grate swings open onto the old graves' : p.door === 'galeGate' ? 'The gate to the Galestep swings open, and the wind comes in' : wayName(p.door) ? `A way opens between ${wayName(p.door)[0]} and ${wayName(p.door)[1]}` : 'A door grinds open', '#f0c457'); store(); }
export function breakUrn(p) { p.gone = true; G.felled.add(p.key); Snd.play('bone'); Snd.play('block'); FX.burst(p.x, p.y - 7, 12, ['#6f4d37', '#96704b', '#4a3229'], 110, .5); spill(p.x, p.y - 4, irnd(1, 3)); }
export function hitProp(p) {
  if (p.k === 'urn') { breakUrn(p); if (G.co) G.co.tell('urn', p.key); } else if (p.k === 'cache' && p.ward) callWard(p); else if (p.k === 'cache') { take(p); Snd.play('crit'); FX.burst(p.x, p.y - 7, 16, ['#efe4c6', '#cdbb9b'], 130, .6); spill(p.x, p.y - 6, p.n); if (G.co) G.co.tell('loot', p.n, p.x, p.y - 6); } else if (p.k === 'lever' || p.k === 'target') pullLever(p);
}
export function updProps(dt) {
  const P = G.P, party = G.co ? G.co.everyone() : [P], lead = !G.co || G.co.owns(); G.near = null; let best = 26;
  for (const p of G.props) { p.age += dt; if (p.lit) p.lit = Math.max(0, p.lit - dt * .5); if (p.gone && p.k !== 'pedestal') continue; const d = Math.abs(P.x - p.x), lvl = Math.abs(P.y - p.y) < 26;
    if (p.use && lvl && d < best && P.ground && !G.room.fight.size) { best = d; G.near = p; }
    if (p.k === 'altar' && p.use === 'Travel' && d > 44) p.use = 'Rest'; // walk off, and you can rest again
    if (p.k === 'arc') { if (!P.dead) for (const q of p.pts) if (!q.got && Math.abs(P.x - q.x) < 10 && Math.abs(P.y - 7 - q.y) < 13) { q.got = 1; p.got++; Snd.note = p.got; Snd.play('mote'); FX.soul(q.x, q.y, '#d9fff0', 3); G.save.player.soul = Math.min(G.st.soul, G.save.player.soul + 1); if (p.got === p.pts.length) FX.ring(P.x, P.y - 8, 22, '#d9fff0', .4, 3); } continue; }
    if (p.k === 'hint') p.show = d < (['move', 'jump', 'attack', 'hold'].includes(p.t) ? 112 : 80) && (G.slips || 0) >= (p.after || 0) && Math.abs(P.y - p.y) < 90 && !(p.t === 'leap' && !has('leap')) && !(p.t === 'dash' && !has('dash')) && !(p.t === 'cling' && !has('cling')) && !(p.t === 'slam' && !has('breaker')) && !(p.t === 'breath' && !has('breath')) && !(p.t === 'shift' && !has('shift'));
    if (p.k === 'cap') { p.bend = Math.max(0, (p.bend || 0) - dt * 2.5); if (d < 15 && P.vy > 40 && !P.dead && !P.lock && P.y >= p.y - 15 && P.y <= p.y - 4) { P.y = p.y - 15; P.vy = -475; P.jumping = false; P.squash = .36; P.ground = false; refillAir(P); p.bend = 1; Snd.play('toss'); FX.soul(p.x, p.y - 14, '#b9e08a', 6); } }
    if (p.k === 'mark') { p.lit = G.P.safe.mark === p.id; if (!p.lit && d < 14 && Math.abs(P.y - p.y) < 26 && P.ground && !P.dead && !P.lock) { P.safe = { x: p.x, y: p.y, mark: p.id }; Snd.play('clink'); FX.ring(p.x, p.y - 22, 26, '#ff8a80', .4, 3); FX.soul(p.x, p.y - 20, '#ffc0b0', 10); } } // where the Ordeal lets you wake
    if (p.ward) updWard(p, lead);
    if (p.k === 'puffer') { const c = p.age % 3.6; p.sw = c < 2.2 ? 0 : c < 2.85 ? (c - 2.2) / .65 : -1; if (p.sw < 0) { if (!p.puffed) { p.puffed = true; if (d < 260) Snd.play('dig'); } if (chance(.5)) FX.smoke(p.x + rnd(-20, 20), p.y - rnd(4, 26), 1, '#8fa25f'); if (d < 27 && P.y > p.y - 34 && P.y < p.y + 8) hurtPlayer(1, p.x); } else p.puffed = false; }
    if (p.k === 'icicle') { // hangs, trembles when someone walks below, falls, and grows back
      p.w = Math.max(0, p.w - dt); if (p.st === 0) { if (!p.w && party.some(q => !q.dead && Math.abs(q.x - p.x) < 20 && q.y > p.home && q.y - p.home < 210)) { p.st = 1; p.w = .42; if (d < 200) Snd.play('bone'); } }
      else if (p.st === 1) { if (!p.w) { p.st = 2; p.vy = 40; p.end = groundBelow(p.x, p.home + 4); } }
      else if (p.st === 2) { p.vy = Math.min(360, p.vy + 900 * dt); p.y += p.vy * dt; if (d < 9 && P.y > p.y - 12 && P.y - 20 < p.y) hurtPlayer(1, p.x); if (p.y >= p.end) { p.st = 3; p.w = 2.6; if (d < 260) Snd.play('shatter'); FX.burst(p.x, p.end - 3, 9, ['#c3dfea', '#f4fdff', '#7da4bd'], 90, .4); p.y = p.home; } }
      else if (!p.w) p.st = 0; }
    if (p.k === 'vent') { const c = p.age % 3.4; p.sw = c < 1.8 ? 0 : c < 2.5 ? (c - 1.8) / .7 : -1; if (p.sw < 0) { if (!p.puffed) { p.puffed = true; if (d < 260) Snd.play('flare'); } if (d < 11 && P.y > p.y - 58 && P.y < p.y + 8) hurtPlayer(1, p.x); } else p.puffed = false; } // smokes, then throws up a tongue of fire
    if (p.k === 'racegoal' && G.race && G.race.id === p.id && d < 16 && Math.abs(P.y - p.y) < 40 && !P.dead) raceDone(p);
    if (p.k === 'shards' && d < 10 && Math.abs(P.y - p.y) < 14) { take(p); spill(p.x, p.y, 12); if (G.co) G.co.tell('loot', 12, p.x, p.y); Snd.play('item'); }
    if (p.k === 'remains' && d < 14 && Math.abs(P.y - p.y) < 24) { p.gone = true; addShards(p.n); G.save.remains = null; Snd.play('legend'); FX.soul(p.x, p.y - 10, '#d9fff0', 24); UI.toast(`${p.n} Bone Shards returned to you`, '#5fe3d0'); P.joy = 1; store(); }
    if (p.k === 'ambush' && lead && (p.free || G.save.keys.includes('cryptKey')) && party.some(q => (p.span ? Math.abs(q.x - p.x) < p.span * TS : p.left ? q.x < p.x + 4 : q.x > p.x - 4) && !q.dead) && !P.lock) { if (!p.on) { p.on = true; G.room.fight.add(p.door); setDoors(G.room); G.room.dirty = true; Snd.play('gate'); Snd.play('warn'); quake(5); for (const [k, x, e] of p.foes) G.foes.push(makeFoe(k, px(x), p.y, { rise: .9, key: p.key + k + (e ? 'E' : ''), elite: !!e })); } }
    if (p.k === 'ambush' && lead && p.on && !G.foes.length) { take(p); G.room.fight.clear(); setDoors(G.room); G.room.dirty = true; Snd.play('gate'); Snd.play('win'); store(); }
  }
  G.props = G.props.filter(p => !p.gone || p.k === 'pedestal');
  if (G.room.ash.length) { const a = updAsh(G.room, party, dt); if (a) { Snd.play('dig'); FX.smoke((a.x + a.w / 2) * TS, a.y * TS + 6, 10, '#756a62'); FX.burst((a.x + a.w / 2) * TS, a.y * TS + 4, 10, ['#756a62', '#b3a596', '#ff9f5a'], 60, .6); } }
  if (G.room.d.tide) { const b = G.boss, want = b && b.k === 'ringer' && b.turned && !b.dead ? 5 : 0, r = G.room; r.tide += clamp(want - r.tide, -dt * 2.2, dt * 2.2); r.water = r.tide > .05 ? [{ x: 2, y: 13 - r.tide, w: r.W - 4, h: r.tide }] : []; } // the boss lets the sea in
  if (G.room.d.rime) { const b = G.boss; G.room.glaze = b && b.k === 'abbess' && b.turned && !b.dead ? [{ x: 2, y: 13, w: G.room.W - 4 }] : []; } // the floor freezes over halfway through
  const boss = G.foes.find(f => f.boss); if (lead && boss && boss.asleep && party.some(q => q.x > 9 * TS && !q.dead) && (!BOSSES[boss.k].bell || flag('rung.' + boss.k) || G.rematch)) startBoss(boss); // a hidden boss with bell sleeps until the Truesight Bell rings
  for (const m of G.movers) { m.px = m.x; m.py = m.y; if (m.kind) { stepPlat(m, dt); if (m.kind === 'saw' && !P.dead && !P.lock && !G.fadeTo && sawHits(m, hurtOf(P))) { FX.burst(P.x, P.y - 8, 10, ['#fff8e4', '#e8465a'], 150, .5); hurtPlayer(1, m.x, { hazard: true }); } continue; } if (m.lift) { if (m.wait > 0) { m.wait -= dt; continue; } m.y += m.vy * dt; if (m.y < m.ya) { m.y = m.ya; m.vy = m.sp; m.wait = 1.4; } if (m.y > m.yb) { m.y = m.yb; m.vy = -m.sp; m.wait = 1.4; } continue; } m.x += m.vx * dt; if (m.x > m.b) { m.x = m.b; m.vx = -m.sp; } if (m.x < m.a) { m.x = m.a; m.vx = m.sp; } }
  for (const s of G.picks) { s.px = s.x; s.py = s.y; s.t += dt; const dx = P.x - s.x, dy = P.y - 8 - s.y, d = Math.hypot(dx, dy) || 1, R = wears('magnet') ? 150 : 34; if (s.t > .35 && d < R && !P.dead) { s.fly = true; s.vx += dx / d * 900 * dt; s.vy += dy / d * 900 * dt; s.vx *= .94; s.vy *= .94; s.x += s.vx * dt; s.y += s.vy * dt; } else { s.fly = false; s.vy += 700 * dt; const v = s.vy; moveBody(s, dt); if (s.ground) { s.vx *= .8; if (v > 60) { s.vy = -v * .4; Snd.play('bone'); } } } if (s.t > .25 && d < 12 && !P.dead) { s.got = true; addShards(s.v); Snd.play('clink'); FX.burst(s.x, s.y, 3, '#fffbea', 50, .25); } if (s.t > 25) s.got = true; }
  G.picks = G.picks.filter(s => !s.got);
}
