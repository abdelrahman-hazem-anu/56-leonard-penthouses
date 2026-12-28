# Sews, stuffs and settles the soft furnishings: pillows, bedding, cushions, throws and curtains.
# blender -b --factory-startup --python fabric.py -- <work dir> <piece> [<piece> ...]     -> <work dir>/cloth/<piece>.npz + a preview picture
# The fabric is a grid of points. Threads keep their length, the stuffing keeps its volume, seams are gathered a little, and things touch with friction.
import bpy, sys, os, math, time
import numpy as np
from math import pi, sin, cos
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from mathutils.kdtree import KDTree
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geo import T, RX, RY, RZ, grid_faces, full_speed
full_speed()
a = sys.argv[sys.argv.index('--') + 1:]; OUT = a[0] + '/cloth'; os.makedirs(OUT, exist_ok=True); t0 = time.time()
log = lambda *m: print(f'[{time.time() - t0:5.0f}s]', *m, flush=True)
at = lambda M, P: np.asarray(P, float) @ M[:3, :3].T + M[:3, 3]

# ---- things a piece can touch: each pushes points out to its surface plus a gap, and returns who touched it
class Plane:
    def __init__(s, o, n, mu=0.7): s.o, s.n, s.mu = np.array(o, float), np.array(n, float) / np.linalg.norm(n), mu
    def push(s, p, gap): d = (p - s.o) @ s.n - gap; i = np.where(d < 0)[0]; p[i] -= d[i, None] * s.n; return i, np.tile(s.n, (len(i), 1))
class Box:
    def __init__(s, c, size, r=0.05, mu=0.6): s.c, s.h, s.r, s.mu = np.array(c, float), np.array(size, float) / 2, r, mu
    def push(s, p, gap):
        q = p - s.c; near = np.where((np.abs(q) < s.h + gap).all(1))[0]; q = q[near]; k = np.abs(q) - (s.h - s.r); out = np.maximum(k, 0); l = np.linalg.norm(out, axis=1); ins = l < 1e-9; n = np.zeros_like(q); n[~ins] = out[~ins] / l[~ins, None]
        if ins.any(): j = np.argmax(k[ins], 1); m = np.zeros((ins.sum(), 3)); m[np.arange(len(m)), j] = 1; n[ins] = m; l[ins] = k[ins].max(1)
        n *= np.where(q < 0, -1, 1); d = l - s.r - gap; t = d < 0; i = near[t]; p[i] -= d[t, None] * n[t]; return i, n[t]
class Solid:
    """An already settled piece. Points are looked up one by one, so only those close to it are asked about."""
    def __init__(s, V, F, mu=0.6, reach=0.09, every=3): s.t = BVHTree.FromPolygons([tuple(v) for v in V], [tuple(map(int, f)) for f in F]); s.lo, s.hi = V.min(0) - 0.05, V.max(0) + 0.05; s.mu, s.reach, s.every, s.k = mu, reach, every, 0
    def push(s, p, gap):
        s.k += 1
        if s.k % s.every: return np.zeros(0, int), np.zeros((0, 3))
        near = np.where(((p > s.lo) & (p < s.hi)).all(1))[0]; I, N = [], []
        for i in near:
            c, n, _, d = s.t.find_nearest(Vector(p[i]), s.reach)
            if c is None: continue
            n = np.array(n); q = (p[i] - np.array(c)) @ n
            if q < 0 or d < gap: p[i] = np.array(c) + n * gap; I.append(i); N.append(n)
        return np.array(I, int), np.array(N).reshape(-1, 3)

class Fabric:
    def __init__(s): s.P, s.F, s.U, s.th, s.sh, s.bd, s.pair, s.welts, s.n = [], [], [], [], [], [], [], [], 0
    def panel(s, nu, nv, pos, flat, flip=False, weld=None):
        """Grid of (nu+1)(nv+1) points. pos: where they start; flat: the cut pattern in metres; weld: {grid index: existing point}."""
        N = (nu + 1) * (nv + 1); ix = np.full(N, -1)
        for k, v in (weld or {}).items(): ix[k] = v
        new = np.where(ix < 0)[0]; ix[new] = s.n + np.arange(len(new)); s.P.append(np.asarray(pos)[new]); s.n += len(new); g = np.arange(N).reshape(nv + 1, nu + 1); X = np.asarray(flat, float)
        def add(dst, A, B): A, B = A.ravel(), B.ravel(); dst.append((ix[A], ix[B], np.linalg.norm(X[A] - X[B], axis=1)))
        add(s.th, g[:, :-1], g[:, 1:]); add(s.th, g[:-1], g[1:]); add(s.sh, g[:-1, :-1], g[1:, 1:]); add(s.sh, g[:-1, 1:], g[1:, :-1]); add(s.bd, g[:, :-2], g[:, 2:]); add(s.bd, g[:-2], g[2:])
        q = np.stack([g[:-1, :-1].ravel(), g[:-1, 1:].ravel(), g[1:, 1:].ravel(), g[1:, :-1].ravel()], 1); q = q[:, ::-1] if flip else q; s.F.append(ix[q]); s.U.append(X[q]); return ix.reshape(nv + 1, nu + 1)
    def done(s): s.P = np.concatenate(s.P); s.F = np.concatenate(s.F); s.U = np.concatenate(s.U); return s

def colours(I, J, L, n):
    """Sorts threads into groups that share no points, so each group can be handled in one go."""
    key = np.unique(np.stack([np.minimum(I, J), np.maximum(I, J)], 1), axis=0, return_index=True)[1]; I, J, L = I[key], J[key], L[key]; used = [0] * n; col = np.zeros(len(I), int)
    for e, (i, j) in enumerate(zip(I.tolist(), J.tolist())):
        m = used[i] | used[j]; c = 0
        while m >> c & 1: c += 1
        used[i] |= 1 << c; used[j] |= 1 << c; col[e] = c
    return [(I[col == c], J[col == c], L[col == c][:, None]) for c in range(col.max() + 1)]

def settle(f, hits, secs=1.6, volume=None, plump=0.25, fill=None, bend=0.03, shear=0.25, ease=1.0, squash=0.8, gather=1.0, gap=0.004, drag=1.5, wait=0.25, pins=None, dt=1 / 400, seed=0, rough=0.002, still=0.35, g=9.81, vol_k=0.3, foam=0.03):
    """Runs time forward until the piece lies still."""
    n = f.n; x = f.P.copy(); r = np.random.default_rng(seed); w = r.uniform(4, 14, (6, 3)); ph = r.uniform(0, 6, 6); x += rough * np.stack([sum(np.sin(x @ np.roll(w[k], j) + ph[k]) for k in range(6)) / 3 for j in range(3)], 1); v = np.zeros_like(x)
    cat = lambda q: tuple(np.concatenate([e[k] for e in q]) for k in range(3)); th, sh, bd = cat(f.th), cat(f.sh), cat(f.bd); edge = np.zeros(n, bool)
    for l in f.welts: edge[np.array(l)] = True
    L = np.where(edge[th[0]] & edge[th[1]], th[2] * gather, th[2] * ease); TH = colours(th[0], th[1], L, n); SH = colours(sh[0], sh[1], sh[2] * ease, n); BD = colours(bd[0], bd[1], bd[2] * ease, n); FI = [(f.pair[0], f.pair[1], (f.pair[2] * fill)[:, None])] if fill and len(f.pair) else []
    goal = getattr(f, 'goal', None)
    tri = np.concatenate([f.F[:, [0, 1, 2]], f.F[:, [0, 2, 3]]]); steps = int(secs / dt); hold = None if pins is None else (np.array(pins), x[np.array(pins)].copy()); damp = math.exp(-drag * dt)
    def draw(p, G, k, kc):
        for i, j, l in G:
            d = p[j] - p[i]; q = np.sqrt((d * d).sum(1, keepdims=True)) + 1e-12; e = q - l; d *= e / q * 0.5 * np.where(e > 0, k, kc); p[i] += d; p[j] -= d
    for s in range(steps):
        t = s * dt; v[:, 2] -= g * dt * min(1, max(0, (t - wait) / 0.15)); v *= damp if t < secs * (1 - still) else damp * 0.985; o = x; p = x + v * dt
        draw(p, TH, 1.0, squash); draw(p, SH, shear, shear * 0.6); draw(p, BD, bend, bend)
        if FI: draw(p, FI, plump, plump)
        if goal is not None: p += (goal - p) * foam
        if volume:
            A, B, C = p[tri[:, 0]], p[tri[:, 1]], p[tri[:, 2]]; c = A.mean(0); A, B, C = A - c, B - c, C - c; ga, gb, gc = np.cross(B, C), np.cross(C, A), np.cross(A, B); vol = (A * ga).sum() / 6; G = np.stack([np.bincount(tri.T.ravel(), np.concatenate([ga[:, k], gb[:, k], gc[:, k]]), n) for k in range(3)], 1) / 6; want = volume * min(1, 0.15 + t / max(wait, 1e-6)); p -= G * ((vol - want) / ((G * G).sum() + 1e-12) * vol_k)
        touch = []
        for h in hits:
            i, m = h.push(p, gap); touch.append((i, m))
            if len(i): e = p[i] - o[i]; e -= (e * m).sum(1, keepdims=True) * m; p[i] -= e * h.mu
        if hold: p[hold[0]] = hold[1]
        v = (p - o) / dt; q = np.sqrt((v * v).sum(1, keepdims=True)); v *= np.minimum(1, 6 / (q + 1e-9)); x = p
        for i, m in touch:  # contacts do not bounce
            if len(i): out = np.maximum(0, (v[i] * m).sum(1, keepdims=True) - 0.03); v[i] -= m * out
    f.P = x; e = np.ptp(x, axis=0); log('settled', n, 'points, size', np.round(e, 3), 'lowest', round(x[:, 2].min(), 3), 'moving %.3f m/s' % np.sqrt((v * v).sum(1)).mean(), 'ok' if np.isfinite(x).all() and e.max() < 6 else 'BLEW UP'); return f

# ---- patterns
def sack(w, h, seg=0.018, taper=0.05, M=np.eye(4), full=0.0, round_=0.1):
    """Two panels sewn together round the edge, lying in the xy plane; narrowed towards the corners so they do not stick out like ears."""
    f = Fabric(); nu, nv = round(w / seg), round(h / seg); u, v = np.meshgrid(np.linspace(-1, 1, nu + 1), np.linspace(-1, 1, nv + 1)); u, v = u.ravel(), v.ravel(); m = min(w, h); W, H = w / 2, h / 2; R = m * round_
    x, y = u * (W - m * taper * 0.5 * np.abs(v) ** 5), v * (H - m * taper * 0.5 * np.abs(u) ** 5); q = m * taper / 2; cx, cy = np.maximum(np.abs(x) - (W - q - R), 0), np.maximum(np.abs(y) - (H - q - R), 0); both = (cx > 0) & (cy > 0); k = np.where(both, np.maximum(cx, cy) / np.maximum(np.hypot(cx, cy), 1e-9), 1); x -= np.sign(x) * cx * (1 - k); y -= np.sign(y) * cy * (1 - k)
    e = (np.abs(u) > 1 - 1e-9) | (np.abs(v) > 1 - 1e-9); dome = np.sqrt(np.maximum(0, (1 - np.abs(u) ** 2.5) * (1 - np.abs(v) ** 2.5))); z = np.where(e, 0, 0.004 + full * dome); X = np.column_stack([x, y]); A = f.panel(nu, nv, at(M, np.column_stack([x, y, z])), X).ravel(); ei = np.where(e)[0]; B = f.panel(nu, nv, at(M, np.column_stack([x, y, -z])), X, True, {i: A[i] for i in ei}).ravel()
    f.welts = [A[ei[np.argsort(np.arctan2(v[ei], u[ei]))]]]; i = np.where(~e)[0]; f.pair = (A[i], B[i], dome[i]); return f.done()
def boxed(w, d, h, seg=0.026, r=0.05, M=np.eye(4), plan=None):
    """Box cushion: a top, a bottom and a band between them. plan bends the outline into another shape."""
    f = Fabric(); nu, nv, nh = round(w / seg), round(d / seg), max(4, round(h / seg)); u, v = np.meshgrid(np.linspace(-1, 1, nu + 1), np.linspace(-1, 1, nv + 1)); u, v = u.ravel(), v.ravel(); x, y = w / 2 * u, d / 2 * v
    if plan: x, y = plan(u, v)
    else: ix, iy = np.clip(x, r - w / 2, w / 2 - r), np.clip(y, r - d / 2, d / 2 - r); ex, ey = x - ix, y - iy; l = np.hypot(ex, ey); k = np.where(l > 0, np.maximum(np.abs(ex), np.abs(ey)) / np.maximum(l, 1e-9), 1); x, y = ix + ex * k, iy + ey * k
    X = np.column_stack([x, y]); A = f.panel(nu, nv, at(M, np.column_stack([x, y, np.full(len(x), h)])), X).ravel(); B = f.panel(nu, nv, at(M, np.column_stack([x, y, np.zeros(len(x))])), X, True).ravel(); g = np.arange(len(x)).reshape(nv + 1, nu + 1); ring = np.concatenate([g[0, :-1], g[:-1, -1], g[-1, :0:-1], g[:0:-1, 0]]); n = len(ring); R = np.append(ring, ring[0])
    per = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(X[R], axis=0).T))]); hh = np.linspace(0, h, nh + 1); flat = np.concatenate([np.column_stack([per, np.full(n + 1, z)]) for z in hh]); base = f.n; P0 = np.concatenate([np.column_stack([X[ring], np.full(n, z)]) for z in hh[1:-1]]); f.P.append(at(M, P0)); f.n += len(P0); W = {}
    for i in range(n + 1):  # the band closes on itself: its last column is its first one
        W[i] = B[R[i]]; W[nh * (n + 1) + i] = A[R[i]]
        for j in range(1, nh): W[j * (n + 1) + i] = base + (j - 1) * n + i % n
    f.panel(n, nh, np.zeros((len(flat), 3)), flat, False, W); f.welts = [A[ring], B[ring]]; e = np.zeros(len(x), bool); e[ring] = True; i = np.where(~e)[0]; f.pair = (A[i], B[i], 1 + 0.17 * np.sqrt(np.maximum(0, (1 - np.abs(u[i]) ** 3) * (1 - np.abs(v[i]) ** 3)))); f.done(); f.goal = f.P.copy(); f.goal[A[i], 2] += h * 0.17 * np.sqrt(np.maximum(0, (1 - np.abs(u[i]) ** 3) * (1 - np.abs(v[i]) ** 3))); return f
def sheet(w, l, seg, pos):
    """One layer of cloth, w across and l along. pos(across, along) says where it starts."""
    f = Fabric(); nu, nv = round(w / seg), round(l / seg); u, v = np.meshgrid(np.linspace(-w / 2, w / 2, nu + 1), np.linspace(0, l, nv + 1)); f.grid = f.panel(nu, nv, pos(u.ravel(), v.ravel()), np.column_stack([u.ravel(), v.ravel()])); return f.done()

# ---- upholstery: a cover sewn a little too large and filled until it is taut (Blender's own cloth does this part). Its seams are shorter than the cloth they hold, so it gathers along them
def blow(f, seed=0, fill=2.5, ease=0.015, seam=0.04, bend=5.0, taut=25, shear=5, frames=50, pins=(), foam=0.0, even=0.5, rough=0.0015):
    """fill: pressure inside; ease: how much too large the cover is; seam: how much shorter the seams are; pins: points that stay where they are; foam: how firmly the rest is held to the cut shape (large flat sides need it); even: 1 makes all gathers alike."""
    r = np.random.default_rng(seed); n = f.n; P = f.P.copy(); w, q = r.uniform(3, 12, (6, 3)), r.uniform(0, 6, (6, 3)); P += rough * np.stack([sum(np.sin(f.P @ np.roll(w[k], j) + q[k, j]) for k in range(6)) / 2 for j in range(3)], 1)
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; me = bpy.data.meshes.new('c'); me.from_pydata(P.tolist(), [], f.F.tolist()); ob = bpy.data.objects.new('c', me); sc.collection.objects.link(ob); W = np.zeros(n)
    for l in getattr(f, 'seams', f.welts): l = np.asarray(l); d = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(f.P[l], axis=0), axis=1))]); a = r.uniform(0, 6, 4); W[l] = np.maximum(W[l], np.clip(0.72 + 0.28 * even + (1 - even) * 0.4 * sum(np.sin(d * k + c) for k, c in zip((9, 17, 31, 47), a)) / 2, 0.15, 1))
    gs = ob.vertex_groups.new(name='shrink'); gs.add(range(n), 0.0, 'REPLACE'); [gs.add([int(i)], float(W[i]), 'REPLACE') for i in np.where(W > 0)[0]]; gp = ob.vertex_groups.new(name='pin'); fixed = np.broadcast_to(np.asarray(foam, float), n) ** 0.25; fixed = np.where(np.isin(np.arange(n), np.asarray(pins, int)), 1.0, fixed); [gp.add([int(i)], float(v), 'REPLACE') for i, v in enumerate(fixed) if v > 0]  # Blender takes the fourth power of the weight
    m = ob.modifiers.new('c', 'CLOTH'); s = m.settings; s.quality = 6; s.mass = 0.02; s.air_damping = 1.0; s.tension_stiffness = s.compression_stiffness = taut; s.shear_stiffness = shear; s.bending_model = 'ANGULAR'; s.bending_stiffness = bend; s.tension_damping = s.compression_damping = s.shear_damping = 5; s.bending_damping = 0.5; s.use_pressure = True; s.uniform_pressure_force = fill
    s.vertex_group_shrink = 'shrink'; s.shrink_min = -ease; s.shrink_max = seam; s.effector_weights.gravity = 0.0; m.collision_settings.use_collision = False; m.point_cache.frame_start = sc.frame_start = 1; m.point_cache.frame_end = sc.frame_end = frames
    if fixed.any(): s.vertex_group_mass = 'pin'; s.pin_stiffness = 1.0
    for i in range(1, frames + 1): sc.frame_set(i)
    e = ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); q = np.empty(n * 3); e.vertices.foreach_get('co', q); f.P0, f.P = f.P, q.reshape(-1, 3).astype(float); log('filled', n, 'points, size', np.ptp(f.P, axis=0).round(3), 'ok' if np.isfinite(f.P).all() and np.ptp(f.P, axis=0).max() < 5 else 'BLEW UP'); return f
def firm(f, most, keep=0.85, wide=0.045):
    """What foam inside does: the cover stands out from the cut shape by no more than this. Only its broad bulge is held back; gathers and creases stay."""
    N = normals(f.P0, f.F); d = ((f.P - f.P0) * N).sum(1); e = np.concatenate([np.stack([q[0], q[1]], 1) for q in f.th]); L = np.linalg.norm(f.P0[e[:, 0]] - f.P0[e[:, 1]], axis=1).mean(); e = np.concatenate([e, e[:, ::-1]]); c = np.maximum(np.bincount(e[:, 0], minlength=f.n), 1); low = d
    for _ in range(int(2 * (wide / L) ** 2)): low = np.bincount(e[:, 0], low[e[:, 1]], f.n) / c
    m = np.broadcast_to(np.asarray(most, float), d.shape); f.P = f.P + N * (np.where(low > 0, m * np.tanh(low / m), low) + (d - low) * keep - d)[:, None]; return f
def against(x, lim, give=0.25): return np.where(np.abs(x) > lim, np.sign(x) * (lim + (np.abs(x) - lim) * give), x)  # pressed flat by a neighbour
def soften(d, s): return s * np.logaddexp(0, d / s)  # keeps a distance above zero without a crease
def loop(P, tol=0.0007):
    """A closed line with only the points it needs."""
    P = np.asarray(P); n = len(P); keep = np.zeros(n + 1, bool); Q = np.concatenate([P, P[:1]]); far = int(np.argmax(np.linalg.norm(P - P[0], axis=1))); keep[[0, far, n]] = True; todo = [(0, far), (far, n)]
    while todo:
        i, j = todo.pop()
        if j - i < 2: continue
        a, d = Q[i], Q[j] - Q[i]; L = np.linalg.norm(d) + 1e-9; e = np.linalg.norm(np.cross(Q[i + 1:j] - a, d / L), axis=1); k = int(np.argmax(e))
        if e[k] > tol: keep[i + 1 + k] = True; todo += [(i, i + 1 + k), (i + 1 + k, j)]
    return np.where(keep[:n])[0]

# ---- finishing: smooth normals, only the faces one can see, and a picture to check
def relax(f, n=2, k=0.4):
    e = np.concatenate([np.stack([q[0], q[1]], 1) for q in f.th]); e = np.concatenate([e, e[:, ::-1]]); c = np.maximum(np.bincount(e[:, 0], minlength=f.n), 1)[:, None]
    for i in range(2 * n): f.P = f.P + (np.stack([np.bincount(e[:, 0], f.P[e[:, 1], j], f.n) for j in range(3)], 1) / c - f.P) * (k if i % 2 == 0 else -k * 0.95)
    return f
def normals(P, F): t = np.concatenate([F[:, [0, 1, 2]], F[:, [0, 2, 3]]]); n = np.cross(P[t[:, 1]] - P[t[:, 0]], P[t[:, 2]] - P[t[:, 0]]); N = np.stack([np.bincount(t.T.ravel(), np.tile(n[:, k], 3), len(P)) for k in range(3)], 1); return N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-12)
def lined(f, t):
    """Gives a single sheet its thickness: an upper side, a lower side and a rounded hem."""
    N = normals(f.P, f.F); n = f.n; g = f.grid; ring = np.concatenate([g[0, :-1], g[:-1, -1], g[-1, :0:-1], g[:0:-1, 0]]); inner = np.concatenate([g[1, :-1], g[:-1, -2], g[-2, :0:-1], g[:0:-1, 1]]); m = len(ring); j = (np.arange(m) + 1) % m; mid = 2 * n + np.arange(m)
    out = f.P[ring] - f.P[inner]; out /= np.linalg.norm(out, axis=1, keepdims=True) + 1e-9; uvp = np.zeros((n, 2)); uvp[f.F.ravel()] = f.U.reshape(-1, 2); r = uvp[ring]; H = np.stack([r, r, r[j], r[j]], 1)
    f.P = np.concatenate([f.P + N * t / 2, f.P - N * t / 2, f.P[ring] + out * t * 0.5]); f.F = np.concatenate([f.F, f.F[:, ::-1] + n, np.stack([ring, mid, mid[j], ring[j]], 1), np.stack([mid, ring + n, ring[j] + n, mid[j]], 1)]); f.U = np.concatenate([f.U, f.U[:, ::-1], H, H]); f.n = len(f.P); return f
def save(piece, parts, solids=(), cull=False, far=0.35, down=-0.55, share=0):
    out, tris = {}, 0; bpy.ops.wm.read_factory_settings(use_empty=True)
    if cull:
        V0, F0, k = [], [], 0
        for P, F in [(q[0].P, q[0].F) for q in parts] + list(solids): V0 += [tuple(v) for v in P]; F0 += [tuple(int(i) + k for i in q) for q in F]; k += len(P)
        tree = BVHTree.FromPolygons(V0, F0); g = np.random.default_rng(1); D = g.normal(size=(36, 3)); D /= np.linalg.norm(D, axis=1, keepdims=True)
    for n, (f, tag, welt) in enumerate(parts):
        P, F, U = f.P, f.F, f.U; N = normals(P, F)
        if hasattr(f, 'seams') and not f.welts: q = np.unique(np.round(P / 0.0004).astype(int), axis=0, return_inverse=True)[1].ravel(); N = np.stack([np.bincount(q, N[:, k]) for k in range(3)], 1)[q]; N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-12  # where two edges meet they are sewn together
        if cull:
            seen = np.zeros(len(P), bool)
            for i in range(len(P)):
                o = Vector(P[i] + N[i] * 0.005)
                for q in D * np.where(D @ N[i] < 0, -1, 1)[:, None]:
                    if q[2] > down and tree.ray_cast(o, Vector(q), far)[0] is None: seen[i] = True; break
            for _ in range(2): near = seen[F].any(1); seen[F[near].ravel()] = True  # keep a margin round what can be seen
            ok = seen[F].any(1); F, U = F[ok], U[ok]
        if not cull: low = (P[F][:, :, 2] < 0.012).all(1) & (N[F][:, :, 2].mean(1) < -0.6); F, U = F[~low], U[~low]  # undersides
        P1, N1, C, uv = slim(P, N, F, U, share * len(F) / sum(len(q[0].F) for q in parts if not getattr(q[0], 'whole', 0)) if share and not getattr(f, 'whole', 0) else 0)
        whole, thin = (BVHTree.FromPolygons(Q.tolist(), G.tolist()) for Q, G in ((P, F), (P1, C))); miss = [0, 0]; e = np.sort(np.concatenate([F[:, [k, (k + 1) % 4]] for k in range(4)]), 1); e, c_ = np.unique(e, axis=0, return_counts=True); rim = np.zeros(len(P), bool); rim[e[c_ == 1].ravel()] = True
        for _ in range(2): rim[F[rim[F].any(1)].ravel()] = True  # open edges are allowed to move a little
        spot = []  # look straight at the full piece: the thinned one must be there too, with its face this way
        inner = np.setdiff1d(np.unique(F), np.where(rim)[0])
        for i in np.random.default_rng(3).choice(inner, 6000) if len(inner) else ():
            o, q = Vector(P[i] + N[i] * 0.03), Vector(-N[i]); a_ = whole.ray_cast(o, q, 0.034)
            if a_[0] is None or a_[1].dot(q) > -0.3: continue
            b_ = thin.ray_cast(o, q, 0.05); miss[0] += b_[0] is None; spot += [np.round(P[i], 2).tolist()] if b_[0] is None else []; miss[1] += b_[0] is not None and b_[1].dot(q) > 0
        if sum(miss): log(piece, tag, 'HOLES', miss[0], 'turned', miss[1], 'of 6000', spot[:3])
        key = np.column_stack([C.ravel(), np.round(uv.reshape(-1, 2) * 8192).astype(int)]); _, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); t = inv.reshape(-1, 3); i = C.ravel()[first]; uv = uv.reshape(-1, 2)
        out[f'V{n}'], out[f'N{n}'], out[f'U{n}'], out[f'F{n}'], out[f'm{n}'] = P1[i].astype(np.float32), N1[i].astype(np.float32), uv[first].astype(np.float32), t.astype(np.int32), tag; tris += len(t); L = [np.asarray(l) for l in f.welts] if welt else []; out[f'w{n}'] = welt; fine = hasattr(f, 'seams'); L = [l[loop(P[l])] for l in L] if fine else L; out[f'W{n}'] = np.concatenate([P[l] + N[l] * welt * 0.4 for l in L]).astype(np.float32) if L else np.zeros((0, 3), np.float32); out[f'L{n}'] = np.array([len(l) for l in L], int); out[f's{n}'] = 1 if fine else 3
    np.savez_compressed(f'{OUT}/{piece}.npz', n=len(parts), **out); log(piece, 'saved', len(parts), 'parts', tris, 'triangles'); look(piece, parts, solids)
def slim(P, N, F, U, want):
    """Fewer triangles where the cloth is smooth; the shading still comes from the full piece. Returns points, normals, triangles and their uvs."""
    me = bpy.data.meshes.new('s'); me.from_pydata(P.tolist(), [], F.tolist()); uv = me.uv_layers.new(name='u'); uv.data.foreach_set('uv', U.reshape(-1, 2).ravel()); ob = bpy.data.objects.new('s', me); bpy.context.scene.collection.objects.link(ob)
    if want and want < 2 * len(F): m = ob.modifiers.new('d', 'DECIMATE'); m.ratio = want / (2 * len(F)); me = bpy.data.meshes.new_from_object(ob.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    me.calc_loop_triangles(); nt = len(me.loop_triangles); lp = np.empty(nt * 3, int); me.loop_triangles.foreach_get('loops', lp); vi = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', vi); q = np.empty(len(me.vertices) * 3); me.vertices.foreach_get('co', q); q = q.reshape(-1, 3); w = np.empty(len(me.loops) * 2); me.uv_layers[0].data.foreach_get('uv', w); w = w.reshape(-1, 2); bpy.data.objects.remove(ob)
    used = np.unique(F); tree = KDTree(len(used)); [tree.insert(P[i], int(i)) for i in used]; tree.balance(); o = np.zeros_like(q); g = np.empty(len(me.vertices) * 3); me.vertex_normals.foreach_get('vector', g); g = g.reshape(-1, 3)
    for i in range(len(q)):
        for _, j, d in tree.find_n(q[i], 4):
            if N[j] @ g[i] > 0.2: o[i] += N[j] / (d + 1e-4)
    bad = np.linalg.norm(o, axis=1) < 1e-9; o[bad] = g[bad]; o /= np.linalg.norm(o, axis=1, keepdims=True); t = vi[lp].reshape(-1, 3); w = w[lp].reshape(-1, 3, 2); A, B, C = (q[t[:, k]] for k in range(3)); away = (np.cross(B - A, C - A) * o[t].sum(1)).sum(1) < 0; t[away] = t[away][:, ::-1]; w[away] = w[away][:, ::-1]; return q, o, t, w  # thinning can turn a small triangle over
COL = dict(white=(0.62, 0.6, 0.56), bed=(0.4, 0.31, 0.2), chair=(0.2, 0.1, 0.06), main=(0.55, 0.5, 0.43), second=(0.5, 0.25, 0.04))
def look(piece, parts, solids):
    sc = bpy.context.scene
    def put(V, F, c):
        me = bpy.data.meshes.new('m'); me.from_pydata([tuple(map(float, v)) for v in V], [], [list(map(int, q)) for q in F]); me.polygons.foreach_set('use_smooth', np.ones(len(F), bool)); ob = bpy.data.objects.new('m', me); sc.collection.objects.link(ob); m = bpy.data.materials.new('m'); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*c, 1); b.inputs['Roughness'].default_value = 0.9; me.materials.append(m)
    for f, tag, _ in parts: put(f.P, f.F, COL.get(tag, COL['main']))
    for V, F in solids: put(V, F, (0.25, 0.25, 0.27))
    P = np.concatenate([f.P for f, _, _ in parts]); lo, hi = P.min(0), P.max(0); c, R = (lo + hi) / 2, np.linalg.norm(hi - lo) / 2; w = bpy.data.worlds.new('w'); w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (0.5, 0.6, 0.8, 1); w.node_tree.nodes['Background'].inputs[1].default_value = 0.35; sc.world = w
    l = bpy.data.lights.new('l', 'AREA'); l.energy = 110 * R * R; l.size = R * 0.6; o = bpy.data.objects.new('l', l); o.location = Vector(c) + Vector((-1.7, -0.7, 1.0)) * R * 1.4; o.rotation_euler = (Vector(c) - o.location).to_track_quat('-Z', 'Y').to_euler(); sc.collection.objects.link(o)
    cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); cam.data.lens = 50; cam.location = Vector(c) + Vector((0.55, -1.0, 0.62)).normalized() * R * 3.0; cam.rotation_euler = (Vector(c) - cam.location).to_track_quat('-Z', 'Y').to_euler(); sc.collection.objects.link(cam); sc.camera = cam
    sc.render.engine = 'CYCLES'; sc.cycles.samples = 16; sc.cycles.use_denoising = True; sc.render.threads_mode = 'FIXED'; sc.render.threads = 3; sc.render.resolution_x, sc.render.resolution_y = 720, 480; sc.render.image_settings.file_format = 'PNG'; sc.render.filepath = f'{OUT}/{piece}.png'; sc.view_settings.view_transform = 'AgX'; bpy.ops.render.render(write_still=True); log('pictured')

# ---- the pieces
FLOOR = ([(-3, -3, 0), (3, -3, 0), (3, 3, 0), (-3, 3, 0)], [(0, 1, 2, 3)])
def rest(tilt, w=3, h=1.0): return ([(-w, 0, 0), (w, 0, 0), (w, h * sin(tilt), h * cos(tilt)), (-w, h * sin(tilt), h * cos(tilt))], [(0, 1, 2, 3)])
def seat(seed, w=1.0, d=0.82, h=0.165, plan=None, r=0.05, seg=0.021, welt=0.0045, ease=1.016, bend=0.025, foam=0.012):
    f = boxed(w, d, h, seg, r, T(0, 0, 0.004), plan); settle(f, [Plane((0, 0, 0), (0, 0, 1))], 0.8, plump=0.6, foam=foam, bend=bend, ease=ease, gather=0.985, seed=seed, rough=0.006, wait=0.1, drag=4, g=4); relax(f, 1); return [(f, 'main', welt)], [FLOOR]
def cushion(seed, w, h, thick, foot=0.16, lean=1.25, yaw=0.0, roll=0.0, x=0.0, tilt=0.2, hits=None, z=0.0, y=0.0, seg=0.0145, gather=0.95, ease=1.01, bend=0.025, taper=0.06, g=4, round_=0.045, tag='main', welt=0.004, secs=1.5, plump=0.5, hold=0.0):
    """A stuffed cushion set down on its lower edge that then sinks back against its support."""
    M = T(x, y - foot, z + 0.012) @ RZ(yaw) @ RX(lean) @ T(0, h / 2, 0) @ RZ(roll); f = sack(w, h, seg, taper, M, thick * 0.35, round_)
    if hold: f.goal = sack(w, h, seg, taper, M, thick * 0.5, round_).P
    hits = hits or [Plane((0, 0, 0), (0, 0, 1), 0.9), Plane((0, 0, 0), (0, -cos(tilt), sin(tilt)), 0.5)]
    settle(f, hits, secs, volume=w * h * thick * 0.56, plump=plump, fill=thick, bend=bend, gather=gather, ease=ease, seed=seed, rough=0.003, drag=2.5, g=g, foam=hold); relax(f, 1); return (f, tag, welt)
def toss(*q, **k): return [cushion(*q, **k)], [FLOOR, rest(k.get('tilt', 0.2))]
def filled(seed, w=1.0, d=0.82, h=0.17, plan=None, r=0.045, seg=0.0138, crown=0.036, side=0.014, sat=0.012, welt=0.0036, lim=0.503, **k):
    """A seat cushion: full, gathered along its seams, a little hollow where people sit."""
    f = boxed(w, d, h, seg, r, T(0, 0, 0.004), plan); f.seams = f.welts; low = np.where(f.P[:, 2] < 0.006)[0]; N = normals(f.P, f.F); blow(f, seed, pins=low, **{**dict(bend=8.0), **k}); firm(f, side + (crown - side) * np.clip(N[:, 2], 0, 1) ** 2); g = np.random.default_rng(seed); x, y, z = f.P.T; up = np.clip((z - h * 0.8) / (h * 0.3), 0, 1)
    if sat: f.P[:, 2] -= up * sat * np.exp(-((x - g.uniform(-0.08, 0.08)) / 0.23) ** 2 - ((y + 0.03) / 0.2) ** 2)
    if lim: f.P[:, 0] = against(f.P[:, 0], lim)
    f.welts = f.welts[:1]; return [(f, 'main', welt)], [FLOOR]
def leant(seed, w=1.0, h=0.53, t=0.1, crown=0.09, lean=1.40, tilt=0.1, seg=0.0142, r=0.05, welt=0.0036, lim=0.512, slump=0.22, drop=0.014, **k):
    """A loose back cushion, fuller towards its foot, leaning on the frame of a sofa. The origin is where the frame meets the seat."""
    f = boxed(w, h, t, seg, r, T(0, 0, -t / 2)); f.seams = f.welts; blow(f, seed, **k); firm(f, crown, 1.0); x, y, z = f.P.T; up = np.clip(y / h + 0.5, 0, 1); z = z * (1 + slump * (0.6 - up) * 1.6); y = y - drop * up ** 2 * np.maximum(0, 1 - (2 * x / w) ** 2); f.P = np.column_stack([against(x, lim), y, z])
    M = RX(lean) @ T(0, h / 2, 0); f.P = at(M, f.P); f.P[:, 2] = soften(f.P[:, 2] + 0.012, 0.009); n = np.array([0, -cos(tilt), sin(tilt)]); d = f.P @ n; f.P += np.outer(-np.percentile(d, 4) + 0.0 * d, n); d = f.P @ n; f.P += np.outer(soften(d, 0.012) - d, n); return [(f, 'main', welt)], [FLOOR, rest(tilt)]
def knife(seed, w, h, full=0.085, foot=0.13, lean=1.3, yaw=0.0, roll=0.0, tilt=0.2, chop=0.0, seg=0.0125, taper=0.05, welt=0.003, **k):
    """A stuffed pillow with one seam round its edge, set down on its lower edge and leaning."""
    f = sack(w, h, seg, taper, round_=0.05); f.seams = f.welts; blow(f, seed, **{**dict(fill=2.0, ease=0.010, seam=0.028, bend=8.0, even=0.6), **k}); firm(f, full * 1.15, 1.0); x, y, z = f.P.T; up = np.clip(y / h + 0.5, 0, 1); f.P[:, 2] *= 1 + 0.35 * (0.5 - up)
    if chop: f.P[:, 1] -= chop * h * np.exp(-(x / (0.17 * w)) ** 2) * up ** 3; f.P[:, 2] *= 1 - 0.55 * chop / 0.1 * np.exp(-(x / (0.12 * w)) ** 2) * up ** 2
    M = T(0, -foot, 0.0) @ RZ(yaw) @ RX(lean) @ T(0, h / 2, 0) @ RZ(roll); f.P = at(M, f.P); f.P[:, 2] = soften(f.P[:, 2] - np.percentile(f.P[:, 2], 1.5) + 0.004, 0.008); n = np.array([0, -cos(tilt), sin(tilt)]); d = f.P @ n; f.P += np.outer(soften(d, 0.012) - d, n) if d.min() < 0.03 else 0; return [(f, 'main', welt)], [FLOOR, rest(tilt)]
def outline(w, h, top, foot): 
    """A shape to cut: w wide, h high, rounded above and below by different radii."""
    def plan(u, v): x, y = w / 2 * u, h / 2 * v; r = np.where(v > 0, top, foot); ix, iy = np.clip(x, r - w / 2, w / 2 - r), np.clip(y, r - h / 2, h / 2 - r); ex, ey = x - ix, y - iy; l = np.hypot(ex, ey); k = np.where(l > 0, np.maximum(np.abs(ex), np.abs(ey)) / np.maximum(l, 1e-9), 1); return ix + ex * k, iy + ey * k
    return plan
def arm(seed, w=0.24, h=0.53, d=1.0, seg=0.0165, welt=0.0036, **k):
    """The arm of a sofa: cloth wrapped over it from side to side, with a panel sewn into each end. The origin is the middle of its foot; the front looks to -y."""
    f = boxed(w, h, d, seg, 0.05, T(0, d / 2, h / 2) @ RX(pi / 2), outline(w, h, 0.075, 0.02)); f.seams = f.welts; low = np.where(f.P[:, 2] < 0.012)[0]; N = normals(f.P, f.F); blow(f, seed, pins=low, **{**dict(fill=2.0, ease=0.010, seam=0.03, bend=8.0), **k}); firm(f, 0.008 + 0.012 * np.clip(N[:, 2], 0, 1) + 0.010 * np.clip(-N[:, 1], 0, 1), 0.7); return [(f, 'main', welt)], [FLOOR]
def panel(seed, w=0.56, h=1.12, t=0.085, top=0.035, foot=0.03, puff=(0.010, 0.028), hem=False, **k):
    """An upright padded panel for the head of a bed or the outside of a sofa. The origin is the middle of its foot, at the back; the front looks to -y."""
    f = boxed(w, h, t, 0.0155, 0.03, T(0, 0, h / 2) @ RX(pi / 2), outline(w, h, top, foot)); f.seams = f.welts; back = np.where((f.P[:, 1] > -0.004) | (hem & (f.P[:, 2] < 0.004)))[0]; N = normals(f.P, f.F); blow(f, seed, pins=back, **{**dict(ease=0.012, seam=0.04, bend=6.0), **k}); firm(f, puff[0] + puff[1] * np.clip(-N[:, 1], 0, 1) ** 2); f.P[:, 0] = against(f.P[:, 0], w / 2 + 0.001, 0.15); f.welts = f.welts[:1]; return [(f, 'main', 0.003)], [FLOOR]
def hugging(seed, R=0.335, arms=0.24, t=0.052, z0=0.10, z1=0.73, zi=0.10, slope=0.13, tilt=0.09, ribs=13, seg=0.0135, deep=0.013, inward=0.0, welt=0.0034, sweep=pi / 2, **k):
    """The back of a chair that runs on into its arms. ribs: upright channels stitched into the inside. The origin is on the floor under the middle of the seat; the back stands at +y."""
    L = 2 * (R * sweep + arms); nu = int(round(L / seg / 2)) * 2; l = np.linspace(-1, 1, nu + 1); l = np.sign(l) * (1 - (1 - np.abs(l)) ** 1.35) * L / 2; al = np.abs(l); sg = np.sign(l); bent = np.minimum(al, R * sweep) / R; run = np.maximum(al - R * sweep, 0); th_ = bent; ex, ey = np.sin(th_) * sg, np.cos(th_); cx = R * np.sin(th_) * sg + run * np.cos(th_) * sg * (1 if sweep < pi / 2 else 0) - inward * sg * (run / max(arms, 1e-6)) ** 2; cy = R * np.cos(th_) - run * np.sin(th_)
    g = np.clip((al - (L / 2 - t)) / t, 0, 1); e = np.maximum(np.sqrt(1 - g ** 2), 0.0005); top = z1 - slope * (al / (L / 2)) ** 2.2 - t * 0.5 * (1 - e); T_ = t * e; zt = top - T_; no, ni, na = round((z1 - z0) / seg), round((z1 - zi) / seg), max(8, round(pi * t / seg)); S = []
    for q in np.linspace(0, 1, no + 1)[:-1]: S.append((np.ones(nu + 1), z0 + (zt - z0) * q))
    for q in np.linspace(0, pi, na + 1): S.append((np.full(nu + 1, cos(q)), zt + sin(q) * T_))
    for q in np.linspace(0, 1, ni + 1)[1:]: S.append((-np.ones(nu + 1), zt + (zi - zt) * q))
    rows = len(S); c = np.array([q[0] for q in S]); z = np.array([q[1] for q in S]); off = c * T_ + tilt * np.maximum(z - z0, 0) * (0.35 + 0.65 * np.cos(th_) ** 2 if sweep >= pi / 2 else 1); inner = np.zeros(rows, bool); inner[no + na * 5 // 8:] = True; ch = np.zeros(nu + 1, bool)
    if ribs: at_ = np.round(np.linspace(0, nu, ribs + 2)[1:-1]).astype(int); ch[at_] = True; near = np.min(np.abs(l[:, None] - l[at_]), axis=1); gap_ = np.diff(l[at_]).mean(); full = np.sqrt(np.clip(1 - (1 - np.minimum(near, gap_ / 2) / (gap_ / 2)) ** 2, 0, 1)); down = np.clip((np.arange(rows) - no - na * 0.45) / (na * 0.4), 0, 1)[:, None]; off = off + down * e * (deep * 0.6 - full * deep * 1.6)  # each channel already stands out, so the cloth is only too wide across it
    X, Y = cx + ex * off, cy + ey * off; P = np.stack([X, Y, z], 2).reshape(-1, 3); f = Fabric(); gi = f.panel(nu, rows - 1, P, np.column_stack([np.tile(l, rows), np.repeat(np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(np.stack([X, Y, z], 2)[:, nu // 2], axis=0), axis=1))]), nu + 1)])); f.done(); N = normals(f.P, f.F); m = f.P[gi[2, nu // 2]] ; f.F, f.U = (f.F, f.U) if N[gi[2, nu // 2]][1] > 0 else (f.F[:, ::-1], f.U[:, ::-1])
    pins = np.concatenate([gi[0], gi[-1], gi[:, 0], gi[:, -1]] + ([gi[no + na * 3 // 4:, :][:, ch].ravel()] if ribs else [])); inside = np.repeat(np.arange(rows) >= no + na // 2, nu + 1)
    f.seams = [gi[no]] + ([gi[no + na * 3 // 4:, j] for j in np.where(ch)[0]] if ribs else []); f.welts = []; blow(f, seed, pins=pins, **{**dict(fill=2.0, ease=0.005 if ribs else 0.012, seam=0.022 if ribs else 0.03, bend=6.0 if ribs else 8.0), **k}); firm(f, np.where(inside, 0.03 if ribs else 0.016, 0.007), 0.8 if ribs else 0.7, 0.02 if ribs else 0.045); return [(f, 'main', 0)], [FLOOR]

def grid_of(P, F): return P, F
def boxes(*q):  # simple blocks, for the preview only
    V, F = [], []
    for c, z in q:
        k = len(V); V += [(c[0] + sx * z[0] / 2, c[1] + sy * z[1] / 2, c[2] + sz * z[2] / 2) for sx in (-1, 1) for sy in (-1, 1) for sz in (-1, 1)]; F += [tuple(k + i for i in f) for f in ((0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3))]
    return V, F
def bed(w, seed, kind):
    """A made bed. The origin is the middle of the mattress top; the headboard stands at +y."""
    L = 2.15; g = np.random.default_rng(seed); mat, base = ((0, 0, -0.135), (w, L, 0.27)), ((0, 0, -0.355), (w + 0.12, L + 0.06, 0.25)); hits = [Box(*mat, 0.06, 0.55), Box(*base, 0.04, 0.4), Plane((0, L / 2 + 0.005, 0), (0, -1, 0), 0.5)]; S = [boxes(((0, 0, -0.15), (w - 0.05, L - 0.05, 0.26)), base, ((0, L / 2 + 0.06, 0.2), (w + 1.5, 0.1, 1.1)))]
    # duvet: two layers with filling between them, turned back at the top
    yh, fold, W, t = L / 2 - 0.66, 0.30, w + 0.62, 0.042; R = 0.05; D = fold + pi * R + (yh + L / 2 + 0.3); seg = 0.034; nu, nv = round(W / seg), round(D / seg); u, v = np.meshgrid(np.linspace(-1, 1, nu + 1), np.linspace(0, 1, nv + 1)); u, v = u.ravel(), v.ravel(); s = v * D; a_ = np.clip((s - fold) / R, 0, pi); z0 = 0.05
    y = np.where(s < fold, yh - fold + s, np.where(a_ < pi, yh + R * np.sin(a_), yh - (s - fold - pi * R))); z = np.where(a_ < pi, z0 + R + R * np.cos(a_), z0); ny, nz = np.where(a_ < pi, np.sin(a_), 0), np.where(a_ < pi, np.cos(a_), -1.0); f = Fabric(); X = np.column_stack([u * W / 2, s]); e = (np.abs(u) > 1 - 1e-9) | (v < 1e-9) | (v > 1 - 1e-9); q = np.where(e, 0, 0.018)
    wave = 0.006 * np.sin(u * 5 + s * 3 + seed); P = lambda k: np.column_stack([u * W / 2, y + ny * k * q, z + nz * k * q + wave]); A = f.panel(nu, nv, P(-1), X, True).ravel(); ei = np.where(e)[0]; B = f.panel(nu, nv, P(1), X, False, {i: A[i] for i in ei}).ravel(); f.welts = [A[ei[np.argsort(np.arctan2(v[ei] - 0.5, u[ei] / 2))]]]; i = np.where(~e)[0]; m = np.minimum(1, np.minimum(np.minimum(1 - np.abs(u[i]), 2) * W / 2, np.minimum(v[i], 1 - v[i]) * D) / 0.07) ** 0.5; f.pair = (A[i], B[i], m * (0.86 + 0.14 * np.sin(u[i] * 9 + seed) * np.sin(s[i] * 7)))
    A2, B2 = A.reshape(nv + 1, nu + 1), B.reshape(nv + 1, nu + 1); n1 = round(fold / seg); n2 = round((fold + pi * R) / seg)
    def outward(p):  # which way is out of the bed: up on the top, sideways on the drops, in between round the edge
        ex = np.maximum(np.abs(p[:, 0]) - (w / 2 - 0.07), 0) * np.sign(p[:, 0]); ez = np.where(ex == 0, 1.0, np.maximum(p[:, 2] + 0.07, 0)); n = np.column_stack([ex, np.zeros(len(p)), ez + 1e-6]); return n / np.linalg.norm(n, axis=1, keepdims=True)
    class Turned:  # the turned-back part lies on the part below it, down the sides too
        mu = 0.5
        def push(s_, p, gap):
            I, M = [], []
            for r in range(0, n1 + 1):
                k = min(nv, n2 + (n1 - r)); a1, b1, a2, b2 = A2[r], B2[r], A2[k], B2[k]; m = outward((p[a2] + p[b2]) / 2); on = lambda i: (p[i] * m).sum(1); d = np.maximum(on(a2), on(b2)) + 0.007 - np.minimum(on(a1), on(b1)); j = np.where(d > 0)[0]
                if not len(j): continue
                e = m[j] * d[j, None]; p[a1[j]] += e; two = b1[j] != a1[j]; p[b1[j][two]] += e[two]; I.append(a1[j]); M.append(m[j])
            if not I: return np.zeros(0, int), np.zeros((0, 3))
            I, first = np.unique(np.concatenate(I), return_index=True); return I, np.concatenate(M)[first]
    f.done(); settle(f, hits + [Turned()], 1.5, volume=W * D * t * 0.8, vol_k=0.15, fill=t, plump=0.5, bend=0.02, shear=0.1, ease=1.035, gather=0.985, gap=0.003, seed=seed, rough=0.004, drag=3, wait=0.0, g=7, squash=0.6); relax(f, 1); [Turned().push(f.P, 0) for _ in range(2)]; parts = [(f, 'white', 0)]; nf = nu * nv; skin = np.concatenate([f.F[n2 * nu:nf], f.F[nf:nf + n2 * nu]]); duvet = Solid(f.P, skin, 0.7, 0.12, 2)
    # the lining stays inside: it only shows as the thickness of the hem, so the rest of it can go
    lining = np.concatenate([A2[:n2 + 1].ravel(), B2[n2 + 1:].ravel()]); face = np.concatenate([B2[:n2 + 1].ravel(), A2[n2 + 1:].ravel()]); m = lining != face; lining, face = lining[m], face[m]; Nf = normals(f.P, skin)[face]; f.P[lining] = f.P[face] - Nf * np.clip(-((f.P[lining] - f.P[face]) * Nf).sum(1, keepdims=True), 0.006, 0.05)
    row, col = np.divmod(np.arange(nf), nu); hem = (col < 2) | (col >= nu - 2) | (row < 2) | (row >= nv - 2); keep = np.concatenate([(row >= n2) | hem, (row < n2) | hem]); f.F, f.U = f.F[keep], f.U[keep]
    # pillows: two rows leaning on the headboard, then one or two cushions
    pw, ph = (0.90, 0.52) if w > 2 else (0.80, 0.50); rows = [(0.25, 1.2, -0.25, 'white', 1), (0.45, 1.06, 0, 'white', 0.97)]; walls = []
    top = [Box(*mat, 0.06, 0.95), Plane((0, L / 2 + 0.005, 0), (0, -1, 0), 0.6), duvet]
    for r, (foot, lean, _, tag, k) in enumerate(rows):
        now = []
        for sx in (-1, 1):
            c = cushion(seed * 7 + r * 2 + sx, pw * k, ph * k, 0.19, foot, lean + g.uniform(-0.05, 0.05), g.uniform(-0.05, 0.05), g.uniform(-0.03, 0.03), sx * (w / 4 + 0.01) + g.uniform(-0.02, 0.02), hits=top + walls + ([now[0]] if now else []), y=L / 2, z=0.0, gather=0.965, ease=1.014, bend=0.014, taper=0.05, tag=tag, welt=0, secs=1.1, plump=0.3, g=6, seg=0.017, hold=0.0022); parts.append(c); now.append(Solid(c[0].P, c[0].F, 0.6))
        walls += now
    for i, (x, cw, ch, foot, tag) in enumerate({'one': [(0, 0.95, 0.36, 0.65, 'bed')], 'two': [(-0.29, 0.52, 0.52, 0.66, 'chair'), (0.29, 0.52, 0.52, 0.67, 'bed')], 'three': [(-0.36, 0.55, 0.55, 0.64, 'bed'), (0.36, 0.55, 0.55, 0.65, 'bed'), (0.02, 0.62, 0.34, 0.83, 'chair')]}[kind]):
        c = cushion(seed * 11 + i, cw, ch, 0.15, foot, 0.98, g.uniform(-0.1, 0.1), g.uniform(-0.05, 0.05), x, hits=top + walls, y=L / 2, z=0.085, tag=tag, secs=1.1, g=6, seg=0.016, hold=0.0016, ease=1.004); parts.append(c); walls.append(Solid(c[0].P, c[0].F, 0.6))
    # a throw across the foot, gathered loosely into soft folds
    W2, L2, k = w + 0.72, 1.0, 0.74; yc = -L / 2 + 0.62; ph_ = g.uniform(0, 6, 3)
    def lay(c, l): q = l - L2 / 2; return np.column_stack([c + 0.03 * np.sin(l * 5), yc + q * k + 0.03 * np.sin(c * 2.2 + ph_[0]) + c * 0.03, 0.11 + 0.032 * np.sin(l * 2 * pi / 0.145 + ph_[1] + 0.8 * np.sin(c * 1.7)) + 0.0 * c])
    h = sheet(W2, L2, 0.023, lay); h.P[:, 2] += 0.0; settle(h, [Solid(f.P, skin, 0.75, 0.12, 3), Box(*base, 0.04, 0.4)], 1.1, bend=0.02, shear=0.1, ease=1.0, gap=0.007, seed=seed + 1, rough=0.002, drag=3, wait=0.0, g=7, squash=0.5); relax(h, 1); lined(h, 0.009); parts.append((h, 'bed', 0))
    # it weighs on the duvet: a slight dent under it and along its hem, which therefore lies on the duvet and never in it
    near = KDTree(len(h.P)); [near.insert(q_, i_) for i_, q_ in enumerate(h.P.tolist())]; near.balance(); e = np.clip((0.065 - np.array([near.find(q_)[2] for q_ in f.P.tolist()])) / 0.045, 0, 1); e = e * e * (3 - 2 * e); N_ = normals(f.P, skin); N_[lining], e[lining] = N_[face], e[face]; f.P -= N_ * 0.007 * e[:, None]; return parts, S, True
def armthrow(seed):
    """A fringed blanket thrown over the left arm of a sofa. The origin is the outer foot of the arm; x runs along the seat. It falls from just above onto the real arm and cushion, in every variant and in the size they have in the big sofas (Rooms.sofa)."""
    def got(name, M, wide=1.0, deep=1.0): q = np.load(f'{OUT}/{name}.npz'); return at(M @ np.diag([wide, deep, 1.0, 1.0]), q['V0']), q['F0'] if wide > 0 else q['F0'][:, ::-1]
    S = [got(n, T(0.12, 0.14, 0.066), 1.0, 1.02) for n in ('arm0', 'arm1')] + [got(f'seat{j}', T(0.777, 0.033, 0.264), t * 1.0616, 1.0036) for j in range(3) for t in (1, -1)] + [boxes(((0.65, 0.1, 0.16), (0.82, 0.8, 0.2)))]; g = np.random.default_rng(seed); W, L, k = 0.92, 1.42, 0.66; path = np.array([(-0.06, 0.16), (-0.055, 0.60), (-0.02, 0.665), (0.12, 0.69), (0.25, 0.665), (0.30, 0.60), (0.36, 0.545), (1.2, 0.535)]); d = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(path, axis=0).T))]); p = g.uniform(0, 6, 8)
    def lay(c, l):
        w = 0.55 * np.sin(c * 2 * pi / 0.21 + p[0] + 0.9 * np.sin(l * 2.3 + p[1])) + 0.35 * np.sin(c * 2 * pi / 0.13 + p[2] + 1.3 * np.sin(l * 3.1 + p[3])) + 0.2 * np.sin(c * 2 * pi / 0.33 + p[4] + l * 2.0); nx, nz = np.interp(l, d, np.gradient(path[:, 1], d)), np.interp(l, d, np.gradient(path[:, 0], d)); a = 0.026 * (1 - 0.35 * np.exp(-((l - 0.62) / 0.2) ** 2)); return np.column_stack([np.interp(l, d, path[:, 0]) - nx * (w + 1) * a, c * k + 0.05 * np.sin(l * 2.1 + p[5]) - 0.07 * l, np.interp(l, d, path[:, 1]) + nz * (w + 1) * a])
    f = sheet(W, L, 0.0165, lay); fall(f, S, seed); relax(f, 1); ends = [(f.grid[0], f.grid[2]), (f.grid[-1], f.grid[-3])]; cut = [(f.P[a], f.P[a] - f.P[b]) for a, b in ends]; lined(f, 0.007); q = Fabric(); q.whole = True; V, F, U = [], [], []; under = [BVHTree.FromPolygons(np.asarray(v).tolist(), [tuple(map(int, t)) for t in f_]) for v, f_ in S]
    def lie(p): z = [h[0].z + 0.0045 for h in (t.ray_cast(Vector((p[0], p[1], 2.0)), Vector((0, 0, -1))) for t in under) if h[0]]; return np.array([p[0], p[1], max([p[2], *z])]) # on the cushion, not in it
    for e, (A, D) in enumerate(cut):  # a fringe of twisted threads at both ends
        s_ = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(A, axis=0), axis=1))]); n = int(W / 0.0095); D = D / np.linalg.norm(D, axis=1, keepdims=True)
        for x in (np.arange(n) + 0.5) / n * s_[-1]:
            a, b = (np.array([np.interp(x, s_, Q[:, j]) for j in range(3)]) for Q in (A, D)); side = np.array([np.interp(min(x + 0.01, s_[-1]), s_, A[:, j]) for j in range(3)]) - a; side = side / (np.linalg.norm(side) + 1e-9); b = b + side * g.normal(0, 0.10) + (np.array([0, 0, -1.2]) if e == 0 else np.zeros(3)); b = b / np.linalg.norm(b); l = g.uniform(0.05, 0.06); up = np.array([0, 0, 1.0] if e else [-1.0, 0, 0]); r0 = 0.0032; bow = g.normal(0, 0.006); m = len(V); turn = np.cross(side, b) @ up > 0
            for k_, (o, c_) in enumerate(((0.0, 1.0), (0.5, 0.95), (1.0, 0.85))): c0 = a + b * l * o + side * bow * o * o; c0 = lie(c0 - np.array([0, 0, 0.014 * o])) if e else c0; V += [c0 + (side * cos(t) + up * sin(t)) * r0 * c_ for t in (0, pi / 2, pi)]; U += [(x + t_ * 0.004, l * o) for t_ in range(3)]
            for r in range(2): F += [(q_ if turn else q_[::-1]) for q_ in ((m + 3 * r + i, m + 3 * r + 3 + i, m + 3 * r + 4 + i, m + 3 * r + 1 + i) for i in range(2))]
    q.P, q.F = np.array(V), np.array(F); q.U = np.array(U)[q.F]; q.n = len(V); N = normals(q.P, q.F); c = q.P[q.F].mean(1); return [(f, 'bed', 0), (q, 'bed', 0)], S, True
def fall(f, solids, seed=0, frames=62, bend=0.6, taut=12, mass=0.22, gap=0.005, hold=()):
    """Lets a sheet drop onto things and lie on them (Blender's cloth, with friction and with its own folds in the way)."""
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; me = bpy.data.meshes.new('c'); me.from_pydata(f.P.tolist(), [], f.F.tolist()); ob = bpy.data.objects.new('c', me); sc.collection.objects.link(ob)
    for V, F in solids: q = bpy.data.meshes.new('s'); q.from_pydata([tuple(map(float, v)) for v in V], [], [tuple(map(int, t)) for t in F]); o = bpy.data.objects.new('s', q); sc.collection.objects.link(o); o.modifiers.new('c', 'COLLISION'); o.collision.thickness_outer = 0.004; o.collision.thickness_inner = 0.05; o.collision.cloth_friction = 25; o.collision.damping = 0.6
    m = ob.modifiers.new('c', 'CLOTH'); s = m.settings; s.quality = 7; s.mass = mass; s.air_damping = 2.0; s.tension_stiffness = s.compression_stiffness = taut; s.shear_stiffness = 3; s.bending_model = 'ANGULAR'; s.bending_stiffness = bend; s.tension_damping = s.compression_damping = s.shear_damping = 8; s.bending_damping = 0.8
    c = m.collision_settings; c.use_collision = True; c.distance_min = gap; c.collision_quality = 3; c.friction = 25; c.use_self_collision = True; c.self_distance_min = gap; c.self_friction = 12; m.point_cache.frame_start = sc.frame_start = 1; m.point_cache.frame_end = sc.frame_end = frames
    for i in range(1, frames + 1): sc.frame_set(i)
    e = ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); q = np.empty(f.n * 3); e.vertices.foreach_get('co', q); f.P = q.reshape(-1, 3).astype(float); log('fallen', f.n, 'points, size', np.ptp(f.P, axis=0).round(3), 'lowest', f.P[:, 2].min().round(3), 'ok' if np.isfinite(f.P).all() and np.ptp(f.P, axis=0).max() < 4 else 'BLEW UP'); return f
def curtain(piece, seed, w=0.8, h=3.0, full=2.15, n=6):
    """A curtain on a track. Its folds are the curve a strip of cloth takes when it is pushed together: they hang straight from the tape and loosen a little on the way down. Drawn, not simulated: a simulation dents them."""
    g = np.random.default_rng(seed); Z = np.array([0, 0.052, 0.058, 0.064, 0.2, 0.45, 0.8, 1.2, 1.6, 2.0, 2.35, 2.62, 2.82, 2.93, 3.0]) * h / 3; W = w * full; s = np.linspace(0, 1, 4001); size = g.uniform(0.85, 1.15, n); fold = np.interp(s, np.concatenate([[0], np.cumsum(size)]) / size.sum(), np.arange(n + 1)); k = np.arange(n + 1); a, p, q = 1.565 * g.uniform(0.95, 1.05, n + 1), g.uniform(0, 6, n + 1), g.uniform(0, 6, n + 1); rows = []
    for z in Z:
        loose = 1 - z / h; turn = np.interp(fold, k, a * (1 + 0.09 * loose * np.sin(z * 1.5 + q))) * np.sin(2 * pi * (fold + np.interp(fold, k, 0.045 * loose * np.sin(z * 1.2 + p)) * np.minimum(1, np.minimum(fold, n - fold) * 3)))
        x, y = (np.concatenate([[0], np.cumsum((t[1:] + t[:-1]) / 2)]) * W / 4000 for t in (np.cos(turn), np.sin(turn))); x = (x / x[-1] - 0.5) * w * (1 + 0.025 * loose * sin(z * 1.4 + p[0])); y -= np.linspace(y[0], y[-1], len(y)); rows.append(np.column_stack([x, y - y.mean() + 0.006 * loose * sin(z + q[0]), np.full(len(x), 0.008 + z * (h - 0.008) / h)]))
    P = np.stack(rows); N = np.cross(np.gradient(P, Z, axis=0), np.gradient(P, axis=1)); N /= np.linalg.norm(N, axis=2, keepdims=True); P[2] -= N[2] * 0.0016  # the seam of the hem pulls in
    bent = np.concatenate([[0], np.cumsum(np.abs(np.diff(1.565 * np.sin(2 * pi * fold))) + 6 * 1.565 * 4 / 4000 * 0.45)]); at = np.round(np.interp(np.linspace(0, bent[-1], n * 16 + 1), bent, np.arange(len(s)))).astype(int); V, N = P[:, at].reshape(-1, 3), N[:, at].reshape(-1, 3)  # more points where it turns
    c, l = np.meshgrid(s[at] * W - W / 2, h - Z); F = grid_faces(len(at) - 1, len(Z) - 1)[:, ::-1]; np.savez_compressed(f'{OUT}/{piece}.npz', n=1, V0=V.astype(np.float32), N0=N.astype(np.float32), U0=np.column_stack([c.ravel(), l.ravel()]).astype(np.float32), F0=F.astype(np.int32), m0='main', w0=0, W0=np.zeros((0, 3), np.float32), L0=np.zeros(0, int))
    d = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); log(piece, 'saved', len(V), 'points', len(F), 'triangles, turned over', int(((d * N[F].sum(1)).sum(1) <= 0).sum()), 'deep %.3f' % np.ptp(V[:, 1])); bpy.ops.wm.read_factory_settings(use_empty=True); f = Fabric(); f.P, f.F = V, F; look(piece, [(f, 'main', 0)], [FLOOR])
round_plan = lambda R, n=2.6: (lambda u, v: (lambda m, r: (R * u * m / r, R * v * m / r))(np.maximum(np.abs(u), np.abs(v)) + 1e-12, (np.abs(u) ** n + np.abs(v) ** n) ** (1 / n) + 1e-12))
def seat_plan(a, back, front):
    """The outline of a seat between two arms: half a circle behind, nearly square in front."""
    def plan(u, v): n = np.where(v > 0, 2.15, 7.0); m = np.maximum(np.abs(u), np.abs(v)) + 1e-12; r = (np.abs(u) ** n + np.abs(v) ** n) ** (1 / n) + 1e-12; return a * u * m / r, np.where(v > 0, back, front) * v * m / r
    return plan
PIECES = {

    'bedA': lambda: bed(2.1, 21, 'one'), 'bedB': lambda: bed(2.1, 22, 'three'), 'bedC': lambda: bed(1.8, 23, 'two'), 'bedD': lambda: bed(1.8, 24, 'one'), 'armthrow': lambda: armthrow(31), 'curtain0': lambda: curtain('curtain0', 41), 'curtain1': lambda: curtain('curtain1', 42),
    'bench': lambda: filled(51, 1.5, 0.46, 0.13, r=0.04, crown=0.024, side=0.012, sat=0, lim=0, seg=0.0150), 'nest': lambda: filled(52, 0.556, 0.6, 0.15, plan=seat_plan(0.278, 0.29, 0.30), crown=0.036, side=0.010, sat=0.008, lim=0, seg=0.0125), 'pad': lambda: filled(53, 0.5, 0.48, 0.07, r=0.07, crown=0.02, side=0.010, sat=0.004, lim=0, seg=0.0125, seam=0.035),
    'seat0': lambda: filled(1, fill=2.0, bend=9), 'seat1': lambda: filled(2, fill=2.6, bend=5, ease=0.018), 'seat2': lambda: filled(3, fill=2.0, bend=7, seam=0.05, ease=0.02),
    'back0': lambda: leant(4, fill=2.2, bend=7), 'back1': lambda: leant(5, fill=2.6, bend=5, ease=0.02), 'back2': lambda: leant(6, fill=2.0, bend=8, seam=0.055, drop=0.022),
    'toss0': lambda: knife(7, 0.56, 0.56, foot=0.13), 'toss1': lambda: knife(8, 0.52, 0.52, foot=0.1, yaw=0.12, roll=0.05, chop=0.07), 'toss2': lambda: knife(9, 0.6, 0.6, foot=0.14, yaw=-0.08, roll=-0.03, chop=0.04), 'lumbar': lambda: knife(10, 0.68, 0.38, full=0.07, foot=0.12, lean=1.25, yaw=0.06, roll=0.02),
    'outer0': lambda: panel(91, 1.0, 0.63, 0.2, top=0.02, foot=0.006, hem=True, puff=(0.004, 0.009)), 'outer1': lambda: panel(92, 1.0, 0.63, 0.2, top=0.02, foot=0.006, hem=True, puff=(0.004, 0.009), ease=0.014),
    'arm0': lambda: arm(61, foam=0.0005), 'arm1': lambda: arm(62, foam=0.0005, ease=0.014), 'panel0': lambda: panel(71), 'panel1': lambda: panel(72), 'barrel': lambda: hugging(81, foam=0.0001), 'barrelp': lambda: hugging(82, ribs=0, foam=0.0002), 'dback': lambda: hugging(83, R=0.262, arms=0.0, t=0.03, z0=0.5, z1=0.84, zi=0.5, slope=0.1, tilt=0.06, ribs=0, seg=0.0125, sweep=pi / 2 - 0.02, foam=0.0005),
}
SIZE = dict(seat=6400, back=5600, toss=4200, lumbar=3600, arm0=3800, arm1=3800, outer=2600, armthrow=4400, bench=5200, nest=4400, pad=2600, panel=3600, barrel=8000, dback=2800, bed=30000)  # triangles
if __name__ == '__main__':
    for piece in a[1:]: r = PIECES[piece](); r and save(piece, *r, share=next((v for k, v in SIZE.items() if piece.startswith(k)), 0))
