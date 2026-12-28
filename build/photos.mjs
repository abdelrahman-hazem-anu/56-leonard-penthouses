// Turns the source photos in art-src/photo into what the page needs: a seamless sky for each time of day, a sheet of window bays, shop fronts and cut-out trees.
// usage: node build/photos.mjs [skies|rest|people]
import fs from 'node:fs'; import sharp from 'sharp'
const src = 'art-src/photo/', out = 'public/photo/'; fs.mkdirSync(out, { recursive: true })
const lin = Float32Array.from({ length: 256 }, (_, i) => { const c = i / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4 }), enc = (v) => { v = Math.min(1, Math.max(0, v)); return 255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055) }
const sm = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x) }
const raw = async (im) => { const { data, info } = await im.removeAlpha().raw().toBuffer({ resolveWithObject: true }); return { d: data, w: info.width, h: info.height } }

async function sky(set, file, height, sat) { // four views of 108 degrees each, matched in colour where they meet
  const PW = 1536, PH = 1024, TW = 5120, OV = 256, step = TW / 4, names = ['w', 'n', 'e', 's']
  const P = await Promise.all(names.map((n) => raw(sharp(`${src}${set}_${n}.png`).extract({ left: 0, top: 0, width: 1536, height }).resize(PW, PH, { fit: 'fill' }))))
  const edge = (p, x0) => { const m = new Float32Array(PH * 3); for (let y = 0; y < PH; y++) for (let q = 0; q < 3; q++) { let s = 0; for (let x = x0; x < x0 + OV; x += 2) s += lin[p.d[(y * PW + x) * 3 + q]]; m[y * 3 + q] = s / (OV / 2) } const o = new Float32Array(m.length); for (let y = 0; y < PH; y++) for (let q = 0; q < 3; q++) { let s = 0, n = 0; for (let k = -70; k <= 70; k += 2) { const j = Math.min(PH - 1, Math.max(0, y + k)); s += m[j * 3 + q]; n++ } o[y * 3 + q] = s / n } return o }
  const L = P.map((p) => edge(p, 0)), R = P.map((p) => edge(p, PW - OV)), px = new Float32Array(TW * PH * 3), wt = new Float32Array(TW)
  for (let i = 0; i < 4; i++) {
    const l = L[i], r = R[i], pl = R[(i + 3) % 4], nl = L[(i + 1) % 4]
    for (let x = 0; x < PW; x++) {
      const w = sm(0, OV, x + 0.5) * (1 - sm(PW - OV, PW, x + 0.5)), X = (i * step + x - PW / 2 + step * 3 + TW) % TW, t = sm(0.05, 0.95, x / PW); if (w <= 0) continue; wt[X] += w
      for (let y = 0; y < PH; y++) for (let q = 0; q < 3; q++) { const k = y * 3 + q, gl = Math.sqrt((pl[k] + 0.003) / (l[k] + 0.003)), gr = Math.sqrt((nl[k] + 0.003) / (r[k] + 0.003)); px[(y * TW + X) * 3 + q] += w * lin[P[i].d[(y * PW + x) * 3 + q]] * (gl + (gr - gl) * t) }
    }
  }
  const zen = [0, 0, 0]; for (let y = 0; y < 90; y++) for (let x = 0; x < TW; x++) for (let q = 0; q < 3; q++) zen[q] += px[(y * TW + x) * 3 + q] / wt[x] / (90 * TW)
  const o = Buffer.alloc(TW * PH * 3); let s = 9; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647 - 0.5
  for (let y = 0; y < PH; y++) { const z = 1 - sm(0, 420, y); for (let x = 0; x < TW; x++) { const c = [0, 1, 2].map((q) => { const v = px[(y * TW + x) * 3 + q] / wt[x]; return v + (zen[q] - v) * z }), l = c[0] * 0.2126 + c[1] * 0.7152 + c[2] * 0.0722; for (let q = 0; q < 3; q++) o[(y * TW + x) * 3 + q] = Math.min(255, Math.max(0, enc(l + (c[q] - l) * sat) + rnd() + 0.5)) } }
  await sharp(o, { raw: { width: TW, height: PH, channels: 3 } }).webp({ quality: 97, smartSubsample: true }).toFile(out + file)
}

// where each photo's grid starts, how wide a bay is, and the window inside it (left, top, right, bottom as fractions)
const GRID = { brick: [36, 368.5, 7, 336.5, [0.255, 0.134, 0.73, 0.89], 1], loft: [22, 372.5, -3, 343, [0.13, 0.14, 0.885, 0.892], 0], office: [10, 380, 30, 330, [0.015, 0.2, 0.935, 0.8], 0], glass: [14, 376.5, 12, 337.5, [0.035, 0.095, 0.985, 0.895], 0], flats: [23, 375, 14, 338, [0.125, 0.14, 0.84, 0.805], 0], stone: [35, 370, 0, 326, [0.2, 0.155, 0.81, 0.845], 0] }
const glowOf = (r, g, b) => { const m = Math.max(r, g, b), l = 0.3 * r + 0.55 * g + 0.15 * b; return Math.max(sm(0.02, 0.4, (r - b) / (m + 0.02)) * sm(0.008, 0.07, l), sm(0.32, 0.6, l)) }
async function fronts() {
  const C = 256, W = C * 8, H = C * 9, o = Buffer.alloc(W * H * 4); let L = 0
  for (const [k, [x0, dx, y0, dy, win, odd]] of Object.entries(GRID)) {
    const p = await raw(sharp(`${src}front_${k}.png`)), at = (x, y, q) => { x = Math.min(p.w - 1.001, Math.max(0, x)); y = Math.min(p.h - 1.001, Math.max(0, y)); const i = x | 0, j = y | 0, f = x - i, g = y - j, v = (a, b) => lin[p.d[(b * p.w + a) * 3 + q]]; return (v(i, j) * (1 - f) + v(i + 1, j) * f) * (1 - g) + (v(i, j + 1) * (1 - f) + v(i + 1, j + 1) * f) * g }
    const avg = [0, 0, 0, 0]
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
      const id = L * 12 + r * 4 + c, X = (id % 8) * C, Y = Math.floor(id / 8) * C, lit = (r + c + odd) % 2 === 0
      for (let y = 0; y < C; y++) for (let x = 0; x < C; x++) {
        const v = [0, 0, 0], sx = dx / C, sy = dy / C; for (const [a, b] of [[0.25, 0.25], [0.75, 0.25], [0.25, 0.75], [0.75, 0.75]]) for (let q = 0; q < 3; q++) v[q] += at(x0 + dx * c + (x + a) * sx - 0.5, y0 + dy * r + (y + b) * sy - 0.5, q) / 4
        const u = (x + 0.5) / C, t = (y + 0.5) / C, inside = u > win[0] && u < win[2] && t > win[1] && t < win[3], e = lit && inside ? glowOf(...v) : 0, d = ((Y + y) * W + X + x) * 4; for (let q = 0; q < 3; q++) o[d + q] = enc(v[q]) + 0.5; o[d + 3] = 51 + 204 * e
        if (!inside) { for (let q = 0; q < 3; q++) avg[q] += v[q]; avg[3]++ }
      }
    }
    console.log(k, 'wall colour', avg.slice(0, 3).map((v) => +(v / avg[3]).toFixed(3))); L++
  }
  await sharp(o, { raw: { width: W, height: H, channels: 4 } }).webp({ quality: 88, alphaQuality: 80, smartSubsample: true }).toFile(out + 'fronts.webp')
}
const SHOP = { cafe: [4, 8, 470, 286], books: [12, 10, 450, 279], gallery: [5, 9, 471, 297], flowers: [8, 9, 468, 297], clothes: [5, 5, 467, 281], wine: [5, 7, 471, 298] }
async function shops() {
  const A = 1024, B = 512, o = Buffer.alloc(A * 2 * B * 3 * 4); let i = 0
  for (const [k, [x0, y0, x1, y1]] of Object.entries(SHOP)) {
    const p = await raw(sharp(`${src}shop_${k}.png`).extract({ left: Math.round(x0 * 3.2), top: Math.round(y0 * 3.2), width: Math.round((x1 - x0) * 3.2), height: Math.round((y1 - y0) * 3.2) }).resize(A, B, { fit: 'fill' })), X = (i % 2) * A, Y = Math.floor(i / 2) * B
    for (let y = 0; y < B; y++) for (let x = 0; x < A; x++) { const s = (y * A + x) * 3, d = ((Y + y) * A * 2 + X + x) * 4, e = y > B * 0.17 && y < B * 0.96 ? glowOf(lin[p.d[s]], lin[p.d[s + 1]], lin[p.d[s + 2]]) : 0; o[d] = p.d[s]; o[d + 1] = p.d[s + 1]; o[d + 2] = p.d[s + 2]; o[d + 3] = 51 + 204 * e } i++
  }
  await sharp(o, { raw: { width: A * 2, height: B * 3, channels: 4 } }).webp({ quality: 86, alphaQuality: 80 }).toFile(out + 'shops.webp')
}
async function trees() { // take the magenta out, also where it shines through the leaves
  const N = 1024, o = Buffer.alloc(N * 2 * N * 4)
  for (const i of [0, 1]) { const p = await raw(sharp(`${src}tree_${i + 1}.png`).resize(N, N)); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const s = (y * N + x) * 3, d = (y * N * 2 + i * N + x) * 4, [r, g, b] = [p.d[s], p.d[s + 1], p.d[s + 2]], k = Math.min(1, Math.max(0, (Math.min(r, b) - g - 6) / 215)), a = 1 - k; const f = (v, m) => (a > 0.08 ? Math.min(255, Math.max(0, (v - k * m) / a)) : 0); let c = a > 0.08 ? [f(r, 255), f(g, 0), f(b, 255)] : [52, 62, 26]; if (c[2] > c[1]) c[2] = c[1] * 0.8; if (c[0] > c[1] * 1.6 && a < 0.8) c[0] = c[1] * 1.2; o[d] = c[0]; o[d + 1] = c[1]; o[d + 2] = c[2]; o[d + 3] = Math.max(3, 255 * a) } }
  await sharp(o, { raw: { width: N * 2, height: N, channels: 4 } }).webp({ quality: 86, alphaQuality: 85 }).toFile(out + 'trees.webp')
}
async function people() { // two pictures of five people each, one above the other; the numbers of the cuts are in src/tower.js
  const W = 1536, H = 856, o = Buffer.alloc(W * H * 2 * 4)
  for (const i of [0, 1]) { const p = await raw(sharp(`${src}people_${i + 1}.png`).extract({ left: 0, top: 70, width: W, height: H })); for (let s = 0, d = i * W * H * 4; s < W * H * 3; s += 3, d += 4) { const [r, g, b] = [p.d[s], p.d[s + 1], p.d[s + 2]], k = Math.min(1, Math.max(0, (Math.min(r, b) - g - 34) / 200)), a = 1 - k, f = (v, m) => Math.min(255, Math.max(0, (v - k * m) / a)); let c = a > 0.3 ? [f(r, 255), f(g, 0), f(b, 255)] : [58, 54, 52]; if (k > 0.02) { const l = Math.max(c[1] * 1.25, Math.min(c[0], c[2]) * 0.75); c = [Math.min(c[0], l * 1.15), c[1], Math.min(c[2], l)] } o[d] = c[0]; o[d + 1] = c[1]; o[d + 2] = c[2]; o[d + 3] = 255 * a } }
  await sharp(o, { raw: { width: W, height: H * 2, channels: 4 } }).resize(1152, 1284).webp({ quality: 88, alphaQuality: 90 }).toFile(out + 'people.webp')
}
const what = process.argv[2]
if (what !== 'rest' && what !== 'people') await Promise.all([sky('sky', 'sky.webp', 988, 1), sky('morning', 'sky-morning.webp', 1012, 0.74), sky('night', 'sky-night.webp', 1016, 0.85)])
if (what === 'people') await people(); else if (what !== 'skies') await Promise.all([fronts(), shops(), trees(), people()])
for (const f of fs.readdirSync(out)) console.log(f, (fs.statSync(out + f).size / 1024) | 0, 'kB')
