# Small geometry kit: everything is collected as numpy arrays, then turned into a few big meshes.
import numpy as np, math, os
from math import pi, sin, cos

def T(x=0, y=0, z=0): m = np.eye(4); m[:3, 3] = (x, y, z); return m
def RZ(a): m = np.eye(4); c, s = cos(a), sin(a); m[0, 0] = c; m[0, 1] = -s; m[1, 0] = s; m[1, 1] = c; return m
def RX(a): m = np.eye(4); c, s = cos(a), sin(a); m[1, 1] = c; m[1, 2] = -s; m[2, 1] = s; m[2, 2] = c; return m
def RY(a): m = np.eye(4); c, s = cos(a), sin(a); m[0, 0] = c; m[0, 2] = s; m[2, 0] = -s; m[2, 2] = c; return m
def SC(x, y=None, z=None): m = np.eye(4); m[0, 0] = x; m[1, 1] = x if y is None else y; m[2, 2] = x if z is None else z; return m

BOOKS = {}  # the printed spines and covers (books.json)
def full_speed():
    """Windows 11 puts a long calculation without a window on the small energy-saving cores, which makes it about five times slower. This asks for normal speed."""
    if os.name != 'nt': return
    import ctypes
    q = (ctypes.c_uint32 * 3)(1, 1, 0); f = ctypes.windll.kernel32.SetProcessInformation; f.argtypes = [ctypes.c_void_p, ctypes.c_int, ctypes.c_void_p, ctypes.c_uint32]; return bool(f(ctypes.c_void_p(-1), 4, q, 12))
CLOTH, PIECES = [''], {}  # folder with the simulated soft furnishings, and the ones already read
RUGS = {  # h: how high the wool stands, fringe: how long, pic: how many metres wide its picture is meant to be, or edge: the part of the picture's width and height that is its border
    'rug_01': dict(h=0.024, fringe=0.085, pic=4.4), 'rug_02': dict(h=0.016, pic=4.8), 'rug_03': dict(h=0.011, fringe=0.06, edge=(0.094, 0.141)), 'rug_04': dict(h=0.018, pic=5.6), 'rug_05': dict(h=0.013, edge=(0.068, 0.101)), 'rug_06': dict(h=0.012, fringe=0.05, pic=5.0),
    'rug_07': dict(h=0.010, fringe=0.07, edge=(0.098, 0.146)), 'rug_08': dict(h=0.010, edge=(0.069, 0.094)), 'rug_09': dict(h=0.007, fringe=0.06, edge=(0.017, 0.044))}
FOOT = []  # furniture outlines for the drawn plan: (room, kind, height, points)

def single(V, F, gap=0.002, axes=(0, 1)):
    """Which item of a set every triangle belongs to: parts that touch, or stand on one another, are one item. Numbered from left to right. axes=(0, 1, 2): things above one another are items of their own."""
    _, of = np.unique(np.round(V * 20000).astype(np.int64), axis=0, return_inverse=True); f = of.ravel()[F]; lab = np.arange(f.max() + 1)
    while True:
        low = lab[f].min(1); new = lab.copy(); [np.minimum.at(new, f[:, i], low) for i in range(3)]; new = new[new]
        if (new == lab).all(): break
        lab = new
    c = lab[f[:, 0]]; box = {k: (V[F[c == k]].reshape(-1, 3).min(0) - gap, V[F[c == k]].reshape(-1, 3).max(0) + gap) for k in np.unique(c)}; to = {k: k for k in box}; go = True
    while go:
        go = False; ks = list(box)
        for i, a in enumerate(ks):
            for b in ks[i + 1:]:
                if a in box and b in box and all(box[a][0][q] < box[b][1][q] and box[b][0][q] < box[a][1][q] for q in axes): box[a] = (np.minimum(box[a][0], box[b][0]), np.maximum(box[a][1], box[b][1])); del box[b]; to = {k: a if v == b else v for k, v in to.items()}; go = True
    mid = {k: (box[k][0] + box[k][1]) / 2 for k in box}; order = sorted(box, key=lambda k: (round(float(mid[k][0]), 2), round(float(mid[k][1]), 2), float(mid[k][2]))); return np.array([order.index(to[k]) for k in c]), [(box[k][0] + gap, box[k][1] - gap) for k in order]

class Acc:
    """One bucket of geometry. Vertices are already split where normals or uvs differ."""
    def __init__(s): s.V, s.N, s.U, s.F, s.M, s.R, s.n, s.sheets, s.runs = [], [], [], [], [], [], 0, [], []
    def add(s, V, N, U, F, mat, room, M=None):
        V = np.asarray(V, float).reshape(-1, 3); N = np.asarray(N, float).reshape(-1, 3); F = np.asarray(F, int).reshape(-1, 3)
        if M is not None:
            V = V @ M[:3, :3].T + M[:3, 3]; A = M[:3, :3]
            N = N @ np.linalg.inv(A)
            if np.linalg.det(A) < 0: F = F[:, ::-1]
        N = N / np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9)
        s.V.append(V); s.N.append(N); s.U.append(np.asarray(U, float).reshape(-1, 2)); s.F.append(F + s.n)
        if isinstance(mat, str): s.M += [mat] * len(F)
        else: s.M += list(mat)
        s.R += [room] * len(F); s.n += len(V)
    def arrays(s): return np.concatenate(s.V), np.concatenate(s.N), np.concatenate(s.U), np.concatenate(s.F), np.array(s.M), np.array(s.R)

class Pen:
    """Draws into the buckets of one room, with a movable origin and the texture scale of each finish."""
    def __init__(s, lit, vtx, glass, emit, scale, room, base): s.lit, s.vtx, s.glass, s.emit, s.scale, s.room, s.base = lit, vtx, glass, emit, scale, room, base
    def _b(s, mat, lit):
        if mat.startswith('glow') or mat == 'flame': return s.emit
        if mat in ('pane', 'sheer', 'guard', 'shower', 'reeded', 'ware', 'water'): return s.glass
        return s.lit if lit else s.vtx
    def foot(s, pts, z=0.0, M=None, kind='f', open_=False):
        """Outline for the drawn floor plan."""
        m = s.base if M is None else s.base @ M; P = np.column_stack([np.asarray(pts, float)[:, :2], np.full(len(pts), z), np.ones(len(pts))]) @ m.T
        FOOT.append((s.room, kind, round(float(P[:, 2].max()), 2), [[round(float(x), 2), round(float(y), 2)] for x, y in P[:, :2]], int(open_)))
    def k(s, mat): return s.scale.get(mat, 1) or 1
    def raw(s, mat, V, N, U, F, M=None, lit=False): s._b(mat, lit).add(V, N, U, F, mat, s.room, s.base if M is None else s.base @ M)

    def run(s, mat, n):
        """The next two rows of n points follow a moulding from end to end, so their light can be evened out along it."""
        b = s._b(mat, False); b.runs += [(b.n, n), (b.n + n, n)]

    def quad(s, mat, o, a, b, M=None, uv=None, lit=True, seg=0):
        """Flat rectangle from corner o along a then b; the face looks towards a x b."""
        o, a, b = (np.asarray(v, float) for v in (o, a, b)); la, lb = np.linalg.norm(a), np.linalg.norm(b)
        if la < 1e-4 or lb < 1e-4: return
        nu, nv = (max(1, int(la / seg)), max(1, int(lb / seg))) if seg else (1, 1)
        i, j = np.meshgrid(np.linspace(0, 1, nu + 1), np.linspace(0, 1, nv + 1)); i, j = i.ravel(), j.ravel()
        V = o + np.outer(i, a) + np.outer(j, b); n = np.cross(a, b); k = s.k(mat)
        if uv: U = np.stack([uv[0] + (uv[2] - uv[0]) * i, uv[1] + (uv[3] - uv[1]) * j], 1)
        else: U = np.stack([i * la / k + (o @ a) / la / k, j * lb / k + (o @ b) / lb / k], 1)
        s.raw(mat, V, np.tile(n, (len(V), 1)), U, grid_faces(nu, nv), M, lit)

    def box(s, mat, x, y, z, w, d, h, M=None, skip='', lit=True, top=None, seg=0, grain='h'):
        """Plain box, x/y centred, z at the bottom. skip: any of  b(ottom) t(op) f(ront,-y) k(back,+y) l r"""
        x0, x1, y0, y1, z1 = x - w / 2, x + w / 2, y - d / 2, y + d / 2, z + h
        q = lambda o, a, b, m=mat: s.quad(m, o, a, b, M, None, lit, seg)
        if 't' not in skip: q((x0, y0, z1), (w, 0, 0), (0, d, 0), top or mat)
        if 'b' not in skip: q((x0, y1, z), (w, 0, 0), (0, -d, 0))
        if 'f' not in skip: q((x0, y0, z), (w, 0, 0), (0, 0, h))
        if 'k' not in skip: q((x1, y1, z), (-w, 0, 0), (0, 0, h))
        if 'l' not in skip: q((x0, y1, z), (0, -d, 0), (0, 0, h))
        if 'r' not in skip: q((x1, y0, z), (0, d, 0), (0, 0, h))

    def soft(s, mat, x, y, z, w, d, h, r=0.006, puff=0.0, seg=0.22, M=None, wob=0.0, seed=0):
        """Rounded, optionally puffed box: table tops, cushions, mattresses."""
        if min(w, d) > 0.15 and max(w, d) > 0.4 and z + h < 1.3: s.foot([(x - w / 2, y - d / 2), (x + w / 2, y - d / 2), (x + w / 2, y + d / 2), (x - w / 2, y + d / 2)], z + h, M)
        r = min(r, w / 2 - 1e-4, d / 2 - 1e-4, h / 2 - 1e-4); half = np.array([w, d, h]) / 2; k = s.k(mat); c0 = np.array([x, y, z + h / 2])
        def ax(L):
            a = np.linspace(-L / 2 + r, L / 2 - r, max(2, int(round((L - 2 * r) / seg)) + 1)); rr = [r] if r < 0.02 else [r, r * 0.45] if r < 0.045 else [r, r * 0.62, r * 0.3]
            return np.concatenate([[-L / 2 + r - q for q in rr], a, [L / 2 - r + q for q in rr[::-1]]])
        for n, u, v in ((0, 1, 2), (0, 2, 1), (1, 2, 0), (1, 0, 2), (2, 0, 1), (2, 1, 0)):
            sg = 1 if (u - n) % 3 == 1 else -1
            A, B = ax(2 * half[u]), ax(2 * half[v]); gi, gj = np.meshgrid(A, B); gi, gj = gi.ravel(), gj.ravel()
            P = np.zeros((len(gi), 3)); P[:, u] = gi; P[:, v] = gj; P[:, n] = sg * half[n]
            C = np.clip(P, -(half - r), half - r); D = P - C; D /= np.linalg.norm(D, axis=1, keepdims=True); Q = C + D * r
            if puff:
                f = (1 - (gi / half[u]) ** 2) * (1 - (gj / half[v]) ** 2); e = puff * (1 if n == 2 else 0.55); Q[:, n] += sg * e * np.sqrt(np.maximum(f, 0))
                D = D.copy(); D[:, u] += e * 1.6 * (gi / half[u]) ** 3 / half[u] ; D[:, v] += e * 1.6 * (gj / half[v]) ** 3 / half[v]
            if wob:
                a = Q[:, 0] + seed * 3.1; b = Q[:, 1] + seed * 1.7
                g = np.sin(a * 7 + 1.3 * np.sin(b * 5)) * 0.5 + np.sin(b * 11 + 1.7 * np.sin(a * 6)) * 0.35 + np.sin((a + b) * 17) * 0.15
                gx = np.cos(a * 7 + 1.3 * np.sin(b * 5)) * 3.5; gy = np.cos(b * 11 + 1.7 * np.sin(a * 6)) * 3.8
                Q[:, 2] += wob * g * (Q[:, 2] > -h / 4); D = D.copy()
                if n == 2: D[:, 0] -= wob * gx; D[:, 1] -= wob * gy
            F = grid_faces(len(A) - 1, len(B) - 1)
            s.raw(mat, Q + c0, D, np.stack([(gi + c0[u]) / k, (gj + c0[v]) / k], 1), F, M)

    def trim(s, mat, x0, x1, prof, M=None, seg=0.45, caps=True):
        """Moulding along a wall (x runs along it, -y is out of it): prof lists (out, z) points from the bottom to the top."""
        P = np.asarray(prof, float); n = max(1, round((x1 - x0) / seg)); x = np.linspace(x0, x1, n + 1); k = s.k(mat); w = 0.0; q = P[:, 0].max() + 0.015
        if x1 - x0 > 3 * q: x = np.unique(np.concatenate([[x0, x0 + q], x[(x > x0 + 2 * q) & (x < x1 - 2 * q)], [x1 - q, x1]])); n = len(x) - 1  # its ends touch other mouldings: see runs
        for (o0, z0), (o1, z1) in zip(P, P[1:]):
            l = math.hypot(o1 - o0, z1 - z0); V = np.concatenate([np.column_stack([x, np.full(n + 1, -o), np.full(n + 1, z)]) for o, z in ((o0, z0), (o1, z1))]); s.run(mat, n + 1); s.raw(mat, V, np.tile((0, -(z1 - z0), -(o1 - o0)), (len(V), 1)), np.column_stack([np.tile(x, 2) / k, np.repeat([w, w + l], n + 1) / k]), grid_faces(n, 1), M); w += l
        if caps:
            m = len(P); F = np.array([(0, j, j + 1) for j in range(1, m - 1)])
            for xe, sg in ((x0, -1), (x1, 1)): V = np.column_stack([np.full(m, xe), -P[:, 0], P[:, 1]]); s.raw(mat, V, np.tile((sg, 0, 0), (m, 1)), P / k, F if sg < 0 else F[:, ::-1], M)

    def mould(s, mat, x0, z0, x1, z1, prof, M=None, seg=0.45):
        """Moulding round a panel on a wall, mitred at its corners: prof lists (distance from the outer edge, out) points."""
        C, I = [(x0, z0), (x1, z0), (x1, z1), (x0, z1)], [(1, 1), (-1, 1), (-1, -1), (1, -1)]; at = lambda q, i, o: np.array([C[q][0] + I[q][0] * i, -o, C[q][1] + I[q][1] * i]); k = s.k(mat)
        for q in range(4):
            r = (q + 1) % 4; n = max(1, round(math.dist(C[q], C[r]) / seg)); t = np.linspace(0, 1, n + 1)[:, None]
            for (i0, o0), (i1, o1) in zip(prof, prof[1:]): a, b, c, d = at(q, i0, o0), at(r, i0, o0), at(q, i1, o1), at(r, i1, o1); V = np.concatenate([a + (b - a) * t, c + (d - c) * t]); s.run(mat, n + 1); s.raw(mat, V, np.tile(np.cross(b - a, c - a), (len(V), 1)), np.column_stack([V[:, 0] + V[:, 2], np.repeat([i0, i1], n + 1)]) / k, grid_faces(n, 1), M)

    def lathe(s, mat, prof, x=0, y=0, z=0, seg=28, M=None, sq=None, lit=False, fine=True):
        """Revolve (radius, height) points. sq=(a, b, n) turns the circle into a superellipse. seg: the least number of sides; larger things get more of them, unless fine is off."""
        R_ = max(q[0] for q in prof); seg = sides(R_, seg) if fine else seg
        if R_ > 0.16 and z + max(q[1] for q in prof) < 1.3: q = np.linspace(0, 2 * pi, 20, endpoint=False); e_ = 2 / sq[2] if sq else 1; g_ = lambda v: math.copysign(abs(v) ** e_, v); s.foot([(x + R_ * g_(cos(t)) * (sq[0] if sq else 1), y + R_ * g_(sin(t)) * (sq[1] if sq else 1)) for t in q], z + max(q_[1] for q_ in prof), M)
        grain = mat.startswith(('w_', 's_')) and not sq
        prof = np.asarray(soften(prof) if grain else prof, float); a = np.linspace(0, 2 * pi, seg + 1); c, q = np.cos(a), np.sin(a)
        if sq: e = 2 / sq[2]; c, q = np.sign(c) * np.abs(c) ** e * sq[0], np.sign(q) * np.abs(q) ** e * sq[1]
        n = len(prof); V = np.zeros((n * (seg + 1), 3)); N = np.zeros_like(V); U = np.zeros((len(V), 2)); k = s.k(mat)
        t = np.gradient(prof, axis=0); L = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(prof, axis=0).T))])
        for i in range(n):
            sl = slice(i * (seg + 1), (i + 1) * (seg + 1)); V[sl] = np.stack([c * prof[i, 0] + x, q * prof[i, 0] + y, np.full(seg + 1, prof[i, 1] + z)], 1)
            nr, nz = t[i, 1], -t[i, 0]; nx, ny = np.cos(a), np.sin(a)
            if sq: nx, ny = np.sign(np.cos(a)) * np.abs(np.cos(a)) ** (2 - 2 / sq[2]) / sq[0], np.sign(np.sin(a)) * np.abs(np.sin(a)) ** (2 - 2 / sq[2]) / sq[1]; m = np.hypot(nx, ny) + 1e-9; nx, ny = nx / m, ny / m
            N[sl] = np.stack([nx * nr, ny * nr, np.full(seg + 1, nz)], 1) + 1e-9
            U[sl] = np.stack([a / (2 * pi) * max(1, round(2 * pi * max(prof[:, 0]) / k)), np.full(seg + 1, L[i] / k)], 1)
        if not grain: s.raw(mat, V, N, U, grid_faces(seg, n - 1), M, lit); return
        d = np.abs(np.diff(prof, axis=0)); flat = d[:, 1] < 0.35 * d[:, 0]; i = 0  # wood and stone: straight across what lies flat, round about what stands up
        for j in range(1, n):
            if j < n - 1 and flat[j] == flat[i]: continue
            sl = slice(i * (seg + 1), (j + 1) * (seg + 1)); r = prof[i:j + 1, 0].max(); W = (V[sl, :2] - (x, y)) / k if flat[i] else np.stack([np.tile(a * r / k, j + 1 - i), U[sl, 1]], 1)
            s.raw(mat, V[sl], N[sl], W, grid_faces(seg, j - i), M, lit); i = j

    def cyl(s, mat, x, y, z, r, h, seg=20, M=None, r2=None, caps='tb', lit=False):
        r2 = r if r2 is None else r2; seg = sides(max(r, r2), seg); s.lathe(mat, [(r, 0), (r2, h)], x, y, z, seg, M, lit=lit)
        a = np.linspace(0, 2 * pi, seg, endpoint=False); k = s.k(mat)
        for c in caps:
            R, Z, sg = (r2, z + h, 1) if c == 't' else (r, z, -1)
            if R < 1e-4: continue
            V = np.concatenate([[[x, y, Z]], np.stack([x + R * np.cos(a), y + R * np.sin(a), np.full(seg, Z)], 1)]); i = np.arange(seg)
            F = np.stack([np.zeros(seg, int), 1 + i, 1 + (i + 1) % seg], 1); s.raw(mat, V, np.tile((0, 0, sg), (len(V), 1)), V[:, :2] / k, F if sg > 0 else F[:, ::-1], M, lit)

    def tube(s, mat, pts, r, seg=8, M=None, closed=False):
        P = np.asarray(pts, float); n = len(P); r = np.broadcast_to(r, n)  # one thickness, or one for every point
        tg = (np.roll(P, -1, 0) - np.roll(P, 1, 0)) if closed else np.gradient(P, axis=0)
        tg /= np.linalg.norm(tg, axis=1, keepdims=True) + 1e-12; up = np.array([0, 0, 1.0]) if abs(tg[0][2]) < 0.9 else np.array([1.0, 0, 0]); V, N, U = [], [], []; a = np.linspace(0, 2 * pi, seg + 1)
        for i in range(n):
            b = np.cross(tg[i], up); b /= np.linalg.norm(b) + 1e-12; c = np.cross(b, tg[i]); up = c
            d = np.outer(np.cos(a), b) + np.outer(np.sin(a), c); V.append(P[i] + d * r[i]); N.append(d); U.append(np.stack([a / 6.28, np.full(seg + 1, i * 0.2)], 1))
        V, N, U = map(np.concatenate, (V, N, U)); F = grid_faces(seg, n - 1)[:, ::-1]
        if closed:
            i = np.arange(seg); A = (n - 1) * (seg + 1) + i; F = np.concatenate([F, np.stack([A, i, A + 1], 1), np.stack([A + 1, i, i + 1], 1)])
        s.raw(mat, V, N, U, F, M)

    def ribbon(s, mat, P, w, t, M=None, out=(slice(None),), cols=2, lean=0.0, wave=None):
        """Thick cloth, w wide along x, that follows the points P (y, z). It has rounded edges all round. out: the stretches of the path whose left side can be seen; wave(x, y, z): how far it swings along y."""
        P = np.asarray(P, float); d = np.gradient(P, axis=0); d /= np.linalg.norm(d, axis=1, keepdims=True) + 1e-12; O = 0 * d[:, 0]; o = np.stack([O, -d[:, 1], d[:, 0]], 1); d = np.column_stack([O, d]); arc = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]); P = np.column_stack([O + lean, P]); X = np.array([1.0, 0, 0]); h = t / 2; c = w / 2 - h; k = s.k(mat); xs = np.linspace(-c, c, cols)
        def skin(V, N, u, v):
            V, N = (np.array(q, float) for q in (V, N)); F = grid_faces(V.shape[1] - 1, V.shape[0] - 1); uv = np.stack(np.broadcast_arrays(np.array(u, float), np.array(v, float)), -1).reshape(-1, 2) / k; V, N = V.reshape(-1, 3), N.reshape(-1, 3)
            if wave: f = lambda q: wave(q[:, 0], q[:, 1], q[:, 2]); e = 1e-3; dx, dz = ((f(V + np.array(q) * e) - f(V)) / e for q in ((1, 0, 0), (0, 0, 1))); y = f(V); N = N - N[:, 1:2] * np.stack([dx, 0 * dx, dz], 1); V = V + np.stack([0 * y, y, 0 * y], 1)
            n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); s.raw(mat, V, N, uv, F if (n * N[F[:, 0]]).sum() > 0 else F[:, ::-1], M)
        q = np.linspace(-0.5, 0.5, 5) * pi
        for e in (-1, 1): skin([P + X * e * (c + h * cos(a)) + o * h * sin(a) for a in q], [o * sin(a) + X * e * cos(a) for a in q], [arc for a in q], [[e * (c + h * a)] for a in q])
        for i in out: skin([P[i] + X * x + o[i] * h for x in xs], [o[i] for x in xs], [arc[i] for x in xs], [[x] for x in xs])
        for j, e in ((0, -1), (len(P) - 1, 1)): q = np.linspace(0, pi, 5); skin([[P[j] + X * x + o[j] * h * cos(a) + d[j] * e * h * sin(a) for a in q] for x in xs], [[o[j] * cos(a) + d[j] * e * sin(a) for a in q] for x in xs], [arc[j] + e * h * q for x in xs], [[x] for x in xs])

    def scroll(s, mat, r, L, t=0.0125, M=None, seed=0, seg=20):
        """A cloth rolled up, lying along x: at both ends one sees it wind inwards, and along the side where it stops."""
        g = np.random.default_rng(seed); f = g.uniform(0, 6.28, 3); n = (r - 0.95 * t) / t; a = np.linspace(0, 2 * pi * n, int(seg * n) + 1); m = 0.45 * t + t * a / (2 * pi) + 0.0011 * np.sin(a * 2.3 + f[0]); at = a[-1] - a - 0.6
        s.ribbon(mat, np.stack([1.05 * m * np.cos(at), 0.95 * m * np.sin(at)], 1), L, t * 0.98, M, (slice(-seg - 2, None),), 5, 0.0035 * np.sin(at + f[1]) + 0.0022 * np.sin(a * 1.7 + f[2]))

    def folded(s, mats, x, y, z, w, d, M=None, seed=0, t=0.0098):
        """Folded towels on a pile; the round folds look towards -y. Returns how high the pile is."""
        g = np.random.default_rng(seed + 50); M = np.eye(4) if M is None else M
        for mat in mats:
            f = g.uniform(0, 6.28, 3); u = t * 1.03; Q = []; y0 = lambda j: -d / 2 + u / 2 + 0.002 * sin(j * 2 + f[0]); line = np.linspace(0, 1, 4)
            for j in range(4):
                e = line if j % 2 else line[::-1]; Q += [(y0(j) + (d - u) * v, z + u * (j + 0.5) + 0.0007 * sin(9 * v + j * 2 + f[1]) + (0.0032 * sin(pi * v) if j == 3 else 0)) for v in e]
                if j < 3: c, up = Q[-1][0], z + u * (j + 1); Q += [(c + (1 if j % 2 == 0 else -1) * -u / 2 * sin(v), up - u / 2 * cos(v)) for v in np.array([0.25, 0.5, 0.75]) * pi]
            s.ribbon(mat, Q, w, t, M @ T(x + g.uniform(-0.004, 0.004), y + g.uniform(-0.005, 0.005)) @ RZ(g.uniform(-0.04, 0.04)), (slice(3, 8), slice(17, None)), 4, 0.0016 * np.sin(np.arange(len(Q)) * 0.7 + f[2])); z += 4 * u
        return z

    def hung(s, mat, band, z, w, h, r=0.009, M=None, t=0.0125, seed=0):
        """A towel over a rail of thickness 2 r that runs along x at height z, with a smooth woven band above its hem."""
        f = np.random.default_rng(seed + 80).uniform(0, 6.28, 4); R = r + t / 2; low = z - h; front = lambda a, b, n: [(-R, v) for v in np.linspace(a, b, n)]; over = [(-R * cos(v), z + R * sin(v)) for v in np.linspace(0, pi, 7)]; down = [(R, v) for v in np.linspace(z, z - h * 0.84, 6)[1:]]
        def wave(x, y, q): k = np.clip((z - q) / h, 0, 1); a = x / w * 2 * pi; return np.where(y < 0, -1, 0.7) * k * (0.0045 + 0.0055 * np.sin(a * 0.9 + f[0]) + 0.0028 * np.sin(a * 2.1 + f[1] + 1.5 * k))
        s.ribbon(mat, front(low, low + 0.052, 2), w, t, M, cols=9, wave=wave); s.ribbon(band, front(low + 0.05, low + 0.088, 2), w - 0.0012, t - 0.0022, M, cols=9, wave=wave); s.ribbon(mat, front(low + 0.086, z, 6)[:-1] + over + down, w, t, M, cols=9, wave=wave)

    def ring(s, mat, x, y, z, R, r, M=None, n=48, seg=8):
        n = sides(R, n); a = np.linspace(0, 2 * pi, n, endpoint=False); s.tube(mat, np.stack([x + R * np.cos(a), y + R * np.sin(a), np.full(n, z)], 1), r, seg, M, True)

    def ball(s, mat, x, y, z, a, b=None, c=None, p=1.0, seg=18, M=None):
        """Ellipsoid; p<1 squares it off, which makes a decent pillow."""
        b, c = b or a, c or a; seg = sides(max(a, b, c), seg) if p == 1 else seg; th = np.linspace(-pi / 2, pi / 2, seg // 2 + 1); ph = np.linspace(0, 2 * pi, seg + 1); t, f = np.meshgrid(th, ph, indexing='ij'); t, f = t.ravel(), f.ravel(); g = lambda v, e: np.sign(v) * np.abs(v) ** e
        V = np.stack([a * g(np.cos(t), 1) * g(np.cos(f), p), b * g(np.cos(t), 1) * g(np.sin(f), p), c * np.sin(t) * (1 if p == 1 else 1)], 1)
        if p != 1:  # pinch the thickness towards the corners like a stuffed pillow
            e = np.maximum(np.abs(V[:, 0] / a), np.abs(V[:, 1] / b)); V[:, 2] = np.sign(np.sin(t)) * c * np.sqrt(np.maximum(0, 1 - e ** 3.0))
        N = np.stack([V[:, 0] / a ** 2, V[:, 1] / b ** 2, V[:, 2] / c ** 2 + np.sign(np.sin(t)) * 1e-6], 1); k = s.k(mat)
        s.raw(mat, V + (x, y, z), N, V[:, :2] / k, grid_faces(seg, seg // 2), M)

    def seam(s, mat, x, y, z, w, d, r, M=None, t=0.0045, R=None):
        """Piping along the upper edge of a cushion."""
        i = r * 0.29; R = R or r * 0.8; a, b = w / 2 - i, d / 2 - i; P = []
        for cx, cy, q in ((a - R, b - R, 0), (-a + R, b - R, 1), (-a + R, -b + R, 2), (a - R, -b + R, 3)):
            for k in range(4): t_ = (q + k / 3) * pi / 2; P.append((x + cx + R * cos(t_), y + cy + R * sin(t_), z - i))
        s.tube(mat, P, t, 5, M, True)

    def pillow(s, mat, a, b, c, M=None, seed=0, chop=0.0, pipe=True, n=17):
        """Stuffed cushion in the xy plane, y towards its upper edge: full in the middle, thin at the seam, pulled in between the corners."""
        t = np.linspace(-1, 1, n); t = np.sin(t * pi / 2) * 0.55 + t * 0.45; u, v = np.meshgrid(t, t); k = s.k(mat); g = np.random.default_rng(seed + 11); f1, f2, f3 = g.uniform(0, 6, 3)
        X = a * (u - 0.085 * u ** 3 * (1 - v ** 2)); Y = b * (v - 0.085 * v ** 3 * (1 - u ** 2)); Y = Y - chop * b * np.exp(-(u / 0.3) ** 2) * np.clip(v, 0, 1) ** 2
        H = ((1 - np.abs(u) ** 2.6) * (1 - np.abs(v) ** 2.6)) ** 0.46 * c
        for sg in (1, -1):
            r = np.hypot(u, v); w = 0.075 * np.sin(np.arctan2(v, u) * 9 + f1 * sg + 2.2 * np.sin(r * 3 + f2)) * r ** 1.5 + 0.05 * np.sin(u * 7 + f2 + 2 * np.sin(v * 4 + f3 * sg)); Z = sg * H * (1 + w - chop * 1.1 * np.exp(-(u / 0.24) ** 2) * np.clip(v + 0.35, 0, 1.3))
            P = np.stack([X, Y, Z], 2); dv, du = np.gradient(P, axis=0), np.gradient(P, axis=1); N = np.cross(du, dv) * sg; N[..., 2] += sg * 1e-5; F = grid_faces(n - 1, n - 1); s.raw(mat, P.reshape(-1, 3), N.reshape(-1, 3), np.stack([X.ravel() / k + f1, Y.ravel() / k + f2], 1), F if sg > 0 else F[:, ::-1], M)
        if pipe: e = np.concatenate([np.stack([X[0], Y[0]], 1)[:-1], np.stack([X[:, -1], Y[:, -1]], 1)[:-1], np.stack([X[-1, ::-1], Y[-1, ::-1]], 1)[:-1], np.stack([X[::-1, 0], Y[::-1, 0]], 1)[:-1]]); s.tube(mat, np.column_stack([e, np.zeros(len(e))]), 0.0055, 5, M, True)

    def throw(s, mat, path, w, y, M=None, seed=0):
        """Blanket laid along a path in the xz plane, w wide in y, with folds and a fringe."""
        P = np.asarray(path, float); g = np.random.default_rng(seed)
        for _ in range(2): Q = [P[0]]; [Q.extend((P[i] * 0.75 + P[i + 1] * 0.25, P[i] * 0.25 + P[i + 1] * 0.75)) for i in range(len(P) - 1)]; Q.append(P[-1]); P = np.array(Q)
        L = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(P, axis=0).T))]); m = max(12, int(L[-1] / 0.045)); l = np.linspace(0, L[-1], m); C = np.stack([np.interp(l, L, P[:, i]) for i in (0, 1)], 1); t = np.gradient(C, axis=0); t /= np.linalg.norm(t, axis=1, keepdims=True) + 1e-9; nn = np.stack([-t[:, 1], t[:, 0]], 1)
        n = 20; q = np.linspace(-0.5, 0.5, n + 1); A, B = np.meshgrid(q, l); f = g.uniform(0, 6, 3); d = 0.011 + 0.008 * np.sin(A * 21 + f[0] + 0.9 * np.sin(B * 5 + f[1])) + 0.006 * np.sin(A * 9 + B * 4 + f[2]); yy = y + A * w * (1 - 0.05 * np.sin(B * 3 + f[1])) + 0.018 * np.sin(B * 4 + f[2])
        V = np.stack([C[:, None, 0] + nn[:, None, 0] * d, yy, C[:, None, 1] + nn[:, None, 1] * d], 2); N = np.cross(np.gradient(V, axis=0), np.gradient(V, axis=1)); k = s.k(mat); N = N * np.sign((N[..., 0] * nn[:, None, 0] + N[..., 2] * nn[:, None, 1]).mean()); F = grid_faces(n, m - 1); a, b, c = (V.reshape(-1, 3)[F[0, i]] for i in range(3)); F = F if np.cross(b - a, c - a) @ N.reshape(-1, 3)[F[0, 0]] > 0 else F[:, ::-1]
        s.raw(mat, V.reshape(-1, 3), N.reshape(-1, 3), np.stack([(A * w).ravel() / k, B.ravel() / k], 1), F, M)
        for e, sg in ((0, -1), (-1, 1)):
            for i in range(0, 34): c = np.array([np.interp(i / 33 * n, np.arange(n + 1), V[e, :, j]) for j in range(3)]); T_ = np.array([t[e, 0] * sg, 0, t[e, 1] * sg]); s.tube(mat, [c, c + T_ * 0.03 + (0, g.uniform(-0.004, 0.004), 0), c + T_ * 0.055 + (0, g.uniform(-0.01, 0.01), -0.004)], 0.0016, 3, M)

    def branches(s, x, y, z, k=1.0, seed=0, leaf='leaf_sage', M=None, stems=8):
        """Cut branches for a vase. Every leaf has a short stalk, a smooth outline, two halves folded a little along the rib, and a tip that hangs."""
        g = np.random.default_rng(seed); o = np.random.default_rng(seed + 7000); V, N, F = [], [], []; n = 0
        wide, far, bend, more = dict(leaf_sage=(1.0, 0.98, 0.72, 1.0), leaf_olive=(0.52, 1.16, 0.86, 1.5)).get(leaf, (0.86, 1.08, 0.94, 1.15)); each = int((11 * k + 4) * more)  # broad and blunt like eucalyptus, narrow like olive, or in between with a pointed tip
        u = np.array([0, 0, 0.07, 0.2, 0.36, 0.53, 0.7, 0.85, 0.95, 1]); m = len(u); along = np.where(np.arange(m) == 0, 0.0, 0.11 + 0.89 * u); half = np.maximum(np.sin(pi * u ** bend) ** (0.7 if wide == 1.0 else 0.95), 0.0); half[:2] = 0.045 / wide; half[-1] = 0.0
        for i in range(stems):
            a = i * 2.4 + g.uniform(-0.4, 0.4); L = k * g.uniform(0.32, 0.56); lean = g.uniform(0.25, 0.75); q = np.linspace(0, 1, 9); d = np.array([cos(a), sin(a)]); P = np.column_stack([x + d[0] * lean * L * q ** 1.7, y + d[1] * lean * L * q ** 1.7, z - 0.05 + L * (q * 1.05 - 0.28 * lean * q ** 2)]); s.tube('twig', P, np.linspace(0.0026, 0.0011, 9), 5, M)
            for j in range(each):
                f = 0.3 + 0.7 * (j + g.random()) / each; c = np.array([np.interp(f, q, P[:, m_]) for m_ in range(3)]); t = np.array([cos(a + j * 2.1), sin(a + j * 2.1), g.uniform(-0.1, 0.8)]); t /= np.linalg.norm(t); sd = np.cross(t, (0.2, 0.1, 1)); sd /= np.linalg.norm(sd); up = np.cross(sd, t); l = k * g.uniform(0.038, 0.064) * far; w = l / far * g.uniform(0.24, 0.36) * wide
                hang, fold, turn = o.uniform(0.1, 0.38), o.uniform(0.12, 0.42), o.uniform(-0.5, 0.5); e = along * hang * 2; line = c + l * (np.outer(np.where(hang > 0, np.sin(e) / (2 * hang), along), t) - np.outer((1 - np.cos(e)) / (2 * hang), up))  # the rib is part of a circle
                T_ = np.outer(np.cos(e), t) - np.outer(np.sin(e), up); U_ = np.outer(np.sin(e), t) + np.outer(np.cos(e), up); r = turn * along[:, None]; S_ = sd * np.cos(r) + U_ * np.sin(r); U_ = np.cross(S_, T_)
                for h in (1, -1):
                    out = S_ * h * cos(fold) + U_ * sin(fold); nn = U_ * cos(fold) - S_ * h * sin(fold); edge = line + out * (w * half)[:, None] - U_ * (w * 0.12 * half ** 2)[:, None]; V += [line, edge[:-1]]; N += [nn, (nn + out * 0.35)[:-1]]
                    i0 = np.arange(m - 2); A = np.concatenate([np.stack([i0, i0 + 1, m + i0 + 1], 1), np.stack([i0, m + i0 + 1, m + i0], 1), [[m - 2, m - 1, 2 * m - 2]]]) + n; F.append(A if h < 0 else A[:, ::-1]); n += 2 * m - 1
        s.raw(leaf, np.concatenate(V), np.concatenate(N), np.zeros((n, 2)), np.concatenate(F), M)

    def spine(s, b, P, N, M):
        """The rounded back of a book: rows of seven points from its left to its right joint, from the foot up."""
        S = BOOKS['size']; n = len(P) // 7; q = np.linspace(0, 1, 7); up = np.linalg.norm(P[::7] - P[0], axis=1); v = up / up[-1]
        s.raw('books', P, N, np.column_stack([np.tile((b['x'] + q * b['w']) / S, n), np.repeat(1 - (b['y'] + (1 - v) * BOOKS['row']) / S, 7)]), grid_faces(6, n - 1), M)

    def tome(s, b, M, h=None, foot=False):
        """A standing book of the printed ones: spine towards -y, two boards, the pages a little lower. The origin is the middle of its back edge, on the shelf."""
        S = BOOKS['size']; t, h, d = b['t'], h or b['h'], b['d']; e = min(t * 0.24, 0.007); a = np.linspace(-1, 1, 7); f = -d + e; k = min(0.0026, t * 0.15); g = dict(M=M, lit=False)
        s.spine(b, np.array([(q * t / 2, f - e * (1 - q * q), z) for z in (0, 0.1 * h, h) for q in a]), np.array([(4 * e * q / t, -1, 0) for _ in range(3) for q in a]), M)
        u = ((b['x'] + 0.15 * b['w']) / S, 1 - (b['y'] + BOOKS['row'] - 4) / S, (b['x'] + 0.35 * b['w']) / S, 1 - (b['y'] + BOOKS['row'] - 13) / S); g['uv'] = u  # a bit of bare cloth of the same book
        s.quad('books', (-t / 2, 0, 0), (0, f, 0), (0, 0, h), **g); s.quad('books', (t / 2, f, 0), (0, -f, 0), (0, 0, h), **g); s.quad('books', (-t / 2, f, h), (k, 0, 0), (0, -f, 0), **g); s.quad('books', (t / 2 - k, f, h), (k, 0, 0), (0, -f, 0), **g)
        s.raw('books', [(q * t / 2, f - e * (1 - q * q), h) for q in a], [(0, 0, 1)] * 7, [(u[0] + (u[2] - u[0]) * i / 6, u[1]) for i in range(7)], [(0, i, i + 1) for i in range(1, 6)], M); s.quad('paper', (-t / 2 + k, f, h - 0.004), (t - 2 * k, 0, 0), (0, -f - 0.004, 0), M, None, False)
        if foot: s.quad('books', (-t / 2, 0, 0), (k, 0, 0), (0, f, 0), **g); s.quad('books', (t / 2 - k, 0, 0), (k, 0, 0), (0, f, 0), **g); s.raw('books', [(q * t / 2, f - e * (1 - q * q), 0) for q in a], [(0, 0, -1)] * 7, [(u[0] + (u[2] - u[0]) * i / 6, u[1]) for i in range(7)], [(0, i + 1, i) for i in range(1, 6)], M); s.quad('paper', (-t / 2 + k, -0.004, 0.004), (t - 2 * k, 0, 0), (0, f + 0.004, 0), M, None, False)  # its other end, where it can be seen

    def book(s, x, y, z, w, d, h, M=None, cover=0):
        """A big book lying on a table: printed cover, boards that stand out over the pages, a rounded spine to the left."""
        S = BOOKS['size']; b = BOOKS['spines'][cover]; cx, cy, cw, ch = BOOKS['covers'][cover]; M = (np.eye(4) if M is None else M) @ T(x, y, z); t = 0.003; i = 0.004; e = min(h * 0.22, 0.006); W, D = w / 2, d / 2; a = np.linspace(-1, 1, 7); u = ((b['x'] + 0.15 * b['w']) / S, 1 - (b['y'] + BOOKS['row'] - 4) / S, (b['x'] + 0.35 * b['w']) / S, 1 - (b['y'] + BOOKS['row'] - 13) / S); g = dict(M=M, lit=False, uv=u)
        s.quad('books', (-W, -D, h), (w, 0, 0), (0, d, 0), M, (cx / S, 1 - (cy + ch) / S, (cx + cw) / S, 1 - cy / S), False); s.quad('books', (-W, -D, t), (w, 0, 0), (0, d, 0), **g)
        for z0 in (0, h - t): s.quad('books', (-W, -D, z0), (w, 0, 0), (0, 0, t), **g); s.quad('books', (W, -D, z0), (0, d, 0), (0, 0, t), **g); s.quad('books', (W, D, z0), (-w, 0, 0), (0, 0, t), **g)
        p = dict(M=M, lit=False); s.quad('paper', (-W, -D + i, t), (w - i, 0, 0), (0, 0, h - 2 * t), **p); s.quad('paper', (W - i, -D + i, t), (0, d - 2 * i, 0), (0, 0, h - 2 * t), **p); s.quad('paper', (W - i, D - i, t), (i - w, 0, 0), (0, 0, h - 2 * t), **p)
        s.spine(b, np.array([(-W - e * (1 - q * q), v, h / 2 + q * h / 2) for v in (-D, 0, D) for q in a]), np.array([(-1, 0, 4 * e * q / h) for _ in range(3) for q in a]), M)
        for o in (-1, 1): s.raw('books', [(-W - e * (1 - q * q), o * D, h / 2 + q * h / 2) for q in a], [(0, o, 0)] * 7, [(u[0] + (u[2] - u[0]) * i / 6, u[1]) for i in range(7)], [(0, i, i + 1)[::o] for i in range(1, 6)], M)

    def arc(s, mat, R0, R1, z0, z1, a0, a1, M=None, slope=0.0, n=20, r=0.03):
        """Curved upholstered shell: chair and sofa backs. slope lowers the ends."""
        q = np.linspace(a0, a1, 9); s.foot([(R1 * cos(t), R1 * sin(t)) for t in q] + [(R0 * cos(t), R0 * sin(t)) for t in q[::-1]], z1, M)
        a = np.linspace(a0, a1, n + 1); k = s.k(mat); e = np.abs((a - (a0 + a1) / 2) / ((a1 - a0) / 2)); top = z1 - slope * e ** 1.8
        sec = lambda i: [(R1, z0), (R1, top[i] - r), (R1 - r * 0.3, top[i] - r * 0.3), (R1 - r, top[i]), (R0 + r, top[i]), (R0 + r * 0.3, top[i] - r * 0.3), (R0, top[i] - r), (R0, z0)]
        nr = [(1, 0), (1, 0.05), (0.7, 0.7), (0, 1), (0, 1), (-0.7, 0.7), (-1, 0.05), (-1, 0)]; m = len(nr); V, N, U = [], [], []
        for i in range(n + 1):
            L = 0; prev = None
            for (R, z), (q, w) in zip(sec(i), nr):
                if prev: L += math.hypot(R - prev[0], z - prev[1])
                prev = (R, z); V.append((R * cos(a[i]), R * sin(a[i]), z)); N.append((q * cos(a[i]), q * sin(a[i]), w)); U.append((a[i] * R1 / k, L / k))
        s.raw(mat, V, N, U, grid_faces(m - 1, n)[:, ::-1], M)
        for i, sg in ((0, -1), (n, 1)):  # end caps
            c = np.array(sec(i)); P = [(q[0] * cos(a[i]), q[0] * sin(a[i]), q[1]) for q in c]; F = [(0, j, j + 1) for j in range(1, m - 1)]
            s.raw(mat, P, np.tile((-sin(a[i]) * sg, cos(a[i]) * sg, 0), (m, 1)), c / k, np.array(F)[:, ::-1] if sg > 0 else F, M)

    def poly(s, mat, pts, z, h, M=None, top=None, seg=None, hole=None, walls=True, plan=True):
        """Extruded outline (counter-clockwise), used for piano lids and rounded islands. hole: an outline cut out of it, for a sink; walls: whether the cut shows its sides."""
        if plan: s.foot(pts, z + h, M)
        import mathutils
        P = np.asarray(pts, float); k = s.k(mat); loops = [P] if hole is None else [P, np.asarray(hole, float)[::-1]]; A = np.concatenate(loops); n = len(A)
        tri = np.array(mathutils.geometry.tessellate_polygon([[mathutils.Vector((p[0], p[1], 0)) for p in l] for l in loops])); a, b, c = (A[tri[:, i]] for i in range(3)); up = (b[:, 0] - a[:, 0]) * (c[:, 1] - a[:, 1]) - (b[:, 1] - a[:, 1]) * (c[:, 0] - a[:, 0]) > 0; tri = np.where(up[:, None], tri, tri[:, ::-1])
        V3 = lambda Z: np.column_stack([A, np.full(n, Z)])
        s.raw(top or mat, V3(z + h), np.tile((0, 0, 1), (n, 1)), A / s.k(top or mat), tri, M); s.raw(mat, V3(z), np.tile((0, 0, -1), (n, 1)), A / k, tri[:, ::-1], M)
        for P in loops if walls else loops[:1]: s.rim(mat, P, z, h, M)

    def rim(s, mat, P, z, h, M=None):
        """The upright sides of an outline."""
        n = len(P); k = s.k(mat); e = np.roll(P, -1, 0) - P; ln = np.linalg.norm(e, axis=1); nn = np.stack([e[:, 1], -e[:, 0]], 1) / ln[:, None]; L = np.concatenate([[0], np.cumsum(ln)])
        for i in range(n):
            j = (i + 1) % n; na = nn[i - 1] + nn[i] if nn[i - 1] @ nn[i] > 0.8 else nn[i]; nb = nn[i] + nn[j] if nn[i] @ nn[j] > 0.8 else nn[i]
            s.raw(mat, [(*P[i], z), (*P[j], z), (*P[j], z + h), (*P[i], z + h)], [(*na, 0), (*nb, 0), (*nb, 0), (*na, 0)], [(L[i] / k, z / k), (L[i + 1] / k, z / k), (L[i + 1] / k, (z + h) / k), (L[i] / k, (z + h) / k)], [(0, 1, 2), (0, 2, 3)], M)

    def piece(s, name, M=None, mats=None, main='linen', foot=None):
        """A simulated soft furnishing made by fabric.py. mats turns its parts' tags into finishes."""
        if name not in PIECES: PIECES[name] = dict(np.load(f'{CLOTH[0]}/{name}.npz'))
        q = PIECES[name]; M = np.eye(4) if M is None else M; mats = mats or {}
        for i in range(int(q['n'])):
            m = mats.get(str(q[f'm{i}']), main); b = s._b(m, False)
            if name.startswith(('curtain', 'armthrow')): b.sheets.append((b.n, len(q[f'V{i}'])))  # one layer of cloth: both of its sides are seen, so both need light
            s.raw(m, q[f'V{i}'], q[f'N{i}'], q[f'U{i}'] / s.k(m) + 0.37 * i, q[f'F{i}'], M); k = 0
            for l in q[f'L{i}']:  # piping along the seams
                loop = q[f'W{i}'][k:k + l][::int(q.get(f's{i}', 3))]; k += l; s.tube(m, loop, float(q[f'w{i}']), 4, M, True)
        if foot: w, d, z = foot; s.foot([(-w / 2, -d / 2), (w / 2, -d / 2), (w / 2, d / 2), (-w / 2, d / 2)], z, M)

    def rug(s, mat, w, d, M=None, seed=0):
        """A rug with a body: wool as high as such rugs have it, rounded and slightly uneven edges, and its picture in its real size. Returns the height one stands on."""
        q = RUGS.get(mat, RUGS['rug_02']); h = q['h']; g = np.random.default_rng(seed); M = np.eye(4) if M is None else M
        if d > w: M = M @ RZ(pi / 2); w, d = d, w  # the long side of the picture along the long side of the rug
        e = min(0.02, h * 0.9); a = g.uniform(0, 6.28, 12)
        if 'edge' in q:  # the border keeps its width. In a long runner the field comes several times, every other time mirrored
            eu, ev = q['edge']; b = min(eu * w, ev * d); n = max(1, round((w - 2 * b) / ((d - 2 * b) * 1.7))); br = [[-w / 2, *np.linspace(-w / 2 + b, w / 2 - b, n + 1), w / 2], [-d / 2, -d / 2 + b, d / 2 - b, d / 2]]; to = [[0, *[1 - eu if i % 2 else eu for i in range(n + 1)], n % 2], [0, ev, 1 - ev, 1]]
        else: W = max(w, d * 1.5, q['pic']); o = g.random(2); u0, v0 = o[0] * (1 - w / W), o[1] * (1 - d * 1.5 / W); br = [[-w / 2, w / 2], [-d / 2, d / 2]]; to = [[u0, u0 + w / W], [v0, v0 + d * 1.5 / W]]
        uv = lambda P: np.stack([np.clip(np.interp(P[:, i], br[i], to[i]), 0.002, 0.998) for i in (0, 1)], 1)
        wave = lambda x, y: h + 0.0016 * (np.sin(x * 2.1 + a[0] + np.sin(y * 1.7 + a[1])) + np.sin(y * 2.9 + a[2] + np.sin(x * 1.3 + a[3])))
        ax = lambda L, cuts: np.unique(np.round(np.concatenate([np.linspace(p, r, max(1, round((r - p) / 0.062)) + 1) for p, r in zip(cuts[:-1], cuts[1:])]), 5))
        X, Y = (ax(L, [-L / 2 + e, *[c for c in b_[1:-1]], L / 2 - e]) for L, b_ in ((w, br[0]), (d, br[1]))); x, y = np.meshgrid(X, Y); x, y = x.ravel(), y.ravel(); V = np.stack([x, y, wave(x, y)], 1); s.raw(mat, V, np.tile((0, 0, 1.0), (len(V), 1)), uv(V), grid_faces(len(X) - 1, len(Y) - 1), M)
        # the edge: rows of small lumps, as the outermost tufts lean out over the floor. Its first row lies hidden under the top, so no gap can show
        def side(A, B): n = max(2, round(np.hypot(*(np.array(B) - A)) / 0.019)); return np.linspace(A, B, n + 1)
        c = [(-w / 2 + e, -d / 2 + e), (w / 2 - e, -d / 2 + e), (w / 2 - e, d / 2 - e), (-w / 2 + e, d / 2 - e)]; B, O = [], []
        for i in range(4): p = side(np.array(c[i], float), np.array(c[(i + 1) % 4], float)); t = -pi / 2 + i * pi / 2; B.append(p); O.append(np.tile((cos(t), sin(t)), (len(p), 1))); f = np.linspace(t, t + pi / 2, 5)[1:-1]; B.append(np.tile(c[(i + 1) % 4], (3, 1))); O.append(np.stack([np.cos(f), np.sin(f)], 1))
        B, O = np.concatenate(B), np.concatenate(O); n = len(B); run = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(B, axis=0).T))]); out = 0.0025 * np.sin(run * 5.1 + a[4]) + 0.002 * np.sin(run * 13.7 + a[5]); top = wave(*B.T); rows = []
        for k, z in ((-0.6, -1), (0, 1), (0.55, 0.96), (0.9, 0.76), (1.04, 0.42), (0.96, 0.0)):
            on = 0 if k <= 0 else 1; lump = g.normal(0, 1, (2, n)) * on; r = k * e + on * out * min(1, k) + lump[0] * 0.075 * h; zz = top - 0.004 if z < 0 else top * z + lump[1] * 0.055 * h * (z > 0); rows.append(np.column_stack([B + O * r[:, None], np.maximum(zz, 0)]))
        V = np.concatenate(rows); m = len(rows); i, j = np.meshgrid(np.arange(n), np.arange(m - 1)); i, j = i.ravel(), j.ravel(); p, r = j * n + i, j * n + (i + 1) % n; F = np.concatenate([np.stack([p, p + n, r], 1), np.stack([r, p + n, r + n], 1)])
        fn = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); N = np.zeros_like(V); [np.add.at(N, F[:, q_], fn) for q_ in range(3)]; N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-12; N[:2 * n] = (0, 0, 1); N[2 * n:3 * n, 2] += 0.6; s.raw(mat, V, N, uv(V), F, M)
        if 'fringe' in q:  # the cotton that the wool is tied to, knotted into tassels. Neighbours lie the same way, a few cross over
            yarn = q.get('yarn', 'boucle')
            for sx in (-1, 1):
                k = int((d - 0.03) / 0.023); y = np.linspace(-d / 2 + 0.018, d / 2 - 0.018, k) + g.normal(0, 0.0012, k); lean = 0.30 * np.sin(y * 4.3 + a[6 + sx]) + 0.20 * np.sin(y * 11.0 + a[8 + sx]) + g.normal(0, 0.12, k); L = q['fringe'] * (1 + 0.10 * np.sin(y * 7 + a[10])) * g.uniform(0.9, 1.1, k)
                x0 = w / 2 + 0.011 + 0.003 * g.random(k); y1 = y + 0.006 * lean; s.yarn(yarn, [(sx * (w / 2 - 0.006), y), (sx * x0, y1)], (0.0062, 0.0036), (h * 0.4 + 0.002, 0.0085), M, low=(h * 0.4 - 0.004, 0.002))
                s.yarn(yarn, [(sx * (x0 - 0.004), y1), (sx * (x0 + 0.002), y1), (sx * (x0 + 0.010), y1)], (0, 0.0062, 0), (0.005, 0.0122, 0.005), M)
                for o in g.permuted(np.tile([-0.24, 0.0, 0.24], (k, 1)), axis=1).T + g.normal(0, 0.07, (3, k)): f = lean + o; m = L * g.uniform(0.84, 1.08, k); c = g.normal(0, 0.16, k); s.yarn(yarn, [(sx * (x0 + 0.004), y1 + 0.004 * o), (sx * (x0 + m * 0.5), y1 + m * 0.5 * f), (sx * (x0 + m), y1 + m * (f + c))], (0.0034, 0.0034, 0), (0.0082, 0.0062, 0.0024), M)
        return h * 0.82

    def stones(s, mat, x, y, z, w, d, r, seed=0, M=None):
        """A bed of broken stones, w by d, each about r thick."""
        g = np.random.default_rng(seed + 11); t = (1 + 5 ** 0.5) / 2; B = np.array([(a, b * t, 0) for a in (-1, 1) for b in (-1, 1)] + [(0, a, b * t) for a in (-1, 1) for b in (-1, 1)] + [(b * t, 0, a) for a in (-1, 1) for b in (-1, 1)]); B /= np.linalg.norm(B[0]); E = np.linalg.norm(B[:, None] - B[None], axis=2) < 1.1
        F = np.array([(i, j, k) if np.cross(B[j] - B[i], B[k] - B[i]) @ B[i] > 0 else (i, k, j) for i in range(12) for j in range(i + 1, 12) for k in range(j + 1, 12) if E[i, j] and E[j, k] and E[i, k]]); nx, ny = max(1, round(w / (r * 1.75))), max(1, round(d / (r * 1.75)))
        for layer in range(2):
            for i in range(nx):
                for j in range(ny):
                    if layer and g.random() < 0.45: continue
                    R = np.linalg.qr(g.normal(size=(3, 3)))[0]; P = (B * g.uniform(0.72, 1.18, (12, 1)) * g.uniform(0.75, 1.2, 3)) @ R * r; f = F if np.linalg.det(R) > 0 else F[:, ::-1]; P = P + (x + ((i + 0.5 + g.uniform(-0.3, 0.3)) / nx - 0.5) * w, y + ((j + 0.5 + g.uniform(-0.3, 0.3)) / ny - 0.5) * d, z + r * (0.45 + 0.75 * layer)); V = P[f].reshape(-1, 3); n = np.cross(V[1::3] - V[::3], V[2::3] - V[::3]); n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-12; s.raw(mat, V, np.repeat(n, 3, 0), V[:, :2] * 4, np.arange(len(V)).reshape(-1, 3), M)

    def yarn(s, mat, path, half, high, M=None, low=None):
        """Many threads that lie on the floor, all with the same number of steps: a roof over each, two sides wide. Where half is 0 the thread ends in a point."""
        P = [np.stack(np.broadcast_arrays(*p), 1).astype(float) for p in path]; n = len(P[0]); m = len(P); V, N, F, at = [], [], [], []; c = 0; k = s.k(mat)
        for i in range(m):
            d = P[min(i + 1, m - 1)] - P[max(i - 1, 0)]; d /= np.linalg.norm(d, axis=1, keepdims=True) + 1e-9; b = np.stack([-d[:, 1], d[:, 0]], 1); r, z = half[i], high[i]; up = np.tile((0.0, 0, 1), (n, 1))
            if r: lo = low[i] if low else 0.0008; V += [np.column_stack([P[i] + b * r, np.full(n, lo)]), np.column_stack([P[i], np.full(n, z)]), np.column_stack([P[i] - b * r, np.full(n, lo)])]; N += [np.column_stack([b * 0.8, np.full(n, 0.6)]), up, np.column_stack([-b * 0.8, np.full(n, 0.6)])]; at.append((c, c + 1, c + 2)); c += 3
            else: V.append(np.column_stack([P[i], np.full(n, z)])); N.append(up); at.append((c,)); c += 1
        for a, b in zip(at[:-1], at[1:]): F += [(a[0], a[1], b[1]), (a[0], b[1], b[0]), (a[1], a[2], b[2]), (a[1], b[2], b[1])] if len(a) == len(b) else [(a[0], a[1], b[0]), (a[1], a[2], b[0])] if len(b) == 1 else [(a[0], b[1], b[0]), (a[0], b[2], b[1])]
        V, N = np.concatenate(V), np.concatenate(N); s.raw(mat, V, N, V[:, :2] / k, np.concatenate([np.array(t) * n + np.arange(n)[:, None] for t in F]), M)

    def shell(s, mat, R, t, z0, z1, a0, a1, M=None, slope=0.0, ribs=0, n=56, sx=1.0, tilt=0.0, seg=9):
        """Upholstered wrap-around back: a full, rounded pad that thins to round ends. ribs sews upright channels into the inside."""
        q = np.linspace(a0, a1, 9); s.foot([((R + t) * cos(v) * sx, (R + t) * sin(v)) for v in q] + [((R - t) * cos(v) * sx, (R - t) * sin(v)) for v in q[::-1]], z1, M)
        a = np.linspace(-1, 1, n + 1); a = np.sign(a) * (1 - (1 - np.abs(a)) ** 1.25); half = (a1 - a0) / 2 * R; g = np.maximum(0, (np.abs(a) - 1 + t / half) / (t / half)); e = np.sqrt(np.maximum(0.0, 1 - g ** 2)); ang = (a0 + a1) / 2 + a * (a1 - a0) / 2; top = z1 - slope * np.abs(a) ** 1.8 - t * 0.6 * (1 - e)
        f = np.linspace(0, pi, seg); low = np.linspace(0, 1, 7)[:-1]; k = s.k(mat); V = []
        for i in range(n + 1):
            T_ = t * max(e[i], 0.02); zt = top[i] - T_; rib = (abs(sin(ribs * ang[i] / 2)) ** 0.55 - 1) * 0.011 * e[i] if ribs else 0.0
            pr = [(1, z0 + T_ * 0.4 + (zt - z0 - T_ * 0.4) * v, 0) for v in low] + [(cos(v), zt + sin(v) * T_, max(0, -cos(v))) for v in f] + [(-1, z0 + (zt - z0) * (1 - v), 1) for v in low[1:]] + [(-1, z0, 1)]; V.append([((R + tilt * (z - z0) + c * T_ - r * rib) * cos(ang[i]) * sx, (R + tilt * (z - z0) + c * T_ - r * rib) * sin(ang[i]), z) for c, z, r in pr])
        V = np.array(V); N = np.cross(np.gradient(V, axis=1), np.gradient(V, axis=0)); m = V.shape[1]; L = np.concatenate([np.zeros((n + 1, 1)), np.cumsum(np.linalg.norm(np.diff(V, axis=1), axis=2), axis=1)], 1); mid = V[n // 2, 2]; N = N * np.sign(N[n // 2, 2] @ np.array([mid[0], mid[1], 0])); F = grid_faces(m - 1, n); p = V.reshape(-1, 3); b = N.reshape(-1, 3); x, y, z = (p[F[m * 9, j]] for j in range(3)); F = F if np.cross(y - x, z - x) @ b[F[m * 9, 0]] > 0 else F[:, ::-1]
        s.raw(mat, p, b, np.stack([np.repeat(ang * R / k, m), L.ravel() / k], 1), F, M)

    def pot(s, mat, prof, x, y, z, M=None, seg=40):
        """Thrown vase: a smooth curve through a few (radius, height) points, with a lip and a dark inside."""
        P = np.asarray(prof, float); n = len(P); Q = np.concatenate([[2 * P[0] - P[1]], P, [2 * P[-1] - P[-2]]]); out = []
        for i in range(n - 1):
            a, b, c, d = Q[i:i + 4]
            for t in np.linspace(0, 1, 7)[:-1]: out.append(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
        r, h = P[-1]; out = [(0, 0), (P[0][0] * 0.9, 0)] + [tuple(q) for q in out] + [(r, h), (r - 0.002, h + 0.0025), (r - 0.005, h + 0.001), (r - 0.007, h - 0.02), (r * 0.7, h - 0.06), (0, h - 0.065)]; s.lathe(mat, out, x, y, z, seg, M)

    def drape(s, mat, w, h, amp=0.055, folds=None, M=None, rows=7):
        """Hanging curtain in the xz plane."""
        folds = folds or max(2, int(w / 0.13)); nx = folds * 6; u = np.linspace(0, 1, nx + 1); z = np.linspace(0, h, rows + 1); X, Z = np.meshgrid(u, z); X, Z = X.ravel(), Z.ravel(); f = X * folds * 2 * pi; tight = 0.75 + 0.35 * (1 - Z / h)
        V = np.stack([(X - 0.5) * w + 0.012 * np.sin(f * 0.5 + 1), amp * tight * np.sin(f) + 0.015 * np.sin(f * 0.37), Z], 1); N = np.stack([-amp * tight * np.cos(f) * folds * 2 * pi / w, np.ones(len(f)), np.zeros(len(f))], 1)
        k = s.k(mat); s.raw(mat, V, -N, np.stack([X * w * 2.2 / k, Z / k], 1), grid_faces(nx, rows), M)

    def bush(s, mat, x, y, z, a, b, c, n=460, size=0.05, seed=1, M=None, second='leaf_olive'):
        """Clipped shrub: folded, pointed leaves all over a squashed ball, some deeper than others, larger ones inside, round a dark heart."""
        s.foot([(x + a * cos(t) * (1 + 0.1 * (i % 2)), y + b * sin(t) * (1 + 0.1 * (i % 2))) for i, t in enumerate(np.linspace(0, 2 * pi, 14, endpoint=False))], z, M, 'g')
        g = np.random.default_rng(seed); unit = lambda v: v / (np.linalg.norm(v, axis=1, keepdims=True) + 1e-9)
        for n, near, deep, size in ((n, 0.74, 0.3, size), (n // 3, 0.5, 0.22, size * 1.4)): s._leaves(mat, second, g, unit, (x, y, z), (a, b, c), n, near, deep, size, seed, M)
        s.lathe('soil', [(sin(v) * 0.46, -cos(v) * 0.46) for v in np.linspace(0.05, pi - 0.05, 8)], 0, 0, 0, 12, (np.eye(4) if M is None else M) @ T(x, y, z) @ SC(a, b, c), fine=False)

    def _leaves(s, mat, second, g, unit, at_, abc, n, near, deep, size, seed, M):
        k = np.arange(n) + 0.5; up = 1 - 1.75 * k / n; turn = k * 2.399963; d = unit(np.column_stack([np.sqrt(1 - up ** 2) * np.cos(turn), np.sqrt(1 - up ** 2) * np.sin(turn), up]) + g.normal(size=(n, 3)) * 0.12); lump = 1 + 0.07 * np.sin(d[:, :1] * 7 + seed) + 0.06 * np.sin(d[:, 1:2] * 8 + 2.0 * seed); P = d * abc * (lump * (near + deep * g.random((n, 1)))) + at_
        q = unit(unit(np.cross(d, g.normal(size=(n, 3)))) + d * g.uniform(0.25, 1.1, (n, 1)) + (0, 0, 0.35)); t = unit(np.cross(q, d)); m = unit(np.cross(t, q)); l = size * g.uniform(0.9, 1.6, (n, 1)); w = l * g.uniform(0.2, 0.29, (n, 1)); at = lambda f, sw, h: P + q * l * f + t * w * sw + m * l * h
        V = np.stack([at(0, 0, 0), at(0.3, 1, 0.07), at(0.68, 0.8, 0.03), at(1, 0, -0.12), at(0.68, -0.8, 0.03), at(0.3, -1, 0.07), at(0.36, 0, 0), at(0.7, 0, -0.03)], 1); N = np.stack([unit(m + d * 0.5 + t * e) for e in (0, 0.0, 0.0, 0, 0.0, 0.0, 0, 0)], 1); N[:, [1, 2]] = unit((m - t * 0.35 + d * 0.5))[:, None]; N[:, [4, 5]] = unit((m + t * 0.35 + d * 0.5))[:, None]; tri = np.array([(0, 1, 6), (1, 2, 7), (1, 7, 6), (2, 3, 7), (3, 4, 7), (4, 5, 6), (4, 6, 7), (5, 0, 6)]); other = g.random(n) < 0.28
        for who, me in ((mat, ~other), (second, other)): v = V[me].reshape(-1, 3); s.raw(who, v, N[me].reshape(-1, 3), np.zeros((len(v), 2)), (np.arange(me.sum())[:, None, None] * 8 + tri).reshape(-1, 3), M)

def soften(prof, b=0.0035):
    """Takes the sharpness off the corners of a turned profile."""
    P = [np.asarray(q, float) for q in prof]; out = [P[0]]
    for a, p, c in zip(P[:-2], P[1:-1], P[2:]):
        u, v = a - p, c - p; l, m = np.hypot(*u), np.hypot(*v); e = min(b, 0.3 * min(l, m))
        if e < 0.0006 or (u @ v) / (l * m) < -0.75: out.append(p)
        else: out += [p + u / l * e, p + (u / l + v / m) * e * 0.293, p + v / m * e]
    return out + [P[-1]]

def sides(r, least=3):
    """How many sides a round thing of radius r needs: its outline stays within a third of a millimetre of the true circle, so that no corners show from near by."""
    return least if r < 0.02 else min(96, max(least, 2 * math.ceil(pi / math.acos(1 - 0.00035 / r) / 2)))

def grid_faces(nu, nv):
    i, j = np.meshgrid(np.arange(nu), np.arange(nv)); a = (j * (nu + 1) + i).ravel(); b = a + 1; c = a + nu + 1; d = c + 1
    return np.concatenate([np.stack([a, b, d], 1), np.stack([a, d, c], 1)])
