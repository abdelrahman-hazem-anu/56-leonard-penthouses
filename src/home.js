// Loads a furnished penthouse, dresses it in real materials and lights it with the light baked in Blender.
import * as THREE from 'three'
import { NOISE, SKY, SkyMaterial, DAY } from './sky.js'
import { SunMap, corners, leaves } from './sun.js'
import { SCREEN, SSR } from './screen.js'
import { json, bitmap, packed } from './load.js'

let renderer, matInfo, pmrem, blankEnv
const texCache = new Map(), time = { value: 0 }
export const homeTime = time

export async function initHomes(r) { renderer = r; pmrem = new THREE.PMREMGenerator(r); blank(); matInfo = await json('data/materials.json') }
// what a room mirrors until its own small panorama has been taken
export function blank() { const s = new THREE.Scene(); s.background = new THREE.Color(0.12, 0.13, 0.16); blankEnv = pmrem.fromScene(s, 0, 0.1, 10, { size: 128 }).texture }

// ---- textures, shared between homes and dropped when nothing uses them any more
function texture(name, srgb, flip, onReady) {
  const key = name + (srgb ? 's' : '')
  let t = texCache.get(key)
  if (!t) {
    const c = new Uint8Array([200, 200, 200, 255]), n = new Uint8Array([128, 128, 255, 255]), o = new Uint8Array([255, 200, 0, 255])
    const tex = new THREE.Texture(); tex.image = { data: srgb ? c : /_n$/.test(name) ? n : o, width: 1, height: 1 }; tex.isDataTexture = true; tex.flipY = false; tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.generateMipmaps = false; tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; tex.needsUpdate = true
    t = { uses: 0, ready: null, tex }
    t.ready = bitmap(`tex/${name}.webp`, flip && { imageOrientation: 'flipY' }).then((bmp) => {
      if (t.dead) return bmp.close()
      tex.dispose(); tex.isDataTexture = false; tex.image = bmp; tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.anisotropy = 8; tex.needsUpdate = true
    }).catch((e) => console.warn('texture', e.message)).then(() => { t.here = true })
    texCache.set(key, t)
  }
  t.uses++; onReady?.push(t.ready); return t.tex
}
function release(names) { for (const k of names) { const t = texCache.get(k); if (t && --t.uses <= 0) { t.dead = true; t.tex.dispose(); t.tex.image?.close?.(); texCache.delete(k) } } }

// ---- shader additions: baked light, reflections that belong to the room, folds in cloth, wear on floors, and relief from the normal map
const BOX = /* glsl */ `
uniform vec3 uB0, uB1, uProbe;
vec3 roomRay(vec3 r, vec3 p){ if (uB1.x <= uB0.x) return r; vec3 a = (uB1 - p) / r, b = (uB0 - p) / r, m = max(a, b); float k = min(min(m.x, m.y), m.z); return k > 0. ? normalize(p + r * k - uProbe) : r; }`
// sun that comes in through the windows, with the shadow of everything in its way
const SUN = /* glsl */ `
uniform sampler2DShadow uSunMap; uniform mat4 uSunM; uniform vec3 uSunC, uSunD; uniform float uSunOn;
float sunIn(vec3 P, vec3 n, float back){ float s = 1.; vec3 q = (uSunM * vec4(P + n * mix(.055, .018, clamp(dot(n, uSunD) * 2., 0., 1.)) + uSunD * back, 1.)).xyz; if (min(min(q.x, q.y), min(1. - q.x, 1. - q.y)) > 0.) { vec2 t = 1.2 / vec2(textureSize(uSunMap, 0)); s = (texture(uSunMap, q + vec3(t.x, t.y * .5, 0.)) + texture(uSunMap, q + vec3(-t.x * .5, t.y, 0.)) + texture(uSunMap, q - vec3(t.x, t.y * .5, 0.)) + texture(uSunMap, q - vec3(-t.x * .5, t.y, 0.))) * .25; } return s; }`
const CLOTH = /^(velvet|boucle|wool|linen|curtain|bedlinen)/, HIDE = /leather/, POLISH = /^(f_|s_|w_|tile_|lacquer|screen|porcelain|marble|lift)/, WALL = /^(wall_|tile_)|_slab$/, GRAIN = /^wall_(?!slat)/, BITE = { wall_clay: 1.7, wall_lime: 1.1, wall_earth: 1.1, wall_sweep: 1, wall_comb: 0.8 } // GRAIN: plaster, stone and brick that still show something from very near, BITE: how strongly (0.5 if not named)
const FOLDS = /* glsl */ `
float mott(vec3 p){ return .5 + .25 * sin(p.x * 2.3 + 1.7 * sin(p.z * 1.9 + p.y)) + .25 * sin(p.z * 2.9 + 1.3 * sin(p.x * 2.1 - p.y * 1.7)); }
vec3 folds(vec3 p){ vec3 q = p * 9. + 1.6 * sin(p.yzx * 6.3 + 1.2 * sin(p.zxy * 11.)); vec3 r = p.zxy * 21. + 1.4 * sin(p * 15.); return cos(q) * .65 + cos(r) * .35; }`
const PILE = /* glsl */ `
float tuftAt(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float pile(vec2 p, float lean){ // wool tufts, about 6 by 8 mm, each a little out of its row and with its own shade. From further away only the way the wool lies is left
  vec2 g = p / vec2(.0062, .0080), w = max(abs(dFdx(g)), abs(dFdy(g))); float near = 1. - smoothstep(.30, .95, max(w.x, w.y)), t = 1.;
  if (near > 0.) { vec2 c = floor(g), f = g - c; float d = 9., tone = .5; for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 o = vec2(i, j), id = mod(c + o, 971.), q = o + .5 + .85 * (vec2(tuftAt(id), tuftAt(id + 31.)) - .5) - f; float e = dot(q, q); if (e < d) { d = e; tone = tuftAt(id + 7.); } } t = mix(1., (1.12 - .40 * smoothstep(.05, .60, d)) * (.80 + .40 * tone), near); }
  return t * (1. + .13 * lean); }`
const INSIDE = (chunk) => THREE.ShaderChunk[chunk].replace('varying vec2 vLightMapUv', 'centroid varying vec2 vLightMapUv') // "centroid": a pixel on the edge of something reads its light from inside it. Without that, thin things such as piping sparkle
const FINER = (chunk) => THREE.ShaderChunk[chunk].replace(/texture2D\( (map|normalMap), (\w+) \)/g, 'texture2D( $1, $2, uLod )') // while the view rests, many frames are averaged, so textures can be read finer than one frame could show without flicker
function dress(m, kind, box, range, sun, name, grain) {
  const thin = matInfo[name]?.thin ?? 0.3, curtain = /curtain|sheer/.test(name) && thin > 0.05, rug = /^rug_/.test(name), ceil = /^c_/.test(name), wall = WALL.test(name), cloth = CLOTH.test(name), hide = HIDE.test(name), ray = POLISH.test(name) && m.roughness < 0.55
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uB0: { value: box.min }, uB1: { value: box.max }, uProbe: { value: box.probe }, uRange: range, uSunC: DAY.u.uSunC, uSunD: DAY.u.uSunD, uSunOn: DAY.u.uSunOn, uLod: SCREEN.uLod, ...sun }, curtain ? { uThin: { value: thin } } : {}, ray ? SCREEN : {}, grain ? { uGrain: { value: grain.tex }, uFine: { value: grain.k }, uBite: { value: grain.bite } } : {})
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vWP;${kind === 'vtx' ? '\nattribute vec4 aL; centroid varying vec3 vL;' : ''}`).replace('#include <uv_pars_vertex>', INSIDE('uv_pars_vertex')).replace('#include <project_vertex>', `#include <project_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.)).xyz;${kind === 'vtx' ? ' vL = aL.rgb;' : ''}`)
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vWP; uniform float uRange, uLod;${curtain ? ' uniform float uThin;' : ''}${rug ? PILE : ''}${kind === 'vtx' ? ' centroid varying vec3 vL;' : ''}${BOX}${SUN}${FOLDS}${ray ? SSR : ''}${grain ? ' uniform sampler2D uGrain; uniform float uFine, uBite;' : ''}`)
      .replace('#include <uv_pars_fragment>', INSIDE('uv_pars_fragment')).replace('#include <map_fragment>', `${FINER('map_fragment')}\n diffuseColor.rgb *= ${cloth ? '.97 + .05' : '.95 + .09'} * mott(vWP * ${/^f_/.test(name) ? '.8' : '1.7'});${rug ? ' diffuseColor.rgb *= pile(vWP.xz, 2. * mott(vWP.xyz * 2.6 + 3. * mott(vWP * .9)) - 1.);' : ''}${grain ? ' vec2 speck = (texture2D(uGrain, vNormalMapUv * uFine).xy * 2. - 1.) * uBite; diffuseColor.rgb *= clamp(1. + .6 * (speck.x + speck.y), .7, 1.2);' : ''}`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n${ray ? ' roughnessFactor *= .82 + .36 * mott(vWP * 1.3 + 4.);' : ''}${grain ? ' roughnessFactor = clamp(roughnessFactor * (1.3 - .55 * dot(diffuseColor.rgb, vec3(.4, .4, .2))), .2, 1.);' : ''}`)
      .replace('#include <normal_fragment_begin>', cloth || hide || m.side === THREE.DoubleSide ? THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', 'dot(vNormal, vViewPosition) > 0. ? 1. : -1.') : '#include <normal_fragment_begin>') // soft things are lit from the side one looks at
      .replace('#include <normal_fragment_maps>', `${FINER('normal_fragment_maps')}\n${cloth || hide ? ` { vec3 w = folds(vWP); normal = normalize(normal + (viewMatrix * vec4(w, 0.)).xyz * ${hide ? '.04' : '.025'}); }` : ''}${grain ? ' normal = normalize(normal + tbn[0] * speck.x - tbn[1] * speck.y);' : ''}`)
      .replace('#include <envmap_physical_pars_fragment>', THREE.ShaderChunk.envmap_physical_pars_fragment.replace('reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );', 'reflectVec = roomRay(transformDirectionByInverseViewMatrix( reflectVec, viewMatrix ), vWP);'))
      .replace('#include <lights_fragment_maps>', `
        ${kind === 'vtx' ? 'vec3 baked = vL * vL * uRange * PI;' : 'vec4 lm = texture2D(lightMap, vLightMapUv); lm.a *= lm.a; vec3 baked = lm.rgb * lm.a * lm.a * uRange * PI;'}
        #ifdef USE_NORMALMAP
          { vec3 g = normalize(nonPerturbedNormal)${wall ? ', up = (viewMatrix * vec4(0., 1., 0., 0.)).xyz' : ''}, l = normalize(${ceil ? 'g * .55 + (viewMatrix * vec4(.62, 0., .5, 0.)).xyz' : wall ? 'g * .55 + up * .62 + cross(up, g) * .5' : 'g + (viewMatrix * vec4(.25, .75, .2, 0.)).xyz'}); baked *= clamp(${ceil || wall ? '.05 + .95' : '.25 + .75'} * dot(normal, l) / max(dot(g, l), .25), ${wall ? '.3, 1.8' : '.4, 1.6'}); }
        #endif
        ${cloth ? '{ float g = 1. - clamp(dot(geometryViewDir, normal), 0., 1.); baked *= .92 + .55 * g * g * g; } ' : ''}${rug ? '{ float g = 1. - clamp(dot(geometryViewDir, normal), 0., 1.); baked *= .96 + .34 * g * g * g; } ' : ''}irradiance += baked;
        if (uSunOn > .5) {
          vec3 Nf = normalize((vec4(nonPerturbedNormal, 0.) * viewMatrix).xyz); float fl = dot(Nf, uSunD);
          if (fl > 0.) { float sh = sunIn(vWP, Nf, .004); if (sh > 0.) { IncidentLight sun; sun.color = uSunC * PI * sh * smoothstep(0., .06, fl); sun.direction = normalize((viewMatrix * vec4(uSunD, 0.)).xyz); sun.visible = true; RE_Direct(sun, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight); } }
          ${curtain ? 'else irradiance += uSunC * PI * uThin * -fl * sunIn(vWP, Nf, .12);' : ''}
        }
        float occ = clamp(dot(baked, vec3(.3,.5,.2)) * .9, .12, 1.);
        vec3 mirrored = getIBLRadiance(geometryViewDir, geometryNormal, material.roughness) * mix(occ, 1., .35);
        ${ray ? `if (material.roughness < .7) { vec3 Vw = normalize(vWP - cameraPosition), Nf = normalize((vec4(nonPerturbedNormal, 0.) * viewMatrix).xyz), Nw = normalize((vec4(geometryNormal, 0.) * viewMatrix).xyz); vec3 Rw = reflect(Vw, normalize(mix(Nf, Nw, .6))); if (dot(Rw, Nf) > .01) { vec4 s = screenRay(vWP + Nf * .012, Rw, material.roughness, .07); mirrored = mix(mirrored, s.rgb, s.a); } }` : ''}
        ${m.metalness > 0.5 ? 'mirrored = mix(vec3(dot(mirrored, vec3(.35, .45, .2))) * vec3(1.03, 1., .95), mirrored, .45);' : ''}
        radiance += mirrored;`)
  }
  m.customProgramCacheKey = () => ['home', kind, cloth, hide, curtain, ceil, wall, !!grain, ray, rug, m.side, m.metalness > 0.5, /^f_/.test(name)].join()
  return m
}
function surface(name, kind, room, homeTex, wait) {
  const i = matInfo[name] ?? { color: [0.5, 0.45, 0.4], rough: 0.7, metal: 0 }, use = (n, srgb) => { homeTex.push(n + (srgb ? 's' : '')); return texture(n, srgb, i.own, wait) }
  const m = new THREE.MeshStandardMaterial({ roughness: i.rough, metalness: i.metal, side: i.two || i.cut || CLOTH.test(name) || HIDE.test(name) ? THREE.DoubleSide : THREE.FrontSide, envMap: room.env ?? blankEnv, envMapIntensity: i.metal > 0.5 ? 1.15 : 1 })
  m.color.setRGB(...(i.map ? (i.tint ?? [1, 1, 1]) : i.color))
  if (i.map) m.map = use(i.map, true); if (i.nmap) { m.normalMap = use(i.nmap, false); m.normalScale.set(1, -1) }
  if (i.rep) for (const t of [m.map, m.normalMap]) t.repeat.set(i.rep, i.rep) // a finer picture than the one the walls were laid out for
  if (i.orm) { m.roughnessMap = m.metalnessMap = use(i.orm, false) }
  if (i.cut) { m.alphaTest = 0.45 }
  if (CLOTH.test(name)) { m.envMapIntensity = 0.5; m.normalScale.multiplyScalar(1.7) } if (HIDE.test(name)) m.normalScale.multiplyScalar(1.35); if (/^c_plaster/.test(name)) m.normalScale.multiplyScalar(1.5)
  if (/^wall_(venetian|sweep|linen|lime)/.test(name)) m.normalScale.multiplyScalar(1.3)
  dress(m, kind, room.box, room[kind === 'vtx' ? 'vr' : 'lr'], room.sun, name, GRAIN.test(name) && { tex: use('grain_n', false), k: i.s / 0.55, bite: BITE[name] ?? 0.5 }); room.mats.push(m); return m
}
const emitters = new Map()
function glow(name) {
  if (emitters.has(name)) return emitters.get(name)
  let m; const i = matInfo[name]
  if (name === 'flame') m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uT: time, uK: lampsOn, uDim: { value: 1 } }, vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: `varying vec2 vU; uniform float uT, uK, uDim; ${NOISE}
    void main(){ vec2 p = vec2(vU.x * 6., vU.y * 1.6 - uT * 1.25); float n = fbm(p + fbm(p * 1.4 + uT * .3)) ; float tongue = fbm(vec2(vU.x * 9. + uT * .4, uT * .9)); float h = vU.y / (.35 + .75 * tongue); float f = smoothstep(.34, .8, n + .42 - h * .62) * smoothstep(1.05, .5, h); vec3 c = mix(vec3(1.,.20,.03), vec3(1.,.66,.22), f * f) * f * 5.5; gl_FragColor = vec4(c * smoothstep(0., .06, vU.y) * (.45 + .55 * uK) * uDim, 1.); }` })
  else if (name === 'glow_screen') m = new THREE.MeshBasicMaterial({ color: 0xffffff })
  else if (name === 'glow_shade') m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { uK: lampsOn }, vertexShader: 'varying vec3 vN, vV; varying vec2 vU; void main(){ vU = vec2(uv.x, position.y); vec4 p = modelViewMatrix * vec4(position, 1.); vN = normalize(normalMatrix * normal); vV = normalize(-p.xyz); gl_Position = projectionMatrix * p; }', fragmentShader: `varying vec3 vN, vV; varying vec2 vU; uniform float uK; void main(){ float f = abs(dot(normalize(vN), normalize(vV))); float hot = 1.; gl_FragColor = vec4(mix(vec3(1.,.60,.31), vec3(1.,.79,.55), hot * f) * (.42 + .85 * f) * uK + vec3(.42,.40,.37) * (1. - uK), 1.); }` })
  else if (name === 'glow_linen') m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { uK: lampsOn }, vertexShader: 'varying vec3 vN, vV; varying vec2 vU; void main(){ vU = uv; vec4 p = modelViewMatrix * vec4(position, 1.); vN = normalize(normalMatrix * normal); vV = normalize(-p.xyz); gl_Position = projectionMatrix * p; }', fragmentShader: `varying vec3 vN, vV; varying vec2 vU; uniform float uK; ${NOISE}
    void main(){ // a shade of woven linen: brightest level with the bulb, turned over twice along both edges, seen from inside it is white
      float d = dot(normalize(vN), normalize(vV)), f = abs(d), in_ = step(d, 0.), h = (vU.y - .48) / .50, hot = exp(-h * h), e = min(vU.y, 1. - vU.y), hem = 1. - smoothstep(.040, .046, e), s = (e - .048) / .005, seam = exp(-s * s);
      vec2 g = vec2(vU.x, vU.y * .26) / .0013, w = fwidth(g); float near = 1. - smoothstep(.35, 1.1, max(w.x, w.y)), slub = vn(vec2(vU.x * 26., vU.y * 210.)) * .6 + vn(vec2(vU.x * 420., vU.y * 9.)) * .4, cloth = (1. + .16 * (slub - .5) * (1. - smoothstep(.002, .012, fwidth(vU.y)))) * mix(1., .90 + .20 * (.5 + .5 * cos(g.x * 6.2832)) * (.5 + .5 * cos(g.y * 6.2832)), near);
      vec3 on = mix(vec3(1.,.58,.29), vec3(1.,.80,.56), clamp(hot * f + .12, 0., 1.)) * (.40 + .85 * f) * mix(.66, 1.06, hot) * (1. - .36 * hem) * (1. - .22 * seam), off = vec3(.42,.40,.37) * (.80 + .20 * f) * (1. - .10 * hem);
      on = mix(on, vec3(1.,.80,.57) * mix(.9, 1.7, hot), in_); gl_FragColor = vec4((on * uK + off * (1. - uK)) * cloth, 1.); }` })
  else { m = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }); m.userData.lit = i.color.map((c) => c * i.emit * 0.55); shine(m) }
  emitters.set(name, m); return m
}
const lampsOn = { value: 1 }, shine = (m) => { if (m.userData.lit) m.color.setRGB(...m.userData.lit.map((c, q) => c * DAY.glow + [0.3, 0.29, 0.27][q] * (1 - DAY.glow))) } // switched off, a lamp is just white glass
export function setLamps() { lampsOn.value = DAY.glow; for (const m of emitters.values()) shine(m) }

// ---- glass. None of it is just "see-through": it mirrors the room on both of its faces, takes a little colour, and bends what is behind it
// pane: windows. guard: balconies. shower: clear, with drops on it. reeded: ribbed, so one sees colours but no shapes. ware: what one drinks from. water: what is in it
const KINDS = ['pane', 'guard', 'shower', 'reeded', 'ware', 'water']
export function glassMaterial(room, name = 'pane') {
  const kind = Math.max(0, KINDS.indexOf(name))
  return new SkyMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, premultipliedAlpha: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, defines: { KIND: kind },
    uniforms: { uEnv: { value: room.env ?? blankEnv }, uB0: { value: room.box.min }, uB1: { value: room.box.max }, uProbe: { value: room.box.probe } },
    vertexShader: 'varying vec3 vWP, vN; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vWP = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `varying vec3 vWP, vN; uniform samplerCube uEnv; ${BOX}${SKY}${NOISE}
      vec3 room(vec3 r, float lod, float calm){ vec3 e = textureLod(uEnv, roomRay(r, vWP), lod).rgb; return e / (1. + calm * max(e.r, max(e.g, e.b))); }
      float mirror(float c){ float F = .04 + .96 * pow(1. - c, 5.); return 2. * F / (1. + F); } // both faces of a sheet
      void main(){
        vec3 V = normalize(vWP - cameraPosition), n = normalize(vN); float c = dot(V, n); if (c > 0.) n = -n; c = min(abs(c), 1.); vec3 col; float a;
        #if KIND == 0
          bool inside = all(greaterThan(cameraPosition, uB0 - .2)) && all(lessThan(cameraPosition, uB1 + .2)); vec3 r = reflect(V, n); float F = mirror(c); vec3 e = inside ? room(r, 0., .7) : duskSky(vec3(r.x, abs(r.y), r.z)) * 1.35;
          col = e * min(F * .95, 1.) + vec3(.012,.016,.015) * uAmb1; a = .03 + F * .8;
        #elif KIND == 1
          float F = mirror(c); vec3 far = room(n, 5., .5); col = room(reflect(V, n), 0., .35) * min(F * 1.25, 1.) + far * vec3(.055,.085,.078); a = .10 + F * .85;
        #elif KIND == 2
          vec3 t = normalize(cross(vec3(0.,1.,0.), n)); vec2 p = vec2(dot(vWP, t), vWP.y); float F = mirror(c), haze = fbm(p * vec2(3.1, 1.3) + 7.) * smoothstep(2.1, .4, vWP.y - uB0.y); vec3 soft = room(n, 5., .4);
          col = room(reflect(V, n), 0., .25) * min(F * 1.8, 1.) + soft * vec3(.092,.142,.128) * (.75 + 1.1 * haze); a = .125 + .09 * haze + F * .85;
          vec2 g = p * 34., id = floor(g), f = fract(g) - .5; float h = h21(id), px = fwidth(g.x) + fwidth(g.y); // drops that dried on it
          if (h > .58 && px < .9) { vec2 o = (vec2(h21(id + 7.1), h21(id + 3.7)) - .5) * .5, q = (f - o) * vec2(1., .82) / (.07 + .2 * pow(h21(id + 1.3), 3.)); float d = length(q), on = smoothstep(1.05, .75, d) * smoothstep(.9, .35, px); if (on > 0.) { vec3 m = normalize(n + (t * q.x + vec3(0.,q.y,0.)) * .9); vec3 e = room(normalize(V - (t * q.x + vec3(0.,q.y,0.)) * .8), 0., .3) * .75 + room(reflect(V, m), 0., .2) * .25; col = mix(col, e, on * .6); a = mix(a, .75, on * .6); } }
        #elif KIND == 3
          vec3 t = normalize(cross(vec3(0.,1.,0.), n)); float q = dot(vWP, t) / .026, w = fwidth(q), f = fract(q) - .5, sharp = clamp(1.5 - w * 2.2, 0., 1.), s = f * 2. * sharp; vec3 m = normalize(n + t * s * .8); float cm = min(abs(dot(V, m)), 1.), F = mirror(cm), rib = smoothstep(.36, .5, abs(f)) * sharp;
          vec3 back = min(textureLod(uEnv, roomRay(normalize(V - t * s * .30), vWP), .5 + 1.5 * (1. - sharp)).rgb, vec3(6.)); col = back * vec3(.80,.86,.84) * (1. - .42 * rib) * .86 + room(reflect(V, m), .4, .3) * F * 1.2 + room(n, 5., .4) * .045; a = .90;
        #elif KIND == 4
          float e = 1. - c, F = .04 + .96 * pow(e, 5.), A = .014 + .9 * pow(e, 2.); vec3 d = normalize(mix(V, refract(V, n, .66), 1.15)); // at the rim one looks along the glass, and it shows another part of the room
          col = room(reflect(V, n), 0., .12) * min(F * 1.5, 1.) + room(d, 0., .3) * A * vec3(.74,.81,.80); a = min(1., F + A);
        #else
          float e = 1. - c, F = .02 + .98 * pow(e, 5.), A = .05 + .5 * pow(e, 1.8); vec3 d = normalize(mix(V, refract(V, n, .75), 1.3)); col = room(reflect(V, n), 0., .2) * F + room(d, 0., .3) * A * vec3(.88,.95,.97); a = min(1., F + A);
        #endif
        gl_FragColor = vec4(col, a);
      }`,
  })
}

const Q = new THREE.Vector3()
// where the picture that a room mirrors is taken from: as near to its middle as there is free space all round. From right below a lamp, the lamp would lie bent across the windows
function freeSpot({ box, group }, floor) {
  const c = box.probe, near = [], w = Math.min(2.4, (box.max.x - box.min.x) * 0.3), d = Math.min(2.4, (box.max.z - box.min.z) * 0.3)
  for (const m of group.children) {
    const a = m.geometry.attributes.position.array, f = m.geometry.index.array, k = m.scale.x / 32767 / 3, { x, y, z } = m.position, hop = 3 * Math.ceil(f.length / 9000) // of finely made things a few thousand triangles are enough
    for (let i = 0; i < f.length; i += hop) { const p = f[i] * 4, q = f[i + 1] * 4, r = f[i + 2] * 4, h = y + (a[p + 1] + a[q + 1] + a[r + 1]) * k; if (h < 0.95 || h > 3.2) continue; const u = x + (a[p] + a[q] + a[r]) * k - c.x, v = z + (a[p + 2] + a[q + 2] + a[r + 2]) * k - c.z; if (Math.abs(u) < w + 1.4 && Math.abs(v) < d + 1.4) near.push(u, h + floor - c.y, v) }
  }
  let best = [-9]
  for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) { const u = (i / 6) * w, v = (j / 6) * d; let e = 1.96; for (let n = 0; n < near.length; n += 3) { const s = (near[n] - u) ** 2 + near[n + 1] ** 2 + (near[n + 2] - v) ** 2; if (s < e) e = s } const s = Math.sqrt(e) - 0.12 * Math.hypot(u, v); if (s > best[0]) best = [s, u, v] }
  c.x += best[1]; c.z += best[2]
}

let spare = null // one piece of glass is never thrown away: with the last one, three.js would forget its shader and build it again for the next home
const handheld = matchMedia('(pointer: coarse)').matches // phones and tablets get smaller mirror pictures
export class Home {
  constructor(ph) { this.ph = ph; this.id = ph.id; this.group = new THREE.Group(); this.group.position.y = ph.z; this.rooms = {}; this.texNames = []; this.state = 'idle'; this.probes = []; this.lights = {}; this.time = null; this.soft = []; this.sun = { uSunMap: { value: null }, uSunM: { value: new THREE.Matrix4() } } }
  load(onProgress, onBuilt) { return (this.promise ??= this._load(onProgress, onBuilt)) }
  async _load(onProgress, onBuilt) {
    this.state = 'loading'; const { ph } = this, wait = [], hour = DAY.now
    const [shell, rooms] = await Promise.all([packed(`homes/${ph.id}.shell.mesh`), packed(`homes/${ph.id}.rooms.mesh`, (k) => onProgress?.(0.4 * k)), this.fetchLight(hour)])
    if (this.dead) return
    this.range = shell.head.range; this.fill = shell.head.fill ?? 1; this.grid = { ...rooms.head.grid, data: new Uint8Array(rooms.buf, rooms.at + rooms.head.grid.o, rooms.head.grid.nx * rooms.head.grid.ny) }
    const spaces = [...ph.rooms.map((r) => ({ id: r.id, r: r.r })), ...ph.terraces.map((t) => ({ id: t.id, out: 1, r: t.parts.reduce((a, p) => [Math.min(a[0], p.r[0]), Math.min(a[1], p.r[1]), Math.max(a[2], p.r[2]), Math.max(a[3], p.r[3])], [1e9, 1e9, -1e9, -1e9]), first: t.parts[0].r }))]
    for (const s of spaces) {
      const [x0, y0, x1, y1] = s.r, f = s.first ?? s.r, box = s.out ? { min: new THREE.Vector3(1, 1, 1), max: new THREE.Vector3(0, 0, 0), probe: new THREE.Vector3((f[0] + f[2]) / 2, ph.z + 1.5, -(f[1] + f[3]) / 2) } : { min: new THREE.Vector3(x0, ph.z, -y1), max: new THREE.Vector3(x1, ph.z + ph.ceiling, -y0), probe: new THREE.Vector3((x0 + x1) / 2, ph.z + 1.6, -(y0 + y1) / 2) }
      const g = new THREE.Group(); this.group.add(g); this.rooms[s.id] = { id: s.id, box, mats: [], glass: [], lr: { value: 1 }, vr: { value: 1 }, out: !!s.out, sun: this.sun, group: g, env: null }
    }
    for (const [src, b] of [['lit', shell], ['etc', rooms]]) for (const g of b.head.groups) {
      const room = this.rooms[g.r], geo = new THREE.BufferGeometry(), o = b.at, B = b.buf
      const pos = new THREE.BufferAttribute(new Int16Array(B, o + g.p, g.n * 4), 4, true); geo.setAttribute('position', pos); geo.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(B, o + g.nm, g.n * 4), 4, true))
      const u = new Uint16Array(B, o + g.u, g.n * 2), uv = new Float32Array(g.n * 2); for (let i = 0; i < g.n; i++) { uv[i * 2] = g.uo[0] + (u[i * 2] / 65535) * g.uo[2]; uv[i * 2 + 1] = g.uo[1] + (u[i * 2 + 1] / 65535) * g.uo[3] } geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
      if (src === 'lit') geo.setAttribute('uv1', new THREE.BufferAttribute(new Uint16Array(B, o + g.x, g.n * 2), 2, true)); else if (g.k === 'vtx') { const a = new THREE.BufferAttribute(new Uint8Array(g.n * 4), 4, true); geo.setAttribute('aL', a); this.soft.push(a) }
      geo.setIndex(new THREE.BufferAttribute(new (g.b === 4 ? Uint32Array : Uint16Array)(B, o + g.f, g.i), 1)); const h = g.h.map((x) => x / g.s); geo.boundingBox = new THREE.Box3(new THREE.Vector3(-h[0], -h[1], -h[2]), new THREE.Vector3(...h)); geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), Math.hypot(...h))
      let m
      if (g.k === 'emit') m = glow(g.m); else if (g.k === 'glass') { m = glassMaterial(room, g.m); room.glass.push(m) } else m = surface(g.m, g.k, room, this.texNames, wait)
      if (g.k === 'lit') m.lightMap = this.lights[hour].tex
      const mesh = new THREE.Mesh(geo, m); mesh.position.set(...g.c); mesh.scale.setScalar(g.s); mesh.updateMatrix(); mesh.matrixAutoUpdate = false; mesh.renderOrder = g.k === 'glass' ? 3 : g.m === 'flame' ? 2 : 0; mesh.name = g.m; if (g.k === 'glass' || g.m === 'flame') mesh.layers.set(1); if (matInfo[g.m]?.cut && m.map) mesh.userData.cast = leaves(m.map, 0.45); room.group.add(mesh)
    }
    this.apply(hour); onBuilt?.()
    let done = 0; await Promise.all(wait.map((p) => p.then(() => onProgress?.(0.4 + (0.6 * ++done) / wait.length)))); if (this.dead) return
    this.state = 'ready'; return this
  }
  // Hands everything new to the graphics chip in small steps while the flight goes on: builds the shaders, sends the pictures as they arrive, then draws everything once.
  // All at once, on the first frame inside, this stopped the picture for one to two seconds. After each step it says how many milliseconds of work the chip got; Infinity means that there is nothing to do but wait
  *prepare(scene, cam) {
    const { programs } = renderer.info, lost = () => renderer.info.programs !== programs /* the graphics chip was reset, all of this is gone: once more from the beginning */, things = this.group.children.flatMap((g) => g.children), names = new Set(this.texNames), fresh = new Map(), send = (t) => { renderer.initTexture(t); return 0.5 + (t.image.width * t.image.height) / 2e5 }
    const picture = () => { for (const k of names) { const t = texCache.get(k); if (t?.here) { names.delete(k); return send(t.tex) } } return names.size ? Infinity : 0 }
    for (const m of things) { const n = programs.length; renderer.compile(m, cam, scene); const p = programs.slice(n); if (p.length) fresh.set(m, p); yield 0 }
    // the first use of a shader makes the page wait for the chip, so they are all used together, once the last one is ready
    const all = [...fresh.values()].flat(); yield send(this.lights[this.time].tex); while (names.size) yield picture(); while (!lost() && all.some((p) => !p.isReady())) yield Infinity; if (lost()) return yield* this.prepare(scene, cam); for (const p of all) { p.getUniforms(); p.getAttributes() } if (all.length) yield Infinity
    for (const m of things) { if (lost()) return yield* this.prepare(scene, cam); m.frustumCulled = false; renderer.render(m, cam); m.frustumCulled = true; yield fresh.has(m) ? 6 : 0.3 }
  }
  // the light of one time of day: a picture for walls and floors, a colour per point for everything soft or small
  fetchLight(t) { return (this.lights[t] ??= (this.lights[t] = {}, Promise.all([packed(`homes/${this.id}.${t}.light`), bitmap(`homes/${this.id}.${t}.webp`)]).then(([soft, b]) => { if (this.dead) return b.close(); return (this.lights[t] = { tex: lightTexture(b, THREE.NoColorSpace), soft }) }, (e) => { delete this.lights[t]; throw e }))) }
  apply(t) {
    const l = this.lights[t]; if (!l?.tex) return false; this.time = t; for (const r of Object.values(this.rooms)) { const k = r.out ? 1 : t === 'morning' ? DAY.fill * this.fill : DAY.fill; r.lr.value = this.range[t] * k; r.vr.value = l.soft.head.range * k }
    this.soft.forEach((a, i) => { a.array.set(new Uint8Array(l.soft.buf, l.soft.at + l.soft.head.at[i], a.array.length)); a.needsUpdate = true }); for (const r of Object.values(this.rooms)) for (const m of r.mats) if (m.lightMap) m.lightMap = l.tex
    this.probes = Object.keys(this.rooms); return true
  }
  // what the sun sees of this home
  shadow(renderer, scene) { const { ph } = this, all = [ph.plate, ...ph.terraces.flatMap((t) => t.parts.map((p) => p.r))], [x0, y0, x1, y1] = all.reduce((a, r) => [Math.min(a[0], r[0]), Math.min(a[1], r[1]), Math.max(a[2], r[2]), Math.max(a[3], r[3])]); const v = this.group.visible; this.group.visible = true; const m = (this.sunMap ??= new SunMap(2048, 2048)).take(renderer, scene, corners(x0 - 0.2, y0 - 0.2, ph.z - 0.1, x1 + 0.2, y1 + 0.2, ph.z + ph.ceiling + 0.2), 90); this.group.visible = v; this.sun.uSunMap.value = m.map; this.sun.uSunM.value.copy(m.matrix) }
  // reflections: one small panorama per room, taken from inside the finished room
  capture(scene, id) {
    const r = this.rooms[id]; if (!r || !this.probes.includes(id)) return false
    this.probes.splice(this.probes.indexOf(id), 1); r.target?.dispose(); if (!r.out && !r.placed) { freeSpot(r, this.ph.z); r.placed = true } const v = this.group.visible; this.group.visible = true
    r.target = pmrem.fromScene(scene, 0, 0.08, 9000, { size: /bath/.test(id) || !handheld ? 256 : 128, position: Q.copy(r.box.probe) }); r.env = r.target.texture; this.group.visible = v
    for (const m of r.mats) m.envMap = r.env; for (const m of r.glass) m.uniforms.uEnv.value = r.env
    return true
  }
  dispose() {
    for (const p of renderer.info.programs) if (!p.kept) { p.kept = true; p.usedTimes++ } // all homes are drawn by nearly the same shaders, so these stay. Throwing one away while the graphics driver still works on it stops the picture for seconds
    this.dead = true; this.group.removeFromParent(); this.group.traverse((o) => o.geometry?.dispose()); for (const r of Object.values(this.rooms)) { r.mats.forEach((m) => m.dispose()); for (const m of r.glass) if (renderer.properties.has(m) && !(spare && renderer.properties.has(spare))) spare = m; else m.dispose(); r.target?.dispose() }
    for (const l of Object.values(this.lights)) l.tex?.dispose(); this.sunMap?.dispose(); release(this.texNames); this.texNames = []
  }
}
function lightTexture(bmp, space = THREE.SRGBColorSpace) { // inside: rgb is the colour of the light, alpha the fourth root of its brightness. Outside: a plain picture
  const t = new THREE.Texture(bmp); t.flipY = false; t.channel = 1; t.colorSpace = space; t.generateMipmaps = false; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t }

// ---- the same home seen from outside: walls with a small light map, furniture as one painted mesh, and its lamps and fires
export const farPx = { value: 0.001 } // how large a pixel is at a distance of one metre
// a ring lamp is thinner than a pixel from out there: it is drawn one pixel wide and just as much fainter, otherwise it would break up into dots
const farLamps = (lift) => new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { uK: lift, uOn: lampsOn, uPx: farPx }, vertexShader: 'attribute vec4 aC; uniform float uPx; centroid varying vec3 vC; void main(){ vec4 p = modelViewMatrix * vec4(position, 1.); float r = max(aC.w, length(p.xyz) * uPx * .5); vec3 n = normalMatrix * normal; p.xyz += n / max(length(n), 1e-4) * (r - aC.w); vC = aC.rgb * aC.w / r; gl_Position = projectionMatrix * p; }', fragmentShader: 'centroid varying vec3 vC; uniform float uK, uOn; void main(){ gl_FragColor = vec4(mix(vec3(.30, .29, .27), vC, uOn) * uK, 1.); }' })
export async function loadFar(ph) {
  const lights = {}, small = (t) => (lights[t] ??= bitmap(`homes/${ph.id}.${t}.small.webp`).then((b) => (lights[t] = lightTexture(b)), (e) => { delete lights[t]; throw e }))
  const [s] = await Promise.all([packed(`homes/${ph.id}.shell.mesh`), small(DAY.now)]), group = new THREE.Group(); group.position.y = ph.z
  const gs = s.head.groups, nv = gs.reduce((a, g) => a + g.n, 0), ni = gs.reduce((a, g) => a + g.i, 0), P = new Float32Array(nv * 3), U = new Uint16Array(nv * 2), C = new Float32Array(nv * 3), I = new Uint32Array(ni); let v = 0, k = 0
  for (const g of gs) {
    const p = new Int16Array(s.buf, s.at + g.p, g.n * 4), x = new Uint16Array(s.buf, s.at + g.x, g.n * 2), f = new (g.b === 4 ? Uint32Array : Uint16Array)(s.buf, s.at + g.f, g.i), c = matInfo[g.m]?.far ?? [0.5, 0.5, 0.5]
    for (let i = 0; i < g.n; i++) { for (let q = 0; q < 3; q++) { P[(v + i) * 3 + q] = g.c[q] + (p[i * 4 + q] / 32767) * g.s; C[(v + i) * 3 + q] = c[q] } }
    U.set(x, v * 2); for (let i = 0; i < g.i; i++) I[k++] = f[i] + v; v += g.n
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(P, 3)); geo.setAttribute('uv1', new THREE.BufferAttribute(U, 2, true)); geo.setAttribute('color', new THREE.BufferAttribute(C, 3)); geo.setIndex(new THREE.BufferAttribute(I, 1))
  // "centroid" here too: from far away a chair is smaller than a pixel, and light guessed from beside it made black and glaring dots
  const lift = { value: 1 }, uL = { value: null }, uR = { value: 1 }, uF = { value: 1 }; let paint
  group.add(new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: { uL, uR, uK: lift }, vertexShader: 'attribute vec2 uv1; attribute vec3 color; centroid varying vec2 vU; centroid varying vec3 vC; void main(){ vU = uv1; vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'uniform sampler2D uL; uniform float uR, uK; centroid varying vec2 vU; centroid varying vec3 vC; void main(){ gl_FragColor = vec4(texture2D(uL, vU).rgb * uR * vC * uK, 1.); }' })))
  const f = s.head.far
  if (f) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Int16Array(s.buf, s.at + f.p, f.n * 4), 4, true)); paint = new THREE.BufferAttribute(new Uint8Array(f.n * 4), 4, true); g.setAttribute('aL', paint); g.setIndex(new THREE.BufferAttribute(new Uint16Array(s.buf, s.at + f.f, f.i), 1))
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { uK: lift, uF }, vertexShader: 'attribute vec4 aL; centroid varying vec3 vC; void main(){ vC = aL.rgb * aL.rgb; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'centroid varying vec3 vC; uniform float uK, uF; void main(){ gl_FragColor = vec4(vC * uK * uF, 1.); }' })); m.position.set(...f.c); m.scale.setScalar(f.s); group.add(m)
  }
  const { glow: lamps, fire } = s.head, piece = (e, mat) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Int16Array(s.buf, s.at + e.p, e.n * 4), 4, true)); g.setIndex(new THREE.BufferAttribute(new Uint16Array(s.buf, s.at + e.f, e.i), 1)); const m = new THREE.Mesh(g, mat); m.position.set(...e.c); m.scale.setScalar(e.s); group.add(m); return m }
  if (lamps) {
    const { geometry: g } = piece(lamps, farLamps(lift)), p = g.attributes.position.array, c = new Float32Array(lamps.n * 4), kinds = [[...matInfo.glow_warm.color.map((v) => v * matInfo.glow_warm.emit * 0.55), 0.015], [0.98, 0.72, 0.47, 0.12], [0.78, 0.55, 0.34, 0.15]] // rings, glass globes, linen shades: their light and half their thickness
    for (let i = 0; i < lamps.n; i++) c.set(kinds[p[i * 4 + 3]], i * 4); g.setAttribute('aC', new THREE.BufferAttribute(c, 4)); g.computeVertexNormals()
  }
  if (fire) { const mat = glow('flame').clone(); mat.uniforms = { uT: time, uK: lampsOn, uDim: lift }; const m = piece(fire, mat), u = new Uint16Array(s.buf, s.at + fire.u, fire.n * 2), uv = new Float32Array(fire.n * 2); for (let i = 0; i < u.length; i++) uv[i] = fire.uo[i % 2] + (u[i] / 65535) * fire.uo[(i % 2) + 2]; m.geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); m.renderOrder = 2; m.layers.set(1) }
  const apply = (t) => { if (!lights[t]?.isTexture) return; uL.value = lights[t]; uR.value = s.head.farRange[t]; if (f) { paint.array.set(new Uint8Array(s.buf, s.at + f['l_' + t], f.n * 4)); paint.needsUpdate = true; uF.value = f.range[t] } }; apply(DAY.now)
  return { group, lift, fetch: small, apply }
}
