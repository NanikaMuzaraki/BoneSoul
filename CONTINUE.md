# Continue working on Bonesoul

This file lets you pick the project up on another computer. It is updated after every finished task. Last update: 2026-12-21.

## Start here

1. Get the code: `git clone https://github.com/NanikaMuzaraki/BoneSoul.git`, or `git pull` if you already have it.
2. Open the folder in Claude Code and say: **"Read CONTINUE.md and README.md, then let's continue."**
3. To play, open `index.html`. The public version is at https://nanikamuzaraki.github.io/BoneSoul/

Claude's chat history and memory stay on the old computer, so this file replaces them. The full game planner document is not in this repository. Paste it into the new chat if you want Claude to have all of it.

This file is only about Bonesoul. For all three games together (Game Holder, Bonesoul, SlimeBound), see [HANDOFF.md in the GameLists repository](https://github.com/NanikaMuzaraki/GameLists/blob/main/HANDOFF.md).

## Where the game is now

**The public game is still version 0.1.** Versions 0.2 to 0.5 are built on one computer but **their code is not pushed yet**, so a fresh clone does not contain them. Check `git log` for a commit after this one before starting on anything below.

Bonesoul is a side-scrolling Metroidvania about a small skeleton, built one region at a time.

- **0.1, public:** the Forgotten Graveyard. 15 rooms, four regular enemies, one elite, the Gravekeeper, Soul Leap, a shop, a side quest, three save slots, and online co-op for 2 to 4 players.
- **0.2, not pushed:** Hollowroot Forest. 13 rooms, a village, three enemies, the boss Old Briar, Phantom Dash, and two hidden graveyard rooms behind veils.
- **0.3, not pushed:** the Sunken Kingdom. 14 rooms, swimming, three enemies (Drowned Lantern, Coffin Crab, Grave Eel), the boss the Drowned Bellringer, and Grave Cling. Also four bones, two charms, a weapon, a shop, a side quest, a map, and a hidden forest room that needs Grave Cling. It ends at the Warm Door.
- **0.4, not pushed:** the Ashen Depths. 14 rooms with lava, fire vents and crumbling boards, three enemies (Ash Hound, Walking Kiln, Little Fuse), the boss Orrun, the Last Smith, and Soul Breaker. Also four bones, two charms, a weapon, a shop, a side quest and a map. It ends at the Frosted Door.
- **0.5, not pushed:** the Frozen Reliquary. 15 rooms with ice, icicles and wind, three enemies (Rime Acolyte, Glass Owl, Hungry Casket), the boss the Abbess of Names, and Abyssal Breath. Also four bones, two charms, a weapon, a shop, a side quest and a map. It ends at the doors of the Soul Cathedral.

The older run-based game was removed. It is still in the git history at commit `f023364`, in `classic/`.

## Last thing we worked on: version 0.5

- Abyssal Breath is up plus the Soul Burst key (`breathe` in `src/player/player.js`). It always melts ice walls (`I` in a room's shape). With 16 Soul Energy it reaches 98 pixels and does 13 damage. Without, it reaches 40 and does 1.
- Slippery floor is `G`, wind is `N` (`slickAt` and `windAt` in `src/world/tiles.js`). Wind never moves a skeleton that stands still. The Iron Cleats charm stops slipping.
- The Mouth of the Abyss gives Abyssal Breath, and it is needed to reach the boss.
- The Abbess's moves are in `src/enemies/abbess.js`. All five bosses share the fight code in `src/enemies/gravekeeper.js` (`BOSSES`).
- The Frosted Door now opens the ice instead of ending the game.
- **Travel between Soul Altars (new, not pushed):** rest, then press Interact again to pick any other altar where you have rested. It works in every region and with old saves. The code is `travel` in `src/world/world.js` and in `src/ui/ui.js`. Tested by script: a trip to all 15 altars, and in co-op, where only the skeleton that chooses it travels.
- Room names on the map no longer cover each other. This changes the map in every region.
- `NET_V` is 3 for 0.2 to 0.5, because none of them was ever public. If one is published without the next, raise it before publishing the next.

**Tested by scripts in a real browser:** the whole ice story works, from the door through both people, the locket quest, the font fight, the ice walls, the boss and her reward to the ending. Every new room, exit and item can be reached. The graveyard, forest, sea and ash stories still work. Two linked copies of the game share Abyssal Breath, melted ice, the boss fight, the frozen floor and the reward. In one early co-op run the ice did not melt. The cause was not proven (probably an enemy knocked the skeleton away). It worked in every run after that, 16 of them, and the weak breath now reaches a little further. The game starts both from disk and from a web server, and drawing is as fast as in 0.4.

**Not tested:** nobody has played 0.2, 0.3, 0.4 or 0.5 by hand. Difficulty, the feel of swimming, climbing, slamming and sliding, and sound are unjudged. Co-op 0.3 to 0.5 was only tested with two linked pages on one computer, without the real meeting servers (0.2 did connect through them). In co-op, ash boards, fire vents, icicles and wind run separately on each screen, so they can be slightly out of step. The 0.1 fix for missing players (commit `9ddb786`) still needs a game with friends on different networks. A player whose network blocks everyone else still cannot join without a TURN relay server.

**Boss fairness, measured by script:** every attack of all five bosses can be avoided. The Gravekeeper's jump, his slam in phase two, the Bellringer's leap and Orrun's leap usually need two moves in a row. The Abbess's tightest attacks are her fan of ice at close range and her ice wave, both in phase two. Health is 380, 520, 640, 760 and 880. Nothing was tuned because of this.

## Next step

1. Play 0.2 to 0.5 and tune them.
2. Push them.
3. **Graveyard polish**, skipped so far because it needs answers to the questions below.
4. **Soul Cathedral**, the next and last planned region, with the ability Soul Shift. Its door is in the room `threshing`.

Questions still open:

- Were the five bosses too easy, too hard or about right, alone and with a group?
- Did jumping, attacking, dashing, swimming, climbing, slamming and sliding on ice feel good?
- Did anything go wrong in multiplayer?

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
