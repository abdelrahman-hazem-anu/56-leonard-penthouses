// Loads a furnished penthouse, dresses it in real materials and lights it with the light baked in Blender.
import * as THREE from 'three'
import { NOISE, SKY, SkyMaterial, DAY } from './sky.js'
import { SunMap, corners, leaves } from './sun.js'
import { SCREEN, NOOK, RAY } from './screen.js'
import { Mirror, REFLECTED, GLASS } from './mirror.js'
import { json, bitmap, packed, breath } from './load.js'
import { pile, repile, PILE, WOOL } from './pile.js'
import { fires } from './fire.js'
import { Sight } from './sight.js'

let renderer, matInfo, pmrem, blankEnv
const texCache = new Map(), time = { value: 0 }
export const homeTime = time

export async function initHomes(r) { renderer = r; pmrem = new THREE.PMREMGenerator(r); pmrem.compileCubemapShader(); pile(r, 'cut') /* the first one has to wait for its shader, better now than in a flight */; blank(); matInfo = await json('data/materials.json') }
// what a room mirrors until its own small panorama has been taken
export function blank() { repile(renderer); const s = new THREE.Scene(); s.background = new THREE.Color(0.12, 0.13, 0.16); blankEnv = pmrem.fromScene(s, 0, 0.1, 10, { size: 128 }).texture }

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
uniform sampler2DShadow uSunMap; uniform mat4 uSunM; uniform vec3 uSunC, uSunD; uniform float uSunOn, uSunK; // uSunK: rooms are brightened against the view, and the sun in them with everything else
float sunIn(vec3 P, vec3 n, float back){ float s = 1.; vec3 q = (uSunM * vec4(P + n * mix(.055, .018, clamp(dot(n, uSunD) * 2., 0., 1.)) + uSunD * back, 1.)).xyz; if (min(min(q.x, q.y), min(1. - q.x, 1. - q.y)) > 0.) { vec2 t = 1.2 / vec2(textureSize(uSunMap, 0)); s = (texture(uSunMap, q + vec3(t.x, t.y * .5, 0.)) + texture(uSunMap, q + vec3(-t.x * .5, t.y, 0.)) + texture(uSunMap, q - vec3(t.x, t.y * .5, 0.)) + texture(uSunMap, q - vec3(-t.x * .5, t.y, 0.))) * .25; } return s; }`
const CLOTH = /^(velvet|boucle|wool|linen|curtain|bedlinen)/, HIDE = /leather/, POLISH = /^(f_|s_|w_|tile_|lacquer|screen|porcelain|marble|lift)/, WALL = /^(wall_|tile_)|_slab$/, GRAIN = /^wall_(?!slat)/, BITE = { wall_clay: 1.35, wall_lime: 1.1, wall_earth: 1.1, wall_sweep: 1, wall_comb: 0.8 } // GRAIN: plaster, stone and brick that still show something from very near, BITE: how strongly (0.5 if not named)
const FOLDS = /* glsl */ `
float mott(vec3 p){ return .5 + .25 * sin(p.x * 2.3 + 1.7 * sin(p.z * 1.9 + p.y)) + .25 * sin(p.z * 2.9 + 1.3 * sin(p.x * 2.1 - p.y * 1.7)); }
vec3 folds(vec3 p){ vec3 q = p * 9. + 1.6 * sin(p.yzx * 6.3 + 1.2 * sin(p.zxy * 11.)); vec3 r = p.zxy * 21. + 1.4 * sin(p * 15.); return cos(q) * .65 + cos(r) * .35; }`
const INSIDE = (chunk) => THREE.ShaderChunk[chunk].replace('varying vec2 vLightMapUv', 'centroid varying vec2 vLightMapUv') // "centroid": a pixel on the edge of something reads its light from inside it. Without that, thin things such as piping sparkle
const FINER = (chunk) => THREE.ShaderChunk[chunk].replace(/texture2D\( (map|normalMap), (\w+) \)/g, 'texture2D( $1, $2, uLod )') // many frames are averaged, so textures can be read finer than one frame could show without flicker
function dress(m, kind, box, range, sun, sunK, name, grain) {
  const thin = matInfo[name]?.thin ?? 0.3, curtain = /curtain|sheer/.test(name) && thin > 0.05, rug = /^rug_/.test(name), ceil = /^c_/.test(name), wall = WALL.test(name), cloth = CLOTH.test(name), hide = HIDE.test(name), plush = /^velvet/.test(name), wood = /^w_/.test(name), bends = kind === 'vtx' && (cloth || hide || wood), ray = POLISH.test(name) && m.roughness < 0.55, brushed = /^lift/.test(name)
  const wool = rug && (WOOL[name] ?? WOOL.rug_03), [tufts, roots] = wool ? pile(renderer, wool[0]) : []
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, wool ? { uPile: { value: tufts }, uRoot: { value: roots }, uWool: { value: new THREE.Vector3(...wool.slice(1)) } } : {}, { uB0: { value: box.min }, uB1: { value: box.max }, uProbe: { value: box.probe }, uRange: range, uSunC: DAY.u.uSunC, uSunD: DAY.u.uSunD, uSunOn: DAY.u.uSunOn, uSunK: sunK, ...sun, ...SCREEN }, curtain ? { uThin: { value: thin } } : {}, grain ? { uGrain: { value: grain.tex }, uFine: { value: grain.k }, uBite: { value: grain.bite } } : {}, name === 'mirror' ? { ...REFLECTED, uMirPx: SCREEN.uPx } : {})
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vWP;${kind === 'vtx' ? '\nattribute vec4 aL; attribute float aBent; centroid varying vec3 vL; centroid varying float vBent;' : ''}`).replace('#include <uv_pars_vertex>', INSIDE('uv_pars_vertex')).replace('#include <project_vertex>', `#include <project_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.)).xyz;${kind === 'vtx' ? ' vL = aL.rgb; vBent = aBent;' : ''}`)
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vWP; uniform float uRange, uLod;${curtain ? ' uniform float uThin;' : ''}${rug ? PILE : ''}${kind === 'vtx' ? ' centroid varying vec3 vL; centroid varying float vBent;' : ''}${BOX}${SUN}${FOLDS}${NOOK}${ray ? RAY : ''}${grain ? ' uniform sampler2D uGrain; uniform float uFine, uBite;' : ''}${name === 'mirror' ? GLASS : ''}`)
      .replace('#include <opaque_fragment>', `${name === 'mirror' ? 'if (uMirOn > .5) outgoingLight = mirrorAt(vWP);' : ''}\n#include <opaque_fragment>`)
      .replace('#include <uv_pars_fragment>', INSIDE('uv_pars_fragment')).replace('#include <map_fragment>', `${rug ? `
        vec2 toRoot = comb(vWP); { mat2 dP = mat2(dFdx(vWP.xz), dFdy(vWP.xz)), dU = mat2(dFdx(vMapUv), dFdy(vMapUv)); float D = determinant(dP); diffuseColor *= textureGrad(map, vMapUv + (abs(D) > 1e-9 ? dU * inverse(dP) * toRoot : vec2(0.)), dU[0] * exp2(uLod), dU[1] * exp2(uLod)); }` : FINER('map_fragment')}\n diffuseColor.rgb *= ${cloth ? '.97 + .05' : '.95 + .09'} * mott(vWP * ${/^f_/.test(name) ? '.8' : '1.7'});${rug ? ' { vec3 Vd = normalize(vWP - cameraPosition); float turn = 6.2832 * mott(vWP * 1.4 + 2. * mott(vWP * .7)); diffuseColor.rgb *= deep * tuft.z * (1. + uWool.y * dot(vec2(cos(turn), sin(turn)), Vd.xz) + .6 * uWool.y * (mott(vWP * 3.1 + 2.) - .5)); }' : ''}${bends ? ` { float up = max(vBent, 0.), in_ = max(-vBent, 0.); ${hide ? 'float m = mott(vWP * 2.3 + 1.2 * mott(vWP * 5.1)); diffuseColor.rgb = mix(diffuseColor.rgb, dot(diffuseColor.rgb, vec3(.38, .47, .15)) * vec3(1.42, 1.10, .86), .32 * up); diffuseColor.rgb *= 1. + .50 * up - .55 * in_ + .22 * (m - .5);' : wood ? 'diffuseColor.rgb *= 1. + .28 * up - .30 * in_;' : 'diffuseColor.rgb *= 1. + .10 * up - .30 * in_;'} }` : ''}${plush ? ' { vec3 Vd = normalize(vWP - cameraPosition); float turn = 6.2832 * mott(vWP * 3.1 + 2.4 * mott(vWP * 1.9)); diffuseColor.rgb *= 1. + .16 * dot(vec3(cos(turn), sin(turn) * .6, sin(turn)), Vd); float rim = 1. - abs(dot(normalize(vNormal), normalize(vViewPosition))); diffuseColor.rgb += vec3(.040, .035, .032) * rim * rim; }' : ''}${grain ? ' vec2 speck = (texture2D(uGrain, vNormalMapUv * uFine).xy * 2. - 1.) * uBite; diffuseColor.rgb *= clamp(1. + .6 * (speck.x + speck.y), .7, 1.2);' : ''}`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n${ray ? ' roughnessFactor *= .82 + .36 * mott(vWP * 1.3 + 4.);' : ''}${hide ? ` roughnessFactor *= .84 + .32 * mott(vWP * 3.7 + 1.);${bends ? ' roughnessFactor *= 1. - .22 * max(vBent, 0.) + .25 * max(-vBent, 0.);' : ''}` : ''}${grain ? ' roughnessFactor = clamp(roughnessFactor * (1.3 - .55 * dot(diffuseColor.rgb, vec3(.4, .4, .2))), .2, 1.);' : ''}`)
      .replace('#include <normal_fragment_begin>', cloth || hide || m.side === THREE.DoubleSide ? THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', 'dot(vNormal, vViewPosition) > 0. ? 1. : -1.') : '#include <normal_fragment_begin>') // soft things are lit from the side one looks at
      .replace('#include <normal_fragment_maps>', `${FINER('normal_fragment_maps')}\n${cloth || hide ? ` { vec3 w = folds(vWP); normal = normalize(normal + (viewMatrix * vec4(w, 0.)).xyz * ${hide ? '.04' : '.025'}); }` : ''}${grain ? ' normal = normalize(normal + tbn[0] * speck.x - tbn[1] * speck.y);' : ''}${rug ? ' normal = normalize(normal + (viewMatrix * vec4(tuft.x, 0., tuft.y, 0.)).xyz * .7);' : ''}`)
      .replace('#include <envmap_physical_pars_fragment>', THREE.ShaderChunk.envmap_physical_pars_fragment.replace('reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );', 'reflectVec = roomRay(transformDirectionByInverseViewMatrix( reflectVec, viewMatrix ), vWP); { vec2 h = floor(gl_FragCoord.xy); reflectVec += (fract(vec3(ign(h), ign(h + 17.), ign(h.yx + 5.)) + uTurn * vec3(.54970048, .81917251, .67104361)) - .5) * .021; }'))
      .replace('#include <lights_fragment_maps>', `
        ${kind === 'vtx' ? 'vec3 baked = vL * vL * uRange * PI;' : 'vec4 lm = texture2D(lightMap, vLightMapUv); lm.a *= lm.a; vec3 baked = lm.rgb * lm.a * lm.a * uRange * PI;'}
        #ifdef USE_NORMALMAP
          { vec3 g = normalize(nonPerturbedNormal)${wall ? ', up = (viewMatrix * vec4(0., 1., 0., 0.)).xyz' : ''}, l = normalize(${ceil ? 'g * .55 + (viewMatrix * vec4(.62, 0., .5, 0.)).xyz' : wall ? 'g * .55 + up * .62 + cross(up, g) * .5' : 'g + (viewMatrix * vec4(.25, .75, .2, 0.)).xyz'}); baked *= clamp(${ceil || wall ? '.05 + .95' : '.25 + .75'} * dot(normal, l) / max(dot(g, l), .25), ${wall ? '.3, 1.8' : '.4, 1.6'}); }
        #endif
        ${cloth ? `{ float g = 1. - clamp(dot(geometryViewDir, normal), 0., 1.); baked *= ${plush ? '.74 + 1.25 * g * g' : '.92 + .55 * g * g * g'}; } ` : ''}${rug ? '{ float g = 1. - clamp(dot(geometryViewDir, nonPerturbedNormal), 0., 1.); baked *= (.96 + .34 * g * g * g) * (1. + .30 * tuft.x + .24 * tuft.y); } ' : ''}
        float shut = nook(vWP, normalize((vec4(nonPerturbedNormal, 0.) * viewMatrix).xyz));${kind === 'lit' ? ' shut = mix(1., shut, .68);' : ''} baked *= mix(vec3(shut), vec3(1.), diffuseColor.rgb * (1. - shut) * .7); irradiance += baked;
        if (uSunOn > .5) {
          vec3 Nf = normalize((vec4(nonPerturbedNormal, 0.) * viewMatrix).xyz); float fl = dot(Nf, uSunD);
          if (fl > 0.) { float sh = sunIn(vWP, Nf, .004); if (sh > 0.) { IncidentLight sun; sun.color = uSunC * uSunK * PI * sh * smoothstep(0., .06, fl); sun.direction = normalize((viewMatrix * vec4(uSunD, 0.)).xyz); sun.visible = true; RE_Direct(sun, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight); } }
          ${curtain ? 'else irradiance += uSunC * uSunK * PI * uThin * -fl * sunIn(vWP, Nf, .12);' : ''}
        }
        float occ = clamp(dot(baked, vec3(.3,.5,.2)) * .9, .12, 1.);
        vec3 mirrored = getIBLRadiance(geometryViewDir, geometryNormal, material.roughness) * mix(occ, 1., ${ray ? '.62' : '.35'}) * (.35 + .65 * shut);
        ${ray ? `if (material.roughness < .7) { vec3 Vw = normalize(vWP - cameraPosition), Nf = normalize((vec4(nonPerturbedNormal, 0.) * viewMatrix).xyz), Nw = normalize((vec4(geometryNormal, 0.) * viewMatrix).xyz); vec3 Rw = reflect(Vw, normalize(mix(Nf, Nw, ${brushed ? '.25' : '.6'})));${brushed ? ` float k = fract(ign(floor(gl_FragCoord.yx) + 23.) + uTurn * .61803399) * 2. - 1.; Rw = normalize(Rw + vec3(Nf.z, 0., -Nf.x) * k * abs(k) * .34); /* the brush lines spread what they mirror sideways */ if (dot(Rw, Nf) > .01) { vec4 s = screenRay(vWP + Nf * .012, Rw, material.roughness, .07, 0.); mirrored = mix(mirrored, s.rgb, s.a); } }` : ` if (dot(Rw, Nf) > .01) { vec4 s = screenRay(vWP + Nf * .012, Rw, material.roughness, .07, step(.9, Nf.y)); mirrored = mix(mirrored, s.rgb, s.a); } }`}` : ''}
        ${m.metalness > 0.5 ? 'mirrored = mix(vec3(dot(mirrored, vec3(.35, .45, .2))) * vec3(1.03, 1., .95), mirrored, .45);' : ''}
        radiance += mirrored;`)
  }
  m.customProgramCacheKey = () => ['home', kind, cloth, hide, curtain, ceil, wall, !!grain, ray, brushed, rug, plush, bends && wood, name === 'mirror', m.side, m.metalness > 0.5, /^f_/.test(name)].join()
  return m
}
// use: fetches a picture by its name
function surface(name, kind, room, use) {
  const i = matInfo[name] ?? { color: [0.5, 0.45, 0.4], rough: 0.7, metal: 0 }
  const m = new THREE.MeshStandardMaterial({ roughness: i.rough, metalness: i.metal, side: i.two || i.cut || CLOTH.test(name) || HIDE.test(name) ? THREE.DoubleSide : THREE.FrontSide, envMap: room.env ?? blankEnv, envMapIntensity: i.metal > 0.5 ? 1.15 : 1 })
  m.color.setRGB(...(i.map ? (i.tint ?? [1, 1, 1]) : i.color))
  if (i.map) m.map = use(i.map, true, i.own); if (i.nmap) { m.normalMap = use(i.nmap, false, i.own); m.normalScale.set(1, -1) }
  if (i.rep) for (const t of [m.map, m.normalMap]) t.repeat.set(i.rep, i.rep) // a finer picture than the one the walls were laid out for
  if (i.orm) { m.roughnessMap = m.metalnessMap = use(i.orm, false, i.own) }
  if (i.cut) { m.alphaTest = 0.45 }
  if (CLOTH.test(name)) { m.envMapIntensity = 0.5; m.normalScale.multiplyScalar(1.7) } if (HIDE.test(name)) m.normalScale.multiplyScalar(1.35); if (/^c_plaster/.test(name)) m.normalScale.multiplyScalar(1.5)
  if (/^wall_(venetian|sweep|linen|lime)/.test(name)) m.normalScale.multiplyScalar(1.3)
  dress(m, kind, room.box, room[kind === 'vtx' ? 'vr' : 'lr'], room.sun, room.sk, name, GRAIN.test(name) && { tex: use('grain_n', false, i.own), k: i.s / 0.55, bite: BITE[name] ?? 0.5 }); room.mats.push(m); return m
}
const emitters = new Map()
function glow(name) {
  if (emitters.has(name)) return emitters.get(name)
  let m; const i = matInfo[name]
  if (name === 'glow_screen') m = new THREE.MeshBasicMaterial({ color: 0xffffff })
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
    uniforms: { uEnv: { value: room.env ?? blankEnv }, uB0: { value: room.box.min }, uB1: { value: room.box.max }, uProbe: { value: room.box.probe }, uTurn: SCREEN.uTurn },
    vertexShader: 'varying vec3 vWP, vN; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vWP = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `varying vec3 vWP, vN; uniform samplerCube uEnv; uniform float uTurn; ${BOX}${SKY}${NOISE}
      float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
      // the picture of the room has few points: every frame looks a little to the side of the last one, and on average the edges of a lamp in it turn smooth
      vec3 room(vec3 r, float lod, float calm){ vec3 q = roomRay(r, vWP); vec2 h = floor(gl_FragCoord.xy); q += (fract(vec3(ign(h), ign(h + 17.), ign(h.yx + 5.)) + uTurn * vec3(.54970048, .81917251, .67104361)) - .5) * .021 * exp2(lod); vec3 e = textureLod(uEnv, q, lod).rgb; return e / (1. + calm * max(e.r, max(e.g, e.b))); }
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

// where the picture that a room mirrors is taken from: as near to its middle as there is free space all round. From right below a lamp, the lamp would lie bent across the windows
function freeSpot({ box, group }, floor, frame) {
  const c = box.probe, near = [], w = Math.min(2.4, (box.max.x - box.min.x) * 0.3), d = Math.min(2.4, (box.max.z - box.min.z) * 0.3)
  for (const m of [...group.children, ...frame.children]) {
    const a = m.geometry.attributes.position.array, f = m.geometry.index.array, n = m.userData.full ?? f.length, k = m.scale.x / 32767 / 3, { x, y, z } = m.position, hop = 3 * Math.ceil(n / 9000) // of finely made things a few thousand triangles are enough
    for (let i = 0; i < n; i += hop) { const p = f[i] * 4, q = f[i + 1] * 4, r = f[i + 2] * 4, h = y + (a[p + 1] + a[q + 1] + a[r + 1]) * k; if (h < 0.95 || h > 3.2) continue; const u = x + (a[p] + a[q] + a[r]) * k - c.x, v = z + (a[p + 2] + a[q + 2] + a[r + 2]) * k - c.z; if (Math.abs(u) < w + 1.4 && Math.abs(v) < d + 1.4) near.push(u, h + floor - c.y, v) }
  }
  let best = [-9]
  for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) { const u = (i / 6) * w, v = (j / 6) * d; let e = 1.96; for (let n = 0; n < near.length; n += 3) { const s = (near[n] - u) ** 2 + near[n + 1] ** 2 + (near[n + 2] - v) ** 2; if (s < e) e = s } const s = Math.sqrt(e) - 0.12 * Math.hypot(u, v); if (s > best[0]) best = [s, u, v] }
  c.x += best[1]; c.z += best[2]
}

// Draws only how far away things are, a hair further than they really are, so that afterwards the real surface always finds its place. Whatever lies behind is then skipped at once
export const SOLID = 2, solid = new THREE.ShaderMaterial({ colorWrite: false, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 2, vertexShader: 'invariant gl_Position; void main(){ vec4 mvPosition = vec4(position, 1.); mvPosition = modelViewMatrix * mvPosition; gl_Position = projectionMatrix * mvPosition; }', fragmentShader: 'void main(){ gl_FragColor = vec4(1.); }' })
let samples = null // glass and fire of the rehearsal are never thrown away: with the last piece of a kind three.js would forget its shader, and build it again for the next home
const NOTHING = new THREE.Scene() // stands in for the scene where only its lights would count: there are none
// The homes are made of forty kinds of surface, and nearly every home has nearly all of them. Here is one material for each kind
const KINDS_OF = {
  lit: 'art_08 blacksteel c_plaster f_walnut w_walnut wall_venetian s_black_slab soil s_black wall_slat_walnut deck lacquer_white',
  vtx: 'art_02 blacksteel boucle curtain_linen_sand drink_whisky lacquer_white leaf leather_dark ph_chess_set_board ph_modern_arm_chair_01_legs rug_01 w_walnut lift_brass mirror concrete s_travertine s_black velvet_ochre',
  glass: 'pane ware water shower guard reeded', emit: 'glow_bulb glow_linen glow_shade',
}
// Uses the shader of each kind once, on a single triangle. The first time, the graphics driver stops the picture for up to a tenth of a second to translate it: better while the tower stands still than in the flight to the first home.
// The first step only asks for all the shaders, they are built in the background. After that every step uses one; it returns Infinity as long as the next one is not ready
export function* rehearse(cam) {
  const { programs } = renderer.info, before = programs.length, tri = new THREE.BufferGeometry(), face = new THREE.InterleavedBuffer(new Int8Array([0, 0, 127, 0, 0, 0, 127, 0, 0, 0, 127, 0]), 4), dot = () => { const t = new THREE.DataTexture(new Uint8Array([128, 128, 255, 255]), 1, 1); t.needsUpdate = true; return t }, light = dot(); light.channel = 1
  tri.setAttribute('position', new THREE.BufferAttribute(new Int16Array([0, 0, 0, 0, 9, 0, 0, 0, 0, 9, 0, 0]), 4, true)); tri.setAttribute('normal', new THREE.InterleavedBufferAttribute(face, 3, 0, true)); tri.setAttribute('aBent', new THREE.InterleavedBufferAttribute(face, 1, 3, true)); tri.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(6), 2)); tri.setAttribute('uv1', new THREE.BufferAttribute(new Uint16Array(6), 2, true)); tri.setAttribute('aL', new THREE.BufferAttribute(new Uint8Array(12), 4, true)); tri.setIndex(new THREE.BufferAttribute(new Uint16Array([0, 1, 2]), 1))
  const v = () => new THREE.Vector3(), one = { value: 1 }, room = { box: { min: v(), max: v(), probe: v() }, mats: [], lr: one, vr: one, sk: one, sun: { uSunMap: { value: null }, uSunM: { value: new THREE.Matrix4() } }, env: null }
  const things = [...fires(new Int16Array([0, 0, 0, 0, 9, 9, 9, 0]), [0, 0, 0], 1, { uT: time, uK: lampsOn, uDim: one }), new THREE.Mesh(tri, solid)]
  for (const kind in KINDS_OF) for (const name of KINDS_OF[kind].split(' ')) { const m = kind === 'emit' ? glow(name) : kind === 'glass' ? glassMaterial(room, name) : surface(name, kind, room, dot); if (kind === 'lit') m.lightMap = light; things.push(new THREE.Mesh(tri, m)) }
  samples = things.map((m) => m.material); for (const m of things) { m.frustumCulled = false; renderer.compile(m, cam, NOTHING) } for (const p of programs.slice(before)) keep(p); yield 0
  for (const m of things) { let p; while ((p = renderer.properties.get(m.material).currentProgram) && !p.isReady()) yield Infinity; if (renderer.info.programs !== programs) return /* the graphics chip was reset */; renderer.render(m, cam); yield 1 }
  for (const { material: m } of things) if (m.isMeshStandardMaterial) m.dispose(); tri.dispose()
}
const keep = (p) => { if (!p.kept) { p.kept = true; p.usedTimes++ } } // the homes are drawn by the same shaders, so these stay. Throwing one away while the graphics driver still works on it stops the picture for seconds
// A small panorama from one point, for whatever mirrors there: six views, then the blurred copies for rougher surfaces. In one go this holds the picture up for 25 to 40 ms, so it comes in steps
let eyes = null
export function* panorama(scene, at) {
  if (!eyes) { eyes = new THREE.CubeCamera(0.08, 9000, new THREE.WebGLCubeRenderTarget(256, { type: THREE.HalfFloatType, colorSpace: THREE.LinearSRGBColorSpace })); eyes.coordinateSystem = renderer.coordinateSystem; eyes.updateCoordinateSystem() }
  const from = at.clone(); for (let i = 0; i < 6; i++) { eyes.position.copy(from); eyes.updateMatrixWorld(); renderer.setRenderTarget(eyes.renderTarget, i); renderer.clear(); renderer.render(scene, eyes.children[i]); yield 4 } return pmrem.fromCubemap(eyes.renderTarget.texture)
}
export class Home {
  constructor(ph) { this.ph = ph; this.id = ph.id; this.group = new THREE.Group(); this.group.position.y = ph.z; this.rooms = {}; this.texNames = []; this.state = 'idle'; this.probes = []; this.lights = {}; this.time = null; this.soft = []; this.levels = []; this.sun = { uSunMap: { value: null }, uSunM: { value: new THREE.Matrix4() } } }
  load(onProgress, onBuilt) { return (this.promise ??= this._load(onProgress, onBuilt)) }
  async _load(onProgress, onBuilt) {
    this.state = 'loading'; const { ph } = this, wait = [], hour = DAY.now
    const [shell, rooms] = await Promise.all([packed(`homes/${ph.id}.shell.mesh`), packed(`homes/${ph.id}.rooms.mesh`, (k) => onProgress?.(0.4 * k)), this.fetchLight(hour)])
    if (this.dead) return
    this.range = shell.head.range; this.fill = shell.head.fill ?? 1; this.grid = { ...rooms.head.grid, data: new Uint8Array(rooms.buf, rooms.at + rooms.head.grid.o, rooms.head.grid.nx * rooms.head.grid.ny) }
    const spaces = [...ph.rooms.map((r) => ({ id: r.id, r: r.r })), ...ph.terraces.map((t) => ({ id: t.id, out: 1, r: t.parts.reduce((a, p) => [Math.min(a[0], p.r[0]), Math.min(a[1], p.r[1]), Math.max(a[2], p.r[2]), Math.max(a[3], p.r[3])], [1e9, 1e9, -1e9, -1e9]), first: t.parts[0].r }))]
    for (const s of spaces) {
      const [x0, y0, x1, y1] = s.r, f = s.first ?? s.r, box = s.out ? { min: new THREE.Vector3(1, 1, 1), max: new THREE.Vector3(0, 0, 0), probe: new THREE.Vector3((f[0] + f[2]) / 2, ph.z + 1.5, -(f[1] + f[3]) / 2) } : { min: new THREE.Vector3(x0, ph.z, -y1), max: new THREE.Vector3(x1, ph.z + ph.ceiling, -y0), probe: new THREE.Vector3((x0 + x1) / 2, ph.z + 1.6, -(y0 + y1) / 2) }
      const g = new THREE.Group(); this.group.add(g); this.rooms[s.id] = { id: s.id, box, mats: [], glass: [], lr: { value: 1 }, vr: { value: 1 }, sk: { value: 1 }, out: !!s.out, sun: this.sun, group: g, env: null }
    }
    this.group.add((this.frame = new THREE.Group())) // the round columns of the building: they stand between two rooms and show in both
    const use = (n, srgb, own) => { this.texNames.push(n + (srgb ? 's' : '')); return texture(n, srgb, own, wait) }, rest = breath(); for (const [src, b] of [['lit', shell], ['etc', rooms]]) for (const g of b.head.groups) {
      await rest(); if (this.dead) return
      const room = this.rooms[g.r], geo = new THREE.BufferGeometry(), o = b.at, B = b.buf; if (g.m === 'flame') { room.group.add(...fires(new Int16Array(B, o + g.p, g.n * 4), g.c, g.s, { uT: time, uK: lampsOn, uDim: { value: 1 } })); continue }
      const pos = new THREE.BufferAttribute(new Int16Array(B, o + g.p, g.n * 4), 4, true); geo.setAttribute('position', pos); const face = new THREE.InterleavedBuffer(new Int8Array(B, o + g.nm, g.n * 4), 4); geo.setAttribute('normal', new THREE.InterleavedBufferAttribute(face, 3, 0, true)); if (g.k === 'vtx') geo.setAttribute('aBent', new THREE.InterleavedBufferAttribute(face, 1, 3, true))
      const u = new Uint16Array(B, o + g.u, g.n * 2), uv = new Float32Array(g.n * 2); for (let i = 0; i < g.n; i++) { uv[i * 2] = g.uo[0] + (u[i * 2] / 65535) * g.uo[2]; uv[i * 2 + 1] = g.uo[1] + (u[i * 2 + 1] / 65535) * g.uo[3] } geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
      if (src === 'lit') geo.setAttribute('uv1', new THREE.BufferAttribute(new Uint16Array(B, o + g.x, g.n * 2), 2, true)); else if (g.k === 'vtx') { const a = new THREE.BufferAttribute(new Uint8Array(g.n * 4), 4, true); geo.setAttribute('aL', a); this.soft.push(a) }
      const last = g.l?.at(-1), count = last ? last[0] + last[1] : g.i
      geo.setIndex(new THREE.BufferAttribute(new (g.b === 4 ? Uint32Array : Uint16Array)(B, o + g.f, count), 1)); geo.setDrawRange(0, g.i); const h = g.h.map((x) => x / g.s); geo.boundingBox = new THREE.Box3(new THREE.Vector3(-h[0], -h[1], -h[2]), new THREE.Vector3(...h)); geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), Math.hypot(...h))
      let m
      if (g.k === 'emit') m = glow(g.m); else if (g.k === 'glass') { m = glassMaterial(room, g.m); room.glass.push(m) } else m = surface(g.m, g.k, room, use)
      if (g.k === 'lit') m.lightMap = this.lights[hour].tex
      const mesh = new THREE.Mesh(geo, m); mesh.position.set(...g.c); mesh.scale.setScalar(g.s); mesh.updateMatrix(); mesh.matrixAutoUpdate = false; mesh.renderOrder = g.k === 'glass' ? 3 : 0; mesh.name = g.m; if (g.k === 'glass') mesh.layers.set(1); else if (g.k !== 'emit' && !m.alphaTest && g.m !== 'mirror') mesh.layers.enable(SOLID); if (matInfo[g.m]?.cut && m.map) mesh.userData.cast = leaves(m.map, 0.45); (g.m === 'concrete' ? this.frame : room.group).add(mesh); if (g.m === 'mirror') { this.mirror = new Mirror(mesh, ph.z, renderer.getContext()); this.mirror.room = g.r }
      if (g.l) { mesh.userData.full = g.i; this.levels.push({ mesh, h: g.h, ranges: [[0, g.i, 0], ...g.l], level: 0 }) }
    }
    this.sight = new Sight(ph); this.apply(hour); onBuilt?.()
    let done = 0; await Promise.all(wait.map((p) => p.then(() => onProgress?.(0.4 + (0.6 * ++done) / wait.length)))); if (this.dead) return
    this.state = 'ready'; return this
  }
  // Hands everything new to the graphics chip in small steps while the flight goes on: builds the shaders, sends the pictures as they arrive, then draws everything once.
  // All at once, on the first frame inside, this stopped the picture for one to two seconds. After each step it says how many milliseconds of work the chip got; Infinity means that there is nothing to do but wait
  *prepare(cam) {
    const { programs } = renderer.info, lost = () => renderer.info.programs !== programs /* the graphics chip was reset, all of this is gone: once more from the beginning */, things = this.group.children.flatMap((g) => g.children), names = new Set(this.texNames), fresh = new Map(), send = (t) => { renderer.initTexture(t); return 0.5 + (t.image.width * t.image.height) / 2e5 }
    const picture = () => { for (const k of names) { const t = texCache.get(k); if (t?.here) { names.delete(k); return send(t.tex) } } return names.size ? Infinity : 0 }
    for (const m of things) { const n = programs.length; renderer.compile(m, cam, NOTHING); const p = programs.slice(n); if (p.length) fresh.set(m, p); yield 0 }
    // the first use of a shader makes the page wait for the chip, so they are all used together, once the last one is ready
    const all = [...fresh.values()].flat(); yield send(this.lights[this.time].tex); while (names.size) yield picture(); while (!lost() && all.some((p) => !p.isReady())) yield Infinity; if (lost()) return yield* this.prepare(cam); for (const p of all) { p.getUniforms(); p.getAttributes() } if (all.length) yield Infinity
    for (const m of things) { if (lost()) return yield* this.prepare(cam); m.frustumCulled = false; renderer.render(m, cam); m.frustumCulled = true; yield fresh.has(m) ? 6 : 0.3 }
  }
  // the light of one time of day: a picture for walls and floors, a colour per point for everything soft or small
  fetchLight(t) { return (this.lights[t] ??= (this.lights[t] = {}, Promise.all([packed(`homes/${this.id}.${t}.light`), bitmap(`homes/${this.id}.${t}.webp`)]).then(([soft, b]) => { if (this.dead) return b.close(); return (this.lights[t] = { tex: lightTexture(b, THREE.NoColorSpace), soft }) }, (e) => { delete this.lights[t]; throw e }))) }
  apply(t) {
    const l = this.lights[t]; if (!l?.tex) return false; this.time = t; this.turn = (this.turn ?? 0) + 1; for (const r of Object.values(this.rooms)) { const k = r.out ? 1 : t === 'morning' ? DAY.fill * this.fill : DAY.fill; r.lr.value = this.range[t] * k; r.vr.value = l.soft.head.range * k; r.sk.value = r.out ? 1 : k * DAY.sunIn }
    this.soft.forEach((a, i) => { a.array.set(new Uint8Array(l.soft.buf, l.soft.at + l.soft.head.at[i], a.array.length)); a.needsUpdate = true }); for (const r of Object.values(this.rooms)) for (const m of r.mats) if (m.lightMap) m.lightMap = l.tex
    this.probes = Object.keys(this.rooms); return true
  }
  // shows only the rooms in this list, or all of them. Terraces and columns always stay
  show(list) { for (const r of Object.values(this.rooms)) r.group.visible = !list || r.out || list.has(r.id) }
  // the rooms that can be seen from x, y, z when looking there. tx, ty: how far the picture reaches to the side and up, one metre ahead
  look({ x, y, z, yaw, pitch }, tx, ty) { const { ph } = this, up = Math.cos(pitch) - ty * Math.abs(Math.sin(pitch)), P = ph.plate, over = x > P[0] && x < P[2] && y > P[1] && y < P[3] && (z < ph.z - 0.1 || z > ph.z + ph.ceiling); if (over) this.sight.open = null; this.show(over ? null : this.sight.from(x, y, yaw, up > 0.05 ? Math.atan(tx / up) + 0.03 : 9)) }
  // Leave a little room before stepping down in detail so a small movement won't keep changing the shape.
  detail(eye, angle) {
    const p = this.group.position, x = eye && eye.x - p.x, y = eye && eye.y - p.y, z = eye && eye.z - p.z
    for (let i = 0; i < this.levels.length; i++) {
      const item = this.levels[i], { mesh, h, ranges, level } = item
      let next = 0
      if (eye) {
        const c = mesh.position, dx = Math.max(0, Math.abs(x - c.x) - h[0]), dy = Math.max(0, Math.abs(y - c.y) - h[1]), dz = Math.max(0, Math.abs(z - c.z) - h[2]), limit = (dx * dx + dy * dy + dz * dz) * angle * angle
        for (let j = ranges.length - 1; j > 0; j--) { const e = ranges[j][2]; if (j > level ? e * e < limit * 0.85 * 0.85 : e * e <= limit) { next = j; break } }
      }
      if (next !== level) { mesh.geometry.setDrawRange(ranges[next][0], ranges[next][1]); item.level = next }
    }
  }
  // what the sun sees of this home
  shadow(renderer, scene) { this.detail(); this.shaded = true; this.show(null); const { ph } = this, all = [ph.plate, ...ph.terraces.flatMap((t) => t.parts.map((p) => p.r))], [x0, y0, x1, y1] = all.reduce((a, r) => [Math.min(a[0], r[0]), Math.min(a[1], r[1]), Math.max(a[2], r[2]), Math.max(a[3], r[3])]); const v = this.group.visible; this.group.visible = true; const m = (this.sunMap ??= new SunMap(2048, 2048)).take(renderer, scene, corners(x0 - 0.2, y0 - 0.2, ph.z - 0.1, x1 + 0.2, y1 + 0.2, ph.z + ph.ceiling + 0.2), 90); this.group.visible = v; this.sun.uSunMap.value = m.map; this.sun.uSunM.value.copy(m.matrix) }
  // reflections: one small panorama per room, taken from inside the finished room, step by step
  *capture(scene, id) {
    const r = this.rooms[id], { turn } = this; if (!r || !this.probes.includes(id)) return
    if (!r.out && !r.placed) { freeSpot(r, this.ph.z, this.frame); r.placed = true; yield 8 }
    const shots = panorama(scene, r.box.probe); let s; do { this.show(null); const v = this.group.visible; this.group.visible = true; this.detail(r.box.probe, 0.006); s = shots.next(); this.group.visible = v; if (!s.done) yield s.value; if (this.dead || this.turn !== turn) return /* meanwhile the light has changed */ } while (!s.done)
    r.target?.dispose(); r.target = s.value; r.env = r.target.texture; for (const m of r.mats) m.envMap = r.env; for (const m of r.glass) m.uniforms.uEnv.value = r.env; this.probes.splice(this.probes.indexOf(id), 1)
  }
  dispose() {
    for (const p of renderer.info.programs) keep(p)
    this.dead = true; this.group.removeFromParent(); this.group.traverse((o) => o.geometry?.dispose()); for (const r of Object.values(this.rooms)) { r.mats.forEach((m) => m.dispose()); r.glass.forEach((m) => m.dispose()); r.target?.dispose() }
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
  if (fire) group.add(...fires(new Int16Array(s.buf, s.at + fire.p, fire.n * 4), fire.c, fire.s, { uT: time, uK: lampsOn, uDim: lift }))
  const apply = (t) => { if (!lights[t]?.isTexture) return; uL.value = lights[t]; uR.value = s.head.farRange[t]; if (f) { paint.array.set(new Uint8Array(s.buf, s.at + f['l_' + t], f.n * 4)); paint.needsUpdate = true; uF.value = f.range[t] } }; apply(DAY.now)
  return { group, lift, fetch: small, apply }
}
