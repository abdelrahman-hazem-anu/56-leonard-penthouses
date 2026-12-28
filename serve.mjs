// Shows the finished website (the folder dist) on this computer. Start it with "npm start" or "node serve.mjs [port]".
// It needs nothing but Node.js itself, so nothing has to be installed first.
import { createSocket } from 'node:dgram'
import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import { createServer } from 'node:http'
import path from 'node:path'
import { pipeline } from 'node:stream/promises'
import { fileURLToPath } from 'node:url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), 'dist'), port = Number(process.argv[2]) || 3060
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.woff2': 'font/woff2' }
const file = async (p) => { const s = await stat(p).catch(() => null); return s?.isDirectory() ? file(path.join(p, 'index.html')) : s && { p, s } }

const server = createServer(async (req, res) => {
  const say = (code, text) => { res.writeHead(code, { 'content-type': 'text/plain; charset=utf-8' }); res.end(text) }
  if (req.method !== 'GET' && req.method !== 'HEAD') return say(405, 'This website can only be looked at')
  let p; try { p = path.join(root, decodeURIComponent(new URL(req.url, 'http://localhost').pathname)) } catch { return say(400, 'This address makes no sense') }
  const f = p === root || p.startsWith(root + path.sep) ? await file(p) : null // nothing outside of dist is ever shown
  if (!f) return say(404, 'There is nothing at this address')
  // the browser keeps every file, but asks each time whether it is still the same
  const mark = `"${f.s.size.toString(36)}-${Math.round(f.s.mtimeMs).toString(36)}"`, head = { 'cache-control': 'no-cache', etag: mark }
  if (req.headers['if-none-match'] === mark) { res.writeHead(304, head); return res.end() }
  res.writeHead(200, { ...head, 'content-type': TYPES[path.extname(f.p).toLowerCase()] ?? 'application/octet-stream', 'content-length': f.s.size }); if (req.method === 'HEAD') return res.end()
  await pipeline(createReadStream(f.p), res).catch(() => {}) // the visitor left before the file was through
})
if (!(await file(root))) { console.error('The finished website is missing (the folder dist). Make it with: npm install, then npm run build'); process.exit(1) }
server.on('error', (e) => { console.error(e.code === 'EADDRINUSE' ? `Port ${port} is already in use by another program. Close it, or choose another port: node serve.mjs ${port + 1}` : e.message); process.exit(1) })
// The address of this computer in its own network, for a phone in the same Wi-Fi. A computer can have several (virtual machines bring their own), so the system is asked which one it would use to go out. Nothing is sent.
const address = () => new Promise((done) => {
  const s = createSocket('udp4'); let open = true
  const end = (a) => { if (open) { open = false; s.close(); done(a) } }
  s.on('error', () => end()); s.connect(9, '192.0.2.1', (e) => end(e ? undefined : s.address().address))
})
server.listen(port, async () => {
  console.log(`The website is open at  http://localhost:${port}`)
  const wifi = await address(); if (wifi) console.log(`On a phone in the same Wi-Fi:  http://${wifi}:${port}`)
})
