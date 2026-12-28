// Makes the picture of the river's surface: how steep small wind waves are, on a tile that repeats without a seam. Red and green: the slope to the east and to the south, 128 is level, the ends are three times the usual slope.
// usage: node build/waves.mjs [public/tex]
import sharp from 'sharp'
const out = process.argv[2] ?? 'public/tex', N = 512, TILE = 61 /* metres the tile is meant for */, PEAK = 7.5 /* metres from crest to crest of the largest waves: the river is too narrow for longer ones */, WIND = [0.83, 0.56]
const rng = ((s) => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 })(2911), gauss = () => Math.sqrt(-2 * Math.log(1 - rng())) * Math.cos(2 * Math.PI * rng())
// heights as a sum of waves in all directions, most of them with the wind (after Phillips); each has a partner that runs the other way, so that the sum is real
const re = new Float64Array(N * N), im = new Float64Array(N * N), wave = (i) => (2 * Math.PI * (i < N / 2 ? i : i - N)) / TILE, k0 = (2 * Math.PI) / PEAK, H = new Map()
for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
  const kx = wave(x), ky = wave(y), k = Math.hypot(kx, ky), mx = (N - x) % N, my = (N - y) % N; if (!k || x === N / 2 || y === N / 2 || H.has(my * N + mx)) continue
  const c = (kx * WIND[0] + ky * WIND[1]) / k, a = Math.sqrt((Math.exp(-1.25 * (k0 / k) ** 2) / k ** 4) * (0.12 + 0.88 * c * c)) * Math.exp(-((k * 0.16) ** 2)); H.set(y * N + x, [gauss() * a, gauss() * a, kx, ky])
}
for (const [at, [a, b, kx, ky]] of H) { // slope = i * k * height; east goes into the real part of the sum, south into the imaginary one
  const x = at % N, y = (at / N) | 0, other = ((N - y) % N) * N + ((N - x) % N), add = (i, hr, hi, p, q) => { const ex = [-hi * p, hr * p], ey = [-hi * q, hr * q]; re[i] += ex[0] - ey[1]; im[i] += ex[1] + ey[0] }; add(at, a, b, kx, ky); add(other, a, -b, -kx, -ky)
}
function fft(r, i, from, step) { // in place, one row or column
  for (let a = 1, b = 0; a < N; a++) { let bit = N >> 1; for (; b & bit; bit >>= 1) b ^= bit; b ^= bit; if (a < b) { const p = from + a * step, q = from + b * step;[r[p], r[q]] = [r[q], r[p]];[i[p], i[q]] = [i[q], i[p]] } }
  for (let len = 2; len <= N; len <<= 1) for (let a = 0; a < N; a += len) for (let k = 0; k < len / 2; k++) { const w = (2 * Math.PI * k) / len, c = Math.cos(w), s = Math.sin(w), p = from + (a + k) * step, q = p + (len / 2) * step, x = r[q] * c - i[q] * s, y = r[q] * s + i[q] * c; r[q] = r[p] - x; i[q] = i[p] - y; r[p] += x; i[p] += y }
}
for (let y = 0; y < N; y++) fft(re, im, y * N, 1); for (let x = 0; x < N; x++) fft(re, im, x, N)
const usual = Math.sqrt((re.reduce((a, v) => a + v * v, 0) + im.reduce((a, v) => a + v * v, 0)) / (2 * N * N)), byte = (v) => Math.max(0, Math.min(255, Math.round(128 + (v / usual / 3) * 127))), px = Buffer.alloc(N * N * 3)
for (let i = 0; i < N * N; i++) { px[i * 3] = byte(re[i]); px[i * 3 + 1] = byte(im[i]); px[i * 3 + 2] = 128 }
const info = await sharp(px, { raw: { width: N, height: N, channels: 3 } }).webp({ quality: 88, smartSubsample: true }).toFile(`${out}/waves.webp`); console.log('waves.webp', (info.size / 1024).toFixed(0) + ' kB')
