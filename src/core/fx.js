import { rnd, irnd, pick, TAU, ease } from './util.js';
import { RAMP, INK } from './paint.js';
import { G } from './state.js';
// ---------- short-lived visuals. They never affect the simulation ----------
export const FX = {
  l: [], solid: () => false, add(o) { if (G.sim) return; if (this.l.length < 700) { if (o.vz !== undefined) { o.y -= o.z || 0; o.vy = (o.vy || 0) * .4 - o.vz; delete o.vz; } o.z = 0; o.T = o.t; this.l.push(o); } },
  burst(x, y, n, col, sp = 90, t = .4, z = 6) { for (let i = 0; i < n; i++) { const a = rnd(TAU), s = rnd(sp * .3, sp); this.add({ k: 'sq', x, y, z, vx: Math.cos(a) * s, vy: Math.sin(a) * s * .7, vz: rnd(20, 70), g: 200, c: Array.isArray(col) ? pick(col) : col, s: irnd(1, 3), t: rnd(t * .5, t) }); } },
  bones(x, y, n, ramp = 'bone') { for (let i = 0; i < n; i++) { const a = rnd(TAU), s = rnd(20, 80); this.add({ k: 'bone', x, y, z: rnd(4, 14), vx: Math.cos(a) * s, vy: Math.sin(a) * s * .7, vz: rnd(50, 130), g: 330, c: RAMP[ramp][irnd(2, 4)], t: rnd(.6, 1), a: rnd(TAU), va: rnd(-14, 14), w: irnd(3, 6) }); } },
  ring(x, y, r, col, t = .35, w = 3) { this.add({ k: 'ring', x, y, r, c: col, t, w }); },
  slash(x, y, a, r, arc, col, dir, t = .17) { this.add({ k: 'slash', x, y, a, r, arc, c: col, dir, t }); },
  thrust(x, y, a, r, col) { this.add({ k: 'thrust', x, y, a, r, c: col, t: .15 }); },
  line(x, y, x2, y2, col, w = 2, t = .2) { this.add({ k: 'line', x, y, x2, y2, c: col, w, t }); },
  soul(x, y, col, n = 1) { for (let i = 0; i < n; i++) this.add({ k: 'soul', x: x + rnd(-5, 5), y: y + rnd(-5, 5), z: 4, vx: rnd(-10, 10), vy: 0, vz: rnd(14, 40), g: -8, c: col, t: rnd(.5, 1.1), s: 2 }); },
  smoke(x, y, n, c = '#3a4350') { for (let i = 0; i < n; i++) this.add({ k: 'smoke', x: x + rnd(-6, 6), y: y + rnd(-3, 3), z: 0, vx: rnd(-26, 26), vy: rnd(-10, 10), vz: rnd(4, 18), g: 0, c, s: rnd(2, 5), t: rnd(.3, .7) }); },
  ghost(draw, x, y, t = .28) { this.add({ k: 'ghost', draw, x, y, t }); },
  upd(dt) { for (let i = this.l.length - 1; i >= 0; i--) { const p = this.l[i]; p.t -= dt; if (p.on) { p.x = p.on.x; p.y = p.on.y - 8; } if (p.t <= 0) { this.l[i] = this.l[this.l.length - 1]; this.l.pop(); continue; } if (p.vx !== undefined) { p.x += p.vx * dt; if (p.g) p.vy += p.g * dt; const ny = p.y + p.vy * dt; if (p.g > 0 && p.vy > 0 && FX.solid(p.x, ny)) { p.vy *= -.35; p.vx *= .5; if (p.va) p.va *= .4; } else p.y = ny; } if (p.va) p.a += p.va * dt; } },
  // pass 1: lit by the scene, 2: glowing
  draw(c, pass) { for (const p of this.l) { const f = p.t / p.T; switch (p.k) {
    case 'sq': if (pass === 1) { c.fillStyle = p.c; c.fillRect(Math.round(p.x), Math.round(p.y - p.z), p.s, p.s); } break;
    case 'bone': if (pass === 1) { c.save(); c.translate(Math.round(p.x), Math.round(p.y - p.z)); c.rotate(p.a); c.fillStyle = INK; c.fillRect(-p.w / 2 - 1, -2, p.w + 2, 4); c.fillStyle = p.c; c.fillRect(-p.w / 2, -1, p.w, 2); c.restore(); } break;
    case 'smoke': if (pass === 1) { c.globalAlpha = f * .6; c.fillStyle = p.c; const s = p.s * (1.6 - f); c.fillRect(Math.round(p.x - s / 2), Math.round(p.y - p.z - s / 2), Math.round(s), Math.round(s)); c.globalAlpha = 1; } break;
    case 'soul': if (pass === 2) { c.globalAlpha = f; c.fillStyle = p.c; c.fillRect(Math.round(p.x + Math.sin(p.t * 9 + p.y) * 2), Math.round(p.y - p.z), p.s, p.s); c.globalAlpha = 1; } break;
    case 'ring': if (pass === 2) { const q = ease(1 - f); c.globalAlpha = f; c.strokeStyle = p.c; c.lineWidth = p.w * f + .6; c.beginPath(); c.ellipse(p.x, p.y, p.r * q, p.r * q, 0, 0, TAU); c.stroke(); c.globalAlpha = 1; } break;
    case 'slash': if (pass === 2) { const q = 1 - f, s = p.a - p.arc / 2 * p.dir, e = s + p.arc * p.dir * Math.min(1, q * 1.9 + .25), b = s + p.arc * p.dir * Math.max(0, q * 1.7 - .7); c.save(); c.translate(p.x, p.y); c.globalAlpha = .25 + f * .7; for (const [R, w, col] of [[p.r * .84, p.r * .26, p.c], [p.r * .93, p.r * .1, '#ffffff']]) { c.strokeStyle = col; c.lineWidth = w * (.4 + f * .6); c.beginPath(); c.arc(0, 0, R, b, e, p.dir < 0); c.stroke(); } c.restore(); c.globalAlpha = 1; } break;
    case 'thrust': if (pass === 2) { c.globalAlpha = f; c.fillStyle = p.c; c.save(); c.translate(p.x, p.y); c.rotate(p.a); c.beginPath(); c.moveTo(p.r * .2, -4 * f); c.lineTo(p.r, 0); c.lineTo(p.r * .2, 4 * f); c.fill(); c.fillStyle = '#fff'; c.fillRect(p.r * .3, -.5, p.r * .62, 1); c.restore(); c.globalAlpha = 1; } break;
    case 'line': if (pass === 2) { c.globalAlpha = f; c.strokeStyle = p.c; c.lineWidth = p.w * f + .5; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x2, p.y2); c.stroke(); c.globalAlpha = 1; } break;
    case 'ghost': if (pass === 1) { c.globalAlpha = f * .45; p.draw(c); c.globalAlpha = 1; } break;
    } } }
};
