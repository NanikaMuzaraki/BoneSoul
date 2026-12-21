'use strict';
// ---------- levels, cards, mutations, evolution, quests, achievements ----------
const xpNeed = l => Math.round(20 + l * 14 + l * l * 2.2);
function gainXP(v) { const P = G.P; P.xp += v; while (P.xp >= xpNeed(P.lvl)) { P.xp -= xpNeed(P.lvl); P.lvl++; G.run.lvl = P.lvl; G.pend.push('level'); calcStats(); heal(P.s.mhp * .08, true); FX.ring(P.x, P.y, 46, P.soulCol, .6, 5); FX.word(P.x, P.y - 20, 'LEVEL UP', P.soulCol, 1.2); Snd.play('level'); checkEvolve(); } }
const GENERAL = Object.values(ABIL).filter(a => !a.br).map(a => a.id);
function rollCards() {
  const P = G.P, pool = []; for (const k in CARDS) if ((P.cards[k] || 0) < CARDS[k].max) pool.push({ t: 'stat', id: k, w: 10 }); for (const k in SKULLUPS) if (!P.skulls[k]) pool.push({ t: 'skull', id: k, w: 4.5 }); for (const k of GENERAL) if (!P.known.includes(k)) pool.push({ t: 'abil', id: k, w: 5 }); for (const k of new Set(Object.values(P.slots))) if (k && rankOf(k) < 3) pool.push({ t: 'rank', id: k, w: 8 });
  const out = []; while (out.length < 3 && pool.length) { const c = weighted(pool, x => x.w * (out.some(o => o.t === x.t && x.t !== 'stat') ? .25 : 1)); out.push(c); pool.splice(pool.indexOf(c), 1); } return out;
}
function takeCard(c) { const P = G.P; if (c.t === 'stat') P.cards[c.id] = (P.cards[c.id] || 0) + 1; if (c.t === 'skull') P.skulls[c.id] = 1; if (c.t === 'abil') learn(c.id); if (c.t === 'rank') P.rank[c.id] = rankOf(c.id) + 1; calcStats(); if (c.id === 'marrow' || c.id === 'body') heal(20, true); }
const slotOpen = s => { const st = FORMS[G.P.form].stage; return s === 'q' || (s === 'e' && st >= 2) || (s === 'r' && st >= 4); };
function learn(id, force) { const P = G.P; if (!P.known.includes(id)) P.known.push(id); if (ABIL[id].ult) { if (force || !P.slots.r) P.slots.r = id; return; } if (Object.values(P.slots).includes(id)) return; for (const s of ['q', 'e']) if (slotOpen(s) && !P.slots[s]) { P.slots[s] = id; return; } }
function rollMuts(minR = 0) { const P = G.P, pool = Object.keys(MUTS).filter(k => !P.mut[k]), out = []; while (out.length < 3 && pool.length) { const k = weighted(pool, k => { const r = MUTS[k].r; let w = [40, 26, 16, 9, 6][r] * (r < minR ? .3 : 1); for (const s of SYNERGIES) if ((s.a === k && P.mut[s.b]) || (s.b === k && P.mut[s.a])) w *= 2.2; return w; }); out.push(k); pool.splice(pool.indexOf(k), 1); } return out; }
function takeMut(k) { const P = G.P; P.mut[k] = 1; for (const s of SYNERGIES) if (P.mut[s.a] && P.mut[s.b] && !P.syn[s.id]) { P.syn[s.id] = 1; G.run.syn = 1; sayBanner(s.n, s.d); Snd.play('legend'); } calcStats(); checkAch(); }
// ---------- evolution ----------
function evoReqs(id) { const P = G.P, r = FORMS[id].req, L = [{ n: `Level ${r.lvl}`, have: P.lvl, need: r.lvl }, { n: 'Bone Fragments', have: P.mats.bones, need: r.bones }]; if (r.soul) L.push({ n: SOULS[r.soul].n + 's', have: P.souls[r.soul], need: r.n }); if (r.mat) L.push({ n: MATS[r.mat], have: P.mats[r.mat], need: 1 }); return L; }
const canEvolve = id => evoReqs(id).every(r => r.have >= r.need);
function checkEvolve() { const P = G.P, ok = nextForms(P.form).filter(canEvolve); if (ok.length && !P.evoReady) { if (!mine()) Coop.tell(P, ['evo']); else UI.toast(`You can evolve. Press ${keyLabel('evolve')}`, P.soulCol); Snd.play('level'); } P.evoReady = ok.length > 0; }
function evolve(id) {
  const P = G.P, f = FORMS[id]; if (!nextForms(P.form).includes(id) || !canEvolve(id)) return false; const r = f.req, was = P.form; P.mats.bones -= r.bones; if (r.soul) P.souls[r.soul] -= r.n; if (r.mat) P.mats[r.mat]--; P.form = id; if (mine()) S.forms[id] = 1; G.run.stage = f.stage; G.run.form = id;
  for (const a of f.gain) { if (!P.known.includes(a)) P.known.push(a); } const nu = f.gain.filter(a => !ABIL[a].ult), ult = f.gain.find(a => ABIL[a].ult); if (f.stage === 2) P.slots.e = nu[0]; if (f.stage === 3) { P.slots.q = nu[0]; P.slots.e = nu[1]; } if (f.stage === 4) P.slots.e = nu[0]; if (ult) P.slots.r = ult; P.cd = { q: 0, e: 0, r: 0 };
  calcStats(); P.hp = P.s.mhp; P.soul = P.s.mcap; P.inv = 2; P.sk.out = false; G.morph = { t: 0, from: was, to: id }; P.evoReady = false; store(); questTick(); checkAch(); return true;
}
// ---------- quests and achievements ----------
function questTick() { const R = G.run; if (!R) return; for (const q of QUESTS) { if (R.q[q.id]) continue; if ((R[q.k] || 0) >= q.g) { R.q[q.id] = 1; const w = q.rw, P = G.P; say(`Quest done: ${q.n}`, '#ffd76a'); Snd.play('legend'); if (w.bones) P.mats.bones += w.bones; if (w.item) dropPick('item', P.x, P.y, { it: mkItem(rollItem(w.item)), own: P.no }); if (w.cons) P.cons[w.cons] += w.n; if (w.mutation) G.pend.push('mutation'); if (w.skull) { const k = Object.keys(SKULLUPS).filter(k => !P.skulls[k]); if (k.length) { const s = pick(k); P.skulls[s] = 1; say(`Skull upgrade: ${SKULLUPS[s].n}`, '#9ff0e0'); } } } } }
const questReward = w => w.bones ? `${w.bones} bone fragments` : w.item ? 'A piece of equipment' : w.cons ? `${w.n} ${CONSUMABLES[w.cons].n}s` : w.mutation ? 'A mutation' : 'A skull upgrade';
function checkAch() { if (!mine()) return; for (const a of ACHS) if (!S.achs[a.id] && G.run && a.t(G.run, S)) { S.achs[a.id] = 1; S.marrow += 10; UI.toast(`Achievement: ${a.n}. +10 Marrow`, '#ffd76a'); store(); } }
const marrowFor = r => Math.floor(r.kills * .22 + r.bosses * 12 + r.lvl * 1.5 + (r.won ? 60 : 0));
