// Turns the baked light atlases into web images, one set per time of day: full size for inside, small for the view from outside.
// usage: node build/lightmaps.mjs <work dir> <out dir> [PH ids]
import fs from 'node:fs'; import sharp from 'sharp'
const [work, out, ...ids] = process.argv.slice(2), TIMES = ['sunset', 'morning', 'night']
const floats = (file) => { const b = fs.readFileSync(file); return new Float32Array(b.buffer, b.byteOffset, b.length / 4) }
// Inside, colour and brightness are kept apart: rgb is the colour alone and alpha the fourth root of the brightness, which webp stores exactly. Together in one lossy picture, dark walls came out with pink and green stains.
function split(file, range) {
  const a = floats(file), n = a.length / 3, px = Buffer.alloc(n * 4), last = [1, 0.85, 0.7]
  let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647 - 0.5
  for (let i = 0; i < n; i++) {
    const c = [a[i * 3], a[i * 3 + 1], a[i * 3 + 2]], m = Math.max(...c)
    if (m / range > 1e-5) { for (let k = 0; k < 3; k++) last[k] = Math.max(0, c[k] / m); px[i * 4 + 3] = Math.max(1, Math.min(255, Math.min(1, m / range) ** 0.25 * 255 + r() * 0.9 + 0.5)) }
    for (let k = 0; k < 3; k++) px[i * 4 + k] = last[k] * 255 + 0.5 // unused places repeat the last colour, which is the easiest to store
  }
  return px
}
function picture(file, range) {
  const a = floats(file), px = Buffer.alloc(a.length)
  let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647 - 0.5 // a little dither keeps dark walls smooth
  for (let i = 0; i < a.length; i++) { const v = Math.min(1, a[i] / range), e = v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055; px[i] = Math.max(0, Math.min(255, e * 255 + r() * 0.9 + 0.5)) }
  return px
}
for (const f of fs.readdirSync(work).filter((f) => /^PH\w+_lm\.json$/.test(f))) {
  const id = f.slice(0, -8); if (ids.length && !ids.includes(id)) continue
  const { size, wall, far } = JSON.parse(fs.readFileSync(`${work}/${f}`)); if (!wall) { console.log(id, 'has no times of day yet, skipped'); continue } const kb = []
  for (const t of TIMES) {
    const im = (px, channels = 3) => sharp(px, { raw: { width: size, height: size, channels } }), inside = `${work}/${id}.${t}_lm.raw`, outside = `${work}/${id}.${t}_far.raw`
    await im(split(inside, wall[t]), 4).webp({ quality: 88, alphaQuality: 100, smartSubsample: true, exact: true, effort: 5 }).toFile(`${out}/${id}.${t}.webp`); await im(fs.existsSync(outside) ? picture(outside, far[t]) : picture(inside, wall[t])).resize(Math.min(768, size)).webp({ quality: 84 }).toFile(`${out}/${id}.${t}.small.webp`)
    kb.push(`${t} ${wall[t].toFixed(2)} ${(fs.statSync(`${out}/${id}.${t}.webp`).size / 1e3) | 0}+${(fs.statSync(`${out}/${id}.${t}.small.webp`).size / 1e3) | 0} kB`)
  }
  console.log(id, size, kb.join(', '))
}
