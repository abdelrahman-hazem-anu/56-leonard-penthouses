# 56 Leonard: ten penthouses you can walk through

A 3D website of the ten crown penthouses of 56 Leonard Street, Tribeca, New York (floors 52 to 60). The drawn floor plan sits at the bottom. Click a room and you are taken there.

**Walk through it in your browser: https://abdelrahman-hazem-anu.github.io/56-leonard-penthouses/** (free, nothing to install; the first view loads about 10 MB)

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

The tower, its height, the ten penthouses and their published sizes, the streets and the 21,198 buildings around it are real. Across the Hudson, the tall towers of the New Jersey waterfront stand where they are and the smaller blocks behind them are simplified. Every floor plan, room and piece of furniture is imagined, and so are the books on the shelves, their titles and their writers. This is a personal concept with no connection to the building, its owners or its agents.

## How it is made

| Folder | What it holds |
| --- | --- |
| `src/plans.js` | the ten homes: outline, rooms, doors, terraces |
| `src/` | the website (three.js and Vite) |
| `build/` | the tools that make the 3D files (Blender 5.3 and Node) |
| `public/homes/` | the finished homes with their baked light, about 5 MB each plus 1 to 2 MB for each time of day |
| `public/data/` | the city, packed into one file of 2.3 MB, and the material list |
| `public/tex/`, `public/photo/` | material textures; sky, building fronts, shops and trees |
| `art-src/` | the original paintings, rugs and photos |
| `docs/` | the pictures on this page |
| `serve.mjs` | the small web server behind `npm start` |

The pillows, beds, sofa cushions and throws are not drawn by hand. `build/fabric.py` sews them from flat patterns, fills them and lets them settle, the way real ones do. It also hangs the curtains, in the curve that cloth takes when it is pushed together on a track. `build/books.mjs` prints the books: 115 spines for the shelves and eight large ones with their covers for the tables. It also glazes the lamp bases and brushes the metal of the lift doors.

### Walls, showers and glass

Every home has its own walls: polished plaster, cast concrete, clay, painted boards, combed plaster, white brick, rammed earth, linen wallpaper over white panelling, swept plaster or limewash. `build/walls.mjs` draws them, together with the marble, the travertine, the glazed tiles and the wooden boards of the terraces. It starts from scanned plaster, concrete and brick and lays them out so the same patch is not seen again and again. A second, much finer grain is added in `src/home.js`, so a wall still looks like plaster or clay when you stand right in front of it.

Glass is drawn separately in `src/home.js`, in six kinds: windows, balconies, clear showers, ribbed showers, drinking glasses and the water in them. Each kind mirrors the room, takes a little colour and bends what is behind it, so that it can be seen without looking painted.

### The three times of day

Each home is baked once with every light by itself: lamps, evening sky, morning sky and morning sun. `build/light.py` then mixes them into sunset, morning and night in a few seconds, so the mood can be changed without baking again. It also clears up what noise is left in the light, so that white walls and door frames stay clean and sofas and pillows shade softly. The patches of morning sun on the floor are drawn live, which keeps their edges sharp. The look of the sky, haze, windows and street for each time is one short table at the top of `src/sky.js`; where the sun stands is in `src/times.json`.

### Loading

The first visit fetches about 10 MB, each home another 10 to 14 MB when you step inside. Everything is packed, and a file that fails to arrive, or stops coming for 20 seconds, is asked for again up to twice (`src/load.js`). If it still does not come, the page says so and you can try again.

A new home is also new to the graphics chip. Its shaders and pictures are handed over in small steps while you fly there (`Home.prepare` in `src/home.js`), so the flight does not stop for them. Without this, a first visit stood still for one to several seconds.

### Rebuilding the city

`node build/city.mjs <folder>` turns the records of the city (building footprints, street centrelines and shoreline, saved as `near`, `far`, `tall`, `roads` and `boro.json`) into `public/data/city.bin`. It takes a few seconds and unpacks the result again to check it.

### Rebuilding the homes

You only need this to change a floor plan or the furniture. It takes Blender 5.3 and a work folder with the furniture library, which is too large to keep here: download the models from Poly Haven, then run `build/make_lib.py` and `build/materials.mjs` (each file starts with how to call it). After that, one command does the rest:

```
sh build/all.sh <blender program> <work folder>
```

Add an atlas size, a number of light samples and one or more homes to do less, for example `1536 40 PH60`. All ten homes take about four hours on a laptop; `768 6` makes a rough draft of one home in a few minutes. To move something small and loose, such as a glass, or to hang another painting in a home that is already lit, use `build/shapes.py`: it keeps the light and takes seconds. If you add, replace or move something in a home that is already lit, run `build/build_ph.py` with `TOUCH=1`: it lights only what is new and the walls and floors around it, in a few minutes, and gives small panels that came out grainy more light samples. It refuses if more than a fifth of the home has changed; that home then needs a full render.

## Credits

- Buildings, streets and shoreline: [NYC Open Data](https://opendata.cityofnewyork.us/)
- Furniture, materials and the scans behind the walls: [Poly Haven](https://polyhaven.com/), CC0
- Paintings, rugs, the three skies, building fronts, shops and street trees: made for this project with an image model
- Typeface: Archivo, SIL Open Font License
