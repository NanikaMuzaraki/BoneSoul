// ---------- platforms that do something. Every area has one kind that is its own ----------
// move: what it does. sink: goes down under your weight. rise: carries you up a little. swing: hangs and sways. pump: up and down by itself.
//       blink: there and gone, in a rhythm. fold: gives way after a moment, then comes back. spring: throws you up (hold down to stay on it)
import { TS, G } from '../core/state.js';
import { ROOMS } from '../data/rooms.js';
import '../data/city.js';
import '../data/ordeal.js';
import { INK, mkCanvas, whenArtLost } from '../core/paint.js';
import { clamp, TAU } from '../core/util.js';
import { skinOf } from './skins.js';
export const PLATS = {
  hand: 'sink', leaf: 'fold', bracket: 'spring', bucket: 'swing', lily: 'sink', jelly: 'spring', piston: 'pump', crust: 'sink', chandelier: 'swing', halo: 'blink', kite: 'rise', barrel: 'sink', clam: 'spring',
  lantern: 'rise', bell: 'swing', drawer: 'blink', candle: 'sink', glowcap: 'fold', page: 'blink', sun: 'rise'
};
const OWN = { yard: 'hand', high: 'hand', crypt: 'hand', city: 'lantern', grove: 'leaf', moss: 'bracket', quarry: 'bucket', fen: 'lily', sea: 'jelly', steeples: 'jelly', ash: 'piston', slag: 'crust', frost: 'chandelier', hoar: 'chandelier', soul: 'halo', gale: 'kite', bay: 'kite', docks: 'barrel', reef: 'clam', shellwrack: 'clam', brine: 'bucket', ossgate: 'hand', ward: 'lantern', bellchoir: 'bell', gearwork: 'piston', strongvault: 'drawer', hollows: 'candle', rootdeep: 'glowcap', inkwell: 'page', crown: 'sun' };
// Every second plain board, or thin shelf of rock, that hangs in open air becomes the area's own platform. Boards with something on them, over a way out, or holding a rope stay as they are
const STILL = ['fdeep', 'vcrown', 'keeldrop', 'nest']; // the way up here is long enough as it is
for (const id in ROOMS) {
  const R = ROOMS[id], F = R.size[1] - 4, kind = OWN[skinOf(R)]; if (!kind || STILL.includes(id) || R.kind || R.biome === 'inside' || R.things.some(t => t[0] === 'boss')) continue; let n = 0; const hit = (a, w, b, v) => a < b + v && b < a + w;
  R.shape = R.shape.filter(s => {
    const [k, x, y, w, h] = s, thin = k === 'S' && h === 1; if (k !== 'P' && !thin || w < 3 || w > (thin ? 8 : 6) || y < 4 || y > F - 2) return true;
    if (R.things.some(t => typeof t[1] === 'number' && t[0] !== 'mover' && t[2] >= y - 3 && t[2] < y && t[1] >= x - 1 && t[1] <= x + w)) return true;
    if (R.shape.some(q => q !== s && 'SEWRYLUBCDIV'.includes(q[0]) && hit(x - 1, w + 2, q[1], q[3] || 1) && y + 2 >= q[2] && y - 2 < q[2] + (q[4] || 1))) return true;
    if (R.things.some(t => t[0] === 'mover' && hit(x - 1, w + 2, t[1], (t[3].to ?? t[1]) - t[1] + t[3].w)) || n++ % 2) return true;
    R.things.push(['mover', x, y - 1, { w: Math.min(w, 5), kind, ph: (n * 7 + x) % 5 }]); return false;
  });
}
export const platKinds = () => { const o = {}; for (const id in ROOMS) for (const t of ROOMS[id].things) if (t[0] === 'mover' && t[3].kind) (o[t[3].kind] ??= []).push([id, t[1], t[2]]); return o; };
const stoodOn = m => { const on = e => e && !e.dead && e.ground && Math.abs(e.y - m.y) < 4 && e.x + 5 > m.x && e.x - 5 < m.x + m.w; return on(G.P) || !!G.co && G.co.here().some(on); };
export function stepPlat(m, dt) { // where it is now, and how fast it is going, so that it carries whoever is on it
  if (m.kind === 'saw') { m.t += dt; const a = (m.t / m.T + m.ph) * TAU; m.x = m.x0 + (m.orb ? Math.cos(a) * m.orb : Math.sin(a) * (m.dx || 0)) * TS; m.y = m.y0 + (m.orb ? Math.sin(a) * m.orb : Math.sin(a) * (m.dy || 0)) * TS; return; }
  const x = m.x, y = m.y, how = PLATS[m.kind], on = stoodOn(m); m.t += dt; m.wait = 0; m.d ||= 0; m.press = clamp((m.press || 0) + (on ? 9 : -6) * dt, 0, 1);
  if (how === 'sink') { m.d = clamp(m.d + (on ? 24 : -30) * dt, 0, 22); m.y = m.y0 + m.d; }
  else if (how === 'rise') { m.d = clamp(m.d + (on ? 34 : -20) * dt, 0, 36); m.y = m.y0 - m.d + Math.sin(m.t * 1.4 + m.ph) * 1.5; }
  else if (how === 'swing') { const a = Math.sin(m.t * 1.25 + m.ph) * .34; m.a1 = a; m.x = m.x0 + Math.sin(a) * 66; m.y = m.y0 - (1 - Math.cos(a)) * 66; }
  else if (how === 'pump') { const c = (m.t + m.ph) % 4; m.y = m.y0 - 24 * (c < .7 ? c / .7 : c < 2 ? 1 : c < 2.9 ? 1 - (c - 2) / .9 : 0); }
  else if (how === 'blink') { const c = (m.t + m.ph) % 4.2; m.off = c > 3; m.warn = c > 2.3 && !m.off; }
  else if (how === 'fold') { if (m.gone > 0) { m.gone -= dt; m.off = m.gone > 0; if (!m.off) m.d = 0; } else { m.d = on || m.d > .25 ? m.d + dt : Math.max(0, m.d - dt); m.warn = m.d > .25; if (m.d > .95) { m.gone = 1.5; m.off = true; m.warn = false; } } }
  m.vx = (m.x - x) / dt; m.vy = (m.y - y) / dt;
}
// ---------- how they look ----------
export const sawHits = (m, b, slack = 2) => Math.hypot(clamp(m.x, b.x, b.x + b.w) - m.x, clamp(m.y, b.y, b.y + b.h) - m.y) < m.r - slack;
const wheels = {}; whenArtLost(() => { for (const r in wheels) delete wheels[r]; });
function wheelArt(r) { // a wheel of bone with a red heart: hooked teeth, a pale rim, five spokes
  if (wheels[r]) return wheels[r]; const S = r * 2 + 8, cv = mkCanvas(S, S), g = cv.getContext('2d'), n = Math.round(r * .9), k = S / 2; for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const dx = x - k + .5, dy = y - k + .5, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx) / TAU + .5, u = (a * n) % 1, tooth = r - 3 + u * 5, lit = dx + dy < 0; let col = null;
    if (d < tooth + 1.2) col = INK; if (d < tooth) col = d > r - 3 ? '#fff8e4' : d > r * .66 ? lit ? '#e8dcbc' : '#b8a888' : null; if (d <= r * .66) { const s = Math.abs(((a * 5) % 1) - .5); col = s < .1 + 1.2 / Math.max(3, d) * .5 ? '#a89878' : '#241420'; } if (d < r * .3) col = d < r * .2 ? '#e8465a' : INK; if (d < r * .1) col = '#ffc0b0'; if (col) { g.fillStyle = col; g.fillRect(x, y, 1, 1); } }
  return wheels[r] = cv;
}
export function drawTrack(c, m) { // the groove it runs in, cut into the back wall, so its road can always be read
  c.save(); for (const [w, col] of [[5, INK], [3, '#4c3a42'], [1, '#8a5a62']]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); if (m.orb) c.arc(m.x0, m.y0, m.orb * TS, 0, TAU); else { c.moveTo(m.x0 - (m.dx || 0) * TS, m.y0 - (m.dy || 0) * TS); c.lineTo(m.x0 + (m.dx || 0) * TS, m.y0 + (m.dy || 0) * TS); } c.stroke(); } c.restore();
}
export function drawPlat(c, m, x, y, t, shine) {
  if (m.kind === 'saw') { const s = wheelArt(m.r); c.save(); c.translate(x, y); c.rotate(Math.round(t * 9 * (m.T < 0 ? -1 : 1) * 4) / 4); c.drawImage(s, -s.width / 2, -s.height / 2); c.restore(); shine(x, y, '#ff6a70', m.r * 1.7, .3); return; }
  const w = m.w, mid = x + w / 2, R = (X, Y, W, H, col) => { c.fillStyle = col; c.fillRect(Math.round(X), Math.round(Y), W, H); }, slab = (h, cols, Y = y) => { R(x - 1, Y - 1, w + 2, h + 2, INK); R(x, Y, w, h, cols[1]); R(x, Y, w, 1, cols[2]); R(x, Y + h - 1, w, 1, cols[0]); }, rope = (X, Y0, col) => { c.strokeStyle = col; c.lineWidth = 1; c.beginPath(); c.moveTo(X, Y0); c.lineTo(X, y); c.stroke(); }, el = (X, Y, a, b, col, s = 0, e = TAU) => { c.fillStyle = col; c.beginPath(); c.ellipse(X, Y, a, b, 0, s, e); c.fill(); };
  const k = m.kind, shake = m.warn ? Math.round(Math.sin(t * 60)) : 0; c.save(); if (shake) c.translate(shake, 0); if (m.off) c.globalAlpha = .16;
  if (k === 'hand') { // a great hand of bone, palm up, that came out of the wall to help
    R(mid - 5, y + 6, 10, 15, INK); R(mid - 4, y + 6, 3, 14, '#a39878'); R(mid + 1, y + 6, 3, 14, '#867c62'); R(mid - 4, y + 6, 1, 14, '#d8ccaa'); slab(7, ['#867c62', '#cdc09c', '#fff6dc']); const n = Math.floor(w / 9); for (let i = 0; i < n; i++) { const X = x + 3 + i * (w - 6) / (n - 1) - 2; if (i === 0 || i === n - 1) { const s = i ? 1 : -1; R(X + s, y - 5 + m.press * 2, 5, 7, INK); R(X + s + 1, y - 4 + m.press * 2, 3, 6, '#e6dabb'); } R(X + 1, y + 1, 1, 5, '#867c62'); } el(mid, y + 8, 9, 4, INK, 0, Math.PI); el(mid, y + 7, 8, 4, '#a39878', 0, Math.PI);
  } else if (k === 'leaf' || k === 'lily') { // one leaf, with its veins and a drop of dew
    const f = k === 'leaf', C = f ? ['#1f4a2c', '#3f8246', '#a8dc6a'] : ['#27502f', '#4e8a4a', '#c0dc7a'], sag = f ? (m.warn || m.off ? 5 : m.press * 2) : 0; for (let i = 0; i < w; i++) { const u = i / (w - 1) * 2 - 1, h = Math.max(1, Math.round((1 - u * u) * (f ? 6 : 4))), Y = y + Math.round(u * u * (f ? sag : -2)); R(x + i, Y - 1, 1, h + 3, INK); R(x + i, Y, 1, h, C[1]); R(x + i, Y, 1, 1, C[2]); R(x + i, Y + h, 1, 1, C[0]); if (i % 7 === 3) R(x + i, Y + 1, 1, h - 1, C[0]); }
    if (f) { c.strokeStyle = '#3f6a34'; c.lineWidth = 2; c.beginPath(); c.moveTo(mid, y + 6); c.quadraticCurveTo(mid + 8, y + 26, mid - 4, y + 52); c.stroke(); } else { R(mid - 1, y + 5, 2, 18, '#2c4a30'); el(x + w - 11, y - 2, 4, 3, '#f0b8d0', Math.PI, TAU); R(x + w - 12, y - 4, 2, 2, '#fff0f4'); } R(x + 9, y + 1, 2, 1, '#eaffc8');
  } else if (k === 'bracket' || k === 'glowcap') { // a shelf of mushroom
    const g = k === 'glowcap', C = g ? ['#1f4a58', '#2f8a8c', '#a8ffe4'] : ['#7a2a34', '#c04a48', '#ffb89a'], p = m.press * 3; el(mid, y + 8, w / 2 + 1, 10 - p, INK, Math.PI, TAU); el(mid, y + 8, w / 2, 8.5 - p, C[1], Math.PI, TAU); R(mid - w * .22, y, w * .44, 1, C[2]); R(mid - w * .34, y + 1, w * .68, 1, C[2]); R(x, y + 8, w, 3, INK); R(x + 1, y + 8, w - 2, 2, '#e8d8b8'); for (let i = 4; i < w - 4; i += 5) R(x + i, y + 8, 1, 2, '#a08c70'); for (const [a, b] of [[.24, 4], [.52, 2], [.78, 4]]) R(x + w * a, y + b, 4, 2, C[2]); R(mid - 4, y + 11, 8, 8, INK); R(mid - 3, y + 11, 6, 7, '#cdb994'); if (g) shine(mid, y + 5, '#7fe8d0', w * .7, .5);
  } else if (k === 'bucket' || k === 'chandelier' || k === 'bell') { // hangs from the dark on a chain
    const ax = m.x0 + w / 2, ay = m.y0 - 66; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(ax, ay); c.lineTo(mid, y - (k === 'bell' ? 0 : 12)); c.stroke(); c.strokeStyle = k === 'chandelier' ? '#9cc8e0' : k === 'bell' ? '#c8b060' : '#8a8e9c'; c.lineWidth = 1; c.setLineDash([3, 1]); c.stroke(); c.setLineDash([]); el(ax, ay, 4, 4, INK); el(ax, ay, 2, 2, '#a9adbb');
    if (k === 'bucket') { for (const s of [2, w - 3]) { c.strokeStyle = '#8a8e9c'; c.beginPath(); c.moveTo(mid, y - 12); c.lineTo(x + s, y); c.stroke(); } R(x - 1, y - 1, w + 2, 5, INK); R(x, y, w, 3, '#8f97a8'); R(x, y, w, 1, '#dfe6f0'); for (let i = 0; i < 9; i++) { R(x + 1 + i * .7, y + 3 + i, w - 2 - i * 1.4, 1, i % 4 === 3 ? '#2c313c' : '#565e6e'); } R(x + 5, y + 5, 3, 3, '#a5673c'); }
    else if (k === 'chandelier') { for (const s of [4, w - 5]) { c.strokeStyle = '#9cc8e0'; c.beginPath(); c.moveTo(mid, y - 12); c.lineTo(x + s, y); c.stroke(); } slab(5, ['#4a7c9c', '#a8d8ec', '#ffffff']); for (let i = 3; i < w - 2; i += 6) { const h = 5 + (i * 5) % 9; for (let j = 0; j < h; j++) R(x + i + j / h * 1.5, y + 6 + j, Math.max(1, 3 - j / h * 3), 1, j < h / 2 ? '#a8d8ec' : '#e8faff'); } shine(mid, y + 6, '#a8e0ff', w * .6, .35); }
    else { el(mid, y + 5, w / 2, 5, INK, Math.PI, TAU); slab(4, ['#6e5420', '#c09a3c', '#fff0a0']); for (let i = 0; i < 20; i++) { const q = i < 13 ? w * .36 + i * .1 : w * .37 + (i - 12) * 1.4; R(mid - q - 1, y + 4 + i, q * 2 + 2, 1, INK); R(mid - q, y + 4 + i, q * 2, 1, i === 9 || i === 18 ? '#ffe890' : '#94732c'); R(mid - q + 3, y + 4 + i, 3, 1, '#dcb850'); } el(mid + Math.sin(-(m.a1 || 0) * 3) * 4, y + 26, 4, 4, INK); el(mid + Math.sin(-(m.a1 || 0) * 3) * 4, y + 26, 3, 3, '#c09a3c'); }
  } else if (k === 'jelly') { // it does not mind being jumped on
    const p = m.press * 4 + Math.sin(t * 3 + m.ph), C = '#7fd8e8'; c.globalAlpha *= .85; el(mid, y + 11, w / 2 + 1, 12 - p, '#164858', Math.PI, TAU); el(mid, y + 11, w / 2, 11 - p, C, Math.PI, TAU); el(mid, y + 11, w / 2 - 5, 7 - p / 2, '#c8f8ff', Math.PI, TAU); for (let i = 0; i < 7; i++) for (let j = 0; j < 14 + (i % 3) * 6; j++) R(x + 4 + i * (w - 8) / 6 + Math.sin(t * 2.4 + j * .3 + i) * 2, y + 11 + j, 1, 1, i % 2 ? '#e0a8e8' : C); shine(mid, y + 8, C, w * .8, .5);
  } else if (k === 'piston') { // iron and brass, always working
    const L = m.y0 - y + 24; R(mid - 5, y + 5, 10, L, INK); R(mid - 4, y + 5, 8, L, '#7a7f8e'); R(mid - 3, y + 5, 2, L, '#dfe4ee'); R(mid - 10, m.y0 + 14, 20, 16, INK); R(mid - 9, m.y0 + 15, 18, 14, '#7a4a28'); R(mid - 9, m.y0 + 15, 18, 2, '#d09050'); slab(6, ['#4c3020', '#a8683a', '#ffc880']); for (let i = 3; i < w; i += 9) R(x + i, y + 2, 2, 2, '#4c3020');
  } else if (k === 'crust') { // cooled slag, still soft below
    slab(6, ['#1c1212', '#4a3634', '#8a6a60']); for (let i = 4; i < w - 3; i += 8) { R(x + i, y + 3, 4, 1, '#ff9f4a'); R(x + i + 3, y + 4, 1, 2, '#e8602a'); } for (let i = 0; i < 4; i++) { const h = 4 + Math.sin(t * 2 + i * 2) * 2 + m.press * 5; R(x + 5 + i * (w - 12) / 3, y + 6, 3, Math.round(h), '#e8602a'); R(x + 6 + i * (w - 12) / 3, y + 6, 1, Math.round(h) - 1, '#ffd080'); } shine(mid, y + 6, '#ff8a3c', w * .7, .4 + m.press * .3);
  } else if (k === 'halo' || k === 'sun') { // light that has been told to hold still
    const G1 = k === 'sun' ? ['#d89030', '#ffd870', '#fffce0'] : ['#8a5ab8', '#f0c8ff', '#ffffff']; R(x - 1, y - 1, w + 2, 5, INK); R(x, y, w, 3, G1[1]); R(x, y, w, 1, G1[2]); for (let i = 0; i < 9; i++) { const a = i / 8 * Math.PI, l = i % 2 ? 7 : 11; c.strokeStyle = G1[1]; c.lineWidth = 1; c.beginPath(); c.moveTo(mid + Math.cos(a) * 8, y + 4 + Math.sin(a) * 4); c.lineTo(mid + Math.cos(a) * (8 + l), y + 4 + Math.sin(a) * (4 + l)); c.stroke(); } el(mid, y + 4, 9, 7, G1[0], 0, Math.PI); el(mid, y + 4, 6, 4, G1[2], 0, Math.PI); shine(mid, y + 3, G1[1], w * .9, m.off ? .12 : m.warn ? .3 : .55);
  } else if (k === 'kite' || k === 'lantern') { // paper, a thin frame, and the wind
    if (k === 'kite') { slab(3, ['#8a3a44', '#e07058', '#fff0c8']); for (let i = 0; i < 9; i++) R(mid - (w / 2 - 3) * (1 - i / 9), y + 3 + i, (w - 6) * (1 - i / 9), 1, i % 4 < 2 ? '#c8504c' : '#f0d8a0'); c.strokeStyle = '#e8d8b0'; c.beginPath(); c.moveTo(mid, y + 12); for (let j = 0; j < 26; j += 4) c.lineTo(mid + Math.sin(t * 3 + j * .3) * 4, y + 12 + j); c.stroke(); for (const j of [10, 18, 26]) R(mid + Math.sin(t * 3 + j * .3) * 4 - 2, y + 11 + j, 5, 2, j === 18 ? '#5a8ac0' : '#e07058'); }
    else { slab(3, ['#5a3a20', '#c08848', '#ffe0a0']); for (let i = 0; i < 16; i++) { const q = w * .3 + Math.sin(i / 15 * Math.PI) * w * .14; R(mid - q - 1, y + 3 + i, q * 2 + 2, 1, INK); R(mid - q, y + 3 + i, q * 2, 1, i % 4 === 3 ? '#c85a34' : '#ff9a58'); R(mid - q * .5, y + 3 + i, q, 1, i % 4 === 3 ? '#e8884c' : '#ffd890'); } R(mid - 5, y + 19, 10, 2, '#5a3a20'); R(mid, y + 21, 1, 6, '#e05040'); shine(mid, y + 11, '#ffb060', w, .6); }
  } else if (k === 'barrel') { // a cask of sea-green glass floats, held in iron
    const r = Math.sin(t * 1.6 + m.ph); R(x - 1, y - 1, w + 2, 15, INK); R(x, y, w, 13, '#2f6a68'); R(x, y, w, 2, '#a8e8d8'); R(x, y + 2, w, 3, '#4a9890'); for (const s of [3, w / 2 - 2, w - 7]) { R(x + s, y - 1, 4, 15, INK); R(x + s + 1, y, 2, 13, '#99a2ac'); } R(x + 9, y + 4, 3, 5, '#d0fff0'); c.globalAlpha *= .6; for (let i = 0; i < 5; i++) R(x + 6 + i * 8, y + 15 + ((t * 8 + i * 5) % 14), 1, 1, '#a8dcf0'); void r;
  } else if (k === 'clam') { // it opens, and you go up
    const o = m.press * 5; el(mid, y + 6, w / 2 + 1, 10, INK, 0, Math.PI); el(mid, y + 6, w / 2, 9, '#b87898', 0, Math.PI); for (let i = -3; i < 4; i++) { c.strokeStyle = '#7a4a6c'; c.lineWidth = 1; c.beginPath(); c.moveTo(mid + i * 2, y + 14); c.lineTo(mid + i * w * .14, y + 6); c.stroke(); } el(mid, y + 6 - o * .3, w / 2 + 1, 7, INK, Math.PI, TAU); el(mid, y + 6 - o * .3, w / 2, 6, '#f0b8c8', Math.PI, TAU); R(mid - w * .24, y - o * .3, w * .48, 1, '#fff0f4'); R(x + 1, y + 5, w - 2, 2, '#4a2440'); el(mid, y + 5, 3, 3, '#fffdf0'); shine(mid, y + 5, '#ffd0e0', 26, .4);
  } else if (k === 'drawer') { // a strongbox drawer that will not stay shut
    slab(12, ['#28394c', '#4f6a84', '#ffe088']); R(x + 3, y + 3, w - 6, 7, '#28394c'); R(x + 4, y + 4, w - 8, 5, '#3c546c'); R(mid - 5, y + 5, 10, 3, INK); R(mid - 4, y + 5, 8, 2, '#f4d060'); for (const s of [1, w - 3]) for (const q of [2, 9]) R(x + s, y + q, 2, 1, '#f4d060'); if (!m.off) shine(mid, y + 6, '#ffd76a', 22, .3);
  } else if (k === 'candle') { // old wax, going soft under your feet
    const h = Math.max(4, 22 - m.d * .6); R(x + 5, y + 3, w - 10, h, INK); R(x + 6, y + 3, w - 12, h - 1, '#d8c090'); R(x + 6, y + 3, 4, h - 1, '#f8e8c0'); slab(5, ['#b89860', '#ecd8a8', '#fffbe8']); for (let i = 0; i < 5; i++) R(x + 2 + i * (w - 6) / 4, y + 5, 3, 3 + (i * 5) % 7 + m.press * 4, '#ecd8a8'); for (const s of [3, w - 4]) { const f = Math.sin(t * 11 + s) * .8; R(x + s, y - 4, 1, 4, INK); el(x + s + .5, y - 6 + f * .3, 1.6, 3.4 + f * .4, '#ffc050'); el(x + s + .5, y - 5, .8, 1.6, '#fffbe0'); shine(x + s, y - 5, '#ffb850', 24, .55); }
  } else if (k === 'page') { // a page that has not decided whether it was written
    slab(3, ['#8a7098', '#e8dcc8', '#fffdf4']); for (let i = 0; i < 12; i++) { const b = Math.sin(t * 2 + i * .5) * 1.5; R(x + 4 + b, y + 3 + i, w - 8, 1, i % 3 === 1 ? '#7a6888' : i > 9 && i % 2 ? '#b8a8b0' : '#e8dcc8'); if (i % 3 === 1) R(x + w - 12 + b, y + 3 + i, 6, 1, '#e8dcc8'); } if (!m.off) shine(mid, y + 6, '#e0c8ff', w * .6, .35);
  }
  c.restore();
}
