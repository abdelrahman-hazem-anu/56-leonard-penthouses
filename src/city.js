// Lower Manhattan from the city's own building records: 21,198 buildings, the shoreline, the streets and moving traffic.
import * as THREE from 'three'
import { SKY, NOISE, SkyMaterial, DAY } from './sky.js'
import { SCREEN, SSR } from './screen.js'
import { packed } from './load.js'

export const HAZE = /* glsl */ `
vec3 haze(vec3 c, vec3 p){ vec3 v = p - cameraPosition; float d = length(v); vec3 r = v / d; float f = 1. - exp(-pow(d / (uClear * (9200. + max(cameraPosition.y - 200., 0.) * 12.)), 1.3)); return f < .004 ? c : mix(c, skyL(normalize(vec3(r.x, .012 + max(r.y, 0.), r.z)), 3.5), f); }
#ifndef SUNP
#define SUNP vP
#endif
uniform sampler2DShadow uSunNear, uSunFar; uniform mat4 uSunNearM, uSunFarM;
// how much of the sun reaches a point: a sharp map around the tower and the corner below, a wide one for the city
float sunShade(vec3 P, vec3 n){
  float s = 1.; vec3 q = (uSunNearM * vec4(P + n * .10 + uSunD * .12, 1.)).xyz; vec2 e = min(q.xy, 1. - q.xy);
  if (min(e.x, e.y) > .002 && q.z < 1.) { vec2 t = 1.1 / vec2(textureSize(uSunNear, 0)); s = (texture(uSunNear, q + vec3(t.x, t.y * .4, 0.)) + texture(uSunNear, q + vec3(-t.x * .4, t.y, 0.)) + texture(uSunNear, q - vec3(t.x, t.y * .4, 0.)) + texture(uSunNear, q - vec3(-t.x * .4, t.y, 0.))) * .25; }
  else { q = (uSunFarM * vec4(P + n * 1.1 + uSunD * 1.2, 1.)).xyz; e = min(q.xy, 1. - q.xy); float k = smoothstep(0., .05, min(e.x, e.y)); if (k > 0.) { vec2 t = .8 / vec2(textureSize(uSunFar, 0)); s = mix(1., (texture(uSunFar, q + vec3(t.x, t.y, 0.)) + texture(uSunFar, q - vec3(t.x, t.y, 0.))) * .5, k); } }
  return s; }
// daylight on a surface that looks towards n (the name is from the first version, when it was always evening)
vec3 dusk(vec3 n){ float w = clamp(-(n.x * .95 - n.z * .31), 0., 1.); vec3 c = mix(uAmb0, uAmb1, n.y * .5 + .5) + uWest * w * w; if (uSunOn > .5) { float l = dot(n, uSunD); if (l > 0.) c += uSunC * l * sunShade(SUNP, n); } return c; }`

const facade = /* glsl */ `
varying vec3 vP; varying vec2 vB; flat varying float vStyle; flat varying float vSeed;
uniform sampler2D uFronts, uShops;
${SKY}${NOISE}${HAZE}
// window inside each photographed bay (left, bottom, right, top) and the average wall colour, per kind of building
const vec4 WIN[6] = vec4[6](vec4(.255,.11,.73,.866), vec4(.13,.108,.885,.86), vec4(.015,.2,.935,.8), vec4(.035,.105,.985,.905), vec4(.125,.195,.84,.86), vec4(.2,.155,.81,.845));
const vec3 AVG[6] = vec3[6](vec3(.053,.029,.036), vec3(.207,.218,.248), vec3(.107,.142,.198), vec3(.038,.08,.173), vec3(.151,.134,.137), vec3(.162,.172,.239));
float band(float x, float a, float b, float w){ return smoothstep(a - w, a + w, x) * (1. - smoothstep(b - w, b + w, x)); }
float pick(float a, float b){ return fract(sin(a * 12.9898 + b * 78.233) * 43758.5453); } // for whole floors: h21 repeats every few numbers, which drew stripes
float seam(float f, float k, float w){ float a = max(k * .5, w); return (1. - smoothstep(a - w * .5, a + w * .5, min(f, 1. - f))) * k * .5 / a; } // a thin line that gets fainter, not wider, far away
void main(){
  vec3 n = normalize(cross(dFdx(vP), dFdy(vP))); if (dot(n, cameraPosition - vP) < 0.) n = -n;
  float s = vSeed, y = vP.y; int st = int(vStyle + .5); vec3 am = dusk(n), V = normalize(vP - cameraPosition), R = reflect(V, n), c; float up = abs(n.y), r1 = h21(vec2(s, 3.)), r2 = h21(vec2(s, 5.)), glow = exp(-max(y, 0.) / 9.) * .85; vec3 warm = vec3(1.,.56,.24) * glow * .30 * uLamp;
  if (up > .6 || (st >= 6 && st < 10)) { // roofs, tanks and plain walls
    float g = vn(vP.xz * .35) * .5 + vn(vP.xz * 2.1) * .3; vec3 a = st == 7 || up > .6 ? mix(vec3(.085,.09,.10), vec3(.20,.195,.19), h21(vec2(s, 2.))) * (.65 + .7 * g) : st == 8 ? vec3(.20,.13,.085) * (.75 + .5 * step(.5, fract(atan(vP.z, vP.x) * 40.))) : st == 9 ? vec3(.12,.12,.125) : mix(vec3(.30,.29,.28), vec3(.16,.13,.12), step(.6, r1)); if (st < 7 && up < .6) a *= .8 + .3 * vn(vec2(vP.x + vP.z, y) * 1.3); c = a * (am + warm * (1. - up * .8));
  } else if (st == 10) { // One World Trade Center: one skin of glass from the ground to the roof. Every tall triangle is a mirror that leans its own way
    vec3 T = normalize(vec3(n.z, 0., -n.x)); vec2 q = vec2(dot(vP, T) / 1.525, (y - 57.) / 4.06), id = floor(q), f = fract(q), w = max(abs(dFdx(q)), abs(dFdy(q))) + 1e-4; float calm = 1. - smoothstep(.25, .9, max(w.x, w.y));
    vec3 tn = normalize(n + (vec3(h21(id + .1), h21(id + .3), h21(id + .7)) - .5) * .012 * calm), Rp = reflect(V, tn); float F = .30 + .70 * pow(1. - clamp(dot(-V, tn), 0., 1.), 3.2);
    vec3 town = uTown * (.55 + .9 * vn(vec2(atan(Rp.x, Rp.z) * 60., Rp.y * 90.))) + vec3(1.,.62,.32) * .02 * uWin * vn(vec2(atan(Rp.x, Rp.z) * 210., Rp.y * 260.)), mir = mix(town, skyL(vec3(Rp.x, max(Rp.y, .004), Rp.z), 1.), smoothstep(-.02, .035, Rp.y + .03 * (vn(vec2(atan(Rp.x, Rp.z) * 30., s)) - .5))) + glint(Rp, 700.);
    // lit offices are stretches of a floor with dark ones between them. Each measure (stretch, pane, height of a window) turns into its average only when it gets too small to see
    float part = floor(q.x / 7. + pick(id.y, 3.) * 7.), many = (.05 + .62 * pow(pick(id.y, 11.), 1.7)) * (.45 + 1.1 * vn(vec2(part * .31 + 4., id.y * .13))) * uLit * uLit, on = mix(many, step(pick(part, id.y), many), 1. - smoothstep(.25, .9, w.x / 7.)), each = mix(.69, step(.16, h21(id * 1.3 + 2.)) * (.45 + .75 * h21(id + 5.)), 1. - smoothstep(.25, .9, w.x)), tall = mix(.67, .10 + 1.5 * band(f.y, .52, .90, .05 + .5 * w.y), 1. - smoothstep(.35, .95, w.y)), some = on * each * tall * (1. - band(y, 372., 386., .5));
    c = (vec3(.020,.030,.040) * (am * 3.4 + .06) + uRoom * vec3(.16,.19,.22)) * (1. - F) + mir * F * vec3(.90,.96,1.) + mix(vec3(1.,.74,.47), vec3(.80,.86,.92), pick(id.y, 7.)) * some * .34 * uWin * (1. - F * .5);
    c *= (1. - .42 * seam(f.x, .07, w.x)) * (1. - .55 * seam(f.y, .10, w.y)) * (1. - .30 * band(y, 372., 386., .5)); c += vec3(.62,.74,1.) * .10 * uLamp * uWin * smoothstep(405., 416., y); c *= .62 + .38 * smoothstep(0., 40., y);
  } else {
    int L = st == 0 ? (r1 < .62 ? 0 : 4) : st == 1 ? (r1 < .7 ? 1 : 0) : st == 4 ? (r1 < .6 ? 4 : 2) : st == 5 ? 5 : st; float floorH = L == 3 ? 4. : L == 2 ? 3.9 : L == 5 ? 3.9 : L == 1 ? 4.2 : 3.45;
    float top = max(vB.y - 5., 3.), nf = max(1., floor(top / floorH + .5)); vec2 q = vec2(vB.x, (y - 5.) / top * nf), id = floor(q), f = fract(q), dx = dFdx(q), dy = dFdy(q), w = max(abs(dx), abs(dy)); float px = max(length(dx), length(dy)), far = smoothstep(.35, 1.1, px);
    bool office = L == 2 || (L == 3 && r2 < .6); float r = h21(id + s * vec2(17.3, 5.1)), lit = (office ? .40 : L == 3 ? .34 : .40) * uLit, zone = h21(vec2(floor(q.x / 5. + r2 * 5.), id.y) + s * 5.); float want = office ? step(zone, lit) * step(.12, r) : step(r, lit);
    // take one of the twelve photographed bays: a lit one or a dark one
    float row = floor(h21(id * 1.9 + s * 3.) * 3.), k = floor(h21(id * 2.7 + s) * 2.), col = 2. * k + mod(row + 1. - want + (L == 0 ? 1. : 0.), 2.), cell = float(L) * 12. + row * 4. + col; float h = min(.5, .5 * exp2(max(0., log2(px * 256.))) / 256.);
    float flip = step(.5, h21(id + 7.)) * (L == 2 ? 0. : 1.); vec2 g = vec2(mix(f.x, 1. - f.x, flip), 1. - f.y), uv = (vec2(mod(cell, 8.), floor(cell / 8.)) + clamp(g, h, 1. - h)) / vec2(8., 9.); vec4 t = textureGrad(uFronts, uv, dx / vec2(8., 9.), dy / vec2(8., 9.)); float e = clamp((t.a - .2) * 1.25, 0., 1.) * want;
    vec4 W = WIN[L]; float inW = band(1. - g.y, W.y, W.w, w.y * .5 + .003) * band(g.x, W.x, W.z, w.x * .5 + .003);
    vec3 tint = L == 0 ? mix(vec3(3.4,3.3,2.6), vec3(4.4,5.6,4.8), r2 * r2) : L == 1 ? mix(vec3(1.55,1.45,1.22), vec3(1.05,.92,.75), r2) : L == 3 ? mix(vec3(1.2,1.,.75), vec3(2.2,1.5,.85), r2) : L == 4 ? mix(vec3(1.9,1.75,1.5), vec3(1.25,.9,.75), step(.5, r2)) : L == 2 ? mix(vec3(1.9,1.5,1.1), vec3(1.2,1.,.75), r2) : vec3(1.7,1.55,1.05);
    float br = .45 + 1.1 * h21(id * 1.7 + s); vec3 warmth = mix(vec3(1.05,.92,.85), vec3(1.,1.02,1.12), h21(id + s * 11.));
    // every pane sits a little differently, so reflections break from window to window
    vec3 tn = normalize(n + (vec3(h21(id + .1), h21(id + .3), h21(id + .7)) - .5) * (L == 3 ? .035 : .05)), Rp = reflect(V, tn); Rp.y = abs(Rp.y); float cosv = clamp(dot(-V, tn), 0., 1.), F = (L == 3 ? .20 : .07) + .80 * pow(1. - cosv, 4.5), az = atan(Rp.x, Rp.z), line = .04 + .20 * vn(vec2(az * 14., s * 40.)) + .10 * step(.6, h21(vec2(floor(az * 30.), s))); vec3 mir = mix(uTown + vec3(1.,.6,.3) * .03 * uWin * step(.93, h21(floor(vec2(az * 260., Rp.y * 160.)))), skyL(Rp, 1.5), smoothstep(line - .012, line + .012, Rp.y)) + glint(Rp, 900.);
    vec3 light = am * 1.15 + warm, wall = t.rgb * tint * light, glassc = t.rgb * (1. - e) * .55 + mir * F * (1. - e * .65) + t.rgb * e * warmth * br * (office ? 1.9 : 2.5) * uWin + uRoom * .22;
    c = mix(wall, glassc, inW);
    if (far > 0.) { // too small to see single windows: the same amounts, mixed
      float area = (W.z - W.x) * (W.w - W.y), some = office ? .16 + .34 * pick(id.y, s * 7.) : .30 + .3 * vn(q * vec2(.15, .35) + s * 9.); some = mix(some, lit * (.7 + .6 * vn(q * vec2(.04, .1) + s * 9.)), smoothstep(1.2, 3., px)); if (uSpark > 0.) { float lg = log2(max(px * 1.7, 1.)), e0 = exp2(floor(lg)); some *= mix(1., .16 + 2.3 * mix(step(.70, h21(floor(q / e0) + s * 31.)) * h21(floor(q / e0) + 4.), step(.70, h21(floor(q / e0 * .5) + s * 31.)) * h21(floor(q / e0 * .5) + 4.), fract(lg)) * (.5 + r2), uSpark); } vec3 a = AVG[L] * tint * light * (1. - area) + area * (mir * F + vec3(.004,.007,.013) + uRoom * .3 + some * (office ? vec3(.62,.47,.30) : vec3(.60,.33,.13)) * .75 * uWin); c = mix(c, a, far); }
    if (y < 5.) { // shops at the foot of the street
      float m = vB.x * (L == 0 ? 2.9 : L == 4 ? 3.6 : 4.3) / 7.6 + s * 3., si = floor(m), sh = h21(vec2(si, s * 5.)), ny = clamp(y / 4.75, 0., 1.); vec2 a = vec2(fract(m), 1. - ny), dX = vec2(dFdx(m), -dFdx(y) / 4.75), dY = vec2(dFdy(m), -dFdy(y) / 4.75); float ph = min(.5, .7 * max(length(dX) * 1024., length(dY) * 512.) / 512.), kind = floor(h21(vec2(si, s * 9.)) * 6.); vec4 q2 = textureGrad(uShops, (vec2(mod(kind, 2.), floor(kind / 2.)) + clamp(a, ph * .5 + .001, .999 - ph * .5)) / vec2(2., 3.), dX / vec2(2., 3.), dY / vec2(2., 3.));
      float se = clamp((q2.a - .2) * 1.25, 0., 1.), openS = step(.24, sh); float Fs = .04 + .7 * pow(1. - clamp(dot(-V, n), 0., 1.), 5.); vec3 shop = q2.rgb * (1. - se) * mix(vec3(2.6,2.3,1.9), vec3(4.4,2.6,1.6), step(.72, sh)) * (light + .03) + q2.rgb * se * mix(.05, 2.3, openS) * uShop + mir * Fs * .5; c = mix(shop, wall * 0. + AVG[L] * tint * light, step(4.75, y)); }
    c *= .62 + .38 * smoothstep(0., 24., y + glow * 14.);
  }
  gl_FragColor = vec4(haze(c, vP), 1.);
}`

// asphalt and stone after rain: grain from photographs, puddles, and what stands above mirrored in them
export const WET = /* glsl */ `
uniform sampler2D uAsph, uAsphN, uPav, uPavN; uniform samplerCube uEnv; uniform float uOn;
vec3 wet(vec3 al, sampler2D nm, vec2 uv, vec3 P, vec3 light, float damp, float d){
  float near = 1. - smoothstep(30., 90., d), pud = smoothstep(.50, .66, vn(P.xz * .23) * .62 + vn(P.xz * .9 + 7.) * .25 + vn(P.xz * 4.) * .1 + damp * .22 - (1. - uWet) * .16); vec3 V = normalize(P - cameraPosition); vec2 t = (texture2D(nm, uv).rg - .5) * 2.; vec3 N = normalize(vec3(t.x * mix(.55, .035, pud), 1., -t.y * mix(.55, .035, pud))); vec3 R = reflect(V, N); R.y = max(R.y, .012); float rough = mix(.42, .05, pud), F = (.028 + .972 * pow(1. - clamp(dot(-V, N), 0., 1.), 5.)) * mix(.62 * uWet, 1., pud);
  vec3 fall = mix(uTown + vec3(.025,.011,0.) * uLamp, skyL(R, 3.), smoothstep(.22, .55, R.y)); if (uOn > .5) fall = textureLod(uEnv, R, 1. + rough * 7.).rgb; vec3 mir = fall; if (near > 0.) { vec4 s = screenRay(P + vec3(0., .02, 0.), R, rough, .22); mir = mix(fall, s.rgb, s.a * near); }
  return al * mix(mix(1.15, .62, uWet), .34, pud) * light + mir * F; }`

export async function loadCity() {
  const { buf, head: meta } = await packed('data/city.bin')
  const group = new THREE.Group(), ticks = []
  // ---- buildings
  meta.layers.forEach((L, li) => {
    const g = new THREE.BufferGeometry(), S = meta.scales[li]
    g.setAttribute('position', new THREE.BufferAttribute(new Int16Array(buf, L.p, L.verts * 4), 4)); g.setAttribute('aU', new THREE.BufferAttribute(new Uint16Array(buf, L.u, L.verts * 2), 2)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(buf, L.i, L.index), 1))
    const mat = new SkyMaterial({ side: THREE.DoubleSide, uniforms: { uS: { value: S } }, vertexShader: `attribute vec2 aU; uniform float uS; varying vec3 vP; varying vec2 vB; flat varying float vStyle; flat varying float vSeed;
      void main(){ float w = position.w0 + 32768.; vStyle = floor(w / 256.); vSeed = mod(w, 256.) / 256.; vP = position.xyz0 * uS; vB = vec2(aU.x / 64., aU.y / 10.); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`.replace('position.w0', 'aPos.w').replace('position.xyz0', 'aPos.xyz'), fragmentShader: facade }, 'uFronts', 'uShops')
    const cast = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { uS: { value: S } }, vertexShader: 'attribute vec4 aPos; uniform float uS; void main(){ gl_Position = projectionMatrix * viewMatrix * vec4(aPos.xyz * uS, 1.); }', fragmentShader: 'void main(){ gl_FragColor = vec4(1.); }' }) // for the shadow map
    g.setAttribute('aPos', g.getAttribute('position')); g.deleteAttribute('position'); mat.vertexShader = 'attribute vec4 aPos;\n' + mat.vertexShader
    for (const [a, n, x0, y0, z0, x1, y1, z1] of L.groups) {
      const q = new THREE.BufferGeometry(); q.setAttribute('aPos', g.getAttribute('aPos')); q.setAttribute('aU', g.getAttribute('aU')); q.setIndex(g.index); q.setDrawRange(a, n); q.boundingBox = new THREE.Box3(new THREE.Vector3(x0, y0, z0), new THREE.Vector3(x1, y1, z1)); q.boundingSphere = q.boundingBox.getBoundingSphere(new THREE.Sphere())
      const m = new THREE.Mesh(q, mat); m.matrixAutoUpdate = false; m.userData.cast = cast; group.add(m)
    }
  })
  // ---- water
  const time = { value: 0 }; ticks.push((t) => (time.value = t))
  const water = new THREE.Mesh(new THREE.PlaneGeometry(60000, 60000).rotateX(-Math.PI / 2), new SkyMaterial({ depthWrite: false, uniforms: { uT: time }, vertexShader: `varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`, fragmentShader: `varying vec3 vP; uniform float uT; ${SKY}${NOISE}${HAZE}
    void main(){ vec3 V = vP - cameraPosition; float d = length(V); V /= d; vec2 p = vP.xz; float k = 1. / (1. + d * .0012), k0 = 1. / (1. + d * .0007); vec2 e = (vec2(vn(p * .045 + uT * .12), vn(p * .045 + 40. - uT * .1)) - .5) * .42 * k0 + (vec2(vn(p * .21 + uT * .3), vn(p * .21 + 9. - uT * .25)) - .5) * .35 * k; vec3 n = normalize(vec3(e.x * .32, 1., e.y * .32)), R = reflect(V, n); R.y = abs(R.y); float F = .03 + .97 * pow(1. - clamp(dot(-V, n), 0., 1.), 4.5);
      vec3 c = vec3(.012,.028,.045) * uDeep + (duskSky(normalize(vec3(R.x, R.y + .02, R.z))) + min(glint(R, 260.) + glint(R, 40.) * .02, vec3(12.))) * F * .92; gl_FragColor = vec4(haze(c, vP), 1.); }` }))
  water.name = "water"; water.frustumCulled = false; group.add(water)
  // ---- land
  const shapes = meta.land.map(({ ring }) => new THREE.Shape(ring.map(([x, y]) => new THREE.Vector2(x, y))))
  const land = new THREE.Mesh(new THREE.ShapeGeometry(shapes).rotateX(-Math.PI / 2), new SkyMaterial({ uniforms: SCREEN, side: THREE.DoubleSide, depthWrite: false, vertexShader: `varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`, fragmentShader: `varying vec3 vP; ${SKY}${NOISE}${HAZE}${SSR}${WET}
    void main(){ float g = vn(vP.xz * .05), h = vn(vP.xz * .006 + 4.); vec2 t = vP.xz; float d = length(vP - cameraPosition); vec3 al = mix(vec3(.12,.118,.115), vec3(.17,.165,.155), g), li = dusk(vec3(0,1,0)) + vec3(1.,.56,.24) * .13 * (.5 + h) * uLamp * uOpen, c = al * li; if (d < 160.) { vec2 u = t / 2.4; vec3 near = wet(texture2D(uPav, u).rgb * .62 * (.7 + .5 * g), uPavN, u, vP, li, 0., d); c = mix(near, c, smoothstep(70., 160., d)); } if (d > 1700.) { vec2 q = t / vec2(58., 84.), w = fwidth(t); float bl = h21(floor(q)), k = smoothstep(1700., 2600., d); vec2 e = abs(fract(q) - .5); float roof = step(max(e.x, e.y), .42) * (1. - smoothstep(20., 60., max(w.x, w.y))); vec2 g2 = t / 21.; float sp = h21(floor(g2) + 3.), pt = smoothstep(.34, .10, length(fract(g2) - .5)), fine = 1. - smoothstep(5., 22., max(w.x, w.y)); float on = step(.80, sp) * mix(.11, pt, fine) * (.4 + 1.4 * h21(floor(g2))); vec2 fq = fract(q), lot = vec2(floor(q.x) * 2. + step(.5, fq.x), floor(t.y / 8.5)); float hl = h21(lot + 11.), see = 1. - smoothstep(5., 16., max(w.x, w.y)), park = smoothstep(.62, .72, vn(t * .0021 + 5.)); vec3 house = mix(mix(vec3(.105,.103,.10), vec3(.27,.265,.255), hl * hl), vec3(.17,.10,.08), step(.84, h21(lot + 5.))), yard = mix(vec3(.060,.080,.040), vec3(.13,.12,.10), h21(lot + 2.)), road = mix(vec3(.105,.104,.105), vec3(.055,.075,.038), step(h21(floor(t / 6.5)), .42)); house = mix(house * smoothstep(.0, .012, abs(fq.x - .5) - .045) + yard * (1. - smoothstep(.0, .012, abs(fq.x - .5) - .045)), vec3(.150,.143,.132) * (.75 + .5 * bl), 1. - see); vec3 day = li * mix(mix(mix(vec3(.118,.116,.104), road, see), house, roof), vec3(.066,.080,.044) * (.7 + .6 * h21(floor(t / 9.))), park); c = mix(c, mix(day, c * mix(.75, .5 + .9 * bl, roof), min(uLamp, 1.)) + mix(vec3(1.,.55,.22), vec3(.9,.85,.8), step(.93, sp)) * on * .95 * uLamp, k); } gl_FragColor = vec4(haze(c, vP), 1.); }` }, 'uPav', 'uPavN', 'uAsph', 'uAsphN', 'uEnv', 'uOn'))
  land.name = "land"; land.frustumCulled = false; group.add(land)
  // ---- streets
  const P = [], D = [], I = []; let v = 0; const lanes = []
  for (const [w, dir, ...c] of meta.roads) {
    let L = 0
    for (let i = 0; i + 3 < c.length; i += 2) {
      const [x0, y0, x1, y1] = c.slice(i, i + 4), dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy); if (l < 0.5) continue
      const nx = (-dy / l) * (w / 2), ny = (dx / l) * (w / 2), ex = (dx / l) * w * 0.25, ey = (dy / l) * w * 0.25
      P.push(x0 - ex + nx, 0.05, -(y0 - ey + ny), x0 - ex - nx, 0.05, -(y0 - ey - ny), x1 + ex + nx, 0.05, -(y1 + ey + ny), x1 + ex - nx, 0.05, -(y1 + ey - ny)); D.push(L, 1, w, dir, L, -1, w, dir, L + l, 1, w, dir, L + l, -1, w, dir); I.push(v, v + 1, v + 2, v + 2, v + 1, v + 3); v += 4; L += l
      const near = Math.hypot((x0 + x1) / 2, (y0 + y1) / 2) < 5200; if (near && l > 14) lanes.push([x0, y0, x1, y1, l, w, dir])
    }
  }
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); rg.setAttribute('aR', new THREE.Float32BufferAttribute(D, 4)); rg.setIndex(I)
  const roads = new THREE.Mesh(rg, new SkyMaterial({ uniforms: SCREEN, side: THREE.DoubleSide, depthWrite: false, vertexShader: `attribute vec4 aR; varying vec3 vP; varying vec4 vR; void main(){ vP = position; vR = aR; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`, fragmentShader: `varying vec3 vP; varying vec4 vR; ${SKY}${NOISE}${HAZE}${SSR}${WET}
    void main(){ float d = length(vP - cameraPosition), far = smoothstep(250., 900., d); float a = abs(vR.y), across = vR.y * vR.z * .5; float g = vn(vP.xz * .9) * .4 + vn(vP.xz * .12) * .6; float lx = (fract(vR.x / 28.) - .5) * 28.; float pool = exp(-(lx * lx) / 90.) * (.45 + .75 * a); pool = mix(pool, .5, far);
      vec3 al = vec3(.075,.076,.080) * (.75 + .5 * g); vec2 ru = vP.xz / 2.6; if (d < 200.) { vec3 tx = mix(texture2D(uAsph, ru).rgb, texture2D(uAsph, ru.yx * .37 + .3).rgb, .4) * .24 * (.7 + .6 * g); float patchy = smoothstep(.02, 0., abs(vn(floor(vP.xz * .11) + 3.) - .5) - .12); al = mix(tx * mix(1., .72, patchy), al, smoothstep(80., 200., d)); } float fw = fwidth(across) + .01, dash = step(.45, fract(vR.x / 9.)); float line = (1. - smoothstep(.07, .07 + fw, abs(abs(across) - (vR.w > 1.5 ? .12 : 99.)))) + dash * (1. - smoothstep(.06, .06 + fw, abs(abs(across) - vR.z * .22))); al = mix(al, vR.w > 1.5 && abs(across) < .4 ? vec3(.5,.36,.06) : vec3(.42), clamp(line, 0., 1.) * (1. - far) * .8 * smoothstep(.25, .6, vn(vP.xz * 5.) * .6 + vn(vP.xz * 1.3) * .5)); float edge = vR.z * .5 - abs(across); al = mix(al, vec3(.20,.195,.185), (1. - smoothstep(.16, .20, edge)) * (1. - far)); al *= 1. - .55 * smoothstep(.6, .2, edge) * step(.18, edge) * (1. - far);
      vec3 V = normalize(vP - cameraPosition); float F = pow(1. - clamp(-V.y, 0., 1.), 5.); vec3 li = dusk(vec3(0,1,0)) + vec3(1.,.60,.29) * mix(.85, .42, smoothstep(120., 500., d)) * pool * uLamp, c = al * li + vec3(1.,.44,.13) * far * .055 * uLamp * clamp(vR.z / 12., .6, 1.6) * (.55 + .9 * vn(vP.xz * .03)) + skyL(normalize(vec3(V.x, .12, V.z)), 5.) * F * .22 * (.6 + .6 * g); if (d < 160.) c = mix(wet(al, uAsphN, ru, vP, li, smoothstep(1.6, .3, edge), d), c, smoothstep(80., 160., d));
      gl_FragColor = vec4(haze(c, vP), 1.); }` }, 'uAsph', 'uAsphN', 'uPav', 'uPavN', 'uEnv', 'uOn'))
  roads.name = "roads"; roads.frustumCulled = false; group.add(roads)
  // ---- traffic: every light is one point that drives its own block
  const total = lanes.reduce((a, l) => a + l[4], 0), N = 9000, A = new Float32Array(N * 4), B = new Float32Array(N * 4); let q = 0
  const rnd = ((s) => () => (s = (s * 16807) % 2147483647) / 2147483647)(4242)
  for (const [x0, y0, x1, y1, l, w, dir] of lanes) {
    const n = Math.floor((l / total) * N * 0.5 + rnd())
    for (let i = 0; i < n && q < N - 1; i++) {
      const rev = dir === 2 ? rnd() < 0.5 : dir === -1, o = (dir === 2 ? 0.25 : (Math.floor(rnd() * 2) - 0.5) * 0.5) * w * 0.9, nx = (y1 - y0) / l, ny = -(x1 - x0) / l, a = rev ? [x1, y1, x0, y0] : [x0, y0, x1, y1], s = rev ? -1 : 1, ph = rnd(), sp = (6 + rnd() * 5) / l
      for (const tail of [0, 1]) { A.set([a[0] + nx * o * s, a[1] + ny * o * s, a[2] + nx * o * s, a[3] + ny * o * s], q * 4); B.set([ph - (tail * 4.2) / l, sp, tail, rnd()], q * 4); q++ }
    }
  }
  const cg = new THREE.BufferGeometry(); cg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3)); cg.setAttribute('aA', new THREE.BufferAttribute(A, 4)); cg.setAttribute('aB', new THREE.BufferAttribute(B, 4)); cg.setDrawRange(0, q)
  const px = { value: 1 }
  const cars = new THREE.Points(cg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT: time, uPx: px, uLamp: DAY.u.uLamp }, vertexShader: `attribute vec4 aA, aB; uniform float uT, uPx, uLamp; varying vec3 vC;
    void main(){ float k = fract(aB.x + uT * aB.y); vec2 p = mix(aA.xy, aA.zw, k), dir = normalize(aA.zw - aA.xy); vec3 w = vec3(p.x, .75, -p.y); vec3 v = cameraPosition - w; float d = length(v), face = dot(normalize(v.xz), vec2(dir.x, -dir.y)) * (aB.z > .5 ? -1. : 1.); float vis = smoothstep(-.2, .35, face) * smoothstep(70., 130., d); vC = mix(vec3(.34,.35,.37), aB.z > .5 ? vec3(1.,.07,.03) * .9 : vec3(1.,.86,.64) * 1.35, min(uLamp, 1.)) * vis * smoothstep(0., .04, k) * smoothstep(1., .96, k) * (.6 + .6 * aB.w) * clamp(1400. / d, .28, 1.); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); gl_PointSize = clamp(420. / d, 1.6, 26.) * uPx; }`,
    fragmentShader: `varying vec3 vC; void main(){ vec2 p = gl_PointCoord - .5; float r = dot(p, p) * 4.; gl_FragColor = vec4(vC * (exp(-r * 7.) * 1.6 + exp(-r * 2.2) * .25 * (1. - r)) * step(r, 1.), 1.); }` }))
  cars.frustumCulled = false; cars.renderOrder = 5; group.add(cars)
  // ---- street lamps as points
  const lp = []; for (const [x0, y0, x1, y1, l, w] of lanes) for (let k = 14; k < l; k += 28) for (const s of [-1, 1]) lp.push(x0 + ((x1 - x0) * k) / l + ((-(y1 - y0) / l) * w * 0.56) * s, 8, -(y0 + ((y1 - y0) * k) / l + (((x1 - x0) / l) * w * 0.56) * s))
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3))
  const lamps = new THREE.Points(lg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uPx: px, uLamp: DAY.u.uLamp }, vertexShader: `uniform float uPx, uLamp; varying float vA; void main(){ float d = length(cameraPosition - position); vA = clamp(900. / d, .14, 1.) * smoothstep(45., 100., d) * uLamp; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); gl_PointSize = clamp(300. / d, 1.4, 16.) * uPx; }`, fragmentShader: `varying float vA; void main(){ vec2 p = gl_PointCoord - .5; float r = dot(p, p) * 4.; gl_FragColor = vec4(vec3(1.,.62,.28) * vA * exp(-r * 4.) * step(r, 1.) * 1.1, 1.); }` }))
  lamps.frustumCulled = false; lamps.renderOrder = 4; group.add(lamps)
  // ---- lights along the cables of the two bridges
  const beads = []; for (const b of meta.bridges) for (const o of [0, 24]) for (const [x, y, z] of b.cab) beads.push(new THREE.Vector3(x - b.e[1] * o, z, -(y + b.e[0] * o)))
  const bl = new THREE.Points(new THREE.BufferGeometry().setFromPoints(beads), lamps.material.clone()); bl.material.uniforms.uPx = px; bl.material.uniforms.uLamp = DAY.u.uLamp; bl.frustumCulled = false; bl.renderOrder = 4; group.add(bl)
  return { group, labels: meta.labels, tick: (t, ratio) => { ticks.forEach((f) => f(t)); px.value = ratio } }
}

// Flat things on the ground overlap. For the screen the top one is drawn first and marks its pixels, so the ones below skip them;
// small panoramas have no room for marks and are painted from the bottom up.
const LAYERS = ['zebra', 'pave', 'roads', 'land', 'water', 'sky']
export function groundOrder(meshes, marks) {
  for (const m of meshes) { const i = LAYERS.indexOf(m.name), k = m.material; k.depthWrite = marks && i < 5; m.renderOrder = marks ? 1 + i : i - 100 + (LAYERS.length - i) * 2 - LAYERS.length; if (marks && !k.stencilWrite) { k.stencilWrite = true; k.stencilRef = 0; k.stencilFunc = THREE.EqualStencilFunc; k.stencilZPass = m.name === 'sky' ? THREE.KeepStencilOp : THREE.IncrementStencilOp } }
}
