import { clamp, lerp } from './util.js';
// ---------- pixel-art painter: shaded volumes quantised to small colour ramps ----------
// Pictures are painted once and kept in graphics memory. A browser can throw that memory away (the graphics driver restarts, the computer
// sleeps, Opera GX's limiters), which leaves them all blank. When that happens everything kept is forgotten, so it is painted again
let _lostT = 0; const _artLost = [];
export const whenArtLost = f => { _artLost.push(f); };
export const artLost = () => { clearTimeout(_lostT); _lostT = setTimeout(() => { for (const o of [_glow, _spr]) for (const k in o) delete o[k]; for (const f of _artLost) f(); }, 120); };
export const watchArt = c => { c.addEventListener('contextlost', artLost); c.addEventListener('contextrestored', artLost); return c; };
export const mkCanvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return watchArt(c); };
export const hexRGB = h => { h = h.slice(1); if (h.length === 3) h = h.replace(/./g, '$&$&'); const n = parseInt(h, 16); return [n >> 16, (n >> 8) & 255, n & 255]; };

// ramps run dark -> light
export const RAMP = {
  bone: ['#5d5058', '#948378', '#cdbb9b', '#efe4c6', '#fffbea'],
  old: ['#4a4034', '#796850', '#a89470', '#cdb98f', '#e6d7b0'],
  iron: ['#272d3b', '#465064', '#718096', '#a5b4c4', '#dbe6ee'],
  rock: ['#33313c', '#565562', '#7f7d87', '#a7a5a6', '#cbc9c3'],
  curse: ['#271637', '#4b2a69', '#7a479f', '#ad78cc', '#dfb6ee'],
  dragon: ['#3f0f18', '#7c1f22', '#b83d2a', '#e8713a', '#ffbf69'],
  gold: ['#4e2f18', '#8f5a22', '#cc8f33', '#f0c457', '#fff0a8'],
  spirit: ['#174352', '#23707c', '#3fa9a6', '#83dccb', '#d9fff0'],
  shade: ['#12161c', '#1e2a30', '#314542', '#4d6a5d', '#7f9c84'],
  soot: ['#15131a', '#25222b', '#393541', '#565162', '#827d92'],
  flesh: ['#26352b', '#42573b', '#667d4b', '#8fa25f', '#b9c481'],
  blood: ['#2e0d17', '#581723', '#8c2a30', '#bd4a41', '#e27f62'],
  wood: ['#2b1d1c', '#4a3229', '#6f4d37', '#96704b', '#bb9566'],
  robe: ['#1a1733', '#2b2654', '#443c7c', '#6759a3', '#9486c6'],
  frost: ['#1c3558', '#2f6190', '#5398c1', '#91cde2', '#e0f8ff'],
  leaf: ['#15211f', '#20342a', '#304c35', '#4a6a40', '#6f8c4f'],
  chitin: ['#1d1a2b', '#342d44', '#544a5f', '#807182', '#b3a3a8']
};
export const INK = '#120f1a';

export class Paint {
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
export const blit = (c, s, x, y) => c.drawImage(s, Math.round(x - s.ax), Math.round(y - s.ay));
export function blitRot(c, s, x, y, a, sx = 1, sy = 1) { c.save(); c.translate(Math.round(x), Math.round(y)); c.rotate(a); c.scale(sx, sy); c.drawImage(s, -s.ax, -s.ay); c.restore(); }
// chunky limb drawn live, so joints can bend
export function limb(c, x1, y1, x2, y2, r, ramp, ink = true) {
  const n = Math.max(1, Math.ceil(Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1)))), w = r * 2 | 0 || 1, o = w >> 1;
  if (ink) { c.fillStyle = INK; for (let i = 0; i <= n; i++) c.fillRect(Math.round(x1 + (x2 - x1) * i / n) - o - 1, Math.round(y1 + (y2 - y1) * i / n) - o - 1, w + 2, w + 2); }
  c.fillStyle = ramp[2]; for (let i = 0; i <= n; i++) c.fillRect(Math.round(x1 + (x2 - x1) * i / n) - o, Math.round(y1 + (y2 - y1) * i / n) - o, w, w);
  c.fillStyle = ramp[4]; for (let i = 0; i <= n; i++) c.fillRect(Math.round(x1 + (x2 - x1) * i / n) - o, Math.round(y1 + (y2 - y1) * i / n) - o, 1, 1);
}
// glow sprites for lights
export const _glow = {};
export function glow(col) { if (_glow[col]) return _glow[col]; const s = mkCanvas(128, 128), g = s.getContext('2d'), [r, gg, b] = hexRGB(col), a = g.createRadialGradient(64, 64, 0, 64, 64, 64); a.addColorStop(0, `rgba(${r},${gg},${b},1)`); a.addColorStop(.35, `rgba(${r},${gg},${b},.55)`); a.addColorStop(.7, `rgba(${r},${gg},${b},.16)`); a.addColorStop(1, `rgba(${r},${gg},${b},0)`); g.fillStyle = a; g.fillRect(0, 0, 128, 128); return _glow[col] = s; }
export const drawGlow = (c, col, x, y, r, a = 1) => { c.globalAlpha = a; c.drawImage(glow(col), x - r, y - r, r * 2, r * 2); c.globalAlpha = 1; };


// ---------- skulls and cloth ----------
export const _spr = {};
export const memo = (k, f) => _spr[k] || (_spr[k] = f());

// style: scar band rune horn dragon | dress: helm greathelm hood crown horns lich
export function headSprite(w, h, rampName, style = '', dress = '', back = false, dressRamp = 'robe') {
  return memo(['head', w, h, rampName, style, dress, back, dressRamp].join(), () => {
    const M = 11, p = new Paint(w + M * 2, h + M * 2), R = RAMP[rampName], D = RAMP[dressRamp], cx = M + w / 2, top = M, ey = top + h * .55;
    if (dress === 'horns' || style === 'horn') for (const s of [-1, 1]) { const H = style === 'horn' ? RAMP.curse : RAMP.old; p.cap(cx + s * w * .36, top + 4, cx + s * w * .62, top - 1, 2, H, 1.6); p.cap(cx + s * w * .62, top - 1, cx + s * w * .6, top - 6, 1.5, H, .7); }
    if (style === 'dragon') { for (const s of [-1, 1]) p.cap(cx + s * w * .3, top + 3, cx + s * w * .55 - 2, top - 6, 1.8, R, .7); }
    if (dress === 'hood' || dress === 'lich') { p.blob(cx - 1, top + h * .5, w / 2 + 3, h * .56 + 3, D); p.cap(cx - w * .25, top + 1, cx - w * .62, top + 4, 3, D, 1); }
    // cranium and cheeks
    p.blob(cx, top + h * .43, w / 2, h * .45, R);
    p.blob(cx + (back ? 0 : 1), top + h * .7, w * .36, h * .27, R);
    let eyes = [];
    if (!back) {
      const r = Math.max(1.9, w * .15);
      for (const [ox, k] of [[-w * .17, 1], [w * .24, .92]]) { const x = cx + ox, y = ey; p.blob(x, y, r * k + .3, r * 1.12, [INK]); eyes.push([Math.round(x - .5), Math.round(y - .5)]); }
      p.px(cx + w * .05, top + h * .76, R[0]); p.px(cx + w * .05 + 1, top + h * .76, R[0]); p.px(cx + w * .05, top + h * .76 - 1, R[1]);
      const ty = Math.round(top + h * .9); for (let i = -Math.round(w * .24); i <= w * .28; i++) p.px(cx + i, ty, i & 1 ? INK : R[4]);
      if (style === 'scar') { p.line(cx + w * .3, top + 1, cx + w * .1, top + h * .32, R[0]); p.px(cx + w * .24, top + h * .24, R[0]); }
      if (style === 'rune') { p.line(cx + 1, top + 2, cx + 1, top + 5, '#fff7d0'); p.px(cx, top + 3, '#fff7d0'); p.px(cx + 2, top + 3, '#fff7d0'); }
    } else { p.line(cx - 2, top + h * .3, cx + 1, top + h * .45, R[1]); p.line(cx + 1, top + h * .45, cx - 1, top + h * .6, R[1]); }
    if (style === 'band') { for (let i = 0; i < p.w; i++) for (let j = Math.round(top + h * .2); j < top + h * .2 + 2; j++) if (p.get(i, j)) p.px(i, j, (i & 3) ? RAMP.gold[2] : RAMP.gold[4]); }
    if (dress === 'helm' || dress === 'greathelm') {
      const H = dress === 'greathelm' ? RAMP.gold : RAMP.iron, lim = top + h * .36;
      for (let y = 0; y < lim; y++) for (let x = 0; x < p.w; x++) if (p.get(x, y)) { const u = (x + .5 - cx) / (w / 2), v = (y - top) / (h * .5); p.px(x, y, p.shade(-u * .5 - v * .4 + .3, H, x, y)); }
      for (let x = Math.round(cx - w / 2); x < cx + w / 2; x++) p.px(x, lim, H[1]);
      if (!back) p.rect(cx + w * .03, lim, 2, h * .26, H[3]);
      p.rect(cx - w / 2, lim, 2, h * .32, H[2]);
      const F = dress === 'greathelm' ? RAMP.spirit : RAMP.blood; p.cap(cx + 1, top - 1, cx - w * .3, top - 4, 1.8, F); p.cap(cx - w * .3, top - 4, cx - w * .7, top + 2, 2, F, 1);
    }
    if (dress === 'hood' || dress === 'lich') { // rim over the brow
      for (let i = -w / 2 - 1; i <= w / 2 + 1; i++) { const y = top + h * .3 - Math.sqrt(Math.max(0, 1 - (i / (w / 2 + 2)) ** 2)) * h * .42; p.px(cx + i, y, D[3]); p.px(cx + i, y + 1, D[2]); p.px(cx + i, y + 2, D[1]); }
      if (back) p.blob(cx - 1, top + h * .5, w / 2 + 2, h * .52 + 2, D);
    }
    if (dress === 'crown' || dress === 'lich') { const y = top + 1, G = RAMP.gold; for (let i = -Math.round(w * .34); i <= w * .34; i++) { p.px(cx + i, y, G[2]); p.px(cx + i, y - 1, G[3]); p.px(cx + i, y + 1, G[1]); if ((i + 40) % 4 < 2) { p.px(cx + i, y - 2, G[3]); p.px(cx + i, y - 3, G[4]); if (Math.abs(i) < 3) p.px(cx + i, y - 4, G[4]); } } }
    p.outline(); const s = p.done(cx, top + h * .92); s.eyes = eyes; s.top = top; return s;
  });
}
export const cloth = (c, x, y0, y1, w0, w1, R, t, sway, rag = 2) => { // hanging cloth, drawn row by row
  const n = y1 - y0; for (let pass = 0; pass < 2; pass++) for (let i = 0; i <= n; i++) { const k = i / n, w = lerp(w0, w1, k), ox = x + Math.sin(t * 4 + k * 2.2) * sway * k - sway * k * .6; const l = Math.round(ox - w / 2), W = Math.round(w), y = Math.round(y0 + i); if (!pass) { c.fillStyle = INK; c.fillRect(l - 1, y, W + 2, i === n ? 1 : 2); } else { c.fillStyle = R[1]; c.fillRect(l, y, W, 1); c.fillStyle = R[2]; c.fillRect(l, y, Math.ceil(W * .4), 1); c.fillStyle = R[3]; c.fillRect(l, y, 1, 1); if (i > n - rag) { c.fillStyle = INK; for (let q = l + 1; q < l + W; q += 4) c.fillRect(q, y, 2, 1); } } }
};
// ---------- soul essence: every living-dead thing has bones for a frame, and a faint body of soul around them ----------
// soulHalo paints a soft glow in the shape of a figure that is already drawn into an offscreen canvas (src), behind where it will be blitted.
// Rings of the figure's own silhouette, tinted and faint, so the glow follows every pose. Drawing only.
const SOUL_GLOW = false; // the glow round every figure in the world. Switched off: it was too much
const HALO = { t: null }, RING8 = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]];
export function soulHalo(c, src, x, y, w, h, col, a) {
  if (!SOUL_GLOW || !(a > 0) || !col) return; let o = HALO.t; if (!o || o.width < w || o.height < h) o = HALO.t = mkCanvas(Math.max(w, 160), Math.max(h, 160));
  const g = o.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.clearRect(0, 0, w, h); g.drawImage(src, 0, 0, w, h, 0, 0, w, h); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'source-over';
  const A = c.globalAlpha; for (const [r, k] of [[3, .22], [2, .45], [1, .8]]) { c.globalAlpha = A * a * k; for (const [dx, dy] of RING8) c.drawImage(o, 0, 0, w, h, x + dx * r, y + dy * r, w, h); } c.globalAlpha = A;
}
// soulFigure draws a figure with its soul around it: draw(g) paints it in world coordinates. The figure itself is still drawn straight onto c (nothing is clipped); only the glow comes from the copy.
const FIG = { c: null };
export function soulFigure(c, x0, y0, w, h, col, a, draw) {
  if (SOUL_GLOW && a > 0 && col) { let o = FIG.c; if (!o || o.width < w || o.height < h) o = FIG.c = mkCanvas(Math.max(w, 128), Math.max(h, 128)); const g = o.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, w, h); g.save(); g.translate(-x0, -y0); draw(g); g.restore(); soulHalo(c, o, x0, y0, w, h, col, a); }
  return draw(c);
}
