// writes the plans as JSON for Blender, and a quick SVG sheet to check them by eye
import fs from 'node:fs'
import { PENTHOUSES, opening } from '../src/plans.js'
const out = process.argv[2]
const all = PENTHOUSES.map((p) => ({ ...p, openings: p.doors.map((d) => opening(p, d)) }))
fs.writeFileSync(`${out}/plans.json`, JSON.stringify(all))
let s = '', k = 0
for (const p of all) { const ox = 20 + (k % 5) * 38, oy = 18 + Math.floor(k / 5) * 34; k++
  s += `<g transform="translate(${ox} ${oy}) scale(1 -1)">`
  for (const t of p.terraces) for (const q of t.parts) s += `<rect x="${q.r[0]}" y="${q.r[1]}" width="${q.r[2] - q.r[0]}" height="${q.r[3] - q.r[1]}" fill="#cfe3d4"/>`
  for (const r of p.rooms) s += `<rect x="${r.r[0]}" y="${r.r[1]}" width="${r.r[2] - r.r[0]}" height="${r.r[3] - r.r[1]}" fill="#fff" stroke="#123" stroke-width=".16"/><text transform="translate(${(r.r[0] + r.r[2]) / 2} ${(r.r[1] + r.r[3]) / 2}) scale(1 -1)" font-size="1.1" text-anchor="middle">${r.id} ${r.front}</text>`
  s += `<rect x="${p.core[0]}" y="${p.core[1]}" width="${p.core[2] - p.core[0]}" height="${p.core[3] - p.core[1]}" fill="#567"/>`
  for (const o of p.openings) s += o.axis === 'x' ? `<line x1="${o.at}" x2="${o.at}" y1="${o.lo}" y2="${o.hi}" stroke="#f50" stroke-width=".35"/>` : `<line y1="${o.at}" y2="${o.at}" x1="${o.lo}" x2="${o.hi}" stroke="#f50" stroke-width=".35"/>`
  for (const t of p.terraces) { const d = t.door, v = 'EW'.includes(d.side), e = { S: p.plate[1], N: p.plate[3], W: p.plate[0], E: p.plate[2] }[d.side]; s += v ? `<line x1="${e}" x2="${e}" y1="${d.at - d.width / 2}" y2="${d.at + d.width / 2}" stroke="#08f" stroke-width=".4"/>` : `<line y1="${e}" y2="${e}" x1="${d.at - d.width / 2}" x2="${d.at + d.width / 2}" stroke="#08f" stroke-width=".4"/>` }
  s += `<text transform="translate(0 14.5) scale(1 -1)" font-size="1.6" text-anchor="middle">${p.id} ${p.area} m2 + ${p.outside} ceil ${p.ceiling}</text></g>` }
const sharp = (await import('sharp')).default
await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 70" width="1900"><rect width="192" height="70" fill="#eef"/>${s}</svg>`)).png().toFile(`${out}/plans.png`)
console.log(all.map((p) => `${p.id} ${p.terraces.map((t) => t.name + ' ' + t.area.toFixed(0) + ' from ' + t.door.room).join('; ')}`).join('\n'))
