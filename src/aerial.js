import * as THREE from 'three'
import { bitmap } from './load.js'

// Sharp means in linear RGB, air0 through air4. Tune the response here.
export const AIR = /* glsl */ `
uniform highp sampler2DArray uAirMap;
uniform float uAir;
const vec3 airMid = vec3(.18087,.21016,.16877); // the average colour of the widest photograph
// what brings the average of each photograph to that one (a table with a variable index would be very slow, see KIT in city.js)
vec3 airEven(int i){ return i == 0 ? airMid / vec3(.20049,.21099,.19292) : i == 1 ? airMid / vec3(.21056,.22389,.20212) : i == 2 ? airMid / vec3(.18823,.22422,.18924) : i == 3 ? airMid / vec3(.20755,.23769,.21062) : vec3(1.); }
const vec3 airRoof = vec3(.12825,.12825,.1305); // evening roof albedo
const vec3 airLand = vec3(.145,.1415,.135);     // evening open ground
const vec3 airRoad = vec3(.075,.076,.080);     // evening asphalt
const float airDay = 1.22;                     // morning multiplier
const float airLift = .23;                     // neutral share under dark roof gaps
const vec2 airGrain = vec2(35.,150.);          // metres to fade fine roof grain
const vec2 airEdge = vec2(.74,.97);            // fraction of each radius to crossfade
const vec2 airStreet = vec2(.075,.165);        // street transition in metres per pixel
const vec2 airTown = vec2(1700.,2600.);        // distant lights fade in, metres

// Evaluate derivatives before branching on the surface or the level.
vec2 airDx, airDz;
void airFootprint(vec2 xz){ airDx = dFdx(xz); airDz = dFdy(xz); }
float airCoverage(){ return uAir * smoothstep(airStreet.x, airStreet.y, max(length(airDx),length(airDz))); }
vec3 airSample(vec2 xz, int layer, float radius){
  float scale = .5 / radius;
  return textureGrad(uAirMap, vec3(.5 + xz * scale, float(layer)), airDx * scale, airDz * scale).rgb * airEven(layer);
}
vec3 aerial(vec2 xz){
  float r = length(xz);
  int layer = 0;
  float radius = 230.;
  for(int i=0; i<4; ++i){
    if(r < radius * airEdge.y) break;
    radius *= 3.;
    layer++;
  }
  float blend = smoothstep(airEdge.x, airEdge.y, r / radius);
  if(blend >= 1.) return airMid;
  vec3 a = airSample(xz,layer,radius);
  if(blend > 0.){
    vec3 b = airMid;
    if(layer < 4) b = airSample(xz,layer+1,radius*3.);
    a = mix(a,b,blend);
  }
  return a;
}
vec3 airAlbedo(vec2 xz, vec3 target){
  return aerial(xz) * (target / airMid) * mix(airDay,1.,min(uLamp,1.));
}
`

export function loadAerial(renderer, { uAirMap, uAir }) {
  const size = matchMedia('(pointer: coarse)').matches ? 1024 : 2048
  const frame = () => new Promise(resolve => requestAnimationFrame(resolve))
  let current
  function reset() {
    uAir.value = 0
    uAirMap.value = null
    current?.dispose()
    current = null
  }
  async function start() {
    const gl = renderer.getContext()
    // WebGL keeps its errors in flags. Before the last upload they can stem from
    // anything on the page, such as Three deleting objects of an earlier context
    // after the graphics chip was reset, but a lack of memory always counts.
    // A texture that was never set up properly fails in the last upload too.
    const flags = () => {
      const all = []
      for (let i = 0, e; i < 8 && (e = gl.getError()) !== gl.NO_ERROR; i++) {
        if (e === gl.OUT_OF_MEMORY) throw new Error('not enough graphics memory')
        all.push(e)
      }
      return all
    }
    const map = current = new THREE.DataArrayTexture(null, size, size, 5)
    map.colorSpace = THREE.SRGBColorSpace
    map.magFilter = THREE.LinearFilter
    map.minFilter = THREE.LinearMipmapLinearFilter
    map.anisotropy = 8
    map.generateMipmaps = true
    // Have Three allocate immutable storage only. Generate the chain once after
    // the last bitmap, instead of regenerating all five layers on each upload.
    map.source.dataReady = false
    map.mipmapsAutoUpdate = false
    map.needsUpdate = true
    try {
      for (let i = 0; i < 5; i++) {
        const image = await bitmap('photo/air' + i + '.webp', {
          resizeWidth: size, resizeHeight: size, resizeQuality: 'high', imageOrientation: 'none'
        })
        try {
          await frame()
          if (current !== map || gl.isContextLost()) return
          if (i === 0) renderer.initTexture(map)
          const target = gl.TEXTURE_2D_ARRAY
          renderer.state.bindTexture(target, renderer.properties.get(map).__webglTexture, gl.TEXTURE0)
          if (i === 4) flags()
          try {
            // Row zero is north (-z). ImageBitmaps ignore WebGL's flipY flag.
            gl.texSubImage3D(target, 0, 0, 0, i, size, size, 1, gl.RGBA, gl.UNSIGNED_BYTE, image)
            if (i === 4) {
              gl.generateMipmap(target)
              const bad = flags(); if (bad.length) throw new Error('WebGL texture upload failed (' + bad + ')')
            }
          } finally { renderer.state.unbindTexture() }
        } finally { image.close() }
      }
      uAirMap.value = map
      const begin = await frame()
      while (current === map && uAir.value < 1) {
        const now = await frame()
        if (current === map) uAir.value = Math.min(1, (now - begin) / 450)
      }
    } catch (error) {
      if (current === map) { reset(); console.warn('Aerial photographs', error) }
    }
  }
  renderer.domElement.addEventListener('webglcontextlost', reset)
  renderer.domElement.addEventListener('webglcontextrestored', start)
  start()
}
