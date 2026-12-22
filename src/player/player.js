// ---------- the player: movement first, everything else on top ----------
import { G, TS, SET, later, flag, setFlag } from '../core/state.js';
import { clamp, rnd, chance } from '../core/util.js';
import { isDown, wasHit } from '../core/input.js';
import { FX } from '../core/fx.js';
import { Snd } from '../core/audio.js';
import { moveBody, onSpikes, floorAhead, boxHits, tileAt, blocks, PLAT, wetAt, grips, slickAt, windAt, onTwin, deepAt, draftAt, ropeAt } from '../world/tiles.js';
import { PLATS } from '../world/platforms.js';
import { strike, hurtPlayer, quake } from '../systems/combat.js';
import { has, wears } from '../systems/progress.js';
import { drawHero } from './art.js';
// all the numbers that decide how it feels
export const MOVE = { run: 116, accel: 1050, stop: 1400, air: 780, airStop: 420, grav: 980, hang: .6, cut: 2.3, fall: 1.12, maxFall: 330, jump: 332, leap: 292, coyote: .09, buffer: .11, roll: 225, rollT: .27, rollCd: .42, dash: 330, dashT: .2, slide: 42, kick: 150, swim: 175, surface: 310, slam: 480, slick: .2 };
export const MENDCOST = 33, BURSTCOST = 33;
export const newPlayer = (x, y) => ({ x, y, px: x, py: y, w: 8, h: 14, vx: 0, vy: 0, face: 1, ground: false, nudge: true, coyote: 0, buffer: 0, jumping: false, leapt: false, roll: 0, rollCd: 0, dash: 0, dashed: false, slam: 0, blow: 0, shift: 0, shiftCd: 0, wet: false, cling: 0, gripT: 0, gripD: 0, away: 0, atk: null, atkCd: 0, combo: 0, charge: 0, mend: 0, inv: 0, hurt: 0, lock: 0, drop: 0, squash: 0, walk: 0, idle: 0, sit: 0, joy: 0, look: 0, fear: 0, tilt: 0, blink: 2, breath: false, dead: 0, safe: { x, y }, air: 0 });
export const HOOKR = 56, HOOKMIN = 44, HOOKPUMP = 9, HOOKHOP = 160; // catch reach, how hard leaning pumps the swing, and the hop when letting go
export const hookNear = (P, far = HOOKR) => { let best = null, bd = far; for (const p of G.props) if (p.k === 'hook') { const d = Math.hypot(p.x - P.x, p.hy - (P.y - 12)); if (d < bd && p.hy < P.y - 12) { bd = d; best = p; } } return best; };
function unhook(P, fly) { const H = P.hook; P.hook = null; P.hookCd = .3; if (!fly) { P.vx *= .4; P.vy = Math.min(P.vy, 0) * .4; return; } P.vx = H.w * H.L * Math.cos(H.th) * 1.05; P.vy = -H.w * H.L * Math.sin(H.th) - HOOKHOP; P.fling = .45; P.jumping = false; P.squash = .3; refillAir(P); Snd.play('jump'); FX.soul(P.x, P.y - 10, '#ffd08a', 5); }
const burstCost = () => wears('echo') ? 22 : BURSTCOST;
export const refillAir = P => { P.leapt = false; P.dashed = false; };
export const EMOTES = ['wave', 'cheer', 'rest', 'laugh'];
export function updPlayer(dt) {
  const P = G.P, s = G.save.player, S = G.st; P.px = P.x; P.py = P.y; for (const k of ['inv', 'hurt', 'lock', 'drop', 'rollCd', 'atkCd', 'buffer', 'coyote', 'shiftCd', 'hookCd', 'fling']) P[k] = Math.max(0, P[k] - dt);
  P.squash *= Math.pow(.0005, dt); P.joy = Math.max(0, P.joy - dt); if (P.dead) { P.dead += dt; return; }
  if (P.emote) { P.emote.t -= dt; if (P.emote.t <= 0) P.emote = null; } EMOTES.forEach((e, i) => { if (wasHit(e)) { P.emote = { k: i + 1, t: e === 'rest' ? 4 : 2.2 }; if (e === 'cheer') P.joy = 1; Snd.play('tick'); } }); // emotes: 1 wave, 2 cheer, 3 sit down, 4 laugh
  const free = !P.lock && !P.hurt && !P.roll && !P.dash && !P.slam && !P.blow, on = a => free && isDown(a), hit = a => free && wasHit(a); let mx = (on('right') ? 1 : 0) - (on('left') ? 1 : 0); if (P.mend > 0) mx = 0;
  const wet = wetAt(P.x, P.y - 7); if (wet !== P.wet) { P.wet = wet; if (Math.abs(P.vy) > 60) { Snd.play('splash'); FX.burst(P.x, P.y - 8, 8, ['#91cde2', '#e0f8ff'], 90, .4); } if (wet) refillAir(P); } if (wet && chance(.05)) FX.soul(P.x, P.y - 12, '#91cde2', 1);
  // ---- walls: press toward one in midair to hold on ----
  if (P.away > 0) { P.away -= dt; mx = 0; } P.cling = 0; P.gripT = Math.max(0, P.gripT - dt); if (has('cling') && mx && !P.ground && !wet && free && grips(P, mx)) { P.gripT = .1; P.gripD = mx; if (P.vy > 0) { P.cling = 1; refillAir(P); if (chance(.2)) FX.smoke(P.x + mx * 4, P.y - 4, 1, '#4b4f63'); } }
  // ---- ropes, vines and chains: hold up to climb, down to slide, jump to leap off ----
  P.ropeCd = Math.max(0, (P.ropeCd || 0) - dt); const lineUnder = P.ground && isDown('down') && onThin(P) ? ropeAt({ x: P.x, y: P.y + 4 }) : null, line = free && !P.hook && !P.wet && !P.ropeCd ? ropeAt(P) || lineUnder : null;
  if (!line || P.rope && P.ground && isDown('down') && !onThin(P)) P.rope = 0; else if (!P.rope && (isDown('up') || isDown('down') && (!P.ground || lineUnder)) && !P.mend && !P.charge) { P.rope = 1; P.jumping = false; P.ground = false; P.cling = 0; P.gripT = 0; P.buffer = 0; refillAir(P); Snd.play('step'); if (!flag('seen.rope')) setFlag('seen.rope'); }
  // ---- run ----
  const top = MOVE.run * (1 + S.spd / 100) * (P.charge > .3 ? .55 : 1) * (P.wet ? wears('tide') ? 1.05 : .78 : 1);
  if (P.dash > 0) { P.dash -= dt; P.vx = P.face * MOVE.dash; FX.soul(P.x, P.y - 5, '#cfa3f0', 1); if (P.dash <= 0) { if (boxHits(P.x, P.y, P.w, P.h, false, P.shift) && (P.deep = (P.deep || 0) + dt) < .5) P.dash = .01; else { if (P.deep >= .5) { P.x = P.safe.x; P.y = P.safe.y; } P.dash = 0; P.deep = 0; P.vx = P.face * top; } } } // never stops inside a veil
  else if (P.roll > 0) { P.roll -= dt; P.vx = P.face * MOVE.roll * (P.roll > .07 ? 1 : .6); if (chance(.5)) FX.smoke(P.x, P.y - 1, 1, '#4b4f63'); if (P.roll <= 0) { P.roll = 0; P.rollCd = MOVE.rollCd; } }
  else if (P.fling > 0 && !P.ground && Math.abs(P.vx) > top && mx !== -Math.sign(P.vx)) { /* flung from a lantern: keep the speed for a moment */ }
  else if (!P.hurt) { const cleats = wears('skate'), W = P.wet || P.ground && !mx ? 0 : windAt(P) * (P.ground ? .5 : 1) * (cleats ? .4 : 1), a = (mx ? (P.ground ? MOVE.accel : MOVE.air) : (P.ground ? MOVE.stop : MOVE.airStop)) * (P.ground && !cleats && slickAt(P) ? MOVE.slick : 1), want = mx * top + W, d = want - P.vx; P.vx += clamp(d, -a * dt * (mx && Math.sign(want) !== Math.sign(P.vx) ? 1.7 : 1), a * dt * (mx && Math.sign(want) !== Math.sign(P.vx) ? 1.7 : 1)); if (mx && !(P.atk && P.atk.t < .12)) P.face = mx; }
  // ---- jump, with a little forgiveness on both sides ----
  if (P.ground) { P.coyote = MOVE.coyote; refillAir(P); } if (free && wasHit('jump')) P.buffer = MOVE.buffer;
  if (P.buffer && free) {
    if (P.rope) { P.rope = 0; P.ropeCd = .3; P.vy = -MOVE.jump * (isDown('down') ? 0 : .92); P.vx = mx * MOVE.run; P.jumping = true; P.buffer = P.coyote = 0; P.squash = .3; refillAir(P); Snd.play('jump'); }
    else if (isDown('down') && P.ground && onThin(P)) { P.drop = .16; P.buffer = 0; P.ground = false; P.coyote = 0; P.y += 1; P.vy = 40; }
    else if (P.wet) { const top = !wetAt(P.x, P.y - 15); P.vy = -(top ? MOVE.surface : MOVE.swim * (wears('tide') ? 1.25 : 1)); P.jumping = top; P.buffer = P.coyote = 0; P.ground = false; P.ride = null; P.squash = .25; P.mend = 0; refillAir(P); Snd.play(top ? 'splash' : 'swim'); FX.burst(P.x, P.y, 4, ['#91cde2', '#5398c1'], 50, .4); }
    else if (P.gripT && !P.coyote) { P.vy = -MOVE.jump * .95; P.vx = -P.gripD * MOVE.kick; P.face = -P.gripD; P.away = .12; P.gripT = 0; P.jumping = true; P.buffer = 0; P.squash = .3; refillAir(P); Snd.play('jump'); FX.smoke(P.x + P.gripD * 4, P.y - 4, 4, '#7f7d87'); }
    else if (P.coyote) { P.vy = -MOVE.jump; P.jumping = true; P.buffer = P.coyote = 0; P.ground = false; P.ride = null; P.squash = .32; P.mend = 0; Snd.play('jump'); FX.smoke(P.x, P.y, 3, '#4b4f63'); }
    else if (has('leap') && !P.leapt) { P.leapt = true; P.vy = -MOVE.leap; P.jumping = true; P.buffer = 0; P.squash = .35; Snd.play('leap'); FX.ring(P.x, P.y, 18, '#83dccb', .35, 3); FX.soul(P.x, P.y, '#83dccb', 8); }
  }
  const hang = !P.ground && !P.wet && !P.cling && free && isDown('jump') && Math.abs(P.vy) < 42; // a held jump floats for a blink at the top, so a long jump can be steered
  if (P.vy >= 0) P.jumping = false; const lift = P.jumping && !isDown('jump') ? MOVE.cut : P.vy > 0 ? MOVE.fall : 1; P.vy = Math.min(wears('drift') && !G.room.d.trial && free && isDown('jump') && !P.jumping ? 95 : P.wet ? Math.max(85, P.vy * .9) : P.cling ? MOVE.slide : MOVE.maxFall, P.vy + MOVE.grav * (P.wet && !P.jumping ? .33 : lift) * (hang ? MOVE.hang : 1) * dt); if (P.dash > 0) P.vy = 0;
  // ---- the three skills of the outer wilds ----
  if (P.wet && deepAt(P.x, P.y - 7)) { if (!has('lung')) { if (wetAt(P.x, P.y - 15) && !P.slam) { P.vy = Math.min(P.vy, -125); if (chance(.15)) FX.soul(P.x, P.y - 12, '#91cde2', 1); } } else if (on('down')) { P.vy = Math.min(P.vy + 700 * dt, 210); if (chance(.3)) FX.soul(P.x, P.y - 14, '#bdf1ff', 1); } } // without the Tide Lung, deep water floats you back up
  P.glide = has('gale') && !G.room.d.trial && free && isDown('jump') && !P.jumping && !P.wet && !P.ground && !P.cling && P.dash <= 0;
  if (P.glide) { if (draftAt(P)) { P.vy = Math.max(-200, P.vy - 1500 * dt); if (chance(.4)) FX.soul(P.x + rnd(-5, 5), P.y, '#e6f4ff', 1); } else if (P.vy > 48) P.vy = 48; }
  P.ember = has('ember');
  if (P.rope && line) { // hand over hand
    const cx = (line.x + line.w / 2) * TS, up = isDown('up'), dn = isDown('down'), y0 = line.y * TS; P.glide = false; P.jumping = false; P.vx = clamp((cx - P.x) / dt, -120, 120); P.vy = up ? -112 : dn ? 150 : 0; if (dn) P.drop = .05; if (mx) P.face = mx;
    if (up || dn) { P.hand = (P.hand || 0) + dt * (up ? 9 : 5); if (up && Math.floor(P.hand) !== P.handN) { P.handN = Math.floor(P.hand); Snd.play('step'); } } if (up && P.y + P.vy * dt <= y0 + 1) { P.y = y0 - 1; P.vy = 0; P.rope = 0; P.ropeCd = .15; }
  }
  // ---- the Lantern Hook: hold jump near a hanging lantern to catch it, lean to swing, let go to fly ----
  if (!P.hook && has('hook') && free && isDown('jump') && !P.ground && !P.wet && !P.cling && !P.hookCd) { const p = hookNear(P); if (p) { const dx = P.x - p.x, dy = P.y - 12 - p.hy, L = clamp(Math.hypot(dx, dy), 26, HOOKR), th = Math.atan2(dx, dy); P.hook = { p, L, th, w: (P.vx * Math.cos(th) - P.vy * Math.sin(th)) / L }; P.jumping = false; P.squash = .2; P.mend = 0; Snd.play('clink'); FX.burst(p.x, p.hy, 6, ['#ffd08a', '#fff0c0'], 60, .3); } }
  if (P.hook) { const H = P.hook; if (!isDown('jump') || P.lock || P.hurt || P.dead) unhook(P, !P.hurt && !P.lock); else { H.L = Math.min(H.L + 60 * dt, Math.max(H.L, HOOKMIN)); H.w += (-980 / H.L * Math.sin(H.th) + (mx && Math.sign(H.w || mx) === mx ? mx * HOOKPUMP : 0)) * dt; H.w *= Math.pow(.85, dt); H.th += H.w * dt; if (Math.abs(H.th) > 1.5) { H.th = Math.sign(H.th) * 1.5; H.w = 0; } const tx = H.p.x + Math.sin(H.th) * H.L, ty = H.p.hy + Math.cos(H.th) * H.L + 12; P.vx = (tx - P.x) / dt; P.vy = (ty - P.y) / dt; P.glide = false; P.dash = 0; P.atk = null; P.charge = 0; if (mx) P.face = mx; } }
  if (P.slam) { P.slam += dt; P.vx = 0; P.vy = P.slam < .13 ? -50 : MOVE.slam; FX.soul(P.x + rnd(-4, 4), P.y - 8, P.slam < .13 ? '#ffd9a0' : '#ff9f5a', 1); if (P.wet || P.slam > 1.5) P.slam = 0; } // hangs for a moment, then falls like a stone
  // ---- tumble ----
  if (hit('dodge') && P.ground && !P.rollCd) { if (mx) P.face = mx; P.roll = MOVE.rollT; P.atk = null; P.charge = 0; P.mend = 0; Snd.play('dash'); FX.smoke(P.x, P.y, 5, '#4b4f63'); }
  else if (hit('dodge') && !P.ground && has('dash') && !P.dashed) { if (mx) P.face = mx; P.dash = MOVE.dashT; P.dashed = true; P.deep = 0; P.atk = null; P.charge = 0; P.jumping = false; P.vy = 0; P.squash = -.2; Snd.play('phantom'); FX.ring(P.x, P.y - 7, 16, '#cfa3f0', .3, 3); FX.soul(P.x, P.y - 7, '#dfb6ee', 6); }
  // ---- attacks: up, side, down, and a held heavy blow ----
  const W = S.weapon, speed = 1 + S.asp / 100;
  if (free && P.mend <= 0) {
    if (wasHit('attack')) { P.want = .12; P.charge = 0; } P.want = Math.max(0, (P.want || 0) - dt); if (P.want && !P.atkCd) { P.want = 0; swing(P, false); }
    if (isDown('attack') && !P.atk) { const b = P.charge, full = .55 / (1 + S.charge / 100); P.charge += dt; P.full = P.charge >= full; if (b < .2 && P.charge >= .2) Snd.play('charge'); if (b < full && P.full) { FX.ring(P.x, P.y - 8, 20, '#fff7d0', .25, 2); Snd.play('clink'); } if (P.charge > .2 && chance(.3)) FX.soul(P.x + P.face * 8, P.y - 6, P.full ? '#fff7d0' : '#83dccb', 1); }
    else if (!isDown('attack') && P.charge) { if (P.full && !P.atkCd) swing(P, true); P.charge = 0; P.full = false; }
    if (hit('special') && has('breath') && isDown('up')) breathe(P);
    else if (hit('special') && has('breaker') && isDown('down') && !P.ground && !P.wet) { P.slam = .001; P.atk = null; P.charge = 0; P.jumping = false; P.squash = -.25; Snd.play('leap'); FX.ring(P.x, P.y - 7, 18, '#ff9f5a', .25, 3); }
    else if (hit('special') && has('burst')) { if (s.soul >= burstCost()) burst(P); else { Snd.play('no'); P.dry = .3; } }
  }
  P.dry = Math.max(0, (P.dry || 0) - dt); if (P.atk) updSwing(P, dt); updTosses(P, dt); if (P.blow) updBreath(P, dt);
  // ---- mend: stand still, spend soul ----
  if (free && P.ground && isDown('mend') && !P.atk && s.health < S.hp && s.soul >= MENDCOST && Math.abs(P.vx) < 40) { P.mend += dt; if (chance(.4)) FX.soul(P.x + rnd(-10, 10), P.y, '#83dccb', 1); if (P.mend >= (wears('sap') ? .55 : .85)) { P.mend = .001; s.soul -= MENDCOST; s.health++; Snd.play('mend'); FX.ring(P.x, P.y - 8, 26, '#d9fff0', .4, 3); FX.soul(P.x, P.y - 6, '#d9fff0', 12); } } else P.mend = 0;
  if (hit('shift') && has('shift') && !P.shiftCd) soulShift(P);
  P.hooked = !!P.hook; P.phase = P.dash > 0; const vy = P.vy, was = P.ground; moveBody(P, dt, P.drop > 0); if (!P.ground && P.wall && P.wall === mx && P.vy > 0 && P.vy < 260 && free && !P.hook) lip(P, mx); if (P.hook && (P.ground || P.wall || P.ceil || Math.hypot(P.x - P.hook.p.x, P.y - 12 - P.hook.p.hy) > P.hook.L + 6)) unhook(P, false); // something solid is in the way: let go
  if (P.ground && P.ride && PLATS[P.ride.kind] === 'spring' && vy > 60 && !isDown('down') && !P.slam && !P.dead && !P.lock) { P.ride.press = 1; P.ground = false; P.ride = null; P.vy = -430; P.jumping = false; P.squash = .4; refillAir(P); Snd.play('leap'); FX.ring(P.x, P.y, 16, '#fff0d0', .25, 2); }
  if (P.slam && P.ground) crash(P);
  if (P.ground && !was) { if (vy > 120) { P.squash = -clamp(vy / 900, .12, .36); Snd.play('land'); FX.smoke(P.x, P.y, vy > 280 ? 6 : 3, '#4b4f63'); } P.air = 0; } if (!P.ground) P.air += dt;
  if (P.ground && !P.ride && !P.lock && !G.fadeTo && !G.room.d.trial && !onSpikes(P) && Math.abs(P.x - P.safe.x) > 4 && floorAhead(P, 1, 8) && floorAhead(P, -1, 8) && !onThin(P) && !onTwin(P)) { P.safe = { x: P.x, y: P.y }; }
  if (onSpikes(P) && !P.lock && !G.fadeTo) hurtPlayer(1, P.x, { hazard: true });
  // ---- small signs of life ----
  const busy = Math.abs(P.vx) > 8 || !P.ground || P.atk || P.mend || P.charge || P.hurt; P.walk += P.vx * P.face * dt * .16; if (P.ground && Math.abs(P.vx) > 50) { const n = Math.floor(P.walk / Math.PI); if (n !== P.stepN) { P.stepN = n; Snd.play('step'); } }
  P.idle = busy ? 0 : P.idle + dt; if (wears('coal') && P.idle > .6 && s.soul < MENDCOST) { s.soul = Math.min(MENDCOST, s.soul + 6 * dt); if (chance(.12)) FX.soul(P.x + rnd(-6, 6), P.y - 2, '#ff9f5a', 1); } P.sit = clamp(P.sit + (P.idle > 7 ? dt * 3 : -dt * 8), 0, 1); P.look = !busy && isDown('up') ? -1 : !busy && isDown('down') ? 1 : 0; P.lookT = P.look ? (P.lookT || 0) + dt : 0;
  if (P.idle > 2 && chance(dt * .5)) P.tilt = P.tilt ? 0 : rnd() < .5 ? -1 : 1; if (busy) P.tilt = 0; P.blink -= dt; if (P.blink < -.12) P.blink = rnd(1.5, 5);
  const big = G.foes.some(f => !f.dead && f.h > 20 && Math.abs(f.x - P.x) < 90 && Math.abs(f.y - P.y) < 50); P.fear = clamp(P.fear + (big && !P.atk ? dt * 2 : -dt * 3), 0, 1);
}
const onThin = P => { if (P.ride) return true; const ty = Math.floor((P.y + 1) / TS); let any = false; for (let tx = Math.floor((P.x - P.w / 2) / TS); tx <= Math.floor((P.x + P.w / 2 - .01) / TS); tx++) { const v = tileAt(tx, ty); if (blocks(v)) return false; if (v === PLAT) any = true; } return any; };
function swing(P, heavy) {
  const S = G.st, W = S.weapon, dir = isDown('up') ? 'up' : isDown('down') && !P.ground ? 'down' : 'side', rate = W.rate / (1 + S.asp / 100) * (heavy ? 1.35 : 1); P.combo ^= 1; P.idle = 0; P.sit = 0;
  P.atk = { t: 0, T: rate, dir, heavy, seen: new Set(), face: P.face, on: .035, off: heavy ? .16 : .12 }; P.atkCd = rate; Snd.play(heavy ? 'heavy' : 'swing'); if (heavy) { P.vx += dir === 'side' ? P.face * 120 : 0; }
  const r = (W.reach + (heavy ? 9 : 0)) * (1 + S.reach / 100), a = dir === 'up' ? -Math.PI / 2 : dir === 'down' ? Math.PI / 2 : P.face > 0 ? 0 : Math.PI; P.atk.r = r; FX.slash(P.x, P.y - 8, a, r, heavy ? 3 : 2.3, heavy ? '#fff7d0' : '#bff5ea', (P.combo ? 1 : -1) * P.face, heavy ? .22 : .15); const L = FX.l[FX.l.length - 1]; if (L && L.k === 'slash') L.on = P;
  if (W.both && dir === 'side') { FX.slash(P.x, P.y - 8, a + Math.PI, r, 2.3, '#ffd98a', -(P.combo ? 1 : -1) * P.face, .17); const B = FX.l[FX.l.length - 1]; if (B && B.k === 'slash') B.on = P; }
  if (W.throw) toss(P, a, heavy);
}
// the Rib Sling: a little bone flies on ahead of every swing, and hits the first thing in its way
function toss(P, a, heavy) { const sp = 260, f = FX.bones ? { k: 'bone', x: P.x + Math.cos(a) * 8, y: P.y - 10 + Math.sin(a) * 8, z: 0, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, g: 0, c: '#efe4c6', t: .7, a: 0, va: 22, w: 5 } : null; FX.add(f); (P.tosses || (P.tosses = [])).push({ fx: f, x: f.x, y: f.y, vx: f.vx, vy: f.vy, t: .7, dmg: Math.max(1, Math.round(G.st.dmg * (heavy ? 1.6 : .8))), seen: new Set() }); }
function updTosses(P, dt) { if (!P.tosses || !P.tosses.length) return; for (const q of P.tosses) { q.t -= dt; q.x += q.vx * dt; q.y += q.vy * dt; const hit = q.t > 0 && strike({ x: q.x - 4, y: q.y - 4, w: 8, h: 8 }, q.dmg, { seen: q.seen, dir: Math.sign(q.vx), noSoul: false, toss: true }); if (hit || q.t <= 0 || boxHits(q.x, q.y + 2, 2, 2)) { q.t = 0; if (q.fx) q.fx.t = 0; if (hit) FX.burst(q.x, q.y, 4, '#efe4c6', 60, .25); } } P.tosses = P.tosses.filter(q => q.t > 0); }
function updSwing(P, dt) {
  const A = P.atk; A.t += dt; if (A.t >= A.on && A.t <= A.off) {
    const r = A.r, b = A.dir === 'side' ? (G.st.weapon.both ? { x: P.x - r, y: P.y - 20, w: r * 2, h: 22 } : { x: A.face > 0 ? P.x - 4 : P.x - r, y: P.y - 20, w: r + 4, h: 22 }) : A.dir === 'up' ? { x: P.x - 13, y: P.y - 10 - r, w: 26, h: r + 2 } : { x: P.x - 11, y: P.y - 8, w: 22, h: r };
    const h = strike(b, Math.round(G.st.dmg * (A.heavy ? 2.4 : 1)), { seen: A.seen, dir: A.dir === 'side' ? A.face : 0, down: A.dir === 'down', up: A.dir === 'up', heavy: A.heavy, breaks: A.heavy });
    if (h && !A.done) { A.done = true; if (A.dir === 'down') { P.vy = -270; P.jumping = false; refillAir(P); P.squash = .25; if (h === 'spike') { Snd.play('clink'); FX.burst(P.x, P.y + 10, 5, '#dbe6ee'); } } else if (A.dir === 'side' && h !== 'prop' && h !== 'block') P.vx = -A.face * (A.heavy ? 30 : 70); else if (A.dir === 'up' && P.vy < 0) P.vy *= .5; }
  } if (A.t >= A.T) P.atk = null;
}
function burst(P) { const s = G.save.player; s.soul -= burstCost(); P.vy = Math.min(P.vy, -60); P.squash = .3; P.inv = Math.max(P.inv, .35); Snd.play('boom'); Snd.play('magic'); quake(6); G.stop = .05; const r = 48; FX.ring(P.x, P.y - 8, r, '#5fe3d0', .4, 7); FX.ring(P.x, P.y - 8, r * .7, '#d9fff0', .3, 4); FX.soul(P.x, P.y - 8, '#83dccb', 20); G.flashL = { x: P.x, y: P.y - 8, t: .35 }; strike({ x: P.x - r, y: P.y - 8 - r * .8, w: r * 2, h: r * 1.5 }, Math.round(16 * (1 + G.st.burst / 100)), { breaks: true, heavy: true, noSoul: true }); }

// the toes caught the very edge of a ledge: help the last few pixels up
function lip(P, dir) { const top = Math.floor((P.y - .01) / TS) * TS; if (P.y - top > 5 || boxHits(P.x + dir * 2, top, P.w, P.h, false, P.shift) || !boxHits(P.x + dir * 2, top + 1, P.w, P.h, false, P.shift)) return; P.y = top; P.x += dir * 2; P.vx = dir * MOVE.run * .7; P.vy = 0; }
function crash(P) { // Soul Breaker lands: it hurts what is close and opens slabs of fused glass
  const big = wears('cinder'), r = big ? 58 : 40; P.slam = 0; P.squash = -.36; P.inv = Math.max(P.inv, .3); Snd.play('slam'); quake(6); G.stop = Math.max(G.stop, .05); FX.ring(P.x, P.y - 4, r, '#ff9f5a', .35, 6); FX.ring(P.x, P.y - 4, r * .6, '#ffe0a8', .25, 3); FX.burst(P.x, P.y - 2, 14, ['#ff9f5a', '#ffd9a0', '#756a62'], 150, .5); FX.smoke(P.x, P.y, 8, '#4b4f63');
  strike({ x: P.x - r, y: P.y - 34, w: r * 2, h: 38 }, Math.round((10 + G.st.dmg) * (1 + G.st.burst / 200) * (big ? 1.4 : 1)), { breaks: true, heavy: true, slam: true });
}

const BREATH = .34;
function breathe(P) { // Abyssal Breath: always melts ice. With Soul Energy to spare it also goes far, and hurts
  const s = G.save.player, deep = wears('lungs'), cost = deep ? 8 : 16, full = s.soul >= cost; if (full) s.soul -= cost; P.blow = BREATH; P.blowR = full ? deep ? 142 : 98 : 40; P.blowSeen = new Set(); P.atk = null; P.charge = 0; P.mend = 0; P.idle = 0; Snd.play('breath');
}
function updBreath(P, dt) {
  P.blow = Math.max(0, P.blow - dt); const n = P.blowR * Math.min(1, (BREATH - P.blow) / BREATH * 1.5), d = P.face, strong = P.blowR > 40; strike({ x: d > 0 ? P.x : P.x - n, y: P.y - 20, w: n, h: 20 }, strong ? Math.round(13 * (1 + G.st.burst / 200)) : 1, { seen: P.blowSeen, dir: d, melt: true, noSoul: true });
  FX.burst(P.x + d * (8 + rnd(0, n)), P.y - 9 + rnd(-6, 6), strong ? 2 : 1, ['#7a479f', '#ad78cc', '#2b2654'], 46, .4); if (P.ground) P.vx *= .85;
}

export const WORLDS = ['#f0c457', '#c08bff']; // the living world is gold, the other one violet
function soulShift(P) { // Soul Shift: step into the other world. Not while something there stands in the way
  const n = P.shift ^ 1; P.shiftCd = .16; if (boxHits(P.x, P.y, P.w, P.h, false, n)) { Snd.play('no'); FX.ring(P.x, P.y - 7, 12, '#ff8b74', .2, 2); return; }
  P.shift = n; P.squash = .2; P.idle = 0; if (wears('twin')) P.inv = Math.max(P.inv, .4); Snd.play(n ? 'shiftOut' : 'shiftIn'); FX.ring(P.x, P.y - 7, 30, WORLDS[n], .35, 4); FX.soul(P.x, P.y - 7, WORLDS[n], 10);
}
