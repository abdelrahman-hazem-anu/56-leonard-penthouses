// Turns NYC Open Data (building footprints, street centrelines, borough outlines)
// into one compact binary mesh around 56 Leonard Street.
// usage: node build/city.mjs <folder with near/far/tall/roads/boro.json> [out dir]
import fs from 'node:fs'
import zlib from 'node:zlib'
import { ShapeUtils, Vector2 } from 'three'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { unpack } from '../src/unpack.js'
import { box } from './box.mjs'

const src = process.argv[2], out = process.argv[3] ?? 'public/data'
const read = (n) => JSON.parse(fs.readFileSync(`${src}/${n}.json`))
const LAT = 40.71776, LON = -74.00628
const kx = 111320 * Math.cos((LAT * Math.PI) / 180), ky = 110950
const C = 0.858, S = 0.513 // Tribeca street grid is turned about 31 degrees from north
// local metres: X runs along Leonard St towards Broadway, Y runs up Church St, tower at 0,0
export const local = (lon, lat) => {
  const x = (lon - LON) * kx, y = (lat - LAT) * ky
  return [x * C - y * S - 9, x * S + y * C + 11]
}
const rnd = (seed) => { let t = (seed * 1831565813) | 0; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }

const area = (r) => { let a = 0; for (let i = 0; i < r.length; i++) { const p = r[i], q = r[(i + 1) % r.length]; a += p[0] * q[1] - q[0] * p[1] } return a / 2 }
const centroid = (r) => r.reduce((a, p) => [a[0] + p[0] / r.length, a[1] + p[1] / r.length], [0, 0])
function simplify(r, tol) {
  const dp = (a) => {
    if (a.length < 3) return a
    const [p, q] = [a[0], a[a.length - 1]], dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1e-9
    let m = 0, k = 0
    for (let i = 1; i < a.length - 1; i++) { const d = L < 1e-6 ? Math.hypot(a[i][0] - p[0], a[i][1] - p[1]) : Math.abs((a[i][0] - p[0]) * dy - (a[i][1] - p[1]) * dx) / L; if (d > m) { m = d; k = i } }
    return m > tol ? [...dp(a.slice(0, k + 1)).slice(0, -1), ...dp(a.slice(k))] : [p, q]
  }
  // split the ring at its two farthest points so the seam is stable
  let k = 0, m = 0
  for (let i = 1; i < r.length; i++) { const d = Math.hypot(r[i][0] - r[0][0], r[i][1] - r[0][1]); if (d > m) { m = d; k = i } }
  const a = dp(r.slice(0, k + 1)), b = dp([...r.slice(k), r[0]])
  return [...a.slice(0, -1), ...b.slice(0, -1)]
}
const scaleRing = (r, s, c = centroid(r)) => r.map((p) => [c[0] + (p[0] - c[0]) * s, c[1] + (p[1] - c[1]) * s])
const outset = (r, d) => {
  const ccw = area(r) > 0 ? 1 : -1, n = r.length
  return r.map((p, i) => {
    const a = r[(i + n - 1) % n], b = r[(i + 1) % n]
    const e1 = [p[0] - a[0], p[1] - a[1]], e2 = [b[0] - p[0], b[1] - p[1]], l1 = Math.hypot(...e1) || 1, l2 = Math.hypot(...e2) || 1
    const n1 = [e1[1] / l1 * ccw, -e1[0] / l1 * ccw], n2 = [e2[1] / l2 * ccw, -e2[0] / l2 * ccw]
    const m = [n1[0] + n2[0], n1[1] + n2[1]], k = Math.max(0.35, (m[0] * m[0] + m[1] * m[1]) / 2)
    return [p[0] + (m[0] * d) / k, p[1] + (m[1] * d) / k]
  })
}

class Layer {
  constructor(scale) { this.scale = scale; this.chunks = new Map() }
  chunk(k) { if (!this.chunks.has(k)) this.chunks.set(k, { p: [], u: [], i: [], n: 0 }); return this.chunks.get(k) }
  v(c, x, y, z, u, h, tag) { const s = this.scale; c.p.push(Math.round(x / s), Math.round(z / s), Math.round(-y / s), tag - 32768); c.u.push(u, h); return c.n++ }
  walls(c, r, z0, z1, style, seed, bay, top) {
    const ccw = area(r) > 0, n = r.length, tag = (style << 8) | seed
    const h = Math.min(65535, Math.max(1, Math.round((top ?? z1) * 10)))
    for (let i = 0; i < n; i++) {
      let a = r[i], b = r[(i + 1) % n]; if (!ccw) [a, b] = [b, a]
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.15) continue
      const cols = Math.max(1, Math.round(L / bay)) * 64
      const k = [this.v(c, a[0], a[1], z0, 0, h, tag), this.v(c, b[0], b[1], z0, cols, h, tag), this.v(c, b[0], b[1], z1, cols, h, tag), this.v(c, a[0], a[1], z1, 0, h, tag)]
      c.i.push(k[0], k[1], k[2], k[0], k[2], k[3])
    }
  }
  cap(c, r, z, style, seed) {
    const ring = area(r) > 0 ? r : [...r].reverse(), tag = (style << 8) | seed, base = c.n
    const pts = ring.map((p) => new Vector2(p[0], p[1]))
    let tris; try { tris = ShapeUtils.triangulateShape(pts, []) } catch { return }
    for (const p of ring) this.v(c, p[0], p[1], z, 0, 0, tag)
    for (const t of tris) c.i.push(base + t[0], base + t[1], base + t[2])
  }
  prism(c, r, z0, z1, style, seed, bay, top) { this.walls(c, r, z0, z1, style, seed, bay, top); this.cap(c, r, z1, ROOF, seed) }
  // any two rings with the same number of points
  loft(c, a, za, b, zb, style, seed, bay, top) {
    const n = a.length, tag = (style << 8) | seed, h = Math.round((top ?? zb) * 10)
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, L = Math.max(Math.hypot(a[j][0] - a[i][0], a[j][1] - a[i][1]), Math.hypot(b[j][0] - b[i][0], b[j][1] - b[i][1])), cols = Math.max(1, Math.round(L / bay)) * 64
      const k = [this.v(c, ...a[i], za, 0, h, tag), this.v(c, ...a[j], za, cols, h, tag), this.v(c, ...b[j], zb, cols, h, tag), this.v(c, ...b[i], zb, 0, h, tag)]
      c.i.push(k[0], k[1], k[2], k[0], k[2], k[3])
    }
  }
}
const MASONRY = 0, LOFT = 1, OFFICE = 2, GLASS = 3, CONDO = 4, DECO = 5, PLAIN = 6, ROOF = 7, WOOD = 8, STEEL = 9, SKIN = 10
const BAY = { 0: 2.9, 1: 4.3, 2: 4.4, 3: 4.4, 4: 3.6, 5: 4.2, 6: 4 }

const near = new Layer(0.1), far = new Layer(0.32)
const circle = (x, y, r, n, a0 = 0) => Array.from({ length: n }, (_, i) => [x + r * Math.cos(a0 + (i * 2 * Math.PI) / n), y + r * Math.sin(a0 + (i * 2 * Math.PI) / n)])
const rect = (x, y, w, d, a = 0) => [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]].map(([p, q]) => [x + p * Math.cos(a) - q * Math.sin(a), y + p * Math.sin(a) + q * Math.cos(a)])

const skip = new Set(['1088646', '1088469', '1015862', '1087167', '1090777']) // modelled by hand
let count = 0
function styleOf(y, h, a, s) {
  if (h > 95) return y < 1946 ? DECO : y < 1985 ? OFFICE : s < 0.72 ? GLASS : CONDO
  if (y < 1935) return h < 46 && a < 1500 && s < 0.55 ? LOFT : MASONRY
  if (y < 1985) return s < 0.4 ? OFFICE : MASONRY
  return s < 0.45 ? GLASS : s < 0.8 ? CONDO : MASONRY
}
function building(b) {
  if (skip.has(b.bin)) return
  let h = +b.height_roof * 0.3048; if (!h || h < 2.5) return
  for (const poly of b.the_geom.coordinates) {
    let r = poly[0].map(([lo, la]) => local(lo, la)); r.pop(); if (r.length < 3) continue
    const c0 = centroid(r), d = Math.hypot(...c0), A = Math.abs(area(r)); if (A < 18) continue
    r = simplify(r, d < 350 ? 0.35 : d < 1200 ? 0.9 : d < 3000 ? 2.0 : 4.0); if (r.length < 3 || Math.abs(area(r)) < 12) continue
    const seed = +b.bin % 251, s = rnd(+b.bin), year = +b.construction_year || 1950, L = d < 3150 ? near : far
    const c = L.chunk(d < 3150 ? `${Math.floor(c0[0] / 700)},${Math.floor(c0[1] / 700)}` : `${Math.floor((Math.atan2(c0[1], c0[0]) + Math.PI) / (Math.PI / 6))}`)
    const st = styleOf(year, h, A, s), bay = BAY[st]
    count++
    if (h > 88 && A > 1900 && r.length >= 4) {
      const f = Math.sqrt(Math.max(0.24, Math.min(0.8, 1500 / A)))
      if (st === DECO) { const t = [[1, 0, 0.32], [(1 + f) / 2 + 0.06, 0.32, 0.58], [f, 0.58, 0.88], [f * 0.66, 0.88, 1]]; for (const [k, a, z] of t) L.prism(c, scaleRing(r, k, c0), h * a, h * z, st, seed, bay, h) }
      else { const ph = Math.min(38, h * 0.2); L.prism(c, r, 0, ph, st, seed, bay, h); const q = scaleRing(r, f, c0); L.prism(c, q, ph, h, st, seed, bay, h); L.prism(c, scaleRing(q, 0.7, c0), h, h + 5, PLAIN, seed, 4, h + 5) }
      continue
    }
    const lip = d < 700 ? 1.0 : 0
    L.walls(c, r, 0, h, st, seed, bay)
    L.cap(c, r, h - lip, ROOF, seed)
    if (d < 260 && (st === MASONRY || st === LOFT)) { // cornices you can see from the street
      for (const [z0, z1, o] of [[h - 1.1, h + 0.15, 0.55], [h - 1.5, h - 1.1, 0.28], [4.6, 5.0, 0.35]]) { const q = outset(r, o); L.walls(c, q, z0, z1, PLAIN, seed, 4); L.cap(c, q, z1, PLAIN, seed); const rev = [...q].reverse(); L.cap(c, rev, z0, PLAIN, seed) }
    }
    if (d < 750 && A > 90 && h > 12) { // stair heads, tanks and air handlers on the roofs below
      const a = Math.atan2(r[1][1] - r[0][1], r[1][0] - r[0][0]), sp = Math.sqrt(A) * 0.2
      const q = [c0[0] + (rnd(seed + 3) - 0.5) * sp, c0[1] + (rnd(seed + 5) - 0.5) * sp]
      L.prism(c, rect(q[0], q[1], 3 + 3 * s, 4 + 2 * s, a), h - 1, h + 2.2, PLAIN, seed, 4)
      if (year < 1965 && h > 17 && s < 0.62) {
        const t = [q[0] + 4.6 * Math.cos(a + 1), q[1] + 4.6 * Math.sin(a + 1)], z = h + 2.6, R = 1.55 + s
        for (const l of circle(t[0], t[1], R * 0.75, 4, a)) L.walls(c, rect(l[0], l[1], 0.18, 0.18), h - 1, z, STEEL, seed, 4)
        L.walls(c, circle(t[0], t[1], R, 10), z, z + 3.6, WOOD, seed, 4); L.cap(c, [...circle(t[0], t[1], R, 10)].reverse(), z, WOOD, seed)
        L.loft(c, circle(t[0], t[1], R * 1.08, 10), z + 3.55, circle(t[0], t[1], 0.06, 10), z + 5, WOOD, seed, 4)
      } else if (st !== MASONRY) for (let k = 0; k < 3; k++) L.prism(c, rect(q[0] + (k - 1) * 3.2, q[1] - 4.4, 2.2, 2.6, a), h - 1, h + 0.7, STEEL, seed, 4)
    }
  }
}
for (const f of ['near', 'far', 'tall']) for (const b of read(f)) building(b)

// ---- landmarks the footprint data cannot describe
const labels = []
const at = (bin) => { for (const f of ['near', 'far', 'tall']) { const b = read(f).find((q) => q.bin === bin); if (b) return b.the_geom.coordinates[0][0].map(([lo, la]) => local(lo, la)).slice(0, -1) } }
{ // One World Trade Center: a square that turns 45 degrees on its way up
  const r = at('1088469'), c = centroid(r), a = Math.atan2(r[1][1] - r[0][1], r[1][0] - r[0][0]), k = near.chunk('wtc'), w = 31
  const sq = rect(c[0], c[1], w * 2, w * 2, a), mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
  const base8 = sq.flatMap((p) => [p, p]), topM = sq.map((p, i) => mid(p, sq[(i + 1) % 4]))
  const top8 = sq.flatMap((_, i) => [topM[(i + 3) % 4], topM[i]])
  near.walls(k, sq, 0, 57, SKIN, 90, 1.5, 417); near.loft(k, base8, 57, top8, 417, SKIN, 90, 1.5, 417); near.cap(k, topM, 417, ROOF, 9)
  near.walls(k, circle(c[0], c[1], 17, 16), 417, 424, STEEL, 9, 4); near.loft(k, circle(c[0], c[1], 2.6, 6), 420, circle(c[0], c[1], 0.5, 6), 541, STEEL, 9, 4)
  labels.push(['One World Trade Center', c[0], c[1], 548])
}
{ // Empire State Building
  const r = at('1015862'), c = centroid(r), a = 0, k = far.chunk('esb')
  for (const [w, d, z0, z1] of [[129, 57, 0, 25], [92, 50, 25, 95], [74, 42, 95, 118], [57, 41, 118, 320], [34, 30, 320, 335], [14, 14, 335, 366]]) far.prism(k, rect(c[0], c[1], w, d, a), z0, z1, DECO, 77, 2.4, 381)
  far.loft(k, circle(c[0], c[1], 6, 8), 366, circle(c[0], c[1], 3, 8), 381, STEEL, 9, 4); far.loft(k, circle(c[0], c[1], 1.8, 6), 381, circle(c[0], c[1], 0.4, 6), 443, STEEL, 9, 4)
  labels.push(['Empire State Building', c[0], c[1], 450])
}
{ // Woolworth Building
  const r = at('1087167'), c = centroid(r), k = near.chunk('wool')
  near.prism(k, simplify(r, 0.9), 0, 118, DECO, 33, 2.1, 241)
  const t = rect(c[0] + 14, c[1], 26, 26), t2 = scaleRing(t, 0.86), t3 = scaleRing(t, 0.66)
  near.prism(k, t, 118, 182, DECO, 33, 2.1, 241); near.prism(k, t2, 182, 205, DECO, 33, 2.1, 241); near.walls(k, t3, 205, 214, DECO, 33, 2.1, 241)
  near.loft(k, scaleRing(t, 0.7), 214, scaleRing(t, 0.06), 241, WOOD, 120, 3)
  for (const p of scaleRing(t, 0.92)) { near.prism(k, rect(p[0], p[1], 3, 3), 182, 196, DECO, 33, 1.5, 241); near.loft(k, rect(p[0], p[1], 3, 3), 196, rect(p[0], p[1], 0.2, 0.2), 203, WOOD, 120, 3) }
  labels.push(['Woolworth Building', c[0] + 14, c[1], 247])
}
{ const r = at('1090777'); if (r) { const c = centroid(r); far.prism(far.chunk('steinway'), rect(c[0], c[1], 18, 24), 0, 435, GLASS, 12, 1.6) } }
for (const [name, bin, h] of [['8 Spruce', '1087485', 268], ['Hudson Yards', '1088961', 392], ['Central Park Tower', '1090180', 476]]) { const r = at(bin); if (r) { const c = centroid(r); labels.push([name, c[0], c[1], h]) } }

// ---- the two bridges
function bridge(name, mid, dir, span, side, towerH, deck, style) {
  const n = Math.hypot(...dir), e = [dir[0] / n, dir[1] / n], q = [-e[1], e[0]], k = near.chunk(name), w = 13
  const P = (t, s) => [mid[0] + e[0] * t + q[0] * s, mid[1] + e[1] * t + q[1] * s], A = Math.atan2(e[1], e[0])
  const bar = (t0, t1, s, z0, z1, th) => { const a = [P(t0, s - th), P(t1, s - th), P(t1, s + th), P(t0, s + th)]; near.walls(k, a, z0, z1, style, 200, 6); near.cap(k, a, z1, style, 200) }
  for (let t = -span / 2 - side - 420; t < span / 2 + side + 420; t += 60) { const o = Math.max(0, Math.abs(t + 30) - span / 2 - side), z = deck - Math.min(deck - 6, o * 0.07); const a = [P(t, -w), P(t + 60, -w), P(t + 60, w), P(t, w)]; near.walls(k, a, z - 4, z, PLAIN, 200, 6); near.cap(k, a, z, STEEL, 200) }
  for (const s of [-1, 1]) {
    const c = P((s * span) / 2, 0)
    if (style === PLAIN) { for (const o of [-13, 0, 13]) near.walls(k, rect(...P((s * span) / 2, o), 11, 6, A), 0, towerH - 9, PLAIN, 205, 6); near.prism(k, rect(c[0], c[1], 13, 34, A), towerH - 9, towerH, PLAIN, 205, 6) }
    else { for (const o of [-14, 14]) near.prism(k, rect(...P((s * span) / 2, o), 7, 4, A), 0, towerH, STEEL, 60, 6); for (const z of [deck + 6, towerH - 8]) near.prism(k, rect(c[0], c[1], 5, 28, A), z, z + 5, STEEL, 60, 6) }
  }
  const cab = (t) => Math.abs(t) <= span / 2 ? deck + 4 + (towerH - deck - 6) * (t / (span / 2)) ** 2 : Math.max(deck, towerH - 2 - (towerH - deck) * ((Math.abs(t) - span / 2) / side))
  for (const s of [-12, 12]) for (let t = -span / 2 - side; t < span / 2 + side - 1; t += 17) {
    const a = P(t, s), b = P(t + 17, s), za = cab(t), zb = cab(t + 17), y = [q[0] * 0.35, q[1] * 0.35], z = 0.4
    for (const [d0, d1, h0, h1] of [[1, 1, -z, z], [-1, -1, z, -z]]) { const o = near.chunk(name), g = (STEEL << 8) | 60; const i = [near.v(o, a[0] + y[0] * d0, a[1] + y[1] * d0, za + h0, 0, 0, g), near.v(o, b[0] + y[0] * d0, b[1] + y[1] * d0, zb + h0, 0, 0, g), near.v(o, b[0] + y[0] * d1, b[1] + y[1] * d1, zb + h1, 0, 0, g), near.v(o, a[0] + y[0] * d1, a[1] + y[1] * d1, za + h1, 0, 0, g)]; o.i.push(i[0], i[1], i[2], i[0], i[2], i[3]) }
    near.walls(k, rect(a[0], a[1], 0.22, 0.22, A), deck, za, STEEL, 60, 6)
  }
  labels.push([name, mid[0], mid[1], towerH + 6])
  return { mid, e, span, side, deck, cab: Array.from({ length: 33 }, (_, i) => { const t = -span / 2 - side + (i * (span + 2 * side)) / 32; return [...P(t, -12), cab(t) + 1] }) }
}
const vec = (x, y) => [x * C - y * S, x * S + y * C]
const bridges = [
  bridge('Brooklyn Bridge', local(-73.9969, 40.7061), vec(0.69, -0.72), 486, 284, 84, 41, PLAIN),
  bridge('Manhattan Bridge', local(-73.9908, 40.7075), vec(0.434, -0.9), 448, 221, 102, 41, STEEL),
]

// ---- New Jersey is outside the city data: placed by hand from the real waterfront
const nj = [[-74.0405, 40.7015], [-74.0335, 40.7075], [-74.0325, 40.7165], [-74.0325, 40.7265], [-74.0265, 40.7355], [-74.0235, 40.7465], [-74.0215, 40.7555], [-74.0135, 40.7685], [-73.998, 40.79], [-74.09, 40.81], [-74.14, 40.76], [-74.13, 40.70], [-74.075, 40.67], [-74.055, 40.69]].map((p) => local(...p))
const kNJ = far.chunk('nj'), placed = []
for (const [lo, la, h, w, st] of [[-74.0341, 40.7131, 238, 46, GLASS], [-74.0352, 40.7158, 274, 34, GLASS], [-74.0337, 40.7166, 166, 40, GLASS], [-74.0349, 40.7189, 160, 36, CONDO], [-74.0338, 40.7203, 212, 30, GLASS], [-74.0352, 40.7214, 168, 32, CONDO], [-74.0337, 40.7253, 145, 40, OFFICE], [-74.0349, 40.7266, 162, 36, OFFICE], [-74.0335, 40.7279, 130, 40, GLASS], [-74.0355, 40.7290, 118, 36, CONDO], [-74.0370, 40.7175, 150, 32, CONDO], [-74.0378, 40.7142, 130, 34, GLASS], [-74.0432, 40.7178, 213, 32, CONDO], [-74.0628, 40.7322, 229, 34, CONDO], [-74.0615, 40.7331, 183, 34, CONDO], [-74.0255, 40.7415, 60, 60, OFFICE], [-74.0248, 40.7505, 62, 50, CONDO]]) { const p = local(lo, la); count++; placed.push(p); far.prism(kNJ, rect(p[0], p[1], w, w * 0.8, 0.54), 0, h, st, Math.round(h) % 251, BAY[st]) }
// the blocks between them follow the way the waterfront is built: towers by the water, apartment houses, then rows of houses with yards behind
const within = (p, ring) => { let c = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const a = ring[i], b = ring[j]; if (a[1] > p[1] !== b[1] > p[1] && p[0] < ((b[0] - a[0]) * (p[1] - a[1])) / (b[1] - a[1]) + a[0]) c = !c } return c }
const shore = (p) => { let m = 1e9; for (let i = 0; i < 8; i++) { const [a, b] = [nj[i], nj[i + 1]], dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy))); m = Math.min(m, Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy)) } return m }
for (let i = -24; i < 14; i++) for (let j = -13; j < 52; j++) {
  const E = i * 78, N = j * 128, at = (e, n) => local(-74.0335 + (E + e) / 84370, 40.7165 + (N + n) / 111320), p = at(0, 0), d = shore(p), r = (k) => rnd(i * 977 + j * 131 + k * 7919 + 40000), sd = Math.floor(r(1) * 250)
  if (!within(p, nj) || d < 52 || d > 1750 || placed.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < 62) || (N < -650 && d < 1300)) continue // the last one: Liberty State Park
  const put = (e, n, w, l, h, st, z = 0) => { const c = at(e, n); far.prism(kNJ, rect(c[0], c[1], w, l, 0.54), z, h, st, sd, BAY[st]) }, town = N > -650 && N < 1650, kind = r(2)
  if (town && kind < 0.66 * Math.exp(-d / 430)) { const h = 58 + 104 * r(3) ** 1.4 * Math.exp(-d / 1500), st = [GLASS, CONDO, GLASS, OFFICE][Math.floor(r(4) * 4)]; put(0, 0, 56, 92, 11 + 9 * r(5), st); put((r(6) - 0.5) * 14, (r(7) - 0.5) * 46, 28 + 9 * r(8), 26 + 12 * r(9), h, st, 9) }
  else if ((town && kind < 0.75) || (N >= 1650 && d < 190)) { const h = town ? 15 + 27 * r(3) ** 1.8 : 27 + 22 * r(3); put(0, (r(6) - 0.5) * 20, 56, 62 + 28 * r(8), h, r(4) < 0.45 ? CONDO : r(4) < 0.7 ? OFFICE : MASONRY) }
  else for (const s of [-1, 1]) { const cut = d < 900 ? (r(5 + s) - 0.5) * 50 : 0, h = 9 + 5.5 * r(7 + s); if (d < 900) { put(s * 20, (cut - 54) / 2, 15, 54 + cut, h, MASONRY); put(s * 20, (cut + 54) / 2, 15, 54 - cut, h + 3.2 * (r(9 + s) - 0.4), MASONRY) } else put(s * 20, 0, 15, 108, h, MASONRY) }
}

// ---- land and streets
const land = [{ ring: nj.map((p) => p.map(Math.round)) }]
for (const b of read('boro')) for (const poly of b.the_geom.coordinates) {
  const r = poly[0].map(([lo, la]) => local(lo, la)); r.pop()
  if (Math.abs(area(r)) < 2500 || Math.min(...r.map((p) => Math.hypot(...p))) > 13000) continue
  const s = simplify(r, 9); if (s.length > 3) land.push({ ring: s.map((p) => p.map((v) => Math.round(v))) })
}
const roads = []
for (const r of read('roads')) {
  if (!['1', '2', '3', '4'].includes(r.rw_type)) continue
  for (const l of r.the_geom.coordinates) {
    let p = l.map(([lo, la]) => local(lo, la)); const d = Math.min(...p.map((q) => Math.hypot(...q))); if (d > 2600) continue
    if (r.rw_type === '3' && d < 900 && p.length < 3) continue
    p = simplifyLine(p, 1.2)
    roads.push([+(Math.max(18, +r.streetwidth || 30) * 0.3048).toFixed(1), r.trafdir === 'TW' ? 2 : r.trafdir === 'TF' ? -1 : 1, ...p.flat().map((v) => +v.toFixed(1))])
  }
}
function simplifyLine(a, tol) { if (a.length < 3) return a; const [p, q] = [a[0], a[a.length - 1]], L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; let m = 0, k = 0; for (let i = 1; i < a.length - 1; i++) { const d = Math.abs((a[i][0] - p[0]) * (q[1] - p[1]) - (a[i][1] - p[1]) * (q[0] - p[0])) / L; if (d > m) { m = d; k = i } } return m > tol ? [...simplifyLine(a.slice(0, k + 1), tol).slice(0, -1), ...simplifyLine(a.slice(k), tol)] : [p, q] }
labels.push(['Hudson River', ...local(-74.0215, 40.7215), 6], ['Statue of Liberty', ...local(-74.0445, 40.6892), 96])
{ const p = local(-74.0445, 40.6892), k = near.chunk('liberty'); const L = far.chunk('liberty'); far.prism(L, rect(p[0], p[1], 40, 40), 0, 12, PLAIN, 200, 6); far.loft(L, rect(p[0], p[1], 20, 20), 12, rect(p[0], p[1], 12, 12), 47, PLAIN, 200, 6); far.loft(L, circle(p[0], p[1], 6, 8), 47, circle(p[0], p[1], 2.4, 8), 82, STEEL, 130, 6); far.loft(L, circle(p[0] + 3, p[1], 1, 5), 76, circle(p[0] + 5, p[1], 1, 5), 93, STEEL, 130, 6); near.chunks.delete('liberty') }

// ---- write: packed like the homes, about a seventh of the size, with everything in one file
const head = { scales: [near.scale, far.scale], layers: [], labels: labels.map(([n, x, y, z]) => [n, Math.round(x), Math.round(y), Math.round(z)]), land, roads, bridges }
const file = box(), kept = [], push = (kind, ta, count) => { const b = new Uint8Array(ta.buffer, ta.byteOffset, ta.byteLength), at = file.put(kind, b, count, b.length / count); kept.push([kind, ta, at]); return at }
for (const L of [near, far]) {
  const P = [], U = [], I = [], groups = []; let base = 0
  for (const [, c] of L.chunks) { if (!c.i.length) continue
    const mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9]
    for (let i = 0; i < c.p.length; i += 4) for (let k = 0; k < 3; k++) { const v = c.p[i + k] * L.scale; if (v < mn[k]) mn[k] = v; if (v > mx[k]) mx[k] = v }
    groups.push([I.length, c.i.length, ...mn.map(Math.round), ...mx.map(Math.round)])
    for (const v of c.p) P.push(v); for (const v of c.u) U.push(Math.min(65535, v)); for (const v of c.i) I.push(v + base); base += c.n }
  if (P.some((v) => v > 32767 || v < -32768)) throw new Error('position out of range')
  head.layers.push({ verts: base, index: I.length, p: push('v', Int16Array.from(P), base), u: push('v', Uint16Array.from(U), base), i: push('i', Uint32Array.from(I), I.length), groups })
  console.log('layer', L.scale, 'verts', base, 'tris', I.length / 3, 'chunks', groups.length)
}
// it only counts once it has been unpacked again and is the same: every point, and every triangle with its corners in the same order
const gz = zlib.gzipSync(file.done(head), { level: 9 }); await MeshoptDecoder.ready; const back = unpack(new Uint8Array(zlib.gunzipSync(gz)).buffer, MeshoptDecoder)
for (const [kind, ta, at] of kept) {
  const b = new ta.constructor(back.buf, at, ta.length), same = kind === 'v' ? ta.every((v, i) => v === b[i]) : ta.every((v, i) => { const t = i - (i % 3), turn = [0, 1, 2].find((k) => b[t + k] === ta[t]); return b[t + ((i - t + turn) % 3)] === v })
  if (!same) throw new Error('the packed city differs from the original')
}
fs.mkdirSync(out, { recursive: true }); fs.writeFileSync(`${out}/city.bin`, gz)
console.log('buildings', count, 'roads', roads.length, 'land', land.length, 'MB', (back.buf.byteLength / 1e6).toFixed(1), '->', (gz.length / 1e6).toFixed(2), 'checked')
console.log(head.labels)
