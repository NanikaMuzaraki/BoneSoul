'use strict';
// ---------- rooms, connections and who the host is. Knows nothing about the game itself (that is js/coop.js) ----------
// Browsers connect to each other directly through Trystero. Nothing here runs or loads until a room is opened.
const TRYSTERO = 'https://esm.sh/trystero@0.27.0'; // pinned: Trystero's API changes between versions
const NET_V = 1, MAX_PLAYERS = 4, HOST_SILENT = 9, PEER_SILENT = 15;
const CHANNELS = ['hello', 'beat', 'bye', 'ask', 'alive', 'no', 'input', 'cmd', 'snap', 'doc', 'backup', 'end'];
const nowS = () => performance.now() / 1000;
const randomId = (n, abc = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789') => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => abc[b % abc.length]).join('');
const cleanCode = s => String(s || '').toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 24);
const cleanName = s => String(s || '').replace(/[^\p{L}\p{N} _-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 14);
// everything received passes through here: plain data only, no markup, no absurd sizes
function scrub(v, d = 0) {
  if (typeof v === 'number') return Number.isFinite(v) ? v : 0; if (typeof v === 'string') return v.slice(0, 300).replace(/[<>&"`]/g, ''); if (typeof v === 'boolean' || v === null) return v; if (typeof v !== 'object' || d > 9) return null;
  if (Array.isArray(v)) return v.slice(0, 1500).map(x => scrub(x, d + 1)); const o = {}; let n = 0; for (const k in v) { if (k === '__proto__' || k === 'constructor' || k === 'prototype') continue; if (++n > 200) break; o[scrub(k)] = scrub(v[k], d + 1); } return o;
}

async function trysteroRoom(code, on) {
  const { joinRoom } = await import(TRYSTERO);
  // identity 'none': no lasting id is stored, and two tabs of one browser count as two players
  const room = joinRoom({ appId: 'bonesoul-coop-v1', identity: 'none', maxUsers: MAX_PLAYERS }, code), act = {};
  room.onError(e => on.error(e.code)); for (const k of CHANNELS) { act[k] = room.makeAction(k); act[k].onMessage((data, ctx) => on.message(k, data, ctx.peerId)); }
  const { peerId } = await room.getSelf(); on.ready(peerId);
  room.onPeerJoin(p => on.join(p.peerId), { replay: true }); room.onPeerLeave(p => on.leave(p.peerId));
  return { send: (k, data, to) => act[k].send(data, to ? { target: to } : {}), leave: () => room.leave() };
}

const Net = {
  open: trysteroRoom, // tests swap this for a local stand-in
  code: '', self: '', host: '', epoch: 0, status: 'off', note: '', link: null, peers: new Map(), roster: [], ord: 0, since: 0, hostAt: 0, session: 0, wantHost: false,
  get isHost() { return !!this.self && this.host === this.self; },
  // ---------- entering and leaving ----------
  async enter(code, wantHost) {
    if (this.code) await this.leave(); const my = ++this.session, early = []; let ready = false; Object.assign(this, { code, wantHost, status: 'joining', note: '', self: '', host: '', epoch: 0, roster: [], prev: [], ord: 0, link: null }); this.peers.clear(); this.timer(true); Coop.changed();
    const live = f => (...a) => { if (my === this.session) ready ? f(...a) : early.push(() => f(...a)); };
    try {
      const link = await this.open(code, { ready: id => { if (my === this.session) this.self = id; }, message: live((k, d, from) => this.message(k, d, from)), join: live(id => this.joined(id)), leave: live(id => this.gone(id)), error: c => { if (my === this.session) this.trouble(c); } });
      if (my !== this.session) { link.leave(); return; } this.link = link; this.since = nowS(); ready = true; this.setUrl(code); if (wantHost) this.claim(1); else this.set('looking', 'Looking for players in this room'); for (const f of early) f();
    } catch (e) { if (my === this.session) { console.warn('Could not open the room:', e); this.stop(); this.set('error', navigator.onLine === false ? 'You are offline. Playing together needs an internet connection.' : 'The multiplayer service could not be loaded. Check your connection and try again.'); } }
  },
  async leave() { if (!this.code) return; const L = this.link; this.farewell(); this.stop(); this.set('off', ''); if (L) { await new Promise(r => setTimeout(r, 250)); try { await L.leave(); } catch (e) { console.warn(e); } } },
  // tell the others at once instead of letting them find out by waiting
  farewell() { if (this.link && this.peers.size) { if (this.isHost) Coop.sendBackup(true); this.send('bye', [this.epoch]); } },
  stop() { this.session++; Object.assign(this, { code: '', self: '', host: '', link: null, roster: [], epoch: 0 }); this.peers.clear(); this.timer(false); this.setUrl(''); },
  setUrl(code) { try { const u = new URL(location.href); for (const k of ['room', 'name', 'host', 'players']) u.searchParams.delete(k); if (code) u.searchParams.set('room', code); history.replaceState(null, '', u); } catch (e) { /* pages opened from disk may refuse this */ } },
  set(status, note = '') { this.status = status; this.note = note; Coop.changed(); },
  trouble(c) {
    if (c === 'room-full' && !this.peers.size) { this.stop(); return this.set('error', 'That room is full.'); }
    if (c === 'relay-failed' && !this.peers.size) return this.set(this.status, 'Having trouble reaching the matchmaking servers. Still trying.');
    if ((c === 'peer-connect-failed' || c === 'handshake-failed') && !this.peers.size) this.set(this.status, 'Found a player, but a direct connection failed. Some office, school or mobile networks block these.');
  },
  send(k, data, to) { if (!this.link || (to === undefined && !this.peers.size)) return Promise.resolve(); try { return Promise.resolve(this.link.send(k, data, to)).catch(() => { }); } catch (e) { return Promise.resolve(); } },
  // ---------- peers ----------
  joined(id) { if (id === this.self) return; if (!this.peers.has(id)) this.peers.set(id, { id, at: nowS(), born: nowS(), n: 0, w: 0, busy: 0 }); this.hello(id); if (this.isHost) this.beat(id); Coop.changed(); },
  hello(to) { this.send('hello', { v: NET_V, pid: Coop.pid(), name: Coop.name(), prof: Coop.profile(), knows: this.host || 0 }, to); },
  gone(id) { const p = this.peers.get(id); if (!p) return; this.peers.delete(id); if (this.isHost) this.expel(p); else if (id === this.host) this.hostLost(); Coop.changed(); },
  // ---------- the host's list of players ----------
  admit(p) {
    if (p.v !== NET_V) return this.send('no', ['version'], p.id); if (p.ord) return; if (this.members().length >= MAX_PLAYERS) return this.send('no', ['full'], p.id);
    const twin = [...this.peers.values()].find(q => q !== p && q.ord && q.pid === p.pid); if (p.pid === Coop.pid() || (twin && nowS() - twin.at < 2.5)) return this.send('no', ['pid'], p.id); if (twin) this.expel(twin);
    const was = (this.prev || []).find(r => r[0] === p.id); p.ord = was ? was[2] : ++this.ord; this.beat(); Coop.arrived(p); Coop.changed();
  },
  expel(p) { if (!p.ord) return; p.ord = 0; Coop.departed(p); this.beat(); Coop.changed(); },
  members() { const L = [...this.peers.values()].filter(p => p.ord).map(p => [p.id, p.name, p.ord]); L.push([this.self, Coop.name(), this.myOrd || 0]); return L.sort((a, b) => a[2] - b[2]); },
  beat(to) { if (!this.isHost) return; this.roster = this.members(); this.send('beat', { e: this.epoch, r: Coop.running() ? 1 : 0, l: this.roster }, to); },
  // ---------- choosing a host. A claim is (epoch, match running, id): higher epoch wins, then a running match, then the smaller id ----------
  claim(epoch) {
    this.prev = this.roster; this.epoch = epoch; this.host = this.self; this.myOrd = (this.roster.find(r => r[0] === this.self) || [0, 0, 0])[2]; this.ord = Math.max(0, ...this.roster.map(r => r[2])); if (!this.myOrd) this.myOrd = ++this.ord; for (const p of this.peers.values()) p.ord = 0;
    this.set('in', ''); Coop.promoted(); for (const r of this.prev) { const p = this.peers.get(r[0]); if (p && p.pid) this.admit(p); } for (const p of this.peers.values()) if (p.pid) this.admit(p); this.beat();
  },
  heard(from, d) { // a beat: someone says they are the host
    const e = d.e | 0, r = d.r ? 1 : 0; if (!Array.isArray(d.l) || e < 1) return; const mine_ = [this.epoch, this.isHost ? (Coop.running() ? 1 : 0) : this.hostRuns, this.host];
    const better = !this.host || e > mine_[0] || (e === mine_[0] && (r > mine_[1] || (r === mine_[1] && from < mine_[2])));
    if (from !== this.host) { if (!better) { if (this.isHost) this.beat(from); return; } const wasHost = this.isHost; this.host = from; this.epoch = e; for (const p of this.peers.values()) p.ord = 0; this.hello(from); this.set('in', ''); if (wasHost) Coop.demoted(); else Coop.newHost(); }
    this.epoch = e; this.hostRuns = r; this.hostAt = nowS(); const L = d.l.filter(x => Array.isArray(x)).slice(0, MAX_PLAYERS).map(x => [String(x[0]), cleanName(x[1]), x[2] | 0]); if (JSON.stringify(L) !== JSON.stringify(this.roster)) { this.roster = L; Coop.changed(); } if (this.status !== 'in') this.set('in', '');
  },
  hostLost() { if (this.status === 'moving' || !this.host) return; this.lost = this.host; this.lostAt = nowS(); this.votesAt = 0; this.askAt = 0; this.set('moving', 'The host is gone. Choosing the next one'); },
  // every remaining player works this out from the same list, so they agree without asking
  heirs() { return this.roster.filter(r => r[0] !== this.lost && (r[0] === this.self || this.peers.has(r[0]))); },
  message(k, raw, from) {
    const t = nowS(); let p = this.peers.get(from); if (!p) { this.joined(from); p = this.peers.get(from); if (!p) return; } p.at = t; if (t - p.w > 1) { p.w = t; p.n = 0; } if (++p.n > 240) return; const d = scrub(raw), fromHost = from === this.host;
    switch (k) {
      case 'hello': if (!d || typeof d !== 'object' || typeof d.pid !== 'string') return; p.v = d.v; p.pid = d.pid.slice(0, 24); p.name = cleanName(d.name) || 'Skelly'; p.prof = d.prof; if (d.knows && d.knows !== this.self) this.hearsay = t; if (this.isHost) { this.admit(p); if (p.ord) Coop.changed(); } break;
      case 'beat': if (d && typeof d === 'object') this.heard(from, d); break;
      case 'bye': if (fromHost) { this.hostLost(); this.quick = true; this.peers.delete(from); } else this.gone(from); break;
      case 'ask': if (this.isHost ? d[0] === this.self : d[0] === this.host && t - this.hostAt < 2) this.send('alive', [d[0]], from); break;
      case 'alive': if (d[0] === this.lost) this.votesAt = t; break;
      case 'no': if (fromHost || !this.host) this.refused(d[0]); break;
      case 'input': case 'cmd': if (this.isHost && p.ord) Coop[k === 'cmd' ? 'onCommand' : 'onInput'](p, d); break;
      default: if (fromHost) { this.hostAt = t; Coop.fromHost(k, d); }
    }
  },
  refused(why) {
    if (why === 'pid') { if ((this.pidTries = (this.pidTries || 0) + 1) > 3) { this.pidTries = 0; Coop.pid(true); this.hello(this.host); } return; }
    this.stop(); Coop.lost(); this.set('error', why === 'full' ? 'That room is full.' : 'That room is running a different version of the game. Reload the page and try again.');
  },
  // ---------- housekeeping, about ten times a second ----------
  pump() {
    const t = nowS(); if (!this.code || t - (this.pt || 0) < .1) return; this.pt = t; if (!this.link) return; const n = this.peers.size;
    if (t - (this.bt || 0) > 1) { this.bt = t; if (this.isHost) this.beat(); else if (this.host && this.status === 'in') this.hello(this.host); }
    if (this.isHost) { for (const p of this.peers.values()) if (p.ord && t - p.at > PEER_SILENT) this.expel(p); return; }
    if (this.status === 'in' && t - this.hostAt > HOST_SILENT) this.hostLost();
    if (this.status === 'looking') { // an empty room makes you the host. If others are here but undecided, the smallest id goes first
      const first = n && Math.min(...[...this.peers.values()].map(p => p.born)), known = this.hearsay && t - this.hearsay < 12; if (!n && t - this.since > 10) this.claim(1); else if (n && !known && t - first > 3 && [...this.peers.keys()].every(id => this.self < id)) this.claim(1); else if (n && t - first > 14) this.claim(1);
    }
    if (this.status === 'moving') {
      const w = t - this.lostAt, H = this.heirs(), rank = Math.max(0, H.findIndex(r => r[0] === this.self)), alone = !n; if (n && !this.quick && t - this.askAt > .8) { this.askAt = t; this.send('ask', [this.lost]); }
      const alive = this.votesAt && t - this.votesAt < 2.5; if (alive && w > 2) { if (this.note[0] !== 'Y') this.set('moving', 'You lost contact with the host. Trying to reconnect'); if (w > 40) { this.stop(); Coop.lost(); this.set('error', 'The connection to the host was lost.'); } return; }
      if (w > (alone ? .1 : this.quick ? .1 : 1.2) + rank * 3) { this.quick = false; this.claim(this.epoch + 1); }
    }
  },
  // browsers slow down hidden tabs, which would freeze the match for everyone if the host looked away. A worker's timer keeps going
  timer(on) {
    if (this.clock) { this.clock(); this.clock = null; } if (!on) return; const tick = () => { this.pump(); Coop.background(); };
    try { const url = URL.createObjectURL(new Blob(['setInterval(() => postMessage(0), 16)'], { type: 'text/javascript' })), w = new Worker(url); URL.revokeObjectURL(url); w.onmessage = tick; this.clock = () => w.terminate(); } catch (e) { const i = setInterval(tick, 16); this.clock = () => clearInterval(i); }
  }
};
addEventListener('pagehide', () => Net.farewell());
