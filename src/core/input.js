// ---------- keyboard, mouse and gamepad, all turned into named actions ----------
import { SET } from './state.js';
export const KEYDEF = { left: 'KeyA', right: 'KeyD', up: 'KeyW', down: 'KeyS', jump: 'Space', dodge: 'ShiftLeft', attack: 'KeyJ', special: 'KeyK', mend: 'KeyQ', shift: 'KeyF', use: 'KeyE', map: 'Tab', inv: 'KeyI', journal: 'KeyL', wave: 'Digit1', cheer: 'Digit2', rest: 'Digit3', laugh: 'Digit4' };
export const KEYNAME = { left: 'Move left', right: 'Move right', up: 'Look / strike up', down: 'Down', jump: 'Jump', dodge: 'Tumble', attack: 'Attack (hold to charge)', special: 'Soul Burst', mend: 'Mend (hold)', shift: 'Soul Shift', use: 'Interact', map: 'Map', inv: 'Skeleton', journal: 'Journal', wave: 'Wave (emote)', cheer: 'Cheer (emote)', rest: 'Sit down (emote)', laugh: 'Laugh (emote)' };
const ALT = { left: 'ArrowLeft', right: 'ArrowRight', up: 'ArrowUp', down: 'ArrowDown', dodge: 'ShiftRight' }, PAD = { jump: [0], attack: [2], special: [3], dodge: [1, 7], mend: [6], shift: [4], use: [5], map: [8], pause: [9], up: [12], down: [13], left: [14], right: [15] };
const down = {}, pad = {}, mouse = {}; let hits = new Set(), held = new Set();
export const In = { bind: null, onKey: null, onPad: null, lastPad: 0, blocked: () => false };
export const keyOf = a => SET.keys[a] || KEYDEF[a];
export const keyLabel = a => keyOf(a).replace(/^Key|^Digit/, '').replace('Arrow', '').replace(/(Shift|Control|Alt)(Left|Right)/, '$1');
export const isDown = a => !In.blocked() && !!(down[keyOf(a)] || (ALT[a] && down[ALT[a]]) || pad[a] || mouse[a]);
export const wasHit = a => hits.has(a);
export const endTick = () => { hits.clear(); };
export const clearInput = () => { for (const o of [down, pad, mouse]) for (const k in o) o[k] = false; hits.clear(); };
export const actionsFor = code => Object.keys(KEYDEF).filter(a => keyOf(a) === code || (ALT[a] === code && !Object.values(SET.keys).includes(code)));
addEventListener('keydown', e => {
  if (In.bind) { e.preventDefault(); In.onKey(e, 'bind'); return; }
  if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '') && e.code !== 'Escape') return;
  if (['Tab', 'Space', 'ArrowUp', 'ArrowDown'].includes(e.code) && !(In.blocked() && e.code !== 'Tab')) e.preventDefault();
  if (!e.repeat) { if (In.onKey(e)) return; for (const a of actionsFor(e.code)) if (!In.blocked()) hits.add(a); } down[e.code] = true;
});
addEventListener('keyup', e => { down[e.code] = false; });
addEventListener('blur', () => { clearInput(); In.onBlur && In.onBlur(); });
addEventListener('mousedown', e => { if (e.target.closest('button,input,textarea,.panel,#screen:not([hidden]) *')) return; const a = e.button === 0 ? 'attack' : e.button === 2 ? 'special' : null; if (a && !In.blocked()) { mouse[a] = true; hits.add(a); } });
addEventListener('mouseup', e => { mouse[e.button === 0 ? 'attack' : 'special'] = false; });
addEventListener('contextmenu', e => e.preventDefault());
export function pollPad() {
  const g = [...(navigator.getGamepads ? navigator.getGamepads() : [])].find(Boolean); if (!g) return; const now = new Set();
  for (const a in PAD) if (PAD[a].some(i => g.buttons[i] && g.buttons[i].pressed)) now.add(a); const [x, y] = g.axes; if (x < -.4) now.add('left'); if (x > .4) now.add('right'); if (y < -.55) now.add('up'); if (y > .55) now.add('down');
  for (const a of now) if (!held.has(a)) { In.lastPad = performance.now(); if (!(In.onPad && In.onPad(a))) hits.add(a); } for (const a in PAD) pad[a] = now.has(a); held = now;
}
