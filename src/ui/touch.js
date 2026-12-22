// ---------- phones and tablets: a stick for the left thumb, buttons for the right one, and which words the prompts use ----------
// Everything here only wakes up when the main pointer is a finger (or when Settings says so), so a PC never sees it. The buttons feed the same named actions
// as the keyboard (touchSet in core/input.js). The look is at the end of styles/main.css, under .touch
import { G, SET } from '../core/state.js';
import { In, touchSet, clearInput } from '../core/input.js';
import { Snd } from '../core/audio.js';
import { has } from '../systems/progress.js';
import { UI } from './ui.js';
import { resetHud } from './hud.js';
const root = document.documentElement, fingers = () => navigator.maxTouchPoints > 0 && (matchMedia('(pointer: coarse)').matches || /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent));
export const wantTouch = () => SET.touch === 2 || SET.touch === 0 && fingers();
const ART = { // 9 by 9 dots each
  jump: '000010000 000111000 001111100 011111110 111111111 000111000 000111000 000000000 011111110', attack: '000000011 000000111 000001110 000011100 110111000 011110000 001100000 011110000 110011000', dodge: '001111100 011000110 110000011 000000011 100000011 110001110 111111100 111100000 111110000',
  special: '000010000 010010010 001010100 000111000 111111111 000111000 001010100 010010010 000010000', mend: '000000000 011000110 111101111 111111111 111111111 011111110 001111100 000111000 000010000', shift: '000111000 001111010 011110001 111110001 111110001 111110001 011110001 001111010 000111000',
  use: '001010000 001010100 001010101 001010101 101010101 111111111 011111111 011111110 001111100', pause: '000000000 011000110 011000110 011000110 011000110 011000110 011000110 011000110 000000000', map: '000111000 001101100 001000100 001101100 000111000 000010000 011010110 110000011 011111110', emote: '001111100 010000010 100000001 100101001 100000001 101000101 100111001 010000010 001111100'
};
const icon = k => `<svg viewBox="0 0 9 9" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="${ART[k].split(' ').map((r, y) => [...r].map((q, x) => q === '1' ? `M${x} ${y}h1v1h-1z` : '').join('')).join('')}"/></svg>`;
// where each button sits: steps from the bottom right corner, in button sizes, and how big it is
const B = [['jump', 'Jump', .82, .85, 1.2], ['attack', 'Attack', 2.08, .72, 1.05], ['dodge', 'Tumble', .72, 2.05, .92], ['special', 'Burst', 1.82, 1.82, .92], ['mend', 'Mend', 3.2, .62, .86], ['shift', 'Shift', .68, 3.05, .8], ['use', 'Use', 2.9, 1.72, .98]];
const TOP = [['pause', 'Menu'], ['map', 'Map'], ['emote', 'Emotes']], FACES = [['wave', 'Wave'], ['cheer', 'Cheer'], ['rest', 'Sit'], ['laugh', 'Laugh']];
let layer = null, stick = null, spots = [], other = false, was = null, tShape = '', size = 60, thumb = null, asked = false; const t_held = new Map();
function build() {
  layer = document.createElement('div'); layer.id = 'touch'; layer.hidden = true;
  layer.innerHTML = '<div class="stick"><i></i></div><p class="turn">Turn it sideways for a bigger picture</p>' + B.map(([k, n]) => `<div class="tb" data-b="${k}">${icon(k)}<span>${n}</span></div>`).join('') + TOP.map(([k, n]) => `<div class="tb top" data-b="${k}" aria-label="${n}">${icon(k)}</div>`).join('') + FACES.map(([k, n]) => `<div class="tb face" data-b="${k}">${n}</div>`).join('');
  document.getElementById('stage').after(layer); stick = layer.firstChild; for (const e of ['touchstart', 'touchmove', 'touchend']) layer.addEventListener(e, q => q.cancelable && q.preventDefault(), { passive: false }); // no zooming, no late clicks landing on a menu that has just opened
  layer.addEventListener('pointerdown', fingerDown); layer.addEventListener('pointermove', fingerMove); for (const e of ['pointerup', 'pointercancel']) layer.addEventListener(e, lift);
}
export function placeTouch() { // called whenever the page changes size
  if (!layer) return; const w = innerWidth, h = innerHeight, tall = h > w, st = document.getElementById('stage').getBoundingClientRect(); size = Math.max(44, Math.min(78, Math.min(w, h) * .158)) * (SET.tsize || 1); spots = []; if (tall) size = Math.min(size, w / 6.4);
  const low = tall ? Math.max(0, Math.min(70, h - st.bottom - size * 5)) : 0, put = (k, x, y, d) => { const e = layer.querySelector(`[data-b=${k}]`); e.style.cssText = `left:${x - d / 2}px;top:${y - d / 2}px;width:${d}px;height:${d}px;font-size:${Math.max(10, d * .2)}px`; spots.push({ k, x, y, r: d / 2, e }); };
  for (const [k, , x, y, s] of B) put(k, w - x * size, h - low - y * size, s * size); const d = 40, ty = tall ? st.bottom + 30 : 28; TOP.forEach(([k], i) => put(k, tall ? w - 28 - i * 50 : i < 2 ? w - 28 - i * 50 : w - 28, tall || i < 2 ? ty : ty + 50, d));
  const turn = layer.querySelector('.turn'); turn.hidden = !tall; turn.style.top = ty - 17 + 'px'; FACES.forEach(([k], i) => put(k, w - 34 - (3 - i) * 62, ty + (tall ? 50 : 100), 56)); stick.dataset.x = size * 1.35; stick.dataset.y = h - low - size * 1.35; stick.style.width = stick.style.height = size * 1.7 + 'px'; rest();
}
const rest = () => { stick.classList.remove('on'); stick.style.left = stick.dataset.x + 'px'; stick.style.top = stick.dataset.y + 'px'; stick.firstChild.style.transform = ''; };
const near = (x, y, slack, only) => { let best = null, d = 1e9; for (const s of spots) { if (s.e.hidden || only && !B.some(b => b[0] === s.k)) continue; const q = Math.hypot(x - s.x, y - s.y) - s.r; if (q < slack && q < d) { d = q; best = s; } } return best; }; // the closest button, so a thumb may miss by a little
const set = (s, on) => { s.e.classList.toggle('on', on); if (B.some(b => b[0] === s.k)) touchSet(s.k, on); };
function fingerDown(e) {
  e.preventDefault(); try { layer.setPointerCapture(e.pointerId); } catch (q) { /* already gone */ } const x = e.clientX, y = e.clientY, s = near(x, y, 14);
  if (s) { t_held.set(e.pointerId, s); set(s, true); } else if (x < innerWidth * .5 && !thumb) { thumb = { id: e.pointerId, x, y }; stick.classList.add('on'); lean(x, y); }
}
function fingerMove(e) {
  if (thumb && e.pointerId === thumb.id) return lean(e.clientX, e.clientY); const s = t_held.get(e.pointerId); if (!s || !B.some(b => b[0] === s.k)) return; const n = near(e.clientX, e.clientY, -4, true); if (n && n !== s) { set(s, false); set(n, true); t_held.set(e.pointerId, n); } // rolling a thumb from one button to the next
}
function lift(e) {
  if (thumb && e.pointerId === thumb.id) { thumb = null; for (const a of ['left', 'right', 'up', 'down']) touchSet(a, false); rest(); return; } const s = t_held.get(e.pointerId); if (!s) return; t_held.delete(e.pointerId); set(s, false); if (e.type === 'pointercancel') return;
  if (s.k === 'pause') UI.pause('pause'); else if (s.k === 'map') UI.pause('map'); else if (s.k === 'emote') layer.classList.toggle('faces'); else if (FACES.some(f => f[0] === s.k)) { touchSet(s.k, true); touchSet(s.k, false); layer.classList.remove('faces'); }
}
function lean(x, y) { // eight directions, like the D-pad. The ring follows a thumb that wanders off, so turning round is always quick
  const R = size * .85; let dx = x - thumb.x, dy = y - thumb.y; const d = Math.hypot(dx, dy); if (d > R) { thumb.x += dx * (1 - R / d); thumb.y += dy * (1 - R / d); dx *= R / d; dy *= R / d; }
  const ax = Math.abs(dx), ay = Math.abs(dy), h = ax > R * .24 && ax > ay * .45, v = ay > R * .5 && ay > ax * .75; touchSet('left', h && dx < 0); touchSet('right', h && dx > 0); touchSet('up', v && dy < 0); touchSet('down', v && dy > 0);
  stick.style.left = thumb.x + 'px'; stick.style.top = thumb.y + 'px'; stick.firstChild.style.transform = `translate(${dx}px, ${dy}px)`;
}
function letAllGo() { if (thumb || t_held.size) { thumb = null; for (const s of t_held.values()) s.e.classList.remove('on'); t_held.clear(); rest(); clearInput(); } }
export function touchTick() { // once a frame
  const want = wantTouch(), on = want && !other && !In.pad; if (on !== was) { was = In.touch = on; root.classList.toggle('touch', want); if (on && !layer) build(); resetHud(); dispatchEvent(new Event('resize')); if (UI.open === 'pause' || UI.open === 'settings') UI.redraw(); } if (!layer) return;
  const show = on && G.mode === 'play' && !UI.open && !G.sim && !!G.P && !(G.P.dead && !G.co); if (layer.hidden === show) { layer.hidden = !show; if (show) placeTouch(); else letAllGo(); } if (!show) return;
  const n = G.near && !G.P.lock, k = [has('burst') || has('breath') || has('breaker'), has('shift'), !!n, !!G.co].join(); if (k === tShape) return; tShape = k; for (const s of spots) s.e.hidden = s.k === 'special' ? !(has('burst') || has('breath') || has('breaker')) : s.k === 'shift' ? !has('shift') : s.k === 'use' ? !n : s.k === 'emote' ? !G.co : false;
  for (const [id, s] of t_held) if (s.e.hidden) { set(s, false); t_held.delete(id); }
}
addEventListener('pointerdown', e => { if (e.pointerType === 'touch' || SET.touch === 2) other = false; }, true);
addEventListener('keydown', e => { if (In.touch && SET.touch !== 2 && e.code && e.code !== 'Unidentified' && !/INPUT|TEXTAREA/.test(e.target.tagName || '')) other = true; }, true); // a real keyboard on a tablet: put the buttons away until a finger comes back
for (const e of ['pointerup', 'touchend', 'click']) addEventListener(e, () => { if (In.touch) Snd.wake(); }, true); // phones only allow sound once a finger is lifted
addEventListener('orientationchange', () => { for (const ms of [120, 450]) setTimeout(() => dispatchEvent(new Event('resize')), ms); });
addEventListener('click', e => { // the first time a journey starts on a phone, fill the screen and lie down. In the Game Holder, the page around the game does this
  if (asked || !In.touch || !matchMedia('(pointer: coarse)').matches || window.parent !== window || !e.target.closest('[data-a=continue], [data-a=load], [data-a=start]')) return; asked = true; if (!root.requestFullscreen || document.fullscreenElement) return;
  Promise.resolve(root.requestFullscreen({ navigationUI: 'hide' })).then(() => screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape')).catch(() => { /* not on this phone */ });
});
