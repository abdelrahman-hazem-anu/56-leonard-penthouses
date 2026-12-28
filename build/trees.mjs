/* Where the trees stand. The parks are read from the aerial photograph (olive green, while roofs and streets are grey), the street trees stand along the kerbs, about as many as there are in this part of the city.
   No tree stands in a building or in a roadway.
   usage: node build/trees.mjs <folder with near/roads/boro.json> [picture to check]
   writes build/trees.bin: four 16-bit numbers for each tree: x and y in metres x 15 (x along Leonard Street, y up Church Street), radius of the crown in cm, a number for its shape and colour */
import fs from 'node:fs'
import sharp from 'sharp'
import { local } from './city.mjs'; import { trees as own } from '../src/street.js'

const [data, picture] = process.argv.slice(2), read = (n) => JSON.parse(fs.readFileSync(`${data}/${n}.json`)), R = 2070, N = 2048, M = (2 * R) / N // the photograph shows 2070 m to each side, 2 m for each of its points
const rnd = ((s) => () => (s = (s * 16807) % 2147483647) / 2147483647)(56), px = (v) => ((0.5 + v / 2 / R) * N).toFixed(1), py = (v) => ((0.5 - v / 2 / R) * N).toFixed(1)
const raster = async (shapes) => sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${N}" height="${N}"><rect width="100%" height="100%"/>${shapes}</svg>`), { unlimited: true }).removeAlpha().extractChannel(0).raw().toBuffer()
const homes = await raster(read('near').map(({ the_geom: g }) => g?.coordinates.map((p) => `<path fill="#fff" stroke="#fff" stroke-width="1.6" d="M${p[0].map(([lo, la]) => { const [x, y] = local(lo, la); return px(x) + ' ' + py(y) }).join('L')}Z"/>`).join('') ?? '').join(''))
const land = await raster(read('boro').flatMap((b) => b.the_geom.coordinates).map((p) => p[0].map(([lo, la]) => local(lo, la))).filter((r) => r.some((p) => Math.hypot(...p) < 6000)).map((r) => `<path fill="#fff" d="M${r.map(([x, y]) => px(x) + ' ' + py(y)).join('L')}Z"/>`).join(''))
const lines = read('roads').filter((r) => !/^(W|6|14)$/.test(r.rw_type)).flatMap((r) => r.the_geom.coordinates.map((c) => ({ w: Math.max(18, +r.streetwidth || 30) * 0.3048, high: !['1', '10', '11', '13'].includes(r.rw_type), p: c.map(([lo, la]) => local(lo, la)) }))).filter((l) => l.p.some(([x, y]) => Math.max(Math.abs(x), Math.abs(y)) < R + 100))
const roads = await raster(lines.map((l) => `<path fill="none" stroke="#fff" stroke-width="${((l.w + 0.6) / M).toFixed(1)}" d="M${l.p.map(([x, y]) => px(x) + ' ' + py(y)).join('L')}"/>`).join(''))
const { data: d, info: { channels: c } } = await sharp('public/photo/air2.webp').blur(0.8).raw().toBuffer({ resolveWithObject: true }), k = (x, y) => Math.min(N - 1, Math.max(0, Math.floor((0.5 - y / 2 / R) * N))) * N + Math.min(N - 1, Math.max(0, Math.floor((0.5 + x / 2 / R) * N)))
const grid = new Map(), cell = 5, trees = [], near = (x, y, r) => { const X = Math.floor(x / cell), Y = Math.floor(y / cell); for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) for (const t of grid.get((X + a) * 10000 + Y + b) ?? []) if (Math.hypot(t[0] - x, t[1] - y) < r) return true; return false }
const free = (x, y, wall) => { for (let a = 0; a < 6; a++) if (homes[k(x + wall * Math.cos(a), y + wall * Math.sin(a))] > 90) return false; return true }, put = (x, y, r, kind) => { trees.push([x, y, r, kind]); const q = Math.floor(x / cell) * 10000 + Math.floor(y / cell); (grid.get(q) ?? grid.set(q, []).get(q)).push([x, y]) }
const corner = (x, y) => x > -40 && x < 62 && y > -45 && y < 85 // the corner of the tower has its own trees
for (const [x, y] of own) put(x, y, 3.3, rnd())
// ---- along the streets
let street = 0
for (const l of lines) { if (l.high) continue; let left = 6 + rnd() * 6
  for (let i = 0; i + 1 < l.p.length; i++) { const [a, b] = [l.p[i], l.p[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], leafy = 0.22 + 0.4 * rnd()
    for (; left < L; left += 8.5 + rnd() * 2) for (const s of [-1, 1]) { const o = s * (l.w / 2 + 1.5), x = a[0] + u[0] * left - u[1] * o, y = a[1] + u[1] * left + u[0] * o
      if (rnd() > leafy || Math.max(Math.abs(x), Math.abs(y)) > R - 10 || corner(x, y) || roads[k(x, y)] > 128 || !free(x, y, 1.6) || near(x, y, 6)) continue; put(x, y, 2.5 + rnd() * 1.6, rnd()); street++ }
    left -= L } }
// ---- in parks and yards
for (let i = 0; i < 900000; i++) { const x = (rnd() * 2 - 1) * (R - 10), y = (rnd() * 2 - 1) * (R - 10); if (corner(x, y) || land[k(x, y)] < 128) continue
  const o = k(x, y) * c, r = d[o], g = d[o + 1], b = d[o + 2], leaf = g - b, hot = r - g; if (leaf < 15 || hot > 9 || g - r > 26) continue // yellowish green or olive; brick is redder, water and sports grounds are bluer
  let s = 0, q = 0; for (const [e, f] of [[-6, 0], [6, 0], [0, -6], [0, 6], [-4, 4], [4, -4]]) { const v = d[k(x + e, y + f) * c + 1]; s += v; q += v * v } const rough = Math.sqrt(Math.max(0, q / 6 - (s / 6) ** 2))
  if (rough < 3 && rnd() > 0.02 || roads[k(x, y)] > 128 || !free(x, y, 2.6) || near(x, y, 6 + rnd() * 2.5)) continue; put(x, y, 2.9 + rnd() * 2, rnd()) }
fs.writeFileSync('build/trees.bin', Buffer.from(Int16Array.from(trees.flatMap(([x, y, r, t]) => [Math.round(x * 15), Math.round(y * 15), Math.round(r * 100), Math.floor(t * 32767)])).buffer)); console.log('trees', trees.length, 'of them along streets', street)
if (picture) await sharp('public/photo/air2.webp').composite([{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${N}" height="${N}">${trees.map(([x, y, r]) => `<circle cx="${px(x)}" cy="${py(y)}" r="${(r / M).toFixed(1)}" fill="#2f0" fill-opacity=".75"/>`).join('')}</svg>`) }]).jpeg({ quality: 86 }).toFile(picture)
