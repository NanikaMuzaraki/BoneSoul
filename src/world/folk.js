// ---------- the townspeople as real little skeletons: the hero's bones, dressed one by one. Their portraits (ui/faces.js) wear the same things ----------
import { RAMP, INK, headSprite, mkCanvas } from '../core/paint.js';
import { drawBones, drawWorn, restPose } from '../player/art.js';
import { G, flag } from '../core/state.js';
const fk = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), w, h); };
const fkI = (c, x, y, w, h, col) => { x = Math.round(x); y = Math.round(y); fk(c, x - 1, y - 1, w + 2, h + 2, INK); fk(c, x, y, w, h, col); };
const fkRows = (c, rows, col) => { for (const [x, y, w] of rows) fk(c, x - 1, y - 1, w + 2, 3, INK); for (const [x, y, w, k] of rows) fk(c, x, y, w, 1, typeof col === 'function' ? col(x, y, k) : col); };
const fkLamp = (c, x, y, on = true) => { fkI(c, x, y, 5, 6, on ? '#ffc27a' : '#4a4034'); if (on) fk(c, x + 1, y + 1, 3, 3, '#fff0a8'); fkI(c, x, y - 2, 5, 1, RAMP.iron[3]); };
const fkFire = (c, x, y, t) => { const f = Math.round(Math.sin(t * 9 + x) * .7); fk(c, x, y - 2, 2, 3, '#ff9f5a'); fk(c, x + f, y - 4, 1, 2, '#ffc94f'); fk(c, x, y - 1, 1, 1, '#fff6d8'); };
const fkPole = (c, x, top, R = RAMP.wood) => { x = Math.round(x); fk(c, x - 1, top, 3, -top, INK); fk(c, x, top, 1, -top, R[3]); };

// in the skull's own frame: x 0 is its middle, the top of the skull is y -11, the eyes look towards +x
const FK_HAT = {
  hood(c, R, trim) { const F = FK_TRIM[trim]; if (F && F.under) F.under(c, R); fkRows(c, [[-5, -15, 8], [-7, -14, 12], [-8, -13, 14], [-9, -12, 15], [-9, -11, 7], [-9, -10, 5], [-10, -9, 5], [-10, -8, 5], [-10, -7, 5], [-9, -6, 4], [-9, -5, 4], [-9, -4, 4], [-8, -3, 4], [-7, -2, 5], [-6, -1, 11], [-5, 0, 10]], (x, y) => y < -13 ? R[4] : y < -11 ? R[3] : y > -2 ? R[3] : R[2]); fk(c, -3, -14, 4, 1, R[4]); fk(c, -9, -8, 1, 4, R[1]); if (F) F.over(c, R); },
  brim(c, R, B) { fkI(c, -5, -17, 10, 6, R[2]); fk(c, -5, -17, 4, 4, R[3]); fk(c, -5, -13, 10, 2, B[2]); fkI(c, -9, -11, 18, 2, R[3]); fk(c, -9, -10, 18, 1, R[1]); },
  cap(c, R) { fkRows(c, [[-4, -16, 8], [-6, -15, 12], [-7, -14, 14], [-7, -13, 14], [-8, -12, 16], [-8, -11, 16]], (x, y) => y < -14 ? R[4] : y < -11 ? R[3] : R[1]); },
  band(c, R) { fkI(c, -7, -10, 14, 2, R[3]); fk(c, -7, -9, 14, 1, R[2]); fkI(c, -10, -9, 2, 4, R[2]); },
  puff(c, R) { fkI(c, -7, -19, 13, 6, R[3]); fk(c, -6, -19, 5, 2, R[4]); fk(c, 2, -18, 1, 5, R[2]); fk(c, -3, -17, 1, 4, R[2]); fkI(c, -6, -12, 12, 2, R[4]); },
  paper(c) { fkRows(c, [[-1, -19, 2], [-3, -18, 6], [-4, -17, 8], [-6, -16, 11], [-7, -15, 13]], x => x < -2 ? '#ffffff' : '#dcd6d2'); fkI(c, -9, -13, 17, 2, '#f4f0e8'); fk(c, -6, -12, 5, 1, '#8a8294'); fk(c, 2, -12, 4, 1, '#8a8294'); },
  beret(c, R) { fkRows(c, [[-5, -17, 10], [-8, -16, 16], [-10, -15, 18], [-10, -14, 18], [-9, -13, 16]], (x, y) => y < -15 ? R[4] : y < -13 ? R[3] : R[2]); fkI(c, -7, -11, 13, 1, R[1]); fkI(c, -1, -20, 1, 2, R[3]); },
  scarf(c, R) { fkRows(c, [[-4, -15, 8], [-6, -14, 12], [-7, -13, 14], [-8, -12, 15], [-8, -11, 15]], (x, y) => y < -13 ? R[4] : R[3]); for (const [x, y] of [[-5, -13], [-1, -14], [3, -13], [-3, -11], [1, -11], [5, -11]]) fk(c, x, y, 1, 1, '#fff0d8'); fkI(c, -11, -11, 2, 3, R[2]); fkI(c, -12, -8, 2, 3, R[3]); },
  straw(c, R, B) { FK_HAT.brim(c, R, B); for (let i = 0; i < 6; i++) { fk(c, -8 + i * 3, -10 - (i & 1), 1, 1, R[1]); fk(c, -4 + i * 1.6, -15 - (i & 1), 1, 1, R[1]); } fk(c, -11, -8, 2, 1, R[3]); fk(c, 9, -8, 2, 1, R[3]); },
  ranger(c, R, B) { fkRows(c, [[-1, -20, 3], [-2, -19, 5], [-3, -18, 7], [-4, -17, 8], [-4, -16, 9], [-5, -15, 10]], x => R[3]); fkI(c, -5, -13, 11, 2, B[3]); fkI(c, -10, -11, 20, 2, R[4]); fk(c, -9, -10, 19, 1, R[2]); },
  slouch(c, R, B) { fkRows(c, [[-5, -17, 4], [1, -18, 4], [-6, -16, 12], [-6, -15, 12]], R[3]); fkI(c, -6, -13, 12, 2, B[4]); fkI(c, -9, -11, 17, 1, R[4]); fkI(c, 7, -13, 3, 2, R[3]); fkRows(c, [[-10, -21, 1], [-10, -20, 2], [-9, -19, 2], [-8, -18, 2], [-7, -17, 2]], '#c8ffb0'); },
  plume(c, R, B) { fkRows(c, [[-7, -17, 5], [1, -18, 6], [-8, -16, 16], [-8, -15, 16], [-7, -14, 14]], (x, y) => y < -16 ? R[4] : R[3]); fkI(c, -8, -12, 16, 2, B[3]); fkI(c, 1, -14, 2, 2, B[4]); },
  tricorn(c, R, B) { fkRows(c, [[-9, -14, 2], [8, -14, 2], [-3, -16, 6], [-5, -15, 10], [-9, -13, 20], [-8, -12, 18], [-6, -11, 14]], R[2]); fk(c, -8, -12, 18, 1, B[3]); fk(c, -4, -15, 3, 1, R[3]); },
  top(c, R, B) { fkI(c, -5, -22, 10, 11, R[2]); fk(c, -4, -21, 2, 7, R[3]); fk(c, -5, -14, 10, 2, B[3]); fkI(c, -8, -11, 16, 1, R[3]); },
  goggles(c, R, B) { fk(c, -8, -10, 16, 3, INK); fk(c, -7, -9, 14, 1, R[3]); for (const x of [-2, 4]) { fkI(c, x, -11, 3, 3, B); fk(c, x, -11, 1, 1, '#ffffff'); } },
  antlers(c, R) { for (const d of [-1, 1]) for (const [x, y, w, h] of [[3, -14, 2, 3], [5, -18, 2, 5], [7, -16, 3, 1], [3, -20, 1, 3]]) fkI(c, d > 0 ? x : -x - w + 1, y, w, h, R[3]); for (const [x, y] of [[-8, -19], [6, -20], [-4, -13], [1, -13], [9, -17]]) fk(c, x, y, 2, 2, '#8fbf5a'); },
  barnacle(c, R) { for (const [x, y, w] of [[-8, -12, 4], [-5, -15, 4], [-1, -16, 5], [4, -14, 4]]) { fkI(c, x, y, w, 4, R[3]); fk(c, x, y, w, 1, R[4]); fk(c, x + 1, y + 1, 2, 2, INK); } },
  lamp(c, R) { fkI(c, -6, -13, 12, 2, R[2]); fkI(c, -1, -17, 3, 3, '#ffd08a'); fk(c, 0, -16, 1, 1, '#fff6d8'); }
};
// the hoods are cut like the ones in the portraits
const FK_RIM = [[-3, -11], [-5, -10], [-6, -9], [-6, -8], [-6, -7], [-6, -6], [-6, -5], [-6, -4], [-5, -3], [-3, -2], ...[-2, -1, 0, 1, 2, 3, 4, 5].map(x => [x, -12]), ...[-1, 0, 1, 2, 3, 4].map(x => [x, -1])], fkRim = (c, f) => FK_RIM.forEach(([x, y], i) => { const k = f(i); if (k) fk(c, x, y, 1, 1, k); });
const FK_TRIM = {
  tip: { under(c, R) { fkRows(c, [[-10, -16, 8], [-13, -15, 9], [-14, -14, 7], [-15, -13, 5], [-15, -12, 3]], (x, y) => y < -14 ? R[4] : R[3]); fkI(c, -16, -11, 3, 3, '#ffffff'); }, over(c, R) { fkRim(c, i => i & 1 ? R[4] : null); fk(c, -8, -10, 2, 2, '#e8b04a'); } },
  veil: { under(c, R) { fkRows(c, Array.from({ length: 12 }, (_, i) => [-9 - (i >> 2), -2 + i, 6]), x => R[2]); }, over(c) { fkRim(c, () => '#fffbea'); } },
  rays: { under(c, R) { for (const [x, y, h] of [[-8, -16, 3], [-4, -18, 3], [0, -19, 3], [4, -17, 3]]) fkI(c, x, y, 1, h, R[4]); }, over(c, R) { fkRim(c, i => i % 3 ? R[4] : '#ffffff'); } },
  peaked: { under(c, R) { fkRows(c, [[-3, -20, 2], [-4, -19, 4], [-5, -18, 6], [-6, -17, 8], [-6, -16, 9]], x => R[4]); }, over(c) { fkRim(c, () => '#cbd8ea'); fk(c, -1, -14, 2, 2, '#dfe9f6'); } },
  ears: { under(c, R) { for (const x of [-8, 1]) { fkRows(c, [[x + 1, -19, 1], [x, -18, 3], [x, -17, 4], [x, -16, 4]], R[3]); fk(c, x + 1, -17, 1, 2, '#ffc27a'); } }, over(c) { fkRim(c, i => i & 1 ? '#ffd27a' : null); } },
  leafy: { under(c) { fkI(c, -2, -18, 1, 3, RAMP.wood[3]); fkI(c, -1, -19, 3, 1, RAMP.wood[3]); }, over(c) { for (const [x, y] of [[-6, -13], [-3, -14], [1, -14], [4, -13], [-8, -11], [-8, -8], [-7, -5], [-1, -13], [-7, -3]]) { fk(c, x, y, 2, 1, '#8fc45a'); fk(c, x, y + 1, 1, 1, '#d8f09a'); } } },
  drip: { over(c, R) { fkRim(c, i => i & 1 ? '#d8fff4' : null); for (let i = 0; i < 6; i++) fk(c, -6 + i * 2, -13 - (i & 1), 1, 1, R[4]); for (const x of [-1, 2, 5]) fk(c, x, -11, 1, 2, '#7fe0dc'); } },
  laced: { over(c) { fkRim(c, i => i & 1 ? '#efe2ff' : null); fkI(c, -7, -14, 3, 3, '#6d4694'); fk(c, -6, -13, 1, 1, '#c9a4ee'); } },
  fluff: { over(c) { fkRim(c, i => i % 3 ? '#f3e4cf' : '#c4a58a'); fk(c, -7, -8, 1, 3, '#f3e4cf'); fk(c, -4, -14, 2, 2, '#e79aa8'); } },
  chime: { under(c) { fkI(c, -2, -19, 3, 3, RAMP.gold[3]); fk(c, -2, -19, 1, 3, RAMP.gold[4]); }, over(c) { fkRim(c, i => i % 4 ? RAMP.gold[3] : RAMP.gold[4]); } }
};
const FK_HAIR = {
  short(c, H, f) { if (f) { fkRows(c, [[-4, -13, 8], [-6, -12, 12], [-7, -11, 13], [-7, -10, 9], [-8, -9, 6], [-8, -8, 4], [-8, -7, 3], [-7, -6, 2]], (x, y) => y < -11 ? H[4] : H[3]); fk(c, 1, -9, 2, 1, H[2]); } },
  bob(c, H, f) { if (!f) fkRows(c, [[-8, -9, 6], [-9, -8, 6], [-9, -7, 6], [-9, -6, 6], [-9, -5, 6], [-9, -4, 7], [-8, -3, 7], [-7, -2, 5]], x => H[2]); else { FK_HAIR.short(c, H, f); fk(c, 5, -9, 2, 2, H[3]); } },
  bun(c, H, f) { if (!f) fkRows(c, [[-10, -13, 4], [-11, -12, 6], [-11, -11, 6], [-11, -10, 6], [-10, -9, 4]], (x, y) => y < -11 ? H[4] : H[3]); else { fkRows(c, [[-5, -13, 9], [-7, -12, 13], [-7, -11, 8], [-8, -10, 5], [-8, -9, 4]], (x, y) => y < -11 ? H[4] : H[3]); } },
  curls(c, H, f) { const P = f ? [[-7, -13], [-3, -15], [1, -15], [5, -13], [-9, -9]] : [[-10, -6], [-9, -2], [-8, 2], [6, -3], [6, 1]]; for (const [x, y] of P) { fkI(c, x, y, 3, 3, H[3]); fk(c, x, y, 1, 1, H[4]); } },
  braids(c, H, f) { if (!f) for (const x of [-9, 6]) for (let i = 0; i < 4; i++) { fkI(c, x + (i & 1), -4 + i * 3, 2, 2, H[i & 1 ? 2 : 3]); } else fkRows(c, [[-7, -10, 6], [-8, -9, 4], [-8, -8, 3]], H[3]); },
  flame(c, H, f, t) { if (f) for (const [x, h] of [[-6, 4], [-3, 7], [0, 5], [3, 6]]) { const j = h + Math.round(Math.sin(t * 8 + x) * .8); fkI(c, x, -11 - j, 1, 3, H[4]); fkI(c, x - 1, -8 - j, 3, j, H[3]); fk(c, x, -10 - j, 1, 3, H[4]); } },
  long(c, H, f, t) { if (!f) { const R = []; for (let i = 0; i < 17; i++) R.push([-9 + Math.round(Math.sin(t * 1.6 - i * .35) * i * .07), -9 + i, 7 - (i > 13 ? i - 13 : 0)]); fkRows(c, R, (x, y) => y > 3 ? H[4] : H[2]); for (let i = 2; i < 13; i += 1) fk(c, -7, -9 + i, 1, 1, H[3]); } else { FK_HAIR.short(c, H, f); fk(c, 5, -10, 2, 3, H[3]); } },
  sage(c, H, f) { if (!f) { fkRows(c, Array.from({ length: 19 }, (_, i) => [-9, -9 + i, i > 15 ? 3 : 5]), x => H[2]); fk(c, -8, -8, 1, 16, H[4]); } else { fkRows(c, [[-5, -12, 7], [-7, -11, 8], [-8, -10, 6], [-8, -9, 4], [-8, -8, 3]], (x, y) => y < -10 ? H[4] : H[3]); } },
  wavy(c, H, f, t) { if (!f) for (const [x0, n, k] of [[-8, 16, 0], [-12, 12, 2], [-5, 13, 4]]) fkRows(c, Array.from({ length: n }, (_, i) => [x0 + Math.round(Math.sin(t * 1.4 + k - i * .7) * 1.6), -9 + i, 3]), (x, y) => (y & 3) === 0 ? H[4] : H[k ? 3 : 2]); else { FK_HAIR.short(c, H, f); fkI(c, 5, -11, 2, 4, H[4]); } },
  hime(c, H, f) { if (!f) { fkRows(c, Array.from({ length: 15 }, (_, i) => [-10, -9 + i, 8]), H[2]); for (const x of [-9, -6]) fk(c, x, -8, 1, 13, H[3]); } else { fkRows(c, [[-4, -13, 8], [-6, -12, 12], [-7, -11, 14], [-7, -10, 14], [-8, -9, 15]], (x, y) => y === -11 ? H[4] : H[3]); fkI(c, -7, -7, 3, 6, H[3]); } },
  quiff(c, H, f) { if (f) { fkRows(c, [[-1, -17, 7], [-5, -16, 13], [-8, -15, 15], [-10, -14, 16], [-9, -13, 14], [-7, -12, 10], [-8, -11, 5], [-8, -10, 4], [-8, -9, 3]], (x, y) => y < -15 ? H[4] : y < -12 ? H[3] : H[2]); } },
  mop(c, H, f) { if (f) { for (const [x, y] of [[-10, -12], [-8, -16], [-3, -17], [2, -17], [6, -14], [-11, -7]]) fkI(c, x, y, 2, 3, H[4]); fkRows(c, [[-5, -14, 9], [-8, -13, 14], [-8, -12, 15], [-9, -11, 14], [-9, -10, 9], [-9, -9, 6], [-9, -8, 4]], (x, y) => y < -12 ? H[4] : H[3]); for (const x of [-1, 2, 5]) fk(c, x, -10, 1, 2, H[3]); } },
  tail(c, H, f, t) { if (!f) { fkRows(c, Array.from({ length: 11 }, (_, i) => [-10 - (i >> 2) + Math.round(Math.sin(t * 1.6 - i * .4) * .5), -5 + i, 4 - (i >> 3)]), (x, y) => y & 1 ? H[3] : H[4]); fkI(c, -9, -6, 3, 1, '#f0c457'); } else fkRows(c, [[-7, -10, 6], [-8, -9, 4], [-8, -8, 3], [-8, -7, 3]], H[3]); },
  flip(c, H, f) { if (!f) fkRows(c, [[-9, -9, 6], [-9, -8, 6], [-9, -7, 6], [-9, -6, 5], [-9, -5, 5], [-10, -4, 5], [-12, -3, 6], [-13, -2, 5], [-13, -3, 2]], (x, y) => y > -4 ? H[4] : H[3]); else fkRows(c, [[-7, -10, 5], [-8, -9, 3]], H[3]); },
  hive(c, H, f) { if (f) fkRows(c, [[-5, -22, 6], [-7, -21, 10], [-8, -20, 12], [-8, -19, 12], [-8, -18, 13], [-8, -17, 13], [-8, -16, 13], [-8, -15, 13], [-7, -14, 13], [-7, -13, 13], [-7, -12, 13], [-8, -11, 7], [-8, -10, 4]], (x, y) => y % 3 === 0 ? H[2] : y % 3 === -1 ? H[4] : H[3]); },
  puffs(c, H, f) { if (!f) { fkRows(c, [[-12, -8, 5], [-14, -7, 8], [-15, -6, 9], [-15, -5, 9], [-15, -4, 9], [-14, -3, 8], [-12, -2, 5]], (x, y) => y < -5 ? H[4] : H[3]); fkI(c, -7, -6, 1, 2, '#e8713a'); } else { fkRows(c, [[6, -6, 4], [5, -5, 6], [5, -4, 6], [6, -3, 4]], (x, y) => y < -4 ? H[4] : H[3]); } },
  tufts(c, H, f, t) { if (!f) { const j = Math.round(Math.sin(t * 3) * .6); for (const [x, y, w] of [[-14, -14 + j, 5], [-15, -10, 6], [-14, -6 - j, 5]]) { fkI(c, x, y, w, 2, H[3]); fk(c, x, y, 2, 1, H[4]); } } else { fkRows(c, [[-9, -10, 5], [-10, -9, 5], [-9, -8, 4], [-9, -7, 3]], H[3]); fkI(c, 7, -13, 3, 2, H[4]); } }
};
const FK_FACE = {
  ring(c, R, x, y) { fk(c, x, y - 1, 2, 1, R[3]); fk(c, x, y + 2, 2, 1, R[2]); fk(c, x - 1, y, 1, 2, R[3]); fk(c, x + 2, y, 1, 2, R[2]); }, // round one eye
  specs(c, R, E) { for (const [x, y] of E) FK_FACE.ring(c, R, x, y); if (E[1]) fk(c, E[0][0] + 3, E[0][1], Math.max(1, E[1][0] - E[0][0] - 4), 1, R[3]); },
  mono(c, R, E) { const [x, y] = E[1] || E[0]; FK_FACE.ring(c, R, x, y); fk(c, x + 2, y + 2, 1, 4, R[3]); },
  beard(c, H, kind) { // [x, width] of every row from the jaw down: solid, outlined, then laid down as soul
    const B = { plaited: [[-2, 10], [-2, 10], [-1, 9], [-1, 3], [-1, 3], [0, 2], [0, 2]], round: [[-3, 11], [-4, 13], [-4, 13], [-4, 12], [-3, 10], [-1, 6]], long: [[-2, 10], [-1, 9], [-1, 8], [0, 7], [0, 6], [1, 5], [1, 4], [2, 3], [2, 2], [3, 1]], curly: [[-3, 11], [-2, 10], [-3, 11], [-1, 7]], mossy: [[-3, 11], [-3, 11], [-2, 10], [-3, 10], [-1, 8], [-2, 7], [0, 5], [0, 3], [1, 3]], trim: [[-3, 11], [-2, 10], [-1, 8]], goatee: [[4, 1], [2, 5], [2, 5], [3, 4], [3, 3], [4, 1]] }[kind], R = B.map(([x, w], i) => [x, i - 1, w]); if (kind === 'plaited') R.push([5, 2, 3], [5, 3, 3], [6, 4, 2], [6, 5, 2]);
    fkRows(c, R, (x, y) => (y & 1) && kind !== 'long' ? H[3] : H[2]); for (const [x, y, w] of R) if (w > 3) fk(c, x, y, w >> 1, 1, H[3]);
    if (kind === 'plaited') { fk(c, 0, 5, 2, 1, '#fff0a8'); fk(c, 6, 5, 2, 1, '#fff0a8'); } if (kind === 'curly' || kind === 'round') for (let i = 0; i < 4; i++) fk(c, -2 + i * 3, i & 1, 1, 1, H[4]); if (kind === 'mossy') for (const [x, y] of [[-1, 1], [3, 3], [5, 0]]) fk(c, x, y, 1, 1, '#ffffff');
    fk(c, 0, -2, 7, 1, H[4]); if (kind === 'trim' || kind === 'goatee') { fk(c, -1, -3, 1, 1, H[4]); fk(c, 7, -3, 1, 1, H[4]); } }
};
const fkRamp = h => { const n = parseInt(h.slice(1), 16), m = (k, to) => '#' + [16, 8, 0].map((s, i) => Math.round(((n >> s) & 255) * (1 - k) + to[i] * k).toString(16).padStart(2, '0')).join(''), D = [40, 24, 66], W = [255, 255, 255]; return [m(.7, D), m(.5, D), m(.28, D), m(.05, W), m(.45, W)]; };
// arms: [front upper, front lower, back upper, back lower]
const FK_ARMS = { hold: [.8, 1.75, .3, .5], raise: [2, 2.75, .3, .6], hug: [.5, 1.9, .7, 1.8], rest: [.15, .5, .3, .5], hip: [.2, .4, -.7, .9], write: [1, 1.9, 1.1, 1.6], pole: [1.1, 1.9, .2, .5], both: [.9, 1.6, 1.1, 1.6], pray: [.8, 2.5, .9, 2.4] };
// what they carry, at the front hand (x, y); b runs before the body, so it sits behind the bones
const FK_TOOL = {
  lantern: (c, x, y) => { fk(c, x, y, 1, 2, INK); fkLamp(c, x - 2, y + 4); },
  poleLamp: (c, x, y, t, on) => { fkPole(c, x + 1, -36); fkLamp(c, x - 1, -40, on); },
  candle: (c, x, y, t) => { fkI(c, x, y - 6, 2, 6, '#efe4c6'); fkFire(c, x, y - 7, t); },
  rod: (c, x) => { fkPole(c, x + 1, -36); fk(c, x + 2, -36, 6, 1, '#cfc4ab'); fk(c, x + 8, -35, 1, 13, '#cfc4ab'); fk(c, x + 7, -22, 2, 2, RAMP.iron[3]); },
  quill: (c, x, y, t) => { const s = Math.round(Math.sin(t * 7)); fkI(c, x + 1 + s, y - 9, 2, 8, '#f4fdff'); fk(c, x + 1 + s, y - 9, 1, 8, '#a5b4c4'); },
  shovel: (c, x) => { fkPole(c, x + 1, -30); fkI(c, x - 2, -6, 7, 6, RAMP.iron[2]); fk(c, x - 2, -6, 7, 1, RAMP.iron[4]); },
  tray: (c, x, y) => { fkI(c, x - 3, y, 13, 2, RAMP.wood[3]); for (const [i, k] of [[-2, '#ff9f5a'], [2, '#a5b4c4'], [6, '#efe4c6']]) fkI(c, x + i, y - 4, 2, 2, k); },
  needle: (c, x, y) => { fk(c, x + 1, y - 9, 1, 9, '#dbe6ee'); for (let i = 0; i < 6; i++) fk(c, x + 1 - (i >> 1), y - 8 + i * 2, 1, 1, '#ff8b5a'); },
  hammer: (c, x, y) => { fkI(c, x, y - 9, 1, 10, RAMP.wood[3]); fkI(c, x - 3, y - 12, 7, 4, RAMP.iron[3]); fk(c, x - 3, y - 12, 7, 1, RAMP.iron[4]); },
  sledge: (c, x, y) => { fkI(c, x, y - 15, 1, 16, RAMP.wood[3]); fkI(c, x - 5, y - 19, 11, 5, RAMP.iron[3]); fk(c, x - 5, y - 19, 11, 1, RAMP.iron[4]); },
  staff: (c, x) => { fkPole(c, x + 1, -33); for (let i = 0; i < 5; i++) fk(c, x + 1, -31 + i * 6, 1, 3, i & 1 ? '#efe4c6' : RAMP.blood[3]); },
  stick: (c, x, y) => { fkPole(c, x + 1, Math.round(y) - 5); },
  ticket: (c, x, y) => { fkI(c, x, y - 6, 5, 6, '#efe4c6'); fk(c, x + 1, y - 4, 3, 1, RAMP.blood[3]); },
  charts: (c, x, y) => { for (let k = 0; k < 3; k++) fkI(c, x - 5, y - 4 + k * 3, 11, 2, k & 1 ? '#efe4c6' : '#c9b98f'); },
  lens: (c, x, y, t) => { fkI(c, x, y - 7, 5, 5, '#83dccb'); fk(c, x + 1, y - 6, 2, 2, Math.sin(t * 2) > .6 ? '#ffffff' : '#d9fff0'); },
  reeds: (c, x, y) => { for (let k = 0; k < 5; k++) { fk(c, x - 1 + k * 2, y - 13 - (k % 3) * 2, 1, 17, RAMP.leaf[4]); fkI(c, x - 1 + k * 2, y - 16 - (k % 3) * 2, 1, 3, RAMP.wood[3]); } },
  ladle: (c, x, y) => { fkI(c, x, y - 9, 1, 10, RAMP.iron[2]); fkI(c, x - 2, y - 12, 4, 3, RAMP.iron[3]); },
  bell: (c, x, y, t) => { const s = Math.round(Math.sin(t * 5)); fkI(c, x - 2 + s, y - 7, 5, 5, RAMP.gold[3]); fk(c, x - 2 + s, y - 7, 1, 5, RAMP.gold[4]); fkI(c, x - 3 + s, y - 2, 7, 1, RAMP.gold[2]); },
  bigBell: (c, x, y) => { fkI(c, x - 5, y - 4, 7, 6, RAMP.gold[3]); fk(c, x - 5, y - 4, 2, 6, RAMP.gold[4]); fkI(c, x - 6, y + 2, 9, 1, RAMP.gold[2]); fk(c, x - 2, y + 4, 1, 1, RAMP.gold[1]); },
  pipe: (c, x, y, t) => { for (let i = 0; i < 11; i++) fk(c, x + i - 3, y + 1 - i * .5, 2, 2, INK); const g = ['#7fe0d0', '#c08bff', '#ffd08a'][Math.floor(t / 2) % 3]; fkI(c, x + 8, y - 9, 5, 5, g); fk(c, x + 9, y - 8, 2, 1, '#ffffff'); },
  sword: (c, x, y) => { fkI(c, x, y, 1, Math.max(3, -Math.round(y) - 1), RAMP.iron[4]); fkI(c, x - 2, y, 5, 1, RAMP.gold[3]); },
  wrench: (c, x, y) => { fkI(c, x, y - 8, 1, 9, RAMP.iron[3]); fkI(c, x - 2, y - 11, 5, 2, RAMP.iron[4]); fk(c, x, y - 11, 1, 1, INK); },
  book: (c, x, y) => { fkI(c, x - 3, y - 4, 7, 8, RAMP.blood[2]); fk(c, x - 3, y - 4, 1, 8, '#efe4c6'); fk(c, x, y - 2, 3, 2, RAMP.gold[3]); },
  book2: (c, x, y) => { fkI(c, x - 3, y - 4, 7, 8, RAMP.spirit[2]); fk(c, x - 3, y - 4, 1, 8, '#efe4c6'); fk(c, x, y - 2, 3, 2, RAMP.gold[3]); },
  tray2: (c, x, y) => { fkI(c, x - 2, y - 6, 9, 10, RAMP.wood[2]); for (const [i, j, k] of [[-1, -5, '#f0c457'], [3, -5, '#a5d8ee'], [-1, -1, '#efe4c6'], [3, -1, '#ff8b74']]) fk(c, x + i, y + j, 3, 3, k); },
  map: (c, x, y) => { fkI(c, x - 4, y - 5, 13, 9, '#dccfae'); fkI(c, x - 5, y - 6, 1, 11, RAMP.old[3]); fkI(c, x + 9, y - 6, 1, 11, RAMP.old[3]); for (const [i, j] of [[-1, -3], [0, -2], [1, -1], [2, -1], [3, -2], [4, -3], [5, -3]]) fk(c, x + i, y + j, 1, 1, RAMP.blood[2]); fk(c, x, y + 1, 3, 2, '#5398c1'); }
};
const FK_BACK = {
  pack: c => { fkI(c, -13, -20, 8, 13, RAMP.wood[2]); fk(c, -13, -20, 8, 3, RAMP.wood[3]); fkI(c, -15, -13, 3, 3, RAMP.iron[3]); for (const [x, k] of [[-13, '#efe4c6'], [-10, '#c9b98f']]) fkI(c, x, -25, 2, 5, k); },
  maps: c => { for (const [x, k, h] of [[-11, '#dccfae', 13], [-8, '#efe4c6', 16]]) fkI(c, x, -10 - h, 2, h, k); },
  net: c => { for (let i = 0; i < 9; i++) { fk(c, -5 - i, -10 + i, 1, 1, RAMP.old[3]); fk(c, -7 - i * .6, -8 + i, 1, 1, RAMP.old[2]); } fkI(c, -15, -4, 7, 4, RAMP.old[1]); fk(c, -14, -4, 2, 2, RAMP.gold[3]); fk(c, -11, -3, 2, 2, RAMP.frost[3]); },
  rope: c => { c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.arc(-6, -8, 4, 0, 7); c.stroke(); c.strokeStyle = '#c9a36a'; c.lineWidth = 2; c.beginPath(); c.arc(-6, -8, 4, 0, 7); c.stroke(); },
  basket: c => { fkI(c, -15, -7, 9, 6, RAMP.wood[3]); fk(c, -15, -5, 9, 1, RAMP.wood[2]); fkI(c, -13, -10, 4, 2, RAMP.blood[3]); },
  helmet: c => { fkI(c, -13, -9, 7, 7, RAMP.gold[2]); fk(c, -13, -9, 7, 1, RAMP.gold[4]); fkI(c, -11, -7, 3, 3, '#9fe8ff'); },
  candles: c => { for (let k = 0; k < 4; k++) fkI(c, -11 + k * 2, -16 + (k & 1), 1, 8, '#efe4c6'); },
  gear: c => { const M = ['...ooo...', '.oohhhoo.', 'ohloloolo', '.olllllo.', 'ohlooollo', 'ohlo.ollo', 'ollooolmo', '.olllllo.', 'olmoloomo', '.oommmoo.', '...ooo...'], K = { o: INK, h: RAMP.iron[4], l: RAMP.iron[3], m: RAMP.iron[2] }; M.forEach((r, j) => [...r].forEach((k, i) => { if (K[k]) fk(c, -16 + i, -13 + j, 1, 1, K[k]); })); }
};
// b bones, e eyes, hat, hair, face, cape / scarf / wrap (cloth round the hips) / bib (an apron), arms, tool, back. gown: a see-through soul skirt
const FOLK_LOOK = {
  apprentice: { e: '#ffc27a', hat: ['hood', 'frost', 'tip'], wrap: 'frost', arms: 'hold', tool: 'lantern' },
  wick: { b: 'old', e: '#ffd9a0', hat: ['cap', 'blood'], beard: ['#c98a52', 'round'], cape: 'wood', arms: 'pole', tool: 'poleLamp', on: () => !!G.save && flag('q.jar.done') },
  odile: { e: '#91cde2', hat: ['hood', 'iron', 'veil'], gown: '#a9c4ee', arms: 'pray', x: (c, h) => { if (G.save && flag('q.pearl.done')) { fkI(c, h.x - 1, h.y - 5, 4, 4, '#e0f8ff'); fk(c, h.x, h.y - 4, 1, 1, '#ffffff'); } } },
  barnaby: { b: 'old', e: '#ffc46a', hat: ['straw', 'gold', 'blood'], scarf: 'dragon', wrap: 'gold', arms: 'pole', tool: 'rod' },
  oriel: { e: '#ffc27a', hat: ['hood', 'gold', 'rays'], cape: 'gold', arms: 'hold', tool: 'candle' },
  pell: { b: 'old', e: '#c3dfea', hat: ['hood', 'robe', 'peaked'], cape: 'robe', beard: ['#86a4e0', 'long'], arms: 'pole', tool: 'poleLamp' },
  quill: { e: '#5fe3d0', hair: ['quiff', '#6fb8d8'], face: ['mono', 'gold'], wrap: 'frost', arms: 'write', tool: 'quill' },
  bram: { b: 'old', e: '#ff9f5a', hair: ['flame', '#f08a4a'], hat: ['band', 'iron'], bib: 'wood', arms: 'pole', tool: 'shovel' },
  mags: { e: '#ffe0a8', hat: ['hood', 'dragon', 'ears'], wrap: 'dragon', arms: 'both', tool: 'tray' },
  nettle: { e: '#b9e08a', hat: ['hood', 'leaf', 'leafy'], wrap: 'leaf', arms: 'hold', tool: 'needle', back: 'basket', lash: 1 },
  smith: { e: '#ffb45e', hat: ['goggles', 'wood', '#f79a3e'], beard: ['#ef7a2c', 'plaited'], bib: 'wood', arms: 'raise', tool: 'hammer', beat: 1 },
  surveyor: { b: 'old', e: '#d8f08a', hair: ['braids', '#5fc48a'], hat: ['ranger', 'leaf', 'wood'], scarf: 'dragon', wrap: 'leaf', arms: 'pole', tool: 'staff', back: 'maps', lash: 1 },
  sorrel: { b: 'old', e: '#d9fff0', hat: ['hood', 'spirit', 'drip'], cape: 'spirit', beard: ['#3fb8a4', 'curly'], arms: 'hold', tool: 'ticket' },
  mason: { e: '#ffc27a', hat: ['paper', 'bone'], bib: 'wood', arms: 'raise', tool: 'sledge' },
  chartist: { e: '#ffd08a', hair: ['bun', '#e0a850'], face: ['specs', 'gold'], wrap: 'wood', arms: 'both', tool: 'charts', lash: 1 },
  wendel: { e: '#ffd08a', hair: ['tail', '#7fae5a'], hat: ['slouch', 'wood', 'leaf'], scarf: 'gold', wrap: 'leaf', arms: 'pole', tool: 'stick', back: 'pack' },
  moll: { e: '#bdf1ff', hair: ['puffs', '#d8b89a'], hat: ['scarf', 'dragon'], bib: 'soot', arms: 'hold', tool: 'hammer', back: 'rope' },
  keeper: { e: '#bdf1ff', hair: ['hime', '#8fb4e8'], face: ['specs', 'iron'], wrap: 'frost', arms: 'pole', tool: 'poleLamp' },
  mourner: { e: '#c9a4ee', hat: ['hood', 'shade', 'laced'], gown: '#b48ce0', arms: 'both', tool: 'reeds', sad: 1 },
  tallow: { e: '#ffc27a', hat: ['puff', 'bone'], bib: 'bone', wrap: 'blood', arms: 'raise', tool: 'ladle' },
  joss: { e: '#ffd08a', hair: ['mop', '#e08a4a'], scarf: 'dragon', wrap: 'old', arms: 'hold', tool: 'candle', back: 'candles' },
  burl: { e: '#d8e07a', hat: ['antlers', 'wood'], beard: ['#5f9c3c', 'mossy'], cape: 'leaf', arms: 'pole', tool: 'shovel' },
  maren: { e: '#9fe8ff', hair: ['bob', '#4f9ad0'], hat: ['goggles', 'wood', '#9fe8ff'], wrap: 'frost', arms: 'hold', tool: 'bell', back: 'helmet', lash: 1 },
  corra: { e: '#c3f4ea', hair: ['curls', '#b070d8'], bib: 'wood', wrap: 'curse', arms: 'both', tool: 'pipe', lash: 1 },
  hask: { b: 'iron', e: '#9fe8ff', hat: ['tricorn', 'soot', 'gold'], beard: ['#8f98b8', 'trim'], cape: 'blood', arms: 'hold', tool: 'sword', x: (c, h) => { for (let i = 0; i < 3; i++) fk(c, h.sx - 2 + i * 2, h.sy + 4, 1, 2, RAMP.gold[3]); } },
  wren: { e: '#ffc46a', hat: ['hood', 'wood', 'fluff'], wrap: 'shade', arms: 'hip', back: 'net' },
  crier: { e: '#9fe7da', hair: ['flip', '#c9843a'], hat: ['plume', 'dragon', 'gold'], cape: 'gold', wrap: 'blood', arms: 'raise', tool: 'bell' },
  tollan: { e: '#ffd08a', hat: ['hood', 'frost', 'chime'], cape: 'frost', arms: 'hug', tool: 'bigBell' },
  fennick: { e: '#9fe7da', hair: ['tufts', '#c98a52'], hat: ['band', 'wood'], face: ['mono', 'gold'], bib: 'wood', arms: 'raise', tool: 'wrench', back: 'gear' },
  iva: { e: '#c9a4ee', hair: ['hive', '#8a78c0'], face: ['specs', 'iron'], gown: '#9a86d0', arms: 'hug', tool: 'book', lash: 1 },
  collector: { b: 'old', e: '#ffd08a', hat: ['top', 'curse', 'gold'], scarf: 'dragon', cape: 'curse', arms: 'both', tool: 'tray2', tash: 1 },
  odo: { b: 'old', e: '#c3dfea', hair: ['sage', '#6a6090'], face: ['specs', 'gold'], cape: 'soot', arms: 'hug', tool: 'book2' },
  merrow: { b: 'frost', e: '#8ad8ff', hair: ['wavy', '#3f9aa6'], hat: ['barnacle', 'shade'], scarf: 'spirit', arms: 'rest' },
  cartographer: { b: 'old', e: '#c9a4ee', hat: ['beret', 'blood'], face: ['mono', 'gold'], beard: ['#a87850', 'goatee'], cape: 'blood', arms: 'both', tool: 'map' }
};
// hair and beards are soul (clothes are real cloth): drawn aside first, their dark outlines turned to the soul's colour, then laid down see-through
let fkSoulC = null;
function fkSoul(c, col, a, draw) { if (!fkSoulC) fkSoulC = mkCanvas(112, 96); const g = fkSoulC.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, 112, 96); g.imageSmoothingEnabled = false; g.save(); g.translate(56, 80); draw(g); g.restore();
  g.globalCompositeOperation = 'source-atop'; g.globalAlpha = .16; g.fillStyle = col; g.fillRect(0, 0, 112, 96); g.globalCompositeOperation = 'destination-in'; g.globalAlpha = 1; const f = g.createLinearGradient(0, 62, 0, 82); f.addColorStop(0, '#000'); f.addColorStop(1, 'rgba(0,0,0,.25)'); g.fillStyle = f; g.fillRect(0, 0, 112, 96); const A = c.globalAlpha; c.globalAlpha = A * a; c.drawImage(fkSoulC, -56, -80); c.globalAlpha = A; }
export const hasFolkLook = who => !!FOLK_LOOK[who];
export function drawFolk(c, who, t) {
  const o = FOLK_LOOK[who], T = t + who.length * 1.7, s = Math.sin(T * 1.6), q = restPose(T), b = o.b || 'bone', A = FK_ARMS[o.arms], C = R => [RAMP[R][1], RAMP[R][2], RAMP[R][3]], neck = o.cape || o.scarf;
  q.back = false; q.stow = 1; q.a1 = A[0] + s * .04; q.b1 = A[1] + s * .06; q.a2 = A[2]; q.b2 = A[3]; q.tilt = 0; if (o.sad) q.hy = 1; // no small tilts: they blur the pixels
  if (o.beat) { const k = Math.max(0, Math.sin(T * 2.6)); q.a1 -= k * .7; q.b1 -= k * .8; }
  const sx = q.lean * 3, hy = -6 + q.sit * 4.5 + q.bob, sy = hy - 5, h = { x: Math.round(sx - 1.5 + Math.sin(q.a1) * 3.4 + Math.sin(q.b1) * 3.8), y: Math.round(sy + 1 + Math.cos(q.a1) * 3.4 + Math.cos(q.b1) * 3.8), bx: Math.round(sx + 1.5 + Math.sin(q.a2) * 3.4 + Math.sin(q.b2) * 3.8), by: Math.round(sy + 1 + Math.cos(q.a2) * 3.4 + Math.cos(q.b2) * 3.8), sx: Math.round(sx), sy: Math.round(sy) };
  const inHand = ['charts', 'map', 'tray', 'tray2', 'book', 'book2', 'bigBell'].includes(o.tool), gx = inHand ? h.x : 9, reach = () => { if (inHand || !o.tool) return; const n = gx - h.x; if (n > 0) { fk(c, h.x, h.y - 2, n + 2, 4, INK); fk(c, h.x, h.y - 1, n + 1, 2, RAMP[b][3]); fk(c, h.x, h.y - 1, n + 1, 1, RAMP[b][4]); } };
  const onSkull = (g, f) => { g.save(); g.translate(Math.round(sx + .5 + q.hx), Math.round(sy + q.hy)); f(g); g.restore(); }, col = o.gown || o.e, H = o.hair && fkRamp(o.hair[1]);
  if (o.back) FK_BACK[o.back](c, T); if (H) fkSoul(c, col, .72, g => onSkull(g, () => FK_HAIR[o.hair[0]](g, H, false, T))); if (neck) drawWorn(c, { back: o.cape ? 'cape' : 'scarf', backC: C(neck) }, sx, sy, hy, q);
  drawBones(c, 0, 0, 1, { skull: b, style: '', arms: b, ribs: b, spine: b, hands: b, legs: b, weapon: null, eye: o.e, soul: o.gown || o.e, body: o.gown ? 'gown' : o.lash ? 'lashes' : 'plain', back: null, hatC: null }, q);
  if (o.wrap || o.bib || o.scarf) { const g = c;
    if (o.wrap) { const R = RAMP[o.wrap], w = Math.round(s * .6); fkI(g, -3, hy - 1, 6, 3, R[2]); fk(g, -3, hy - 1, 2, 3, R[3]); fk(g, -4 + w, hy + 2, 8, 1, R[1]); }
    if (o.bib) { const R = RAMP[o.bib]; fkI(g, h.sx - 2, h.sy + 3, 5, 6, R[2]); fk(g, h.sx - 2, h.sy + 3, 2, 6, R[3]); fk(g, h.sx - 2, h.sy + 3, 5, 1, R[4]); }
    if (o.scarf) { const R = RAMP[o.scarf]; fkI(g, h.sx - 4, h.sy - 1, 8, 2, R[3]); fk(g, h.sx - 4, h.sy, 8, 1, R[2]); } }
  if (o.beard) fkSoul(c, col, .8, g => onSkull(g, () => FK_FACE.beard(g, fkRamp(o.beard[0]), o.beard[1])));
  onSkull(c, () => { if (o.tash) fk(c, 0, -2, 7, 1, '#5a3a78'); if (o.face) { const hs = headSprite(13, 12, b, ''); FK_FACE[o.face[0]](c, RAMP[o.face[1]], hs.eyes.map(([x, y]) => [x - Math.round(hs.ax), y - Math.round(hs.ay)])); } });
  if (H) fkSoul(c, col, .82, g => onSkull(g, () => FK_HAIR[o.hair[0]](g, H, true, T))); if (o.hat) onSkull(c, () => FK_HAT[o.hat[0]](c, RAMP[o.hat[1]], RAMP[o.hat[2]] || o.hat[2]));
  if (o.tool) { FK_TOOL[o.tool](c, gx, h.y, T, o.on ? o.on() : true); reach(); }
  if (o.x) o.x(c, h, T);
}
