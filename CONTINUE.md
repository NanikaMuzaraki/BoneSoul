# Continue working on Bonesoul

This file lets you pick the project up on another computer. It is updated after every finished task. Last update: 2026-12-21.

## Start here

1. Get the code: `git clone https://github.com/NanikaMuzaraki/BoneSoul.git`, or `git pull` if you already have it.
2. Open the folder in Claude Code and say: **"Read CONTINUE.md and README.md, then let's continue."**
3. To play, open `index.html`. The public version is at https://nanikamuzaraki.github.io/BoneSoul/

Claude's chat history and memory stay on the old computer, so this file replaces them. The full game planner document is not in this repository. Paste it into the new chat if you want Claude to have all of it.

This file is only about Bonesoul. For all three games together (Game Holder, Bonesoul, SlimeBound), see [HANDOFF.md in the GameLists repository](https://github.com/NanikaMuzaraki/GameLists/blob/main/HANDOFF.md).

## Where the game is now

**The public game is still version 0.1.** Versions 0.2, 0.3 and 0.4 are built on one computer but **their code is not pushed yet**, so a fresh clone does not contain them. Check `git log` for a commit after this one before starting on anything below.

Bonesoul is a side-scrolling Metroidvania about a small skeleton, built one region at a time.

- **0.1, public:** the Forgotten Graveyard. 15 rooms, four regular enemies, one elite, the Gravekeeper, Soul Leap, a shop, a side quest, three save slots, and online co-op for 2 to 4 players.
- **0.2, not pushed:** Hollowroot Forest. 13 rooms, a village, three enemies, the boss Old Briar, Phantom Dash, and two hidden graveyard rooms behind veils.
- **0.3, not pushed:** the Sunken Kingdom. 14 rooms, swimming, three enemies (Drowned Lantern, Coffin Crab, Grave Eel), the boss the Drowned Bellringer, and Grave Cling. Also four bones, two charms, a weapon, a shop, a side quest, a map, and a hidden forest room that needs Grave Cling. It ends at the Warm Door.
- **0.4, not pushed:** the Ashen Depths. 14 rooms with lava, fire vents and crumbling boards, three enemies (Ash Hound, Walking Kiln, Little Fuse), the boss Orrun, the Last Smith, and Soul Breaker. Also four bones, two charms, a weapon, a shop, a side quest and a map. It ends at the Frosted Door.

The older run-based game was removed. It is still in the git history at commit `f023364`, in `classic/`.

## Last thing we worked on: version 0.4

- Soul Breaker is down plus the Soul Burst key in midair (`crash` in `src/player/player.js`). It costs nothing and breaks slabs of black glass (`C` in a room's shape). Keep the air above a slab free: a platform there catches the fall.
- Lava (`L`) hurts like spikes. Ash boards (`A`) give way after about two thirds of a second and come back (`updAsh` in `src/world/tiles.js`).
- The Silent Anvil gives Soul Breaker, and it is needed to reach the boss.
- Orrun's moves are in `src/enemies/smith.js`. All four bosses share the fight code in `src/enemies/gravekeeper.js` (`BOSSES`).
- The Warm Door now opens the ash instead of ending the game.
- `NET_V` is 3 for 0.2, 0.3 and 0.4, because none of them was ever public. If one is published without the next, raise it before publishing the next.

**Tested by scripts in a real browser, on the finished build:** the whole ash story works, from the door through both people, the whistle quest, the anvil fight, the glass floors, the lava crossing, the boss and his reward to the ending. Every new room, exit and item can be reached. The graveyard, forest and sea stories still work. Two linked copies of the game share Soul Breaker, broken glass, the boss fight and the reward. The game starts both from disk and from a web server.

**Not tested:** nobody has played 0.2, 0.3 or 0.4 by hand. Difficulty, the feel of swimming, climbing and slamming, and sound are unjudged. Co-op 0.3 and 0.4 were only tested with two linked pages on one computer, without the real meeting servers (0.2 did connect through them). In co-op, ash boards and fire vents run separately on each screen, so they can be slightly out of step. The 0.1 fix for missing players (commit `9ddb786`) still needs a game with friends on different networks. A player whose network blocks everyone else still cannot join without a TURN relay server.

**Boss fairness, measured by script:** every attack of all four bosses can be avoided. The Gravekeeper's jump, his slam in phase two, the Bellringer's leap and Orrun's leap usually need two moves in a row. Health is 380, 520, 640 and 760. Nothing was tuned because of this.

## Next step

1. Play 0.2, 0.3 and 0.4 and tune them.
2. Push them.
3. **Graveyard polish**, skipped so far because it needs answers to the questions below.
4. **Frozen Reliquary**, the next region. Its door is the Frosted Door.

Questions still open:

- Were the four bosses too easy, too hard or about right, alone and with a group?
- Did jumping, attacking, dashing, swimming, climbing and slamming feel good?
- Did anything go wrong in multiplayer?

Region after that: Soul Cathedral. Abilities after that: Abyssal Breath, Soul Shift.

## Rules for whoever works on this

- After changing anything in `src/`, run `python3 tools/bundle.py` (`python` on Windows). It rebuilds `play-offline.js`, which is what runs when `index.html` is opened from disk. Never edit that file by hand. A new module must also be added to the `order` list in the script.
- Every new feature must work in co-op. The notes at the top of `src/net/coop.js` explain who runs what.
- If a change makes old and new versions unable to play together, raise `NET_V` in `src/net/net.js`.
- Original designs only. Do not copy names or characters from other games. The planner's "Hollow Knight" enemy is called Hollow Guard here for that reason.
- After every finished task, update this file and push it. `CLAUDE.md` has the details.
- Ask before committing or pushing anything else. Pushing to `main` updates the public game.
- Progress is saved in the browser, so it does not move between computers by itself. Use export and import on the save slots.
- The automated tests were temporary scripts on the old computer and are not in this repository. Adding `?dev` to the address when the game is opened from disk exposes `window.BONE` for testing.

`README.md` covers the controls, the folder structure and how to add rooms.
