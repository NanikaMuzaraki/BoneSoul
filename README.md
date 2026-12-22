# Bonesoul

A side-scrolling adventure about a very small skeleton in a very old kingdom. This is **Prototype 0.6: The Forgotten Graveyard, Hollowroot Forest, the Sunken Kingdom, the Ashen Depths, the Frozen Reliquary and the Soul Cathedral**. The story can be played to its end.

Plain HTML, CSS and JavaScript. No build step, and every picture and sound is made by code. Playing alone downloads nothing else.

- **Play:** open `index.html`, from disk or from any web server (GitHub Pages works as is).

## Playing together

Main menu, **Play together**. Open a room and send the code or the invite link (it ends in `?room=CODE`) to up to three friends. The link needs the game to be online, for example on GitHub Pages. The leader starts a new journey or continues the last shared one, and friends can join at any time.

- Everyone walks freely, also in different rooms. Pause shows the party, with a button to go to a friend.
- Bones, charms, abilities, keys, opened doors and quests count for the whole party. Health, Soul Energy, shards and what you wear are your own, and everyone gets the shards of an enemy beaten in their room.
- Enemies have half again as much health per extra player, and the Gravekeeper seven tenths. When someone wakes him, the whole party is brought to the fight.
- If you fall, a friend can stand next to you for two and a half seconds to put you back together. Alone, you wake at your altar as usual, and your shards wait where you fell.
- The game does not pause. If the leader leaves, someone else leads.
- A shared journey has its own save, apart from the three slots. It can be moved like any other journey from the Play together screen, when no room is open.

Browsers connect straight to each other with [Trystero](https://github.com/dmotz/trystero), loaded only when you open or join a room. Some networks block such connections.

## Controls

| Action | Key | Gamepad |
| --- | --- | --- |
| Move | A D or arrow keys | Stick or D-pad |
| Jump (hold for height) | Space | A |
| Strike, hold for a heavy blow | J or left mouse button | X |
| Strike up, strike down in midair | W or S with J | Up or down with X |
| Swim up | Jump, again and again, in water | A |
| Grave Cling (found under the sea) | Hold towards a wall, then jump | Same |
| Soul Breaker (found in the ash) | S with K in midair | Down with Y |
| Abyssal Breath (found in the ice) | W with K | Up with Y |
| Soul Shift (found in the cathedral) | F | LB |
| Tumble, and Phantom Dash in midair (found in the forest) | Shift | B |
| Soul Burst (found in the crypts) | K or right mouse button | Y |
| Mend (hold) | Q | LT |
| Interact | E | RB |
| Map, Skeleton, Journal | Tab, I, L | Back |
| Pause | Esc | Start |

Keys can be changed in Settings. S with Space drops through boards. A downward strike bounces off enemies and spikes.

## What is in 0.6

The Soul Cathedral, through the doors at the end of the ice:

- Fourteen rooms that exist in two worlds. Gold blocks are solid in one, violet blocks in the other
- Soul Shift: step into the other world and back, also in midair
- Unsung Voice, Swinging Censer, Two-Hearted Warden, and the last boss, King Oswin, whose gold light burns the living and whose violet light burns souls
- Four bones, two charms, the Vesper Blade, three memories, two soul fragments, a shop and a side quest
- The Soulheart, and the end of the story

The Frozen Reliquary, through the Frosted Door:

- Fifteen rooms with slippery ice, falling icicles, wind that comes in gusts, and two tall climbs
- Rime Acolyte, Glass Owl, Hungry Casket (it looks like a chest), and the boss, the Abbess of Names, who freezes the floor halfway through the fight
- Abyssal Breath: melt walls of ice. With Soul Energy to spare it also goes far and does damage
- Four bones, two charms, the Long Icicle, three memories, two soul fragments, a shop and a side quest

The Ashen Depths, through the Warm Door:

- Fourteen rooms with lava, vents that spit fire, and boards of ash that fall away under you
- Ash Hound, Walking Kiln, Little Fuse, and the boss, Orrun, the Last Smith
- Soul Breaker: fall like a stone and break floors of black glass
- Four bones, two charms, the Fire Poker, three memories, two soul fragments, a shop and a side quest

The Sunken Kingdom, through the door at the bottom of the Drowned Stair:

- Fourteen rooms, many of them under water, with swimming and two tall climbs
- Drowned Lantern, Coffin Crab, Grave Eel, and the boss, the Drowned Bellringer, who lets the sea into the room halfway through the fight
- Grave Cling: hold on to walls and climb them. It also opens a hidden nest high above the forest
- Four bones, two charms, the Rusted Anchor, three memories, two soul fragments, a shop and a side quest

Hollowroot Forest, through the door at the end of the graveyard:

- Thirteen rooms, two of them tall climbs, with bouncing mushrooms, poison plants and the village of Lanternroot
- Sporeling, Root Snapper, Grave Moth, and the boss, Old Briar
- Phantom Dash: a dash through the air that nothing can hit, and that passes through pale veils. Two veils hide new rooms back in the graveyard
- Three bones, two charms, the Moss Sickle, three memories, two soul fragments, a shop and a side quest

The Forgotten Graveyard:

- Fifteen connected rooms: the graveyard, the crypts below it, and the heights above it, which need Soul Leap
- Bone Crawler, Lost Wisp, Grave Archer, Hollow Guard, and one elite
- The Gravekeeper, with two phases. Beating him gives Soul Leap (double jump)
- Six bones for six body slots. Each one helps, most cost something, and all of them show on your skeleton
- Two weapons, four charms with three notches, three memories, two soul fragments
- The Gravekeeper's Apprentice, with a side quest, and the Cartographer, with a shop
- Soul Altars that heal, save and set where you return. Rest, then press Interact again to travel to any other altar where you have rested. If you die, your shards wait where you fell
- Three save slots, map, journal, settings, and Gentle mode
- Move a journey to another computer: download it as a file, send it with a six character code while both computers have the game open, or copy it as text. Import takes any of the three. Whatever an import replaces is kept as the slot's backup

Planned next, and not built yet: more abilities, more weapons, relics.

## How it is put together

    index.html          page and HUD elements
    styles/main.css     all styling
    src/core            helpers, painter, state, input, sound, particles
    src/data            rooms, items, enemies, dialogue, shop, quests. Start here to add content
    src/world           room grids and collision, props, moving between rooms, terrain painting, drawing a frame
    src/player          movement and combat (player.js), the drawn skeleton (art.js)
    src/enemies         enemy behaviour, the bosses, enemy art
    src/systems         damage, progress and equipment, saves
    src/net             rooms and messages (net.js), playing together (coop.js), sending a journey to another computer (send.js)
    src/ui              menus, HUD, map, title picture
    tools/bundle.py     makes play-offline.js
    play-offline.js     generated copy for opening the page from disk

**After changing anything in `src/`, run `python3 tools/bundle.py` (`python` on Windows).** Browsers refuse to load modules from a file on disk, so `index.html` uses `play-offline.js` there and `src/` on a web server.

The simulation runs at a fixed 60 updates a second and never depends on drawing. Only the current room is simulated.

When playing together, each browser runs its own skeleton. A room's enemies are run by whoever has been in it longest, and the others in that room follow. The top of `src/net/coop.js` explains the rest.

### Adding a room

Add an entry to `src/data/rooms.js`. `at` places it in the world and `size` gives its size, both in tiles. Rooms that touch are connected wherever both have an opening, and the map draws itself. The top of that file explains the shapes. A normal jump clears three tiles, and Soul Leap reaches five. Rooms can be taller than 17 tiles, and the floor is always the last four rows. Rooms outside the graveyard need a `region` (`'forest'`, `'sea'`, `'ash'`, `'frost'` or `'soul'`) to appear on the right map. In a shape, `W` is water, `L` lava, `A` ash boards, `C` black glass, `I` ice walls, `G` slippery floor, `N` wind and `Y` the gold and violet blocks. Every room needs its own name in the file. The bundler stops if one is used twice.

### How movement feels

Every number is in `MOVE` at the top of `src/player/player.js`.
