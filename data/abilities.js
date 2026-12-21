'use strict';
// ---------- active abilities. m = damage multiplier on ability power ----------
const ABIL = {
  boneToss: { n: 'Bone Toss', cd: 3, cost: 0, icon: 'bone', ramp: 'bone', d: 'Throws three spinning bones that pierce.' },
  soulBurst: { n: 'Soul Burst', cd: 7, cost: 15, icon: 'burst', ramp: 'spirit', d: 'Releases a circular soul explosion and pushes enemies back.' },
  boneShield: { n: 'Bone Shield', cd: 14, cost: 15, icon: 'shield', ramp: 'bone', d: 'Raises a barrier that absorbs damage for 6 s.' },
  graveDash: { n: 'Grave Dash', cd: 6, cost: 0, icon: 'dash', ramp: 'leaf', d: 'Dash far forward, damaging everything you pass through.' },
  soulDrain: { n: 'Soul Drain', cd: 9, cost: 20, icon: 'drain', ramp: 'blood', d: 'Damages enemies near the cursor and heals you for part of it.' },
  boneStorm: { n: 'Bone Storm', cd: 13, cost: 25, icon: 'storm', ramp: 'bone', d: 'Bones orbit you for 6 s, shredding anything close.' },
  undeadSummon: { n: 'Undead Summon', cd: 16, cost: 30, icon: 'summon', ramp: 'old', d: 'Two skeleton allies fight for you for 15 s.' },
  deathPulse: { n: 'Death Pulse', cd: 11, cost: 25, icon: 'pulse', ramp: 'curse', d: 'Three expanding shockwaves that curse enemies.' },
  // knight
  shieldBash: { br: 'knight', n: 'Shield Bash', cd: 6, cost: 0, icon: 'shield', ramp: 'gold', d: 'Charge a short way and stun everything in front of you.' },
  boneBlade: { br: 'knight', n: 'Bone Blade', cd: 7, cost: 15, icon: 'blade', ramp: 'gold', d: 'Sends a wide cutting wave forward.' },
  guardianAura: { br: 'knight', n: 'Guardian Aura', cd: 18, cost: 30, icon: 'aura', ramp: 'gold', d: 'For 8 s: heal steadily and take 25% less damage.' },
  ironFortress: { br: 'knight', ult: 1, n: 'Iron Fortress', cd: 38, cost: 50, icon: 'fort', ramp: 'iron', d: 'For 6 s take 60% less damage and return it to attackers.' },
  immortalFortress: { br: 'knight', ult: 1, n: 'Immortal Fortress', cd: 48, cost: 70, icon: 'fort', ramp: 'gold', d: 'For 6 s nothing can hurt you, and light burns enemies nearby.' },
  // mage
  boneVolley: { br: 'mage', n: 'Bone Projectile', cd: 4, cost: 12, icon: 'orb', ramp: 'robe', d: 'Six homing bone shards.' },
  curseField: { br: 'mage', n: 'Curse Field', cd: 9, cost: 25, icon: 'field', ramp: 'curse', d: 'A field at the cursor that slows and curses for 5 s.' },
  soulExplosion: { br: 'mage', n: 'Soul Explosion', cd: 9, cost: 30, icon: 'burst', ramp: 'curse', d: 'A heavy blast at the cursor after a short delay.' },
  soulStorm: { br: 'mage', ult: 1, n: 'Soul Storm', cd: 34, cost: 60, icon: 'storm', ramp: 'spirit', d: 'Souls rain on your enemies for 5 s.' },
  soulApocalypse: { br: 'mage', ult: 1, n: 'Soul Apocalypse', cd: 48, cost: 90, icon: 'pulse', ramp: 'robe', d: 'Tears the soul from everything on screen.' },
  // assassin
  shadowStep: { br: 'assassin', n: 'Shadow Step', cd: 6, cost: 0, icon: 'dash', ramp: 'shade', d: 'Appear behind the enemy nearest the cursor. Your next hits crit for 1.5 s.' },
  phantomStrike: { br: 'assassin', n: 'Phantom Strike', cd: 7, cost: 18, icon: 'blade', ramp: 'leaf', d: 'Five instant cuts on enemies around you.' },
  backstab: { br: 'assassin', n: 'Backstab', cd: 8, cost: 20, icon: 'dagger', ramp: 'shade', d: 'A single huge strike. Double damage from behind.' },
  criticalBurst: { br: 'assassin', ult: 1, n: 'Critical Burst', cd: 32, cost: 50, icon: 'eye', ramp: 'leaf', d: 'For 6 s every hit crits and you attack 40% faster.' },
  eternalExecution: { br: 'assassin', ult: 1, n: 'Eternal Execution', cd: 45, cost: 80, icon: 'skull', ramp: 'leaf', d: 'Vanish and cut down twelve targets. Kills enemies below 25% HP outright.' },
  // berserker
  boneBreaker: { br: 'berserker', n: 'Bone Breaker', cd: 6, cost: 0, icon: 'fist', ramp: 'blood', d: 'A crushing blow that breaks armor and stuns.' },
  groundSlam: { br: 'berserker', n: 'Ground Slam', cd: 9, cost: 18, icon: 'slam', ramp: 'dragon', d: 'Leap to the cursor and slam the ground.' },
  bloodlessFury: { br: 'berserker', n: 'Bloodless Fury', cd: 16, cost: 25, icon: 'heart', ramp: 'blood', d: 'For 7 s your hits heal you for 12% of damage dealt.' },
  rageMode: { br: 'berserker', ult: 1, n: 'Rage Mode', cd: 36, cost: 50, icon: 'rage', ramp: 'dragon', d: 'For 8 s: +60% attack, +35% attack speed, cannot be staggered.' },
  cataclysmSmash: { br: 'berserker', ult: 1, n: 'Cataclysm Smash', cd: 46, cost: 80, icon: 'slam', ramp: 'blood', d: 'Three colossal shockwaves, each bigger than the last.' }
};
for (const k in ABIL) ABIL[k].id = k;
