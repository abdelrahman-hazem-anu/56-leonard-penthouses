// Live reflections: polished floors, stone and wet streets look up what they mirror in the frame that was just drawn.
import * as THREE from 'three'

export const SCREEN = { uPrev: { value: null }, uPVP: { value: new THREE.Matrix4() }, uSSR: { value: 0 }, uTurn: { value: 0 } /* 0 while something moves, then the number of the frame */, uLod: { value: 0 } } // uLod: how much finer the textures may be while the view rests
export const SSR = /* glsl */ `
uniform highp sampler2D uPrev; uniform mat4 uPVP; uniform float uSSR, uTurn;
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
// how far away the picture is at a point: even between its pixels where a surface goes on, so that things seen at a low angle are not met in steps, and exact at the edges of things
float depthAt(vec2 u, vec2 sz){ float n = texelFetch(uPrev, ivec2(u * sz), 0).a, l = textureLod(uPrev, u, 0.).a; return abs(l - n) < .03 * n ? l : n; }
// rgb: what the ray sees, a: how far to trust it. first = length of the first step in metres
vec4 screenRay(vec3 P, vec3 R, float rough, float first){
  if (uSSR < .5) return vec4(0.);
  vec2 here = floor(gl_FragCoord.xy); vec3 dice = fract(vec3(ign(here), ign(here + 17.), ign(here.yx + 5.)) + uTurn * vec3(.54970048, .81917251, .67104361)); // three numbers that fill their range evenly from frame to frame, so the average gets smooth soon
  if (uTurn > 0.) { float a = 6.2832 * dice.y, k = sqrt(dice.z) * (rough * rough * .42 + .003); vec3 s = normalize(vec3(R.z, .02, -R.x)), u = cross(R, s); R = normalize(R + (s * cos(a) + u * sin(a)) * k); } // nothing is perfectly smooth: while the view rests, every frame looks a little to the side, and the average is a soft reflection
  vec2 sz = vec2(textureSize(uPrev, 0)), uv = vec2(0.); float j = dice.x, k0 = uTurn > 0. ? pow(1.23, j) : 1., st = first * k0, t = first * (.35 + (uTurn > 0. ? (k0 - 1.) / .23 : .9 * j)), last = 0., w = 1., hit = 0., was = -1., hid = 0., cover = 0.; vec2 lost = vec2(0.);
  // the steps get longer on the way. While the view rests, each frame begins at another part of the first one, so that all steps together leave no gap: otherwise far reflections get teeth
  for (int i = 0; i < 22; i++) {
    vec4 c = uPVP * vec4(P + R * t, 1.); if (c.w < .08) break; uv = c.xy / c.w * .5 + .5; if (uv.x < 0. || uv.y < 0. || uv.x > 1. || uv.y > 1.) break; w = c.w;
    float z = texelFetch(uPrev, ivec2(uv * sz), 0).a, dz = w - z; bool behind = dz > .004 * w;
    if (behind && was <= 0.) { // it went behind something: find the place, and see whether that is a surface it meets or only the edge of a thing in front
      float a = last, b = t, g = dz, v = w; vec2 q = uv;
      for (int k = 0; k < 5; k++) { float m = (a + b) * .5; vec4 e = uPVP * vec4(P + R * m, 1.); vec2 o = e.xy / e.w * .5 + .5; float h = e.w - depthAt(o, sz); if (h > 0.) { b = m; q = o; v = e.w; g = h; } else a = m; }
      if (g < (b - a) * 2. + .012 * v + .03) { hit = 1.; uv = q; w = v; t = b; break; }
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
  vec4 c = textureLod(uPrev, uv, lod), o = texelFetch(uPrev, ivec2(uv * sz), 0); c.rgb = mix(c.rgb, o.rgb, smoothstep(.01, .05, t > 500. ? abs(c.a - o.a) / o.a : abs(c.a - w) / w) * (1. - smoothstep(1.5, 3., lod)));
  return vec4(min(c.rgb, vec3(9.)), e.x * e.y);
}`
