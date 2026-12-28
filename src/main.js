import * as THREE from 'three'
import './style.css'
import { PENTHOUSES } from './plans.js'
import { makeSky, loadPhotos, loadSky, setDay, DAY, HOURS } from './sky.js'
import { SunMap, corners } from './sun.js'
import { loadCity, groundOrder } from './city.js'
import { makeTower } from './tower.js'
import { ships } from './ships.js'
import { Home, initHomes, blank, loadFar, homeTime, setLamps, farPx, SOLID, solid, rehearse, panorama } from './home.js'
import { Walk, Trip, EYE, smooth, turn } from './nav.js'
import { PlanView, crownPicker } from './plan.js'
import { Post } from './post.js'
import { REFLECTED, putAway } from './mirror.js'
import { Pace } from './pace.js'
import { SCREEN } from './screen.js'

const $ = (q) => document.querySelector(q), canvas = $('#view'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches || /[?&]calm/.test(location.search)
const phone = () => innerWidth <= 760, byId = (id) => PENTHOUSES.find((p) => p.id === id)
const V = (x, y, z) => new THREE.Vector3(x, z, -y) // plan to world

let renderer
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false }) } catch { $('#load-text').textContent = 'This page needs WebGL 2. Turn on graphics acceleration in your browser, then reload.'; throw new Error('no webgl') }
renderer.autoClear = false; renderer.toneMapping = THREE.NoToneMapping; renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.setClearColor(0x000000, 1)
renderer.debug.checkShaderErrors = import.meta.env.DEV // asking for errors makes the page wait for every shader
const gl = renderer.getContext(), post = new Post(renderer), scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, 1, 0.05, 700), sky = makeSky()
const farRoot = new THREE.Group(), nearRoot = new THREE.Group(); scene.add(farRoot, nearRoot); farRoot.add(sky)

// ---------------------------------------------------------------- state
const S = { view: 'tower', ph: null, space: null, sel: PENTHOUSES[0], hover: null, home: null, walk: null, trip: null, after: null, want: new Set() }
const pose = { x: 0, y: 0, z: 0, yaw: 0, pitch: 0 }, spin = { yaw: 0, pitch: 0 }, orbit = { target: V(0, 0, 222), r: 100, az: -1.95, el: 0.02, vaz: 0, vel: 0, to: null }, zoom = { v: 1, to: 1 }
const STREET = { x: 36.8, y: 43, z: 1.72, yaw: Math.atan2(-10 - 43, 8 - 36.8), pitch: 0.36 }
const ORBITS = { tower: () => ({ target: V(0, 0, 220.5), r: phone() ? 118 : 96, az: -1.92, el: 0.015, rMin: 58, rMax: 190, elMin: -0.18, elMax: 0.6 }), area: () => ({ target: V(0, 0, 215), r: phone() ? 1150 : 820, az: 0.78, el: 0.27, rMin: 260, rMax: 3400, elMin: 0.07, elMax: 1.25 }) }
const ground = []; let city, tower, fleet, far = {}, plan, crown, chips = {}, names = [], ready = false, introT = 0, W = 1, H = 1, lastInput = 0, lastMove = 0

// ---------------------------------------------------------------- start
const prog = { n: 0, of: 18 }, step = (t) => { prog.n++; $('#load b').style.transform = `scaleX(${Math.min(1, prog.n / prog.of)})`; if (t) $('#load-text').textContent = t }
async function start() {
  const gaps = []; let then = 0; requestAnimationFrame(function beat(t) { if (then) gaps.push(t - then); then = t; if (!ready && gaps.length < 400) requestAnimationFrame(beat) })
  // everything is fetched side by side, and the bar moves with every piece that arrives. The graphics chip prepares each piece at once, while the others are still on their way
  const warm = (...list) => { for (const o of list) renderer.compile(o, cam, scene) } // only starts it: asking whether it is done would hold up the downloads
  setDay(address().t ?? 'sunset'); markHour(DAY.now); const homes = initHomes(renderer).then(() => { step(); return Promise.all(PENTHOUSES.map(async (ph) => { far[ph.id] = await loadFar(ph); warm(far[ph.id].group); step() })) })
  let rest; const road = address().h[0] === 'street', pieces = Promise.all([loadCity(warm).then((c) => { city = c; warm(c.group); step('Raising the tower') }), loadPhotos(renderer, step, road).then((f) => (rest = f)), post.load(), homes]); if (road) prog.of += 5; tower = makeTower(PENTHOUSES); fleet = ships(); warm(sky, tower.shaft, tower.crown, tower.street, fleet.group); await pieces; tower.plant(city.trees); rest(treesCame).then(() => (tower.bean.uniforms.uOn.value = 0) /* the bean takes a new look at the street */)
  nearRoot.add(tower.shaft, tower.crown); farRoot.add(tower.street, city.group, fleet.group); for (const { id } of PENTHOUSES) { far[id].lift.value = calm ? 1 : 0; tower.crown.add(far[id].group) } names = city.labels.map(([n, x, y, top]) => { const e = document.createElement('span'); e.textContent = n; $('#tags').append(e); return { e, n, p: V(x, y, top) } }); const homeTag = document.createElement('span'); homeTag.className = 'home'; $('#tags').append(homeTag); names.home = homeTag
  await document.fonts.load('800 100px "Archivo Variable"').catch(() => {}); drawName(); step('Turning on the lights')
  setOrbit(ORBITS.tower(), true); farRoot.traverse((o) => ['zebra', 'pave', 'roads', 'land', 'water', 'sky'].includes(o.name) && ground.push(o)); groundOrder(ground, true); for (const r of [farRoot, nearRoot]) r.updateMatrixWorld(true)
  practice = lessons(); practice.next(); await renderer.compileAsync(scene, cam); setHour(DAY.now); ready = true; introT = 0; move(0, 0); draw(0); await tick() /* the first picture takes the longest, so it is drawn behind the curtain */; learn(500); step(); $('#load').classList.add('off'); document.body.classList.add('ready')
  if (wish) { unhint(); title('', ''); mark(); wish() } else if (!follow()) { title('', ''); mark() } if (early) changeHour(early); addEventListener('hashchange', follow)
  pace.know(gaps); requestAnimationFrame(frame)
}

// whoever clicks before the city is there is taken along as soon as it is
const LOST = 'The city did not load. Check the connection, then reload the page.'; let wish = null, lost = false; function later(f) { if (lost) return hint(LOST); wish = f; hint('Taking you there once the city has loaded', 6e5) }

// an address such as #PH57/kitchen, #street, #area or #tower, with /morning or /night behind it. No address at all means the tower too: that is where the Back button ends
function address() { const h = location.hash.slice(1).split('/').filter(Boolean), t = HOURS.includes(h.at(-1)) ? h.pop() : null; return { h, t } }
function follow() { const { h, t } = address(), to = h[0] ?? 'tower', ph = byId(to); changeHour(t ?? 'sunset'); if (ph) enter(ph, h[1]); else if (to === 'street' || to === 'area' || (to === 'tower' && S.view !== 'tower')) go(to); else return false; return true }

// ---------------------------------------------------------------- screen furniture
function buildUi() {
  plan = new PlanView($('#plan'), (id, at) => goSpace(id, at)); crown = crownPicker($('#homes'), PENTHOUSES, { pick: (p) => pick(p), hover: (p) => setHover(p) })
  const c = document.createElement('div'); c.className = 'chips'; for (const ph of PENTHOUSES) { const b = document.createElement('button'); b.type = 'button'; b.textContent = ph.id.slice(2); b.setAttribute('aria-label', `Penthouse ${ph.id.slice(2)}`); b.onclick = () => pick(ph); c.append(b); chips[ph.id] = b }
  const place = () => { const p = phone(); $('#homes').replaceChildren(p ? c : $('#homes svg') ?? crownSvg); showChip() }, crownSvg = $('#homes svg'); place(); addEventListener('resize', place)
  document.querySelectorAll('#views button').forEach((b) => (b.onclick = () => go(b.dataset.view)))
  $('#enter').onclick = () => enter(S.sel); $('#about-open').onclick = () => $('#about').showModal()
  $('#fold').onclick = () => { const f = document.body.classList.toggle('folded'); $('#fold').textContent = f ? 'Show plan' : 'Hide plan'; $('#fold').setAttribute('aria-expanded', !f) }
  new ResizeObserver(() => plan.draw(false)).observe($('#plan')); select(PENTHOUSES[0])
}
// on a phone the floors are a row that scrolls: keep the chosen one in sight
function showChip() { const b = chips[S.sel?.id], h = $('#homes'); if (b && phone()) h.scrollTo({ left: b.offsetLeft - (h.clientWidth - b.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' }) }
function select(ph) {
  const again = S.sel === ph && plan.ph === ph; S.sel = ph; crown.mark(ph.id); for (const k in chips) { chips[k].classList.toggle('on', k === ph.id); chips[k].setAttribute('aria-pressed', k === ph.id) } showChip(); if (!again) plan.show(ph, !calm)
  $('#card h3').textContent = `Penthouse ${ph.id.slice(2)}`; $('#card-line').textContent = ph.line; $('#card-size').textContent = `${ph.area} m² inside, ${ph.outside} m² outside`
  $('#rooms').replaceChildren(...[...ph.rooms, ...ph.terraces].map((r) => { const li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.textContent = r.name; b.dataset.id = r.id; b.onclick = () => goSpace(r.id); li.append(b); return li }))
}
// a line under the title that fills while a home is on its way
function fill(k) { $('#title').classList.toggle('filling', k != null); if (k != null) $('#title b').style.transform = `scaleX(${k})` }
const LOOK = { S: 'south', N: 'north', E: 'east', W: 'west' }, km = (m) => (m < 950 ? `${Math.round(m / 10) * 10} m` : `${(m / 1000).toFixed(1)} km`)
let titleT; function title(a, b) { const t = $('#title'); if (t.dataset.k === a + b) return; t.dataset.k = a + b; t.classList.add('off'); clearTimeout(titleT); titleT = setTimeout(() => { t.querySelector('h2').textContent = a; t.querySelector('p').textContent = b; if (a) t.classList.remove('off') }, a && t.querySelector('h2').textContent ? 240 : 0) }
function describe(sp) { if (!sp || !S.ph) return; if (sp.type === 'terrace') { const see = S.walk?.spot(sp.id).see, l = city.labels.find((q) => q[0] === see); return title(sp.name, l ? `${l[0]}, ${km(Math.hypot(l[1], l[2]))} away` : `${Math.round(sp.area)} m²`) } title(sp.name, `${Math.round(sp.area)} m²${sp.glass.length ? `, looking ${sp.glass.map((g) => LOOK[g]).join(' and ')}` : ''}`) }
function mark() {
  const inHome = !!S.ph && (S.view === 'inside' || S.view === 'balcony'); document.body.classList.toggle('home', inHome); document.querySelectorAll('#views button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.view === S.view))
  plan.mark(inHome ? S.space : null); if (!inHome) plan.hide(); document.querySelectorAll('#rooms button').forEach((b) => (b.dataset.id === S.space && inHome ? b.setAttribute('aria-current', 'location') : b.removeAttribute('aria-current')))
  const on = $('#rooms [aria-current]'); if (on && phone()) on.scrollIntoView({ block: 'nearest', inline: 'center', behavior: calm ? 'auto' : 'smooth' })
  const to = S.fly && S.sel !== S.ph && S.sel /* on the way to another home */, at = [to ? to.id : inHome ? S.ph.id : S.view === 'tower' ? '' : S.view, inHome && !to && S.space, DAY.now !== 'sunset' && DAY.now].filter(Boolean).join('/'); history.replaceState(null, '', at ? '#' + at : location.pathname + location.search)
}
// ---------------------------------------------------------------- the time of day
let hourTurn = 0, seen = null, early = null
function markHour(t, wait) { document.body.dataset.hour = t; document.querySelectorAll('#hours button').forEach((b) => { b.setAttribute('aria-pressed', b.dataset.hour === t); b.classList.toggle('wait', !!wait && b.dataset.hour === t) }) }
async function changeHour(t) {
  if (!ready) { early = t; return markHour(t, true) } // still loading: remember the choice
  const n = ++hourTurn; unretry(); if (t === DAY.now) return markHour(t); markHour(t, true)
  try {
    await Promise.all([loadSky(renderer, t), ...Object.values(far).map((f) => f.fetch(t)), S.home?.state === 'ready' && S.home.fetchLight(t)]); while (n === hourTurn && S.home?.state === 'ready' && !S.home.lights[t]?.tex) await S.home.fetchLight(t)
  } catch (e) { console.error(e); if (n === hourTurn) { hint('That light did not load. Try again.'); markHour(DAY.now) } return }
  if (n !== hourTurn) return
  if (!document.hidden) post.freeze(); setHour(t); develop(S.view, 1); markHour(t); mark() // the old picture fades out over the new light
}
// the shadows of the city are drawn once: with every home in its place, also the one we may be standing in
function cityShadows() {
  const at = S.ph, off = at && !far[at.id].group.visible, { tree } = tower, stood = tree.visible; if (off) showFar(at, true); if (S.home) S.home.group.visible = false; tree.visible = true /* from high up others are drawn in their place, but the shadows are theirs */
  try { return [new SunMap(2048, 4096).take(renderer, scene, corners(-75, -75, 0, 75, 75, 262), 700), new SunMap(4096, 4096).take(renderer, scene, corners(-1700, -1700, 0, 1700, 1700, 60), 900)] } finally { tree.visible = stood; if (off) showFar(at, false); if (S.home) S.home.group.visible = true }
}
function shade() { seen ??= cityShadows(); const u = DAY.u; u.uSunNear.value = seen[0].map; u.uSunNearM.value.copy(seen[0].matrix); u.uSunFar.value = seen[1].map; u.uSunFarM.value.copy(seen[1].matrix) }
// the pictures of the trees have come: if the shadows were drawn without them, they are drawn again
function treesCame() { if (!seen) return; for (const m of seen) m.dispose(); seen = DAY.u.uSunNear.value = DAY.u.uSunFar.value = null; if (DAY.u.uSunOn.value) { shade(); post.fresh = true } }
// everything is at hand: switch the whole scene over
function setHour(t) {
  setDay(t); setLamps(); tower.light(); for (const f of Object.values(far)) f.apply(t); S.home?.apply(t); post.name.uniforms.gain.value = t === 'morning' ? 2.4 : 1.7
  if (DAY.u.uSunOn.value) { shade(); if (S.home?.state === 'ready') S.home.shadow(renderer, scene) }
  tower.bean.uniforms.uOn.value = 0; SCREEN.uSSR.value = 0; post.fresh = true; probe()
}
document.querySelectorAll('#hours button').forEach((b) => (b.onclick = () => changeHour(b.dataset.hour)))
let hintT; function hint(t, ms = 5200) { const h = $('#hint'); h.textContent = t; h.classList.add('on'); clearTimeout(hintT); hintT = setTimeout(unhint, ms) } function unhint() { $('#hint').classList.remove('on') } const unretry = () => $('#hint').textContent.endsWith('Try again.') && unhint()
// true the first time in a visit, also when the browser is not allowed to remember anything
const told = new Set(); function once(k) { if (told.has(k)) return false; told.add(k); try { if (sessionStorage[k]) return false; sessionStorage[k] = 1 } catch { /* storage is blocked */ } return true }
function setHover(ph) { S.hover = ph; crown?.hover(ph?.id) }
function drawName() { const c = document.createElement('canvas'), two = innerWidth < innerHeight * 0.85; c.width = 2048; c.height = two ? 1100 : 420; const x = c.getContext('2d'); x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillStyle = '#fff'; x.fontStretch = 'expanded'; const put = (t, y, w) => { let s = 600; do { s -= 6; x.font = `800 ${s}px "Archivo Variable"`; } while (x.measureText(t).width > w); x.fillText(t, 1024, y) }; if (two) { x.font = '800 640px "Archivo Variable"'; x.textAlign = 'left'; x.fillText('5', 10, 500); x.textAlign = 'right'; x.fillText('6', 2038, 500); x.textAlign = 'center'; put('LEONARD', 990, 2010) } else put('56 LEONARD', 370, 2020); const t = new THREE.CanvasTexture(c); t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; post.name.uniforms.t.value = t; post.nameAspect = c.width / c.height; post.two = two }

// ---------------------------------------------------------------- moving about
const cur = () => ({ yaw: pose.yaw, pitch: pose.pitch }), here = () => [pose.x, pose.y, pose.z]
const lookAt = (from, t) => { const dx = t[0] - from[0], dy = t[1] - from[1], dz = t[2] - from[2]; return { yaw: Math.atan2(dy, dx), pitch: Math.atan2(dz, Math.hypot(dx, dy)) } }
const orbitPos = (o) => [o.target.x + Math.cos(o.az) * Math.cos(o.el) * o.r, -o.target.z + Math.sin(o.az) * Math.cos(o.el) * o.r, o.target.y + Math.sin(o.el) * o.r]
function setOrbit(o, jump) { Object.assign(orbit, o, { vaz: 0, vel: 0 }); orbit.rTo = o.r; if (jump) { const p = orbitPos(orbit); [pose.x, pose.y, pose.z] = p; Object.assign(pose, lookAt(p, [orbit.target.x, -orbit.target.z, orbit.target.y])) } }
function travel(points, opt, then, drop) {
  const d = S.drop; S.drop = drop; d?.(); zoom.to = 1; spin.yaw = spin.pitch = 0; S.hurry = 1; const mine = (S.latest = {})
  if (calm || opt.cut) { fade(() => { if (S.latest !== mine) return /* a newer trip has begun meanwhile */; const e = points.at(-1), a = typeof opt.aim === 'function' ? opt.aim(e, 1) : opt.aim; Object.assign(pose, { x: e[0], y: e[1], z: e[2] }, a); S.trip = null; then?.() }); return }
  S.trip = new Trip(points, { from: cur(), ...opt }); S.after = then
}
let fading = null; function fade(mid) { fading = { t: 0, mid } }
// the way out: from where you stand, through the nearest terrace door, into the air
function wayOut(clearance = 16) {
  if (!S.walk || !S.ph) return [here()]
  const ph = S.ph, z = ph.z + EYE; let best = null
  for (const t of ph.terraces) { const [o, i, a] = S.walk.door(t), p = S.walk.path(pose.x, pose.y, o[0], o[1]); if (!p) continue; const l = p.reduce((s, q, k) => s + (k ? Math.hypot(q[0] - p[k - 1][0], q[1] - p[k - 1][1]) : 0), 0); if (!best || l < best.l) best = { l, p, o, a, t } }
  if (!best) return [here()]
  const [ux, uy] = [Math.cos(best.a), Math.sin(best.a)], e = best.o; return [here(), ...best.p.slice(1).map((q) => [q[0], q[1], z]), [e[0] + ux * 3.4, e[1] + uy * 3.4, z + 1.2], [e[0] + ux * clearance, e[1] + uy * clearance, z + 4]]
}
// around the building without cutting through it
function around(a, b) { const out = [], A = Math.atan2(a[1], a[0]), B = Math.atan2(b[1], b[0]), d = turn(A, B), n = Math.ceil(Math.abs(d) / 0.6), R = Math.max(34, (Math.hypot(a[0], a[1]) + Math.hypot(b[0], b[1])) / 2); for (let i = 1; i < n; i++) { const k = i / n, q = A + d * k; out.push([Math.cos(q) * R, Math.sin(q) * R, a[2] + (b[2] - a[2]) * k]) } return out }
// from far away into a home: up over the towers, then straight down to the building. Checked against the city's records: without the climb the way can pass through One World Trade Center
function over(a, h) {
  const off = Math.hypot(a[0], a[1]), pts = []; if (off <= 240) return pts
  const at = (r, z) => pts.push([(a[0] / off) * r, (a[1] / off) * r, z]), high = 565, z = Math.max(high, a[2] * 0.6)
  if (a[2] < high && off > 250) at(off, high) // straight up first
  if (off > 550) at(500, z) // keeps the height until close: the trip rounds its corners, a long way down would begin too early
  if (off > 310) at(250, z)
  at(110, h[2] + 50); return pts
}
const flightSpeed = (path, ph) => { const inPlate = (p) => p[0] > ph.plate[0] - 4 && p[0] < ph.plate[2] + 4 && p[1] > ph.plate[1] - 4 && p[1] < ph.plate[3] + 4 && Math.abs(p[2] - ph.z - 3) < 5; return (T) => (s) => (inPlate(T.point(s)) ? 4.2 : 90) }

async function pick(ph) { select(ph); if (S.view === 'inside' || S.view === 'balcony') enter(ph); else { setHover(ph); if (S.view !== 'tower') hint('Choose Step inside, or a room on the plan') } }
async function goSpace(id, at) { if (S.ph !== S.sel || !indoors()) return enter(S.sel, id); const same = S.space === id && at && S.walk.clear(...at) > 0.3; if (same) walkTo(at[0], at[1]); else toSpot(id) }
function toSpot(id) { const s = S.walk.spot(id); probe(id); walkTo(s.x, s.y, { yaw: s.yaw, pitch: s.pitch }, id) } // what the room mirrors is taken before one gets there
// no way on foot to a room that was asked for: the picture fades over to it
function walkTo(x, y, aim, id) {
  const way = S.walk.path(pose.x, pose.y, x, y), p = way ?? (id ? [[pose.x, pose.y], [x, y]] : null); if (!p) return; S.fly = false; const sp = byIdSpace(id) ?? S.walk.space(x, y); S.view = sp?.type === 'terrace' ? 'balcony' : 'inside'; S.space = sp?.id; describe(sp); mark()
  const z = S.ph.z + EYE, L = p.reduce((s, q, k) => s + (k ? Math.hypot(q[0] - p[k - 1][0], q[1] - p[k - 1][1]) : 0), 0), end = aim ?? (L > 0.6 ? { yaw: Math.atan2(y - p.at(-2)[1], x - p.at(-2)[0]), pitch: -0.05 } : cur()); travel(p.map((q) => [q[0], q[1], z]), { aim: end, cut: !way, vmax: Math.min(8, 3.2 + L * 0.17), slow: 1, accel: 1.15, free: (a, b) => S.walk.open(a, b) }, () => probe())
}
const onStreet = (x, y) => (x > 21 && x < 43.4 && y > -150 && y < 160) || (y > 19 && y < 35 && x > -60 && x < 150) || (x > 21 && x < 46 && y > 33 && y < 43)
const roadClear = (a, b) => { for (let i = 0; i <= 40; i++) if (!onStreet(a[0] + ((b[0] - a[0]) * i) / 40, a[1] + ((b[1] - a[1]) * i) / 40)) return false; return true }
const byIdSpace = (id) => S.ph && [...S.ph.rooms, ...S.ph.terraces].find((r) => r.id === id)

// really standing in a home, not on the way to or from one
const indoors = () => !!(S.ph && S.walk && (S.view === 'inside' || S.view === 'balcony') && Math.abs(pose.z - S.ph.z - EYE) < 0.5 && S.walk.at(pose.x, pose.y) & 1)
let entering = 0, coming = null // the home that is on its way, and the room asked for
async function enter(ph, id) {
  if (!ready) { select(ph); return later(() => enter(ph, id)) } unretry()
  if (coming?.ph === ph && coming.turnNo === entering && !coming.lost) { if (id) coming.id = id; return } // already flying there: only the room changes
  const turnNo = ++entering, mine = (coming = { ph, id, turnNo }), again = S.fly; fill(null); select(ph); if (S.ph === ph && indoors()) { coming = null; if (id || again) toSpot(id ?? 'great'); return }
  const wasIn = indoors(), out = wasIn ? wayOut() : [here()], old = S.home
  // start flying straight away and let the rooms load on the way
  const t = ph.terraces.reduce((a, b) => (b.door.room === 'great' || !a ? b : a), null), side = t.door.side, a = { S: -Math.PI / 2, N: Math.PI / 2, E: 0, W: Math.PI }[side], P = ph.plate, at = t.door.at, o = { S: [at, P[1]], N: [at, P[3]], W: [P[0], at], E: [P[2], at] }[side], u = [Math.cos(a), Math.sin(a)], z = ph.z + EYE
  const hold = [o[0] + u[0] * 26, o[1] + u[1] * 26, z + 5], outside = out.at(-1), off = Math.hypot(outside[0], outside[1]), via = over(outside, hold), route = [...out, ...via, ...around(via.at(-1) ?? outside, hold), hold]; S.view = 'inside'; S.space = null; S.fly = true; title(`Penthouse ${ph.id.slice(2)}`, ph.line); mark(); setHover(null)
  const home = old?.ph === ph ? old : new Home(ph); let landed = false, dressed; if (home.state !== 'ready') fill(0); const lp = home.load((k) => turnNo === entering && fill(k), () => { dressed = prepare(home, mine) })
  const hold0 = via.length > 0 /* over the towers the eye stays on the building, not on the way ahead: it would look up into the sky */; const far0 = S.ph; let speed; const T = new Trip(route, { from: cur(), aim: (p) => lookAt(p, [o[0] - u[0] * 4, o[1] - u[1] * 4, z]) }); if (wasIn) speed = flightSpeed(route, far0)(T)
  const arrived = new Promise((r) => travel(route, { aim: (p) => lookAt(p, [o[0] - u[0] * 4, o[1] - u[1] * 4, z]), look: 6, v0: 3, hold: hold0, ...(via.length ? { vmax: Math.max(90, off * 0.6), accel: 2.6, slow: 2.6 } : { vmax: speed ?? 90, accel: 1.4, slow: 1.3 }) }, () => { landed = true; r() }, () => { mine.lost = !landed; r() })) // also settles when another trip replaces this one: then landed stays false
  try { await lp } catch (e) { console.error(e); if (turnNo === entering) { go('tower'); hint(`Penthouse ${ph.id.slice(2)} did not load. Try again.`) } return }
  if (turnNo !== entering) { if (home !== S.home) home.dispose(); return }
  if (!landed) await arrived; await dressed
  try { while (turnNo === entering && home.time !== DAY.now) { const t = DAY.now; await home.fetchLight(t); if (t === DAY.now) home.apply(t) } } catch (e) { console.error(e); landed = false; if (turnNo === entering) { go('tower'); hint(`Penthouse ${ph.id.slice(2)} did not load. Try again.`) } }
  if (turnNo !== entering || !landed) { if (home !== S.home) home.dispose(); if (turnNo === entering) { coming = null; if (S.ph) select(S.ph) } return }
  if (old && old !== home) { showFar(old.ph, true); old.dispose() }
  S.ph = ph; S.home = home; S.walk = home.walk ??= new Walk(ph, home.grid, city.labels); if (!home.group.parent) nearRoot.add(home.group); home.group.updateMatrixWorld(true); showFar(ph, false); if (DAY.u.uSunOn.value && !home.shaded) home.shadow(renderer, scene)
  id = mine.id; if (coming === mine) coming = null
  const goal = id && byIdSpace(id) ? id : 'great', spot = S.walk.spot(goal); probe(goal); probe(t.id); do { await tick(); if (turnNo !== entering) return } while (S.want.size) /* mostly they are there already, see steps */ fill(null)
  const [od, idr] = S.walk.door(t), p = S.walk.path(idr[0], idr[1], spot.x, spot.y) ?? [[spot.x, spot.y]], sp = byIdSpace(goal); S.space = goal; S.view = sp.type === 'terrace' ? 'balcony' : 'inside'
  travel([here(), [o[0] + u[0] * 8, o[1] + u[1] * 8, z + 1.6], [od[0], od[1], z], ...p.map((q) => [q[0], q[1], z])], { aim: { yaw: spot.yaw, pitch: spot.pitch }, vmax: 12, accel: 1.4, slow: 0.62, v0: 2.4 }, () => { S.fly = false; probe(); if (once('hint')) hint(phone() ? 'Drag to look around. Tap the floor to walk.' : 'Drag to look around. Click the floor or use the arrow keys to walk.') })
  describe(sp); mark()
}
// shaders and pictures of a new home are prepared a few steps per frame, see Home.prepare
let coat = null; const tick = () => new Promise(requestAnimationFrame), prepare = (home, trip) => new Promise((done) => { coat?.done(); coat = { trip, done, steps: steps(home, trip) } })
function* steps(home, trip) { const { ph } = home, w = (home.walk ??= new Walk(ph, home.grid, city.labels)); yield 0; yield* w.look([...ph.rooms, ...ph.terraces].some((r) => r.id === trip.id) ? trip.id : 'great'); yield* home.prepare(cam)
  // its shadows, and what the first two rooms mirror. For each step the home stands in the tower for a moment, in place of the rough one that is seen from outside
  const { ph: { terraces } } = home, first = () => [[...ph.rooms, ...terraces].some((r) => r.id === trip.id) ? trip.id : 'great', terraces.reduce((a, b) => (b.door.room === 'great' || !a ? b : a), null).id], staged = (f) => { if (home.group.parent) return f(); nearRoot.add(home.group); home.group.updateMatrixWorld(true); showFar(ph, false); try { return f() } finally { nearRoot.remove(home.group); showFar(ph, true) } }
  if (DAY.u.uSunOn.value) { staged(() => shoot(() => home.shadow(renderer, scene))); yield 6 } taking = null; for (const i of [0, 1]) { const shots = home.capture(scene, first()[i]); let s; while (!(s = staged(() => shoot(() => shots.next()))).done) yield s.value }
}
// What only the homes need, used once before the first flight, while the tower stands still: see rehearse. The last lesson is a panorama, which also shows the street and everything else that cannot be seen from up here
let practice = null, learned = 0
function* lessons() { yield* rehearse(cam); const shots = panorama(scene, V(0, 0, 236)); let s; while (!(s = shoot(() => shots.next())).done) yield s.value; s.value.dispose() }
// for: milliseconds that it may take in one go; without it, one lesson and then a pause
function learn(most) {
  const t = performance.now(), rt = renderer.getRenderTarget(); cam.layers.enable(0); cam.layers.enable(1); post.open() /* where the real things are drawn too: for another kind of picture the driver would translate again */
  try { do { const r = practice.next(); if (r.done) practice = null; else if (r.value === Infinity) return; else learned = performance.now(); if (most) gl.getError() /* waits until the driver is done with it */ } while (most && practice && performance.now() - t < most) } catch (e) { console.error(e); practice = null } finally { renderer.setRenderTarget(rt) }
}
function dress() {
  if (gl.isContextLost()) return // it goes on as soon as the graphics chip is back
  const c = coat, t = performance.now(), most = S.trip ? 6 : 10 /* milliseconds */; let r = { done: true }, given = 0; cam.layers.enable(0); cam.layers.enable(1)
  const live = () => c.trip.turnNo === entering; try { while (live() && !(r = c.steps.next()).done && (given += r.value) + performance.now() - t < most); } catch (e) { console.error(e); r = { done: true } }
  if (r.done || !live()) { coat = null; c.done() }
}
function showFar(ph, on) { if (far[ph.id]) far[ph.id].group.visible = on; tower.skins[ph.id].visible = on }

function go(view) {
  if (!ready) return later(() => go(view)); unretry()
  const inside = indoors(), inHome = inside && S.sel === S.ph // once another home is picked, the buttons mean that one
  if (view === 'inside') return inHome ? (S.view === 'balcony' ? toSpot('great') : null) : enter(S.sel, S.sel.terraces.some((t) => t.id === coming?.id) ? 'great' : undefined)
  if (view === 'balcony') { const ph = inHome ? S.ph : S.sel, ts = ph.terraces, i = ts.findIndex((t) => t.id === S.space && inHome), t = i >= 0 ? ts[(i + 1) % ts.length] : ts[0]; return inHome ? toSpot(t.id) : enter(ph, t.id) }
  if (S.view === view && !S.trip) return
  entering++; fill(null); S.fly = false; const start = inside ? wayOut(view === 'street' ? 14 : 22) : [here()], a = start.at(-1), fromPh = S.ph; S.view = view; S.space = null; setHover(null)
  const opts = { look: 14, accel: 1.6, slow: 1.35, v0: inside ? 1.4 : 3, vmax: 420 }
  if (view === 'street') {
    const top = [33, 12, Math.max(a[2], 120)], e = [STREET.x, STREET.y, STREET.z], r = [...start, ...around(a, top), [35, 15, Math.min(a[2] + 5, 180)], [36, 22, 60], [39, 34, 14], e]; travel(r, { ...opts, look: 26, aim: (p) => (p[2] > 30 ? lookAt(p, [2, 0, p[2] * 0.72]) : { yaw: STREET.yaw, pitch: STREET.pitch }) }, () => { bean(); if (once('road')) hint(phone() ? 'Drag to look up. Tap the road to walk.' : 'Drag to look up. Click the road or use the arrow keys to walk.') }); title('Street', 'Church Street at Leonard Street, Tribeca')
  } else {
    const o = ORBITS[view](); const e = orbitPos(o), mid = around(a, e); const path = [...start, ...(Math.hypot(a[0], a[1]) > 140 && view === 'area' ? [] : mid), e]; if (a[2] < 60) path.splice(1, 0, [38, 30, 60], [44, 40, 150])
    travel(path, { ...opts, aim: (p) => lookAt(p, [o.target.x, -o.target.z, o.target.y]) }, () => setOrbit(o)); title(view === 'area' ? 'Lower Manhattan' : '', view === 'area' ? '21,198 buildings from the city’s own records' : '')
  }
  if (inside) { const T = S.trip; if (T) { const f = flightSpeed(null, fromPh)(T); S.trip = new Trip(T.raw ?? T.p, { from: cur(), aim: T.aim, ...opts, vmax: (s) => Math.min(opts.vmax, f(s)) }) } }
  mark()
}
function probe(id) { if (S.home) S.want.add(id ?? S.space) }
function bean() { const t = tower.bean.uniforms; if (t.uOn.value) return; t.uEnv.value = null; const rt = bean.rt ??= new THREE.WebGLCubeRenderTarget(384, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }), c = new THREE.CubeCamera(0.5, 4000, rt); c.position.set(20, 3, -20); const ssr = SCREEN.uSSR.value; SCREEN.uSSR.value = 0; renderer.setRenderTarget(null); depth(0, 1); groundOrder(ground, false); { const { things, tree } = tower, { crown } = city, was = [things, tree, crown].map((o) => o.visible); things.visible = crown.visible = false; tree.visible = true; /* the trees as one sees them from the street. What stands close to this place would look like a giant in the glass of the tower */ c.update(renderer, scene); [things, tree, crown].forEach((o, i) => (o.visible = was[i])) } groundOrder(ground, true); SCREEN.uSSR.value = ssr; t.uEnv.value = rt.texture; t.uOn.value = 1 }

// ---------------------------------------------------------------- hands
const ptr = new Map(); let down = null, pinch = 0; const ray = new THREE.Raycaster(), box = new THREE.Box3(), hitP = new THREE.Vector3()
const isOrbit = () => (S.view === 'tower' || S.view === 'area') && !S.trip, aimRay = (e) => { const b = canvas.getBoundingClientRect(); ray.setFromCamera({ x: ((e.clientX - b.left) / b.width) * 2 - 1, y: -((e.clientY - b.top) / b.height) * 2 + 1 }, cam) }
const homeUnder = () => { let best = null; for (const ph of PENTHOUSES) { const [x0, y0, x1, y1] = ph.plate; box.min.set(x0, ph.z, -y1); box.max.set(x1, ph.z + ph.f2f, -y0); const p = ray.ray.intersectBox(box, hitP); if (p) { const d = p.distanceTo(ray.ray.origin); if (!best || d < best.d) best = { d, ph } } } return best?.ph ?? null }
const roadUnder = () => { const o = ray.ray.origin, d = ray.ray.direction; if (S.view !== 'street' || d.y > -0.02) return null; const k = -o.y / d.y, x = o.x + d.x * k, y = -(o.z + d.z * k); return k < 60 && onStreet(x, y) ? [x, y] : null }
const floorUnder = () => { if (!S.walk || !(S.view === 'inside' || S.view === 'balcony')) return null; const o = ray.ray.origin, d = ray.ray.direction; if (d.y > -0.04) return null; const k = (S.ph.z - o.y) / d.y, x = o.x + d.x * k, y = -(o.z + d.z * k); if (k > 16) return null; const n = Math.ceil(k / 0.12); for (let i = 4; i < n - 3; i++) { const t = (i / n) * k, g = S.walk.at(o.x + d.x * t, -(o.z + d.z * t)), h = o.y + d.y * t - S.ph.z; if (g & 4 || (g & 2 && h < 0.5)) return null } return S.walk.clear(x, y) > 0.2 ? [x, y] : null }
canvas.addEventListener('pointerdown', (e) => { if (!ready) return; try { canvas.setPointerCapture(e.pointerId) } catch { /* the finger is already up */ } ptr.set(e.pointerId, [e.clientX, e.clientY]); down = { x: e.clientX, y: e.clientY, t: performance.now(), moved: 0, slip: e.pointerType === 'mouse' ? 5 : 11 }; canvas.classList.add('drag'); spin.yaw = spin.pitch = orbit.vaz = orbit.vel = 0; lastInput = performance.now(); if (ptr.size === 2) { const [a, b] = [...ptr.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); down.moved = 99 } })
canvas.addEventListener('pointermove', (e) => {
  if (!ready) return; const p = ptr.get(e.pointerId); if (!p) { if (e.pointerType === 'mouse' && !S.trip) { aimRay(e); if (S.view === 'tower') { const h = homeUnder(); if (h !== S.hover) setHover(h); canvas.classList.toggle('go', !!h) } else canvas.classList.toggle('go', !!(floorUnder() || roadUnder())) } return }
  const dx = e.clientX - p[0], dy = e.clientY - p[1]; ptr.set(e.pointerId, [e.clientX, e.clientY]); lastInput = performance.now()
  if (ptr.size === 2) { const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) zoomBy(pinch / d); pinch = d; return }
  if (down) down.moved = Math.max(down.moved, Math.hypot(e.clientX - down.x, e.clientY - down.y)); if (!down || down.moved < down.slip || S.trip) return // a finger slips a little, that is still a tap
  const k = (cam.fov * Math.PI) / 180 / H; if (isOrbit()) { orbit.az -= dx * 0.0042; orbit.el += dy * 0.0036; orbit.vaz = -dx * 0.0042; orbit.vel = dy * 0.0036 } else { pose.yaw += dx * k; pose.pitch += dy * k; spin.yaw = dx * k; spin.pitch = dy * k }
})
const up = (e) => { if (!ptr.delete(e.pointerId)) return; if (!ptr.size) canvas.classList.remove('drag'); pinch = 0; const tap = e.type === 'pointerup' && down && down.moved < down.slip; if (tap && S.trip) S.hurry = 3.5; else if (tap && performance.now() - down.t < 600) { aimRay(e); if (S.view === 'tower') { const h = homeUnder(); if (h) enter(h) } else { const f = floorUnder(), q = !f && roadUnder(); if (f) walkTo(f[0], f[1]); else if (q) travel([here(), ...(roadClear(here(), q) ? [] : [[32, 27, STREET.z]]), [q[0], q[1], STREET.z]], { aim: { ...cur() }, vmax: 5, slow: 0.8, accel: 1, hold: true }, null) } } if (!ptr.size) down = null }
canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up); canvas.addEventListener('pointerleave', () => S.view === 'tower' && setHover(null))
function zoomBy(f) { if (isOrbit()) orbit.rTo = Math.max(orbit.rMin, Math.min(orbit.rMax, orbit.rTo * f)); else zoom.to = Math.max(0.42, Math.min(1.12, zoom.to * f)); lastInput = performance.now() }
canvas.addEventListener('wheel', (e) => { e.preventDefault(); if (ready && !S.trip) zoomBy(Math.exp(Math.max(-60, Math.min(60, e.deltaY)) * 0.0016)) }, { passive: false })
const keys = new Set(), since = {}, KEY = { ArrowUp: 'f', KeyW: 'f', ArrowDown: 'b', KeyS: 'b', ArrowLeft: 'l', ArrowRight: 'r', KeyA: 'sl', KeyD: 'sr', KeyQ: 'l', KeyE: 'r' }
addEventListener('keydown', (e) => { if (!ready || $('#about').open) return; const k = KEY[e.code]; if (k && !e.ctrlKey && !e.metaKey && !e.altKey) { if (!e.repeat) since[k] = performance.now(); keys.add(k); lastInput = performance.now(); e.preventDefault() } if ((e.key === '+' || e.key === '=') && !e.ctrlKey) zoomBy(0.85); if (e.key === '-' && !e.ctrlKey) zoomBy(1.18) }); addEventListener('keyup', (e) => { const k = KEY[e.code], t = since[k]; if (k) setTimeout(() => since[k] === t && keys.delete(k), Math.max(0, 140 - performance.now() + t)) }); // a quick tap still takes a step
 addEventListener('blur', () => keys.clear())

// ---------------------------------------------------------------- drawing
// After sleep, or when memory runs short, a browser may throw away all that was drawn. What is drawn only once, reflections and the shadows of the sun, then has to be drawn again.
canvas.addEventListener('webglcontextlost', () => { practice = null; hint('One moment, the picture is coming back', 6e5) }); canvas.addEventListener('webglcontextrestored', () => { unhint(); pace.reset(); blank(); seen = null; practice = lessons(); if (ready) setHour(DAY.now) })
const dpr = () => Math.min(devicePixelRatio || 1, 1.5), pace = new Pace(gl)
function resize() { const b = $('#stage').getBoundingClientRect(); W = Math.max(2, Math.round(b.width)); H = Math.max(2, Math.round(b.height)); applySize(); if (post.name.uniforms.t.value && post.two !== innerWidth < innerHeight * 0.85) drawName() }
function applySize() { const d = dpr(), r = d * pace.scale, w = Math.round(W * d), h = Math.round(H * d); if (canvas.width !== w || canvas.height !== h) renderer.setSize(w, h, false); post.size(Math.round(W * r), Math.round(H * r)); cam.aspect = W / H }
const depth = (a, b) => gl.depthRange(a, b)
function lens(near, farD) { cam.near = near; cam.far = farD; cam.updateProjectionMatrix(); const [x, y] = post.jitter, e = cam.projectionMatrix.elements; e[8] += (2 * x) / post.w; e[9] += (2 * y) / post.h; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert() }
function angle() { const a = W / H, base = S.view === 'tower' ? 33 : S.view === 'area' ? 40 : S.view === 'street' ? 62 : 56, hf = S.view === 'tower' ? 30 : S.view === 'area' ? 40 : 58; const v = a < 1.15 ? Math.min(88, Math.max(base, (2 * Math.atan(Math.tan((hf * Math.PI) / 360) / a) * 180) / Math.PI)) : base; lens.fov = (lens.fov ?? v) + (v - (lens.fov ?? v)) * lens.k; if (Math.abs(v - lens.fov) < 0.05) lens.fov = v /* it has to arrive one day: only a picture at rest gets its full quality */; cam.fov = lens.fov * zoom.v }
const dir = new THREE.Vector3(), pt = new THREE.Vector3(); let last = 0, time = 0, beat = 0.016 /* seconds since the last frame */, spare = 0, held = 0 /* when something moved last, apart from the area view turning by itself */
function frame(now) {
  requestAnimationFrame(frame); if (pace.skip(now, lastInput > last)) return; const raw = Math.min(0.25, (now - last) / 1000); last = now; if (document.hidden) return; const dt = Math.min(0.05, raw); time += dt; introT += dt
  const moving = move(dt, now); if (moving || coat) lastMove = now
  if (now - lastMove > 12e4 && spare++ % 2) return // nobody has touched anything for two minutes: half the frames are enough for traffic and fire, and save power
  if (pace.step(raw * 1000, coat || introT < 1 || now - Math.max(learned, taken) < 250 /* something else was prepared a moment ago */, now - held > 500)) applySize(); beat = dt; pace.start(); draw(now); pace.stop()
}
function move(dt, now) {
  let busy = introT < 5 || ptr.size > 0 || now - lastInput < 1500, drift = false; zoom.v += (zoom.to - zoom.v) * (1 - Math.exp(-dt * 9)); if (Math.abs(zoom.to - zoom.v) < 2e-4) zoom.v = zoom.to; lens.k = 1 - Math.exp(-dt * 2.8)
  if (fading) { fading.t += dt / 0.22; if (fading.t >= 1 && fading.mid) { fading.mid(); if (S.view !== 'tower') nameOver.a = 0; fading.mid = null } post.out.uniforms.fade.value = fading.t < 1 ? fading.t : Math.max(0, 2 - fading.t); if (fading.t >= 2) fading = null; busy = true }
  const old = post.out.uniforms.old; if (old.value > 0) { old.value = Math.max(0, old.value - dt / (calm ? 0.3 : 1.3)); busy = true }
  if (S.trip) {
    const T = S.trip, q = T.advance(dt * (S.hurry ?? 1)); busy = true;[pose.x, pose.y, pose.z] = q.pos; const k = 1 - Math.exp(-dt * 7.5); if (q.done) { pose.yaw = q.yaw; pose.pitch = q.pitch } else { pose.yaw += turn(pose.yaw, q.yaw) * k; pose.pitch += (q.pitch - pose.pitch) * k }
    if (q.done && S.trip === T) { S.trip = null; const f = S.after; S.after = null; f?.() }
  } else if (isOrbit()) {
    if (keys.size) { orbit.az += ((keys.has('l') ? -1 : 0) + (keys.has('r') ? 1 : 0)) * dt * 0.7; orbit.el += ((keys.has('f') ? 1 : 0) - (keys.has('b') ? 1 : 0)) * dt * 0.4; busy = true; lastInput = now }
    if (!ptr.size) { orbit.az += orbit.vaz; orbit.el += orbit.vel; const f = Math.exp(-dt * 4.2); orbit.vaz *= f; orbit.vel *= f } orbit.el = Math.max(orbit.elMin, Math.min(orbit.elMax, orbit.el)); orbit.r += (orbit.rTo - orbit.r) * (1 - Math.exp(-dt * 6))
    if (S.view === 'area' && !calm && now - lastInput > 3500) { orbit.az += dt * 0.022; drift = true }
    const intro = S.view === 'tower' && !calm ? 1 - smooth(introT / 4.2) : 0, o = intro ? { ...orbit, target: orbit.target, r: orbit.r * (1 + intro * 0.35), az: orbit.az - intro * 0.45, el: orbit.el - intro * 0.1 } : orbit, p = orbitPos(o);[pose.x, pose.y, pose.z] = p; Object.assign(pose, lookAt(p, [orbit.target.x, -orbit.target.z, orbit.target.y])); if (Math.abs(orbit.rTo - orbit.r) > 0.1) busy = true
  } else {
    if (!ptr.size && (Math.abs(spin.yaw) > 1e-5 || Math.abs(spin.pitch) > 1e-5)) { pose.yaw += spin.yaw; pose.pitch += spin.pitch; const f = Math.exp(-dt * 7); spin.yaw *= f; spin.pitch *= f; busy = true } pose.pitch = Math.max(-1.35, Math.min(1.4, pose.pitch))
    if (keys.size) {
      busy = true; pose.yaw += ((keys.has('l') ? 1 : 0) - (keys.has('r') ? 1 : 0)) * dt * 1.5; const f = (keys.has('f') ? 1 : 0) - (keys.has('b') ? 1 : 0), s = (keys.has('sr') ? 1 : 0) - (keys.has('sl') ? 1 : 0)
      if ((f || s) && S.view === 'street') { const v = 4 * dt, c = Math.cos(pose.yaw), n = Math.sin(pose.yaw), x = pose.x + (c * f + n * s) * v, y = pose.y + (n * f - c * s) * v; if (onStreet(x, y)) { pose.x = x; pose.y = y } else if (onStreet(x, pose.y)) pose.x = x; else if (onStreet(pose.x, y)) pose.y = y }
      if ((f || s) && S.walk && S.view !== 'street' && !S.fly && Math.abs(pose.z - S.ph.z - EYE) < 0.5) { const v = 2.5 * dt, c = Math.cos(pose.yaw), n = Math.sin(pose.yaw), [x, y] = S.walk.step(pose.x, pose.y, (c * f + n * s) * v, (n * f - c * s) * v); pose.x = x; pose.y = y; const sp = S.walk.space(x, y); if (sp && sp.id !== S.space) { S.space = sp.id; S.view = sp.type === 'terrace' ? 'balcony' : 'inside'; describe(sp); mark(); probe() } }
    }
  }
  if (S.view === 'street' && !S.trip && !fading) bean() // does nothing while its picture is up to date
  if (ready) for (const [i, ph] of PENTHOUSES.entries()) { const f = far[ph.id]; if (!f) continue; const hot = S.view === 'tower' && S.hover ? (S.hover === ph ? 1.85 : 0.5) : 1, on = calm ? 1 : smooth((introT - 0.5 - i * 0.2) / 0.55); f.lift.value += (hot * on - f.lift.value) * (1 - Math.exp(-dt * 9)) }
  if (busy) held = now; return busy || drift
}
function draw(now) {
  cam.position.set(pose.x, pose.z, -pose.y); dir.set(Math.cos(pose.yaw) * Math.cos(pose.pitch), Math.sin(pose.pitch), -Math.sin(pose.yaw) * Math.cos(pose.pitch)); cam.lookAt(pt.copy(cam.position).add(dir)); cam.updateMatrixWorld()
  homeTime.value = time; tower.tick(calm ? 17 : time, cam.position.y); farPx.value = (2 * Math.tan((cam.fov * Math.PI) / 360)) / post.h; city.tick(time, post.h / 900, cam.position.y, 1 / farPx.value); if (fleet.group.visible = cam.position.y > 14) fleet.tick(time); angle(); city.look(cam.position, farPx.value); sky.material.uniforms.uTime.value = time
  if (!coat) photograph(now) // never two panoramas at a time: they are taken with the same six pictures
  const high = pose.z > 105 && Math.hypot(pose.x, pose.y) < 175; if (reflected.at && now - reflected.at > 20000) { reflected.at = 0; putAway() } const ty = Math.tan((cam.fov * Math.PI) / 360), sees = S.home?.sight && S.home.group.visible ? S.home : null; post.begin(); scene.matrixWorldAutoUpdate = true; const glass = high ? reflected(now) : null; sees?.look(pose, ty * cam.aspect, ty); sees?.detail(cam.position, (3.2 * ty) / canvas.height /* a point and a half of the screen: the frames are drawn smaller than it */); post.open(); depth(0, 1); if (coat) dress(); else if (practice && !taking && ready && now - lastMove > 600 && performance.now() - learned > 130) learn() /* both are wiped away at once */; renderer.clear()
  if (high) {
    if (glass) glass.live = true; city.only(cam.position, sees && S.home.sight.open); layers((near, far) => { lens(near, far); return cam }, nameOver); city.only(); if (glass) glass.live = false
  } else { lens(pose.z < 90 ? 0.3 : 3, 60000); farRoot.visible = nearRoot.visible = true; cam.layers.enable(0); cam.layers.enable(1); renderer.render(scene, cam) }
  develop(S.view, 1 - Math.exp(-beat * 1.4)); post.settle(pose.x + pose.y * 3.1 + pose.z * 7.7 + pose.yaw * 91 + pose.pitch * 173 + cam.fov * 13 + W * 0.01 + (PENTHOUSES.indexOf(S.hover) + 1) * 0.37, S.view === 'street' /* cars drive through the picture there */); post.finish(time, cam, high ? 0.06 : pose.z < 90 ? 0.3 : 3, high ? 900 : 60000, high); cam.updateProjectionMatrix() /* labels and clicks use the steady picture, not the shifted one */; tags(now); if (S.ph && S.walk && (S.view === 'inside' || S.view === 'balcony') && !S.fly) { plan.at(pose.x, pose.y, pose.yaw, Math.min(0.9, (Math.atan(Math.tan((cam.fov * Math.PI) / 360) * cam.aspect)))); const sp = S.trip && S.walk.space(pose.x, pose.y); if (sp) plan.mark(sp.id); else plan.mark(S.space) }
}
// near things first, so everything they cover is skipped when the city is drawn. eye: gives the camera for a range of distances
function layers(eye, between) {
  let c = eye(0.06, 900); farRoot.visible = false; nearRoot.visible = true; depth(0, 0.5); if (S.home?.group.visible) { c.layers.set(SOLID); scene.overrideMaterial = solid; renderer.render(scene, c); scene.overrideMaterial = null; scene.matrixWorldAutoUpdate = false }
  c.layers.set(0); renderer.render(scene, c); scene.matrixWorldAutoUpdate = false
  c = eye(3, 60000); farRoot.visible = true; nearRoot.visible = false; depth(0.5, 1); renderer.render(scene, c); between?.()
  c = eye(0.06, 900); farRoot.visible = false; nearRoot.visible = true; c.layers.set(1); depth(0, 0.5); renderer.render(scene, c); farRoot.visible = true; depth(0, 1)
}
// the room in its mirror, if that can be seen
function reflected(now) {
  const m = S.home?.state === 'ready' ? S.home.mirror : null; REFLECTED.uMirOn.value = 0; if (m && nearRoot.visible) { lens(0.06, 900); if (m.wanted(cam, post.w, post.h)) { const ssr = SCREEN.uSSR.value; reflected.at = now; SCREEN.uSSR.value = 0; { const { x, z } = m.eye(cam).position, [a, , , b] = m.corners; S.home.show(S.home.sight.through(m.room, [a.x, -a.z, b.x, -b.z], x, -z)); city.only({ x, z }, S.home.sight.open) } m.begin(renderer); depth(0, 1); renderer.clear(); layers((near, far) => { lens(near, far); return m.eye(cam) }); m.end(); city.only(); SCREEN.uSSR.value = ssr } }
  return m
}
// how each view is exposed, which white the film is balanced for, and how strong its colours are
const FILM = {
  sunset: { inside: [1.42, 0.94, 1, 1.1], balcony: [1.4, 0.98, 1, 1.05], tower: [1.35, 1, 1, 1.03], street: [1.55, 1, 1, 1.02], area: [1.7, 1, 1, 1] },
  morning: { inside: [1.9, 1, 1, 1, 1.05], balcony: [1, 1, 1, 1, 1.1], tower: [1, 1, 1, 1, 1.12], street: [2.3, 1.05, 1, 0.93, 0.98], area: [1.05, 1, 1, 1, 1.12] },
  night: { inside: [1.48, 0.93, 1, 1.12], balcony: [1.9, 0.98, 1, 1.05], tower: [1.75, 1, 1, 1.03], street: [1.75, 1, 1, 1.02], area: [2.2, 1, 1, 1] },
}
// how bright a room is on average when it is exposed as above. Darker rooms get a longer exposure and brighter ones a shorter one, but only by a part of the difference: a dark room should stay the darker one
const METER = { sunset: { inside: -2.85, balcony: -3 }, morning: { inside: -2.85, balcony: -2.3 }, night: { inside: -3, balcony: -4.1 } }, EASE = 0.5
function develop(view, k) { const f = FILM[DAY.now][view], w = post.out.uniforms.wb.value, o = post.out.uniforms, aim = METER[DAY.now][view]; if (k === 1) post.quick = true; o.ease.value += ((aim === undefined ? 0 : EASE) - o.ease.value) * k; if (aim !== undefined) o.aim.value += (aim - o.aim.value) * k; post.exposure.value += (f[0] - post.exposure.value) * k; w.x += (f[1] - w.x) * k; w.y += (f[2] - w.y) * k; w.z += (f[3] - w.z) * k; const s = post.out.uniforms.sat; s.value += ((f[4] ?? 1) - s.value) * k }
// The rooms get their panoramas one step per frame: first wherever one is going, the others while nothing moves
let taking = null, taken = 0 // when the last step was
function photograph(now) {
  const h = S.home; if (h?.state !== 'ready' || !h.probes.length) { S.want.clear(); taking = null; return } for (const q of S.want) if (!h.probes.includes(q)) S.want.delete(q)
  if (taking?.home !== h || taking.turn !== h.turn) taking = null; const calmNow = now - lastMove > 500 && !S.fly, next = S.want.values().next().value ?? (calmNow ? h.probes[0] : null); if (!next) return
  taking ??= { home: h, turn: h.turn, shots: h.capture(scene, next) }; taken = now; if (shoot(() => taking.shots.next()).done) taking = null
}
// everything as it has to be for a panorama, and back again
function shoot(f) {
  const ssr = SCREEN.uSSR.value, disc = DAY.u.uDisc.value, rt = renderer.getRenderTarget(), a = farRoot.visible, b = nearRoot.visible, auto = scene.matrixWorldAutoUpdate; DAY.u.uDisc.value = 0 /* the sun itself is added sharply, not from the small picture */; REFLECTED.uMirOn.value = 0; SCREEN.uSSR.value = 0; farRoot.visible = nearRoot.visible = scene.matrixWorldAutoUpdate = true; depth(0, 1); groundOrder(ground, false)
  try { return f() } finally { groundOrder(ground, true); SCREEN.uSSR.value = ssr; DAY.u.uDisc.value = disc; farRoot.visible = a; nearRoot.visible = b; scene.matrixWorldAutoUpdate = auto; renderer.setRenderTarget(rt) }
}
function capture(id) { taking = null; const shots = S.home.capture(scene, id); while (!shoot(() => shots.next()).done); } // all at once
function nameOver() {
  const u = post.name.uniforms, k = S.view === 'tower' ? smooth((introT - 0.2) / 1.6) : 0; nameOver.a = (nameOver.a ?? 0) + ((S.trip && S.view !== 'tower' ? 0 : k) - (nameOver.a ?? 0)) * (1 - Math.exp(-beat * 3.5)); if (nameOver.a < 0.01) return void post.nameAt.set(0, 0, 0, 0)
  const a = W / H, w = a < 0.85 ? 0.94 : Math.min(0.93, (0.62 * post.nameAspect) / a), h = (w * a) / post.nameAspect; pt.set(0, 233, 0).project(cam); u.box.value.set((orbit.az + 1.92) * 0.12 - (2 * post.jitter[0]) / post.w /* pt has the small shift of this frame already */, pt.y + h * (post.two ? (phone() ? -0.5 : 0.02) : 0.42), w, h); u.a.value = nameOver.a; post.nameAt.set(u.box.value.x + (2 * post.jitter[0]) / post.w, u.box.value.y + (2 * post.jitter[1]) / post.h, w * 1.01, h * 1.02) /* where it is without that shift */; renderer.render(post.nameScene, post.cam)
}
// where names of buildings can go: under the page name (on a phone also under the times of day), and not over a title or a button
function room(now) {
  if (now - tags.at < 300 && tags.w === W && tags.h === H) return tags.keep; tags.at = now; tags.w = W; tags.h = H; const s = $('#stage').getBoundingClientRect(), box = (q) => { const e = $(q), b = e.getBoundingClientRect(); return b.width && !e.classList.contains('off') ? [b.left - s.left - 6, b.top - s.top - 2, b.right - s.left + 6, b.bottom - s.top + 2] : null }, hours = box('#hours')
  return (tags.keep = { top: Math.max(54, (box('#head')?.[3] ?? 0) + 2, hours && H > 250 && hours[1] < H * 0.35 ? hours[3] + 2 : 0), boxes: [box('#head'), box('#about-open'), hours, box('#views'), box('#title')].filter(Boolean) })
}
// from a terrace a building is seen past the house, or straight through one room with glass on both sides, but not through walls
function inSight(p) {
  const ph = S.ph; if (S.view !== 'balcony' || !ph) return true; const ox = cam.position.x, oy = -cam.position.z, dx = p.x - ox || 1e-9, dy = -p.z - oy || 1e-9
  const through = ([x0, y0, x1, y1]) => { const a = [(x0 - ox) / dx, (x1 - ox) / dx].sort((m, n) => m - n), b = [(y0 - oy) / dy, (y1 - oy) / dy].sort((m, n) => m - n), k = [Math.max(0, a[0], b[0]), Math.min(1, a[1], b[1])]; return k[0] < k[1] ? k : null }
  if (PENTHOUSES.some((q) => q !== ph && q.floor === ph.floor && through(q.plate))) return false; const k = through(ph.plate); if (!k) return true
  return cam.position.y + (p.y - cam.position.y) * k[1] < ph.z + ph.ceiling && ph.rooms.some((q) => { const m = through(q.r); return m && Math.abs(m[0] - k[0]) + Math.abs(m[1] - k[1]) < 1e-6 })
}
// and not while another tower with a name stands in front of it: the words would seem to belong to that one
function hidden(p) {
  const { x, y, z } = cam.position, dx = p.x - x, dz = p.z - z, l = Math.hypot(dx, dz)
  return names.some(({ p: q }) => { if (q.y < 200) return false; const k = ((q.x - x) * dx + (q.z - z) * dz) / (l * l), off = Math.abs((q.x - x) * dz - (q.z - z) * dx) / l; return k > 0 && k < 0.98 && off < 45 && y + (p.y - y) * k < q.y * 0.75 }) // most of them end in a spire, that hides nothing
}
function tags(now) {
  const show = (S.view === 'area' || S.view === 'balcony') && !S.trip; if (!show && !tags.on && S.view !== 'tower') { if (tags.home) names.home.style.opacity = tags.home = 0; return } tags.on = show
  const used = [], keep = room(now), free = (x, y, w, h) => !keep.boxes.some((b) => x + w > b[0] && x < b[2] && y + h > b[1] && y < b[3]), at = (e, x, y) => (e.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`), px = () => ((pt.x + 1) / 2) * W, py = () => ((1 - pt.y) / 2) * H
  // our own tag: the penthouse under the mouse, or the tower seen from the air. The other names make room for it
  const own = names.home, ph = S.view === 'tower' && !S.trip ? S.hover : null, text = ph ? `Penthouse ${ph.id.slice(2)}` : S.view === 'area' && show ? '56 Leonard Street' : ''
  if (text) {
    if (own.textContent !== text) own.textContent = text; const w = own.offsetWidth
    if (ph) { pt.set((ph.plate[0] + ph.plate[2]) / 2, ph.z + ph.f2f / 2, -(ph.plate[1] + ph.plate[3]) / 2).project(cam); const r = Math.min(W - w - 20, px() + H * 0.3), l = Math.max(12, px() - H * 0.3 - w), y = py() - 14; at(own, ...([[r, y], [l, y], [r, keep.top]].find((q) => free(...q, w, 28)) ?? [r, y])) } else { pt.set(0, 262, 0).project(cam); const y = Math.max(keep.top, py() - 34); at(own, px() - w / 2, y); used.push([px(), y + 4, w]) }
  }
  own.style.opacity = tags.home = text ? 1 : 0
  for (const n of names) {
    const w = (n.w ??= n.e.offsetWidth); let ok = show && pt.copy(n.p).applyMatrix4(cam.matrixWorldInverse).z < 0 /* in front of us, however far */; if (ok) { pt.applyMatrix4(cam.projectionMatrix); ok = Math.abs(pt.x) < 0.94 && pt.y > -0.9 && pt.y < 1.4 && inSight(n.p) && !hidden(n.p) }
    if (ok) { const x = px(), y = Math.max(keep.top, py() - 48); ok = x > w / 2 + 6 && x < W - w / 2 - 6 && free(x - w / 2, y, w, 18) && !used.some((o) => Math.abs(o[0] - x) < (o[2] + w) / 2 + 14 && Math.abs(o[1] - y) < 30); if (ok) { used.push([x, y, w]); at(n.e, x - w / 2, y) } } n.e.style.opacity = ok ? 1 : 0
  }
}
buildUi(); resize(); new ResizeObserver(resize).observe($('#stage'))
start().catch((e) => { console.error(e); lost = true; unhint(); $('#load-text').textContent = LOST })
if (import.meta.env.DEV) {
  const shot = async (name, w = 960, h = 540, fov = null) => { const o = [W, H]; W = w; H = h; renderer.setSize(w, h, false); post.size(w, h); cam.aspect = w / h; const hold = () => { lens.k = fov ? 0 : 1; lens.fov = fov; zoom.v = 1 }; hold(); develop(S.view, 1); for (let i = 0; i < 14; i++) { draw(0); if (i < 4) { await tick() /* whether a mirror shows is only known a frame later */; hold() } } return new Promise((r) => canvas.toBlob((b) => { [W, H] = o; applySize(); fetch(`http://127.0.0.1:5999/${name}`, { method: 'POST', body: b, mode: 'no-cors' }).then(() => r(b.size)) }, 'image/jpeg', 0.9)) }
  const wait = (f, ms = 40000) => new Promise((r, j) => { const t = performance.now(), g = () => (f() ? r() : performance.now() - t > ms ? j(new Error('timeout')) : setTimeout(g, 60)); g() })
  const tour = async (id, only) => { await wait(() => ready); const ph = byId(id); if (S.ph !== ph || !S.walk) { enter(ph, 'great'); await wait(() => S.ph === ph && S.home?.state === 'ready' && !S.trip && !S.fly && !fading) } while (S.home.probes.length) capture(S.home.probes[0]); let i = 0; for (const r of [...ph.rooms, ...ph.terraces]) { const s = S.walk.spot(r.id); i++; if (only && !only.includes(r.id)) continue; S.trip = null; S.view = r.type === 'terrace' ? 'balcony' : 'inside'; S.space = r.id; Object.assign(pose, { x: s.x, y: s.y, z: ph.z + EYE, yaw: s.yaw, pitch: s.pitch }); await shot(`${id}_${String(i - 1).padStart(2, '0')}_${r.id}${DAY.now === 'sunset' ? '' : '_' + DAY.now}.jpg`, 800, 450) } return i }
  const up = async (id, only, pitch = 0.55) => { await wait(() => ready); const ph = byId(id); if (S.ph !== ph || !S.walk) await tour(id, ['none']); for (const r of ph.rooms) { if (only && !only.includes(r.id)) continue; const s = S.walk.spot(r.id); S.trip = null; S.view = 'inside'; S.space = r.id; Object.assign(pose, { x: s.x, y: s.y, z: ph.z + EYE, yaw: s.yaw, pitch }); await shot(`up_${id}_${r.id}_${DAY.now}.jpg`, 800, 450) } }
  const tours = async (ids, only) => { window.done = []; for (const p of ids) { try { await tour(p, only); done.push(p) } catch (e) { done.push(p + ' ' + e.message) } } done.push('END') }
  const look = async (name, room, mat, { from = [1, 0], d = 2, eye = EYE, lift = 0, w = 800, h = 450, fov = null, at } = {}) => { // one thing in a room, seen from a direction
    const b = new THREE.Box3(); for (const m of S.home.rooms[room].group.children) if (m.name === mat) b.expandByObject(m); if (b.isEmpty()) throw new Error('no ' + mat + ' in ' + room); const c = b.getCenter(new THREE.Vector3()); if (at) c.set(at[0], S.ph.z + at[2], -at[1]); while (S.home.probes.length) capture(S.home.probes[0])
    const l = Math.hypot(...from), x = c.x + (from[0] / l) * d, y = -c.z + (from[1] / l) * d, z = S.ph.z + eye; S.trip = null; S.view = S.ph.terraces.some((t) => t.id === room) ? 'balcony' : 'inside'; S.space = room; Object.assign(pose, { x, y, z, yaw: Math.atan2(-c.z - y, c.x - x), pitch: Math.atan2(c.y + lift - z, d) }); await shot(name, w, h, fov); return [b.min.x, -b.max.z, b.min.y - S.ph.z, b.max.x, -b.min.z, b.max.y - S.ph.z].map((v) => +v.toFixed(2)) }
  const stand = async (name, room, from, to, w = 1000, h = 620, fov = null) => { // from one point in a room to another
    while (S.home.probes.length) capture(S.home.probes[0]); const z = S.ph.z + (from[2] ?? EYE), up = S.ph.z + (to[2] ?? EYE) - z, dx = to[0] - from[0], dy = to[1] - from[1]; S.trip = null; S.view = S.ph.terraces.some((t) => t.id === room) ? 'balcony' : 'inside'; S.space = room; Object.assign(pose, { x: from[0], y: from[1], z, yaw: Math.atan2(dy, dx), pitch: Math.atan2(up, Math.hypot(dx, dy)) }); await shot(name, w, h, fov) }
  const shower = async (name, d = 3.4, { dx = 0, dy = 0, ...o } = {}) => { // the shower, from the middle of its bathroom
    const g = S.home.rooms.bath, mat = g.group.children.some((m) => m.name === 'reeded') ? 'reeded' : 'shower', b = new THREE.Box3(); for (const m of g.group.children) if (m.name === mat) b.expandByObject(m); const c = b.getCenter(new THREE.Vector3()), q = g.box, m = { x: (q.min.x + q.max.x) / 2, z: (q.min.z + q.max.z) / 2 }; return look(name, 'bath', mat, { from: [m.x - c.x + dx, c.z - m.z + dy], d, w: 900, h: 600, ...o }) }
  const near = async (name, room, d = 1.15, w = 1100, h = 740) => { // the widest free piece of wall in a room, from as near as you can stand
    const c = S.walk.spot(room), ray = new THREE.Raycaster(), z = S.ph.z + 1.5, at = (x, y, a) => { ray.set(new THREE.Vector3(x, z, -y), new THREE.Vector3(Math.cos(a), 0, -Math.sin(a))); return ray.intersectObject(S.home.group, true)[0] }; let best = null, run = []
    const end = () => { if (run.length) { const q = run[run.length >> 1]; if (!best || run.length * Math.min(3, q.t.distance) > best.k) best = { k: run.length * Math.min(3, q.t.distance), ...q } } run = [] }
    for (let i = 0; i < 90; i++) { const a = (i / 90) * Math.PI * 2, t = at(c.x, c.y, a); if (t && /^wall_(?!slat)/.test(t.object.name)) run.push({ a, t }); else end() } end(); if (!best) throw new Error('no free wall in ' + room)
    const p = best.t.point, nx = Math.round(-Math.cos(best.a) * 1.42), ny = Math.round(-Math.sin(best.a) * 1.42), k = Math.abs(best.t.normal?.x ?? 0) > 0.7 ? [Math.sign(-Math.cos(best.a)), 0] : [0, Math.sign(-Math.sin(best.a))]; if (Math.abs(best.t.normal?.x ?? 0) + Math.abs(best.t.normal?.z ?? 0) < 0.7) [k[0], k[1]] = [nx, ny]
    await stand(name, room, [p.x + k[0] * d + k[1] * 0.5, -p.z + k[1] * d + k[0] * 0.5, 1.6], [p.x, -p.z, 1.45], w, h, 55); return [best.t.object.name, best.t.distance.toFixed(1)]
  }
  const hour = async (t) => { await changeHour(t); post.out.uniforms.old.value = 0 }
  Object.assign(window, { city: () => city, busyWith: () => coat && { turnNo: coat.trip.turnNo, entering, wants: coat.trip.ph.id }, look, stand, near, shower, DAY, hour, setHour, wait, up, tour, tours, S, pose, orbit, cam, scene, renderer, post, FILM, METER, go, enter, goSpace, STREET, PENTHOUSES, ORBITS, setOrbit, shot, tower: () => tower, bean, pace, view: { get scale() { return pace.scale }, set scale(v) { pace.fix = v; applySize() } } })
}
