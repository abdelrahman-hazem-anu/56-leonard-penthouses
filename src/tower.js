// 56 Leonard: the staggered shaft, the crown of penthouses and the corner of Leonard and Church down below.
import * as THREE from 'three'
import { SKY, NOISE, SkyMaterial, PHOTO, DAY } from './sky.js'
import { HAZE, WET } from './city.js'
import { SCREEN, SSR } from './screen.js'
import { cars, TAXI } from './cars.js'

const rng = (s) => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }

// collects boxes and wall strips in plan coordinates (x east, y north, z up)
class Mesher {
  constructor() { this.P = []; this.N = []; this.U = []; this.I = []; this.n = 0 }
  quad(a, b, c, d, n, u = [0, 0, 1, 1], extra = 0) { for (const [p, s, t] of [[a, u[0], u[1]], [b, u[2], u[1]], [c, u[2], u[3]], [d, u[0], u[3]]]) { this.P.push(p[0], p[2], -p[1]); this.N.push(n[0], n[2], -n[1]); this.U.push(s, t, extra) } this.I.push(this.n, this.n + 1, this.n + 2, this.n, this.n + 2, this.n + 3); this.n += 4 }
  box(x0, y0, z0, x1, y1, z1) {
    this.quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0]); this.quad([x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1], [0, 1, 0]); this.quad([x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1], [1, 0, 0]); this.quad([x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [-1, 0, 0])
    this.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1]); this.quad([x0, y1, z0], [x1, y1, z0], [x1, y0, z0], [x0, y0, z0], [0, 0, -1])
  }
  // four glass walls of one floor; u runs in metres, v from floor to ceiling, extra numbers the floor
  walls(x0, y0, x1, y1, z0, z1, id) { const h = z1 - z0; this.quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0], [x0, 0, x1, h], id); this.quad([x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1], [0, 1, 0], [-x1, 0, -x0, h], id + 0.25); this.quad([x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1], [1, 0, 0], [y0, 0, y1, h], id + 0.5); this.quad([x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [-1, 0, 0], [-y1, 0, -y0, h], id + 0.75) }
  mesh(mat) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.N, 3)); g.setAttribute('aU', new THREE.Float32BufferAttribute(this.U, 3)); g.setIndex(this.I); return new THREE.Mesh(g, mat) }
}

// Bare concrete. Roofs that stick out beyond the home above are paved, with gravel along the glass; undersides show the boards they were cast in; both catch the light of the rooms next to them
const concrete = (homes) => new SkyMaterial({ defines: { HOMES: homes.length }, uniforms: { uC: { value: new THREE.Color(0.47, 0.455, 0.43) }, uPlate: { value: homes.map((h) => new THREE.Vector4(...h.plate)) }, uLevel: { value: homes.map((h) => new THREE.Vector2(h.z, h.z + h.ceiling)) } }, vertexShader: 'varying vec3 vP, vN; void main(){ vP = (modelMatrix * vec4(position, 1.)).xyz; vN = normal; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }', fragmentShader: `varying vec3 vP, vN; uniform vec3 uC; uniform vec4 uPlate[HOMES]; uniform vec2 uLevel[HOMES]; uniform sampler2D uPav; ${SKY}${NOISE}${HAZE}
  float gap(vec2 f, float k, float w){ vec2 e = .5 - abs(f - .5); float a = max(k * .5, w); return (1. - smoothstep(a - w * .6, a + w * .6, min(e.x, e.y))) * min(1., k * .5 / a); } // joints
  void main(){
    vec3 n = normalize(vN); bool top = n.y > .5, under = n.y < -.5; vec2 q = top || under ? vP.xz : vec2(vP.x + vP.z, vP.y); float d = length(vP - cameraPosition), near = 1. - smoothstep(20., 70., d), glass = 99.;
    for (int i = 0; i < HOMES; i++) { float h = vP.y - (top ? uLevel[i].x : uLevel[i].y); if (top ? abs(h + .045) < .03 : under && h > -.1 && h < 1.5) { vec2 p = vec2(vP.x, -vP.z), e = max(max(uPlate[i].xy - p, p - uPlate[i].zw), 0.); glass = min(glass, length(e)); } } // metres to the nearest window
    float g = .86 + .22 * vn(q * 1.7) * vn(q * vec2(.4, 6.)) + .06 * vn(q * 14.), lamp = n.y < -.5 ? .30 : n.y > .5 ? .05 : .035; vec3 c = uC, li = dusk(n); li = mix(vec3(dot(li, vec3(.3,.5,.2))), li, .70); float wetness = 0.; vec3 N = n;
    if (near > 0.) {
      vec2 u = q / 1.7; float grain = dot(texture2D(uPav, u).rgb + texture2D(uPav, u.yx * .31 + .4).rgb, vec3(.5)) / max(dot(textureLod(uPav, u, 12.).rgb, vec3(1.)), .02), cloud = vn(q * .42) * .6 + vn(q * 1.3 + 9.) * .4, x = 1.;
      if (top && glass < 90.) {
        vec2 s = q / .75, id = floor(s); float w = max(fwidth(s.x), fwidth(s.y)), j = gap(fract(s), .016, w), sharp = 1. - smoothstep(.25, .8, w); x = mix(.92, .80 + .26 * h21(id + 3.), sharp) * mix(1., grain, .75) * (.80 + .36 * cloud) * (1. - .62 * j);
        vec2 pq = q * 26.; float stones = 1. - smoothstep(.30, .36, glass), sw = smoothstep(.9, .3, fwidth(pq.x) + fwidth(pq.y)), peb = mix(.5, vn(pq) * .65 + vn(pq * 2.3 + 5.) * .35, sw); x = mix(x, .20 + .95 * peb * peb, stones); li *= .62 + .38 * smoothstep(0., 3.2, glass);
        wetness = smoothstep(.50, .66, cloud * .8 + vn(q * 3.1) * .16 - (1. - uWet) * .22) * (1. - stones) * .9; x *= 1. - .34 * max(wetness, .35 * uWet); lamp = .03 + .30 * exp(-glass / 1.4);
      } else if (under) {
        vec2 s = q / vec2(2.44, 1.22), f = fract(s); float w = max(fwidth(s.x), fwidth(s.y)), j = gap(f, .010, w); vec2 h = abs(abs(f - .5) - vec2(.34, .25)) * vec2(2.44, 1.22); float hole = 1. - smoothstep(.014, .020 + fwidth(q.x), length(h)); x = (.90 + .14 * h21(floor(s) + 7.)) * mix(1., grain, .45) * (.84 + .28 * cloud) * (1. - .38 * j) * (1. - .55 * hole); lamp = .10 + .30 * exp(-glass / 2.4);
      } else x = mix(1., grain, .5) * (.80 + .34 * vn(vec2(q.x * 3.2, q.y * .5))) * (.92 + .12 * vn(q * 9.));
      g = mix(g, x, near); lamp = mix(n.y < -.5 ? .30 : n.y > .5 ? .05 : .035, lamp, near);
    }
    c = uC * g * li + uC * g * vec3(1.,.62,.32) * lamp * uLamp + uC * vec3(1.,.55,.24) * exp(-max(vP.y, 0.) / 14.) * .34 * uLamp * (n.y > .5 ? .5 : 1.);
    if (top && near > 0.) { vec3 V = normalize(vP - cameraPosition), R = reflect(V, normalize(vec3((vn(q * 5.) - .5) * .02, 1., (vn(q * 5. + 7.) - .5) * .02))); c += (skyL(vec3(R.x, max(R.y, .01), R.z), mix(4., 1.5, wetness)) + glint(R, 400.) * wetness) * (.03 + .97 * pow(1. - clamp(-V.y, 0., 1.), 5.)) * mix(.22, .95, wetness) * near; }
    gl_FragColor = vec4(haze(c, vP), 1.); }` }, 'uPav')

// windows with a real room behind each pane
const roomsBehind = () => new SkyMaterial({ vertexShader: 'attribute vec3 aU; varying vec3 vP, vN, vU; void main(){ vP = (modelMatrix * vec4(position, 1.)).xyz; vN = normal; vU = aU; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }', fragmentShader: `varying vec3 vP, vN, vU; uniform sampler2D uFronts; ${SKY}${NOISE}${HAZE}
  void main(){
    vec3 n = normalize(vN), V = normalize(vP - cameraPosition), t = normalize(cross(vec3(0,1,0), n)); float W = 4.2, H = 3.35, D = 6.;
    vec2 u = vec2(vU.x, vU.y); float id = floor(u.x / W), fl = floor(vU.z * 4. + .5), r = h21(vec2(id * 1.7 + fl * 3.1, fl)), r2 = h21(vec2(fl, id + 9.)); vec3 ray = vec3(dot(V, t), V.y, max(-dot(V, n), 1e-3)); vec3 p = vec3(u.x - id * W, u.y, 0.);
    vec3 farP = vec3(ray.x > 0. ? W : 0., ray.y > 0. ? H : 0., D), k = (farP - p) / (abs(ray.x) < 1e-4 ? vec3(1e4, ray.yz) : ray); float d = min(min(k.x > 0. ? k.x : 1e4, k.y > 0. ? k.y : 1e4), k.z); vec3 h = p + ray * d; float lit = step(r, .66 * (.2 + .8 * uLit)); float br = mix(.35, 1.15, r2 * r2);
    vec3 warm = mix(vec3(1.,.60,.30), vec3(1.,.80,.56), h21(vec2(id, fl * 2.))), wall = mix(vec3(.78,.72,.64), vec3(.42,.34,.27), step(.7, r2)); vec3 c;
    if (d == k.z) { c = wall * (.45 + .5 * h.y / H); vec2 a = vec2(h.x / W - .5 + (r2 - .5) * .3, h.y - 1.65); if (abs(a.x) < .17 && abs(a.y) < .55) c = mix(vec3(.12,.18,.26), vec3(.7,.35,.15), h21(vec2(id, fl))); if (h.y < .8 && abs(h.x - W * .5) < 1.2) c = wall * .22; }
    else if (d == k.y) { c = ray.y > 0. ? vec3(.88,.84,.78) * .85 + step(length(vec2(mod(h.x, 1.4) - .7, mod(h.z, 1.5) - .75)), .11) * 3.2 : vec3(.30,.19,.11) * .8; } else c = wall * (.42 + .4 * h.y / H) * (.75 + .25 * smoothstep(D, 0., h.z));
    vec3 dayIn = c * uRoom; c *= warm * br * lit * .62 * uWin; c += (1. - lit) * vec3(.012,.016,.024) * (.3 + .7 * uLamp) + dayIn; float ph = step(.22, r2) * lit; { bool off = r2 > .72; float row = floor(h21(vec2(id * 2.3, fl)) * 3.), col = 2. * floor(h21(vec2(fl * 1.3, id)) * 2.) + mod(row, 2.), cell = (off ? 24. : 36.) + row * 4. + col; vec4 wn = off ? vec4(.02,.24,.93,.79) : vec4(.05,.115,.97,.89); vec2 g = vec2(p.x / W, u.y / H), sh = ray.xy / ray.z * vec2(.075, .09); g = clamp((g - .5) * .84 + .5 + clamp(sh, -.08, .08), .002, .998); if (h21(vec2(id, fl * 7.)) > .5) g.x = 1. - g.x; vec2 q = mix(wn.xy, wn.zw, g); vec2 dx = dFdx(u) / vec2(W, H) / vec2(8., 9.), dy = dFdy(u) / vec2(W, H) / vec2(8., 9.); vec4 tx = textureGrad(uFronts, (vec2(mod(cell, 8.), floor(cell / 8.)) + vec2(q.x, 1. - q.y)) / vec2(8., 9.), dx, dy); c = mix(c, tx.rgb * mix(1.5, 3.3, h21(vec2(id * 5., fl))) * (off ? 1. : 1.15) * uWin + dayIn * .5, ph); }
    float cur = r > .3 ? .16 : .34, q = p.x / W; float cl = max(smoothstep(cur + .01, cur, q), smoothstep(1. - cur - .01, 1. - cur, q)); c = mix(c, vec3(.75,.68,.58) * warm * (lit * br * .42 * uWin + .02 + uRoom * 1.4) * (.7 + .3 * sin(p.x * 46.)), cl * step(.45, r2) * (1. - ph));
    float fw = fwidth(u.x) + .004, mm = abs(mod(u.x + W * .25, W * .5) - W * .25); float mul = 1. - smoothstep(.045, .045 + fw, W * .25 - mm); float rail = max(1. - smoothstep(.09, .09 + fw, u.y), smoothstep(H - .02, H + .04, u.y));
    vec3 tn = normalize(n + (vec3(h21(vec2(id, fl)), h21(vec2(fl, id)), r) - .5) * .03), R = reflect(V, tn); R.y = abs(R.y); float F = .07 + .88 * pow(1. - clamp(-dot(V, tn), 0., 1.), 4.5), sk = .05 + .3 * vn(vec2(atan(R.x, R.z) * 9., 3.)) * step(vP.y, 60.); c = c * (1. - F) + (mix(uTown + vec3(.005,.004,.005), skyL(R, 1.5), smoothstep(sk - .015, sk + .015, R.y)) + glint(R, 900.)) * F; c = mix(c, vec3(.05,.048,.045) * (dusk(n) * 2. + .1), clamp(max(mul, rail), 0., 1.)); gl_FragColor = vec4(haze(c, vP), 1.); }` }, 'uFronts')

const flat = (r, g, b, e = 0) => new SkyMaterial({ uniforms: { uC: { value: new THREE.Color(r, g, b) }, uE: { value: e } }, vertexShader: 'varying vec3 vP, vN; void main(){ vec4 q = vec4(position, 1.); vec3 m = normal;\n#ifdef USE_INSTANCING\nq = instanceMatrix * q; m = mat3(instanceMatrix) * m;\n#endif\nvP = (modelMatrix * q).xyz; vN = normalize(mat3(modelMatrix) * m); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }', fragmentShader: `varying vec3 vP, vN; uniform vec3 uC; uniform float uE; ${SKY}${HAZE} void main(){ vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; vec3 V = normalize(vP - cameraPosition), R = reflect(V, n); vec3 c = uC * (dusk(n) + vec3(1.,.56,.25) * exp(-max(vP.y, 0.) / 8.) * (.30 + .30 * max(n.y, 0.)) * uLamp) + uC * uE; c += duskSky(vec3(R.x, abs(R.y), R.z)) * (.03 + .5 * pow(1. - clamp(dot(-V, n), 0., 1.), 5.)); gl_FragColor = vec4(haze(c, vP), 1.); }` })
const skyGlass = () => new SkyMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, premultipliedAlpha: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, vertexShader: 'varying vec3 vP, vN; void main(){ vP = (modelMatrix * vec4(position, 1.)).xyz; vN = normal; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }', fragmentShader: `varying vec3 vP, vN; ${SKY} void main(){ vec3 V = normalize(vP - cameraPosition), n = normalize(vN); if (dot(V, n) > 0.) n = -n; float F = .05 + .95 * pow(1. - clamp(dot(-V, n), 0., 1.), 5.); vec3 R = reflect(V, n); gl_FragColor = vec4((duskSky(vec3(R.x, abs(R.y) + .02, R.z)) + min(glint(R, 700.), vec3(14.))) * F, .05 + F * .8); }` })

// outline of the terraces: every edge that does not touch the home or another strip
export function guards(ph) {
  const all = ph.terraces.flatMap((t) => t.parts.map((p) => p.r)), P = ph.plate, inside = (x, y) => [P, ...all].some((q) => x > q[0] && x < q[2] && y > q[1] && y < q[3]), out = []
  for (const [x0, y0, x1, y1] of all) for (const [s, at, lo, hi] of [['W', x0, y0, y1], ['E', x1, y0, y1], ['S', y0, x0, x1], ['N', y1, x0, x1]]) {
    const v = s === 'W' || s === 'E', o = s === 'W' || s === 'S' ? -0.05 : 0.05, br = [...new Set([lo, hi, ...[P, ...all].flatMap((q) => (v ? [q[1], q[3]] : [q[0], q[2]])).filter((c) => c > lo && c < hi)])].sort((a, b) => a - b)
    for (let i = 0; i + 1 < br.length; i++) { const m = (br[i] + br[i + 1]) / 2; if (inside(v ? at + o : m, v ? m : at + o)) continue; out.push(v ? [at, br[i], at, br[i + 1], s] : [br[i], at, br[i + 1], at, s]) }
  }
  return out
}

export function makeTower(homes) {
  const group = new THREE.Group(), shaft = new THREE.Group(), crown = new THREE.Group(), street = new THREE.Group(); group.add(shaft, crown, street); const r = rng(5656), con = concrete(homes), gl = skyGlass()
  // ---- shaft
  const S = new Mesher(), G = new Mesher(), B = new Mesher(), F = new Mesher(); let z = 0
  const lobby = [[-26, -16.4, 7.4, 16.4], [7.4, -16.4, 17.6, 4.4]]; for (const q of lobby) { G.walls(q[0], q[1], q[2], q[3], 0.1, 3.5, 900); G.walls(q[0], q[1], q[2], q[3], 3.7, 7.1, 901); S.box(q[0] - 0.12, q[1] - 0.12, 3.45, q[2] + 0.12, q[3] + 0.12, 3.75) } z = 7.5
  for (let i = 0; z < 199; i++) {
    const base = i < 7, topish = i > 41, f = base ? 4.4 : i === 48 ? 199.55 - z : 3.86, h = Math.min(f, 199.55 - z); if (h < 2) break
    const j = base ? 2.6 : topish ? 1.8 : 0.35, J = () => (r() - 0.5) * 2 * j, plate = base ? [-24.4 + J(), -14.6 + J(), 15.4 + J(), 14.6 + J()] : [-13.4 + J(), -11.4 + J(), 13.4 + J(), 11.4 + J()], [x0, y0, x1, y1] = plate
    S.box(x0 - 0.45, y0 - 0.45, z - 0.42, x1 + 0.45, y1 + 0.45, z); G.walls(x0, y0, x1, y1, z, z + h - 0.42, i)
    const nb = base ? 3 : topish ? 3 : 2
    for (let b = 0; b < nb; b++) {
      const s = 'SENW'[(b + Math.floor(r() * 4)) % 4], v = s === 'E' || s === 'W', L = v ? y1 - y0 : x1 - x0, w = L * (0.22 + r() * 0.3), a = (v ? y0 : x0) + r() * (L - w), d = base || topish ? 2.2 + r() * 1.6 : 1.7, q = { S: [a, y0 - d, a + w, y0], N: [a, y1, a + w, y1 + d], W: [x0 - d, a, x0, a + w], E: [x1, a, x1 + d, a + w] }[s]
      S.box(q[0], q[1], z - 0.4, q[2], q[3], z - 0.01); const [a0, b0, a1, b1] = q, H = 1.1
      const e = { S: [[a0, b0, a1, b0], [a0, b0, a0, b1], [a1, b0, a1, b1]], N: [[a0, b1, a1, b1], [a0, b0, a0, b1], [a1, b0, a1, b1]], W: [[a0, b0, a0, b1], [a0, b0, a1, b0], [a0, b1, a1, b1]], E: [[a1, b0, a1, b1], [a0, b0, a1, b0], [a0, b1, a1, b1]] }[s]
      for (const [p, q1, p2, q2] of e) { B.quad([p, q1, z], [p2, q2, z], [p2, q2, z + H], [p, q1, z + H], p === p2 ? [1, 0, 0] : [0, 1, 0]); F.box(Math.min(p, p2) - 0.03, Math.min(q1, q2) - 0.03, z + H, Math.max(p, p2) + 0.03, Math.max(q1, q2) + 0.03, z + H + 0.05) }
    }
    z += f
  }
  const cols = [[-12, -10], [0, -10], [12, -10], [-12, 10], [0, 10], [12, 10]]; for (const [x, y] of cols) S.box(x - 0.45, y - 0.45, x === 12 && y < 0 ? 7.2 : 0, x + 0.45, y + 0.45, 199.4)
  const dark = flat(0.05, 0.048, 0.045); const glm = B.mesh(gl); glm.renderOrder = 3; glm.layers.set(1); shaft.add(S.mesh(con), G.mesh(roomsBehind()), F.mesh(dark), glm)
  // ---- crown: slabs for every penthouse, plus a light window frame that is swapped for the real one when you step in
  const C = new Mesher(), skins = {}
  for (const ph of homes) {
    const [x0, y0, x1, y1] = ph.plate, e = 0.32, z0 = ph.z, H = ph.ceiling; C.box(x0 - e, y0 - e, z0 - 0.47, x1 + e, y1 + e, z0 - 0.035); C.box(x0 - 0.02, y0 - 0.02, z0 + H + 0.03, x1 + 0.02, y1 + 0.02, z0 + ph.f2f - (ph.id === 'PH60' ? 0 : 0.05))
    if (ph.party) { const x = ph.party === 'E' ? x1 : x0; C.box(x - 0.06, y0, z0, x + 0.06, y1, z0 + H) }
    for (const t of ph.terraces) for (const { r: q } of t.parts) C.box(q[0] - 0.1, q[1] - 0.1, z0 - 0.47, q[2] + 0.1, q[3] + 0.1, z0 - 0.035)
    const m = new Mesher(), g = new Mesher(), k = new THREE.Group(); k.position.y = 0
    for (const s of 'SNEW') { if (s === ph.party) continue; const v = s === 'E' || s === 'W', at = { S: y0, N: y1, W: x0, E: x1 }[s], lo = v ? y0 : x0, hi = v ? y1 : x1, n = Math.round((hi - lo) / 2.05); for (let i = 0; i <= n; i++) { const c = lo + ((hi - lo) * i) / n; v ? m.box(at - 0.07, c - 0.035, z0, at + 0.07, c + 0.035, z0 + H) : m.box(c - 0.035, at - 0.07, z0, c + 0.035, at + 0.07, z0 + H) }
      v ? g.quad([at, lo, z0], [at, hi, z0], [at, hi, z0 + H], [at, lo, z0 + H], [1, 0, 0]) : g.quad([lo, at, z0], [hi, at, z0], [hi, at, z0 + H], [lo, at, z0 + H], [0, 1, 0]) }
    for (const [a, b, c, d] of guards(ph)) { g.quad([a, b, z0], [c, d, z0], [c, d, z0 + 1.08], [a, b, z0 + 1.08], a === c ? [1, 0, 0] : [0, 1, 0]); m.box(Math.min(a, c) - 0.03, Math.min(b, d) - 0.03, z0 + 1.08, Math.max(a, c) + 0.03, Math.max(b, d) + 0.03, z0 + 1.12) }
    const gm = g.mesh(gl); gm.renderOrder = 3; gm.layers.set(1); k.add(m.mesh(dark), gm); skins[ph.id] = k; crown.add(k)
  }
  const top = homes[0], tz = top.z + top.f2f, [tx0, ty0, tx1, ty1] = top.plate; C.box(tx0 + 3, ty0 + 5, tz, tx1 - 6, ty1 - 5, tz + 2.6); crown.add(C.mesh(con))
  // ---- the corner of Leonard Street and Church Street
  const walk = new Mesher(); walk.quad([-27, -17.2, 0.02], [22.4, -17.2, 0.02], [22.4, 21, 0.02], [-27, 21, 0.02], [0, 0, 1])
  const pave = new SkyMaterial({ uniforms: SCREEN, depthWrite: false, vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }', fragmentShader: `varying vec3 vP; ${SKY}${NOISE}${HAZE}${SSR}${WET} void main(){ float g = .8 + .35 * vn(vP.xz * .8), d = length(vP - cameraPosition); vec2 u = vP.xz / 2.4; vec2 q = vP.xz - vec2(12., -11.); float shop = exp(-max(0., length(max(abs(vP.xz - vec2(-4.5, 0.)) - vec2(22., 16.5), 0.))) / 2.6); vec3 li = dusk(vec3(0,1,0)) + vec3(1.,.62,.34) * (.16 + .85 * shop) * uLamp; vec3 c = wet(texture2D(uPav, u).rgb * g * .85, uPavN, u, vP, li, -.4 * shop, d); gl_FragColor = vec4(haze(c, vP), 1.); }` }, 'uPav', 'uPavN', 'uAsph', 'uAsphN', 'uEnv', 'uOn')
  const pv = walk.mesh(pave); pv.name = 'pave'; street.add(pv)
  const zebra = new Mesher(); for (let i = 0; i < 9; i++) { const x = 23.6 + i * 1.85; zebra.quad([x, 14.5, 0.03], [x + 0.75, 14.5, 0.03], [x + 0.75, 18.5, 0.03], [x, 18.5, 0.03], [0, 0, 1]); zebra.quad([x, 32.6, 0.03], [x + 0.75, 32.6, 0.03], [x + 0.75, 36.6, 0.03], [x, 36.6, 0.03], [0, 0, 1]) } for (let i = 0; i < 5; i++) { const y = 21.7 + i * 1.75; for (const x of [16.5, 42.5]) zebra.quad([x, y, 0.03], [x + 4, y, 0.03], [x + 4, y + 0.75, 0.03], [x, y + 0.75, 0.03], [0, 0, 1]) }
  const zm = new SkyMaterial({ uniforms: SCREEN, depthWrite: false, vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }', fragmentShader: `varying vec3 vP; ${SKY}${NOISE}${HAZE}${SSR}${WET} void main(){ float d = length(vP - cameraPosition), near = smoothstep(45., 15., d), w = vn(vP.xz * 2.1) * .5 + vn(vP.xz * 9.) * .3 + vn(vP.xz * 31.) * .2; if (w * near + (1. - near) > .62 && near > 0. && w > .62) discard; vec2 u = vP.xz / 2.6; vec3 al = mix(vec3(.50,.49,.46), texture2D(uAsph, u).rgb * .5, smoothstep(.42, .62, w) * .7), c = wet(al, uAsphN, u, vP, dusk(vec3(0,1,0)) + vec3(1.,.55,.22) * .42 * uLamp, .1, d); gl_FragColor = vec4(haze(c, vP), 1.); }` }, 'uAsph', 'uAsphN', 'uPav', 'uPavN', 'uEnv', 'uOn'); const zq = zebra.mesh(zm); zq.name = 'zebra'; street.add(zq)
  // the mirrored bean, squeezed under the corner
  const beanMat = new SkyMaterial({ vertexShader: 'varying vec3 vP, vN; void main(){ vP = (modelMatrix * vec4(position, 1.)).xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }', fragmentShader: `varying vec3 vP, vN; uniform samplerCube uEnv; uniform float uOn; ${SKY} void main(){ vec3 R = reflect(normalize(vP - cameraPosition), normalize(vN)); vec3 c = uOn > .5 ? textureLod(uEnv, R, 0.).rgb : duskSky(vec3(R.x, abs(R.y), R.z)); gl_FragColor = vec4(c * vec3(.90,.92,.94), 1.); }` }, 'uEnv', 'uOn')
  const bg = new THREE.SphereGeometry(1, 72, 48), bp = bg.attributes.position; for (let i = 0; i < bp.count; i++) { let x = bp.getX(i), y = bp.getY(i), q = bp.getZ(i); y = y > 0 ? Math.pow(y, 0.72) * (1 - 0.16 * Math.exp(-((x * x + q * q) * 5))) : -Math.pow(-y, 0.5) * (1 - 0.14 * Math.exp(-((x * x + q * q) * 6))); bp.setXYZ(i, x * (1 + 0.1 * x) * 6.1, y * 3.35 + 3.3, q * 4.2) } bg.computeVertexNormals()
  const bean = new THREE.Mesh(bg, beanMat); bean.position.set(12.9, 0, -10.6); bean.rotation.y = 0.62; street.add(bean)
  // trees, lamps and parked cars
  const pole = flat(0.06, 0.06, 0.065), lampGlow = new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 3.1, 1.5) }), at = [[-20, 19.6], [-11, 19.6], [-2, 19.6], [20.8, 8], [20.8, -1], [20.8, -10], [42.6, 6], [42.6, -6], [42.8, 46], [21, 46], [21, 58], [42.8, -19], [42.8, -31], [20.8, 71], [42.8, 59]]
  // photographed trees that turn to face you
  const tg = new THREE.InstancedBufferGeometry(), size = at.map((_, i) => 7.6 + ((i * 37) % 11) * 0.14); tg.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0], 3)); tg.setIndex([0, 1, 2, 0, 2, 3]); tg.setAttribute('aT', new THREE.InstancedBufferAttribute(new Float32Array(at.flatMap(([x, y], i) => [x, -y, size[i], i % 3 ? 1 : 0])), 4)); tg.setAttribute('aF', new THREE.InstancedBufferAttribute(new Float32Array(at.map((_, i) => (i * 5) % 2)), 1))
  const tree = new THREE.Mesh(tg, new SkyMaterial({ side: THREE.DoubleSide, alphaToCoverage: true, vertexShader: 'attribute vec4 aT; attribute float aF; varying vec2 u; varying vec3 vP; void main(){ vec3 b = vec3(aT.x, 0., aT.y), f = normalize(vec3(cameraPosition.x - b.x, 0., cameraPosition.z - b.z)), r = vec3(f.z, 0., -f.x); vP = b + (r * position.x + vec3(0., position.y, 0.)) * aT.z; u = vec2((aT.w + (aF > .5 ? .5 - position.x : .5 + position.x)) * .5, 1. - position.y); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }', fragmentShader: `varying vec2 u; varying vec3 vP; uniform sampler2D uTrees; ${SKY}
#define SUNP (vP + uSunD * 3.)
${HAZE} void main(){ vec4 t = texture2D(uTrees, u); float a = clamp((t.a - .45) / max(fwidth(t.a), 1e-3) + .5, 0., 1.); if (a < .05) discard; vec3 c = t.rgb * (dusk(vec3(0,1,0)) * 1.5 + vec3(1.,.62,.30) * .55 * uLamp * exp(-pow((vP.y - 4.2) * .34, 2.))) * 1.25; gl_FragColor = vec4(haze(c, vP), a); }` }, 'uTrees')); tree.frustumCulled = false; street.add(tree)
  tree.userData.cast = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { uTrees: PHOTO.uTrees }, vertexShader: tree.material.vertexShader, fragmentShader: 'varying vec2 u; varying vec3 vP; uniform sampler2D uTrees; void main(){ if (texture2D(uTrees, u).a < .45) discard; gl_FragColor = vec4(1.); }' })
  const lp = [[21.6, 3.5], [-14, 20.4], [21.8, -13], [41.4, 20.4], [21.6, 31.2], [41.6, -8], [41.6, 56]], P = new Mesher(), L = new Mesher(); for (const [x, y] of lp) { P.box(x - 0.07, y - 0.07, 0, x + 0.07, y + 0.07, 7.6); const dx = x > 31 ? -1 : 1; P.box(Math.min(x, x + dx * 2.2), y - 0.05, 7.5, Math.max(x, x + dx * 2.2), y + 0.05, 7.6); const hx = x + dx * 2.2; P.box(hx - 0.35, y - 0.14, 7.44, hx + 0.35, y + 0.14, 7.58); L.box(hx - 0.3, y - 0.11, 7.4, hx + 0.3, y + 0.11, 7.44) }
  for (const [x, y] of [[15.4, 21], [40.2, 30.6]]) { P.box(x - 0.08, y - 0.08, 0, x + 0.08, y + 0.08, 5.4); P.box(x - 0.2, y - 0.2, 4, x + 0.2, y + 0.2, 5.1) } const sig = new Mesher(); sig.box(15.61, 20.85, 4.15, 15.64, 21.15, 4.42); sig.box(39.97, 30.45, 4.15, 40, 30.75, 4.42); street.add(P.mesh(pole), L.mesh(lampGlow), sig.mesh(new THREE.MeshBasicMaterial({ color: new THREE.Color(0.2, 3.6, 1.3) })))
  street.add(cars([[24.1, 6, 1, 0], [24.1, -2, 1, 1], [24.1, -14, 1, 2], [39.2, 8, 1, 1], [39.2, -4, 1, 3], [-6, 22.2, 0, 2], [-16, 22.2, 0, 1], [39.2, 44, 1, 2], [59, 23.6, 0, 3], [66, 23.6, 0, 2], [24.1, -21, 1, 5], [24.1, -28, 1, 2], [39.2, -11, 1, 4], [39.2, -18.5, 1, 0], [39.2, 51, 1, 1], [24.1, 46, 1, 3], [24.1, 52.5, 1, 4]]))
  // traffic going uptown on Church Street
  const flow = [[33.4, 0, 0, 7], [33.4, 62, 1, 7], [33.4, 118, 0, 7], [33.4, 210, 2, 7], [29.4, 30, 0, 8.4], [29.4, 96, 3, 8.4], [29.4, 170, 0, 8.4], [29.4, 244, 1, 8.4]].map(([x, y, c, v]) => { const g = cars([[x, 0, 1, c]]); g.traverse((o) => { o.userData.cast = false }); street.add(g); // the shadow pictures are taken once, so what drives stays out of them
      return { g, y, v } }), LOOP = 320
  const lamps = [[lampGlow, lampGlow.color.clone()], [TAXI, TAXI.color.clone()]], light = () => { for (const [m, c] of lamps) m.color.copy(c).multiplyScalar(Math.max(DAY.u.uLamp.value, 0.12)) } // lamps that are drawn as plain bright shapes
  const tick = (t) => { if (street.parent?.visible !== false) steam.material.uniforms.uT.value = t; if (street.parent?.visible !== false) for (const f of flow) f.g.position.z = LOOP / 2 - ((f.y + t * f.v) % LOOP) }
  // steam from the street, as on any cold evening here
  const steam = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 8, 1, 1).translate(0, 4, 0), new SkyMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uT: { value: 0 } }, vertexShader: 'varying vec2 u; varying vec3 vP; void main(){ u = uv; vec3 b = modelMatrix[3].xyz, f = normalize(vec3(cameraPosition.x - b.x, 0., cameraPosition.z - b.z)), r = vec3(f.z, 0., -f.x); vP = b + r * position.x + vec3(0., position.y, 0.); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }', fragmentShader: `varying vec2 u; varying vec3 vP; uniform float uT; ${SKY}${NOISE} void main(){ vec2 p = vec2((u.x - .5) * 3.2 - u.y * .8, u.y * 4.2 - uT * .55); float n = fbm(p + fbm(p * 1.3 - uT * .16)), w = .10 + u.y * .34, x = abs(u.x - .5 + .10 * sin(uT * .3 + u.y * 3.) * u.y); float a = smoothstep(w, w * .2, x) * smoothstep(.28, .74, n) * smoothstep(1., .35, u.y) * smoothstep(0., .05, u.y) * .5; gl_FragColor = vec4(mix(vec3(.60,.40,.26), vec3(.20,.24,.34), smoothstep(0., .6, u.y)) * .8 * uLamp + uAmb1 * (1. - min(uLamp, 1.)) * 1.3, a); }` })); steam.position.set(30.6, 0, -4); steam.renderOrder = 8; street.add(steam)
  return { group, shaft, crown, street, skins, tick, light, bean: beanMat, beanAt: new THREE.Vector3(12.9, 3.4, -10.6) }
}

