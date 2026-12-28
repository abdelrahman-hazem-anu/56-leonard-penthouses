// Ships on the two rivers and in the harbour. Each one goes round a closed route on the water, with the white water it leaves behind.
// Everything is one mesh and one strip. Where a ship is, the graphics chip works out by itself from a picture that holds the routes:
// sending it new places in every frame would make it wait for the page (that alone cost a sixth of a frame).
import * as THREE from 'three'
import { SkyMaterial, SKY, NOISE } from './sky.js'
import { HAZE } from './city.js'

// routes in plan coordinates (metres), checked against the shore
const ROUTES = {
  hudson: [[-1050, -2500], [-1250, -1300], [-1450, -200], [-1780, 900], [-2180, 2300], [-2780, 4300], [-2950, 4260], [-2380, 2300], [-1980, 900], [-1650, -200], [-1470, -1300], [-1250, -2560]],
  ferry: [[-150, -2560], [-420, -4200], [-480, -6500], [-250, -9000], [-420, -9060], [-690, -6500], [-650, -4200], [-330, -2650]],
  east: [[250, -2380], [850, -2080], [1180, -1500], [1330, -950], [1640, -480], [2150, -20], [2620, 380], [2760, 1000], [2660, 1010], [2520, 430], [2060, 50], [1550, -430], [1250, -920], [1090, -1470], [780, -1990], [200, -2270]],
  bay: [[-900, -3200], [-1550, -3950], [-2000, -5400], [-1550, -6000], [-1000, -5600], [-700, -4100]],
  cross: [[-900, -650], [-1500, -520], [-1990, -490], [-1990, -580], [-1500, -640], [-900, -760]],
}
// route, kind, metres per second, where on the route it is at the start (0 to 1)
const FLEET = [['ferry', 'orange', 8, 0.04], ['ferry', 'orange', 8, 0.55], ['cross', 'white', 6.5, 0.12], ['cross', 'white', 6.5, 0.62], ['east', 'white', 9, 0.3], ['east', 'white', 9, 0.78], ['hudson', 'white', 9.5, 0.23], ['hudson', 'barge', 3.4, 0.16], ['hudson', 'boat', 11, 0.8], ['hudson', 'sail', 2.6, 0.1], ['hudson', 'sail', 2.4, 0.885], ['bay', 'sail', 2.6, 0.07], ['bay', 'sail', 2.3, 0.9], ['bay', 'boat', 12, 0.5], ['east', 'barge', 3.2, 0.06]]
const WIDE = { orange: 21, white: 8.6, barge: 17, boat: 3.4, sail: 1.6 }, BACK = 16 // pieces of the strip behind a ship

function model(kind) { // the ship lies along +x, the water at y = 0. Lists of points, normals and paint (a fourth number of 1 means windows)
  const p = [], n = [], c = [], a = new THREE.Vector3(), b = new THREE.Vector3()
  const tri = (P, Q, R, paint) => { a.subVectors(Q, P); b.subVectors(R, P); a.cross(b).normalize(); for (const v of [P, Q, R]) { p.push(v.x, v.y, v.z); n.push(a.x, a.y, a.z); c.push(...paint) } }
  const body = (ring, y0, y1, low, paint, top = paint) => { // an outline pulled up; low: how much narrower it is at the bottom
    const A = ring.map(([x, z]) => new THREE.Vector3(x * (low + 1) * 0.5, y0, z * low)), B = ring.map(([x, z]) => new THREE.Vector3(x, y1, z)), N = ring.length
    for (let i = 0; i < N; i++) { const j = (i + 1) % N; tri(A[i], A[j], B[j], paint); tri(A[i], B[j], B[i], paint); if (i > 0 && j) tri(B[0], B[i], B[j], top) } }
  const hull = (l, w, bow, both) => both ? [[-l / 2, 0], [-l / 2 + bow, w / 2], [l / 2 - bow, w / 2], [l / 2, 0], [l / 2 - bow, -w / 2], [-l / 2 + bow, -w / 2]] : [[-l / 2, w * 0.42], [l / 2 - bow, w / 2], [l / 2, 0], [l / 2 - bow, -w / 2], [-l / 2, -w * 0.42]]
  const box = (x0, x1, w, y0, y1, paint, top) => body([[x0, w / 2], [x1, w / 2], [x1, -w / 2], [x0, -w / 2]], y0, y1, 1, paint, top)
  const WHITE = [0.72, 0.73, 0.72, 0], GLASS = [0.03, 0.04, 0.05, 1], DARK = [0.05, 0.055, 0.06, 0]
  if (kind === 'orange') { const O = [0.72, 0.23, 0.035, 0], ROOF = [0.34, 0.33, 0.31, 0]; body(hull(94, 21, 17, true), -0.4, 4.6, 0.9, O, ROOF); box(-37, 37, 19, 4.6, 5.6, O); box(-37, 37, 18.8, 5.6, 7.6, GLASS); box(-37, 37, 19, 7.6, 9, O); box(-35, 35, 18.4, 9, 11, GLASS); box(-35, 35, 18.8, 11, 12, O, ROOF); for (const x of [-27, 27]) { box(x - 3, x + 3, 8, 12, 13, O); box(x - 3, x + 3, 7.8, 13, 14.6, GLASS); box(x - 3, x + 3, 8, 14.6, 15, O) } box(-5, 5, 5, 12, 17.5, [0.05, 0.07, 0.16, 0]) }
  else if (kind === 'white') { body(hull(29, 8.6, 7), -0.3, 2, 0.8, [0.05, 0.13, 0.30, 0], WHITE); box(-12, 7, 7.6, 2, 2.6, WHITE); box(-12, 7, 7.5, 2.6, 4, GLASS); box(-12, 7.4, 7.6, 4, 4.7, WHITE); box(1, 5, 5, 4.7, 5.2, WHITE); box(1, 5, 4.9, 5.2, 6.5, GLASS); box(0.6, 5.4, 5.2, 6.5, 6.9, WHITE) }
  else if (kind === 'barge') { const R = [0.16, 0.07, 0.05, 0]; body(hull(72, 17, 5), -0.3, 2.6, 0.95, R, [0.13, 0.12, 0.11, 0]); for (let i = 0; i < 4; i++) body([[-24 + i * 14.5, 6], [-13 + i * 14.5, 6], [-13 + i * 14.5, -6], [-24 + i * 14.5, -6]].map(([x, z]) => [x, z]), 2.6, 5.4, 1, [0.2, 0.18, 0.15, 0]); body(hull(26, 8.6, 6).map(([x, z]) => [x - 50, z]), -0.3, 2.8, 1, DARK, R); box(-54, -43, 6, 2.8, 5.4, WHITE); box(-50, -45, 4.6, 5.4, 6, WHITE); box(-50, -45, 4.5, 6, 7.6, GLASS); box(-50.3, -44.7, 4.8, 7.6, 8.1, R) }
  else if (kind === 'boat') { body(hull(11, 3.4, 4.4), -0.2, 1.2, 0.7, WHITE, WHITE); box(-2.5, 1.6, 2.4, 1.2, 1.6, WHITE); box(-2.4, 1.2, 2.3, 1.6, 2.2, GLASS); box(-2.6, 0.9, 2.4, 2.2, 2.4, WHITE) }
  else { const S = [0.80, 0.79, 0.75, 0], V = (x, y, z = 0) => new THREE.Vector3(x, y, z); body(hull(12, 3.4, 6), -0.2, 1.1, 0.7, WHITE, [0.32, 0.20, 0.11, 0]); box(-3, 1.4, 1.8, 1.1, 1.7, WHITE); for (const [P, Q, R] of [[V(1, 2), V(-4.8, 2.2, 0.9), V(1, 16.5)], [V(1.4, 15), V(5.7, 1.4), V(1.6, 1.7, 0.8)]]) { tri(P, Q, R, S); tri(P, R, Q, S) } }
  return { p, n, c }
}

const STEPS = 1024, WAY = /* glsl */ `uniform sampler2D uWay; uniform float uT;
vec2 way(float row, float s){ float k = fract(s) * ${STEPS}.; int i = int(k), r = int(row + .5); return mix(texelFetch(uWay, ivec2(i, r), 0).xy, texelFetch(uWay, ivec2((i + 1) & ${STEPS - 1}, r), 0).xy, fract(k)); } // s: 1 is once round`

export function ships() {
  const names = Object.keys(ROUTES), map = new Float32Array(STEPS * names.length * 4), long = {}, uT = { value: 0 }
  names.forEach((k, r) => { const curve = new THREE.CatmullRomCurve3(ROUTES[k].map(([x, y]) => new THREE.Vector3(x, 0, -y)), true, 'centripetal'); curve.arcLengthDivisions = 1200; long[k] = curve.getLength(); curve.getSpacedPoints(STEPS).slice(0, STEPS).forEach((v, i) => map.set([v.x, v.z], (r * STEPS + i) * 4)) })
  const uWay = { value: new THREE.DataTexture(map, STEPS, names.length, THREE.RGBAFormat, THREE.FloatType) }; uWay.value.needsUpdate = true
  // for each ship: its route, one metre as a part of that route, how much of the route it covers in a second, where it starts
  const run = FLEET.map(([route, , speed, from]) => [names.indexOf(route), 1 / long[route], speed / long[route], from]), group = new THREE.Group(); group.name = 'ships'
  const p = [], n = [], c = [], a = []; FLEET.forEach(([, kind], i) => { const m = model(kind); for (const v of m.p) p.push(v); for (const v of m.n) n.push(v); for (const v of m.c) c.push(Math.round(v * 255)); for (let k = 0; k < m.p.length / 3; k++) a.push(...run[i]) })
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('aC', new THREE.Uint8BufferAttribute(c, 4, true)); g.setAttribute('aS', new THREE.Float32BufferAttribute(a, 4))
  const hulls = new THREE.Mesh(g, new SkyMaterial({ side: THREE.DoubleSide, uniforms: { uWay, uT }, vertexShader: `attribute vec4 aC, aS; varying vec3 vP, vN; varying vec4 vC; varying float vX; ${WAY}
    void main(){ float s = aS.w + aS.z * uT; vec2 at = way(aS.x, s), d = normalize(way(aS.x, s + 14. * aS.y) - at); vC = aC; vX = position.x; vP = vec3(at.x + d.x * position.x - d.y * position.z, position.y, at.y + d.y * position.x + d.x * position.z); vN = vec3(d.x * normal.x - d.y * normal.z, normal.y, d.y * normal.x + d.x * normal.z); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,
    fragmentShader: `varying vec3 vP, vN; varying vec4 vC; varying float vX; ${SKY}\n#define SUNP (vP + vN * .6)\n${HAZE} void main(){ vec3 n = normalize(vN), V = normalize(vP - cameraPosition), c = vC.rgb * dusk(n); if (vC.a > .5) { float w = smoothstep(.10, .16, abs(fract(vX / 2.2) - .5)); c = mix(c, skyL(reflect(V, n), 3.), .25) + vec3(1.,.74,.42) * w * uLamp * .9; } else c += vC.rgb * vec3(1.,.72,.42) * .10 * uLamp; gl_FragColor = vec4(haze(c, vP), 1.3 /* it moves: see RANGE in post.js */); }` }))
  // the white water: a strip along the way the ship came, foam in the middle and two waves that run apart
  const q = [], b = [], w = [], idx = []; FLEET.forEach(([, kind, speed], f) => { const half = { orange: 47, barge: 62, white: 14 }[kind] ?? 5; for (let k = 0; k <= BACK; k++) { for (const s of [-1, 1]) { q.push(s, k / BACK, f * 3.7 + 0.3); b.push(...run[f]); w.push(half * 0.8, 40 + speed * 26, WIDE[kind] * 0.5 + 0.6, speed) } if (k) { const v = (f * (BACK + 1) + k) * 2; idx.push(v - 2, v - 1, v, v, v - 1, v + 1) } } })
  const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.Float32BufferAttribute(q, 3)); wg.setAttribute('aS', new THREE.Float32BufferAttribute(b, 4)); wg.setAttribute('aW', new THREE.Float32BufferAttribute(w, 4)); wg.setIndex(idx)
  const foam = new THREE.Mesh(wg, new SkyMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uWay, uT }, vertexShader: `attribute vec4 aS, aW; varying vec4 vW; varying vec3 vP; ${WAY}
    void main(){ float far = pow(position.y, 1.3) * aW.y, s = aS.w + aS.z * uT - (aW.x + far) * aS.y; vec2 at = way(aS.x, s), d = normalize(way(aS.x, s + 14. * aS.y) - at); at += vec2(-d.y, d.x) * position.x * (aW.z + far * .13); vW = vec4(position, aW.w); vP = vec3(at.x, .12, at.y); vec4 v = viewMatrix * vec4(vP, 1.); v.xyz *= 1. - 5. / max(-v.z, 20.); gl_Position = projectionMatrix * v; }`,
    fragmentShader: `varying vec4 vW; varying vec3 vP; ${SKY}${NOISE}${HAZE} void main(){ float s = abs(vW.x), k = vW.y, fast = smoothstep(2., 9., vW.w), wide = mix(.42, .10, sqrt(k)), n = vn(vP.xz * .16 + vW.z) * .6 + vn(vP.xz * .47) * .4;
      float mid = smoothstep(wide, wide * .35, s) * exp(-k * 3.2) * smoothstep(.18, .62, n + .34 * (1. - k)), arm = smoothstep(.20, .02, abs(s - .80)) * exp(-k * 2.1) * smoothstep(.25, .75, n + .2) * .55;
      float a = clamp((mid * .95 + arm) * mix(.35, 1., fast), 0., 1.) * smoothstep(1., .8, k); if (a < .01) discard; vec3 up = dusk(vec3(0., 1., 0.)); gl_FragColor = vec4(haze(vec3(.62,.66,.66) * up, vP), a); }` }))
  for (const m of [hulls, foam]) { m.frustumCulled = false; m.matrixAutoUpdate = false; m.userData.cast = false; group.add(m) } foam.renderOrder = 7.4
  return { group, tick: (t) => (uT.value = t) }
}
