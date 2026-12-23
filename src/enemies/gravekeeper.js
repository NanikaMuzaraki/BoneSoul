// ---------- the Gravekeeper: four clear attacks, then the same four without rest, plus his lantern ----------
import { G, TS, later, setFlag, flag } from '../core/state.js';
import { rnd, clamp, chance, pick } from '../core/util.js';
import { shoot, reach, quake, spill } from '../systems/combat.js';
import { FX } from '../core/fx.js';
import { Snd } from '../core/audio.js';
import { bossSong } from '../core/music.js';
import { UI } from '../ui/ui.js';
import { award, quest } from '../systems/progress.js';
import { setDoors } from '../world/tiles.js';
import { store } from '../systems/save.js';
import { FOES } from '../data/items.js';
import { rememberWon } from '../world/world.js';
// every boss room is 40 by 17 with these two doors, so the fight code is shared. Beating a boss leaves something: an ability (drop) or a bone (give)
export const BOSSES = {
  gravekeeper: { sub: 'He has been digging for four hundred years', L: 'arenaL', R: 'arenaR' },
  briar: { sub: 'The forest grew over him, and he let it', L: 'briarL', R: 'briarR', give: ['bone', 'antlerSkull'], use: 'Take the fallen antler', q: 'forest' },
  ringer: { sub: 'He rang it until the water reached the rope', L: 'ringL', R: 'ringR', give: ['bone', 'anchorArm'], use: 'Take the arm that rang the bell', q: 'sea' },
  smith: { sub: 'There was nothing left to burn but him', L: 'smithL', R: 'smithR', give: ['bone', 'smithRibs'], use: 'Take the ribs that held the fire', q: 'ash' },
  abbess: { sub: 'She remembers everyone. It is all she does', L: 'abbessL', R: 'abbessR', give: ['bone', 'saintArm'], use: 'Take the arm that wrote the names', q: 'frost' },
  king: { sub: 'He could not say goodbye', L: 'kingL', R: 'kingR', give: ['bone', 'kingSkull'], use: 'Take the crown he would not put down', q: 'soul' },
  mother: { sub: 'Everything down here grew from her', L: 'motherL', R: 'motherR', give: ['relic', 'rootheart'], use: 'Take the heart she grew', bell: 1 }, // hidden: wakes only to the Truesight Bell
  ninth: { sub: 'The lamp nobody spoke of', L: 'ninthL', R: 'ninthR', give: ['relic', 'ninthwick'], use: 'Take the last wick' }, // hidden: behind the door the eight lamps open
  provost: { sub: 'He decided who stayed lit', L: 'provostL', R: 'provostR', give: ['relic', 'provostchain'], use: 'Take the chain of office' },
  nameless: { sub: 'It has forgotten everything but you', L: 'nameL', R: 'nameR', give: ['relic', 'truename'], use: 'Take back your name' } // hidden: under the grave, in Act Three, with every memory
};
export const relicOf = (id, x, y) => ({ k: 'relic', key: 'relic.' + id, give: BOSSES[id].give, x, y, use: BOSSES[id].use, age: 0 });
export const FLOOR = 13 * TS, LEFT = 2 * TS + 16, RIGHT = 38 * TS - 16;
const go = (f, st, t) => { f.st = st; f.t = t; f.T = t; f.did = 0; };
export function startBoss(f) { if (G.rematch) G.rematch.t0 = G.time + 3.4; go(f, 'intro', 3.4); f.asleep = false; G.room.fight.add(BOSSES[f.k].L); setDoors(G.room); G.room.dirty = true; if (G.co) { G.co.tell('boss'); G.co.call(); } wakeShow(f); }
export function wakeShow(f) { G.boss = f; Snd.play('gate'); Snd.music('none'); G.P.lock = 3.1; G.focus = { x: f.x - 60, y: f.y - 40, t: 3.1 }; later(1.2, () => { Snd.play('boss'); quake(5); UI.banner(FOES[f.k].n, BOSSES[f.k].sub, 1); }); later(3, () => Snd.music(bossSong(f.k))); }
const STEADY = new Set(['stagger', 'turned', 'under', 'burst', 'climb', 'pend', 'snuffed', 'up', 'plunge', 'intro', 'dying']); // never knocked over in the middle of these. Each fall makes the next one harder to earn
export function bossHurt(f, dmg, o) { f.poise = (f.poise || 0) + dmg * (o.heavy ? 1.3 : 1); if (f.poise > Math.max(130 * f.tough, f.max * .24) * (1 + (f.falls || 0) * .2) && !STEADY.has(f.st)) { f.poise = 0; f.falls = (f.falls || 0) + 1; go(f, 'stagger', 1.7); f.vx = 0; Snd.play('crit'); quake(6); FX.ring(f.x, f.y - 24, 50, '#fff7d0', .5, 5); } }
export function bossDown(f) {
  go(f, 'dying', 3.6); f.hp = 0; f.touch = 0; f.vx = 0; G.shots.length = 0; G.stop = .35; G.white = .8; quake(10); Snd.music('none'); Snd.play('boom'); G.P.inv = 5; G.save.player.health = Math.max(1, G.save.player.health); const again = rememberWon(f); if (!again) { setFlag('boss.' + f.k); setFlag('door.' + BOSSES[f.k].R); if (BOSSES[f.k].q) quest(BOSSES[f.k].q, 3); G.save.stats.bosses++; } if (G.co && G.P.dead) G.co.rise(3); store();
  for (let i = 0; i < 7; i++) later(.4 + i * .35, () => { FX.burst(f.x + rnd(-14, 14), f.y - rnd(8, 40), 10, ['#83dccb', '#d9fff0', '#efe4c6'], 130, .7); FX.soul(f.x, f.y - 20, '#83dccb', 8); Snd.play('die'); quake(3); });
  later(3.5, () => { FX.bones(f.x, f.y - 20, 26, 'old'); FX.ring(f.x, f.y - 20, 110, '#d9fff0', .9, 9); G.white = 1; Snd.play('win'); f.gone = true; G.boss = null; G.foes = G.foes.filter(q => q !== f); spill(f.x, f.y - 20, FOES[f.k].shards); const rx = clamp(f.x, LEFT + 20, RIGHT - 20); if (again) { /* a remembered fight gives no second relic */ } else if (BOSSES[f.k].give) { if (!flag('got.relic.' + f.k)) G.props.push(relicOf(f.k, rx, FLOOR)); } else G.props.push({ k: 'leap', x: rx, y: FLOOR, use: 'Take what he was guarding', age: 0 }); G.room.fight.clear(); setDoors(G.room); G.room.dirty = true; Snd.play('gate'); });
}
export function updGravekeeper(f, P, dt) {
  const dx = P.x - f.x, d = Math.abs(dx), two = f.hp < f.max * .5, q = two ? .8 : 1; f.g = 900; if (f.asleep) return; f.x = clamp(f.x, LEFT, RIGHT); f.mad = two;
  switch (f.st) {
    case 'intro': f.vx = 0; f.face = Math.sign(dx) || -1; if (f.t <= 0) go(f, 'idle', .5); break;
    case 'idle': {
      const side = Math.sign(dx) || 1; f.face = side; f.vx += ((d > 44 ? side * (two ? 62 : 44) : 0) - f.vx) * Math.min(1, dt * 5); if (two && !f.turned) { f.turned = true; go(f, 'turned', 1.7); f.vx = 0; Snd.play('boss'); G.shots.length = 0; if (G.co) G.co.push(['clear']); quake(7); break; }
      if (f.t > 0) break; const L = [['sweep', d < 80 ? 4 : .4], ['slam', d < 150 ? 2 : 3], ['graves', 2.4], ['sink', d > 90 ? 3 : 1.6], ['lantern', two ? 2.6 : 0]].filter(k => k[0] !== f.last || k[1] > 3.5 && chance(.4)); let r = rnd(L.reduce((a, k) => a + k[1], 0)), k = 'sweep'; for (const e of L) { r -= e[1]; if (r <= 0) { k = e[0]; break; } } f.last = k;
      if (k === 'sweep') { go(f, 'sweep', .62 * q); f.n = two ? 2 : 1; Snd.play('warn'); } if (k === 'slam') { go(f, 'slam', .78 * q); Snd.play('warn'); } if (k === 'graves') { go(f, 'graves', 1.9); Snd.play('dig'); } if (k === 'sink') { go(f, 'sink', .7 * q); Snd.play('dig'); } if (k === 'lantern') { go(f, 'lantern', 1.5); Snd.play('magic'); } break; }
    case 'sweep': f.vx = d > 50 && f.t > .35 ? f.face * 60 : f.vx * .85; if (f.t <= 0) { go(f, 'swept', .22); f.vx = f.face * 110; Snd.play('heavy'); FX.slash(f.x + f.face * 6, f.y - 18, f.face > 0 ? .1 : Math.PI - .1, 52, 2.7, '#dbe6ee', f.face, .24); } break;
    case 'swept': f.vx *= .88; reach({ x: f.face > 0 ? f.x : f.x - 50, y: f.y - 32, w: 50, h: 32 }, 1, f.x); if (f.t <= 0) { if (--f.n > 0) { f.face = Math.sign(dx) || f.face; go(f, 'sweep', .42); } else go(f, 'rest', 1.05 * q); } break;
    case 'slam': f.vx *= .8; if (f.t > .25) f.face = Math.sign(dx) || 1; if (f.t <= 0) { const x = f.x + f.face * 34; go(f, 'rest', 1.2 * q); f.low = 1; quake(8); Snd.play('slam'); FX.smoke(x, FLOOR, 14, '#565562'); FX.burst(x, FLOOR, 14, ['#565562', '#7f7d87', '#83dccb'], 170, .6); reach({ x: x - 20, y: FLOOR - 40, w: 40, h: 40 }, 1, f.x); shoot('wave', x, 1); shoot('wave', x, -1); if (two) later(.42, () => { if (!f.dead) { shoot('wave', x, f.face, 200); Snd.play('dig'); } }); } break;
    case 'graves': f.vx = 0; { const n = two ? 5 : 3, k = Math.floor((1.9 - f.t - .3) / (two ? .3 : .45)); if (k >= f.did && f.did < n) { f.did++; shoot('hand', P.x + P.vx * .22, two ? .62 : .75); Snd.play('bone'); } } if (f.t <= 0) go(f, 'rest', .5 * q); break;
    case 'sink': f.vx = 0; if (chance(.7)) FX.burst(f.x + rnd(-14, 14), FLOOR, 1, ['#4a3229', '#565562'], 90, .4); if (f.t <= 0) go(f, 'under', two ? 1.7 : 2.1); break; // he digs himself in, follows the sound of your feet, and comes up under them
    case 'under': f.vx = f.t > .5 && d > 5 ? Math.sign(dx) * (two ? 150 : 122) : 0; if (chance(.8)) FX.burst(f.x + rnd(-10, 10), FLOOR, 1, ['#4a3229', '#565562', '#4a6a40'], 70, .35); if (f.t <= .5 && !f.did) { f.did = 1; Snd.play('warn'); quake(2); }
      if (f.t <= 0) { go(f, 'burst', .4); f.vx = 0; quake(9); Snd.play('crash'); FX.smoke(f.x, FLOOR, 16, '#565562'); reach({ x: f.x - 24, y: FLOOR - 48, w: 48, h: 48 }, 1, f.x); for (const v of two ? [-120, -60, 60, 120] : [-85, 85]) shoot('clod', f.x, FLOOR - 26, v, -250); } break;
    case 'burst': f.vx = 0; if (f.t <= 0) { f.low = 1; go(f, 'rest', 1.2 * q); } break;
    case 'lantern': f.vx = 0; f.face = Math.sign(dx) || 1; { const k = Math.floor((1.5 - f.t - .5) / .2); if (k >= f.did && f.did < 4) { f.did++; const t = .95, tx = P.x + (f.did - 2.5) * 34 - (f.x + f.face * 14); shoot('flame', f.x + f.face * 14, f.y - 30, tx / t, -(420 * t / 2) + (P.y - f.y + 24) / t); Snd.play('magic'); } } if (f.t <= 0) go(f, 'rest', .5); break;
    case 'turned': if (chance(.5)) FX.soul(f.x + rnd(-16, 16), f.y - rnd(0, 40), '#83dccb', 1); if (f.t < .9 && !f.did) { f.did = 1; shoot('hand', f.x - 90, .5); shoot('hand', f.x + 90, .5); FX.ring(f.x, f.y - 24, 90, '#83dccb', .7, 7); quake(8); Snd.play('boom'); } if (f.t <= 0) go(f, 'idle', .2); break;
    case 'rest': f.vx *= .85; if (f.t <= 0) { f.low = 0; go(f, 'idle', rnd(.15, .5) * q); } break;
    case 'stagger': f.vx = 0; if (f.t <= 0) { f.low = 0; go(f, 'idle', .2); } break;
    case 'dying': f.vx = 0; break;
  }
}
