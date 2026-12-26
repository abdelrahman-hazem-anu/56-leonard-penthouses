// The drawn floor plan: laid down at an angle like a sheet on the table, with walls standing up from it.
import { opening } from './plans.js'
import { json } from './load.js'
const NS = 'http://www.w3.org/2000/svg'
const el = (n, a = {}, kids = []) => { const e = document.createElementNS(NS, n); for (const k in a) if (a[k] != null) e.setAttribute(k, a[k]); e.append(...kids); return e }
const SHEAR = 0.3, SQUASH = 0.62, WALL = 1.15
const SHORT = { 'Kitchen and dining': 'Kitchen, dining', 'Primary bedroom': 'Primary bed', 'Primary bath': 'Bath', 'Wraparound terrace': 'Terrace', 'Dining room': 'Dining' }

export class PlanView {
  constructor(host, onGo) { this.host = host; this.onGo = onGo; this.svg = el('svg', { class: 'plan', role: 'group' }); host.append(this.svg); this.cache = {} }
  async show(ph, animate = true) {
    this.ph = ph; this.feet = null; this.marker = null; this.svg.setAttribute('aria-label', `Floor plan of ${ph.id}`)
    const feet = (this.cache[ph.id] ??= json(`homes/${ph.id}.plan.json`).catch(() => [])), got = await feet; if (this.ph !== ph) return; this.feet = got
    this.draw(animate)
  }
  p(x, y, h = 0) { return [this.ox + (x - this.cx) * this.k + (y - this.cy) * SHEAR * this.k, this.oy - (y - this.cy) * SQUASH * this.k - h * this.k * 0.62] }
  // back from the sheet to metres
  inv(X, Y) { const v = (this.oy - Y) / (SQUASH * this.k); return [this.cx + (X - this.ox) / this.k - v * SHEAR, this.cy + v] }
  draw(animate) {
    const { ph } = this; if (!ph) return; const W = this.host.clientWidth, H = this.host.clientHeight; if (W < 40 || H < 40) return
    const all = [ph.plate, ...ph.terraces.flatMap((t) => t.parts.map((q) => q.r))], x0 = Math.min(...all.map((r) => r[0])), y0 = Math.min(...all.map((r) => r[1])), x1 = Math.max(...all.map((r) => r[2])), y1 = Math.max(...all.map((r) => r[3]))
    this.cx = (x0 + x1) / 2; this.cy = (y0 + y1) / 2; const w = x1 - x0, h = y1 - y0; this.k = Math.min((W - 28) / (w + h * SHEAR), (H - 26) / (h * SQUASH + WALL * 0.62)); this.ox = W / 2; this.oy = H / 2 + (WALL * 0.62 * this.k) / 2
    const P = (pts, close = true) => 'M' + pts.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (close ? 'Z' : ''), rect = (r, z = 0) => [this.p(r[0], r[1], z), this.p(r[2], r[1], z), this.p(r[2], r[3], z), this.p(r[0], r[3], z)]
    this.svg.setAttribute('viewBox', `0 0 ${W} ${H}`); this.svg.replaceChildren(); this.svg.classList.remove('drawing'); const rooms = el('g'), feet = el('g', { class: 'feet' }), walls = el('g', { class: 'walls' }), names = el('g', { class: 'names' }); this.hit = {}
    const space = (id, name, d, cls) => { const g = el('g', { class: 'space ' + cls, tabindex: 0, role: 'button', 'aria-label': `Go to the ${name.toLowerCase()}`, 'data-id': id }, [el('path', { d })]); g.addEventListener('click', (e) => { const b = this.svg.getBoundingClientRect(), s = W / b.width; this.onGo(id, e.detail ? this.inv((e.clientX - b.left) * s, (e.clientY - b.top) * s) : null) }); g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.onGo(id) } }); rooms.append(g); this.hit[id] = g }
    for (const t of ph.terraces) space(t.id, t.name, t.parts.map((q) => P(rect(q.r))).join(''), 'out')
    for (const r of ph.rooms) space(r.id, r.name, P(rect(r.r)), 'in')
    rooms.append(el('path', { d: P(rect(ph.core)), class: 'core' })); const [a, b, c, d] = rect(ph.core); rooms.append(el('path', { d: P([a, c], false) + P([b, d], false), class: 'corex' }))
    for (const [, kind, , pts] of this.feet ?? []) feet.append(el('path', { d: P(pts.map(([x, y]) => this.p(x, y))), class: kind }))
    // walls: back ones first, so nearer ones overlap them
    const segs = [], add = (x0, y0, x1, y1, cls) => { if (Math.hypot(x1 - x0, y1 - y0) > 0.05) segs.push({ a: [x0, y0], b: [x1, y1], cls, d: Math.max(y0, y1) }) }, done = new Set(), ops = ph.doors.map((q) => opening(ph, q)), T = ph.terraces
    for (const r of [...ph.rooms.map((q) => q.r), ph.core]) for (const [ax, at, lo, hi] of [['x', r[0], r[1], r[3]], ['x', r[2], r[1], r[3]], ['y', r[1], r[0], r[2]], ['y', r[3], r[0], r[2]]]) {
      const outer = ax === 'x' ? at === ph.plate[0] || at === ph.plate[2] : at === ph.plate[1] || at === ph.plate[3], party = outer && ph.party && at === { E: ph.plate[2], W: ph.plate[0] }[ph.party] && ax === 'x', cuts = (outer ? T.filter((t) => ({ W: ph.plate[0], E: ph.plate[2], S: ph.plate[1], N: ph.plate[3] })[t.door.side] === at && 'EW'.includes(t.door.side) === (ax === 'x')).map((t) => ({ lo: t.door.at - t.door.width / 2, hi: t.door.at + t.door.width / 2 })) : ops.filter((o) => o.axis === ax && Math.abs(o.at - at) < 0.01)).filter((o) => o.hi > lo && o.lo < hi).sort((m, n) => m.lo - n.lo)
      let c = lo; const put = (m, n) => { if (n - m < 0.05) return; const key = [ax, at.toFixed(2), m.toFixed(2), n.toFixed(2)].join(); if (done.has(key)) return; done.add(key); ax === 'x' ? add(at, m, at, n, outer && !party ? 'glass' : 'wall') : add(m, at, n, at, outer && !party ? 'glass' : 'wall') }; for (const o of cuts) { put(c, Math.max(lo, o.lo)); c = Math.min(hi, o.hi) } put(c, hi)
    }
    segs.sort((m, n) => n.d - m.d); segs.forEach((s, i) => { const h = s.cls === 'glass' ? WALL * 0.86 : WALL, q = [this.p(...s.a), this.p(...s.b), this.p(...s.b, h), this.p(...s.a, h)]; walls.append(el('path', { d: P(q), class: s.cls }), el('path', { d: P([q[3], q[2]], false), class: s.cls + ' top', pathLength: 1, style: `--i:${i}` })) })
    // names, only where they fit
    const label = (r, name) => { const wide = (r[2] - r[0]) * this.k - 8; let t = name; const len = (q) => q.length * 5.9; if (len(t) > wide) t = SHORT[name] ?? name.replace(' bedroom', ' bed'); const [X, Y] = this.p((r[0] + r[2]) / 2, (r[1] + r[3]) / 2, 0.3), up = (r[3] - r[1]) * SQUASH * this.k; if (up < 13) return; let lines = [t]; if (len(t) > wide) { lines = t.split(' '); if (Math.max(...lines.map(len)) > wide + 6 || up < 13 * lines.length) return } const tx = el('text', { x: X, y: Y + 4 - (lines.length - 1) * 6.5 }); lines.forEach((l, i) => { const s = el('tspan', { x: X, dy: i ? 13 : 0 }); s.textContent = l; tx.append(s) }); names.append(tx) }
    for (const r of ph.rooms) label(r.r, r.name); for (const t of T) label(t.parts[0].r, t.name)
    // north
    const [nx, ny] = [W - 26, H - 20], v = [SHEAR * 20, -SQUASH * 34], north = el('g', { class: 'north' }, [el('path', { d: `M${nx} ${ny}l${v[0]} ${v[1]}m-4 5l4 -5l3 6` }), el('text', { x: nx + v[0] + 1, y: ny + v[1] - 5 })]); north.lastChild.textContent = 'N'
    this.cone = el('path', { class: 'cone' }); this.dot = el('circle', { class: 'dot', r: 4.5 }); this.svg.append(rooms, feet, walls, north, this.cone, this.dot, names); this.cone.style.display = this.dot.style.display = 'none'
    if (animate) { void this.svg.getBoundingClientRect(); this.svg.classList.add('drawing') }
    this.mark(this.active); if (this.here) this.at(...this.here)
  }
  mark(id) { this.active = id; for (const k in this.hit) this.hit[k].classList.toggle('on', k === id); for (const k in this.hit) k === id ? this.hit[k].setAttribute('aria-current', 'location') : this.hit[k].removeAttribute('aria-current') }
  at(x, y, yaw, half = 0.6) {
    this.here = [x, y, yaw, half]; if (!this.dot) return; const [X, Y] = this.p(x, y), R = 4.2, q = []; for (let i = 0; i <= 8; i++) { const a = yaw - half + (half * 2 * i) / 8; q.push(this.p(x + Math.cos(a) * R, y + Math.sin(a) * R).map((v) => v.toFixed(1)).join(' ')) }
    this.dot.style.display = this.cone.style.display = ''; this.dot.setAttribute('cx', X); this.dot.setAttribute('cy', Y); this.cone.setAttribute('d', `M${X.toFixed(1)} ${Y.toFixed(1)}L${q.join('L')}Z`)
  }
  hide() { this.here = null; if (this.dot) this.dot.style.display = this.cone.style.display = 'none' }
}

// The crown drawn to scale from the south: every bar is one penthouse.
export function crownPicker(host, homes, on) {
  const svg = el('svg', { class: 'crown', role: 'group', 'aria-label': 'Choose a penthouse', viewBox: '-22 -2 44 52', preserveAspectRatio: 'xMidYMid meet' }), top = homes[0].z + homes[0].f2f, bars = {}
  for (const ph of homes) {
    const y = top - ph.z - ph.f2f, x0 = Math.min(ph.plate[0], ...ph.terraces.flatMap((t) => t.parts.map((p) => p.r[0]))), x1 = Math.max(ph.plate[2], ...ph.terraces.flatMap((t) => t.parts.map((p) => p.r[2])))
    const g = el('g', { class: 'bar', tabindex: 0, role: 'button', 'aria-label': `Penthouse ${ph.id.slice(2)}` }, [el('rect', { x: x0, y: y + ph.f2f - 1.5, width: x1 - x0, height: 1.2, class: 'ter' }), el('rect', { x: ph.plate[0], y: y + 0.15, width: ph.plate[2] - ph.plate[0], height: ph.f2f - 0.35, class: 'box' }), el('text', { x: (ph.plate[0] + ph.plate[2]) / 2, y: y + ph.f2f / 2 + 1.05 })]); g.lastChild.textContent = ph.id.slice(2)
    g.addEventListener('click', () => on.pick(ph)); g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); on.pick(ph) } }); g.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && on.hover(ph)); g.addEventListener('pointerleave', () => on.hover(null)); svg.append(g); bars[ph.id] = g
  }
  host.append(svg); return { mark(id) { for (const k in bars) { bars[k].classList.toggle('on', k === id); bars[k].setAttribute('aria-pressed', k === id) } }, hover(id) { for (const k in bars) bars[k].classList.toggle('hot', k === id) } }
}
