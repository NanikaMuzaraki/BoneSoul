'use strict';
// ---------- sprite factory (everything is painted in code, nothing is loaded) ----------
const _spr = {};
const memo = (k, f) => _spr[k] || (_spr[k] = f());

// style: scar band rune horn dragon | dress: helm greathelm hood crown horns lich
function headSprite(w, h, rampName, style = '', dress = '', back = false, dressRamp = 'robe') {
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
const jawSprite = (w, rampName) => memo('jaw' + w + rampName, () => { const p = new Paint(w + 4, 7), R = RAMP[rampName]; const k = Math.round(w * .5); p.rect(2 + (w - k) / 2, 2, k, 2, R[2]); for (let i = 0; i < k; i++) if (i & 1) p.px(2 + (w - k) / 2 + i, 1, R[4]); p.rect(3 + (w - k) / 2, 4, k - 2, 1, R[1]); return p.outline().done(p.w / 2 - 1, 1); });

function torsoSprite(w, h, rampName, style = 'plain') {
  return memo(['torso', w, h, rampName, style].join(), () => {
    const M = 6, p = new Paint(w + M * 2, h + M * 2), R = RAMP[rampName], cx = M + w / 2, top = M;
    if (style === 'spike') for (const s of [-1, 1]) for (const k of [.15, .45]) p.cap(cx + s * w * .4, top + h * k, cx + s * (w * .5 + 3), top + h * k - 3, 1.2, R, .5);
    p.cap(cx, top + h * .6, cx, top + h - 1, 1.3, R);            // spine
    p.blob(cx, top + h - 1.5, w * .33, 2.2, R);                  // pelvis
    const rh = h * .8; p.blob(cx, top + rh / 2, w / 2, rh / 2 + .4, R);
    if (style === 'plate' || style === 'armor') {
      p.line(cx, top + 1, cx, top + rh - 1, R[1]); p.line(cx - w * .36, top + rh * .5, cx + w * .36, top + rh * .5, R[1]);
      p.px(cx - w * .3, top + 2, R[4]); p.px(cx + w * .3, top + 2, R[4]); p.blob(cx, top + rh * .5, 2, 2, [INK]);
    } else {
      for (let y = 2; y < rh; y += 3) for (let x = 0; x < p.w; x++) if (p.get(x, Math.round(top + y)) && Math.abs(x - cx + .5) < w * .44) p.px(x, top + y, y < rh - 1 ? INK : R[0]);
      p.blob(cx, top + rh * .5, Math.max(1.7, w * .15), rh * .36, [INK]);
    }
    if (style === 'band') for (const k of [0, rh - 2]) for (let x = 0; x < p.w; x++) if (p.get(x, Math.round(top + k + 1))) p.px(x, top + k + 1, RAMP.gold[2 + (x & 1)]);
    p.outline(); const s = p.done(cx, top + h); s.fy = -h + rh * .5; return s;
  });
}
const WEAPON_PAINT = {
  boneClub: p => p.bone(5, 9, 21, 9, 2.2, RAMP.bone), boneDagger: p => { p.poly([[10, 7], [19, 9], [10, 11.5]], (x, y) => RAMP.bone[y < 9 ? 4 : 2]); p.rect(8, 6, 2, 7, RAMP.iron[2]); p.cap(4, 9.5, 8, 9.5, 1.2, RAMP.wood); },
  boneSword: p => { p.poly([[10, 7], [26, 7], [30, 9.5], [26, 12], [10, 12]], (x, y) => RAMP.bone[y < 9 ? 4 : y < 10 ? 2 : 3]); p.rect(8, 4, 2, 11, RAMP.gold[2]); p.cap(3, 9.5, 8, 9.5, 1.3, RAMP.wood); p.blob(3, 9.5, 2, 2, RAMP.gold); },
  boneSpear: p => { p.cap(2, 9.5, 36, 9.5, 1, RAMP.wood); p.poly([[34, 6], [45, 9.5], [34, 13]], (x, y) => RAMP.bone[y < 9 ? 4 : 2]); p.rect(32, 7, 2, 5, RAMP.blood[2]); },
  boneAxe: p => { p.cap(3, 11, 25, 11, 1.3, RAMP.wood); p.poly([[17, 9], [15, 1], [22, -1], [28, 3], [26, 10]], (x, y) => RAMP.iron[y < 2 ? 4 : y < 5 ? 3 : 2]); p.poly([[18, 13], [17, 18], [24, 18], [25, 13]], () => RAMP.iron[1]); p.bone(3, 11, 6, 11, 1.4, RAMP.bone); },
  skullStaff: p => { p.cap(2, 9.5, 24, 9.5, 1.1, RAMP.wood); p.blob(28, 9, 4.5, 4.5, RAMP.bone); p.rect(28, 6, 2, 2, INK); p.rect(28, 10, 2, 2, INK); p.rect(32, 7, 1, 5, RAMP.bone[1]); p.px(28, 6, '#83dccb'); p.px(28, 10, '#83dccb'); },
  soulBow: p => { for (let a = -1.25; a <= 1.25; a += .04) { const x = 6 + Math.cos(a) * 8, y = 14 + Math.sin(a) * 13; p.px(x, y, RAMP.bone[3]); p.px(x - 1, y, RAMP.bone[2]); p.px(x + 1, y, RAMP.bone[4]); } p.line(8.5, 1.8, 8.5, 26, '#83dccb'); p.rect(12, 12, 3, 5, RAMP.wood[2]); },
  cursedScythe: p => { p.cap(2, 14, 33, 11, 1.2, RAMP.wood); for (let a = 0; a < 1.9; a += .03) for (let k = 0; k < 5 * (1 - a / 2); k++) { p.px(33 - Math.sin(a) * 17, 13 - 0 + (Math.cos(a) * 11 - 11) - k + 0, RAMP.curse[k < 1 ? 4 : k < 3 ? 3 : 1]); } p.blob(33, 11, 2.2, 2.2, RAMP.bone); },
  greatsword: p => { p.poly([[13, 5], [39, 5], [44, 9.5], [39, 14], [13, 14]], (x, y) => y === 9 ? RAMP.gold[2] : RAMP.iron[y < 8 ? 4 : 2]); p.rect(10, 1, 3, 17, RAMP.gold[2]); p.rect(10, 1, 1, 17, RAMP.gold[4]); p.cap(2, 9.5, 10, 9.5, 1.5, RAMP.blood); p.blob(2.5, 9.5, 2.4, 2.4, RAMP.gold); },
  rustSword: p => { p.poly([[9, 7], [23, 7], [26, 9], [23, 11.5], [9, 11.5]], (x, y) => RAMP.iron[y < 9 ? 3 : 1]); p.rect(7, 5, 2, 9, RAMP.wood[2]); p.cap(3, 9.5, 7, 9.5, 1.2, RAMP.wood); }
};
const WEAPON_AX = { boneClub: [5, 9.5], soulBow: [13, 14.5], cursedScythe: [9, 14], skullStaff: [9, 10], boneSpear: [14, 10], boneAxe: [6, 11.5] };
const weaponSprite = id => memo('wp' + id, () => { const p = new Paint(50, id === 'soulBow' ? 30 : 22); WEAPON_PAINT[id](p); const a = WEAPON_AX[id] || [5, 10]; return p.outline().done(a[0], a[1]); });
const shieldSprite = (k = 0) => memo('shield' + k, () => { const p = new Paint(20, 24), R = [RAMP.iron, RAMP.gold, RAMP.rock, RAMP.curse][k]; p.poly([[2, 3], [10, 1], [18, 3], [17, 14], [10, 22], [3, 14]], (x, y) => p.shade((10 - x) * .06 + (9 - y) * .05 + .2, R, x, y)); p.rect(9, 4, 2, 14, R[4]); p.rect(5, 8, 10, 2, R[4]); p.blob(10, 9, 2.5, 2.5, RAMP.bone); return p.outline().done(10, 11); });
const pauldron = (r, ramp, spike) => memo('pl' + r + ramp + spike, () => { const p = new Paint(r * 2 + 10, r * 2 + 10), c = r + 5; if (spike) { p.cap(c, c - r + 1, c - 1, c - r - 4, 1.6, RAMP.bone, .5); p.cap(c - r + 1, c, c - r - 3, c - 3, 1.4, RAMP.bone, .5); } p.blob(c, c, r, r * .85, RAMP[ramp]); return p.outline().done(c, c); });

// ---------- foes with bodies of their own ----------
const ghostSprite = memo('ghost', () => { const p = new Paint(24, 28), R = RAMP.spirit; p.blob(12, 11, 8, 9, R); p.poly([[4, 11], [20, 11], [21, 25], [17.5, 21], [14.5, 26], [11.5, 21.5], [8, 26], [6, 21], [2.5, 24]], (x, y) => p.shade((12 - x) * .05 + (12 - y) * .045 + .35, R, x, y)); p.blob(10, 11, 1.8, 2.6, [INK]); p.blob(16, 11, 1.6, 2.4, [INK]); p.blob(13.5, 16.5, 1.7, 2.2, [INK]); return p.outline('#0e2b35').done(12, 25); });
const spiderBody = (k = 1, ramp = 'bone') => memo('spb' + k + ramp, () => { const p = new Paint(30 * k, 22 * k), R = RAMP[ramp]; p.blob(10 * k, 10 * k, 7.5 * k, 6.5 * k, RAMP.chitin); for (let i = 0; i < 3; i++) p.bone(8 * k - i, (5 + i * 4) * k, 13 * k - i, (5 + i * 4) * k, 1 * k, R); p.blob(20 * k, 12 * k, 5 * k, 4.6 * k, R); for (const [x, y] of [[20, 11], [23, 11], [21.5, 13.5], [18, 12.5]]) p.blob(x * k, y * k, 1.1 * k, 1.1 * k, ['#b7ff6a']); p.cap(23 * k, 15 * k, 24 * k, 18 * k, .8 * k, R); p.cap(20 * k, 16 * k, 20 * k, 18 * k, .8 * k, R); return p.outline().done(15 * k, 15 * k); });
const houndBody = memo('houndb', () => { const p = new Paint(34, 20), R = RAMP.old; p.cap(7, 9, 23, 8, 4.4, R, 5); for (let i = 0; i < 4; i++) p.line(12 + i * 3, 6, 11 + i * 3, 12, INK); p.cap(6, 8, 2, 4, 1, R, .7); for (let i = 0; i < 5; i++) p.px(8 + i * 4, 3, R[4]); return p.outline().done(16, 12); });
const houndHead = memo('houndh', () => { const p = new Paint(22, 18), R = RAMP.bone; p.cap(6, 3, 8, 7, 1.4, R, 1.8); p.blob(8, 9, 5, 4.6, R); p.cap(11, 10, 17, 11.5, 2.4, R, 1.8); p.blob(10, 8, 1.4, 1.5, [INK]); p.px(10, 8, '#ff6b57'); for (let i = 12; i < 19; i += 2) p.px(i, 14, R[4]); p.px(18, 10, INK); return p.outline().done(7, 10); });
const boulder = (r, ramp, sd = 0) => memo('bld' + r + ramp + sd, () => { const p = new Paint(r * 2 + 8, r * 2 + 8), c = r + 4, R = RAMP[ramp]; p.blob(c, c, r, r * .92, R); const q = rng(sd * 77 + r); for (let i = 0; i < r * .8; i++) { const x = c + (q() - .5) * r * 1.5, y = c + (q() - .5) * r * 1.4; if (q() < .5) p.bone(x, y, x + (q() - .5) * r * .9, y + (q() - .5) * r * .6, Math.max(.8, r * .1), RAMP.bone); else p.line(x, y, x + (q() - .5) * r * .8, y + q() * r * .5, R[0]); } return p.outline().done(c, c); });

// ---------- world props ----------
const PROP = {
  tomb0: () => { const p = new Paint(18, 24), R = RAMP.rock; p.poly([[3, 22], [3, 7], [6, 2], [12, 2], [15, 7], [15, 22]], (x, y) => p.shade((9 - x) * .08 + (8 - y) * .03 + .25, R, x, y)); p.line(6, 9, 12, 9, R[0]); p.line(6, 12, 11, 12, R[0]); p.line(6, 15, 12, 15, R[0]); for (const x of [2, 5, 11, 15]) p.px(x, 21, RAMP.leaf[3]).px(x, 20, RAMP.leaf[2]); return p.outline().done(9, 20); },
  tomb1: () => { const p = new Paint(18, 26), R = RAMP.rock; p.rect(7, 2, 4, 21, R[3]); p.rect(3, 7, 12, 4, R[3]); p.rect(7, 2, 1, 21, R[4]); p.rect(3, 7, 12, 1, R[4]); p.rect(10, 11, 1, 12, R[1]); p.rect(3, 10, 4, 1, R[1]); p.rect(5, 20, 8, 3, R[2]); p.px(6, 19, RAMP.leaf[3]); p.px(13, 22, RAMP.leaf[3]); return p.outline().done(9, 21); },
  tomb2: () => { const p = new Paint(20, 20), R = RAMP.rock; p.poly([[4, 18], [3, 9], [8, 7], [11, 10], [15, 5], [17, 18]], (x, y) => p.shade((9 - x) * .07 + .2, R, x, y)); p.line(9, 9, 10, 17, R[0]); p.rect(12, 12, 3, 1, R[0]); return p.outline().done(10, 16); },
  tree: () => { const p = new Paint(56, 66), W = RAMP.wood.map(c => c), T = ['#17141f', '#2a2430', '#3f3540', '#594a50', '#786462']; const br = (x, y, a, l, r) => { const X = x + Math.cos(a) * l, Y = y + Math.sin(a) * l; p.cap(x, y, X, Y, r, T, r * .66); if (r > .9) { br(X, Y, a - .5 - r * .06, l * .74, r * .62); br(X, Y, a + .55, l * .7, r * .6); if (r > 2) br(lerp(x, X, .6), lerp(y, Y, .6), a + 1.1, l * .5, r * .45); } }; br(28, 62, -1.5, 17, 4.6); p.cap(28, 61, 20, 63, 2.6, T, 1); p.cap(28, 61, 37, 63, 2.4, T, 1); return p.outline().done(28, 60); },
  pillar: () => { const p = new Paint(20, 38), R = RAMP.rock; p.rect(4, 8, 12, 26, R[2]); for (let y = 8; y < 34; y++) for (let x = 4; x < 16; x++) p.px(x, y, p.shade((8 - x) * .13 + .3, R, x, y)); for (const x of [7, 11]) p.rect(x, 10, 1, 22, R[1]); p.rect(2, 3, 16, 5, R[3]); p.rect(2, 3, 16, 1, R[4]); p.rect(2, 7, 16, 1, R[1]); p.rect(2, 32, 16, 4, R[2]); p.rect(2, 32, 16, 1, R[3]); return p.outline().done(10, 33); },
  coffin: () => { const p = new Paint(20, 34), R = RAMP.wood; p.poly([[6, 2], [14, 2], [18, 10], [14, 32], [6, 32], [2, 10]], (x, y) => p.shade((9 - x) * .08 + .2, R, x, y)); p.rect(9, 7, 2, 13, RAMP.gold[2]); p.rect(6, 10, 8, 2, RAMP.gold[2]); return p.outline().done(10, 27); },
  urn: () => { const p = new Paint(14, 17), R = RAMP.dragon.map((c, i) => ['#33201f', '#5d3832', '#8a5545', '#b27a5d', '#d9ab84'][i]); p.blob(7, 9.5, 5, 5.5, R); p.rect(4, 2, 6, 2, R[3]); p.rect(5, 4, 4, 1, R[1]); p.line(3, 9, 11, 9, R[4]); return p.outline().done(7, 13); },
  candles: () => { const p = new Paint(16, 14), C = ['#a99a78', '#d9cda6', '#f7efcf']; for (const [x, h] of [[3, 5], [7, 8], [11, 4]]) { p.rect(x, 12 - h, 2, h, C[1]); p.px(x, 12 - h, C[2]); p.px(x, 11 - h, '#ffb84d'); p.px(x, 10 - h, '#fff0a8'); } p.rect(2, 12, 12, 1, C[0]); return p.outline().done(8, 11); },
  bonepile: () => { const p = new Paint(24, 15), R = RAMP.bone; p.bone(5, 11, 14, 9, 1.4, R); p.bone(9, 12, 20, 11, 1.4, R); p.blob(12, 7, 4, 3.6, R); p.rect(10, 7, 2, 2, INK); p.rect(13, 7, 2, 2, INK); return p.outline().done(12, 11); },
  chest: () => { const p = new Paint(24, 20), R = RAMP.wood; p.rect(3, 8, 18, 9, R[2]); p.blob(12, 8, 9, 6, R); p.rect(3, 9, 18, 1, R[0]); for (const x of [4, 18]) p.rect(x, 3, 2, 14, RAMP.gold[2]); p.rect(10, 7, 4, 5, RAMP.gold[3]); p.rect(11, 9, 2, 2, INK); return p.outline().done(12, 15); },
  chestOpen: () => { const p = new Paint(24, 20), R = RAMP.wood; p.rect(3, 9, 18, 8, R[2]); p.rect(3, 2, 18, 5, R[1]); p.rect(4, 7, 16, 3, INK); for (const x of [4, 18]) { p.rect(x, 9, 2, 8, RAMP.gold[2]); p.rect(x, 2, 2, 5, RAMP.gold[1]); } return p.outline().done(12, 15); },
  shrine: () => { const p = new Paint(30, 44), R = RAMP.rock; p.rect(4, 36, 22, 5, R[2]); p.rect(4, 36, 22, 1, R[4]); p.poly([[9, 36], [11, 12], [19, 12], [21, 36]], (x, y) => p.shade((13 - x) * .1 + .25, R, x, y)); p.blob(15, 9, 6.5, 6, RAMP.bone); p.rect(11, 8, 3, 3, INK); p.rect(16, 8, 3, 3, INK); p.rect(12, 14, 6, 1, INK); p.line(15, 20, 15, 29, '#83dccb'); p.line(12, 23, 18, 23, '#83dccb'); return p.outline().done(15, 38); },
  forge: () => { const p = new Paint(36, 32), R = RAMP.rock; p.rect(3, 12, 20, 17, R[2]); p.rect(3, 12, 20, 2, R[4]); for (let y = 16; y < 29; y += 4) p.rect(3, y, 20, 1, R[1]); p.rect(8, 18, 10, 9, INK); p.blob(13, 24, 4, 3, RAMP.dragon); p.rect(7, 2, 8, 10, R[1]); p.rect(26, 22, 6, 6, RAMP.iron[1]); p.poly([[23, 17], [35, 17], [32, 22], [26, 22]], RAMP.iron[3]); p.rect(23, 17, 12, 1, RAMP.iron[4]); return p.outline().done(18, 27); },
  altar: () => { const p = new Paint(32, 30), R = RAMP.robe; p.rect(4, 14, 24, 5, RAMP.rock[3]); p.rect(4, 14, 24, 1, RAMP.rock[4]); p.rect(7, 19, 18, 8, RAMP.rock[1]); p.rect(12, 14, 8, 11, R[2]); p.blob(16, 8, 4, 5, RAMP.spirit); return p.outline().done(16, 26); },
  stall: () => { const p = new Paint(40, 40); p.rect(5, 12, 2, 24, RAMP.wood[2]); p.rect(33, 12, 2, 24, RAMP.wood[2]); p.rect(4, 26, 32, 10, RAMP.wood[1]); p.rect(4, 25, 32, 2, RAMP.wood[4]); for (let i = 0; i < 6; i++) p.poly([[4 + i * 5.4, 12], [9.4 + i * 5.4, 12], [10 + i * 5, 4], [6 + i * 5, 4]], i & 1 ? RAMP.blood[2] : RAMP.bone[2]); p.bone(9, 23, 15, 23, 1.2, RAMP.bone); p.blob(21, 21, 3, 3, RAMP.bone); p.blob(28, 22, 2.4, 3, RAMP.spirit); return p.outline().done(20, 34); },
  gate: () => { const p = new Paint(18, 28), R = RAMP.bone; for (const x of [4, 9, 14]) { p.bone(x, 7, x, 24, 1.4, R); p.poly([[x - 2, 7], [x, 1], [x + 2, 7]], R[3]); } p.bone(2, 13, 16, 13, 1.2, RAMP.old); return p.outline().done(9, 22); },
  spikes0: () => { const p = new Paint(16, 16); for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) p.rect(2 + i * 5, 3 + j * 5, 2, 2, '#0c0a12'); return p.done(0, 0); },
  spikes1: () => { const p = new Paint(16, 20), R = RAMP.iron; for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { const x = 2 + i * 5, y = 9 + j * 5; p.rect(x, y - 5, 1, 5, R[4]); p.rect(x + 1, y - 4, 1, 4, R[2]); } return p.outline().done(0, 4); },
  stairs: () => { const p = new Paint(40, 34); p.rect(2, 2, 36, 30, '#0b0911'); for (let i = 0; i < 6; i++) { p.rect(4 + i, 4 + i * 4, 32 - i * 2, 3, RAMP.rock[clamp(4 - i, 0, 4)]); } p.rect(1, 1, 38, 2, RAMP.rock[3]); p.rect(1, 1, 3, 32, RAMP.rock[2]); p.rect(36, 1, 3, 32, RAMP.rock[1]); return p.outline().done(20, 18); },
  spirit: () => ghostSprite,
  tablet: () => { const p = new Paint(24, 28), R = RAMP.rock; p.rect(4, 3, 16, 21, R[2]); p.rect(4, 3, 16, 2, R[4]); p.rect(2, 22, 20, 4, R[1]); for (let y = 8; y < 21; y += 3) p.line(7, y, 7 + 6 + (y * 7) % 5, y, '#83dccb'); return p.outline().done(12, 23); }
};
const prop = k => memo('prop' + k, PROP[k]);

// ---------- icons ----------
const GLYPH = {
  bone: (p, R) => p.bone(5, 15, 15, 5, 2.6, R), burst: (p, R) => { for (let i = 0; i < 8; i++) { const a = i * TAU / 8; p.cap(10 + Math.cos(a) * 4, 10 + Math.sin(a) * 4, 10 + Math.cos(a) * 8, 10 + Math.sin(a) * 8, 1.4, R, .5); } p.blob(10, 10, 4, 4, R); },
  shield: (p, R) => p.poly([[3, 4], [10, 2], [17, 4], [16, 12], [10, 18], [4, 12]], (x, y) => p.shade((10 - x) * .09 + (8 - y) * .06 + .2, R, x, y)).rect(9, 5, 2, 9, R[4]).rect(6, 8, 8, 2, R[4]),
  dash: (p, R) => { for (let i = 0; i < 3; i++) p.poly([[2 + i * 5, 4], [6 + i * 5, 4], [10 + i * 5, 10], [6 + i * 5, 16], [2 + i * 5, 16], [6 + i * 5, 10]], R[2 + (i > 0) + (i > 1)]); },
  drain: (p, R) => { p.poly([[10, 1], [15, 10], [10, 11], [5, 10]], R[3]); p.blob(10, 12, 5.5, 5.5, R); }, storm: (p, R) => { for (let a = 0; a < 11; a += .07) { const r = 1 + a * .72; p.blob(10 + Math.cos(a) * r, 10 + Math.sin(a) * r, .9 + a * .05, .9 + a * .05, [R[clamp(4 - (a / 3 | 0), 1, 4)]]); } },
  summon: (p, R) => { p.blob(10, 8, 6, 5.5, R); p.rect(6, 7, 3, 3, INK); p.rect(11, 7, 3, 3, INK); p.rect(7, 13, 6, 2, R[3]); p.bone(4, 17, 16, 17, 1.2, R); }, pulse: (p, R) => { for (const [r, i] of [[8.5, 1], [5.5, 3], [2.2, 4]]) for (let a = 0; a < TAU; a += .05) for (const k of [0, .7]) p.px(9.5 + Math.cos(a) * (r - k), 9.5 + Math.sin(a) * (r - k), R[i]); },
  blade: (p, R) => { p.poly([[17, 2], [17, 6], [8, 14], [6, 12]], (x, y) => R[x + y < 19 ? 4 : 2]); p.line(4, 10, 10, 16, R[1]); p.cap(6, 14, 3, 17, 1.2, RAMP.wood); }, dagger: (p, R) => { p.poly([[16, 3], [15, 8], [9, 13], [7, 11], [12, 5]], (x, y) => R[x + y < 19 ? 4 : 2]); p.line(5, 10, 10, 15, R[3]); p.cap(6, 14, 4, 16, 1.4, RAMP.wood); },
  aura: (p, R) => { for (let a = 0; a < TAU; a += .05) p.px(9.5 + Math.cos(a) * 8, 9.5 + Math.sin(a) * 8, R[(a * 4 | 0) & 1 ? 2 : 4]); p.blob(10, 10, 4, 5, R); }, fort: (p, R) => { p.rect(3, 8, 14, 10, R[2]); for (const x of [3, 8, 14]) p.rect(x, 4, 3, 5, R[3]); p.rect(3, 8, 14, 1, R[4]); p.rect(8, 12, 4, 6, INK); },
  orb: (p, R) => { p.blob(10, 10, 6.5, 6.5, R); p.px(7, 7, '#fff'); p.px(8, 6, '#fff'); }, field: (p, R) => { p.blob(10, 12, 8.5, 5.5, R); p.blob(10, 11.5, 5, 3, [R[0]]); for (const x of [5, 10, 14]) p.cap(x, 9, x, 3 + x % 3, .8, R); },
  eye: (p, R) => { p.blob(10, 10, 8.5, 5, R); p.blob(10, 10, 3, 3.6, [INK]); p.rect(9, 7, 2, 6, R[4]); }, skull: (p, R) => { p.blob(10, 8, 7, 6.3, R); p.blob(10, 14, 4.2, 3.2, R); p.blob(7.4, 9, 2, 2.2, [INK]); p.blob(12.8, 9, 2, 2.2, [INK]); p.px(10, 12, INK); for (const x of [8, 10, 12]) p.px(x, 16, INK); },
  fist: (p, R) => { p.blob(10, 9, 6.5, 5.5, R); for (const x of [6, 9, 12]) p.line(x, 9, x, 13, R[0]); p.cap(8, 15, 12, 17, 2, R); }, slam: (p, R) => { p.poly([[7, 1], [13, 1], [13, 7], [17, 7], [10, 13], [3, 7], [7, 7]], (x, y) => R[x < 9 ? 4 : 3]); p.line(2, 16, 18, 16, R[2]); p.line(5, 18, 15, 18, R[1]); },
  heart: (p, R) => { p.blob(6.8, 7.5, 4.2, 4.2, R); p.blob(13.2, 7.5, 4.2, 4.2, R); p.poly([[2.9, 9], [17.1, 9], [10, 17.5]], (x, y) => p.shade((10 - x) * .07 + (9 - y) * .05 + .3, R, x, y)); }, rage: (p, R) => { p.poly([[10, 1], [15, 9], [16, 14], [10, 19], [4, 14], [5, 8], [8, 9]], (x, y) => R[y < 8 ? 2 : 3]); p.poly([[10, 9], [13, 14], [10, 18], [7, 14]], R[4]); },
  lantern: (p, R) => { p.rect(7, 2, 6, 2, RAMP.gold[2]); p.rect(5, 5, 10, 12, RAMP.gold[1]); p.blob(10, 11, 3.6, 4.6, R); p.rect(5, 16, 10, 2, RAMP.gold[2]); }, charm: (p, R) => { p.line(4, 2, 10, 8, RAMP.wood[3]); p.line(16, 2, 10, 8, RAMP.wood[3]); p.blob(10, 12, 5, 5.5, R); p.rect(9, 9, 2, 7, RAMP.gold[3]); p.rect(7, 11, 6, 2, RAMP.gold[3]); },
  crown: (p, R) => { p.poly([[2, 16], [2, 5], [6, 10], [10, 3], [14, 10], [18, 5], [18, 16]], (x, y) => p.shade((10 - x) * .06 + (10 - y) * .06 + .2, R, x, y)); p.rect(3, 14, 14, 1, R[4]); p.px(10, 12, '#fff'); }, ring: (p, R) => { for (let a = 0; a < TAU; a += .04) for (const r of [5.5, 6.3]) p.px(9.5 + Math.cos(a) * r, 11.5 + Math.sin(a) * r, RAMP.gold[2 + (a > 3 ? 1 : 0)]); p.blob(10, 4.5, 3, 3, R); },
  spine: (p, R) => { for (let i = 0; i < 5; i++) { p.blob(10 + Math.sin(i) * 1.5, 3 + i * 3.6, 2.4, 1.7, R); p.line(5 + Math.sin(i) * 1.5, 3 + i * 3.6, 14 + Math.sin(i) * 1.5, 3 + i * 3.6, R[1]); } },
  potion: (p, R) => { p.rect(8, 2, 4, 5, '#a9b8c4'); p.rect(7, 1, 6, 2, RAMP.wood[3]); p.blob(10, 12.5, 6, 5.8, R); p.px(7, 10, '#fff'); p.px(7, 11, '#fff'); }, soul: (p, R) => { p.blob(10, 13, 4.6, 4.6, R); p.poly([[5.6, 12], [9, 1], [14.4, 12]], (x, y) => R[y < 6 ? 2 : 3]); p.blob(10, 13.5, 2, 2.2, [R[4]]); }, ingot: (p, R) => { p.poly([[5, 7], [17, 7], [19, 14], [2, 14]], (x, y) => R[y < 9 ? 4 : 2]); }, core: (p, R) => { p.poly([[10, 2], [17, 10], [10, 18], [3, 10]], (x, y) => R[x < 10 ? (y < 10 ? 4 : 3) : (y < 10 ? 3 : 1)]); }, sigil: (p, R) => { p.blob(10, 10, 7.5, 7.5, R); p.rect(9, 4, 2, 12, R[0]); p.rect(6, 8, 8, 2, R[0]); }
};
const glyph = (k, ramp = 'bone') => memo('gl' + k + ramp, () => { const p = new Paint(20, 20); GLYPH[k](p, RAMP[ramp]); return p.outline().done(10, 10); });
const urlOf = c => c.url || (c.url = c.toDataURL());
function itemSprite(id) {
  return memo('it' + id, () => {
    const it = ITEMS[id]; let s;
    if (it.slot === 'relic') return glyph(it.icon, it.ramp);
    const c = mkCanvas(32, 32), g = c.getContext('2d'); g.imageSmoothingEnabled = false; c.ax = c.ay = 16;
    if (it.slot === 'skull') { s = headSprite(18, 15, it.ramp, it.style); g.drawImage(s, 16 - s.width / 2, 15 - s.height / 2); s.eyes.forEach(([x, y]) => { g.fillStyle = '#5fe3d0'; g.fillRect(x + 16 - s.width / 2, y + 15 - s.height / 2, 2, 2); }); }
    else if (it.slot === 'ribs') { s = torsoSprite(18, 16, it.ramp, it.style); g.drawImage(s, 16 - s.width / 2, 16 - s.height / 2); }
    else if (it.slot === 'weapon') { s = weaponSprite(id); g.translate(16, 16); g.rotate(-Math.PI / 4); const L = { boneClub: 13, boneDagger: 11, boneSword: 16, boneSpear: 23, boneAxe: 14, skullStaff: 17, soulBow: 9, cursedScythe: 19, greatsword: 22 }[id], k = Math.min(1, 15 / L); g.scale(k * .98, k * .98); g.drawImage(s, -L, -(id === 'soulBow' ? 14 : id === 'cursedScythe' ? 8 : 10)); }
    else { const p = new Paint(32, 32), R = RAMP[it.ramp], k = it.thick ? 3 : 2.2; if (it.slot === 'legs') { p.bone(12, 5, 10, 15, k, R); p.bone(10, 17, 12, 26, k * .85, R); p.cap(12, 27, 17, 27, k * .8, R); p.bone(20, 5, 21, 14, k, R); p.bone(21, 16, 20, 24, k * .85, R); p.cap(20, 25, 25, 25, k * .8, R); } else { p.bone(8, 7, 14, 16, k, R); p.bone(15, 17, 23, 21, k * .85, R); for (const y of [-2, 0, 2]) p.cap(25, 21 + y * .7, 28, 21 + y * 1.4, .9, R); } s = p.outline().done(); g.drawImage(s, 0, 0); if (it.slot === 'rarm') { const f = mkCanvas(32, 32); f.ax = f.ay = 16; const h = f.getContext('2d'); h.scale(-1, 1); h.drawImage(c, -32, 0); return f; } }
    return c;
  });
}
// logo: letters built from bones, the Os are a skull and a soul flame
function logoSprite() {
  return memo('logo', () => {
    const W = 20, H = 30, L = { B: [[0, 0, 0, 2], [0, 0, 1, .5], [1, .5, 0, 1], [0, 1, 1, 1.5], [1, 1.5, 0, 2]], N: [[0, 2, 0, 0], [0, 0, 1, 2], [1, 2, 1, 0]], E: [[0, 0, 0, 2], [0, 0, 1, 0], [0, 1, .8, 1], [0, 2, 1, 2]], S: [[1, .1, 0, .35], [0, .35, 1, 1.45], [1, 1.45, 0, 1.95]], U: [[0, 0, 0, 1.6], [0, 1.6, .5, 2], [.5, 2, 1, 1.6], [1, 1.6, 1, 0]], L: [[0, 0, 0, 2], [0, 2, 1, 2]] };
    const p = new Paint(8 * (W + 12) + 8, H + 14); let x = 8;
    for (const [i, ch] of [...'BONESOUL'].entries()) {
      if (i === 1) { p.blob(x + W / 2, 18, 13, 12, RAMP.bone); p.blob(x + W / 2, 30, 8, 6, RAMP.bone); p.blob(x + W / 2 - 5, 19, 3.6, 4.4, [INK]); p.blob(x + W / 2 + 6, 19, 3.6, 4.4, [INK]); p.rect(x + W / 2 - 5, 18, 2, 3, '#83dccb'); p.rect(x + W / 2 + 6, 18, 2, 3, '#83dccb'); p.rect(x + W / 2, 25, 2, 2, INK); for (let k = -5; k < 7; k += 3) p.rect(x + W / 2 + k, 32, 1, 3, INK); }
      else if (i === 5) { p.blob(x + W / 2, 25, 11, 11, RAMP.spirit); p.poly([[x - 1, 24], [x + 4, 12], [x + 7, 15], [x + 11, 0], [x + 16, 12], [x + 18, 10], [x + W + 1, 24]], (X, y) => RAMP.spirit[y < 8 ? 1 : y < 16 ? 2 : 3]); p.blob(x + W / 2, 28, 5, 6, ['#eafff4']); }
      else for (const [a, b, c, d] of L[ch]) p.bone(x + a * W, 6 + b * H / 2, x + c * W, 6 + d * H / 2, 2.7, RAMP.bone);
      x += W + 12;
    }
    return p.outline().done();
  });
}
