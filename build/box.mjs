// One packed file in the making: arrays go in, and it remembers where each goes when unpacked and where its packed form lies. src/unpack.js is the other half.
import { MeshoptEncoder } from 'meshoptimizer'
await MeshoptEncoder.ready
export function box() {
  const blobs = [], z = []; let raw = 0, at = 0
  return {
    // kind: 'v' for points, 'i' for triangles (their corners may come back turned, never reordered), 'r' for anything else
    put(kind, bytes, count, size) { const e = kind === 'v' ? MeshoptEncoder.encodeVertexBuffer(bytes, count, size) : kind === 'i' ? MeshoptEncoder.encodeIndexBuffer(bytes, count, size) : bytes, o = raw; z.push([kind, o, count, size, at, e.length]); blobs.push(Buffer.from(e)); at += e.length; raw += count * size; raw += -raw & 3; return o },
    done(head) { let h = Buffer.from(JSON.stringify({ ...head, z, raw })); h = Buffer.concat([h, Buffer.alloc(-h.length & 3, 32)]); const l = Buffer.alloc(4); l.writeUInt32LE(h.length); return Buffer.concat([l, h, ...blobs]) },
  }
}
