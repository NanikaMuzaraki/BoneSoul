// ---------- the music. Nothing is recorded: every note is written down here and played by small instruments made on the spot ----------
import { G, SET } from './state.js';
import { clamp, rng } from './util.js';
import { Snd } from './audio.js';
const SCALES = { minor: [0, 2, 3, 5, 7, 8, 10], dorian: [0, 2, 3, 5, 7, 9, 10], phrygian: [0, 1, 3, 5, 7, 8, 10], major: [0, 2, 4, 5, 7, 9, 11], lydian: [0, 2, 4, 6, 7, 9, 11], mixo: [0, 2, 4, 5, 7, 9, 10], harmonic: [0, 2, 3, 5, 7, 8, 11], hijaz: [0, 1, 4, 5, 7, 8, 10] };
// k: the home note. m: the mode. t: tempo. c: the chord of each bar, as steps of the scale. a, b: the tune, sixteen eighths each. A digit or letter is a step of the scale
// (7 is the home note an octave up, a is 10), - holds the note and . is a rest. The tune goes a a b a, rests for a while, and comes back.
// lead, arp: which instrument. p: the arpeggio, as notes of the chord. bass: where the low notes fall. pad: the held chord. amb: what else can be heard there. dr: a quiet pulse
export const SONGS = {
  menu: { k: 57, m: 'minor', t: 66, c: [0, 5, 3, 4], a: '7---4-2-3---2---', b: '9---8-7-4---5-4-', lead: 'box', arp: 'harp', p: '0.1.2.3.2.1.0.1.', bass: '0', pad: 'choir', amb: 'wind' },
  graveyard: { k: 57, m: 'dorian', t: 76, c: [0, 0, 3, 4], a: '4-2-0---2-3-4---', b: '7-6-4-3-4-2-0---', lead: 'flute', arp: 'harp', p: '0.2.1.2.3.2.1.2.', bass: '0.....4.', pad: 'warm', amb: 'crickets' },
  heights: { k: 60, m: 'lydian', t: 80, c: [0, 1, 4, 0], a: '4-7---9-8-7---4-', b: 'b---a-9-7-8-9---', lead: 'flute', arp: 'harp', p: '0123432101234321', bass: '0', pad: 'warm', amb: 'wind' },
  crypt: { k: 52, m: 'phrygian', t: 62, c: [0, 1, 0, 6], a: '7-----8-7-----4-', b: '5---4---1-----0-', lead: 'glass', arp: 'low', p: '0.......2.......', bass: '0.......0.....1.', pad: 'dark', amb: 'drips' },
  hallowmere: { k: 57, m: 'dorian', t: 84, c: [0, 3, 6, 4], a: '4-4-5-4-2-0-2---', b: '7-7-8-7-6-4-5-4-', lead: 'fiddle', arp: 'pluck', p: '0.12..120.12..12', bass: '0...4...', pad: 'warm', amb: 'town' },
  home: { k: 60, m: 'major', t: 88, c: [0, 5, 3, 4], a: '4-.2.4.7-.5.4.2.', b: '9-.7.5.4-.2.1.0-', lead: 'box', arp: 'pluck', p: '0..2.1..0..2.1..', bass: '0.......4.......', pad: 'warm', amb: 'hearth' },
  forest: { k: 55, m: 'dorian', t: 82, c: [0, 6, 3, 0], a: '0-2-4-5-4---2-1-', b: '7---6-5-4-2-4---', lead: 'reed', arp: 'harp', p: '0.2.3.2.1.2.4.2.', bass: '0.....2.', pad: 'warm', amb: 'birds' },
  moss: { k: 50, m: 'dorian', t: 70, c: [0, 0, 4, 3], a: '4.7.....6.4.....', b: '9.8.7...4.......', lead: 'marimba', arp: 'marimba', p: '0..1..2...1..3..', bass: '0', pad: 'dark', amb: 'drips' },
  quarry: { k: 50, m: 'mixo', t: 78, c: [0, 6, 3, 0], a: '0---0-2-4---2---', b: '7---6-4-3-2-0---', lead: 'horn', arp: 'pluck', p: '0...2...0...3...', bass: '0...0.4.', pad: 'warm', amb: 'hammer', dr: 1 },
  fen: { k: 53, m: 'minor', t: 64, c: [0, 5, 2, 6], a: '4-----3-2-----0-', b: '7---5---4-2---1-', lead: 'reed', arp: 'harp', p: '0..2..4..2..1...', bass: '0', pad: 'choir', amb: 'frogs' },
  sea: { k: 53, m: 'minor', t: 60, c: [0, 5, 3, 4], a: '7---9---8---7---', b: 'b---a---9-8-7---', lead: 'glass', arp: 'harp', p: '0.1.2.3.4.3.2.1.', bass: '0', pad: 'choir', amb: 'water' },
  steeples: { k: 50, m: 'harmonic', t: 58, c: [0, 3, 4, 0], a: '7---4---5-4-3---', b: '9---7---6---7---', lead: 'organ', arp: 'glass', p: '0...2...4...2...', bass: '0', pad: 'choir', amb: 'water' },
  undertow: { k: 45, m: 'phrygian', t: 50, c: [0, 0, 1, 0], a: '7-------8-----7-', b: '4-------5---4-3-', lead: 'whale', arp: 'glass', p: '....4.......2...', bass: '0', pad: 'dark', amb: 'water' },
  docks: { k: 52, m: 'minor', t: 72, c: [0, 6, 5, 6], a: '0-0-4---3-2-0---', b: '7-7-6-4-5-4-2---', lead: 'squeeze', arp: 'pluck', p: '0..2..1.0..2..1.', bass: '0..4..', pad: 'dark', amb: 'water' },
  brine: { k: 50, m: 'harmonic', t: 88, c: [0, 0, 3, 4], a: '0-0-0-2-4---4-5-', b: '7---6-4-3-4-0---', lead: 'horn', arp: 'low', p: '0.0.0.0.0.0.0.0.', bass: '0..00...', pad: 'dark', amb: 'wind', dr: 2 },
  bay: { k: 57, m: 'major', t: 76, c: [0, 4, 5, 3], a: '4-5-7---9-7-5---', b: 'b---9-7-8---7---', lead: 'squeeze', arp: 'harp', p: '0.2.4.2.1.2.4.2.', bass: '0...4...', pad: 'warm', amb: 'waves' },
  reef: { k: 58, m: 'lydian', t: 72, c: [0, 1, 5, 4], a: '7-9-b---a-9-7---', b: '4-6-8---9---b---', lead: 'glass', arp: 'marimba', p: '0.2.3.4.3.2.1.2.', bass: '0', pad: 'choir', amb: 'water' },
  shellwrack: { k: 55, m: 'mixo', t: 80, c: [0, 6, 3, 0], a: '7---5-4-2-4-5---', b: '9-8-7-5-6---4---', lead: 'squeeze', arp: 'marimba', p: '0..2..3..2..1..2', bass: '0.....4.', pad: 'warm', amb: 'waves' },
  ash: { k: 50, m: 'hijaz', t: 72, c: [0, 1, 0, 6], a: '0---1-2-1---0---', b: '4---5-4-2-1-0---', lead: 'horn', arp: 'low', p: '0...0...1...0...', bass: '0.....0.', pad: 'dark', amb: 'forge', dr: 1 },
  slag: { k: 48, m: 'phrygian', t: 90, c: [0, 0, 1, 6], a: '0-0-1-0-3---1---', b: '7-7-5-4-3-1-0---', lead: 'reed', arp: 'low', p: '0.00.0.00.00.0.0', bass: '0.0...0.', pad: 'dark', amb: 'forge', dr: 2 },
  gale: { k: 62, m: 'mixo', t: 92, c: [0, 6, 3, 4], a: '7-8-9---b-9-8-7-', b: 'c---b-9-8-7-8---', lead: 'flute', arp: 'harp', p: '0.2.3.4.3.2.0.2.', bass: '0..4....', pad: 'warm', amb: 'wind' },
  frost: { k: 57, m: 'minor', t: 56, c: [0, 2, 5, 4], a: '7---b---a---9---', b: 'e---c---b---9---', lead: 'box', arp: 'glass', p: '0.....2.....4...', bass: '0', pad: 'choir', amb: 'wind' },
  hoar: { k: 55, m: 'harmonic', t: 66, c: [0, 5, 3, 4], a: '7-9-b-9-a---7---', b: 'e---b-9-8---7---', lead: 'glass', arp: 'box', p: '0.2.4.7.4.2.0.2.', bass: '0', pad: 'choir', amb: 'wind' },
  soul: { k: 53, m: 'major', t: 60, c: [0, 4, 5, 3], a: '4---7---6---4---', b: '9---b---a-9-7---', lead: 'organ', arp: 'harp', p: '0.1.2.3.4.3.2.1.', bass: '0', pad: 'choir', amb: 'hall' },
  ossgate: { k: 50, m: 'minor', t: 74, c: [0, 5, 6, 4], a: '0---4---5-4-2---', b: '7---9---8-6-7---', lead: 'horn', arp: 'pluck', p: '0..0..2.0..0..3.', bass: '0..0..', pad: 'choir', amb: 'hall', dr: 1 },
  ward: { k: 57, m: 'minor', t: 86, c: [0, 3, 6, 4], a: '7-6-7-4-5-4-2---', b: '9-8-7-6-7-5-4---', lead: 'fiddle', arp: 'box', p: '0.2.1.2.0.2.1.2.', bass: '0...4...', pad: 'warm', amb: 'town' },
  bellchoir: { k: 55, m: 'lydian', t: 62, c: [0, 4, 1, 0], a: '7---b---9---4---', b: 'a---9---8---6---', lead: 'bell', arp: 'bell', p: '0.......4.......', bass: '0', pad: 'choir', amb: 'hall' },
  gearwork: { k: 52, m: 'dorian', t: 104, c: [0, 0, 6, 3], a: '0.4.3.4.0.4.2.4.', b: '7.6.4.3.5.4.2.0.', lead: 'pluck', arp: 'marimba', p: '0202120202021202', bass: '0.0.4.0.', pad: 'dark', amb: 'gears', dr: 2 },
  strongvault: { k: 50, m: 'harmonic', t: 80, c: [0, 3, 4, 0], a: '0.2.4.6-7---4---', b: '9.7.6.4-5---4---', lead: 'reed', arp: 'pluck', p: '0...1.2.0...1.2.', bass: '0...0...', pad: 'dark', amb: 'gears', dr: 1 },
  hollows: { k: 57, m: 'dorian', t: 68, c: [0, 3, 0, 4], a: '4---2-0---2-3---', b: '7---5-4---3-2---', lead: 'box', arp: 'harp', p: '0.2.1.2.3.2.1.2.', bass: '0', pad: 'choir', amb: 'hearth' },
  rootdeep: { k: 48, m: 'dorian', t: 66, c: [0, 6, 0, 3], a: '0-.4-.3-.0---...', b: '7-.6-.4-.2---...', lead: 'marimba', arp: 'glass', p: '..4...2...3...1.', bass: '0..0....', pad: 'dark', amb: 'drips' },
  inkwell: { k: 56, m: 'harmonic', t: 78, c: [0, 5, 1, 4], a: '4-5-4-3-2---7---', b: '9-7-8-6-7-5-4---', lead: 'reed', arp: 'harp', p: '0.12.3.20.12.3.2', bass: '0.....4.', pad: 'choir', amb: 'hall' },
  ordeal: { k: 52, m: 'harmonic', t: 112, c: [0, 5, 3, 4], a: '7-9-b---a-9-8---', b: '4-7-9-7-8-6-4---', lead: 'box', arp: 'pluck', p: '0123212301232123', bass: '0...0.4.', pad: 'warm', amb: 'wind', dr: 1 },
  crown: { k: 55, m: 'major', t: 74, c: [0, 3, 5, 4], a: '4-5-7---7-8-9---', b: 'b---9-7-8---b---', lead: 'horn', arp: 'harp', p: '0.2.4.7.4.2.1.2.', bass: '0...4...', pad: 'choir', amb: 'wind' },
  boss: { k: 52, m: 'harmonic', t: 144, c: [0, 0, 5, 4], a: '0.0-3-2-0.0-4---', b: '7.7-6-4-5-4-3-2-', lead: 'horn', arp: 'low', p: '0.00.00.0.00.00.', bass: '0000000000000000', pad: 'dark', amb: '', dr: 4 },
  boss2: { k: 50, m: 'phrygian', t: 152, c: [0, 1, 0, 6], a: '7-8-7-4-5-4-1-0-', b: 'b---a-8-7-5-4---', lead: 'reed', arp: 'pluck', p: '0212021202120212', bass: '0.000.000.000.00', pad: 'choir', amb: '', dr: 4 },
  boss3: { k: 53, m: 'minor', t: 132, c: [0, 5, 2, 6], a: '4---4-5-7---5-4-', b: '9---8-7-b---9---', lead: 'organ', arp: 'harp', p: '0121012101210121', bass: '0.0.0.0.0.0.0.0.', pad: 'choir', amb: '', dr: 4 },
  end: { k: 60, m: 'major', t: 72, c: [0, 4, 5, 3], a: '4-5-7---9-7-5-4-', b: 'b---9-7-8-9-7---', lead: 'flute', arp: 'harp', p: '0.2.4.7.4.2.1.2.', bass: '0...4...', pad: 'choir', amb: 'birds' }
};
const pitch = m => 440 * 2 ** ((m - 69) / 12), stepOf = c => parseInt(c, 16);
// ---------- the instruments: each is a few oscillators, a filter and a shape in time ----------
const voice = (c, type, f, t, d, out, v, det = 0) => { const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); o.detune.value = det; g.gain.value = v; o.connect(g); g.connect(out); o.start(t); o.stop(t + d); return o; };
const swell = (c, t, d, a, v, hold) => { const g = c.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + a); if (hold) { g.gain.setValueAtTime(v, t + Math.max(a, d * .7)); g.gain.linearRampToValueAtTime(.0001, t + d); } else g.gain.exponentialRampToValueAtTime(.0001, t + d); return g; };
const lowp = (c, f, q = .7) => { const l = c.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = f; l.Q.value = q; return l; };
const quaver = (c, o, t, d, rate, deep) => { const l = c.createOscillator(), g = c.createGain(); l.frequency.value = rate; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(deep, t + Math.min(.35, d * .5)); l.connect(g); g.connect(o.frequency); l.start(t); l.stop(t + d); };
const blown = (w, a, cut, v, vr = 5, second = 0) => (c, out, f, t, d) => { d = Math.max(.22, d); const g = swell(c, t, d + .08, a, v, true), l = lowp(c, cut); l.connect(g); g.connect(out); const o = voice(c, w, f, t, d + .1, l, 1); quaver(c, o, t, d, vr, f * .006); if (second) voice(c, w, f, t, d + .1, l, second, 7); };
const struck = (parts, len, v) => (c, out, f, t) => { for (const [m, k, l] of parts) { const g = swell(c, t, len * l, .003, v * k); g.connect(out); voice(c, 'sine', f * m, t, len * l + .02, g, 1); } };
const PLAYERS = {
  flute: blown('triangle', .06, 2600, .15), reed: blown('square', .04, 1300, .075, 5.5), horn: blown('sawtooth', .07, 900, .13, 4.5, .5), fiddle: blown('sawtooth', .08, 2100, .07, 6, .4), squeeze: blown('square', .05, 1700, .05, 6.5, .8), whale: (c, out, f, t, d) => { const g = swell(c, t, d + .6, .4, .16, true); g.connect(out); const o = voice(c, 'sine', f * .94, t, d + .7, g, 1); o.frequency.linearRampToValueAtTime(f, t + d * .5); o.frequency.linearRampToValueAtTime(f * .97, t + d + .5); },
  organ: (c, out, f, t, d) => { const g = swell(c, t, d + .15, .05, .06, true); g.connect(out); for (const [m, v] of [[1, 1], [2, .6], [3, .25], [4, .3], [.5, .5]]) voice(c, 'sine', f * m, t, d + .2, g, v); },
  box: struck([[1, 1, 1], [3, .25, .4], [5.4, .1, .2]], 1.5, .13), glass: struck([[1, 1, 1], [2.02, .3, .7], [4.1, .12, .35]], 2.2, .1), bell: struck([[.5, .5, 1], [1, 1, .8], [1.19, .4, .6], [2, .45, .5], [2.74, .3, .35], [5.4, .1, .15]], 3.4, .08), marimba: struck([[1, 1, 1], [4, .3, .3], [9.2, .06, .1]], .55, .17), harp: struck([[1, 1, 1], [2, .4, .6], [3, .16, .4]], 1.1, .085), low: struck([[1, 1, 1], [2, .5, .5], [3, .2, .3]], .5, .13),
  pluck: (c, out, f, t) => { const g = swell(c, t, .5, .003, .08), l = lowp(c, 3200, 2); l.frequency.setValueAtTime(3200, t); l.frequency.exponentialRampToValueAtTime(400, t + .3); l.connect(g); g.connect(out); voice(c, 'sawtooth', f, t, .52, l, .8); voice(c, 'triangle', f, t, .52, l, .8); }
};
const PADS = { warm: ['triangle', 900, .05], dark: ['sawtooth', 340, .05], choir: ['sawtooth', 820, .026] };
const EVEN = { menu: 1.4, crypt: 1.25, frost: 1.45, sea: 1.45, reef: 1.4, hoar: 1.4, bellchoir: 1.45, hollows: 1.35, rootdeep: 1.25, heights: .8, undertow: .85, gale: .85 }; // measured, so that no area is much louder than the next
export const Music = {
  bus: null, name: '', at: 0, step: 0, heat: 0, old: [],
  setup() { // a room for the music to sound in: an echo made of noise that dies away
    const S = Snd, c = S.ctx; if (this.wet) return; this.tone = lowp(c, 18000); this.tone.connect(S.mg); const n = Math.floor(c.sampleRate * 2.1), b = c.createBuffer(2, n, c.sampleRate); for (let k = 0; k < 2; k++) { const a = b.getChannelData(k); let y = 0; for (let i = 0; i < n; i++) { y += ((Math.random() * 2 - 1) - y) * .35; a[i] = y * (1 - i / n) ** 2.6; } } const v = c.createConvolver(); v.buffer = b; this.wet = c.createGain(); this.wet.gain.value = .9; this.wet.connect(v); v.connect(this.tone);
  },
  start(name) { // the last piece fades while the next begins
    const c = Snd.ctx; if (this.bus) { const g = this.bus.g; g.gain.cancelScheduledValues(c.currentTime); g.gain.setValueAtTime(g.gain.value, c.currentTime); g.gain.linearRampToValueAtTime(0, c.currentTime + 1.4); setTimeout(() => g.disconnect(), 3600); this.bus = null; } this.name = name; this.step = 0; this.heat = 0; const K = SONGS[name]; if (!K) return;
    const g = c.createGain(), s = c.createGain(); g.gain.setValueAtTime(0, c.currentTime); g.gain.linearRampToValueAtTime(EVEN[name] || 1, c.currentTime + (K.dr === 4 ? .15 : 1.6)); s.gain.value = .32; g.connect(this.tone); g.connect(s); s.connect(this.wet); this.bus = { g }; this.at = c.currentTime + (K.dr === 4 ? .1 : .5); this.r = rng(name.length * 77 + K.k);
  },
  tick() {
    const c = Snd.ctx; if (!c || c.state !== 'running') return; this.setup(); const want = Snd.track; if (want !== this.name) this.start(want); const K = SONGS[want]; if (!K || !this.bus || !SET.music) return; if (this.at < c.currentTime - .4) this.at = c.currentTime + .05;
    const P = G.P, near = G.mode === 'play' && P && G.room && (G.room.fight.size || G.foes.some(f => !f.dead && !f.asleep && !f.boss && Math.hypot(f.x - P.x, f.y - P.y) < 130)); this.heat = clamp(this.heat + (near ? .03 : -.006), 0, 1); const under = P && P.wet ? 750 : 18000; if (under !== this.under) { this.under = under; this.tone.frequency.setTargetAtTime(under, c.currentTime, .12); }
    while (this.at < c.currentTime + .22) { this.play(K, this.step++, this.at); this.at += 30 / K.t; }
  },
  deg(K, d) { const M = SCALES[K.m], n = M.length; return K.k + M[((d % n) + n) % n] + 12 * Math.floor(d / n); },
  play(K, s, t) {
    const c = Snd.ctx, out = this.bus.g, q = 30 / K.t, i = s % 16, i8 = s % 8, bar = Math.floor(s / 8), ch = K.c[Math.floor(bar / 2) % K.c.length], sec = Math.floor(s / 16) % 12, form = ['', 'a', 'a', 'b', 'a', '', '', 'a', 'b', 'b', 'a', ''][sec], pass = Math.floor(s / 192), note = (inst, d, len, v = 1, up = 0) => { let o = out; if (v !== 1) { o = c.createGain(); o.gain.value = v; o.connect(out); } PLAYERS[inst](c, o, pitch(this.deg(K, d) + up), t, len); };
    if (i === 0) { const [w, cut, v] = PADS[K.pad], d = q * 17; for (const k of [0, 2, 4]) { const g = swell(c, t, d, q * 3, v, true), l = lowp(c, cut + this.heat * 300); l.connect(g); g.connect(out); const f = pitch(this.deg(K, ch + k) - (k === 4 ? 12 : 0)); voice(c, w, f, t, d, l, 1, -6); voice(c, w, f, t, d, l, 1, 7); } }
    if (form) { const L = K[form], x = L[i]; if (x !== '-' && x !== '.') { let n = 1; while (i + n < 16 && L[i + n] === '-') n++; let d = stepOf(x); if ((i === 0 || i === 8) && ![0, 2, 4].includes((((d - ch) % 7) + 7) % 7)) d += [1, -1].find(e => [0, 2, 4].includes((((d + e - ch) % 7) + 7) % 7)) || 0; note(K.lead, d, n * q, 1, pass % 2 && form === 'b' && !'bell,box,glass'.includes(K.lead) && K.k < 56 ? 12 : 0); } }
    const p = K.p[i]; if (p !== '.' && (sec !== 0 || i > 7)) { const k = stepOf(p); note(K.arp, ch + (k % 3) * 2 + Math.floor(k / 3) * 7, q, (form ? .62 : .95) * (i % 4 ? .85 : 1)); }
    const b = K.bass[s % K.bass.length], first = K.bass.length === 1; if (first ? i === 0 : b !== '.') { const g = swell(c, t, first ? q * 14 : q * 2.6, .01, .2, false), l = lowp(c, 420); l.connect(g); g.connect(out); const f = pitch(this.deg(K, ch + (first ? 0 : stepOf(b))) - 24); voice(c, 'triangle', f, t, q * 15, l, 1); voice(c, 'sine', f * 2, t, q * 15, l, .3); }
    this.drums(K, i, i8, t, q); this.air(K.amb, i, s, t);
  },
  drums(K, i, e, t, q) {
    const H = this.heat, D = K.dr || 0, full = D === 4, hit = (f, to, d, v) => Snd.tone(f, d, { at: t, to, v, w: 'sine', mus: 1 }), n = (d, f, v, type) => Snd.hiss(d, { at: t, f, v, type, mus: 1 });
    if (full) { if (e === 0 || e === 3 || i === 14) hit(130, 40, .22, .55); if (e === 4) { n(.16, 1500, .3); hit(210, 110, .1, .2); } n(.03, 7500, i % 2 ? .1 : .05); if (i >= 14) hit(i === 14 ? 170 : 140, 70, .16, .3); return; }
    if (D && e === 0) hit(95, 45, .2, .16 * D); if (D > 1 && e === 4) n(.06, 2200, .07); if (D > 1 && e % 2) n(.02, 6500, .03);
    if (H > .1) { if (e === 0 || e === 3) hit(110, 42, .22, .34 * H); if (e === 6) hit(150, 70, .14, .2 * H); if (e === 4) n(.09, 1300, .13 * H); if (e % 2) n(.025, 7000, .06 * H); }
  },
  air(k, i, s, t) { // the place itself, very quietly
    if (!k) return; const R = Math.random, T = (f, d, o) => Snd.tone(f, d, { at: t + R() * .2, mus: 1, w: 'sine', ...o }), H = (d, o) => Snd.hiss(d, { at: t, mus: 1, ...o });
    if (k === 'wind' && i === 0) H(4.5, { f: 300 + R() * 300, to: 260 + R() * 500, v: .05, q: 2 }); if (k === 'waves' && s % 24 === 0) H(3.6, { f: 380, to: 1300, v: .055, q: .6, type: 'lowpass' }); if (k === 'crickets' && R() < .08) for (let j = 0; j < 3; j++) T(4300, .03, { dl: j * .05, v: .012 }); if (k === 'birds' && R() < .045) { const f = 1900 + R() * 1300; for (let j = 0; j < 2 + R() * 3; j++) T(f, .07, { dl: j * .11, to: f * (1.1 + R() * .3), v: .018 }); }
    if (k === 'drips' && R() < .07) { const f = 900 + R() * 900; T(f, .09, { to: f * 1.7, v: .035 }); } if (k === 'water') { if (i === 0) H(4, { f: 220, to: 420, v: .06, type: 'lowpass' }); if (R() < .06) { const f = 260 + R() * 260; for (let j = 0; j < 3; j++) T(f * (1 + j * .2), .07, { dl: j * .07, to: f * (1.5 + j * .2), v: .025 }); } } if (k === 'frogs' && R() < .05) for (let j = 0; j < 2; j++) T(150 + R() * 50, .09, { dl: j * .14, w: 'square', to: 110, v: .014 });
    if (k === 'hearth' && R() < .16) H(.02, { f: 2500 + R() * 2000, v: .035 }); if (k === 'forge') { if (i === 0) H(4, { f: 130, v: .07, type: 'lowpass' }); if (s % 32 === 20) T(1750, .5, { v: .02 }); } if (k === 'hammer' && (s % 64 === 24 || s % 64 === 28)) { T(1350, .22, { v: .02 }); H(.03, { f: 3000, v: .04 }); } if (k === 'gears' && i % 2 === 0) H(.015, { f: i % 4 ? 3400 : 2300, v: .04 }); if (k === 'town' && s % 128 === 60) T(660, 2, { v: .015 }); if (k === 'hall' && R() < .012) T(220 * [1, 1.5, 2][Math.floor(R() * 3)], 2.6, { a: .8, v: .02 });
  }
};
const BOSSONG = { briar: 'boss2', abbess: 'boss3', king: 'boss3', ringer: 'boss', smith: 'boss2', mother: 'boss2', ninth: 'boss3', provost: 'boss', nameless: 'boss3' };
export const bossSong = id => BOSSONG[id] || 'boss';
