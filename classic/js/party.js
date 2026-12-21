'use strict';
// ---------- who is playing. Alone you are a party of one; co-op (js/coop.js) adds more ----------
// G.P is always the player the current code is about. as(p, fn) runs fn about someone else.
const as = (p, fn) => { const was = G.P; G.P = p; try { return fn(p); } finally { G.P = was; } };
const each = fn => { for (const p of [...G.players]) as(p, fn); };
const mine = () => G.P === G.me;
const living = () => G.co ? G.players.filter(p => !p.dead) : G.players;
const setParty = (list, me) => { G.players = list; G.me = G.P = me; };
function nearestOf(list, o) { let b = null, m = 1e9; for (const p of list) { const d = dist(p, o); if (d < m) { m = d; b = p; } } return b; }
// more players: sturdier enemies, but not a full extra health bar each
const partyHP = boss => G.co ? 1 + (G.players.length - 1) * (boss ? .75 : .65) : 1;
// foes stick to one target for a moment, so they do not flicker between two players
function foeTarget(e, dt) {
  if (!G.co) return G.P; const T = e.tg; e.tgT = (e.tgT || 0) - dt;
  if (T && !T.dead && G.players.includes(T) && (e.co || e.tgT > 0)) return T;
  const L = living(); if (!L.length) return T || G.me; e.tgT = rnd(.6, 1.4); return e.tg = e.boss && chance(.35) ? pick(L) : nearestOf(L, e);
}
// who a piece of loot flies to
function catcher(p) {
  if (!G.co) return G.P; const own = p.own !== undefined && G.players.some(q => q.no === p.own) ? p.own : null;
  return nearestOf(G.players.filter(q => !q.dead && (own === null || q.no === own) && !(p.k === 'heart' && q.hp >= q.s.mhp)), p);
}
// ---------- what the player is pressing. Remote players' input arrives in the same shape ----------
const noInput = () => ({ mx: 0, my: 0, tx: 0, ty: 0, lmb: false, hit: {} });
const PRESS = ['dash', 'q', 'e', 'r', 'use', 'skull', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6'];
function readInput() {
  const o = screenToWorld(In.mx, In.my), h = {}; for (const k of ['dash', 'q', 'e', 'r', 'use']) if (hit(k)) h[k] = true; if (In.rhit) h.skull = true; for (let i = 1; i < 7; i++) if (In.hit['Digit' + i]) h['c' + i] = true;
  return { mx: held('right') - held('left') + ((In.down.ArrowRight || 0) - (In.down.ArrowLeft || 0)), my: held('down') - held('up') + ((In.down.ArrowDown || 0) - (In.down.ArrowUp || 0)), tx: o.x, ty: o.y, lmb: In.lmb, hit: h };
}
// ---------- messages. They go to the player they are about, wherever that player sits ----------
const say = (t, col = '#efe4c6', icon) => mine() ? UI.toast(t, col, icon) : Coop.tell(G.P, ['t', t, col, icon || 0]);
const sayAll = (t, col) => each(() => say(t, col));
const sayBanner = (t, s) => mine() ? UI.banner(t, s) : Coop.tell(G.P, ['b', t, s, 0]);
const announce = (t, s, boss) => each(() => mine() ? UI.banner(t, s, boss) : Coop.tell(G.P, ['b', t, s, boss ? 1 : 0]));
const openUI = (k, data) => mine() ? UI.show(k, data) : Coop.tell(G.P, ['u', k]);
