// Lower Manhattan from the city's own building records: 21,198 buildings, the shoreline, the streets and moving traffic.
import * as THREE from 'three'
import { SKY, NOISE, SkyMaterial, DAY, PHOTO } from './sky.js'
import { FRONTS } from './fronts.js'
import { SCREEN, SSR } from './screen.js'
import { AIR } from './aerial.js'
import { packed } from './load.js'

export const HAZE = /* glsl */ `
vec3 haze(vec3 c, vec3 p){ vec3 v = p - cameraPosition; float d = length(v); vec3 r = v / d; float a = pow(d / (uClear * (9200. + max(cameraPosition.y - 200., 0.) * 12.)), 1.3); if (a < .004) return c; vec3 f = 1. - exp(-a * vec3(.80,.97,1.25)) /* air takes the blue away first, and gives it back as haze */; return mix(c, skyL(normalize(vec3(r.x, .012 + max(r.y, 0.), r.z)), 3.5), f); }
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

PHOTO.uDayFront = { value: PHOTO.uFronts.value }
PHOTO.uBlank = { value: PHOTO.uFronts.value }

// What is known about each kind of front, as a tiny picture of numbers with one column for each kind. As tables inside the program they made the city four times slower:
// graphics chips tend to lay out such a table anew for every single point they draw
const KIT = (() => {
  const { RECT, WALL, MEAN, PANE, SHARE, DEPTH, BLANK } = FRONTS
  const WIN = [[.255,.11,.73,.866], [.13,.108,.885,.86], [.015,.2,.935,.8], [.035,.105,.985,.905], [.125,.195,.84,.86], [.2,.155,.81,.845]] // the window inside each evening photograph (left, bottom, right, top)
  const ROOM = [[.116,.061,.030,.537], [.110,.055,.026,.582], [.095,.072,.048,.498], [.116,.064,.039,.493], [.122,.059,.027,.494], [.123,.069,.039,.576]] // how bright it is on average, and how much of it is lit
  const KINDS = [[7,0,1,8,11,12], [3,4,5,6,2], [14,15,13,16,8], [16,17], [18,17,15,12], [9,10,8]] // the fronts each sort of building chooses from
  const rows = [RECT, WALL.map((v, i) => [...v, ...SHARE[i]]), MEAN.map((v, i) => [...v, ...DEPTH[i]]), PANE, WIN, ROOM, BLANK, ...KINDS.map((l) => l.map((k) => [k]))], wide = RECT.length, a = new Float32Array(wide * rows.length * 4)
  rows.forEach((row, y) => row.forEach((v, x) => a.set(v, (y * wide + x) * 4)))
  const t = new THREE.DataTexture(a, wide, rows.length, THREE.RGBAFormat, THREE.FloatType); t.needsUpdate = true; return t
})()

const facade = /* glsl */ `
varying vec3 vP; varying vec2 vB; flat varying float vStyle; flat varying float vSeed;
flat varying float vStreet;
#ifdef CLOSE_FRONT
uniform sampler2D uFronts, uShops, uDayFront;
#endif
uniform sampler2D uBlank;
${SKY}${NOISE}${HAZE}
${AIR}
uniform highp sampler2D uKit; // see KIT
vec4 kit(int kind, int row){ return texelFetch(uKit, ivec2(kind, row), 0); }
int frontKind(int st, float r, float h){ // some fronts are only for high or for low buildings: those stand at the end of their list
  float n = st == 0 ? (h > 25. ? 6. : 4.) : st == 1 ? 5. : st == 2 ? (h < 90. ? 5. : 4.) : st == 3 ? 2. : st == 4 ? 4. : 3.;
  return int(kit(int(r * n), 7 + min(st, 5)).r + .5);
}
// Integral of one periodic opening per bay, independently along each axis.
vec2 openingIntegral(vec2 x, vec2 span){
  return floor(x) * span + min(fract(x), span);
}
vec2 openingCoverage(vec2 f, vec4 rect, vec2 w, vec2 detail){
  vec2 span = rect.zw - rect.xy, p = f - rect.xy;
  vec2 halfPixel = .5 * w;
  vec2 area = openingIntegral(p + halfPixel, span) - openingIntegral(p - halfPixel, span);
  return mix(span, clamp(area / w, 0., 1.), detail);
}
#ifdef CLOSE_FRONT
float inside(vec2 p, vec4 rect, vec2 w){
  vec2 d = min(p - rect.xy, rect.zw - p) / max(w,.002);
  return smoothstep(-.5,.5,min(d.x,d.y));
}
#endif
float band(float x, float a, float b, float w){ return smoothstep(a - w, a + w, x) * (1. - smoothstep(b - w, b + w, x)); }
float pick(float a, float b){ return fract(sin(a * 12.9898 + b * 78.233) * 43758.5453); } // for whole floors: h21 repeats every few numbers, which drew stripes
float seam(float f, float k, float w){ float a = max(k * .5, w); return (1. - smoothstep(a - w * .5, a + w * .5, min(f, 1. - f))) * k * .5 / a; } // a thin line that gets fainter, not wider, far away
float litWindow(vec2 id, float x, float s, float r2, bool office, float lit){
  float r = h21(id + s * vec2(17.3, 5.1));
  if (!office) return step(r, lit);
  float zone = h21(vec2(floor(x / 5. + r2 * 5.), id.y) + s * 5.);
  return step(zone, lit) * step(.12, r);
}
vec3 roomLight(vec2 id, float s, float gain){
  float br = .45 + 1.1 * h21(id * 1.7 + s);
  return mix(vec3(1.05,.92,.85), vec3(1.,1.02,1.12), h21(id + s * 11.)) * br * gain;
}
void main(){
  airFootprint(vP.xz);
  vec3 dPdx = dFdx(vP), dPdy = dFdy(vP);
  vec3 n = normalize(cross(dPdx, dPdy)); if (dot(n, cameraPosition - vP) < 0.) n = -n;
  float s = vSeed, y = vP.y; int st = int(vStyle + .5); vec3 am = dusk(n), V = normalize(vP - cameraPosition), c; float up = abs(n.y), r1 = h21(vec2(s, 3.)), r2 = h21(vec2(s, 5.)), glow = exp(-max(y, 0.) / 9.) * .85; vec3 warm = vec3(1.,.56,.24) * glow * .30 * uLamp;
  // Take gradients before any face can choose a different path.
#ifdef TRADE_CENTER
  vec3 T = normalize(vec3(n.z, 0., -n.x));
  vec2 q = vec2(dot(vP, T) / 1.525, (y - 57.) / 4.06);
  vec2 w = max(abs(dFdx(q)), abs(dFdy(q))) + 1e-4;
#else
  int L = st;
  float floorH = L == 3 ? 4. : (L == 2 || L == 5) ? 3.9 : L == 1 ? 4.2 : 3.45;
  float top = max(vB.y - 5., 3.), nf = max(1., floor(top / floorH + .5));
  vec2 q = vec2(vB.x, (y - 5.) / top * nf), dx = dFdx(q), dy = dFdy(q);
#endif
  if (up > .6 || (st >= 6 && st < 10)) { // roofs, tanks and plain walls
    bool roof = up > .6 && st != 6 && st != 8 && st != 9 && vStreet >= 0.;
    float photo = roof ? uAir : 0.;
    vec3 a = vec3(0.);
    if (photo < 1.) {
      float g = vn(vP.xz * .35) * .5 + vn(vP.xz * 2.1) * .3; a = st == 7 || up > .6 ? mix(vec3(.085,.09,.10), vec3(.20,.195,.19), h21(vec2(s, 2.))) * (.65 + .7 * g) : st == 8 ? vec3(.20,.13,.085) * (.75 + .5 * step(.5, fract(atan(vP.z, vP.x) * 40.))) : st == 9 ? vec3(.12,.12,.125) : mix(vec3(.30,.29,.28), vec3(.16,.13,.12), step(.6, r1)); if (st < 7 && up < .6) a *= .8 + .3 * vn(vec2(vP.x + vP.z, y) * 1.3);
    }
    if (photo > 0.) {
      vec3 tile = mix(airAlbedo(vP.xz, airRoof), airRoof, airLift);
      float grain = 1. - smoothstep(airGrain.x, airGrain.y, length(vP - cameraPosition));
      if (grain > 0.) tile *= 1. + .10 * grain * (vn(vP.xz * 2.1) - .5);
      a = mix(a, tile, photo);
    }
    c = a * (am + warm * (1. - up * .8));
#ifdef TRADE_CENTER
  } else { // One World Trade Center: each tall triangle is a mirror that leans its own way
    vec2 id = floor(q), f = fract(q);
    float calm = 1. - smoothstep(.25, .9, max(w.x, w.y));
    vec3 tn = normalize(n + (vec3(h21(id + .1), h21(id + .3), h21(id + .7)) - .5) * .012 * calm), Rp = reflect(V, tn); float F = .30 + .70 * pow(1. - clamp(dot(-V, tn), 0., 1.), 3.2);
    vec3 town = uTown * (.55 + .9 * vn(vec2(atan(Rp.x, Rp.z) * 60., Rp.y * 90.))) + vec3(1.,.62,.32) * .02 * uWin * vn(vec2(atan(Rp.x, Rp.z) * 210., Rp.y * 260.)), mir = mix(town, skyL(vec3(Rp.x, max(Rp.y, .004), Rp.z), 1.), smoothstep(-.02, .035, Rp.y + .03 * (vn(vec2(atan(Rp.x, Rp.z) * 30., s)) - .5))) + glint(Rp, 700.);
    // lit offices are stretches of a floor with dark ones between them. Each measure (stretch, pane, height of a window) turns into its average only when it gets too small to see
    float part = floor(q.x / 7. + pick(id.y, 3.) * 7.), many = (.05 + .62 * pow(pick(id.y, 11.), 1.7)) * (.45 + 1.1 * vn(vec2(part * .31 + 4., id.y * .13))) * uLit * uLit, on = mix(many, step(pick(part, id.y), many), 1. - smoothstep(.25, .9, w.x / 7.)), each = mix(.69, step(.16, h21(id * 1.3 + 2.)) * (.45 + .75 * h21(id + 5.)), 1. - smoothstep(.25, .9, w.x)), tall = mix(.67, .10 + 1.5 * band(f.y, .52, .90, .05 + .5 * w.y), 1. - smoothstep(.35, .95, w.y)), some = on * each * tall * (1. - band(y, 372., 386., .5));
    c = (vec3(.020,.030,.040) * (am * 3.4 + .06) + uRoom * vec3(.16,.19,.22)) * (1. - F) + mir * F * vec3(.90,.96,1.) + mix(vec3(1.,.74,.47), vec3(.80,.86,.92), pick(id.y, 7.)) * some * .34 * uWin * (1. - F * .5);
    c *= (1. - .42 * seam(f.x, .07, w.x)) * (1. - .55 * seam(f.y, .10, w.y)) * (1. - .30 * band(y, 372., 386., .5)); c += vec3(.62,.74,1.) * .10 * uLamp * uWin * smoothstep(405., 416., y); c *= .62 + .38 * smoothstep(0., 40., y);
#else
  } else {
    float dirt = .06 + .12 * exp(-max(vB.y - y, 0.) * .48) + .16 * glow;
    vec3 tint = (.82 + .36 * h21(vec2(s, 8.))) * (1. + vec3(.15,.025,-.15) * (r2 - .5)) * (1. - dirt * (.35 + vn(vec2(vB.x * 1.8, y * .073) + s)));
    vec3 light = tint * (am * 1.15 + warm);
    if (st == 11) {
      int b = vStreet < 0. ? 0 : 1 + int(r1 * 2.);
      vec2 p = vec2(vB.x * .22, -y / 11.) + s * 8.;
      vec2 bx = vec2(dx.x * .22, -dPdx.y / 11.), by = vec2(dy.x * .22, -dPdy.y / 11.);
      float h = min(.5, max(length(bx), length(by)) + .001);
      vec3 a = kit(b, 6).rgb;
      if (h < .5) {
        vec2 uv = vec2(fract(p.x), (float(b) + clamp(fract(p.y), h, 1. - h)) / 3.);
        a = mix(textureGrad(uBlank, uv, bx / vec2(1,3), by / vec2(1,3)).rgb, a, smoothstep(.12,.45,h));
      }
      c = a * light;
    } else {
      int j = frontKind(st, r1, vB.y); vec4 W = kit(j, 0), brick = kit(j, 1), whole = kit(j, 2), rooms = kit(L, 5); vec3 dark = kit(j, 3).rgb; // where the window is, the wall and the share of glass, the average and how deep the windows sit, an unlit pane
      vec2 id = floor(q), f = fract(q), w = max(abs(dx), abs(dy));
      float px = max(length(dx), length(dy)), far = smoothstep(.18, .92, px);
      bool office = L == 2 || (L == 3 && r2 < .6);
      float lit = (office ? .40 : L == 3 ? .34 : .40) * uLit * smoothstep(.2,.6,uLit), gain = (office ? 1.9 : 2.5) * uWin;
      // Oblique fronts still show their floors long after the bays have merged.
      vec2 footprint = max(w * 1.2, vec2(.0001)), detail = 1. - smoothstep(.40, .74, footprint); // rows of windows finer than two pixels would swim
      float day = (1. - smoothstep(.2,.9,uLit)) * max(detail.x,detail.y);
      float individual = 1. - smoothstep(.12,.58,px);
      bool glass = j == 14 || j == 16 || j == 17;
      vec3 randomPane = vec3(h21(id + .1), h21(id + .3), h21(id + .7));
      float tilt = mix((L == 3 ? .035 : .05) * (1. - far), (glass ? .006 : .009) * individual, day);
      vec3 tn = normalize(n + (randomPane - .5) * tilt), Rp = reflect(V, tn);
      // A downward ray sees the opposite buildings. Keep their outlines continuous
      // across the glass and let the sky take over gradually towards the roof.
      Rp.y = mix(abs(Rp.y), Rp.y, day);
      float cosv = clamp(dot(-V, tn), 0., 1.);
      float F = mix(L == 3 ? .20 : .07, glass ? .29 : .075, day)
              + (glass ? .80 - .09 * day : .80) * pow(1. - cosv, 4.5);
      float az = atan(Rp.x, Rp.z), skyline = vn(vec2(az * 14., s * 40.)), house = floor(az * 30.), block = h21(vec2(house, s)); if (day > 0.) block = mix(block, h21(vec2(house + 1., s)), smoothstep(.45, 1., fract(az * 30.)));
      float line = mix(.04 + .20 * skyline + .10 * step(.6,block), -.18 + .13 * skyline + .07 * block, day);
      float blur = mix(.012,.094,day), sky = smoothstep(line - blur, line + blur, Rp.y);
      vec3 town = uTown + vec3(1.,.6,.3) * .03 * uWin * (1. - far) * step(.93, h21(floor(vec2(az * 260., Rp.y * 160.))));
      town = mix(town, uTown * (.44 + .36 * block + .23 * skyline), day);
      vec3 skyColor = skyL(vec3(Rp.x, max(Rp.y,0.), Rp.z), 1.5);
      skyColor *= mix(vec3(1.), vec3(.72,.84,.94) * (.65 + .45 * smoothstep(-.17,.19,Rp.y)), day);
      vec3 mir = mix(town, skyColor, sky) + glint(Rp, 900.);
      vec3 mirror = mir * F, dim = mix(vec3(.035), .38 * am + uRoom * .52, 1. - smoothstep(.2,1.,uLit)) * (1. - F);
#ifdef CLOSE_FRONT
      if (y < 5. && vStreet > .5) { // shops at the foot of the street
        float rate = (L == 0 ? 2.9 : L == 4 ? 3.6 : 4.3) / 7.6, m = vB.x * rate + s * 3., si = floor(m), sh = h21(vec2(si, s * 5.)), ny = clamp(y / 4.75, 0., 1.); vec2 a = vec2(fract(m), 1. - ny), dX = vec2(dx.x * rate, -dPdx.y / 4.75), dY = vec2(dy.x * rate, -dPdy.y / 4.75); float ph = min(.5, .7 * max(length(dX) * 1024., length(dY) * 512.) / 512.), kind = floor(h21(vec2(si, s * 9.)) * 6.); vec4 q2 = textureGrad(uShops, (vec2(mod(kind, 2.), floor(kind / 2.)) + clamp(a, ph * .5 + .001, .999 - ph * .5)) / vec2(2., 3.), dX / vec2(2., 3.), dY / vec2(2., 3.));
        float se = clamp((q2.a - .2) * 1.25, 0., 1.), openS = step(.24, sh); float Fs = .04 + .7 * pow(1. - clamp(dot(-V, n), 0., 1.), 5.); vec3 shop = q2.rgb * (1. - se) * mix(vec3(2.6,2.3,1.9), vec3(4.4,2.6,1.6), step(.72, sh)) * (light + .03) + q2.rgb * se * mix(.05, 2.3, openS) * uShop + mir * Fs * .5; c = mix(shop, brick.rgb * light, step(4.75, y)); } else
#endif
      {
        vec3 basePane = dark * dim + mirror;
        vec3 dayPane = basePane;
        vec2 cover;
#ifdef CLOSE_FRONT
        if (day > 0.) cover = openingCoverage(f, W, footprint, detail);
#else
        if (day > 0. || far < 1.) cover = openingCoverage(f, W, footprint, detail);
#endif
        if (day > 0.) {
          float floorTone = pick(id.y,s * 19.), paneTone = randomPane.x - .5;
#ifdef CLOSE_FRONT
          if (individual > 0.) {
            float blind = office ? h21(vec2(floor(id.x / 4. + floorTone),id.y) + s * 17.) : randomPane.z;
            float pull = mix(W.w, W.y, .27 + .73 * fract(blind * 31.));
            float curtain = step(.835,blind) * smoothstep(pull - .5 * w.y, pull + .5 * w.y + .001, f.y);
            float ceiling = office ? smoothstep(mix(W.y,W.w,.68) - .5 * w.y, mix(W.y,W.w,.68) + .5 * w.y + .001,f.y) : 0.;
            dayPane *= 1. + individual * (.18 * paneTone - .43 * step(.965,randomPane.y) + .17 * ceiling);
            dayPane = mix(dayPane, vec3(.23,.212,.19) + .42 * mirror, .38 * individual * curtain);
          }
          float sill = cover.x * band(f.y,W.y - .13,W.y,.01 + .5 * w.y);
#endif
          float course = j <= 10 ? band(mod(q.y,4.),.04,.17,.01 + .5 * w.y) : 0.;
          float slab = glass ? .34 * seam(f.y,.10,w.y) : 0.;
          float cornice = 1. - smoothstep(0., .44 + w.y, nf - q.y);
          float tone = 1. + .08 * (floorTone - .5) * detail.y + .07 * paneTone * individual;
#ifdef CLOSE_FRONT
          tone -= detail.y * (.15 * sill + .19 * course + slab + .32 * cornice);
#else
          tone -= detail.y * (.19 * course + slab + .32 * cornice);
#endif
          vec3 wall = brick.rgb * light * tone;
          vec3 gridFace = mix(wall, dayPane, cover.x * cover.y);
          float loose = smoothstep(.26, .85, px); // what is left of windows, piers and rooms when each is smaller than a pixel
          if (nf > 14. && r2 > .3) { float half_ = floor(nf * (.42 + .2 * r1)); gridFace *= 1. - .30 * (band(q.y, half_, half_ + 1.5, .5 * w.y + .02) + band(q.y, nf - 3.2, nf - 1.4, .5 * w.y + .02)); }
          if (loose > 0.) { float lg = log2(max(px * 1.9, 1.)), o = exp2(floor(lg)), t = fract(lg); vec2 u = q / o + s * 57.; gridFace *= 1. + loose * (.42 * (mix(vn(u * vec2(.95,.5)), vn(u * vec2(.475,.25)), t) - .5) + .30 * (mix(vn(vec2(u.x * 1.1, s * 91.)), vn(vec2(u.x * .55, s * 91.)), t) - .5)); }
          far = mix(far, smoothstep(.08,.20,px),day);
          c = gridFace;
        } else c = vec3(0.);
        if (far > 0. && day < 1.) {
          float some = lit * (office ? .88 : 1.);
          if (uSpark > 0.) { float lg = log2(max(px * 1.7, 1.)), e0 = exp2(floor(lg)); some *= mix(1., .16 + 2.3 * mix(step(.70, h21(floor(q / e0) + s * 31.)) * h21(floor(q / e0) + 4.), step(.70, h21(floor(q / e0 * .5) + s * 31.)) * h21(floor(q / e0 * .5) + 4.), fract(lg)) * (.5 + r2), uSpark) / mix(1.,.16 + .345 * (.5 + r2),uSpark); }
          float a = brick.a, e = some * rooms.a;
          vec3 pane = basePane;
          vec3 meanFace = (whole.rgb - a * dark) * light + a * (pane - e * (pane - mirror * .35) + some * rooms.rgb * vec3(1.025,.97,.985) * gain);
          c = mix(meanFace,c,day);
        }
        if (far < 1.) {
#ifdef CLOSE_FRONT
          float flip = step(.5,h21(id + s * 13.)), bay = floor(12. * h21(id * 1.9 + s * 3.));
          vec2 g = vec2(mix(f.x,1. - f.x,flip), f.y), uv = g;
          float edge = 0., shade = 0., depth = whole.a * (1. - smoothstep(.042,.08,px));
          if (depth > 0.) {
            // Recover the direction and spacing of the actual bays, including clipped wall segments.
            vec3 T = vec3(n.z,0.,-n.x);
            vec2 ds = vec2(dot(dPdx,T),dot(dPdy,T));
            float rate = dot(ds,vec2(dx.x,dy.x)) / max(dot(ds,ds),1e-10);
            vec2 size = depth * vec2(rate * (1. - 2. * flip), nf / top);
            vec4 aperture = W + vec4(-.024,-.024,.024,.024);
            float opening = inside(g,aperture,w);
            vec2 back = g + vec2(dot(V,T),V.y) * size / max(dot(-V,n),.025);
            edge = opening * (1. - inside(back,aperture,w));
            uv = mix(g,clamp(back,aperture.xy,aperture.zw),opening);
            float sun = dot(n,uSunD);
            if (uSunOn > .5 && sun > 0.) {
              vec2 hit = uv + vec2(dot(uSunD,T),uSunD.y) * size / sun;
              shade = opening * (1. - inside(hit,aperture,w));
            }
          }
          vec2 dir = vec2(1. - flip * 2.,-1.), grid = vec2(12.,19.);
          float h = min(.5,.65 * px + .003);
          vec4 t = textureGrad(uDayFront, (vec2(bay,float(j)) + clamp(vec2(uv.x,1. - uv.y),h,1. - h)) / grid, dx * dir / grid, dy * dir / grid);
          vec3 pane = mix(t.rgb * dim + mirror, dayPane + .22 * (t.rgb - dark) * dim, day) - t.rgb * dim * shade * .55;
          if (lit > 0.) {
            float want = litWindow(id, q.x, s, r2, office, lit);
            if (want > .5) {
              float row = floor(h21(id * 1.9 + s * 3.) * 3.), k = floor(h21(id * 2.7 + s) * 2.), col = 2. * k + mod(row + 1. - want + (L == 0 ? 1. : 0.), 2.), cell = float(L) * 12. + row * 4. + col;
              vec4 win = kit(L, 4); vec2 ratio = (win.zw - win.xy) / (W.zw - W.xy);
              vec2 at = win.xy + (uv - W.xy) * ratio;
              vec2 stepUV = dir * ratio / vec2(8.,9.);
              vec4 room = textureGrad(uFronts, (vec2(mod(cell,8.),floor(cell / 8.)) + clamp(vec2(at.x,1. - at.y),h,1. - h)) / vec2(8.,9.),dx * stepUV,dy * stepUV);
              pane = mix(pane, room.rgb * roomLight(id, s, gain) + mirror * .35, clamp((room.a - .2) * 1.25,0.,1.));
            }
          }
          vec3 frame = light;
          if (shade > 0.) frame -= tint * uSunC * (1.15 * shade * max(dot(n,uSunD),0.) * sunShade(vP,n));
          vec3 face = mix(t.rgb * max(frame,vec3(0.)),pane,t.a);
          c = mix(mix(face,brick.rgb * light * (.42 - .18 * shade),edge),c,far);
#else
          // Keep the same lit rooms until even the bays merge into the average front.
          vec3 pane = basePane;
          if (lit > 0. && litWindow(id, q.x, s, r2, office, lit) > .5)
            pane += rooms.rgb * roomLight(id, s, gain) + rooms.a * (mirror * .35 - pane);
          vec3 face = mix(brick.rgb * light, pane, cover.x * cover.y);
          c = mix(face, c, far);
#endif
        }
      }
    }
    c *= .62 + .38 * smoothstep(0., 24., y + glow * 14.);
#endif
  }
  gl_FragColor = vec4(haze(c, vP), 1.);
}`

// asphalt and stone after rain: grain from photographs, puddles, and what stands above mirrored in them
export const WET = /* glsl */ `
uniform sampler2D uAsph, uAsphN, uPav, uPavN; uniform samplerCube uEnv; uniform float uOn;
vec3 wet(vec3 al, sampler2D nm, vec2 uv, vec3 P, vec3 light, float damp, float d){
  float near = 1. - smoothstep(30., 90., d), pud = smoothstep(.50, .66, vn(P.xz * .23) * .62 + vn(P.xz * .9 + 7.) * .25 + vn(P.xz * 4.) * .1 + damp * .22 - (1. - uWet) * .16); vec3 V = normalize(P - cameraPosition); vec2 t = (texture2D(nm, uv).rg - .5) * 2.; vec3 N = normalize(vec3(t.x * mix(.55, .035, pud), 1., -t.y * mix(.55, .035, pud))); vec3 R = reflect(V, N); R.y = max(R.y, .012); float rough = mix(.42, .05, pud), F = (.028 + .972 * pow(1. - clamp(dot(-V, N), 0., 1.), 5.)) * mix(.62 * uWet, 1., pud);
  vec3 fall = mix(uTown + vec3(.025,.011,0.) * uLamp, skyL(R, 3.), smoothstep(.22, .55, R.y)); if (uOn > .5) fall = textureLod(uEnv, R, 1. + rough * 7.).rgb; vec3 mir = fall; if (near > 0.) { vec4 s = screenRay(P + vec3(0., .02, 0.), R, rough, .22, 1.); mir = mix(fall, s.rgb, s.a * near); }
  return al * mix(mix(1.15, .62, uWet), .34, pud) * light + mir * F; }`

// Test just the ground-floor quads against nearby street centrelines once at load.
function streets(roads) {
  const grid = new Map(), key = (x,z) => (x << 16) + z
  for (const [width, dir, ...p] of roads) for (let i = 0; i + 3 < p.length; i += 2) {
    const x = p[i], z = -p[i+1], u = p[i+2], v = -p[i+3], r = width / 2 + 8, a = u-x, b = v-z
    const seg = [x,z,a,b,a*a+b*b,r*r]
    for (let j = Math.floor((Math.min(x,u)-r)/64); j <= (Math.max(x,u)+r)/64; j++)
      for (let k = Math.floor((Math.min(z,v)-r)/64); k <= (Math.max(z,v)+r)/64; k++) {
        const h = key(j,k)
        if (!grid.has(h)) grid.set(h,[])
        grid.get(h).push(seg)
      }
  }
  return (x,z,u,v) => {
    const a = grid.get(key(Math.floor(x/64),Math.floor(z/64)))
    if (a) for (const [x0,z0,dx,dz,l,r] of a) {
      if ((dx*u+dz*v)**2 < .5*l*(u*u+v*v) || !l) continue
      const t = Math.max(0,Math.min(1,((x-x0)*dx+(z-z0)*dz)/l))
      if ((x-x0-t*dx)**2 + (z-z0-t*dz)**2 < r) return true
    }
    return false
  }
}

// Wall quads are consecutive within each building. Use two spare height bits for street and old brick.
function markWalls(p, uv, scale, street) {
  for (let i = 0; i < p.length; i += 4) {
    const st = (p[i+3]+32768) >> 8
    // Four-vertex equipment caps carry ROOF like the main roof. Identify
    // small prisms by the four plain or steel wall quads just before the cap.
    if (st === 7 && i >= 64 && p[i-1] !== p[i+3]) {
      const side = (p[i-1]+32768) >> 8
      if ((side === 6 || side === 9) && p[i-61] === p[i-1] && p[i+15] === p[i+3] &&
          p[i+19] !== p[i+3] && p[i-3] === p[i+1] &&
          Math.hypot(p[i+8]-p[i], p[i+10]-p[i+2]) * scale < 9) {
        for (let j = i/2+1; j < i/2+8; j += 2) uv[j] |= 32768
      }
    }
    if (st > 5 && st !== 11) continue
    let flag = 0
    if (st === 11) {
      for (const step of [-4,4]) {
        let j = i + step
        while (p[j+3] === p[i+3]) j += step
        if ((p[j+3] & 255) !== (p[i+3] & 255)) continue
        const k = (p[j+3]+32768) >> 8
        if (k < 2 || k === 5) flag = 32768
      }
    } else if (p[i+1] === 0 && street((p[i]+p[i+4])*scale*.5,(p[i+2]+p[i+6])*scale*.5,p[i+4]-p[i],p[i+6]-p[i+2])) flag = 16384
    if (flag) for (let j = i/2+1; j < i/2+8; j += 2) uv[j] |= flag
    i += 12
  }
}

// warm: told what the largest surfaces are drawn with before the model of the city is here. On a first visit the graphics chip needs seconds to get ready for it
export async function loadCity(warm) {
  // Both passes must round clip coordinates the same way.
  const project = 'gl_Position = projectionMatrix * viewMatrix * vec4(aPos.xyz * uS, 1.);'
  const vertex = 'invariant gl_Position; attribute vec4 aPos; uniform float uS;'
  function buildings(S) {
    const common = { side: THREE.DoubleSide, uniforms: { uS: { value: S }, uKit: { value: KIT } } }
    const walls = (defines, ...keys) => new SkyMaterial({ ...common, defines, depthWrite: false,
      vertexShader: `${vertex} attribute vec2 aU; varying vec3 vP; varying vec2 vB; flat varying float vStyle, vSeed, vStreet;
      void main(){
        float w = aPos.w + 32768.; vStyle = floor(w / 256.); vSeed = mod(w, 256.) / 256.;
        vP = aPos.xyz * uS; vB = vec2(aU.x / 64., mod(aU.y,16384.) / 10.);
        vStreet = aU.y >= 32768. ? -1. : floor(aU.y / 16384.);
        ${project}
      }`, fragmentShader: facade }, 'uAir', 'uAirMap', ...keys)
    const depth = new THREE.ShaderMaterial({ ...common, colorWrite: false,
      vertexShader: `${vertex} void main(){ ${project} }`, fragmentShader: 'void main(){}' })
    return { near: walls({ CLOSE_FRONT: 1 }, 'uBlank', 'uFronts', 'uShops', 'uDayFront'),
      far: walls({}, 'uBlank'), tower: walls({ TRADE_CENTER: 1 }), depth }
  }
  // how densely the land is built up, 18.6 km to each side: where the lights are at night. It comes with the model
  const glow = new THREE.DataTexture(new Uint8Array(65536), 256, 256, THREE.RedFormat); glow.magFilter = glow.minFilter = THREE.LinearFilter; glow.needsUpdate = true; const uGlow = { value: glow }
  const soil = new SkyMaterial({ uniforms: { ...SCREEN, uGlow }, side: THREE.DoubleSide, depthWrite: false, vertexShader: `varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`, fragmentShader: `varying vec3 vP; uniform sampler2D uGlow; ${SKY}${NOISE}${HAZE}${SSR}${WET}
    ${AIR}
    vec3 originalLand(vec3 day){ // the ground until the photographs are here
      float g = vn(vP.xz * .05), h = vn(vP.xz * .006 + 4.); vec2 t = vP.xz; float d = length(vP - cameraPosition); vec3 al = mix(vec3(.12,.118,.115), vec3(.17,.165,.155), g), li = day + vec3(1.,.56,.24) * .13 * (.5 + h) * uLamp * uOpen, c = al * li; if (d > 1700.) { vec2 q = t / vec2(58., 84.), w = fwidth(t); float bl = h21(floor(q)), k = smoothstep(1700., 2600., d); vec2 e = abs(fract(q) - .5); float roof = step(max(e.x, e.y), .42) * (1. - smoothstep(20., 60., max(w.x, w.y))); vec2 g2 = t / 21.; float sp = h21(floor(g2) + 3.), pt = smoothstep(.34, .10, length(fract(g2) - .5)), fine = 1. - smoothstep(5., 22., max(w.x, w.y)); float on = step(.80, sp) * mix(.11, pt, fine) * (.4 + 1.4 * h21(floor(g2))); vec2 fq = fract(q), lot = vec2(floor(q.x) * 2. + step(.5, fq.x), floor(t.y / 8.5)); float hl = h21(lot + 11.), see = 1. - smoothstep(5., 16., max(w.x, w.y)), park = smoothstep(.62, .72, vn(t * .0021 + 5.)); vec3 house = mix(mix(vec3(.105,.103,.10), vec3(.27,.265,.255), hl * hl), vec3(.17,.10,.08), step(.84, h21(lot + 5.))), yard = mix(vec3(.060,.080,.040), vec3(.13,.12,.10), h21(lot + 2.)), road = mix(vec3(.105,.104,.105), vec3(.055,.075,.038), step(h21(floor(t / 6.5)), .42)); house = mix(house * smoothstep(.0, .012, abs(fq.x - .5) - .045) + yard * (1. - smoothstep(.0, .012, abs(fq.x - .5) - .045)), vec3(.150,.143,.132) * (.75 + .5 * bl), 1. - see); vec3 day = li * mix(mix(mix(vec3(.118,.116,.104), road, see), house, roof), vec3(.066,.080,.044) * (.7 + .6 * h21(floor(t / 9.))), park); c = mix(c, mix(day, c * mix(.75, .5 + .9 * bl, roof), min(uLamp, 1.)) + mix(vec3(1.,.55,.22), vec3(.9,.85,.8), step(.93, sp)) * on * .95 * uLamp, k); } 
      return c;
    }
    void main(){
      vec2 t = vP.xz;
      airFootprint(t);
      float d = length(vP - cameraPosition);
      vec3 c = vec3(0.), day = dusk(vec3(0,1,0)), li = day + vec3(1.,.56,.24) * .13 * uLamp * uOpen;
      if (uAir < 1.) c = originalLand(day);
      if (uAir > 0.) {
        vec3 seen = airAlbedo(t, airLand), city = seen * li;
        if (d > airTown.x && uLamp > 0.) { // what all the lamps there give together: town centres glow, parks and marshes stay dark. The single lights are points, see below
          float g = texture2D(uGlow, t / 37260. + .5).r;
          city = city * mix(1., .55, smoothstep(airTown.x,airTown.y,d) * min(uLamp,1.)) + mix(vec3(.026,.0150,.0070), vec3(.024,.0185,.0135), vn(t * .0011)) * (uLamp * g * g * smoothstep(airTown.x,airTown.y,d));
        }
        c = mix(c,city,uAir);
      }
      if (d < 160.) { // paving close by
        vec2 uv = t / 2.4;
        vec3 paving = texture2D(uPav,uv).rgb * .62 * (.7 + .5 * vn(t * .05));
        c = mix(wet(paving,uPavN,uv,vP,li,0.,d),c,smoothstep(70.,160.,d));
      }
      gl_FragColor = vec4(haze(c,vP),1.);
    }` }, 'uAir', 'uAirMap', 'uPav', 'uPavN', 'uAsph', 'uAsphN', 'uEnv', 'uOn')
  const tar = new SkyMaterial({ uniforms: SCREEN, side: THREE.DoubleSide, depthWrite: false, vertexShader: `attribute vec4 aR; varying vec3 vP; varying vec4 vR; void main(){ vP = position; vR = aR; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`, fragmentShader: `varying vec3 vP; varying vec4 vR; ${SKY}${NOISE}${HAZE}${SSR}${WET}
    ${AIR}
    void main(){
      airFootprint(vP.xz);
      float photo = airCoverage();
      float d = length(vP - cameraPosition), far = smoothstep(250., 900., d); float a = abs(vR.y), across = vR.y * vR.z * .5; float lx = (fract(vR.x / 28.) - .5) * 28.; float pool = exp(-(lx * lx) / 90.) * (.45 + .75 * a); pool = mix(pool, .5, far);
      float edge = vR.z * .5 - abs(across), fw = fwidth(across) + .01;
      vec2 ru = vP.xz / 2.6;
      vec3 al = vec3(0.);
      float g = .5;
      if (photo < 1.) {
        g = vn(vP.xz * .9) * .4 + vn(vP.xz * .12) * .6;
        al = vec3(.075,.076,.080) * (.75 + .5 * g); if (d < 200.) { vec3 tx = mix(textureGrad(uAsph,ru,airDx/2.6,airDz/2.6).rgb, textureGrad(uAsph,ru.yx*.37+.3,airDx.yx*(.37/2.6),airDz.yx*(.37/2.6)).rgb, .4) * .24 * (.7 + .6 * g); float patchy = smoothstep(.02, 0., abs(vn(floor(vP.xz * .11) + 3.) - .5) - .12); al = mix(tx * mix(1., .72, patchy), al, smoothstep(80., 200., d)); } float dash = step(.45, fract(vR.x / 9.)); float line = (1. - smoothstep(.07, .07 + fw, abs(abs(across) - (vR.w > 1.5 ? .12 : 99.)))) + dash * (1. - smoothstep(.06, .06 + fw, abs(abs(across) - vR.z * .22))); al = mix(al, vR.w > 1.5 && abs(across) < .4 ? vec3(.5,.36,.06) : vec3(.42), clamp(line, 0., 1.) * (1. - far) * .8 * smoothstep(.25, .6, vn(vP.xz * 5.) * .6 + vn(vP.xz * 1.3) * .5)); al = mix(al, vec3(.20,.195,.185), (1. - smoothstep(.16, .20, edge)) * (1. - far)); al *= 1. - .55 * smoothstep(.6, .2, edge) * step(.18, edge) * (1. - far);
      }
      if (photo > 0.) al = mix(al,airAlbedo(vP.xz,airRoad),photo);
      vec3 V = normalize(vP - cameraPosition); float F = pow(1. - clamp(-V.y, 0., 1.), 5.); vec3 li = dusk(vec3(0,1,0)) + vec3(1.,.60,.29) * mix(.85, .42, smoothstep(120., 500., d)) * pool * uLamp, c = al * li + vec3(1.,.44,.13) * far * .055 * uLamp * clamp(vR.z / 12., .6, 1.6) * (.55 + .9 * vn(vP.xz * .03)) + skyL(normalize(vec3(V.x, .12, V.z)), 5.) * F * .22 * (.6 + .6 * g); if (d < 160.) c = mix(wet(al, uAsphN, ru, vP, li, smoothstep(1.6, .3, edge), d), c, smoothstep(80., 160., d));
      gl_FragColor = vec4(haze(c, vP), 1.); }` }, 'uAir', 'uAirMap', 'uAsph', 'uAsphN', 'uPav', 'uPavN', 'uEnv', 'uOn')
  const flat = new THREE.PlaneGeometry(), line = new THREE.BufferGeometry().setAttribute('position', flat.attributes.position) /* like the real ones below: what a surface has decides about its program */
  const empty = new THREE.BufferGeometry()
  warm(new THREE.Mesh(flat, soil), new THREE.Mesh(line, tar),
    ...Object.values(buildings(1)).map((mat) => new THREE.Mesh(empty, mat)))
  const { buf, head: meta } = await packed('data/city.bin')
  const group = new THREE.Group(), ticks = []
  // ---- buildings
  const street = streets(meta.roads), clusters = [], blocks = []
  // From inside a home the city shows in a few directions only. open: from which angle to which one (see sight.js), null: all of it
  function only(eye, open) {
    if (!open) { if (only.on) { for (const b of blocks) b.mesh.visible = b.twin.visible = true; only.on = false } return }
    only.on = true; const [lo, hi] = open, a = Math.sin(lo), b = Math.cos(lo), c = Math.sin(hi), d = Math.cos(hi), far = (n, m, { min, max }) => n * ((n > 0 ? max.x : min.x) - eye.x) + m * ((m > 0 ? max.z : min.z) - eye.z) > -6 // is any corner of the box on the right side
    for (const { mesh, twin, box } of blocks) mesh.visible = twin.visible = open.length > 0 && far(-a, -b, box) && far(c, d, box)
  }
  function look(eye, angle) {
    const limit = .95 / angle
    for (let i = 0; i < clusters.length; i++) {
      const { mesh, near, far } = clusters[i]
      const d = mesh.geometry.boundingBox.distanceToPoint(eye)
      if (d > limit) mesh.material = far
      else if (d < .95 * limit) mesh.material = near
    }
  }
  meta.layers.forEach((L, li) => {
    const g = new THREE.BufferGeometry(), S = meta.scales[li]
    g.setAttribute('position', new THREE.BufferAttribute(new Int16Array(buf, L.p, L.verts * 4), 4)); g.setAttribute('aU', new THREE.BufferAttribute(new Uint16Array(buf, L.u, L.verts * 2), 2)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(buf, L.i, L.index), 1))
    markWalls(g.getAttribute('position').array, g.getAttribute('aU').array, S, street)
    const { near, far, tower, depth } = buildings(S)
    const pos = g.getAttribute('position'), indices = g.index.array
    const isTower = (i) => ((pos.array[indices[i] * 4 + 3] + 32768) >> 8) === 10
    for (const [a, n, x0, y0, z0, x1, y1, z1] of L.groups) {
      const box = new THREE.Box3(new THREE.Vector3(x0, y0, z0), new THREE.Vector3(x1, y1, z1))
      function add(start, count, mat) {
        const q = new THREE.BufferGeometry()
        q.setAttribute('aPos', pos); q.setAttribute('aU', g.getAttribute('aU'))
        q.setIndex(g.index); q.setDrawRange(start, count)
        q.boundingBox = box; q.boundingSphere = box.getBoundingSphere(new THREE.Sphere())
        const mesh = new THREE.Mesh(q, mat), twin = new THREE.Mesh(q, depth)
        mesh.matrixAutoUpdate = twin.matrixAutoUpdate = false
        twin.renderOrder = -1; twin.userData.cast = false
        mesh.userData.cast = depth
        group.add(twin, mesh); blocks.push({ mesh, twin, box })
        if (mat !== tower) clusters.push({ mesh, near, far })
      }
      // The tower glass occupies one run of triangles. Keep the same index buffer.
      for (let start = a; start < a + n;) {
        const glass = isTower(start)
        let end = start + 3
        while (end < a + n && isTower(end) === glass) end += 3
        add(start, end - start, glass ? tower : near)
        start = end
      }
    }
  })
  // ---- water
  const time = { value: 0 }; ticks.push((t) => (time.value = t))
  glow.image.data.set(new Uint8Array(buf, meta.glow, 65536)); glow.needsUpdate = true
  // Small wind waves are steep but too small to be seen one by one from up here. The ones that can be seen tilt the mirror; the rest makes it rough: the river mirrors a wider, higher part of the sky, and less of it (after Bruneton, 2010)
  const water = new THREE.Mesh(new THREE.PlaneGeometry(60000, 60000).rotateX(-Math.PI / 2), new SkyMaterial({ depthWrite: false, uniforms: { uT: time, uGlow }, vertexShader: `varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`, fragmentShader: `varying vec3 vP; uniform float uT; uniform sampler2D uWaves, uGlow; ${SKY}${NOISE}${HAZE}${AIR}
    vec2 turn(vec2 p, vec2 a){ return vec2(a.x * p.x - a.y * p.y, a.y * p.x + a.x * p.y); }
    vec2 waves(vec2 p, float size, vec2 a, vec2 drift){ return turn(texture2D(uWaves, turn(p, a) / size + drift * uT).xy * 2. - 1.004, vec2(a.x, -a.y)); } // slopes, 1 is three times the usual one
    void main(){
      vec3 V = vP - cameraPosition; float d = length(V); V /= d; vec2 p = vP.xz; airFootprint(p); float point = max(length(airDx), length(airDz)); // how many metres one point of the picture covers
      vec3 own = vec3(1.); if (uAir > 0.) { vec3 w = aerial(p) / vec3(.128,.196,.128); own = mix(own, clamp(w * w, .45, 2.6), uAir); } // currents, mud and the wakes of ships, from the photographs
      float wind = vn(p * vec2(.0017, .0031) + uT * .004) * .55 + vn(p * vec2(.0062, .0105) + 7. - uT * .008) * .45, force = mix(.55, 1.3, wind * wind * (3. - 2. * wind));
      float a = 1. / (1. + point * point * .30), b = 1. / (1. + point * point * 2.2);
      vec2 s = (waves(p, 61., vec2(.81,.58), vec2(.020,.012)) * .30 + (b > .02 ? waves(p, 19., vec2(-.50,.866), vec2(-.05,.06)) * .27 : vec2(0.)) + waves(p, 293., vec2(.96,-.28), vec2(.0045,.003)) * .16) * force;
      float rough = (.0105 * (1. - a) + .0085 * (1. - b) + .0025) * force * force, sv = sqrt(rough);
      vec3 N = normalize(vec3(-s.x, 1., -s.y)), R = reflect(V, N); float c0 = max(dot(-V, N), .02), F = .02 + .98 * pow(1. - c0, 5. * exp(-2.69 * sv)) / (1. + 22.7 * pow(sv, 1.5));
      R.y = abs(R.y) + sv * .55; vec3 up = dusk(vec3(0,1,0)), sky = skyL(normalize(R), 3.5); sky = mix(uTown * .9 + sky * .25, sky, smoothstep(.02, .16, R.y)); // low down it mirrors the far bank
      vec3 c = vec3(.021,.030,.025) * own * up + sky * F;
      if (uSunOn > .5) { vec3 h = normalize(uSunD - V); vec2 q = -h.xz / h.y - s; float w = rough + .0016; c += min(uSunC * 3.14 * exp(-dot(q, q) / (2. * w)) / (6.283 * w) * F * .25 / max(-V.y, .12), vec3(14.)) * (up.r > uAmb1.r * 1.02 ? 1. : 0.); } // the path of light towards the sun
      else c += min(glint(R, 90.) * .35 * (.4 + 1.2 * vn(p * .31 + uT)), vec3(4.)) * F * 6.;
      if (uLamp > 0.) { // the lights of the bank behind, drawn out into streaks by the waves
        vec2 way = normalize(V.xz); float bank = texture2D(uGlow, (p + way * 190.) / 37260. + .5).r + .45 * texture2D(uGlow, (p + way * 430.) / 37260. + .5).r;
        if (bank > .01 && max(abs(p.x), abs(p.y)) < 18000.) { float az = atan(way.x, way.y) * 57.3 + s.x * .35, m = vn(vec2(az * 9.7, 2.)), q = vn(vec2(az * 2.7, 9.)); m *= m * m; q *= q;
          c += mix(vec3(1.,.58,.25), vec3(.95,.90,.90), smoothstep(.45, .8, vn(vec2(az * 4.1, 21.)))) * (m * 1.3 + q * .22) * bank * bank * (.35 + 2.2 * clamp(.38 + s.y * 2.2, 0., 1.)) * exp(V.y * 2.6) * .16 * uLamp; } }
      gl_FragColor = vec4(haze(c, vP), 1.); }` }, 'uAir', 'uAirMap', 'uWaves'))
  water.name = "water"; water.frustumCulled = false; group.add(water)
  // ---- land
  const shapes = meta.land.map(({ ring }) => new THREE.Shape(ring.map(([x, y]) => new THREE.Vector2(x, y))))
  const land = new THREE.Mesh(new THREE.ShapeGeometry(shapes).rotateX(-Math.PI / 2), soil)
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
  const roads = new THREE.Mesh(rg, tar)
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
  // ---- the lights of the districts beyond: most of them stand along streets
  { const g = glow.image.data, p = [], c = [], cell = 37260 / 256
    for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) {
      const v = g[y * 256 + x] / 255, X = (x + 0.5) * cell - 18630, Z = (y + 0.5) * cell - 18630, d = Math.hypot(X, Z); if (!v || d < 2500) continue
      const n = v * v * Math.min(14, Math.max(1.3, 14 * (3300 / d) ** 1.5)), turn = ((Math.imul((x >> 3) * 73 + (y >> 3) * 179 + 11, 2654435761) >>> 16) % 7) * 0.224, C = Math.cos(turn), S = Math.sin(turn)
      for (let k = Math.floor(n + rnd()); k > 0; k--) {
        let a = X + (rnd() - 0.5) * cell, b = Z + (rnd() - 0.5) * cell; const q = rnd(), t = rnd(); if (q < 0.75) { let u = a * C + b * S, w = b * C - a * S; if (q < 0.5) u = Math.round(u / 82) * 82 + t * 7; else w = Math.round(w / 190) * 190 + t * 7; a = u * C - w * S; b = u * S + w * C }
        p.push(a, q < 0.75 ? 9 : 8 + 26 * t * t, b); const l = 0.2 + 0.8 * rnd() ** 5, [r, e, f] = q > 0.985 ? [1, 0.12, 0.08] : t > 0.55 || q > 0.75 ? [1, 0.88, 0.72] : [1, 0.58, 0.24]; c.push(r * l * 255, e * l * 255, f * l * 255) } }
    const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); q.setAttribute('aC', new THREE.Uint8BufferAttribute(c, 3, true))
    const m = new THREE.Points(q, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uPx: px, uLamp: DAY.u.uLamp, uClear: DAY.u.uClear }, vertexShader: `attribute vec3 aC; uniform float uPx, uLamp, uClear; varying vec3 vC; void main(){ float d = length(cameraPosition - position), s = clamp(4600. / d, .9, 2.) * uPx; vC = aC * uLamp * clamp(4200. / d, .30, 1.3) * exp(-d / (9000. * uClear)) * min(1., s * s) * step(.01, uLamp); gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); gl_PointSize = max(s, 1.); }`, fragmentShader: `varying vec3 vC; void main(){ gl_FragColor = vec4(vC, 1.); }` }))
    m.name = 'beyond'; m.frustumCulled = false; m.renderOrder = 4; group.add(m) }
  // ---- trees, as they look from above: a round crown made of clumps of leaves, lit from the side the light comes from, with its shadow on the ground. Down in the street the photographed ones take over, see tower.js
  const [nTrees, atTrees] = meta.trees, T = new Int16Array(buf, atTrees, nTrees * 4), high = { value: 0 }, focal = { value: 1000 }, crown = new THREE.Group(); group.add(crown)
  { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(nTrees * 3), 3)); g.setAttribute('aT', new THREE.BufferAttribute(T, 4))
    const u = { uHigh: high, uFocal: focal }, place = `attribute vec4 aT; uniform float uHigh, uFocal; varying vec3 vP; varying vec2 vS; varying float vR;
      vec3 foot(){ vR = aT.z * .01 * uHigh; vS = vec2(aT.w / 32767., fract(aT.w * .0137)); return vec3(aT.x / 15., 0., -aT.y / 15.); }
      void show(vec3 p, float r, float bias){ vP = p; vec4 v = viewMatrix * vec4(p, 1.); gl_PointSize = 2. * r * uFocal / max(-v.z, 1.); v.xyz *= 1. - bias / max(-v.z, 20.); gl_Position = r > 0. ? projectionMatrix * v : vec4(0., 0., 9., 1.); }`
    const crowns = new THREE.Points(g, new SkyMaterial({ uniforms: u, vertexShader: `${place} void main(){ vec3 p = foot(); show(p + vec3(0., 4.2 + vR * .9, 0.), vR * 1.12, 0.); }`, fragmentShader: `varying vec3 vP; varying vec2 vS; varying float vR; ${SKY}${NOISE}${HAZE}
      void main(){ vec2 p = gl_PointCoord * 2.24 - 1.12; p.y = -p.y; float seed = vS.x * 91., r = length(p), a = atan(p.y, p.x), rim = .80 + .24 * vn(vec2(a * 2.2 + seed, seed)) + .10 * vn(p * 9. + seed); if (r > rim) discard; r /= rim; // ragged, no circle
        vec3 s = vec3(p, sqrt(max(0., 1. - r * r))), n = normalize(vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]) * s.x + vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]) * s.y + vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]) * s.z);
        float clump = vn(p * 3.3 + seed), leaf = vn(p * 9. + seed * 3.), deep = smoothstep(.12, .85, clump * .62 + leaf * .38); n = normalize(n + vec3(clump - .5, .25, leaf - .5) * .9);
        vec3 al = mix(vec3(.040,.058,.020), vec3(.105,.125,.040), deep) * mix(vec3(.82,.92,.95), vec3(1.22,1.04,.80), vS.y); al = mix(al, vec3(.13,.085,.030), step(.93, vS.x) * .7);
        gl_FragColor = vec4(haze(al * (dusk(n) * mix(.55, 1.25, deep) + vec3(1.,.56,.22) * .13 * uLamp * smoothstep(.6, -.7, n.y)), vP), 1.); }` }))
    const shade = new THREE.Points(g, new SkyMaterial({ transparent: true, depthWrite: false, uniforms: u, vertexShader: `${place}${SKY}${HAZE} varying float vK, vA; void main(){ vec3 p = foot(); float sun = uSunOn > .5 ? sunShade(p + vec3(0., 7., 0.), vec3(0., 1., 0.)) : 0.; vec2 o = -uSunD.xz / max(uSunD.y, .35) * 5. * sun; p += vec3(o.x, .1, o.y); vA = mix(.34, .60, sun); vK = clamp(normalize(cameraPosition - p).y, .08, 1.); show(p, vR * 1.2, 4.); }`, fragmentShader: `varying float vK, vA; varying vec3 vP; void main(){ vec2 p = gl_PointCoord * 2. - 1.; p.y /= vK; float r = dot(p, p); if (r > 1.) discard; gl_FragColor = vec4(vec3(.004,.005,.007), vA * (1. - r)); }` }))
    for (const m of [shade, crowns]) { m.frustumCulled = false; m.matrixAutoUpdate = false; crown.add(m) } crowns.name = 'trees'; crowns.renderOrder = 0; shade.renderOrder = 7.5 }
  // ---- lights along the cables of the two bridges
  const beads = []; for (const b of meta.bridges) for (const o of [0, 24]) for (const [x, y, z] of b.cab) beads.push(new THREE.Vector3(x - b.e[1] * o, z, -(y + b.e[0] * o)))
  const bl = new THREE.Points(new THREE.BufferGeometry().setFromPoints(beads), lamps.material.clone()); bl.material.uniforms.uPx = px; bl.material.uniforms.uLamp = DAY.u.uLamp; bl.frustumCulled = false; bl.renderOrder = 4; group.add(bl)
  // eye: height of the camera; scale: how many points of the picture one metre covers at a distance of one metre
  return { group, labels: meta.labels, look, only, trees: T, crown, tick: (t, ratio, eye, scale) => { ticks.forEach((f) => f(t)); px.value = ratio; focal.value = scale; high.value = Math.min(1, Math.max(0, (eye - 14) / 30)); crown.visible = high.value > 0 } }
}

// Flat things on the ground overlap. For the screen the top one is drawn first and marks its pixels, so the ones below skip them;
// small panoramas have no room for marks and are painted from the bottom up.
const LAYERS = ['zebra', 'pave', 'roads', 'land', 'water', 'sky']
export function groundOrder(meshes, marks) {
  for (const m of meshes) { const i = LAYERS.indexOf(m.name), k = m.material; k.depthWrite = marks && i < 5; m.renderOrder = marks ? 1 + i : i - 100 + (LAYERS.length - i) * 2 - LAYERS.length; if (marks && !k.stencilWrite) { k.stencilWrite = true; k.stencilRef = 0; k.stencilFunc = THREE.EqualStencilFunc; k.stencilZPass = m.name === 'sky' ? THREE.KeepStencilOp : THREE.IncrementStencilOp } }
}
