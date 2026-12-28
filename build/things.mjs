// The pictures for the everyday things (cups, cameras, baskets …) of the second library, made with make_lib.py from <ph>/more. Run it after materials.mjs, which writes both lists anew.
// usage: node build/things.mjs <folder with the downloads, "ph"> <work folder>
import sharp from 'sharp'; import fs from 'node:fs'
const [ph, work] = process.argv.slice(2), out = 'public/tex', lib = JSON.parse(fs.readFileSync(`${work}/more.blend.json`)), NEW = {}, lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4); let bytes = 0
const LEAVE = /glass|_lens$|artwork/i, SKIP = /^(standing_picture_frame|alarm_clock|concrete_cat|digital_wrist|mantel_clock)/ // not used in the rooms
const average = async (b) => { const { data } = await sharp(b).resize(48, 48).removeAlpha().raw().toBuffer({ resolveWithObject: true }), a = [0, 0, 0]; for (let i = 0; i < data.length; i++) a[i % 3] += lin(data[i] / 255) / (data.length / 3); return a.map((v) => +v.toFixed(4)) }
for (const id in lib) {
  if (SKIP.test(id)) continue; const dir = `${ph}/more/${id}/`, g = JSON.parse(fs.readFileSync(`${dir}${id}.gltf`))
  for (const name of lib[id].mats) {
    const base = name.replace(/\.\d+$/, ''); if (LEAVE.test(base)) continue
    const m = g.materials.find((q) => q.name === base), p = m.pbrMetallicRoughness ?? {}, uri = (t) => t && decodeURIComponent(g.images[g.textures[t.index].source].uri), key = `ph_${base.replace(/\W/g, '_')}`, e = (NEW[key] = { rough: p.roughnessFactor ?? 1, metal: p.metallicFactor ?? 1 }), put = (n, b) => { fs.writeFileSync(`${out}/${n}.webp`, b); bytes += b.length }
    const c = uri(p.baseColorTexture), nn = uri(m.normalTexture), rm = uri(p.metallicRoughnessTexture)
    if (c) { const b = await sharp(dir + c).resize(512, 512).removeAlpha().webp({ quality: 82 }).toBuffer(); put(key, b); e.map = key; e.avg = await average(b) } else e.avg = e.color = (p.baseColorFactor ?? [0.8, 0.8, 0.8]).slice(0, 3).map((v) => +v.toFixed(4))
    if (nn) { put(key + '_n', await sharp(dir + nn).resize(512, 512).webp({ quality: 82 }).toBuffer()); e.nmap = key + '_n' }
    if (rm) { put(key + '_r', await sharp(dir + rm).resize(256, 256).webp({ quality: 80 }).toBuffer()); e.orm = key + '_r' }
  }
}
// photographs for frames, behind glass; the page of a book; and what is in the cups
const hex = (h) => [1, 3, 5].map((i) => +lin(parseInt(h.slice(i, i + 2), 16) / 255).toFixed(4)), save = async (key, im, more) => { const b = await im.webp({ quality: 82 }).toBuffer(); fs.writeFileSync(`${out}/${key}.webp`, b); bytes += b.length; NEW[key] = { map: key, s: 1, metal: 0, own: 1, ...more, avg: await average(b) } }
for (const f of fs.readdirSync('art-src/prints').filter((f) => /^print_\d\.png$/.test(f))) await save(f.slice(0, -4), sharp(`art-src/prints/${f}`).resize(720, 1080, { fit: 'inside' }).removeAlpha(), { rough: 0.1 })
{ let r = 7, s = ''; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 31; i++) { const y = 44 + i * 13.6, end = i % 9 === 8 ? 90 + rnd() * 120 : 284; for (let x = i % 9 === 0 ? 56 : 38; x < end; ) { const w = Math.min(8 + rnd() * 34, end - x); s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="4.6" fill="#2a2622" opacity="${(0.42 + rnd() * 0.16).toFixed(2)}"/>`; x += w + 5.5 } }
  await save('page', sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="320" height="480"><rect width="320" height="480" fill="#efe8d8"/>${s}</svg>`)), { rough: 0.9 }) }
// terry cloth: thousands of little loops, standing close together in rows and leaning every way
{ const N = 512, h = new Float32Array(N * N); let r = 11; const rnd = () => (r = (r * 48271) % 2147483647) / 2147483647, G = 62, c = N / G
  for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) for (let two = 0; two < 2; two++) { const x = (i + 0.5 + (j % 2) * 0.5 + two * 0.3 + (rnd() - 0.5) * 0.7) * c, y = (j + 0.5 + two * 0.45 + (rnd() - 0.5) * 0.6) * c, a = rnd() * Math.PI, ca = Math.cos(a), sa = Math.sin(a), l = c * (0.62 + rnd() * 0.3), w = c * (0.36 + rnd() * 0.14), up = 0.55 + rnd() * 0.45, q = Math.ceil(l) + 1
    for (let v = -q; v <= q; v++) for (let u = -q; u <= q; u++) { const X = Math.floor(x + u), Y = Math.floor(y + v), du = X - x, dv = Y - y, e = ((du * ca + dv * sa) / l) ** 2 + ((-du * sa + dv * ca) / w) ** 2; if (e < 1) { const k = ((Y + N) % N) * N + ((X + N) % N), t = up * Math.sqrt(1 - e) * (0.82 + 0.18 * Math.cos(((-du * sa + dv * ca) / w) * 9)); if (t > h[k]) h[k] = t } } }
  const px = Buffer.alloc(N * N * 3), nm = Buffer.alloc(N * N * 3), at = (x, y) => h[((y + N) % N) * N + ((x + N) % N)]
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const k = (y * N + x) * 3, v = 255 * Math.min(1, 0.77 + 0.25 * Math.sqrt(at(x, y))), dx = (at(x - 1, y) - at(x + 1, y)) * 1.5, dy = (at(x, y - 1) - at(x, y + 1)) * 1.5, l = Math.hypot(dx, dy, 1); px[k] = v; px[k + 1] = v * 0.993; px[k + 2] = v * 0.98; nm[k] = 127.5 + (127.5 * dx) / l; nm[k + 1] = 127.5 - (127.5 * dy) / l; nm[k + 2] = 127.5 + 127.5 / l }
  const raw = { raw: { width: N, height: N, channels: 3 } }, b = await sharp(px, raw).webp({ quality: 74 }).toBuffer(), n = await sharp(nm, raw).webp({ quality: 74 }).toBuffer(), a = await average(b); fs.writeFileSync(`${out}/terry.webp`, b); fs.writeFileSync(`${out}/terry_n.webp`, n); bytes += b.length + n.length
  for (const [k, h2] of [['', '#f6f2ea'], ['_sand', '#d2bd9d'], ['_blue', '#53748d'], ['_rust', '#b26a48'], ['_grey', '#8e8c87'], ['_dark', '#4b4a4b'], ['_green', '#6d7d6a']]) { const tint = hex(h2); NEW['linen_terry' + k] = { map: 'terry', nmap: 'terry_n', s: 0.17, tint, rough: 0.97, metal: 0, avg: a.map((v, i) => +(v * tint[i]).toFixed(4)) } } }
for (const [k, h, rough, metal = 0] of [['tea', '#6b300c', 0.03], ['coffee', '#22120a', 0.04], ['juice', '#e08a16', 0.12], ['cast_gold', '#a07c3e', 0.42, 0.75]]) NEW[k] = { color: hex(h), rough, metal, avg: hex(h) }

for (const [file, key] of [[`${work}/materials.json`, 'avg'], ['public/data/materials.json', 'far']]) { const M = JSON.parse(fs.readFileSync(file)); for (const k in NEW) { const { avg, ...e } = NEW[k]; M[k] = { ...e, [key]: avg } } fs.writeFileSync(file + '.new', JSON.stringify(M)); fs.renameSync(file + '.new', file) }
console.log(Object.keys(NEW).length, 'finishes,', (bytes / 1e6).toFixed(2), 'MB:', Object.keys(NEW).join(' '))
