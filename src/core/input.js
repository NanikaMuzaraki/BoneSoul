// ---------- keyboard, mouse and gamepad, all turned into named actions ----------
import { SET, G } from './state.js';
export const KEYDEF = { left: 'KeyA', right: 'KeyD', up: 'KeyW', down: 'KeyS', jump: 'Space', dodge: 'ShiftLeft', attack: 'KeyJ', special: 'KeyK', mend: 'KeyQ', shift: 'KeyF', use: 'KeyE', map: 'KeyM', inv: 'KeyI', journal: 'KeyL', wave: 'Digit1', cheer: 'Digit2', rest: 'Digit3', laugh: 'Digit4' };
export const KEYNAME = { left: 'Move left', right: 'Move right', up: 'Look / strike up', down: 'Down', jump: 'Jump', dodge: 'Tumble', attack: 'Attack (hold to charge)', special: 'Soul Burst', mend: 'Mend (hold)', shift: 'Soul Shift', use: 'Interact', map: 'Map', inv: 'Skeleton', journal: 'Journal', wave: 'Wave (emote)', cheer: 'Cheer (emote)', rest: 'Sit down (emote)', laugh: 'Laugh (emote)' };
const ALT = { left: 'ArrowLeft', right: 'ArrowRight', up: 'ArrowUp', down: 'ArrowDown', dodge: 'ShiftRight' };
const down = {}, pad = {}, mouse = {}, finger = {}; let hits = new Set(), held = new Set(), again = 0, shook = 0, life = 0;
export const In = { bind: null, bindPad: null, onKey: null, onPad: null, padMenu: null, padStick: null, onPadUse: null, onPadGone: null, pad: false, touch: false, kind: 'x', blocked: () => false }; // pad: a controller was the last thing touched, so prompts show its buttons. touch: the same for the buttons on the screen (ui/touch.js)
const TOUCHNAME = { left: '◀', right: '▶', up: '▲', down: '▼', jump: 'Jump', dodge: 'Tumble', attack: 'Attack', special: 'Burst', mend: 'Mend', shift: 'Shift', use: 'Use', map: 'Map', inv: 'Menu', journal: 'Menu' };
export const touchSet = (a, on) => { if (on && !finger[a]) hits.add(a); finger[a] = on; };
// ---- controller: button numbers of the standard layout. The first four are bottom, right, left, top ----
export const PADDEF = { jump: [0], dodge: [1, 7], attack: [2], special: [3], shift: [4], use: [5], mend: [6], map: [8], inv: [10], journal: [11] };
export const PADFIX = { pause: 9, up: 12, down: 13, left: 14, right: 15 };
const PADNAME = { x: ['A', 'B', 'X', 'Y', 'LB', 'RB', 'LT', 'RT', 'View', 'Menu', 'LS', 'RS'], p: ['✕', '○', '□', '△', 'L1', 'R1', 'L2', 'R2', 'Share', 'Options', 'L3', 'R3'], n: ['B', 'A', 'Y', 'X', 'L', 'R', 'ZL', 'ZR', '−', '+', 'LS', 'RS'] };
export const padOf = a => a in PADFIX ? [PADFIX[a]] : Number.isInteger(SET.pad[a]) ? [SET.pad[a]] : (PADDEF[a] || []).filter(i => !Object.values(SET.pad).includes(i));
export const btnName = i => i >= 12 && i <= 15 ? '▲▼◀▶'[i - 12] : PADNAME[In.kind][i] || 'Button ' + (i + 1);
export const padLabel = a => padOf(a).map(btnName).join(' / ') || 'None';
export const keyOf = a => SET.keys[a] || (a === 'map' && Object.values(SET.keys).includes('KeyM') ? 'Tab' : KEYDEF[a]); // the map was on Tab before; it stays there for a player who already gave M to something else
export const isKey = (a, code) => keyOf(a) === code || a === 'map' && code === 'Tab' && !Object.keys(KEYDEF).some(k => keyOf(k) === 'Tab'); // and Tab still opens the map as long as nothing else uses it
export const keyName = a => keyOf(a).replace(/^Key|^Digit/, '').replace('Arrow', '').replace(/(Shift|Control|Alt)(Left|Right)/, '$1');
export const keyLabel = a => In.pad && padOf(a).length ? btnName(padOf(a)[0]) : In.touch && TOUCHNAME[a] || keyName(a);
export const isDown = a => !In.blocked() && !!(down[keyOf(a)] || (ALT[a] && down[ALT[a]]) || pad[a] || mouse[a] || finger[a]);
export const wasHit = a => hits.has(a);
export const endTick = () => { hits.clear(); };
export const clearInput = () => { for (const o of [down, pad, mouse, finger]) for (const k in o) o[k] = false; hits.clear(); };
export const actionsFor = code => Object.keys(KEYDEF).filter(a => keyOf(a) === code || (ALT[a] === code && !Object.values(SET.keys).includes(code)));
addEventListener('keydown', e => {
  In.pad = false; In.bindPad = null;
  if (In.bind) { e.preventDefault(); In.onKey(e, 'bind'); return; }
  if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '') && e.code !== 'Escape') return;
  if (['Tab', 'Space', 'ArrowUp', 'ArrowDown'].includes(e.code) && !(In.blocked() && e.code !== 'Tab')) e.preventDefault();
  if (!e.repeat) { if (In.onKey(e)) return; for (const a of actionsFor(e.code)) if (!In.blocked()) hits.add(a); } down[e.code] = true;
});
addEventListener('keyup', e => { down[e.code] = false; });
addEventListener('blur', () => { clearInput(); In.onBlur && In.onBlur(); });
addEventListener('mousedown', e => { In.pad = false; In.bindPad = null; if (In.touch || e.target.closest('button,input,textarea,.panel,#screen:not([hidden]) *')) return; const a = e.button === 0 ? 'attack' : e.button === 2 ? 'special' : null; if (a && !In.blocked()) { mouse[a] = true; hits.add(a); } });
addEventListener('mouseup', e => { mouse[e.button === 0 ? 'attack' : 'special'] = false; });
addEventListener('contextmenu', e => e.preventDefault());
const kindOf = id => /054c|sony|playstation|dualshock|dualsense/i.test(id) ? 'p' : /057e|nintendo|joy-con|switch/i.test(id) ? 'n' : 'x';
const press = (b, i) => !!b && (i === 6 || i === 7 ? b.value > .35 || b.pressed : b.pressed);
let mine = -1; // the controller in use: whichever was touched last
export function rumble(k, ms) { if (!In.pad || !SET.rumble) return; const g = navigator.getGamepads()[mine], v = g && g.vibrationActuator; if (v && v.playEffect) try { Promise.resolve(v.playEffect('dual-rumble', { duration: ms, strongMagnitude: Math.min(1, k * SET.rumble), weakMagnitude: Math.min(1, k * .7 * SET.rumble) })).catch(() => { }); } catch (e) { /* this one cannot shake */ } }
function letGo() { for (const a in pad) pad[a] = false; held = new Set(); }
export function pollPad() {
  const all = navigator.getGamepads ? [...navigator.getGamepads()].filter(q => q && q.connected) : []; if (!all.length || document.hidden || (window.parent === window && !document.hasFocus())) { if (held.size) letGo(); return; } // a second window must not react as well
  const read = g => { const n = new Set(); for (let i = 0; i < Math.min(18, g.buttons.length); i++) if (press(g.buttons[i], i)) n.add(i); const [x = 0, y = 0] = g.axes; if (Math.abs(x) > .38 && Math.abs(x) > Math.abs(y) * .5) n.add(x < 0 ? 14 : 15); if (Math.abs(y) > .55) n.add(y < 0 ? 12 : 13); return n; };
  let g = all.find(q => q.index === mine), now = g ? read(g) : new Set(); if (!now.size) for (const q of all) { const n = read(q); if (n.size && q !== g) { g = q; now = n; letGo(); break; } } if (!g) return; mine = g.index;
  const t = performance.now(), menu = In.blocked(), rx = g.axes[2] || 0, ry = g.axes[3] || 0, far = Math.max(Math.abs(rx), Math.abs(ry)); const kind = kindOf(g.id);
  if (far > .75 && !menu) now.add(Math.abs(ry) > Math.abs(rx) ? ry < 0 ? 'wave' : 'rest' : rx > 0 ? 'cheer' : 'laugh'); // the right stick: emotes, or scrolling in a menu
  const fresh = [...now].filter(i => !held.has(i)); held = now; if (fresh.length || menu && far > .3) { const first = !In.pad || In.kind !== kind; In.pad = true; In.kind = kind; if (first && In.onPadUse) In.onPadUse(); }
  if (In.bindPad) { const i = fresh.find(i => typeof i === 'number' && i < 12 && i !== 9); if (fresh.length) In.onPad(i ?? 9, 'bind'); for (const a in pad) pad[a] = false; return; }
  if (menu) {
    for (const i of fresh) { if (!In.blocked()) break; if (i >= 12) again = t + 380; In.padMenu(i); }
    const dir = [12, 13, 14, 15].find(i => now.has(i)); if (dir && !fresh.length && t > again) { again = t + 95; In.padMenu(dir); } if (far > .3 && In.blocked()) In.padStick(rx, ry); for (const a in pad) pad[a] = false; return;
  }
  for (const i of fresh) { if (typeof i !== 'number') { hits.add(i); continue; } if (In.onPad(i)) continue; for (const a of [...Object.keys(PADDEF), 'up', 'down', 'left', 'right']) if (padOf(a).includes(i)) hits.add(a); }
  for (const a of [...Object.keys(PADDEF), 'up', 'down', 'left', 'right']) pad[a] = padOf(a).some(i => now.has(i));
  if (G.shake > shook + .5) rumble(Math.min(.8, G.shake / 9), 90 + G.shake * 14); shook = G.shake; const hp = G.save ? G.save.player.health : 0; if (hp < life) rumble(1, 220); life = hp;
}
addEventListener('gamepaddisconnected', e => { if (e.gamepad.index !== mine) return; letGo(); mine = -1; if (In.pad) { In.pad = false; if (In.onPadGone) In.onPadGone(); } });
