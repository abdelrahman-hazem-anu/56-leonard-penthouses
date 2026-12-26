// Packs the baked homes for the web: same data, about a third of the size. Every file is unpacked again here and compared before it counts as done.
// Writes PH*.shell.mesh and PH*.rooms.mesh, plus one PH*.<time>.light per time of day with the light on the furniture, so a visitor only loads the times they look at.
// usage: node build/pack.mjs <folder with PH*.rooms.bin and PH*.shell.bin> <out dir> [PH ids]
import fs from 'node:fs'; import zlib from 'node:zlib'; import { MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer'; import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'; import { unpack } from '../src/unpack.js'; import { box } from './box.mjs'
await Promise.all([MeshoptDecoder.ready, MeshoptSimplifier.ready])
const [from, out, ...ids] = process.argv.slice(2), TIMES = ['sunset', 'morning', 'night'], LIGHT = TIMES.map((t) => ['l_' + t, 4])

// what only the view from outside uses: the furniture as one piece, the lamps, the fires
const OUTSIDE = ['far', 'glow', 'fire'], LAMPS = ['glow_warm', 'glow_shade', 'glow_linen']
const arraysOf = (g, far) => (far === 'glow' ? [['p', 8]] : far === 'fire' ? [['p', 8], ['u', 4]] : far ? [['p', 8], ...LIGHT] : [['p', 8], ['nm', 4], ['u', 4], ...(g.x === undefined ? [] : [['x', 4]]), ...(g.l_sunset === undefined ? [] : LIGHT)])
function pack(b) {
  const len = b.readUInt32LE(0), head = JSON.parse(b.subarray(4, 4 + len)), src = b.subarray(4 + len), main = box(), rooms = !!head.grid, lights = Object.fromEntries(TIMES.map((t) => [t, { box: box(), at: [] }]))
  const mesh = (g, n, ni, wide, far) => {
    const I = new Uint32Array(ni); for (let i = 0; i < ni; i++) I[i] = wide ? src.readUInt32LE(g.f + i * 4) : src.readUInt16LE(g.f + i * 2)
    const [remap, used] = MeshoptEncoder.reorderMesh(I, true, true); g.n = used
    for (const [name, size] of arraysOf(g, far)) { const a = new Uint8Array(used * size); for (let i = 0; i < n; i++) if (remap[i] < used) a.set(src.subarray(g[name] + i * size, g[name] + (i + 1) * size), remap[i] * size); const L = !far && name.startsWith('l_') && lights[name.slice(2)]; if (L) { L.at.push(L.box.put('v', a, used, size)); delete g[name] } else g[name] = main.put('v', a, used, size) }
    const small = wide && used <= 65535, f = wide && !small ? I : Uint16Array.from(I); g.f = main.put('i', new Uint8Array(f.buffer), ni, f.BYTES_PER_ELEMENT); return f.BYTES_PER_ELEMENT
  }
  for (const g of head.groups) g.b = mesh(g, g.n, g.i, g.b === 4)
  if (head.grid) head.grid.o = main.put('r', src.subarray(head.grid.o, head.grid.o + head.grid.nx * head.grid.ny), head.grid.nx * head.grid.ny, 1)
  for (const k of OUTSIDE) if (head[k]?.p !== undefined) { const { n, i } = head[k]; if (n > 65535) throw new Error('the outside view has too many points'); mesh(head[k], n, i, false, k) }
  const files = {}; if (rooms) { for (const t of TIMES) files[t] = lights[t].box.done({ range: head.range[t], at: lights[t].at }); delete head.range } files.mesh = main.done(head); return files
}
// one number per triangle that changes with its corners and the way it faces, added up in any order: the packed files must give the same as the original
function sum(head, buf, at) {
  const B = Buffer.from(buf), out = []
  for (const g of [...head.groups, ...OUTSIDE.filter((k) => head[k]?.p !== undefined).map((k) => ({ ...head[k], far: k }))]) {
    let s = 0, t = []; const wide = g.b === 4, arrays = arraysOf(g, g.far).map(([n, z]) => (typeof g[n] === 'number' ? [B, at + g[n], z] : [g[n].B, g[n].o, z]))
    for (let i = 0; i < g.i; i++) { const v = wide ? B.readUInt32LE(at + g.f + i * 4) : B.readUInt16LE(at + g.f + i * 2); let h = 2166136261; for (const [q, o, z] of arrays) for (let k = 0; k < z; k += 4) h = Math.imul(h ^ q.readUInt32LE(o + v * z + k), 16777619); t.push(h >>> 0); if (t.length === 3) { const turn = (k) => { let q = 2166136261; for (let e = 0; e < 3; e++) q = Math.imul(q ^ t[(k + e) % 3], 16777619) ^ (q >>> 13); return q >>> 0 }; s = (s + Math.min(turn(0), turn(1), turn(2))) % 9007199254740881; t = [] } }
    out.push(g.i + ':' + s)
  }
  if (head.grid) out.push(zlib.crc32(B.subarray(at + head.grid.o, at + head.grid.o + head.grid.nx * head.grid.ny))); return out.join()
}
// adds the lamps and fires of a home to its outside view: the same shapes as inside, but with far fewer triangles. The last number of a point says which lamp it belongs to
function withLamps(shell, inside) {
  const read = (b) => { const n = b.readUInt32LE(0); return [JSON.parse(b.subarray(4, 4 + n)), b.subarray(4 + n)] }, [head, src] = read(shell), [{ groups }, data] = read(inside), more = []; let end = 0
  const add = (b) => { more.push(b); end += b.length; if (end & 3) { const z = Buffer.alloc(-end & 3); more.push(z); end += z.length } }, put = (a) => { const o = end; add(Buffer.from(a.buffer)); return o }; add(src)
  for (const [name, kinds] of [['glow', LAMPS], ['fire', ['flame']]]) {
    const P = [], U = [], I = []
    for (const g of groups) {
      const kind = kinds.indexOf(g.m); if (g.k !== 'emit' || kind < 0) continue
      const at = new Float32Array(g.n * 3), same = new Map(), F = new Uint32Array(g.i), to = new Map(); for (let i = 0; i < g.n; i++) for (let q = 0; q < 3; q++) at[i * 3 + q] = (data.readInt16LE(g.p + i * 8 + q * 2) / 32767) * g.s + g.c[q]
      for (let i = 0; i < g.i; i++) { const v = g.b === 4 ? data.readUInt32LE(g.f + i * 4) : data.readUInt16LE(g.f + i * 2), k = name === 'fire' ? v : [0, 1, 2].map((q) => Math.round(at[v * 3 + q] * 2000)).join(); if (!same.has(k)) same.set(k, v); F[i] = same.get(k) }
      for (const v of name === 'fire' ? F : MeshoptSimplifier.simplify(F, at, 3, 0, 0.012, ['ErrorAbsolute'])[0]) { if (!to.has(v)) { to.set(v, P.length); P.push([at[v * 3], at[v * 3 + 1], at[v * 3 + 2], kind]); U.push([0, 1].map((q) => g.uo[q] + (data.readUInt16LE(g.u + v * 4 + q * 2) / 65535) * g.uo[q + 2])) } I.push(to.get(v)) }
    }
    if (!I.length) continue
    const span = (A, q) => A.reduce(([a, b], p) => [Math.min(a, p[q]), Math.max(b, p[q])], [1e9, -1e9]), B = [0, 1, 2].map((q) => span(P, q)), c = B.map(([a, b]) => (a + b) / 2), s = Math.max(...B.map(([a, b]) => (b - a) / 2)), T = [0, 1].map((q) => span(U, q)), uo = [T[0][0], T[1][0], T[0][1] - T[0][0] || 1, T[1][1] - T[1][0] || 1]
    head[name] = { n: P.length, i: I.length, c, s, p: put(Int16Array.from(P.flatMap((p) => [0, 1, 2].map((q) => Math.round(((p[q] - c[q]) / s) * 32767)).concat(p[3])))), f: put(Uint16Array.from(I)), ...(name === 'fire' ? { uo, u: put(Uint16Array.from(U.flatMap((u) => u.map((v, q) => Math.round(((v - uo[q]) / uo[q + 2]) * 65535))))) } : {}) }
  }
  const h = Buffer.from(JSON.stringify(head)), l = Buffer.alloc(4); l.writeUInt32LE(h.length); return Buffer.concat([l, h, ...more])
}
const open = (gz) => unpack(new Uint8Array(zlib.gunzipSync(gz)).slice().buffer, MeshoptDecoder)
for (const f of fs.readdirSync(from).filter((f) => /^PH\w+\.(rooms|shell)\.bin$/.test(f))) {
  const id = f.split('.')[0]; if (ids.length && !ids.includes(id)) continue
  const file = fs.readFileSync(`${from}/${f}`), b = f.includes('.shell.') ? withLamps(file, fs.readFileSync(`${from}/${id}.rooms.bin`)) : file, files = pack(b), gz = Object.fromEntries(Object.entries(files).map(([k, v]) => [k, zlib.gzipSync(v, { level: 9 })])), n = b.readUInt32LE(0), u = open(gz.mesh)
  for (const t of TIMES) if (gz[t]) { const l = open(gz[t]), B = Buffer.from(l.buf); let i = 0; for (const g of u.head.groups) if (g.k === 'vtx') g['l_' + t] = { B, o: l.head.at[i++] }; if (i !== l.head.at.length) throw new Error(`${f}: the light for ${t} does not fit the furniture`) }
  if (sum(JSON.parse(b.subarray(4, 4 + n)), b, 4 + n) !== sum(u.head, u.buf, u.at)) throw new Error(`${f}: the packed copy differs from the original`)
  for (const k in gz) fs.writeFileSync(k === 'mesh' ? `${out}/${f.replace(/bin$/, 'mesh')}` : `${out}/${id}.${k}.light`, gz[k])
  console.log(f, (b.length / 1e6).toFixed(1), 'MB ->', Object.entries(gz).map(([k, v]) => `${k} ${(v.length / 1e6).toFixed(2)}`).join(', '), 'MB, checked')
}
