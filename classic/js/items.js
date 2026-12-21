'use strict';
// ---------- loot, pickups, crafting ----------
function rollRarity(boost = 0) { const L = G.P.s.luck / 100, f = W.fi; const w = RARITY.map((r, i) => r.w * (i === 0 ? 1 / (1 + boost * 1.6) : 1) * (1 + (L * .6 + f * .12 + boost * .55) * i * .7)); return weighted([0, 1, 2, 3, 4], i => i < boost - 1 ? 0 : w[i]); }
function rollItem(boost = 0, slot) { let r = rollRarity(boost); const pool = Object.values(ITEMS).filter(i => !i.boss && i.id !== 'boneClub' && (!slot || i.slot === slot)); while (r >= 0) { const c = pool.filter(i => i.r === r); if (c.length) return weighted(c, i => i.slot === 'weapon' ? .8 : 1).id; r--; } return pick(pool).id; }
function dropPick(k, x, y, o = {}) { const a = rnd(TAU), s = rnd(20, 60); G.picks.push({ nid: ++G.nid, k, x, y, z: 6, vz: rnd(50, 100), vx: Math.cos(a) * s, vy: Math.sin(a) * s * .7, t: 0, n: 1, ...o }); }
function loot(e) {
  const P = G.P, s = P.s, ev = G.event && G.event.id, F = 1 + W.fi * .32, m = e.minion ? .35 : 1; let xp = e.d.xp * (e.boss ? 1 : F * [1, 1.6, 2.6, 5][e.tier]) * m, orbs = e.boss ? 14 : clamp(Math.round(xp / 9), 1, 7); if (ev === 'souls') xp *= 2; for (let i = 0; i < orbs; i++) dropPick('soul', e.x, e.y, { v: xp / orbs });
  let b = (e.boss ? 25 : (chance(.75) ? irnd(1, 3) : 0) * [1, 2, 3, 6][e.tier]) * (1 + s.boneP / 100) * (ev === 'bones' ? 2 : 1) * m; b = Math.round(b); while (b > 0) { const n = Math.min(b, b > 12 ? 5 : 2); b -= n; dropPick('bone', e.x, e.y, { n }); }
  if (e.minion) return; if (e.d.soul !== 'ancient' && (e.tier >= 2 || chance(.36))) dropPick('tsoul', e.x, e.y, { id: e.d.soul }); if (chance([.07, .2, .5, 1][e.tier])) dropPick('mat', e.x, e.y, { id: 'iron', n: 1 }); if (chance([.03, .08, .25, .6][e.tier])) dropPick('mat', e.x, e.y, { id: 'core', n: 1 });
  if (!e.boss && chance([.045, .08, .3, 1][e.tier] * (1 + s.luck / 100))) dropPick('item', e.x, e.y, { it: mkItem(rollItem([0, 0, 1, 2][e.tier])) }); if (chance(.05)) dropPick('cons', e.x, e.y, { id: pick(['health', 'health', 'soul', ...Object.keys(CONSUMABLES)]) }); if (chance(.05)) dropPick('heart', e.x, e.y); if (e.boss || (e.tier === 3 && chance(.12))) dropPick(e.tier === 3 ? 'cons' : 'heart', e.x, e.y, { id: 'shard' });
}
const SALV = [{ bones: 6 }, { bones: 11, iron: 1 }, { bones: 18, iron: 1, core: 1 }, { bones: 30, iron: 2, core: 1 }, { bones: 55, iron: 3, core: 2 }];
function salvage(it) { const g = SALV[ITEMS[it.id].r], P = G.P; for (const k in g) P.mats[k] += g[k] + (k === 'bones' ? it.up * 8 : 0); P.bag = P.bag.filter(b => b !== it); Snd.play('bone'); }
function gainItem(it) { const P = G.P, d = ITEMS[it.id], first = mine() && !S.items[it.id]; if (mine()) S.items[it.id] = 1; G.run.items++; if (d.r === 4 && !d.boss) G.run.legend = 1; const locked = d.slot === 'relic' && FORMS[P.form].stage < 2; const free = !P.eq[d.slot] || (d.slot === 'weapon' && P.eq.weapon.id === 'boneClub'); let how = ''; if (free && !locked) { if (P.eq[d.slot]) P.bag.push(P.eq[d.slot]); P.eq[d.slot] = it; calcStats(); how = 'Equipped'; } else if (P.bag.length >= 24) { salvage(it); how = 'Bag full, broken down'; } else { P.bag.push(it); how = 'In your bag (I)'; } Snd.play(d.r >= 3 ? 'legend' : 'item'); say(`${d.n}${first ? ' (new)' : ''}. ${how}`, RARITY[d.r].c, 'item:' + it.id); if (d.r >= 3) { FX.ring(P.x, P.y, 60, RARITY[d.r].c, .8, 5); } checkAch(); }
function equip(it) { const P = G.P, s = ITEMS[it.id].slot; if (s === 'relic' && FORMS[P.form].stage < 2) return false; const old = P.eq[s]; P.bag = P.bag.filter(b => b !== it); P.eq[s] = it; if (old) P.bag.push(old); calcStats(); Snd.play('item'); return true; }
function unequip(s) { const P = G.P; if (s === 'weapon' || !P.eq[s] || P.bag.length >= 24) return; P.bag.push(P.eq[s]); P.eq[s] = null; calcStats(); Snd.play('bone'); }
const canPay = c => { const P = G.P; return Object.entries(c).every(([k, v]) => k === 'souls' ? Object.entries(v).every(([a, n]) => P.souls[a] >= n) : (P.mats[k] || 0) >= v); };
const pay = c => { const P = G.P; for (const [k, v] of Object.entries(c)) if (k === 'souls') for (const a in v) P.souls[a] -= v[a]; else P.mats[k] -= v; };
const recipeCost = r => { const { out, ...c } = r; return c; };
// loot that lands inside a wall or tombstone drifts to the nearest open tile
function freeSpot(p, dt) { if (!p.to) { let m = 1e9; const X = Math.floor(p.x / TS), Y = Math.floor(p.y / TS); for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) if (tileAt(X + i, Y + j) === T_FLOOR) { const q = { x: (X + i) * TS + 8, y: (Y + j) * TS + 8 }, d = dist(p, q) + dist(q, G.P) * .05; if (d < m) { m = d; p.to = q; } } if (!p.to) p.to = { x: G.P.x, y: G.P.y }; } const a = angTo(p, p.to); p.x += Math.cos(a) * 90 * dt; p.y += Math.sin(a) * 90 * dt; }
function updPicks(dt) {
  const calm = !G.locked; for (const p of G.picks) {
    const P = catcher(p), R = P ? 34 * (1 + P.s.pick / 100) : 0;
    p.t += dt; if (p.z > 0 || p.vz > 0) { p.z += p.vz * dt; p.vz -= 320 * dt; if (p.z < 0) { p.z = 0; p.vz = 0; } } const f = Math.exp(-5 * dt); p.vx *= f; p.vy *= f; const nx = p.x + p.vx * dt, ny = p.y + p.vy * dt; if (solidAt(p.x, p.y)) as(P || G.P, () => freeSpot(p, dt)); else if (!solidAt(nx, ny)) { p.x = nx; p.y = ny; } else { p.vx *= -.5; p.vy *= -.5; }
    if (p.t < .45 || !P || P.dead) continue; const d = dist(p, P); if (p.k !== 'item' && !(p.k === 'heart' && P.hp >= P.s.mhp)) { if (d < R || calm && p.t > .8 && d < 420) { const a = angTo(p, P), s = 120 + (p.pull = (p.pull || 0) + dt * 420); p.x += Math.cos(a) * Math.min(d, s * dt); p.y += Math.sin(a) * Math.min(d, s * dt); } } if (d < 12 && !(p.k === 'heart' && P.hp >= P.s.mhp)) { p.gone = true; if (G.co && ['soul', 'bone', 'mat', 'tsoul'].includes(p.k)) each(() => take(p)); else as(P, () => take(p)); }
  } G.picks = G.picks.filter(p => !p.gone);
}
function take(p) {
  const P = G.P, run = G.run; switch (p.k) {
    case 'soul': { const g = 1 + P.s.soulP / 100; gainXP(p.v * g); P.soul = Math.min(P.s.mcap, P.soul + 3.2 * g); run.souls++; Snd.play('soul'); FX.soul(P.x, P.y - 6, P.soulCol); if (P.syn.devourer) heal(P.s.mhp * .02, true); break; }
    case 'bone': P.mats.bones += p.n; run.bones += p.n; Snd.play('bone'); break; case 'mat': P.mats[p.id] += p.n; say(`${MATS[p.id]}`, '#dbe6ee', `glyph:${p.id === 'core' ? 'core' : p.id === 'iron' ? 'ingot' : 'sigil'}:${p.id === 'gcore' ? 'dragon' : p.id === 'sigil' ? 'gold' : 'iron'}`); Snd.play('item'); if (p.id === 'sigil' || p.id === 'gcore') checkEvolve(); break;
    case 'tsoul': P.souls[p.id]++; say(SOULS[p.id].n, SOULS[p.id].c); Snd.play('soul'); checkEvolve(); break; case 'heart': heal(P.s.mhp * .12); Snd.play('potion'); break;
    case 'cons': P.cons[p.id]++; say(p.id === 'shard' ? 'Resurrection Shard' : CONSUMABLES[p.id].n, '#ffffff', 'glyph:potion:' + (p.id === 'shard' ? 'gold' : CONSUMABLES[p.id].ramp)); Snd.play('item'); break; case 'item': gainItem(p.it); }
  if (p.k !== 'soul') checkEvolve(); questTick();
}
