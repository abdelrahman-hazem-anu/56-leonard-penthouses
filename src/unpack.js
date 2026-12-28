// Unpacks one home file made by build/pack.mjs. `buf` holds the plain arrays; the offsets in `head` count from `at`.
// rest: awaited between two pieces, so that a page can draw in between
export async function unpack(file, decoder, rest) {
  const n = new Uint32Array(file, 0, 1)[0], head = JSON.parse(new TextDecoder().decode(new Uint8Array(file, 4, n))), src = new Uint8Array(file, 4 + n), buf = new ArrayBuffer(head.raw + (-head.raw & 3))
  for (const [kind, to, count, size, at, len] of head.z) {
    await rest?.(); const dst = new Uint8Array(buf, to, count * size), part = src.subarray(at, at + len)
    if (kind === 'v') decoder.decodeVertexBuffer(dst, count, size, part); else if (kind === 'i') decoder.decodeIndexBuffer(dst, count, size, part); else dst.set(part)
  }
  return { buf, at: 0, head }
}
