'use strict';
// ---------- boot ----------
let last = 0, clock = 0;
function step(dt) { G.rdt = dt; clock += dt; Snd.tick(); if (G.mode === 'play') { if (G.co) Coop.frame(); else update(dt); if (G.mode === 'play') { render(); UI.hud(); } } else renderMenu(clock); UI.tick(clock); In.hit = {}; In.rhit = false; }
function frame(now) { const dt = Math.min(.04, (now - last) / 1000 || .016); last = now; if (!window.__test) step(dt); requestAnimationFrame(frame); }
function boot() {
  cv = document.getElementById('game'); cx = cv.getContext('2d'); buf = mkCanvas(8, 8); bx = buf.getContext('2d'); lit = mkCanvas(8, 8); lx = lit.getContext('2d'); loadSave(); resize(); addEventListener('resize', () => { resize(); });
  const cur = (() => { const p = new Paint(15, 15); for (const [x, y, w, h] of [[7, 1, 1, 4], [7, 10, 1, 4], [1, 7, 4, 1], [10, 7, 4, 1], [7, 7, 1, 1]]) p.rect(x, y, w, h, '#fffbea'); const s = p.outline().done(), c = mkCanvas(30, 30), g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(s, 0, 0, 30, 30); return c.toDataURL(); })(); cv.style.cursor = `url(${cur}) 15 15, crosshair`;
  UI.init(); Snd.music('menu'); UI.show('menu'); Coop.boot(); if (saveWarning) UI.toast(saveWarning, '#ff9d6b'); requestAnimationFrame(frame);
}
boot();
