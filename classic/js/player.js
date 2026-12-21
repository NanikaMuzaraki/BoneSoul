'use strict';
// ---------- player state, stats, movement and basic attacks ----------
const SLOTKEYS = ['skull', 'ribs', 'larm', 'rarm', 'legs', 'relic'];
let _uid = 1; const mkItem = (id, up = 0) => ({ id, up, uid: _uid++ + Date.now() * 1000 % 1e12 });
function newPlayer(prof = S) { // prof: { start, perms } of whoever is playing
  return { x: 0, y: 0, vx: 0, vy: 0, kx: 0, ky: 0, r: 5, aim: 0, t: 0, move: 0, form: 'baby', hp: 100, soul: 40, lvl: 1, xp: 0, eq: { weapon: mkItem(prof.start) }, bag: [], mats: { bones: 0, iron: 0, core: 0, sigil: 0, gcore: 0 }, souls: { warrior: 0, beast: 0, arcane: 0, cursed: 0, ancient: 0 }, cons: { health: 1 + (prof.perms.potion || 0), soul: 0, powder: 0, elixir: 0, speed: 0, defense: 0, shard: 0 },
    cards: {}, skulls: {}, mut: {}, syn: {}, altar: {}, known: ['boneToss'], slots: { q: 'boneToss', e: null, r: null }, rank: {}, cd: { q: 0, e: 0, r: 0 }, buffs: [], shrine: null, rerolls: 1 + (prof.perms.reroll || 0), fx: {}, s: {}, undyingUsed: false, perms: prof.perms, run: freshRun(), pend: [], pendT: 0, offer: null, morph: null, near: null, redT: 0, whiteT: 0, safe: 0, healed: 0, in: noInput(), ...freshBody() };
}
const freshBody = () => ({ sk: { out: false, cd: 0, hits: new Set() }, inv: 0, dashT: 0, dashes: 1, dashCd: 0, atkT: -1, atkCd: 0, combo: 0, comboT: 0, atkDir: 1, shield: 0, shieldT: 0, orbit: 0, sureCrit: 0, st: { poison: 0, slow: 0, broken: 0 }, flash: 0, still: 0, dead: false, spin: 0 });
const hasBuff = id => G.P.buffs.some(b => b.id === id);
function addBuff(id, t, st = {}, n = '', col = '#fff') { const P = G.P, b = P.buffs.find(b => b.id === id); if (b) { b.t = Math.max(b.t, t); } else P.buffs.push({ id, t, T: t, st, n, col }); calcStats(); }
const eqIds = P => { const o = {}; for (const k in P.eq) if (P.eq[k]) o[k] = P.eq[k].id; return o; };
const itemStats = it => { const k = 1 + it.up * .22, o = {}; for (const [a, v] of Object.entries(ITEMS[it.id].st)) o[a] = v < 0 ? v : Math.round(v * k * 10) / 10; if (it.id && ITEMS[it.id].slot === 'weapon' && it.up) o.dmg = (o.dmg || 0) + it.up * 3; return o; };
function statsFor(P, form = P.form, eq = P.eq) {
  const m = {}; for (const k in STAT) m[k] = 0; const add = (st, n = 1) => { for (const k in st) m[k] += st[k] * n; }; const fx = {};
  add(FORMS[form].st); for (const k in eq) if (eq[k]) { add(itemStats(eq[k])); const f = ITEMS[eq[k].id].fx; if (f) fx[f] = 1; }
  for (const k in P.cards) add(CARDS[k].st, P.cards[k]); for (const k in P.mut) if (MUTS[k].st) add(MUTS[k].st); for (const k in P.altar) if (SOULS[k].st) add(SOULS[k].st, P.altar[k]); for (const k in P.perms) if (PERMS[k].st) add(PERMS[k].st, P.perms[k]); if (P.shrine != null) add(SHRINES[P.shrine].st); for (const b of P.buffs) add(b.st);
  const fury = FORMS[form].br === 'berserker' ? (1 - clamp(P.hp / (P.s.mhp || 100), 0, 1)) * [50, 60, 70][FORMS[form].stage - 3] : 0;
  const s = { ...m, mhp: Math.round((100 + m.hp + P.lvl * 3) * (1 + m.hpP / 100)), atk: (10 + m.dmg + P.lvl * .5) * (1 + (m.dmgP + fury) / 100), def: (2 + m.def) * (1 + m.defP / 100), spd: 86 * (1 + Math.min(m.spdP, 80) / 100), asp: 1 + clamp(m.asP, -40, 130) / 100, crit: Math.min(80, 5 + m.crit), cdmg: 150 + m.cdmg, mcap: Math.round((100 + m.cap) * (1 + m.capP / 100)), pen: Math.min(80, m.pen), cdr: Math.min(45, m.cdr) }; s.fx = fx; return s;
}
function calcStats() { const P = G.P, pct = P.s.mhp ? P.hp / P.s.mhp : 1, old = P.s.mhp; P.s = statsFor(P); P.fx = P.s.fx; P.weapon = ITEMS[P.eq.weapon.id]; if (old && old !== P.s.mhp) P.hp = Math.min(P.s.mhp, P.s.mhp > old ? P.hp + P.s.mhp - old : Math.max(1, pct * P.s.mhp)); P.hp = Math.min(P.hp, P.s.mhp); P.soul = Math.min(P.soul, P.s.mcap); P.look = lookOf(P.form, eqIds(P)); P.soulCol = FORMS[P.form].soul; P.maxDash = FORMS[P.form].br === 'assassin' ? 2 : 1; P.dashes = Math.min(P.dashes, P.maxDash); const g = FORMS[P.form].g; P.r = g.tw > 18 ? 7 : g.tw > 14 ? 6 : 5; if (mine()) document.documentElement.style.setProperty('--soul', P.soulCol); }

function updPlayer(dt) {
  const P = G.P, s = P.s; P.t += dt; P.flash -= dt; if (P.dead) return;
  for (const k of ['inv', 'atkCd', 'comboT', 'sureCrit']) P[k] -= dt; for (const k in P.st) P.st[k] = Math.max(0, P.st[k] - dt); for (const k in P.cd) P.cd[k] = Math.max(0, P.cd[k] - dt);
  let ch = false; for (const b of P.buffs) { b.t -= dt; if (b.t <= 0) ch = true; } if (ch) { P.buffs = P.buffs.filter(b => b.t > 0); } if (ch || FORMS[P.form].br === 'berserker' && (P.fT = (P.fT || 0) - dt) < 0) { P.fT = .3; calcStats(); }
  if (P.shieldT > 0 && (P.shieldT -= dt) <= 0) P.shield = 0;
  const rg = s.regen * (P.syn.fortress && P.still > .4 ? 3 : 1) + (hasBuff('aura') ? s.mhp * .03 : 0); if (rg) heal(rg * dt, true); P.soul = Math.min(s.mcap, P.soul + 1.2 * dt);
  if (P.st.poison > 0) { P.pt = (P.pt || 0) - dt; if (P.pt <= 0) { P.pt = .6; hurtPlayer(s.mhp * .012 + 1, { dot: true, pierce: true, el: 'poison' }); FX.soul(P.x, P.y - 8, '#7ee06a', 2); } }
  const I = P.in; P.aim = Math.atan2(I.ty - (P.y - 7), I.tx - P.x); P.tx = I.tx; P.ty = I.ty; if (P.sk.out) P.aim += Math.sin(P.t * 7) * .22;
  let mx = I.mx, my = I.my; const l = Math.hypot(mx, my); if (l) { mx /= l; my /= l; }
  P.dashCd -= dt; if (P.dashCd <= 0 && P.dashes < P.maxDash) { P.dashes++; P.dashCd = 2 * (1 - s.cdr / 200); }
  if (I.hit.dash && P.dashes > 0 && P.dashT <= 0) { if (P.dashes === P.maxDash) P.dashCd = 2 * (1 - s.cdr / 200); P.dashes--; startDash(l ? Math.atan2(my, mx) : P.aim, .19, 300 * (1 + s.dashP / 100)); }
  if (P.dashT > 0) { P.dashT -= dt; moveBody(P, P.dvx * dt, P.dvy * dt); P.gh = (P.gh || 0) - dt; if (P.gh <= 0) { P.gh = .035; FX.ghost(P.look, P.x, P.y, { t: P.t, move: 1, aim: P.aim, atk: -1, headless: P.sk.out }, P.soulCol); } if (P.dashHit || P.syn.phantom || P.fx.dashCurse) for (const e of G.foes) if (!P.dhit.has(e) && dist(e, P) < e.r + 12) { P.dhit.add(e); hitFoe(e, P.dashHit || (P.syn.phantom ? 1.4 : .3), { src: 'abil', kb: 40, curse: P.fx.dashCurse, ang: Math.atan2(P.dvy, P.dvx) }); } if (P.fx.dashFire && chance(.5)) zone({ x: P.x, y: P.y, r: 10, t: 1.6, m: .25, every: .4, col: '#ff8a4a', eff: { burn: 1, quiet: 1 } }); if (P.dashT <= 0) { P.dashHit = 0; if (P.onLand) { P.onLand(); P.onLand = null; } P.vx = P.dvx * .25; P.vy = P.dvy * .25; } }
  else { const tile = W.haz[Math.floor(P.y / TS) * MW + Math.floor(P.x / TS)]; let sl = 1; if (tile === 2 && !P.fx.terrain) { sl = .6; P.st.poison = Math.max(P.st.poison, .7); } if (tile === 1 && !P.fx.terrain && spikesUp()) hurtPlayer(10 * FLOORS[W.fi].dmg, { kb: 0 }); if (P.st.slow > 0) sl *= .55; if (P.atkT >= 0) sl *= P.weapon.w.rate < 1.6 ? .6 : .78; const sp = s.spd * sl; P.vx = lerp(P.vx, mx * sp, Math.min(1, dt * 14)); P.vy = lerp(P.vy, my * sp, Math.min(1, dt * 14)); moveBody(P, (P.vx + P.kx) * dt, (P.vy + P.ky) * dt); }
  P.kx *= Math.exp(-9 * dt); P.ky *= Math.exp(-9 * dt); P.move = lerp(P.move, l ? 1 : 0, Math.min(1, dt * 12)); P.still = l ? 0 : P.still + dt; if (l && (P.fs = (P.fs || 0) + dt * s.spd) > 26) { P.fs = 0; Snd.play('step'); }
  if (P.atkT >= 0) { const w = P.weapon.w; P.atkT += dt / P.atkD; if (!P.struck && P.atkT >= .35) { P.struck = true; strike(); } if (P.atkT >= 1) P.atkT = -1; } if (I.lmb && P.atkCd <= 0 && P.dashT <= 0) beginAttack();
  if (I.hit.skull) tossSkull(); for (const k of ['q', 'e', 'r']) if (I.hit[k]) cast(k); if (P.orbit > 0) updOrbit(dt); updSkull(dt);
  Object.keys(CONSUMABLES).forEach((c, i) => { if (I.hit['c' + (i + 1)]) useCons(c); });
}
const spikesUp = () => (G.time % 2.8) > 1.9;
function startDash(a, t, sp) { const P = G.P; P.dvx = Math.cos(a) * sp; P.dvy = Math.sin(a) * sp; P.dashT = t; P.inv = Math.max(P.inv, t + .1); P.dhit = new Set(); P.gh = 0; P.atkT = -1; Snd.play('dash'); FX.smoke(P.x, P.y, 5); }
function beginAttack() { const P = G.P, w = P.weapon.w; if (P.comboT <= 0) P.combo = 0; const rate = Math.min(7, w.rate * P.s.asp), D = 1 / rate, fin = P.combo === 2; P.atkCd = D * (fin ? 1.25 : 1); P.atkD = Math.min(.34, D * .85); P.atkT = 0; P.struck = false; P.comboT = P.atkCd + .45; P.atkDir = P.combo === 1 ? -1 : 1; P.fin = fin; Snd.play(fin || w.m > 1.6 ? 'heavy' : 'swing'); }
function strike() {
  const P = G.P, w = P.weapon.w, f = FORMS[P.form], fin = P.fin; P.combo = (P.combo + 1) % 3; let m = w.m * (fin ? (P.weapon.id === 'greatsword' ? 2 : 1.6) : 1); const R = (w.range + f.g.arm * .5) * (fin ? 1.15 : 1), a = P.aim, o = { src: 'melee', kb: w.kb * (fin ? 1.9 : 1) }, y = P.y - 6, col = P.soulCol;
  if (w.kind === 'swing') { FX.slash(P.x, y, a, R, w.arc * (fin ? 1.2 : 1), col, P.atkDir, fin ? .22 : .16); hitFoes(cone(P.x, P.y, a, R, w.arc * (fin ? 1.2 : 1)), m, o); }
  else if (w.kind === 'thrust') { FX.thrust(P.x, y, a, R + 6, col); hitFoes(beam(P.x, P.y, a, R, fin ? 26 : 15), m, o); if (fin) for (const q of [-.35, .35]) { FX.thrust(P.x, y, a + q, R, col); } }
  else if (w.kind === 'arrow') { for (const q of fin ? [-.18, 0, .18] : [0]) shoot({ x: P.x, y: P.y, a: a + q, sp: 360, team: 'me', m: m * (fin ? .7 : 1), kind: 'arrow', col, src: 'proj', pierce: 2, kb: 60, life: .9 }); Snd.play('arrow'); }
  else { shoot({ x: P.x + Math.cos(a) * 10, y: P.y + Math.sin(a) * 10, a, sp: 230, team: 'me', m, kind: 'orb', r: fin ? 7 : 5, col, src: 'proj', home: 2.6, kb: 50, life: 1.1, boom: fin ? 34 : 0 }); Snd.play('magic'); }
  if (w.kind === 'swing' || w.kind === 'thrust') { P.kx += Math.cos(a) * (fin ? 90 : 45); P.ky += Math.sin(a) * (fin ? 90 : 45); }
  if (f.br === 'mage') for (let i = 0; i < f.stage - 2; i++) shoot({ x: P.x, y: P.y, a: a + (i - (f.stage - 3) / 2) * .45, sp: 210, team: 'me', m: .42, kind: 'orb', r: 3, col: '#cfa8ff', home: 5, life: .95 });
  if (fin && f.br === 'berserker') { const r = 34 + f.stage * 5, x = P.x + Math.cos(a) * R * .7, yy = P.y + Math.sin(a) * R * .7; FX.ring(x, yy, r, '#ff8a4a', .35, 5); FX.smoke(x, yy, 6); shake(4); Snd.play('slam'); hitFoes(circ(x, yy, r), .7, { src: 'abil', kb: 110 }); }
  if (fin && P.fx.finisherWave) { FX.ring(P.x, P.y, 56, '#f0c457', .35, 4); hitFoes(circ(P.x, P.y, 56), .6, { src: 'abil', kb: 80 }); }
  if (fin) { G.stop = Math.max(G.stop, .02); }
}
function useCons(c) { const P = G.P; if (!P.cons[c]) return; if (c === 'health') { if (P.hp >= P.s.mhp) return say('Already at full health'); heal(P.s.mhp * .4); P.st.poison = 0; } else if (c === 'soul') { if (P.soul >= P.s.mcap) return say('Soul Energy is already full'); P.soul = Math.min(P.s.mcap, P.soul + 60); } else addBuff(c, 20, CONSUMABLES[c].buff, CONSUMABLES[c].n, RAMP[CONSUMABLES[c].ramp][3]); P.cons[c]--; Snd.play('potion'); FX.soul(P.x, P.y, RAMP[CONSUMABLES[c].ramp][3], 9); }
