// Where one can stand and walk in a home. Everything here is in plan coordinates: x east, y north.
export const EYE = 1.58
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a))
export const turn = (a, b) => wrap(b - a)

export class Walk {
  constructor(ph, grid, labels) {
    this.ph = ph; Object.assign(this, { gx: grid.x, gy: grid.y, nx: grid.nx, ny: grid.ny, c: grid.cell, d: grid.data }); this.labels = labels
    // distance to the nearest obstacle, in cells
    const { nx, ny, d } = this, D = (this.D = new Float32Array(nx * ny)); for (let i = 0; i < D.length; i++) D[i] = (d[i] & 3) === 1 ? 99 : 0
    const go = (i, j, di, dj, w) => { const a = i + di, b = j + dj, k = j * nx + i, q = a < 0 || b < 0 || a >= nx || b >= ny ? 0 : D[b * nx + a]; if (q + w < D[k]) D[k] = q + w }
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { go(i, j, -1, 0, 1); go(i, j, 0, -1, 1); go(i, j, -1, -1, 1.414); go(i, j, 1, -1, 1.414) }
    for (let j = ny - 1; j >= 0; j--) for (let i = nx - 1; i >= 0; i--) { go(i, j, 1, 0, 1); go(i, j, 0, 1, 1); go(i, j, 1, 1, 1.414); go(i, j, -1, 1, 1.414) }
    this.spots = {}
  }
  cell(x, y) { return [Math.floor((x - this.gx) / this.c), Math.floor((y - this.gy) / this.c)] }
  at(x, y) { const i = Math.floor((x - this.gx) / this.c), j = Math.floor((y - this.gy) / this.c); return i < 0 || j < 0 || i >= this.nx || j >= this.ny ? 0 : this.d[j * this.nx + i] }
  clear(x, y) { const [i, j] = this.cell(x, y); return i < 0 || j < 0 || i >= this.nx || j >= this.ny ? 0 : this.D[j * this.nx + i] * this.c }
  space(x, y) {
    for (const r of this.ph.rooms) if (x >= r.r[0] && x <= r.r[2] && y >= r.r[1] && y <= r.r[3]) return r
    for (const t of this.ph.terraces) for (const { r } of t.parts) if (x >= r[0] && x <= r[2] && y >= r[1] && y <= r[3]) return t
    return null
  }
  // best place to stand in a room, and where to look from there
  spot(id) { if (!this.spots[id]) for (const _ of this.look(id)); return this.spots[id] }
  // the same search in small steps, for doing it while something moves
  *look(id) { const t = this.ph.terraces.find((t) => t.id === id); this.spots[id] ??= t ? yield* this._terrace(t) : yield* this._room(this.ph.rooms.find((r) => r.id === id) ?? this.ph.rooms[0] /* a link to a room that this home does not have */) }
  *_room(r) {
    const [x0, y0, x1, y1] = r.r, inR = (x, y) => x > x0 && x < x1 && y > y0 && y < y1, P = this.ph.plate; const want = { great: 0.62, dining: 0.6, kitchen: 0.3, eatin: 0.4, study: 0.5, library: 0.5, music: 0.5, primary: 0.5, bed: 0.45, bath: 0.42, foyer: 0.12, hall: 0.2 }[r.type] ?? 0.5; let best = null
    for (const need of [0.45, 0.3, 0.18]) {
      for (let x = x0 + 0.4; x < x1 - 0.3; x += 0.3, yield 0) for (let y = y0 + 0.4; y < y1 - 0.3; y += 0.3) {
        const cl = this.clear(x, y); if (cl < need) continue
        for (let a = 0; a < 24; a++) {
          const yaw = (a / 24) * Math.PI * 2; let s = 0, win = 0
          for (let k = -5; k <= 5; k++) {
            const q = yaw + k * 0.13, dx = Math.cos(q) * 0.15, dy = Math.sin(q) * 0.15; let px = x, py = y, n = 0, own = 0, low = 0, out = 0
            while (n < 80) { px += dx; py += dy; n++; const g = this.at(px, py); if (g & 4) break; if (px < P[0] || px > P[2] || py < P[1] || py > P[3]) { out = 1; break } if (inR(px, py)) { own++; if (g & 2 && n > 9) low++ } }
            const w = 1.2 - Math.abs(k) * 0.06; win += out; s += w * (Math.min(own, 62) * 0.05 + Math.min(low, 24) * 0.07); if (n < 8 && !out) s -= 3.2; else if (n < 14 && !out) s -= 1.4; if (Math.abs(k) < 4 && low && n > 9 && this.at(x + dx * 7, y + dy * 7) & 2) s -= 0.5
          }
          s -= Math.abs(win / 11 - want) * 13; if (r.type === 'hall') { const c = Math.cos(yaw), n = Math.sin(yaw), wide = x1 - x0 > y1 - y0; s += (wide ? (c > 0 ? x1 - x : x - x0) : n > 0 ? y1 - y : y - y0) * 1.6 - 7 * Math.abs(wide ? n : c) } // a hall is seen along its length, from one end
          if (!best || s > best.s) best = { s, x, y, yaw, pitch: -0.055 }
        }
      }
      if (best) break
    }
    return best ?? { x: (x0 + x1) / 2, y: (y0 + y1) / 2, yaw: 0, pitch: 0 }
  }
  *_terrace(t) {
    const { side } = t.parts[0], out = { S: -Math.PI / 2, N: Math.PI / 2, E: 0, W: Math.PI }[side], P = this.ph.plate, inside = (x, y) => x > P[0] && x < P[2] && y > P[1] && y < P[3]
    const seen = this.labels.map(([name, x, y, top]) => ({ name, a: Math.atan2(y, x), w: (top + 60) / (Math.hypot(x, y) + 700) })); let best = null
    for (const { r } of t.parts) for (let x = r[0] + 0.4; x < r[2] - 0.3; x += 0.3, yield 0) for (let y = r[1] + 0.4; y < r[3] - 0.3; y += 0.3) {
      const cl = this.clear(x, y); if (cl < 0.3) continue
      for (let a = -5; a <= 5; a++) {
        const yaw = out + a * 0.22; let open = 0, low = 0, near = 0
        for (let k = -5; k <= 5; k++) {
          const q = yaw + k * 0.13, dx = Math.cos(q) * 0.15, dy = Math.sin(q) * 0.15; let px = x, py = y, n = 0, f = 0, house = 0
          while (n < 60) { px += dx; py += dy; n++; const g = this.at(px, py); if (n < 14 && !house && inside(px, py)) { house = 1; near++ /* a window or a curtain right in front of one's nose */ } if (g & 4) { if (n < 12) near++; break } if (!(g & 1)) { if (!inside(px, py)) open++; break } if (g & 2 && !inside(px, py)) { if (n < 7) near += 0.25; else f++ } }
          low += Math.min(f, 12)
        }
        for (const e of [-0.92, -0.79, 0.79, 0.92]) for (let n = 1; n < 14; n++) if (inside(x + Math.cos(yaw + e) * 0.15 * n, y + Math.sin(yaw + e) * 0.15 * n)) { near += 0.8; break } // the edges of a wide screen
        let see = null; for (const l of seen) { const off = Math.abs(turn(yaw, l.a)), w = l.w * (1.1 - off * 1.6); if (off < 0.45 && (!see || w > see.w)) see = { name: l.name, w } }
        const s = Math.min(low, 60) * 0.075 - Math.abs(open / 11 - 0.74) * 9 - near * 0.7 + Math.min(cl, 0.7) + (see ? see.w * 4.5 : 0) - Math.abs(a) * 0.09; if (!best || s > best.s) best = { s, x, y, yaw, pitch: -0.1, see: see?.name }
      }
    }
    const r = t.parts[0].r; return best ?? { x: (r[0] + r[2]) / 2, y: (r[1] + r[3]) / 2, yaw: out, pitch: -0.1 }
  }
  door(t) { const { at, side } = t.door, P = this.ph.plate, o = 1.5; return { S: [[at, P[1] - o], [at, P[1] + o], -Math.PI / 2], N: [[at, P[3] + o], [at, P[3] - o], Math.PI / 2], W: [[P[0] - o, at], [P[0] + o, at], Math.PI], E: [[P[2] + o, at], [P[2] - o, at], 0] }[side] }
  nearest(x, y, need = 0.2) { let best = null; const [ci, cj] = this.cell(x, y); for (let R = 0; R < 40; R++) { for (let j = cj - R; j <= cj + R; j++) for (let i = ci - R; i <= ci + R; i++) { if (Math.max(Math.abs(i - ci), Math.abs(j - cj)) !== R || i < 0 || j < 0 || i >= this.nx || j >= this.ny) continue; if (this.D[j * this.nx + i] * this.c >= need) { const d = Math.hypot(i - ci, j - cj); if (!best || d < best[2]) best = [i, j, d] } } if (best) return best } return null }
  // shortest walk around the furniture
  path(ax, ay, bx, by) {
    const { nx, ny, D, c } = this, A = this.nearest(ax, ay), B = this.nearest(bx, by); if (!A || !B) return null
    const N = nx * ny, G = new Float32Array(N).fill(1e9), from = new Int32Array(N).fill(-1), goal = B[1] * nx + B[0], start = A[1] * nx + A[0], heap = [[0, start]]; G[start] = 0
    const push = (f, k) => { let i = heap.push([f, k]) - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p } }
    const pop = () => { const t = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let i = 0; for (;;) { let m = i; for (const q of [2 * i + 1, 2 * i + 2]) if (q < heap.length && heap[q][0] < heap[m][0]) m = q; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m } } return t }
    while (heap.length) {
      const [, k] = pop(); if (k === goal) break; const i = k % nx, j = (k / nx) | 0
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { if (!di && !dj) continue; const a = i + di, b = j + dj; if (a < 0 || b < 0 || a >= nx || b >= ny) continue; const q = b * nx + a, r = D[q] * c; if (r < 0.17) continue; const g = G[k] + (di && dj ? 1.414 : 1) * (1 + (r < 0.75 ? (0.75 - r) * 5 : 0)); if (g < G[q] - 1e-4) { G[q] = g; from[q] = k; push(g + Math.hypot(a - B[0], b - B[1]), q) } }
    }
    if (from[goal] < 0 && goal !== start) return null
    const p = []; for (let k = goal; k >= 0; k = from[k]) p.push([this.gx + ((k % nx) + 0.5) * c, this.gy + (((k / nx) | 0) + 0.5) * c]); p.reverse(); p[0] = [ax, ay]
    // straighten: drop points that can be skipped without coming close to anything
    const see = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(l / 0.1), need = Math.min(0.38, this.clear(...a), this.clear(...b)); for (let q = 1; q < n; q++) if (this.clear(a[0] + ((b[0] - a[0]) * q) / n, a[1] + ((b[1] - a[1]) * q) / n) < Math.max(0.16, need - 0.06)) return false; return true }
    const o = [p[0]]; let i = 0; while (i < p.length - 1) { let j = Math.min(p.length - 1, i + 60); while (j > i + 1 && !see(p[i], p[j])) j--; o.push(p[j]); i = j }
    if (Math.hypot(o.at(-1)[0] - bx, o.at(-1)[1] - by) < 0.5) o[o.length - 1] = [bx, by]
    return o
  }
  // may a corner be cut from a to b? only when the short cut touches nothing the corner did not
  open(a, b) { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.07); for (let i = 0; i <= n; i++) if (this.clear(a[0] + ((b[0] - a[0]) * i) / (n || 1), a[1] + ((b[1] - a[1]) * i) / (n || 1)) < 0.16) return false; return true }
  // the closest free floor to someone who ended up inside something, up to 3 m away
  roomy(x, y) { // part of a floor area of at least a square metre, not a pocket between legs or inside a cabinet
    if (!this.area) { const { nx, ny, D } = this, id = new Int32Array(nx * ny), size = [0]; for (let k = 0; k < nx * ny; k++) { if (id[k] || D[k] <= 0) continue; const n = size.length, q = [k]; id[k] = n; let s = 0; while (q.length) { const c = q.pop(), i = c % nx; s++; for (const [t, ok] of [[c - 1, i > 0], [c + 1, i < nx - 1], [c - nx, c >= nx], [c + nx, c < nx * (ny - 1)]]) if (ok && !id[t] && D[t] > 0) { id[t] = n; q.push(t) } } size.push(s * this.c * this.c) } this.area = id.map((n) => (size[n] >= 1 ? 1 : 0)) }
    const [i, j] = this.cell(x, y); return i >= 0 && j >= 0 && i < this.nx && j < this.ny && this.area[j * this.nx + i] === 1
  }
  exit(x, y) { for (let q = 0.1; q <= 3; q += 0.1) for (let i = 0, n = Math.ceil(q * 40); i < n; i++) { const a = (i / n) * 2 * Math.PI, u = x + Math.cos(a) * q, v = y + Math.sin(a) * q; if (this.clear(u, v) > 0.1 && this.roomy(u, v)) return [u, v] } return null }
  // slide along obstacles when steering by hand; from inside something every key leads out of it
  step(x, y, dx, dy, r = 0.24) { const here = this.clear(x, y); if (this.roomy(x, y)) this.way = null; else { const w = this.way, o = w && w.x === x && w.y === y ? w.to : this.exit(x, y); if (!o) return [x, y]; // one way out, kept until it is reached or one is put somewhere else
      const l = Math.hypot(o[0] - x, o[1] - y), k = Math.min(1, Math.hypot(dx, dy) / l); this.way = { to: o, x: x + (o[0] - x) * k, y: y + (o[1] - y) * k }; return [this.way.x, this.way.y] } const ok = (a, b) => this.clear(a, b) >= Math.min(r, here); if (ok(x + dx, y + dy)) return [x + dx, y + dy]; if (ok(x + dx, y)) return [x + dx, y]; if (ok(x, y + dy)) return [x, y + dy]; return [x, y] }
}

// A trip: points in 3D (plan x, plan y, height), rounded corners, and a speed that eases in and out by distance.
export class Trip {
  constructor(points, { vmax = 3.4, from, aim, look = 1.6, accel = 0.75, slow = 0.62, v0 = 1.1, hold, free } = {}) {
    this.raw = points; let p = points.filter((q, i) => !i || Math.hypot(q[0] - points[i - 1][0], q[1] - points[i - 1][1], q[2] - points[i - 1][2]) > 0.02); if (p.length < 2) p = [p[0], [p[0][0] + 0.001, p[0][1], p[0][2]]]
    for (let k = 0; k < 4; k++) { const o = [p[0]], mix = (a, b, t) => a.map((v, q) => v + (b[q] - v) * t); for (let i = 1; i < p.length - 1; i++) { const a = mix(p[i], p[i - 1], 0.25), b = mix(p[i], p[i + 1], 0.25); if (!free || free(a, b)) o.push(a, b); else o.push(p[i]) } o.push(p.at(-1)); p = o }
    this.p = p; this.s = [0]; for (let i = 1; i < p.length; i++) this.s.push(this.s[i - 1] + Math.hypot(...p[i].map((v, q) => v - p[i - 1][q]))); this.len = this.s.at(-1)
    const n = Math.max(40, Math.min(1200, Math.ceil(this.len / 0.05))); this.t = [0]; const inside = typeof vmax === 'function' ? vmax : () => vmax
    for (let i = 1; i <= n; i++) { const s = (this.len * (i - 0.5)) / n, v = Math.min(inside(s, this.len), v0 + accel * s, v0 * 0.7 + slow * (this.len - s)); this.t.push(this.t[i - 1] + this.len / n / Math.max(0.25, v)) }
    this.n = n; this.dur = this.t.at(-1); this.time = 0; this.from = from; this.aim = aim; this.look = look; this.hold = hold
  }
  point(s) { s = Math.max(0, Math.min(this.len, s)); let a = 0, b = this.s.length - 1; while (b - a > 1) { const m = (a + b) >> 1; this.s[m] <= s ? (a = m) : (b = m) } const k = (s - this.s[a]) / Math.max(1e-6, this.s[b] - this.s[a]); return this.p[a].map((v, i) => v + (this.p[b][i] - v) * k) }
  advance(dt) {
    this.time = Math.min(this.dur, this.time + dt); let a = 0, b = this.n; while (b - a > 1) { const m = (a + b) >> 1; this.t[m] <= this.time ? (a = m) : (b = m) } const s = (this.len * (a + (this.time - this.t[a]) / Math.max(1e-6, this.t[b] - this.t[a]))) / this.n
    const pos = this.point(s), k = this.dur > 0 ? this.time / this.dur : 1, ah = this.point(s + this.look), d = ah.map((v, i) => v - pos[i]), flat = Math.hypot(d[0], d[1]); const aim = typeof this.aim === 'function' ? this.aim(pos, k) : this.aim
    let yaw = flat > 0.05 && !this.hold ? Math.atan2(d[1], d[0]) : aim.yaw, pitch = this.hold ? aim.pitch : Math.atan2(d[2], Math.max(flat, 0.05)) * 0.55
    const rem = this.dur - this.time, w = smooth(1 - rem / Math.min(this.dur * 0.62, 2.6)); yaw += turn(yaw, aim.yaw) * w; pitch += (aim.pitch - pitch) * w
    if (this.from) { const u = 1 - smooth(this.time / Math.min(this.dur * 0.45, 1.3)); yaw += turn(yaw, this.from.yaw) * u; pitch += (this.from.pitch - pitch) * u }
    return { pos, yaw, pitch, done: this.time >= this.dur, k }
  }
}
export const smooth = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x) }
