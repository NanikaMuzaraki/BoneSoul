'use strict';
// ---------- every choice a player makes in a menu. Screens call do_(); in co-op the host runs it for them ----------
const near_ = use => !G.co || mine() || W.props.some(p => p.use === use && dist(p, G.P) < 80);
const bagItem = u => G.P.bag.find(b => b.uid === +u);
function shopStock() { if (!W.stock) { const s = new Set(); while (s.size < 4) s.add(rollItem(1)); W.stock = [...s].map(id => ({ id, price: [26, 46, 85, 150, 260][ITEMS[id].r] })); } return W.stock; }
// level-up cards and mutations are rolled here, then shown to the player they belong to
function makeOffer(k) { const P = G.P, c = k === 'level' ? rollCards() : rollMuts(); if (!c.length) return false; P.offer = { k, c, id: ++G.nid }; if (G.co) P.safe = 15; if (mine()) UI.show(k, c); return true; }
const offerDone = () => { const P = G.P; P.offer = null; if (G.co) P.safe = .6; P.inv = Math.max(P.inv, .6); G.pendT = .15; };
const CMD = {
  equip(u) { const it = bagItem(u); return !!it && equip(it); },
  unequip(s) { if (SLOTS[s]) unequip(s); },
  salvage(u) { const it = bagItem(u); if (it) { salvage(it); checkEvolve(); } },
  slot(s, id) { const P = G.P; if (!['q', 'e', 'r'].includes(s) || !P.known.includes(id) || !!ABIL[id].ult !== (s === 'r') || !slotOpen(s)) return; const o = Object.keys(P.slots).find(k => P.slots[k] === id), old = P.slots[s]; P.slots[s] = id; if (o && o !== s) P.slots[o] = old; P.cd[s] = Math.max(P.cd[s], 1); },
  evolve(id) { return !!FORMS[id] && !G.P.dead && !G.morph && evolve(id); },
  card(i) { const O = G.P.offer, c = O && O.k === 'level' && O.c[+i]; if (!c) return; takeCard(c); offerDone(); },
  mut(i) { const O = G.P.offer, k = O && O.k === 'mutation' && O.c[+i]; if (!k) return; takeMut(k); offerDone(); },
  reroll() { const P = G.P; if (P.rerolls > 0 && P.offer && P.offer.k === 'level') { P.rerolls--; P.offer = { ...P.offer, c: rollCards(), id: ++G.nid }; } },
  upg(u) { if (!near_('forge')) return; const it = Object.values(G.P.eq).find(e => e && e.uid === +u); if (!it || it.up >= 3) return; const c = upCost(it.up); if (canPay(c)) { pay(c); it.up++; calcStats(); Snd.play('forge'); } },
  craft(i) { const r = RECIPES[+i]; if (!r || !near_('forge')) return; const c = recipeCost(r); if (canPay(c) && G.P.bag.length < 24) { pay(c); Snd.play('forge'); gainItem(mkItem(r.out)); } },
  buy(i) { const s = near_('shop') && shopStock()[+i], P = G.P; if (s && !s.sold && P.mats.bones >= s.price && P.bag.length < 24) { P.mats.bones -= s.price; s.sold = 1; Snd.play('buy'); gainItem(mkItem(s.id)); } },
  buyc(k) { const c = Object.hasOwn(CONSUMABLES, k) && CONSUMABLES[k], P = G.P; if (c && near_('shop') && P.mats.bones >= c.price) { P.mats.bones -= c.price; P.cons[k]++; Snd.play('buy'); } },
  buyshard() { const P = G.P; if (near_('shop') && !W.shardSold && P.mats.bones >= 140) { P.mats.bones -= 140; W.shardSold = 1; P.cons.shard++; Snd.play('buy'); } },
  offer(k) { const P = G.P, n = k === 'ancient' ? 1 : 3; if (!Object.hasOwn(SOULS, k) || !near_('altar') || P.offer || P.souls[k] < n) return; P.souls[k] -= n; Snd.play('legend'); if (k === 'ancient') { makeOffer('mutation'); return; } P.altar[k] = (P.altar[k] || 0) + 1; calcStats(); },
  transmute(k) { const P = G.P; if (!Object.hasOwn(SOULS, k) || k === 'ancient' || !near_('altar') || !transFrom(k)) return; for (let i = 0; i < 2; i++) { const o = Object.keys(P.souls).filter(s => s !== k && s !== 'ancient').sort((a, b) => P.souls[b] - P.souls[a])[0]; P.souls[o]--; } P.souls[k]++; Snd.play('magic'); checkEvolve(); },
  rest() { const P = G.P; if (P.healed || !near_('keeper')) return; P.healed = 1; heal(P.s.mhp * .6); Snd.play('potion'); }
};
const do_ = (k, ...a) => G.co === 'guest' ? Coop.command(k, a) : CMD[k](...a);
