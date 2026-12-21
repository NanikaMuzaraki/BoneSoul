'use strict';
// ---------- co-op: the host runs the real game, everyone else sends key presses and draws what the host reports ----------
const TICK = 1 / 60, SNAP_EVERY = 3, LAG = .1, REVIVE = 3, DOOR_WAIT = 10; // 20 snapshots a second, shown .1 s late so movement is smooth
const DOC = ['form', 'lvl', 'eq', 'bag', 'mats', 'souls', 'cons', 'cards', 'skulls', 'mut', 'syn', 'altar', 'known', 'slots', 'rank', 'rerolls', 'undyingUsed', 'perms', 'shrine', 'healed', 'pend', 'offer'];
const QUIET = new Set(['step', 'soul', 'bone', 'item', 'no', 'buy', 'forge', 'potion', 'level', 'legend', 'hurt', 'catch', 'over', 'win']); // sounds only the player they are about hears
const FXN = ['burst', 'bones', 'ring', 'slash', 'thrust', 'line', 'smoke', 'num', 'word', 'soul'];
const TOWN = ['shop', 'forge', 'altar', 'keeper', 'tablet', 'memory', 'inventory', 'evolve', 'quests', 'map'];
const R0 = Math.round, R2 = v => Math.round((v || 0) * 100) / 100, bits = (...f) => f.reduce((n, v, i) => n | (v ? 1 << i : 0), 0);
const angLerp = (a, b, k) => a + angDiff(a, b) * k;

const Coop = {
  phase: 'lobby', // lobby, play or over
  rd: '', seq: 0, acc: 0, at: 0, rec: false, away: new Map(), pn: 0, press: {}, cnt: PRESS.map(() => 0), cid: 0, typed: '',
  running() { return this.phase === 'play'; },

  // ---------- who I am ----------
  pid(fresh) { let id = this._pid; try { id = id || sessionStorage.getItem('bonesoul.player'); if (!id || fresh) { id = randomId(16); sessionStorage.setItem('bonesoul.player', id); } } catch (e) { if (!id || fresh) id = randomId(16); } return this._pid = id; },
  name() { return cleanName(S.set.name) || (this._name = this._name || 'Skelly ' + irnd(10, 99)); },
  profile() { return { start: S.start, perms: S.perms }; },
  safeProfile(p) { const q = { start: 'boneClub', perms: {} }, d = p && ITEMS[p.start]; if (d && d.slot === 'weapon' && d.r <= 2) q.start = p.start; for (const k in PERMS) { const n = p && p.perms ? Math.floor(+p.perms[k]) || 0 : 0; if (n > 0) q.perms[k] = Math.min(n, PERMS[k].max); } return q; },

  // ---------- starting and ending a match ----------
  start() {
    if (!Net.isHost || this.phase === 'play') return; this.phase = 'play'; this.rd = randomId(8); this.seq = 0; this.pn = 0; this.away.clear(); this.lead(); S.total.runs++;
    const me = this.makePlayer(this.profile(), Coop.name(), null, Coop.pid()), list = [me]; for (const p of Net.peers.values()) if (p.ord) list.push(p.player = this.makePlayer(p.prof, p.name, p.id, p.pid));
    setParty(list, me); each(p => { calcStats(); p.hp = p.s.mhp; }); G.won = false; this.sim(() => startFloor(0)); Net.beat();
  },
  lead() { G.co = 'host'; this.acc = 0; this.at = performance.now(); this.wasLocked = null; },
  makePlayer(prof, name, peer, pid) { return this.wire(newPlayer(this.safeProfile(prof)), name, peer, pid, ++this.pn); },
  wire(p, name, peer, pid, no) { return Object.assign(p, { name, peer, pid, no, evq: [], net: null, cid: 0, sent: {}, busy: 0, rev: 0 }); },
  finish(screen) { this.phase = 'over'; for (const p of G.players) if (p.peer) Net.send('end', { rd: this.rd, s: screen, run: p.run }, p.peer); G.players = [G.me]; endRun(screen); this.away.clear(); Net.beat(); return true; },
  toLobby() { this.phase = 'lobby'; if (G.mode === 'play') quitToMenu(); UI.show('coop'); },
  lost() { if (G.co) { quitToMenu(); this.phase = 'lobby'; UI.show('coop'); } else this.phase = 'lobby'; this.changed(); },

  // ---------- players coming and going (host) ----------
  arrived(m) {
    if (this.phase !== 'play') return; const old = this.away.get(m.pid); this.away.delete(m.pid); let p; const L = living(), mate = nearestOf(L.length ? L : G.players, G.me);
    if (old) { p = this.wire(old, m.name, m.id, m.pid, old.no); if (p.dead) { p.dead = false; p.hp = p.s.mhp * .4; } } else p = this.catchUp(this.makePlayer(m.prof, m.name, m.id, m.pid));
    Object.assign(p, freshBody()); p.x = mate.x; p.y = mate.y; p.room = mate.room; p.safe = 3; m.player = p; G.players.push(p); as(p, () => { calcStats(); if (!old) p.hp = p.s.mhp; }); this.beside(p, mate);
    this.sim(() => { FX.smoke(p.x, p.y, 12); each(q => { if (q !== p) say(`${p.name} joined`, p.soulCol); }); });
  },
  // someone who joins late gets the levels, bones and souls the others have had time to collect
  catchUp(p) {
    const T = G.players, lvl = Math.min(...T.map(q => q.lvl)); p.lvl = lvl; p.run.lvl = lvl; for (let i = 1; i < lvl; i++) p.pend.push('level'); const st = Math.max(...T.map(q => FORMS[q.form].stage)); p.mats.bones = R0(T.reduce((a, q) => a + q.run.bones, 0) / T.length * .7);
    p.mats.iron = Math.floor(lvl / 3); if (st > 1 || W.fi > 0) for (const k of ['warrior', 'beast', 'arcane', 'cursed']) p.souls[k] = 2; if (W.fi > 1) p.mats.sigil = 1; if (W.fi > 2) p.mats.gcore = 1; return p;
  },
  beside(p, q) { for (let r = 12; r < 60; r += 6) for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + p.no, x = q.x + Math.cos(a) * r, y = q.y + Math.sin(a) * r; if (boxFree(x, y, 6) && (!G.locked || roomAt(x, y) === G.locked) && sight(q, { x, y })) { p.x = x; p.y = y; return; } } p.x = q.x; p.y = q.y; },
  departed(m) { const p = m.player; m.player = null; if (!p || this.phase !== 'play' || !G.players.includes(p)) return; G.players = G.players.filter(q => q !== p); p.peer = null; this.away.set(p.pid, p); G.allies = G.allies.filter(a => a.by !== p); this.sim(() => { FX.smoke(p.x, p.y, 12); sayAll(`${p.name} left. Their place is kept if they come back`, '#a79d8c'); }); },

  // ---------- co-op rules (host) ----------
  gather(r) { // a room locks around everybody
    const q = G.P; for (const p of G.players) if (p !== q && roomAt(p.x, p.y) !== r) { FX.smoke(p.x, p.y, 10); this.beside(p, q); p.vx = p.vy = p.kx = p.ky = 0; p.dashT = 0; p.sk.out = false; p.safe = Math.max(p.safe, 1.5); p.room = r; FX.smoke(p.x, p.y, 10); p === G.me ? this.closeTown() : this.tell(p, ['x']); }
  },
  closeTown() { if (TOWN.includes(UI.open)) { UI.back = null; UI.close(); } },
  downed(P) { P.rev = 0; P.sk.out = false; each(p => say(p === P ? 'You are down. A friend can stand next to you to bring you back' : `${P.name} is down. Stand next to them to bring them back`, '#ff9d6b')); },
  revive(p, hp = .4) { p.dead = false; p.rev = 0; p.hp = p.s.mhp * hp; p.safe = 2; Object.assign(p.st, { poison: 0, slow: 0, broken: 0 }); FX.ring(p.x, p.y, 60, p.soulCol, .6, 5); FX.word(p.x, p.y - 10, 'BACK UP', p.soulCol, 1.2); Snd.play('evolve'); },
  descend(st) { if (G.leaveT > 0) return; if (this.allAt(st)) return nextFloor(); G.leaveT = DOOR_WAIT; announce('Going down', `${G.P.name} opened the way. Everyone follows in ${DOOR_WAIT} seconds`); },
  allAt(st) { return living().every(p => dist(p, st) < 80); },
  rules(dt) { // returns true when the floor or the match ended
    const L = living(); if (G.won) { G.wonT += dt; return G.wonT > 3.5 && this.finish('victory'); } if (!L.length) { G.deadT += dt; return G.deadT > 2.4 && this.finish('gameover'); } G.deadT = 0;
    const opened = this.wasLocked && !G.locked; this.wasLocked = G.locked;
    for (const p of G.players) if (p.dead) { const near = L.some(q => !q.dead && dist(q, p) < 26); p.rev = clamp(p.rev + (near ? dt : -dt * .5), 0, REVIVE); if (p.rev >= REVIVE || opened) as(p, () => this.revive(p)); }
    if (G.leaveT > 0) { G.leaveT -= dt; const st = W.props.find(p => p.use === 'stairs'); if (G.leaveT <= 0 || st && this.allAt(st)) { G.leaveT = 0; nextFloor(); return true; } } return false;
  },

  // ---------- telling guests what happened (host) ----------
  sim(fn) { const was = this.rec; this.rec = G.co === 'host'; try { return fn(); } finally { this.rec = was; } },
  tell(p, ev) { if (p && p.evq && p.evq.length < 200) p.evq.push(ev); },
  fx(k, a) { if (!this.rec) return; const ev = [k, G.P ? G.P.no : 0, ...a.map(v => typeof v === 'number' ? R2(v) : v)]; for (const p of G.players) if (p.peer && p.evq.length < 160) p.evq.push(ev); },
  shakes(n) { if (!this.rec) return true; if (n >= 8) { this.fx('shake', [n]); return true; } if (mine()) return true; G.P.shk = Math.max(G.P.shk || 0, n); return false; },
  killed(id) { this.fx('kill', [id]); },

  // ---------- one frame ----------
  frame() { this.at2 = performance.now(); if (this.phase === 'play') G.co === 'host' ? this.hostFrame() : this.guestFrame(); else FX.upd(G.rdt); },
  background() { if (G.co && this.phase === 'play' && performance.now() - (this.at2 || 0) > 120) G.co === 'host' ? this.hostFrame() : this.guestFrame(); },
  hostFrame() {
    const t = performance.now(); this.acc = Math.min(.25, this.acc + (t - this.at) / 1000); this.at = t; const I = readInput(); Object.assign(this.press, I.hit);
    while (this.acc >= TICK && this.phase === 'play' && G.co === 'host') {
      this.acc -= TICK; for (const p of G.players) p.in = p === G.me ? { ...I, hit: this.press } : this.remoteInput(p); this.press = {}; for (const p of G.players) if (p.offer || (p === G.me && UI.open)) p.in = { ...p.in, mx: 0, my: 0, lmb: false, hit: {} };
      try { this.sim(() => update(TICK)); } catch (e) { console.error(e); } if (this.phase === 'play' && ++this.seq % SNAP_EVERY === 0) this.sendSnaps();
    }
  },
  // ---------- guests' keys. Presses are counted, not flagged: a lost, repeated or late message can neither drop nor double one ----------
  onInput(m, d) {
    const p = m.player; if (!p || !Array.isArray(d) || d.length !== 7 || !Array.isArray(d[6]) || this.phase !== 'play') return; const [n, mx, my, tx, ty, lmb, c] = d; if (![n, mx, my, tx, ty].every(Number.isFinite)) return; const N = p.net; if (N && n <= N.n) return; const l = Math.max(1, Math.hypot(mx, my)), C = PRESS.map((_, i) => c[i] | 0);
    p.net = { n, mx: mx / l, my: my / l, tx: p.x + clamp(tx - p.x, -700, 700), ty: p.y + clamp(ty - p.y, -700, 700), lmb: !!lmb, c: C, done: N ? N.done : C.slice(), at: nowS() };
  },
  remoteInput(p) { const N = p.net; if (!N) return { ...noInput(), tx: p.x + 20, ty: p.y }; const hit = {}, stale = nowS() - N.at > .6; PRESS.forEach((k, i) => { if (N.c[i] > N.done[i]) { hit[k] = true; N.done[i] = N.c[i]; } }); return { mx: stale ? 0 : N.mx, my: stale ? 0 : N.my, tx: N.tx, ty: N.ty, lmb: !stale && N.lmb, hit }; },
  onCommand(m, d) {
    const p = m.player; if (!p || !Array.isArray(d) || !Array.isArray(d[2]) || this.phase !== 'play') return; const [id, k, a] = d; if (!(id > p.cid) || !Object.hasOwn(CMD, k) || a.length > 3 || a.some(v => typeof v !== 'string' && typeof v !== 'number')) return; p.cid = id; if (a.length === 2 && (k === 'card' || k === 'mut') && (!p.offer || p.offer.id !== a[1])) return;
    try { this.sim(() => as(p, () => CMD[k](...a))); } catch (e) { console.warn('Ignored a bad request', k, e); } p.dirty = true;
  },

  // ---------- snapshots (host) ----------
  sendSnaps() {
    const out = G.players.filter(p => p.peer); if (!out.length) return; const c = this.common(), w = this.world(), ws = JSON.stringify(w), q = this.lineup(), qs = JSON.stringify(q), pk = this.seq % 6 === 0 ? this.picks() : null, ps = pk && JSON.stringify(pk), full = this.seq % 180 === 0;
    for (const p of out) {
      this.sendDoc(p); if (p.busy > 4) continue; const s = { ...c, v: this.vitals(p) }; if (p.sent.w !== ws || full) { s.w = w; p.sent.w = ws; } if (p.sent.q !== qs || full) { s.q = q; p.sent.q = qs; } if (pk && (p.sent.k !== ps || full)) { s.k = pk; p.sent.k = ps; }
      if (p.evq.length) { s.x = p.evq; p.evq = []; } p.busy++; Net.send('snap', s, p.peer).finally(() => p.busy--);
    }
    if (this.seq % 120 === 0) this.sendBackup();
  },
  common() {
    return { e: Net.epoch, n: this.seq, rd: this.rd, fi: W.fi, sd: W.seed, t: R2(G.time), m: Snd.track, ll: R0(G.leaveT || 0), dt: G.deadT > 0 ? R2(G.deadT) : 0, wn: G.won ? 1 : 0,
      p: G.players.map(P => [P.no, R2(P.x), R2(P.y), R2(P.aim), R2(P.move), R2(P.atkT), P.atkDir, bits(P.dead, P.sk.out, P.dashT > 0, P.inv > 0 || P.safe > 0, P.flash > 0, hasBuffP(P, 'vanish'), P.shield > 0, P.orbit > 0, P.fin, P.offer, P.morph), R0(P.hp), P.s.mhp, R0(P.sk.x || 0), R0(P.sk.y || 0), R2(P.sk.a || 0), R2(P.rev)]),
      f: G.foes.map(e => [e.nid, e.id, R2(e.x), R2(e.y), R2(e.aim), R0(e.hp), e.mhp, e.tier, e.affix.join(' '), R2(e.move), R2(e.atk), R2(e.arc), e.dir, bits(e.flash > 0, e.wind, e.guard, e.phase2, e.noShield, e.roll, e.st.stun > 0, e.st.slow > 0, e.st.curse > 0, e.st.burn > 0, e.minion, e.alert), R2(e.spawnT), R0(e.z || 0), e.plates || 0, R2(e.fade ?? 1)]),
      s: G.shots.map(b => b.lob ? [b.nid, 'lob', R0(b.x0), R0(b.y0), R0(b.x1), R0(b.y1), b.col, 0, R2(b.life), R2(b.T)] : [b.nid, b.kind, R0(b.x), R0(b.y), R0(b.vx), R0(b.vy), b.col, b.r, R2(b.t), b.z]),
      z: G.zones.map(z => [z.nid, R0(z.x), R0(z.y), R0(z.r), R2(z.t), z.col, bits(z.ring, z.circle)]), l: G.teles.map(z => [z.k, R0(z.x), R0(z.y), R0(z.k === 'l' ? z.len : z.r), R2(z.a || 0), R2(z.k === 'l' ? z.w : z.arc || 0), R2(z.t), R2(z.T)]),
      a: G.allies.map(a => [a.nid, R0(a.x), R0(a.y), R2(a.aim), R2(a.atk), a.move, a.soul2]) };
  },
  vitals(P) { const v = { h: R2(P.hp), so: R2(P.soul), xp: R2(P.xp), sh: R0(P.shield), cd: [R2(P.cd.q), R2(P.cd.e), R2(P.cd.r)], sk: R2(P.sk.cd), da: [P.dashes, R2(P.dashCd)], bf: P.buffs.map(b => [b.id, R2(b.t), b.n, b.col, b.st]), st: [R2(P.st.poison), R2(P.st.slow), R2(P.st.broken)], nr: P.near ? W.props.indexOf(P.near) : -1, ak: P.net ? P.net.n : 0, ev: P.evoReady ? 1 : 0, ad: R2(P.atkD), rt: R2(P.redT), wt: R2(P.whiteT), q: P.shk || 0, mo: P.morph ? [P.morph.from, P.morph.to, R2(P.morph.t)] : 0 }; P.shk = 0; return v; },
  lineup() { return G.players.map(p => [p.no, p.name, p.form, eqIds(p), p.lvl, p.peer || Net.self]); },
  picks() { return G.picks.map(p => [p.nid, p.k, R0(p.x), R0(p.y), R0(p.z), p.k === 'item' ? p.it.id : p.id || 0, p.k === 'item' ? p.it.up : p.k === 'soul' ? R2(p.v) : p.n, p.own || 0, p.k === 'item' ? p.it.uid : 0]); },
  world() { const pr = []; W.props.forEach((p, i) => { const b = bits(p.used, p.gone, p.k === 'chestOpen'); if (b) pr.push([i, b]); }); const st = W.props.find(p => p.use === 'stairs'), s = W.links.find(l => l.secret); return { r: W.rooms.map(r => bits(r.seen, r.clear)).join(''), so: s && s.open ? 1 : 0, pr, st: st ? [st.x, st.y, R2(st.born)] : 0, lk: G.locked ? G.locked.id : -1, ev: G.event ? G.event.id : 0, wv: G.waves || 0, sk: (W.stock || []).map(s => [s.id, s.price, s.sold ? 1 : 0]), ss: W.shardSold ? 1 : 0 }; },
  doc(p) { const d = {}; for (const k of DOC) d[k] = p[k]; return d; },
  sendDoc(p) { const t = nowS(); if (!p.dirty && t - (p.sent.dt || 0) < .2) return; p.dirty = false; p.sent.dt = t; const d = this.doc(p), ds = JSON.stringify(d), m = { rd: this.rd, no: p.no, run: p.run }; if (p.sent.d !== ds) { p.sent.d = ds; m.d = d; } else if (t - (p.sent.rt || 0) < 1) return; p.sent.rt = t; Net.send('doc', m, p.peer); },
  // everything a guest needs to take over. The next in line gets it often, the rest now and then
  sendBackup(all) {
    if (this.phase !== 'play' || G.co !== 'host') return; const row = p => ({ pid: p.pid, no: p.no, name: p.name, x: R0(p.x), y: R0(p.y), hp: R2(p.hp), soul: R2(p.soul), xp: R2(p.xp), dead: p.dead, run: p.run, d: this.doc(p) }), b = { rd: this.rd, pn: this.pn, on: G.players.map(row), off: [...this.away.values()].map(row) };
    const H = Net.members().map(m => m[0]).filter(id => id !== Net.self); H.forEach((id, i) => { if (all || !i || this.seq % 360 === 0) Net.send('backup', b, id); });
  },

  // ---------- guests: receiving ----------
  fromHost(k, d) {
    if (!d || typeof d !== 'object') return;
    if (k === 'backup') { if (Array.isArray(d.on)) this.bk = d; }
    else if (k === 'end') { if (d.rd === this.overRd || !this.docFor(d.rd)) return; this.overRd = d.rd; if (this.phase === 'play' && G.co === 'guest') { this.applyDoc({ run: d.run }); this.phase = 'over'; endRun(d.s === 'victory' ? 'victory' : 'gameover'); } }
    else if (k === 'doc') { if (d.rd === this.overRd) return; if (d.d) this.mydoc = d; if (this.phase === 'play' && G.co === 'guest' && d.rd === this.rd) this.applyDoc(d); }
    else if (k === 'snap') {
      if (d.rd === this.overRd || !FLOORS[d.fi] || !Array.isArray(d.p) || !Array.isArray(d.f)) return; const B = this.buf || (this.buf = []), z = B[B.length - 1]; if (d.e !== this.bufE || d.rd !== this.bufR) { B.length = 0; this.off = null; this.bufE = d.e; this.bufR = d.rd; } else if (z && d.n <= z.n) return; // late or repeated
      const o = d.t - nowS(); this.off = this.off === null || o > this.off ? o : lerp(this.off, o, .03); d.sds = d.fi + ':' + d.sd; B.push(d); if (B.length > 60) for (const s of B.splice(0, B.length - 60)) this.activate(s); this.base = d; if (G.co !== 'guest' || this.phase !== 'play') this.enter(d);
    }
  },
  docFor(rd) { return this.mydoc && this.mydoc.rd === rd; },
  enter(s) { // the first snapshot of a match, once my own character has arrived too
    if (!this.docFor(s.rd) || G.co === 'host') return; this.phase = 'play'; this.rd = s.rd; G.co = 'guest'; this.lastW = this.lastQ = null; this.lastK = []; this.built = ''; this.fired = 0; this.done = 0; this.input = 0; this.hist = []; this.cid = 0; this.mus = '';
    const P = newPlayer(this.profile()); this.wire(P, this.name(), null, this.pid(), this.mydoc.no); setParty([P], P); S.total.runs++; this.applyDoc(this.mydoc); this.build(s); UI.back = null;
  },
  applyDoc(m) {
    const P = G.me; if (!P) return; if (m.run && typeof m.run === 'object') P.run = { ...freshRun(), ...m.run, form: FORMS[m.run.form] ? m.run.form : P.form, q: m.run.q || {} };
    if (m.d) { const d = m.d; if (!FORMS[d.form] || !d.eq || !d.eq.weapon || !ITEMS[d.eq.weapon.id]) return; for (const k of DOC) if (d[k] !== undefined) P[k] = d[k]; for (const k in P.eq) if (P.eq[k] && !ITEMS[P.eq[k].id]) P.eq[k] = null; P.bag = P.bag.filter(b => b && ITEMS[b.id]); P.no = m.no; const hp = P.hp, so = P.soul; as(P, calcStats); P.hp = hp; P.soul = so; // discoveries go into my own save
      for (const it of [...P.bag, ...Object.values(P.eq)]) if (it) S.items[it.id] = 1; S.forms[P.form] = 1; if (P.offer && UI.open === P.offer.k && P.offer.id !== this.offerId) { this.offerId = P.offer.id; UI.data = P.offer.c; } if (['shop', 'forge', 'altar', 'inventory', 'evolve', 'keeper', 'quests', 'level'].includes(UI.open)) UI.refresh(); }
    as(P, checkAch);
  },
  build(s) {
    this.built = s.sds; genFloor(s.fi, s.sd >>> 0); Object.assign(G, { mode: 'play', foes: [], shots: [], picks: [], teles: [], zones: [], allies: [], later: [], room: null, locked: null, waves: null, event: null, boss: null, shake: 0, focus: 0, deadT: 0, leaveT: 0, won: false, time: s.t }); FX.l = []; this.foes = new Map(); this.pos = null; this.lastW = null;
    if (UI.open !== 'settings') UI.close(); const row = s.p.find(r => r[0] === G.me.no); if (row) { G.me.x = row[1]; G.me.y = row[2]; } G.cam.x = G.me.x - VW / 2; G.cam.y = G.me.y - VH / 2; G.fade = 1; S.best.floor = Math.max(S.best.floor, s.fi + 1); store(); UI.banner(FLOORS[s.fi].n, FLOORS[s.fi].sub);
  },
  // things that happen once per snapshot, at the moment that snapshot is shown
  activate(s) {
    if (s.n <= this.fired || G.co !== 'guest') return; this.fired = s.n; if (s.sds !== this.built) this.build(s); if (s.q) this.applyLineup(s.q); if (s.w) this.applyWorld(s.w); if (s.k) this.applyPicks(s.k); if (s.m !== this.mus) { this.mus = s.m; if (Snd.TR[s.m]) Snd.music(s.m); } if (s.wn && !G.won) S.items.cursedArmor = 1; G.won = !!s.wn; G.deadT = s.dt; G.leaveT = s.ll;
    if (Array.isArray(s.x)) for (const ev of s.x) if (!ev.shown) this.happen(ev);
  },
  happen(ev) {
    ev.shown = 1; const [k, a, b, c, d] = ev, near = (x, y) => !G.me || Math.hypot(x - G.me.x, y - G.me.y) < 430; try {
      switch (k) {
        case 't': UI.toast(String(a), String(b), c && /^(item|glyph):/.test(c) ? c : undefined); break; case 'b': UI.banner(String(a), String(b), !!c); break; case 'u': if (TOWN.includes(a) && !UI.open) UI.show(a); break; case 'x': this.closeTown(); break; case 'mem': remember(); break;
        case 'evo': UI.toast(`You can evolve. Press ${keyLabel('evolve')}`, G.me.soulCol); Snd.play('level'); break; case 's': Snd.play(String(a)); break; case 'snd': if (near(c, d)) Snd.play(String(b)); break; case 'shake': shake(clamp(+b || 0, 0, 12)); break; case 'decal': if (RAMP[d]) decal(b, c, d); break;
        case 'kill': if (FOES[b]) { S.foes[b] = S.foes[b] || { seen: 1, kills: 0 }; S.foes[b].kills++; S.total.kills++; } break;
        default: if (FXN.includes(k) && near(b, c)) { const q = ev.slice(2); if (['burst', 'bones', 'smoke'].includes(k)) q[2] = clamp(q[2] | 0, 0, 60); if (k === 'soul') q[3] = clamp(q[3] | 0, 0, 40); if (k === 'bones' && !RAMP[q[3]]) q[3] = 'bone'; FX[k](...q); }
      }
    } catch (e) { console.warn('Skipped an effect', e); }
  },
  applyLineup(q) {
    this.lastQ = q; const L = []; for (const r of q.slice(0, MAX_PLAYERS)) { let p = G.players.find(p => p.no === r[0]); if (!FORMS[r[2]] || !r[3] || !ITEMS[r[3].weapon]) continue; if (!p) p = { no: r[0], x: 0, y: 0, vx: 0, vy: 0, t: rnd(9), sk: {}, buffs: [], st: {}, pend: [], s: { mhp: 100 }, hp: 100, flash: 0, orbit: 0, shield: 0, inv: 0, dashT: 0, fin: false, isNew: 1 }; p.name = cleanName(r[1]); p.peer = r[5];
      if (p !== G.me) { p.form = r[2]; p.eqs = r[3]; p.lvl = r[4] | 0; p.look = lookOf(p.form, p.eqs); p.weapon = ITEMS[p.eqs.weapon]; p.soulCol = FORMS[p.form].soul; const g = FORMS[p.form].g; p.r = g.tw > 18 ? 7 : g.tw > 14 ? 6 : 5; p.eq = {}; for (const k in p.eqs) if (ITEMS[p.eqs[k]]) p.eq[k] = { id: p.eqs[k], up: 0 }; } L.push(p); }
    if (!L.includes(G.me)) L.push(G.me); G.players = L;
  },
  applyWorld(w) {
    this.lastW = w; W.rooms.forEach((r, i) => { const b = +String(w.r)[i] || 0; if (b & 1) r.seen = true; r.clear = !!(b & 2); }); for (const [i, b] of w.pr || []) { const p = W.props[i]; if (!p) continue; p.used = !!(b & 1); p.gone = !!(b & 2); if (b & 4) p.k = 'chestOpen'; }
    const l = W.links.find(l => l.secret); if (w.so && l && !l.open) { l.open = true; l.a.doors.push(l.crack); for (const [x, y] of l.crack) W.t[y * MW + x] = T_FLOOR; } if (w.st && !W.props.some(p => p.use === 'stairs')) W.props.push({ k: 'stairs', use: 'stairs', x: w.st[0], y: w.st[1], born: w.st[2] });
    const lk = W.rooms[w.lk] || null; if (lk !== G.locked) { const gate = (r, v) => { for (const d of r.doors) for (const [x, y] of d) W.t[y * MW + x] = v; }; if (G.locked) gate(G.locked, T_FLOOR); if (lk) { gate(lk, T_GATE); if (lk.type === 'boss' && !lk.clear) G.focus = 1.7; } G.locked = lk; G.gateT = 0; Snd.play('gate'); }
    G.event = EVENTS.find(e => e.id === w.ev) || null; G.waves = w.wv || null; if (Array.isArray(w.sk)) W.stock = w.sk.filter(s => ITEMS[s[0]]).map(s => ({ id: s[0], price: +s[1] || 0, sold: s[2] })); W.shardSold = w.ss; if (UI.open === 'shop') UI.refresh();
  },
  applyPicks(k) { this.lastK = k; const old = new Map(G.picks.map(p => [p.nid, p])); G.picks = []; for (const r of k) { const [nid, kind, x, y, z, id, n, own, uid] = r; if ((kind === 'item' && !ITEMS[id]) || (kind === 'tsoul' && !SOULS[id]) || (kind === 'mat' && !MATS[id]) || (kind === 'cons' && id !== 'shard' && !CONSUMABLES[id])) continue; const p = old.get(nid) || { nid, k: kind, x, y, z, id, t: 1, vx: 0, vy: 0, vz: 0 }; p.gx = x; p.gy = y; p.gz = z; p.own = own || undefined; if (kind === 'item') p.it = { id, up: n, uid }; else if (kind === 'soul') p.v = n; else p.n = n; G.picks.push(p); } },

  // ---------- guests: one frame ----------
  guestFrame() {
    const t = nowS(), dt = Math.min(.1, t - (this.gt || t)); this.gt = t; const B = this.buf; if (!B || !B.length || !G.me) return; const show = t + this.off - LAG; for (const s of B) if (s.t <= show || s === B[B.length - 1] && s.t - show > 1) this.activate(s); if (G.co !== 'guest') return;
    for (const s of B) if (Array.isArray(s.x) && s.sds === this.built) for (const ev of s.x) if (!ev.shown && FXN.includes(ev[0]) && ev[1] === G.me.no) this.happen(ev); // my own hits show at once
    while (B.length > 2 && B[1].t <= show) B.shift(); const a = B[0], b = B[1] && B[1].sds === a.sds ? B[1] : a, k = b === a ? 0 : clamp((show - a.t) / Math.max(.01, b.t - a.t), 0, 1); if (a.sds !== this.built) return; const past = clamp(show - a.t, 0, .25);
    G.dt = dt; G.time = Math.max(G.time - .05, a.t + past); G.gateT = (G.gateT || 0) + dt; if (G.focus > 0) G.focus -= dt; for (const q of W.rooms) q.a = clamp(q.a + (q.seen ? dt * 2.5 : 0), 0, 1);
    this.showFoes(a, b, k, dt); this.showRest(a, b, k, dt, past); this.showPlayers(a, b, k, dt); this.showMe(dt); FX.upd(dt); this.offers(t);
  },
  showFoes(a, b, k, dt) {
    const N = new Map(b.f.map(r => [r[0], r])), L = []; G.boss = null; for (const r of a.f) {
      const d = FOES[r[1]]; if (!d) continue; const n = N.get(r[0]) || r; let e = this.foes.get(r[0]); if (!e) { e = { nid: r[0], id: r[1], d, r: d.r * (d.boss ? 1 : FOE_TIER[r[7]]?.sc || 1), sc: d.boss ? 1 : FOE_TIER[r[7]]?.sc || 1, tier: FOE_TIER[r[7]] ? r[7] : 0, boss: !!d.boss, st: {}, t: rnd(9), affix: String(r[8]).split(' ').filter(x => AFFIX[x]) }; this.foes.set(r[0], e); S.foes[r[1]] = S.foes[r[1]] || { seen: 1, kills: 0 }; }
      const f = r[13]; e.t += dt; e.x = lerp(r[2], n[2], k); e.y = lerp(r[3], n[3], k); e.aim = angLerp(r[4], n[4], k); e.hp = r[5]; e.mhp = r[6]; e.move = lerp(r[9], n[9], k); e.atk = r[10] >= 0 && n[10] >= r[10] ? lerp(r[10], n[10], k) : r[10]; e.arc = r[11]; e.dir = r[12]; e.spawnT = r[14]; e.z = lerp(r[15], n[15], k); e.plates = r[16]; e.fade = r[17];
      e.flash = f & 1; e.wind = f & 2 ? 1 : 0; e.guard = !!(f & 4); e.phase2 = !!(f & 8); e.noShield = !!(f & 16); e.roll = f & 32 ? 1 : 0; e.st.stun = f & 64; e.st.slow = f & 128; e.st.curse = f & 256; e.st.burn = f & 512; e.minion = !!(f & 1024); e.alert = !!(f & 2048); if (e.phase2 && e.id === 'cursedKnight') e.soul2 = '#dfb6ee'; if (e.spawnT > 0 && chance(dt * 20)) FX.smoke(e.x, e.y, 1, W.biome === 'grave' ? '#3d5343' : '#4b2a69'); if (e.boss) G.boss = e; L.push(e);
    } G.foes = L; if (this.foes.size > 80) for (const id of this.foes.keys()) if (!L.some(e => e.nid === id)) this.foes.delete(id);
  },
  showRest(a, b, k, dt, past) {
    const at = (rows, r) => rows.find(q => q[0] === r[0]) || r;
    G.shots = a.s.map(r => { if (r[1] === 'lob') return { lob: 1, x0: r[2], y0: r[3], x1: r[4], y1: r[5], x: r[2], y: r[3], vx: 0, vy: 0, kind: 'rock', col: r[6], life: r[8] - past, T: r[9], z: 0, r: 0, t: 0 }; const x = r[2] + r[4] * past, y = r[3] + r[5] * past; if (chance(dt * 22) && r[1] !== 'arrow' && r[1] !== 'rock') FX.soul(x, y - r[9], r[6]); return { kind: r[1], x, y, vx: r[4], vy: r[5], col: r[6], r: r[7], t: r[8] + past, z: r[9], life: 1 }; });
    G.zones = a.z.map(r => { const n = at(b.z, r), z = { x: lerp(r[1], n[1], k), y: lerp(r[2], n[2], k), r: lerp(r[3], n[3], k), t: r[4] - past, col: r[5], ring: r[6] & 1, circle: r[6] & 2 }; if (!z.ring && chance(dt * 14)) { const q = rnd(TAU), d = Math.sqrt(Math.random()) * z.r; FX.soul(z.x + Math.cos(q) * d, z.y + Math.sin(q) * d * .8, z.col); } return z; });
    G.teles = a.l.map(r => ({ k: r[0], x: r[1], y: r[2], r: r[3], len: r[3], a: r[4], arc: r[5], w: r[5], t: r[6] - past, T: r[7] })).filter(z => z.t > -.05);
    G.allies = a.a.map(r => { const n = at(b.a, r); return { x: lerp(r[1], n[1], k), y: lerp(r[2], n[2], k), aim: r[3], atk: r[4], move: r[5], soul2: r[6], t: G.time + r[0], dir: 1, arc: 2, r: 6 }; }); for (const p of G.picks) { const q = Math.min(1, dt * 14); p.x = lerp(p.x, p.gx, q); p.y = lerp(p.y, p.gy, q); p.z = lerp(p.z, p.gz, q); }
  },
  showPlayers(a, b, k, dt) {
    for (const p of G.players) {
      const r = a.p.find(r => r[0] === p.no), me = p === G.me, last = this.base.sds === this.built && this.base.p.find(r => r[0] === p.no) || r; if (!r) continue; const n = b.p.find(q => q[0] === p.no) || r, m = me ? last : r, f = m[7]; p.t += dt; if (!me) { p.x = lerp(r[1], n[1], k); p.y = lerp(r[2], n[2], k); p.aim = angLerp(r[3], n[3], k); p.move = lerp(r[4], n[4], k); p.atkT = r[5] >= 0 && n[5] >= r[5] ? lerp(r[5], n[5], k) : r[5]; p.hp = r[8]; p.s.mhp = r[9]; p.buffs = f & 32 ? [{ id: 'vanish', t: 1 }] : []; }
      p.dead = !!(f & 1); p.sk.out = !!(f & 2); p.dashT = f & 4 ? .1 : 0; p.inv = f & 8 ? .2 : 0; p.flash = f & 16 ? .1 : 0; if (!me) p.shield = f & 64 ? 1 : 0; p.orbit = f & 128 ? 1 : 0; p.fin = !!(f & 256); p.busy = !!(f & 512); p.atkDir = m[6]; p.rev = m[13]; p.room = roomAt(p.x, p.y) || p.room; p.sk.x = me ? m[10] : lerp(r[10], n[10], k); p.sk.y = me ? m[11] : lerp(r[11], n[11], k); p.sk.a = m[12] + (me ? 0 : k * .8);
      if (me && p.sk.out && this.skx) { p.sk.x = lerp(this.skx[0], p.sk.x, Math.min(1, dt * 22)); p.sk.y = lerp(this.skx[1], p.sk.y, Math.min(1, dt * 22)); } if (me) this.skx = p.sk.out ? [p.sk.x, p.sk.y] : null; if (p.sk.out && chance(dt * 40)) FX.soul(p.sk.x, p.sk.y - 10, p.soulCol);
      if (p.dashT > 0 && (p.gh = (p.gh || 0) - dt) <= 0) { p.gh = .035; FX.ghost(p.look, p.x, p.y, { t: p.t, move: 1, aim: p.aim, atk: -1, headless: p.sk.out }, p.soulCol); }
    }
  },
  // my own character: bars and cooldowns come from the host. Only walking and dodging are shown early, then pulled to wherever the host says I am
  showMe(dt) {
    const P = G.me, s = this.base, t = nowS(); if (s.sds !== this.built) return; const row = s.p.find(r => r[0] === P.no), v = s.v; if (!row || !v) return; const I = readInput();
    if (s !== this.seenBase) { this.seenBase = s; P.hp = v.h; P.soul = v.so; P.xp = v.xp; P.shield = v.sh; [P.cd.q, P.cd.e, P.cd.r] = v.cd; P.sk.cd = v.sk; [P.dashes, P.dashCd] = v.da; [P.st.poison, P.st.slow, P.st.broken] = v.st; P.near = W.props[v.nr] || null; P.evoReady = !!v.ev; P.atkD = v.ad || .2; P.atkT = row[5]; P.redT = Math.max(P.redT, v.rt); P.whiteT = Math.max(P.whiteT, v.wt); if (v.q) shake(clamp(+v.q || 0, 0, 12));
      const ids = v.bf.map(b => b[0]).join(); P.buffs = v.bf.map(b => ({ id: b[0], t: +b[1] || 0, n: b[2], col: /^#\w{3,8}$/.test(b[3]) ? b[3] : '#fff', st: b[4] || {} })); if (ids !== this.bfs) { this.bfs = ids; const h = P.hp; as(P, calcStats); P.hp = h; } P.morph = v.mo && FORMS[v.mo[0]] && FORMS[v.mo[1]] ? { from: v.mo[0], to: v.mo[1], t: +v.mo[2] || 0 } : null; this.hist = this.hist.filter(h => h.n > v.ak); }
    else { for (const k in P.cd) P.cd[k] = Math.max(0, P.cd[k] - dt); if (P.atkT >= 0 && (P.atkT += dt / P.atkD) > 1) P.atkT = -1; for (const b of P.buffs) b.t = Math.max(0, b.t - dt); if (P.morph) P.morph.t += dt; } for (const k of ['redT', 'whiteT']) if (P[k] > 0) P[k] -= dt;
    const still = !!UI.open || P.dead || P.offer || P.morph; if (still) { I.mx = I.my = 0; I.lmb = false; I.hit = {}; } if (!P.dead) P.aim = Math.atan2(I.ty - (P.y - 7), I.tx - P.x); PRESS.forEach((k, i) => { if (I.hit[k]) { this.cnt[i]++; this.now = true; } });
    const l = Math.hypot(I.mx, I.my) || 1, mx = I.mx / l, my = I.my / l; let vx, vy; const D = this.dash; if (I.hit.dash && P.dashes > 0 && !(D && D.t > 0)) { const a = I.mx || I.my ? Math.atan2(my, mx) : P.aim, sp = 300 * (1 + (P.s.dashP || 0) / 100); this.dash = { t: .19, x: Math.cos(a) * sp, y: Math.sin(a) * sp }; }
    if (this.dash && this.dash.t > 0) { this.dash.t -= dt; vx = this.dash.x; vy = this.dash.y; } else { const haz = W.haz[Math.floor(P.y / TS) * MW + Math.floor(P.x / TS)]; let sl = haz === 2 && !P.fx.terrain ? .6 : 1; if (P.st.slow > 0) sl *= .55; if (P.atkT >= 0) sl *= P.weapon.w.rate < 1.6 ? .6 : .78; const q = Math.min(1, dt * 14); P.vx = lerp(P.vx, mx * P.s.spd * sl, q); P.vy = lerp(P.vy, my * P.s.spd * sl, q); vx = P.vx; vy = P.vy; }
    if (this.now || t - (this.inAt || 0) > 1 / 30) { this.inAt = t; this.now = false; Net.send('input', [++this.input, R2(I.mx), R2(I.my), R0(I.tx), R0(I.ty), I.lmb ? 1 : 0, this.cnt], Net.host); } this.hist.push({ n: this.input, x: vx * dt, y: vy * dt }); if (this.hist.length > 60) this.hist.shift();
    const g = { x: row[1], y: row[2], r: P.r }; if (!P.dead) for (const h of this.hist) moveBody(g, h.x, h.y); const far = Math.hypot(g.x - P.x, g.y - P.y) > 70, q = far ? 1 : 1 - Math.exp(-22 * dt); P.x = lerp(P.x, g.x, q); P.y = lerp(P.y, g.y, q); P.move = lerp(P.move, I.mx || I.my ? 1 : 0, Math.min(1, dt * 12));
  },
  offers(t) { const O = G.me.offer; if (!O || !Array.isArray(O.c) || !O.c.length || UI.open || G.me.morph || (this.done === O.id && t - this.doneAt < 3)) return; this.offerId = O.id; UI.show(O.k === 'level' ? 'level' : 'mutation', O.c); },
  command(k, a) { const P = G.me, O = P.offer; if ((k === 'card' || k === 'mut') && O) { a = [a[0], O.id]; this.done = O.id; this.doneAt = nowS(); P.offer = null; } Net.send('cmd', [++this.cid, k, a.map(v => typeof v === 'string' || typeof v === 'number' ? v : 0)], Net.host); return k === 'evolve' ? as(P, () => nextForms(P.form).includes(a[0]) && canEvolve(a[0])) : k === 'equip'; },

  // ---------- changing hosts ----------
  promoted() { // called when this browser becomes the host
    if (this.phase !== 'play' || G.co !== 'guest') return; const s = this.base, bk = this.bk && this.bk.rd === this.rd ? this.bk : null, me = G.me, t = nowS(); for (const q of this.buf) this.activate(q); if (s.sds !== this.built) this.build(s); const w = this.lastW, foes = s.f, at = new Map(s.p.map(r => [r[0], r])), seen = new Map((this.lastQ || []).map(r => [r[0], r]));
    this.lead(); G.time = s.t; G.nid = Math.max(G.nid, 0, ...foes.map(r => r[0]), ...G.picks.map(p => p.nid), me.offer ? me.offer.id : 0, ...(bk ? bk.on.map(b => b.d && b.d.offer ? b.d.offer.id : 0) : [])) + 5000; this.seq = s.n; this.away.clear(); this.pn = Math.max(bk ? bk.pn : 0, ...s.p.map(r => r[0]));
    const back = b => { const p = newPlayer(this.safeProfile({ start: 'boneClub', perms: b.d.perms })); for (const k of DOC) if (b.d[k] !== undefined) p[k] = b.d[k]; const r = at.get(b.no); Object.assign(p, { run: { ...freshRun(), ...b.run }, x: r ? r[1] : b.x, y: r ? r[2] : b.y, xp: +b.xp || 0, soul: +b.soul || 0, hp: r ? r[8] : b.hp, dead: r ? !!(r[7] & 1) : !!b.dead }); this.wire(p, cleanName(b.name), null, b.pid, b.no); const h = p.hp; as(p, calcStats); p.hp = Math.min(h, p.s.mhp); if (!p.dead) p.hp = Math.max(1, p.hp); return p; };
    Object.assign(me, freshBodyKeep(me), { peer: null, net: null, evq: [], sent: {}, rev: 0, perms: this.safeProfile({ perms: me.perms }).perms, in: noInput(), pendT: 1 }); setParty([me], me); if (bk) for (const b of [...bk.on, ...bk.off]) if (b && b.d && b.no !== me.no && FORMS[b.d.form] && b.d.eq && b.d.eq.weapon) { const p = back(b); this.away.set(p.pid, p); }
    Object.assign(G, { foes: [], shots: [], teles: [], zones: [], allies: [], later: [], boss: null, curseT: 2, deadT: 0, wonT: 0, room: G.locked || roomAt(me.x, me.y) || null }); if (!w || !Array.isArray(G.waves)) G.waves = G.locked ? [] : null;
    for (const r of foes) if (FOES[r[1]]) { const e = mkFoe(r[1], r[2], r[3], r[7] | 0), f = r[13]; if (e.affix.includes('swift')) e.spd /= 1.35; e.affix = String(r[8]).split(' ').filter(x => AFFIX[x]); if (e.affix.includes('swift')) e.spd *= 1.35; Object.assign(e, { nid: r[0], hp: r[5], mhp: r[6], aim: r[4], spawnT: r[14], cd: rnd(.8, 1.6), minion: !!(f & 1024), alert: true, guard: !!(f & 4), noShield: !!(f & 16), phase2: !!(f & 8), plates: r[16] }); if (e.phase2) { e.spd *= 1.2; if (e.id === 'cursedKnight') e.soul2 = '#dfb6ee'; } if (e.boss) G.boss = e; }
    for (const p of G.picks) { p.x = p.gx ?? p.x; p.y = p.gy ?? p.y; } me.safe = 2.5; this.buf = null; this.resumed = t; this.tookOver = true; const old = Net.prev.find(r => r[0] === Net.lost); UI.toast(`${old ? old[1] : 'The host'} left. You are the host now`, '#ffd76a');
  },
  newHost() { if (G.co === 'guest') { this.cid = 0; this.done = 0; const r = Net.host; setTimeout(() => { const m = Net.roster.find(x => x[0] === r); if (m) UI.toast(`${m[1]} is the host now`, '#ffd76a'); }, 400); } },
  demoted() { // someone else already leads this room: follow them
    if (G.co === 'host') { this.mydoc = null; this.buf = null; this.overRd = this.phase === 'over' ? this.rd : this.overRd; if (this.phase === 'play') { G.co = null; quitToMenu(); this.phase = 'lobby'; UI.show('coop'); } } this.changed();
  },

  // ---------- the room screen ----------
  boot() {
    let q; try { q = new URLSearchParams(location.search); } catch (e) { return; } const code = cleanCode(q.get('room')); addEventListener('input', e => { if (e.target.id === 'co-code') this.typed = e.target.value; if (e.target.id === 'co-name') { S.set.name = cleanName(e.target.value); store(); } }); if (code.length < 3) return; if (cleanName(q.get('name'))) S.set.name = cleanName(q.get('name')); UI.show('coop'); Net.enter(code, q.get('host') === '1');
  },
  create() { this.phase = 'lobby'; Net.enter(randomId(6), true); }, joinTyped() { const c = cleanCode(this.typed); if (c.length < 3) return UI.toast('Type the room code first', '#ff9d6b'); this.phase = 'lobby'; Net.enter(c, false); },
  leave() { if (G.co) quitToMenu(); this.phase = 'lobby'; const done = Net.leave(); this.mydoc = this.buf = this.bk = null; UI.back = null; UI.show('coop'); return done; },
  link() { const u = new URL(location.href); u.search = ''; u.hash = ''; u.searchParams.set('room', Net.code); return u.href; },
  async copyLink() { const t = this.link(); let ok = false; try { await navigator.clipboard.writeText(t); ok = true; } catch (e) { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); try { ok = document.execCommand('copy'); } catch (_) { } a.remove(); } UI.toast(!ok ? `Could not copy. Share the room code ${Net.code} instead` : location.protocol === 'file:' ? `Link copied, but this copy of the game is opened from disk, so it only works on this computer. Share the code ${Net.code} instead` : 'Invite link copied'); },
  changed() { if (UI.open === 'coop' && !(document.activeElement && ['co-name', 'co-code'].includes(document.activeElement.id) && !Net.code)) UI.refresh(); else if (UI.open === 'pause' && G.co) UI.refresh(); if (Net.isHost && this.phase === 'play' && G.co === 'host') for (const p of Net.peers.values()) if (p.player) p.player.name = p.name; },
  status() { return { joining: 'Connecting', looking: 'Looking for players', in: 'Connected', moving: 'Finding a new host', error: 'Not connected', off: 'Not in a room' }[Net.status]; },
  match() { if (this.phase === 'play' && G.mode === 'play' && W) return `Playing. ${FLOORS[W.fi].sub}`; if (Net.isHost) return 'Waiting for you to start'; return Net.hostRuns ? 'Match running. Joining it' : 'Waiting for the host to start'; },
  people() { const L = Net.isHost ? Net.members() : Net.roster, ids = new Set(L.map(r => r[0])), wait = [...Net.peers.values()].filter(p => !ids.has(p.id)); return `<div class="list people">${L.map(r => `<div class="row"><i class="dot lg" style="background:${r[0] === Net.host ? 'var(--soul)' : 'var(--line)'}"></i><div class="grow"><b>${esc(r[1] || 'Skelly')}</b>${r[0] === Net.self ? ' <small>you</small>' : ''}</div>${r[0] === Net.host ? '<small>Host</small>' : ''}</div>`).join('')}${wait.map(p => `<div class="row done"><i class="dot lg" style="background:var(--line)"></i><div class="grow"><b>${esc(p.name || 'Someone')}</b> <small>connecting</small></div></div>`).join('')}</div>`; },
  lobbyHTML() {
    const err = Net.status === 'error' ? `<p class="warn">${esc(Net.note)}</p>` : '';
    if (!Net.code) return wrap('Play together', `${err}<p>Fight through the graves with up to three friends. One of you creates a room, the others join with its code.</p><label class="opt"><span>Your name</span><input type="text" id="co-name" maxlength="14" value="${esc(this.name())}" autocomplete="off" spellcheck="false"></label><div class="cols coop"><div>${head('New room')}${btn('Create room', 'create', 'pri')}</div><div>${head('Join a friend')}<div class="join"><input type="text" id="co-code" placeholder="Room code" aria-label="Room code" maxlength="24" value="${esc(this.typed)}" data-enter="join" autocomplete="off" autocapitalize="characters" spellcheck="false">${btn('Join room', 'join')}</div></div></div><p class="note">Players connect to each other directly, so everyone in a room can see each other's network address. Your solo run is not touched.</p>`, btn('Back', 'close'));
    const n = (Net.isHost ? Net.members() : Net.roster).length; return wrap('Room', `<div class="roomcode"><output>${esc(Net.code)}</output>${btn('Copy invite link', 'copylink')}</div><p class="state"><b>${this.status()}.</b> ${esc(Net.note)}</p>${Net.status === 'in' ? `${head(`Players <small>${n} of ${MAX_PLAYERS}</small>`)}${this.people()}<p class="state"><b>${this.match()}.</b></p>${Net.isHost ? btn(n > 1 ? 'Start the match' : 'Start alone, friends can join later', 'startmatch', 'pri') : ''}` : '<p class="note">This can take a few seconds. If nobody is in the room yet, you become its host.</p>'}`, btn('Main menu', 'close') + btn('Leave room', 'leave', 'bad'), 'slim');
  },
  pauseHTML() { return wrap('Menu', `<p class="note">The game keeps going while this is open.</p><nav class="stack">${btn('Back to the game', 'close', 'pri')}${btn('Inventory and skeleton', 'go:inventory')}${btn('Evolution', 'go:evolve')}${btn('Map', 'go:map')}${btn('Quests', 'go:quests')}${btn('Settings', 'sub:settings')}</nav>${head(`Room ${esc(Net.code)}`)}<p class="state"><b>${this.status()}.</b> ${esc(Net.note)}</p>${this.people()}<div class="acts">${btn('Copy invite link', 'copylink')}${btn('Leave room', 'leave', 'bad')}</div>${Net.isHost && Net.peers.size ? '<p class="note">If you leave, the next player becomes the host and the match goes on.</p>' : ''}`, '', 'slim'); },
  // ---------- in the match: teammates' bars and name tags ----------
  partyHTML() { const o = G.players.filter(p => p !== G.me).map(p => `<div class="mate ${p.dead ? 'down' : ''}"><b style="color:${p.soulCol}">${esc(p.name)}</b> <small>${p.dead ? 'Down' : 'Level ' + p.lvl}${p.peer === Net.host ? ', host' : ''}</small><div class="bar hp"><i style="--w:${R0(clamp(p.hp / p.s.mhp, 0, 1) * 50) * 2}%"></i></div></div>`).join(''), w = Net.status === 'moving' ? `<div class="mate net">${esc(Net.note)}</div>` : ''; return w + o + (G.leaveT > 0 ? `<div class="mate net">Going down in ${Math.ceil(G.leaveT)}</div>` : ''); },
  tags(c) {
    for (const p of G.players) { const x = R0(p.x), top = R0(p.y - (p.dead ? 20 : p.look.g.leg + 34)); if (p !== G.me) pixText(c, p.name, x, top, p.dead ? '#ff9d6b' : p.soulCol); if (p.dead) { pixText(c, 'DOWN', x, top + 8, '#ff9d6b'); if (p.rev > 0) { c.fillStyle = INK; c.fillRect(x - 13, top + 15, 26, 4); c.fillStyle = p.soulCol; c.fillRect(x - 12, top + 16, R0(24 * p.rev / REVIVE), 2); } } else if (p !== G.me && (p.offer || p.busy === true)) pixText(c, 'CHOOSING', x, top - 8, '#cfc6b2'); }
  }
};
const hasBuffP = (P, id) => P.buffs.some(b => b.id === id);
const freshBodyKeep = p => { const b = freshBody(); b.dead = p.dead; b.st = p.st; return b; };
// effects and sounds of the simulation are repeated on the guests' screens. Alone, these wrappers only pass the call on
for (const k of FXN) { const f = FX[k]; FX[k] = function (...a) { if (Coop.rec && !((k === 'soul' && !(a[3] > 1)) || (k === 'smoke' && a[2] < 2))) Coop.fx(k, a); return f.apply(FX, a); }; }
{ const f = Snd.play; Snd.play = function (k) { if (Coop.rec && G.P) { if (QUIET.has(k)) { if (!mine()) return Coop.tell(G.P, ['s', k]); } else { Coop.fx('snd', [k, R0(G.P.x), R0(G.P.y)]); if (!mine() && dist(G.P, G.me) > 430) return; } } return f.call(Snd, k); }; }
