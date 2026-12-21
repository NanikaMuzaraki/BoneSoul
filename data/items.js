'use strict';
// ---------- equipment, weapons, relics, consumables, recipes ----------
const RARITY = [{ n: 'Common', c: '#b9b2a3', w: 65 }, { n: 'Uncommon', c: '#7fc26b', w: 23 }, { n: 'Rare', c: '#5aa6e0', w: 9 }, { n: 'Epic', c: '#b57be0', w: 2.5 }, { n: 'Legendary', c: '#f2a63c', w: .5 }];
const SLOTS = { skull: 'Skull', ribs: 'Ribcage', larm: 'Left arm', rarm: 'Right arm', legs: 'Legs', relic: 'Relic', weapon: 'Weapon' };
// stat key -> [label, suffix]
const STAT = {
  hp: ['Max HP', ''], hpP: ['Max HP', '%'], dmg: ['Attack', ''], dmgP: ['Attack', '%'], def: ['Defense', ''], defP: ['Defense', '%'], spdP: ['Move speed', '%'], asP: ['Attack speed', '%'],
  crit: ['Critical chance', '%'], cdmg: ['Critical damage', '%'], magP: ['Ability power', '%'], cap: ['Soul capacity', ''], capP: ['Soul capacity', '%'], regen: ['HP per second', ''], pick: ['Collection range', '%'],
  boneP: ['Bone drops', '%'], soulP: ['Soul absorption', '%'], dashP: ['Dash distance', '%'], pen: ['Armor penetration', '%'], res: ['Damage reduction', '%'], luck: ['Item discovery', '%'], cdr: ['Cooldown reduction', '%'], skullP: ['Skull Toss damage', '%'], leech: ['Life steal', '%']
};
const statText = st => Object.entries(st || {}).map(([k, v]) => `${v > 0 ? '+' : ''}${Math.round(v * 10) / 10}${STAT[k][1]} ${STAT[k][0]}`);

const ITEMS = {
  // skulls
  warriorSkull: { slot: 'skull', n: 'Warrior Skull', r: 0, st: { dmg: 3 }, ramp: 'old', style: 'scar', d: 'It still grits its teeth.' },
  guardianSkull: { slot: 'skull', n: 'Guardian Skull', r: 1, st: { def: 3, hp: 10 }, ramp: 'iron', style: 'band', d: 'Plated by someone who planned to be hit.' },
  mageSkull: { slot: 'skull', n: 'Mage Skull', r: 1, st: { magP: 18, cap: 10 }, ramp: 'spirit', style: 'rune', d: 'A rune hums between the eye sockets.' },
  assassinSkull: { slot: 'skull', n: 'Assassin Skull', r: 2, st: { crit: 9, cdmg: 15 }, ramp: 'shade', style: 'scar', d: 'Narrow sockets, wider intentions.' },
  ancientSkull: { slot: 'skull', n: 'Ancient Skull', r: 3, st: { soulP: 35, hp: 20, magP: 12 }, ramp: 'gold', style: 'rune', d: 'Souls lean toward it.' },
  cursedSkull: { slot: 'skull', n: 'Cursed Skull', r: 3, st: { dmgP: 32, hpP: -18 }, ramp: 'curse', style: 'horn', d: 'Enormous power. It wants something back.' },
  dragonSkull: { slot: 'skull', n: 'Dragon Skull', r: 4, st: { dmgP: 18, crit: 8, skullP: 40 }, ramp: 'dragon', style: 'dragon', fx: 'burnToss', d: 'Skull Toss sets enemies on fire.' },
  // ribcages
  basicRibs: { slot: 'ribs', n: 'Basic Ribcage', r: 0, st: { hp: 10 }, ramp: 'old', style: 'plain', d: 'Mostly complete.' },
  reinforcedRibs: { slot: 'ribs', n: 'Reinforced Ribcage', r: 1, st: { hp: 20, def: 1 }, ramp: 'iron', style: 'band', d: 'Iron hoops hold it together.' },
  golemRibs: { slot: 'ribs', n: 'Golem Ribcage', r: 2, st: { hp: 30, def: 5 }, ramp: 'rock', style: 'plate', d: 'Stone where the gaps used to be.' },
  cursedRibs: { slot: 'ribs', n: 'Cursed Ribcage', r: 3, st: { hp: 40, def: 3 }, ramp: 'curse', style: 'spike', fx: 'curseRes', d: 'Curses and poison hurt you half as much.' },
  wardenRibs: { slot: 'ribs', n: "Warden's Ribcage", r: 3, st: { hp: 45, def: 5 }, ramp: 'gold', style: 'plate', fx: 'finisherWave', boss: 1, d: 'Combo finishers send out a shockwave.' },
  dragonRibs: { slot: 'ribs', n: 'Dragon Ribcage', r: 4, st: { hp: 60, def: 5, regen: .6 }, ramp: 'dragon', style: 'spike', fx: 'fireRes', d: 'Fire cannot hurt you.' },
  cursedArmor: { slot: 'ribs', n: 'Cursed Armor', r: 4, st: { hp: 70, def: 9, dmgP: 10 }, ramp: 'curse', style: 'plate', fx: 'curseRes', boss: 1, d: "The Oathbreaker's own plate." },
  // left arms: damage
  diggerArm: { slot: 'larm', n: "Digger's Arm", r: 0, st: { dmg: 2 }, ramp: 'old', d: 'Dirt under every fingernail it no longer has.' },
  soldierArm: { slot: 'larm', n: "Soldier's Arm", r: 1, st: { dmg: 4, def: 1 }, ramp: 'iron', d: 'Drilled to swing on command.' },
  marbleArm: { slot: 'larm', n: 'Marble Arm', r: 2, st: { dmg: 6, pen: 12 }, ramp: 'rock', d: 'Taken from a very offended statue.' },
  golemArm: { slot: 'larm', n: 'Golem Fist', r: 3, st: { dmg: 9, hp: 15 }, ramp: 'rock', thick: 1, fx: 'knock', d: 'Every hit lands with extra knockback.' },
  dragonArm: { slot: 'larm', n: 'Dragon Claw', r: 4, st: { dmg: 12, crit: 6 }, ramp: 'dragon', thick: 1, fx: 'burnHit', d: 'Melee hits can set enemies on fire.' },
  // right arms: speed
  nimbleArm: { slot: 'rarm', n: 'Nimble Arm', r: 0, st: { asP: 6 }, ramp: 'old', d: 'A pickpocket misses it.' },
  archerArm: { slot: 'rarm', n: "Archer's Arm", r: 1, st: { asP: 9, crit: 3 }, ramp: 'wood', d: 'Steady, even now.' },
  duelistArm: { slot: 'rarm', n: "Duelist's Arm", r: 2, st: { asP: 14, crit: 4 }, ramp: 'iron', d: 'Never lost. Except the once.' },
  phantomArm: { slot: 'rarm', n: 'Phantom Arm', r: 3, st: { asP: 18, cdr: 8 }, ramp: 'spirit', d: 'You can see the grass through it.' },
  reaperArm: { slot: 'rarm', n: "Reaper's Arm", r: 4, st: { asP: 22, leech: 3, crit: 6 }, ramp: 'shade', thick: 1, d: 'Takes a little with every swing.' },
  // legs
  runnerLegs: { slot: 'legs', n: "Runner's Legs", r: 0, st: { spdP: 5 }, ramp: 'old', d: 'Did not outrun it.' },
  houndLegs: { slot: 'legs', n: 'Hound Legs', r: 1, st: { spdP: 8, dashP: 15 }, ramp: 'wood', d: 'They bend the other way.' },
  spiderLegs: { slot: 'legs', n: 'Spider Legs', r: 2, st: { spdP: 10, dashP: 20 }, ramp: 'chitin', fx: 'terrain', d: 'Pools, webs and spikes no longer bother you.' },
  phantomLegs: { slot: 'legs', n: 'Phantom Legs', r: 3, st: { spdP: 14, dashP: 35 }, ramp: 'spirit', fx: 'dashCurse', d: 'Dashing through enemies curses them.' },
  dragonLegs: { slot: 'legs', n: 'Dragon Legs', r: 4, st: { spdP: 15, dashP: 40, def: 4 }, ramp: 'dragon', thick: 1, fx: 'dashFire', d: 'Dashes leave a trail of fire.' },
  // relics
  soulLantern: { slot: 'relic', n: 'Soul Lantern', r: 1, st: { soulP: 25, pick: 60 }, icon: 'lantern', ramp: 'spirit', d: 'Souls mistake it for home.' },
  ancientBone: { slot: 'relic', n: 'Ancient Bone', r: 1, st: { def: 4, hp: 10 }, icon: 'bone', ramp: 'gold', d: 'Older than the graveyard.' },
  eternalHeart: { slot: 'relic', n: 'Eternal Heart', r: 2, st: { hp: 40, regen: .5 }, icon: 'heart', ramp: 'blood', d: 'It beats. Nobody asked it to.' },
  graveCharm: { slot: 'relic', n: "Gravekeeper's Charm", r: 2, st: { luck: 40, boneP: 25 }, icon: 'charm', ramp: 'leaf', d: 'Good at finding buried things.' },
  cursedCrown: { slot: 'relic', n: 'Cursed Crown', r: 3, st: { dmgP: 22, magP: 15 }, icon: 'crown', ramp: 'curse', d: 'The last wearer is still attached to it, emotionally.' },
  reaperRing: { slot: 'relic', n: "Reaper's Ring", r: 3, st: { crit: 12, cdmg: 25 }, icon: 'ring', ramp: 'shade', d: 'One size fits all, eventually.' },
  ancientSpine: { slot: 'relic', n: 'Ancient Spine', r: 4, st: { cap: 40, magP: 35, cdr: 12 }, icon: 'spine', ramp: 'gold', boss: 1, d: 'Holds far more soul than one body should.' },
  // weapons: kind, damage mult, attacks per second, range px, arc radians, knockback
  boneClub: { slot: 'weapon', n: 'Loose Femur', r: 0, st: {}, w: { kind: 'swing', m: 1, rate: 2.2, range: 26, arc: 1.9, kb: 70 }, d: 'You woke up holding it.' },
  boneDagger: { slot: 'weapon', n: 'Bone Dagger', r: 0, st: { crit: 8 }, w: { kind: 'swing', m: .68, rate: 3.7, range: 22, arc: 1.5, kb: 35 }, d: 'Fast attacks, short reach.' },
  boneSword: { slot: 'weapon', n: 'Bone Sword', r: 0, st: { dmg: 2 }, w: { kind: 'swing', m: 1.1, rate: 2.3, range: 31, arc: 2.1, kb: 75 }, d: 'Balanced melee.' },
  boneSpear: { slot: 'weapon', n: 'Bone Spear', r: 1, st: { pen: 15 }, w: { kind: 'thrust', m: 1.15, rate: 2.2, range: 46, arc: .5, kb: 80 }, d: 'Long thrusts that pierce a line of enemies.' },
  boneAxe: { slot: 'weapon', n: 'Bone Axe', r: 1, st: { dmg: 3 }, w: { kind: 'swing', m: 1.75, rate: 1.45, range: 30, arc: 2.3, kb: 150 }, d: 'Slow, heavy, final.' },
  skullStaff: { slot: 'weapon', n: 'Skull Staff', r: 1, st: { magP: 18, cap: 10 }, w: { kind: 'bolt', m: .95, rate: 2.1, range: 190, arc: 0, kb: 40 }, d: 'Fires soul bolts that home slightly.' },
  soulBow: { slot: 'weapon', n: 'Soul Bow', r: 2, st: { crit: 8 }, w: { kind: 'arrow', m: 1.3, rate: 1.9, range: 260, arc: 0, kb: 60 }, d: 'Piercing arrows. The third is a fan of three.' },
  cursedScythe: { slot: 'weapon', n: 'Cursed Scythe', r: 3, st: { dmg: 4, leech: 2 }, w: { kind: 'swing', m: 1.5, rate: 1.75, range: 40, arc: 3.6, kb: 70, curse: 1 }, d: 'Sweeps wide and curses what it cuts.' },
  greatsword: { slot: 'weapon', n: 'Ancient Greatsword', r: 4, st: { dmg: 8, cdmg: 25 }, w: { kind: 'swing', m: 2.35, rate: 1.3, range: 43, arc: 2.6, kb: 190 }, d: 'Finishers hit for double.' }
};
for (const k in ITEMS) ITEMS[k].id = k;

const CONSUMABLES = {
  health: { n: 'Health Potion', d: 'Restores 40% HP', ramp: 'blood', price: 22 },
  soul: { n: 'Soul Potion', d: 'Restores 60 Soul Energy', ramp: 'spirit', price: 16 },
  powder: { n: 'Bone Powder', d: '+30% attack for 20 s', ramp: 'bone', price: 18, buff: { dmgP: 30 } },
  elixir: { n: 'Cursed Elixir', d: '+20% critical chance for 20 s', ramp: 'curse', price: 18, buff: { crit: 20 } },
  speed: { n: 'Speed Potion', d: '+25% move speed for 20 s', ramp: 'leaf', price: 14, buff: { spdP: 25 } },
  defense: { n: 'Defense Potion', d: '-30% damage taken for 20 s', ramp: 'iron', price: 16, buff: { res: 30 } }
};
const SOULS = { warrior: { n: 'Warrior Soul', c: '#ffb84d', st: { dmgP: 10 } }, beast: { n: 'Beast Soul', c: '#ff6b57', st: { hp: 20 } }, arcane: { n: 'Arcane Soul', c: '#a98bff', st: { magP: 15 } }, cursed: { n: 'Cursed Soul', c: '#7ee06a', st: { crit: 4 } }, ancient: { n: 'Ancient Soul', c: '#fff2a8', st: null } };
const MATS = { bones: 'Bone Fragments', iron: 'Grave Iron', core: 'Weapon Core', sigil: "Warden's Sigil", gcore: 'Golem Core' };
const RECIPES = [
  { out: 'boneSword', bones: 20, core: 1 }, { out: 'reinforcedRibs', bones: 20, iron: 2 }, { out: 'boneSpear', bones: 26, core: 1, iron: 1 }, { out: 'skullStaff', bones: 24, core: 1, souls: { arcane: 1 } },
  { out: 'golemRibs', bones: 45, iron: 4 }, { out: 'soulBow', bones: 45, core: 2 }, { out: 'eternalHeart', bones: 50, souls: { beast: 3 } }, { out: 'cursedCrown', bones: 60, core: 1, souls: { cursed: 3 } }, { out: 'cursedScythe', bones: 70, core: 3, souls: { cursed: 2 } }
];
const upCost = up => ({ bones: 14 + up * 14, iron: 1 + up });
