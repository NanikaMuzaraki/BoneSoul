# Continue working on Bonesoul

This file lets you pick the project up on another computer. It is updated after every finished task. Last update: 2026-12-21.

## Start here

1. Get the code: `git clone https://github.com/NanikaMuzaraki/BoneSoul.git`, or `git pull` if you already have it.
2. Open the folder in Claude Code and say: **"Read CONTINUE.md and README.md, then let's continue."**
3. To play, open `index.html`. The public version is at https://nanikamuzaraki.github.io/BoneSoul/

Claude's chat history and memory stay on the old computer, so this file replaces them. The full game planner document is not in this repository. Paste it into the new chat if you want Claude to have all of it.

This file is only about Bonesoul. For all three games together (Game Holder, Bonesoul, SlimeBound), see [HANDOFF.md in the GameLists repository](https://github.com/NanikaMuzaraki/GameLists/blob/main/HANDOFF.md).

## Where the game is now

Bonesoul is a side-scrolling Metroidvania about a small skeleton, built one region at a time. Version 0.1, the Forgotten Graveyard, can be played from start to finish:

- 15 connected rooms, four regular enemies, one elite, and a two-phase boss, the Gravekeeper.
- Beating the Gravekeeper gives Soul Leap (double jump). The game ends at the door to Hollowroot Forest.
- Bones, weapons, charms, memories, a shop, a side quest, a map, a journal and three save slots.
- Online co-op for 2 to 4 players with a room code or invite link.

The older run-based game was removed. It is still in the git history at commit `f023364`, in `classic/`.

## Last thing we worked on: missing players in co-op

With 3 or 4 players, the host saw everyone but some guests did not see each other. Some home networks block a direct link between two players, and the game needed one between every pair.

**Fixed and live** (commit `9ddb786`). `src/net/net.js` now uses Trystero's `scale()` option, which passes messages through a player both can reach. It was tested with four browser tabs on one computer with some links blocked. It still needs a real game with friends on different networks. Everyone must refresh the page first.

Known limit: a player whose network blocks every other player still cannot join. That would need a TURN relay server.

Two smaller co-op fixes are also in (commit `71bd1e2`): a player who rejoins no longer shows up without a name, and a friend's new weapon or bones now show on your screen.

Still to check: whether leaving a room and quickly joining again is slow. The Game Holder had that problem, and `HANDOFF.md` describes its fix.

## Next update

Proposed, waiting for a go-ahead:

1. **Graveyard polish.** Tune jumping, fights and the Gravekeeper from what players felt.
2. **Hollowroot Forest.** About 12 to 15 more vertical rooms with giant mushrooms, roots, poisonous plants and a hidden settlement. Three or four new enemies, a new boss, new bones and charms, a new character and a side quest.
3. **Phantom Dash.** A fast dash through the air that dodges some attacks, opens forest paths and reveals a few secrets back in the graveyard.

Questions still open:

- Was the Gravekeeper too easy, too hard or about right with a group?
- Did jumping and attacking feel good?
- Did anything else go wrong in multiplayer?

Regions after that: Sunken Kingdom, Ashen Depths, Frozen Reliquary, Soul Cathedral. Abilities after that: Grave Cling (wall climbing, opens the upper forest), Soul Breaker, Abyssal Breath, Soul Shift.

## Rules for whoever works on this

- After changing anything in `src/`, run `python3 tools/bundle.py`. It rebuilds `play-offline.js`, which is what runs when `index.html` is opened from disk. Never edit that file by hand. A new module must also be added to the `order` list in the script.
- Every new feature must work in co-op. The notes at the top of `src/net/coop.js` explain who runs what.
- If a change makes old and new versions unable to play together, raise `NET_V` in `src/net/net.js`.
- Original designs only. Do not copy names or characters from other games. The planner's "Hollow Knight" enemy is called Hollow Guard here for that reason.
- After every finished task, update this file and push it. `CLAUDE.md` has the details.
- Ask before committing or pushing anything else. Pushing to `main` updates the public game.
- Progress is saved in the browser, so it does not move between computers by itself. Use export and import on the save slots.
- The automated tests were temporary scripts on the old computer and are not in this repository. Adding `?dev` to the address when the game is opened from disk exposes `window.BONE` for testing.

`README.md` covers the controls, the folder structure and how to add rooms.
