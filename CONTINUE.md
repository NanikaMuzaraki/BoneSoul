# Continue working on Bonesoul

This file lets you pick the project up on another computer. It is updated after every finished task. Last update: 2026-12-21.

## Start here

1. Get the code: `git clone https://github.com/NanikaMuzaraki/BoneSoul.git`, or `git pull` if you already have it.
2. Open the folder in Claude Code and say: **"Read CONTINUE.md and README.md, then let's continue."**
3. To play, open `index.html`. The public version is at https://nanikamuzaraki.github.io/BoneSoul/

Claude's chat history and memory stay on the old computer, so this file replaces them. The full game planner document is not in this repository. Paste it into the new chat if you want Claude to have all of it.

This file is only about Bonesoul. For all three games together (Game Holder, Bonesoul, SlimeBound), see [HANDOFF.md in the GameLists repository](https://github.com/NanikaMuzaraki/GameLists/blob/main/HANDOFF.md).

## Where the game is now

**The public game is still version 0.1.** Version 0.2 is finished on one computer but **its code is not pushed yet**, so a fresh clone does not contain it. Check `git log` for a commit after this one before starting on anything below.

Bonesoul is a side-scrolling Metroidvania about a small skeleton, built one region at a time.

- **0.1, public:** the Forgotten Graveyard. 15 rooms, four regular enemies, one elite, the Gravekeeper, Soul Leap, a shop, a side quest, three save slots, and online co-op for 2 to 4 players.
- **0.2, not pushed:** Hollowroot Forest. 13 rooms, the village of Lanternroot, three new enemies (Sporeling, Root Snapper, Grave Moth), the boss Old Briar, and Phantom Dash. Also three bones, two charms, a weapon, a shop, a side quest, a forest map, and two hidden rooms in the graveyard behind veils. It ends at the Drowned Stair.

The older run-based game was removed. It is still in the git history at commit `f023364`, in `classic/`.

## Last thing we worked on: version 0.2

- Phantom Dash is the tumble key in midair. It passes through veils (`V` in `src/data/rooms.js`).
- Both bosses share the fight code in `src/enemies/gravekeeper.js` (`BOSSES`). Old Briar's own moves are in `src/enemies/briar.js`.
- Old saves work. One that already reached the forest door only has to touch the door again.
- `NET_V` is now 3, so everyone must refresh the page before playing together.
- `tools/bundle.py` now also works on Windows.

**Tested by scripts in a real browser:** every new room, exit and item can be reached, and the veiled places cannot be reached without the dash. Both bosses can be beaten and leave their reward. An old save opens the forest. Two linked copies of the game share enemies, hits, the boss fight and the reward. The game starts both from disk and from a web server.

**Not tested:** nobody has played it by hand. Difficulty, jump feel and sound are unjudged. Co-op 0.2 has connected through the real meeting servers, but only between two browsers on one computer, and the 0.1 fix for missing players (commit `9ddb786`) still needs a game with friends on different networks. A player whose network blocks everyone else still cannot join without a TURN relay server.

**Leaving and quickly rejoining:** it took one to two seconds, both before and after the change, so the Game Holder's slow rejoin did not show up here. Its fix (`clearUserIdentity`) is in `src/net/net.js` anyway, because the old code did reuse the same player id on every visit.

**Boss fairness, measured by script:** every attack of both bosses can be avoided. Old Briar's each need one well-timed move. The Gravekeeper's jump, and his slam in phase two, need two moves in a row, and the slam is hardest to avoid when standing right next to him. Nothing was changed because of this.

## Next step

1. Play 0.2 and tune it. Old Briar has 520 health against the Gravekeeper's 380.
2. Push 0.2.
3. **Graveyard polish**, skipped so far because it needs answers to the questions below.
4. **Sunken Kingdom**, the next region. Its door is at the Drowned Stair.

Questions still open:

- Were the Gravekeeper and Old Briar too easy, too hard or about right, alone and with a group?
- Did jumping, attacking and dashing feel good?
- Did anything go wrong in multiplayer?

Regions after that: Ashen Depths, Frozen Reliquary, Soul Cathedral. Abilities after that: Grave Cling (wall climbing), Soul Breaker, Abyssal Breath, Soul Shift.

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
