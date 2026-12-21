'use strict';
// ---------- level-up cards, skull upgrades, mutations, permanent upgrades ----------
const CARDS = {
  bones: { n: 'Stronger Bones', st: { dmgP: 10 }, max: 6, icon: 'fist', ramp: 'bone' },
  body: { n: 'Reinforced Body', st: { defP: 10, hp: 12 }, max: 6, icon: 'shield', ramp: 'iron' },
  feet: { n: 'Faster Movement', st: { spdP: 8 }, max: 4, icon: 'dash', ramp: 'leaf' },
  cap: { n: 'Soul Capacity', st: { capP: 15, magP: 6 }, max: 5, icon: 'orb', ramp: 'spirit' },
  crit: { n: 'Critical Focus', st: { crit: 3, cdmg: 8 }, max: 6, icon: 'eye', ramp: 'gold' },
  quick: { n: 'Quick Attacks', st: { asP: 10 }, max: 5, icon: 'blade', ramp: 'iron' },
  regen: { n: 'Improved Regeneration', st: { regen: .5 }, max: 4, icon: 'heart', ramp: 'blood' },
  hunter: { n: 'Bone Hunter', st: { boneP: 25, luck: 12 }, max: 3, icon: 'bone', ramp: 'old' },
  marrow: { n: 'Deep Marrow', st: { hp: 25 }, max: 6, icon: 'heart', ramp: 'bone' },
  focus: { n: 'Quiet Mind', st: { cdr: 8 }, max: 4, icon: 'aura', ramp: 'robe' }
};
const SKULLUPS = {
  heavy: { n: 'Heavy Skull', d: 'Skull Toss deals 50% more damage and knocks enemies further.', ramp: 'rock' },
  explosive: { n: 'Explosive Skull', d: 'The skull explodes the first time it hits.', ramp: 'dragon' },
  piercing: { n: 'Piercing Skull', d: 'The skull passes through enemies instead of bouncing.', ramp: 'iron' },
  returning: { n: 'Returning Skull', d: 'The skull deals damage on the way back.', ramp: 'spirit' },
  burning: { n: 'Burning Skull', d: 'Skull hits set enemies on fire.', ramp: 'dragon' },
  frozen: { n: 'Frozen Skull', d: 'Skull hits slow enemies.', ramp: 'frost' },
  cursed: { n: 'Cursed Skull Toss', d: 'Skull hits curse enemies: heavy damage over time.', ramp: 'curse' },
  splitting: { n: 'Splitting Skull', d: 'The first hit throws out three smaller skulls.', ramp: 'bone' }
};
const MUTS = {
  reinforced: { n: 'Reinforced Bones', r: 0, st: { def: 5 }, icon: 'shield', ramp: 'iron' },
  rapid: { n: 'Rapid Reconstruction', r: 1, st: { regen: 1 }, icon: 'heart', ramp: 'spirit' },
  magnet: { n: 'Soul Magnet', r: 0, st: { pick: 120 }, icon: 'orb', ramp: 'spirit' },
  sharp: { n: 'Sharp Bones', r: 0, st: { dmgP: 15 }, icon: 'blade', ramp: 'bone' },
  light: { n: 'Lightweight Frame', r: 1, st: { spdP: 14, dashP: 15 }, icon: 'dash', ramp: 'leaf' },
  blood: { n: 'Cursed Blood', r: 2, d: 'Enemies that hit you take heavy damage back.', icon: 'drain', ramp: 'curse' },
  explosive: { n: 'Explosive Bones', r: 2, d: 'Enemies you kill have a 30% chance to explode.', icon: 'burst', ramp: 'dragon' },
  ancient: { n: 'Ancient Soul', r: 1, st: { soulP: 40 }, icon: 'aura', ramp: 'gold' },
  piercer: { n: 'Bone Piercer', r: 1, st: { pen: 40 }, icon: 'dagger', ramp: 'bone' },
  undying: { n: 'Undying Will', r: 4, d: 'Survive one otherwise fatal hit per run.', icon: 'skull', ramp: 'gold' },
  frost: { n: 'Frostbitten Marrow', r: 2, d: 'Melee hits slow enemies.', icon: 'storm', ramp: 'frost' },
  ember: { n: 'Soul Ember', r: 3, d: 'Critical hits set enemies on fire.', icon: 'rage', ramp: 'dragon' }
};
const SYNERGIES = [
  { id: 'fortress', a: 'reinforced', b: 'rapid', n: 'Living Fortress', d: 'Standing still triples regeneration and adds 25% damage reduction.' },
  { id: 'executioner', a: 'sharp', b: 'piercer', n: 'Bone Executioner', d: 'Hits deal 40% more to enemies below 40% HP.' },
  { id: 'devourer', a: 'magnet', b: 'ancient', n: 'Soul Devourer', d: 'Every soul you absorb heals 2% HP.' },
  { id: 'phantom', a: 'light', b: 'blood', n: 'Phantom Skeleton', d: 'Dashing through enemies damages them.' },
  { id: 'detonation', a: 'explosive', b: 'undying', n: 'Final Detonation', d: 'When Undying Will saves you, everything nearby is destroyed.' }
];
// permanent upgrades bought with Marrow between runs
const PERMS = {
  hp: { n: 'Thicker Marrow', st: { hp: 8 }, max: 5, cost: 20, icon: 'heart', ramp: 'blood' },
  dmg: { n: 'Remembered Grip', st: { dmg: 1 }, max: 5, cost: 25, icon: 'fist', ramp: 'bone' },
  def: { n: 'Old Scars', st: { def: 1 }, max: 5, cost: 20, icon: 'shield', ramp: 'iron' },
  spd: { n: 'Lighter Steps', st: { spdP: 2 }, max: 4, cost: 25, icon: 'dash', ramp: 'leaf' },
  luck: { n: 'Nose for Graves', st: { luck: 10, boneP: 6 }, max: 4, cost: 25, icon: 'bone', ramp: 'old' },
  soul: { n: 'Brighter Flame', st: { soulP: 6, cap: 6 }, max: 4, cost: 25, icon: 'orb', ramp: 'spirit' },
  potion: { n: 'Packed Lunch', d: 'Start with one more Health Potion.', max: 2, cost: 30, icon: 'orb', ramp: 'blood' },
  reroll: { n: 'Second Thoughts', d: 'One more reroll of level-up choices per run.', max: 3, cost: 35, icon: 'eye', ramp: 'gold' }
};
