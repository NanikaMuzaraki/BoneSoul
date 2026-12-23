// ---------- health, Soul Energy, shards, boss bar and prompts ----------
import { G, SET } from '../core/state.js';
import { mkCanvas, headSprite, blit } from '../core/paint.js';
import { In, keyLabel } from '../core/input.js';
import { Snd } from '../core/audio.js';
import { esc, clamp } from '../core/util.js';
import { FOES } from '../data/items.js';
import { MENDCOST } from '../player/player.js';
import { shardSprite } from '../world/propart.js';
import { Scene } from '../world/scene.js';
import { UI, hintText, padKb } from './ui.js';
import { icon } from './touch.js';
const el = id => document.getElementById(id); const last = {}; let lag = 1;
const put = (k, v, f) => { if (last[k] !== v) { last[k] = v; f(v); } };
let full = null, empty = null, t = 0;
// a button for the map in the top right corner, for the mouse. Touch screens have their own (ui/touch.js). It never takes the focus, or the jump key would press it again
let mapBtn = null; function mapButton() {
  mapBtn = document.createElement('button'); mapBtn.id = 'h-map'; mapBtn.type = 'button'; mapBtn.tabIndex = -1; mapBtn.addEventListener('mousedown', e => e.preventDefault());
  mapBtn.addEventListener('click', () => { if (G.mode !== 'play' || UI.open || G.P.dead && !G.co) return; Snd.play('ui'); UI.pause('map'); }); el('hud').append(mapBtn);
}
export function hud(dt) {
  if (G.mode !== 'play' || !G.save) return; if (G.co) G.co.hud(Scene.cx, Scene.cy); t += dt; const s = G.save.player, S = G.st;
  if (!full) { const mk = (r, eyes) => { const c = mkCanvas(20, 20); const h = headSprite(15, 14, r), g = c.getContext('2d'); g.drawImage(h, 10 - Math.round(h.width / 2), 10 - Math.round(h.height / 2) - 0); if (eyes) { g.fillStyle = '#5fe3d0'; for (const [x, y] of h.eyes) g.fillRect(x + 10 - Math.round(h.width / 2), y + 10 - Math.round(h.height / 2), 2, 2); } return c.toDataURL(); }; full = mk('bone', 1); empty = mk('shade', 0); const c = mkCanvas(9, 9); c.getContext('2d').drawImage(shardSprite(), 0, 0); el('h-shard').src = c.toDataURL(); }
  put('hp', s.health + '/' + S.hp, () => { el('h-hp').innerHTML = Array.from({ length: S.hp }, (_, i) => `<img class="px ${i < s.health ? '' : 'out'}" src="${i < s.health ? full : empty}" alt="">`).join(''); el('h-hp').setAttribute('aria-label', `Health ${s.health} of ${S.hp}`); el('h-hp').classList.toggle('low', s.health === 1); });
  put('soul', Math.round(s.soul) + '/' + S.soul, () => { el('h-soul').style.setProperty('--w', s.soul / S.soul * 100 + '%'); el('h-soul').style.setProperty('--n', S.soul / MENDCOST); el('h-soul').classList.toggle('rdy', s.soul >= MENDCOST); }); put('dry', G.P.dry > 0, v => el('h-soul').classList.toggle('dry', v)); put('sh', s.shards, v => el('h-sh').textContent = v);
  const rc = G.race ? Math.max(0, G.time - G.race.t0) : -1; put('race', rc < 0 ? '' : `${rc.toFixed(1)} / ${G.race.par} s`, v => { el('h-race').hidden = !v; el('h-race').textContent = v; el('h-race').classList.toggle('late', rc > (G.race ? G.race.par : 0)); });
  if (!mapBtn) mapButton(); put('mapoff', !SET.hud || !!In.touch, v => mapBtn.hidden = v); put('mapkey', padKb('map') || `<kbd>${esc(keyLabel('map'))}</kbd>`, v => { mapBtn.innerHTML = `${icon('map')}<span>Map</span>${v}`; });
  put('hide', !SET.hud, v => el('h-main').hidden = v); const b = G.boss; put('boss', !!b && b.st !== 'intro' && !b.dead, v => { el('h-boss').hidden = !v; lag = 1; }); if (b) { put('bossn', b.k, v => { document.querySelector('#h-boss p').textContent = FOES[v].n; }); const k = clamp(b.hp / b.max, 0, 1); lag += (k - lag) * Math.min(1, dt * 2); el('h-bar').style.setProperty('--w', k * 100 + '%'); el('h-bar').style.setProperty('--l', lag * 100 + '%'); }
  const n = !UI.open && G.near && !G.P.lock ? G.near : null, h = !UI.open && G.props.reduce((a, p) => p.k === 'hint' && p.show && (!a || Math.abs(p.x - G.P.x) < Math.abs(a.x - G.P.x)) ? p : a, null); const text = n ? `${padKb('use') || `<kbd>${esc(keyLabel('use'))}</kbd>`} ${esc(n.use)}` : h ? hintText(h.t) : ''; put('prompt', text, v => { el('h-prompt').hidden = !v; el('h-prompt').className = !n && h ? 'teach' : ''; if (v) el('h-prompt').innerHTML = v; });
}
export const resetHud = () => { for (const k in last) delete last[k]; };
