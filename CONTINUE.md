# Continue working on Bonesoul

This file lets you pick the project up on another computer. It is updated after every finished task. Last update: 2026-12-22.

## Start here

1. Get the code: `git clone https://github.com/NanikaMuzaraki/BoneSoul.git`, or `git pull` if you already have it.
2. Open the folder in Claude Code and say: **"Read CONTINUE.md and README.md, then let's continue."**
3. To play, open `index.html`. The public version is at https://nanikamuzaraki.github.io/BoneSoul/

Claude's chat history and memory stay on the old computer, so this file replaces them. The full game planner document is not in this repository. Paste it into the new chat if you want Claude to have all of it.

This file is only about Bonesoul. For all the projects together (Game Holder, Bonesoul, SlimeBound, Harvest Hollow), see [HANDOFF.md in the GameLists repository](https://github.com/NanikaMuzaraki/GameLists/blob/main/HANDOFF.md).

## Where the game is now

**The public game is version 0.6.** Versions 0.2 to 0.5 were pushed on 2026-12-21 in commit `22155c3`, and 0.6 the same day in `22dc610`, so a fresh clone contains everything below.

Bonesoul is a side-scrolling Metroidvania about a small skeleton, built one region at a time.

- **0.1:** the Forgotten Graveyard. 15 rooms, four regular enemies, one elite, the Gravekeeper, Soul Leap, a shop, a side quest, three save slots, and online co-op for 2 to 4 players.
- **0.2:** Hollowroot Forest. 13 rooms, a village, three enemies, the boss Old Briar, Phantom Dash, and two hidden graveyard rooms behind veils.
- **0.3:** the Sunken Kingdom. 14 rooms, swimming, three enemies (Drowned Lantern, Coffin Crab, Grave Eel), the boss the Drowned Bellringer, and Grave Cling. Also four bones, two charms, a weapon, a shop, a side quest, a map, and a hidden forest room that needs Grave Cling. It ends at the Warm Door.
- **0.4:** the Ashen Depths. 14 rooms with lava, fire vents and crumbling boards, three enemies (Ash Hound, Walking Kiln, Little Fuse), the boss Orrun, the Last Smith, and Soul Breaker. Also four bones, two charms, a weapon, a shop, a side quest and a map. It ends at the Frosted Door.
- **0.5:** the Frozen Reliquary. 15 rooms with ice, icicles and wind, three enemies (Rime Acolyte, Glass Owl, Hungry Casket), the boss the Abbess of Names, and Abyssal Breath. Also four bones, two charms, a weapon, a shop, a side quest and a map. It ends at the doors of the Soul Cathedral.
- **0.6:** the Soul Cathedral, the last planned region. 14 rooms in two worlds, three enemies (Unsung Voice, Swinging Censer, Two-Hearted Warden), the last boss King Oswin, Soul Shift, and the end of the story. Also four bones, two charms, a weapon, a shop, a side quest and a map.

The older run-based game was removed. It is still in the git history at commit `f023364`, in `classic/`.

## Last thing we worked on: version 0.6

- Soul Shift is its own key, F, or LB on a gamepad (`soulShift` in `src/player/player.js`). **Mend is now only on LT**, because LB was needed. Each skeleton has its own `shift`: 0 is the living world, 1 the other. Entering a room always puts it back to 0.
- Gold and violet blocks are `Y` in a room's shape. Enemies are stopped by both. Leave a tile of air between a gold wall and a violet one, or nobody can pass.
- An enemy or a shot with a `realm` only touches skeletons in the same world (`away` in `src/systems/combat.js`).
- The Mirror gives Soul Shift, and it is needed to reach the last boss. His moves are in `src/enemies/king.js`.
- The Soulheart ends the story. Afterwards you can keep exploring, and small lights rise in every room.
- The cathedral door now opens the last region instead of ending the game.
- Two of the new rooms first had the same internal names as older ones and silently replaced them. That is fixed, and `tools/bundle.py` now refuses to build when a room, item or person is defined twice.
- Also new since 0.4: **travel between Soul Altars**. Rest, then press Interact again to pick any other altar where you have rested (`travel` in `src/world/world.js` and `src/ui/ui.js`).
- `NET_V` is 3, both in 0.5 (public for about an hour) and in 0.6. A page still open on 0.5 can therefore join a 0.6 game, and should be refreshed. Raise it with the next change that stops old and new versions from playing together.

**Tested by scripts in a real browser:** the whole cathedral story works, from the door through both people, the paper crown quest, the mirror fight, the gold and violet walls and the king to the ending. Every new room, exit and item can be reached, and the golden walls cannot be passed without Soul Shift. The older rooms are unchanged, and the ash, sea and ice stories and the first bosses still work. Two linked copies of the game share Soul Shift, the king, his worlds, his light and his reward. The game starts both from disk and from a web server, and drawing is as fast as in 0.5.

**Not tested:** nobody has played 0.2 to 0.6 by hand. Difficulty, the feel of the new moves, and sound are unjudged. No real gamepad was used. Co-op over the real meeting servers was tested on 2026-12-22 (see below), but only on one computer. In co-op, ash boards, fire vents, icicles and wind run separately on each screen, so they can be slightly out of step. The 0.1 fix for missing players (commit `9ddb786`) still needs a game with friends on different networks. A player whose network blocks everyone else still cannot join without a TURN relay server.

**Boss fairness, measured by script:** every attack of all six bosses can be avoided. The hardest is the king's pair of waves, one gold and one violet, half a second apart: shift between them. Up close in phase two, 4 of 120 random tries got through unhurt. Health is 380, 520, 640, 760, 880 and 1000.

## In progress: the world expansion, step 1 (started 2026-12-22, NOT PUSHED)

Plan: grow from 87 rooms to 320 mapped rooms in 28 area maps across three tiers (Lower Outer Wilds, Upper Citadel Stack above the Soul Cathedral, Coastal Archipelago to the west), one district at a time. The table of all 28 areas is `src/data/areas.js`. Step 1, being built: acts (`actState`, act-gated doors and rooms; Act 2 starts when King Oswin falls), area maps with a Quill that sketches visited rooms when you rest, a zoomable and pannable map, a camera that pulls back in big rooms (Settings, Camera: Close, Auto, Far), the big Mossback enemy (armored front, open back, a weak bulb the sling hits), and the first district, the Mossmere Grottos (rooms 88 to 98, under the Well of Boards). If this note is still here, check `git status` on the first computer.

## Last thing built: the Items update (2026-12-22), built and tested, NOT PUSHED YET

The code is on the first computer only, waiting for a yes to push. If this line still says NOT PUSHED, check `git status` on the first computer before building anything else.

- **Relics** (`RELICS` in `src/data/items.js`): 12, one or two per region, in chests. Always on, shown in the new Pause tab **Relics** together with materials and trinkets. Shared in co-op like charms.
- **Materials:** Grave Dust (1 per enemy, 3 per elite, 10 per boss, doubled by the Glass Chime) and Soul Embers (1 per elite, 2 per boss). Each player's own.
- **Hob, the Bone Smith** (`smith` in `src/data/npcs.js`), at x6 in Lanternroot: upgrades to +3 (`UPGRADES`, `sharper()`), 30 dust make 1 ember, sells the Rib Sling (150) and the Lantern Flail (220). Upgrades are each player's own.
- **Weapons:** Bone Needle, Grave Pike, Tomb Maul (chests in rows, thornway, crucible), Rib Sling (`throw`, a flying bone, `toss()` in `player.js`), Lantern Flail (`both`, hits both sides).
- **Mister Penny, the Collector** (`collector`), in Lanternroot and each town: buys the 8 trinkets (`TRINKETS`). Sold trinkets are listed in `save.sold` and never come back, even from a friend.
- Some shard piles became chests in the same spot. `NET_V` is 4, and older saves get the new fields when loaded.
- Tests that passed: all 23 chests give their item, relic stats add up, drops, the forge, buying, selling, the flail behind you, the sling at range, old saves and export/import, 87/87 rooms, and a co-op test over the real servers (shared relics and trinkets, personal materials, upgrades and sales).

## Before that: save options (2026-12-22), pushed and live

- **Your journeys:** a filled slot has **Move** instead of Export: Download a file (`.bonesoul`), Send to another computer, or Copy as text. An empty slot's **Import** offers Load a file, Receive from another computer, or Paste text.
- **Play together:** when no room is open, the screen shows **Your shared journey** with Move and Replace (or Bring one in), so shared journeys can be moved too. Before, they could not.
- **Sending** is in `src/net/send.js`. Both computers type the same six character code. It uses the same meeting servers as co-op, in its own room (`bonesoul-adventure-send-1`, two people at most). The receiver checks the save with `repair()` before keeping it, and a different `NET_V` is refused. It gives up after three minutes.
- `importSlot` now keeps whatever it replaces as that slot's `.backup`.
- `TRYSTERO` in `src/net/net.js` is exported so `send.js` uses the same pinned version.

Tested by clicking the real buttons: download, load the file with a real click (and a file that is not a save is refused), paste (and bad text refused), sending a slot and a shared journey between two separate browsers over the real servers (about 3 seconds), the old shared journey kept as backup, a short code refused. The web version loads the new module, and the co-op rejoin test still passes.

Not tested: two really different computers or networks, phones.

## Check on 2026-12-22, after pulling 0.6 onto the first computer

- All 87 rooms in the six regions load, run four seconds of play with their 147 enemies, and draw, with no errors. Every opening between rooms leads to a room. The two that meet a wall on the other side are on purpose: a cracked wall into the Sealed Cell and an ice wall into the Room Nobody Counted.
- A save made by 0.1 still loads and plays, and export then import keeps it intact.
- The web version (modules) and the copy opened from disk both start without errors, with no outside requests until a co-op room is opened. The live site matches `main`.
- `tools/bundle.py` crashed on Python 3.9 (the Mac's built-in version), because `write_text(newline=...)` needs Python 3.10. It now writes the file with `open(...)`, which works on both. The rebuilt `play-offline.js` is identical to the pushed one. This fix is pushed.
- On the first computer the folder is now called `BoneSoul`, the same as the repository.

## Co-op test on 2026-12-22, over the real meeting servers

Separate browsers on one computer, connecting through Trystero exactly as friends would. All passed:

- Four players, with two of them unable to link directly: everyone sees everyone. Progress one player finds (Phantom Dash, Soul Shift) reaches all, also through the relay.
- Old Briar with four players: he has the same scaled health for all (1612), wakes for all when one walks up, and the doors shut. A hit from a player who does not run the room lands for everyone. All see him in the same place. When he falls, he is beaten and the doors open for all four. D sees A shift to the other world.
- Leaving and rejoining at once took under a second, three times. A player joining a journey under way lands next to a friend in the same shared journey. When the leader leaves, the other two carry on with a new leader and still see each other.
- No errors in any browser.

Still not tested: friends on really different networks, the other five bosses in co-op, and anyone playing by hand.

## Next step

1. Play 0.2 to 0.6 and tune them. This matters most now: all planned regions and abilities are built, and they are public.
2. **Graveyard polish**, skipped so far because it needs answers to the questions below.
3. After that there is no planned region left. Ideas from the plan that are still open: more abilities. Also tune item prices and upgrade costs after playing.

Questions still open:

- Were the six bosses too easy, too hard or about right, alone and with a group?
- Did jumping, attacking, dashing, swimming, climbing, slamming, sliding on ice and shifting worlds feel good?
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
