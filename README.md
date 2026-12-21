# Bonesoul

A side-scrolling adventure about a very small skeleton in a very old kingdom. This is **Prototype 0.1: The Forgotten Graveyard**.

Plain HTML, CSS and JavaScript. No build step, no libraries, no downloads: every picture and sound is made by code.

- **Play:** open `index.html`, from disk or from any web server (GitHub Pages works as is).
- **The earlier run-based game**, including its online co-op, is kept complete in [`classic/`](classic/index.html).

## Controls

| Action | Key | Gamepad |
| --- | --- | --- |
| Move | A D or arrow keys | Stick or D-pad |
| Jump (hold for height) | Space | A |
| Strike, hold for a heavy blow | J or left mouse button | X |
| Strike up, strike down in midair | W or S with J | Up or down with X |
| Tumble | Shift | B |
| Soul Burst (found in the crypts) | K or right mouse button | Y |
| Mend (hold) | Q | LB or LT |
| Interact | E | RB |
| Map, Skeleton, Journal | Tab, I, L | Back |
| Pause | Esc | Start |

Keys can be changed in Settings. S with Space drops through boards. A downward strike bounces off enemies and spikes.

## What is in 0.1

- Fifteen connected rooms: the graveyard, the crypts below it, and the heights above it, which need Soul Leap
- Bone Crawler, Lost Wisp, Grave Archer, Hollow Guard, and one elite
- The Gravekeeper, with two phases. Beating him gives Soul Leap (double jump)
- Six bones for six body slots. Each one helps, most cost something, and all of them show on your skeleton
- Two weapons, four charms with three notches, three memories, two soul fragments
- The Gravekeeper's Apprentice, with a side quest, and the Cartographer, with a shop
- Soul Altars that heal, save and set where you return. If you die, your shards wait where you fell
- Three save slots, export and import, map, journal, settings, and Gentle mode

Planned next, and not built yet: Hollowroot Forest and the regions after it, Phantom Dash, Grave Cling, more weapons, relics.

## How it is put together

    index.html          page and HUD elements
    styles/main.css     all styling
    src/core            helpers, painter, state, input, sound, particles
    src/data            rooms, items, enemies, dialogue, shop, quests. Start here to add content
    src/world           room grids and collision, props, moving between rooms, terrain painting, drawing a frame
    src/player          movement and combat (player.js), the drawn skeleton (art.js)
    src/enemies         enemy behaviour, the Gravekeeper, enemy art
    src/systems         damage, progress and equipment, saves
    src/ui              menus, HUD, map, title picture
    tools/bundle.py     makes play-offline.js
    play-offline.js     generated copy for opening the page from disk

**After changing anything in `src/`, run `python3 tools/bundle.py`.** Browsers refuse to load modules from a file on disk, so `index.html` uses `play-offline.js` there and `src/` on a web server.

The simulation runs at a fixed 60 updates a second and never depends on drawing. Only the current room is simulated.

### Adding a room

Add an entry to `src/data/rooms.js`. `at` places it in the world and `size` gives its size, both in tiles. Rooms that touch are connected wherever both have an opening, and the map draws itself. The top of that file explains the shapes. A normal jump clears three tiles, and Soul Leap reaches five.

### How movement feels

Every number is in `MOVE` at the top of `src/player/player.js`.
