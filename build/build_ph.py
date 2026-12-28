# Builds one penthouse, bakes its light with Cycles and writes the web files.
# blender -b --factory-startup --python build_ph.py -- <PH id> <work dir> <out dir> [atlas size] [samples] [threads]
import bpy, mathutils.kdtree, sys, os, json, math, time, re
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from math import pi
from geo import *
import rooms as RM, light
full_speed()
a = sys.argv[sys.argv.index('--') + 1:]
PID, WORK, OUT = a[:3]; SIZE = int(a[3]) if len(a) > 3 else 2048; SPP = int(a[4]) if len(a) > 4 else 160; THREADS = int(a[5]) if len(a) > 5 else 10
HERE = os.path.dirname(os.path.abspath(__file__)); TIMES = json.load(open(f'{HERE}/../src/times.json'))
t0 = time.time(); log = lambda *m: print(f'[{PID} {time.time() - t0:5.0f}s]', *m, flush=True)
ph = next(p for p in json.load(open(f'{WORK}/plans.json')) if p['id'] == PID); MATS = json.load(open(f'{WORK}/materials.json')); th = dict(RM.THEMES[ph['theme']]); H = ph['ceiling']
scale = {k: v.get('s', 1) for k, v in MATS.items()}
lit, vtx, glass, emit, lights = Acc(), Acc(), Acc(), Acc(), []
X0, Y0, X1, Y1 = ph['plate']; HT = 0.075

# ---- furniture library
bpy.ops.wm.read_factory_settings(use_empty=True)
cache = {}; CLOTH[0] = f'{WORK}/cloth'; BOOKS.update(json.load(open(f'{HERE}/books.json')))
SLIM = dict(ceramic_vase_01=5200, ceramic_vase_02=5200, ceramic_vase_03=4200, ceramic_vase_04=4600, brass_vase_03=3600, wooden_bowl_01=3200, wooden_bowl_02=3200, marble_bust_01=8000, horse_statue_01=5000, antique_ceramic_vase_01=6000, brass_goblets=2600, wine_bottles_01=3600, outdoor_table_chair_set_01=6000, pachira_aquatica_01=15000, chess_set=7000)
def smooth_normals(P, tol=0.64):
    """Fresh normals after thinning a mesh: corners share a normal wherever the surface turns by less than 50 degrees."""
    nf = np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0]); nu = nf / (np.linalg.norm(nf, axis=1, keepdims=True) + 1e-20); s = np.ptp(P.reshape(-1, 3), axis=0).max() / 8000
    pid = np.unique(np.round(P.reshape(-1, 3) / s).astype(np.int64), axis=0, return_inverse=True)[1].ravel(); fid = np.repeat(np.arange(len(P)), 3); o = np.argsort(pid, kind='stable'); cnt = np.bincount(pid); st = np.concatenate([[0], np.cumsum(cnt)[:-1]]); out = np.zeros((len(pid), 3))
    for j in range(int(min(cnt.max(), 40))):  # the j-th face around every corner's point
        ok = j < cnt[pid]; f = fid[o[np.minimum(st[pid] + j, len(o) - 1)]]; use = ok & ((nu[f] * nu[fid]).sum(1) > tol); out[use] += nf[f[use]]
    return out / (np.linalg.norm(out, axis=1, keepdims=True) + 1e-20)
def libmesh(name):
    if '#' in name and name not in cache:  # one item of a set, standing on its own
        V, N, U, F, m = libmesh(name.split('#')[0]); of, boxes = single(V, F, axes=(0, 1, 2) if '##' in name else (0, 1)); i = int(name.split('#')[-1]); f = F[of == i]; ids, inv = np.unique(f, return_inverse=True); v = V[ids]; low = v[v[:, 2] < boxes[i][0][2] + 0.002]; cache[name] = (v - [*(low.min(0) + low.max(0))[:2] / 2, boxes[i][0][2]], N[ids], U[ids], inv.reshape(-1, 3), [q for q, k in zip(m, of) if k == i])
    if name not in cache:
        for file in ('lib.blend', 'more.blend'):  # the furniture, the everyday things
            with bpy.data.libraries.load(f'{WORK}/{file}') as (src, dst): dst.objects = [name] if name in src.objects else []
            if name in bpy.data.objects: break
        ob = bpy.data.objects[name]; me = ob.data; me.calc_loop_triangles(); want = SLIM.get(name)
        if want and len(me.loop_triangles) > want:  # small things on tables do not need thousands of triangles
            bpy.context.scene.collection.objects.link(ob); q = ob.modifiers.new('d', 'DECIMATE'); q.ratio = want / len(me.loop_triangles); me = bpy.data.meshes.new_from_object(ob.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.context.scene.collection.objects.unlink(ob); me.calc_loop_triangles()
        nt = len(me.loop_triangles); v = np.empty(len(me.vertices) * 3); me.vertices.foreach_get('co', v); v = v.reshape(-1, 3)
        lp = np.empty(nt * 3, int); me.loop_triangles.foreach_get('loops', lp); vi = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', vi)
        nn = np.empty(len(me.loops) * 3); me.corner_normals.foreach_get('vector', nn); nn = nn.reshape(-1, 3)
        if want: nn[lp] = smooth_normals(v[vi[lp]].reshape(-1, 3, 3))
        uv = np.empty(len(me.loops) * 2); me.uv_layers[0].data.foreach_get('uv', uv); uv = uv.reshape(-1, 2)
        mi = np.empty(nt, int); me.loop_triangles.foreach_get('material_index', mi); clear = file == 'more.blend' and np.array([bool(re.search('glass|_lens$', m.name, re.I)) for m in me.materials])
        if clear is not False and clear[mi].any(): mi, lp = mi[~clear[mi]], lp.reshape(-1, 3)[~clear[mi]].ravel()  # lenses this small: left out, as clear glass is
        names = ['ph_' + re.sub(r'\W', '_', re.sub(r'\.\d+$', '', m.name)) for m in me.materials]
        key = np.column_stack([vi[lp], np.round(nn[lp] * 90).astype(int), np.round(uv[lp] * 4096).astype(int)]); _, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); q = lp[first]
        cache[name] = (v[vi[q]], nn[q], uv[q] * (1, -1) + (0, 1), inv.reshape(-1, 3), [names[i] for i in mi])
    return cache[name]
def lib(name, M, room):
    if abs(np.linalg.det(M[:3, :3])) < 1e-6: return
    V, N, U, F, m = libmesh(name)
    if name in ('mid_century_lounge_chair', 'modern_arm_chair_01', 'outdoor_table_chair_set_01'):
        (ax, ay), (bx, by) = V[:, :2].min(0), V[:, :2].max(0); Pen(lit, vtx, glass, emit, scale, room, np.eye(4)).foot([(ax, ay), (bx, ay), (bx, by), (ax, by)], 0.7, M)
    vtx.add(V, N, U, F, m, room, M)
lib.top = lambda name: float(libmesh(name)[0][:, 2].max())

# ---- shell
W = lambda room: Pen(lit, vtx, glass, emit, scale, room, np.eye(4))
def face(p, side, at, lo, hi, z0, z1, mat, **k):
    """Vertical rectangle on a wall line; side names the wall it belongs to, the face looks into the room."""
    if hi - lo < 0.01 or z1 - z0 < 0.01: return
    o, d = {'W': ((at, lo, z0), (0, hi - lo, 0)), 'E': ((at, hi, z0), (0, lo - hi, 0)), 'S': ((hi, at, z0), (lo - hi, 0, 0)), 'N': ((lo, at, z0), (hi - lo, 0, 0))}[side]; p.quad(mat, o, d, (0, 0, z1 - z0), **k)
def online(side, at, lo, hi):
    """The same wall line as a matrix: x runs along it from 0, -y points into the room."""
    return {'W': T(at, lo) @ RZ(pi / 2), 'E': T(at, hi) @ RZ(-pi / 2), 'S': T(hi, at) @ RZ(pi), 'N': T(lo, at)}[side]
def flows(r, s):
    """Does wall s of room r run straight on in the next open room? For both its ends: by how much the panelling has to be longer to meet the panelling there."""
    out = []; ax = 'x' if s in 'NS' else 'y'; i = 'WSEN'.index(s)
    for e in ((0, 2) if s in 'NS' else (1, 3)):
        near = [o for o in ph['openings'] if o['kind'] == 'open' and o['axis'] == ax and r['id'] in (o['a'], o['b']) and abs(o['at'] - r['r'][e]) < 0.02 and abs(o['hi' if s in 'NE' else 'lo'] - r['r'][i]) < 0.02]
        out.append(HT if any(all(abs(q['r'][i] - r['r'][i]) < 0.02 for q in ph['rooms'] if q['id'] in (o['a'], o['b'])) for o in near) else 0)
    return out
def turns(o, end, r):
    """Where two open rooms meet at an outside corner, the wall of room r has to run on round it, by the thickness of the wall it meets."""
    if o['kind'] != 'open': return False
    sd = ('WE' if o['axis'] == 'y' else 'SN')[end]; i = 'WSEN'.index(sd); q = next(q for q in ph['rooms'] if q['id'] == (o['b'] if r['id'] == o['a'] else o['a'])); e = o['hi' if end else 'lo']
    return abs(q['r'][i] - e) < 0.02 and abs(r['r'][i] - e) > 0.02 and sd not in q['glass']
def dado(p, side, at, lo, hi, z):
    """Painted panelling on the lower part of a wall: base, framed panels and a rail."""
    L = hi - lo
    if L < 0.05: return
    M_ = online(side, at, lo, hi); p.quad('white', (0, -0.007, 0), (L, 0, 0), (0, 0, z), M_); p.trim('white', 0, L, [(0, 0), (0.02, 0), (0.02, 0.125), (0.0165, 0.135), (0.0165, 0.142), (0.007, 0.156)], M_); p.trim('white', 0, L, [(0.007, z - 0.05), (0.013, z - 0.044), (0.016, z - 0.026), (0.0225, z - 0.02), (0.026, z - 0.012), (0.026, z + 0.002), (0.022, z + 0.008), (0, z + 0.009)], M_); n = max(1, round(L / 1.15)); w_ = L / n
    if w_ > 0.42: [p.mould('white', i * w_ + 0.085, 0.235, (i + 1) * w_ - 0.085, z - 0.125, [(0, 0.007), (0.004, 0.017), (0.011, 0.021), (0.019, 0.0175), (0.024, 0.0115), (0.031, 0.007)], M_) for i in range(n)]
OPP = dict(N='S', S='N', E='W', W='E')
dh = lambda k: H if k == 'open' else min(H - 0.45, 3.05) if k == 'wide' else 2.55
core = ph['core']
LOCAL = dict(S=dict(left='W', right='E', back='N', front='S'), N=dict(left='E', right='W', back='S', front='N'), W=dict(left='N', right='S', back='E', front='W'), E=dict(left='S', right='N', back='W', front='E'))
built = []
TRAY = ('tray', 'slat', 'coffer'); PL = 'c_plaster_blue' if th['field'] == 'c_plaster_blue' else 'c_plaster'  # ceilings with a raised middle and hidden light, and the plaster around it
corniced = lambda r: 'dado' in th and r['type'] != 'bath' and th['ceil'] in TRAY and min(r['r'][2] - r['r'][0], r['r'][3] - r['r'][1]) > 3.3
def coffers(p, ax0, ay0, ax1, ay1):
    """Ribs across the raised field, deeper ones along the room, with a small moulding inside every panel."""
    m = th['panel'] if ph['theme'] == 'walnut' else 'white'; w_, d_ = ax1 - ax0, ay1 - ay0; nx, ny = max(2, round(w_ / 1.75)), max(2, round(d_ / 1.75)); b, h = 0.15, 0.13; xs, ys = np.linspace(ax0, ax1, nx + 1), np.linspace(ay0, ay1, ny + 1); long_ = w_ >= d_
    A, B = (ys, xs) if long_ else (xs, ys)
    for c in A[1:-1]: p.box(m, *(((ax0 + ax1) / 2, c) if long_ else (c, (ay0 + ay1) / 2)), H - h, *((w_, b) if long_ else (b, d_)), h, skip='t' + ('lr' if long_ else 'fk'))
    for i in range(len(A) - 1):
        lo, hi = A[i] + (b / 2 if i else 0), A[i + 1] - (b / 2 if i < len(A) - 2 else 0)
        for c in B[1:-1]: p.box(m, *((c, (lo + hi) / 2) if long_ else ((lo + hi) / 2, c)), H - h + 0.012, *((b, hi - lo) if long_ else (hi - lo, b)), h - 0.012, skip='t' + ('fk' if long_ else 'lr'))
        for j in range(len(B) - 1):
            l2, h2 = B[j] + (b / 2 if j else 0), B[j + 1] - (b / 2 if j < len(B) - 2 else 0); (qx0, qx1), (qy0, qy1) = ((l2, h2), (lo, hi)) if long_ else ((lo, hi), (l2, h2)); t = 0.045; z = H - 0.04
            for o_, a_, n_ in (((qx0, qy0), (qx1 - qx0, 0), (0, 1)), ((qx1, qy1), (qx0 - qx1, 0), (0, -1)), ((qx1, qy0), (0, qy1 - qy0), (-1, 0)), ((qx0, qy1), (0, qy0 - qy1), (1, 0))):  # sloping bead between rib and panel
                a_ = np.array([*a_, 0.0]); n_ = np.array([*n_, 0.0]); o_ = np.array([*o_, z]); p.quad(m, o_ + a_, -a_, n_ * t + (0, 0, 0.04), lit=False, seg=0.45)
for ri, r in enumerate(ph['rooms']):
    x0, y0, x1, y1 = r['r']; p = W(r['id']); wet = r['type'] == 'bath'; fl = th['wet'] + ('_slab' if th['wet'][:2] == 's_' else '') if wet else th['floor']; edge = dict(W=(x0, y0, y1), E=(x1, y0, y1), S=(y0, x0, x1), N=(y1, x0, x1)); g = r['glass']
    ins = {s: 0 if s in g else HT for s in 'WESN'}; fx0, fx1, fy0, fy1 = x0 + ins['W'], x1 - ins['E'], y0 + ins['S'], y1 - ins['N']
    p.quad(fl, (fx0, fy0, 0), (fx1 - fx0, 0, 0), (0, fy1 - fy0, 0))
    doors = {s: [] for s in 'WESN'}; gaps = {s: [] for s in 'WESN'}  # gaps: the same openings, as the walls see them
    for o in ph['openings']:
        if r['id'] not in (o['a'], o['b']): continue
        for s in ('WE' if o['axis'] == 'x' else 'SN'):
            if abs(edge[s][0] - o['at']) < 0.01: doors[s].append((o['lo'], o['hi'], o['kind'])); gaps[s].append((o['lo'] + HT * turns(o, 0, r), o['hi'] - HT * turns(o, 1, r), o['kind']))
    sides = {}
    for s in 'WESN':
        at, lo, hi = edge[s]; iw = at + (HT if s in 'WS' else -HT)
        if s in g: sides[s] = dict(kind='glass', doors=[]); continue
        ds = sorted(doors[s]); full = sum(b - a for a, b, k in ds if k == 'open') > 0.85 * (hi - lo); wm = {'concrete': 'wall_form'}.get(th['stone'], th['stone'] + '_slab') if wet else th['wall']
        L0, L1 = lo + (ins['S'] if s in 'WE' else ins['W']), hi - (ins['N'] if s in 'WE' else ins['E']); c = L0
        for a_, b_, k in sorted(gaps[s]):
            face(p, s, iw, c, a_, 0, H, wm); face(p, s, iw, a_, b_, dh(k), H, wm); c = b_
        face(p, s, iw, c, L1, 0, H, wm)
        more = flows(r, s) if 'dado' in th else (0, 0); c = L0 - more[0]
        for a_, b_, k in sorted(gaps[s]) + [(L1 + more[1], L1, 'open')]:
            pad = 0 if k == 'open' else 0.07; lo_ = c; c = b_ + pad  # up to the casing of the next door
            if a_ - pad - lo_ > 0.02 and not wet:
                if 'dado' in th: dado(p, s, iw, lo_, a_ - pad, th['dado'])
                elif 'skirt' in th: M_ = online(s, iw, lo_, a_ - pad); p.quad(th['skirt'], (0, -0.014, 0), (a_ - pad - lo_, 0, 0), (0, 0, 0.09), M_); p.quad(th['skirt'], (0, -0.014, 0.09), (a_ - pad - lo_, 0, 0), (0, 0.014, 0), M_)
            if pad:  # casing round the doorway
                D_, hh_, mc = online(s, iw, a_, b_), dh(k), th.get('casing', th['panel']); [p.box(mc, x, -0.011, 0, 0.07, 0.022, hh_, D_, 'kbt') for x in (-0.035, b_ - a_ + 0.035)]; p.box(mc, (b_ - a_) / 2, -0.011, hh_, b_ - a_ + 0.14, 0.022, 0.07, D_, 'k')
        if corniced(r): p.trim('white', -more[s in 'SE'], L1 - L0 + more[s not in 'SE'], [(0, H - 0.17 - 0.15), (0.012, H - 0.17 - 0.148), (0.018, H - 0.17 - 0.12), (0.03, H - 0.17 - 0.105), (0.05, H - 0.17 - 0.066), (0.085, H - 0.17 - 0.03), (0.1, H - 0.17 - 0.024), (0.104, H - 0.17 - 0.012), (0.116, H - 0.17 - 0.01), (0.118, H - 0.17)], online(s, iw, L0, L1), 0.6, False)  # cornice
        cc = dict(W=core[2] - x0, E=core[0] - x1, S=core[3] - y0, N=core[1] - y1)[s]; ov = min(hi, core[3 if s in 'WE' else 2]) - max(lo, core[1 if s in 'WE' else 0])
        sides[s] = dict(kind='open' if full else 'wall', doors=[(a_, b_) for a_, b_, _ in ds], core=abs(cc) < 0.01 and ov > 1.5)
    built.append((r, sides))
    for s in 'WESN':  # light switches by the doors
        at, lo, hi = edge[s]; iw = at + ((HT + 0.006) if s in 'WS' else -(HT + 0.006))
        for a_, b_, k in doors[s]:
            if k != 'open' and b_ + 0.4 < hi and s not in g: face(p, s, iw, b_ + 0.16, b_ + 0.245, 1.05, 1.17, 'white', lit=False); face(p, s, iw + (0.003 if s in 'WS' else -0.003), b_ + 0.18, b_ + 0.225, 1.075, 1.145, 'lacquer_white', lit=False)
        if s in g:  # warm air comes up through a grille along the glass
            L = hi - lo - 0.9; c = (lo + hi) / 2
            if s in 'WE': x = at + (0.24 if s == 'W' else -0.24); p.quad('grille', (x + 0.06, c - L / 2, 0.003), (0, L, 0), (-0.12, 0, 0))
            else: y = at + (0.24 if s == 'S' else -0.24); p.quad('grille', (c - L / 2, y - 0.06, 0.003), (L, 0, 0), (0, 0.12, 0))
    # ceiling
    w, d = x1 - x0, y1 - y0; cm = PL; st = th['ceil'] if not wet else 'tray'
    if min(w, d) > 3.3 and st in TRAY:
        b, dz = min(0.62, min(w, d) * 0.14), 0.17; zl = H - dz; ix0, ix1, iy0, iy1 = x0 + b, x1 - b, y0 + b, y1 - b
        dn = lambda qx0, qy0, qx1, qy1, z, m=cm: p.quad(m, (qx0, qy1, z), (qx1 - qx0, 0, 0), (0, qy0 - qy1, 0))
        fm = PL if wet else th['field']
        if w >= d: dn(ix0, iy0, ix1, iy1, H, fm)
        else: p.quad(fm, (ix1, iy1, H), (0, iy0 - iy1, 0), (ix0 - ix1, 0, 0))  # slats run along the room
        if st == 'coffer': coffers(p, ix0, iy0, ix1, iy1)
        dn(fx0, fy0, fx1, iy0, zl); dn(fx0, iy1, fx1, fy1, zl); dn(fx0, iy0, ix0, iy1, zl); dn(ix1, iy0, fx1, iy1, zl)
        for s, at, lo, hi in (('E', ix0, iy0, iy1), ('W', ix1, iy0, iy1), ('N', iy0, ix0, ix1), ('S', iy1, ix0, ix1)): face(p, OPP[s], at, lo, hi, zl, H - 0.02, cm);
        for s, at, lo, hi in (('W', ix0 + 0.006, iy0, iy1), ('E', ix1 - 0.006, iy0, iy1), ('S', iy0 + 0.006, ix0, ix1), ('N', iy1 - 0.006, ix0, ix1)):
            face(p, s, at, lo + 0.05, hi - 0.05, zl + 0.05, zl + 0.075, 'glow_cove'); m = (lo + hi) / 2; q = (at, m) if s in 'WE' else (m, at); inn = dict(W=(1, 0), E=(-1, 0), S=(0, 1), N=(0, -1))[s]
            lights.append(('area', (q[0] + inn[0] * 0.05, q[1] + inn[1] * 0.05, zl + 0.07), 11 * (hi - lo), RM.WARM, ((hi - lo) - 0.1, 0.04), dict(aim=(inn[0], inn[1], 0.45), R=np.eye(3), along=(0, 1, 0) if s in 'WE' else (1, 0, 0))))
        spots = [(x, y) for x in np.linspace(x0 + b / 2, x1 - b / 2, max(2, round(w / 1.9))) for y in (y0 + b / 2, y1 - b / 2)] + [(x, y) for y in np.linspace(y0 + b / 2, y1 - b / 2, max(2, round(d / 1.9)))[1:-1] for x in (x0 + b / 2, x1 - b / 2)]; zs = zl
    else:
        tim = st == 'timber' and min(w, d) > 3.3; bm = st == 'beams' and min(w, d) > 3.3; cm = th['field'] if tim or bm else PL; along = w >= d
        if along: p.quad(cm, (fx0, fy1, H), (fx1 - fx0, 0, 0), (0, fy0 - fy1, 0))
        else: p.quad(cm, (fx1, fy1, H), (0, fy0 - fy1, 0), (fx0 - fx1, 0, 0))
        if tim or bm:
            n = max(2, round(max(w, d) / 1.75)); bw, bh = (0.13, 0.26) if tim else (0.2, 0.34); m = th['panel'] if tim else 'blacksteel'
            for i in range(n):
                c = (i + 0.5) / n
                if along: p.box(m, x0 + w * c, (fy0 + fy1) / 2, H - bh, bw, fy1 - fy0, bh, skip='tfk')
                else: p.box(m, (fx0 + fx1) / 2, y0 + d * c, H - bh, fx1 - fx0, bw, bh, skip='tlr')
        n = max(2, round(max(w, d) / 1.75)); k2 = max(1, round(min(w, d) / 2.3)); spots = []
        for i in range(n + 1):
            for j in range(k2): u, v = max(0.06, min(0.94, i / n)), (j + 0.5) / k2; spots.append((x0 + w * u, y0 + d * v) if along else (x0 + w * v, y0 + d * u))
        zs = H
    if not wet and st in TRAY and min(w, d) > 3.3:  # a slot for cool air in the lowered edge, and sprinkler heads
        for s in g[:2]:
            if s in 'WE': x = x0 + b * 0.62 if s == 'W' else x1 - b * 0.62; p.quad('blacksteel', (x - 0.022, y1 - 1.1, zl - 0.002), (0.044, 0, 0), (0, y0 - y1 + 2.2, 0))
            else: y = y0 + b * 0.62 if s == 'S' else y1 - b * 0.62; p.quad('blacksteel', (x0 + 1.1, y + 0.022, zl - 0.002), (x1 - x0 - 2.2, 0, 0), (0, -0.044, 0))
        for x in np.linspace(x0, x1, max(2, round(w / 4)) + 2)[1:-1]: p.cyl('white', x, (y0 + y1) / 2 + 0.6, H - 0.008, 0.042, 0.008, 16, caps='b')
    for x, y in spots:
        A = W(r['id']); A.cyl('blacksteel', x, y, zs - 0.012, 0.055, 0.012, 14, caps='b'); A.quad('glow_warm', (x - 0.032, y + 0.032, zs - 0.0135), (0.064, 0, 0), (0, -0.064, 0)); lights.append(('spot', (x, y, zs - 0.02), (30 if H < 5 else 44) * (1.5 if st in TRAY else 3.4), RM.SOFT, 0.04, dict(aim=(0, 0, -1), angle=1.75, R=np.eye(3))))

# door linings
for o in ph['openings']:
    if o['kind'] == 'open':  # rooms that flow together: close the seam in the floor and the ceiling
        p = W(o['a']); lo, hi, at = o['lo'], o['hi'], o['at']; e = HT + 0.002; c = th['field'] if th['ceil'] in ('timber', 'beams') else PL; zc = H - (0.17 if th['ceil'] in TRAY else 0)
        if o['axis'] == 'x': p.quad(th['floor'], (at - e, lo, 0.0005), (2 * e, 0, 0), (0, hi - lo, 0)); p.quad(c, (at - e, hi, zc - 0.0005), (2 * e, 0, 0), (0, lo - hi, 0))
        else: p.quad(th['floor'], (lo, at - e, 0.0005), (hi - lo, 0, 0), (0, 2 * e, 0)); p.quad(c, (lo, at + e, zc - 0.0005), (hi - lo, 0, 0), (0, -2 * e, 0))
        if all(corniced(r) for r in ph['rooms'] if r['id'] in (o['a'], o['b'])):  # the cornices on both sides make a beam: close it underneath
            if o['axis'] == 'x': p.quad('white', (at - HT, hi, zc - 0.15), (2 * HT, 0, 0), (0, lo - hi, 0))
            else: p.quad('white', (lo, at + HT, zc - 0.15), (hi - lo, 0, 0), (0, -2 * HT, 0))
        for end, sg, sd in ((lo, 1, 'W' if o['axis'] == 'y' else 'S'), (hi, -1, 'E' if o['axis'] == 'y' else 'N')):  # and the seam in the walls it runs into
            hit = [r for r in ph['rooms'] if r['id'] in (o['a'], o['b']) and abs(r['r'][{'W': 0, 'S': 1, 'E': 2, 'N': 3}[sd]] - end) < 0.02]
            if any(sd in r['glass'] for r in hit): continue
            face(p, sd, end + sg * (HT if hit else 0), at - e, at + e, 0, H, th['wall'])
            if 'dado' in th and len(hit) < 2: face(p, sd, end + sg * ((HT if hit else 0) + 0.007), at - e, at + e, 0, th['dado'], 'white')
        continue
    p = W(o['a']); lo, hi, at, h = o['lo'], o['hi'], o['at'], dh(o['kind']); m = th.get('casing', th['panel']); e = HT + 0.012
    if o['axis'] == 'x': p.quad(m, (at + e, lo, 0), (-2 * e, 0, 0), (0, 0, h)); p.quad(m, (at - e, hi, 0), (2 * e, 0, 0), (0, 0, h)); p.quad(m, (at - e, hi, h), (2 * e, 0, 0), (0, lo - hi, 0)); p.quad(th['floor'], (at - e, lo, 0.001), (2 * e, 0, 0), (0, hi - lo, 0))
    else: p.quad(m, (lo, at - e, 0), (0, 2 * e, 0), (0, 0, h)); p.quad(m, (hi, at + e, 0), (0, -2 * e, 0), (0, 0, h)); p.quad(m, (lo, at + e, h), (hi - lo, 0, 0), (0, -2 * e, 0)); p.quad(th['floor'], (lo, at - e, 0.001), (hi - lo, 0, 0), (0, 2 * e, 0))

# window wall
def windows(side):
    at = dict(W=X0, E=X1, S=Y0, N=Y1)[side]; v = side in 'WE'; q = -1 if side in 'ES'[0:1] + 'N' else 1; inward = 1 if side in 'WS' else -1
    for r in ph['rooms']:
        if side not in r['glass']: continue
        lo, hi = (r['r'][1], r['r'][3]) if v else (r['r'][0], r['r'][2]); p = W(r['id']); gap = None
        for t in ph['terraces']:
            if t['door']['room'] == r['id'] and t['door']['side'] == side: gap = (t['door']['at'] - t['door']['width'] / 2, t['door']['at'] + t['door']['width'] / 2)
        cuts = sorted({lo, hi, *(gap or ())}); xs = [lo]
        for a_, b_ in zip(cuts, cuts[1:]):
            n = 1 if gap and abs(a_ - gap[0]) < 1e-6 else max(1, round((b_ - a_) / 2.05)); xs += [a_ + (b_ - a_) * (i + 1) / n for i in range(n)]
        def bar(c, z, L, h, dp=0.13, m='frame'):  # c = centre along the wall
            y = at + inward * dp / 2; p.soft(m, y if v else c, c if v else y, z, dp if v else L, L if v else dp, h, 0.004, seg=0.7)
        zh = min(H - 0.5, 3.0)
        for x in xs: bar(max(lo + 0.03, min(hi - 0.03, x)), 0, 0.06, H)
        for a_, b_ in zip(xs, xs[1:]):
            c, L = (a_ + b_) / 2, b_ - a_; isgap = gap and a_ >= gap[0] - 1e-6 and b_ <= gap[1] + 1e-6; bar(c, H - 0.09, L, 0.09); y = at + inward * 0.05
            if isgap: bar(c, zh, L, 0.07); face(p, side, y, a_, b_, zh + 0.07, H - 0.09, 'pane', lit=False); bar(c, -0.004, L, 0.012, 0.16); continue
            bar(c, 0, L, 0.07); face(p, side, y, a_, b_, 0.07, H - 0.09, 'pane', lit=False)
        if gap:  # the open leaf, slid over the next pane
            g0 = gap[0] - 0.9 if gap[0] - 0.9 > lo + 0.2 else None
for s in 'WESN':
    if s != ph.get('party'): windows(s)
# round concrete columns where partitions meet the glass
seen, POSTS = set(), []
for r in ph['rooms']:
    for s in r['glass']:
        for e in (0, 1):
            v = s in 'WE'; c = r['r'][1 + 2 * e] if v else r['r'][2 * e]
            if min(abs(c - (Y0 if v else X0)), abs(c - (Y1 if v else X1))) < 0.5 or (s, round(c, 2)) in seen: continue
            seen.add((s, round(c, 2))); at = dict(W=X0 + 0.75, E=X1 - 0.75, S=Y0 + 0.75, N=Y1 - 0.75)[s]; p = W(r['id']); x, y = (at, c) if v else (c, at); POSTS.append((x, y))
            for i in range(9): p.lathe('concrete', [(0.29, H * i / 9), (0.29, H * (i + 0.5) / 9), (0.29, H * (i + 1) / 9)], x, y, 0, 26)

# ---- furniture
BASE = dict(S=lambda r: T((r[0] + r[2]) / 2, r[1]), N=lambda r: T((r[0] + r[2]) / 2, r[3]) @ RZ(pi), W=lambda r: T(r[0], (r[1] + r[3]) / 2) @ RZ(-pi / 2), E=lambda r: T(r[2], (r[1] + r[3]) / 2) @ RZ(pi / 2))
for i, (r, sides) in enumerate(built):
    f = r['front']; q = r['r']; v = f in 'WE'; w, d = (q[3] - q[1], q[2] - q[0]) if v else (q[2] - q[0], q[3] - q[1]); B = BASE[f](q); inv = np.linalg.inv(B); L = {}
    for k, s in LOCAL[f].items():
        sd = dict(sides[s]); out = []
        for lo, hi in sd['doors']:
            pts = [(dict(W=q[0], E=q[2])[s], t) if s in 'WE' else (t, dict(S=q[1], N=q[3])[s]) for t in (lo, hi)]; c = [(inv @ (x, y, 0, 1))[0 if k in ('front', 'back') else 1] for x, y in pts]; out.append((min(c), max(c)))
        sd['doors'] = out; L[k] = sd
    pen = Pen(lit, vtx, glass, emit, scale, r['id'], B); R = RM.Room(pen, ph, r, th, L, w, d, H, lights, lib, sum(map(ord, PID)) + i * 7)
    R.posts = [tuple((inv @ (x, y, 0, 1))[:2].tolist()) for x, y in POSTS]
    try: R.furnish()
    except Exception as e: import traceback; traceback.print_exc(); log('ROOM FAILED', r['id'], e); sys.exit(1)  # never publish a half-furnished home

# ---- terraces
allr = [t_['r'] for t in ph['terraces'] for t_ in t['parts']]
inside = lambda x, y: (X0 < x < X1 and Y0 < y < Y1) or any(q[0] < x < q[2] and q[1] < y < q[3] for q in allr)
deck = {'concrete': 'paver', 'gallery': 'f_limestone', 'coast': 'f_limestone', 'ink': 'paver', 'rosewood': 's_travertine_slab', 'saddle': 'deck'}.get(ph['theme'], 'deck')
for t in ph['terraces']:
    p = W(t['id'])
    for i, part in enumerate(t['parts']):
        x0, y0, x1, y1 = part['r']; s = part['side']; v = s in 'WE'; p.quad(deck, *(((x0, y0, -0.02), (x1 - x0, 0, 0), (0, y1 - y0, 0)) if not v else ((x1, y0, -0.02), (0, y1 - y0, 0), (x0 - x1, 0, 0))))
        for sd, at, lo, hi in (('W', x0, y0, y1), ('E', x1, y0, y1), ('S', y0, x0, x1), ('N', y1, x0, x1)):
            br = sorted({lo, hi, *[c for q in allr + [ph['plate']] for c in ((q[1], q[3]) if sd in 'WE' else (q[0], q[2])) if lo < c < hi]}); o = -0.05 if sd in 'WS' else 0.05; run = []
            for a_, b_ in zip(br, br[1:]):
                m = (a_ + b_) / 2
                if inside(*((at + o, m) if sd in 'WE' else (m, at + o))): continue
                if run and abs(run[-1][1] - a_) < 1e-6: run[-1][1] = b_
                else: run.append([a_, b_])
            for a_, b_ in run:
                n = max(1, round((b_ - a_) / 1.6)); y = at - o * 0.8; gx = lambda c, z, L, h, dp, m: p.soft(m, *((y, c) if sd in 'WE' else (c, y)), z, *((dp, L) if sd in 'WE' else (L, dp)), h, 0.004, seg=0.6)
                gx((a_ + b_) / 2, 1.08, b_ - a_, 0.035, 0.06, 'w_oak' if th['metal'] == 'brass' else 'blacksteel'); gx((a_ + b_) / 2, -0.02, b_ - a_, 0.09, 0.05, 'frame')
                for j in range(n):
                    lo, hi = a_ + (b_ - a_) * j / n + 0.008, a_ + (b_ - a_) * (j + 1) / n - 0.008; face(p, sd, y, lo, hi, 0.07, 1.08, 'guard', lit=False); [p.box('glass_edge', x, 0, 0.07, 0.004, 0.017, 1.01, online(sd, y, lo, hi), 'bt', lit=False, seg=0.5) for x in (0.002, hi - lo - 0.002)]  # polished ends of the glass
        c = ((x0 + x1) / 2, (y0 + y1) / 2); B = dict(S=T(c[0], y1) @ RZ(pi), N=T(c[0], y0), E=T(x0, c[1]) @ RZ(-pi / 2), W=T(x1, c[1]) @ RZ(pi / 2))[s]; L, D = (y1 - y0, x1 - x0) if v else (x1 - x0, y1 - y0)
        R = RM.Room(Pen(lit, vtx, glass, emit, scale, t['id'], B), ph, dict(id=t['id'], type='terrace'), th, {}, L, D, H, lights, lib, 90 + i)
        RM.terrace(R, i, L, D if i == 0 else min(D, 2.4) if L < 8 else D, None, th['out'])
        # light washing the terrace from the soffit line of the rooms
        for j in range(max(1, round(L / 3))): u = (j + 0.5) * L / max(1, round(L / 3)) - L / 2; R.light('spot', u, 0.12, H - 0.3, 26, RM.SOFT, 0.05, aim=(0, 0.35, -1), angle=1.5)
if os.environ.get('PLAN'): json.dump([f for f in sorted(FOOT, key=lambda f: (f[1] != 'r', f[2]))], open(f'{OUT}/{PID}.plan.json', 'w'), separators=(',', ':')); sys.exit(0)
log('geometry', 'lit', lit.n, 'vtx', vtx.n, 'glass', glass.n, 'lights', len(lights))
if os.environ.get('SHAPES'): np.savez(f'{OUT}/{PID}_shapes.npz', **{f'{k}{i_}': v_ for k, q in dict(lit=lit, vtx=vtx, glass=glass, emit=emit).items() for i_, v_ in enumerate(q.arrays())}); sys.exit(0)  # only the shapes, to move small things in a home that is already lit (shapes.py)

# ---- pack the flat faces into one light atlas: every one of them is a rectangle of four vertices
V, N, U, F, M, Rm = lit.arrays(); nq = len(V) // 4; Q = V.reshape(nq, 4, 3); la = np.linalg.norm(Q[:, 1] - Q[:, 0], axis=1); lb = np.linalg.norm(Q[:, 2] - Q[:, 0], axis=1)
rot = lb > la; big, sml = np.maximum(la, lb), np.minimum(la, lb)
def pack(den):
    w = np.maximum(3, np.ceil(big * den) + 1).astype(int); h = np.maximum(3, np.ceil(sml * den) + 1).astype(int); w = np.minimum(w, SIZE - 4); od = np.lexsort((-w, -h)); pos = np.zeros((nq, 2), int); x = y = row = 1; shelves = []
    for i in od:
        ww, hh = w[i] + 2, h[i] + 2
        for s in shelves:  # drop small ones into gaps left on earlier shelves
            if hh <= s[1] and s[2] + ww <= SIZE: pos[i] = (s[2], s[0]); s[2] += ww; break
        else:
            if y + hh > SIZE: return None
            shelves.append([y, hh, 1 + ww]); pos[i] = (1, y); y += hh
    return w, h, pos
lo, hi, best = 5, 90, None
for _ in range(11):
    m = (lo + hi) / 2; r = pack(m)
    if r: best, lo, den = r, m, m
    else: hi = m
TOUCH = os.environ.get('TOUCH') and dict(np.load(f'{WORK}/{PID}_bake.npz'))
if TOUCH:  # touching up a home that is already lit: the same density as before, so that the light of unchanged walls can be copied point by point
    Q0 = TOUCH['lit0'].reshape(-1, 4, 3); T0 = np.stack([TOUCH['lit6'][:, 0], 1 - TOUCH['lit6'][:, 1]], 1).reshape(-1, 4, 2) * SIZE; at0 = np.round(T0.min(1) - 0.2).astype(int); wh0 = np.round(T0.max(1) + 0.2).astype(int) - at0; l0 = np.maximum(np.linalg.norm(Q0[:, 1] - Q0[:, 0], axis=1), np.linalg.norm(Q0[:, 2] - Q0[:, 0], axis=1)); k = (wh0[:, 0] > 3) & (wh0[:, 0] < SIZE - 4)
    m = (((wh0[k, 0] - 2) / l0[k]).max() + ((wh0[k, 0] - 1) / l0[k]).min()) / 2; r = pack(m)
    if r: best, den = r, m
w, h, pos = best; span = np.column_stack([w, h]); e = 0.2; u0, u1 = (pos[:, 0] + e) / SIZE, (pos[:, 0] + w - e) / SIZE; v0, v1 = (pos[:, 1] + e) / SIZE, (pos[:, 1] + h - e) / SIZE
U2 = np.zeros((nq, 4, 2)); a_ = ~rot
for k, (i, j) in enumerate(((0, 0), (1, 0), (0, 1), (1, 1))): s, t = np.where(a_, i, j), np.where(a_, j, i); U2[:, k, 0] = np.where(s, u1, u0); U2[:, k, 1] = np.where(t, v1, v0)
U2 = U2.reshape(-1, 2); log('atlas', SIZE, 'quads', nq, 'texels per metre %.1f' % den)

# ---- Blender scene
bmat = {}
def bm(name):
    if name not in bmat:
        m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); o = nt.nodes.new('ShaderNodeOutputMaterial'); d = nt.nodes.new('ShaderNodeBsdfDiffuse'); c = MATS.get(name, {}).get('avg', [0.5, 0.45, 0.4]); mt = MATS.get(name, {}).get('metal', 0); d.inputs[0].default_value = (*[min(0.86, q * (0.75 if mt > 0.5 else 1)) for q in c], 1); nt.links.new(d.outputs[0], o.inputs[0]); bmat[name] = m
    return bmat[name]
def mesh(name, V, N, F, M):
    me = bpy.data.meshes.new(name); me.from_pydata(V, [], F.tolist()); names, idx = np.unique(M, return_inverse=True)
    for n in names: me.materials.append(bm(str(n)))
    me.polygons.foreach_set('material_index', idx.astype(np.int32)); me.polygons.foreach_set('use_smooth', np.ones(len(F), bool)); me.normals_split_custom_set_from_vertices(N.tolist()); me.update(); ob = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(ob); return ob
sc = bpy.context.scene; oL = mesh('lit', V, N, F, M); VV, VN, VU, VF, VM, VR = vtx.arrays(); oV = mesh('vtx', VV, VN, VF, VM)
uv = oL.data.uv_layers.new(name='L'); uv.data.foreach_set('uv', U2[F.ravel()].astype(np.float32).ravel()); oL.data.uv_layers.active = uv
img = bpy.data.images.new('atlas', SIZE, SIZE, alpha=False, float_buffer=True); img.colorspace_settings.name = 'Non-Color'
for m in oL.data.materials: nt = m.node_tree; n = nt.nodes.new('ShaderNodeTexImage'); n.image = img; nt.nodes.active = n
oV.data.color_attributes.new('L', 'FLOAT_COLOR', 'POINT'); oV.data.color_attributes.active_color_index = 0
def block(z, up):  # keeps light from sneaking between floors
    me = bpy.data.meshes.new('b'); me.from_pydata([(X0, Y0, z), (X1, Y0, z), (X1, Y1, z), (X0, Y1, z)], [], [(0, 1, 2, 3)]); me.materials.append(bm('concrete')); sc.collection.objects.link(bpy.data.objects.new('b', me))
block(H + 0.03, 1); block(-0.05, 0)
for q in json.load(open(f'{WORK}/plans.json')):  # the floors above and below keep sky and sun off this one, as they do on the tower
    dz = q['z'] - ph['z']
    if q['id'] == PID or not -12 < dz < 24: continue
    for (bx0, by0, bx1, by1), hs in [(q['plate'], (-0.06, -0.45, q['ceiling'] + 0.05))] + [(p_['r'], (-0.06, -0.45)) for t_ in q['terraces'] for p_ in t_['parts']]:
        for h_ in hs: me = bpy.data.meshes.new('b'); me.from_pydata([(bx0, by0, dz + h_), (bx1, by0, dz + h_), (bx1, by1, dz + h_), (bx0, by1, dz + h_)], [], [(0, 1, 2, 3)]); me.materials.append(bm('concrete')); sc.collection.objects.link(bpy.data.objects.new('b', me))
GAIN = dict(noir=1.5, concrete=1.45, walnut=1.3, rosewood=1.35, saddle=1.25, ink=1.15).get(ph['theme'], 1.0)
import mathutils
LAMPS = []
for k, pos_, power, col, size, opt in lights:
    if k == 'spot': l = bpy.data.lights.new('l', 'SPOT'); l.spot_size = opt.get('angle', 1.4); l.spot_blend = 0.75; l.shadow_soft_size = size
    elif k == 'area': l = bpy.data.lights.new('l', 'AREA'); l.shape = 'RECTANGLE'; l.size, l.size_y = size
    else: l = bpy.data.lights.new('l', 'POINT'); l.shadow_soft_size = size
    l.energy = power * GAIN; l.color = col; ob = bpy.data.objects.new('l', l); ob.location = pos_
    if 'aim' in opt:
        d = mathutils.Vector(opt['R'] @ np.array(opt['aim'], float)).normalized()
        if 'along' in opt: z = -d; x = mathutils.Vector(opt['along']); x = (x - z * x.dot(z)).normalized(); y = z.cross(x); ob.rotation_euler = mathutils.Matrix((x, y, z)).transposed().to_euler()
        else: ob.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
    sc.collection.objects.link(ob); LAMPS.append(ob)
# the two skies that light the rooms, same colours as the site: x east, y north of the street grid
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; hw, hh = 256, 128; wn, wl = w.node_tree.nodes, w.node_tree.links
c = lambda *q: np.array(q)[None, None]
def environment(colour):  # Blender's equirectangular image: the middle column looks along +X, further right turns towards -Y (checked by looking at it through a camera)
    ang = ((np.arange(hw) + 0.5) / hw - 0.5) * 2 * pi; lat = (np.arange(hh) + 0.5) / hh * pi - pi / 2; X, Z = np.meshgrid(np.cos(ang), np.sin(lat)); Y, C_ = np.meshgrid(np.sin(-ang), np.cos(lat)); sky = colour(X * C_, Y * C_, Z)
    im = bpy.data.images.new('sky', hw, hh, float_buffer=True); im.colorspace_settings.name = 'Non-Color'; im.pixels.foreach_set(np.concatenate([sky, np.ones((hh, hw, 1))], 2).astype(np.float32).ravel()); im.pack(); n = wn.new('ShaderNodeTexEnvironment'); n.image = im; return n
def evening(dx, dy, dz):  # the sun went down in the west-south-west
    t = np.clip(dz, 0, 1)[..., None]; west = np.clip(-(dx * 0.95 + dy * 0.31), 0, 1)[..., None]; sky = c(0.30, 0.42, 0.62) * (1 - t) ** 5 + c(0.045, 0.14, 0.40) * (1 - (1 - t) ** 5) * (1 - 0.55 * t); sky = sky + c(1.0, 0.42, 0.16) * west ** 3 * np.exp(-t * 7) * 0.9
    return np.where(dz[..., None] < 0, c(0.09, 0.08, 0.085), sky) * 0.85
def morning(dx, dy, dz):  # the very picture that hangs outside
    T_ = TIMES['morning']; im = bpy.data.images.load(os.path.abspath(f'{HERE}/../public/photo/{T_["sky"]}')); im.colorspace_settings.name = 'Non-Color'; im.scale(640, 128); q = np.empty(640 * 128 * 4, np.float32); im.pixels.foreach_get(q); q = q.reshape(128, 640, 4)[..., :3]; q = np.where(q <= 0.04045, q / 12.92, ((q + 0.055) / 1.055) ** 2.4)
    u = (np.arctan2(dx, dy) / (2 * pi) + T_['skyTurn']) % 1; v = np.clip(np.arcsin(np.clip(dz, 0, 1)) * 0.7957747, 0, 1); return np.where(dz[..., None] < 0, c(*T_['ground']), q[np.minimum((v * 128).astype(int), 127), np.minimum((u * 640).astype(int), 639)] * c(*T_['skyGain']))
SKIES = dict(evening=environment(evening), morning=environment(morning)); BG = wn['Background']
az_, el_ = (math.radians(v) for v in TIMES['morning']['sun']); toward = mathutils.Vector((math.sin(az_) * math.cos(el_), math.cos(az_) * math.cos(el_), math.sin(el_)))
l = bpy.data.lights.new('sun', 'SUN'); l.angle = 0.0093; l.energy = max(TIMES['morning']['sunlight']); l.color = [v / l.energy for v in TIMES['morning']['sunlight']]; SUN = bpy.data.objects.new('sun', l); SUN.rotation_euler = toward.to_track_quat('Z', 'Y').to_euler(); sc.collection.objects.link(SUN)
def shine(lamps, sky, sun):
    for ob in LAMPS: ob.hide_render = not lamps
    SUN.hide_render = not sun; BG.inputs[1].default_value = 1 if sky else 0
    if sky: wl.new(SKIES[sky].outputs[0], BG.inputs[0])
sc.render.engine = 'CYCLES'; cy = sc.cycles; cy.device = 'CPU'; cy.samples = SPP; cy.max_bounces = 7; cy.diffuse_bounces = 6; cy.use_adaptive_sampling = False; cy.sample_clamp_indirect = 4; cy.caustics_reflective = cy.caustics_refractive = False; sc.render.threads_mode = 'FIXED'; sc.render.threads = THREADS
if os.environ.get('PREVIEW'):  # quick look through Blender's own camera instead of baking
    shine(1, 'evening', 0); bpy.ops.wm.save_as_mainfile(filepath=f'{WORK}/{PID}.blend'); log('saved preview scene')
    sys.exit(0)
def bake(ob, target, parts):
    bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active = ob
    bpy.ops.object.bake(type='DIFFUSE', pass_filter=parts, target=target, margin=2, margin_type='EXTEND', use_clear=True)
def read(ob, n): q = np.empty(n * 4, np.float32); ob.data.color_attributes['L'].data.foreach_get('color', q); return np.maximum(q.reshape(-1, 4)[:, :3], 0)
# hanging cloth is lit from behind too: folds turn over, and thin cloth lets light through
one = np.zeros(len(VV), bool)
for a_, n_ in vtx.sheets: one[a_:a_ + n_] = True
if one.any():
    of = one[VF[:, 0]]; at_ = np.cumsum(one) - 1; oR = mesh('rest', VV, VN, VF[~of], VM[~of]); oB = mesh('backs', VV[one], -VN[one], at_[VF[of]][:, ::-1], VM[of]); oB.data.color_attributes.new('L', 'FLOAT_COLOR', 'POINT'); oB.data.color_attributes.active_color_index = 0; oR.hide_render = oB.hide_render = True
    TH = np.zeros(int(one.sum())); TH[at_[VF[of]].ravel()] = np.repeat([MATS.get(m_, {}).get('thin', 0.04) for m_ in VM[of].tolist()], 3)  # how much light each cloth lets through
    HUNG = np.zeros(int(one.sum()), bool); HUNG[at_[VF[of]].ravel()] = np.repeat([m_.startswith('curtain') for m_ in VM[of].tolist()], 3); both = lambda front, back: np.where(HUNG[:, None], front + back * TH[:, None], np.maximum(front, back * 0.92))  # a curtain shows its front, with a little light from behind it; a throw that folds over shows either side
# denoise through the compositor (Intel Open Image Denoise)
def denoise(px):
    s2 = bpy.data.scenes.get('dn')
    if not s2:
        s2 = bpy.data.scenes.new('dn'); s2.render.resolution_x = s2.render.resolution_y = SIZE; s2.render.resolution_percentage = 100; g = bpy.data.node_groups.new('dn', 'CompositorNodeTree'); s2.compositing_node_group = g; g.interface.new_socket('Image', in_out='OUTPUT', socket_type='NodeSocketColor')
        i, d, o = g.nodes.new('CompositorNodeImage'), g.nodes.new('CompositorNodeDenoise'), g.nodes.new('NodeGroupOutput'); i.name = 'in'; g.links.new(i.outputs[0], d.inputs['Image']); g.links.new(d.outputs[0], o.inputs[0]); cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); s2.collection.objects.link(cam); s2.camera = cam
        s2.render.engine = 'CYCLES'; s2.cycles.samples = 1; s2.render.image_settings.file_format = 'OPEN_EXR'; s2.render.image_settings.color_depth = '32'; s2.render.filepath = f'{WORK}/{PID}_dn.exr'
    im = bpy.data.images.new('noisy', SIZE, SIZE, float_buffer=True); im.colorspace_settings.name = 'Non-Color'; q = None
    try:
        im.pixels.foreach_set(px); im.pack(); s2.compositing_node_group.nodes['in'].image = im; bpy.ops.render.render(write_still=True, scene='dn')
        q = bpy.data.images.load(f'{WORK}/{PID}_dn.exr', check_existing=False); q.colorspace_settings.name = 'Non-Color'; b = np.empty(SIZE * SIZE * 4, np.float32); q.pixels.foreach_get(b); return b.reshape(SIZE, SIZE, 4)[..., :3].copy()
    finally:
        for g_ in (q, im):
            if g_: bpy.data.images.remove(g_)
# evens out sampling noise between neighbouring points: freely where they are close together, gently where they are far apart
ed = np.concatenate([VF[:, [0, 1]], VF[:, [1, 2]], VF[:, [2, 0]]]); ed = np.concatenate([ed, ed[:, ::-1]]); nl = np.linalg.norm(VV[ed[:, 0]] - VV[ed[:, 1]], axis=1); same = np.clip((VN[ed[:, 0]] * VN[ed[:, 1]]).sum(1), 0, 1) ** 4; ew = same * np.exp(-(nl / 0.05) ** 2) + 1e-6; ef = same * np.exp(-(nl / 0.25) ** 2) + 1e-6; nf = np.bincount(ed[:, 0], ef, len(VV)); wide_ = (np.bincount(ed[:, 0], ew, len(VV)) <= 0.02) & (nf > 0.05); key = np.unique(np.round(np.column_stack([VV, VN * 0.2]) * 500).astype(int), axis=0, return_inverse=True)[1].ravel()
# points of cloth that lie under another piece, such as the duvet under a throw. Nobody sees them, but they are black, and smoothing would rub that black into the cloth beside them
from mathutils.bvhtree import BVHTree
of_ = np.empty(len(VV), VM.dtype); of_[VF.ravel()] = np.repeat(VM, 3); fabric = np.array([m_.startswith(('bedlinen', 'linen', 'velvet', 'boucle', 'wool', 'leather')) for m_ in of_.tolist()]) & ~one
tree = BVHTree.FromPolygons(np.concatenate([VV, V]).tolist(), np.concatenate([VF, F + len(VV)]).tolist(), epsilon=0.0); rays = np.random.default_rng(3).normal(size=(24, 3)); rays /= np.linalg.norm(rays, axis=1)[:, None]
def free_ways(i, *far):  # of 24 ways out of a point: how many are free for so many metres
    d_ = rays + VN[i] * 1.02; d_ /= np.linalg.norm(d_, axis=1)[:, None]; o_ = (VV[i] + VN[i] * 0.0015).tolist(); hit = [tree.ray_cast(o_, q_, max(far))[3] for q_ in d_.tolist()]; return [sum(t_ is None or t_ > f_ for t_ in hit) for f_ in far]
FREE = np.full((len(VV), 2), 24, np.uint8); k = np.flatnonzero(fabric); FREE[k] = [free_ways(i, 0.04, 0.1) for i in k.tolist()]; hid = FREE[:, 0] < 3; log('points of cloth', int(fabric.sum()), 'of which covered', int(hid.sum()))
def uncover(L):  # they take over the light of the nearest open points, a little weaker
    n = int(key.max()) + 1; c_ = np.bincount(key); X = np.stack([np.bincount(key, L[:, k]) / c_ for k in range(3)], 1); known = np.bincount(key, ~hid) > 0; a, b = key[ed[:, 0]], key[ed[:, 1]]; k = ~known[a]; a, b, w_ = a[k], b[k], ef[k]
    for turn in range(200):
        k = known[b] & ~known[a]
        if not k.any(): break
        m_ = np.bincount(a[k], w_[k], n); new = m_ > 0; X[new] = np.stack([np.bincount(a[k], X[b[k], i] * w_[k], n)[new] / m_[new] for i in range(3)], 1) * (0.97 if turn else 0.8); known |= new
    return np.where(hid[:, None], np.maximum(L, X[key]), L)
def even(L):
    L = uncover(L)
    n_ = np.bincount(ed[:, 0], ew, len(L)); cnt = np.bincount(key); around = lambda L, w_, n: np.stack([np.bincount(ed[:, 0], L[ed[:, 1], k] * w_, len(L)) / np.maximum(n, 1e-9) for k in range(3)], 1)
    for _ in range(4): L = np.where(n_[:, None] > 0.02, np.maximum(L, around(L, ew, n_) * 0.45), L)  # points buried in a neighbouring piece would drag a black smudge across the cloth: keep them near the points around them
    for _ in range(9): L = np.stack([np.bincount(key, L[:, k]) / cnt for k in range(3)], 1)[key]; L = np.where(n_[:, None] > 0.02, L * 0.55 + around(L, ew, n_) * 0.45, np.where(wide_[:, None], L * 0.8 + around(L, ef, nf) * 0.2, L))
    return L
def along(L):  # mouldings: their ends sit inside other mouldings and turn black, and a moulding should not flicker along its length
    for a_, n_ in vtx.runs:
        q = L[a_:a_ + n_]
        for _ in range(2):
            if n_ > 2: q[1:-1] = np.maximum(q[1:-1], 0.25 * (q[:-2] + q[2:]))
            if n_ > 3: q[0], q[-1] = np.maximum(q[0], q[1] * 0.85), np.maximum(q[-1], q[-2] * 0.85); q[1:-1] = 0.25 * (q[:-2] + q[2:]) + 0.5 * q[1:-1]
    return L
# every light by itself, so that each time of day can be mixed from them later (light.py)
ALL, PASSES = {'DIRECT', 'INDIRECT'}, {}
# the last two numbers: samples for walls and for furniture, as a share of the samples asked for. Many small lamps need the most, daylight is smooth
LIGHTS = (('lamps', (1, None, 0), ALL, 1, 1), ('evening', (0, 'evening', 0), ALL, 0.6, 0.35), ('morning', (0, 'morning', 0), ALL, 0.8, 0.4), ('bounce', (0, None, 1), {'INDIRECT'}, 0.6, 0.4), ('beam', (0, None, 1), {'DIRECT'}, 0.2, 0.15))  # bounce: sunlight after its first hit; beam: the hit itself, drawn live inside and only baked for the view from outside
if TOUCH:  # lights only what is new, what stands near a change, and the points that stayed black although nothing stands in front of them. Everything else keeps its light
    old = TOUCH; names = {m_: i_ for i_, m_ in enumerate(np.unique(np.concatenate([old['vtx4'], VM])))}
    # which wall, floor or picture was this before? The same place and finish; another painting in the same frame counts as the same, and so does the same stone with joints in it
    f0, f1 = (np.where(np.char.startswith(q_.astype(str), 'art_'), 'art', np.char.replace(q_.astype(str), '_slab', '')) for q_ in (old['lit4'][::2], M[::2])); D_ = np.abs(Q0.astype(np.float32)[:, None] - Q.astype(np.float32)[None]).max((2, 3)) + 9 * (f0[:, None] != f1[None]); src = D_.argmin(0); fresh, lost = D_.min(0) > 0.08, D_.min(1) > 0.08; high = lambda Q_, n_: (n_.reshape(-1, 4, 3)[:, 0, 2] > 0.9) & (Q_[..., 2].min(1) > 2.2)  # nobody sees the tops of high cupboards
    # and which point? The same place, direction and finish; if there are several, in the same order
    def tell(P_, N_, F_, M_): m_ = np.full(len(P_), -1); m_[F_.ravel()] = np.repeat([names[q_] for q_ in M_], 3); return np.column_stack([np.round(P_ * 20000), np.round(N_ * 50), m_]).astype(np.int64)
    n0 = len(old['vtx0']); key_ = np.unique(np.concatenate([tell(old['vtx0'], old['vtx1'], old['vtx3'], old['vtx4']), tell(VV, VN, VF, VM)]), axis=0, return_inverse=True)[1].ravel(); k0, k1 = key_[:n0], key_[n0:]; cnt_ = np.bincount(k0, minlength=key_.max() + 1); st_ = np.concatenate([[0], np.cumsum(cnt_)[:-1]]); o0, o1 = np.argsort(k0, kind='stable'), np.argsort(k1, kind='stable')
    first = np.concatenate([[True], k1[o1][1:] != k1[o1][:-1]]); nth = np.empty(len(k1), int); nth[o1] = np.arange(len(k1)) - np.maximum.accumulate(np.where(first, np.arange(len(k1)), 0)); moved = cnt_[k1] == 0; was = np.where(moved, 0, o0[np.minimum(st_[k1] + np.minimum(nth, np.maximum(cnt_[k1], 1) - 1), n0 - 1)])
    finer = 'FINER' in os.environ; much = 0.4 if finer else 0.2  # FINER=1: things were only given more points and stand where they stood, so the walls around them keep their light
    if (moved & ~one).mean() > much or (la * lb)[fresh].sum() > 0.2 * (la * lb).sum(): log('FAILED: too much is new (%d of %d points, %.0f m2 of walls), this home has to be baked again' % (moved.sum(), len(VV), (la * lb)[fresh].sum())); sys.exit(1)
    def tree_of(P_): t_ = mathutils.kdtree.KDTree(len(P_)); [t_.insert(p_, i) for i, p_ in enumerate(P_.tolist())]; t_.balance(); return t_
    kd = tree_of(old['vtx0']); was[moved] = [kd.find(p_)[1] for p_ in VV[moved].tolist()]; left = np.bincount(k1, minlength=key_.max() + 1)[k0] == 0
    # the places where something changed, one point for every 5 cm
    def spread(Q_): g_ = [np.linspace(0, 1, max(2, int(np.linalg.norm(Q_[i] - Q_[0]) / 0.2) + 1)) for i in (1, 2)]; i_, j_ = (q_.ravel()[:, None] for q_ in np.meshgrid(*g_)); return Q_[0] + (Q_[1] - Q_[0]) * i_ + (Q_[2] - Q_[0]) * j_
    if (moved & one).any(): hung = tree_of(np.unique(np.round(VV[moved & one] * (50, 50, 0)), axis=0) / 50); left[left] = [hung.find((x_, y_, 0))[2] > 0.15 for x_, y_, _ in old['vtx0'][left].tolist()]  # a curtain folded differently in the same place changes nothing for the walls around it
    spots = np.concatenate([VV[moved & ~one], old['vtx0'][left]] + [spread(q_) for q_ in np.concatenate([Q[fresh & ~high(Q, N)], Q0[lost & ~high(Q0, old['lit1'])]])]); spots = spots[np.unique(np.round(spots * 20).astype(int), axis=0, return_index=True)[1]] if len(spots) else np.full((1, 3), -99.0); kd = tree_of(spots); near_to = lambda P_, d_: np.array([kd.find(p_)[2] < d_ for p_ in P_.tolist()], bool)
    want = fresh | np.array([not finer and near_to(spread(q_), 0.6).any() for q_ in Q])
    # the many small lamps leave grain on small panels, where the noise filter takes it for detail: more samples for those
    def grain(I): P_ = np.pad(np.log(np.maximum(I, 0) + 1e-3), 1, 'edge'); return np.median(np.abs(P_[1:-1, 1:-1] - (P_[:-2, 1:-1] + P_[2:, 1:-1] + P_[1:-1, :-2] + P_[1:-1, 2:]) / 4))
    lum = old['A_lamps'].astype(np.float32).sum(2); rough = np.array([min(wh0[i]) > 6 and grain(lum[at0[i, 1]:at0[i, 1] + wh0[i, 1], at0[i, 0]:at0[i, 0] + wh0[i, 0]]) > 0.025 for i in src.tolist()]) & np.array([sum(MATS.get(m_, {}).get('avg', [1])) > 0.12 for m_ in M[::2].tolist()]); log('grainy walls: %d, %.0f m2' % (rough.sum(), (la * lb)[rough].sum())); want |= rough & (not finer); more = float(np.clip(16 * 150 / max(1, (la * lb)[want].sum()), 1, 16)) if rough.any() else 1
    log('walls and floors to light: %d of %d, %.0f of %.0f m2, new %d, gone %d' % (want.sum(), nq, (la * lb)[want].sum(), (la * lb).sum(), fresh.sum(), lost.sum()))
    for k in ('lamps', 'evening', 'morning', 'bounce', 'beam'): old['L_' + k] = old['L_' + k][was]
    lum = sum(old['L_' + k].astype(np.float32) for k in ('lamps', 'evening', 'morning', 'bounce')).sum(1); ours = ~one & ~np.char.startswith(of_.astype(str), 'ph_') & (of_ != 'frame')
    dark = np.zeros(len(VV), bool)
    for r in ph['rooms']: x0, y0, x1, y1 = r['r']; k = (VV[:, 0] > x0) & (VV[:, 0] < x1) & (VV[:, 1] > y0) & (VV[:, 1] < y1) & (VV[:, 2] < H); dark |= k & (lum < 0.12 * (np.median(lum[k]) if k.any() else 0))
    black = np.array([i for i in np.flatnonzero(dark & ours) if free_ways(i, 0.3)[0] > 14], int); sel = moved | (fabric if 'cloth' not in old else False); sel[black] = True; kv = tree_of(VV)
    for i in black: near_ = np.array([q_[1] for q_ in kv.find_range(VV[i].tolist(), 0.3)]); sel[near_[(VN[near_] @ VN[i] > 0.7) & ours[near_]]] = True  # the black has crept into the points around it
    k = ours & ~sel & (VV > spots.min(0) - 0.5).all(1) & (VV < spots.max(0) + 0.5).all(1); k[k] = near_to(VV[k], 0.1 if finer else 0.5); sel |= k
    of = sel[VF].any(1); ids = np.unique(VF[of]); at_ = np.full(len(VV), -1); at_[ids] = np.arange(len(ids)); log('touching up', len(black), 'black points and', int(moved.sum()), 'moved ones, with those around them', int(sel.sum()))
    oN = mesh('others', VV, VN, VF[~of], VM[~of]); oT = mesh('touch', VV[ids], VN[ids], at_[VF[of]], VM[of]); oT.data.color_attributes.new('L', 'FLOAT_COLOR', 'POINT'); oT.data.color_attributes.active_color_index = 0; oV.hide_render = True; pick = sel[ids]
    if want.any(): k = np.repeat(want, 2); oS = mesh('stay', V, N, F[~k], M[~k]); oP = mesh('part', V, N, F[k], M[k]); uv = oP.data.uv_layers.new(name='L'); uv.data.foreach_set('uv', U2[F[k].ravel()].astype(np.float32).ravel()); oP.data.uv_layers.active = uv; oL.hide_render = True
    def fit(I, w_, h_):  # the light of one rectangle at another number of points
        if I.shape[:2] == (h_, w_): return I
        for ax, n_ in ((0, h_), (1, w_)): m_ = I.shape[ax]; t_ = np.clip((np.arange(n_) + 0.5 - e) / (n_ - 2 * e) * (m_ - 2 * e) + e - 0.5, 0, m_ - 1); i_ = np.minimum(t_.astype(int), m_ - 2); f_ = (t_ - i_).reshape([-1 if q_ == ax else 1 for q_ in range(3)]); I = np.take(I, i_, ax) * (1 - f_) + np.take(I, i_ + 1, ax) * f_
        return I
    for name, (lamps_, sky_, sun_), parts, k_, _ in LIGHTS:
        A_ = old['A_' + name].astype(np.float32); shine(lamps_, sky_, sun_); atlas = np.zeros((SIZE, SIZE, 3), np.float32)
        if want.any():
            cy.samples = max(5, round(SPP * k_ * (more if name == 'lamps' else min(more, 3)))); bake(oP, 'IMAGE_TEXTURES', parts); px = np.empty(SIZE * SIZE * 4, np.float32); img.pixels.foreach_get(px); atlas = np.maximum(px.reshape(SIZE, SIZE, 4)[..., :3], 0)
            if name != 'beam' and atlas.any(): dn = denoise(px); atlas = np.maximum(dn, 0) if np.isfinite(dn).all() and 0.7 < dn.mean() / atlas.mean() < 1.4 else atlas
        out_ = np.zeros_like(atlas)
        for q_ in range(nq):
            (x_, y_), (w_, h_) = pos[q_], span[q_]
            if want[q_]: out_[y_ - 1:y_ + h_ + 1, x_ - 1:x_ + w_ + 1] = atlas[y_ - 1:y_ + h_ + 1, x_ - 1:x_ + w_ + 1]
            else: (a_, b_), (c_, d_) = at0[src[q_]], wh0[src[q_]]; out_[y_:y_ + h_, x_:x_ + w_] = fit(A_[b_:b_ + d_, a_:a_ + c_], w_, h_); out_[y_ - 1, x_:x_ + w_] = out_[y_, x_:x_ + w_]; out_[y_ + h_, x_:x_ + w_] = out_[y_ + h_ - 1, x_:x_ + w_]; out_[y_ - 1:y_ + h_ + 1, x_ - 1] = out_[y_ - 1:y_ + h_ + 1, x_]; out_[y_ - 1:y_ + h_ + 1, x_ + w_] = out_[y_ - 1:y_ + h_ + 1, x_ + w_ - 1]
        L = old['L_' + name]
        if name != 'beam': cy.samples = round(max((40 if finer else 28) if name == 'lamps' else 16 if finer else 12, min(1, 60000 / max(1, of.sum())) * (64 if name == 'lamps' else 48))); bake(oT, 'VERTEX_COLORS', parts); new = L.astype(np.float32); new[ids[pick]] = read(oT, len(ids))[pick]
        if name != 'beam' and (moved & one).any(): oN.hide_render = oT.hide_render = True; oR.hide_render = oB.hide_render = False; bake(oB, 'VERTEX_COLORS', parts); new[moved & one] = both(new[one], read(oB, int(one.sum())))[moved[one]]; oN.hide_render = oT.hide_render = False; oR.hide_render = oB.hide_render = True  # the other side of new curtains and throws
        if name != 'beam': L[ids[pick]] = along(even(new))[ids[pick]]  # the same clean-up as after a full bake, or points inside an armrest leave black smudges
        PASSES[name] = (out_.astype(np.float16), L.astype(np.float16)); log(name, 'touched up')
    LIGHTS = ()
for name, (lamps_, sky_, sun_), parts, k_, q_ in LIGHTS:
    shine(lamps_, sky_, sun_); cy.samples = max(5, round(SPP * k_)); bake(oL, 'IMAGE_TEXTURES', parts); px = np.empty(SIZE * SIZE * 4, np.float32); img.pixels.foreach_get(px); raw = px.reshape(SIZE, SIZE, 4)[..., :3].copy()
    if name != 'beam':
        try: dn = denoise(px)
        except Exception as e_: log('DENOISE FAILED', e_); dn = raw
        ok = np.isfinite(dn).all() and 0.7 < (dn.mean() + 1e-6) / (raw.mean() + 1e-6) < 1.4; raw = dn if ok else raw
        if not ok: log('DENOISE REJECTED', name)
    log(name, 'atlas', raw.reshape(-1, 3).mean(0).round(3).tolist()); cy.samples = max(5, round(SPP * q_)); bake(oV, 'VERTEX_COLORS', parts); L = read(oV, len(VV))
    if one.any() and name != 'beam': oV.hide_render = True; oR.hide_render = oB.hide_render = False; bake(oB, 'VERTEX_COLORS', parts); L[one] = both(L[one], read(oB, int(one.sum()))); oV.hide_render = False; oR.hide_render = oB.hide_render = True
    PASSES[name] = (np.maximum(raw, 0).astype(np.float16), (along(even(L)) if name != 'beam' else L).astype(np.float16)); log(name, 'furniture')

# ---- where one can walk: 15 cm cells. 1 = floor, 2 = something in the way, 4 = blocks the view at eye height
CELL = 0.15; ex = [min([X0] + [q[0] for q in allr]), min([Y0] + [q[1] for q in allr]), max([X1] + [q[2] for q in allr]), max([Y1] + [q[3] for q in allr])]; gx0, gy0 = ex[0] - 0.3, ex[1] - 0.3; nx, ny = int((ex[2] - gx0 + 0.3) / CELL) + 1, int((ex[3] - gy0 + 0.3) / CELL) + 1; grid = np.zeros((ny, nx), np.uint8)
for q in [ph['plate']] + allr: grid[int((q[1] - gy0) / CELL):int(math.ceil((q[3] - gy0) / CELL)), int((q[0] - gx0) / CELL):int(math.ceil((q[2] - gx0) / CELL))] |= 1
def stamp(P, bit, z0, z1): k = (P[:, 2] > z0) & (P[:, 2] < z1); P = P[k]; grid[np.clip(((P[:, 1] - gy0) / CELL).astype(int), 0, ny - 1), np.clip(((P[:, 0] - gx0) / CELL).astype(int), 0, nx - 1)] |= bit
for (v_, _, _, f_, m_, _), clear in ((lit.arrays(), 0), (vtx.arrays(), 0), (glass.arrays(), 1)):
    tr = v_[f_]; zlo, zhi = tr[..., 2].min(1), tr[..., 2].max(1); tr = tr[(zhi > 0.12) & (zlo < 1.95)]; ed_ = np.linalg.norm(tr - np.roll(tr, 1, 1), axis=2).max(1); small = tr[ed_ < 0.16]; pts = [small.reshape(-1, 3), small.mean(1)]
    for t_ in tr[ed_ >= 0.16]:
        n_ = min(140, int(np.linalg.norm(t_ - np.roll(t_, 1, 0), axis=1).max() / 0.07) + 2); i_, j_ = np.meshgrid(np.arange(n_ + 1), np.arange(n_ + 1)); k_ = i_ + j_ <= n_; i_, j_ = i_[k_][:, None] / n_, j_[k_][:, None] / n_; pts.append(t_[0] + (t_[1] - t_[0]) * i_ + (t_[2] - t_[0]) * j_)
    pts = np.concatenate(pts); stamp(pts, 2, 0.12, 1.9)
    if not clear: stamp(pts, 4, 1.3, 1.8)
log('grid', nx, ny, 'free m2 %.0f' % (((grid & 3) == 1).sum() * CELL * CELL))
# ---- the furniture as seen from the street: one small mesh with its light painted on
keep = VM[:] != 'frame'; ff = VF[keep]; ids, inv = np.unique(ff, return_inverse=True); fv = VV[ids]; key = np.unique(np.round(fv * 250).astype(int), axis=0, return_index=True, return_inverse=True); me = bpy.data.meshes.new('far'); tri = key[2].ravel()[inv.reshape(-1, 3)]; tri = tri[(tri[:, 0] != tri[:, 1]) & (tri[:, 1] != tri[:, 2]) & (tri[:, 0] != tri[:, 2])]; tri = tri[light.big(fv[key[1]], tri)]; me.from_pydata(fv[key[1]], [], tri.tolist()); ob = bpy.data.objects.new('far', me); sc.collection.objects.link(ob); q = ob.modifiers.new('d', 'DECIMATE'); q.ratio = min(1, 7000 / len(tri)); me = ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); me.calc_loop_triangles()
FV = np.empty(len(me.vertices) * 3); me.vertices.foreach_get('co', FV); FV = FV.reshape(-1, 3); FF = np.empty(len(me.loop_triangles) * 3, int); me.loop_triangles.foreach_get('vertices', FF)
alb = np.zeros((len(VV), 3)); lut = {n: MATS.get(n, {}).get('avg', [0.5, 0.45, 0.4]) for n in np.unique(VM)}; alb[VF.ravel()] = np.repeat(np.array([lut[n] for n in VM]), 3, 0); kd = mathutils.kdtree.KDTree(len(ids))
for i_, p_ in enumerate(VV[ids]): kd.insert(p_, i_)
kd.balance(); near = ids[[kd.find(p_)[1] for p_ in FV]]

# ---- everything the page needs, kept until the light is mixed
U2f = U2.copy(); U2f[:, 1] = 1 - U2f[:, 1]; os.makedirs(OUT, exist_ok=True); bag = dict(made=np.array([TIMES['morning']['skyGain'], TIMES['morning']['sunlight']]), FV=FV, FF=FF, near=near, alb=alb[near], grid=grid, at=np.array([gx0, gy0, CELL]), size=SIZE, cloth=1, free=FREE[:, 1])
for k, q in dict(lit=(V, N, U, F, M, Rm, U2f), vtx=(VV, VN, VU, VF, VM, VR), glass=glass.arrays(), emit=emit.arrays()).items(): bag.update({f'{k}{i_}': v_ for i_, v_ in enumerate(q)})
for k, (r_, l_) in PASSES.items(): bag['A_' + k], bag['L_' + k] = r_, l_
np.savez(f'{WORK}/{PID}_bake.npz', **bag); json.dump([f for f in sorted(FOOT, key=lambda f: (f[1] != 'r', f[2]))], open(f'{OUT}/{PID}.plan.json', 'w'), separators=(',', ':')); light.mix(PID, WORK, OUT, log); log('done')
