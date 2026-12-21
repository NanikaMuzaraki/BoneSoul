# BONESOUL: Rise of the Undead

Open `index.html` in a desktop browser. No server or install is needed, and playing alone needs no internet connection.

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

## Playing together

"Play together" in the main menu opens a room for up to four players. One player creates it, the others type the room code or open the invite link (`?room=CODE`). Links only work for others once the game is hosted, for example on GitHub Pages; a copy opened from disk can still use room codes.

- Browsers connect directly to each other with [Trystero](https://github.com/dmotz/trystero), loaded from esm.sh only when a room is opened. There is no game server. Some office, school or mobile networks block direct connections; there is no relay (TURN) server to get around that.
- The first player in a room is the host. The host's browser runs the real game and sends 20 snapshots a second. The others send key presses and menu choices, and draw what the host reports.
- If the host leaves, the player who has been in the room longest takes over within a few seconds and the match goes on. Anyone who disconnects gets their character back if they return in the same tab before the match ends.
- The game never pauses. Level-ups and mutations wait until the fight is over. When a room locks, everyone is pulled in. Stand next to a fallen friend to bring them back; clearing the room does it too.
- Souls, bones and materials go to everyone. Chests, elites and guardians drop one item per player. Enemies get tougher with more players.
- Co-op matches are not saved, and they do not touch a saved solo run. Marrow, discoveries and achievements count for each player.

The address can also carry `name` (player name) and `host=1` (open the room as its host), which is what the GameLists rack sends.

## Where things are

- `data/` holds the numbers. Start here to rebalance.
  - `world.js`: floors (enemy health and damage multipliers), quests, achievements, story, events
  - `enemies.js`: enemies and bosses. `items.js`: equipment, weapons, recipes. `forms.js`: evolutions
  - `abilities.js`: cooldowns and costs. `upgrades.js`: level-up cards, mutations, synergies, permanent upgrades
- `js/enemy.js` and `js/boss.js`: how things attack. `js/abilities.js`: what your abilities do
- `js/paint.js`, `js/sprites.js`, `js/rig.js`: all pixel art is painted in code. The skeleton is assembled from its equipped parts every frame
- `js/map.js`: floor generation. `js/audio.js`: generated sound and music. `js/ui.js`: every screen
- `js/game.js`: main loop, rooms, rendering
- `js/party.js`: who is playing. `G.P` is always the player the code is about; alone, the party has one member. `js/actions.js`: every menu choice, checked before it is carried out
- `js/net.js`: rooms, Trystero, choosing the host. `js/coop.js`: snapshots, guests' view, co-op rules, taking over, room screen

Scripts load in order from `index.html` as plain scripts, because browsers block modules and JSON loading on pages opened from disk.

## Not in version 1.0 (reserved in the design document)

Haunted Forest, Fallen Kingdom, Eternal Throne, Spider Matriarch, Lich Sovereign, Skeleton King, Survival, Endless, Boss Rush and Evolution Challenge modes, cloud saves.
# BoneSoul
