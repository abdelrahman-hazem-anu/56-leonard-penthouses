// Shadows of the morning sun: the model as the sun sees it, drawn once and then only looked up.
import * as THREE from 'three'
import { DAY, sunOf } from './sky.js'

const plain = new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexShader: 'void main(){ vec4 p = vec4(position, 1.);\n#ifdef USE_INSTANCING\np = instanceMatrix * p;\n#endif\ngl_Position = projectionMatrix * modelViewMatrix * p; }', fragmentShader: 'void main(){ gl_FragColor = vec4(1.); }' })
// leaves are pictures on small cards: only what is painted throws a shadow
export const leaves = (map, cut) => new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { t: { value: map }, k: { value: cut } }, vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec2 u; uniform sampler2D t; uniform float k; void main(){ if (texture2D(t, u).a < k) discard; gl_FragColor = vec4(1.); }' })
const FLAT = ['sky', 'water', 'land', 'roads', 'pave', 'zebra'], HALF = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1)
export class SunMap {
  constructor(w, h) {
    const d = new THREE.DepthTexture(w, h, THREE.UnsignedIntType); d.compareFunction = THREE.LessEqualCompare; d.minFilter = d.magFilter = THREE.LinearFilter
    this.target = new THREE.WebGLRenderTarget(w, h, { format: THREE.RedFormat, depthTexture: d }); this.map = d; this.matrix = new THREE.Matrix4()
  }
  // points: corners of everything that should receive shadows; reach: how far towards the sun something can stand in the way
  take(renderer, scene, points, reach) {
    const max = renderer.capabilities.maxTextureSize; if (this.target.width > max || this.target.height > max) this.target.setSize(Math.min(this.target.width, max), Math.min(this.target.height, max))
    const sun = sunOf('morning'), cam = new THREE.OrthographicCamera(); cam.position.copy(sun).multiplyScalar(1000); cam.lookAt(0, 0, 0); cam.updateMatrixWorld()
    const b = new THREE.Box3().setFromPoints(points.map((p) => p.clone().applyMatrix4(cam.matrixWorldInverse))); Object.assign(cam, { left: b.min.x, right: b.max.x, bottom: b.min.y, top: b.max.y, near: -b.max.z - reach, far: -b.min.z + 1 }); cam.updateProjectionMatrix()
    const kept = [], on = DAY.u.uSunOn.value; scene.traverseVisible((o) => { if (o.isPoints || o.isMesh) kept.push([o, o.material]) })
    for (const [o, m] of kept) { const c = o.userData.cast; if (o.isPoints || c === false || FLAT.includes(o.name) || (!c && m.transparent)) o.visible = false; else o.material = c ?? plain }
    const auto = scene.matrixWorldAutoUpdate; scene.matrixWorldAutoUpdate = true; DAY.u.uSunOn.value = 0
    try { renderer.setRenderTarget(this.target); renderer.clear(); renderer.render(scene, cam) } finally { for (const [o, m] of kept) { o.material = m; o.visible = true } DAY.u.uSunOn.value = on; scene.matrixWorldAutoUpdate = auto; renderer.setRenderTarget(null) }
    this.matrix.copy(HALF).multiply(cam.projectionMatrix).multiply(cam.matrixWorldInverse); return this
  }
  dispose() { this.map.dispose(); this.target.dispose() }
}
export const corners = (x0, y0, z0, x1, y1, z1) => [x0, x1].flatMap((x) => [y0, y1].flatMap((y) => [z0, z1].map((z) => new THREE.Vector3(x, z, -y)))) // plan coordinates to points in the world
