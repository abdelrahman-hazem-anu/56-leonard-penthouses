// Live reflections: polished floors, stone and wet streets look up what they mirror in the frame that was just drawn.
import * as THREE from 'three'
import { GRAIN, LOT } from './grain.js'

export const SCREEN = { uPrev: { value: null }, uPVP: { value: new THREE.Matrix4() }, uSSR: { value: 0 }, uTurn: { value: 1 } /* the number of the frame: each one takes its samples elsewhere, and the memory of the picture averages them */, uLod: { value: 0 }, uPx: { value: new THREE.Vector2(1, 1) }, uBlue: { value: GRAIN } } // uLod: how much finer the textures may be, because many frames are averaged, uPx: the size of a pixel, as a share of the picture
const PREV = /* glsl */ `
uniform highp sampler2D uPrev; uniform mat4 uPVP; uniform float uSSR, uTurn;
${LOT}
`
// what closes in on a point from very near: the gap between two cushions, the foot of a lamp, a book on a table. The light that was worked out beforehand is too coarse to show it
export const NOOK = /* glsl */ `${PREV}
float nook(vec3 P, vec3 n){
  if (uSSR < .5) return 1.;
  vec2 here = floor(gl_FragCoord.xy), sz = vec2(textureSize(uPrev, 0)); vec2 dice = fract(vec2(ign(here + 29.), ign(here.yx + 41.)) + uTurn * vec2(.75487767, .56984029)); vec3 s = normalize(abs(n.y) < .9 ? vec3(n.z, 0., -n.x) : vec3(1., 0., 0.) - n * n.x), u = cross(n, s); float shut = 0., far = max(1., length(P - cameraPosition) * .35);
  for (int i = 0; i < 6; i++) {
    float k = (float(i) + dice.x) / 6., a = 6.2832 * (dice.y + float(i) * .61803399), h = sqrt(1. - k * .92), r = .115 * far * (.12 + .88 * fract(dice.x + float(i) * .3819660)); vec3 Q = P + n * .003 * far + (n * h + (s * cos(a) + u * sin(a)) * sqrt(1. - h * h)) * r;
    vec4 c = uPVP * vec4(Q, 1.); if (c.w < .05) continue; vec2 q = c.xy / c.w * .5 + .5; if (q.x < 0. || q.y < 0. || q.x > 1. || q.y > 1.) continue;
    float dz = c.w - texelFetch(uPrev, ivec2(q * sz), 0).a; shut += smoothstep(.0012 * c.w, .0012 * c.w + .10 * r + .002, dz) * smoothstep(r * 3.2, r * 1.4, dz);
  }
  return 1. - shut / 6.; }`
export const RAY = /* glsl */ `
// how far away the picture is at a point: even between its pixels where a surface goes on, so that things seen at a low angle are not met in steps, and exact at the edges of things
float depthAt(vec2 u, vec2 sz){ float n = texelFetch(uPrev, ivec2(u * sz), 0).a, l = textureLod(uPrev, u, 0.).a; return abs(l - n) < .03 * n ? l : n; }
// rgb: what the ray sees, a: how far to trust it. first = length of the first step in metres, floor_ = 1 for a floor
vec4 screenRay(vec3 P, vec3 R, float rough, float first, float floor_){
  if (uSSR < .5) return vec4(0.);
  vec2 here = floor(gl_FragCoord.xy); vec3 dice = fract(vec3(ign(here), ign(here + 17.), ign(here.yx + 5.)) + uTurn * vec3(.54970048, .81917251, .67104361)); // three numbers that fill their range evenly from frame to frame, so the average gets smooth soon
  { float a = 6.2832 * dice.y, k = sqrt(dice.z) * (rough * rough * .42 + .003); vec3 s = normalize(vec3(R.z, .02, -R.x)), u = cross(R, s); R = normalize(R + (s * cos(a) + u * sin(a)) * k); } // nothing is perfectly smooth: every frame looks a little to the side, and the average is a soft reflection
  vec2 sz = vec2(textureSize(uPrev, 0)), uv = vec2(0.); float j = dice.x, k0 = pow(1.23, j), st = first * k0, t = first * (.35 + (k0 - 1.) / .23), last = 0., w = 1., hit = 0., was = -1., hid = 0., cover = 0., from = (uPVP * vec4(P, 1.)).w; vec2 lost = vec2(0.), slip = (dice.yz - .5) * .98; // the picture that is searched has only half the points of the screen: shifted a little in every frame, its stairs turn into smooth edges
  // the steps get longer on the way. Each frame begins at another part of the first one, so that all steps together leave no gap: otherwise far reflections get teeth
  for (int i = 0; i < 22; i++) {
    vec4 c = uPVP * vec4(P + R * t, 1.); if (c.w < .08) break; uv = c.xy / c.w * .5 + .5; if (uv.x < 0. || uv.y < 0. || uv.x > 1. || uv.y > 1.) break; w = c.w;
    float z = texelFetch(uPrev, ivec2(clamp(uv * sz + slip, vec2(0.), sz - 1.)), 0).a, dz = w - z; bool behind = dz > .004 * w;
    if (behind && was <= 0.) { // it went behind something: find the place, and see whether that is a surface it meets or only the edge of a thing in front
      float a = last, b = t, g = dz, v = w; vec2 q = uv;
      for (int k = 0; k < 5; k++) { float m = (a + b) * .5; vec4 e = uPVP * vec4(P + R * m, 1.); vec2 o = e.xy / e.w * .5 + .5; float h = e.w - depthAt(clamp(o + slip / sz, vec2(0.), 1. - 1. / sz), sz); if (h > 0.) { b = m; q = o; v = e.w; g = h; } else a = m; }
      if (g < (b - a) * 2. + .012 * v + .03) { hit = 1.; uv = q; w = v; t = b; break; }
      if (floor_ > .5 && v - g > from - .5 && cameraPosition.y + (P.y + R.y * b - cameraPosition.y) * (v - g) / v < P.y + .28) return vec4(min(textureLod(uPrev, q, 3.).rgb, vec3(2.)) * .4, .95); // it went in under something low that stands right there, such as a sideboard: it is dark there, and what shows above it is not what the ray meets
      hid = b; cover = v - g; lost = q;
    }
    if (behind) { if (z < cover + .06 + .03 * w) cover = z; else if (dz < (t - hid) * 1.15 + .05) { hit = 1.; break; } } // out again from behind a chair leg, and already past what stands there: it met that while it was hidden
    was = behind ? 1. : -1.; last = t; t += st; st *= 1.23;
  }
  if (hit < .5) {
    vec4 c = uPVP * vec4(P + R * 600., 1.); if (c.w < .08) return vec4(0.); uv = c.xy / c.w * .5 + .5;
    if (uv.x < 0. || uv.y < 0. || uv.x > 1. || uv.y > 1. || texelFetch(uPrev, ivec2(uv * sz), 0).a < 120.) return cover > 0. ? vec4(min(textureLod(uPrev, lost, 3.6).rgb, vec3(2.)), .8) : vec4(0.); // lost behind something: about as bright as its surroundings
    t = 600.; w = c.w;
  }
  vec2 e = smoothstep(vec2(0.), vec2(.09), uv) * smoothstep(vec2(1.), vec2(.91), uv); float lod = min(log2(max(1.9, rough * rough * 1.1 * t / w * sz.y)), 5.);
  // near the edge of a thing the soft look-up would mix in what lies far behind it, in steps like stairs: there only the very point that was met counts
  vec4 c = textureLod(uPrev, uv, lod), o = texelFetch(uPrev, ivec2(clamp(uv * sz + slip, vec2(0.), sz - 1.)), 0); c.rgb = mix(c.rgb, o.rgb, smoothstep(.01, .05, t > 500. ? abs(c.a - o.a) / o.a : abs(c.a - w) / w) * (1. - smoothstep(1.5, 3., lod)));
  return vec4(min(c.rgb, vec3(9.)), e.x * e.y);
}`
export const SSR = PREV + RAY
