// The wool of the rugs. Every tuft is drawn once, from above, into two small tiles: which way it faces, how high it stands and its shade in one, the way to its root in the other.
// So a rug's pattern is made of tufts, as in a real one: all of a tuft has the colour that the drawing has at its root
import * as THREE from 'three'

export const TILE = 0.48 // metres that one tile covers
// n: tufts across and along a tile, lean: how far they lie over (m), r: how thick (m), jit: how far out of their row, turn: how much the way they lie changes from place to place
const KINDS = { cut: { n: [74, 62], lean: 0.004, r: 0.0046, jit: 0.8, turn: 1 }, shag: { n: [46, 42], lean: 0.021, r: 0.0050, jit: 1, turn: 2.4 }, loop: { n: [58, 72], lean: 0.0075, r: 0.0042, jit: 0.35, turn: 0.12, arch: 1 } }
const made = new Map(); let quad

function draw(renderer, kind, rt) {
  const k = KINDS[kind]
  quad ??= new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, uniforms: { uN: { value: new THREE.Vector2() }, uK: { value: new THREE.Vector4() }, uArch: { value: 0 } }, vertexShader: 'out vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: `in vec2 vU; layout(location = 0) out vec4 oA; layout(location = 1) out vec4 oB; uniform vec2 uN; uniform vec4 uK; uniform float uArch;
      vec4 dice(vec2 p){ vec4 q = fract(vec4(p.xyx, p.y + 7.) * vec4(.1031, .1030, .0973, .1099)); q += dot(q, q.wzxy + 33.33); return fract((q.xxyz + q.yzzw) * q.zywx); }
      void main(){
        vec2 S = ${TILE} / uN, m = vU * ${TILE}, c0 = floor(vU * uN), nn = vec2(0.), root = m; float top = 0., tone = .5; const float T = 6.2831853;
        for (int j = -3; j <= 3; j++) for (int i = -3; i <= 3; i++) {
          vec2 c = c0 + vec2(i, j), id = mod(c, uN), u = id / uN; vec4 r = dice(id + 3.), o = dice(id.yx + 91.); vec2 a = (c + .5 + (r.xy - .5) * uK.z) * S;
          float w = uK.w * (.9 * sin(T * (u.x + .16 * sin(T * u.y))) + .8 * cos(T * (u.y * 2. + .2 * sin(T * u.x)))) + (r.z - .5) * (.5 + uK.w * .5); // the way it lies: neighbours nearly the same, turning slowly, and the tile closes on itself
          vec2 d = vec2(cos(w), sin(w)) * uK.x * (.65 + .7 * r.w); float t = clamp(dot(m - a, d) / dot(d, d), 0., 1.); vec2 q = m - a - d * t; float rad = uK.y * (1. - .30 * t * (1. - uArch)) * (.82 + .36 * o.x), e = dot(q, q) / (rad * rad); if (e >= 1.) continue;
          float z = .10 + mix(t, sin(3.1416 * clamp(t, .08, .92)), uArch) * .42 + .30 * sqrt(1. - e) + .18 * o.y; if (z > top) { top = z; nn = q / rad * .8 + (uArch > .5 ? normalize(d) * (t - .5) * .9 : normalize(d) * .22); tone = o.z; root = a; }
        }
        oA = vec4(nn * .5 + .5, top, tone); oB = vec4((root - m) / .06 + .5, 0., 1.);
      }` }))
  quad.frustumCulled = false; const u = quad.material.uniforms; u.uN.value.set(...k.n); u.uK.value.set(k.lean, k.r, k.jit, k.turn); u.uArch.value = k.arch ?? 0
  const was = renderer.getRenderTarget(), auto = renderer.autoClear; renderer.setRenderTarget(rt); renderer.render(quad, new THREE.Camera()); renderer.setRenderTarget(was); renderer.autoClear = auto
}
export function pile(renderer, kind) {
  let rt = made.get(kind); if (rt) return rt.textures
  rt = new THREE.WebGLRenderTarget(1024, 1024, { count: 2, depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, anisotropy: 4 }); made.set(kind, rt); draw(renderer, kind, rt); return rt.textures
}
export function repile(renderer) { for (const [kind, rt] of made) draw(renderer, kind, rt) } // after the graphics chip was reset

// kind of wool, how high it stands (m), how much it shines the way it is brushed, how dark it gets between the tufts
export const WOOL = { rug_01: ['shag', 0.024, 0.10, 0.62], rug_02: ['loop', 0.013, 0.05, 0.6], rug_03: ['cut', 0.009, 0.12, 0.42], rug_04: ['cut', 0.014, 0.10, 0.5], rug_05: ['cut', 0.011, 0.16, 0.42], rug_06: ['cut', 0.009, 0.24, 0.36], rug_07: ['cut', 0.008, 0.12, 0.40], rug_08: ['cut', 0.008, 0.18, 0.36], rug_09: ['loop', 0.006, 0.05, 0.46] }
export const PILE = /* glsl */ `
uniform sampler2D uPile, uRoot; uniform vec3 uWool; vec3 tuft; float deep; // tuft: which way it faces (xy) and its shade. deep: how much light gets down to this point
// where the line of sight meets the wool, as a way over the floor (m)
vec2 comb(vec3 P){
  vec3 V = P - cameraPosition; float d = length(V); V /= d; vec2 p = P.xz / ${TILE}, gx = dFdx(p), gy = dFdy(p), q = p; float lod = max(0., log2(sqrt(max(length(gx) * length(gy), 1e-12)) * 1024.) - .6 + uLod), near = 1. - smoothstep(2.4, 4.2, d); vec2 go = V.xz / max(-V.y, .28) * (uWool.x / ${TILE}); vec4 c = textureLod(uPile, q, lod);
  if (near > 0.) { float h = 1.; for (int i = 0; i < 6; i++) { if (c.b >= h) break; h -= .15; q = p + go * (1. - h) * near; c = textureLod(uPile, q, lod); } }
  float fine = 1. - smoothstep(2., 6., lod); deep = mix(1., (1. - uWool.z) + uWool.z * 1.5 * c.b, fine); tuft = vec3((c.rg - .5) * 2. * fine, mix(1., .86 + .28 * c.a, fine)); return (q - p) * ${TILE} + (textureLod(uRoot, q, lod).rg - .5) * .06 * fine; }`
