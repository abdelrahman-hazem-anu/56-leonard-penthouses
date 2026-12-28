// Fire as glowing gas in a small box: a row of tongues over a burner that rise, lean, curl and tear off. Every pixel walks through the box and adds up the light on its way.
import * as THREE from 'three'
import { NOISE } from './sky.js'

const box = new THREE.BoxGeometry(1, 1, 1)
const VERTEX = 'uniform vec3 uS; varying vec3 vP, vC; void main(){ vP = position * uS * 2.; vC = cameraPosition - modelMatrix[3].xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(vP, 1.); }'
const FRAGMENT = /* glsl */ `varying vec3 vP, vC; uniform float uT, uK, uDim; uniform vec3 uS; ${NOISE}
  float n3(vec3 p){ float z = floor(p.z), f = p.z - z; f *= f * (3. - 2. * f); vec2 o = z * vec2(37., 17.); return mix(vn(p.xy + o), vn(p.xy + o + vec2(37., 17.)), f); }
  // p in metres: x along the burner, y above it, z across. How much gas burns there
  float gas(vec3 p){
    float h = p.y / (2. * uS.y), a = n3(vec3(p.x * 6.5, p.y * 5. - uT * 1.5, p.z * 5. + uT * .2)) - .5, b = n3(vec3(p.x * 19. + 5., p.y * 13. - uT * 3.2, p.z * 17.)) - .5, along = max(uS.x, uS.z);
    float x = p.x + (a * .15 + b * .05) * (.08 + h), z = p.z + (b * .05 - a * .06) * (.08 + h), s = x / .044, j = floor(s), sum = 0.;
    for (float i = -1.; i < 2.; i++) {
      float n = j + i, r = h21(vec2(n, 3.)), at = (n + .5 + .6 * (r - .5)) * .044, rim = 1. - smoothstep(along - .16, along - .02, abs(at));
      float tall = (.16 + .98 * pow(vn(vec2(n * .47, uT * 1.1)) * .55 + vn(vec2(n * 1.31, uT * (1. + .6 * r) + r * 9.)) * .45, 1.6)) * (.45 + .55 * rim), k = h / tall;
      if (rim <= 0. || k >= 1.) continue;
      float w = .029 * sqrt(1. - k) * (.85 + 1.4 * k * (1. - k)), e = length(vec2(x - at, z * .8 - .012 * (r - .5))) / w;
      sum += smoothstep(1.05, .1, e) * (1. - .5 * k);
    }
    return sum * smoothstep(-.42, .02, b + .30 - .62 * h);
  }
  void main(){
    bool turn = uS.z > uS.x; vec3 o = turn ? vC.zyx : vC, q = turn ? vP.zyx : vP, d = normalize(q - o), half_ = turn ? uS.zyx : uS;
    vec3 inv = 1. / (sign(d + 1e-9) * max(abs(d), vec3(1e-5))), t0 = (-half_ - o) * inv, t1 = (half_ - o) * inv, lo = min(t0, t1), hi = max(t0, t1); float a = max(max(lo.x, lo.y), max(lo.z, 0.)), b = min(hi.x, min(hi.y, hi.z)); if (b <= a) discard;
    float st = (b - a) / 15., t = a + st * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))) + uT * 7.3); vec3 sum = vec3(0.); float left = 1.;
    for (int i = 0; i < 15; i++, t += st) {
      vec3 p = o + d * t; p.y += half_.y; float g = gas(p); if (g < .01) continue;
      vec3 c = mix(mix(vec3(1.,.13,.014), vec3(1.,.40,.075), smoothstep(.05, .5, g)), vec3(1.,.62,.22), smoothstep(.45, 1.15, g)) * smoothstep(.0, .055, p.y) * (1. - .25 * p.y / (2. * half_.y));
      float hide = exp(-g * st * 17.); sum += left * (1. - hide) * (c + vec3(.05,.13,.62) * .30 * exp(-p.y * 38.)); left *= hide; // the gas in front covers a part of the gas behind it
    }
    if (left > .999) discard; gl_FragColor = vec4(sum * 5.4 * (.45 + .55 * uK) * uDim, 1.);
  }`

// p: the corners of the boxes, four numbers each, in parts of s around c. Returns one fire for every box
export function fires(p, c, s, uniforms) {
  const all = []
  for (let i = 0; i < p.length; i += 4) {
    const v = new THREE.Vector3(...[0, 1, 2].map((k) => c[k] + (p[i + k] / 32767) * s)); let b = all.find((b) => b.distanceToPoint(v) < 0.4 || (b.min.distanceTo(v) < 1.75 && b.max.distanceTo(v) < 1.75)); if (!b) all.push((b = new THREE.Box3())); b.expandByPoint(v)
  }
  return all.map((b) => {
    const mesh = new THREE.Mesh(box, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { ...uniforms, uS: { value: b.getSize(new THREE.Vector3()).multiplyScalar(0.5) } }, vertexShader: VERTEX, fragmentShader: FRAGMENT }))
    b.getCenter(mesh.position); mesh.frustumCulled = false; mesh.renderOrder = 2; mesh.name = 'flame'; mesh.layers.set(1); mesh.updateMatrix(); mesh.matrixAutoUpdate = false; return mesh
  })
}
