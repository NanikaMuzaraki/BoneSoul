# Continue working on Bonesoul

This file lets you pick the project up on another computer. It is updated after every finished task. Last update: 2026-12-23.

## Start here

1. Get the code: `git clone https://github.com/NanikaMuzaraki/BoneSoul.git`, or `git pull` if you already have it.
2. Open the folder in Claude Code and say: **"Read CONTINUE.md and README.md, then let's continue."**
3. To play, open `index.html`. The public version is at https://nanikamuzaraki.github.io/BoneSoul/

Claude's chat history and memory stay on the old computer, so this file replaces them. The full game planner document is not in this repository. Paste it into the new chat if you want Claude to have all of it.

This file is only about Bonesoul. For all the projects together (Game Holder, Bonesoul, SlimeBound, Harvest Hollow), see [HANDOFF.md in the GameLists repository](https://github.com/NanikaMuzaraki/GameLists/blob/main/HANDOFF.md).

## Where the game is now

**The public game is version 0.6 plus the Items update, world expansion Phases 0 to 2** (pushed in `f7814d6`), **smoother animation, shops you walk into with backstories, and Phase 3 up to the Ossein Gate** (pushed 2026-12-22 in `32f14da`), **the rest of Phase 3, the whole City of Bone** (pushed after `6b98ad0`), **and the Depth update with Phase 4** (pushed in `af80fb8`). **Phase 5, the last part of the world expansion, with the story pass** (pushed in `25ef08e`), **and the enemy respawn timer with Boss Rush** (pushed in `b3c649b`), **and the Wardrobe** (pushed in `f58778e`). **and cloud saves** (pushed 2026-12-22, in the commit after `f58778e`). **The newest rounds are the sections below.** The game now has 364 rooms in 29 area maps, counting houses. Versions 0.2 to 0.5 were pushed on 2026-12-21 in commit `22155c3`, and 0.6 the same day in `22dc610`, so a fresh clone contains everything below.

Bonesoul is a side-scrolling Metroidvania about a small skeleton, built one region at a time.

- **0.1:** the Forgotten Graveyard. 15 rooms, four regular enemies, one elite, the Gravekeeper, Soul Leap, a shop, a side quest, three save slots, and online co-op for 2 to 4 players.
- **0.2:** Hollowroot Forest. 13 rooms, a village, three enemies, the boss Old Briar, Phantom Dash, and two hidden graveyard rooms behind veils.
- **0.3:** the Sunken Kingdom. 14 rooms, swimming, three enemies (Drowned Lantern, Coffin Crab, Grave Eel), the boss the Drowned Bellringer, and Grave Cling. Also four bones, two charms, a weapon, a shop, a side quest, a map, and a hidden forest room that needs Grave Cling. It ends at the Warm Door.
- **0.4:** the Ashen Depths. 14 rooms with lava, fire vents and crumbling boards, three enemies (Ash Hound, Walking Kiln, Little Fuse), the boss Orrun, the Last Smith, and Soul Breaker. Also four bones, two charms, a weapon, a shop, a side quest and a map. It ends at the Frosted Door.
- **0.5:** the Frozen Reliquary. 15 rooms with ice, icicles and wind, three enemies (Rime Acolyte, Glass Owl, Hungry Casket), the boss the Abbess of Names, and Abyssal Breath. Also four bones, two charms, a weapon, a shop, a side quest and a map. It ends at the doors of the Soul Cathedral.
- **0.6:** the Soul Cathedral, the last planned region. 14 rooms in two worlds, three enemies (Unsung Voice, Swinging Censer, Two-Hearted Warden), the last boss King Oswin, Soul Shift, and the end of the story. Also four bones, two charms, a weapon, a shop, a side quest and a map.

The older run-based game was removed. It is still in the git history at commit `f023364`, in `classic/`.

## Small polish after a full check (2026-12-24), pushed and live

- **Where the code is:** on `main`, commit `d284aa1`, version `a05deb9b127e`. The live site was checked: the game file, styles and page match.
- **Changed:** messages no longer cover the Map button, on phones (`--msg` in `placeTouch`, `src/ui/touch.js`) or on a computer (`#toasts` in `styles/main.css`). The map's - and + and the Bestiary buttons are bigger on touch screens. The credits say only "Coded with help from Claude." Save and cloud texts say "device" instead of "computer". The README section "What is in 0.6" is now "Regions and what is in them".
- **Tested:** messages and buttons at five phone and tablet sizes and three computer sizes, 16 menus at three sizes, touch, controller, four players, and two PCs with two phones. No errors.
- **The live game was checked first:** all 364 rooms open, and guarded chests work with four players, also when the one running the room leaves.
- **Still needs people:** difficulty, real phones, sound by ear, long co-op between real computers.
- **Next step:** hear from the player how hard the new fights feel, and tune.

## Harder, and every fight its own (2026-12-23), pushed and live

- **Where the code is:** on `main`, merge commit `8bbcb94`, version `512053170887`. The live site was checked: all 62 files match, and the tests passed on the live copy.
- **Why:** the player found the game too easy once weapons came in, items too easy to get, bosses sharing attacks, and later enemies feeling like the first ones recoloured.
- **Weapons:** a damage bonus is now scaled by swing time and counts less after the first 3 points (`stats` in `src/systems/progress.js`, `pace`). Attack speed counts half after 20%. Upgrades give 12% a level and cost more. With everything, all weapons land at 60 to 87 damage a second (measured), where fast ones used to reach about 150 to 210. Soul per hit follows swing time too.
- **Enemies and bosses:** more health deeper in (`HARDY` in `foes.js`), hits cannot freeze an enemy again within .55 s, and bosses are harder to stagger each time. Hits take 2 hearts in the Soul Cathedral, acts two and three, and from the fourth boss on (`bite` in `combat.js`). Gentle mode stays at 1.
- **Guarded finds:** 103 chests, 9 fragments and 67 caches seal when touched, and guards of that region rise (`WARDENS`, `wardWaves`, `wakeWard`, `updWard` in `src/world/props.js`). Guard keys contain `#` and leave no loot. A broken seal is the flag `ward.<key>`. Shop gear costs 1.6 times as much, maps cost the same. No chest was moved.
- **Bosses:** no boss uses another's projectiles, and the copied jumps, rains and sweeps are gone. New projectiles and their pictures are in `src/enemies/shots2.js`.
- **Enemies:** 17 have new behaviour in `src/enemies/foes2.js`. `like` in `FOES` is gone: every enemy has its own entry in the AI. Tips in the bestiary match.
- **Co-op:** `NET_V` is 8, so everybody in a party needs the new version.
- **Tested:** all rooms, all 10 bosses with a bot, every boss attack in pictures, every guarded find opened, 53 screens at three sizes, random keys, 60 frames a second, and co-op with two browsers (a guest wakes a guarded chest, both see the same boss attacks). No errors.
- **Not tested:** how hard it feels to a person. The numbers above are the ones to change if it is too much.
- **Left out on purpose:** lighting and shaders. The player asked, then took it back.
- **Next step:** hear from the player how hard it feels, and tune.

## A map button, and M for the map (2026-12-23), pushed and live

- **Where the code is:** on `main`, merge commits `7965500` (button) and `d63a733` (M key), version `d0ffec2d0eb6`. All 60 live files match, and the button and the keys were tried on the live copy.
- **Computer:** a Map button in the top right corner, showing the key or controller button that does the same. It is made in `src/ui/hud.js` (`mapButton`). It never takes the focus, so the jump key cannot press it, and it hides with the "show health" setting, on touch screens and during endings.
- **Keys:** M opens and closes the map. Tab still does too, as long as nothing else is set to Tab. A player who had already given M to something else keeps the map on Tab (`keyOf` and `isKey` in `src/core/input.js`).
- **Phones:** the map button was already there, but its icon was unclear. It is now a small treasure map, and the Map, Menu and Emotes buttons have their names under them (`src/ui/touch.js`).
- **Not tested:** a real phone, and the button with a real controller.

## The polish round (2026-12-23), pushed and live

- **Where the code is:** on `main`, merge commit `fa09a51`, version `dfd2b742f4ae`. The live site was checked: all 60 files match, and the tests passed on the live copy.
- **Enemies:** `vaultkeeper`, `bargeman`, `cinderhulk`, `cogwheel`, `tinker`, `bellwraith`, `slagling` and `kite` have new drawings in `src/enemies/art.js`. Drawings only: hit areas, timings and health are the same.
- **Outdoor forges** (`rfsecret`, `gforge`): a small stone hearth, `FURN.hearth` in `src/world/interior.js`, with a moving flame in `src/world/propart.js`.
- **Room names:** no name is used twice now. Only the shown names changed, not the room ids: `hmnames` The Worn Names, `sbellows` The Slag Bellows, `osecret` The Lampman's Closet, `cnave` The Bell Nave, `sttrial` The Sunken Choir Loft, `utrace` The Last Breath (its race is The Last Breath Run).
- **Screens:** shop headings start with a capital, the hearts and shards hide while an ending is on screen (`data-ui` on the page's root says which screen is open), and wardrobe colours are 40 px on touch screens.
- **Backdrops:** hills, clouds, islands and terraces in `gale`, `bay` and `quarry` now carry on across the join of the repeating picture. The `frost` join is still there but sits between arches and is hard to see.
- **Tested before the push:** all 364 rooms, all 10 bosses with a bot, 53 menu screens at three sizes, random keys in every room, talk, houses, co-op with two browsers, 60 frames a second in nine rooms, and each new enemy through its attacks and its death. No errors.
- **Nothing can lock you out:** a flood through the real tile grids reaches all bosses, all endings and all 40 memories. It ignores jump height, so it does not prove every jump.
- **Not tested:** a person playing it through, difficulty, real phones, sound by ear, co-op between two real computers with the new look.

## The insides of the houses, redrawn (2026-12-23), pushed and live

- **Where the code is:** on `main`, merge commit `ad2291d`, version `3291297f7b68`. The live site was checked: all 60 files match, and the tests passed on the live copy.
- **What it is:** all 19 houses have their own walls, ceiling, windows, lamps and furniture, in the new `src/world/interior.js`. `HOUSE_IN` has one entry per house: `wall`, `dado` (lower wall), `ceil`, and `set`, a list of `[piece, x, y, options]` in pixels (y 0 means it stands on the floor). The pieces are in `FURN`, the small things on shelves and tables in `SMALL`.
- **How it draws:** `paintInterior` paints the still things once with the room (called from `dress` in `terrain.js`); `liveInterior` draws what moves every frame (fires, lamps, steam, pendulums, gears, fish), called from `scene.js`. It is only scenery: nothing to bump into, and the rooms keep their size, doors and people.
- **`rooms.js`:** the old `decor` things, and most standing lamps, are gone from the houses. Doors and people are untouched. The 34 `decor` things outside the houses use the same new furniture through `furniture()`, except the two small forges, which keep the old drawing.
- **Tested:** every house by its real door (in, talk to everybody, out, back in), 60 frames a second as before, upright phone, the hub, a play run, hitboxes, portraits. No errors. Not tested: co-op.

## New little skeletons and portraits for every townsperson, and no more glow (2026-12-23), pushed in `ee71e76` and checked live (all 59 files match, tests pass on the live copy)

Decided with the player: in the world everybody stays a small, simple skeleton. The detail is only in the 64x64 portrait in the talk box. A standing full-body figure was tried and dropped (scary), and so were the tall soul-form characters (rough, not Bonesoul any more).

- **Next step:** try the new look in co-op with two real players. Ideas not started: portraits that blink and move their mouths while talking; removing the old robed drawings from `personRaw`.
- **Portraits:** all 36 people, in `src/ui/faces.js`, put together from shared parts (skulls, eyes, mouths, hair, hoods, hats, tools) in `FOLK_FACE`, one line each plus a small `x(p)` for what is only theirs. `talkFace` in `src/ui/ui.js` shows them; signs and anybody without one keep the small figure. Each is painted once, the first time you talk (about 0.1 s), then kept.
- **In the world:** the player liked Maelis, Odo, Sable and Merrow best (real bones showing, no big robe), so everybody looks like that now, in `src/world/folk.js` (Maelis and Sable are still in `BONEFOLK` in `src/world/propart.js`): one line each in `FOLK_LOOK` (bones, eyes, hat, hair, cape, apron, tool, things on the back), matching their portrait. Heights and hunches still come from `FOLK` in `src/world/propart.js`. The old robed drawings are still in `personRaw` but no longer used for these people; they can go once the player is happy.
- **The look the player chose:** only bone and soul, in real clothes. White skulls (no skin, no blush), dark sockets with big bright eyes, a small nose hole and a stitched smile, short round jaws. Hair and beards are soul: see-through (`fcGhost` in `src/ui/faces.js`, `fkSoul` in `src/world/folk.js`). Robes, scarves, aprons, hoods, hats and tools are solid, and the robes are closed: no ribs on show in a portrait. Keep new portraits like this.
- **Everybody unique (second pass, 2026-12-23):** `src/ui/facedress.js` holds what sets people apart: hood cuts and trims (`HOOD_CUT`, `HOOD_TRIM`), cloth patterns (`PATTERN`), things sewn on the front (`FRONT`), brows, small marks on the bone (`MARK`) and a dim scene of their own place behind each of the 36 (`PLACE`). `faces.js` has more skulls, eye sockets, mouths, noses and hats. Each person picks theirs in `FOLK_FACE`. In the world, `FK_TRIM` and the new hats in `src/world/folk.js` match. Avoid pale stripes across the chest (they read as ribs) and pale dots round the face (they read as teeth). Tested: all 36 portraits on desktop and upright phone, all 36 little figures, the hub, a play run and the hitboxes, no errors. Not tested: co-op.
- **No two share hair (third pass, 2026-12-23):** every visible hairstyle is used once (`HAIRS` in `faces.js`, `FK_HAIR` in `folk.js`, same names in both), every fringe under a hood is different (`FRINGE`), and each of the seven beards has its own shape (`BEARD`, and `FK_FACE.beard` in the world). A new person needs a new style, not a reused one. Same checks run again, no errors; co-op still not tested.
- **Glow:** the glow round every figure in the world (hero, friends, townspeople, coats, bosses) is switched off with `SOUL_GLOW = false` in `src/core/paint.js`. The Body styles are unchanged.
- **Tested:** all 36 people facing both ways and moving, the two lamps that light after a favour, drawing speed (about 0.2 ms each), the town square, all 36 portraits on desktop and an upright phone, the hitbox test, keyboard play. No errors. Not tested: co-op.
- **Set aside:** local git stash "soul-form tall characters (set aside)". Local tags: `backup-before-glow` (`62b293f`) and `backup-with-glow` (`f32f4fc`, the public game before this push).

## Soul glow, Body styles, new townsfolk looks and true hitboxes (2026-12-23), pushed in `f32f4fc` and checked live (all 56 files match, tests pass on the live copy)

- **Soul essence:** every skeleton now has a faint, coloured soul glow round its bones (`soulHalo`/`soulFigure` in `src/core/paint.js`). It is on the hero (your eye colour, purple in Soul Shift), friends (their eye colour), every townsperson (own colour per person), coats and bosses (brighter, warmer when angry). The glow is drawn from the real silhouette, so it fits any shape.
- **Body styles (looks only):** a new Wardrobe section, Body: Plain, Lashes, Ribbon, Sweet (lashes, blush, bow), Soul hair, Soul gown, Graceful (hair, gown, lashes). Hair and gown are translucent soul shapes round the bones (`soulForm` in `src/player/art.js`). Saved in the wardrobe and sent in co-op, so friends see it. Data: `BODIES`/`BODY_PARTS` in `src/data/cosmetics.js`.
- **Townsfolk:** a new townsperson, Maelis, the Dancer, in the square (hub, x 20). Every person now has their own build (taller, shorter, wider, hunched) and glow colour from the `FOLK` table in `src/world/propart.js`; Odo, Sable and Merrow have new designs (`BONEFOLK`). Still shared: about 11 people wear the same hood, worth varying later.
- **Hitboxes:** enemies are now hit where they are drawn. `foeShape(f)` (enemies/art.js) measures the drawn shape once per kind, and `foeHurt(f)` (combat.js) is the area your swings hit. Before, 39 of 57 kinds had a box much smaller than their picture. Your own damage box `hurtOf(P)` now covers your skull too (9x20 instead of 8x14). Movement boxes did not change.
- **Tested:** hitbox test (head hits land, swings above miss, enemy swings at your skull land), touch layouts, keyboard play, menu tabs on desktop and an upright phone, Skeleton menu, hub with Maelis talking, Body sheet and NPC sheet. No errors.
- **Next ideas:** vary the shared hood, offer Body at the start of a new journey and when joining, soul wisps, fuller redraws of enemies and bosses.

## The hero's animation reworked, and no spoilers in the menu (2026-12-23), pushed in `62b293f`

**No spoilers:** monsters and abilities you have not found show only a dashed "?" tile (a `hide(id)` option on a shelf section draws no picture at all, so nothing is in the page either). Wardrobe pieces you do not own yet are faded in their own colours (`.ib.dim`: grayscale, half opacity), not black shapes, because you need to see what you are buying.

**Animation** (`src/player/art.js`, drawing only: no pose ever delays input). Players found the hero jumping for joy at every chest and item odd. Reading on platformer animation: keep pickup feedback short and in proportion to the item, never hold up control for a pose, stretch going up and squash on landing, and let the fall pose show the landing is coming.

- **Item get** (`P.joy`, now 0.7 s instead of 1.1 to 1.2 s, set by chests and `award`): a small knee dip, then the thing is held out in front at chest height and looked at. No hopping, no jaw. The arms are too short to lift anything over that skull, so it is held forward.
- **Emotes now move the body,** not just the bubble: wave (front hand out to the side, forearm swinging), cheer (one fist pumps with a slight knee dip, no hop; it no longer borrows `P.joy`), laugh (head back, shoulders shaking). Only when standing still. Friends' emotes arrive as a number; `emoteOf(P)` reads both.
- A new `q.stow` keeps the weapon resting across the back while the front hand is busy (item get, wave, cheer, death).
- **Run:** contact and passing poses (lower with the legs apart, highest as they pass), a knee that only folds on the swing forward, arms against the legs, lean grows with speed. The drawn pose now follows faster while running (rate 30 instead of 15) so strides keep their full size.
- **Jump:** three poses blended by vertical speed (`AIRPOSE.up`, `top`, `down`): rising with the knee up, a tuck at the top, legs reaching down while falling; a long fall flaps the free arm.
- **Landing** (in `animate`): a landing faster than 140 px/s gives a short crouch, 0.16 s standing or 0.08 s while running, deeper for harder landings.
- **Skid:** stopping or turning hard while running leans back on a planted front foot for 0.12 s. A gentle slowdown does not.
- **Swimming** had no pose: now a stroke and kick when moving and treading water when still (local player only; `wet` is not sent to friends).
- **Attacks:** the side swing steps into a lower stance and pulls the free arm back; the upward swing dips first; the downward air swing tucks the legs. **Charging** takes a low stance. **Hurt:** head snaps back, arms fly up, knees buckle. **Wall slide:** the hand reaches higher and the bones chatter. **Death:** the knees go first, then the rest folds down over 0.5 s, instead of snapping to a heap.
- A friend's revive no longer plays the item pose.
- **Tested:** a pose sheet of every state at large size; landing crouch and skid through `animate`; a real run, jump and attack with the keyboard, the cheer and an item pickup in game; touch tests. No errors. **Not tested:** a two-player session (friends use the same drawing code and the pose fields they already send).
- **Live check:** Pages served version `9b89bcb2e488` about 60 seconds after the push. All 56 served files match the commit. The play test and the Bestiary test passed on the live copy, and the real https page loads to the menu with no errors.
- **Open question for the owner:** whether to let players pick a body style for the hero (for example a softer skull with a bow or lashes) and whether to add a female skeleton townsperson; also a redesign so every townsperson looks clearly different. Not started.

## Pause menu rebuilt: icon grids and one card (2026-12-23), pushed in `91839e0`

Players found the item screens messy: every bone, weapon, charm, hat and relic was a big card with all its text, so a full collection ran several screens long and overlapped on phones. Skeleton, Wardrobe, Abilities, Relics and Bestiary now share one layout, in the spirit of a charm screen:

- **Section buttons on top** (Skeleton: the six bone slots, Weapon and Charms, each showing what is worn; Wardrobe: Hats, On your back, Eyes; Relics: Relics, Materials, Trinkets; Bestiary: Bosses, The dead).
- **A grid of small square icons** for the chosen section. A teal dot and border mark what is worn. Things not owned yet (hats, abilities, unknown monsters) are dark outlines. Materials show how many you carry.
- **One card** for the picked thing, with its stats, story text and the main button (Wear, Hold, Take off, Buy for N shards, or how to unlock it).
- **Picking:** a first tap or click shows the card; a second tap on the same icon presses the card's main button. With keys or a pad, moving onto an icon shows it and the confirm button equips it.
- **Code:** `src/ui/ui.js`: `UI.shelf(g, sections)` builds the bar, grid and card (state in `UI.gs[g]`, actions `gSec` and `gPick`, `shelfShow` swaps the card without a redraw). The Skeleton has its own version (`invCats`, `invCard`, `invShow`, actions `invCat` and `invSel`) because a slot's list depends on what is worn. A `focusin` listener on `#screen` makes keyboard and pad focus show the card. `styles/main.css`: `.kit`, `.eqs`, `.igrid`, `.ib`, `.idet`, `.badge`, plus phone rules in both touch media queries (on an upright phone the card sits under the section buttons at a steady height, so the grid never moves under your thumb).
- The old `.pick`, `.slotrow` and `.inv` styles are still used by the shops and are left alone.
- **Tested with a full collection** (25 bones, 12 weapons, 14 charms, 81 relics, all materials, half the abilities, 30 known monsters) at 1280x720, 390x760, 360x640 and 780x360: first tap shows, second equips; Wear and Take off; charms refuse a fourth notch; buying a top hat takes 60 shards and wears it; arrow keys show the card and Enter equips; materials show counts; unknown abilities and monsters are dark. Touch layout, scrolling and portrait tests still pass. No errors.
- **Live check:** Pages served version `90a99f632398` about 50 seconds after the push. All 56 served files match the commit byte for byte. The tab and Skeleton tests passed on the live copy (390x760 and 1280x720), and the real https page loads to the menu with no errors.
- **Ideas not done:** the shops (Hob's forge, wares, the Collector) still use the older big cards; they could move to the same grid and card next.

## Scrolling the pause menu on a phone (2026-12-23), pushed in `fa6640a`

Changed: `styles/main.css` (the `.page` rule), plus the rebuilt `play-offline.js` and `version.txt`.

- **The bug:** with the tabs on top of the page (any screen under 820 pixels wide, including an upright phone), a tab's page grew as tall as its whole content (Bestiary about 4,170 pixels) and the panel just cut it off, so a swipe had nothing to scroll.
- **The fix:** `.page` gets `min-height: 0` and `.panel.side > .tabs` gets `flex: none`, so the page stays inside the panel and its `.body` scrolls.
- **Tested:** a real touch swipe on Bestiary, Progress, Wardrobe and Settings scrolls each list at 390x760, 360x640, 780x360 and on a PC at 1280x720. The touch layout tests (touchlay, touch2) still pass. No errors.
- **Live check:** Pages served version `c48a8590c18e` about 50 seconds after the push. All 56 served files match the commit byte for byte. The swipe test passed on the live copy, and the real https page loads to the menu with no errors.

## Pause menu on an upright phone (2026-12-23), pushed in `0d4ea21`

Held upright, the pause menu's 11 tabs sat in one strip and only the first four fitted (Paused, Skeleton, Wardrobe, Abilities); the rest ran off the edge.

- In the portrait phone rules at the end of `styles/main.css`, the tabs of `.panel.side` are now a grid, four to a row (three rows), so every tab is on screen. Landscape and PC are unchanged.
- The map (`#bigmap` in `t_map`, `src/ui/ui.js`) is drawn 720 by 900 instead of 1136 by 400 when the page is upright and under 600 pixels wide, so it is tall instead of a thin strip.
- **Checked by screenshot at 390x760:** main menu, journeys, Play together, all 11 pause tabs, talking, Hob's forge. At 360x640 all 11 tabs fit (none cut off, each at least 40 pixels wide). No errors.
- **Live check:** Pages served version `2a569de43c16` about 70 seconds after the push. All 56 served files match the commit byte for byte. The 360x640 tab test passed on the live copy, and the real https page loads `play-offline.js?v=2a569de43c16` to the menu with no errors.

## Touch controls you can arrange (2026-12-23), pushed in `72326f3`

From a player asking for a fixed stick, or a way to move the controls.

- **Stick:** Settings, Touch, Stick: **Fixed** (new default; it stays in place, and a thumb on or around it, up to 1.25 stick widths from its centre, steers) or **Floating** (as before: it appears where the left thumb lands). `SET.tstick`, `fingerDown` and `lean` in `src/ui/touch.js`.
- **See-through:** Normal, Lighter or Faint (`SET.talpha`, the opacity of the whole layer).
- **Arrange:** a button in Settings, Touch opens an editor over the screen (`editTouch` in `src/ui/touch.js`). Drag the stick or any of the seven buttons; tap one, then Smaller or Bigger; Reset; Done (or Escape) goes back to Settings. The layout is `SET.tlay.wide` and `SET.tlay.tall` (sideways and upright kept apart): per item `[x / width, y / height, size factor]`, applied in `placeTouch`. `loadSettings` in `src/systems/save.js` keeps only valid items. The top buttons (Menu, Map, Emotes) are not movable.
- **Tested in an emulated phone (Chrome), with real touch events:** fixed stick steers and stays put, a far touch does nothing, floating still follows the thumb, See-through, the editor (drag Jump and the stick, Bigger, Done, saved, used in play, Jump works in its new place), upright keeps its own layout, Reset, a broken saved layout is cleaned up, no errors. A PC builds no touch buttons. Settings and the editor checked at 780x360 and 390x760.
- **Live check:** the site had it about 50 seconds after the push, all 56 files matched, the phone test passed on the live copy (16 checks), and the real page on an emulated phone loaded `play-offline.js?v=69f4e4953bb2` with no errors.
- **Not tested:** a real phone or Safari on iPhone. The older test scripts were not re-run (they live on the other computer).

## Credits line (2026-12-23), pushed

- The credits now say "Coded with help from Claude." (`src/ui/ui.js`). Checked in the game.

## Phones and tablets (2026-12-23), pushed

- **What it is:** touch controls and menus that fit a phone, lying down or held upright. Left thumb: a stick that appears where the thumb lands. Right thumb: Jump, Attack, Tumble, Mend, and Burst, Shift and Use when they apply. Menu, Map and (in a party) emotes at the top right. Prompts name these buttons.
- **Where:** `src/ui/touch.js` (new), the `.touch` rules at the end of `styles/main.css`, `touchSet` in `src/core/input.js`.
- **Detection:** only when the main pointer is a finger (`pointer: coarse`, or a phone's user agent, with touch points). A PC never builds the buttons. A real keyboard or controller hides them until the next touch. Settings has "Buttons on the screen" (phones and tablets, always, never) and "Button size".
- **New menus must be checked at 780x360 and 390x760** as well.
- The Game Holder opens it full screen and sideways on phones (`phone: true` in its `games.js`). iPhones do not let a page go full screen, so there the bar only shrinks.
- `NET_V` stays 7: phones and PCs play together.
- **Tested in an emulated phone (Chrome):** the whole way from the Game Holder by touch, two thumbs at once, nine screen sizes, a party of two PCs and two phones, and that the menus and the game on a PC are laid out exactly as before (Chrome and Opera GX).
- **Not tested:** a real phone, Safari on iPhone and iPad, sound and speed on a phone.

## Every enemy has its own death (2026-12-23), pushed

- **What it is:** all 46 regular enemies (and their elites) now die in their own way: skeletons fall into head, weapon, chest and legs, glass shatters, ghosts rise and dissolve, crabs flip over and kick, moths flutter down, the Cogwheel spins flat like a coin, the Two-Hearted Warden splits in two. Bosses are unchanged.
- **Where:** `src/enemies/deaths.js` (new). A picture is taken of the enemy, it moves (`MOVES`), then breaks up or crumbles (`ENDS`). `DEATHS` has one line per enemy: move, end, material. **A new enemy needs a line there**, otherwise it just topples and crumbles.
- Drawing only: the enemy is out of the fight at once, so loot, timing and co-op messages are as before. `NET_V` stays 7.
- **Tested:** every enemy photographed through its death; plain and elite, high in the air, over a pit, leaving the room halfway; four players in one party all see a guest's kill; Chrome and Opera GX; speed about the same as before. Sixteen dying in the same instant cost one slow frame of about 40 ms.
- **Not tested:** by real players, and how the timing feels in a long fight.

## Menu picture and version label (2026-12-23), pushed

- **The tombstone on the main menu** (`makeStone` and `makeHill` in `src/ui/title.js`) was pasted on top of the hill, with its flat foot showing. It now stands in the ground behind the grass, is a little taller, and is lit from the moon's side.
- **The menu said Prototype 0.6.** It says Version 1.0 now (`src/ui/ui.js`).
- The cover on the Game Holder is redrawn from the new scene (GameLists repository).
- **Tested:** the menu at three window sizes in Chrome, and in Opera GX; separate modules and the joined file both start.

## The big polish round and the Bonecarver's Ordeal (2026-12-23)

Pushed 2026-12-23. Asked for by the user: too many repeated wooden scaffolds, better art, music and enemies, controller support, bigger houses, no overlapping art, and one very hard platforming area.

- **The Bonecarver's Ordeal** (`src/data/ordeal.js`, region `ordeal`, seven rooms, 364 rooms in all): left of the Gold Stair in the Summit Crown, Act Three. `trial: 1` on a room means wheels and spikes take no health, you wake at the last carved mark, and Gale Cloak and Drifting do nothing. The top of the file explains the wheels. The reward is the Carver's Wheel for the back.
- **Platforms** (`src/world/platforms.js`): each area has its own kind instead of the same board. Ropes can be climbed. `src/data/city.js` reshapes City of Bone rooms.
- **Looks:** `src/world/skins.js` gives areas their own colours and far scenery. `src/world/houses.js` paints two-storey houses. `src/world/tidy.js` is a table of small moves, so that things do not stand in each other.
- **Music** (`src/core/music.js`): a piece for each area, written as notes at the top of the file.
- **Controller:** menus, map and play all work from a gamepad.
- **Fixed: light trails broke with sound on.** The note they play read `this`, which was not there. It was in the public game before this.
- `NET_V` is 7: everyone in a party must refresh.
- **Any new place that keeps a canvas must clear it in `whenArtLost`** (the wheels do).
- **Tested:** all 364 rooms open without errors; a bot finishes every stretch of the Ordeal both ways, mark to mark; four players in it on one computer; the older routes, crossings, houses, co-op, controller (simulated) and module checks; every sound; pictures in Chrome and Opera GX. **Not tested:** a real player or real controller, separate computers, and how hard the Ordeal feels to a person.

## Rooms with a reason (2026-12-22)

Pushed 2026-12-22. Players said the levels were too linear and rooms had no purpose. Measured first: 17 of 28 areas had no loop at all, and 51 rooms had nothing in them but a way through. Now every area has at least one.

- **Routes between rooms** (`WAYS` in `src/data/ways.js`, one line each): 41 climbs and gaps in the style of their area (crumbling ash, two-world blocks, walls to kick up between, lifts, swims). Most start barred and open with a lever on the far side. They shut during fights.
- **Seven new rooms** at the end of `src/data/rooms.js`, each a side road that returns to the main road: `skybough`, `keeldrop`, `cinderflue`, `underread`, `longdrop`, `longmelt`, `underice`. 357 rooms in all. Six hold a new Wardrobe look (`find` in `cosmetics.js`).
- **Waylights** (`LIGHTS` in the same file): 51 lamps at the top of climbs, in the rooms that had no reason. Lighting one gives shards and a hint towards a room not yet found. After the next boss falls, a visitor is sitting there with a gift. All of an area's lights give 2 Soul Embers; 10 and 30 lights give eye colours.
- **Places to go back to** (`src/systems/leads.js`): the Journal lists veils, ice, black glass, cracked walls and barred ways the player has seen, and which can be opened now. The map marks them, and a new skill says how many it opens.
- **Fixed: room names were missing from the map.** That line was inside a comment too, so the note below that said there were no others was wrong. A stricter search of `src/` now finds none.
- `NET_V` is 6: everyone in a party must refresh.
- **Tested:** a bot played every route both ways, to every lever, waylight and new chest; all 357 rooms open without errors; two players share routes, waylights and looks; the older co-op, join warning, cloud and module checks pass. New rooms looked at in Chrome and Opera GX. **Not tested:** a real player, the new rooms with their enemies alive, a gamepad, two real computers.
- **Still weak:** the Drowned Steeples and the Inkwell have only one loop each, and many City of Bone rooms are still long and flat apart from the new climbs.

## A warning before joining replaces your shared journey (2026-12-22)

Pushed 2026-12-22.

- Each computer keeps one shared journey. Joining a friend's different one now asks first: keep yours in an empty slot and join, replace it, or do not join (`asking` and `accept` in `src/net/coop.js`, the screen in `party()` in `src/ui/ui.js`). It does not ask for a journey under a minute old, or for the same journey.
- **Fixed: a shared journey lost its ID whenever it was loaded.** The line that reads `wid` and `done` in `src/systems/save.js` had ended up inside a comment since `af80fb8`. Continue gave the journey a new ID each time, so friends' own copies were replaced instead of carried on. This was the same mistake as Soul Breaker's. One more was found later: see the section above.
- **Tested** with two players on one computer in Opera GX and Chrome: keep, replace, full slots, do not join, the leader leaving during the question, and Continue on a later day. The older two-player and cloud checks pass too. **Not tested:** between two real computers.

## Platforming that teaches itself (2026-12-22), pushed

Asked for by the user: the opening should teach jumping with a small punishment, without the player noticing the lesson, the rest of the game should ask for short and long jumps too, and hints should be easy to see.

- **The method:** show it safely, then the same thing with spikes, then a twist. World 1-1 of Super Mario Bros. does this with a filled pit followed by a real one.
- **The first room** (`grave`) is now 60 wide and grew to the left, so everything after it is where it was. A low step, a gap you can climb out of, the same gap with spikes, then two higher walls. `kind: 1` means spikes never take the last heart there.
- **The Broken Path** keeps its 4 tile spike gap (long jump) and gains a 2 tile gap under hanging spikes (short hop).
- **New pieces** in `src/data/rooms.js`, explained at its top: `F` hanging spikes, `arc` a trail of lights in the shape of the jump (each gives 1 Soul Energy), and `after` on a hint, so it only shows after that many falls.
- **Three jump phrases:** a 4 tile spike gap (hold), a 2 tile gap under hanging spikes (tap), and two 2 tile gaps with a small island (tap, tap). They are in `beds`, `galleries`, `bellows`, `processional`, `colonnade` and 17 rooms of the later areas.
- **Jump feel:** a held jump floats a little at the top (`MOVE.hang`), and toes that just miss a ledge are helped up (`lip`), both in `src/player/player.js`.
- **Hints** are big and framed, with the key pressing itself, above the action. The nearest one wins.
- **Fixed: Soul Breaker never broke black glass.** Its landing code had ended up inside a comment since `32f14da`, so the way on was shut.
- `NET_V` is 5: everyone in a party needs this version.
- **Tested** with a script that plays the real physics: every new gap in both directions with 8 timings each, short and long; the opening from start to the Apprentice's Lantern; ten falls in the first room; Soul Breaker on the glass in the Bellows; hints in Opera GX and Opera; the wardrobe and two-player checks. **Not tested:** by a new player, with a gamepad, or the changed later rooms with their enemies in them.

## Tidier menus, and pictures that went missing in Opera (2026-12-22)

Pushed 2026-12-22. Asked for by the user: the main menu and the Escape menu looked messy, and some pictures were missing in Opera (they also use Opera GX).

- **Missing pictures.** The art is painted once and kept in graphics memory. When a browser drops that memory (a graphics driver restart, for example), the kept pictures stayed blank for good. This happened in Chrome, Opera and Opera GX alike. `watchArt`, `artLost` and `whenArtLost` in `src/core/paint.js` now forget everything kept and paint it again. **Any new place that keeps a canvas outside `memo` must clear it in `whenArtLost`.** This is a likely cause of what the user saw, but they have not confirmed it.
- **Stylesheet.** `styles/main.css` is now loaded with the same `?v=` as the game, and counts towards `version.txt`, so an old look cannot mix with new menus. **Run `tools/bundle.py` after changing the CSS too.**
- **Escape menu.** The tabs are now a list down the side in groups (`PAUSE_TABS` in `src/ui/ui.js`), and a row along the top in narrow windows. Paused shows where you are, your numbers and your quests. The wardrobe is an even grid.
- **Main menu.** The scene fills the whole window at any shape. Cloud saves has its own screen instead of sitting under the slots. Play together, Load game and the forms have even spacing.
- Sliders and switches are drawn by our CSS, not by the browser. The focus ring only shows for keys and gamepads.
- **Tested** in separate, empty profiles of Chrome, Opera 142 and Opera GX 142: every menu screen, plus 1860x950 and 780x640 for the main ones; a forced graphics restart in play (all three) and with a menu open (Opera and GX); cloud saves with a pretend server; the wardrobe; a two-player room. **Not tested:** the user's own Opera with its extensions and GX mods, a gamepad in the new side list, Firefox, Safari, phones.

## Version 0.6 notes

- Soul Shift is its own key, F, or LB on a gamepad (`soulShift` in `src/player/player.js`). **Mend is now only on LT**, because LB was needed. Each skeleton has its own `shift`: 0 is the living world, 1 the other. Entering a room always puts it back to 0.
- Gold and violet blocks are `Y` in a room's shape. Enemies are stopped by both. Leave a tile of air between a gold wall and a violet one, or nobody can pass.
- An enemy or a shot with a `realm` only touches skeletons in the same world (`away` in `src/systems/combat.js`).
- The Mirror gives Soul Shift, and it is needed to reach the last boss. His moves are in `src/enemies/king.js`.
- The Soulheart ends the story. Afterwards you can keep exploring, and small lights rise in every room.
- The cathedral door now opens the last region instead of ending the game.
- Two of the new rooms first had the same internal names as older ones and silently replaced them. That is fixed, and `tools/bundle.py` now refuses to build when a room, item or person is defined twice.
- Also new since 0.4: **travel between Soul Altars**. Rest, then press Interact again to pick any other altar where you have rested (`travel` in `src/world/world.js` and `src/ui/ui.js`).
- `NET_V` was 3 in 0.5 and 0.6, and is 4 since the Items update, and 5 since the platforming update. Raise it with the next change that stops old and new versions from playing together.

**Tested by scripts in a real browser:** the whole cathedral story works, from the door through both people, the paper crown quest, the mirror fight, the gold and violet walls and the king to the ending. Every new room, exit and item can be reached, and the golden walls cannot be passed without Soul Shift. The older rooms are unchanged, and the ash, sea and ice stories and the first bosses still work. Two linked copies of the game share Soul Shift, the king, his worlds, his light and his reward. The game starts both from disk and from a web server, and drawing is as fast as in 0.5.

**Not tested:** nobody has played 0.2 to 0.6 by hand. Difficulty, the feel of the new moves, and sound are unjudged. No real gamepad was used. Co-op over the real meeting servers was tested on 2026-12-22 (see below), but only on one computer. In co-op, ash boards, fire vents, icicles and wind run separately on each screen, so they can be slightly out of step. The 0.1 fix for missing players (commit `9ddb786`) still needs a game with friends on different networks. A player whose network blocks everyone else still cannot join without a TURN relay server.

**Boss fairness, measured by script:** every attack of all six bosses can be avoided. The hardest is the king's pair of waves, one gold and one violet, half a second apart: shift between them. Up close in phase two, 4 of 120 random tries got through unhurt. Health is 380, 520, 640, 760, 880 and 1000.

## Last thing we worked on: cloud saves (2026-12-22), pushed

Asked for by the user: keep journeys online with only a username and a password, with no email (they have no privacy policy for emails). Files: `src/net/cloud.js` (new), `src/ui/ui.js`, `src/world/props.js`, `src/systems/save.js`, `styles/main.css`, `tools/bundle.py`, `play-offline.js`, `version.txt`, `README.md`.

- **Firebase project `bonesouls`** (free Spark plan), set up by the owner: Email/Password sign-in on, `nanikamuzaraki.github.io` an authorized domain, Firestore in production mode with the rules in `README.md`. The web config is in `src/net/cloud.js`. It is public by design; the rules protect the data.
- **No email:** the username becomes a made-up address, `name@bonesouls.firebaseapp.com`, which never gets mail. So a forgotten password cannot be reset, and the panel says so. Usernames are 3 to 20 of `a-z 0-9 - _`, without regard to case. Passwords are 8 or more characters.
- **No Firebase library:** `cloud.js` uses the REST endpoints with `fetch` (sign up, sign in, renew the sign-in, delete the account, and list, write and delete documents). Only the renewal key is kept in the browser (`bonesoul.adventure.cloud`), never the password. It works from the website and from a copy opened from disk (Google allows both).
- **In the game:** Load game, then **Cloud saves** (its own screen). Sign in or create an account. A list then shows slots 1 to 3 and the shared journey, here and in the cloud, with **Upload** and **Download**. Downloading over a journey, or uploading over a newer or different cloud copy, needs a second press. Downloading keeps the replaced journey as the backup. There are also Sign out and **Delete my account**, which asks for the password and removes the account and all its cloud copies. Local journeys always stay.
- **The How cloud saves work popup** (pushed 2026-12-22). It opens after every successful sign-in or new account, and again from **How it works**. It explains that signing in changes nothing by itself, that a new computer needs **Download**, and that resting uploads. It closes with Got it or Escape. A failed sign-in opens no popup.
- **A Cloud tab in the pause menu** (pushed 2026-12-22). Players can sign in or create an account without leaving the game, upload the journey being played (**Upload this journey**, which asks twice over a different or newer cloud copy), open How it works, and sign out. It shows whether the cloud copy is a different journey. Downloading and Delete my account stay in Load game, because replacing the journey being played would be lost at the next save. In co-op it uploads the shared journey (`coop`).
- **Resting at an altar** also uploads that slot when signed in (not in co-op). It does this only if the cloud has no copy, or the copy this computer last sent or fetched (`Cloud.known`), so progress made on another computer is never overwritten. Otherwise a toast says to choose in Cloud saves.
- **The Wardrobe is not in the cloud.** It stays per browser.
- **Fixed in passing (it was already in the live game):** resting at an altar said "Rested, but this browser would not save" whenever the Quill had nothing new to draw, even though the save worked. That warning now shows only when saving really fails.
- **Tested by script in a real browser, against a fake Firebase** that checks the same rules (only your own slots, only `save`, `at` and `v`, under 900000 characters). Covered:
  - Refusals: bad usernames, short passwords, a username already taken, a wrong password. After a wrong password, the typed username stays.
  - The password is never stored. An expired sign-in renews itself. Offline gives a plain message and stays signed in.
  - Upload, the list, and download into an empty slot.
  - The second-press confirmations, and the backup kept.
  - Resting uploads. A different cloud copy is left alone. Another player's saves cannot be read.
  - Deleting the account needs the right password and removes everything, while local journeys stay.
  - No errors, the modules mode loads, and the wardrobe test still passes.
- **Checked against the real project, without making an account:** the database turns away a request that is not signed in (403), and password sign-in is switched on (a made-up user gets "invalid credentials"). Google allows calls from the website and from disk.
- **Tested live on 2026-12-22, on the public site with the real Firebase:** the owner created a test account in the game. A journey was uploaded, deleted from the browser, downloaded back and played, with no errors. Test accounts the owner made can be deleted in the game (Delete my account) or in the Firebase console. In the console, delete the user under Authentication, and its `players/<UID>` document in Firestore, which holds the saves.
- **Also tested live:** resting at an altar with a fresh account uploaded the journey by itself ("Saved in the cloud too"). An account deleted in the console makes the game sign out cleanly ("You were signed out. Sign in again.") and keep the local journey.
- **Not tested:** two real computers, and phones.

## Before that: the Wardrobe (2026-12-22), pushed in `f58778e`

Cosmetics, as asked for by the user. Looks only: nothing in it changes a stat. Files: `src/data/cosmetics.js` and `src/systems/wardrobe.js` (both new), `src/player/art.js`, `src/ui/ui.js`, `src/ui/title.js`, `src/world/scene.js`, `src/net/coop.js`, `styles/main.css`, `tools/bundle.py`, `play-offline.js`, `version.txt` and `README.md`.

- **The Wardrobe tab** in Pause, after Skeleton (`t_wear` in `src/ui/ui.js`): 11 hats, 5 things worn on the back, 7 eye colours, and 8 cloth colours for the hat and for the scarf or cape.
  - Free: Woolly Cap, Grave Flower, Long Scarf, and the Soul, Gold and Rose eyes.
  - Bone Shards: Gravedigger's Top Hat (60), Candle Wick (90), Travelling Cape (120), Back Lantern (150), and Moss, Ice (40), Blood (60) and Void (80) eyes.
  - Earned by a boss: Gravekeeper's Hood, Sporecap (Old Briar), Drowned Tricorn (Bellringer), Smith's Helm (Orrun), Rime Circlet (Abbess), Paper Crown (King Oswin), Moth Wings (Root Mother), Bone Wings (the Nameless). The Soul Halo comes with the Soul ending (`end.soul`).
- **The outfit belongs to the player, not to a journey.** It is kept in the browser under `bonesoul.adventure.wear`, beside the name, so it is worn in every slot, in co-op and on the main menu skeleton. Pieces bought or earned stay owned for good (`Wear.owned`). Buying spends the shards of the journey you are in. Moving a journey to another computer does not move the outfit.
- **Drawing:** `drawHat` and `drawWorn` in `src/player/art.js`, in the skeleton's own frame, so hats tilt with the skull and capes lean when running. `lookOf(save, wear)` adds the outfit to the look. Poses now carry the time (`q.t`) so capes, scarves, flames and wings move.
- **Co-op:** the outfit travels in the `hi` message (`look.wear`) and is sent again when it changes. `cleanWear` drops anything unknown from a friend. Older pages simply ignore it and draw a plain friend, so `NET_V` was not raised. In a party your eyes still show your seat colour, so friends can tell you apart; your chosen eye colour shows when playing alone.
- **Tested by scripts in a real browser:** putting pieces on and off, locked pieces refused, too few shards refused, buying (shards taken, no second purchase), a boss flag unlocking a piece for good, junk outfits cleaned, colours, clicking the real Wardrobe buttons, every piece drawn in play with no errors, and the outfit kept after a reload. Every hat, back piece and eye colour was looked at standing and running. Co-op over the real meeting servers, two browsers on one computer: each saw the other's outfit, a change showed up for the friend within seconds, and a friend without an outfit or with a broken one is drawn plain.
- **Not tested:** by hand, on a phone, or with three or four players. Prices are first guesses.

## Before that: updates reach players at once (2026-12-22), pushed in `3a55882`

Players still saw the old flattened turn after `c429859` went live. GitHub Pages lets browsers keep each file for 10 minutes (`max-age=600`), and the web page loaded about 40 separate module files, so a player could run an old copy, or a mix of old and new files, after an update.

- `index.html` now always runs the single file `play-offline.js`. On the web it first reads `version.txt` with `cache: 'no-store'` and loads `play-offline.js?v=<build>`. `tools/bundle.py` writes `version.txt` (the first 12 characters of the bundle's SHA-1) every time it runs. Always push `version.txt` with `play-offline.js`.
- `?modules` on a web server still runs `src/main.js` as modules, for development. `?dev` exposes `window.BONE` in the bundle as before.
- Tested on a local web server: the normal page loads `play-offline.js?v=…`, shows the menu with no errors, and turning is instant. `?modules` still starts. Every co-op test already runs on the bundle.

## Before that: instant turning (2026-12-22), pushed in `c429859`

A player found the quick flip through edge-on on every turn distracting. Skeletons (`animate` in `src/player/art.js`) and enemies (`motion` in `src/enemies/art.js`) now mirror at once. The rest of the smoother animation is unchanged. The animation test checks the instant turn; it and the depth, Phase 5 and Phase 5 co-op tests pass. Live check: all 41 files matched, the animation test passed on the live copy, and the real page loaded with no errors.

## Before that: joining a journey already under way (2026-12-22), pushed in `fd1f7a2`

Players joining mid-game from the Game Holder list (for example during a boss fight) sometimes never got in, or got in far from everyone, and the host had to restart. The fix is in `src/net/coop.js`. Pushed and live: the site had it about 70 seconds after the push, all 41 files matched, and the join tests passed on the live copy.

- **Cause 1:** the host sent the journey (`go`) only once, when someone connected. The joiner's own asking-again (`beat` in `src/net/net.js`) only starts once it knows a journey is running, so if both early messages were lost, the joiner waited forever. **Fix:** in `clock`, the host now sends `go` again every 3 seconds to anyone in the room who is not in the journey (no `u` updates for 6 seconds). Someone already playing just merges progress.
- **Cause 2:** the joiner was placed beside a friend on the first update only (`arrive`), even when that attempt failed (`goTo` refuses while the screen is fading in or the player is down). The joiner then stayed at an altar, often outside a shut boss arena. **Fix:** it keeps trying until it works, for up to 20 seconds.
- **Tested:** a new test where the joiner loses the first two journey messages and has its own retry switched off, and another where the first three placement tries fail. Both get into the boss fight. The same test on the old version fails both ways (stuck on the menu, and left at the first grave). Also new: joining mid-fight with a big late-game save, a third player arriving from a Game Holder style link mid-fight, a player reloading mid-fight, and the host reloading mid-fight. All co-op tests and the main single-player tests pass.
- **Not tested:** real players on different networks. A player whose network blocks everyone still needs a TURN relay server; that is a different problem.

## Before that: enemy respawn timer and Boss Rush (2026-12-22), pushed in `b3c649b`

From player suggestions.

- **Respawn timer:** `G.felled` is now a `Felled` map (key to the play time it fell, in `src/world/world.js`). `has(key)` lets it go once `respawnAfter()` seconds have passed, so a beaten enemy or broken urn comes back the next time its room is built. Resting and falling still clear it all. Setting `respawn` (`SET`, Settings, World, Enemies return): 1 is 60 s, 2 is 120 s (default), 0 only when you rest.
- **Elites** no longer stay beaten (`spawnThings` in `src/world/props.js`). The `elite.<room>` flag now only means the Soul Ember was already given (`fellFoe` in `src/systems/combat.js`).
- **Boss Rush:** `bossRush(hard)` and `rushOn` in `src/world/world.js`, built on Remembrance (`G.rematch.rush`). Opens at 3 beaten bosses; runs every beaten boss in `BOSSROOM` order; full health at the start and a third back between fights. Best time in `best.rush` / `best.rushN` (and `bestHard`), checked in `repair`; first full rush of each size gives embers (flag `rush.won.<n>`, `.hard`). Solo only, like Remembrance.
- **Tested by script:** a new test (12 checks: timers, half-cleared rooms, nothing returns while you are in the room, the setting, resting, elites and their ember, Boss Rush locked and open, a three-boss rush, falling, saves, Progress, Settings), a full harder rush through all ten bosses, and every older single-player and co-op test.
- **Live check:** the live site had it about 50 seconds after the push, all 41 game files matched the commit, and the respawn and Boss Rush, Phase 5 and items tests passed on the live copy (47 checks). The real page loaded in module mode with no errors.
- **Not tested:** how it feels in play. The timer lengths are one number each in `respawnAfter`.

## Before that: world expansion Phase 5 (2026-12-22), pushed in `25ef08e`

All 320 mapped rooms in the 28 area maps are now built. The 34 new rooms were made by a script and sit at the end of `src/data/rooms.js`, under the Phase 5 header.

- **The Inkwell Galleries** (`ik*`, 11 rooms, Act Two): up through a crack hatch (`inkhatch`) in the ceiling of the Provost's Gallery (`vcrown`). Odo the Archivist is in the Index. The Bell Alcove (`ikshrine`) gives the new skill **Truesight**.
- **Truesight and hidden walls:** shape `H` (`['H', x, y, w, h, key]`) is rock until flag `wall.<key>` is set. A `truebell` prop with `{ wall }` rings it open, or with `{ wake }` sets `rung.<boss>`. Two hidden walls: `pagewall` (Inkwell, onto Your Page) and `motherwall` (`rdsecret` in the Rootdeep, onto the Mother Root's den). The Inkwell map is in a chest.
- **Act Three:** reading `yourpage` (in `ikpage`) gives the memory `record` and sets `act.3`. The Last Lift (`iklift`) then rides up through door `act3summit`, and a deep-water hole in `rfdeep` (door `act3deep`) drops into the Undertow.
- **The Summit Crown** (`sm*`, region `crown`, 10 rooms): Sable the Lamplighter at the Last Watch, a kiosk at the Last Landing (`kioskS`, sells `crownMap`). Provost Aurel's arena is `smthrone`; `smcrown` is past it.
- **The Undertow** (`ut*`, 10 rooms): Merrow the Drowned Carrier on the Drowned Steps. `utbottom` holds the tide gate.
- **Each district:** an altar, a trial, a secret room, a memory and a shrine race. 10 new relics (6 in chests, 4 from the bosses), four new enemies through `like`: inkblot, scrivener, aureate and drownling.
- **Four bosses,** in `src/enemies/hidden.js` (each has a second phase at half health), wired in `BOSSES` in `gravekeeper.js`, `FIGHT_DOORS`, the map and `BOSSROOM`:
  - the Root Mother (`motherden`): sleeps until the Truesight Bell in her den rings (`bell: 1` in `BOSSES`)
  - the Ninth Lamplighter (`ninthvault`): lighting all eight city lamps now also sets `door.ninthdoor` in the Vault of Names
  - Provost Aurel (`smthrone`)
  - the Nameless (`namegrave`): the `gravebell` at the first grave, in Act Three, alone, with every memory
  - all four can be remembered at the stones, and keep best times
- **Endings:** `ENDINGS` in `src/ui/ui.js`: `one` (the Soul ending), `crown` (`lastcrown` prop), `tide` (`tidegate` prop), `noname` (`nameend` prop, the secret one) and `linnet`, added to any ending when every area map is owned and every mapped room visited. The crown and tide need pressing twice. Each sets `end.<kind>`, and Progress shows "Endings seen".
- **Fix:** a broken crack wall on the edge of a room turned back into rock after a reload (19 walls, Phase 2 onward). `buildRoom` in `src/world/tiles.js` now clears it.
- **Co-op:** a hidden wall a friend rings now opens in your room too (`catchUp` in `src/net/coop.js`). `NET_V` was not raised: new enemy kinds are skipped by older pages, and everything else travels as flags.
- `window.BONE` (dev only) now also has `MEMORIES`.
- **Story pass:** `STORY.md` (new, full of spoilers) tells the whole story, the endings and the tone rules for new writing. People now point the way and react, once each (the block at the end of `src/data/npcs.js`): Iva points to the Inkwell hatch, Burl hints at the Root Mother once you have Truesight, Odo hints at the grave (go alone, bring every memory), and Sorrel, Linnet, Tallow, Sable, Ossian, Iva, Joss, Burl and Odo react to Act Three and to the hidden bosses.
- **Boss check by script:** health lost a minute by a player standing still, and by a simple dodging bot. The new bosses are in the same range as the old six (about 10 to 30), with none far out. The Nameless hits hardest standing still. Provost Aurel is a little gentler than King Oswin when you stand still and a little harder when you move. Tune by playing.

**Tested by scripts in a real browser, all on the final code:**

- A story test (5 checks): every new hint and reaction shows at the right time, once.
- A new Phase 5 test (22 checks): the hatch climb, Truesight and the hidden wall, Act Three, the lift, all four enemies, all four bosses (sleep, wake, several moves, the second phase, beaten, relic), the lamp door, all three new endings plus Linnet's, the grave bell gate, Remembrance, the kiosk, saves and screenshots.
- A new Phase 5 co-op test (8 checks): the hidden wall, Act Three, the Mother's bell and a beaten Provost reach the friend. The grave bell stays quiet in co-op, and an ending is only the player's own.
- Reachability per district: Inkwell 11/11 and Rootdeep 12/12 with Truesight (Your Page and the Mother's den stay shut without it), the Undertow 10/10. The Summit reached 9/10: the Crown Room's far door stays shut until the Provost falls, so `smcrown` is reached after the fight, which the Phase 5 test covers.
- Every older test (depth, city, ossgate, items, moss, phase1, saves, anim, shops, docks, bay, gale, hoar, slag, rooms, things, phase4), with counts raised (63 chest relics, 320 mapped rooms, 60 chests, 10 bosses, 9 races). The two secret boss rooms are now off the map like other inner rooms. All nine co-op tests pass.

**Live check after pushing:** GitHub Pages had the new version about 70 seconds after the push. All 41 game files on the live site matched the commit byte for byte. The Phase 5, story, Phase 4, items, moss and city tests passed on that live copy (87 checks), and the real page over https loaded in module mode with 350 rooms and no page errors.

**Not tested:** nobody has played Phase 5 by hand. The new bosses' difficulty (health 1100, 1200, 1300 and 1500) and the race pars are guesses. 

## Before that: the Depth update and world expansion Phase 4 (2026-12-22), pushed in `af80fb8`

Both went out together. The live site was checked afterwards (see the end of this section).

**The Depth update** (from a list of suggestions the user liked):

- **Bestiary tab:** bosses and the dead, each with where it lives, what it leaves behind and, for bosses, their best Remembrance times (`t_beasts` in `src/ui/ui.js`).
- **Progress tab:** a completion journal covering the whole journey as a percentage, area by area (rooms, chests, secrets) and your numbers (`t_done`). The numbers are new save fields `stats`, `best` and `bestHard`, checked in `repair`.
- **The Journal** now lists the people you have met, whether they live in town, and whether you know their story.
- **NPC reactions:** `REACT` at the end of `src/data/npcs.js`. Each line is said once (flag `said.npc.id`), only to people you have met, before their usual talk. Hob notices your weapon, Sorrel the city and the lamps, Mason the King's skull, and so on.
- **Boss Remembrance:** remembrance stones in the Well Square (Hallowmere) and the Lantern Market. You can refight any beaten boss, normal or harder (60% more health).
  - Your time is kept, and the first win of each gives Soul Embers. A remembered boss drops no materials, so embers cannot be farmed.
  - Falling loses nothing. It is solo only.
  - The code is `remember` and `rememberWon` in `src/world/world.js`.
- **Emotes:** keys 1 to 4 (wave, cheer, sit, laugh) show a bubble, and friends see it (pose item 21). They can be rebound in Settings.
- **Fixes:**
  - Altar travel only listed altars in the first six regions. Every area's altars now show, with rooms explored.
  - `tools/bundle.py`'s repeat-name check was greedy and missed repeats. It now stops at the first unindented line.

**Phase 4, the hidden underground and the far coast (Act Two):** six districts, 60 rooms, made by a script and placed in `src/data/rooms.js` after the City of Bone. Every room has `act: 2`, so none of it exists before the King falls.

- **How you get in:**
  - **The Lantern Hollows** (`hw*`, 10 rooms): black glass in the floor of the Very Small Room (`toyroom`, crack `hollowglass`, act door `act2hollows`).
  - **The Rootdeep** (`rd*`, 11 rooms): black glass in the floor of the Flooded Sump (`qsump`, crack `rootglass`, act door `act2root`), then the Root Shaft. The shaft sits partly inside the quarry's box, so the Rootdeep has a `foot` rect for it in `areas.js`.
  - **The Drowned Steeples** (`st*`, 10 rooms): a deep-water hole in the bottom of the Wreck Shallows (`bwreck`, act door `act2steeples`). Needs the Tide Lung.
  - **The Glasscoral Reef** (`rf*`, 10 rooms): the back wall of the Sea Cave (`bcave`, act door `act2reef`).
  - **Fort Brinewall** (`bw*`, 10 rooms): up the Coral Chimney from the reef. The Battlements' spike runs need the Lantern Hook.
  - **The Shellwrack Isles** (`sk*`, 9 rooms): west through the fort's Sea Gate. The Narrows need the Lantern Hook, and the top of the Fire Rock needs the Gale Cloak.
- **In each district:** an altar, a trial (an ambush behind `proving` doors), a secret room behind a crack wall, a memory and relic chests (16 new relics). The Hollows and Rootdeep maps (`hollowsMap`, `rootdeepMap`) are in their secret rooms. The coast uses the harbour chart bundle.
- **Six new people** with talk and a backstory: Joss the Wickmaker, Burl the Rootwarden, Maren the Bell Diver, Corra the Glassblower, Captain Hask and Old Wren the Wrecker. Hask and Maren also react to a relic. Each district has a painted sign.
- **Six new enemies,** each with its own art, moving like an older one through `like` in `FOES`: wickling (like the fuse), burrower and shell hermit (like the coffin crab), bellfish (like the eel), glass jelly (like the drowned lantern) and Brinewall guard (like the hollow guard, with its shield). `makeFoe`, the AI call and the bone burst all follow `like`.
- **Shrine races,** one per district: `racestart` (a bell, with `id`, `par` and `n`) and `racegoal` props in the same room. A timer shows on screen (`#h-race`). Beating par the first time sets `race.<id>` and gives 2 Soul Embers. Best times go in the new save field `races`, checked in `repair`. Leaving the room or falling ends a race. The Progress page counts races won and lists best times.
- **Also:**
  - The "no map yet" messages read properly for maps found in chests.
  - `window.BONE` (dev only) now also has `roomAt`, `FOES` and `mapOwned`.

**Tested by scripts in a real browser:**

- A new Phase 4 test (15 checks): the entrances, act gating, all six enemies moving and drawing, the Bestiary, a full race with the timer, maps, all six people, saves, travel and screenshots of every district.
- A Phase 4 co-op test: two players see each other and the wicklings, a kill and a race win are shared, and the glass drop works.
- The reachability check (`reach4`), district by district: every room and chest can be reached with the right skills, nothing traps you, the hook gates the Hall of Wicks, the Battlements' secret and the western isles. The top of the Fire Rock needs the Gale Cloak.
- All older tests: depth, city, ossgate, things, items and moss (counts raised for the 16 relics and 60 rooms), phase1, saves, anim, shops, docks, bay, gale, hoar, slag and rooms. All seven older co-op tests pass too.

**Not tested:** nobody has played Phase 4 by hand. Race pars are a guess (about 0.16 s a tile, plus 2). Enemy numbers and difficulty are unjudged.

**Live check after pushing:** GitHub Pages had the new version about 40 seconds after the push. All 40 game files on the live site matched the commit byte for byte. The Phase 4, Depth, items, city and shops tests passed on that live copy (58 checks). The real page over https loaded in module mode with 316 rooms and no page errors.

## Before that: world expansion Phase 3, the City of Bone, finished and pushed (2026-12-22). The Ossein Gate went out in `32f14da`, the rest in the commit after `6b98ad0`

All of it is pushed and live.

- **The Lantern Hook and the Ossein Gate** (pushed): hold jump near a `['hook', x, y]` lantern to catch it, lean to pump, let go to fly (`src/player/player.js`). The gate's 12 rooms sit above Outside His Door, through an `act2ossein` hatch. Hang lanterns about six rows above the floor, and keep them reachable from both sides of a gap (three per spike run).
- **The Lamplighters' Ward** (12 rooms, ids starting `w`): the top of the Great Lift opens into the Lamplighters' Landing.
  - The Lantern Market holds the Snuffed Wick (`ihtallow`, Mother Tallow) and Ossian the Crier.
  - Wickstreet (`wrow`) has three boarded houses.
  - The Broken Span and the Empty Belfry need the Gale Cloak (an updraft, `U`).
  - The Hall of Poles is a trial. The Choir Lift (`wtower`) leads up.
- **The Choir of Hollow Bells, the Gearwork Marrow and the High Strongvaults** (11 rooms each, ids starting `c`, `g`, `v`): each has the same skeleton.
  - A landing with a kiosk and an altar, reached by a ladder from the lift below.
  - A band of rooms with a hook-only spike run and a trial.
  - A cracked wall to a secret room.
  - A shaft with a lift up to two upper rooms.
  - Each district hides one person: Tollan (`cchapel`), Fennick (`gboiler`), Iva (`vstacks`). Talking to them ends with `then: 'ward:name'`, which sets `freed.name`, moves them into a Wickstreet house (`ihtollan`, `ihfennick`, `ihiva`) and advances Mother Tallow's quest `ward`. `homesLit()` now counts only Hallowmere's four; `wardLit()` counts Wickstreet.
- **Eight lost city lamps** (`citylamp` prop, `CITYLAMPS` in `src/world/props.js`), two per district. Lighting all eight sets `lamps.all`, and the sealed door in the Vault of Names notices. The Ninth Lamplighter fight behind it is for Phase 5.
- **New things:** 14 relics (10 in chests, 4 in the Ward's shops), 4 map kiosks, 5 memories, about 20 signs, art for five people and the kiosks.
- **Fixes found while testing:**
  - Two Gearwork room names, `gshaft` and `gtrial`, were already used by the Galestep Heights and silently replaced those rooms. They are renamed `gwshaft` and `gwtrial`. `tools/bundle.py` now refuses a repeated name across `Object.assign` blocks too.
  - Co-op now shares up to 1500 progress flags instead of 400, because a finished save can hold more than 400. The message format is unchanged.
- **Tests that passed:**
  - A new city test (13 checks): every room and house draws, each lift's ladder climbs into the next district, every lift rides, all four kiosks sell their maps, the inn and its shop, the quest, freeing all three people and the houses opening, all four trials, all eight lamps, all four secret walls, the hook from the east side, and the Belfry updraft.
  - The reachability checker: with the hook, 44 of 45 rooms and every chest, cache and memory are reached. The Belfry is the 45th, and the Ward check with the Gale Cloak reaches it and its items. Without the hook, everything past each hook run stays shut. No dead ends.
  - A new city co-op test: freeing Tollan and lighting a lamp carry over to the friend, and a trial starts for both. The hook co-op test and all five older co-op tests also pass.
  - Every older test: Phase 1, the five districts, the Ossein Gate, items and the district test (counts raised to 41 chest relics and 229 mapped rooms), saves, animation, shops, and the room and placement checks.
- **Not tested:** nobody has played the city by hand. Hook swings, the trial difficulty and the shop prices are unjudged.

## Before that: shops you walk into, and backstories (2026-12-22), pushed

Pushed together with the animation update and Phase 3 so far, in the commit after `99dd935`. The four updates further down are live in `f7814d6`.

- **Doors and interiors:** `['entry', x, y, { to, at, sign, n }]` is a door with a sign; Interact fades you into room `to` at tile `at` (`goThrough` in `src/world/props.js`). Inside, the door has `out: 1`. A Hallowmere tomb with `to` and `at` becomes a door once its owner lives there. Interiors are 30 by 17 rooms with `biome: 'inside'` and `showOnMap: false`, ids starting `ih`. Furniture is `['decor', x, y, { d }]`.
- **15 interiors:** Hob's Forge and Penny's Curios (the graveyard lantern), the Map Room (the Ossuary), Nettle's, Barnaby's, Mags's and Quill's shops and the Vestry (one per town, each with Mister Penny in a corner), the Chart House (the harbour), the homes of Brindle, Hesper, Tamsin and Linnet (their tombs), Wendel's Hut (the Quarry Mouth) and Moll's Boathouse (the Long Wharf).
- **Two new traders:** Wendel the Pedlar and Old Moll, with four relics (Road Boots, Tally Charm, Tarred Cord, Salt Jar). There are now 39 relics in all.
- **Backstories:** every person has `story` lines (`STORIES` at the end of `src/data/npcs.js`). After any talk a menu offers the wares, "Who are you?" and "Goodbye" (`choose` in `src/ui/ui.js`).
- **Tests that passed:** a new shops test (going in and out, the menu, a backstory, the forge, a dark tomb shut and a lit one open, both new traders, all 15 interiors drawing), and every older test with its people moved indoors: Phase 1, the five districts, items, the district test, saves, the room and placement checks, and all five co-op tests.

## Before that: smoother animation (2026-12-22), pushed

Pushed with the shops update and the Ossein Gate. The four updates below were pushed in `f7814d6`.

Drawing only: no hit box, timing, control or save changed, and nothing new is sent in co-op.

- **Skeletons** (you and every friend), in `animate` in `src/player/art.js`: each skeleton keeps its own drawn pose (`P._anim`) and eases every joint toward the pose it should have, quickly during attacks, dashes and hits, gently otherwise. Turning round was a quick flip; it is instant again since `c429859`. The skull and the weapon on the back lag behind jumps, landings and sudden stops, then spring back. Fast falls stretch the bones a little.
- **Every enemy and boss**, in `motion` in `src/enemies/art.js` (bosses at half strength): a crouch and quiver while winding up an attack, a snap forward when it strikes, a slump when tired, a squash and knock-back when hit, a quick flip when turning, fliers leaning into their speed, walkers stepping, and slow breathing while standing.
- **Deaths:** a fallen enemy flashes, topples (or drops, if it flew) and fades over half a second (`dyingDraw` in `src/world/scene.js`). It is only a picture; the enemy leaves play at once as before.
- **The world:** taller grass is drawn live (`r.sway`, `drawSway`), so it sways in the wind and parts around anyone walking through. Doors slam shut and slide open with easing, levers swing, chests jump when opened, and the screen shake is a softer wobble.
- **Tests that passed:** a new animation check (turn flip, skull after landing, wind-up, hit, death, live grass), all district tests, Phase 1, items, the district test, saves, all 180 rooms with 297 enemies drawing with no errors, and all five co-op tests over the real servers.
- **Not judged:** how it feels in play. If something looks too floaty, the blend speeds are the numbers 40 and 15 in `animate`, and the enemy amounts are in `motion`.

## Before that: world expansion Phase 2 (2026-12-22), pushed in `f7814d6`

Phase 2 added 52 mapped rooms in five districts, plus a 7th Hallowmere room, the Windward Walk.

- **The three skills, in the engine:**
  - Tide Lung (`lung`): deep water is `['W', x, y, w, h, 'deep']`. Without the skill it floats you back up; with it, holding down dives.
  - Gale Cloak (`gale`): hold jump while falling to glide. Rising air is shape `U`. Other players see the cloak (pose bit 4096).
  - Ember Stride (`ember`): slag is shape `Q`. It burns like lava without the skill, and holds you up with it.
  - Each skill comes from a `['shrine', x, y, { skill }]` behind a trial. Ambushes can take `span: n`, so the fight starts when anyone comes within n tiles.
  - Shafts that need the cloak are walled with ice, so Grave Cling cannot climb them.
- **The Tidewrack Docks** (10 rooms, `docks`): through a hole in the Undermarket floor. The Tide Lung shrine is behind the Capsized Hull trial. Enemies: Dockhand, Bargeman.
- **The Slagfall Pits** (11 rooms, `slag`): from the Breakwater or down through the Quenching Pool, with a lift back up. The Ember Stride shrine is under the Furnace Hall trial. Enemies: Slagling, Cinderhulk.
- **The Galestep Heights** (10 rooms, `gale`): through the gate in the Lantern Stair station (a lever opens it) and the Windward Walk, or by a ladder from the forest's Nest. The Gale Cloak shrine is above the Eyrie trial. Enemies: Bone Kite, Gustwarden.
- **The Hoarfrost Terraces** (10 rooms, `hoar`, frost look): down a new hole in the crevasse, or east along the Glowing Road with Ember Stride. The deep pool needs the Tide Lung and the spire needs the cloak. Enemy: Skater.
- **Saltlantern Bay** (11 rooms, `bay`): the Lantern Road (`fdeep`) was stretched west out of Sallowfen onto the Salt Road. Ottoline the Chart Seller sells the harbour chart bundle (every coast map). Tamsin the Lamp Keeper is stuck at the top of the lighthouse (ride the hoist). Freed, she moves into a 4th tomb on the High Street and sells the Beacon Glass. The wreck's chest needs the Tide Lung.
- **Items:** 11 relics (10 in chests, 1 in Tamsin's shop), 4 trinkets, 5 memories, 5 maps (Linnet sells four at 70 each). The trinket `windchime` was renamed so it does not clash with the charm Glass Chime.
- **Small changes to old rooms:** the Undermarket floor, the Quenching Pool, the Nest (ladder up), the stair station (lever), the crevasse (hole), the Lantern Road (stretched west) and the High Street (Tamsin's tomb).

**Tests that passed, all on the final code:** a live test for each district (Docks 10 checks, Slagfall 9, Galestep 10, Hoarfrost 7, Bay 6), the Phase 1 test (19), the item test and district test with updated counts (29 chest relics, 15 trinkets, 172 mapped rooms plus 7 in town), the save test, all 180 rooms load and run, every thing stands on a floor, and reachability with the jump capped at 85% for every district, old and new, with no softlocks. Each district's skill locks exactly the rooms and chests it should. Co-op over the real servers: the four older tests plus a new one where a skill taken at a shrine reaches the other player, the other player sees the glide, and a trial started by one player starts for both.

**Not tested:** nobody has played Phase 2 by hand, so the feel of gliding, diving and slag, and the trial difficulty, are unjudged.

## Before that: world expansion Phase 1 (2026-12-22), pushed in `f7814d6`

The phases are listed in `EXPANSION.md`. Phase 1 built:

- **Hallowmere, the city of the dead** (6 rooms on top of the graveyard, drawn on the graveyard map, extra to the 320):
  - It starts with Old Sorrel, an altar, a well and dark tombs.
  - Found people move into the tombs and open shops: Linnet once met, Brindle (freed in the quarry), Hesper (found in Sallowfen).
  - `HOMES` in `src/data/npcs.js` decides who lives there, and the journal quest "The city of the dead" counts them.
- **The Lantern Stair:** a station at each end (Hallowmere and the Quarry Stair). The city doors are barred from the inside, so you ride up from the quarry first and pull the lever. The code is `ride` and `stairSpot` in `src/world/world.js`.
- **Linnet** now also sells the quarry map, the fen map and Chest Pins. Unopened chests only show on the map with the pins.
- **The Marrow Quarry** (rooms 99 to 109, region `quarry`), east of the Heart of the Moss. It has:
  - a hoist and a cart over spikes
  - the rubble that hides Brindle
  - an ambush in the Foreman's Works, which starts when you walk left past it
  - a hidden Fossil Chapel
  - 3 chests: the Stonecutter's Chisel, a Tin Lunch Pail and the Fossil Heart
- **Sallowfen** (rooms 130 to 140, region `fen`), west of Hallowmere through the Mourners' Gate. It has bog pools, a two-screen climb, a hidden bower, Hesper's island, and a culvert whose lever opens into the Sealed Cell. Its 3 chests are the Wisp in a Bottle, a Reed Whistle and the Sallow Ring.
- **New enemies:** the Pickwight throws its pick from far away and swings it up close. The Bogmaw lunges up out of the bog.
- **Small changes to old rooms:**
  - A Grave With No Name: a gap in its sky so the Mourners' Gate can drop in.
  - Above the Lantern: boards up to the Well Square, and a step on each side of the block.
  - The Sealed Cell: a west opening.
  - The Heart of the Moss: an east opening, and a lower block so you can pass.
- **Tests that passed, all on the final code:**
  - Phase 1 test: 19 checks.
  - Reachability, with the jump capped at 85%: every new room reached and nothing you can get stuck in. The checker now handles swimming, the stair, levers and carts.
  - Every enemy and prop stands on a floor.
  - 127/127 rooms, the item test, the district test, the save test, and all four co-op tests over the real servers. The new co-op test covers a rescue shared between players, the stair and its lever shared, and the Pickwight and its thrown pick seen by the other player.
- **Note:** the old reachability note about Rows of the Unnamed still stands.

## Before that: world expansion step 1 (2026-12-22), pushed in `f7814d6`

The plan (28 area maps, 320 mapped rooms, three tiers, story, skills, hidden bosses, five endings) is in `EXPANSION.md`, and the data for every area is in `src/data/areas.js`. Step 1 built:

- **Acts:** `actState` in the save. Act 2 starts when King Oswin falls (`boss.king`), and Act 3 starts on the `act.3` flag (not used yet). Rooms can have `act: 2`, and door ids starting with `act2` or `act3` open in that act. Shared in co-op through the flags.
- **Area maps and the Quill:** `unlockedAreaMaps`, `hasQuill` and `discoveredRooms` in the save. The first six regions draw themselves as before. New areas need their map, and the Quill sketches walked rooms when you rest (or at once with Settings, Map sync).
- **The map:** area or world view, zoom, drag, and pins for altars (ringed if you can travel), the forge, the stall, chests (can be hidden), bosses, doors, act seals and friends. Code in `src/ui/map.js`.
- **Camera:** pulls back in rooms big enough to hold the wider view, never past an edge. Settings, Camera: Close, Auto (1.4x) or Far (1.7x). All 87 old rooms stay at 480 by 270. You can look up or down by holding Up or Down, and the camera leads you on long falls.
- **Lifts** (`mover` with `up`) and **sling targets** (`target` with `door`).
- **The Mossback:** shell in front and on top, soft back (the flail reaches it), and a bulb over its head that only a thrown bone hits, which knocks it over. Old Mossback is the elite in its den.
- **The Mossmere Grottos** (rooms 88 to 98, region `moss`, biome `moss`), under the Well of Boards (drop through its new boards):
  - 11 mapped rooms plus Old Mossback's Den, which stays off the map
  - a 3-screen shaft with a lift, a 3-screen root bridge, and a hidden Moth Loft
  - the Sealed Hollow, which opens in Act Two
  - Linnet the Wandering Surveyor at the Lantern Pool
  - 3 chests (Lichen Locket, Brass Thimble, Mossglass Bead), Grotto Moss, Hob's Grotto Lantern recipe, and Mister Penny buying moss
- **Save schema 2:** older saves get the new fields and keep everything. The repair limits went up from 400 to 6000 rooms and flags, and from 50 to 200 keys, so big saves are not cut.
- **Tests that passed:**
  - reachability with the jump capped at 85% (every Mossmere room reached and no traps, in all four cases)
  - the district test: 20 checks covering maps, the Quill, acts, chests, relic stacking, weaving, the Mossback, the flail, the sling, the target, the lift, the camera, saves and export/import
  - 99/99 rooms, the item test, the save test, and co-op over the real servers (maps, Quill, Act Two, split districts, friend pins, a shared chest, and a bulb hit from the second player)
- **Note:** the reachability check flags 8 cells in Rows of the Unnamed (an old graveyard room) as hard to leave without Soul Leap when the jump is capped at 85%. It was not changed. It may be the checker's simple model, but it's worth a look in play.

## Before that: the Items update (2026-12-22), pushed in `f7814d6`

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

Still not tested: the other five bosses in co-op, and anyone playing by hand.

**Reported by the owner later the same day:** a game with a friend in another country worked. Another friend could not connect because their network blocks direct connections. That needs a TURN relay server (not set up; it costs money or needs a server, and its password must not be put in this public code).

## Next step

1. Play 0.2 to 0.6 and tune them. This matters most now: all planned regions and abilities are built, and they are public.
2. **Graveyard polish**, skipped so far because it needs answers to the questions below.
3. Play the animation, shops and Ossein Gate updates and tune how they feel.
4. Play the City of Bone, Phase 4 and Phase 5 and tune them, including race pars and the four new bosses. Also tune item prices and upgrade costs after playing.
5. The world expansion plan in `EXPANSION.md` is complete. What is left is playing and tuning (rough length, untested: 5 to 8 hours to the first ending, 25 to 35 hours for everything).

Questions still open:

- Is the Bonecarver's Ordeal too hard, too easy or about right?
- Do the touch buttons sit well under real thumbs, on Android and on iPhone?
- Do the enemy deaths feel right, or are any too long or too busy?
- Were the bosses too easy, too hard or about right, alone and with a group?
- Did jumping, attacking, dashing, swimming, climbing, slamming, sliding on ice and shifting worlds feel good?
- Did anything go wrong in multiplayer?

## Rules for whoever works on this

- After changing anything in `src/`, run `python3 tools/bundle.py` (`python` on Windows). It rebuilds `play-offline.js`, which is what runs (from disk and on the web), and `version.txt`, which makes browsers load the new build at once. Push both. Never edit that file by hand. A new module must also be added to the `order` list in the script.
- Every new feature must work in co-op. The notes at the top of `src/net/coop.js` explain who runs what.
- If a change makes old and new versions unable to play together, raise `NET_V` in `src/net/net.js`.
- Original designs only. Do not copy names or characters from other games. The planner's "Hollow Knight" enemy is called Hollow Guard here for that reason.
- After every finished task, update this file and push it. `CLAUDE.md` has the details.
- Ask before committing or pushing anything else. Pushing to `main` updates the public game.
- Progress is saved in the browser, so it does not move between computers by itself. Use export and import on the save slots.
- The automated tests were temporary scripts on the old computer and are not in this repository. Adding `?dev` to the address when the game is opened from disk exposes `window.BONE` for testing.

`README.md` covers the controls, the folder structure and how to add rooms.
