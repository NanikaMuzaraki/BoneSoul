# BONESOUL: Rise of the Undead

Open `index.html` in a desktop browser. No server, install or internet connection is needed.

| Key | Action |
| --- | --- |
| WASD / arrows | Move |
| Mouse | Aim |
| Left mouse (hold) | Attack. Every third hit is a finisher |
| Right mouse | Throw your skull. Press again to call it back |
| Space | Dodge (you cannot be hurt during it) |
| Q, E, R | Abilities. E opens at Stage 2, R (ultimate) at Stage 4 |
| F | Interact |
| 1 to 6 | Potions |
| I or Tab | Skeleton: body parts, bag, abilities |
| V | Evolution |
| M, J | Map, quests |
| Esc | Pause |

Keys can be changed in Settings (except Esc, Tab, arrows and potions).

## A run

Four floors: two in the Forgotten Graveyard, two in the Ancient Crypt. Each ends with a guardian (Old Gnaw, the Graveyard Warden, the Ancient Bone Golem, the Cursed Knight). A safe room with the merchant, forge, soul altar and Gravekeeper sits just before each guardian. Every floor hides one room behind a cracked wall: throw your skull at it.

Progress is stored in the browser's LocalStorage. A run is saved at the start of each floor. Settings can export and import the save as text.

## Where things are

- `data/` holds the numbers. Start here to rebalance.
  - `world.js`: floors (enemy health and damage multipliers), quests, achievements, story, events
  - `enemies.js`: enemies and bosses. `items.js`: equipment, weapons, recipes. `forms.js`: evolutions
  - `abilities.js`: cooldowns and costs. `upgrades.js`: level-up cards, mutations, synergies, permanent upgrades
- `js/enemy.js` and `js/boss.js`: how things attack. `js/abilities.js`: what your abilities do
- `js/paint.js`, `js/sprites.js`, `js/rig.js`: all pixel art is painted in code. The skeleton is assembled from its equipped parts every frame
- `js/map.js`: floor generation. `js/audio.js`: generated sound and music. `js/ui.js`: every screen
- `js/game.js`: main loop, rooms, rendering

Scripts load in order from `index.html` as plain scripts, because browsers block modules and JSON loading on pages opened from disk.

## Not in version 1.0 (reserved in the design document)

Haunted Forest, Fallen Kingdom, Eternal Throne, Spider Matriarch, Lich Sovereign, Skeleton King, Survival, Endless, Boss Rush and Evolution Challenge modes, cloud saves.
# BoneSoul
