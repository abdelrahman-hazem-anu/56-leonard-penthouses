# Mixes the baked lights of a home into its three times of day and writes the files for the web. Takes seconds, so the mix can be tuned without baking again.
# usage: python light.py <work dir> <out dir> [PH ids...]
import sys, os, json, glob
import numpy as np
TIMES = ('sunset', 'morning', 'night'); DAY = json.load(open(os.path.dirname(os.path.abspath(__file__)) + '/../src/times.json'))['morning']
MIX = dict(sunset=dict(lamps=np.array([1, 1, 1]), evening=np.array([1, 1, 1])), night=dict(lamps=np.array([1, 1, 1]), evening=np.array([0.05, 0.07, 0.10])), morning=dict(morning=np.array([1.2, 1, 0.76]), bounce=np.array([1, 1, 1]), lamps=np.array([0.13, 0.13, 0.13])))  # in the morning the lamps are turned down, for the rooms without a window. The sky in the photograph is a much deeper blue than the light that comes from a real sky (measured: four times as much blue as red on a terrace in the shade, instead of about twice), so its light is brought closer to white

def slide(K, w, ax):  # weighted mean of K over a window w that runs along one axis, mirrored at the ends
    m = len(w) // 2; return np.lib.stride_tricks.sliding_window_view(np.pad(K, [(m, m) if i == ax else (0, 0) for i in range(K.ndim)], 'symmetric'), len(w), ax) @ w
def bell(m): w = np.hanning(2 * m + 3)[1:-1]; return w / w.sum()
def most(K, r):  # the largest value within r points
    for ax in (0, 1): K = np.lib.stride_tricks.sliding_window_view(np.pad(K, [(r, r) if i == ax else (0, 0) for i in range(2)], 'edge'), 2 * r + 1, ax).max(-1)
    return K

class Seams:
    """Walls, floors and ceilings are made of several rectangles that are lit and cleaned one by one. Where two of them continue each other the light must run on without a step."""
    def __init__(s, V, N, UV, SIZE):
        n = len(V) // 4; Q = V.reshape(n, 4, 3); T = np.stack([UV[:, 0], 1 - UV[:, 1]], 1).reshape(n, 4, 2) * SIZE; s.lo = np.round(T.min(1) - 0.2).astype(int); s.wh = np.round(T.max(1) + 0.2).astype(int) - s.lo; s.rot = np.abs(T[:, 1, 1] - T[:, 0, 1]) > np.abs(T[:, 1, 0] - T[:, 0, 0])
        a, b = Q[:, 1] - Q[:, 0], Q[:, 2] - Q[:, 0]; s.la, s.lb = np.linalg.norm(a, axis=1), np.linalg.norm(b, axis=1); a, b = a / s.la[:, None], b / s.lb[:, None]; N = N.reshape(n, 4, 3)[:, 0]
        # the four edges of each rectangle: start, direction, length, way out of the rectangle
        S = np.concatenate([Q[:, 0], Q[:, 2], Q[:, 0], Q[:, 1]]); D = np.concatenate([a, a, b, b]); L = np.concatenate([s.la, s.la, s.lb, s.lb]); O = np.concatenate([-b, b, -a, a]); N4 = np.tile(N, (4, 1)); s.pairs = []
        for i in range(0, 4 * n, 400):
            I = slice(i, i + 400); near = (O[I] @ O.T < -0.999) & (N4[I] @ N4.T > 0.999); r, c = np.nonzero(near); r = r + i; k = r < c; r, c = r[k], c[k]; d = S[c] - S[r]
            k = (np.abs((d * N4[r]).sum(1)) < 0.0025) & (np.abs((d * O[r]).sum(1)) < 0.014); r, c, d = r[k], c[k], d[k]; sg = np.sign((D[r] * D[c]).sum(1)); t0 = (d * D[r]).sum(1); t1 = t0 + sg * L[c]; lo, hi = np.maximum(0, np.minimum(t0, t1)), np.minimum(L[r], np.maximum(t0, t1)); k = hi - lo > 0.04
            s.pairs += list(zip(r[k].tolist(), c[k].tolist(), sg[k].tolist(), t0[k].tolist(), lo[k].tolist(), hi[k].tolist()))
        s.n = n; s.up = N[:, 2]; s.Q, s.N, s.hid, s.panel = Q, N, {}, set()
    def sheet(s, A, e):  # the light of one rectangle as [away from edge e, along edge e], and its size in metres
        q, k = e % s.n, e // s.n; (x, y), (w, h) = s.lo[q], s.wh[q]; I = A[y:y + h, x:x + w]; I = I.transpose(1, 0, 2) if s.rot[q] else I; la, lb = s.la[q], s.lb[q]  # now [b, a]
        if k > 1: I = I.transpose(1, 0, 2); la, lb = lb, la
        return (I[::-1] if k in (1, 3) else I), la, lb
    def rim(s, A, q):  # the rim around each rectangle repeats its outermost points
        (x, y), (w, h) = s.lo[q], s.wh[q]; np.maximum(A[y:y + h, x:x + w], 0, out=A[y:y + h, x:x + w]); A[y - 1, x:x + w] = A[y, x:x + w]; A[y + h, x:x + w] = A[y + h - 1, x:x + w]; A[y - 1:y + h + 1, x - 1] = A[y - 1:y + h + 1, x]; A[y - 1:y + h + 1, x + w] = A[y - 1:y + h + 1, x + w - 1]
    def strips(s):  # door frames, ceiling ribs, the bit of wall beside a door
        return np.nonzero((np.minimum(s.la, s.lb) < 0.32) & (np.maximum(s.la, s.lb) > 0.3))[0]
    def fill(s, A):
        """The wall behind a chimney or a cupboard is black, and the black creeps out beside it as a hard line. Let the light of the open wall run on a little way behind it. Not on floors, where things need their shadow."""
        A = A.copy(); three = np.ones(3)
        for q in np.nonzero(s.up < 0.5)[0]:
            I, la, lb = s.sheet(A, q)
            if min(I.shape[:2]) < 8: continue
            lum = I.mean(2); top = np.percentile(lum, 95); core = lum <= np.minimum(0.03 * most(lum, 6) + 0.002 * top, 0.06 * np.median(lum[lum > 0.02 * top]) if top > 0 else 0)  # dark next to a bright pool of light is not enough: it has to be black for this wall
            if not core.any() or core.all(): continue
            good = ~(core | ((most(core.astype(np.float32), 3) > 0) & (lum < 0.75 * most(lum, 4)))); K = I * good[..., None]
            for _ in range(7):
                den = slide(slide(good.astype(np.float32), three, 0), three, 1); new = ~good & (den > 0.5)
                if not new.any(): break
                K[new] = (slide(slide(K, three, 0), three, 1)[new] / den[new][:, None]); good |= new
            I[:] = K; s.rim(A, q)
        return A
    def cover(s, T, deep=0.045, fine=3):
        """Which points of a wall lie under a moulding, a picture frame or a socket. T: all triangles that may stand in front of it. Each point is tested in fine x fine places."""
        lo, hi = T.min(1), T.max(1); size = (hi - lo).max(1); far = np.nonzero(size > 0.3)[0]; near = np.nonzero(size <= 0.3)[0]; rows = [near[np.argsort(lo[near, i])] for i in range(3)]; keys = [lo[r, i] for i, r in enumerate(rows)]
        for q in np.nonzero((s.up < 0.5) & (np.minimum(s.la, s.lb) >= 0.32))[0]:  # narrow strips are looked after by calm()
            (w, h), la, lb, o, n = s.wh[q], s.la[q], s.lb[q], s.Q[q, 0], s.N[q]; w, h = (h, w) if s.rot[q] else (w, h); a, b = (s.Q[q, 1] - o) / la, (s.Q[q, 2] - o) / lb; pa, pb = la / (w - 0.4), lb / (h - 0.4); B = np.concatenate([s.Q[q], s.Q[q] + n * deep]); l_, h_ = B.min(0), B.max(0); ax = int(np.abs(n).argmax())
            i, j = np.searchsorted(keys[ax], [l_[ax] - 0.3, h_[ax]]); k = np.concatenate([rows[ax][i:j], far])
            for i in (ax, (ax + 1) % 3, (ax + 2) % 3): k = k[(lo[k, i] < h_[i] + 1e-4) & (hi[k, i] > l_[i] - 1e-4)]
            if len(k): t = T[k]; d = (t - o) @ n; z = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0]); k = k[(d.max(1) > 0.0004) & (d.min(1) < deep) & (np.abs(z @ n) > 0.12 * np.linalg.norm(z, axis=1))]  # what stands straight out of the wall covers nothing
            if not len(k): continue
            t = T[k]; turn = np.linalg.norm(np.roll(t, -1, 1) - t, axis=2).argmax(1); t = np.take_along_axis(t, ((turn[:, None] + np.arange(3)) % 3)[..., None], 1) - o; e, f = t[:, 1] - t[:, 0], t[:, 2] - t[:, 0]; long = np.linalg.norm(e, axis=1); high = np.linalg.norm(np.cross(e, f), axis=1) / np.maximum(long, 1e-9)
            g = 0.9 * min(pa, pb) / fine; m, r = np.ceil(long / g).astype(int) + 1, np.ceil(high / g).astype(int) + 1; C = np.zeros((h * fine, w * fine), bool); c = m * r; end = np.cumsum(c); i = 0
            while i < len(k):  # a few million test points at a time
                j = max(i + 1, int(np.searchsorted(end, (end[i - 1] if i else 0) + 3e6))); c_ = c[i:j]; of = np.repeat(np.arange(i, j), c_); at = np.arange(c_.sum()) - np.repeat(np.cumsum(c_) - c_, c_); y = (at // m[of] + 0.5) / r[of]; x = (at % m[of] + 0.5) / m[of] * (1 - y); i = j
                d, u, v = (t[of, 0] @ z + (e @ z)[of] * x + (f @ z)[of] * y for z in (n, a, b)); ok = (d > 0.0004) & (d < deep) & (u > -0.2 * pa) & (u < la + 0.2 * pa) & (v > -0.2 * pb) & (v < lb + 0.2 * pb); C[np.clip(((v[ok] / pb + 0.2) * fine).astype(int), 0, h * fine - 1), np.clip(((u[ok] / pa + 0.2) * fine).astype(int), 0, w * fine - 1)] = True
            if C.any(): s.hid[int(q)] = C.reshape(h, fine, w, fine).mean((1, 3))
    def bare(s, A):
        """Under a moulding the wall is dark, and at the size of one point of light that shows beside it as stains. Such points take over the light of the open wall next to them."""
        A = A.copy(); three = np.ones(3)
        for q, c in s.hid.items():
            I, la, lb = s.sheet(A, q); good = c < 0.12
            if good.all() or not good.any() or min(I.shape[:2]) < 3: continue
            if q in s.panel:  # on painted panelling the mouldings throw shadows much finer than the points of light. The page draws them live, so here the light runs on evenly, as if the wall were plain
                near = c >= 0.12; near = near | (most(near.T.astype(np.float32), 0).T > 0); lum = I.mean(2)
                for i in (1, 2): near[i:] |= c[:-i] >= 0.12; near[:-i] |= c[i:] >= 0.12
                ok = ((~near) & (lum > 0.1 * np.median(lum))).astype(np.float32); d = (I.shape[1] - 0.4) / la; K, den = 0, 1e-9
                for far, part in ((0.2, 1), (0.6, 1e-3), (1.8, 1e-6)): v, u = (bell(max(1, min(int(far * d), n - 1))) for n in I.shape[:2]); K = K + part * slide(slide(I * ok[..., None], v, 0), u, 1); den = den + part * slide(slide(ok, v, 0), u, 1)
                if ok.any(): v, u = (bell(max(1, min(int(0.2 * d), n - 1))) for n in I.shape[:2]); I[:] = slide(slide(K / den[..., None], v, 0), u, 1); s.rim(A, q); continue
            K = I * good[..., None]
            for _ in range(9):
                den = slide(slide(good.astype(np.float32), three, 0), three, 1); new = ~good & (den > 0.5)
                if not new.any(): break
                K[new] = (slide(slide(K, three, 0), three, 1)[new] / den[new][:, None]); good |= new
            I[good] = K[good]; s.rim(A, q)
        return A
    def calm(s, A):
        """Narrow strips are only a few points wide and come out stained, so their light is evened out along them. Points that sit inside something else are black and do not count."""
        A = A.copy()
        for q in s.strips():
            I, la, lb = s.sheet(A, q)
            if la < lb: I = I.transpose(1, 0, 2); la, lb = lb, la
            w = bell(max(1, int((0.55 if lb < 0.21 else 0.3) * (I.shape[1] - 0.4) / la))); run = lambda K: slide(K, w, 1); lum = I.mean(2); k = np.clip(lum / (run(lum) + 1e-6) / 0.35 - 1, 0.001, 1); I[:] = run(I * k[..., None]) / run(k)[..., None]; s.rim(A, q)
        return A
    def clean(s, A):
        """What is left of the noise shows on smooth, white surfaces as faint stains. The colour of the light is taken from a wide neighbourhood, and small ups and downs in it are flattened. Real shadows stay."""
        A = A.copy(); narrow = set(s.strips().tolist()); E = np.array([0.3, 0.5, 0.2], np.float32)
        for q in range(s.n):
            I, la, lb = s.sheet(A, q)
            if q in narrow or min(I.shape[:2]) < 4: continue
            d = (I.shape[1] - 0.4) / la; lum = I @ E; c = bell(max(1, int(0.8 * d))); r = max(1, int(0.24 * d)); o = np.full(2 * r + 1, 1 / (2 * r + 1)); wide, near = (lambda K, w=w: slide(slide(K, w, 0), w, 1) for w in (c, o))
            k = np.sqrt(np.maximum(lum, 0)) + 1e-5; tone = wide(I / (lum + 1e-5)[..., None] * k[..., None]) / wide(k)[..., None]; g = np.log(np.maximum(lum, 0) + 1e-4); mean = near(g); var = np.maximum(near(g * g) - mean ** 2, 0); a = var / (var + 0.0036); I[:] = np.maximum(np.exp(near(a) * g + near((1 - a) * mean)) - 1e-4, 0)[..., None] * tone; s.rim(A, q)
        return A
    def close(s, A, rounds=3):
        A = A.copy(); touched = set(); ease = lambda t: (1 - np.clip(t, 0, 1)) ** 2 * (1 + 2 * np.clip(t, 0, 1)); at = lambda n, l: (np.arange(n) + 0.3) / (n - 0.4) * l
        for _ in range(rounds):
            todo = []
            for r, c, sg, t0, lo, hi in s.pairs:
                (I, la, lb), (J, ma, mb) = s.sheet(A, r), s.sheet(A, c); ti, tj = at(I.shape[1], la), t0 + sg * at(J.shape[1], ma); o = np.argsort(tj); g = np.linspace(lo, hi, max(3, int((hi - lo) / 0.03) + 1)); h = g[1] - g[0]
                ei, ej = (np.stack([np.interp(g, t, K[0, u, k]) for k in range(3)], 1) for K, t, u in ((I, ti, slice(None)), (J, tj[o], o))); m = max(1, int(0.18 / h)); w = np.hanning(2 * m + 3)[1:-1]; w /= w.sum(); calm = lambda d: np.stack([np.convolve(np.concatenate([np.repeat(d[:1, k], m), d[:, k], np.repeat(d[-1:, k], m)]), w, 'valid') for k in range(d.shape[1])], 1)
                bi, bj = calm(ei.mean(1, keepdims=True)) ** 2, calm(ej.mean(1, keepdims=True)) ** 2; share = (bj + 1e-9) / (bi + bj + 2e-9)  # the darker side gives way: it may be standing behind a cupboard
                for K, t, size, d in ((I, ti, lb, (ej - ei) * share), (J, tj, mb, (ei - ej) * (1 - share))):
                    slow = calm(d)
                    out = np.maximum(np.maximum(lo - t, t - hi), 0); deep = at(K.shape[0], size); todo.append((K, (ease(deep / min(1.1, size * 0.96))[:, None, None] * (np.stack([np.interp(t, g, slow[:, k]) for k in range(3)], 1) * ease(out / 0.5)[:, None])[None] + ease(deep / min(0.12, size * 0.5))[:, None, None] * (np.stack([np.interp(t, g, (d - slow)[:, k]) for k in range(3)], 1) * (out == 0)[:, None])[None])))
                touched.update((r % s.n, c % s.n))
            for K, add in todo: K += add
        for q in touched: s.rim(A, q)
        return A
    def step(s, A):  # how big the steps are, as a share of the light there
        v = []
        for r, c, sg, t0, lo, hi in s.pairs:
            (I, la, lb), (J, ma, mb) = s.sheet(A, r), s.sheet(A, c); at = lambda n, l: (np.arange(n) + 0.3) / (n - 0.4) * l; tj = t0 + sg * at(J.shape[1], ma); o = np.argsort(tj); g = np.linspace(lo, hi, 9); p, q = np.interp(g, at(I.shape[1], la), I[0].mean(1)), np.interp(g, tj[o], J[0, o].mean(1)); v.append(np.abs(p - q).mean() / max(1e-3, (p + q).mean() / 2))
        return np.array(v)

class Cloth:
    """Light on furniture is stored per point. Evens out the grain between neighbouring points of one smooth surface, its colour most of all, and leaves shadows and edges alone."""
    def __init__(s, V, N, F):
        V, N = np.asarray(V, float), np.asarray(N, float); at, s.key = np.unique(np.round(np.column_stack([V, N * 0.2]) * 500).astype(int), axis=0, return_index=True, return_inverse=True)[1:]; s.key = s.key.ravel(); s.n = len(at); s.cnt = np.bincount(s.key)
        e = s.key[np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]])]; e = np.sort(e[e[:, 0] != e[:, 1]], 1); e = np.unique(e[:, 0].astype(np.int64) * s.n + e[:, 1]); a, b = e // s.n, e % s.n
        d = np.linalg.norm(V[at[a]] - V[at[b]], axis=1); turn = (N[at[a]] * N[at[b]]).sum(1); k = turn > 0.3; s.all = np.concatenate([a[k], b[k]]), np.concatenate([b[k], a[k]]), np.concatenate([d[k], d[k]]), np.concatenate([turn[k], turn[k]]) ** 2; s.far, s.close = (np.stack([np.concatenate([a[k], b[k]]), np.concatenate([b[k], a[k]])]) for k in ((d > 0.06) & (turn > 0.9), (d < 0.02) & (turn > 0.3))); w = np.clip((N[at[a]] * N[at[b]]).sum(1), 0, 1) ** 8 * np.exp(-(d / 0.25) ** 2); k = w > 1e-3; a, b, d, w = a[k], b[k], d[k], w[k]
        s.a, s.b, s.w = np.concatenate([a, b]), np.concatenate([b, a]), np.concatenate([w, w]).astype(np.float32); s.d = np.bincount(s.a, s.w * np.concatenate([d, d]), s.n) / np.maximum(np.bincount(s.a, s.w, s.n), 1e-9)
    def lift(s, L, share=0.4):
        """The end of a panel or a leg often sits inside another piece and is black. If the next point is far away, the black is drawn out all the way to it. Such points get part of the light of that next one, which leaves a soft shadow."""
        X = np.stack([np.bincount(s.key, L[:, k], s.n) / s.cnt for k in range(3)], 1).astype(np.float32); (a, b), (c, d), lum = s.far, s.close, X.sum(1); top = np.zeros(s.n, np.float32); np.maximum.at(top, a, lum[b]); done = np.zeros(s.n, bool); hid = lum < 0.04 * top
        for a, b, part, good in ((a, b, share, ~hid), (c, d, 1, done), (c, d, 1, done)):
            k = good[b] & ~done[a] & (hid[a] if part < 1 else lum[a] < 0.04 * lum[b]); n = np.bincount(a[k], minlength=s.n); new = n > 0
            for i in range(3): X[new, i] = part * np.bincount(a[k], X[b[k], i], s.n)[new] / n[new]
            lum = X.sum(1); done |= new
        s.lifted = int(done.sum()); return np.where(done[s.key][:, None], X[s.key], L).astype(np.float32)
    def soften(s, L, free, wide=0.03):
        """Where the points of a cloth lie far apart, one dark point beside a fold or under the edge of a throw pulls a grey wedge across the whole gap. A shadow like that is only a few centimetres wide, so such a point gets its share of the light around it. free: how much of the 10 cm in front of each point is open, 0 to 1."""
        X = np.stack([np.bincount(s.key, L[:, k], s.n) / s.cnt for k in range(3)], 1); shut = np.clip((0.75 - np.bincount(s.key, free, s.n) / s.cnt) / 0.5, 0, 1); a, b, d, w = s.all; w = w * d; gap = 1 - np.minimum(1, wide / np.maximum(d, 1e-6))
        for turn in range(4):
            g = w * np.maximum(1 - shut, 0.02 if turn == 0 else 0.3)[b]; n = np.maximum(np.bincount(a, g, s.n), 1e-12); part = shut * np.bincount(a, g * gap, s.n) / n; to = np.stack([np.bincount(a, g * X[b, k], s.n) / n for k in range(3)], 1); Y = X * (1 - part[:, None]) + to * part[:, None]; X = np.where((to.sum(1) > X.sum(1))[:, None], Y, X)
        for turn in range(2):  # a single point that is still much darker than every point around it is no shadow either
            lum = X.sum(1); least = np.full(s.n, np.inf); np.minimum.at(least, a, lum[b]); lone = np.isfinite(least) & (lum < 0.75 * least) & (np.bincount(s.key, free, s.n) < s.cnt); n = np.maximum(np.bincount(a, w, s.n), 1e-12); part = lone * np.bincount(a, w * gap, s.n) / n
            X = X * (1 - part[:, None]) + np.stack([np.bincount(a, w * X[b, k], s.n) / n for k in range(3)], 1) * part[:, None]
        return X[s.key].astype(np.float32)
    def calm(s, L, light=0.2, colour=0.4, most=0.2, steps=24):
        """light, colour: how far to even out, in metres; most: the largest change of a point's brightness."""
        X = np.stack([np.bincount(s.key, L[:, k], s.n) / s.cnt for k in range(3)], 1).astype(np.float32); lum = X @ np.float32([0.2126, 0.7152, 0.0722]) + 1e-5; C = X / lum[:, None]; g = np.log(lum)
        w = s.w * np.exp(-((g[s.a] - g[s.b]) / 0.35) ** 2); n = np.bincount(s.a, w, s.n); ok = n > 1e-3; n = np.maximum(n, 1e-9); around = lambda x: np.bincount(s.a, x[s.b] * w, s.n) / n
        kl, kc = (np.where(ok, np.minimum(0.6, (r / np.maximum(s.d, 1e-3)) ** 2 / steps), 0) for r in (light, colour)); q = g.astype(float); C = [C[:, k].astype(float) for k in range(3)]
        for _ in range(steps): q += kl * (around(q) - q); C = [c + kc * (around(c) - c) for c in C]
        C = np.stack(C, 1); C /= np.maximum(C @ [0.2126, 0.7152, 0.0722], 1e-6)[:, None]; now = np.exp(np.clip(q, g - most, g + most)); return np.where(lum[:, None] > 2e-5, C * now[:, None], X)[s.key].astype(np.float32)

def openness(V, F, M, free):
    """How much of the space in front of each point of cloth is open, 0 to 1. Curtains count as open: their folds get light from both sides."""
    of_ = np.empty(len(V), M.dtype); of_[F.ravel()] = np.repeat(M, 3); free = free / 24; cell = np.round(np.asarray(V)[:, :2] / 0.05).astype(np.int64) @ np.array([100003, 1]); near = np.array([i * 100003 + j for i in (-1, 0, 1) for j in (-1, 0, 1)])
    for m in np.unique(of_[free < 1]).tolist(): k = of_ == m; c = np.unique(cell[k & (V[:, 2] > 1.6)]); free[k & np.isin(cell, (c[:, None] + near).ravel())] = 1
    return free

def big(V, F, size=0.16):
    """Which triangles belong to a piece at least this large. For the view from outside, where a tassel or a fork cannot be seen."""
    lab = np.arange(len(V))
    while True:
        low = lab[F].min(1); new = lab.copy(); [np.minimum.at(new, F[:, i], low) for i in range(3)]; new = new[new]
        if (new == lab).all(): break
        lab = new
    lo, hi = np.full((len(V), 3), 1e9), np.full((len(V), 3), -1e9); np.minimum.at(lo, lab, V); np.maximum.at(hi, lab, V); return (np.linalg.norm(np.maximum(hi - lo, 0), axis=1) >= size)[lab[F[:, 0]]]
def coarse(V, F, size=0.05):
    """The same shape with all points inside one small cube melted into one. Returns the new points, the new triangles and the new number of every old point."""
    _, of = np.unique(np.round(V / size).astype(np.int64) @ np.array([1, 1 << 20, 1 << 40]), return_inverse=True); of = of.ravel(); f = of[F]; f = f[(f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])]; _, k = np.unique(np.sort(f, 1), axis=0, return_index=True); used, f = np.unique(f[np.sort(k)], return_inverse=True); to = np.full(of.max() + 1, len(used)); to[used] = np.arange(len(used)); of = to[of]
    return pool(V, of, len(used)), f.reshape(-1, 3), of
def pool(X, of, n): c = np.maximum(np.bincount(of, minlength=n + 1), 1); return np.stack([np.bincount(of, X[:, i], n + 1) / c for i in range(X.shape[1])], 1)[:n]

def bent(V, N, F, size=55.0):
    """How the surface is bent at every point: 1 = a sharp ridge, -1 = a deep crease, 0 = flat. Points in the same place count as one, so hard edges are found too."""
    _, one, of = np.unique(np.round(V * 5000).astype(np.int64) @ np.array([1, 1 << 20, 1 << 40]), return_index=True, return_inverse=True); n = len(one); P = V[one]; Q = np.stack([np.bincount(of, N[:, i], n) for i in range(3)], 1); Q /= np.linalg.norm(Q, axis=1, keepdims=True) + 1e-9
    f = of[F]; a = np.concatenate([f[:, 0], f[:, 1], f[:, 2]]); b = np.concatenate([f[:, 1], f[:, 2], f[:, 0]]); e = np.unique(np.minimum(a, b).astype(np.int64) * n + np.maximum(a, b)); a, b = e // n, e % n; ok = a != b; a, b = a[ok], b[ok]; a, b = np.concatenate([a, b]), np.concatenate([b, a])
    d = P[b] - P[a]; l2 = np.maximum((d * d).sum(1), 1e-7); w = 1 / np.sqrt(l2); W = np.bincount(a, w, n) + 1e-9; h = np.bincount(a, -(Q[a] * d).sum(1) / l2 * w, n) / W
    for _ in range(2): h = 0.5 * h + 0.5 * np.bincount(a, h[b] * w, n) / W
    return np.tanh(h / size)[of]

def mix(PID, WORK, OUT, log=print):
    z = np.load(f'{WORK}/{PID}_bake.npz'); lit, vtx, glass, emit = ([z[f'{k}{i}'] for i in range(n)] for k, n in (('lit', 7), ('vtx', 6), ('glass', 6), ('emit', 6))); FV, FF, near, alb, grid, (gx0, gy0, CELL), SIZE = z['FV'], z['FF'], z['near'], z['alb'], z['grid'], z['at'], int(z['size']); keep = big(FV, FF.reshape(-1, 3), 0.2); ids, FF = np.unique(FF.reshape(-1, 3)[keep], return_inverse=True); FV, near, alb = FV[ids], near[ids], alb[ids]; FV, FF, club = coarse(FV, FF.reshape(-1, 3)); FF = FF.ravel(); made = z['made'] if 'made' in z else np.array([[1.25, 1.27, 1.3], [7.4, 6.1, 4.5]]); sky, sun = np.array(DAY['skyGain']) / made[0], np.array(DAY['sunlight']) / made[1]  # sky and sun may have been made stronger or weaker since the bake
    scale = lambda k: sky if k == 'morning' else sun if k in ('bounce', 'beam') else 1
    A, L, FC, wall, soft = {}, {}, {}, {}, {}; seams = Seams(lit[0], lit[1], lit[6], SIZE); cloth = Cloth(vtx[0], vtx[1], vtx[3]); free = openness(vtx[0], vtx[3], vtx[4], z['free']) if 'free' in z else None
    seams.cover(np.concatenate([vtx[0][vtx[3]], lit[0][lit[3]]]).astype(np.float32)); seams.panel = set(np.nonzero(lit[4][::2] == 'white')[0].tolist()); log('walls with something on them', len(seams.hid))
    for t in TIMES:
        A[t] = sum(z['A_' + k].astype(np.float32) * np.array(w * scale(k), np.float32) for k, w in MIX[t].items()); was = seams.step(A[t]); A[t] = seams.close(seams.clean(seams.calm(seams.bare(seams.fill(A[t]))))); now = seams.step(A[t]); log(t, 'joints', len(was), 'steps %.3f -> %.3f, worst tenth %.3f -> %.3f' % (was.mean(), now.mean(), np.percentile(was, 90), np.percentile(now, 90))) if len(was) else 0; L[t] = cloth.lift(sum(z['L_' + k].astype(np.float32) * np.array(w * scale(k), np.float32) for k, w in MIX[t].items())); L[t] = cloth.calm(L[t] if free is None else cloth.soften(L[t], free))
        used = A[t][A[t].sum(2) > 0].max(1); wall[t] = float(np.percentile(used, 99.0)) * 1.05; soft[t] = float(np.percentile(L[t].max(1), 99.7)) * 1.05; A[t][::-1].astype(np.float32).tofile(f'{WORK}/{PID}.{t}_lm.raw'); far = L[t][near]
        if t == 'morning': far = far + z['L_beam'][near].astype(np.float32) * sun; (A[t] + z['A_beam'].astype(np.float32) * sun)[::-1].astype(np.float32).tofile(f'{WORK}/{PID}.{t}_far.raw')  # seen from outside, the patches of sun come from the bake
        FC[t] = pool(alb * far, club, len(FV)); log(t, 'range %.2f %.2f' % (wall[t], soft[t]), 'mean', A[t][A[t].sum(2) > 0].mean(0).round(3).tolist())
    fr = {t: max(1.0, float(np.percentile(FC[t].max(1), 99.0))) for t in TIMES}; wide = max(1.0, float(np.percentile((A['morning'] + z['A_beam'] * sun).max(2), 99.5)))
    m = float(A['morning'][A['morning'].sum(2) > 0].mean()); fill = round(min(1.4, max(0.9, (0.13 / m) ** 0.6)), 2); log('morning brightened by', fill)  # a home with dark walls gets a longer exposure
    json.dump(dict(size=SIZE, wall=wall, far=dict(wall, morning=wide)), open(f'{WORK}/{PID}_lm.json', 'w'))
    # ---- web files (y up, metres, z = -north)
    def write(path, buckets, extra):
        groups, blobs, off = [], [], 0
        def put(arr):
            nonlocal off
            b = arr.tobytes(); o = off; blobs.append(b); off += len(b); r = -off % 4
            if r: blobs.append(b'\0' * r); off += r
            return o
        for kind, (V, N, U, F, M, R, *X) in buckets.items():
            for room in np.unique(R):
                for mat in np.unique(M[R == room]):
                    f = F[(R == room) & (M == mat)]; ids, inv = np.unique(f, return_inverse=True); v, n, u = V[ids], N[ids], U[ids]; mn, mx = v.min(0), v.max(0); c, s = (mn + mx) / 2, max(1e-3, float((mx - mn).max() / 2)); q = np.round((v - c) / s * 32767).astype(np.int16)
                    g = dict(k=kind, r=str(room), m=str(mat), n=len(ids), i=int(f.size), c=[round(float(c[0]), 4), round(float(c[2]), 4), round(float(-c[1]), 4)], s=round(s, 6), h=[round(float(x), 2) for x in ((mx - mn) / 2)[[0, 2, 1]]])
                    g['p'] = put(np.column_stack([q[:, 0], q[:, 2], -q[:, 1], np.zeros(len(q), np.int16)]).astype(np.int16)); nq_ = np.round(n * 127).astype(np.int8); g['nm'] = put(np.column_stack([nq_[:, 0], nq_[:, 2], -nq_[:, 1], np.round(X[0][ids] * 127) if kind == 'vtx' else np.zeros(len(q), np.int8)]).astype(np.int8))
                    u = u - np.floor(u.min(0)) if str(mat)[:4] not in ('art_', 'rug_', 'flam') else u; u0 = u.min(0); us = np.maximum(u.max(0) - u0, 1e-6); g['u'] = put(np.round((u - u0) / us * 65535).astype(np.uint16)); g['uo'] = [round(float(z_), 5) for z_ in (*u0, *us)]
                    if kind == 'lit': g['x'] = put(np.round(X[0][ids] * 65535).astype(np.uint16))
                    elif kind == 'vtx':  # one set of light colours per time of day
                        for t in TIMES: e = np.sqrt(np.clip(L[t][ids] / soft[t], 0, 1)); g['l_' + t] = put(np.column_stack([np.round(e * 255), np.full(len(e), 255)]).astype(np.uint8))
                    g['f'] = put(inv.reshape(-1).astype(np.uint32 if len(ids) > 65535 else np.uint16)); g['b'] = 4 if len(ids) > 65535 else 2; groups.append(g)
        if 'grid' in extra: extra['grid'] = dict(x=float(gx0), y=float(gy0), nx=grid.shape[1], ny=grid.shape[0], cell=float(CELL), o=put(grid))
        if 'far' in extra:
            c = (FV.min(0) + FV.max(0)) / 2; s = float((FV.max(0) - FV.min(0)).max() / 2); q = np.round((FV - c) / s * 32767).astype(np.int16)
            extra['far'] = dict(n=len(FV), i=len(FF), c=[float(c[0]), float(c[2]), float(-c[1])], s=s, range=fr, p=put(np.column_stack([q[:, 0], q[:, 2], -q[:, 1], np.zeros(len(q), np.int16)]).astype(np.int16)), f=put(FF.astype(np.uint16)), **{'l_' + t: put(np.column_stack([np.round(np.sqrt(np.clip(FC[t] / fr[t], 0, 1)) * 255), np.full(len(FV), 255)]).astype(np.uint8)) for t in TIMES})
        head = json.dumps(dict(groups=groups, **extra), separators=(',', ':')).encode(); head += b' ' * (-len(head) % 4)
        with open(path, 'wb') as o: o.write(np.array([len(head)], np.uint32).tobytes()); o.write(head); [o.write(b) for b in blobs]
        log(os.path.basename(path), len(groups), 'groups', round(os.path.getsize(path) / 1e6, 2), 'MB')
    write(f'{OUT}/{PID}.shell.bin', dict(lit=lit), dict(range=wall, farRange=dict(wall, morning=wide), far=1, fill=fill)); write(f'{OUT}/{PID}.rooms.bin', dict(vtx=[*vtx, bent(vtx[0], vtx[1], vtx[3])], glass=glass, emit=emit), dict(range=soft, grid=1))

if __name__ == '__main__':
    work, out, *ids = sys.argv[1:]
    for pid in ids or sorted(os.path.basename(f)[:-9] for f in glob.glob(f'{work}/PH*_bake.npz')): print(pid); mix(pid, work, out)
