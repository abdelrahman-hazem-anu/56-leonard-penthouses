// Prepares every surface used in the penthouses: plank floors cut from veneers, veined stone,
// fabrics, plus the furniture's own maps. Writes public/tex/*.webp and materials.json.
// usage: node build/materials.mjs <polyhaven dir> <lib.blend.json> <work dir>
import fs from 'node:fs'; import path from 'node:path'; import sharp from 'sharp'; import { walls } from './walls.mjs'; import { prints, PRINTED, RUG } from './books.mjs'
const [ph, libJson, work] = process.argv.slice(2), out = 'public/tex'
fs.mkdirSync(out, { recursive: true }); sharp.concurrency(2)
const lin = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
const hex = (h) => [1, 3, 5].map((i) => lin(parseInt(h.slice(i, i + 2), 16) / 255))
const rng = (s) => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
const jobs = []
const avgOf = {} // mean linear colour of each colour map, for light bounce in Blender
async function average(file, id) { const { data } = await sharp(file).resize(32, 32, { fit: 'fill' }).removeAlpha().raw().toBuffer({ resolveWithObject: true }); const a = [0, 0, 0]; for (let i = 0; i < data.length; i++) a[i % 3] += lin(data[i] / 255); avgOf[id] = a.map((v) => v / 1024) }

const CALM = { rosewood_veneer1: 0.72 }, calm = (im, from) => (CALM[from] ? im.modulate({ saturation: CALM[from] }) : im) // this veneer was photographed far too orange

// ---- plain PolyHaven surfaces: [id, source, size, grey?]
const SURF = [['herringbone', 'herringbone_parquet', 1024], ['limestone', 'marble_01', 1024], ['concrete', 'concrete_wall_008', 1024, 0.88], ['slate', 'large_floor_tiles_02', 1024, 0.5], ['linen', 'rough_linen', 512, 1], ['wool', 'poly_wool_herringbone', 512, 1], ['velvet', 'velour_velvet', 512, 1], ['leather', 'brown_leather', 512, 1], ['brick', 'red_brick_03', 1024], ['asphalt', 'concrete_floor_02', 1024, 0.9], ['pavement', 'concrete_pavement', 1024, 0.6],
  ['walnut', 'smoked_walnut_veneer', 1024], ['oak', 'white_oak_veneer', 1024], ['blackoak', 'black_oak_veneer', 1024], ['rosewood', 'rosewood_veneer1', 1024], ['maple', 'white_maple_veneer', 1024], ['greyoak', 'american_walnut_veneer', 1024]]
for (const [id, from, size, grey] of SURF) jobs.push(async () => {
  let c = calm(sharp(`${ph}/textures/${from}/diff.jpg`).resize(size, size), from)
  if (grey) { // keep the weave or grain, drop the hue, centre the brightness so a tint can set the colour
    const { data, info } = await c.removeAlpha().raw().toBuffer({ resolveWithObject: true }); let m = 0
    const L = new Float32Array(size * size); for (let i = 0; i < L.length; i++) { L[i] = 0.3 * data[i * 3] + 0.59 * data[i * 3 + 1] + 0.11 * data[i * 3 + 2]; m += L[i] } m /= L.length
    const target = grey === 1 || grey === 0.9 ? 205 : m
    for (let i = 0; i < L.length; i++) for (let k = 0; k < 3; k++) { const v = data[i * 3 + k] * (1 - grey) + L[i] * grey; data[i * 3 + k] = Math.max(0, Math.min(255, (v - m) * (grey >= 0.9 ? 0.85 : 1) + (grey >= 0.9 ? target : m))) }
    c = sharp(data, { raw: info })
  }
  const buf = await c.webp({ quality: 86 }).toBuffer(); fs.writeFileSync(`${out}/${id}.webp`, buf); await average(buf, id)
  await sharp(`${ph}/textures/${from}/nor.jpg`).resize(size / 2, size / 2).webp({ quality: 88 }).toFile(`${out}/${id}_n.webp`)
})

// ---- plank floors, 4 x 4 m, boards 0.2 m wide with staggered ends
const PLANK = [['plank_walnut', 'smoked_walnut_veneer', false, [0.62, 0.5, 0.42]], ['plank_oak', 'white_oak_veneer', true, [1.16, 1.1, 1.0]], ['plank_black', 'black_oak_veneer', false, [0.36, 0.33, 0.31]], ['plank_maple', 'white_maple_veneer', false, [0.98, 0.93, 0.84]], ['plank_grey', 'american_walnut_veneer', false, [1.1, 1.07, 1.02]], ['plank_rose', 'rosewood_veneer1', true, [0.6, 0.55, 0.55]]]
for (const [id, from, vert, tint] of PLANK) jobs.push(async () => {
  const N = 2048, T = 1024, rows = 20, r = rng(id.length * 977 + id.charCodeAt(6)), px = Buffer.alloc(N * N * 3), nr = Buffer.alloc(N * N * 3, 0)
  let im = calm(sharp(`${ph}/textures/${from}/diff.jpg`), from); if (vert) im = sharp(await im.rotate(90).toBuffer())
  const t = await im.removeAlpha().raw().toBuffer()
  const H = N / rows
  for (let row = 0; row < rows; row++) {
    const cuts = [0]; let x = Math.floor(r() * 700) + 250; while (x < N - 300) { cuts.push(x); x += 620 + Math.floor(r() * 700) } cuts.push(N)
    for (let b = 0; b < cuts.length - 1; b++) {
      const ox = Math.floor(r() * T), oy = Math.floor(r() * T), g = 0.86 + r() * 0.26, w = 0.985 + r() * 0.03
      const y0 = Math.round(row * H), y1 = Math.round((row + 1) * H)
      for (let y = y0; y < y1; y++) for (let X = cuts[b]; X < cuts[b + 1]; X++) {
        const s = (((y - y0 + oy) % T) * T + (((X - cuts[b]) * 0.8 + ox) | 0) % T) * 3, d = (y * N + X) * 3
        const e = Math.min(y - y0, y1 - 1 - y, X - cuts[b], cuts[b + 1] - 1 - X), j = e < 1 ? 0.45 : e < 2 ? 0.82 : 1
        px[d] = Math.min(255, t[s] * g * tint[0] * j * w); px[d + 1] = Math.min(255, t[s + 1] * g * tint[1] * j); px[d + 2] = Math.min(255, (t[s + 2] * g * tint[2] * j) / w)
        const ny = y - y0 < 2 ? 1 : y1 - 1 - y < 2 ? -1 : 0, nx = X - cuts[b] < 2 ? -1 : cuts[b + 1] - 1 - X < 2 ? 1 : 0
        nr[d] = 128 + nx * 34; nr[d + 1] = 128 + ny * 34; nr[d + 2] = 250
      }
    }
  }
  const raw = { raw: { width: N, height: N, channels: 3 } }, buf = await sharp(px, raw).webp({ quality: 84 }).toBuffer()
  fs.writeFileSync(`${out}/${id}.webp`, buf); await average(buf, id); await sharp(nr, raw).resize(1024).webp({ quality: 80 }).toFile(`${out}/${id}_n.webp`)
})

// ---- noise for the ceilings
function noise(seed) { // repeats after 'per' cells, 256 at most
  const r = rng(seed), P = 256, g = Float32Array.from({ length: P * P }, () => r())
  return (x, y, per) => { if (per > P) throw new Error('noise finer than its table'); const xi = Math.floor(x), yi = Math.floor(y), f = x - xi, h = y - yi, u = f * f * (3 - 2 * f), v = h * h * (3 - 2 * h), m = (a) => ((a % per) + per) % per, q = (a, b) => g[m(b) * P + m(a)]
    return (q(xi, yi) * (1 - u) + q(xi + 1, yi) * u) * (1 - v) + (q(xi, yi + 1) * (1 - u) + q(xi + 1, yi + 1) * u) * v }
}
const fbm = (n, x, y, per, o) => { let s = 0, a = 0.5, t = 0; for (let i = 0; i < o; i++) { s += a * n(x + i * 17, y + i * 31, per); t += a; x *= 2; y *= 2; per *= 2; a *= 0.5 } return s / t }

// ---- ceilings: slats with open joints, grooved boards, hand-worked plaster and concrete that kept the grain of its formwork
const NOR = (h, N, k, extra) => { const o = Buffer.alloc(N * N * 3); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x, q = extra?.(i), gx = (h[y * N + ((x + 1) % N)] - h[y * N + ((x + N - 1) % N)]) * k - (q?.[0] ?? 0), gy = (h[((y + 1) % N) * N + x] - h[((y + N - 1) % N) * N + x]) * k + (q?.[1] ?? 0), l = Math.hypot(gx, gy, 1); o[i * 3] = 127.5 - (gx / l) * 127; o[i * 3 + 1] = 127.5 + (gy / l) * 127; o[i * 3 + 2] = 127.5 + 127 / l } return o }
const WOOD = { walnut: ['smoked_walnut_veneer', false, [0.6, 0.48, 0.4]], oak: ['white_oak_veneer', true, [1.12, 1.05, 0.95]], black: ['black_oak_veneer', false, [0.76, 0.7, 0.64]], maple: ['white_maple_veneer', false, [1, 0.95, 0.86]], rose: ['rosewood_veneer1', true, [0.98, 1.02, 1.1]], grey: ['american_walnut_veneer', false, [0.98, 0.96, 0.93]] }
// [id, wood, open joint in pixels of 64, do the ends meet at random, size of the picture]
const LINED = [['ceil_slat_rose', 'rose', 20, 0], ['ceil_slat_black', 'black', 20, 0], ['ceil_slat_maple', 'maple', 18, 0], ['ceil_board_walnut', 'walnut', 5, 1], ['ceil_board_oak', 'oak', 5, 1], ['wall_slat_walnut', 'walnut', 18, 0, 1024], ['wall_slat_oak', 'oak', 18, 0, 1024], ['wall_slat_grey', 'grey', 18, 0, 1024]]
for (const [id, wood, gap, ends, N = 2048] of LINED) jobs.push(async () => {
  const P = 64, T = 1024, [from, vert, tint] = WOOD[wood], r = rng(id.length * 311 + id.charCodeAt(6) * 7 + id.charCodeAt(11)), read = async (n) => { let im = sharp(`${ph}/textures/${from}/${n}.jpg`).resize(T, T); if (n === 'diff') im = calm(im, from); if (vert) im = sharp(await im.rotate(90).toBuffer()); return im.removeAlpha().raw().toBuffer() }, [t, g] = await Promise.all([read('diff'), read('nor')])
  const px = Buffer.alloc(N * N * 3), h = new Float32Array(N * N), gx = new Float32Array(N * N), gy = new Float32Array(N * N), step = ends ? 1.35 : 0.7
  for (let row = 0; row < N / P; row++) {
    const cuts = [0]; if (ends) { let x = 200 + Math.floor(r() * 900); while (x < N - 260) { cuts.push(x); x += 760 + Math.floor(r() * 700) } } cuts.push(N)
    for (let b = 0; b + 1 < cuts.length; b++) {
      const ox = Math.floor(r() * T), oy = Math.floor(r() * T), tone = (ends ? 0.8 : 0.84) + r() * (ends ? 0.42 : 0.34), warm = 0.98 + r() * 0.04, lift = ends ? (r() - 0.5) * 0.5 : 0
      for (let j = 0; j < P; j++) for (let X = cuts[b]; X < cuts[b + 1]; X++) {
        const i = (row * P + j) * N + X, w = P - gap, e = Math.min(j + 0.5, w - 0.5 - j), end = ends ? Math.min(X - cuts[b], cuts[b + 1] - 1 - X) : 99, q = Math.min(e, end * 1.4), s = ((Math.floor(j * step + oy) % T) * T + (Math.floor((X - cuts[b]) * step + ox) % T)) * 3
        const round = ends ? Math.min(1, Math.max(0, (q + 1.5) / 4)) : Math.min(1, Math.max(0, (e + 0.5) / 4)), open = j >= w, deep = open && !ends ? 0.05 + 0.10 * Math.min(1, Math.min(j - w, P - 1 - j) < 2 ? 1 : 0) : 1, k = (open ? (ends ? 0.26 : deep) : tone * (0.62 + 0.38 * round))
        px[i * 3] = Math.min(255, t[s] * tint[0] * k * warm); px[i * 3 + 1] = Math.min(255, t[s + 1] * tint[1] * k); px[i * 3 + 2] = Math.min(255, (t[s + 2] * tint[2] * k) / warm)
        h[i] = open ? 0 : (ends ? 2.2 : 5) * Math.sin(round * Math.PI / 2) + lift; if (!open) { const a = (g[s] / 127.5 - 1) * 0.8, c = (g[s + 1] / 127.5 - 1) * 0.8; gx[i] = vert ? c : a; gy[i] = vert ? -a : c } // a picture turned a quarter also turns its slopes
      }
    }
  }
  const raw = { raw: { width: N, height: N, channels: 3 } }, buf = await sharp(px, raw).webp({ quality: 84 }).toBuffer(); fs.writeFileSync(`${out}/${id}.webp`, buf); await average(buf, id); await sharp(NOR(h, N, 0.32, (i) => [gx[i], gy[i]]), raw).resize(1024).webp({ quality: 86 }).toFile(`${out}/${id}_n.webp`)
})
jobs.push(async () => { // plaster laid on by hand: every sweep of the trowel leaves a flat, slightly tilted field and a soft ridge where it stopped
  const N = 1536, r = rng(8181), n = noise(77), h = new Float32Array(N * N), tone = new Float32Array(N * N), px = Buffer.alloc(N * N * 3)
  for (let k = 0; k < 760; k++) {
    const cx = r() * N, cy = r() * N, a = r() * Math.PI * 2, L = 105 + r() * 160, B = 40 + r() * 52, bend = (r() - 0.5) * 0.0042, c = Math.cos(a), s = Math.sin(a), tx = (r() - 0.5) * 0.036, ty = (r() - 0.5) * 0.10, base = (r() - 0.5) * 1.5, dark = (r() - 0.5) * 0.10, R = Math.ceil(L * 1.15), z = h[((cy | 0) % N) * N + ((cx | 0) % N)] * 0.6
    for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) {
      const u = i * c + j * s, v = -i * s + j * c + bend * u * u; if (Math.abs(u) > L || Math.abs(v) > B) continue
      const eu = 1 - Math.abs(u) / L, ev = 1 - Math.abs(v) / B, m = Math.min(1, Math.min(eu * 4, ev * 2.6)), w = m * m * (3 - 2 * m) * 0.86, at = ((((cy | 0) + j) % N + N) % N) * N + ((((cx | 0) + i) % N + N) % N), ridge = 1.7 * Math.exp(-(((1 - ev) - 0.80) ** 2) / 0.026) * (v > 0 ? 1 : 0.3) + 1.0 * Math.exp(-(((u / L) - 0.86) ** 2) / 0.012)
      h[at] = h[at] * (1 - w) + (z + base + tx * u + ty * v) * w + ridge * Math.min(1, ev * 4) * Math.min(1, eu * 6); tone[at] = tone[at] * (1 - w) + (dark + ridge * 0.012) * w
    }
  }
  const fine = new Float32Array(N * N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x, u = x / N, v = y / N, cloud = fbm(n, u * 5, v * 5, 5, 4) - 0.5, grit = fbm(n, u * 128, v * 128, 128, 2) - 0.5; fine[i] = h[i] + grit * 0.9 + (n(u * 48, v * 48, 48) - 0.5) * 0.8; const q = 231 * (1 + tone[i] * 0.9 + cloud * 0.16 + grit * 0.045); px[i * 3] = Math.min(255, q); px[i * 3 + 1] = Math.min(255, q * (0.994 - cloud * 0.02)); px[i * 3 + 2] = Math.min(255, q * (0.985 - cloud * 0.05)) }
  const raw = { raw: { width: N, height: N, channels: 3 } }, buf = await sharp(px, raw).webp({ quality: 88 }).toBuffer(); fs.writeFileSync(`${out}/ceil_trowel.webp`, buf); await average(buf, 'ceil_trowel'); await sharp(NOR(fine, N, 0.22), raw).resize(1024).webp({ quality: 88 }).toFile(`${out}/ceil_trowel_n.webp`)
})
jobs.push(async () => { // concrete poured against rough boards: grain, a step from board to board, thin fins in the joints and the holes of the ties
  const N = 2048, P = 128, T = 1024, r = rng(5959), t = await sharp(`${ph}/textures/concrete_wall_008/diff.jpg`).resize(N, N).greyscale().raw().toBuffer(), v = await sharp(await sharp(`${ph}/textures/white_oak_veneer/diff.jpg`).resize(T, T).rotate(90).toBuffer()).greyscale().raw().toBuffer(), h = new Float32Array(N * N), px = Buffer.alloc(N * N * 3); let mt = 0, mv = 0; for (const q of t) mt += q; mt /= t.length; for (const q of v) mv += q; mv /= v.length
  for (let row = 0; row < N / P; row++) {
    const cut = 300 + Math.floor(r() * 1400), parts = [[0, cut], [cut, N]].map(([a, b]) => ({ a, b, up: (r() - 0.5) * 5, tone: 0.86 + r() * 0.26, ox: Math.floor(r() * T), oy: Math.floor(r() * T) }))
    for (let j = 0; j < P; j++) for (let x = 0; x < N; x++) { const p = parts[x < cut ? 0 : 1], y = row * P + j, i = y * N + x, g = (v[((j * 3 + p.oy) % T) * T + (((x * 1.1) | 0) + p.ox) % T] - mv) / 40, e = Math.min(j, P - 1 - j), en = Math.min(Math.abs(x - cut), 60), fin = Math.exp(-(Math.min(e, en) ** 2) / 3.2); h[i] = p.up + g * 1.5 + fin * 3.6; const q = 150 * p.tone * (1 + ((t[((y + p.oy * 2) % N) * N + ((x + p.ox * 2) % N)] - mt) / 255) * 1.5 + g * 0.075 - fin * 0.16); px[i * 3] = Math.max(0, Math.min(255, q)); px[i * 3 + 1] = Math.max(0, Math.min(255, q * 0.99)); px[i * 3 + 2] = Math.max(0, Math.min(255, q * 0.965)) }
  }
  for (const [cx, cy] of [[512, 576], [1536, 576], [512, 1600], [1536, 1600]]) for (let j = -16; j <= 16; j++) for (let i = -16; i <= 16; i++) { const d = Math.hypot(i, j), q = (cy + j) * N + cx + i; if (d > 16) continue; const k = Math.max(0, Math.min(1, (12.5 - d) / 2.5)); h[q] -= 14 * k; for (let c = 0; c < 3; c++) px[q * 3 + c] *= 1 - 0.62 * k }
  const raw = { raw: { width: N, height: N, channels: 3 } }, buf = await sharp(px, raw).webp({ quality: 84 }).toBuffer(); fs.writeFileSync(`${out}/ceil_form.webp`, buf); await average(buf, 'ceil_form'); await sharp(NOR(h, N, 0.16), raw).resize(1024).webp({ quality: 86 }).toFile(`${out}/ceil_form_n.webp`)
})

// ---- walls, stone and tiles
walls({ ph, out, jobs, average, rng })

// ---- books and brushed metal
prints({ out, jobs, average })

// ---- floor grille: slots across a bronze bar
jobs.push(async () => { const N = 256, px = Buffer.alloc(N * N * 3); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const f = (x % 16) / 16, s = f < 0.55 ? 0.02 + 0.05 * f : 0.75 + 0.5 * Math.sin((f - 0.55) * 7), e = y < 14 || y > N - 15 ? 1 : 0, v = e ? 1 : s, d = (y * N + x) * 3; px[d] = 92 * v; px[d + 1] = 84 * v; px[d + 2] = 74 * v } const buf = await sharp(px, { raw: { width: N, height: N, channels: 3 } }).webp({ quality: 90 }).toBuffer(); fs.writeFileSync(`${out}/grille.webp`, buf); await average(buf, 'grille') })

// ---- paintings and rugs (made for this project with an image model)
const ART = fs.readdirSync('art-src').filter((f) => /^(art|rug)_\d\d\.png$/.test(f)).map((f) => f.slice(0, -4))
for (const id of ART) jobs.push(async () => { const im = id[0] === 'r' ? RUG(id) : sharp(`art-src/${id}.png`).resize(1024, 1024, { fit: 'inside' }).removeAlpha(), buf = await im.webp({ quality: 84 }).toBuffer(); fs.writeFileSync(`${out}/${id}.webp`, buf); await average(buf, id) })

// ---- maps that ship with the furniture
const lib = JSON.parse(fs.readFileSync(libJson)), M = {}
for (const id of ART) M[id] = { map: id, s: 1, rough: id[0] === 'a' ? 0.7 : 0.97, metal: 0, own: 1 }
for (const id in lib) {
  const g = JSON.parse(fs.readFileSync(`${ph}/models/${id}/${id}.gltf`))
  for (const name of lib[id].mats) {
    const base = name.replace(/\.\d+$/, ''), m = g.materials.find((q) => q.name === base); if (!m) { console.log('?', id, name); continue }
    const p = m.pbrMetallicRoughness ?? {}, uri = (t) => t && decodeURIComponent(g.images[g.textures[t.index].source].uri), key = `ph_${base.replace(/\W/g, "_")}`
    const e = (M[key] = { rough: p.roughnessFactor ?? 1, metal: p.metallicFactor ?? 1, from: name })
    if (/glass|clearwater|wine_/i.test(base) && !/ftero|intertwine/.test(base)) { Object.assign(e, { color: /orange/.test(base) ? [0.25, 0.09, 0.02] : /green|red/.test(base) ? [0.03, 0.06, 0.02] : [0.5, 0.5, 0.5], rough: 0.06, metal: 0 }); continue }
    const c = uri(p.baseColorTexture), nn = uri(m.normalTexture), rm = uri(p.metallicRoughnessTexture), dir = `${ph}/models/${id}/`, cut = m.alphaMode === 'MASK', sz = /leaves|calathea|sofa|chair/i.test(base) ? 1024 : 512
    if (c) { e.map = key; if (cut) e.cut = 1; jobs.push(async () => { const s = sharp(dir + c).resize(sz, sz); const buf = await (cut ? s : s.removeAlpha()).webp({ quality: 84, alphaQuality: 80 }).toBuffer(); fs.writeFileSync(`${out}/${key}.webp`, buf); await average(buf, key); if (cut) { const { data } = await sharp(buf).resize(64, 64).ensureAlpha().raw().toBuffer({ resolveWithObject: true }); const a = [0, 0, 0]; let w = 0; for (let i = 0; i < data.length; i += 4) { const al = data[i + 3] / 255; w += al; for (let k = 0; k < 3; k++) a[k] += lin(data[i + k] / 255) * al } avgOf[key] = a.map((q) => q / (w || 1)) } }) } else e.color = (p.baseColorFactor ?? [0.8, 0.8, 0.8]).slice(0, 3)
    if (nn) { e.nmap = key + '_n'; jobs.push(() => sharp(dir + nn).resize(512, 512).webp({ quality: 86 }).toFile(`${out}/${key}_n.webp`)) }
    if (rm) { e.orm = key + '_r'; jobs.push(() => sharp(dir + rm).resize(512, 512).webp({ quality: 80 }).toFile(`${out}/${key}_r.webp`)) }
  }
}

// ---- named finishes: s = metres per texture repeat
const F = (map, s, tint, rough, more = {}) => ({ map, nmap: more.flat ? undefined : map + '_n', s, tint: typeof tint === 'string' ? hex(tint) : tint ?? [1, 1, 1], rough, metal: 0, ...more })
const P = (h, rough, more = {}) => ({ color: hex(h), rough, metal: 0, ...more })
Object.assign(M, {
  f_walnut: F('plank_walnut', 4, null, 0.34), f_oak: F('plank_oak', 4, null, 0.42), f_black: F('plank_black', 4, null, 0.3), f_maple: F('plank_maple', 4, null, 0.4), f_grey: F('plank_grey', 4, null, 0.42), f_rose: F('plank_rose', 4, null, 0.3),
  f_herring: F('herringbone', 2.4, [0.95, 0.9, 0.84], 0.36), f_limestone: F('limestone', 3, [1.12, 1.14, 1.2], 0.35), f_concrete: F('concrete', 4, '#c9c6c0', 0.4), f_slate: F('slate', 3, null, 0.4),
  s_white: F('marble_white', 3.2, null, 0.14, { flat: 1 }), s_black: F('marble_black', 3.2, null, 0.12, { flat: 1 }), s_green: F('marble_green', 3.2, null, 0.14, { flat: 1 }), s_travertine: F('travertine', 3, null, 0.42),
  s_white_slab: F('marble_white_slab', 3.2, null, 0.16), s_black_slab: F('marble_black_slab', 3.2, null, 0.14), s_green_slab: F('marble_green_slab', 3.2, null, 0.15), s_travertine_slab: F('travertine_slab', 3, null, 0.45),
  w_walnut: F('walnut', 1.4, [0.5, 0.4, 0.34], 0.42), w_oak: F('oak', 1.4, [1.15, 1.08, 0.98], 0.5), w_black: F('blackoak', 1.4, [0.3, 0.28, 0.27], 0.42), w_rosewood: F('rosewood', 1.4, [0.72, 0.62, 0.6], 0.34), w_maple: F('maple', 1.4, [0.95, 0.9, 0.82], 0.48), w_grey: F('greyoak', 1.4, null, 0.5),
  concrete: F('concrete', 3.2, '#d8d5ce', 0.72),
  wall_venetian: F('wall_venetian', 4, null, 0.4), wall_form: F('wall_form', 4.4, null, 0.66), wall_clay: { ...F('wall_clay', 5.2, null, 0.9), rep: 1.3 }, wall_board: F('wall_board', 4.6, null, 0.5), wall_comb: F('wall_comb', 5.2, null, 0.82), wall_brick: F('wall_brick', 2, null, 0.6), wall_earth: F('wall_earth', 4, null, 0.95), wall_linen: F('wall_linen', 2.2, null, 0.88), wall_sweep: F('wall_sweep', 4, null, 0.86), wall_lime: F('wall_lime', 4, null, 0.92),
  wall_slat_walnut: F('wall_slat_walnut', 0.96, null, 0.56), wall_slat_oak: F('wall_slat_oak', 0.96, null, 0.58), wall_slat_grey: F('wall_slat_grey', 0.96, null, 0.58), wall_slat_black: F('ceil_slat_black', 1.92, null, 0.56), wall_slat_rose: F('ceil_slat_rose', 1.92, null, 0.56), wall_slat_maple: F('ceil_slat_maple', 1.92, null, 0.58),
  tile_white: F('tile', 1.2, '#f4f1ea', 0.13), tile_green: F('tile', 1.2, '#2f6a50', 0.12), tile_sea: F('tile', 1.2, '#9fc4c6', 0.13), tile_clay: F('tile', 1.2, '#c98468', 0.14), tile_sand: F('tile', 1.2, '#d9b985', 0.14), tile_ink: F('tile', 1.2, '#2f4d74', 0.12), tile_grey: F('tile', 1.2, '#8f8d88', 0.14), tile_oat: F('tile', 1.2, '#dccbaa', 0.14), tile_rust: F('tile', 1.2, '#b0603c', 0.13), tile_fog: F('tile', 1.2, '#aebfca', 0.13),
  c_plaster: F('ceil_trowel', 3.4, '#fbf7ee', 0.86), c_plaster_blue: F('ceil_trowel', 3.4, '#cfd8e0', 0.86), c_form: F('ceil_form', 3.6, [1.05, 1.04, 1.02], 0.7),
  c_slat_rose: F('ceil_slat_rose', 1.92, null, 0.42), c_slat_black: F('ceil_slat_black', 1.92, null, 0.42), c_slat_maple: F('ceil_slat_maple', 1.92, null, 0.5), c_board_walnut: F('ceil_board_walnut', 4, null, 0.45), c_board_oak: F('ceil_board_oak', 4, null, 0.5),
  boucle: F('wool', 0.5, '#efe8dc', 0.96), wool_grey: F('wool', 0.6, '#a5a39e', 0.96), wool_char: F('wool', 0.6, '#4a4a4c', 0.96), linen: F('linen', 0.6, '#ede6da', 0.95), linen_sand: F('linen', 0.6, '#cdb999', 0.95), linen_blue: F('linen', 0.6, '#5d7f99', 0.95), linen_rust: F('linen', 0.6, '#a5533a', 0.95),
  velvet_ink: F('velvet', 0.8, '#1f3a63', 0.8), velvet_green: F('velvet', 0.8, '#20463a', 0.8), velvet_red: F('velvet', 0.8, '#74262a', 0.8), velvet_ochre: F('velvet', 0.8, '#b28a48', 0.8), leather_tan: F('leather', 0.9, '#a06a42', 0.42), leather_dark: F('leather', 0.9, '#3f2c22', 0.4), leather_black: F('leather', 0.9, '#1f1e1d', 0.38),
  curtain: F('linen', 0.8, '#f6f1e8', 0.98, { two: 1, thin: 0.35 }), bedlinen: F('linen', 1.2, '#f7f4ee', 0.95), deck: F('deck', 2.4, null, 0.62, { rep: 0.5 }), slab: F('concrete', 4, '#cbc8c1', 0.8), paver: F('pavement', 2.4, '#d3d0ca', 0.75), soil: P('#2a1f17', 1),
  grille: F('grille', 0.12, null, 0.38, { flat: 1, metal: 0.5 }), paper: P('#e8dfcc', 0.92), wax: P('#f2e8d2', 0.55), lava: P('#332c28', 0.95), stoneware: P('#a99a85', 0.5), clay_dark: P('#2b2724', 0.42), clay_red: P('#7a4632', 0.6), amber: P('#4a2208', 0.08), bottle_green: P('#10180c', 0.05), bottle_olive: P('#2b2f10', 0.05), foil_wine: P('#4b1216', 0.36, { metal: 0.55 }), foil_dark: P('#1d1c1c', 0.34, { metal: 0.55 }), foil_gold: P('#c79a4b', 0.3, { metal: 1 }), drink_red: P('#4a0710', 0.04), drink_whisky: P('#a4530f', 0.04), glass_edge: P('#9fd6c4', 0.12), lemon: P('#d9a516', 0.45), apple: P('#7d9a35', 0.35), leaf_sage: P('#73826c', 0.7, { two: 1 }), leaf_olive: P('#4f5a33', 0.65, { two: 1 }), twig: P('#4b3a2b', 0.85),
  white: P('#f3f1ec', 0.5), ceiling: P('#f4f1ea', 0.95), lacquer_white: P('#ecebe7', 0.22), lacquer_black: P('#141416', 0.16), lacquer_ink: P('#1d2f4a', 0.2), lacquer_green: P('#21392f', 0.2), lacquer_red: P('#5a1d1c', 0.2), porcelain: P('#f7f7f5', 0.1),
  frame: P('#26231f', 0.4, { metal: 0.6 }), brass: P('#c9ac78', 0.26, { metal: 1 }), steel: P('#c4c6c8', 0.25, { metal: 1 }), blacksteel: P('#1c1c1e', 0.42, { metal: 0.7 }), mirror: P('#e8ecec', 0.02, { metal: 1 }), glassware: P('#dfe8e6', 0.05, { metal: 0 }), screen: P('#0b0e14', 0.12),
  glow_flame: { color: [1, 0.62, 0.24], emit: 16, rough: 1, metal: 0 }, glow_warm: { color: [1, 0.78, 0.53], emit: 9, rough: 1, metal: 0 }, glow_shade: { color: [1, 0.8, 0.58], emit: 2.6, rough: 1, metal: 0 }, glow_linen: { color: [1, 0.8, 0.58], emit: 2.6, rough: 1, metal: 0 }, glow_bulb: { color: [1, 0.82, 0.6], emit: 14, rough: 1, metal: 0 }, glow_fire: { color: [1, 0.36, 0.07], emit: 7, rough: 1, metal: 0 }, glow_cove: { color: [1, 0.8, 0.57], emit: 4, rough: 1, metal: 0 },
  ...PRINTED, leaf: P('#2f4a2a', 0.6, { two: 1 }),
})
for (const [id, thin] of [['linen', 0.3], ['linen_sand', 0.3], ['linen_rust', 0.25], ['wool_grey', 0.12], ['velvet_green', 0.04]]) M['curtain_' + id] = { ...M[id], thin } // the same cloth hung at a window: how much light it lets through
let i = 0; const errs = []
await Promise.all(Array.from({ length: 6 }, async () => { while (i < jobs.length) { const j = jobs[i++]; try { await j() } catch (e) { errs.push(e.message) } } }))
for (const k in M) { const m = M[k], t = m.tint ?? [1, 1, 1], a = m.map ? avgOf[m.map] : m.color; m.avg = a.map((v, q) => +Math.min(0.9, v * t[q]).toFixed(4)); if (m.nmap === undefined) delete m.nmap; for (const q of ['tint', 'color']) if (m[q]) m[q] = m[q].map((v) => +v.toFixed(4)) }
fs.writeFileSync(`${work}/materials.json`, JSON.stringify(M)); const pub = JSON.parse(JSON.stringify(M)); for (const k in pub) { delete pub[k].from; pub[k].far = pub[k].avg; delete pub[k].avg } fs.writeFileSync('public/data/materials.json', JSON.stringify(pub))
const files = fs.readdirSync(out); console.log('materials', Object.keys(M).length, 'files', files.length, 'MB', (files.reduce((a, f) => a + fs.statSync(path.join(out, f)).size, 0) / 1e6).toFixed(1), 'errors', errs)
