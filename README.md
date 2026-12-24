# Bonesoul

A side-scrolling adventure about a very small skeleton in a very old kingdom. This is **Version 1.0: The Forgotten Graveyard, Hollowroot Forest, the Sunken Kingdom, the Ashen Depths, the Frozen Reliquary, the Soul Cathedral and the wider world around them**. The story can be played to its end.

Plain HTML, CSS and JavaScript. No build step, and every picture and sound is made by code. Playing alone downloads nothing else.

- **Play:** open `index.html`, from disk or from any web server (GitHub Pages works as is).

## Playing together

Main menu, **Play together**. Open a room and send the code or the invite link (it ends in `?room=CODE`) to up to three friends. The link needs the game to be online, for example on GitHub Pages. The leader starts a new journey or continues the last shared one, and friends can join at any time.

- Everyone walks freely, also in different rooms. Pause shows the party, with a button to go to a friend.
- Bones, charms, relics, trinkets, abilities, keys, opened doors and quests count for the whole party. Health, Soul Energy, shards, materials, weapon upgrades, sold trinkets and what you wear are your own, and everyone gets the shards and Grave Dust of an enemy beaten in their room.
- Enemies have half again as much health per extra player, and the Gravekeeper seven tenths. When someone wakes him, the whole party is brought to the fight.
- If you fall, a friend can stand next to you for two and a half seconds to put you back together. Alone, you wake at your altar as usual, and your shards wait where you fell.
- The game does not pause. If the leader leaves, someone else leads.
- A shared journey has its own save, apart from the three slots. Each computer holds one: before a friend's different journey replaces yours, the game asks, and offers to keep yours in an empty slot. It can be moved like any other journey from the Play together screen, when no room is open.

Browsers connect straight to each other with [Trystero](https://github.com/dmotz/trystero), loaded only when you open or join a room. Some networks block such connections.

## Cloud saves

Load game, then **Cloud saves**: create an account with only a username and a password (no email), then upload a journey and download it on any other computer. Resting at an altar uploads it too. There is no email, so a forgotten password cannot be reset. The cloud keeps only the username and the journeys you upload, and **Delete my account** removes both. Journeys on your computer are never removed by it.

It uses the Firebase project `bonesouls` (config in `src/net/cloud.js`, talked to with plain `fetch`). Its Firestore rules must stay like this, so that each player can only touch their own saves:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{db}/documents {
    match /players/{uid}/slots/{slot} {
      allow read, delete: if request.auth != null && request.auth.uid == uid;
      allow write: if request.auth != null && request.auth.uid == uid
        && slot in ['0', '1', '2', 'coop']
        && request.resource.data.keys().hasOnly(['save', 'at', 'v'])
        && request.resource.data.save is string
        && request.resource.data.save.size() < 900000;
    }
  }
}
```

## The Wardrobe

Pause, **Wardrobe**: hats, something for your back (a scarf, a cape, a lantern or wings) and the colour of your eyes. It is only for looks. Some pieces are free, some cost Bone Shards, and some are given by a boss. Your outfit stays yours in every journey and on the main menu, and friends see it when you play together. In a party your eyes show your seat colour instead, so everyone can tell you apart.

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
| Map, Skeleton, Journal | M (or Tab), I, L | Back |
| Pause | Esc | Start |

The Map button in the top right corner opens the map with the mouse. Hold up on a rope to climb it, and jump to let go. Menus and the map work with a controller too.

On phones and tablets there are buttons on the screen instead: slide the left thumb to move, and use the buttons on the right. Pinch the map to zoom.

Keys can be changed in Settings. S with Space drops through boards. A downward strike bounces off enemies and spikes.

## Regions and what is in them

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

## Items

- **Relics:** twelve rare finds in chests across all six regions, from the Gravedigger's Tooth to The King's Purse. Each is a small bonus that always works, with no notch needed. Pause, **Relics** lists them.
- **Sealed finds:** most chests, soul fragments and big shard caches are watched. Touch one and it seals itself, and the dead who keep it get up. Beat them and it opens. Early trinkets, towns and small caches are free.
- **Bonuses to damage** are worth the same each second with a slow weapon as with a fast one, and each extra one adds a little less.
- **Materials:** every enemy leaves Grave Dust (elites and bosses more), and elites and bosses also leave Soul Embers.
- **Hob, the Bone Smith,** in Lanternroot, sharpens any weapon up to +3 for shards, dust and embers, turns 30 dust into an ember, and sells the Rib Sling and the Lantern Flail.
- **Weapons:** five more. The Bone Needle is very fast, the Grave Pike reaches far, the Tomb Maul hits very hard and slowly, the Rib Sling throws a bone, and the Lantern Flail swings around and hits both sides. Three are in chests, two at Hob's forge.
- **Mister Penny, the Collector,** has a stall in Lanternroot and in each region's town. He buys the eight trinkets hidden around the world for shards. A sold trinket is gone for good.

## The world expansion (in progress)

The world has grown to 29 area maps in three tiers. [EXPANSION.md](EXPANSION.md) has the plan, the story and the table of every area. Built so far:

- **The Mossmere Grottos,** under the Well of Boards: drop through the boards at the bottom of the well. There are 11 rooms, with a three-screen-tall shaft that has a lift, a long root bridge, a hidden room, a mini-boss den and a vault that opens in Act Two.
- **The Mossback:** a big shelled enemy. Its shell stops hits from the front and from above, its back is soft, and a thrown bone on the lamp over its head knocks it over.
- **Linnet, the Wandering Surveyor,** sells the maps of the outer wilds and the **Surveyor's Quill**. A new area's map shows its rooms faintly. The Quill draws the rooms you have walked whenever you rest at an altar, or as soon as you enter with Map sync on in Settings.
- **The map:** switch between one area and the whole world, zoom with the wheel or the buttons, and drag to look around. It shows altars (ringed if you can travel there), the forge, the stall, unopened chests (which you can hide), bosses, doors, doors sealed until a later act, and friends.
- **Acts:** Act Two starts when King Oswin falls. Some doors and rooms only open from then on.
- **Camera:** in rooms big enough, the camera pulls back to show more. In Settings, choose Close, Auto or Far. One-screen rooms never change.
- **New things to find:** the Lichen Locket, the Mossglass Bead, the Brass Thimble and Grotto Moss. Hob weaves 10 moss into the Grotto Lantern, and Mister Penny buys the rest.

- **Hallowmere, the city of the dead,** on top of the graveyard. It starts with Old Sorrel and dark tombs. The people you find move in and open shops: Linnet, Brindle the Stonecutter (trapped in the Marrow Quarry) and Hesper the Reed Mourner (lost in Sallowfen). The way in is up through the boards Above the Lantern, or by the Lantern Stair.
- **The Lantern Stair:** a cage on a rope between the Quarry Stair and Hallowmere. Its city doors are barred from the inside, so ride up from the quarry first and pull the lever.
- **The Marrow Quarry,** east of the Heart of the Moss: 11 rooms of cut bone and scaffolds, with a hoist, a cart over a spike pit, an ambush in the Foreman's Works and a hidden chapel inside a skull.
- **Sallowfen,** west of Hallowmere: 11 rooms of bog, reeds and willows, a two-screen climb, a hidden bower, and a culvert that opens into the Sealed Cell.
- **Pickwights** throw their picks from far away and swing them up close. **Bogmaws** wait at the bottom of the bog and lunge when you pass over.
- **Chest pins:** unopened chests only show on the map once you buy Linnet's Chest Pins.

- **Three new skills,** each learned at a shrine at the end of a trial: **Tide Lung** (dive in deep water by holding down; without it deep water pushes you up), **Ember Stride** (walk on slag; without it slag burns) and **Gale Cloak** (hold jump while falling to glide, and ride rising air). Skills are shared in co-op.
- **The Tidewrack Docks,** east of the Undermarket: 10 rooms of wharves, a sunken hull and a smugglers' hole.
- **The Slagfall Pits,** under the Quenching Pool: 11 rooms of slag rivers, bellows and a furnace trial.
- **The Galestep Heights,** through the gate at the top of the Lantern Stair: 10 rooms of cliffs, rope bridges and shafts of rising air walled with ice.
- **The Hoarfrost Terraces,** off the crevasse: 10 rooms of frozen cloisters, a deep pool and a spire.
- **Saltlantern Bay,** west along the Lantern Road past Sallowfen: 11 rooms of dunes, a harbour, a wreck and a lighthouse. Ottoline sells the harbour charts, and Tamsin the Lamp Keeper is waiting at the top of the lighthouse. She becomes the fourth person to move into Hallowmere.
- **New enemies:** dockhands, bargemen, slaglings, cinderhulks, kites, gustwardens and skaters.

- **Shops you walk into:** traders now keep shops indoors. Press Interact at a door with a sign over it to go in: Hob's Forge and Penny's Curios at the graveyard lantern, a shop in every town (Mister Penny keeps a corner in each), the Map Room in the Ossuary, the Chart House in the harbour, and homes in Hallowmere's lit tombs. Wendel the Pedlar has a hut in the Marrow Quarry, and Old Moll a boathouse on the Long Wharf.
- **Backstories:** after any conversation, ask "Who are you?" to hear a person's story.

**Phase 3, the City of Bone (Act Two):**

- **The Ossein Gate:** when the King falls, a hatch opens in the ceiling above his door. Its 12 rooms hold a map kiosk, an altar, toll roads, the Proving Ground trial, the Great Lift and the Hanging Walk.
- **Lantern Hook:** taken down at its shrine inside the gate. Hold Jump near a hanging lantern to catch it, lean to swing higher, and let go to fly. Letting go also gives you back your air jump.
- **The Lamplighters' Ward,** at the top of the Great Lift: 12 rooms. It has a market with Mother Tallow's inn, the Snuffed Wick, and Ossian the Crier. Wickstreet has three empty houses. There are also lanes, a dry canal, the Hall of Poles trial, and the Empty Belfry, where the Gale Cloak rides the wind up to its treasure. A tower lift leads up to the Choir.
- **The Choir of Hollow Bells,** **the Gearwork Marrow** and **the High Strongvaults,** stacked above the Ward: 11 rooms each. Each has a map kiosk and an altar where you arrive, a spike run you can only cross with the Lantern Hook, a trial, a lift shaft to its upper rooms and a secret room. Brother Tollan, Fennick the Tinker and Iva the Clerk are lost in them. Find them and they move to Wickstreet and open shops.
- **Eight lost city lamps,** two in each district. Light them all and something wakes in the Strongvaults (the Ninth Lamplighter, a hidden boss).
- **New enemies:** warders, linkboys, cantors, bell wraiths, cogwheels, tinkers and vault keepers.
- **New relics:** 16 in all, from chests and from the Ward's new shops.

**The Depth update:**

- **Bestiary** and **Progress** tabs in the pause screen. The Bestiary shows every boss and enemy you have beaten, where it lives and what it leaves behind. Progress shows how much of the whole journey you have done, area by area, with your own numbers.
- **The Journal** lists the people you have met, and places to go back to: what stood in your way, and what you can open now.
- **Waylights** stand at the top of climbs. Light one for a hint about what is near, and come back later: someone may be sitting under it.
- **Barred ways** open from the far side with a lever, and join rooms that were a long walk apart.
- **People notice things:** wear their old relic, beat a boss they feared, light the city lamps, and they say something about it once.
- **Boss Remembrance:** at the remembrance stones in Hallowmere and the Lantern Market, fight any beaten boss again, or a harder version. Your best times are kept, and the first win gives Soul Embers. Falling in a memory costs nothing.
- **Emotes:** 1 to 4 wave, cheer, sit and laugh. Friends in co-op see them.

**Phase 4, the hidden underground and the far coast (Act Two):**

- **The Lantern Hollows** (10 rooms): black glass in the floor of the Very Small Room breaks onto them. Joss the Wickmaker lights candles for the lost. Their map is in a chest behind a hidden wall.
- **The Rootdeep** (11 rooms): black glass in the floor of the Flooded Sump breaks onto a long shaft down. Burl the Rootwarden tends the roots of the city. Their map is behind a hidden wall too.
- **The Drowned Steeples** (10 rooms): dive through a hole in the bottom of the Wreck Shallows with the Tide Lung. Maren the Bell Diver is in the Dry Loft.
- **The Glasscoral Reef** (10 rooms): through the back of the Sea Cave. Corra the Glassblower is at the Reef Mouth.
- **Fort Brinewall** (10 rooms): up the Coral Chimney from the reef. Captain Hask still holds it. The Battlements need the Lantern Hook.
- **The Shellwrack Isles** (9 rooms): out through the fort's Sea Gate, across the Narrows with the Lantern Hook. The Fire Rock's top needs the Gale Cloak. Old Wren the Wrecker keeps a fire for ships.
- Each district has an altar, a trial, a secret room, a memory and relics (16 new in all). The coast uses the harbour chart bundle.
- **Shrine races,** one in each district: ring the shrine bell and reach the far stone before par. Beating par the first time gives 2 Soul Embers. Your best times are on the Progress page.
- **New enemies:** wicklings, burrowers, bellfish, glass jellies, Brinewall guards and shell hermits.

**Phase 5, the last districts, the hidden bosses and the endings (Act Two and Act Three):**

- **The Inkwell Galleries** (11 rooms): break the cracked hatch in the ceiling of the Provost's Gallery. Odo the Archivist keeps the record in the Index. The Bell Alcove gives **Truesight**: ring a Truesight Bell and a wall that was only pretending opens.
- **Your Page:** behind a hidden wall in the Inkwell is the page with your own name on it. Reading it begins **Act Three**, and the Last Lift starts to run.
- **The Summit Crown** (10 rooms, Act Three): ride the Last Lift up. Sable the Lamplighter keeps the Last Watch, and the kiosk at the Last Landing sells the map. **Provost Aurel** waits in the Crown Room.
- **The Undertow** (10 rooms, Act Three): dive through the hole at the bottom of the Glasscoral Reef. Merrow the Drowned Carrier waits on the Drowned Steps.
- Each district has an altar, a trial, a secret room, a memory and a shrine race. 10 new relics, and four new enemies: inkblots, scriveners, aureates and drownlings.
- **The hidden bosses:**
  - **The Root Mother,** behind a hidden wall in the Rootdeep. She sleeps until you ring the Truesight Bell beside her.
  - **The Ninth Lamplighter,** behind the great door in the Vault of Names, which opens when all eight city lamps burn.
  - **The Nameless,** under the first grave. Ring the Truesight Bell there in Act Three, alone, with every memory.
  - All four can be fought again at the remembrance stones.
- **Five endings:** the Soul ending; **The Crown** (take the crown after the Provost); **The Long Tide** (open the tide at the bottom of the Undertow); the secret ending **No Name** (after the Nameless); and **Linnet's Map**, added to any ending once every area map is fully drawn. The Progress page counts the endings you have seen.
- **Co-op:** a hidden wall, Act Three and a beaten boss count for the whole party. An ending is your own, and the Nameless only answers someone alone.
- **Fix:** a cracked wall on the edge of a room now stays open after a reload. Before, it could turn back into rock.

**The Bonecarver's Ordeal,** left of the Gold Stair in the Summit Crown: seven rooms of turning wheels, spikes, hooks and two-world blocks, for whoever wants a real test. Falling there costs no health, and carved marks along the way are where you wake.

The game has 364 rooms, counting houses, in 29 area maps. The whole story, with spoilers, is in `STORY.md`.

**Enemies and Boss Rush (from player suggestions):**

- **Enemies come back on a short timer:** a beaten enemy returns about 2 minutes later, the next time you walk into its room. It never pops back while you are there. A half-cleared room brings back only the ones you beat. Resting or falling still brings everything back. Settings, World, Enemies return: after 1 minute, after 2 minutes, or only when you rest.
- **Elites come back too,** but their Soul Ember only drops the first time. Bosses and trial fights stay beaten.
- **Boss Rush:** at a remembrance stone, once you have beaten three bosses. Fight every boss you have beaten, back to back in story order, with a third of your health back between fights. Normal or harder. Falling costs nothing. Your best time is on the Progress page, and the first full rush of each size gives Soul Embers.

## How it is put together

    index.html          page and HUD elements
    styles/main.css     all styling
    src/core            helpers, painter, state, input, sound, music (music.js), particles
    src/data            rooms, items, enemies, dialogue, shop, quests, and the 29 areas (areas.js). Start here to add content
    src/world           room grids and collision, props, moving between rooms, terrain painting, drawing a frame
                        platforms.js: moving platforms and wheels. skins.js: each area's colours. houses.js: houses. tidy.js: small moves so things do not overlap
    src/player          movement and combat (player.js), the drawn skeleton (art.js)
    src/enemies         enemy behaviour, the bosses, enemy art
    src/systems         damage, progress and equipment, saves, the wardrobe (wardrobe.js; its pieces are in data/cosmetics.js)
    src/net             rooms and messages (net.js, `NET_V` 8), playing together (coop.js), sending a journey to another computer (send.js), cloud saves (cloud.js)
    src/ui              menus, HUD, map, title picture
    tools/bundle.py     makes play-offline.js
    play-offline.js     generated: the whole game in one file, which is what runs
    version.txt         generated: names the current build, so browsers always load the newest one

**After changing anything in `src/` or `styles/main.css`, run `python3 tools/bundle.py` (`python` on Windows).** `index.html` always runs `play-offline.js`. On the web it first reads `version.txt` fresh and asks for `play-offline.js?v=<build>`, so nobody keeps playing an old copy after an update (GitHub Pages lets browsers keep files for 10 minutes). Push `version.txt` together with `play-offline.js`. To run the separate files in `src/` while working on them, add `?modules` to the address on a web server.

The simulation runs at a fixed 60 updates a second and never depends on drawing. Only the current room is simulated.

When playing together, each browser runs its own skeleton. A room's enemies are run by whoever has been in it longest, and the others in that room follow. The top of `src/net/coop.js` explains the rest.

### Adding a route or a waylight

Both are one line each in `src/data/ways.js`. The notes at the top of the file explain the columns and the styles.

### Adding a room

Add an entry to `src/data/rooms.js`. `at` places it in the world and `size` gives its size, both in tiles. Rooms that touch are connected wherever both have an opening, and the map draws itself. The top of that file explains the shapes. `src/data/ordeal.js` explains rooms with wheels and marks. A normal jump clears three tiles, and Soul Leap reaches five. Rooms can be taller than 17 tiles, and the floor is always the last four rows. Rooms outside the graveyard need a `region` (`'forest'`, `'sea'`, `'ash'`, `'frost'`, `'soul'`, or a new area's id from `src/data/areas.js`, such as `'moss'`) to appear on the right map. A new area's rooms must sit inside that area's `box`. `act: 2` makes a room exist only from Act Two, `showOnMap: false` keeps it off the map, a door whose id starts with `act2` or `act3` opens in that act, `['mover', x, y, { w, up, sp }]` is a lift, and `['target', x, y, { door }]` opens its door when a thrown bone hits it. `town: 'Hallowmere'` gives a room that subtitle on its first visit. Any thing with `{ home: 'mason' }` only appears once that person lives in Hallowmere (see `HOMES` in `src/data/npcs.js`), and `{ not: 'some.flag' }` makes it disappear once the flag is set. `['tomb', x, y, { home }]` is a tomb that lights up when its owner moves in, `['plaque', x, y, { npc }]` is a small sign to read, and `['stair', x, y, { id }]` is a station of the Lantern Stair. An `ambush` with `left: 1` starts when you walk left past it, and one with `span: n` starts when anyone in the party comes within n tiles. `['shrine', x, y, { skill }]` teaches a skill (`lung`, `ember`, `gale` or `hook`). `['citylamp', x, y, { id }]` is one of the eight lost lamps (the ids are listed in `CITYLAMPS` in `src/world/props.js`). A person whose talk ends with `then: 'ward:name'` moves to Wickstreet. `['hook', x, y]` hangs a lantern for the Lantern Hook from the ceiling above; hang it about six rows above the floor and at least six tiles from any wall or ledge, or the swing knocks into it and lets go. A shop entry for a key item needs its own `n` and `d`. `['entry', x, y, { to, at, sign, n }]` is a door into room `to`, arriving at tile `at`; inside, give it `out: 1`. A tomb with `to` and `at` becomes a door once its owner lives there. Interiors use `biome: 'inside'` and `showOnMap: false`, and `['decor', x, y, { d }]` is furniture (`counter`, `shelf`, `forge`, `anvil`, `barrel`, `table`, `bed`, `maps`, `window`, `rug`). A person's `story` lines are what they say to "Who are you?". In a shape, `W` is water (add `'deep'` as a sixth item for deep water), `Q` slag, `U` rising air, `L` lava, `A` ash boards, `C` black glass, `I` ice walls, `G` slippery floor, `N` wind and `Y` the gold and violet blocks. Every room needs its own name in the file. The bundler stops if one is used twice, also across `Object.assign` blocks.

### How movement feels

Every number is in `MOVE` at the top of `src/player/player.js`.
