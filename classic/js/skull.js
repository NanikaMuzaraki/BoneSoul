'use strict';
// ---------- Skull Toss: your head is a boomerang ----------
function tossSkull() {
  const P = G.P, k = P.sk; if (k.out) { k.ret = true; k.hits.clear(); return; } if (k.cd > 0) return;
  k.out = true; k.ret = false; k.t = 0; k.x = P.x; k.y = P.y; k.vx = Math.cos(P.aim) * 340; k.vy = Math.sin(P.aim) * 340; k.hits = new Set(); k.first = true; k.bounce = 0; k.a = 0; Snd.play('toss'); P.kx -= Math.cos(P.aim) * 40; P.ky -= Math.sin(P.aim) * 40;
}
function skullHit(e, m = 1) {
  const P = G.P, U = P.skulls, k = P.sk; k.hits.add(e); G.run.skullHits++; hitFoe(e, 1.35 * m * (U.heavy ? 1.5 : 1), { src: 'skull', ang: Math.atan2(k.vy, k.vx), kb: U.heavy ? 170 : 90, burn: U.burning || P.fx.burnToss, slow: U.frozen ? 2.5 : 0, curse: U.cursed }); G.stop = Math.max(G.stop, .025); shake(1.5);
  if (k.first) { k.first = false; if (U.explosive) { boom(k.x, k.y, 46, '#ff8a4a', 5); hitFoes(circ(k.x, k.y, 46), 1, { src: 'skull', kb: 110 }); } if (U.splitting) for (let i = -1; i < 2; i++) shoot({ x: k.x, y: k.y, a: Math.atan2(k.vy, k.vx) + i * .9 + .3, sp: 230, team: 'me', m: .55, kind: 'skull', col: P.soulCol, src: 'skull', home: 5, life: .8 }); }
}
function updSkull(dt) {
  const P = G.P, k = P.sk; k.cd -= dt; if (!k.out) return; k.t += dt; k.a += dt * 17; const U = P.skulls;
  if (!k.ret) {
    const nx = k.x + k.vx * dt, ny = k.y + k.vy * dt; const wall = (x, y) => { const t = tileAt(Math.floor(x / TS), Math.floor(y / TS)); if (t === T_CRACK) crackWall(); return t === T_WALL || t === T_GATE || t === T_CRACK; };
    let bounced = false; if (wall(nx, k.y)) { k.vx *= -1; bounced = true; } else k.x = nx; if (wall(k.x, ny)) { k.vy *= -1; bounced = true; } else k.y = ny; if (bounced) { Snd.play('bonk'); FX.burst(k.x, k.y - 8, 4, '#cbc9c3', 60); if (++k.bounce > 2) k.ret = true; }
    for (const e of G.foes) if (!e.dead && e.spawnT <= 0 && !k.hits.has(e) && dist(k, e) < e.r + 8) { skullHit(e); if (!U.piercing) { const n = nearestFoe(k.x, k.y, 95, k.hits); if (n && k.hits.size < 4) { const a = angTo(k, n); k.vx = Math.cos(a) * 340; k.vy = Math.sin(a) * 340; k.t = Math.min(k.t, .3); } else k.ret = true; } if (k.ret) k.hits.clear(); break; }
    if (k.t > .55) { k.ret = true; k.hits.clear(); }
  } else {
    const a = angTo(k, P), s = 300 + k.t * 160; k.vx = Math.cos(a) * s; k.vy = Math.sin(a) * s; k.x += k.vx * dt; k.y += k.vy * dt; if (U.returning) for (const e of G.foes) if (!e.dead && e.spawnT <= 0 && !k.hits.has(e) && dist(k, e) < e.r + 8) skullHit(e, .8);
    if (dist(k, P) < 11 || k.t > 3) { k.out = false; k.cd = .45; Snd.play('catch'); FX.burst(P.x, P.y - 20, 5, P.soulCol, 40); }
  }
  for (const p of W.props) if (p.urn && !p.gone && dist(p, k) < 12) breakUrn(p); if (chance(dt * 40)) FX.soul(k.x, k.y - 10, P.soulCol);
}
function crackWall() { const l = W.links.find(l => l.secret); if (!l || l.open) return; l.open = true; l.a.doors.push(l.crack); for (const [x, y] of l.crack) { W.t[y * MW + x] = T_FLOOR; FX.bones(x * TS + 8, y * TS + 8, 8, 'rock'); FX.smoke(x * TS + 8, y * TS + 8, 6); } Snd.play('boom'); shake(6); each(p => { p.run.secret = true; }); sayAll('A hidden passage', '#ffd76a'); }
