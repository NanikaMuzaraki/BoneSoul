'use strict';
// ---------- keyboard and mouse ----------
const KEYDEF = { up: 'KeyW', down: 'KeyS', left: 'KeyA', right: 'KeyD', dash: 'Space', q: 'KeyQ', e: 'KeyE', r: 'KeyR', use: 'KeyF', inv: 'KeyI', map: 'KeyM', evolve: 'KeyV', quests: 'KeyJ' };
const KEYNAME = { up: 'Move up', down: 'Move down', left: 'Move left', right: 'Move right', dash: 'Dodge', q: 'Ability 1', e: 'Ability 2', r: 'Ultimate', use: 'Interact', inv: 'Inventory', map: 'Map', evolve: 'Evolution', quests: 'Quests' };
const In = { down: {}, hit: {}, mx: 0, my: 0, lmb: false, rmb: false, rhit: false, bind: null };
const keyOf = a => S.set.keys[a] || KEYDEF[a];
const keyLabel = a => keyOf(a).replace(/^Key|^Digit/, '').replace('Arrow', '').replace('ShiftLeft', 'Shift');
const held = a => !!In.down[keyOf(a)], hit = a => !!In.hit[keyOf(a)];
addEventListener('keydown', e => {
  if (In.bind) { e.preventDefault(); if (e.code !== 'Escape') { for (const a in KEYDEF) if (a !== In.bind && keyOf(a) === e.code) S.set.keys[a] = keyOf(In.bind); S.set.keys[In.bind] = e.code; store(); } In.bind = null; UI.refresh(); return; }
  if (/INPUT|TEXTAREA/.test(document.activeElement?.tagName || '') && e.code !== 'Escape') { if (e.code === 'Enter' && e.target.dataset.enter && !e.repeat) ACT[e.target.dataset.enter](); return; }
  if (['Space', 'Tab', 'ArrowUp', 'ArrowDown'].includes(e.code) && !UI.open) e.preventDefault();
  if (!e.repeat) { In.hit[e.code] = true; UI.key(e); } In.down[e.code] = true;
});
addEventListener('keyup', e => { In.down[e.code] = false; });
addEventListener('blur', () => { In.down = {}; In.lmb = In.rmb = false; if (G.mode === 'play' && !UI.open && !G.co && !window.__test) UI.show('pause'); });
addEventListener('mousemove', e => { In.mx = e.clientX; In.my = e.clientY; });
addEventListener('mousedown', e => { Snd.wake(); if (e.target.id !== 'game') return; if (e.button === 0) In.lmb = true; if (e.button === 2) { In.rmb = true; In.rhit = true; } });
addEventListener('mouseup', e => { if (e.button === 0) In.lmb = false; if (e.button === 2) In.rmb = false; });
addEventListener('contextmenu', e => e.preventDefault());
