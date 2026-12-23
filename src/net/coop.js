// ---------- playing together. G.co is this object during a shared journey and null when alone ----------
// Every browser runs its own skeleton, so controls never wait for the network, and decides for itself when it is hit.
// The enemies of a room are run by whoever has been in it longest (the keeper of the room); the others draw what the keeper reports and send their hits.
// Progress (flags, keys, bones, abilities...) only ever grows, so everyone sends theirs when it changes and the results are simply added together.
import { G, TS, VW, VH, SET, flag, setFlag } from '../core/state.js';
import { clamp, esc } from '../core/util.js';
import { FX } from '../core/fx.js';
import { Snd } from '../core/audio.js';
import { bossSong } from '../core/music.js';
import { keyLabel } from '../core/input.js';
import { ROOMS } from '../data/rooms.js';
import { BONES, CHARMS, WEAPONS, ABILITIES, MEMORIES, KEYITEMS, QUESTS, FOES, SLOTS, RELICS, TRINKETS } from '../data/items.js';
import { AIR, setDoors, breakCrack, boxHits, onSpikes, moveBody } from '../world/tiles.js';
import { makeFoe } from '../enemies/foes.js';
import { wakeShow, BOSSES } from '../enemies/gravekeeper.js';
import { hurtFoe, hurtPlayer, fellFoe, over, boxOf, hurtOf, spill, shotOf, quake } from '../systems/combat.js';
import { refresh, addShards } from '../systems/progress.js';
import { freshSave, loadSlot, eraseSlot, store } from '../systems/save.js';
import { beginPlay, enterRoom, tick } from '../world/world.js';
import { breakUrn, wakeWard } from '../world/props.js';
import { newPlayer } from '../player/player.js';
import { lookOf, PLAIN } from '../player/art.js';
import { cleanWear, wearNow } from '../systems/wardrobe.js';
import { UI } from '../ui/ui.js';
import { Net, NET_V, cleanName, randomId } from './net.js';
export const SEATCOL = ['#5fe3d0', '#f0c457', '#cfa3f0', '#ff8b74'];
const COOP = 'coop', STEP = 1 / 60, REVIVE = 2.5, BLEED = 15, NAMEKEY = 'bonesoul.adventure.name';
const FOEKEYS = ['k', 'x', 'y', 'vx', 'vy', 'hp', 'max', 'face', 'st', 't', 'T', 'ang', 'rise', 'elite', 'low', 'mad', 'ground', 'asleep', 'turned', 'n', 'did', 'hop', 'poise', 'tough', 'flash', 'last', 'awake', 'turn', 'realm'];
const FXOK = ['burst', 'bones', 'ring', 'slash', 'thrust', 'line', 'soul', 'smoke'], MYSND = new Set(['swing', 'heavy', 'hit', 'crit', 'block', 'hurt', 'boom', 'magic', 'mend', 'leap', 'clink', 'phantom', 'slam', 'breath', 'shatter', 'shiftOut', 'shiftIn']), DIRS = ['side', 'up', 'down'];
const r1 = v => typeof v === 'number' ? Math.round(v * 100) / 100 : v, fin = (v, d = 0) => Number.isFinite(v) ? v : d, bits = (...f) => f.reduce((n, v, i) => n | (v ? 1 << i : 0), 0), nowMs = () => performance.now();
let myName = ''; try { myName = cleanName(localStorage.getItem(NAMEKEY)); } catch (e) { /* storage blocked */ } if (!myName) myName = 'Skelly ' + (10 + Math.floor(Math.random() * 90));
export const partyName = (n, keep = true) => { if (n !== undefined && cleanName(n)) { myName = cleanName(n); if (keep) try { localStorage.setItem(NAMEKEY, myName); } catch (e) { /* storage blocked */ } } return myName; };
export const partySave = () => loadSlot(COOP).save;
export const Co = {
  mates: new Map(), offered: new Map(), ev: [], scope: null, rank: 1, last: '', sent: 0, progAt: 0, shotId: 0,
  // ---------- starting ----------
  hello: () => ({ v: NET_V, name: myName, look: G.co && G.save ? { equipment: G.save.equipment, wear: wearNow() } : 0 }),
  lead(cont) { // the leader starts a new shared journey or continues the last one
    if (!Net.isHost || G.co) return; let s = cont ? partySave() : null; if (!s) { eraseSlot(COOP); s = freshSave(); } if (!s.wid) s.wid = randomId(12); this.begin(s, !s.rooms.path && !cont); Net.change({ play: s.wid }); Net.send('go', this.pack(false)); },
  pack(late) { return { wid: G.save.wid, prog: this.prog(), altar: G.save.player.altar, late }; },
  begin(s, fresh) { G.co = this; G.slot = COOP; G.save = s; this.ev = []; this.scope = null; this.last = ''; this.mates.clear(); for (const id of Net.people.keys()) this.mate(id); UI.queue = []; UI.close(); beginPlay(fresh); document.getElementById('hud').hidden = false; store(); Net.send('hi', this.hello()); },
  follow(d) { // the leader says a journey is running
    if (typeof d.wid !== 'string' || d.wid.length > 20) return; if (G.co) { G.save.wid = d.wid; this.merge(d.prog); return; } if (G.mode === 'play') return;
    const old = partySave(); if (old && old.wid !== d.wid && old.played >= 60 && this.yes !== d.wid) { const first = !this.asking() || UI.open !== 'party'; this.pend = d; if (first) UI.party(); return; } // another journey is kept here: ask before it is replaced
    this.pend = null; const s = old && old.wid === d.wid ? old : freshSave(), known = s === old; s.wid = d.wid; if (!known && typeof d.altar === 'string') s.player.altar = d.altar; G.save = s; this.merge(d.prog, ''); this.begin(s, !known && !d.late && !d.altar); this.arrive = d.late ? nowMs() + 20000 : 0;
  },
  asking() { return this.pend && !G.co && !Net.isHost && Net.lead.play === this.pend.wid ? this.pend : null; }, // the journey that waits for a yes
  accept() { const d = this.asking(); if (!d) return; this.yes = d.wid; this.follow({ ...d, late: true }); },
  end() { this.pend = null; this.yes = ''; if (!G.co) return; store(); G.co = null; this.hudWas = ''; this.scope = null; this.mates.clear(); this.names(); document.getElementById('h-party').innerHTML = ''; UI.menu(); },
  // ---------- the others ----------
  mate(id) { let m = this.mates.get(id); if (!m) { m = Object.assign(newPlayer(0, 0), { id, room: '', rank: 99, tx: 0, ty: 0, seen: nowMs(), hp: 5, max: 5, bones: PLAIN, on: false }); this.mates.set(id, m); this.dress(m); } return m; },
  dress(m) { const p = Net.people.get(m.id), e = p && p.look && p.look.equipment, q = { weapon: 'femur' }; if (e && typeof e === 'object') { for (const s in SLOTS) if (Object.hasOwn(BONES, e[s] || '')) q[s] = e[s]; if (Object.hasOwn(WEAPONS, e.weapon || '')) q.weapon = e.weapon; } m.bones = lookOf({ equipment: q }, cleanWear(p && p.look && p.look.wear)); m.name = p ? p.name : ''; m.eye = SEATCOL[Net.seat(m.id)]; },
  here() { return G.room ? [...this.mates.values()].filter(m => m.on && m.room === G.room.id && nowMs() - m.seen < 4000) : []; },
  alive() { return this.here().filter(m => !m.dead); },
  everyone() { return [G.P, ...this.here()]; },
  target(f) { const L = this.everyone().filter(p => !p.dead); if (!L.length) return G.P; const d = p => Math.hypot(p.x - f.x, p.y - f.y) - (f.tg === p ? 30 : 0); return f.tg = L.reduce((a, b) => d(b) < d(a) ? b : a); },
  far(f) { return this.everyone().every(p => Math.abs(p.x - f.x) > 420); },
  tough(boss) { return 1 + Math.min(3, Net.people.size) * (boss ? .7 : .5); },
  owns() { return !this.here().some(m => nowMs() - m.seen < 2500 && (m.rank < this.rank || m.rank === this.rank && m.id < Net.me)); },
  entered(id) { this.rank = 1 + Math.max(0, ...[...this.mates.values()].filter(m => m.on && m.room === id).map(m => m.rank)); this.ev = []; },
  // ---------- sending ----------
  push(e) { if (!this.here().length) return; if (this.ev.length < 90 || e[0] !== 'f') this.ev.push(e); },
  threw(k, a) { const id = Net.me.slice(0, 6) + (++this.shotId); this.push(['shot', k, a.map(r1), id]); return id; },
  hit(f, dmg, o) { this.tell('hit', f.key, dmg, bits(o.dir > 0, o.dir < 0, o.down, o.up, o.heavy, o.breaks, o.node), r1(G.P.x)); },
  spot: () => Net.seat(Net.me) * 9, still() { for (const m of Co.mates.values()) { m.px = m.x; m.py = m.y; } },
  tell(k, ...a) { Net.send('ev', [k, G.room.id, ...a]); },
  pose() { const P = G.P; return [P.x, P.y, P.vx, P.vy, P.face, bits(P.ground, P.full, P.combo, P.inv > 0, P.look > 0, P.look < 0, P.fear > .5, P.dash > 0, P.cling || P.rope, P.slam > 0, P.blow > 0, P.shift, P.glide, P.hooked), P.roll, P.sit, P.mend, P.charge, P.hurt, P.joy, P.dead, P.atk ? P.atk.t : -1, P.atk ? DIRS.indexOf(P.atk.dir) : 0, P.squash, P.walk, Math.max(0, G.save.player.health), G.st.hp, P.safe.x, P.safe.y, P.emote ? P.emote.k : 0].map(r1); },
  snapshot() { return { f: G.foes.map(f => [f.key, ...FOEKEYS.map(k => r1(f[k] ?? null))]), d: [...G.room.fight], m: G.movers.map(m => m.kind ? [r1(m.t), 0, 0, 0, 0] : [r1(m.x), m.vx, r1(m.y), m.vy, m.wait > 0 ? 1 : 0]) }; },
  clock() { // called twenty times a second by Net
    if (!G.co) return; if (document.hidden && G.mode === 'play') for (let i = 0; i < 3; i++) tick(STEP); if (!G.co || !G.room) return;
    const now = JSON.stringify(this.prog()); if (now !== this.last || Net.isHost && nowMs() - this.progAt > 5000) { this.last = now; this.progAt = nowMs(); Net.send('prog', { wid: G.save.wid, p: this.prog() }); }
    const look = JSON.stringify([G.save.equipment, wearNow()]); if (look !== this.wore) { this.wore = look; Net.send('hi', this.hello()); }
    if (Net.isHost && Net.lead.play) for (const id of Net.people.keys()) { const m = this.mates.get(id), t = nowMs(); if ((!m || !m.on || t - m.seen > 6000) && t - (this.offered.get(id) || 0) > 3000) { this.offered.set(id, t); Net.send('go', this.pack(true), id); } } // someone in the room but not in the journey: let them in again, in case the first one was lost
    if (!Net.people.size) { this.ev = []; return; } const u = { r: G.room.id, k: this.rank, p: this.pose() }, near = this.here().length; if (near && this.ev.length) u.e = this.ev; if (near && this.owns()) u.w = this.snapshot(); this.ev = []; Net.send('u', u);
  },
  // ---------- receiving ----------
  message(k, d, from) {
    if (k === 'go') { if (from === Net.lead.host) this.follow(d); return; } if (!G.co) return;
    if (k === 'prog') { if (d.wid === G.save.wid) this.merge(d.p, (Net.people.get(from) || {}).name); return; }
    if (k === 'u') return this.update(d, from); if (k === 'ev' && Array.isArray(d)) this.event(d, from);
  },
  update(d, from) {
    const p = d.p, m = this.mate(from); if (!Array.isArray(p) || p.length < 21 || !p.every(Number.isFinite) || !Object.hasOwn(ROOMS, d.r)) return; const jump = !m.on || m.room !== d.r || Math.hypot(p[0] - m.x, p[1] - m.y) > 90;
    Object.assign(m, { on: true, seen: nowMs(), room: d.r, rank: fin(d.k, 99), tx: p[0], ty: p[1], vx: p[2], vy: p[3], face: p[4] < 0 ? -1 : 1, ground: !!(p[5] & 1), full: !!(p[5] & 2), combo: p[5] & 4 ? 1 : 0, inv: p[5] & 8 ? 1 : 0, look: p[5] & 16 ? 1 : p[5] & 32 ? -1 : 0, fear: p[5] & 64 ? 1 : 0, dash: p[5] & 128 ? 1 : 0, cling: p[5] & 256 ? 1 : 0, slam: p[5] & 512 ? 1 : 0, blow: p[5] & 1024 ? 1 : 0, shift: p[5] & 2048 ? 1 : 0, glide: p[5] & 4096 ? 1 : 0, hooked: p[5] & 8192 ? 1 : 0, roll: p[6], sit: p[7], mend: p[8], charge: p[9], hurt: p[10], joy: p[11], dead: p[12], atk: p[13] >= 0 ? { t: p[13], dir: DIRS[p[14]] || 'side' } : null, squash: p[15], walk: p[16], hp: p[17], max: p[18], safe: { x: p[19], y: p[20] }, emote: (p[21] | 0) >= 1 && (p[21] | 0) <= 4 ? p[21] | 0 : 0 });
    if (jump) { m.x = m.px = m.tx; m.y = m.py = m.ty; } if (this.arrive) { if (nowMs() > this.arrive) this.arrive = 0; else if (!m.dead && this.goTo(m.id)) this.arrive = 0; } // arriving late: keep trying until we stand beside a friend (not while the screen is still fading in)
    if (!G.room || d.r !== G.room.id) return; if (Array.isArray(d.e)) for (const e of d.e.slice(0, 120)) try { this.show(e); } catch (x) { /* a friend with another version */ } if (d.w && !this.owns() && !this.here().some(q => q !== m && (q.rank < m.rank || q.rank === m.rank && q.id < m.id))) this.world(d.w);
  },
  show(e) { const [k, a, b, c] = e;
    if (k === 'f') { if (FXOK.includes(a) && Array.isArray(b)) FX[a](...b.map((v, i) => i === { burst: 2, bones: 2, smoke: 2, soul: 3 }[a] ? Math.min(40, v) : v)); }
    else if (k === 's') Snd.play(String(a)); else if (k === 'q') quake(clamp(fin(a), 0, 10)); else if (k === 'h') { if (a && Number.isFinite(a.x + a.y + a.w + a.h) && over(a, hurtOf(G.P))) hurtPlayer(clamp(fin(b, 1), 0, 3), fin(c)); }
    else if (k === 'shot') { if (typeof a === 'string' && shotOf(a) && Array.isArray(b) && b.every(Number.isFinite)) G.shots.push({ ...shotOf(a)(...b), id: String(c) }); } else if (k === 'clear') G.shots.length = 0; else if (k === 'cut') for (const s of G.shots) if (s.id === a) s.dead = true; },
  world(w) { // the keeper's enemies replace mine
    if (!Array.isArray(w.f)) return; const seen = new Set();
    for (const a of w.f.slice(0, 40)) { if (!Array.isArray(a) || !Object.hasOwn(FOES, a[1] || '')) continue; const key = String(a[0]); let f = G.foes.find(q => q.key === key), fresh = !f; if (fresh) { if (FOES[a[1]].boss && flag('boss.' + a[1])) continue; f = makeFoe(a[1], fin(a[2]), fin(a[3]), { key, elite: !!a[1 + FOEKEYS.indexOf('elite')] }); G.foes.push(f); } seen.add(f); if (f.dead) continue;
      const fl = f.flash; FOEKEYS.forEach((k, i) => { const v = a[i + 1]; if (k === 'x') f.tx = fin(v); else if (k === 'y') f.ty = fin(v); else if (k !== 'k') f[k] = v === null ? undefined : v; }); f.flash = Math.max(fl, fin(f.flash)); if (fresh || Math.hypot(f.tx - f.x, f.ty - f.y) > 70) { f.x = f.px = f.tx; f.y = f.py = f.ty; }
      if (f.boss && !f.asleep && !G.boss) { G.boss = f; if (f.st !== 'intro') Snd.music(bossSong(f.k)); } }
    G.foes = G.foes.filter(f => seen.has(f) || f.dead && f.boss); if (Array.isArray(w.d)) { const n = w.d.map(String).sort().join(), r = G.room; if (n !== [...r.fight].sort().join()) { r.fight = new Set(n ? n.split(',') : []); this.doors(); } for (const p of G.props) if (p.k === 'ambush' && r.fight.has(p.door)) p.on = true; }
    if (Array.isArray(w.m)) w.m.forEach((q, i) => { const m = G.movers[i]; if (m && Array.isArray(q) && Number.isFinite(q[0] + q[1])) { if (m.kind) { if (Math.abs(q[0] - m.t) > .25) m.t = q[0]; return; } if (m.lift) { if (Number.isFinite(q[2] + q[3]) && Math.abs(q[2] - m.y) > 3) { m.y = q[2]; m.vy = q[3]; m.wait = q[4] ? .3 : 0; } return; } const e = q[0] - m.x; if (Math.sign(q[1]) === Math.sign(m.vx)) m.x += Math.abs(e) > 40 ? e : e * .15; else if (Math.abs(e) > 24) { m.x = q[0]; m.vx = q[1]; } } });
  },
  event([k, room, ...a], from) {
    const same = G.room && room === G.room.id, who = (Net.people.get(from) || {}).name || 'A friend';
    if (k === 'hit') { const f = same && this.owns() && G.foes.find(q => q.key === a[0]); if (!f || f.dead || f.asleep || !Number.isFinite(a[1] + a[3])) return; const b = a[2] | 0; this.scope = 'foe'; try { hurtFoe(f, clamp(a[1], 0, 200), { by: from, sx: a[3], dir: b & 1 ? 1 : b & 2 ? -1 : 0, down: !!(b & 4), up: !!(b & 8), heavy: !!(b & 16), breaks: !!(b & 32), node: !!(b & 64), noSoul: true }); } finally { this.scope = null; } }
    else if (k === 'kill') { const key = String(a[0]); if (same) { const f = G.foes.find(q => q.key === key); if (f && !f.dead) { fellFoe(f); if (!f.boss) G.foes = G.foes.filter(q => q !== f); } } G.felled.add(key); }
    else if (k === 'rest') G.felled.clear();
    else if (k === 'ward') { const p = same && G.props.find(q => q.key === a[0] && q.ward); if (p) wakeWard(p); }
    else if (k === 'urn') { const p = same && G.props.find(q => q.key === a[0] && q.k === 'urn' && !q.gone); if (p) breakUrn(p); else G.felled.add(String(a[0])); }
    else if (k === 'loot') { const n = clamp(fin(a[0]) | 0, 0, 200); if (same && !G.P.dead) spill(fin(a[1]), fin(a[2]), n); else addShards(n); if (!same) UI.toast(`${who} found ${n} Bone Shards for each of you`, '#f0c457'); }
    else if (k === 'boss') { if (!Object.hasOwn(ROOMS, room) || G.P.dead) return; if (!same) { this.jump(room, 11 * TS, 13 * TS); UI.toast(`${who} woke ${FOES[(ROOMS[room].things.find(q => q[0] === 'boss') || [])[3]?.id || 'gravekeeper'].n}. Everyone is here`, '#ffc3a3'); } this.call(); const f = G.foes.find(q => q.boss); if (f) { f.asleep = false; f.st = 'intro'; f.t = f.T = 3.4; G.room.fight.add(BOSSES[f.k].L); this.doors(); if (UI.open) UI.close(); wakeShow(f); } }
  },
  call() { const P = G.P; if (P.x < 9 * TS && !P.dead) { P.x = P.px = 10.5 * TS + Net.seat(Net.me) * 10; P.y = P.py = 13 * TS; P.vx = P.vy = 0; } }, // nobody is left outside a boss fight
  // ---------- moving around the party ----------
  jump(room, x, y) { const P = G.P; if (UI.open) UI.close(); P.vx = P.vy = 0; P.roll = 0; P.dash = 0; P.atk = null; P.lock = 0; G.fadeTo = null; enterRoom(room, x, y); P.safe = { x, y }; P.inv = Math.max(P.inv, 1.5); this.unstick(); FX.soul(P.x, P.y - 6, '#83dccb', 16); Snd.play('altar'); },
  goTo(id) { const m = this.mates.get(id); if (!m || !m.on || G.P.dead || G.fadeTo) return false; const f = m.ground && !m.dead && !m.shift; this.jump(m.room, f ? m.tx : m.safe.x, f ? m.ty : m.safe.y); return true; },
  doors() { if (setDoors(G.room)) { G.room.dirty = true; Snd.play('gate'); this.unstick(); } },
  unstick() { const P = G.P; if (!boxHits(P.x, P.y, P.w, P.h, false, P.shift)) return; const mid = P.x < G.room.pw / 2 ? 1 : -1; for (let d = 4; d < 90; d += 4) for (const s of [mid, -mid]) if (!boxHits(P.x + d * s, P.y, P.w, P.h, false, P.shift)) { P.x += d * s; P.px = P.x; return; } P.x = P.px = P.safe.x; P.y = P.py = P.safe.y; },
  // ---------- falling and getting back up ----------
  down() { const P = G.P; if (UI.open) UI.close(); if (onSpikes(P)) { P.x = P.px = P.safe.x; P.y = P.py = P.safe.y; } Object.assign(P, { dead: .01, atk: null, vx: 0, vy: 0, roll: 0, rev: 0, lone: 0 }); G.save.player.health = 0; G.save.deaths++; Snd.play('over'); G.stop = .2; FX.bones(P.x, P.y - 8, 16); FX.soul(P.x, P.y - 8, '#83dccb', 20); if (this.alive().length) UI.banner('You came apart', 'A friend can stand next to you to put you back together'); else UI.banner('You came apart', 'It has happened before', 1); },
  rise(n) { const P = G.P; P.dead = 0; P.rev = 0; P.inv = 2; P.lock = 0; P.hurt = 0; P.joy = 0; G.reborn = 0; G.save.player.health = clamp(n, 1, G.st.hp); Snd.play('mend'); FX.ring(P.x, P.y - 8, 40, '#d9fff0', .5, 5); FX.soul(P.x, P.y - 6, '#d9fff0', 20); },
  fallen(dt) {
    const P = G.P, s = G.save, L = this.alive(); P.vx *= .85; P.vy = Math.min(330, P.vy + 980 * dt); moveBody(P, dt); if (onSpikes(P) || P.y > G.room.ph) { P.x = P.px = P.safe.x; P.y = P.py = P.safe.y; P.vy = 0; } if (G.reborn > 0 || G.fadeTo) return; if (!L.length) P.lone += dt; else P.lone = 0;
    if (L.some(m => Math.abs(m.x - P.x) < 24 && Math.abs(m.y - P.y) < 26)) { P.rev += dt; if (Math.random() < .5) FX.soul(P.x, P.y - 4, '#d9fff0', 1); if (P.rev >= REVIVE) { G.save.stats.revives++; return this.rise(2); } } else P.rev = Math.max(0, P.rev - dt);
    if (P.lone > 2.4 || L.length && !G.boss && P.dead > BLEED && !P.rev) { if (s.player.shards > 0) s.remains = { room: G.room.id, x: P.safe.x, y: P.safe.y, n: s.player.shards }; s.player.shards = 0; s.player.soul = 0; store(); G.reborn = .6; }
  },
  tick(dt) { // end of every world tick
    G.P.eye = SEATCOL[Net.seat(Net.me)]; for (const m of this.mates.values()) { m.eye = SEATCOL[Net.seat(m.id)]; m.px = m.x; m.py = m.y; if (nowMs() - m.seen < 150 && !m.dead) { m.tx += m.vx * dt; if (!m.ground) m.ty += m.vy * dt; } m.x += (m.tx - m.x) * .35; m.y += (m.ty - m.y) * .4; if (m.dash && m.room === G.room.id) FX.soul(m.x, m.y - 5, '#cfa3f0', 1); if (m.atk) m.atk.t += dt; m.joy = Math.max(0, m.joy - dt); if (m.ground) m.walk += m.vx * m.face * dt * .16; m.squash *= Math.pow(.0005, dt); if (m.roll > 0) m.roll = Math.max(0, m.roll - dt); m.blink -= dt; if (m.blink < -.12) m.blink = 2 + Math.random() * 3; }
    if (G.P.dead) this.fallen(dt);
  },
  // ---------- shared progress ----------
  prog() { const s = G.save; return { f: Object.keys(s.flags).filter(k => s.flags[k]).sort(), a: s.abilities, b: s.bones, w: s.weapons, c: s.charms, m: s.memories, k: s.keys, r: Object.keys(s.rooms), q: s.quests, d: !!s.done, x: s.relics, t: [...s.trinkets, ...s.sold] }; }, // trinkets: each player gets a copy of what anyone finds, and sells their own
  merge(p, who) {
    if (!p || typeof p !== 'object') return; const s = G.save, quiet = who === '', news = [], ids = (v, T) => Array.isArray(v) ? v.filter(k => typeof k === 'string' && Object.hasOwn(T, k)) : [];
    for (const k of Array.isArray(p.f) ? p.f.slice(0, 1500) : []) if (typeof k === 'string' && k.length < 60 && /^[\w.]+$/.test(k) && k !== '__proto__') s.flags[k] = s.flags[k] || 1;
    for (const [L, T, v] of [[s.bones, BONES, p.b], [s.weapons, WEAPONS, p.w], [s.charms, CHARMS, p.c], [s.abilities, ABILITIES, p.a], [s.memories, MEMORIES, p.m], [s.keys, KEYITEMS, p.k], [s.relics, RELICS, p.x], [s.trinkets, TRINKETS, p.t]]) for (const id of ids(v, T)) if (!L.includes(id)) { if (T === TRINKETS && s.sold.includes(id) || id === 'bell' && T === KEYITEMS && s.flags['q.bell.done'] || ['jar', 'pearl', 'whistle', 'locket', 'toyCrown'].includes(id) && T === KEYITEMS && s.flags[`q.${id}.done`]) continue; L.push(id); news.push([T, id]); }
    if (s.flags['q.bell.done']) s.keys = s.keys.filter(k => k !== 'bell'); s.keys = s.keys.filter(k => !['jar', 'pearl', 'whistle', 'locket', 'toyCrown'].includes(k) || !s.flags[`q.${k === 'toyCrown' ? 'toy' : k}.done`]); for (const r of ids(p.r, ROOMS)) s.rooms[r] = 1; if (p.q && typeof p.q === 'object') for (const k in QUESTS) if (Number.isInteger(p.q[k]) && (s.quests[k] ?? -1) < p.q[k]) s.quests[k] = Math.min(p.q[k], QUESTS[k].steps.length - 1);
    if (p.d && !s.done) { s.done = true; if (!quiet) UI.toast(`${who || 'A friend'} opened the door to Hollowroot Forest`, '#5fe3d0'); }
    const frag = Object.keys(s.flags).filter(k => /^got\.\w+\.fragment\./.test(k)).length, more = frag > s.fragments; s.fragments = Math.max(s.fragments, frag); if (quiet) return; refresh(); if (more && s.fragments % 2 === 0 && !G.P.dead) s.player.health = G.st.hp; if (more) UI.toast(`${who || 'A friend'} found a Soul Fragment for the party`, '#5fe3d0');
    for (const [T, id] of news) { UI.toast(`${who || 'A friend'} found ${T === MEMORIES ? 'a memory: ' + T[id].t : T[id].n}`, '#f0c457'); if (T === ABILITIES) { if (id === 'burst') s.player.soul = Math.max(s.player.soul, 66); this.learned(id); } if (T === BONES || T === WEAPONS || T === CHARMS) this.tip(); }
    if (news.length) { Snd.play('legend'); store(); if (UI.open === 'shop') UI.redraw(); } if (G.room) this.catchUp();
  },
  catchUp() { // what changed may be right here
    const r = G.room; this.doors(); for (const k of r.cracks) if (!k.gone && flag('wall.' + k.id)) { breakCrack(r, k); r.dirty = true; Snd.play('boom'); FX.smoke((k.x + k.w / 2) * TS, (k.y + k.h) * TS, 20, '#565562'); }
    for (const [k, x, y, w = 1, h = 1, key] of r.d.shape || []) if (k === 'H' && flag('wall.' + key) && r.g[y * r.W + x] !== AIR) { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) r.g[j * r.W + i] = AIR; r.dirty = true; Snd.play('clink'); } // a hidden wall a friend rang open
    for (const p of G.props) { if (p.key && flag('got.' + p.key)) { if (p.k === 'chest') { p.open = true; p.use = null; } else { p.gone = true; p.use = null; } } if (p.k === 'lever' && !p.on && flag('door.' + p.door)) { p.on = true; p.use = null; p.hit = false; } if (p.k === 'waylight' && !p.on && flag('waylight.' + r.id)) { p.on = 1; p.use = null; } if (p.k === 'gate' && flag('door.' + p.door)) p.use = null; if (p.k === 'leap' && G.save.abilities.includes('leap')) p.gone = true; if (p.k === 'loom' && G.save.abilities.includes('dash')) p.use = null; if (p.k === 'choir' && G.save.abilities.includes('cling')) p.use = null; if (p.k === 'anvil' && G.save.abilities.includes('breaker')) p.use = null; if (p.k === 'mirror' && G.save.abilities.includes('shift')) p.use = null; if (p.k === 'font' && G.save.abilities.includes('breath')) p.use = null; if (p.k === 'door' && flag('door.' + (p.id || 'forest'))) p.use = null; }
  },
  // item cards would cover the screen while the others play on, so finds are announced instead
  found(kind, it, id) { if (kind === 'ability') return this.learned(id); UI.banner(it.n, kind === 'memory' ? 'A memory. Read it in your journal' : kind === 'fragment' ? it.d : 'For the whole party'); if (['bone', 'weapon', 'charm'].includes(kind)) this.tip(); },
  learned(id) { const a = ABILITIES[id]; if (!a.key || id === 'lung' || id === 'gale' || id === 'hook') return UI.banner(a.n, `${id === 'lung' ? 'Hold ' + keyLabel('down') + ' in deep water to dive' : id === 'gale' ? 'Hold ' + keyLabel('jump') + ' while you fall to glide' : id === 'hook' ? 'Hold ' + keyLabel('jump') + ' near a hanging lantern to swing' : 'Nothing to press'}. ${a.d}`); UI.banner(a.n, `${keyLabel(a.key)}${id === 'leap' || id === 'dash' ? ' in midair' : id === 'cling' ? ' on a wall' : id === 'breaker' ? ' with ' + keyLabel('down') + ' in midair' : id === 'breath' ? ' with ' + keyLabel('up') : ''}. ${a.d}`); },
  tip() { if (!this.tipped) { this.tipped = true; UI.toast(`Press ${keyLabel('inv')} to wear what the party finds`, '#5fe3d0'); } },
  // ---------- names and party list ----------
  hud(cx, cy) {
    this.names(cx, cy); const t = nowMs(); if (t - (this.hudAt || 0) < 200) return; this.hudAt = t; const P = G.P, h = [...this.mates.values()].filter(m => m.on).sort((a, b) => Net.seat(a.id) - Net.seat(b.id)).map(m => `<div class="${m.dead ? 'down' : ''}" style="--c:${m.eye}"><b>${esc(m.name)}</b> <span>${m.dead ? 'Down' : Math.round(m.hp) + ' / ' + Math.round(m.max)}</span>${G.room && m.room !== G.room.id ? `<small>${esc(ROOMS[m.room].n)}</small>` : ''}</div>`).join('') + (P.dead && this.alive().length ? `<p>${P.rev > 0 ? 'Being put back together' : 'Waiting for a friend'}</p>` : ''); if (h !== this.hudWas) { this.hudWas = h; document.getElementById('h-party').innerHTML = SET.hud || P.dead ? h : ''; }
  },
  names(cx, cy) { const box = document.getElementById('h-names'), L = G.co && !UI.open ? this.here() : []; while (box.children.length > L.length) box.lastChild.remove(); while (box.children.length < L.length) box.append(document.createElement('span')); L.forEach((m, i) => { const e = box.children[i]; const n = m.dead ? `Stand by ${m.name} to help` : m.name; if (e.textContent !== n) e.textContent = n; e.style.color = m.eye; e.style.left = (m.x - cx) / G.vw * 100 + '%'; e.style.top = (m.y - 26 - 9 * L.slice(0, i).filter(q => Math.abs(q.x - m.x) < 50 && Math.abs(q.y - m.y) < 20).length - cy) / G.vh * 100 + '%'; }); }
};
// ---------- hooks: what others should see and hear is written down while my own player or my room's enemies move ----------
for (const n of FXOK) { const f = FX[n]; FX[n] = function (...a) { if (G.co && Co.scope && !(Co.scope === 'me' && (n === 'soul' || n === 'smoke'))) Co.push(['f', n, a.map(r1)]); return f.apply(FX, a); }; }
{ const f = Snd.play; Snd.play = function (k) { if (G.co && Co.scope && (Co.scope === 'foe' || MYSND.has(k))) Co.push(['s', k]); return f.call(Snd, k); }; }
Object.assign(Net.on, {
  playing: () => G.co ? G.save.wid : '', message: (k, d, from) => Co.message(k, d, from), clock: () => Co.clock(), closed: () => Co.end(),
  joined: id => { if (G.co && Net.isHost) Net.send('go', Co.pack(true), id); },
  known: id => { const m = Co.mates.get(id); if (m) Co.dress(m); }, // name and gear, also when they change
  left: (id, p) => { const m = Co.mates.get(id); Co.mates.delete(id); if (G.co) { UI.toast(`${p.name || 'A friend'} left`, '#a79d8c'); if (m) FX.smoke(m.x, m.y, 12); } }
});
