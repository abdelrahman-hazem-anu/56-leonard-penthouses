// node build/lod2.mjs DA12.head.tmp shapes.gz
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { once } from 'node:events'
import { pipeline } from 'node:stream/promises'
import { local } from './city.mjs'

const [input, output] = process.argv.slice(2)
const ft = 1200 / 3937, rad = Math.PI / 180, f = 1 / 298.257222101, e = Math.sqrt(f * (2 - f))
const m = a => Math.cos(a) / Math.sqrt(1 - (e * Math.sin(a)) ** 2)
const t = a => Math.tan(Math.PI / 4 - a / 2) / ((1 - e * Math.sin(a)) / (1 + e * Math.sin(a))) ** (e / 2)
const a = (41 + 2 / 60) * rad, b = (40 + 40 / 60) * rad
const n = Math.log(m(a) / m(b)) / Math.log(t(a) / t(b))
const F = 6378137 * m(a) / (n * t(a) ** n), rho = F * t((40 + 10 / 60) * rad) ** n
function project(x, y) {
  x = x * ft - 300000
  y = rho - y * ft
  const u = (Math.hypot(x, y) / F) ** (1 / n)
  let lat = 41 * rad
  for (let i = 0; i < 4; i++) {
    const v = e * Math.sin(lat)
    lat = Math.PI / 2 - 2 * Math.atan(u * ((1 - v) / (1 + v)) ** (e / 2))
  }
  return local(-74 + Math.atan2(x, y) / (n * rad), lat / rad)
}

const heights = new Map()
for (const name of ['near','far','tall']) {
  const file = path.resolve(path.dirname(input), '../nyc', name + '.json')
  for (const row of JSON.parse(fs.readFileSync(file))) heights.set(row.bin, +row.height_roof * 0.3048)
}
const cm = x => Math.round(x * 100) / 100
let buildings = 0, polygons = 0, largest = 0, worst
function parse(xml) {
  const bin = /name="BIN">\s*<gen:value>(\d+)</.exec(xml)?.[1]
  if (!bin) return
  const ground = [], roofs = [], walls = []
  for (const [,type,body] of xml.matchAll(/<bldg:(Ground|Roof|Wall)Surface\b([^]*?)<\/bldg:\1Surface>/g)) {
    for (const [,poly] of body.matchAll(/<gml:Polygon\b([^]*?)<\/gml:Polygon>/g)) {
      const rings = []
      for (const [,list] of poly.matchAll(/<gml:posList>([^<]+)</g)) {
        const nums = list.trim().split(/\s+/).map(Number), r = []
        if (nums.length % 3 || !nums.every(Number.isFinite)) throw Error('invalid coordinates')
        for (let i = 0; i < nums.length - 3; i += 3) r.push(nums.slice(i, i + 3))
        if (r.length >= 3) rings.push(r)
      }
      if (rings.length) (type === 'Ground' ? ground : type === 'Roof' ? roofs : walls).push(rings)
    }
  }
  if (!ground.length || !roofs.length) return
  const base = ground.flat(2), z0 = Math.min(...base.map(p => p[2]))
  const centre = base.reduce((s,p) => [s[0]+p[0]/base.length,s[1]+p[1]/base.length], [0,0])
  if (Math.hypot(...project(...centre)) >= 3150) return
  const cache = new Map()
  let h = 0
  for (const poly of [...roofs,...walls]) for (const r of poly) for (const p of r) {
    const key = p[0] + ',' + p[1]
    if (!cache.has(key)) cache.set(key, project(...p).map(cm))
    ;[p[0],p[1]] = cache.get(key)
    p[2] = cm((p[2] - z0) * ft)
    h = Math.max(h,p[2])
  }
  const diff = Math.abs(h - heights.get(bin))
  if (diff > largest) { largest = diff; worst = bin }
  buildings++
  polygons += roofs.length + walls.length
  return JSON.stringify([bin,h,roofs,walls]) + '\n'
}

const gzip = zlib.createGzip(), done = pipeline(gzip, fs.createWriteStream(output))
const stream = fs.createReadStream(input).pipe(zlib.createInflateRaw()).setEncoding('utf8')
let text = ''
const end = '</bldg:Building>'
for await (const chunk of stream) {
  text += chunk
  let i
  while ((i = text.indexOf(end)) >= 0) {
    const line = parse(text.slice(0,i))
    text = text.slice(i + end.length)
    if (line && !gzip.write(line)) await once(gzip,'drain')
  }
  if (text.length > 32000000) throw Error('oversize building')
}
if (!text.includes('</core:CityModel>')) throw Error('incomplete CityGML')
gzip.end()
await done
console.log({buildings,polygons,largest:cm(largest),worst, peakMB:process.resourceUsage().maxRSS/1024})
