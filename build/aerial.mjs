// The ground and the roofs of the city from the air: public photographs (City of New York 2018, U.S. Geological Survey for the rest), put together from map tiles into
// five square pictures round the tower, each three times as wide as the one before.
// usage: node build/aerial.mjs <folder for the tiles> [levels, e.g. 0,1]
import sharp from 'sharp'; import fs from 'node:fs'
const [store, only] = process.argv.slice(2), out = 'public/photo', LAT = 40.71776, LON = -74.00628, C = 0.858, S = 0.513, kx = 111320 * Math.cos((LAT * Math.PI) / 180), ky = 110950 // the local coordinates of build/city.mjs: x to the right along the cross streets, y up the avenues
const FROM = { n: (z, x, y) => `https://tiles.arcgis.com/tiles/yG5s3afENB5iO9fj/arcgis/rest/services/NYC_Orthos_2018/MapServer/tile/${z}/${y}/${x}`, u: (z, x, y) => `https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/tile/${z}/${y}/${x}` }
const N = 2048, LEVELS = [{ half: 230, z: 19 }, { half: 690, z: 18 }, { half: 2070, z: 17 }, { half: 6210, z: 15 }, { half: 18630, z: 13 }] // half: metres from the tower to the edge of the picture; z: which size of map tiles it is made of
const rad = Math.PI / 180, merc = (lat, lon, z) => { const n = 2 ** z; return [((lon + 180) / 360) * n, ((1 - Math.log(Math.tan(lat * rad) + 1 / Math.cos(lat * rad)) / Math.PI) / 2) * n] }
const geo = (X, Y) => { const u = X + 9, v = Y - 11; return [LAT + (-u * S + v * C) / ky, LON + (u * C + v * S) / kx] }, sleep = (ms) => new Promise((r) => setTimeout(r, ms))
fs.mkdirSync(`${store}/tiles`, { recursive: true }); let got = 0, missing = 0, lost = 0 // missing: there is no photograph of that place, lost: it could not be fetched
async function tile(kind, z, x, y) { // 256 pixels square, kept on disk
  const f = `${store}/tiles/${kind}_${z}_${x}_${y}.img`; if (fs.existsSync(f)) return fs.statSync(f).size ? f : null
  for (let i = 0; i < 4; i++) try { const r = await fetch(FROM[kind](z, x, y), { signal: AbortSignal.timeout(20000) }); if (r.status === 404) { fs.writeFileSync(f, ''); missing++; return null } if (!r.ok) throw new Error(r.status); fs.writeFileSync(f, Buffer.from(await r.arrayBuffer())); got++; return f } catch { await sleep(500 * (i + 1)) } lost++; return null
}
async function sheet(kind, z, x0, y0, x1, y1) { // all tiles of an area as one picture; alpha is 0 where there is none
  const w = (x1 - x0 + 1) * 256, h = (y1 - y0 + 1) * 256, px = Buffer.alloc(w * h * 4), jobs = []; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) jobs.push([x, y])
  await Promise.all(Array.from({ length: 8 }, async () => { for (let j; (j = jobs.pop()); ) { const f = await tile(kind, z, ...j); if (!f) continue; try { const d = await sharp(f).ensureAlpha().raw().toBuffer(); for (let r = 0; r < 256; r++) d.copy(px, (((j[1] - y0) * 256 + r) * w + (j[0] - x0) * 256) * 4, r * 1024, r * 1024 + 1024) } catch { fs.rmSync(f); lost++ /* damaged on the way: fetched again next time */ } } })); return { px, w, h }
}
const read = (s, u, v, o) => { const a = Math.floor(u), b = Math.floor(v), fu = u - a, fv = v - b; for (let k = 0; k < 4; k++) { const p = a + (k & 1), q = b + (k >> 1); if (p < 0 || q < 0 || p >= s.w || q >= s.h) continue; const w = (k & 1 ? fu : 1 - fu) * (k >> 1 ? fv : 1 - fv), d = (q * s.w + p) * 4, al = (s.px[d + 3] / 255) * w; for (let c = 0; c < 3; c++) o[c] += s.px[d + c] * al; o[3] += al } }
const lin = Float32Array.from({ length: 256 }, (_, i) => { const c = i / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4 }), srgb = (v) => 255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055)
let total = 0
for (const [i, L] of LEVELS.entries()) {
  if (only && !only.split(',').includes(String(i))) continue
  const H = L.half, P = [[-H, -H], [H, -H], [-H, H], [H, H]].map(([a, b]) => merc(...geo(a, b), L.z)), [x0, y0] = [0, 1].map((k) => Math.floor(Math.min(...P.map((c) => c[k])))), [x1, y1] = [0, 1].map((k) => Math.floor(Math.max(...P.map((c) => c[k]))))
  const near = i < 4 ? await sheet('n', L.z, x0, y0, x1, y1) : null, z = Math.min(L.z, 16), k = 2 ** (L.z - z), wide = i > 1 ? await sheet('u', z, Math.floor(x0 / k), Math.floor(y0 / k), Math.floor(x1 / k), Math.floor(y1 / k)) : null, ux = Math.floor(x0 / k) * k, uy = Math.floor(y0 / k) * k
  if (lost) throw new Error(`${lost} map tiles could not be fetched, so air${i}.webp stays as it was. Run this again: what has arrived is kept.`)
  const px = Buffer.alloc(N * N * 3), a = [0, 0, 0, 0], b = [0, 0, 0, 0]
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) { // the first row is the far end of the avenues
    let R = 0, G = 0, B = 0, none = 0
    for (let q = 0; q < 4; q++) { const [tx, ty] = merc(...geo(((c + 0.25 + 0.5 * (q & 1)) / N - 0.5) * 2 * H, (0.5 - (r + 0.25 + 0.5 * (q >> 1)) / N) * 2 * H), L.z); a.fill(0); if (near) read(near, (tx - x0) * 256 - 0.5, (ty - y0) * 256 - 0.5, a); if (a[3] < 0.99 && wide) { b.fill(0); read(wide, ((tx - ux) / k) * 256 - 0.5, ((ty - uy) / k) * 256 - 0.5, b); if (b[3] > 0.01) for (let e = 0; e < 3; e++) a[e] += (b[e] / b[3]) * (1 - a[3]); else none += 1 - a[3] } R += lin[Math.min(255, a[0] | 0)]; G += lin[Math.min(255, a[1] | 0)]; B += lin[Math.min(255, a[2] | 0)] }
    // from a photograph in hard sunlight to the colour of the ground itself: shadows are lifted and lose their blue, white roofs come down
    R /= 4; G /= 4; B /= 4; const Y = Math.max(1e-4, 0.2126 * R + 0.7152 * G + 0.0722 * B), T = 0.52 * Y ** 0.5, dark = Math.max(0, Math.min(1, (0.09 - Y) / 0.07)), f = T / Y, d = (r * N + c) * 3
    const mix = (v, tint) => { const s = Y + (v * tint - Y) * (1.12 - 0.35 * dark); return Math.max(0, Math.min(255, Math.round(srgb(Math.min(1, Math.max(0, s) * f))))) }; px[d] = mix(R, 1 + 0.20 * dark); px[d + 1] = mix(G, 1 + 0.03 * dark); px[d + 2] = mix(B, 1 - 0.16 * dark); if (none > 2) { px[d] = 78; px[d + 1] = 98; px[d + 2] = 102 } // the open sea has no photographs
  }
  const im = await sharp(px, { raw: { width: N, height: N, channels: 3 } }).webp({ quality: 70, effort: 5 }).toBuffer(); fs.writeFileSync(`${out}/air${i}.webp`, im); total += im.length
  console.log(`air${i}`, `${((2 * H) / N).toFixed(2)} m a pixel,`, (im.length / 1e6).toFixed(2), 'MB, new tiles', got, 'missing', missing)
}
console.log((total / 1e6).toFixed(2), 'MB')
