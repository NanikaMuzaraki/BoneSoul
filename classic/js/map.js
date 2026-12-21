'use strict';
// ---------- floor generation: connected rooms on a grid, painted once to a big canvas ----------
const CW = 32, CH = 23, GW = 5, GH = 4, MW = CW * GW, MH = CH * GH; // tiles
const T_WALL = 0, T_FLOOR = 1, T_SOLID = 2, T_GATE = 3, T_CRACK = 4;
const THEME = {
  grave: { ambient: '#8f9ccc', void: '#0c1118', floor: ['#26342f', '#304238', '#3d5343', '#4d674d', '#647f5b'], path: ['#40363a', '#524644', '#665750', '#7c6a5c', '#94806c'], face: ['#1d2028', '#2f343e', '#434a54', '#5b636b', '#7a8283'], top: ['#10181a', '#16211f', '#1d2c26'], fog: '#8fa8d8' },
  crypt: { ambient: '#94849f', void: '#0d0a12', floor: ['#2b2733', '#3a3542', '#494352', '#5a5261', '#716773'], path: ['#352c36', '#463b43', '#584a50', '#6c5c5e', '#83716e'], face: ['#1c1724', '#2f2835', '#443a47', '#5b4e58', '#7a6a70'], top: ['#110d17', '#19131f', '#221a29'], fog: '#b08cff' }
};
let W = null;
const tileAt = (x, y) => x < 0 || y < 0 || x >= MW || y >= MH ? 0 : W.t[y * MW + x];
const solidAt = (px, py) => tileAt(Math.floor(px / TS), Math.floor(py / TS)) !== T_FLOOR;
const flyBlock = (px, py) => { const t = tileAt(Math.floor(px / TS), Math.floor(py / TS)); return t === T_WALL || t === T_GATE || t === T_CRACK; };
const roomAt = (px, py, m = 0) => W.rooms.find(r => px >= (r.x + m) * TS && py >= (r.y + m) * TS && px < (r.x + r.w - m) * TS && py < (r.y + r.h - m) * TS);
const roomC = r => ({ x: (r.x + r.w / 2) * TS, y: (r.y + r.h / 2) * TS });

function genFloor(fi, seed) {
  const F = FLOORS[fi], R = rng(seed), ri = (a, b) => a + Math.floor(R() * (b - a + 1)), th = THEME[F.biome];
  const cells = {}, key = (x, y) => x + ',' + y, rooms = [], links = [], DIR = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const add = (x, y, from) => { const r = { id: rooms.length, cx: x, cy: y, links: [], type: 'combat', seen: false, clear: false, a: 0, d: from ? from.d + 1 : 0 }; rooms.push(r); cells[key(x, y)] = r; if (from) { from.links.push(r.id); r.links.push(from.id); links.push({ a: from, b: r }); } return r; };
  add(ri(0, 1), ri(1, 2)); let guard = 0;
  while (rooms.length < F.rooms && guard++ < 999) { const f = rooms[R() < .55 ? rooms.length - 1 : ri(0, rooms.length - 1)], [dx, dy] = DIR[ri(0, 3)], x = f.cx + dx, y = f.cy + dy; if (x < 0 || y < 0 || x >= GW || y >= GH || cells[key(x, y)] || f.links.length > 2) continue; add(x, y, f); }
  const far = rooms.reduce((a, b) => b.d > a.d ? b : a); const par = rooms[far.links[0]]; rooms[0].type = 'start'; far.type = 'boss'; if (par !== rooms[0]) par.type = 'rest';
  let leaf = rooms.filter(r => r.type === 'combat' && r.links.length === 1); const mid = rooms.filter(r => r.type === 'combat' && r.links.length > 1);
  const take = (type) => { const l = leaf.length ? leaf.splice(ri(0, leaf.length - 1), 1)[0] : rooms.filter(r => r.type === 'combat').length > 4 ? mid.pop() : null; if (l) l.type = type; };
  take('elite'); take('treasure'); take('shrine');
  // one loop, never touching the boss
  for (const r of rooms) { if (links.loop || r.type === 'boss') continue; for (const [dx, dy] of DIR) { const o = cells[key(r.cx + dx, r.cy + dy)]; if (o && o.type !== 'boss' && !r.links.includes(o.id) && R() < .6) { r.links.push(o.id); o.links.push(r.id); links.push({ a: r, b: o }); links.loop = 1; break; } } }
  // one secret room behind a cracked wall
  const sp = shuffleR(rooms.filter(r => r.type === 'combat' || r.type === 'elite'), R); outer: for (const r of sp) for (const [dx, dy] of DIR) { const x = r.cx + dx, y = r.cy + dy; if (x < 0 || y < 0 || x >= GW || y >= GH || cells[key(x, y)]) continue; const s = add(x, y); s.type = 'secret'; s.links.push(r.id); links.push({ a: r, b: s, secret: true }); break outer; }
  W = { t: new Uint8Array(MW * MH), haz: new Uint8Array(MW * MH), rooms, links, props: [], th, biome: F.biome, fi, seed, lights: [] };
  const set = (x, y, v) => { W.t[y * MW + x] = v; };
  for (const r of rooms) {
    const small = ['start', 'treasure', 'shrine', 'secret', 'rest'].includes(r.type); r.w = r.type === 'boss' ? 26 : small ? 15 : ri(19, 25); r.h = r.type === 'boss' ? 17 : small ? 11 : ri(13, 16); if (!(r.w & 1)) r.w--; if (!(r.h & 1)) r.h--;
    r.x = r.cx * CW + ((CW - r.w) >> 1); r.y = r.cy * CH + ((CH - r.h) >> 1) + 1; r.mx = r.x + (r.w >> 1); r.my = r.y + (r.h >> 1); r.doors = [];
    for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) set(x, y, T_FLOOR);
    if (!small) for (const [ex, ey] of [[0, 0], [1, 0], [0, 1], [1, 1]]) if (R() < .6) { const a = ri(1, 4), b = ri(1, 3); for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) set(ex ? r.x + r.w - 1 - i : r.x + i, ey ? r.y + r.h - 1 - j : r.y + j, T_WALL); }
  }
  for (const l of links) { // straight corridors, three tiles wide. Room centres share a line inside a grid row or column
    const { a, b } = l, hor = a.cy === b.cy, [p, q] = hor ? (a.cx < b.cx ? [a, b] : [b, a]) : (a.cy < b.cy ? [a, b] : [b, a]);
    if (hor) { const y = p.cy * CH + (CH >> 1) + 1, x0 = p.x + p.w, x1 = q.x - 1; l.x = x0; l.y = y - 1; l.w = x1 - x0 + 1; l.h = 3; } else { const x = p.cx * CW + (CW >> 1) - 1, y0 = p.y + p.h, y1 = q.y - 1; l.x = x - 1; l.y = y0; l.w = 3; l.h = y1 - y0 + 1; }
    for (let y = l.y; y < l.y + l.h; y++) for (let x = l.x; x < l.x + l.w; x++) set(x, y, T_FLOOR);
    const d1 = [], d2 = []; for (let i = 0; i < 3; i++) { if (hor) { d1.push([l.x, l.y + i]); d2.push([l.x + l.w - 1, l.y + i]); } else { d1.push([l.x + i, l.y]); d2.push([l.x + i, l.y + l.h - 1]); } } p.doors.push(d1); q.doors.push(d2);
    if (l.secret) { l.crack = l.a === p ? d1 : d2; for (const [x, y] of l.crack) set(x, y, T_CRACK); const own = l.a.doors, i = own.indexOf(l.crack); own.splice(i, 1); }
    // clear the approach on both sides
    for (const [r, dn] of [[p, d1], [q, d2]]) for (const [x, y] of dn) for (let k = 1; k < 5; k++) { const X = hor ? (r === p ? x - k : x + k) : x, Y = hor ? y : (r === p ? y - k : y + k); if (X >= r.x && X < r.x + r.w && Y >= r.y && Y < r.y + r.h) set(X, Y, T_FLOOR); }
  }
  for (const r of rooms) furnish(r, R, ri);
  paintGround(seed); return W;
}
const shuffleR = (a, R) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function addProp(k, tx, ty, o = {}) { const p = { k, x: tx * TS + 8, y: ty * TS + 10, ...o }; if (o.solid) W.t[ty * MW + tx] = T_SOLID; W.props.push(p); return p; }
function furnish(r, R, ri) {
  const grave = W.biome === 'grave', tomb = () => 'tomb' + ri(0, 2), cx = r.x + (r.w >> 1), cy = r.y + (r.h >> 1), free = (x, y, m = 1) => { if (x < r.x + m || y < r.y + m || x >= r.x + r.w - m || y >= r.y + r.h - m) return false; if (Math.abs(x - cx) < 2 || Math.abs(y - cy) < 2) return false; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) if (W.t[(y + j) * MW + x + i] !== T_FLOOR) return false; return true; };
  const put = (k, x, y, o = {}) => free(x, y, o.m || 1) && addProp(k, x, y, { solid: true, ...o });
  const light = (x, y, c, rad) => W.lights.push({ x: x * TS + 8, y: y * TS + 4, c, r: rad, room: r });
  if (r.type === 'combat' || r.type === 'elite') {
    const lay = ri(0, 3);
    if (lay === 0) { for (let y = r.y + 2; y < r.y + r.h - 2; y += 3) for (let x = r.x + 2; x < r.x + r.w - 2; x += 3) if (R() < .75) put(grave ? tomb() : R() < .7 ? 'coffin' : 'pillar', x, y); }
    else if (lay === 1) { for (const sx of [-1, 1]) for (const sy of [-1, 1]) { for (const k of [3, 8]) put(grave ? 'tree' : 'pillar', cx + sx * k, cy + sy * 3); } }
    else if (lay === 2) { for (let i = 0; i < 26; i++) put(grave ? (R() < .4 ? 'tree' : tomb()) : pickR(['pillar', 'coffin', 'pillar'], R), ri(r.x + 1, r.x + r.w - 2), ri(r.y + 1, r.y + r.h - 2)); }
    else { for (let x = r.x + 3; x < r.x + r.w - 3; x += 2) { put(grave ? tomb() : 'pillar', x, r.y + 3); put(grave ? tomb() : 'pillar', x, r.y + r.h - 4); } }
    const patches = ri(0, 2); for (let k = 0; k < patches; k++) { const px = ri(r.x + 3, r.x + r.w - 6), py = ri(r.y + 2, r.y + r.h - 5), w = ri(2, 4), h = ri(2, 3); for (let y = py; y < py + h; y++) for (let x = px; x < px + w; x++) if (W.t[y * MW + x] === T_FLOOR) W.haz[y * MW + x] = grave ? 2 : (k ? 2 : 1); }
    for (let i = 0; i < ri(2, 5); i++) { const x = ri(r.x + 1, r.x + r.w - 2), y = pickR([r.y + 1, r.y + r.h - 2], R); if (W.t[y * MW + x] === T_FLOOR && Math.abs(x - cx) > 2) addProp('urn', x, y, { urn: true }); }
    for (let i = 0; i < 3; i++) { const x = ri(r.x + 1, r.x + r.w - 2), y = ri(r.y + 1, r.y + r.h - 2); if (free(x, y)) { addProp('bonepile', x, y); } }
  }
  if (r.type !== 'secret') for (const [x, y] of [[r.x + 2, r.y], [r.x + r.w - 3, r.y], [r.x + 1, r.y + r.h - 2], [r.x + r.w - 2, r.y + r.h - 2]]) if (W.t[y * MW + x] === T_FLOOR && R() < .8) { addProp('candles', x, y); light(x, y, '#ff9d4a', 74); }
  const mark = (k, x, y, o) => addProp(k, x, y, { solid: true, ...o });
  if (r.type === 'start') { for (const x of [-5, -3, 3, 5]) addProp(tomb(), cx + x, cy - 3, { solid: true }); if (W.fi === 0) addProp('tablet', cx, cy - 4, { solid: true, use: 'tablet' }); }
  if (r.type === 'treasure') mark('chest', cx, cy, { use: 'chest', tier: 1 }), light(cx, cy, '#ffd76a', 80);
  if (r.type === 'shrine') mark('shrine', cx, cy, { use: 'shrine', s: ri(0, SHRINES.length - 1) }), light(cx, cy, '#5fe3d0', 95);
  if (r.type === 'secret') { mark('chest', cx - 3, cy, { use: 'chest', tier: 2 }); addProp('spirit', cx + 3, cy, { use: 'spirit', solid: true }); light(cx + 3, cy, '#83dccb', 95); }
  if (r.type === 'rest') { mark('forge', cx - 5, cy - 3, { use: 'forge' }); light(cx - 5, cy - 2, '#ff8a4a', 110); addProp('npc', cx - 3, cy - 3, { npc: 'smith', solid: true, use: 'forge' }); mark('stall', cx + 5, cy - 3, { use: 'shop' }); addProp('npc', cx + 3, cy - 3, { npc: 'merchant', solid: true, use: 'shop' }); mark('altar', cx + 5, cy + 3, { use: 'altar' }); light(cx + 5, cy + 3, '#5fe3d0', 90); addProp('npc', cx + 3, cy + 3, { npc: 'collector', solid: true, use: 'altar' }); addProp('npc', cx - 5, cy + 3, { npc: 'keeper', solid: true, use: 'keeper' }); light(cx - 5, cy + 3, '#ffd76a', 80); }
  if (r.type === 'boss') { for (const sx of [-1, 1]) for (const sy of [-1, 1]) { addProp(grave ? 'tree' : 'pillar', cx + sx * 9, cy + sy * 5, { solid: true }); light(cx + sx * 9, cy + sy * 5 + 1, grave ? '#7fb0ff' : '#b08cff', 90); } }
}
const pickR = (a, R) => a[Math.floor(R() * a.length)];

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
function paintGround(seed) {
  const cv = mkCanvas(MW * TS, MH * TS), g = cv.getContext('2d'), th = W.th, N = makeNoise(seed), grave = W.biome === 'grave', cache = {}, rgb = c => cache[c] || (cache[c] = hexRGB(c));
  g.fillStyle = th.void; g.fillRect(0, 0, cv.width, cv.height);
  const T = (x, y) => tileAt(x, y), open = (x, y) => { const t = T(x, y); return t !== T_WALL; };
  const block = (x0, y0, w, h) => {
    const im = g.createImageData(w * TS, h * TS), D = im.data;
    for (let ty = 0; ty < h; ty++) for (let tx = 0; tx < w; tx++) {
      const X = x0 + tx, Y = y0 + ty, op = open(X, Y), below = !op && open(X, Y + 1), below2 = !op && !below && open(X, Y + 2), edge = !op && !below && !below2 && (open(X - 1, Y) || open(X + 1, Y) || open(X, Y - 1) || open(X - 1, Y - 1) || open(X + 1, Y - 1) || open(X + 1, Y + 1) || open(X - 1, Y + 1) || open(X, Y + 3) || open(X - 1, Y + 2) || open(X + 1, Y + 2));
      const wL = op && !open(X - 1, Y), wR = op && !open(X + 1, Y), wU = op && !open(X, Y - 1), rm = op && W.rooms.find(r => X >= r.x && Y >= r.y && X < r.x + r.w && Y < r.y + r.h), hz = W.haz[Y * MW + X];
      for (let j = 0; j < TS; j++) for (let i = 0; i < TS; i++) {
        const px = X * TS + i, py = Y * TS + j, b = (BAYER[(py & 3) * 4 + (px & 3)] / 16 - .47); let c;
        if (op) {
          const n = N(px / 23, py / 23) * .55 + N(px / 7, py / 7) * .3 + N(px / 2.2, py / 2.2) * .15; let sh = 0; if (wU) sh += j < 5 ? 1.6 : j < 9 ? .8 : 0; if (wL && i < 4) sh += .8; if (wR && i < 3) sh += .5;
          if (grave) { let d = 99; if (rm) d = Math.min(Math.abs(px / TS - rm.mx - .5), Math.abs(py / TS - rm.my - .5)) - 1; else d = -1; const path = d + (N(px / 13 + 50, py / 13) - .5) * 3.2 < 0; c = (path ? th.path : th.floor)[clamp(Math.floor(n * 5.4 - .3 + b * .8 - sh), 0, 4)]; if (path && ((Math.imul(px >> 2, 73) ^ Math.imul(py >> 2, 151)) & 31) === 7 && (px & 3) < 3 && (py & 3) < 2) c = th.path[4]; }
          else { const bx = px + ((Math.floor(py / 24) & 1) * 16), sx = Math.floor(bx / 32), sy = Math.floor(py / 24), u = ((bx % 32) + 32) % 32, v = py % 24, hh = N(sx * 7.3 + .5, sy * 5.1 + .5), warm = rm && (Math.abs(px / TS - rm.mx - .5) < 1.5 || Math.abs(py / TS - rm.my - .5) < 1.5); const rmp = warm ? th.path : th.floor; let k = 1.3 + hh * 1.8 + (n - .5) * 1.9 + b * .7 - sh; if (u === 0 || v === 0) k = 0; else if (u === 1 || v === 1) k += .9; else if (u === 31 || v === 23) k -= .7; c = rmp[clamp(Math.floor(k), 0, 4)]; }
          if (hz === 2) { const e = Math.min(W.haz[Y * MW + X - 1] === 2 ? 16 : i, W.haz[Y * MW + X + 1] === 2 ? 16 : 15 - i, W.haz[(Y - 1) * MW + X] === 2 ? 16 : j, W.haz[(Y + 1) * MW + X] === 2 ? 16 : 15 - j) + (N(px / 5, py / 5) - .5) * 7; if (e > 4) c = ['#1d3a2a', '#28543a', '#3a7347', '#5c9a55'][clamp(Math.floor(N(px / 9, py / 5) * 4.4 - .4 + b * .6), 0, 3)]; else if (e > 2) c = '#152019'; }
        } else if (below || below2) {
          const v = below ? j + 16 : j, bw = grave ? 14 : 16, bh = grave ? 8 : 8, row = Math.floor(v / bh), u = ((px + (row & 1) * (bw / 2)) % bw + bw) % bw, w2 = v % bh, id = N(Math.floor((px + (row & 1) * (bw / 2)) / bw) * 3.7 + .5, (Y * 2 + row) * 2.9 + .5); let k = 1 + id * 1.6 + (1 - v / 32) * 1.5 + b * .5; if (u < 1 || w2 < 1) k = 0; else if (w2 === 1 || u === 1) k += .8; if (v < 3) k = 4 - (v === 2 ? 3 : 0); if (v > 28) k -= 1; c = th.face[clamp(Math.floor(k), 0, 4)];
          if (grave && N(px / 6, seed % 97) * 26 - 6 > v - 2 && v > 0 && N(px / 2, py / 2) > .38) c = RAMP.leaf[clamp(Math.floor(N(px / 2, py / 3) * 4), 1, 3)];
        } else if (edge) { c = th.top[clamp(Math.floor(N(px / 6, py / 6) * 3.4 + b * .8), 0, 2)]; if (open(X, Y - 1) && j < 2) c = th.face[j ? 1 : 3]; if (open(X - 1, Y) && i < 1) c = th.face[2]; if (open(X + 1, Y) && i > 14) c = th.face[2]; }
        else c = th.void;
        const q = rgb(c), o = ((ty * TS + j) * w * TS + tx * TS + i) * 4; D[o] = q[0]; D[o + 1] = q[1]; D[o + 2] = q[2]; D[o + 3] = 255;
      }
    }
    g.putImageData(im, x0 * TS, y0 * TS);
  };
  for (const a of [...W.links, ...W.rooms]) { const x = Math.max(0, a.x - 2), y = Math.max(0, a.y - 3); block(x, y, Math.min(MW - x, a.w + 4), Math.min(MH - y, a.h + 5)); }
  // small ground dressing
  const q = rng(seed + 5); for (const r of W.rooms) for (let i = 0; i < r.w * r.h * .22; i++) { const x = Math.floor((r.x + q() * r.w) * TS), y = Math.floor((r.y + q() * r.h) * TS), t = Math.floor(x / TS) + Math.floor(y / TS) * MW; if (W.t[t] !== T_FLOOR || W.haz[t]) continue; const k = q();
    if (grave && k < .72) { const G = RAMP.leaf; for (let b = 0; b < 3; b++) { g.fillStyle = G[2 + (b === 1)]; const h = 2 + Math.floor(q() * 4); g.fillRect(x + b * 2 - 2, y - h, 1, h); } if (q() < .1) { g.fillStyle = pickR(['#c9d8ff', '#d6a7e8', '#ffe9a3'], q); g.fillRect(x, y - 6, 2, 2); } }
    else if (k > .72 && k < .75) { g.save(); g.translate(x, y); g.rotate(q() * 6); g.globalAlpha = .7; g.imageSmoothingEnabled = false; g.drawImage(boneBit, -6, -4); g.restore(); }
    else { g.fillStyle = th.path[1]; g.fillRect(x, y, 3, 2); g.fillStyle = th.path[4]; g.fillRect(x, y, 2, 1); } }
  W.ground = cv; W.gctx = g;
}
// ---------- collision ----------
function boxFree(x, y, h, fly) { const f = fly ? flyBlock : solidAt; return !(f(x - h, y - h * .6) || f(x + h, y - h * .6) || f(x - h, y + h * .6) || f(x + h, y + h * .6)); }
function moveBody(e, dx, dy, fly) { // returns true if a wall was hit
  const h = Math.min(e.r, 8) * .85; if (!boxFree(e.x, e.y, h, fly)) unstick(e, h, fly); const n = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) / 6)); let hit = false; dx /= n; dy /= n;
  for (let i = 0; i < n; i++) { if (boxFree(e.x + dx, e.y, h, fly)) e.x += dx; else { hit = true; slide(e, dx, 0, h, fly); } if (boxFree(e.x, e.y + dy, h, fly)) e.y += dy; else { hit = true; slide(e, 0, dy, h, fly); } } return hit;
}
// a body that grew or was pushed into a wall is moved to the nearest spot it fits
function unstick(e, h, fly) { for (let r = 1; r <= 40; r++) for (let i = 0; i < 16; i++) { const x = e.x + Math.cos(i * TAU / 16) * r, y = e.y + Math.sin(i * TAU / 16) * r; if (boxFree(x, y, h, fly)) { e.x = x; e.y = y; return; } } }
// round off corners: if a small sidestep would clear the obstacle, take it
function slide(e, dx, dy, h, fly) { const m = Math.min(1, Math.abs(dx || dy)); if (m < .05) return; for (let k = 2; k <= 9; k += 2) for (const s of [-1, 1]) { const sx = dy ? s * k : 0, sy = dx ? s * k : 0; if (boxFree(e.x + sx + Math.sign(dx) * 2, e.y + sy + Math.sign(dy) * 2, h, fly) && boxFree(e.x + Math.sign(sx) * m, e.y + Math.sign(sy) * m, h, fly)) { e.x += Math.sign(sx) * m; e.y += Math.sign(sy) * m; return; } } }
function sight(a, b) { const d = dist(a, b), n = Math.ceil(d / 7); for (let i = 1; i < n; i++) if (solidAt(lerp(a.x, b.x, i / n), lerp(a.y, b.y, i / n))) return false; return true; }
// distance field from the players, used by walkers that cannot see their target
function buildFlow(r, from) {
  const F = W.flow || (W.flow = new Int16Array(MW * MH)); F.fill(-1); const q = from.map(p => Math.floor(p.y / TS) * MW + Math.floor(p.x / TS)); for (const k of q) F[k] = 0;
  for (let i = 0; i < q.length; i++) { const c = q[i], x = c % MW, y = c / MW | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Y = y + dy, k = Y * MW + X; if (X < r.x || Y < r.y || X >= r.x + r.w || Y >= r.y + r.h || F[k] >= 0 || W.t[k] !== T_FLOOR) continue; F[k] = F[c] + 1; q.push(k); } }
}
function flowDir(e) { const F = W.flow, x = Math.floor(e.x / TS), y = Math.floor(e.y / TS); if (!F) return null; let best = F[y * MW + x], b = null; if (best < 0) best = 9999; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { if (!i && !j) continue; const k = (y + j) * MW + x + i, v = F[k]; if (v < 0 || v >= best) continue; if (i && j && (F[y * MW + x + i] < 0 || F[(y + j) * MW + x] < 0)) continue; best = v; b = [i, j]; } if (!b) return null; return Math.atan2((y + b[1]) * TS + 8 - e.y, (x + b[0]) * TS + 8 - e.x); }
function randomSpot(r, away = 90) { for (let i = 0; i < 80; i++) { const x = irnd(r.x + 1, r.x + r.w - 2), y = irnd(r.y + 1, r.y + r.h - 2); if (W.t[y * MW + x] !== T_FLOOR || W.haz[y * MW + x]) continue; const p = { x: x * TS + 8, y: y * TS + 8 }; if (G.players.some(q => dist(p, q) < away)) continue; return p; } return roomC(r); }
