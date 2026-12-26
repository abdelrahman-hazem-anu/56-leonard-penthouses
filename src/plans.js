// The ten penthouses. One source for the 3D rooms, the floor plan and the camera.
// Metres. x runs east along Leonard Street, y runs north up Church Street, z is height.
// Sizes and terraces follow published listings where they exist; the layouts and interiors are imagined.

const FLIP_X = { E: 'W', W: 'E', N: 'N', S: 'S' }
const FLIP_Y = { N: 'S', S: 'N', E: 'E', W: 'W' }

// Four full-floor layouts. f = the side the room looks out to.
const LAYOUTS = {
  // corner great room, dining and kitchen in a row along the view
  row(W, D) {
    const [l, r, b, t] = [-W / 2, W / 2, -D / 2, D / 2], s = b + D * 0.385, n = s + 6
    return {
      core: [-3.5, s, 3.5, n],
      rooms: [
        ['great', 'great', [l, b, -1, s], 'S'], ['dining', 'dining', [-1, b, 6, s], 'S'], ['kitchen', 'kitchen', [6, b, r, s], 'S'],
        ['foyer', 'foyer', [-8, s, -3.5, n], 'W'], ['study', 'study', [l, s, -8, n], 'W'],
        ['primary', 'primary', [l, n, -4, t], 'N'], ['bath', 'bath', [-4, n, 1.5, t], 'N'],
        ['hall', 'hall', [3.5, s, 5.5, n], 'E'], ['bed2', 'bed', [5.5, s, r, n], 'E'], ['bed3', 'bed', [1.5, n, r, t], 'N'],
      ],
      doors: [
        ['great', 'dining', 'open'], ['dining', 'kitchen', 'open'], ['foyer', 'great', 'wide'], ['foyer', 'study', 'door', 0.3],
        ['foyer', 'primary', 'door'], ['primary', 'bath', 'door', 0.3], ['hall', 'dining', 'wide'], ['hall', 'bed2', 'door', 0.35], ['hall', 'bed3', 'door'],
      ],
    }
  },
  // long great room down the west side, library in the corner
  long(W, D) {
    const [l, r, b, t] = [-W / 2, W / 2, -D / 2, D / 2], s = b + D * 0.36, n = s + 6, g = l + W * 0.32
    return {
      core: [g + 4.2, s, g + 11, n],
      rooms: [
        ['great', 'great', [l, b, g, s + 4.6], 'W'], ['dining', 'dining', [g, b, g + 8, s], 'S'], ['kitchen', 'kitchen', [g + 8, b, r, s], 'S'],
        ['foyer', 'foyer', [g, s, g + 4.2, n], 'W'], ['study', 'library', [l, s + 4.6, g, t], 'N'],
        ['bed2', 'bed', [g, n, g + 4.8, t], 'N'], ['bath', 'bath', [g + 4.8, n, g + 10, t], 'N'], ['primary', 'primary', [g + 10, n, r, t], 'N'],
        ['hall', 'hall', [g + 11, s, g + 13, n], 'E'], ['bed3', 'bed', [g + 13, s, r, n], 'E'],
      ],
      doors: [
        ['great', 'dining', 'open'], ['dining', 'kitchen', 'open'], ['foyer', 'dining', 'wide'], ['great', 'study', 'wide'], ['foyer', 'bed2', 'door'],
        ['bath', 'primary', 'door', 0.3], ['hall', 'kitchen', 'wide'], ['hall', 'primary', 'door'], ['hall', 'bed3', 'door', 0.35],
      ],
    }
  },
  // one very wide great room, kitchen and dining together, music room behind
  wide(W, D) {
    const [l, r, b, t] = [-W / 2, W / 2, -D / 2, D / 2], s = b + D * 0.4, n = s + 5.6
    return {
      core: [-6, s, 1, n],
      rooms: [
        ['great', 'great', [l, b, 2, s], 'S'], ['kitchen', 'eatin', [2, b, r, s], 'S'],
        ['study', 'music', [l, s, -6, n], 'W'], ['foyer', 'foyer', [1, s, 5, n], 'S'], ['bed2', 'bed', [5, s, r, n], 'E'],
        ['bed3', 'bed', [l, n, -4, t], 'N'], ['bath', 'bath', [-4, n, 2, t], 'N'], ['primary', 'primary', [2, n, r, t], 'N'],
      ],
      doors: [
        ['great', 'kitchen', 'open'], ['great', 'study', 'wide'], ['foyer', 'kitchen', 'wide'], ['foyer', 'bed2', 'door', 0.35],
        ['foyer', 'primary', 'door'], ['bath', 'primary', 'door', 0.3], ['study', 'bed3', 'door'],
      ],
    }
  },
  // half floor
  half(W, D) {
    const [l, r, b, t] = [-W / 2, W / 2, -D / 2, D / 2], s = b + D * 0.38, n = s + 5.6
    return {
      core: [r - 3.4, s, r, n],
      rooms: [
        ['great', 'great', [l, b, r - 5.6, s], 'S'], ['kitchen', 'eatin', [r - 5.6, b, r, s], 'S'],
        ['foyer', 'foyer', [r - 7.4, s, r - 3.4, n], 'W'], ['bed2', 'bed', [l, s, r - 7.4, n], 'W'],
        ['primary', 'primary', [l, n, r - 6, t], 'N'], ['bath', 'bath', [r - 6, n, r, t], 'N'],
      ],
      doors: [['great', 'kitchen', 'open'], ['foyer', 'great', 'wide'], ['foyer', 'bed2', 'door', 0.35], ['foyer', 'primary', 'door'], ['primary', 'bath', 'door', 0.3]],
      party: 'E',
    }
  },
}

const ROOM_NAMES = { great: 'Great room', dining: 'Dining room', kitchen: 'Kitchen', eatin: 'Kitchen and dining', foyer: 'Foyer', study: 'Study', library: 'Library', music: 'Music room', primary: 'Primary bedroom', bath: 'Primary bath', hall: 'Hall' }
const SIDE = { S: 'South', N: 'North', E: 'East', W: 'West' }

// t: terraces as [side, from, to, depth] along that side, 0..1; two that touch become one wraparound
const SPECS = [
  { id: 'PH60', layout: 'wide', size: [27, 22.4], at: [0.6, 0.4], z: 240.8, f2f: 6.6, theme: 'walnut', t: [['S', 0, 0.62, 3.2], ['W', 0, 0.42, 3], ['N', 0.62, 1, 2.8]], line: 'The top of the building. Walnut, dark marble and ceilings of nearly six metres.' },
  { id: 'PH59', layout: 'long', size: [25.6, 21], at: [-1.6, -0.6], z: 235.4, f2f: 5.4, theme: 'concrete', t: [['W', 0.1, 0.62, 3], ['E', 0.62, 1, 2.6]], line: 'A Tribeca loft in the sky: raw concrete, steel and one long room along the Hudson.' },
  { id: 'PH58', layout: 'row', flip: 'xy', size: [25, 20.8], at: [1.8, 0.8], z: 230.1, f2f: 5.3, theme: 'rosewood', t: [['N', 0.52, 1, 3], ['E', 0.6, 1, 3]], line: 'Rosewood and deep red. The great room turns north, towards the Empire State Building.' },
  { id: 'PH57', layout: 'wide', flip: 'x', size: [24, 20.6], at: [-0.8, 1.2], z: 224.9, f2f: 5.2, theme: 'coast', t: [['S', 0.35, 1, 3]], line: 'Pale stone, linen and sea blue, with the harbour straight ahead.' },
  { id: 'PH56', layout: 'long', flip: 'x', size: [26, 21.2], at: [1.2, -1], z: 219.7, f2f: 5.2, theme: 'noir', t: [['E', 0.05, 0.62, 3], ['S', 0.6, 1, 2.8]], line: 'Black oak and bottle green, looking east over the bridges to Brooklyn.' },
  { id: 'PH55', layout: 'row', size: [25, 21], at: [-1.8, 0.2], z: 214.7, f2f: 5, theme: 'gallery', t: [['S', 0, 0.5, 3], ['W', 0, 0.36, 3]], line: 'White walls, pale maple and room for big paintings.' },
  { id: 'PH54', layout: 'wide', flip: 'y', size: [25, 20.8], at: [1, -0.8], z: 209.7, f2f: 5, theme: 'saddle', t: [['N', 0.1, 0.66, 3]], line: 'Saddle leather, walnut and warm stone, facing Midtown.' },
  { id: 'PH53', layout: 'row', flip: 'x', size: [27.5, 22], at: [-0.4, 0.6], z: 204.7, f2f: 5, theme: 'parquet', t: [['E', 0, 0.62, 3.2], ['S', 0.4, 1, 3.2], ['N', 0, 0.32, 2.8]], line: 'Herringbone oak, white marble and brass, with a terrace that wraps the kitchen.' },
  { id: 'PH52A', layout: 'half', size: [15, 23], at: [-7.5, 0], z: 200, f2f: 4.7, theme: 'oak', t: [['W', 0.02, 0.46, 3]], line: 'The west half of the floor. White oak, bouclé and every sunset.' },
  { id: 'PH52B', layout: 'half', flip: 'x', size: [15, 23], at: [7.5, 0], z: 200, f2f: 4.7, theme: 'ink', t: [['E', 0.02, 0.46, 3], ['N', 0.45, 0.95, 2.6]], line: 'The east half of the floor. Grey oak and ink-blue velvet.' },
]

const round = (v) => Math.round(v * 1000) / 1000
function build(s) {
  const L = LAYOUTS[s.layout](...s.size), fx = s.flip?.includes('x'), fy = s.flip?.includes('y')
  const rect = ([a, b, c, d]) => { if (fx) [a, c] = [-c, -a]; if (fy) [b, d] = [-d, -b]; return [a + s.at[0], b + s.at[1], c + s.at[0], d + s.at[1]].map(round) }
  const side = (f) => { if (fx) f = FLIP_X[f]; if (fy) f = FLIP_Y[f]; return f }
  const plate = rect([-s.size[0] / 2, -s.size[1] / 2, s.size[0] / 2, s.size[1] / 2])
  const rooms = L.rooms.map(([id, type, r, f]) => ({ id, type, r: rect(r), front: side(f) }))
  for (const r of rooms) {
    r.area = round((r.r[2] - r.r[0]) * (r.r[3] - r.r[1]))
    r.glass = ['S', 'N', 'E', 'W'].filter((k) => ({ S: r.r[1] === plate[1], N: r.r[3] === plate[3], E: r.r[2] === plate[2], W: r.r[0] === plate[0] })[k])
  }
  const party = L.party && side(L.party)
  if (party) for (const r of rooms) r.glass = r.glass.filter((g) => g !== party)
  for (const r of rooms) r.name = ROOM_NAMES[r.type] ?? `${SIDE[r.glass.find((g) => g === 'E' || g === 'W') ?? r.glass[0]]} bedroom`
  // two bedrooms on the same side: the one on the corner takes both directions, such as Northeast bedroom
  for (const r of rooms) if (r.glass?.length > 1 && rooms.some((q) => q !== r && q.name === r.name)) r.name = `${SIDE[r.glass.find((g) => g === 'N' || g === 'S')]}${SIDE[r.glass.find((g) => g === 'E' || g === 'W')].toLowerCase()} bedroom`
  // terraces: joined when they meet at a corner
  const [x0, y0, x1, y1] = plate, w = x1 - x0, h = y1 - y0
  const bits = s.t.map(([sd, a, b, d]) => ({ side: sd, r: (sd === 'S' ? [x0 + w * a, y0 - d, x0 + w * b, y0] : sd === 'N' ? [x0 + w * a, y1, x0 + w * b, y1 + d] : sd === 'W' ? [x0 - d, y0 + h * a, x0, y0 + h * b] : [x1, y0 + h * a, x1 + d, y0 + h * b]).map(round) }))
  const corner = (a, b) => { // stretch a south/north strip around the corner to meet an east/west strip
    const [h1, v1] = 'SN'.includes(a.side) ? [a, b] : [b, a]
    if (!'SN'.includes(h1.side) || !'EW'.includes(v1.side)) return false
    const touchX = v1.side === 'W' ? h1.r[0] === x0 : h1.r[2] === x1, touchY = h1.side === 'S' ? v1.r[1] <= y0 + 0.3 : v1.r[3] >= y1 - 0.3
    if (!touchX || !touchY) return false
    if (v1.side === 'W') h1.r[0] = v1.r[0]; else h1.r[2] = v1.r[2]
    if (h1.side === 'S') v1.r[1] = y0; else v1.r[3] = y1
    return true
  }
  const groups = []
  for (const b of bits) { const g = groups.find((q) => q.some((o) => corner(o, b))); g ? g.push(b) : groups.push([b]) }
  const terraces = groups.map((g, i) => {
    const area = g.reduce((a, { r }) => a + (r[2] - r[0]) * (r[3] - r[1]), 0)
    // the terrace opens from the room that shares the longest edge with it
    let best = [0]
    for (const { side: sd, r } of g) for (const q of rooms) { if (!q.glass.includes(sd)) continue
      const v = 'EW'.includes(sd), lo = Math.max(r[v ? 1 : 0], q.r[v ? 1 : 0]), hi = Math.min(r[v ? 3 : 2], q.r[v ? 3 : 2]), pref = { great: 1.6, kitchen: 1.3, primary: 1.2, bath: 0.1 }[q.id] ?? 1
      if ((hi - lo) * pref > best[0]) best = [(hi - lo) * pref, q.id, sd, round((lo + hi) / 2), hi - lo] }
    return { id: `terrace${i + 1}`, type: 'terrace', name: g.length > 1 ? 'Wraparound terrace' : `${SIDE[g[0].side]} terrace`, parts: g, area: round(area), door: { room: best[1], side: best[2], at: best[3], width: Math.min(3.6, best[4] - 0.8) } }
  })
  if (new Set(terraces.map((t) => t.name)).size < terraces.length) terraces.forEach((t) => { t.name = `${SIDE[t.parts[0].side]} terrace` })
  return { id: s.id, floor: +s.id.match(/\d+/)[0], half: s.layout === 'half', theme: s.theme, line: s.line, z: s.z, f2f: s.f2f, ceiling: round(s.f2f - (s.id === 'PH60' ? 0.8 : 0.5)), plate, party, core: rect(L.core), rooms, doors: L.doors.map(([a, b, k, p = 0.5]) => ({ a, b, kind: k, p })), terraces, area: Math.round(rooms.reduce((a, r) => a + r.area, 0)), outside: Math.round(terraces.reduce((a, t) => a + t.area, 0)) }
}
export const PENTHOUSES = SPECS.map(build)

// Shared edge of two rooms and the clear opening in it: { axis, at, lo, hi } with axis 'x' for a wall that runs north-south.
export function opening(ph, d) {
  const A = ph.rooms.find((r) => r.id === d.a).r, B = ph.rooms.find((r) => r.id === d.b).r, eq = (a, b) => Math.abs(a - b) < 0.01
  let axis, at, lo, hi
  if (eq(A[2], B[0]) || eq(A[0], B[2])) { axis = 'x'; at = eq(A[2], B[0]) ? A[2] : A[0]; lo = Math.max(A[1], B[1]); hi = Math.min(A[3], B[3]) }
  else { axis = 'y'; at = eq(A[3], B[1]) ? A[3] : A[1]; lo = Math.max(A[0], B[0]); hi = Math.min(A[2], B[2]) }
  const len = hi - lo, w = d.kind === 'open' ? len : Math.min(d.kind === 'wide' ? 2.6 : 1.1, len - 0.5)
  const c = d.kind === 'open' ? (lo + hi) / 2 : Math.min(hi - w / 2 - 0.25, Math.max(lo + w / 2 + 0.25, lo + len * d.p))
  return { axis, at, lo: round(c - w / 2), hi: round(c + w / 2), kind: d.kind, a: d.a, b: d.b }
}
