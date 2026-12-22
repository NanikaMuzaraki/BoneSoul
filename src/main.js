// ---------- start-up and the loop: fixed 60 updates a second, drawing as often as the screen allows ----------
import { G, SET, VW, VH, TICK } from './core/state.js';
import { pollPad, endTick } from './core/input.js';
import { Snd } from './core/audio.js';
import { clamp } from './core/util.js';
import { loadSettings, store } from './systems/save.js';
import { tick } from './world/world.js';
import { initScene, render, drawBack, drawFog, veil, Scene, viewSize } from './world/scene.js';
import { drawBones, PLAIN, restPose } from './player/art.js';
import { drawGlow, blit, RAMP, INK } from './core/paint.js';
import { UI, wireUI, bootParty } from './ui/ui.js';
import { hud } from './ui/hud.js';
import { paintMenu } from './ui/title.js';
const stage = document.getElementById('stage'), cv = document.getElementById('game');
function fit() { const w = innerWidth, h = innerHeight; const full = G.mode === 'menu'; let k = Math[full ? 'max' : 'min'](w / VW, h / VH); if (SET.scale === 2 && !full) k = Math.max(1, Math.floor(k * devicePixelRatio) / devicePixelRatio); const W = Math.round(VW * k), H = Math.round(VH * k); stage.style.width = W + 'px'; stage.style.height = H + 'px'; stage.style.setProperty('--u', k / 3 + 'px'); document.documentElement.style.setProperty('--u', clamp(k / 3, .5, 2.2) + 'px'); }
let lastT = 0, acc = 0, fitted = '';
export function frame(now) {
  requestAnimationFrame(frame); if (fitted !== G.mode) { fitted = G.mode; fit(); } const dt = Math.min(.1, (now - lastT) / 1000 || 0); lastT = now; pollPad(); Snd.tick(); UI.tick(dt);
  if (G.mode === 'play' && !G.sim) { if (!UI.open || G.co) { acc += dt; let n = 0; while (acc >= TICK && n++ < 6) { tick(TICK); endTick(); acc -= TICK; if (G.mode !== 'play') return; if (UI.open && !G.co) { acc = 0; break; } } if (n > 6) acc = 0; } render(UI.open && !G.co ? 1 : acc / TICK, dt); hud(dt); } else if (!G.sim) { endTick(); G.vw = VW; G.vh = VH; G.zoom = 1; viewSize(VW, VH); paintMenu(Scene.c, dt); }
}
addEventListener('resize', fit); document.addEventListener('visibilitychange', () => { if (document.hidden) { if (G.mode === 'play' && G.save) { store(); if (!G.co && !UI.open && !G.P.dead) UI.pause('pause'); } if (Snd.ctx) Snd.ctx.suspend(); } else if (Snd.ctx) Snd.ctx.resume(); });
addEventListener('pagehide', () => { if (G.mode === 'play') store(); }); addEventListener('pointerdown', () => Snd.wake());
loadSettings(); fit(); initScene(cv); wireUI(); UI.menu(); bootParty(); requestAnimationFrame(frame);
