'use strict';
// ---------- LocalStorage saves: profile (permanent) + run checkpoint ----------
const SAVE_KEY = 'bonesoul.save', SAVE_V = 1;
const freshSave = () => ({ v: SAVE_V, marrow: 0, perms: {}, foes: {}, items: { boneClub: 1 }, forms: { baby: 1 }, achs: {}, memories: [], best: { time: 0, lvl: 0, floor: 0, kills: 0 }, total: { runs: 0, wins: 0, kills: 0 }, start: 'boneClub', seenIntro: false, run: null, set: { music: .5, sfx: .7, shake: 1, numbers: true, flashes: true, name: '', keys: {} } });
let S = freshSave(), saveWarning = '';
function migrate(d) { // merge onto defaults so older or damaged saves stay usable
  const f = freshSave(); if (!d || typeof d !== 'object' || Array.isArray(d)) throw new Error('not a save');
  const obj = (a, b) => { for (const k in b) { if (a[k] === null || a[k] === undefined) a[k] = b[k]; else if (typeof a[k] === typeof b[k] && Array.isArray(a[k]) === Array.isArray(b[k])) { if (typeof a[k] === 'object' && a[k] && Object.keys(a[k]).length && ['best', 'total', 'set'].includes(k)) obj(a[k], b[k] || {}); else a[k] = b[k]; } } return a; };
  obj(f, d); f.v = SAVE_V; f.marrow = Math.max(0, Math.floor(f.marrow) || 0);
  for (const k in f.items) if (!ITEMS[k]) delete f.items[k]; for (const k in f.perms) if (!PERMS[k]) delete f.perms[k]; else f.perms[k] = clamp(f.perms[k] | 0, 0, PERMS[k].max);
  f.items.boneClub = 1; f.forms.baby = 1; f.memories = f.memories.filter(i => MEMORIES[i]); if (!ITEMS[f.start] || !f.items[f.start]) f.start = 'boneClub';
  if (f.run && !(f.run.P && FORMS[f.run.P.form] && FLOORS[f.run.fi] && f.run.P.eq && f.run.P.bag)) f.run = null; return f;
}
function loadSave() { let raw = null; try { raw = localStorage.getItem(SAVE_KEY); if (raw) S = migrate(JSON.parse(raw)); } catch (e) { S = freshSave(); saveWarning = 'Your save could not be read. A backup was kept and a new save started.'; try { localStorage.setItem(SAVE_KEY + '.broken', raw); } catch (_) { } } }
function store() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); return true; } catch (e) { return false; } }
const exportSave = () => btoa(unescape(encodeURIComponent(JSON.stringify(S))));
function importSave(txt) { const d = migrate(JSON.parse(decodeURIComponent(escape(atob(txt.trim()))))); S = d; store(); }
function resetSave() { const set = S.set; S = freshSave(); S.set = set; store(); }
