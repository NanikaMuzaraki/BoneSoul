// ---------- the wardrobe: looks only, never stats. Free, bought with Bone Shards, earned by a boss (boss) or an ending (end), found in a chest (find) or given for lighting waylights (lights) ----------
// Pieces are drawn in src/player/art.js (drawHat, drawBack). Cloth colours are [dark, middle, light].
export const CLOTH = {
  night: { n: 'Night', c: ['#232338', '#3b3b5c', '#5c5c8a'] },
  moss: { n: 'Moss', c: ['#28452a', '#3f6b3a', '#6b9c52'] },
  ember: { n: 'Ember', c: ['#5e1f24', '#8f2d3c', '#c4504a'] },
  linen: { n: 'Linen', c: ['#8a7a5c', '#c9b993', '#efe4c6'] },
  plum: { n: 'Plum', c: ['#3b2142', '#59377f', '#8a5cab'] },
  rust: { n: 'Rust', c: ['#5c2f14', '#a2552a', '#d98a4a'] },
  tide: { n: 'Tide', c: ['#123a42', '#1f6670', '#3fa3a0'] },
  mustard: { n: 'Mustard', c: ['#6b5418', '#b08a2a', '#e0bd4c'] },
};
export const HATS = {
  cap: { n: 'Woolly Cap', d: 'Knitted by someone who never felt the cold.', cloth: 1 },
  flower: { n: 'Grave Flower', d: 'It grew there while you were sleeping.', cloth: 1 },
  tophat: { n: "Gravedigger's Top Hat", d: 'Tall enough to be seen over the headstones.', cloth: 1, price: 60 },
  wick: { n: 'Candle Wick', d: 'A little light of your own. It never burns down.', price: 90 },
  hood: { n: "Gravekeeper's Hood", d: 'He would want you to have it. Probably.', boss: 'gravekeeper' },
  sporecap: { n: 'Sporecap', d: 'Old Briar grew it, and now it grows on you.', boss: 'briar' },
  tricorn: { n: 'Drowned Tricorn', d: 'Still wet. It always will be.', boss: 'ringer' },
  helm: { n: "Smith's Helm", d: 'Orrun hammered it out of a bell. It still rings when you nod.', boss: 'smith' },
  circlet: { n: 'Rime Circlet', d: 'The Abbess wrote your name on it in frost.', boss: 'abbess' },
  crown: { n: 'Paper Crown', d: 'Lighter than the real one, and much kinder.', boss: 'king' },
  leafcrown: { n: 'Leaf Crown', d: 'The tops of the trees fit you very well.', find: 'in the tops of Hollowroot Forest' },
  barnacle: { n: 'Barnacle Cap', d: 'They were here first. You are the one being worn.', find: 'in a drowned hold' },
  chimneypot: { n: 'Chimney Pot', d: 'It smokes a little when you think.', find: 'where the smoke went' },
  icicles: { n: 'Icicle Crown', d: 'Do not nod at anyone you like.', find: 'under the ice' },
  halo: { n: 'Soul Halo', d: 'Given by the Heart, to whoever woke it.', end: 'soul' },
};
export const BACKS = {
  scarf: { n: 'Long Scarf', d: 'For windy graveyards.', cloth: 1 },
  cape: { n: 'Travelling Cape', d: 'Every hero has one. Now you are every hero.', cloth: 1, price: 120 },
  lantern: { n: 'Back Lantern', d: 'A lamp on a pole, for the long walks between altars.', price: 150 },
  kitetail: { n: 'Kite Tail', d: 'Someone let go of the string. You did not.', find: 'where the wind is longest' },
  wheel: { n: "The Carver's Wheel", d: 'It turns slowly behind you. People who know what it is step aside.', find: 'past every wheel at the top of the city' },
  moth: { n: 'Moth Wings', d: 'They do not fly. They flutter, which is nearly as good.', boss: 'mother' },
  wings: { n: 'Bone Wings', d: 'You found out whose grave it was. These were in it.', boss: 'nameless' },
};
export const EYES = {
  soul: { n: 'Soul', c: '#5fe3d0' },
  gold: { n: 'Gold', c: '#f0c457' },
  rose: { n: 'Rose', c: '#ff7aa8' },
  moss: { n: 'Moss', c: '#8fe36a', price: 40 },
  ice: { n: 'Ice', c: '#9fd8ff', price: 40 },
  blood: { n: 'Blood', c: '#ff4a4a', price: 60 },
  void: { n: 'Void', c: '#7a6cff', price: 80 },
  frostfire: { n: 'Frostfire', c: '#c9f4ff', find: 'among names nobody read' },
  dawn: { n: 'Dawn', c: '#ffb45e', lights: 10 },
  beacon: { n: 'Beacon', c: '#fff6c8', lights: 30 },
};
// the body: your bones stay the same, but the soul round them can remember a shape. All free, looks only
export const BODIES = {
  plain: { n: 'Plain', d: 'Just your bones, and the soul round them.' },
  lashes: { n: 'Long lashes', d: 'Painted on with soot, very carefully.' },
  ribbon: { n: 'Ribbon', d: 'A bow tied round the skull. It takes the hat colour.' },
  sweet: { n: 'Sweet', d: 'Long lashes, rosy cheeks and a ribbon.' },
  hair: { n: 'Soul hair', d: 'Your soul remembers long hair, and wears it.' },
  gown: { n: 'Soul gown', d: 'Your soul remembers a gown that moved when you did.' },
  graceful: { n: 'Graceful', d: 'Soul hair, a soul gown and long lashes.' },
};
export const BODY_PARTS = { plain: {}, lashes: { lash: 1 }, ribbon: { bow: 1 }, sweet: { lash: 1, blush: 1, bow: 1 }, hair: { hair: 1 }, gown: { gown: 1 }, graceful: { hair: 1, gown: 1, lash: 1 } };
export const WEAR_KINDS = { hat: HATS, back: BACKS, eye: EYES, body: BODIES };
export const WEAR_BOSS = { gravekeeper: 'the Gravekeeper', briar: 'Old Briar', ringer: 'the Drowned Bellringer', smith: 'Orrun, the Last Smith', abbess: 'the Abbess of Names', king: 'King Oswin', mother: 'the Root Mother', nameless: 'the Nameless' };
