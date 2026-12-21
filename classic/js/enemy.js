'use strict';
// ---------- foes. Each attack is a generator: "yield seconds" waits, "yield 0" waits one frame ----------
function mkFoe(id, x, y, tier = 0) {
  const d = FOES[id], F = FLOORS[W.fi], t = FOE_TIER[tier], own = d.boss, hp = Math.round(d.hp * (own ? 1 : F.hp * t.hp) * partyHP(own));
  const e = { nid: ++G.nid, id, d, x, y, vx: 0, vy: 0, kx: 0, ky: 0, r: d.r * (own ? 1 : t.sc), sc: own ? 1 : t.sc, hp, mhp: hp, dmg: d.dmg * (own ? 1 : F.dmg * t.dmg), def: d.def, spd: d.spd * (own ? 1 : rnd(.92, 1.08)), tier, affix: [], t: rnd(9), aim: rnd(TAU), move: 0, atk: -1, arc: 2, dir: 1, wind: 0, co: null, w: 0, cd: rnd(.4, 1.3), spawnT: own ? .1 : rnd(.45, .95), alert: false, age: 0, st: { burn: 0, slow: 0, curse: 0, stun: 0, broken: 0 }, dot: 0, poise: 0, stagT: 0, flash: 0, side: chance(.5) ? 1 : -1, boss: !!d.boss, inv: 0, wx: x, wy: y };
  if (tier >= 2 && !own) { const pool = shuffle(Object.keys(AFFIX)); e.affix = pool.slice(0, tier - 1); if (e.affix.includes('swift')) e.spd *= 1.35; }
  if (id === 'guardian') e.guard = true; if (id === 'cursedKnight') e.guard = true; if (id === 'golemBoss') e.plates = 3; e.name = own ? d.n : [t.n, ...e.affix.map(a => AFFIX[a]), d.n].filter(Boolean).join(' '); if (!S.foes[id]) { S.foes[id] = { seen: 1, kills: 0 }; } G.foes.push(e); return e;
}
const swing = (e, D, arc, dir = 1) => { e.atk = 0; e.atkD = D; e.arc = arc; e.dir = dir; e.wind = 0; };
const lunge = (e, a, sp, t) => { e.dashV = { x: Math.cos(a) * sp, y: Math.sin(a) * sp, t }; };
const face = e => e.aim = angTo(e, e.T || G.P);

// ---------- attacks ----------
const ATK = {
  *zombie(e) { const a = face(e); const z = tele(e, cone(e.x, e.y, a, 32 * e.sc, 1.5), .6); e.wind = 1; yield .6; swing(e, .3, 1); lunge(e, a, 130, .16); Snd.play('swing'); yield .06; z.hit(e.dmg); yield .7; e.cd = rnd(.5, 1); },
  *warrior(e) { for (const d of [1, -1]) { const a = face(e), z = tele(e, cone(e.x, e.y, a, 32 * e.sc, 1.9), d > 0 ? .42 : .3); e.wind = 1; e.dir = d; yield z.t; swing(e, .22, 2.2, d); lunge(e, a, 100, .1); FX.slash(e.x, e.y - 6, a, 30, 1.9, '#ffb84d', d); Snd.play('swing'); z.hit(e.dmg); yield .22; } e.back = .7; yield .2; e.cd = rnd(.8, 1.5); },
  *archer(e) { let a = face(e); e.atk = 0; e.atkD = 99; const n = e.tier > 1 ? 5 : 3, z = tele(e, beam(e.x, e.y, a, 190, 5), .65); yield .4; yield .25; for (let i = 0; i < n; i++) { shoot({ x: e.x, y: e.y, a: a + (i - (n - 1) / 2) * .2, sp: 170, dmg: e.dmg, kind: 'arrow', col: '#ffd76a', owner: e }); } Snd.play('arrow'); e.atk = -1; yield .4; e.cd = rnd(1.3, 2.1); },
  *hound(e) { const a = face(e), z = tele(e, beam(e.x, e.y, a, 105, 15), .5); e.wind = 1; Snd.play('warn'); yield .5; e.wind = 0; lunge(e, a, 420, .26); let hitb = false; for (let t = 0; t < .28; t += yield 0) { e.z = Math.sin(t / .28 * Math.PI) * 9; if (!hitb && hitSide(circ(e.x, e.y, 12), e.dmg, { x: e.x, y: e.y, foe: e })) hitb = true; } e.z = 0; yield .5; e.cd = rnd(1.2, 2.2); },
  *ghost(e) { const a = face(e); e.wind = 1; for (let t = 0; t < .5; t += yield 0) e.fade = lerp(.35, 1, t / .5); const z = tele(e, beam(e.x, e.y, a, 85, 14), .35); yield .35; e.wind = 0; lunge(e, a, 300, .28); Snd.play('magic'); let h = false; for (let t = 0; t < .28; t += yield 0) if (!h && hitSide(circ(e.x, e.y, 11), e.dmg, { x: e.x, y: e.y, foe: e, el: 'curse', slow: .8 })) h = true; e.fade = .3; yield .3; e.cd = rnd(1.4, 2.4); },
  *spider(e) { const d = dist(e, e.T); const a = face(e); if (d > 60) { const z = tele(e, beam(e.x, e.y, a, 130, 5), .4); yield .4; shoot({ x: e.x, y: e.y, a, sp: 190, dmg: e.dmg * .5, kind: 'web', r: 6, col: '#dbe6ee', eff: { slow: 1.6 }, owner: e }); Snd.play('arrow'); yield .3; e.cd = rnd(1.5, 2.6); } else { const z = tele(e, cone(e.x, e.y, a, 26 * e.sc, 1.4), .32); e.wind = 1; yield .32; e.wind = 0; lunge(e, a, 160, .1); z.hit(e.dmg, { poison: 3, el: 'poison' }); Snd.play('swing'); e.back = .6; yield .2; e.cd = rnd(.7, 1.4); } },
  *mage(e) { e.wind = 1; face(e); if (chance(.4)) { const T = e.T, z = tele(e, circ(T.x, T.y, 34), .9, { free: 1 }); Snd.play('warn'); yield .9; e.wind = 0; boom(z.x, z.y, 34, '#ad78cc', 3); z.hit(e.dmg * 1.2, { el: 'curse' }); } else { yield .5; e.wind = 0; const n = e.tier > 1 ? 3 : 1; for (let i = 0; i < n; i++) { shoot({ x: e.x, y: e.y - 4, a: face(e) + (i - (n - 1) / 2) * .5, sp: 95, dmg: e.dmg, kind: 'orb', r: 5, col: '#c08bff', home: 1.5, life: 3, owner: e, eff: { el: 'curse' } }); Snd.play('magic'); yield .16; } } e.atk = 0; e.atkD = .3; yield .4; e.cd = rnd(1.5, 2.4); },
  *guardian(e) { const a = face(e), z = tele(e, cone(e.x, e.y, a, 38 * e.sc, 2), .65); const g = e.guard; e.guard = false; e.wind = 1; yield .65; swing(e, .3, 2.6); lunge(e, a, 120, .12); Snd.play('heavy'); FX.slash(e.x, e.y - 6, a, 36, 2, '#a5b4c4', 1); z.hit(e.dmg, { kb: 220 }); yield .75; if (g) e.guard = true; e.cd = rnd(1.1, 1.9); },
  *golem(e) { const z = tele(e, circ(e.x, e.y, 52 * e.sc), .95); e.wind = 1; Snd.play('warn'); yield .95; e.wind = 0; e.atk = 0; e.atkD = .5; boom(e.x, e.y, 52 * e.sc, '#a7a5a6', 6); z.hit(e.dmg, { kb: 260 }); yield 1; e.cd = rnd(1.4, 2.2); },
  *golemThrow(e) { const a = face(e), z = tele(e, beam(e.x, e.y, a, 180, 11), .75); e.wind = 1; yield .75; e.wind = 0; e.atk = 0; e.atkD = .4; shoot({ x: e.x, y: e.y, a, sp: 200, dmg: e.dmg * .8, kind: 'rock', r: 8, col: '#a7a5a6', owner: e }); Snd.play('toss'); yield .6; e.cd = rnd(1.6, 2.6); },
  *knight(e) { let a = face(e); const z = tele(e, beam(e.x, e.y, a, 95, 18), .55); e.wind = 1; yield .55; e.wind = 0; swing(e, .3, 1.4); lunge(e, a, 370, .24); Snd.play('heavy'); let h = false; for (let t = 0; t < .24; t += yield 0) if (!h && hitSide(circ(e.x, e.y, 15), e.dmg, { x: e.x, y: e.y, foe: e })) h = true; yield .15; a = face(e); const y = tele(e, circ(e.x, e.y, 42), .5); e.wind = 1; yield .5; swing(e, .3, 5.5, -1); FX.slash(e.x, e.y - 6, a, 40, 6, '#ff6b57', -1, .25); y.hit(e.dmg, { kb: 170 }); Snd.play('heavy'); yield .8; e.cd = rnd(1.2, 2); }
};
// ---------- movement brains: set e.mx/e.my (0..1) or start an attack ----------
const go = (e, a, k = 1) => { e.mx = Math.cos(a) * k; e.my = Math.sin(a) * k; };
function chase(e, k = 1) { const T = e.T; if (sight(e, T)) return go(e, angTo(e, T), k); const f = flowDir(e); go(e, f === null ? angTo(e, T) : f, k); }
const start = (e, k) => { e.co = ATK[k](e); e.w = 0; };
const BRAIN = {
  zombie(e, d) { if (d < 30 + e.r && e.cd <= 0) start(e, 'zombie'); else chase(e, .7 + Math.abs(Math.sin(e.t * 2.4)) * .5); },
  warrior(e, d) { if (d < 34 + e.r && e.cd <= 0) start(e, 'warrior'); else if (d < 58 && e.cd > 0) go(e, angTo(e, e.T) + 1.7 * e.side, .55); else chase(e); },
  archer(e, d, see) { if (d < 75) go(e, angTo(e.T, e) + .5 * e.side, 1.15); else if (d > 165 || !see) chase(e); else if (e.cd <= 0) start(e, 'archer'); else go(e, angTo(e, e.T) + Math.PI / 2 * e.side, .4); if (d < 60 && e.cd <= 0 && see) start(e, 'archer'); },
  hound(e, d, see) { if (see && d < 105 && d > 30 && e.cd <= 0) start(e, 'hound'); else if (d < 85 && see) go(e, angTo(e, e.T) + (d < 55 ? 2.2 : 1.55) * e.side, .8); else chase(e); if (d < 26 && e.cd <= 0) start(e, 'hound'); },
  ghost(e, d) { e.fade = lerp(e.fade ?? .8, e.cd > .8 ? .22 : .85, .04); if (d < 85 && e.cd <= 0) start(e, 'ghost'); else go(e, angTo(e, e.T) + Math.sin(e.t * 2) * .9 + (d < 60 ? 1.6 * e.side : 0), 1); },
  spider(e, d, see) { if (e.cd <= 0 && see && (d < 26 + e.r || (d > 70 && d < 140 && chance(.02)))) start(e, 'spider'); else if (Math.sin(e.t * 3.1 + e.side) > -.35) { chase(e, 1); const a = Math.atan2(e.my, e.mx) + Math.sin(e.t * 5) * .8; go(e, a, 1); } },
  mage(e, d, see) { if (d < 62 && (e.tp || 0) <= 0) { e.tp = 4.5; FX.smoke(e.x, e.y, 9, '#443c7c'); const p = randomSpot(G.room, 110); e.x = p.x; e.y = p.y; FX.smoke(e.x, e.y, 9, '#443c7c'); FX.ring(e.x, e.y, 24, '#c08bff'); Snd.play('magic'); e.cd = Math.max(e.cd, .5); return; } if (d > 170 || !see) chase(e); else if (e.cd <= 0) start(e, 'mage'); else if (d < 100) go(e, angTo(e.T, e), .8); },
  guardian(e, d) { if (d < 38 + e.r && e.cd <= 0) start(e, 'guardian'); else if (d > 34) chase(e, e.guard ? .8 : 1.1); },
  golem(e, d, see) { if (d < 52 && e.cd <= 0) start(e, 'golem'); else if (d > 95 && see && e.cd <= 0) start(e, 'golemThrow'); else chase(e); },
  knight(e, d, see) { if (d < 90 && see && e.cd <= 0) start(e, 'knight'); else if (d < 65) go(e, angTo(e, e.T) + 1.6 * e.side, .6); else chase(e); }
};
function updFoe(e, dt) {
  const P = G.P; e.t += dt; e.age += dt; e.flash -= dt; for (const k of ['cd', 'poise', 'stagT', 'inv', 'back', 'tp', 'guardCd', 'stunCd']) if (e[k] > 0) e[k] -= k === 'cd' ? dt * (1 + W.fi * .15) : dt;
  if (e.spawnT > 0) { e.spawnT -= dt; if (chance(dt * 20)) FX.smoke(e.x, e.y, 1, W.biome === 'grave' ? '#3d5343' : '#4b2a69'); return; }
  const st = e.st; for (const k in st) st[k] = Math.max(0, st[k] - dt); e.dot -= dt; if (e.dot <= 0 && (st.burn || st.curse)) { e.dot = .5; as(e.by || P, P => { const b = P.s.atk * (1 + P.s.magP / 200); if (st.burn) { dotFoe(e, b * .16, '#ff9d4a'); FX.soul(e.x, e.y - 8, '#ff9d4a', 2); } if (!e.dead && st.curse) { dotFoe(e, b * .22, '#ad78cc'); FX.soul(e.x, e.y - 8, '#ad78cc', 2); } }); if (e.dead) return; }
  if (e.guard === false && e.guardCd <= 0 && !e.co && e.guardCd !== undefined) { e.guard = true; e.guardCd = undefined; }
  if (e.atk >= 0) { e.atk += dt / e.atkD; if (e.atk >= 1) e.atk = -1; }
  e.mx = e.my = 0; e.T = P; if (G.allies.length && !e.boss) { for (const a of G.allies) if (dist(a, e) < dist(P, e) * .75) e.T = a; }
  const d = dist(e, e.T), frozen = st.stun > 0 || e.stagT > 0;
  if (!P.dead && !G.won && !frozen) {
    if (!e.alert && !e.boss) { if ((d < 135 && sight(e, P)) || e.age > 3.2) { e.alert = true; FX.word(e.x, e.y - 8, '!', '#ffd23f', .7); for (const o of G.foes) if (!o.alert && dist(o, e) < 90) o.alert = true; } else { if (dist(e, { x: e.wx, y: e.wy }) < 8 || chance(dt * .4)) { e.wx = e.x + rnd(-40, 40); e.wy = e.y + rnd(-40, 40); } go(e, angTo(e, { x: e.wx, y: e.wy }), .3); e.aim = Math.atan2(e.my, e.mx); } }
    else if (e.co) { e.w -= dt; let g = 0; while (e.co && e.w <= 0 && g++ < 9) { const c = e.co, r = c.next(dt); if (e.co !== c) break; if (r.done) { e.co = null; e.wind = 0; break; } if (!r.value) { e.w = 0; break; } e.w += r.value; } }
    else { if (e.cd > 0 || e.boss) { const w = angDiff(e.aim, angTo(e, e.T)); e.aim += clamp(w, -dt * (e.id === 'guardian' || e.boss ? 3.2 : 12), dt * (e.id === 'guardian' || e.boss ? 3.2 : 12)); } else face(e); if (e.back > 0) go(e, angTo(e.T, e), .9); else (e.boss ? bossBrain : BRAIN[e.id])(e, d, sight(e, e.T)); if (e.affix.length) affixes(e, dt); }
  }
  let sp = e.spd * (st.slow > 0 ? .5 : 1); const fly = e.id === 'ghost'; e.vx = lerp(e.vx, e.mx * sp, Math.min(1, dt * 9)); e.vy = lerp(e.vy, e.my * sp, Math.min(1, dt * 9)); let dx = e.vx + e.kx, dy = e.vy + e.ky; if (e.dashV) { dx += e.dashV.x; dy += e.dashV.y; if ((e.dashV.t -= dt) <= 0) e.dashV = null; }
  for (const o of G.foes) if (o !== e && !o.dead && o.spawnT <= 0) { const X = e.x - o.x, Y = e.y - o.y, q = X * X + Y * Y, m = e.r + o.r; if (q < m * m && q > .01) { const l = Math.sqrt(q), f = (m - l) * 7 * (e.boss ? .1 : 1); dx += X / l * f; dy += Y / l * f; } }
  e.wall = moveBody(e, dx * dt, dy * dt, fly || e.boss); if (G.room) { const R = G.room; e.x = clamp(e.x, R.x * TS + e.r, (R.x + R.w) * TS - e.r); e.y = clamp(e.y, R.y * TS + e.r * .5, (R.y + R.h) * TS - e.r * .5); }
  const kf = Math.exp(-10 * dt); e.kx *= kf; e.ky *= kf; e.move = lerp(e.move, Math.min(1, Math.hypot(e.vx, e.vy) / 26), .2);
}
function affixes(e, dt) {
  e.ax = (e.ax || 2) - dt; if (e.affix.includes('burning') && chance(dt * 3)) zone({ x: e.x, y: e.y, r: 11, t: 2.2, team: 'foe', dmg: e.dmg * .3, el: 'fire', col: '#ff8a4a', every: .5, ground: 1 });
  if (e.ax > 0) return; e.ax = rnd(5, 7); if (e.affix.includes('frost')) { const z = tele(e, circ(e.x, e.y, 58), .8, { free: 1 }); later(.8, () => { if (e.dead) return; FX.ring(z.x, z.y, 58, '#91cde2', .4, 5); z.hit(e.dmg * .6, { slow: 2 }); Snd.play('magic'); }); } else if (e.affix.includes('summoner') && G.foes.length < 12) { for (let i = 0; i < 2; i++) { const m = mkFoe('zombie', e.x + rnd(-20, 20), e.y + rnd(-20, 20)); m.hp = m.mhp *= .5; m.minion = true; } FX.ring(e.x, e.y, 40, '#7ee06a'); Snd.play('magic'); }
}
function killFoe(e, o = {}) {
  if (e.dead) return; e.dead = true; const P = G.P; G.teles = G.teles.filter(z => z.owner !== e); each(p => { p.run.kills++; if (e.tier >= 2) p.run.elites++; }); if (G.co) Coop.killed(e.id); S.total.kills++; S.foes[e.id].kills++; Snd.play('die');
  const ramp = { zombie: 'flesh', gnaw: 'flesh', ghost: 'spirit', golem: 'rock', golemBoss: 'rock' }[e.id] || 'bone'; FX.bones(e.x, e.y, e.boss ? 40 : 9, ramp); FX.burst(e.x, e.y - 6, 10, ['#fff', RAMP[ramp][3]], 110); if (e.id !== 'ghost') decal(e.x, e.y, ramp); if (e.tier >= 2) shake(5);
  if (e.affix.includes('volatile')) { const z = tele(null, circ(e.x, e.y, 46), .7); later(.7, () => { boom(z.x, z.y, 46, '#ff8a4a', 5); hitSide(circ(z.x, z.y, 46), e.dmg, { x: z.x, y: z.y }); }); }
  if (P.mut.explosive && !e.boss && o.src !== 'boomdeath' && chance(.3)) later(.12, () => { boom(e.x, e.y, 46, '#ffbf69', 3); hitFoes(circ(e.x, e.y, 46), 1.1, { src: 'boomdeath', kb: 80 }); });
  loot(e); if (e.boss) bossDown(e); each(() => { questTick(); checkAch(); });
}
function decal(x, y, ramp) { if (G.co) Coop.fx('decal', [x, y, ramp]); const g = W.gctx; for (let i = 0; i < 5; i++) { const X = Math.round(x + rnd(-10, 10)), Y = Math.round(y + rnd(-6, 6)); if (solidAt(X, Y)) continue; g.fillStyle = INK; g.fillRect(X - 1, Y - 1, 5, 4); g.fillStyle = RAMP[ramp][irnd(1, 3)]; g.fillRect(X, Y, irnd(2, 3), 2); } }
