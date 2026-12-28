// Parked and moving cars: one smooth body per type, painted, glazed and lit in the shader from the shape's own coordinates (x forward, y up, z to the side).
import * as THREE from 'three'
import { SKY, SkyMaterial } from './sky.js'
import { HAZE } from './city.js'

const lerp = (t, a) => { let i = 0; while (i < a.length - 2 && t > a[i + 1][0]) i++; const [x0, v0] = a[i], [x1, v1] = a[i + 1], k = Math.min(1, Math.max(0, (t - x0) / (x1 - x0))), s = k * k * (3 - 2 * k); return v0 + (v1 - v0) * s }
function shape(tall) { // tall: a cab-size crossover, otherwise a saloon
  const P = [], K = [], I = []; let n = 0
  const strip = (rows, cols, at) => { for (let i = 0; i <= rows; i++) for (let j = 0; j <= cols; j++) { const [x, y, z, k, t] = at(i / rows, j / cols); P.push(x, y, z); K.push(k, t) } for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) { const a = n + i * (cols + 1) + j, b = a + cols + 1; I.push(a, b, a + 1, b, b + 1, a + 1) } n += (rows + 1) * (cols + 1) }
  const pow = (v, e) => Math.sign(v) * Math.abs(v) ** e, up = tall ? 0.12 : 0
  // lower body, front to back
  const topY = [[-2.36, 0.74], [-2.28, 0.92], [-2.05, 1.0 + up * 0.6], [-1.6, 1.02 + up * 0.7], [0.7, 0.98 + up * 0.7], [1.15, 0.95 + up * 0.7], [1.9, 0.82 + up * 0.7], [2.2, 0.72 + up * 0.6], [2.34, 0.58]], botY = [[-2.36, 0.42], [-2.2, 0.27], [-1.8, 0.21], [1.8, 0.2], [2.2, 0.24], [2.34, 0.36]], wide = [[-2.36, 0.62], [-2.27, 0.8], [-2.0, 0.875], [-1.2, 0.91], [1.0, 0.905], [1.8, 0.875], [2.15, 0.79], [2.34, 0.56]]
  strip(44, 36, (u, v) => { const c = u * 2 - 1, x = 2.35 * Math.sin(c * Math.PI / 2) * 0.6 + 2.35 * c * 0.4, a = v * Math.PI * 2, end = Math.min(1, (1 - Math.abs(x) / 2.352) * 40), t = lerp(x, topY), b = lerp(x, botY), w = lerp(x, wide), m = (t + b) / 2, h = (t - b) / 2, sy = pow(Math.sin(a), 0.34), cz = pow(Math.cos(a), 0.3), y = m + h * sy * end, lean = 1 - 0.055 * Math.max(0, sy) ** 2 - 0.05 * Math.max(0, -sy); return [x, y, w * cz * lean * end, 0, 0] })
  // glass house and roof
  const F = tall ? [[0, 1.3], [0.55, 0.78], [1, 0.34]] : [[0, 1.22], [0.55, 0.72], [1, 0.22]], B = tall ? [[0, -2.2], [0.55, -2.02], [1, -1.72]] : [[0, -2.0], [0.55, -1.5], [1, -1.0]], top = tall ? 1.6 : 1.44, belt = 0.94 + up * 0.7
  strip(18, 48, (u, v) => { const t = Math.min(1, u / 0.72), r = u > 0.72 ? (u - 0.72) / 0.28 : 0, f = lerp(t, F), b = lerp(t, B), cx = (f + b) / 2, L = ((f - b) / 2) * (1 - r), w = (0.83 - 0.2 * t ** 1.4) * (1 - r), a = v * Math.PI * 2, x = cx + L * pow(Math.cos(a), 0.42), z = w * pow(Math.sin(a), 0.46); return [x, belt + (top - belt) * t + 0.045 * (1 - (1 - r) ** 2), z, 1, t + r] })
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aK', new THREE.Float32BufferAttribute(K, 2)); g.setIndex(I); g.computeVertexNormals()
  const N = g.attributes.normal, seam = (a, b) => { const v = [N.getX(a) + N.getX(b), N.getY(a) + N.getY(b), N.getZ(a) + N.getZ(b)], l = Math.hypot(...v) || 1; for (const i of [a, b]) N.setXYZ(i, v[0] / l, v[1] / l, v[2] / l) }; for (let i = 0; i <= 44; i++) seam(i * 37, i * 37 + 36); const o = 45 * 37; for (let i = 0; i <= 18; i++) seam(o + i * 49, o + i * 49 + 48)
  // wheels, mirrors, roof light
  const parts = [], add = (q, k, t) => { q = q.index ? q : q; const c = q.attributes.position.count; q.setAttribute('aK', new THREE.Float32BufferAttribute(Array.from({ length: c * 2 }, (_, i) => (i % 2 ? t : k)), 2)); parts.push(q) }
  for (const x of [-1.42, 1.42]) for (const z of [-1, 1]) add(new THREE.CylinderGeometry(0.335, 0.335, 0.22, 28).rotateX(Math.PI / 2).translate(x, 0.335, z * 0.79), 2, x)
  for (const z of [-1, 1]) add(new THREE.SphereGeometry(1, 12, 8).scale(0.07, 0.065, 0.1).translate(0.78, belt + 0.07, z * 0.96), 3, 0)
  parts.unshift(g); const pos = [], nor = [], kk = [], idx = []; let v = 0; for (const q of parts) { pos.push(...q.attributes.position.array); nor.push(...q.attributes.normal.array); kk.push(...q.attributes.aK.array); for (const i of q.index.array) idx.push(i + v); v += q.attributes.position.count }
  const m = new THREE.BufferGeometry(); m.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); m.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); m.setAttribute('aK', new THREE.Float32BufferAttribute(kk, 2)); m.setIndex(idx); return m
}
let saloon, cab
const PAINT = [[0.80, 0.46, 0.012], [0.012, 0.013, 0.016], [0.34, 0.35, 0.36], [0.016, 0.028, 0.055], [0.62, 0.62, 0.60], [0.14, 0.012, 0.014]]
const material = (c, tall, drives) => new SkyMaterial({ side: THREE.DoubleSide, uniforms: { uLive: { value: drives ? 1.3 : 1 } /* see RANGE in post.js */, uC: { value: new THREE.Color(...PAINT[c]) }, uTall: { value: tall ? 1 : 0 } }, vertexShader: 'attribute vec2 aK; varying vec3 vP, vN, vO; varying vec2 vK; void main(){ vO = position; vK = aK; vP = (modelMatrix * vec4(position, 1.)).xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }', fragmentShader: `varying vec3 vP, vN, vO; varying vec2 vK; uniform vec3 uC; uniform float uTall, uLive; uniform samplerCube uEnv; uniform float uOn; ${SKY}${HAZE}
  float bx(vec2 p, vec2 c, vec2 h, float r){ vec2 d = abs(p - c) - h + r; return length(max(d, 0.)) + min(max(d.x, d.y), 0.) - r; }
  void main(){
    vec3 n = normalize(vN), V = normalize(vP - cameraPosition); if (dot(n, V) > 0.) n = -n; vec3 o = vO, col = uC, emit = vec3(0.); float rough = .06, coat = .05, az = abs(o.z), fw = fwidth(o.x) + fwidth(o.y) + .002; float kind = floor(vK.x + .5), lift = uTall * .05;
    if (kind < .5) { // body
      vec2 w1 = o.xy - vec2(1.42, .335), w2 = o.xy - vec2(-1.42, .335); float arch = min(length(w1), length(w2)); float side = smoothstep(.45, .6, az);
      float seam = min(min(abs(o.x - .82 + (o.y - .6) * .08), abs(o.x + .28)), abs(o.x + 1.12 - max(0., .55 - o.y) * .35)); seam = max(seam, .32 - o.y); col *= 1. - .85 * side * (1. - smoothstep(.004, .004 + fw, seam)) * step(o.y, .97 + lift * 2.);
      if (abs(o.x) < 1.4 && side > .5) { float hd = min(bx(o.xy, vec2(.02, .84 + lift), vec2(.085, .012), .01), bx(o.xy, vec2(-.9, .84 + lift), vec2(.085, .012), .01)); col = mix(vec3(.10), col, smoothstep(0., fw, hd)); }
      if (o.x > 1.95) { float hl = bx(vec2(az, o.y), vec2(.63, .66 + lift), vec2(.17, .055), .03); if (hl < 0.) { col = vec3(.03); emit = vec3(1.,.93,.80) * ((2.2 * exp(-pow(length(vec2(az - .66, (o.y - .66 - lift) * 1.6)) * 11., 2.)) * 3. + .35) * max(uLamp, .12)); } float gr = bx(vec2(o.z, o.y), vec2(0., .47), vec2(.52, .10), .05); if (gr < 0.) col = vec3(.006) + .05 * step(.6, fract(o.y * 26.)); if (o.y < .33) col = vec3(.012); }
      if (o.x < -2.02) { float tl = bx(vec2(az, o.y), vec2(.62, .83 + lift), vec2(.19, .06), .03); if (tl < 0.) { col = vec3(.08,.004,.004); emit = vec3(1.,.035,.015) * (.75 + 1.8 * exp(-pow(length(vec2(az - .62, o.y - .83 - lift)) * 12., 2.))) * max(uLamp, .1); } float pl = bx(vec2(o.z, o.y), vec2(0., .72), vec2(.155, .075), .01); if (pl < 0.) { col = vec3(.55,.5,.38); coat = .02; } if (o.y < .38) col = vec3(.012); }
      if (o.y < .255) { col = vec3(.010); coat = .01; } if (arch < .405 && side > .5) { col = vec3(.002); coat = 0.; }
    } else if (kind < 1.5) { // windows and roof
      float t = vK.y, front = smoothstep(.2, .3, abs(normalize(n.xz).x)); vec3 on = vec3(0.); float glass = step(.05, t) * step(t, .90); float pB = step(abs(o.x + .28 + (t - .5) * .06), .035), pC = uTall > .5 ? step(abs(o.x + 1.28), .035) : 0.; float corner = 0.; { float f = mix(${'1.22, .22'}, t); } if (az > .5) { if (pB + pC > .5) glass = 0.; }
      if (glass > .5) { col = vec3(.008,.010,.012); coat = .07; rough = .02; } else if (t < .06 || (t < .93 && glass < .5)) { col = vec3(.012); }
    } else if (kind < 2.5) { vec2 p = o.xy - vec2(vK.y, .335); float r = length(p), a = atan(p.y, p.x); if (r < .235 && az > .88) { float sp = smoothstep(.30, .42, abs(fract(a / 1.2566) - .5) + (.2 - r) * .5); col = mix(vec3(.42,.43,.45), vec3(.01), sp * step(.05, r) * step(r, .215)); rough = .25; coat = .25; } else { col = vec3(.012); rough = .6; coat = .015; } }
    vec3 R = reflect(V, n), env = uOn > .5 ? textureLod(uEnv, R, 1. + rough * 7.).rgb : skyL(vec3(R.x, abs(R.y), R.z), 3.) * smoothstep(-.1, .3, R.y); float F = coat + (1. - coat) * pow(1. - clamp(dot(-V, n), 0., 1.), 5.) * step(.001, coat); float ao = smoothstep(.1, .75, o.y) * .6 + .4;
    vec3 light = dusk(n) * 1.3 + vec3(1.,.60,.30) * exp(-max(vP.y, 0.) / 8.) * (.14 + .34 * max(n.y, 0.)) * uLamp; vec3 c = col * light * ao + min(env, vec3(6.)) * F * mix(.35, 1., smoothstep(-.4, .1, R.y)) + min(glint(R, 500.), vec3(10.)) * F * uSunOn * sunShade(vP, n) + emit; gl_FragColor = vec4(haze(c, vP), uLive);
  }` }, 'uEnv', 'uOn')
const mats = {}; export const TAXI = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 2.1, 1.3) }) // the sign on a cab's roof
// what drives is marked in the alpha of the frame, see RANGE in post.js: the sign, and the shadow under the car, which lifts it
const SIGN = new THREE.ShaderMaterial({ uniforms: { c: { value: TAXI.color } }, vertexShader: 'void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'uniform vec3 c; void main(){ gl_FragColor = vec4(c, 1.3); }' }), LIFT = { blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor }
export function cars(list, drive) {
  saloon ??= shape(false); cab ??= shape(true)
  const g = new THREE.Group(), under = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, ...(drive && LIFT), vertexShader: 'varying vec2 u; void main(){ u = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec2 u; void main(){ vec2 d = max(abs(u) - vec2(.62, .34), 0.) / vec2(.38, .66); gl_FragColor = vec4(0., 0., .004, .86 * smoothstep(1., 0., length(d))); }' }), shade = new THREE.PlaneGeometry(5.9, 3.1).rotateX(-Math.PI / 2).translate(0, 0.06, 0)
  for (const [x, y, ns, c, away] of list) { const tall = c === 0 || c === 1 || c === 4, k = new THREE.Group(), m = (mats[c + '-' + tall + '-' + !!drive] ??= material(c, tall, drive)), s = new THREE.Mesh(shade, under); s.renderOrder = 7; k.add(s, new THREE.Mesh(tall ? cab : saloon, m)); if (!c) { const q = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.13, 0.5), drive ? SIGN : TAXI); q.position.set(-0.45, 1.7, 0); k.add(q) } k.position.set(x, 0, -y); k.rotation.y = (ns ? Math.PI / 2 : 0) + (away ? Math.PI : 0); g.add(k) }
  return g
}
