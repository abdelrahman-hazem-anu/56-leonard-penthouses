// Fetches the files of the site. A line that drops for a moment, on a train or in a lift, should not end the visit: every file is asked for up to three times.
// A line can also go dead without a word, for example when a phone leaves the Wi-Fi: if nothing has come for SILENT milliseconds, the file counts as lost too.
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { unpack } from './unpack.js'

const SILENT = 20000

async function load(file, read, tries = 3) {
  const stop = new AbortController(); let timer; const heard = () => { clearTimeout(timer); timer = setTimeout(() => stop.abort(new Error(`${file} stopped coming`)), SILENT) }
  try {
    heard(); const r = await fetch(import.meta.env.BASE_URL + file, { signal: stop.signal })
    if (r.ok) return await read(new Response(r.body.pipeThrough(new TransformStream({ transform(part, out) { heard(); out.enqueue(part) } })), r))
    throw Object.assign(new Error(`${file} ${r.status}`), { gone: r.status < 500 && r.status !== 429 }) // it is not there, so asking again does not help
  } catch (e) { if (e.gone || tries < 2) throw e } finally { clearTimeout(timer) }
  await new Promise((r) => setTimeout(r, 2000 / tries)); return load(file, read, tries - 1)
}
export const json = (file) => load(file, (r) => r.json())
export const bitmap = (file, how) => load(file, (r) => r.blob()).then((b) => createImageBitmap(b, { premultiplyAlpha: 'none', colorSpaceConversion: 'none', ...how }))
// a packed file. seen: told how much of it has arrived, 0 to 1
export async function packed(file, seen) {
  const count = (r) => { const all = +r.headers.get('content-length'); let n = 0; return seen && all ? r.body.pipeThrough(new TransformStream({ transform(part, out) { seen(Math.min(1, (n += part.length) / all)); out.enqueue(part) } })) : r.body }
  const [b] = await Promise.all([load(file, (r) => new Response(count(r).pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()), MeshoptDecoder.ready]); return unpack(b, MeshoptDecoder)
}
