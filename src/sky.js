// One time of day for everything: the sky dome, the haze over the city and the light in the glass all look up the same panorama, and every shader outside shares the numbers below.
import * as THREE from 'three'
import TIMES from './times.json'
import { loadAerial } from './aerial.js'
import { bitmap } from './load.js'

const dot = (r, g, b, a = 255) => { const t = new THREE.DataTexture(new Uint8Array([r, g, b, a]), 1, 1); t.needsUpdate = true; return t }
export const PHOTO = { uAir: { value: 0 }, uAirMap: { value: null }, uSkyT: { value: dot(70, 90, 140) }, uFronts: { value: dot(90, 80, 70, 51) }, uShops: { value: dot(60, 60, 70, 51) }, uTrees: { value: dot(50, 60, 30, 0) }, uPeople: { value: dot(50, 50, 50, 0) }, uAsph: { value: dot(60, 60, 60) }, uAsphN: { value: dot(128, 128, 255) }, uPav: { value: dot(120, 118, 112) }, uPavN: { value: dot(128, 128, 255) }, uWaves: { value: dot(128, 128, 128) }, uEnv: { value: null }, uOn: { value: 0 } }

// what changes with the hour. amb0 and amb1: light on a surface that looks down and one that looks up; west: what is left of the sunset; town: how bright the city is in a mirror; room: daylight inside distant windows; clear: how far one can see; spark: lit windows that stay single lights from far away; open: lamp light on open ground
// lamp, win, shop: street lamps, lit windows, shop fronts; lit: how many windows are lit; wet: how wet the streets are; glow: lamps inside the homes; fill: how much the rooms are brightened against the view, as a photographer would, sunIn: and how much of that the patches of sun in them get
const LOOK = {
  sunset: { clear: 1, spark: 0, open: 1, amb0: [0.052, 0.064, 0.098], amb1: [0.125, 0.185, 0.33], west: [0.264, 0.108, 0.048], town: [0.03, 0.034, 0.045], room: [0, 0, 0], glit: [0, 0, 0], deep: 1, lamp: 1, lit: 1, win: 1, shop: 1, wet: 1, stars: 0.34, disc: 0, glow: 1, fill: 1 },
  morning: { clear: 0.85, spark: 0, open: 0, amb0: [0.135, 0.135, 0.145], amb1: [0.16, 0.255, 0.45], west: [0, 0, 0], town: [0.17, 0.18, 0.2], room: [0.14, 0.15, 0.17], glit: [30, 25, 17], deep: 1.7, lamp: 0, lit: 0.2, win: 0.35, shop: 0.4, wet: 0.3, stars: 0, disc: 1, glow: 0.3, fill: 2, sunIn: 0.7 },
  night: { clear: 1.7, spark: 1, open: 0.55, amb0: [0.020, 0.018, 0.020], amb1: [0.014, 0.020, 0.038], west: [0, 0, 0], town: [0.014, 0.014, 0.019], room: [0, 0, 0], glit: [0.35, 0.42, 0.55], deep: 0.3, lamp: 1.1, lit: 1.12, win: 1.1, shop: 1, wet: 1, stars: 1, disc: 2, glow: 1, fill: 1 },
}
export const HOURS = ['morning', 'sunset', 'night']
const V3 = (a) => new THREE.Vector3(...a), toward = ([az, el]) => { const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180; return new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)) }
const set = (o) => Object.fromEntries(Object.entries(o).map(([k, value]) => [k, { value }]))
export const DAY = { now: 'sunset', glow: 1, fill: 1, sunIn: 1 /* how strong the patches of sun in the rooms are, against the rest of the light there */, u: set({ uSkyTurn: 0, uSkyGain: V3([1, 1, 1]), uAmb0: V3([0, 0, 0]), uAmb1: V3([0, 0, 0]), uWest: V3([0, 0, 0]), uTown: V3([0, 0, 0]), uRoom: V3([0, 0, 0]), uGlit: V3([0, 0, 0]), uClear: 1, uSpark: 0, uOpen: 1, uDeep: 1, uLamp: 1, uLit: 1, uWin: 1, uShop: 1, uWet: 1, uStars: 0, uDisc: 0, uSunD: V3([0, 1, 0]), uSunC: V3([0, 0, 0]), uSunOn: 0, uSunNear: null, uSunFar: null, uSunNearM: new THREE.Matrix4(), uSunFarM: new THREE.Matrix4() }) }
export const sunOf = (t) => (TIMES[t].sun ? toward(TIMES[t].sun) : null), sunlight = (t) => TIMES[t].sunlight ?? null
export function setDay(t) {
  const L = LOOK[t], T = TIMES[t], u = DAY.u, sun = T.sunlight; DAY.now = t; DAY.glow = L.glow; DAY.fill = L.fill; DAY.sunIn = L.sunIn ?? 1; u.uSkyTurn.value = T.skyTurn; u.uSkyGain.value.set(...T.skyGain); if (skies[t]) PHOTO.uSkyT.value = skies[t]
  for (const k of ['amb0', 'amb1', 'west', 'town', 'room', 'glit']) u['u' + k[0].toUpperCase() + k.slice(1)].value.set(...L[k]); for (const k of ['clear', 'spark', 'open', 'deep', 'lamp', 'lit', 'win', 'shop', 'wet', 'stars', 'disc']) u['u' + k[0].toUpperCase() + k.slice(1)].value = L[k]
  if (T.sun) u.uSunD.value.copy(toward(T.sun)); u.uSunOn.value = sun ? 1 : 0; u.uSunC.value.set(...(sun ?? [0, 0, 0])).divideScalar(Math.PI)
}
const skies = {}
async function photo(renderer, file, srgb, o = {}) {
  const max = renderer.capabilities.maxTextureSize, fit = o.w > max && { resizeWidth: max, resizeHeight: Math.round((o.h * max) / o.w), resizeQuality: 'high' }
  const t = new THREE.Texture(await bitmap(file, fit)); t.flipY = false; t.wrapS = t.wrapT = THREE.RepeatWrapping; if (o.clampV) t.wrapT = THREE.ClampToEdgeWrapping; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = o.aniso ?? 4; t.needsUpdate = true; return t
}
const wanted = {}
export const loadSky = (renderer, t) => (wanted[t] ??= photo(renderer, 'photo/' + TIMES[t].sky, true, { w: 5120, h: 1024, clampV: true, aniso: 1 }).then((q) => { skies[t] = q; renderer.initTexture(q) }, (e) => { wanted[t] = null; throw e }))
const VIEW = [['uDayFront', 'photo/day.webp', true, { aniso: 1 }], ['uBlank', 'photo/blank.webp', true, { aniso: 1 }], ['uFronts', 'photo/fronts.webp', true, { aniso: 8 }], ['uWaves', 'tex/waves.webp', false, { aniso: 4 }], ['uPav', 'tex/pavement.webp', true, { aniso: 8 }]]
const ROAD = [['uTrees', 'photo/trees.webp', true], ['uPeople', 'photo/people.webp', true], ['uShops', 'photo/shops.webp', true], ['uAsph', 'tex/asphalt.webp', true, { aniso: 8 }], ['uAsphN', 'tex/asphalt_n.webp', false, { aniso: 8 }], ['uPavN', 'tex/pavement_n.webp', false, { aniso: 8 }]]
// road: the visit starts down on the street. If not, the pictures that only show there wait, so that the first view is there sooner. Gives back what fetches the rest, one after the other: each picture is handed to the graphics chip by itself. trees: told when those of the trees and the people have come
export async function loadPhotos(renderer, each, road) {
  const sorry = (e) => console.warn('photo', e.message), get = ([key, ...a]) => photo(renderer, ...a).then((t) => { renderer.initTexture(t); PHOTO[key].value = t }).catch(sorry)
  await Promise.all([loadSky(renderer, DAY.now).catch(sorry), ...[...VIEW, ...(road ? ROAD : [])].map(get)].map((p) => p.then(() => each())))
  return async (trees) => { loadAerial(renderer, PHOTO); if (!road) for (const q of ROAD) { await get(q); if (q[0] === 'uPeople') trees() } }
}
// a shader material that knows the time of day
export class SkyMaterial extends THREE.ShaderMaterial { constructor(o = {}, ...keys) { super({ ...o, uniforms: { uSkyT: PHOTO.uSkyT, ...DAY.u, ...Object.fromEntries(keys.map((k) => [k, PHOTO[k]])), ...o.uniforms } }) } }

export const SKY = /* glsl */ `
uniform sampler2D uSkyT; uniform vec3 uSkyGain, uAmb0, uAmb1, uWest, uTown, uRoom, uGlit, uSunD, uSunC; uniform float uSkyTurn, uClear, uSpark, uOpen, uDeep, uLamp, uLit, uWin, uShop, uWet, uSunOn;
vec3 skyL(vec3 d, float lod){ vec2 u = vec2(atan(d.x, -d.z) * .15915494 + uSkyTurn, 1. - asin(clamp(d.y, 0., 1.)) * .7957747); return textureLod(uSkyT, u, lod).rgb * uSkyGain; }
vec3 glint(vec3 r, float k){ return uGlit * pow(max(dot(r, uSunD), 0.), k); } // the sun or the moon in something shiny
vec3 duskSky(vec3 d){ return skyL(d, 3.); }`

export const NOISE = /* glsl */ `
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * vn(p); p = p * 2.03 + 17.; a *= .5; } return s; }`

export function makeSky() {
  const m = new SkyMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms: { uTime: { value: 0 } },
    vertexShader: `varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }`,
    fragmentShader: `varying vec3 vD; uniform float uTime, uStars, uDisc; ${SKY} ${NOISE}
      void main(){ vec3 d = normalize(vD); vec3 c = skyL(d, 0.); float m = dot(d, uSunD), a = acos(min(m, 1.)) * 57.29578;
        if (uDisc > 1.5) { c += vec3(.10,.13,.19) * exp(-a * .55) + vec3(.03,.04,.06) * exp(-a * .12); if (a < 1.1) { vec3 x = normalize(cross(uSunD, vec3(0.,1.,0.))), y = cross(x, uSunD); vec2 p = vec2(dot(d, x), dot(d, y)) * 57.29578; float sea = smoothstep(.42, .62, fbm(p * 1.7 + 3.1)), rim = sqrt(max(0., 1. - a * a / .81)); c = mix(c, vec3(2.1,2.05,1.9) * (1. - .42 * sea) * (.72 + .28 * rim) * (.92 + .16 * vn(p * 9.)), smoothstep(.90, .86, a)); } }
        else if (uDisc > .5) c += vec3(1.,.92,.76) * (smoothstep(.62, .42, a) * 26. + 1.5 * exp(-a * .85) + .40 * exp(-a * .16));
        if (d.y > .3 && uStars > 0.) { vec2 g = d.xz / (1. + d.y) * 260.; float s = h21(floor(g)); vec2 o = fract(g) - .5; c += step(.9972, s) * smoothstep(.13, .0, length(o)) * smoothstep(.35, .85, d.y) * uStars; } gl_FragColor = vec4(c * (1. + (h21(gl_FragCoord.xy + fract(uTime) * 91.) - .5) * .02), 1.); }`,
  })
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24), m); mesh.frustumCulled = false; mesh.name = 'sky'
  return mesh
}
