'use strict';
// ---------- jointed characters: the player, humanoid foes and beasts ----------
const cloth = (c, x, y0, y1, w0, w1, R, t, sway, rag = 2) => { // hanging cloth, drawn row by row
  const n = y1 - y0; for (let pass = 0; pass < 2; pass++) for (let i = 0; i <= n; i++) { const k = i / n, w = lerp(w0, w1, k), ox = x + Math.sin(t * 4 + k * 2.2) * sway * k - sway * k * .6; const l = Math.round(ox - w / 2), W = Math.round(w), y = Math.round(y0 + i); if (!pass) { c.fillStyle = INK; c.fillRect(l - 1, y, W + 2, i === n ? 1 : 2); } else { c.fillStyle = R[1]; c.fillRect(l, y, W, 1); c.fillStyle = R[2]; c.fillRect(l, y, Math.ceil(W * .4), 1); c.fillStyle = R[3]; c.fillRect(l, y, 1, 1); if (i > n - rag) { c.fillStyle = INK; for (let q = l + 1; q < l + W; q += 4) c.fillRect(q, y, 2, 1); } } }
};
/* o: g geometry, head, headBack, jaw, torso, armF armB legs (ramps), weapon, shield, t, move 0..1, aim, atk 0..1 or -1, arc, dir, kind,
   headless, soul, extras {cape robe scarf paul wings halo}, eye, jawOpen, squash, float */
function drawHuman(c, x, y, o) {
  const g = o.g, flip = Math.cos(o.aim) < 0, la = flip ? Math.PI - o.aim : o.aim, up = Math.sin(o.aim) < -.55, A = Math.atan2(Math.sin(la), Math.cos(la)), X = o.extras || {}, t = o.t;
  c.save(); c.translate(Math.round(x), Math.round(y)); if (o.scale) c.scale(o.scale, o.scale); c.scale(flip ? -1 : 1, 1); if (o.squash) c.scale(1 + o.squash, 1 - o.squash); if (o.spin) { c.translate(0, -g.leg); c.rotate(o.spin); c.translate(0, g.leg); }
  const ph = t * (o.gait || 11), mv = o.move, bob = Math.abs(Math.sin(ph)) * 1.4 * mv + (1 - mv) * Math.sin(t * 3) * .6, fl = o.float ? 3 + Math.sin(t * 3) * 1.5 : 0;
  const hip = -g.leg - fl, sh = hip - g.th + 3 - bob * .5, nk = hip - g.th + 2 - bob, lean = mv * 1.2 + (o.atk >= 0 ? 1.5 * Math.sin(Math.min(1, o.atk) * Math.PI) : 0);
  if (X.wings) for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const a = -2.6 + i * .42 + Math.sin(t * 2.5) * .1; limb(c, s * 2, sh + 2, s * 2 + s * -Math.cos(a) * (17 - i * 2.5), sh + 2 + Math.sin(a) * (15 - i * 2), 1, X.wings); }
  if (X.cape) cloth(c, -g.tw * .22 - mv * 2, sh - 1, -1 - fl, g.tw * .7, g.tw * 1.05, X.cape, t, 2.5 + mv * 3, 3);
  if (X.scarf) for (let i = 9; i >= 0; i--) { c.fillStyle = i > 7 ? X.scarf[1] : X.scarf[3]; const sx = -3 - i * (1.2 + mv * .9), sy = nk + 1 + i * (1 - mv * .55) + Math.sin(t * 9 - i * .7) * (1 + i * .18); c.fillRect(Math.round(sx) - 1, Math.round(sy) - 1, 3, 3); }
  // weapon hand
  const sF = [g.tw * .36 + lean * .5, sh + 1], sB = [-g.tw * .38 + lean * .5, sh + 1]; let wa = A * .75 - .55 + Math.sin(t * 3) * .05, reach = .8;
  if (o.atk >= 0) { const q = ease(clamp(o.atk, 0, 1)); if (o.kind === 'thrust') { wa = A; reach = .3 + Math.sin(q * Math.PI) * 1.2; } else if (o.kind === 'arrow' || o.kind === 'bolt') { wa = A; reach = o.kind === 'arrow' ? .95 : .6 + q * .5; } else { wa = A + (q - .5) * (o.arc || 2) * (o.dir || 1); reach = 1; } } else if (o.kind === 'arrow') wa = A * .9 + .1;
  if (o.hold !== undefined) { wa = A + o.hold; reach = 1; }
  const hx = sF[0] + Math.cos(wa) * g.arm * reach, hy = sF[1] + 2 + Math.sin(wa) * g.arm * reach, mx = (sF[0] + hx) / 2 - 1, my = (sF[1] + hy) / 2 + 2;
  const drawArm = () => { if (o.weapon) blitRot(c, o.weapon, hx, hy, wa, o.wscale || 1, (o.dir || 1) < 0 && o.atk >= 0 ? -1 : 1); limb(c, sF[0], sF[1], mx, my, g.lr, o.armF); limb(c, mx, my, hx, hy, g.lr, o.armF); if (g.lr >= 2) blit(c, boulder(Math.round(g.lr + 1.5), o.armFn || 'bone', 9), hx, hy); if (X.paul) blit(c, X.paul, sF[0], sF[1]); };
  const armFirst = A < -.7; if (armFirst) drawArm();
  // off hand
  const bs = Math.sin(ph) * 3 * mv, bx = o.shield ? g.tw * .3 + 3 : sB[0] - 1 - bs * .6, by = o.shield ? sh + g.arm * .55 : sB[1] + g.arm * .85;
  if (!o.shield) { limb(c, sB[0], sB[1], sB[0] - 2, sB[1] + g.arm * .45, g.lr, o.armB); limb(c, sB[0] - 2, sB[1] + g.arm * .45, bx, by, g.lr, o.armB); if (g.lr >= 2) blit(c, boulder(Math.round(g.lr + 1.5), o.armBn || 'bone', 4), bx, by); }
  // legs
  if (X.robe) cloth(c, lean * .3, hip - 2, -1 - fl * .3, g.tw * .72, g.tw * 1.08, X.robe, t, 1 + mv * 2.5, 2);
  else for (const s of [-1, 1]) { const f = ph + (s > 0 ? Math.PI : 0), fx = s * g.tw * (g.lr > 1.5 ? .28 : .2) + Math.sin(f) * g.leg * .55 * mv + .5, fy = -Math.max(0, Math.cos(f)) * 2.5 * mv - 1, kx = s * g.tw * (g.lr > 1.5 ? .25 : .18) + Math.sin(f) * g.leg * .3 * mv + 1.2; limb(c, s * g.tw * (g.lr > 1.5 ? .2 : .16), hip - 1, kx, (hip + fy) / 2, g.lr, o.legs); limb(c, kx, (hip + fy) / 2, fx, fy, g.lr, o.legs); c.fillStyle = INK; c.fillRect(Math.round(fx) - 1, Math.round(fy) - 1, 4 + (g.lr | 0), 3); c.fillStyle = o.legs[3]; c.fillRect(Math.round(fx), Math.round(fy) - 1, 2 + (g.lr | 0), 2); }
  blit(c, o.torso, lean * .4, hip + 1 - bob * .5);
  if (o.soul && !up) flame(c, lean * .4 - .5, hip + 1 + o.torso.fy + 1, g.tw * .14 + .6, o.soul, t);
  if (X.paul) blit(c, X.paul, sB[0], sB[1]);
  // head
  const hy0 = nk + 1, hx0 = lean * .8 + 1;
  if (o.headless) flame(c, hx0, hy0 - 3, 2.6, o.soul || '#5fe3d0', t);
  else {
    const H = up && o.headBack ? o.headBack : o.head, tl = Math.sin(ph) * .06 * mv + (o.tilt || 0); c.save(); c.translate(Math.round(hx0), Math.round(hy0)); if (Math.abs(tl) > .03) c.rotate(tl);
    if (o.jaw && !up) blit(c, o.jaw, 1, (o.jawOpen ? 1.5 + Math.sin(t * 24) : 0) + 0);
    c.drawImage(H, -Math.round(H.ax), -Math.round(H.ay));
    if (H.eyes.length && o.eye) { const bl = (t % 4) > 3.86; if (!bl) for (const [ex, ey] of H.eyes) { c.fillStyle = o.eye; c.fillRect(ex - Math.round(H.ax), ey - Math.round(H.ay), 2, 2); c.fillStyle = '#fff'; c.fillRect(ex - Math.round(H.ax) + 1, ey - Math.round(H.ay), 1, 1); } }
    if (X.halo) { c.strokeStyle = X.halo; c.lineWidth = 1.5; c.beginPath(); c.ellipse(0, -H.ay + 7 + Math.sin(t * 3), 9, 3, 0, 0, TAU); c.stroke(); }
    c.restore();
  }
  if (o.shield) { limb(c, sB[0], sB[1], bx, by, g.lr, o.armB); blitRot(c, o.shield, bx + Math.cos(A) * 2, by + Math.sin(A) * 3, 0, .82 + (X.bigShield ? .2 : 0), .82 + (X.bigShield ? .2 : 0)); }
  if (!armFirst) drawArm();
  c.restore();
}
function flame(c, x, y, r, col, t) { const h = Math.max(4, Math.round(r * 3.6)); for (let i = 0; i < h; i++) { const k = i / (h - 1), w = Math.max(1, Math.round(r * 2 * (k < .62 ? Math.pow(k / .62, .8) : Math.sqrt(Math.max(.15, 1 - ((k - .62) / .42) ** 2))))), ox = Math.sin(t * 11 + k * 4) * (1 - k) * r * .45; c.fillStyle = col; c.fillRect(Math.round(x - w / 2 + ox), Math.round(y + r - h + 1 + i), w, 1); if (k > .55 && k < .95 && w > 2) { c.fillStyle = '#fff'; c.fillRect(Math.round(x - w / 4 + ox), Math.round(y + r - h + 1 + i), Math.max(1, w >> 1), 1); } } }

// ---------- player look from form + equipment ----------
const DRESS = { knight: ['helm', 'helm', 'greathelm'], mage: ['hood', 'hood', 'lich'], assassin: ['hood', 'hood', 'hood'], berserker: ['', 'horns', 'horns'] };
const lookOf = (form, eq) => { // eq: slot -> item id
  const f = FORMS[form], g = f.g, it = s => eq[s] && ITEMS[eq[s]], sk = it('skull'), rb = it('ribs'), la = it('larm'), ra = it('rarm'), lg = it('legs'), wp = eq.weapon || 'boneClub', k = f.stage - 3, br = f.br;
  const dress = br ? DRESS[br][k] : '', dr = br === 'assassin' ? 'shade' : 'robe', sr = sk ? sk.ramp : 'bone', ss = sk ? sk.style : '';
  const o = { g: { ...g, lr: g.lr }, head: headSprite(g.hw, g.hh, sr, ss, dress, false, dr), headBack: headSprite(g.hw, g.hh, sr, ss, dress, true, dr), jaw: jawSprite(g.hw, sr), torso: torsoSprite(g.tw, g.th, rb ? rb.ramp : 'bone', rb ? rb.style : 'plain'), armF: RAMP[ra ? ra.ramp : 'bone'], armFn: ra ? ra.ramp : 'bone', armB: RAMP[la ? la.ramp : 'bone'], armBn: la ? la.ramp : 'bone', legs: RAMP[lg ? lg.ramp : 'bone'], weapon: weaponSprite(wp), kind: ITEMS[wp].w.kind, soul: f.soul, eye: f.soul, extras: {} };
  const X = o.extras;
  if (br === 'knight') { o.shield = shieldSprite(k === 2 ? 1 : 0); X.paul = pauldron(3 + k, k === 2 ? 'gold' : 'iron', 0); if (k > 0) X.cape = k === 2 ? RAMP.gold : RAMP.blood; X.bigShield = k > 0; if (k === 2) X.halo = '#ffe08a'; }
  if (br === 'mage') { X.robe = RAMP.robe; o.float = 1; if (k > 0) X.cape = RAMP.curse; if (k === 2) X.halo = '#cfa8ff'; }
  if (br === 'assassin') { X.scarf = k === 2 ? RAMP.leaf : RAMP.blood; if (k > 0) X.cape = RAMP.shade; if (k === 2) X.wings = RAMP.shade; }
  if (br === 'berserker') { X.paul = pauldron(3 + k, k === 2 ? 'dragon' : 'old', 1); if (k === 2) X.wings = RAMP.old; }
  return o;
};
function previewSkelly(cv, form, eq, t, opt = {}) { const g = cv.getContext('2d'), L = opt.look || lookOf(form, eq); g.imageSmoothingEnabled = false; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.ellipse(cv.width / 2, cv.height - 8, L.g.tw * .8, 3.5, 0, 0, TAU); g.fill(); drawHuman(g, cv.width / 2 - 2, cv.height - 8, { ...L, t, move: opt.move || 0, aim: opt.aim ?? .15, atk: -1 }); }

// ---------- foes ----------
const HUM = {
  zombie: { g: { leg: 9, arm: 9, tw: 13, th: 12, hw: 13, hh: 12, lr: 1.5 }, r: ['flesh', 'flesh', 'wood'], st: 'armor', tr: 'wood', eye: '#ffd76a', gait: 5, hold: .1 },
  warrior: { g: { leg: 9, arm: 9, tw: 13, th: 11, hw: 14, hh: 12, lr: 1 }, r: ['bone', 'bone', 'bone'], tr: 'old', st: 'band', wp: 'rustSword', dress: 'helm', eye: '#ffb84d' },
  archer: { g: { leg: 9, arm: 9, tw: 11, th: 11, hw: 13, hh: 12, lr: 1 }, r: ['bone', 'bone', 'old'], tr: 'old', wp: 'soulBow', kind: 'arrow', dress: 'hood', dr: 'leaf', eye: '#a6ff8a', ws: .8 },
  mage: { g: { leg: 9, arm: 9, tw: 12, th: 11, hw: 14, hh: 12, lr: 1 }, r: ['bone', 'robe', 'robe'], tr: 'robe', st: 'armor', wp: 'skullStaff', kind: 'bolt', dress: 'hood', dr: 'robe', eye: '#cfa8ff', robe: 'robe', float: 1 },
  guardian: { g: { leg: 9, arm: 10, tw: 17, th: 14, hw: 14, hh: 12, lr: 2 }, r: ['iron', 'iron', 'iron'], tr: 'iron', st: 'plate', wp: 'boneAxe', dress: 'helm', shield: 0, eye: '#8fd6ff', paul: ['iron', 4], ws: .85, gait: 7 },
  knight: { g: { leg: 11, arm: 11, tw: 16, th: 14, hw: 14, hh: 12, lr: 2 }, r: ['iron', 'iron', 'iron'], tr: 'curse', st: 'plate', wp: 'greatsword', dress: 'helm', eye: '#ff6b57', paul: ['iron', 4], cape: 'blood', ws: .8, gait: 8 },
  gnaw: { g: { leg: 11, arm: 15, tw: 28, th: 22, hw: 20, hh: 17, lr: 3 }, r: ['flesh', 'flesh', 'wood'], tr: 'flesh', st: 'armor', eye: '#ffd76a', gait: 5, hold: .1 },
  warden: { g: { leg: 16, arm: 16, tw: 25, th: 20, hw: 19, hh: 17, lr: 3 }, r: ['iron', 'iron', 'iron'], tr: 'gold', st: 'plate', wp: 'greatsword', dress: 'horns', eye: '#ffb84d', paul: ['iron', 6], cape: 'leaf', ws: 1.35, gait: 7 },
  cursedKnight: { g: { leg: 15, arm: 14, tw: 20, th: 18, hw: 17, hh: 15, lr: 2.5 }, r: ['iron', 'iron', 'iron'], tr: 'curse', st: 'plate', wp: 'greatsword', dress: 'greathelm', shield: 3, eye: '#ff6b57', paul: ['curse', 5], cape: 'curse', ws: 1.1, gait: 9, bigShield: 1 },
  keeper: { g: { leg: 8, arm: 8, tw: 13, th: 12, hw: 14, hh: 12, lr: 1 }, r: ['bone', 'bone', 'wood'], tr: 'wood', st: 'armor', dress: 'hood', dr: 'wood', eye: '#ffd76a', robe: 'wood' },
  merchant: { g: { leg: 8, arm: 8, tw: 15, th: 12, hw: 15, hh: 13, lr: 1 }, r: ['old', 'old', 'blood'], tr: 'blood', st: 'armor', dress: 'crown', eye: '#7ee06a', robe: 'blood' },
  collector: { g: { leg: 9, arm: 9, tw: 12, th: 12, hw: 14, hh: 12, lr: 1 }, r: ['spirit', 'spirit', 'robe'], tr: 'robe', st: 'armor', dress: 'hood', dr: 'robe', eye: '#5fe3d0', robe: 'robe', float: 1 },
  smith: { g: { leg: 8, arm: 11, tw: 18, th: 13, hw: 14, hh: 12, lr: 2 }, r: ['rock', 'rock', 'rock'], tr: 'wood', st: 'armor', wp: 'boneAxe', eye: '#ff8a4a', ws: .8 }
};
const _hum = {};
function humLook(k) {
  if (_hum[k]) return _hum[k]; const h = HUM[k], hr = k === 'zombie' || k === 'gnaw' ? 'flesh' : k === 'collector' ? 'spirit' : 'bone', g = h.g, dress = h.dress || '';
  const o = { g, head: headSprite(g.hw, g.hh, hr, '', dress, false, h.dr), headBack: headSprite(g.hw, g.hh, hr, '', dress, true, h.dr), jaw: jawSprite(g.hw, hr), torso: torsoSprite(g.tw, g.th, h.tr, h.st), armF: RAMP[h.r[0]], armFn: h.r[0], armB: RAMP[h.r[1]], armBn: h.r[1], legs: RAMP[h.r[2]], weapon: h.wp ? weaponSprite(h.wp) : null, wscale: h.ws, kind: h.kind, eye: h.eye, gait: h.gait, float: h.float, extras: { cape: h.cape && RAMP[h.cape], robe: h.robe && RAMP[h.robe], paul: h.paul && pauldron(h.paul[1], h.paul[0], 0), bigShield: h.bigShield }, shield: h.shield !== undefined ? shieldSprite(h.shield) : null };
  if (h.hold !== undefined) o.hold = h.hold; return _hum[k] = o;
}
// e: x y t aim move atk arc dir z(height)
const DRAW = {
  human(c, e, k) { drawHuman(c, e.x, e.y - (e.z || 0), { ...humLook(k), t: e.t, move: e.move, aim: e.aim, atk: e.atk, arc: e.arc, dir: e.dir, jawOpen: e.atk >= 0 || e.wind, scale: e.sc, ...(e.wind && HUM[k].hold === undefined && !HUM[k].kind ? { hold: -1.5 * (e.dir || 1) } : {}), ...(e.noShield ? { shield: null } : {}), ...(e.soul2 ? { soul: e.soul2, eye: e.soul2 } : {}) }); },
  ghost(c, e) { const s = ghostSprite, b = Math.sin(e.t * 3) * 2; c.save(); c.globalAlpha *= e.fade ?? .85; c.translate(Math.round(e.x), Math.round(e.y - 5 + b - (e.z || 0))); c.scale((Math.cos(e.aim) < 0 ? -1 : 1) * (e.sc || 1), (e.sc || 1) * (1 + Math.sin(e.t * 6) * .04)); c.drawImage(s, -s.ax, -s.ay); c.restore(); },
  spider(c, e) { const f = Math.cos(e.aim) < 0 ? -1 : 1, k = e.sc || 1; c.save(); c.translate(Math.round(e.x), Math.round(e.y - 6 - (e.z || 0))); c.scale(f * k, k); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const a = (i - 1.5) * .5, st = Math.sin(e.t * 20 + i * 1.7 + (s > 0 ? 3 : 0)) * 2.4 * e.move, fx = Math.sin(a) * 15 + st + 1, fy = s > 0 ? 7 + Math.cos(a) * 1.5 : -1 - Math.cos(a) * 3; const kx = fx * .62, ky = fy - 8; limb(c, Math.sin(a) * 4, 0, kx, ky, .5, RAMP.bone); limb(c, kx, ky, fx, fy, .5, RAMP.bone); } blit(c, spiderBody(), -2, 0 + Math.sin(e.t * 10) * .6); c.restore(); },
  hound(c, e) { const f = Math.cos(e.aim) < 0 ? -1 : 1, k = e.sc || 1, r = e.t * 16; c.save(); c.translate(Math.round(e.x), Math.round(e.y - (e.z || 0))); c.scale(f * k, k); for (const [lx, p] of [[-9, 0], [7, 2.2], [-7, 3.4], [9, 5.2]]) { const s = Math.sin(r + p) * 5 * e.move, l = Math.max(0, Math.cos(r + p)) * 2 * e.move; limb(c, lx, -9, lx - 1.5 + s * .4, -5, .8, RAMP.old); limb(c, lx - 1.5 + s * .4, -5, lx + s, -1 - l, .8, RAMP.bone); } const b = Math.sin(r) * e.move; blit(c, houndBody, 0, -10 + b); blit(c, houndHead, 10, -14 - b + (e.wind ? 3 : 0)); c.restore(); },
  golem(c, e, big) { const f = Math.cos(e.aim) < 0 ? -1 : 1, k = (big ? 1.7 : 1) * (e.sc || 1), w = Math.sin(e.t * (big ? 5 : 6)) * e.move; c.save(); c.translate(Math.round(e.x), Math.round(e.y - (e.z || 0))); c.scale(f * k, k); if (e.roll) { c.translate(0, -14); c.rotate(e.t * 12); blit(c, boulder(13, big ? 'old' : 'rock', 5), 0, 0); c.restore(); return; }
    const up = e.wind ? 16 : e.atk >= 0 ? -4 : 0; blit(c, boulder(4, 'rock', 1), -6 + w * 3, -3 - Math.max(0, w) * 2); blit(c, boulder(4, 'rock', 2), 7 - w * 3, -3 - Math.max(0, -w) * 2); blit(c, boulder(6, 'rock', 3), -15, -11 - up - w); blit(c, boulder(11, big ? 'old' : 'rock', 4), 0, -17 + Math.abs(w)); if (big && e.plates > 0) { for (let i = 0; i < e.plates; i++) blit(c, shieldSprite(2), -8 + i * 8, -16); }
    const h = headSprite(12, 10, 'bone'); blit(c, h, 5, -21 + Math.abs(w)); c.fillStyle = big ? '#ffb84d' : '#ff6b57'; for (const [x, y] of h.eyes) c.fillRect(5 + x - Math.round(h.ax), -21 + Math.round(Math.abs(w)) + y - Math.round(h.ay), 2, 2); blit(c, boulder(7, 'rock', 6), 15, -10 - up + w); c.restore(); }
};
function drawFoeBody(c, e) { const k = e.id; if (HUM[k]) DRAW.human(c, e, k); else if (k === 'golemBoss') DRAW.golem(c, e, true); else DRAW[k](c, e); }
const poseFoe = (id, t) => ({ id, x: 0, y: 0, t, aim: .2, move: 0, atk: -1, dir: 1, plates: 3, sc: 1 });
function previewFoe(cv, id, t, known = true) { const g = cv.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = false; g.clearRect(0, 0, cv.width, cv.height); const e = poseFoe(id, t); const sm = { golemBoss: .75, warden: .85 }[id] || 1; g.save(); g.translate(cv.width / 2, cv.height - 7); g.scale(sm, sm); drawFoeBody(g, e); g.restore(); if (!known) { g.globalCompositeOperation = 'source-in'; g.fillStyle = '#05060a'; g.fillRect(0, 0, cv.width, cv.height); g.globalCompositeOperation = 'source-over'; } }
