# 56 Leonard: ten penthouses you can walk through

A 3D website of the ten crown penthouses of 56 Leonard Street, Tribeca, New York (floors 52 to 60). The drawn floor plan sits at the bottom. Click a room and you are taken there.

**Walk through it in your browser: https://abdelrahman-hazem-anu.github.io/56-leonard-penthouses/** (free, nothing to install; the first view loads about 13 MB)

![The great room of Penthouse 55 at sunset. Below it, the floor plan with the room marked in yellow](docs/great-room.jpg)

| ![The tower at sunset, with the ten penthouses at the top](docs/tower.jpg) | ![Lower Manhattan from the air at night](docs/area.jpg) |
| --- | --- |
| The tower: choose one of the ten homes | The whole area, with 21,198 real buildings |
| ![A bathroom with a marble wall and a free-standing tub, in the morning](docs/bath.jpg) | ![A living room with red sofas, lit by its lamps, and the city behind the windows](docs/night.jpg) |
| Morning in Penthouse 57 | Night in Penthouse 58 |
| ![A terrace with a fire table, One World Trade Center in the distance](docs/terrace.jpg) | ![A crossing with trees, taxis and the foot of the tower](docs/street.jpg) |
| On the terrace of Penthouse 60 | Down on the street, at the foot of the tower |

This is an unofficial concept. The tower and the city are real, the rooms are imagined.

## Open it

You need [Node.js](https://nodejs.org) 22.12 or newer.

```
npm install
npm run dev
```

Then open http://localhost:5260. For a finished copy that any web host can serve, run `npm run build` and use the `dist` folder. `npm start` shows that copy at http://localhost:3060.

## What you can do

- **Tower**: pick a penthouse on the building itself, or from the drawing of the crown
- **Inside**: choose a room on the plan or in the list, drag to look, click the floor or use the arrow keys to walk
- **Balcony**: step outside; press it again for the next terrace
- **Street**: stand on Church Street and walk around the crossing
- **Whole area**: circle Lower Manhattan, scroll or pinch to zoom
- **Morning, Sunset, Night**: change the time of day in any view. The sky, the city, the lamps and the light in every room change with it

A click during a flight speeds it up. Links such as `#PH57/kitchen`, `#street`, `#area` and `#tower` open that place directly. Add `/morning` or `/night` for the time of day, for example `#PH57/kitchen/night`.

## What is real and what is imagined

The tower, its height, the ten penthouses and their published sizes, the streets and the 21,198 buildings around it are real. Across the Hudson, the shoreline and the tall towers of the New Jersey waterfront are where they really are, and the smaller blocks behind them are simplified. The trees stand where the aerial photographs show them, or along the kerbs. The ships, the cars and the people on the street are invented. Every floor plan, room and piece of furniture is imagined, and so are the books on the shelves, their titles and their writers. This is a personal concept with no connection to the building, its owners or its agents.

## How it is made

| Folder | What it holds |
| --- | --- |
| `src/plans.js` | the ten homes: outline, rooms, doors, terraces |
| `src/` | the website (three.js and Vite) |
| `build/` | the tools that make the 3D files (Blender 5.3 and Node) |
| `public/homes/` | the finished homes with their baked light, 6 to 11 MB each plus 1.5 to 2.5 MB for each time of day |
| `public/data/` | the city, packed into one file of 3.4 MB, the film curve and the material list |
| `public/tex/`, `public/photo/` | material textures; sky, building fronts, shops, trees and people |
| `art-src/` | the original paintings, rugs and photos |
| `docs/` | the pictures on this page |
| `serve.mjs` | the small web server behind `npm start` |
| `vite.config.js` | settings of the build: every picture and model is asked for with a mark that changes with it, so a browser never mixes the new page with files from an earlier visit |

The pillows, beds, sofa cushions and throws are not drawn by hand. `build/fabric.py` sews them from flat patterns, fills them and lets them settle, the way real ones do. It also hangs the curtains, in the curve that cloth takes when it is pushed together on a track. `build/books.mjs` prints the books: 115 spines for the shelves and eight large ones with their covers for the tables. It also glazes the lamp bases and brushes the metal of the lift doors.

### Walls, showers and glass

Every home has its own walls: polished plaster, cast concrete, clay, painted boards, combed plaster, white brick, rammed earth, linen wallpaper over white panelling, swept plaster or limewash. `build/walls.mjs` draws them, together with the marble, the travertine, the glazed tiles and the wooden boards of the terraces. It starts from scanned plaster, concrete and brick and lays them out so the same patch is not seen again and again. A second, much finer grain is added in `src/home.js`, so a wall still looks like plaster or clay when you stand right in front of it.

Glass is drawn separately in `src/home.js`, in six kinds: windows, balconies, clear showers, ribbed showers, drinking glasses and the water in them. Each kind mirrors the room, takes a little colour and bends what is behind it, so that it can be seen without looking painted.

### Rugs, mirrors and fire

The rugs have a body, a fringe and a pile. `src/pile.js` draws every tuft of wool, so the pattern of a rug is made of tufts, as in a real one.

The bathroom mirrors show the room itself: `src/mirror.js` draws it a second time, as it looks from behind the glass. Floors, stone and lacquer mirror what stands in front of them (`src/screen.js`).

The gas flames in the fireplaces and fire tables are small boxes of glowing gas (`src/fire.js`). They move, and they look right from every side.

### The picture

The colours go through AgX, the same film curve that Blender uses (`build/film.py` writes it, `src/post.js` applies it). The page measures how bright the room is and opens or closes a little, like a camera. Where two things touch, such as a cushion and a seat or a lamp and a table, `src/screen.js` adds the soft shadow between them. Every frame is drawn a little smaller than the screen and shifted by a part of a point. The page remembers what the earlier frames have shown, follows it while the view moves, and puts it together at the full size of the screen (`src/post.js`). So edges, reflections and shadows are smooth, and what is not yet exact shows as fine grain (`src/grain.js`), as on film.

### 60 frames per second

The page is made to run at 60 frames per second or more, even on a laptop without a graphics card. Three things take care of that:

- `src/pace.js` watches how long the graphics chip works on a frame. If it gets too long, the frames are drawn smaller; if there is time left, larger.
- `src/sight.js` follows the view from doorway to doorway and out of the windows. Only the rooms and the part of the city that can be seen are drawn.
- Furniture that is far away is drawn with fewer triangles. `build/pack.mjs` prepares up to three simpler versions of each thing, and the page takes the simplest one that looks the same from where you stand.

On a laptop with an Intel UHD chip, every view stays at 60 or above. The page can never show more than the screen does: if yours is set to 48 or 60 Hz, that is the limit.

### The three times of day

Each home is baked once with every light by itself: lamps, evening sky, morning sky and morning sun. `build/light.py` then mixes them into sunset, morning and night in about a minute, so the mood can be changed without baking again. It also clears up what noise is left in the light, so that white walls and door frames stay clean and sofas and pillows shade softly. The patches of morning sun on the floor are drawn live, which keeps their edges sharp. The look of the sky, haze, windows and street for each time is one short table at the top of `src/sky.js`; where the sun stands is in `src/times.json`.

### Loading

The first view needs about 13 MB. The pictures of the street and the aerial photographs, another 3 MB, follow behind it. Each home takes 10 to 21 MB more when you step inside. Everything is packed, and a file that fails to arrive, or stops coming for 20 seconds, is asked for again up to twice (`src/load.js`). If it still does not come, the page says so and you can try again.

A new home is also new to the graphics chip. Its shaders and pictures are handed over in small steps while you fly there (`Home.prepare` in `src/home.js`), so the flight does not stop for them. While you look at the tower, the page already practises: it hands over the shaders that every home needs. Without this, a first visit stood still for one to several seconds. The city does something similar at the start: its shaders are begun before its files are there, because a new visitor's graphics chip needs longer for them than for anything else.

### Rebuilding the city

`node build/city.mjs <folder>` turns the records of the city (building footprints, street centrelines and shoreline, saved as `near`, `far`, `tall`, `roads` and `boro.json`) into `public/data/city.bin`. It takes a few seconds and unpacks the result again to check it.

The rest of the city is made in the same way: `build/lod2.mjs` takes the real shapes of the nearby buildings out of the city's 3D model, `build/fronts.mjs` prepares the pictures of the building fronts, and `build/aerial.mjs` lays the aerial photographs together, evens out their brightness and lifts their shadows, because the page puts its own sun over them.

Two tools read the aerial photographs. `build/shore.mjs` follows the water's edge and finds out where the ground is built up, which decides where lights burn at night. `build/trees.mjs` finds the trees, 16,842 of them. Run both before `build/city.mjs`, which packs what they found. `build/waves.mjs` draws the waves of the river, and `src/ships.js` lets the ships go round. The lamps, traffic lights, hydrants and bins at the foot of the tower are in `src/street.js`.

### Rebuilding the homes

You only need this to change a floor plan or the furniture. It takes Blender 5.3 and a work folder with the furniture library, which is too large to keep here: download the models from Poly Haven, then run `build/make_lib.py`, `build/materials.mjs` and `build/things.mjs`, in this order (each file starts with how to call it). The furniture sits in one library, the small everyday things in a second one, `more.blend`. After that, one command does the rest:

```
sh build/all.sh <blender program> <work folder>
```

Add an atlas size, a number of light samples and one or more homes to do less, for example `1536 40 PH60`. All ten homes take about four hours on a laptop; `768 6` makes a rough draft of one home in a few minutes. To move something small and loose, such as a glass, or to hang another painting in a home that is already lit, use `build/shapes.py`: it keeps the light and takes seconds. If you add, replace or move something in a home that is already lit, run `build/build_ph.py` with `TOUCH=1`: it lights only what is new and the walls and floors around it, in a few minutes, and gives small panels that came out grainy more light samples. It refuses if more than a fifth of the home has changed; that home then needs a full render. Add `FINER=1` if things only got a finer shape and stand where they stood: then twice as much may change.

## Credits

- Buildings, streets and shoreline: [NYC Open Data](https://opendata.cityofnewyork.us/), the shapes of the buildings nearby from the city's [3-D Building Model](https://catalog.data.gov/dataset/3-d-building-model)
- Aerial photographs of roofs, streets, parks and piers: City of New York ([NYC map tiles](https://maps.nyc.gov/tiles/)) and the U.S. Geological Survey
- Furniture, materials and the scans behind the walls: [Poly Haven](https://polyhaven.com/), CC0
- Paintings, rugs, the three skies, building fronts, shops, street trees and the people on the street (none of them real): made for this project with an image model
- Typeface: Archivo, SIL Open Font License
