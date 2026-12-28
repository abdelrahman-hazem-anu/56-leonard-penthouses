// Which rooms of a home can be seen from a place. The rooms are rectangles that touch, and one sees from one into the next only through a doorway:
// so the view is followed from doorway to doorway and gets narrower each time. What stands in all the other rooms need not be drawn. Plan coordinates: x east, y north.
// The outer walls that are met on the way tell in which directions the city can be seen. After every question, open holds them: [from, to] as angles, [] for nowhere, null for no telling.
import { opening } from './plans.js'
const RIM = 0.35, NEAR = 0.7 // frames, open doors and curtains reach a little past their opening, and from within a doorway one sees both rooms
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a))

export class Sight {
  constructor(ph) {
    const [x0, y0, x1, y1] = (this.plate = ph.plate); this.rooms = new Map(ph.rooms.map(({ id, r }) => [id, { r, ways: [], out: [] }])); this.windows = []; this.open = null
    for (const d of ph.doors) { const { axis, at, lo, hi } = opening(ph, d), s = axis === 'x' ? [at, lo - RIM, at, hi + RIM] : [lo - RIM, at, hi + RIM, at]; this.rooms.get(d.a).ways.push({ to: d.b, s }); this.rooms.get(d.b).ways.push({ to: d.a, s }) }
    // seen from outside, a whole outer wall is a window. out: whether a place lies on its outer side
    for (const { id, r } of ph.rooms) for (const [on, s, out] of [[r[0] === x0, [x0, r[1], x0, r[3]], (x) => x < x0], [r[2] === x1, [x1, r[1], x1, r[3]], (x) => x > x1], [r[1] === y0, [r[0], y0, r[2], y0], (x, y) => y < y0], [r[3] === y1, [r[0], y1, r[2], y1], (x, y) => y > y1]]) if (on) { this.windows.push({ to: id, s, out }); this.rooms.get(id).out.push(s) }
  }
  // from x, y towards yaw, half: how far the view reaches to each side (more than 3: all around). Gives the ids of the rooms
  from(x, y, yaw, half) {
    const seen = new Set(), here = [...this.rooms].filter(([, { r }]) => x >= r[0] && x <= r[2] && y >= r[1] && y <= r[3]), [x0, y0, x1, y1] = this.plate
    this.open = null; if (here.length) { this.start(yaw); for (const [id] of here) this.enter(seen, [], id, x, y, yaw, half); this.end() }
    else if (x > x0 && x < x1 && y > y0 && y < y1) return null // inside the core of the building, where only a flight comes through: no telling
    else for (const w of this.windows) if (w.out(x, y)) this.pass(seen, [], w, x, y, yaw, half)
    return seen
  }
  // the same through one opening that is no door, such as a mirror
  through(id, s, x, y) { const seen = new Set(), way = this.part(s, x, y, 0, 9); this.start(way ? way[0] : 0); this.pass(seen, [], { to: id, s }, x, y, 0, 9); this.end(); return seen }
  start(mid) { this.mid = mid; this.lo = 9; this.hi = -9 }
  end() { this.open = this.hi - this.lo > 3 ? null : this.hi > this.lo ? [this.mid + this.lo - 0.05, this.mid + this.hi + 0.05] : [] } // a little more, because the ground edge of a mirror looks to the side
  enter(seen, path, id, x, y, c, h) {
    seen.add(id); for (const s of this.rooms.get(id).out) { const way = this.part(s, x, y, c, h); if (way) { const m = wrap(way[0] - this.mid); this.lo = Math.min(this.lo, m - way[1]); this.hi = Math.max(this.hi, m + way[1]) } }
    const on = [...path, id]; for (const w of this.rooms.get(id).ways) if (!on.includes(w.to)) this.pass(seen, on, w, x, y, c, h) }
  pass(seen, path, { to, s }, x, y, c, h) { const way = this.part(s, x, y, c, h); if (way) this.enter(seen, path, to, x, y, ...way) }
  // the part of the view, towards c and h to each side, that goes through an opening
  part([ax, ay, bx, by], x, y, c, h) {
    const dx = bx - ax, dy = by - ay, k = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy))); if (Math.hypot(ax + dx * k - x, ay + dy * k - y) < NEAR) return [c, h]
    const a = Math.atan2(ay - y, ax - x), w = wrap(Math.atan2(by - y, bx - x) - a) / 2; let m = a + w, d = Math.abs(w); if (h < 3) { m = c + wrap(m - c); const lo = Math.max(c - h, m - d), hi = Math.min(c + h, m + d); if (lo >= hi) return null; m = (lo + hi) / 2; d = (hi - lo) / 2 }
    return [m, d]
  }
}
