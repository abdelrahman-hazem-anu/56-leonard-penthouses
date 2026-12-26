// Wall finishes, one for every home. Most start from real walls scanned by Poly Haven; they are laid out over about four
// metres, with patches that take turns, so the same stain is not seen again and again. Also: stone slabs and glazed tiles.
// Picture row 0 ends up at the bottom of a wall.
// Wants <poly haven dir>/textures/<id>/{diff,nor,disp,ao}2.jpg: colour, normal (OpenGL), height and shade maps at 2K, for every id given to scan() below.
import fs from 'node:fs'; import sharp from 'sharp'

export function walls({ ph, out, jobs, average, rng }) {
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), step = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v) }, mix = (a, b, t) => a + (b - a) * t
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), wrap = (v, n) => ((v % n) + n) % n
  // smooth noise that repeats after px by py cells
  function noise(seed) {
    const r = rng(seed), g = Float32Array.from({ length: 65536 }, () => r())
    return (x, y, px, py = px) => { const xi = Math.floor(x), yi = Math.floor(y), f = x - xi, h = y - yi, u = f * f * (3 - 2 * f), v = h * h * (3 - 2 * h), a = wrap(xi, px) & 255, b = wrap(xi + 1, px) & 255, c = (wrap(yi, py) & 255) << 8, d = (wrap(yi + 1, py) & 255) << 8; return (g[c + a] * (1 - u) + g[c + b] * u) * (1 - v) + (g[d + a] * (1 - u) + g[d + b] * u) * v }
  }
  const fbm = (n, x, y, px, py, o) => { let s = 0, a = 0.5, t = 0; for (let i = 0; i < o; i++) { s += a * n(x + i * 17, y + i * 31, px, py); t += a; x *= 2; y *= 2; px *= 2; py *= 2; a *= 0.5 } return s / t }
  // a scan as brightness around 1, slopes, and height around 0
  async function scan(id, n) {
    const dir = `${ph}/textures/${id}/`, get = (k) => sharp(dir + k + '2.jpg').resize(n, n), [d, g, h, a] = await Promise.all([get('diff').removeAlpha().raw().toBuffer(), get('nor').removeAlpha().raw().toBuffer(), get('disp').greyscale().raw().toBuffer(), get('ao').greyscale().raw().toBuffer()])
    const N = n * n, S = { n, L: new Float32Array(N), C: new Float32Array(N * 3), x: new Float32Array(N), y: new Float32Array(N), h: new Float32Array(N), a: new Float32Array(N) }; let ml = 0, mh = 0
    for (let i = 0; i < N; i++) { S.L[i] = 0.3 * d[i * 3] + 0.59 * d[i * 3 + 1] + 0.11 * d[i * 3 + 2]; ml += S.L[i]; mh += h[i] } ml /= N; mh /= N
    for (let i = 0; i < N; i++) { for (let k = 0; k < 3; k++) S.C[i * 3 + k] = d[i * 3 + k] / Math.max(8, S.L[i]); S.L[i] /= ml; const nz = Math.max(0.2, g[i * 3 + 2] / 127.5 - 1); S.x[i] = (g[i * 3] / 127.5 - 1) / nz; S.y[i] = (g[i * 3 + 1] / 127.5 - 1) / nz; S.h[i] = (h[i] - mh) / 255; S.a[i] = a[i] / 255 }
    return S
  }
  const field = (N) => ({ n: N, L: new Float32Array(N * N), x: new Float32Array(N * N), y: new Float32Array(N * N), h: new Float32Array(N * N), a: new Float32Array(N * N) })
  // four shifted and mirrored copies take turns; where two meet the higher one lies on top, like one sweep of the trowel over another
  function spread(S, N, seed, cells = 5, soft = 0.035) {
    const o = field(N), r = rng(seed), n = noise(seed + 1), K = [[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([fx, fy]) => ({ fx, fy, ox: (r() * S.n) | 0, oy: (r() * S.n) | 0 })), w = [0, 0, 0, 0], at = [0, 0, 0, 0]
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      let top = -9; for (let k = 0; k < 4; k++) { const q = K[k]; at[k] = wrap(y * q.fy + q.oy, S.n) * S.n + wrap(x * q.fx + q.ox, S.n); w[k] = fbm(n, (x / N) * cells + k * 13, (y / N) * cells + k * 29, cells, cells, 3) + S.h[at[k]] * 0.35; top = Math.max(top, w[k]) }
      let sum = 0; for (let k = 0; k < 4; k++) { w[k] = Math.exp((w[k] - top) / soft); sum += w[k] }
      const i = y * N + x; for (let k = 0; k < 4; k++) { const f = w[k] / sum, j = at[k]; if (f < 0.004) continue; o.L[i] += S.L[j] * f; o.x[i] += S.x[j] * f * K[k].fx; o.y[i] += S.y[j] * f * K[k].fy; o.h[i] += S.h[j] * f; o.a[i] += S.a[j] * f }
    }
    return o
  }
  function blur(h, N, r) { // running mean that wraps round, along the rows and then the columns
    const a = new Float32Array(N * N), b = new Float32Array(N * N), w = 2 * r + 1
    for (let y = 0; y < N; y++) { let s = 0; for (let k = -r; k <= r; k++) s += h[y * N + wrap(k, N)]; for (let x = 0; x < N; x++) { a[y * N + x] = s / w; s += h[y * N + wrap(x + r + 1, N)] - h[y * N + wrap(x - r, N)] } }
    for (let x = 0; x < N; x++) { let s = 0; for (let k = -r; k <= r; k++) s += a[wrap(k, N) * N + x]; for (let y = 0; y < N; y++) { b[y * N + x] = s / w; s += a[wrap(y + r + 1, N) * N + x] - a[wrap(y - r, N) * N + x] } }
    return b
  }
  const slopes = (o, h, k) => { const N = o.n; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x; o.x[i] -= (h[y * N + wrap(x + 1, N)] - h[y * N + wrap(x - 1, N)]) * k; o.y[i] += (h[wrap(y + 1, N) * N + x] - h[wrap(y - 1, N) * N + x]) * k } }
  async function save(id, o, colour, k = 1, small = 0, q = 82) { // colour(i, x, y) gives 0..255 numbers
    const N = o.n, px = Buffer.alloc(N * N * 3), nr = Buffer.alloc(N * N * 3), c = [0, 0, 0]
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x, gx = o.x[i] * k, gy = o.y[i] * k, l = Math.hypot(gx, gy, 1); colour(i, x, y, c); for (let m = 0; m < 3; m++) px[i * 3 + m] = clamp(c[m], 0, 255); nr[i * 3] = 127.5 + (gx / l) * 127; nr[i * 3 + 1] = 127.5 + (gy / l) * 127; nr[i * 3 + 2] = 127.5 + 127 / l }
    const raw = { raw: { width: N, height: N, channels: 3 } }, buf = await sharp(px, raw).webp({ quality: q }).toBuffer(); fs.writeFileSync(`${out}/${id}.webp`, buf); await average(buf, id); const m = sharp(nr, raw); await (small ? m.resize(small) : m).webp({ quality: 88 }).toFile(`${out}/${id}_n.webp`)
  }
  const tones = (...list) => { const P = list.map(rgb); return (t, c, g = 1) => { t = clamp(t) * (P.length - 1); const i = Math.min(P.length - 2, t | 0), f = t - i; for (let m = 0; m < 3; m++) c[m] = mix(P[i][m], P[i + 1][m], f) * g } }

  // sweeps of a steel trowel: each leaves a flat, slightly tilted field and a soft ridge where it stopped
  function trowel(N, count, seed, { L: [la, lb], B: [ba, bb], ridge, tilt, dark }) {
    const r = rng(seed), h = new Float32Array(N * N), tone = new Float32Array(N * N)
    for (let k = 0; k < count; k++) {
      const cx = r() * N, cy = r() * N, a = r() * Math.PI * 2, L = la + r() * (lb - la), B = ba + r() * (bb - ba), bend = (r() - 0.5) * 0.0042, c = Math.cos(a), s = Math.sin(a), tx = (r() - 0.5) * tilt * 0.4, ty = (r() - 0.5) * tilt, base = (r() - 0.5) * 1.5, dk = (r() - 0.5) * dark, R = Math.ceil(L * 1.15), z = h[(cy | 0) * N + (cx | 0)] * 0.6
      for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) {
        const u = i * c + j * s, v = -i * s + j * c + bend * u * u; if (Math.abs(u) > L || Math.abs(v) > B) continue
        const eu = 1 - Math.abs(u) / L, ev = 1 - Math.abs(v) / B, m = Math.min(1, Math.min(eu * 4, ev * 2.6)), w = m * m * (3 - 2 * m) * 0.86, at = wrap((cy | 0) + j, N) * N + wrap((cx | 0) + i, N), rd = ridge * (1.7 * Math.exp(-((1 - ev - 0.8) ** 2) / 0.026) * (v > 0 ? 1 : 0.3) + Math.exp(-((u / L - 0.86) ** 2) / 0.012))
        h[at] = h[at] * (1 - w) + (z + base + tx * u + ty * v) * w + rd * Math.min(1, ev * 4) * Math.min(1, eu * 6); tone[at] = tone[at] * (1 - w) + (dk + rd * 0.012) * w
      }
    }
    return { h, tone }
  }
  // strokes of a wide brush, criss-cross, with the lines of its bristles
  function brush(N, count, seed, L0, B0) {
    const r = rng(seed), h = new Float32Array(N * N), tone = new Float32Array(N * N)
    for (let k = 0; k < count; k++) {
      const cx = (r() * N) | 0, cy = (r() * N) | 0, a = (r() < 0.5 ? 0.7 : 2.4) + (r() - 0.5) * 0.9, L = L0 * (0.6 + r() * 0.8), B = B0 * (0.7 + r() * 0.6), c = Math.cos(a), s = Math.sin(a), bend = (r() - 0.5) * 0.003, dk = r() - 0.5, R = Math.ceil(Math.hypot(L, B)), hair = Float32Array.from({ length: Math.ceil(B * 2) + 3 }, () => r() - 0.5)
      for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) {
        const u = i * c + j * s, v = -i * s + j * c + bend * u * u; if (Math.abs(u) > L || Math.abs(v) > B) continue
        const q = v + B, f = q | 0, line = mix(hair[f], hair[f + 1], q - f), w = step(0, 0.35, 1 - Math.abs(u) / L + line * 0.25) * step(0, 0.3, 1 - Math.abs(v) / B) * 0.7, at = wrap(cy + j, N) * N + wrap(cx + i, N)
        h[at] = h[at] * (1 - w) + (line * 1.7 + dk * 0.5) * w; tone[at] = tone[at] * (1 - w) + (dk + line * 0.55) * w
      }
    }
    return { h, tone }
  }

  // ---- 60: polished Venetian plaster, burnished until the sweeps shine
  jobs.push(async () => {
    const N = 1536, o = spread(await scan('yellow_plaster', 768), N, 601, 5), t = trowel(N, 620, 602, { L: [90, 230], B: [34, 84], ridge: 0.9, tilt: 0.075, dark: 1 }), n = noise(603), pal = tones('#ab9474', '#c9b497', '#ddcfb8', '#ece2d1')
    slopes(o, t.h, 0.24); await save('wall_venetian', o, (i, x, y, c) => pal(0.58 + (o.L[i] - 1) * 0.95 + t.tone[i] * 0.46 + (fbm(n, (x / N) * 4, (y / N) * 4, 4, 4, 5) - 0.5) * 0.8, c), 1)
  })
  // ---- 59: concrete cast in panels against rough boards, with a joint round every panel and the holes of the ties
  jobs.push(async () => {
    const N = 1536, H = N / 2, S = await scan('concrete_wall_007', H), n = noise(591), o = field(N), h = new Float32Array(N * N), T = [[1, 1, 1], [-1, 1, 0.93], [-1, -1, 1.05], [1, -1, 0.97]]
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const p = (y >= H ? 2 : 0) + (x >= H ? 1 : 0), [fx, fy, g] = T[p], u = x % H, v = y % H, j = wrap(v * fy + p * 131, H) * H + wrap(u * fx + p * 211, H), i = y * N + x, e = Math.min(u, v, H - 1 - u, H - 1 - v), gap = step(3.4, 1.6, e)
      let hole = 0; for (const a of [0.25, 0.75]) for (const b of [0.25, 0.75]) hole = Math.max(hole, step(8.5, 6.5, Math.hypot(u - a * H, v - b * H)))
      o.x[i] = S.x[j] * fx * 1.5; o.y[i] = S.y[j] * fy * 1.5; o.L[i] = (1 + (S.L[j] - 1) * 1.35) * g * (0.35 + 0.65 * S.a[j]) * (1 - 0.62 * Math.max(gap, hole * 0.95)) * (1 + (fbm(n, (x / N) * 5, (y / N) * 5, 5, 5, 4) - 0.5) * 0.3); h[i] = -6 * gap - 9 * hole
    }
    slopes(o, h, 0.16); await save('wall_form', o, (i, x, y, c) => { const q = 150 * o.L[i]; c[0] = q; c[1] = q * 0.985; c[2] = q * 0.95 }, 1)
  })
  // ---- 58: clay laid on by hand
  jobs.push(async () => {
    const N = 2048, o = spread(await scan('clay_plaster', 1024), N, 581, 6, 0.045), n = noise(582), low = blur(o.h, N, 18), wide = blur(o.a, N, 14), pit = o.a.map((a, i) => a - wide[i]), pal = tones('#a8856a', '#bf9d80', '#d1b49a', '#dfc9b3') // pit: holes, cracks and bits of straw, which only show in the shade map of the scan
    slopes(o, pit, 1.7)
    await save('wall_clay', o, (i, x, y, c) => pal(0.52 + (o.L[i] - 1) * 1.1 + (o.h[i] - low[i]) * 1.7 + pit[i] * 2 + (fbm(n, (x / N) * 4, (y / N) * 4, 4, 4, 5) - 0.5) * 0.7, c, 1 + clamp(pit[i] * 3, -0.6, 0.08)), 0.9, 1536, 86)
  })
  // ---- 57: white painted boards, floor to ceiling
  jobs.push(async () => {
    const n0 = 768, N = 1536, S = await scan('white_planks_clean', n0), o = field(N), r = rng(571), n = noise(572), col = new Float32Array(n0); for (let i = 0; i < n0 * n0; i++) col[i % n0] += S.a[i] / n0
    const mean = col.reduce((a, b) => a + b) / n0, low = Math.min(...col), cut = []; for (let x = 0; x < n0; x++) { let best = true; for (let k = -9; k <= 9; k++) if (col[wrap(x + k, n0)] < col[x]) best = false; if (best && col[x] < mean - (mean - low) * 0.3) cut.push(x) } // the grooves are the darkest columns
    const board = (x) => { let b = cut.length - 1; for (let k = 0; k < cut.length; k++) if (x >= cut[k]) b = k; return b }, of = Array.from({ length: n0 }, (_, x) => board(x)), give = Array.from({ length: cut.length * 2 }, () => ({ y: (r() * n0) | 0, t: (r() - 0.5) * 0.075, f: r() < 0.5 ? -1 : 1 })); walls.boards = cut.length
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = x % n0, g = give[of[u] + (x >= n0 ? cut.length : 0)], j = wrap(y * g.f + g.y, n0) * n0 + u, i = y * N + x; o.x[i] = S.x[j] * 1.5; o.y[i] = S.y[j] * g.f * 1.5; o.L[i] = (1 + (S.L[j] - 1) * 0.9 + g.t) * (0.25 + 0.75 * S.a[j]) * (1 + (fbm(n, (x / N) * 40, (y / N) * 5, 40, 5, 3) - 0.5) * 0.07) }
    await save('wall_board', o, (i, x, y, c) => { const q = 224 * o.L[i]; c[0] = q; c[1] = q * 0.992; c[2] = q * 0.968 })
  })
  // ---- 56: plaster combed level while wet
  jobs.push(async () => {
    const N = 1536, S = await scan('brushed_concrete_03', 768), o = field(N), n = noise(561), pal = tones('#6b675b', '#8c887b', '#a9a596', '#bdb9aa')
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = x / N, v = y / N, sway = (fbm(n, u * 3, v * 3, 3, 3, 3) - 0.5) * 34, k = n(u * 4 + 9, v * 10 + 3, 4, 10) > 0.5 ? 0 : 331, j = wrap(Math.round(y + sway), 768) * 768 + wrap(x + k, 768), i = y * N + x; o.x[i] = S.x[j]; o.y[i] = S.y[j] * 1.6; o.h[i] = S.h[j]; o.L[i] = S.L[j] }
    const low = blur(o.h, N, 7); await save('wall_comb', o, (i, x, y, c) => pal(0.52 + (o.L[i] - 1) * 0.6 + (o.h[i] - low[i]) * 3 + (fbm(n, (x / N) * 4 + 40, (y / N) * 4, 4, 4, 5) - 0.5) * 0.95, c), 1)
  })
  // ---- 55: brick under many coats of white paint
  jobs.push(async () => {
    const N = 1024, S = await scan('whitewashed_brick', N), n = noise(551), fill = blur(S.h, N, 2), low = blur(S.h, N, 16), o = field(N); o.x.set(S.x); o.y.set(S.y)
    await save('wall_brick', o, (i, x, y, c) => { const q = 226 * (0.56 + 0.44 * S.a[i]) * (1 + (S.L[i] - 1) * 0.16) * (1 + clamp((fill[i] - low[i]) * 0.55, -0.2, 0.04)) * (1 + (fbm(n, (x / N) * 7, (y / N) * 7, 7, 7, 4) - 0.5) * 0.12); c[0] = q; c[1] = q * 0.988; c[2] = q * 0.955 }, 1.05, 0, 84)
  })
  // ---- 54: rammed earth, tamped down layer by layer
  jobs.push(async () => {
    const N = 1536, S = await scan('concrete_layers_02', 768), G = await scan('clay_plaster', 768), r = rng(541), n = noise(542), o = field(N), h = new Float32Array(N * N), P = ['#cbb08a', '#c4a67e', '#bd9c74', '#d2ba97', '#b48f67', '#c8ab83', '#c0a078', '#d6c1a0'].map(rgb), px = new Float32Array(N * N * 3), lay = []
    for (let y = 0; y < N - 20; ) { const t = 26 + r() * 40; lay.push({ y, c: ((q, g) => q.map((v) => v * g))(P[(r() * P.length) | 0], 0.95 + r() * 0.1), out: (r() - 0.5) * 5, faint: r(), ox: (r() * 768) | 0, oy: (r() * 768) | 0, wet: r() }); y += t }
    const K = lay.length; for (let k = 0; k < K; k++) lay[k].t = (k + 1 < K ? lay[k + 1].y : N) - lay[k].y
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const u = x / N, v = y / N, i = y * N + x, w = wrap(y + (fbm(n, u * 5, v * 2, 5, 2, 4) - 0.5) * 34 + (n(u * 70, v * 8, 70, 8) - 0.5) * 3, N); let k = 0; while (k + 1 < K && lay[k + 1].y <= w) k++
      const l = lay[k], q = (w - l.y) / l.t, e = Math.min(w - l.y, l.y + l.t - w), j = wrap(y + l.oy, 768) * 768 + wrap(x + l.ox, 768), sand = n(u * 256, v * 256, 256) - 0.5, seam = Math.exp(-(e * e) / 6) * (0.35 + 0.65 * l.faint) * step(0.25, 0.5, n(u * 9 + k * 3, v * 9, 9)), loose = step(0.6, 0, q), grit = n(u * 190 + 31, v * 190 + 7, 190) - 0.5
      const g = (0.92 + 0.13 * q) * (1 + (S.L[j] - 1) * 0.55) * (1 + sand * (0.16 + 0.16 * loose) + grit * 0.14) * (1 - 0.24 * seam) * (1 + (fbm(n, u * 5 + 20, v * 9, 5, 9, 5) - 0.5) * 0.42); for (let m = 0; m < 3; m++) px[i * 3 + m] = l.c[m] * g
      h[i] = l.out * 0.7 - 3 * seam + sand * (1.6 + 2.6 * loose) + grit * 2 + (n(u * 110, v * 110, 110) - 0.5) * 2 * loose; o.x[i] = S.x[j] * 1.2 + G.x[j] * 0.35; o.y[i] = S.y[j] * 1.2 + G.y[j] * 0.35
    }
    for (let k = 0; k < 5200; k++) { // stones, most of them near the bottom of a layer
      const l = lay[(r() * K) | 0], cx = (r() * N) | 0, cy = wrap(Math.round(l.y + l.t * r() ** 2.2 * 0.8), N), R = 1.3 + 4.6 * r() ** 3.2, f = 0.6 + r() * 0.5, tone = r() < 0.5 ? 0.8 + r() * 0.16 : 1.05 + r() * 0.12, grey = r() * 0.6, B = Math.ceil(R / f)
      for (let b = -B; b <= B; b++) for (let a = -B; a <= B; a++) { const d = Math.hypot(a * f, b) / R; if (d > 1) continue; const i = wrap(cy + b, N) * N + wrap(cx + a, N), w = step(1, 0.7, d), m0 = (px[i * 3] + px[i * 3 + 1] + px[i * 3 + 2]) / 3; for (let m = 0; m < 3; m++) px[i * 3 + m] = mix(px[i * 3 + m], mix(px[i * 3 + m], m0, grey) * tone, w); h[i] = mix(h[i], h[i] + Math.sqrt(1 - d * d) * R * 0.7, w) }
    }
    slopes(o, h, 0.17); await save('wall_earth', o, (i, x, y, c) => { c[0] = px[i * 3]; c[1] = px[i * 3 + 1]; c[2] = px[i * 3 + 2] })
  })
  // ---- 53: plaster with the fine weave of a linen float, above panelled wood
  jobs.push(async () => {
    const N = 1024, S = await scan('plastered_wall', N), n = noise(531), low = blur(S.h, N, 6), o = field(N); o.x.set(S.x); o.y.set(S.y); const pal = tones('#bdb5a6', '#d0c9bb', '#dcd5c9', '#e9e4d9')
    await save('wall_linen', o, (i, x, y, c) => pal(0.62 + (S.L[i] - 1) * 1.6 + (S.h[i] - low[i]) * 1.6 + (fbm(n, (x / N) * 4, (y / N) * 4, 4, 4, 5) - 0.5) * 0.5, c), 1.5)
  })
  // ---- 52A: plaster swept round in arcs with a stiff brush
  jobs.push(async () => {
    const N = 1536, o = spread(await scan('patterned_clay_plaster', 768), N, 521, 4, 0.03), n = noise(522), pal = tones('#ab9371', '#c4af8e', '#d5c5a9', '#e4d8c2')
    slopes(o, o.L, 2.2); await save('wall_sweep', o, (i, x, y, c) => pal(0.56 + (o.L[i] - 1) * 1.9 + (fbm(n, (x / N) * 4, (y / N) * 4, 4, 4, 5) - 0.5) * 0.6, c), 1.1)
  })
  // ---- 52B: limewash, brushed on criss-cross and never quite even
  jobs.push(async () => {
    const N = 1536, S = await scan('plastered_wall_03', N), b = brush(N, 2300, 523, 105, 30), n = noise(524), o = field(N), pal = tones('#74889a', '#93a6b5', '#b3c2cc', '#d3dce0'); o.x.set(S.x); o.y.set(S.y); slopes(o, b.h, 0.34)
    await save('wall_lime', o, (i, x, y, c) => pal(0.5 + (S.L[i] - 1) * 1.0 + b.tone[i] * 0.42 + (fbm(n, (x / N) * 3, (y / N) * 3, 3, 3, 5) - 0.5) * 0.9, c))
  })
  // the grain that is still there when one stands right in front of a wall
  jobs.push(async () => { await sharp(`${ph}/textures/plastered_wall/nor2.jpg`).resize(512, 512).webp({ quality: 88 }).toFile(`${out}/grain_n.webp`) })

  // ---- slim glazed tiles, upright: every one is a little rounded, a little crooked, and took the glaze in its own way
  jobs.push(async () => {
    const N = 1024, W = 32, T = 128, r = rng(777), n = noise(778), o = field(N), h = new Float32Array(N * N), cell = Array.from({ length: (N / W) * (N / T) }, () => ({ t: 0.88 + r() * 0.18, a: (r() - 0.5) * 0.05, b: (r() - 0.5) * 0.035, z: (r() - 0.5) * 1.2, p: r() * 9 })), G = new Float32Array(N * N)
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const q = cell[((y / T) | 0) * (N / W) + ((x / W) | 0)], u = (x % W) + 0.5, v = (y % T) + 0.5, e = Math.min(u, W - u, v, T - v), k = step(1.1, 2.6, e), i = y * N + x, edge = step(8, 2, e), m = u / W - 0.5; h[i] = k * (5 + 3.2 * (1 - 4 * m * m) - 2.2 * edge ** 2 + q.z) + (n((x / N) * 60 + q.p, (y / N) * 26, 60, 26) - 0.5) * 1.1 * k; o.x[i] = q.a * k; o.y[i] = q.b * k; G[i] = k * q.t * (1 - 0.24 * edge + 0.05 * (n((x / N) * 90, (y / N) * 30 + q.p, 90, 30) - 0.5)) + (1 - k) * 0.46 }
    slopes(o, h, 0.10); await save('tile', o, (i, x, y, c) => { c[0] = c[1] = c[2] = 236 * G[i] }, 1, 0, 86)
  })

  // ---- stone: veins run along bent lines, thicken, thin out and branch, sharp on one side and soft on the other. The plain
  // stone repeats without a seam; the slab version is two sheets side by side with a fine joint round each
  const STONE = { // runs: turns across and up, bend, width in mm, strength, how often it is there
    marble_white: { s: 11, base: ['#bdbab4', '#d2cfc9', '#e0ddd7', '#e9e6e1'], vein: '#6f6d6a', tint: '#a58a5f', runs: [[1, 2, 0.8, 15, 0.85, 0.5], [2, 3, 1.0, 7, 0.75, 0.46], [3, 5, 1.2, 3.4, 0.6, 0.44], [-3, 4, 1.3, 2.6, 0.55, 0.5], [6, 7, 1.7, 1.7, 0.5, 0.48], [-7, 9, 1.9, 1.4, 0.4, 0.5]], cloud: 0.95, halo: -0.5 },
    marble_black: { s: 23, base: ['#0b0c0e', '#121417', '#1a1c20', '#25272c'], vein: '#ddd6c8', tint: '#c39c5e', runs: [[1, 2, 0.9, 6, 0.92, 0.52], [2, -3, 1.1, 3, 0.8, 0.5], [4, 3, 1.4, 1.9, 0.66, 0.5], [-5, 6, 1.6, 1.5, 0.52, 0.48], [8, 5, 1.9, 1.2, 0.42, 0.5], [11, -7, 4.4, 1, 0.32, 0.55], [13, 12, 5.6, 0.9, 0.28, 0.54]], cloud: 1.0, halo: 0.05, crisp: 1 },
    marble_green: { s: 37, base: ['#06110c', '#0d2219', '#163629', '#244b3b', '#3a6752'], vein: '#8bab98', tint: '#b9cab4', runs: [[2, 3, 1.0, 5, 0.6, 0.5], [-3, 4, 1.3, 2.4, 0.5, 0.48], [5, 4, 1.5, 1.6, 0.42, 0.48], [9, 8, 2, 1.2, 0.36, 0.5]], cloud: 0.7, halo: 0.05, crisp: 1, net: '#6f9a84' },
  }
  const heaps = (f, s) => { const r = rng(s); return Array.from({ length: f * f }, () => [r(), r(), r()]) } // one point and one shade for every piece
  const pieces = (P, f, x, y, o) => { // o: how far it is to the next piece, the shade of this one
    const u = x * f, v = y * f, a = Math.floor(u), b = Math.floor(v); let d1 = 9, d2 = 9; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const c = P[wrap(b + j, f) * f + wrap(a + i, f)], d = Math.hypot(a + i + c[0] - u, (b + j + c[1] - v) * 1.35); if (d < d1) { d2 = d1; d1 = d; o[1] = c[2] } else if (d < d2) d2 = d } o[0] = (d2 - d1) / 2
  }
  const P1 = heaps(8, 71), P2 = heaps(23, 72), P3 = heaps(61, 73), q1 = [0, 0], q2 = [0, 0], q3 = [0, 0]
  for (const id in STONE) jobs.push(async () => {
    const N = 1280, q = STONE[id], mm = N / 3200, n = noise(q.s), pal = tones(...q.base), V = rgb(q.vein), T = rgb(q.tint), W = q.net && rgb(q.net), F = new Float32Array(N * N * 3), c = [0, 0, 0], X = new Float32Array(N * N), Y = new Float32Array(N * N), D = new Float32Array(N * N), A = new Float32Array(N * N), H = new Float32Array(N * N), G = new Float32Array(N * N)
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = x / N, v = y / N, i = y * N + x; X[i] = fbm(n, u * 3, v * 3, 3, 3, 6) - 0.5; Y[i] = fbm(n, u * 3 + 50, v * 3 + 9, 3, 3, 6) - 0.5; D[i] = fbm(n, u * 18 + 5, v * 18 + 70, 18, 18, 4) - 0.5 }
    q.runs.forEach(([p1, p2, bend, wide, amt, often], k) => {
      const own = Math.hypot(p1, p2) / N // how steeply this run climbs by itself: where it hardly climbs a vein would close into a ring
      const turn = (x, y) => { const i = wrap(y, N) * N + wrap(x, N); return (p1 * x + p2 * y) / N + bend * 1.3 * (k % 2 ? Y[i] : X[i]) + D[i] * 0.05 + k * 0.37 }
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const u = x / N, v = y / N, i = y * N + x, p = turn(x, y), g = Math.hypot(turn(x + 2, y) - turn(x - 2, y), turn(x, y + 2) - turn(x, y - 2)) / 4, d = (p - Math.floor(p) - 0.5) / Math.max(g, 0.0005) / mm // distance to the vein in millimetres
        if (Math.abs(d) > wide * 14) continue; const life = step(often - 0.12, often + 0.1, fbm(n, u * 3 + k * 23, v * 3 + 31 * k, 3, 3, 4)) * step(0.6 * own, 1.05 * own, g), w = Math.max(1.1 / mm, wide * (0.25 + 2 * n(u * 11 + k * 7, v * 11 + 60, 11) ** 2)), r = Math.abs(d + (n(u * 110 + k * 5, v * 110 + 9, 110) - 0.5) * w * 0.9) / w, a = q.crisp ? step(1.7, 0.7, r) * (0.55 + 0.45 * step(0.25, 0.6, n(u * 46 + 8, v * 46 + k, 46))) : d > 0 ? Math.exp(-((d / w) ** 2)) : Math.exp(-((-d / (w * 1.9)) ** 1.15)) // on dark stone a vein has two clean edges; a soft one would seem to glow
        A[i] = Math.max(A[i], a * life * amt); H[i] = Math.max(H[i], Math.exp(-((d / (wide * 6)) ** 2)) * life * amt * n(u * 13 + 3, v * 13 + k, 13)); if (k < 3) G[i] = Math.max(G[i], Math.exp(-(((d + w * 2) / (w * 1.8)) ** 2)) * life)
      }
    })
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = x / N, v = y / N, i = y * N + x, cl = fbm(n, u * 4 + X[i] * 2.4 + 20, v * 4 + Y[i] * 2.4, 4, 4, 6) - 0.5, m = n(u * 5 + 77, v * 5, 5); let more = 0, net = 0
      if (W) { // serpentine: rock that broke into pieces, each a little different, and grew together again along pale seams
        const a = X[i] * 0.34 + (fbm(n, u * 22 + 3, v * 22 + 8, 22, 22, 4) - 0.5) * 0.045, b = Y[i] * 0.34 + (fbm(n, u * 22 + 60, v * 22 + 31, 22, 22, 4) - 0.5) * 0.045, there = step(0.36, 0.60, fbm(n, u * 5 + 40, v * 5 + 13, 5, 5, 3)), many = step(0.42, 0.66, fbm(n, u * 7 + 11, v * 7 + 52, 7, 7, 3))
        pieces(P1, 8, u + a, v + b, q1); pieces(P2, 23, u + a * 1.15, v + b * 1.15, q2); pieces(P3, 61, u + a * 1.3, v + b * 1.3, q3)
        more = (q1[1] - 0.5) * 0.42 + (q2[1] - 0.5) * 0.5 + (q3[1] - 0.5) * 0.22 * many + (fbm(n, u * 48 + 7, v * 48 + 2, 48, 48, 4) - 0.5) * 0.62 + (n(u * 300 + 9, v * 300, 300) - 0.5) * 0.16
        const seam = (d, f, wide) => step(1.25, 0.55, (d / f) * 3200 / wide) // the way to the next piece in millimetres against the width of the seam
        net = Math.min(0.92, Math.max(seam(q1[0], 8, 3 + 9 * n(u * 19 + 4, v * 19, 19) ** 2) * 0.85 * (0.25 + 0.75 * there), seam(q2[0], 23, 2.6 + 3.4 * n(u * 31 + 4, v * 31, 31) ** 2) * 0.62 * there, seam(q3[0], 61, 2.5) * 0.36 * many) * (0.6 + 0.4 * n(u * 70, v * 70 + 5, 70)))
      }
      pal(0.58 + cl * q.cloud + D[i] * 0.3 + H[i] * q.halo + more, c); if (W) for (let k = 0; k < 3; k++) c[k] = mix(c[k], W[k], net); for (let k = 0; k < 3; k++) F[i * 3 + k] = mix(mix(c[k], T[k], G[i] * 0.3 * m), V[k], A[i] * 0.92) }
    const plain = Buffer.alloc(N * N * 3); for (let i = 0; i < plain.length; i++) plain[i] = clamp(F[i], 0, 255); const buf = await sharp(plain, { raw: { width: N, height: N, channels: 3 } }).webp({ quality: 88 }).toBuffer(); fs.writeFileSync(`${out}/${id}.webp`, buf); await average(buf, id)
    await slab(id, N, F, null)
  })
  async function slab(id, N, F, S) {
    const H = N / 2, o = field(N), h = new Float32Array(N * N), at = new Int32Array(N * N)
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = x % H, e = Math.min(u, H - 1 - u, y, N - 1 - y), i = y * N + x, j = (at[i] = x < H ? i : wrap(y + 470, N) * N + wrap(x + 210, N)); h[i] = -5 * step(2.4, 0.6, e); o.L[i] = (1 - 0.5 * step(1.8, 0.4, e)) * (x < H ? 1 : 0.985); if (S) { o.x[i] = S.x[j]; o.y[i] = S.y[j] } }
    slopes(o, h, 0.12); await save(id + '_slab', o, (i, x, y, c) => { for (let k = 0; k < 3; k++) c[k] = F[at[i] * 3 + k] * o.L[i] }, 1, S ? 0 : 640, 88)
  }
  jobs.push(async () => { // the terraces: ipe boards 0.12 m wide with open joints between them, two screws on every joist (one each 0.6 m), 4.8 x 4.8 m
    const N = 2048, T = 1024, rows = 40, step = N / 8, r = rng(515), px = Buffer.alloc(N * N * 3), nr = Buffer.alloc(N * N * 3)
    const t = await sharp(`${ph}/textures/american_walnut_veneer/diff.jpg`).resize(T, T).greyscale().removeAlpha().raw().toBuffer(), q = t.length / (T * T); let m = 0; for (let i = 0; i < T * T; i++) m += t[i * q] / (T * T)
    const grain = (x, y) => t[(wrap(y, T) * T + wrap(x, T)) * q] / m - 1, one = () => ({ ox: Math.floor(r() * T), oy: Math.floor(r() * T), g: 0.87 + r() * 0.25, h: (r() + r() - 1) * 0.6, turn: r() < 0.5 ? 1 : -1 }); let last = -1
    for (let row = 0; row < rows; row++) {
      const y0 = Math.round((row * N) / rows), y1 = Math.round(((row + 1) * N) / rows), H = y1 - y0; let a = Math.floor(r() * 8); while (a === last) a = Math.floor(r() * 8); last = a
      const ends = [a, ...(r() < 0.45 ? [(a + 3 + Math.floor(r() * 3)) % 8] : [])].sort((f, g) => f - g), boards = ends.map(one) // a board runs from one of these joists to the next
      for (let y = y0; y < y1; y++) for (let x = 0; x < N; x++) {
        const j = Math.floor(x / step), on = x - j * step - step / 2, k = ends.findLastIndex((e) => x >= (e + 0.5) * step), b = boards[wrap(k, ends.length)], cut = ends.includes(j) ? Math.abs(on + 0.5) : 99 // on: how far from the middle of the joist, cut: from the end of the board
        const v = y - y0, e = Math.min(v, H - 1 - v), G = grain(x * b.turn + b.ox, ((v * 1.4) | 0) + b.oy), d = (y * N + x) * 3, L = b.g * (1 + 1.5 * G) * (e < 1 ? 0.1 : e < 2 ? 0.62 : e < 3 ? 0.9 : 1) * (cut < 1 ? 0.2 : cut < 2 ? 0.75 : 1), s = Math.hypot(cut < 99 ? Math.abs(on) - 9 : on, Math.min(Math.abs(v - H * 0.23), Math.abs(v - H * 0.77))), steel = clamp(2.1 - s, 0, 1), sunk = s < 2.7 ? 0.55 : 1
        ;[113 + 7 * b.h, 84 - 2 * b.h, 61 - 6 * b.h].forEach((c, i) => (px[d + i] = clamp(mix(c * L * sunk, [122, 120, 116][i], steel), 0, 255)))
        nr[d] = 128 + (cut < 3 ? (on < 0 ? 26 : -26) : 0); nr[d + 1] = clamp(128 + (v < 3 ? 40 - v * 10 : H - 1 - v < 3 ? (H - 1 - v) * 10 - 40 : 60 * (G - grain(x * b.turn + b.ox, (((v + 1) * 1.4) | 0) + b.oy))), 60, 196); nr[d + 2] = 248
      }
    }
    const raw = { raw: { width: N, height: N, channels: 3 } }, buf = await sharp(px, raw).webp({ quality: 74 }).toBuffer(); fs.writeFileSync(`${out}/deck.webp`, buf); await average(buf, 'deck'); await sharp(nr, raw).resize(1024).webp({ quality: 82 }).toFile(`${out}/deck_n.webp`)
  })
  jobs.push(async () => { // travertine cut across its layers: long bands, and the small holes that spring water left in it
    const N = 1280, n = noise(51), F = new Float32Array(N * N * 3), o = field(N), h = new Float32Array(N * N), pal = tones('#ab9372', '#bfa98a', '#cfbea2', '#dccfb8', '#e8dfcf'), dark = rgb('#85705a'), c = [0, 0, 0]
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const u = x / N, v = y / N, i = y * N + x, bend = (fbm(n, u * 3, v * 3, 3, 3, 4) - 0.5) * 0.05 + (fbm(n, u * 9 + 5, v * 14, 9, 14, 3) - 0.5) * 0.012, b = v + bend, wide = fbm(n, u * 2 + 9, b * 13, 2, 13, 4), thin = fbm(n, u * 4 + 30, b * 80, 4, 80, 3), hair = n(u * 12, b * 230 + 8, 12, 230), cloud = fbm(n, u * 26 + 3, b * 78, 26, 78, 3), grain = n(u * 430, v * 520 + 40, 430, 520), hole = fbm(n, u * 170 + 60, b * 430, 170, 430, 2), many = step(0.5, 0.74, fbm(n, u * 4 + 70, b * 34, 4, 34, 3)), pit = step(0.7, 0.8, hole + 0.1 * many) * many
      pal(0.58 + (wide - 0.5) * 1.1 + (thin - 0.5) * 1.0 + (hair - 0.5) * 0.3 + (cloud - 0.5) * 0.55 + (grain - 0.5) * 0.26, c); for (let k = 0; k < 3; k++) F[i * 3 + k] = mix(c[k], dark[k], pit * 0.75); h[i] = -3 * pit + (thin - 0.5) * 0.8
    }
    slopes(o, h, 0.2); await save('travertine', o, (i, x, y, q) => { for (let k = 0; k < 3; k++) q[k] = F[i * 3 + k] }, 1, 0, 86); await slab('travertine', N, F, o)
  })
}
