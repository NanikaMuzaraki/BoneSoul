'use strict';
// ---------- pixel-art painter: shaded volumes quantised to small colour ramps ----------
const mkCanvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const hexRGB = h => { h = h.slice(1); if (h.length === 3) h = h.replace(/./g, '$&$&'); const n = parseInt(h, 16); return [n >> 16, (n >> 8) & 255, n & 255]; };

// ramps run dark -> light
const RAMP = {
  bone: ['#5d5058', '#948378', '#cdbb9b', '#efe4c6', '#fffbea'],
  old: ['#4a4034', '#796850', '#a89470', '#cdb98f', '#e6d7b0'],
  iron: ['#272d3b', '#465064', '#718096', '#a5b4c4', '#dbe6ee'],
  rock: ['#33313c', '#565562', '#7f7d87', '#a7a5a6', '#cbc9c3'],
  curse: ['#271637', '#4b2a69', '#7a479f', '#ad78cc', '#dfb6ee'],
  dragon: ['#3f0f18', '#7c1f22', '#b83d2a', '#e8713a', '#ffbf69'],
  gold: ['#4e2f18', '#8f5a22', '#cc8f33', '#f0c457', '#fff0a8'],
  spirit: ['#174352', '#23707c', '#3fa9a6', '#83dccb', '#d9fff0'],
  shade: ['#12161c', '#1e2a30', '#314542', '#4d6a5d', '#7f9c84'],
  flesh: ['#26352b', '#42573b', '#667d4b', '#8fa25f', '#b9c481'],
  blood: ['#2e0d17', '#581723', '#8c2a30', '#bd4a41', '#e27f62'],
  wood: ['#2b1d1c', '#4a3229', '#6f4d37', '#96704b', '#bb9566'],
  robe: ['#1a1733', '#2b2654', '#443c7c', '#6759a3', '#9486c6'],
  frost: ['#1c3558', '#2f6190', '#5398c1', '#91cde2', '#e0f8ff'],
  leaf: ['#15211f', '#20342a', '#304c35', '#4a6a40', '#6f8c4f'],
  chitin: ['#1d1a2b', '#342d44', '#544a5f', '#807182', '#b3a3a8']
};
const INK = '#120f1a';

class Paint {
  constructor(w, h) { this.w = w; this.h = h; this.d = new Array(w * h).fill(null); }
  px(x, y, c) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c; return this; }
  get(x, y) { return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.d[y * this.w + x] : null; }
  rect(x, y, w, h, c) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.px(x + i, y + j, c); return this; }
  shade(l, ramp, x, y) { const n = ramp.length; return ramp[clamp(Math.floor(clamp((l + 0.5) / 1.42, 0, .999) * n + (((x + y) & 1) ? .13 : -.13)), 0, n - 1)]; }
  blob(cx, cy, rx, ry, ramp) {
    for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
      const u = (x + .5 - cx) / rx, v = (y + .5 - cy) / ry, r = u * u + v * v; if (r > 1) continue;
      this.px(x, y, this.shade(-u * .45 - v * .62 + Math.sqrt(1 - r) * .55, ramp, x, y));
    } return this;
  }
  cap(x1, y1, x2, y2, r, ramp, r2 = r) {
    const m = Math.max(r, r2) + 1, dx = x2 - x1, dy = y2 - y1, L = dx * dx + dy * dy || 1;
    for (let y = Math.floor(Math.min(y1, y2) - m); y <= Math.max(y1, y2) + m; y++) for (let x = Math.floor(Math.min(x1, x2) - m); x <= Math.max(x1, x2) + m; x++) {
      const X = x + .5, Y = y + .5, t = clamp(((X - x1) * dx + (Y - y1) * dy) / L, 0, 1), R = lerp(r, r2, t), u = (X - x1 - dx * t) / R, v = (Y - y1 - dy * t) / R, q = u * u + v * v; if (q > 1) continue;
      this.px(x, y, this.shade(-u * .45 - v * .62 + Math.sqrt(1 - q) * .55, ramp, x, y));
    } return this;
  }
  // a bone: shaft plus knobbed ends
  bone(x1, y1, x2, y2, r, ramp) { const a = Math.atan2(y2 - y1, x2 - x1) + Math.PI / 2, k = r * .8, cx = Math.cos(a) * k, cy = Math.sin(a) * k; this.cap(x1, y1, x2, y2, r * .75, ramp); for (const [x, y] of [[x1, y1], [x2, y2]]) { this.blob(x + cx, y + cy, r, r, ramp); this.blob(x - cx, y - cy, r, r, ramp); } return this; }
  line(x1, y1, x2, y2, c) { const n = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1), 1); for (let i = 0; i <= n; i++) this.px(x1 + (x2 - x1) * i / n, y1 + (y2 - y1) * i / n, c); return this; }
  poly(pts, f) { for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) { let ins = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [a, b] = pts[i], [c, d] = pts[j]; if ((b > y + .5) !== (d > y + .5) && x + .5 < (c - a) * (y + .5 - b) / (d - b) + a) ins = !ins; } if (ins) this.px(x, y, typeof f === 'function' ? f(x, y) : f); } return this; }
  outline(c = INK) { const o = this.d.slice(); for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) if (!this.d[y * this.w + x] && (this.get(x - 1, y) || this.get(x + 1, y) || this.get(x, y - 1) || this.get(x, y + 1))) o[y * this.w + x] = c; this.d = o; return this; }
  mirror() { for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w >> 1; x++) this.d[y * this.w + this.w - 1 - x] = this.d[y * this.w + x]; return this; }
  done(ax = this.w / 2, ay = this.h / 2) {
    const c = mkCanvas(this.w, this.h), g = c.getContext('2d'), im = g.createImageData(this.w, this.h);
    this.d.forEach((v, i) => { if (!v) return; const [r, gg, b] = hexRGB(v); im.data[i * 4] = r; im.data[i * 4 + 1] = gg; im.data[i * 4 + 2] = b; im.data[i * 4 + 3] = 255; });
    g.putImageData(im, 0, 0); c.ax = ax; c.ay = ay; return c;
  }
}
// draw a sprite by its anchor, snapped to whole pixels
const blit = (c, s, x, y) => c.drawImage(s, Math.round(x - s.ax), Math.round(y - s.ay));
function blitRot(c, s, x, y, a, sx = 1, sy = 1) { c.save(); c.translate(Math.round(x), Math.round(y)); c.rotate(a); c.scale(sx, sy); c.drawImage(s, -s.ax, -s.ay); c.restore(); }
// chunky limb drawn live, so joints can bend
function limb(c, x1, y1, x2, y2, r, ramp, ink = true) {
  const n = Math.max(1, Math.ceil(Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1)))), w = r * 2 | 0 || 1, o = w >> 1;
  if (ink) { c.fillStyle = INK; for (let i = 0; i <= n; i++) c.fillRect(Math.round(x1 + (x2 - x1) * i / n) - o - 1, Math.round(y1 + (y2 - y1) * i / n) - o - 1, w + 2, w + 2); }
  c.fillStyle = ramp[2]; for (let i = 0; i <= n; i++) c.fillRect(Math.round(x1 + (x2 - x1) * i / n) - o, Math.round(y1 + (y2 - y1) * i / n) - o, w, w);
  c.fillStyle = ramp[4]; for (let i = 0; i <= n; i++) c.fillRect(Math.round(x1 + (x2 - x1) * i / n) - o, Math.round(y1 + (y2 - y1) * i / n) - o, 1, 1);
}
// glow sprites for lights
const _glow = {};
function glow(col) { if (_glow[col]) return _glow[col]; const s = mkCanvas(128, 128), g = s.getContext('2d'), [r, gg, b] = hexRGB(col), a = g.createRadialGradient(64, 64, 0, 64, 64, 64); a.addColorStop(0, `rgba(${r},${gg},${b},1)`); a.addColorStop(.35, `rgba(${r},${gg},${b},.55)`); a.addColorStop(.7, `rgba(${r},${gg},${b},.16)`); a.addColorStop(1, `rgba(${r},${gg},${b},0)`); g.fillStyle = a; g.fillRect(0, 0, 128, 128); return _glow[col] = s; }
const drawGlow = (c, col, x, y, r, a = 1) => { c.globalAlpha = a; c.drawImage(glow(col), x - r, y - r, r * 2, r * 2); c.globalAlpha = 1; };

// 3x5 digits for damage numbers
const FONT = { '0': [7, 5, 5, 5, 7], '1': [2, 6, 2, 2, 7], '2': [7, 1, 7, 4, 7], '3': [7, 1, 3, 1, 7], '4': [5, 5, 7, 1, 1], '5': [7, 4, 7, 1, 7], '6': [7, 4, 7, 5, 7], '7': [7, 1, 1, 2, 2], '8': [7, 5, 7, 5, 7], '9': [7, 5, 7, 1, 7], '+': [0, 2, 7, 2, 0], '!': [2, 2, 2, 0, 2], '-': [0, 0, 7, 0, 0], A: [2, 5, 7, 5, 5], B: [6, 5, 6, 5, 6], C: [3, 4, 4, 4, 3], D: [6, 5, 5, 5, 6], E: [7, 4, 6, 4, 7], F: [7, 4, 6, 4, 4], G: [3, 4, 5, 5, 3], H: [5, 5, 7, 5, 5], I: [7, 2, 2, 2, 7], J: [1, 1, 1, 5, 2], K: [5, 5, 6, 5, 5], L: [4, 4, 4, 4, 7], M: [5, 7, 7, 5, 5], N: [6, 5, 5, 5, 5], O: [2, 5, 5, 5, 2], P: [6, 5, 6, 4, 4], Q: [2, 5, 5, 6, 3], R: [6, 5, 6, 5, 5], S: [3, 4, 2, 1, 6], T: [7, 2, 2, 2, 2], U: [5, 5, 5, 5, 7], V: [5, 5, 5, 5, 2], W: [5, 5, 7, 7, 5], X: [5, 5, 2, 5, 5], Y: [5, 5, 2, 2, 2], Z: [7, 1, 2, 4, 7], ' ': [0, 0, 0, 0, 0] };
function pixText(c, s, x, y, col, k = 1) {
  s = String(s).toUpperCase(); x = Math.round(x - (s.length * 4 - 1) * k / 2); y = Math.round(y);
  for (const pass of [0, 1]) { c.fillStyle = pass ? col : INK; for (let i = 0; i < s.length; i++) { const g = FONT[s[i]]; if (!g) continue; for (let r = 0; r < 5; r++) for (let b = 0; b < 3; b++) if (g[r] & (4 >> b)) { const X = x + (i * 4 + b) * k, Y = y + r * k; pass ? c.fillRect(X, Y, k, k) : c.fillRect(X - 1, Y - 1, k + 2, k + 2); } } }
}
