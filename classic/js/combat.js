'use strict';
// ---------- shapes, telegraphs, zones, projectiles, damage ----------
const circ = (x, y, r) => ({ k: 'c', x, y, r }), cone = (x, y, a, r, arc) => ({ k: 'a', x, y, a, r, arc }), beam = (x, y, a, len, w) => ({ k: 'l', x, y, a, len, w });
function inShape(s, x, y, r = 0) {
  const dx = x - s.x, dy = y - s.y, d = Math.hypot(dx, dy);
  if (s.k === 'c') return d <= s.r + r; if (s.k === 'a') return d <= s.r + r && (d < r + 6 || Math.abs(angDiff(s.a, Math.atan2(dy, dx))) <= s.arc / 2 + Math.atan2(r, d) * .7);
  const u = dx * Math.cos(s.a) + dy * Math.sin(s.a), v = -dx * Math.sin(s.a) + dy * Math.cos(s.a); return u > -r && u < s.len + r && Math.abs(v) < s.w / 2 + r;
}
// a telegraph is a warning on the ground. .hit() applies it to the player's side
function tele(owner, shape, t, o = {}) { const z = { nid: ++G.nid, ...shape, t, T: t, owner, ...o, hit(dmg, q = {}) { return hitSide(this, dmg, { x: this.x, y: this.y, foe: owner, ...q }); } }; G.teles.push(z); return z; }
function hitSide(s, dmg, o = {}) { let any = false; for (const p of living()) if (inShape(s, p.x, p.y, p.r)) any = as(p, () => hurtPlayer(dmg, o)) || any; for (const a of G.allies) if (inShape(s, a.x, a.y, a.r)) { a.hp -= dmg; a.flash = .1; } return any; }
function hitFoes(s, mult, o = {}) { let n = 0; for (const e of [...G.foes]) if (!e.dead && e.spawnT <= 0 && inShape(s, e.x, e.y, e.r)) { if (hitFoe(e, mult, { ang: Math.atan2(e.y - s.y, e.x - s.x), ...o })) n++; } for (const p of W.props) if (p.urn && !p.gone && inShape(s, p.x, p.y, 6)) breakUrn(p); return n; }
function breakUrn(p) { p.gone = true; FX.burst(p.x, p.y, 9, RAMP.dragon.slice(1, 4), 70); Snd.play('bone'); if (chance(.55)) dropPick('bone', p.x, p.y, { n: irnd(1, 3) }); if (chance(.12)) dropPick('heart', p.x, p.y); if (chance(.05)) dropPick('cons', p.x, p.y, { id: pick(Object.keys(CONSUMABLES)) }); }
const zone = o => { o.T = o.t; o.tk = 0; o.by = G.P; o.nid = ++G.nid; G.zones.push(o); return o; };
const boom = (x, y, r, col, sh = 5) => { FX.ring(x, y, r, col, .4, 5); FX.burst(x, y, 16, [col, '#fff', '#ffd76a'], r * 2.6, .45); FX.smoke(x, y, 6); shake(sh); Snd.play('boom'); };
function shake(n) { if (G.co && !Coop.shakes(n)) return; G.shake = Math.min(12, Math.max(G.shake, n * S.set.shake)); }

// ---------- damage to foes ----------
function hitFoe(e, mult, o = {}) {
  if (e.dead || e.inv > 0) return 0; const P = G.P, s = P.s; e.by = P; let base = s.atk * mult; if (o.src === 'abil') base *= 1 + s.magP / 100; if (o.src === 'skull') base *= 1 + s.skullP / 100; if (P.sk.out && o.src === 'melee') base *= .85;
  const behind = Math.abs(angDiff(e.aim, Math.atan2(e.y - P.y, e.x - P.x))) < 1.1, br = FORMS[P.form].br; let crit = o.crit || P.sureCrit > 0 || hasBuff('critburst') || (br === 'assassin' && behind && o.src !== 'dot') || chance(s.crit / 100); if (o.nocrit) crit = false;
  if (o.behind && behind) base *= o.behind; if (crit) base *= s.cdmg / 100; if (P.syn.executioner && e.hp < e.mhp * .4) base *= 1.4;
  const D = Math.max(0, e.def * (1 - s.pen / 100) - (e.st.broken > 0 ? 8 : 0)); base *= 30 / (30 + D);
  // guards and plates
  if (e.guard && !behind) { if (o.src === 'skull' || o.breaks) { e.guard = false; e.guardCd = 7; stun(e, 1.6); FX.word(e.x, e.y - 14, 'GUARD BROKEN', '#ffd76a'); Snd.play('block'); } else { base *= .22; FX.burst(e.x, e.y - 8, 4, '#dbe6ee', 70); Snd.play('block'); crit = false; } }
  if (e.plates > 0) { if (o.src === 'skull' || o.breaks) { e.plateHits = (e.plateHits || 0) + (o.breaks ? 2 : 1); if (e.plateHits >= 3) breakPlate(e); } base *= 1 - e.plates * .2; }
  if (o.exec && e.hp < e.mhp * .25 && !e.boss) base = e.hp + 1;
  const d = Math.max(1, Math.round(base * rnd(.92, 1.08))); e.hp -= d; e.flash = .09; e.alert = true; G.run.dealt += d; if (!o.quiet) { FX.num(e.x, e.y - e.r, crit ? d + '!' : d, crit ? '#ffd23f' : o.src === 'abil' ? '#c9b6ff' : o.src === 'skull' ? '#9ff0e0' : '#ffffff', crit ? 2 : 1); FX.burst(e.x, e.y - 6, crit ? 7 : 3, RAMP.bone.slice(2), 80, .35); Snd.play(crit ? 'crit' : o.src === 'skull' ? 'bonk' : 'hit'); if (crit) { G.stop = Math.max(G.stop, .045); shake(2.5); } }
  const kb = (o.kb || 0) * (P.fx.knock && o.src === 'melee' ? 1.6 : 1) * (e.boss ? .08 : e.tier === 3 ? .4 : 1) / (e.r > 9 ? 2 : 1); if (kb && o.ang !== undefined) { e.kx += Math.cos(o.ang) * kb * 2.4; e.ky += Math.sin(o.ang) * kb * 2.4; }
  if (!e.boss && e.id !== 'golem' && !e.armor && (kb > 85 || crit) && e.poise <= 0 && e.tier < 3) { stagger(e, .26); e.poise = 2.4; }
  if (o.stun) stun(e, o.stun); if (o.slow || (P.mut.frost && o.src === 'melee')) e.st.slow = Math.max(e.st.slow, o.slow || 1.4); if (o.burn || (crit && P.mut.ember) || (P.fx.burnHit && o.src === 'melee' && chance(.3))) e.st.burn = 3; if (o.curse || (o.src === 'melee' && P.weapon.w.curse)) e.st.curse = 4; if (o.broken) e.st.broken = 6;
  const ls = s.leech + (hasBuff('fury') ? 12 : 0); if (ls && o.src !== 'dot') heal(d * ls / 100, true);
  if (e.hp <= 0) killFoe(e, o); return d;
}
function dotFoe(e, d, c) { d = Math.max(1, Math.round(d)); e.hp -= d; G.run.dealt += d; FX.num(e.x, e.y - e.r, d, c); if (e.hp <= 0) killFoe(e, { src: 'dot' }); }
function stagger(e, t) { e.co = null; e.wind = 0; e.atk = -1; e.dashV = null; e.z = 0; e.roll = 0; e.inv = 0; e.fade = undefined; e.stagT = Math.max(e.stagT, t); G.teles = G.teles.filter(z => z.owner !== e); }
function stun(e, t) { if (e.boss) t *= e.id === 'golemBoss' ? 1 : .6; if (e.boss && e.stunCd > 0) return; if (e.boss) e.stunCd = 6; stagger(e, t); e.st.stun = t; }
function breakPlate(e) { e.plates--; e.plateHits = 0; FX.bones(e.x, e.y - 20, 12, 'rock'); FX.word(e.x, e.y - 40, 'ARMOR CRACKED', '#ffd76a', 1.4); Snd.play('boom'); shake(6); }

// ---------- damage to the player ----------
function hurtPlayer(d, o = {}) {
  const P = G.P; if (P.dead || G.won || P.safe > 0) return false; if (P.inv > 0 && !o.pierce) return false;
  if (hasBuff('immortal')) { FX.word(P.x, P.y - 8, 'IMMUNE', '#ffe08a', .5); P.inv = .3; return false; }
  if (o.el === 'fire' && P.fx.fireRes) return false; if ((o.el === 'curse' || o.el === 'poison') && P.fx.curseRes) d *= .5;
  const f = FORMS[P.form], s = P.s, from = o.x !== undefined ? Math.atan2(o.y - P.y, o.x - P.x) : null;
  if (f.br === 'knight' && from !== null && !o.dot && Math.abs(angDiff(P.aim, from)) < 1.15) { if (o.proj) { FX.burst(P.x + Math.cos(from) * 9, P.y - 8 + Math.sin(from) * 9, 5, '#fff0a8', 80); Snd.play('block'); return false; } d *= 1 - [.35, .45, .55][f.stage - 3]; Snd.play('block'); }
  d *= 30 / (30 + Math.max(0, s.def - (P.st.broken > 0 ? 10 : 0))) * (1 - Math.min(75, s.res + (hasBuff('fortress') ? 60 : 0) + (hasBuff('aura') ? 25 : 0) + (P.syn.fortress && P.still > .4 ? 25 : 0)) / 100); d = Math.max(1, Math.round(d));
  if (P.shield > 0 && !o.dot) { const a = Math.min(P.shield, d); P.shield -= a; d -= a; FX.word(P.x, P.y - 6, 'SHIELD', '#efe4c6', .5); if (d <= 0) { P.inv = .25; return false; } }
  P.hp -= d; G.run.taken += d; P.flash = .12; FX.num(P.x, P.y - 12, d, '#ff6b6b', d > P.s.mhp * .2 ? 2 : 1);
  if (!o.dot) { P.inv = .5; shake(4 + d / P.s.mhp * 14); G.stop = Math.max(G.stop, .05); G.redT = .35; Snd.play('hurt'); FX.bones(P.x, P.y, 3); if (from !== null && !hasBuff('rage')) { P.kx -= Math.cos(from) * (o.kb || 110); P.ky -= Math.sin(from) * (o.kb || 110); }
    if (o.foe && !o.foe.dead && !o.proj) { if (P.mut.blood) hitFoe(o.foe, 1.2, { src: 'dot', nocrit: true }); if (hasBuff('fortress')) hitFoe(o.foe, 1.5, { src: 'dot', nocrit: true }); if (o.foe.affix?.includes('vampiric')) { o.foe.hp = Math.min(o.foe.mhp, o.foe.hp + o.foe.mhp * .08); FX.word(o.foe.x, o.foe.y - 10, 'DRAINS', '#ff6b6b', .6); } } }
  if (o.poison) P.st.poison = Math.max(P.st.poison, o.poison * (P.fx.curseRes ? .5 : 1)); if (o.slow && !P.fx.terrain) P.st.slow = Math.max(P.st.slow, o.slow); if (o.broken) { P.st.broken = o.broken; FX.word(P.x, P.y - 22, 'ARMOR BROKEN', '#ff9d6b', 1); }
  if (P.hp <= 0) fatal(); return true;
}
function fatal() {
  const P = G.P, back = (pc, t) => { P.hp = P.s.mhp * pc; P.inv = 2; FX.word(P.x, P.y - 22, t, '#fff0a8', 1.6); FX.ring(P.x, P.y, 90, P.soulCol, .7, 6); Snd.play('evolve'); };
  if (P.mut.undying && !P.undyingUsed) { P.undyingUsed = true; back(.3, 'UNDYING WILL'); if (P.syn.detonation) { boom(P.x, P.y, 130, '#ff8a4a', 10); hitFoes(circ(P.x, P.y, 130), 9, { src: 'abil', kb: 200 }); } else for (const e of G.foes) { const a = angTo(P, e); if (dist(P, e) < 90 && !e.boss) { e.kx += Math.cos(a) * 300; e.ky += Math.sin(a) * 300; } } return; }
  if (P.cons.shard) { P.cons.shard--; back(.5, 'SHARD OF LIFE'); return; }
  P.hp = 0; P.dead = true; G.deadT = 0; FX.bones(P.x, P.y, 22); FX.soul(P.x, P.y, P.soulCol, 16); Snd.play('die'); shake(8); if (G.co && living().length) return Coop.downed(P); Snd.music('over'); Snd.play('over');
}
function heal(n, quiet) { const P = G.P; if (P.dead) return; const h = Math.min(P.s.mhp - P.hp, n); P.hp += h; if (!quiet && h >= 1) FX.num(P.x, P.y - 14, '+' + Math.round(h), '#8fe388'); }

// ---------- projectiles ----------
function shoot(o) { const a = o.a; G.shots.push({ nid: ++G.nid, by: G.P, r: 4, life: 1.6, team: 'foe', dmg: 5, kind: 'orb', col: '#fff', vx: Math.cos(a) * o.sp, vy: Math.sin(a) * o.sp, hits: new Set(), pierce: 0, t: 0, z: 8, ...o }); }
function updShots(dt) { for (const b of G.shots) as(b.by || G.P, () => updShot(b, dt)); G.shots = G.shots.filter(b => b.life > 0); }
function updShot(b, dt) {
    b.life -= dt; b.t += dt; if (b.team === 'fx') return; if (b.home) { const T = b.team === 'foe' ? nearestOf(living(), b) : nearestFoe(b.x, b.y, 130, b.hits); if (T) { const a = Math.atan2(b.vy, b.vx), n = a + clamp(angDiff(a, angTo(b, T)), -b.home * dt, b.home * dt), s = Math.hypot(b.vx, b.vy); b.vx = Math.cos(n) * s; b.vy = Math.sin(n) * s; } }
    b.x += b.vx * dt; b.y += b.vy * dt; if (flyBlock(b.x, b.y)) { b.life = 0; FX.burst(b.x, b.y - b.z, 4, b.col, 50); if (b.boom) blast(b); return; }
    if (chance(dt * 22) && b.kind !== 'arrow' && b.kind !== 'rock') FX.soul(b.x, b.y - b.z, b.col);
    if (b.team === 'foe') { for (const p of living()) if (b.life > 0 && dist(b, p) < b.r + p.r && p.inv <= 0) { as(p, () => hurtPlayer(b.dmg, { x: b.x - b.vx * .1, y: b.y - b.vy * .1, proj: true, foe: b.owner, ...b.eff })); b.life = 0; FX.burst(b.x, b.y - b.z, 6, b.col, 70); } for (const a of G.allies) if (b.life > 0 && dist(b, a) < b.r + a.r) { a.hp -= b.dmg; a.flash = .1; b.life = 0; } }
    else { for (const e of G.foes) if (!e.dead && e.spawnT <= 0 && !b.hits.has(e) && dist(b, e) < b.r + e.r) { b.hits.add(e); if (b.boom) { b.life = 0; blast(b); break; } hitFoe(e, b.m, { src: b.src || 'abil', ang: Math.atan2(b.vy, b.vx), kb: b.kb || 30, ...b.eff }); if (b.pierce-- <= 0) { b.life = 0; break; } } for (const p of W.props) if (p.urn && !p.gone && dist(p, b) < 10) breakUrn(p); }
}
function blast(b) { boom(b.x, b.y, b.boom, b.col, 4); if (b.team === 'foe') hitSide(circ(b.x, b.y, b.boom), b.dmg, { x: b.x, y: b.y, ...b.eff }); else hitFoes(circ(b.x, b.y, b.boom), b.m, { src: 'abil', kb: 90 }); }
function nearestFoe(x, y, R, skip) { let b = null, m = R; for (const e of G.foes) { if (e.dead || e.spawnT > 0 || (skip && skip.has(e))) continue; const d = Math.hypot(e.x - x, e.y - y) - e.r; if (d < m) { m = d; b = e; } } return b; }
function updZones(dt) { for (const z of G.zones) as(z.by || G.P, () => { z.t -= dt; z.tk -= dt; if (z.follow) { z.x = z.follow.x; z.y = z.follow.y; } if (z.tk <= 0) { z.tk = z.every || .5; if (z.fn) z.fn(z); else if (z.team === 'foe') { for (const P of living()) if (P.dashT <= 0 && !(P.fx.terrain && z.ground) && inShape(circ(z.x, z.y, z.r - 2), P.x, P.y, 0)) as(P, () => hurtPlayer(z.dmg, { dot: true, el: z.el, pierce: P.inv < .5, slow: z.slow, poison: z.poison })); } else hitFoes(circ(z.x, z.y, z.r), z.m, { src: 'abil', ...z.eff }); } if (chance(dt * 14)) { const a = rnd(TAU), r = Math.sqrt(Math.random()) * z.r; FX.soul(z.x + Math.cos(a) * r, z.y + Math.sin(a) * r * .8, z.col); } }); G.zones = G.zones.filter(z => z.t > 0); }
