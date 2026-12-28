// A mirror on the wall: the room is drawn a second time, as it looks from behind the glass, but only the part of the picture that the mirror covers, and only while it can be seen.
import * as THREE from 'three'

export const REFLECTED = { uMir: { value: null }, uMirOn: { value: 0 }, uMirO: { value: new THREE.Vector3() }, uMirX: { value: new THREE.Vector3(1, 0, 0) }, uMirS: { value: new THREE.Vector2(1, 1) } }
const RIM = 0.022 // how far to the side the ground edge looks, as a share of the picture
// for the glass itself. Seen from behind, left and right change places. The rim is ground at a slant, so there one looks a little to the side
export const GLASS = /* glsl */ ` uniform sampler2D uMir; uniform float uMirOn; uniform vec3 uMirO, uMirX; uniform vec2 uMirS, uMirPx;
vec3 mirrorAt(vec3 P){ vec2 p = vec2(dot(P - uMirO, uMirX), P.y - uMirO.y), q = min(p, uMirS - p); float e = min(q.x, q.y), rim = 1. - smoothstep(.0135, .0150, e); vec2 g = vec2(dFdx(e), dFdy(e)); g /= max(length(g), 1e-6);
  vec2 u = gl_FragCoord.xy * uMirPx - g * rim * ${RIM}; vec3 c = texture2D(uMir, vec2(1. - u.x, u.y)).rgb * vec3(.905,.935,.918); return mix(c, c * 1.12 + .012, rim) + .05 * c * smoothstep(.0035, 0., abs(e - .0145)); }`
const v = new THREE.Vector3(), w = new THREE.Vector4(), q = new THREE.Vector4(), plane = new THREE.Plane(), pv = new THREE.Matrix4(), turn = new THREE.Matrix4(), X = new THREE.Vector3(), Y = new THREE.Vector3(), Z = new THREE.Vector3()
let target = null

export class Mirror {
  constructor(mesh, floor, gl) {
    this.mesh = mesh; this.gl = gl; this.cam = new THREE.PerspectiveCamera(); this.seen = false; this.live = false; this.asked = 0; mesh.renderOrder = 1 // after everything that may stand in front of it
    const p = mesh.geometry.attributes.position, box = new THREE.Box3(); for (let i = 0; i < p.count; i++) box.expandByPoint(v.fromBufferAttribute(p, i)); this.n = new THREE.Vector3().fromBufferAttribute(mesh.geometry.attributes.normal, 0).round()
    for (const e of [box.min, box.max]) e.multiplyScalar(mesh.scale.x).add(mesh.position).setY(e.y + floor); this.o = new THREE.Vector3(); this.x = new THREE.Vector3(Math.abs(this.n.z), 0, Math.abs(this.n.x)); this.size = new THREE.Vector2(box.max.clone().sub(box.min).dot(this.x), box.max.y - box.min.y); this.o.copy(box.min)
    this.corners = [0, 1, 2, 3].map((i) => this.o.clone().addScaledVector(this.x, i & 1 ? this.size.x : 0).setY(i & 2 ? box.max.y : box.min.y))
    // whether any of it shows, or a wall or a door stands in front, is asked of the graphics chip. The answer comes a frame or two later
    mesh.onBeforeRender = () => { if (!this.live || this.asked) return; if (!this.query || !gl.isQuery(this.query)) this.query = gl.createQuery(); gl.beginQuery(gl.ANY_SAMPLES_PASSED_CONSERVATIVE, this.query); this.asked = 1 }
    mesh.onAfterRender = () => { if (this.asked === 1) { gl.endQuery(gl.ANY_SAMPLES_PASSED_CONSERVATIVE); this.asked = 2 } }
  }
  // is it on the screen? cam: the camera of the picture, W and H: its size
  wanted(cam, W, H) {
    const { gl } = this; REFLECTED.uMirOn.value = 0; if (this.asked === 2) { if (!gl.isQuery(this.query)) this.asked = 0; else if (gl.getQueryParameter(this.query, gl.QUERY_RESULT_AVAILABLE)) { this.seen = !!gl.getQueryParameter(this.query, gl.QUERY_RESULT); this.asked = 0 } }
    if (v.copy(cam.position).sub(this.o).dot(this.n) < 0.03) return (this.seen = false)
    pv.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); let a = 1, b = 1, c = -1, d = -1, behind = 0; for (const p of this.corners) { w.set(p.x, p.y, p.z, 1).applyMatrix4(pv); if (w.w < 0.05) { behind++; a = b = -1; c = d = 1; continue } a = Math.min(a, w.x / w.w); c = Math.max(c, w.x / w.w); b = Math.min(b, w.y / w.w); d = Math.max(d, w.y / w.w) }
    if (behind === 4) return (this.seen = false) // it hangs behind your back
    a = Math.max(a, -1); b = Math.max(b, -1); c = Math.min(c, 1); d = Math.min(d, 1); if (c <= a || d <= b) return (this.seen = false); if (!this.seen) return false
    const i = Math.ceil(W * RIM) + 3, j = Math.ceil(H * RIM) + 3, x = Math.max(0, Math.floor((0.5 - c / 2) * W) - i), y = Math.max(0, Math.floor((b / 2 + 0.5) * H) - j); this.part = [x, y, Math.min(W, Math.ceil((0.5 - a / 2) * W) + i) - x, Math.min(H, Math.ceil((d / 2 + 0.5) * H) + j) - y]; this.W = W; this.H = H; return true
  }
  // from here on, everything is drawn into the mirror
  begin(renderer) {
    target ??= new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType }); if (target.width !== this.W || target.height !== this.H) target.setSize(this.W, this.H); target.scissorTest = true; target.scissor.set(...this.part); renderer.setRenderTarget(target); this.mesh.visible = false
  }
  end() { this.mesh.visible = true; REFLECTED.uMir.value = target.texture; REFLECTED.uMirOn.value = 1; REFLECTED.uMirO.value.copy(this.o); REFLECTED.uMirX.value.copy(this.x); REFLECTED.uMirS.value.copy(this.size) }
  // the camera behind the glass. What lies between it and the glass is cut away
  eye(cam) {
    const c = this.cam, flip = (e, s) => e.addScaledVector(this.n, -2 * e.dot(this.n)).multiplyScalar(s); cam.matrixWorld.extractBasis(X, Y, Z); turn.makeBasis(flip(X, -1), flip(Y, 1), flip(Z, 1)); c.quaternion.setFromRotationMatrix(turn); c.position.copy(cam.position).addScaledVector(this.n, -2 * v.copy(cam.position).sub(this.o).dot(this.n)); c.updateMatrixWorld()
    const e = c.projectionMatrix.copy(cam.projectionMatrix).elements; e[8] = -e[8]; plane.setFromNormalAndCoplanarPoint(this.n, this.o).applyMatrix4(c.matrixWorldInverse); w.set(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant)
    q.set((Math.sign(w.x) + e[8]) / e[0], (Math.sign(w.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); w.multiplyScalar(2 / w.dot(q)); e[2] = w.x; e[6] = w.y; e[10] = w.z + 1; e[14] = w.w; c.projectionMatrixInverse.copy(c.projectionMatrix).invert(); return c
  }
}
// its picture takes a good deal of memory: given back when no mirror has been looked at for a while
export function putAway() { target?.dispose(); target = null; REFLECTED.uMir.value = null; REFLECTED.uMirOn.value = 0 }
