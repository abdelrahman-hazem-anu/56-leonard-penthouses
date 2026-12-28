// The pictures and models in public/ keep their names when they change. So the finished website asks for each of them with a mark behind its address that changes as soon as
// one of them does: otherwise a browser could mix the new page with old files that it kept from an earlier visit.
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, statSync } from 'node:fs'

function mark() {
  const all = createHash('sha1')
  for (const f of readdirSync('public', { recursive: true }).map((f) => f.replaceAll('\\', '/')).sort()) if (statSync('public/' + f).isFile()) all.update(f).update(readFileSync('public/' + f))
  return all.digest('hex').slice(0, 8)
}
export default ({ command }) => (command === 'build' ? { define: { 'import.meta.env.EDITION': JSON.stringify(mark()) } } : {})
