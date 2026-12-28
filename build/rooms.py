# Furnishes the rooms. Every template works in room coordinates:
# u runs along the main window, v runs from the window into the room, and things face the window at rotation 0.
import math, random
import numpy as np
from math import pi
from geo import T, RZ, RX, RY, SC, BOOKS, grid_faces

THEMES = {
    'walnut':   dict(floor='f_walnut', wet='s_black', wall='wall_venetian', slat='wall_slat_walnut', tile='tile_sand', screen='reeded', skirt='w_walnut', panel='w_walnut', stone='s_black', front='w_walnut', counter='s_black', tall='w_walnut', sofa='boucle', chair='leather_dark', chair2='velvet_ochre', rug='rug_01', drape='linen_sand', metal='brass', head='leather_dark', dining='leather_dark', table='w_walnut', ceil='coffer', field='c_plaster', art=['art_06', 'art_02', 'art_08', 'art_10'], bed='linen_sand', out='linen'),
    'concrete': dict(floor='f_concrete', wet='f_slate', wall='wall_form', slat='wall_slat_oak', tile='tile_grey', screen='grid', panel='w_black', stone='concrete', front='blacksteel', counter='concrete', tall='w_oak', sofa='leather_tan', chair='wool_char', chair2='leather_black', rug='rug_02', drape='wool_grey', metal='blacksteel', head='wool_char', dining='leather_black', table='w_oak', ceil='beams', field='c_form', art=['art_10', 'art_01', 'art_11', 'art_08'], bed='wool_char', out='wool_grey'),
    'rosewood': dict(floor='f_rose', wet='s_travertine', wall='wall_clay', slat='wall_slat_rose', tile='tile_clay', screen='reeded', skirt='w_rosewood', panel='w_rosewood', stone='s_travertine', front='w_rosewood', counter='s_white', tall='w_rosewood', sofa='velvet_red', chair='linen_sand', chair2='leather_tan', rug='rug_03', rug2='rug_07', drape='linen_rust', metal='brass', head='velvet_red', dining='velvet_red', table='w_rosewood', ceil='slat', field='c_slat_rose', art=['art_07', 'art_02', 'art_12', 'art_08'], bed='linen_rust', out='linen_sand'),
    'coast':    dict(floor='f_limestone', wet='f_limestone', wall='wall_board', slat='wall_slat_oak', tile='tile_sea', screen='clear', skirt='white', panel='w_oak', stone='s_white', front='lacquer_white', counter='s_white', tall='w_oak', sofa='linen', chair='linen_blue', chair2='linen_blue', rug='rug_06', drape='curtain', metal='steel', head='linen_blue', dining='linen_blue', table='w_oak', ceil='timber', field='c_board_oak', art=['art_09', 'art_05', 'art_06', 'art_03'], bed='linen_blue', out='linen'),
    'noir':     dict(floor='f_black', wet='s_green', wall='wall_comb', slat='wall_slat_black', tile='tile_green', screen='reeded', skirt='w_black', panel='w_black', stone='s_green', front='w_black', counter='s_green', tall='w_black', sofa='velvet_green', chair='leather_tan', chair2='boucle', rug='rug_05', rug2='rug_08', drape='velvet_green', metal='brass', head='velvet_green', dining='velvet_green', table='w_black', ceil='slat', field='c_slat_black', art=['art_04', 'art_08', 'art_11', 'art_02'], bed='velvet_green', out='wool_char'),
    'gallery':  dict(floor='f_maple', wet='s_white', wall='wall_brick', slat='wall_slat_maple', tile='tile_white', screen='clear', skirt='white', panel='w_maple', stone='s_white', front='lacquer_white', counter='s_white', tall='lacquer_white', sofa='wool_grey', chair='boucle', chair2='leather_tan', rug='rug_08', drape='curtain', metal='steel', head='boucle', dining='boucle', table='w_maple', ceil='slat', field='c_slat_maple', art=['art_01', 'art_07', 'art_11', 'art_04'], bed='wool_grey', out='linen'),
    'saddle':   dict(floor='f_walnut', wet='s_travertine', wall='wall_earth', tile='tile_rust', screen='reeded', skirt='w_walnut', panel='w_walnut', stone='s_travertine', front='w_walnut', counter='s_travertine', tall='w_walnut', sofa='leather_tan', chair='boucle', chair2='velvet_ochre', rug='rug_09', drape='linen_sand', metal='brass', head='leather_tan', dining='leather_tan', table='w_walnut', ceil='timber', field='c_board_walnut', art=['art_02', 'art_05', 'art_12', 'art_07'], bed='linen_rust', out='linen_sand'),
    'parquet':  dict(floor='f_herring', wet='s_white', wall='wall_linen', tile='tile_ink', screen='reeded', dado=0.94, casing='white', panel='w_oak', stone='s_white', front='lacquer_ink', counter='s_white', tall='lacquer_ink', sofa='boucle', chair='velvet_ink', chair2='leather_tan', rug='rug_07', rug2='rug_08', drape='linen', metal='brass', head='velvet_ink', dining='velvet_ink', table='w_oak', ceil='coffer', field='c_plaster', art=['art_03', 'art_01', 'art_09', 'art_12'], bed='linen_blue', out='linen'),
    'oak':      dict(floor='f_oak', wet='s_travertine', wall='wall_sweep', slat='wall_slat_oak', tile='tile_oat', screen='grid', skirt='w_oak', panel='w_oak', stone='s_travertine', front='w_oak', counter='s_white', tall='w_oak', sofa='boucle', chair='linen_sand', chair2='leather_tan', rug='rug_04', drape='linen', metal='blacksteel', head='boucle', dining='linen_sand', table='w_oak', ceil='timber', field='c_board_oak', art=['art_12', 'art_05', 'art_08', 'art_02'], bed='linen_sand', out='linen'),
    'ink':      dict(floor='f_grey', wet='f_slate', wall='wall_lime', slat='wall_slat_grey', tile='tile_fog', screen='clear', skirt='white', panel='w_grey', stone='s_black', front='lacquer_ink', counter='s_white', tall='lacquer_ink', sofa='velvet_ink', chair='leather_tan', chair2='wool_grey', rug='rug_06', drape='wool_grey', metal='steel', head='velvet_ink', dining='leather_tan', table='w_grey', ceil='tray', field='c_plaster_blue', art=['art_11', 'art_03', 'art_01', 'art_10'], bed='linen_blue', out='wool_grey'),
}
ART = dict(art_01=1.5, art_02=1.5, art_03=1 / 1.5, art_04=1 / 1.5, art_05=1, art_06=1.5, art_07=1 / 1.5, art_08=1, art_09=1.5, art_10=1 / 1.5, art_11=1.5, art_12=1)
MOOD = 'art_07 art_02 art_12 art_05 art_08 art_01 art_10 art_03 art_06 art_11 art_09 art_04'.split()  # the same paintings from warm to cool
PRINTS = dict(print_1=1, print_2=1, print_3=1, print_4=2 / 3, print_5=2 / 3, print_6=1, print_7=2 / 3, print_8=1)  # photographs: width / height
PALE = ('art_01', 'art_02', 'art_05', 'art_08', 'art_09', 'art_12')  # those that stand out on dark stone
VASES = {  # thrown pots: (radius, height) points from the foot to the lip
    'ceramic_vase_01': [(0.052, 0), (0.088, 0.05), (0.098, 0.12), (0.07, 0.2), (0.034, 0.25), (0.031, 0.285), (0.043, 0.31)],
    'ceramic_vase_02': [(0.06, 0), (0.1, 0.06), (0.118, 0.15), (0.108, 0.22), (0.078, 0.262), (0.062, 0.278), (0.068, 0.298)],
    'ceramic_vase_03': [(0.045, 0), (0.075, 0.04), (0.08, 0.09), (0.055, 0.15), (0.04, 0.18), (0.046, 0.2)],
    'ceramic_vase_04': [(0.05, 0), (0.095, 0.045), (0.105, 0.1), (0.07, 0.155), (0.026, 0.19), (0.021, 0.25), (0.03, 0.275)],
}
LAMP = dict(walnut=('glaze_ink', 1), concrete=('glaze_sand', 2), rosewood=('glaze_sand', 0), coast=('glaze_sea', 1), noir=('glaze_sea', 0), gallery=('glaze_ink', 2), saddle=('glaze_ink', 0), parquet=('glaze_sea', 1), oak=('glaze_sand', 1), ink=('glaze_sand', 2))  # the glaze of the table lamps and which of these shapes they have
ODD = [('Camera_01', 1.0, 0.15), ('vintage_binocular', 1.0, 0.45), ('carved_wooden_elephant', 1.45, 0.2), ('horse_head', 0.72, 1.25), ('brass_vase_03', 0.75, 0.3)]  # for shelves and sideboards: name, size, turn
BASES = [  # (radius, height) from the foot to the neck: a gourd, a jar, a bottle
    [(0, 0.01), (0.068, 0.01), (0.082, 0.016), (0.1, 0.036), (0.111, 0.068), (0.112, 0.1), (0.1, 0.145), (0.076, 0.19), (0.048, 0.226), (0.03, 0.248), (0.026, 0.262), (0, 0.263)],
    [(0, 0.01), (0.06, 0.01), (0.066, 0.017), (0.078, 0.055), (0.096, 0.115), (0.105, 0.16), (0.103, 0.19), (0.088, 0.217), (0.06, 0.234), (0.047, 0.24), (0.045, 0.247), (0.047, 0.26), (0.044, 0.264), (0, 0.265)],
    [(0, 0.01), (0.076, 0.01), (0.083, 0.017), (0.085, 0.055), (0.083, 0.105), (0.074, 0.155), (0.056, 0.2), (0.038, 0.231), (0.029, 0.25), (0.028, 0.262), (0.031, 0.268), (0, 0.269)]]
WARM, SOFT, FIRE = (1, 0.79, 0.58), (1, 0.88, 0.75), (1, 0.40, 0.12)

def flow(P, n=6):
    """A smooth curve through a few outline points."""
    P = np.asarray(P, float); Q = np.concatenate([[2 * P[0] - P[1]], P, [2 * P[-1] - P[-2]]]); out = []
    for i in range(len(P) - 1): a, b, c, d = Q[i:i + 4]; out += [tuple(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3)) for t in np.linspace(0, 1, n + 1)[:-1]]
    return out + [tuple(P[-1])]

class Nothing:
    """Takes any call and does nothing."""
    def __getattr__(s, k): return s
    def __call__(s, *a, **k): return s

TERRY = {'linen': 'linen_terry', 'linen_sand': 'linen_terry_sand', 'linen_blue': 'linen_terry_blue', 'linen_rust': 'linen_terry_rust', 'wool_grey': 'linen_terry_grey', 'wool_char': 'linen_terry_dark', 'velvet_green': 'linen_terry_green'}  # towels in the colour of the bed
RUG_IN = {  # the rugs of the smaller rooms. Every other room has the rug of the home
    'walnut': dict(study='rug_03', primary='rug_04', bed2='rug_08', bed3='rug_06', kitchen='rug_02'), 'concrete': dict(study='rug_09', bed2='rug_08', bed3='rug_04'),
    'rosewood': dict(study='rug_09', primary='rug_04', bed2='rug_01', bed3='rug_08', kitchen='rug_04', foyer='rug_07'), 'coast': dict(study='rug_07', primary='rug_01', bed3='rug_08', foyer='rug_04', kitchen='rug_08'),
    'noir': dict(study='rug_03', bed2='rug_04', bed3='rug_08', kitchen='rug_02'), 'gallery': dict(study='rug_02', primary='rug_01', bed2='rug_06', bed3='rug_04', kitchen='rug_01'),
    'saddle': dict(study='rug_03', primary='rug_01', bed2='rug_04', bed3='rug_07', kitchen='rug_04'), 'parquet': dict(study='rug_03', primary='rug_08', bed2='rug_06', bed3='rug_01', kitchen='rug_01'),
    'oak': dict(primary='rug_01', bed2='rug_08', kitchen='rug_01'), 'ink': dict(primary='rug_08', bed2='rug_02', kitchen='rug_04')}

class Room:
    posts = ()  # round columns, in the coordinates of the room
    hung = []  # the paintings that already hang somewhere in this home
    shown = []  # and the photographs and odd things that already stand somewhere
    def __init__(s, pen, ph, room, th, sides, w, d, H, lights, lib, seed):
        s.p, s.ph, s.id, s.type, s.th, s.sides, s.w, s.d, s.H, s.lights, s.lib = pen, ph, room['id'], room['type'], th, sides, w, d, H, lights, lib
        s.g = random.Random(seed); s.own = random.Random(seed * 77 + 5); s.seed = seed; s.ai = 0; s.world = pen.base; s.rugs = []
    # ---- helpers
    def light(s, kind, x, y, z, power, color=WARM, size=0.08, M=None, **k):
        m = s.world if M is None else s.world @ M; s.lights.append((kind, tuple(m @ (x, y, z, 1))[:3], power, color, size, {**k, 'R': m[:3, :3].copy()}))
    def ph_(s, name, x, y, z=0, a=0, k=1, M=None):
        if name in VASES: return s.p.pot(s.g.choice(['stoneware', 'porcelain', 'stoneware', 'clay_dark', 'clay_red']), [(r * k, h * k) for r, h in VASES[name]], x, y, z, M)
        s.lib(name, (s.world if M is None else s.world @ M) @ T(x, y, z) @ RZ(a) @ SC(k), s.id)
    def free(s, side, h0=0, pad=0.12):
        """Stretches of plain wall on one side: [(from, to)] in u (front/back) or v (left/right)."""
        q = s.sides[side]
        if q['kind'] != 'wall': return []
        L = (-s.w / 2, s.w / 2) if side in ('front', 'back') else (0, s.d); out, a = [], L[0] + 0.08
        for lo, hi in sorted(q['doors']):
            if lo - pad > a: out.append((a, lo - pad))
            a = max(a, hi + pad)
        if L[1] - 0.08 > a: out.append((a, L[1] - 0.08))
        return out
    def best(s, sides=('back', 'left', 'right'), need=0):
        c = [(b - a, k, a, b) for k in sides for a, b in s.free(k) if b - a >= need]
        return max(c)[1:] if c else None
    def beside(s, side, a, b, gap=0.33):
        """What is left of a stretch of wall beside a column: the longer part. Columns stand where a wall meets the glass."""
        for u, v in s.posts:
            q, off = (u, s.d - v if side == 'back' else v) if side in ('back', 'front') else (v, u + s.w / 2 if side == 'left' else s.w / 2 - u)
            if abs(off) < 0.3 and a < q + gap and b > q - gap: a, b = max((a, q - gap), (q + gap, b), key=lambda t: t[1] - t[0])
        return a, b
    def wall(s, side, c, off=0.075):
        """Matrix for something standing against a wall: local y=0 is the wall, -y points into the room."""
        if side == 'back': return T(c, s.d - off) @ RZ(0)
        if side == 'front': return T(c, off) @ RZ(pi)
        if side == 'left': return T(-s.w / 2 + off, c) @ RZ(pi / 2)
        return T(s.w / 2 - off, c) @ RZ(-pi / 2)
    def slats(s, M, x0, x1, h, t=0.036):
        """Upright strips of wood on a dark backing, or a plain panel in homes that have none."""
        p, m = s.p, s.th.get('slat')
        if not m: return p.quad(s.th['panel'], (x0, -0.03, 0), (x1 - x0, 0, 0), (0, 0, h), M)
        p.quad(m, (x1, -t, 0), (0, 0, h), (x0 - x1, 0, 0), M); [p.box(s.th['panel'], x, -t / 2, 0, 0.012, t + 0.004, h, M, 'kb', lit=False, seg=0.5) for x in (x0, x1)]; p.quad(s.th['panel'], (x0, -t, h), (x1 - x0, 0, 0), (0, t, 0), M)
    # ---- objects
    def sofa(s, M, w=3.2, dp=1.0, mat=None, arms='lr', pil=('chair',), blanket=False):
        p, m = s.p, mat or s.th['sofa']; n = max(2, round((w - 0.4) / 0.95)); al, ar = 0.24 * ('l' in arms), 0.24 * ('r' in arms); iw = (w - al - ar) / n; mid = (al - ar) / 2; y0 = dp / 2 - 0.2; ds = dp - 0.19
        p.soft('blacksteel', 0, 0.02, 0.0, w - 0.2, dp - 0.24, 0.07, 0.005, seg=0.5, M=M); p.soft(m, mid, -0.09, 0.07, w - al - ar + 0.02, dp - 0.21, 0.2, 0.035, 0.008, 0.14, M); s.p.foot([(-w / 2 + al, dp / 2 - 0.205), (w / 2 - ar, dp / 2 - 0.205), (w / 2 - ar, dp / 2 - 0.005), (-w / 2 + al, dp / 2 - 0.005)], 0.7, M)
        for i in range(n):
            x = -w / 2 + al + iw * (i + 0.5); j = (i + s.seed) % 3; p.piece(f'outer{(i + s.seed) % 2}', M @ T(x, dp / 2 - 0.205, 0.07) @ RZ(pi) @ SC(iw + 0.002, 1, 1), main=m); fl = -1 if (i + s.seed // 3) % 2 else 1; p.piece(f'seat{j}', M @ T(x, y0 - ds / 2 - 0.002, 0.268) @ SC(fl * (iw - 0.004) / 1.007, ds / 0.827, 1), main=m, foot=(1.0, 0.82, 0.46)); p.piece(f'back{(j + 1) % 3}', M @ T(x, y0 + 0.004, 0.452) @ SC(-fl * (iw - 0.004) / 1.03, 1, 1), main=m)
        for on, x in ((al, -w / 2 + 0.12), (ar, w / 2 - 0.12)):
            if on: p.piece('arm0' if (x < 0) == (s.seed % 2 == 0) else 'arm1', M @ T(x, 0, 0.07) @ SC(1 if x < 0 else -1, dp, 1), main=m, foot=(0.24, 1.0, 0.6))
        for i, c in enumerate(pil):  # loose pillows: each stands just far enough out to lean on the cushion, or the pillow, behind it without going into it
            x = (-1 if i % 2 == 0 else 1) * (w / 2 - 0.55 - 0.3 * (i // 2)); k = (i % 2 + s.seed) % 3; out = ((0.053, 0.058, 0.074) if i < 2 else (0.183, 0.169, 0.216))[k]; p.piece(f'toss{k}' if i < 2 else 'lumbar', M @ T(x, y0 - 0.215 - out, 0.466) @ RZ(0.08 * (1 if x < 0 else -1)) @ SC(-1 if x < 0 else 1, 1, 1), main=s.th.get(c, c))
        if blanket and al: p.piece('armthrow', M @ T(-w / 2, -0.14, 0.004), main=s.th.get('throw', s.th['bed']))
    def tub(s, M, mat, legs='metal'):
        """A deep round lounge chair: the back runs on into the arms. In some homes it has stitched channels. It turns on a round metal foot."""
        p, t = s.p, s.th.get(legs, legs); M = M @ T(0, 0, s.on(M)); p.piece('barrel' if s.th.get('ribs', s.seed % 2) else 'barrelp', M, main=mat, foot=(0.8, 0.72, 0.73)); p.soft(mat, 0, -0.03, 0.102, 0.592, 0.5, 0.172, 0.03, 0.006, 0.1, M); p.piece('nest', M @ T(0, -0.012, 0.27), main=mat)
        p.lathe(t, [(0, 0), (0.25, 0), (0.253, 0.003), (0.253, 0.008), (0.248, 0.012), (0.09, 0.018), (0.045, 0.026), (0.036, 0.045), (0.036, 0.104), (0, 0.104)], M=M, seg=48)
    def dchair(s, M, mat=None):
        p, m, t = s.p, mat or s.th['dining'], s.th['metal']; p.piece('pad', M @ T(0, 0, 0.415), main=m, foot=(0.5, 0.48, 0.5)); p.piece('dback', M @ T(0, -0.02, 0), main=m); p.soft('blacksteel', 0, 0, 0.402, 0.42, 0.4, 0.014, 0.005, seg=0.4, M=M)
        for x, y in ((-0.2, -0.19), (0.2, -0.19), (-0.19, 0.2), (0.19, 0.2)): p.tube(t, [(x * 0.95, y * 0.95, 0.43), (x * 1.12, y * 1.12, 0)], 0.011, 6, M)
        for x in (-1, 1): p.tube(t, [(x * 0.21, 0.12, 0.43), (x * 0.235, 0.11, 0.62)], 0.01, 6, M)
    def stool(s, M):
        p, m, t = s.p, s.th['dining'], s.th['metal']; p.piece('pad', M @ T(0, 0, 0.64) @ SC(0.85, 0.85, 0.95), main=m, foot=(0.5, 0.48, 0.71)); p.piece('dback', M @ T(0, 0, 0.375) @ SC(0.84, 0.84, 0.68), main=m); p.soft('blacksteel', 0, 0, 0.628, 0.34, 0.33, 0.013, 0.005, seg=0.4, M=M)
        for x, y in ((-1, -1), (1, -1), (-1, 1), (1, 1)): p.tube(t, [(x * 0.16, y * 0.15, 0.65), (x * 0.21, y * 0.2, 0)], 0.011, 6, M)
        p.tube(t, [(-0.2, -0.19, 0.22), (0.2, -0.19, 0.22)], 0.009, 6, M)
    def own_rug(s): return RUG_IN[s.ph['theme']].get(s.id, s.th['rug'])
    def rug(s, u, v, w, d, mat=None, a=0):
        m = mat or s.own_rug(); M = T(u, v) @ RZ(a); s.p.foot([(-w / 2, -d / 2), (w / 2, -d / 2), (w / 2, d / 2), (-w / 2, d / 2)], 0, M, 'r'); s.rugs.append((np.linalg.inv(M), w / 2 - 0.05, d / 2 - 0.05, s.p.rug(m, w, d, M, s.seed * 31 + len(s.rugs))))
    def carpet(s, x0, y0, x1, y1): s.rug((x0 + x1) / 2, (y0 + y1) / 2, x1 - x0, y1 - y0)
    def on(s, M):
        """How high the floor is at a place: things with a flat foot stand on the rug, not in it."""
        for R, w, d, h in s.rugs:
            x, y = (R @ M @ (0, 0, 0, 1))[:2]
            if abs(x) < w and abs(y) < d: return h
        return 0
    def hang(s, n, r, pale=False):
        """The painting for a frame that is r times as wide as high: the wanted one or, if that already hangs in this home, the closest in colour that does not. Returns it with the part that is shown."""
        at, new = MOOD.index(n), [q for q in MOOD if q not in s.hung]
        if new: n = min(new, key=lambda q: (pale and q not in PALE, abs(ART[q] / r - 1) > 0.02, abs(MOOD.index(q) - at)))
        z = 1 if new else 0.6; s.hung.append(n); k = ART[n] / r; w, h = z * min(1, 1 / k), z * min(1, k); x, y = ((1 - w) / 2, (1 - h) / 2) if new else (0.03, 0.03)  # cut to fit, never stretched. When all of them hang, a detail
        return n, (x, y, x + w, y + h)
    def art(s, side, c, w=None, z=None, name=None, lit=True, pale=False):
        n = name or s.th['art'][(s.ai + s.seed) % 4]; s.ai += 1; r = ART[n]; w = w or 1.6; h = w / r; low = s.th['dado'] + 0.12 if 'dado' in s.th else 0.75; hm = min(s.H - low - 0.55, 2.5)  # above the panelling
        if h > hm: h, w = hm, hm * r
        a, b = c - w / 2 - 0.03, c + w / 2 + 0.03
        if z is None and s.beside(side, a, b, 0.4) != (a, b):  # not through a column: in the middle of the wall beside it, and an upright picture if that is narrow
            a, b = s.beside(side, *next((q for q in s.free(side) if q[0] < c < q[1]), (a, b)), 0.29); c = (a + b) / 2; w = min(w, b - a - 0.36)
            if w < 0.8 and r >= 1: up = [q for q in ART if ART[q] < 1]; n = up[(s.ai + s.seed // 7) % len(up)]; r = ART[n]
            h = min(w / r, hm); w = h * r
        z = z if z is not None else max(low, 1.62 - h / 2); M = s.wall(side, c); f = 0.05; n, part = s.hang(n, w / h, pale)
        s.p.box('blacksteel' if s.g.random() < 0.6 else s.th['metal'], 0, -f / 2, z, w + 0.05, f, h + 0.05, M, 'fk', lit=False); s.p.quad(n, (-w / 2, -f + 0.004, z + 0.025), (w, 0, 0), (0, 0, h), M, part)
        for q in (((-w / 2 - 0.025, -f, z), (w + 0.05, 0, 0), (0, 0, 0.025)), ((-w / 2 - 0.025, -f, z + h + 0.025), (w + 0.05, 0, 0), (0, 0, 0.025)), ((-w / 2 - 0.025, -f, z), (0.025, 0, 0), (0, 0, h + 0.05)), ((w / 2, -f, z), (0.025, 0, 0), (0, 0, h + 0.05))): s.p.quad('blacksteel', *q, M=M, lit=False)
        if lit: s.light('spot', 0, -1.25, s.H - 0.1, 46, SOFT, 0.05, M, aim=(0, 1.2, z + h / 2 - s.H + 0.1), angle=0.75)
        return w
    def lamp(s, u, v, z=0, k=1.0):
        """A table lamp: a thrown base on a small metal foot, a stem, and a linen shade with the bulb and its fitting inside."""
        p, t = s.p, s.th['metal']; clay, form = LAMP[s.ph['theme']]; clay = clay if s.g.random() < 0.5 else t; M = T(u, v, z) @ SC(k); base = BASES[form]; top = base[-1][1]
        p.lathe(t if clay != t else 'blacksteel', [(0, 0), (0.079, 0), (0.079, 0.0085), (0.076, 0.0105), (0, 0.0105)], seg=36, M=M); p.lathe(clay, base[:1] + flow(base[1:-1], 3) + base[-1:], seg=40, M=M); p.lathe(t, [(0.017, top - 0.001), (0.017, top + 0.008), (0.008, top + 0.012), (0.0065, 0.4)], seg=14, M=M)
        s.shade(u, v, z + 0.33 * k, 0.19 * k, 0.15 * k, 0.24 * k, z + 0.44 * k); s.light('point', u, v, z + 0.46 * k, 17 * k, WARM, 0.07)
    def shade(s, u, v, z, r0, r1, h, bulb):
        """A lampshade of linen. The bulb, the stem and the wire that carries the shade can be seen from above."""
        p, t = s.p, s.th['metal']; a = np.linspace(0, 2 * pi, 49); c, q = np.cos(a), np.sin(a); n = np.stack([c * h, q * h, np.full(49, r0 - r1)], 1)
        p.raw('glow_linen', np.concatenate([np.stack([u + c * r, v + q * r, np.full(49, z + e)], 1) for r, e in ((r0, 0), (r1, h))]), np.concatenate([n, n]), np.concatenate([np.stack([a * (r0 + r1) / 2, np.full(49, e)], 1) for e in (0.0, 1.0)]), grid_faces(48, 1))
        up = z + h - 0.022; r = r0 + (r1 - r0) * (1 - 0.022 / h) - 0.001; p.ball('glow_bulb', u, v, bulb, 0.03, c=0.036, seg=14); p.cyl(t, u, v, bulb + 0.034, 0.012, 0.012, 10); p.cyl(t, u, v, bulb + 0.04, 0.003, up - bulb - 0.03, 6); p.lathe(t, [(0.0075, 0), (0.0075, 0.012), (0.004, 0.018), (0, 0.02)], u, v, up + 0.004, 10)
        for i in range(3): p.tube(t, [(u, v, up), (u + r * math.cos(0.6 + i * 2 * pi / 3), v + r * math.sin(0.6 + i * 2 * pi / 3), up)], 0.0018, 4)
    def flamp(s, u, v, h=1.65):
        p, t = s.p, s.th['metal']; p.cyl(t, u, v, 0, 0.15, 0.02, 24); p.cyl(t, u, v, 0.02, 0.011, h - 0.02, 12); s.shade(u, v, h - 0.12, 0.24, 0.18, 0.3, h + 0.03); s.light('point', u, v, h + 0.03, 34, WARM, 0.09)
    def rings(s, u, v, z, R=0.9):
        p, t = s.p, s.th['metal']
        for i, (r, tilt, dz) in enumerate(((R, 0.16, 0), (R * 0.72, -0.22, 0.22), (R * 0.46, 0.3, 0.4))):
            M = T(u, v, z + dz) @ RZ(i * 1.9) @ RX(tilt); p.ring(t, 0, 0, 0.016, r, 0.02, M, 56, 6); p.ring('glow_warm', 0, 0, -0.012, r, 0.015, M, 56, 6)
            for a in (0.4, 2.5, 4.6): p.tube(t, [tuple((M @ (r * math.cos(a), r * math.sin(a), 0.02, 1))[:3]), (u, v, s.H)], 0.0035, 4)
            for a in range(5): s.light('point', r * math.cos(a * 1.257), r * math.sin(a * 1.257), -0.05, 15 * r / R, WARM, 0.05, M)
        p.cyl(t, u, v, s.H - 0.04, 0.12, 0.04, 20)
    def bar(s, u, v, z, L, along='u'):
        p, t = s.p, s.th['metal']; M = T(u, v, z) @ RZ(0 if along == 'u' else pi / 2); p.soft(t, 0, 0, 0, L, 0.05, 0.05, 0.006, seg=1, M=M); p.quad('glow_warm', (-L / 2 + 0.02, 0.02, -0.002), (L - 0.04, 0, 0), (0, -0.04, 0), M)
        for x in (-L * 0.35, L * 0.35): p.tube(t, [(x, 0, 0.05), (x, 0, s.H - z)], 0.004, 4, M)
        n = max(2, round(L / 0.7))
        for i in range(n): s.light('spot', (i + 0.5) * L / n - L / 2, 0, -0.02, 34, WARM, 0.09, M, aim=(0, 0, -1), angle=2.2)
    def globe(s, u, v, z, r=0.13, glow='glow_shade', power=16):
        s.p.ball(glow, u, v, z, r, seg=20); s.p.tube(s.th['metal'], [(u, v, z + r), (u, v, s.H)], 0.004, 4); s.p.cyl(s.th['metal'], u, v, z + r - 0.01, 0.03, 0.05, 12); s.light('point', u, v, z, power, WARM, r * 0.9)
    def plant(s, u, v, k=1.0):
        s.p.lathe(s.g.choice(['porcelain', 'blacksteel', 's_travertine']), [(0, 0), (0.17 * k, 0), (0.24 * k, 0.42 * k), (0.215 * k, 0.42 * k), (0.2 * k, 0.36 * k)], u, v, 0, 26); s.p.cyl('soil', u, v, 0.34 * k, 0.2 * k, 0.03, 18, caps='t'); s.ph_('pachira_aquatica_01', u, v, 0.34 * k, s.g.random() * 6, 1.25 * k); s.p.foot([(u + 0.42 * k * (1 + 0.16 * (i % 2)) * math.cos(i * 0.449), v + 0.42 * k * (1 + 0.16 * (i % 2)) * math.sin(i * 0.449)) for i in range(14)], 1.29, None, 'g')
    def decor(s, u, v, z, n=2):
        for i in range(n): s.ph_(s.g.choice(['ceramic_vase_01', 'ceramic_vase_02', 'ceramic_vase_04', 'brass_vase_03', 'wooden_bowl_01']), u + (i - (n - 1) / 2) * 0.34, v + s.g.uniform(-0.05, 0.05), z, s.g.random() * 6, s.g.uniform(0.85, 1.1))
    def stack(s, u, v, z, n=3, a=0.2):
        own = random.Random(f'{s.seed} {u:.2f} {v:.2f}').sample(range(8), 8)
        for i in range(n): h = s.g.uniform(0.022, 0.04); s.g.choice('abcdef'); s.p.book(0, 0, z, 0.3 - 0.02 * i, 0.22 - 0.015 * i, h, T(u, v) @ RZ(a + s.g.uniform(-0.2, 0.2)), own[i]); z += h
        return z
    # ---- everyday things. They draw from numbers of their own, so that the rest of a room stays as it is
    def bottle(s, kind, M):
        """A full bottle, its label facing -y: 'red' with square shoulders, 'white' with sloping ones, 'sparkling' with a gold cap, 'oil' with four flat sides and a pourer."""
        p = s.p
        if kind == 'oil': body, glass, foil, cap, r, z0, z1, wide = [(0, 0.004), (0.027, 0), (0.0305, 0.004), (0.0308, 0.012), (0.0308, 0.163), (0.0295, 0.176), (0.0235, 0.189), (0.016, 0.199), (0.0127, 0.209), (0.0122, 0.217), (0.0122, 0.236)], 'bottle_olive', 'steel', [(0.0134, 0.236), (0.0138, 0.238), (0.0138, 0.25), (0.0115, 0.2535), (0.0062, 0.2555), (0.0042, 0.262), (0, 0.262)], 0.0308, 0.03, 0.142, None
        elif kind == 'red': body, glass, foil, cap, r, z0, z1, wide = [(0, 0.004), (0.031, 0), (0.0355, 0.003), (0.0372, 0.011), (0.0372, 0.184), (0.0366, 0.197), (0.0335, 0.2085), (0.0265, 0.2185), (0.0195, 0.2265), (0.0158, 0.2355), (0.0146, 0.246), (0.0143, 0.262)], 'bottle_green', 'foil_wine', [(0.0148, 0.2445), (0.015, 0.2455), (0.0147, 0.288), (0.0162, 0.29), (0.0162, 0.2985), (0.0145, 0.3012), (0, 0.3018)], 0.0372, 0.052, 0.14, 2.36
        else: body, glass, foil, cap, r, z0, z1, wide = [(0, 0.004), (0.0345, 0), (0.0398, 0.003), (0.0416, 0.012), (0.0416, 0.128), (0.0407, 0.146), (0.0368, 0.17), (0.0298, 0.195), (0.0228, 0.217), (0.0178, 0.236), (0.0153, 0.253), (0.0146, 0.268)], *(('bottle_olive', 'foil_dark', [(0.0171, 0.2425), (0.0162, 0.249), (0.0151, 0.262), (0.0149, 0.284), (0.0164, 0.286), (0.0164, 0.2945), (0.0147, 0.2968), (0, 0.2972)]) if kind == 'white' else ('bottle_green', 'foil_gold', [(0.0312, 0.193), (0.0316, 0.1935), (0.0252, 0.213), (0.0202, 0.231), (0.018, 0.248), (0.0177, 0.266), (0.0192, 0.273), (0.0192, 0.283), (0.0171, 0.287), (0.0188, 0.293), (0.0192, 0.304), (0.0165, 0.3105), (0, 0.3125)])), 0.0416, 0.036, 0.124, 2.11
        sq = (1, 1, 7) if kind == 'oil' else None; p.lathe(glass, body, 0, 0, 0, 36, M, sq); p.lathe(foil, cap, 0, 0, 0, 28, M); u0, v0 = {'red': (0, 0.5), 'white': (0.5, 0.5), 'sparkling': (0, 0), 'oil': (0.5, 0)}[kind]; e = 0.002
        if kind == 'oil': p.tube('steel', [(0, 0, 0.258), (0, -0.002, 0.272), (0, -0.0125, 0.288), (0, -0.0205, 0.294)], [0.0034, 0.003, 0.0027, 0.0025], 8, M); p.quad('labels', (-0.024, -r - 0.0005, z0), (0.048, 0, 0), (0, 0, z1 - z0), M, (u0 + 0.143, v0 + e, u0 + 0.357, v0 + 0.5 - e), False)
        else: t = np.linspace(-wide / 2, wide / 2, 17); c, q = np.sin(t), -np.cos(t); one = np.ones(17); N = np.stack([c, q, 0 * t], 1); u = u0 + e + (0.5 - 2 * e) * np.linspace(0, 1, 17); p.raw('labels', np.concatenate([np.stack([c * (r + 0.0005), q * (r + 0.0005), one * z], 1) for z in (z0, z1)]), np.concatenate([N, N]), np.concatenate([np.stack([u, one * v], 1) for v in (v0 + e, v0 + 0.5 - e)]), grid_faces(16, 1), M)
    def thing(s, name, M, k=1.0): s.lib(name, s.world @ M @ SC(k), s.id)
    def new(s, names):
        """One of these that has not been used in this home yet, if there is one left."""
        n = s.own.choice([q for q in names if q not in s.shown] or list(names)); s.shown.append(n); return n
    def spoon(s, M, k=1.0): s.strip([(y * k, -w * k, w * k, z * k, c * k) for y, w, z, c in ((-0.062, 0.0016, 0.0022, 0.0003), (-0.06, 0.0042, 0.0034, 0.001), (-0.05, 0.005, 0.0038, 0.0012), (-0.015, 0.0028, 0.0052, 0.001), (0.012, 0.0022, 0.0062, 0.0007), (0.022, 0.0036, 0.0058, 0.0002), (0.03, 0.0085, 0.0044, -0.0014), (0.038, 0.0125, 0.003, -0.0028), (0.047, 0.0138, 0.0024, -0.0034), (0.056, 0.0118, 0.0028, -0.0028), (0.063, 0.007, 0.004, -0.0014), (0.0658, 0.002, 0.005, -0.0003))], M, 0.0009)
    def cup(s, M, a=0.6, fill='tea'):
        """A full cup on its saucer, the spoon beside it."""
        q = M @ RZ(a); s.thing('tea_set_01#5', q); s.thing('tea_set_01#4', q @ T(0, 0, 0.005)); s.p.lathe(fill, [(0.0465, 0.0555), (0, 0.0555)], M=q, seg=26); s.spoon(q @ T(0.052, -0.004, 0.0105) @ RZ(-0.25), 0.9)
    def tea(s, M):
        """Tea for two on a wooden tray."""
        p, m, w, d = s.p, s.th['table'], 0.5, 0.34; p.soft(m, 0, 0, 0, w, d, 0.01, 0.003, seg=0.12, M=M); [p.soft(m, x * (w / 2 - 0.006), 0, 0, 0.012, d, 0.034, 0.003, seg=0.2, M=M) for x in (-1, 1)]; [p.soft(m, 0, y * (d / 2 - 0.006), 0, w - 0.024, 0.012, 0.034, 0.003, seg=0.2, M=M) for y in (-1, 1)]
        q = M @ T(0, 0, 0.0102); s.thing('tea_set_01#0', q @ T(-0.14, 0.0, 0) @ RZ(0.45)); s.thing('tea_set_01#2', q @ T(-0.005, 0.092, 0) @ RZ(2.1)); s.cup(q @ T(0.035, -0.075, 0), 2.6); s.cup(q @ T(0.16, 0.06, 0), -0.7)
    def photo(s, M, w=0.2, n=None):
        """A photograph in a frame that stands on a table and looks towards -y."""
        p = s.p; n = n or s.new(PRINTS); r = PRINTS[n]; b, m = 0.013, 0.02; w = w if r >= 1 else w * 0.85; iw = w - 2 * (b + m); h = iw / r + 2 * (b + m); F = M @ RX(-0.2); mat = s.own.choice(('blacksteel', s.th['metal'], s.th['table']))
        for z in (0, h - b): p.soft(mat, 0, 0, z, w, 0.017, b, 0.002, seg=0.5, M=F)
        for x in (-1, 1): p.soft(mat, x * (w - b) / 2, 0, b - 0.001, b, 0.017, h - 2 * b + 0.002, 0.002, seg=0.5, M=F)
        p.quad('paper', (-w / 2 + b, -0.002, b), (w - 2 * b, 0, 0), (0, 0, h - 2 * b), F, lit=False, seg=0.03); p.quad(n, (-iw / 2, -0.0026, b + m), (iw, 0, 0), (0, 0, iw / r), F, (0, 0, 1, 1), lit=False, seg=0.05); p.quad('blacksteel', (w / 2 - 0.004, 0.006, 0.004), (0.008 - w, 0, 0), (0, 0, h - 0.008), F, lit=False)
        p.box('blacksteel', 0, 0, 0, 0.03, 0.003, 0.668 * h, M @ T(0, 0.329 * h, 0) @ RX(0.304), lit=False)
    def photos(s, side, c, n=3, w=0.5, h=0.62, gap=0.14):
        """A row of photographs on a wall: thin frames, wide white mounts."""
        p = s.p; low = s.th['dado'] + 0.1 if 'dado' in s.th else 0; z = max(low, 1.58 - h / 2)
        for i in range(n):
            q = s.new(PRINTS); r = PRINTS[q]; M = s.wall(side, c + (i - (n - 1) / 2) * (w + gap) * (-1 if side in ('left', 'front') else 1)); b, f = 0.016, 0.03; ih = (w - 0.2) / r if r >= 1 else h - 0.2; iw = ih * r; up = z + (h - ih) / 2 + 0.012
            for z_ in (z, z + h - b): p.box('blacksteel', 0, -f / 2, z_, w, f, b, M, 'k', lit=False)
            for x in (-1, 1): p.box('blacksteel', x * (w - b) / 2, -f / 2, z + b, b, f, h - 2 * b, M, 'kbt', lit=False)
            p.quad('paper', (-w / 2 + b, -f + 0.012, z + b), (w - 2 * b, 0, 0), (0, 0, h - 2 * b), M, lit=False, seg=0.04); p.quad(q, (-iw / 2, -f + 0.0114, up), (iw, 0, 0), (0, 0, ih), M, (0, 0, 1, 1), lit=False, seg=0.06)
        L = n * (w + gap); M = s.wall(side, c); [s.light('spot', (i + 0.5) * L / k - L / 2, -1.15, s.H - 0.1, 40, SOFT, 0.05, M, aim=(0, 1.1, 1.58 - s.H + 0.1), angle=0.8) for k in (max(1, round(L / 1.1)),) for i in range(k)]
    def openbook(s, M, k=1.0):
        """A book left open: the pages bend up from the middle."""
        p = s.p; M = M @ SC(k); X = np.array([(0, 0.004), (0.004, 0.0115), (0.013, 0.0165), (0.03, 0.0185), (0.058, 0.017), (0.088, 0.0135), (0.112, 0.0095)]); h, e, m = 0.084, 0.004, len(X); t = np.gradient(X, axis=0); n = np.column_stack([-t[:, 1], t[:, 0]]); n /= np.linalg.norm(n, axis=1)[:, None]; p.box('clay_red', 0, 0, 0, 0.234, 0.178, e, M, lit=False)
        def put(mat, V, N, U, F): V, N = np.array(V, float), np.array(N, float); c = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); p.raw(mat, V, N, U, np.where(((c * N[F[:, 0]]).sum(1) > 0)[:, None], F, F[:, ::-1]), M)
        for sg in (1, -1):
            put('page', [(sg * x, y, z) for x, z in X for y in (-h, h)], [(sg * a, 0, b) for a, b in n for _ in (0, 1)], [(x / 0.112 if sg > 0 else 1 - x / 0.112, v) for x, _ in X for v in (0, 1)], grid_faces(1, m - 1))
            for y in (-1, 1): put('paper', [(sg * x, y * h, z) for z_ in (0, 1) for x, z in ((x, e if z_ == 0 else z) for x, z in X)], [(0, y, 0)] * (2 * m), [(0, 0)] * (2 * m), grid_faces(m - 1, 1))
            put('paper', [(sg * 0.112, y * h, z) for z in (e, 0.0095) for y in (-1, 1)], [(sg, 0, 0)] * 4, [(0, 0)] * 4, grid_faces(1, 1))
    def odd(s, M):
        """Something to look at on a shelf or a sideboard."""
        n, k, a = s.own.choice([q for q in ODD if q[0] not in s.shown] or ODD); s.shown.append(n); s.thing(n, M @ RZ(a), k)
    def nook(s, M):
        """An empty compartment of a bookcase gets one thing, or a few that belong together."""
        o = s.own; k = s.new(('basket', 'elephant', 'books', 'horse')); t = o.uniform(-0.1, 0.1)
        if k == 'basket': s.thing('wicker_basket_02', M @ T(t, 0, 0) @ RZ(o.uniform(-0.15, 0.15)), 0.95)
        elif k == 'elephant': s.photo(M @ T(t - 0.14, 0.02, 0) @ RZ(0.14)); s.thing('carved_wooden_elephant', M @ T(t + 0.13, -0.05, 0) @ RZ(-0.3), 1.25)
        elif k == 'horse': s.thing('horse_head', M @ T(t, 0.02, 0) @ RZ(1.25), 0.72)
        else:
            z = 0
            for i, c in enumerate(o.sample(range(8), 3)): h = o.uniform(0.022, 0.038); s.p.book(t, 0, z, 0.28 - 0.02 * i, 0.2 - 0.012 * i, h, M @ RZ(o.uniform(-0.06, 0.06)), c); z += h
            s.p.pot('stoneware', [(r * 0.9, h * 0.8) for r, h in VASES['ceramic_vase_03']], t, 0, z, M)
    def plate(s, M): s.p.lathe('porcelain', [(0, 0.004), (0.075, 0.004), (0.12, 0.0155), (0.122, 0.0185), (0.117, 0.018), (0.074, 0.0085), (0, 0.0085)], M=M, seg=32)
    def chef(s, M):
        """A kitchen knife; its blade points to +y."""
        s.strip([(-0.012, -0.012, 0.01, 0.0022, 0.0004), (0, -0.034, 0.01, 0.002, 0.0005), (0.09, -0.034, 0.01, 0.0018, 0.0005), (0.145, -0.027, 0.0095, 0.0016, 0.0004), (0.182, -0.013, 0.009, 0.0014, 0.0003), (0.2, 0.004, 0.0085, 0.0012, 0.0002)], M, 0.0012); s.p.soft('blacksteel', -0.004, -0.068, 0, 0.024, 0.118, 0.017, 0.006, seg=0.05, M=M)
    def snack(s, M, L, W):
        """Somebody has just been here. Depending on the home: breakfast at the counter, a cake, or lemons being cut."""
        k = s.ph['floor'] % 3; n = max(1, int((L - 0.5) / 0.62)); x, y = -L / 2 + 0.5 + 0.64 * min(1, n - 1), -W / 2 + 0.26; board = s.lib.top('wooden_cutting_board') or 0.04; Q = lambda x_, y_, a=0.0, z=0.0: M @ T(x_, y_, 0.9202 + z) @ RZ(a)
        if k == 0: s.plate(Q(x, y)); s.thing('croissant', Q(x, y, 0.5, 0.0086), 0.85); s.cup(Q(x + 0.24, y + 0.1), 0.9, 'coffee'); s.knife(Q(x + 0.15, y - 0.01)); s.glass(x - 0.17, y + 0.12, 0.9202, 0.033, 0.1, M, 'juice', 0.7); s.thing('wooden_cutting_board', Q(x + 0.78, y + 0.03, 0.12)); s.thing('croissant', Q(x + 0.7, y + 0.06, 0.9, board), 0.9); s.thing('croissant', Q(x + 0.86, y, -0.3, board), 0.88)
        elif k == 1:
            s.thing('wooden_cutting_board', Q(x + 0.3, y + 0.05, -0.1)); s.thing('carrot_cake', Q(x + 0.26, y + 0.05, 0.4, board), 0.95); s.chef(Q(x + 0.62, y - 0.02, 0.35))
            for i in (0, 1): q = Q(x - 0.16 + 0.03 * i, y + 0.01 + 0.0 * i, 0.3 * i, 0.0178 * i); s.thing('tea_set_01#3', q)
            s.fork(Q(x - 0.13, y + 0.01, 0.6, 0.032), 0.85); s.fork(Q(x - 0.3, y, 0.05), 0.85); s.cup(Q(x + 0.86, y + 0.08), 2.0)
        else:
            s.thing('wooden_cutting_board', Q(x + 0.3, y + 0.03, 0.08)); s.chef(Q(x + 0.4, y - 0.02, 0.5, board)); s.thing('brass_pan_01', Q(x + 0.84, y + 0.1, 2.5)); s.thing('wooden_spoon', Q(x + 0.02, y + 0.02, 0.3))
            for i, (a, b, t) in enumerate(((0.17, 0.05, 0.4), (0.27, 0.09, 2.2), (0.22, -0.03, 4.1))): s.thing('lemon', Q(x + a, y + b, t, board + 0.031) @ RX(pi / 2) @ T(0, 0, -0.048), 0.9)
    def vase(s, name, u, v, z, k=1.0, a=0.4, leaf=None, size=1.0):
        """A vase with cut branches in it."""
        s.ph_(name, u, v, z, a, k); s.p.branches(u, v, z + (VASES[name][-1][1] if name in VASES else s.lib.top(name)) * k, size, s.g.randrange(9999), leaf or s.g.choice(['leaf_sage', 'leaf', 'leaf_olive']))
    def candles(s, u, v, z, tray=True):
        p = s.p
        if tray: p.soft(s.th['metal'], u, v, z, 0.36, 0.2, 0.012, 0.004, seg=0.2); z += 0.012
        for i, (x, y, r, h) in enumerate(((-0.1, 0.01, 0.036, 0.13), (0.0, -0.02, 0.036, 0.085), (0.1, 0.02, 0.036, 0.105))): p.lathe('wax', [(0, 0), (r, 0), (r, h), (r - 0.006, h + 0.001), (0, h - 0.006)], u + x, v + y, z, 18); p.lathe('glow_flame', [(0.0, 0), (0.0045, 0.006), (0.0035, 0.016), (0, 0.028)], u + x, v + y, z + h + 0.002, 8); s.light('point', u + x, v + y, z + h + 0.05, 1.1, FIRE, 0.012)
    def magazine(s, u, v, z, a=0.3, art='art_06'):
        M = T(u, v) @ RZ(a); s.p.box('paper', 0, 0, z, 0.23, 0.3, 0.007, M, 'bt', lit=False); s.p.quad(art, (-0.115, -0.15, z + 0.0072), (0.23, 0, 0), (0, 0.3, 0), M, (0.1, 0.05, 0.75, 0.95), lit=False)
    def drink(s, mat, prof, top, u, v, z, M=None): s.p.lathe(mat, prof, u, v, z, 22, M); s.p.lathe(mat, [(top[0], top[1]), (0, top[1])], u, v, z, 22, M)
    def glass(s, u, v, z, r=0.036, h=0.1, M=None, fill='water', level=0.62):
        """Tumbler with a heavy foot."""
        i = lambda q: r * 0.86 + (r * 0.14) * (q / h) - 0.0024; s.p.lathe('ware', [(0, 0), (r * 0.8, 0), (r * 0.86, 0.003), (r * 0.93, h * 0.5), (r, h - 0.001), (r - 0.0011, h + 0.0006), (r - 0.0023, h - 0.001), (i(h * 0.5), h * 0.5), (i(0.018), 0.018), (r * 0.7, 0.0135), (0, 0.0125)], u, v, z, 24, M); q = 0.014 + (h - 0.014) * level
        if fill: s.drink(fill, [(0, 0.0135), (r * 0.7, 0.0145), (i(0.019) - 0.0005, 0.019), (i(q) - 0.0005, q)], (i(q) - 0.0005, q), u, v, z, M)
    def goblet(s, u, v, z, M=None, fill='drink_red', k=1.0):
        """Wine glass on a thin stem."""
        q = lambda P: [(a * k, b * k) for a, b in P]; s.p.lathe('ware', q([(0, 0), (0.0355, 0), (0.0365, 0.0014), (0.03, 0.0034), (0.01, 0.0075), (0.005, 0.016), (0.0036, 0.045), (0.0038, 0.08), (0.0075, 0.0905), (0.022, 0.1015), (0.0365, 0.124), (0.0428, 0.15), (0.0418, 0.178), (0.0352, 0.2175), (0.0343, 0.218), (0.0338, 0.2165), (0.0402, 0.177), (0.0412, 0.15), (0.035, 0.1255), (0.0208, 0.104), (0, 0.0985)]), u, v, z, 24, M)
        if fill: s.drink(fill, q([(0, 0.0992), (0.0203, 0.1047), (0.0343, 0.1262), (0.0395, 0.1395)]), (0.0395 * k, 0.1395 * k), u, v, z, M)
    def carafe(s, u, v, z, M=None, fill='drink_red'):
        s.p.lathe('ware', [(0, 0), (0.078, 0), (0.096, 0.006), (0.102, 0.022), (0.094, 0.05), (0.06, 0.092), (0.029, 0.128), (0.0205, 0.165), (0.0205, 0.205), (0.0265, 0.245), (0.036, 0.262), (0.035, 0.2632), (0.0335, 0.262), (0.0243, 0.244), (0.018, 0.205), (0.018, 0.165), (0.0265, 0.13), (0.0575, 0.0945), (0.0912, 0.05), (0.099, 0.0225), (0.093, 0.0095), (0, 0.0075)], u, v, z, 32, M); s.drink(fill, [(0, 0.0085), (0.092, 0.0105), (0.0982, 0.0225), (0.0905, 0.05), (0.069, 0.0815)], (0.069, 0.0815), u, v, z, M)
    def jug(s, u, v, z, M=None, fill='water'):
        """A straight glass jug of water with a lemon in it."""
        s.p.lathe('ware', [(0, 0), (0.05, 0), (0.054, 0.004), (0.053, 0.08), (0.046, 0.16), (0.045, 0.2), (0.0495, 0.225), (0.0485, 0.2262), (0.047, 0.2245), (0.0428, 0.2), (0.0438, 0.16), (0.0508, 0.08), (0.0512, 0.011), (0, 0.0095)], u, v, z, 32, M); s.drink(fill, [(0, 0.0105), (0.0502, 0.012), (0.0498, 0.08), (0.0432, 0.155)], (0.0432, 0.155), u, v, z, M)
        W = np.eye(4) if M is None else M; [s.p.lathe('lemon', [(0, 0), (0.021, 0.0012), (0.0225, 0.003), (0.021, 0.0048), (0, 0.006)], M=W @ T(u + x, v + y, z + h) @ RZ(a) @ RX(t), seg=20) for x, y, h, a, t in ((0.012, 0.006, 0.06, 0.4, 1.1), (-0.014, -0.01, 0.096, 2.0, 0.9), (0.006, 0.014, 0.128, 3.6, 0.5))]
    def setting(s, M):
        """One place at the table; the guest sits towards -y."""
        p = s.p; p.lathe('porcelain', [(0, 0.004), (0.085, 0.004), (0.142, 0.017), (0.144, 0.02), (0.138, 0.0195), (0.084, 0.0085), (0, 0.0085)], 0, 0, 0, 32, M); p.lathe('stoneware', [(0, 0.012), (0.06, 0.012), (0.1, 0.026), (0.102, 0.029), (0.096, 0.028), (0.06, 0.0165), (0, 0.0165)], 0, 0, 0, 28, M)
        p.soft('linen', 0, 0.0, 0.0165, 0.07, 0.17, 0.012, 0.004, seg=0.08, M=M @ RZ(s.g.uniform(-0.15, 0.15)))
        s.fork(M @ T(-0.178, 0)); s.fork(M @ T(-0.21, -0.012), 0.88); s.knife(M @ T(0.182, 0))
        s.goblet(0.155, 0.2, 0, M); s.glass(0.24, 0.145, 0, M=M)
    def strip(s, S, M, t=0.0011):
        """A thin, slightly rounded strip of steel along y. S: sections (y, left, right, height of the middle, how much lower the edges are)."""
        y, a, b, z, c = np.asarray(S, float).T; f, d, e = np.array([0, 0, 0.2, 0.5, 0.8, 1, 1]), np.array([1, 1, 0.28, 0, 0.28, 1, 1]), np.array([1, 0, 0, 0, 0, 0, 1]); n = len(y)
        V = np.stack([a[:, None] + (b - a)[:, None] * f, np.repeat(y[:, None], 7, 1), z[:, None] - c[:, None] * d - e * t], 2); tilt = np.minimum(1.2, 5 * c / (b - a))[:, None]
        N = np.stack([tilt * np.array([0, -1, -0.55, 0, 0.55, 1, 0]) + np.array([-3, 0, 0, 0, 0, 0, 3]), np.repeat(-np.gradient(z, y)[:, None], 7, 1), np.ones((n, 7))], 2); s.p.raw('steel', V.reshape(-1, 3), N.reshape(-1, 3), V.reshape(-1, 3)[:, :2] / s.p.k('steel'), grid_faces(6, n - 1), M)
    def fork(s, M, k=1.0):
        """Its handle lies towards the guest."""
        L = lambda R: [(y * k, -w * k, w * k, z, c) for y, w, z, c in R]
        s.strip(L([(-0.0985, 0.003, 0.0016, 0.0004), (-0.0975, 0.0052, 0.0036, 0.0012), (-0.093, 0.0076, 0.0042, 0.0016), (-0.06, 0.0066, 0.0045, 0.0016), (-0.02, 0.0044, 0.0062, 0.0014), (0.015, 0.003, 0.0098, 0.0011), (0.034, 0.0034, 0.0104, 0.001), (0.043, 0.0066, 0.0094, 0.0008), (0.05, 0.0102, 0.0079, 0.0006), (0.057, 0.0114, 0.0064, 0.0005), (0.0615, 0.0116, 0.0057, 0.0004)]), M)
        for i in range(4): x = (i - 1.5) * 0.0063 * k; s.strip([(y * k, x - w * k, x + w * k, z, 0.0003) for y, w, z in ((0.0612, 0.0021, 0.0057), (0.07, 0.0019, 0.0046), (0.082, 0.0016, 0.0046), (0.092, 0.0012, 0.0064), (0.0965, 0.0007, 0.0074))], M)
    def knife(s, M):
        """Its edge is turned to the plate."""
        s.strip([(-0.1085, -0.003, 0.003, 0.0018, 0.0004), (-0.1075, -0.0056, 0.0056, 0.0042, 0.0014), (-0.102, -0.0084, 0.0084, 0.0056, 0.0024), (-0.06, -0.0074, 0.0074, 0.0058, 0.0024), (-0.015, -0.0062, 0.0062, 0.005, 0.002), (-0.008, -0.0056, 0.0058, 0.004, 0.0012), (0.0, -0.0072, 0.0056, 0.003, 0.0005), (0.02, -0.0088, 0.0054, 0.0026, 0.0004), (0.055, -0.0092, 0.0052, 0.0024, 0.0004), (0.08, -0.0078, 0.005, 0.0022, 0.0004), (0.096, -0.0046, 0.0047, 0.002, 0.0003), (0.105, 0.0004, 0.0044, 0.0018, 0.0003), (0.1085, 0.0032, 0.0042, 0.0016, 0.0002)], M, 0.0008)
    def fruit(s, u, v, z, kind='lemon'):
        for i, (x, y, h) in enumerate(((-0.055, 0.02, 0), (0.05, 0.045, 0), (0.02, -0.055, 0), (0.0, 0.01, 0.052))):
            M = T(u + x, v + y, z + h) @ RZ(i * 2.3 + 0.4)
            if kind == 'lemon': s.p.lathe(kind, [(0, -0.0445), (0.0042, -0.043), (0.007, -0.0385), (0.0135, -0.034), (0.0235, -0.0245), (0.0302, -0.0105), (0.0308, 0.004), (0.0268, 0.0185), (0.018, 0.0305), (0.0092, 0.0375), (0.0052, 0.042), (0.0036, 0.0448), (0, 0.0455)], seg=16, M=M @ RX(pi / 2 + 0.12 * (i - 1)))
            else: M = M @ RX(0.16 + 0.13 * i); s.p.lathe(kind, [(0, -0.0275), (0.007, -0.0305), (0.0165, -0.0312), (0.0275, -0.0245), (0.0348, -0.01), (0.0368, 0.006), (0.0342, 0.02), (0.0258, 0.0296), (0.0155, 0.032), (0.0065, 0.0282), (0.002, 0.0235), (0, 0.023)], seg=16, M=M); s.p.tube('twig', [(0, 0, 0.022), (0.001, 0.0008, 0.033), (0.0045, 0.003, 0.0445)], 0.0012, 6, M)
    def sink(s, x, y, w, d, z, M, deep=0.2):
        """A steel sink under a cut in the stone. z: underside of the stone. Gives back the outline of the cut."""
        def outline(w, d, r): return np.array([(cx * (w / 2 - r) + r * math.cos(t), cy * (d / 2 - r) + r * math.sin(t)) for cx, cy, t0 in ((1, 1, 0), (-1, 1, pi / 2), (-1, -1, pi), (1, -1, 1.5 * pi)) for t in np.linspace(t0, t0 + pi / 2, 6)])
        rows = [np.column_stack([outline(w - 2 * i, d - 2 * i, r), np.full(24, z - h)]) for i, r, h in ((-0.003, 0.036, 0), (-0.002, 0.036, 0.05), (0.002, 0.036, deep - 0.05), (0.008, 0.04, deep - 0.022), (0.022, 0.046, deep - 0.007), (0.05, 0.05, deep - 0.001), (0.1, 0.05, deep + 0.001))]
        a = np.arctan2(rows[-1][:, 1] * w / d, rows[-1][:, 0]); rows.append(np.column_stack([0.043 * np.cos(a), 0.043 * np.sin(a), np.full(24, z - deep - 0.003)])); P = np.stack(rows); N = np.cross(np.gradient(P, axis=0), np.roll(P, -1, 1) - np.roll(P, 1, 1)); C = -P * (1, 1, 0) + (0, 0, 0.2); N *= np.sign((N * C).sum(2))[..., None]; P, N = (np.concatenate([q, q[:, :1]], 1) for q in (P, N)); k = s.p.k('steel')
        U = np.stack([np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(P[1], axis=0), axis=1))])[None].repeat(len(P), 0), np.cumsum(np.concatenate([np.zeros((1, 25)), np.linalg.norm(np.diff(P, axis=0), axis=2)]), 0)], 2) / k; F = grid_faces(24, len(P) - 1); Q = P.reshape(-1, 3); n = np.cross(Q[F[:, 1]] - Q[F[:, 0]], Q[F[:, 2]] - Q[F[:, 0]]); F = np.where(((n * N.reshape(-1, 3)[F[:, 0]]).sum(1) > 0)[:, None], F, F[:, ::-1]); G = M @ T(x, y)
        s.p.raw('steel', Q, N.reshape(-1, 3), U.reshape(-1, 2), F, G); s.p.lathe('steel', [(0.047, -0.001), (0.0455, 0.0016), (0.039, 0.002), (0.036, 0.0004), (0.034, -0.004)], 0, 0, z - deep - 0.002, 24, G); s.p.lathe('blacksteel', [(0.0365, 0), (0.016, 0.0006), (0.014, 0.0035), (0, 0.004)], 0, 0, z - deep - 0.004, 20, G)
        return outline(w, d, 0.034) + (x, y)
    def books(s, M, x0, x1, z, depth=0.22):
        """One shelf of books: rows that stand, a few that lean on them, some that lie on their side."""
        x = x0
        while x < x1 - 0.05:  # these numbers no longer place a book, but the rest of the room is laid out with the ones after them
            if s.g.random() < 0.09: x += s.g.uniform(0.05, 0.16); continue
            w = s.g.uniform(0.018, 0.05); s.g.uniform(0.2, 0.29); s.g.uniform(0.15, depth)
            if x + w > x1: break
            s.g.choice('aabbcdddeef'); x += w + 0.0015
        if isinstance(s.p, Nothing): return
        end = min(x1, x + 0.03); X = s.p.base @ M; g = random.Random(f'{s.seed} {X[0, 3]:.2f} {X[1, 3]:.2f} {x0:.2f} {z:.2f}'); all_ = [b for b in BOOKS['spines'] if 'own' not in b]; one = [b for b in all_ if 'set' not in b]; g.shuffle(one); sets = sorted({b['set'] for b in all_ if 'set' in b}); front = -0.03 - depth; x = x0
        put = lambda b, x, lean=0.0, h=None: s.p.tome(b, M @ T(x, front + b['d'] + g.uniform(0, 0.009), z) @ RY(-lean) @ T(b['t'] / 2, 0, 0), h)
        while x < end - 0.02 and one:
            if g.random() < 0.15 and end - x > 0.32:  # a few on their side
                pile = sorted((one.pop() for _ in range(min(len(one), g.choice((2, 3, 3, 4))))), key=lambda b: -b['h']); w, up = pile[0]['h'], z
                for b in pile: s.p.tome(b, M @ T(x + w / 2 + g.uniform(-0.006, 0.006), front + b['d'] + g.uniform(0, 0.012), up + b['t'] / 2) @ RZ(g.uniform(-0.03, 0.03)) @ T(b['h'] / 2, 0, 0) @ RY(-pi / 2), None, True); up += b['t'] + 0.0004
                x += w + g.uniform(0.012, 0.05); continue
            if g.random() < 0.2 and sets: k = sets.pop(g.randrange(len(sets))); row = [b for b in all_ if b.get('set') == k]
            else:
                row = [one.pop() for _ in range(min(len(one), g.randint(4, 12)))]
                if g.random() < 0.3: row.sort(key=lambda b: -b['h'])
            last = None
            for b in row:
                if x + b['t'] > end: x = end; break
                put(b, x); x += b['t'] + 0.0012; last = b
            if last and one and g.random() < 0.5 and end - x > 0.12:  # one that has slipped and leans on the row
                b, a = one.pop(), g.uniform(0.10, 0.22); x += min(last['h'] * math.tan(a), b['h'] * math.sin(a)) + 0.001; put(b, x, a); x += b['t'] * math.cos(a)
            x += g.uniform(0.004, 0.09)
    def fireplace(s, side, c, w=3.0):
        p, st, H = s.p, s.th['stone'], s.H; M = s.wall(side, c); ow, oz, oh, t = min(1.7, w - 0.8), 0.42, 0.42, 0.3; p.foot([(-w / 2, -t), (w / 2, -t), (w / 2, 0), (-w / 2, 0)], 1.2, M, 's')
        L = lambda x0, x1, z0, z1: p.quad(st, (x0, -t, z0), (x1 - x0, 0, 0), (0, 0, z1 - z0), M)
        L(-w / 2, w / 2, 0, oz); L(-w / 2, w / 2, oz + oh, H); L(-w / 2, -ow / 2, oz, oz + oh); L(ow / 2, w / 2, oz, oz + oh)
        p.quad(st, (-w / 2, 0, 0), (0, -t, 0), (0, 0, H), M); p.quad(st, (w / 2, -t, 0), (0, t, 0), (0, 0, H), M)
        b = 'blacksteel'; p.quad(b, (-ow / 2, -t, oz), (ow, 0, 0), (0, t - 0.03, 0), M); p.quad(b, (-ow / 2, -0.03, oz), (ow, 0, 0), (0, 0, oh), M); p.quad(b, (-ow / 2, -0.03, oz + oh), (ow, 0, 0), (0, -t + 0.03, 0), M); p.quad(b, (-ow / 2, -t, oz), (0, t - 0.03, 0), (0, 0, oh), M); p.quad(b, (ow / 2, -0.03, oz), (0, -t + 0.03, 0), (0, 0, oh), M)
        p.soft('blacksteel', 0, -t / 2, oz, ow - 0.1, 0.22, 0.03, 0.004, seg=0.3, M=M); p.stones('lava', 0, -t / 2, oz + 0.03, ow - 0.18, 0.17, 0.021, s.seed, M); p.box('flame', 0, -t / 2, oz + 0.045, ow - 0.2, 0.16, oh * 0.80, M)
        s.light('area', 0, -t * 0.6, oz + 0.16, 42, FIRE, (ow * 0.8, 0.2), M, aim=(0, -1, 0.05)); p.soft(st, 0, -t - 0.2, 0, w, 0.42, 0.2, 0.006, seg=0.2, M=M)
        s.stack(*(M @ (w / 2 - 0.4, -t - 0.2, 0, 1))[:2], 0.2, 3)
    def shelves(s, side, a, b, z1=None, depth=0.34):
        """Full-height bookcase with lit shelves between a and b on a wall, or up to the column that stands there."""
        c = s.beside(side, a, b)
        if c == (a, b): return s.bookcase(side, a, b, z1, depth)
        kept = s.p, s.lights, s.lib; s.p, s.lights, s.lib = Nothing(), [], Nothing(); s.bookcase(side, a, b, z1, depth); s.p, s.lights, s.lib = kept; g = s.g  # draws the same random numbers as the full one, so the rest of the room does not change
        s.g = random.Random(s.seed * 31 + 7); s.bookcase(side, *c, z1, depth); s.g = g
    def bookcase(s, side, a, b, z1, depth):
        p, m = s.p, s.th['panel']; c, w = (a + b) / 2, b - a; M = s.wall(side, c); z1 = z1 or min(s.H - 0.35, 3.3); n = max(1, round(w / 0.95)); bw = w / n
        p.quad(m, (-w / 2, -0.03 if 'dado' in s.th else -0.01, 0), (w, 0, 0), (0, 0, z1), M); p.box(m, 0, -depth / 2, 0, w, depth, 0.1, M, 'bk'); p.foot([(-w / 2, -depth), (w / 2, -depth), (w / 2, 0), (-w / 2, 0)], 1.2, M, 's')
        for i in range(n + 1): p.box(m, max(-w / 2 + 0.015, min(w / 2 - 0.015, -w / 2 + i * bw)), -depth / 2, 0.1, 0.03, depth, z1 - 0.1, M, 'bk')
        rows = int((z1 - 0.12) / 0.385); sh = (z1 - 0.13) / rows
        for r in range(rows + 1):
            z = 0.1 + r * sh; p.box(m, 0, -depth / 2, z, w - 0.03, depth, 0.028, M, 'klr')
            if r == rows: break
            for i in range(n):
                x0 = -w / 2 + i * bw + 0.03; x1 = x0 + bw - 0.06; q = s.g.random()
                if q < 0.72:
                    e = x0 + (x1 - x0) * s.g.uniform(0.55, 1); s.books(M, x0, e, z + 0.028, depth - 0.08)
                    if x1 - e > 0.25 and s.own.random() < 0.7: s.photo(M @ T((e + x1) / 2 + 0.01, -depth / 2 + 0.03, z + 0.028) @ RZ(s.own.uniform(-0.2, 0.2)), 0.19) if s.own.random() < 0.55 else s.odd(M @ T((e + x1) / 2 + 0.01, -depth / 2 - 0.01, z + 0.028))
                elif q < 0.9: s.ph_(s.g.choice(['ceramic_vase_02', 'ceramic_vase_04', 'brass_vase_03', 'horse_statue_01', 'wooden_bowl_02', 'marble_bust_01']), *(M @ ((x0 + x1) / 2, -depth / 2, 0, 1))[:2], z + 0.028, s.g.random(), 0.72)
                else: s.nook(M @ T((x0 + x1) / 2, -depth / 2, z + 0.028))
        for i in range(n):
            s.p.quad('glow_cove', (-w / 2 + i * bw + 0.05, -depth + 0.02, z1 - 0.012), (bw - 0.1, 0, 0), (0, -0.012, 0), M); s.light('spot', -w / 2 + (i + 0.5) * bw, -depth - 0.55, s.H - 0.1, 30, SOFT, 0.05, M, aim=(0, 0.45, -1.4), angle=1.0)
    def desk(s, u, v, a=0):
        p, m = s.p, s.th['table']; M = T(u, v) @ RZ(a); p.soft(m, 0, 0, 0.71, 2.0, 0.9, 0.045, 0.008, seg=0.12, M=M)
        for x in (-0.88, 0.88): p.soft(s.th['metal'], x, 0, 0, 0.05, 0.72, 0.71, 0.006, seg=0.2, M=M)
        p.soft('steel', 0, 0.02, 0.755, 0.36, 0.25, 0.014, 0.004, seg=0.2, M=M); L = M @ T(0, -0.11, 0.768) @ RX(0.28); p.soft('steel', 0, 0, 0, 0.36, 0.008, 0.235, 0.003, seg=0.3, M=L); p.quad('screen', (0.176, 0.0052, 0.004), (-0.352, 0, 0), (0, 0, 0.227), L, lit=False)
        for r in range(5):  # the keys
            for c in range(13): p.quad('blacksteel', (-0.143 + c * 0.0222, -0.088 + r * 0.0205, 0.7702), (0.0196, 0, 0), (0, 0.0178, 0), M, lit=False)
        q = (M @ (0.72, -0.1, 0, 1))[:2]; s.lamp(*q, 0.755, 0.95); s.stack(*(M @ (-0.62, -0.05, 0, 1))[:2], 0.755, 3); s.papers(M @ T(0, 0, 0.7552)); s.ph_('mid_century_lounge_chair', *(M @ (0.05, 0.95, 0, 1))[:2], 0, a + 0.12, 0.92)
    def papers(s, M):
        """A notepad with a pen on it, a beaker full of pens and a cup, on a desk whose owner sits at +y."""
        s.thing(f'office_notepads#{5 if s.ph["floor"] % 2 else 1}', M @ T(-0.36, 0.18, 0) @ RZ(0.12)); s.thing('stationery_supplies##0', M @ T(-0.35, 0.17, 0.0104) @ RZ(0.95)); s.thing('round_spectacles', M @ T(0.36, -0.2, 0) @ RZ(2.7), 0.95); s.cup(M @ T(0.4, 0.13, 0), 1.2)
        b = M @ T(-0.36, -0.29, 0); s.thing('stationery_supplies##7', b)
        for i, (a, t, L) in enumerate(((0.4, 0.24, 0.17), (2.5, 0.2, 0.194), (4.4, 0.27, 0.141), (5.6, 0.16, 0.12))): s.thing(f'stationery_supplies##{(2, 3, 4, 1)[i]}', b @ RZ(a) @ T(-0.018, 0, 0.007) @ RY(t) @ RY(-pi / 2) @ T(L / 2, 0, 0))
    def sideboard(s, side, c, w=2.2, art=True):
        p, M = s.p, s.wall(side, c); m = s.th['panel']; p.soft(m, 0, -0.24, 0.16, w, 0.46, 0.58, 0.008, seg=0.2, M=M); n = round(w / 0.55)
        for i in range(1, n): p.quad('blacksteel', (-w / 2 + i * w / n - 0.002, -0.4712, 0.18), (0.004, 0, 0), (0, 0, 0.54), M, lit=False)
        for x in (-w / 2 + 0.2, w / 2 - 0.2): p.soft(s.th['metal'], x, -0.24, 0, 0.03, 0.36, 0.16, 0.004, seg=0.4, M=M)
        x, y = (M @ (w * 0.32, -0.25, 0, 1))[:2]; s.lamp(x, y, 0.74, 1.1); s.vase(s.g.choice(['ceramic_vase_01', 'ceramic_vase_02', 'ceramic_vase_04']), *(M @ (-w * 0.3, -0.25, 0, 1))[:2], 0.74, 0.95, size=1.25); s.ph_('wooden_bowl_01', *(M @ (-w * 0.13, -0.27, 0, 1))[:2], 0.74, 0.5, 0.8); s.stack(*(M @ (0.02, -0.25, 0, 1))[:2], 0.74, 2)
        if w > 1.85: s.odd(M @ T(0.02 + w * 0.16, -0.26, 0.74)); s.photo(M @ T(-w / 2 + 0.17, -0.2, 0.74) @ RZ(0.22), 0.21)
        if art: s.art(side, c, min(1.9, w * 0.85), 1.35)
    def bed(s, side, c, w=2.0):
        p, th = s.p, s.th; M = s.wall(side, c, 0.1); L = 2.15; hw = w + 1.5; n = 7
        for i in range(n): p.piece(f'panel{(i + s.seed) % 2}', M @ T(-hw / 2 + (i + 0.5) * hw / n, -0.004, 0.12) @ SC((-1 if (i + s.seed // 2) % 2 else 1) * hw / n / 0.562, 1.05, 1), main=th['head'])
        B = M @ T(0, -0.12 - L / 2, 0); p.soft(th['head'], 0, 0, 0.09, w + 0.12, L + 0.06, 0.25, 0.04, seg=0.25, M=B); p.soft('bedlinen', 0, 0, 0.3, w, L, 0.27, 0.07, 0.01, 0.2, B)
        big = w > 2; nm = ('bedA', 'bedB')[s.seed % 2] if big else ('bedC', 'bedD')[s.seed % 2]; p.piece(nm, B @ T(0, 0, 0.57) @ SC(-1 if s.seed // 2 % 2 else 1, 1, 1), dict(white='bedlinen', bed=th['bed'], chair=th['chair2']), foot=(w + 0.1, L - 0.6, 0.6))
        for x in (-1, 1):
            q = M @ T(x * (w / 2 + 0.45), -0.32, 0); p.soft(th['table'], 0, 0, 0.18, 0.55, 0.42, 0.34, 0.008, seg=0.15, M=q); p.soft(th['metal'], 0, 0, 0, 0.42, 0.3, 0.18, 0.006, seg=0.3, M=q); X = q @ (0.06, 0.04, 0, 1); s.lamp(X[0], X[1], 0.52, 0.95)
            if x > 0: Y = q @ (-0.14, -0.08, 0, 1); up = s.stack(Y[0], Y[1], 0.52, 2); s.thing('round_spectacles', q @ T(-0.14, -0.075, up) @ RZ(0.35), 0.88); s.cup(q @ T(0.175, -0.11, 0.52), 1.9)
            else: s.openbook(q @ T(-0.135, -0.095, 0.52) @ RZ(0.16), 0.88); s.glass(0.18, -0.12, 0.52, 0.033, 0.1, q)
        b = M @ T(0, -L - 0.62, 0); p.piece('bench', b @ T(0, 0, 0.3), main=th['chair'], foot=(1.5, 0.46, 0.43)); p.soft(th['metal'], 0, 0, 0.285, 1.4, 0.38, 0.016, 0.004, seg=0.4, M=b)
        for x in (-0.62, 0.62): p.soft(th['metal'], x, 0, 0, 0.03, 0.36, 0.3, 0.004, seg=0.4, M=b)
        r = M @ T(0, -1.75, 0) ; q = r @ (0, 0, 0, 1); s.rug(q[0], q[1], (3.9 if side in ('back', 'front') else 2.9), (2.9 if side in ('back', 'front') else 3.9))
        return L
    def drapes(s, side, m=None, width=0.75):
        q = s.sides[side]
        if q['kind'] != 'glass': return
        L = (-s.w / 2, s.w / 2) if side in ('front', 'back') else (0, s.d); h = s.H - 0.22
        for c, o in ((L[0] + width / 2 + 0.12, 1), (L[1] - width / 2 - 0.12, -1)): s.p.piece(f'curtain{(s.seed + (o > 0)) % 2}', s.wall(side, c, 0.24) @ SC(o * width / 0.88, -1, h / 3), main=m or ('' if s.th['drape'] == 'curtain' else 'curtain_') + s.th['drape'])
    # ---- rooms
    def great(s):
        w, d, th = s.w, s.d, s.th; f = s.best(('back', 'left', 'right'), 3.3); fs, fc = (f[0], (f[1] + f[2]) / 2) if f else (None, 0)
        op = s.sides['left']['kind'] == 'open', s.sides['right']['kind'] == 'open'; u = -0.9 if op[1] else 0.9 if op[0] else 0.0; u *= max(0, (w - 9) / 4); v = min(d * 0.47, 3.9)
        if fs: s.fireplace(fs, fc, min(3.4, f[2] - f[1] - 0.1))
        sg = 1 if op[0] else -1; s.carpet(max(0.4 - w / 2, u - (2.28 if sg < 0 else 2.9)), max(0.5, v - 2.5), min(w / 2 - 0.4, u + (2.9 if sg < 0 else 2.28)), v + 1.36) # it ends under the front of both sofas
        s.sofa(T(u, v + 1.75), 3.7, 1.02, pil=('chair', 'chair2', 'drape', 'chair2'), blanket=True)
        s.sofa(T(u + sg * 2.65, v - 0.1) @ RZ(sg * -pi / 2), 2.5, 0.98, pil=('chair2',));
        for i, a in enumerate((0.35, -0.12)): s.tub(T(u - sg * (0.35 + 1.05 * i) + (-0.2 * sg), v - 1.85) @ RZ(pi + a * sg), th['chair'])
        s.p.soft(th['stone'], u - 0.1, v, 0.26, 1.5, 0.95, 0.07, 0.012, seg=0.12); s.p.soft(th['stone'], u - 0.1, v, 0, 0.9, 0.5, 0.26, 0.01, seg=0.2); s.p.lathe(th['table'], [(0, 0), (0.33, 0), (0.33, 0.4), (0.31, 0.42), (0, 0.42)], u + 0.95, v + 0.25, seg=30)
        s.stack(u - 0.45, v + 0.12, 0.33, 3); s.vase('ceramic_vase_02', u + 0.12, v + 0.16, 0.33, 0.95, 0.4, size=1.15); s.candles(u + 0.14, v - 0.24, 0.33); s.magazine(u - 0.48, v - 0.24, 0.33, 0.35, s.th['art'][1]); s.ph_('wooden_bowl_01', u + 0.95, v + 0.25, 0.42, 1); s.thing('round_spectacles', T(u - 0.47, v - 0.27, 0.3374) @ RZ(0.75), 0.92)
        if s.ph['floor'] % 2: s.tea(T(u + 0.46, v + 0.13, 0.33) @ RZ(pi / 2))
        else: s.glass(u + 0.46, v + 0.1, 0.33, 0.042, 0.088, fill='drink_whisky', level=0.34); s.glass(u + 0.4, v - 0.03, 0.33, 0.042, 0.088, fill='drink_whisky', level=0.3)
        s.rings(u, v, s.H - 1.45 if s.H < 5 else s.H - 2.1, 1.0 if s.H < 5 else 1.3)
        s.p.soft(th['table'], u - sg * 2.2, v + 1.7, 0, 0.5, 0.5, 0.5, 0.01, seg=0.15); s.lamp(u - sg * 2.2, v + 1.7, 0.5, 1.15)
        # second place to sit: a game table by the far window
        if w > 11.4:
            q = u - sg * min(w / 2 - 1.9 + sg * u * 0, 5.3); q = max(-w / 2 + 1.7, min(w / 2 - 1.7, q)); s.p.lathe(th['table'], [(0, 0), (0.28, 0), (0.05, 0.05), (0.05, 0.66), (0.5, 0.7), (0.52, 0.73), (0, 0.73)], q, 2.2, seg=34); s.ph_('chess_set', q, 2.2, 0.73, 0.3, 1.05)
            s.ph_('modern_arm_chair_01', q - 0.05, 3.15, 0, 0.1); s.ph_('modern_arm_chair_01', q + 0.05, 1.25, 0, pi + 0.15); s.flamp(q + (0.95 if q < 0 else -0.95), 3.2)
        if fs != 'back' and s.free('back'):
            a, b = max(s.free('back'), key=lambda t: t[1] - t[0]);
            if b - a > 2.2: s.sideboard('back', (a + b) / 2, min(2.6, b - a - 0.3))
        else:
            for a, b in s.free('back'):
                if b - a > 1.7 and not (a - 0.2 < fc - 1.6 and b + 0.2 > fc + 1.6): s.art('back', (a + b) / 2, min(2.2, b - a - 0.4))
        for k in ('left', 'right'):
            for a, b in s.free(k):
                if k != fs and b - a > 2.4: s.art(k, (a + b) / 2, min(2.6, b - a - 0.8))
        for q, k in ((-w / 2 + 0.75, 'left'), (w / 2 - 0.75, 'right')):
            if s.sides[k]['kind'] != 'open': s.plant(q, d - 0.8 if s.sides[k]['kind'] == 'glass' else 1.4, 1.25)
        s.drapes('front')
        for k in ('left', 'right'): s.drapes(k)
    def table(s, u, v, L, n, along='u'):
        th = s.th; M = T(u, v) @ RZ(0 if along == 'u' else pi / 2); s.p.soft(th['table'], 0, 0, 0.7, L, 1.1, 0.05, 0.012, seg=0.12, M=M)
        for x in (-L * 0.3, L * 0.3): s.p.soft(th['metal'], x, 0, 0, 0.09, 0.7, 0.7, 0.01, seg=0.2, M=M)
        for i in range(n):
            x = (i + 0.5) * (L - 0.3) / n - (L - 0.3) / 2; s.dchair(M @ T(x, 0.72)); s.dchair(M @ T(x, -0.72) @ RZ(pi))
        for x in (-1, 1): s.dchair(M @ T(x * (L / 2 + 0.28), 0) @ RZ(-x * pi / 2))
        for i in range(n):  # laid for dinner
            x = (i + 0.5) * (L - 0.3) / n - (L - 0.3) / 2; s.setting(M @ T(x, -0.36, 0.75)); s.setting(M @ T(x, 0.36, 0.75) @ RZ(pi))
        q = M @ (0, 0, 0, 1); s.vase('ceramic_vase_01', q[0], q[1], 0.75, 0.8, 0.5, size=0.8); s.carafe(L * 0.115, 0.03, 0.75, M); s.carafe(-L * 0.115, -0.03, 0.75, M, 'water')
        for x in (-0.5, 0.5):
            q = M @ (x * L * 0.45, 0, 0, 1); s.p.lathe(th['metal'], [(0, 0), (0.042, 0), (0.042, 0.006), (0.008, 0.012), (0.007, 0.16), (0.014, 0.17), (0.014, 0.185), (0, 0.185)], q[0], q[1], 0.75, 18); s.p.lathe('wax', [(0.0105, 0), (0.0105, 0.009), (0.0104, 0.022), (0.0101, 0.05), (0.0097, 0.1), (0.0092, 0.16), (0.009, 0.188), (0.0075, 0.191), (0, 0.192)], q[0], q[1], 0.93, 12); s.p.lathe('glow_flame', [(0, 0), (0.0045, 0.006), (0.0035, 0.016), (0, 0.028)], q[0], q[1], 1.125, 8); s.light('point', q[0], q[1], 1.2, 1.4, FIRE, 0.012)
        s.bar(u, v, 1.75 if s.H < 4.4 else 1.85, L * 0.72, along)
    def dining(s):
        w, d = s.w, s.d; L = min(3.4, d - 3.4); s.rug(0, d * 0.47, min(3.6, w - 2.2), L + 1.6, s.th.get('rug2', 'rug_02' if s.th['rug'] != 'rug_02' else 'rug_01')); s.table(0, d * 0.47, L, 4, 'v'); b = s.best(('back',), 1.9)
        if b: s.sideboard('back', (b[1] + b[2]) / 2, min(2.6, b[2] - b[1] - 0.2))
        for k in ('left', 'right'):
            for a, c in s.free(k):
                if c - a > 2: s.art(k, (a + c) / 2, 1.8)
        s.drapes('front', width=0.6)
    def run(s, side, a, b, sink=False):
        """Kitchen wall: tall units at the ends, a stone niche with counter between."""
        p, th = s.p, s.th; w = b - a; M = s.wall(side, (a + b) / 2); top = min(s.H - 0.5, 2.75); n = max(3, round(w / 0.62)); cw = w / n; tall = 2 if n >= 7 else 1; D = 0.64; g = 0.003; p.foot([(-w / 2, -D), (w / 2, -D), (w / 2, 0), (-w / 2, 0)], 0.9, M); [p.foot([(sg * w / 2, -D), (sg * (w / 2 - tall * cw), -D), (sg * (w / 2 - tall * cw), 0), (sg * w / 2, 0)], 1.2, M, 's') for sg in (-1, 1)]
        def front(x, z, W, h, m, y=-D): p.quad('blacksteel', (x, y + 0.012, z), (W, 0, 0), (0, 0, h), M, lit=False); p.quad(m, (x + g, y, z + g), (W - 2 * g, 0, 0), (0, 0, h - 2 * g), M)
        for i in range(n):
            x = -w / 2 + i * cw
            if i < tall or i >= n - tall:
                if i == tall - 1: front(x, 0.1, cw, 0.55, th['tall']); front(x, 1.85, cw, top - 1.85, th['tall']); p.soft('screen', x + cw / 2, -D + 0.01, 0.66, cw - 0.02, 0.03, 0.57, 0.004, seg=0.3, M=M); p.soft('screen', x + cw / 2, -D + 0.01, 1.25, cw - 0.02, 0.03, 0.57, 0.004, seg=0.3, M=M); p.tube('steel', [(x + 0.08, -D - 0.045, 1.14), (x + cw - 0.08, -D - 0.045, 1.14)], 0.008, 6, M); p.tube('steel', [(x + 0.08, -D - 0.045, 1.73), (x + cw - 0.08, -D - 0.045, 1.73)], 0.008, 6, M)
                else: front(x, 0.1, cw, top - 0.1, th['tall']); p.tube(th['metal'], [(x + (cw - 0.05 if i % 2 == 0 else 0.05), -D - 0.03, 0.85), (x + (cw - 0.05 if i % 2 == 0 else 0.05), -D - 0.03, 1.75)], 0.008, 6, M)
            else:
                front(x, 0.1, cw, 0.36, th['front']); front(x, 0.46, cw, 0.4, th['front']); front(x, 1.75, cw, top - 1.75, th['front'], -0.38)
        x0, x1 = -w / 2 + tall * cw, w / 2 - tall * cw; W = x1 - x0; c = th['counter']; p.quad('blacksteel', (-w / 2, -D + 0.06, 0), (w, 0, 0), (0, 0, 0.1), M)
        p.box(c, (x0 + x1) / 2, -D / 2 - 0.01, 0.86, W, D + 0.02, 0.05, M, 'bk'); p.quad(c, (x0, -0.012, 0.91), (W, 0, 0), (0, 0, 0.84), M); p.quad(th['front'], (x0, -0.02, 1.75), (W, 0, 0), (0, -0.36, 0), M)
        for x, sg in ((x0, 1), (x1, -1)): p.quad(th['tall'], (x, -D if sg > 0 else 0, 0.9), (0, D * sg, 0), (0, 0, top - 0.9), M)
        for x, sg in ((-w / 2, -1), (w / 2, 1)): p.quad(th['tall'], (x, 0 if sg < 0 else -D, 0), (0, D * sg, 0), (0, 0, top), M)
        [p.quad(th['tall'], (a_, -d_, top), (l_, 0, 0), (0, d_, 0), M) for a_, l_, d_ in ((-w / 2, x0 + w / 2, D), (x0, W, 0.38), (x1, w / 2 - x1, D))]; p.quad('glow_cove', (x0 + 0.03, -0.34, 1.747), (W - 0.06, 0, 0), (0, -0.015, 0), M); p.box(th['front'], (x0 + x1) / 2, -0.372, 1.734, W, 0.016, 0.016, M=M, skip='t', lit=False, seg=0.3)
        for i in range(max(2, round(W / 0.6))): q = max(2, round(W / 0.6)); s.light('spot', x0 + (i + 0.5) * W / q, -0.26, 1.73, 9, SOFT, 0.05, M, aim=(0, 0.1, -1), angle=2.0)
        p.soft('screen', (x0 + x1) / 2, -0.34, 0.91, min(0.86, W - 0.3), 0.5, 0.006, 0.002, seg=0.4, M=M); [p.lathe('white', [(r_ + 0.0009, 0), (r_ - 0.0009, 0)], (x0 + x1) / 2 + x_, y_, 0.9172, 40, M) for x_, y_, r_ in ((-0.21, -0.23, 0.075), (-0.21, -0.44, 0.095), (0.2, -0.24, 0.095), (0.2, -0.46, 0.075))]; X = M @ (x0 + 0.3, -0.24, 0, 1); s.ph_('ceramic_vase_04', X[0], X[1], 0.91, 1, 0.9); K = M @ T(x0 + 0.72, -0.12, 0.91); p.soft('w_walnut', 0, 0, 0, 0.3, 0.02, 0.42, 0.008, seg=0.12, M=K @ RX(-0.13)); p.soft('w_oak', 0.12, -0.035, 0, 0.22, 0.018, 0.31, 0.008, seg=0.12, M=K @ RX(-0.15)); K = M @ T((x0 + x1) / 2 + 0.2, -0.24, 0.9174) @ RZ(-0.5)
        p.lathe('steel', [(0, 0), (0.086, 0), (0.0925, 0.004), (0.0965, 0.016), (0.098, 0.034), (0.0965, 0.055), (0.092, 0.075), (0.084, 0.094), (0.072, 0.111), (0.056, 0.125), (0.05, 0.1285), (0.05, 0.1285), (0.05, 0.1325), (0.046, 0.136), (0.03, 0.1425), (0.012, 0.146), (0, 0.1465)], M=K, seg=40); p.lathe('blacksteel', [(0.007, 0.145), (0.0065, 0.151), (0.011, 0.156), (0.0135, 0.163), (0.0115, 0.1695), (0.006, 0.173), (0, 0.174)], M=K, seg=20); C = flow([(-0.078, 0, 0.1), (-0.085, 0, 0.15), (-0.062, 0, 0.212), (0, 0, 0.238), (0.062, 0, 0.212), (0.085, 0, 0.15), (0.078, 0, 0.1)], 4); p.tube('blacksteel', C, [0.0055 + 0.0035 * math.exp(-(q[0] / 0.05) ** 4) for q in C], 10, K); C = flow([(0.08, 0, 0.05), (0.112, 0, 0.066), (0.134, 0, 0.1), (0.153, 0, 0.128)], 4); p.tube('steel', C, np.linspace(0.021, 0.0105, len(C)), 14, K)  # the kettle, on its ring
        s.thing('brass_pot_01', M @ T((x0 + x1) / 2 - 0.21, -0.4, 0.9175) @ RZ(0.4), 0.7)
        o = random.Random(s.seed * 13 + 7); wines = o.sample(['red', 'white', 'sparkling'], 3); [s.bottle(k_, M @ T(x1 - x_, y_, 0.91) @ RZ(o.uniform(-0.5, 0.5))) for k_, x_, y_ in zip(wines, (0.145, 0.262, 0.215), (-0.125, -0.105, -0.232))]; s.bottle('oil', M @ T(x1 - 0.47, -0.17, 0.91) @ RZ(o.uniform(-0.3, 0.3)))
    def island(s, u, v, L=3.2, along='u', stools=1):
        p, th = s.p, s.th; M = T(u, v) @ RZ(0 if along == 'u' else pi / 2); W, R = 1.15, 0.5; pts = [(-L / 2, -W / 2), (L / 2 - R, -W / 2)] + [(L / 2 - R + R * math.sin(t) * 1.0, -W / 2 + R - R * math.cos(t)) for t in np.linspace(0.15, pi / 2, 9)] + [(L / 2 - R + R * math.cos(t), W / 2 - R + R * math.sin(t)) for t in np.linspace(0, pi / 2, 10)] + [(-L / 2, W / 2)]
        cut = s.sink(-L * 0.2, 0.2, 0.64, 0.38, 0.86, M); p.poly(th['counter'], pts, 0.86, 0.06, M, hole=cut); inner = [(x * 0.94, y * 0.72 + 0.1) for x, y in pts]; p.poly(th['front'], inner, 0.08, 0.78, M, hole=cut, walls=False); p.poly('blacksteel', [(x * 0.95, y * 0.92 + 0.0) for x, y in inner], 0, 0.08, M); p.soft(th['counter'], -L / 2 + 0.03, 0, 0, 0.06, W, 0.858, 0.003, seg=0.2, M=M)
        t = np.linspace(0, pi, 12); p.tube(th['metal'], [(-L * 0.2, 0.46, 0.92), (-L * 0.2, 0.46, 1.22)] + [(-L * 0.2, 0.36 + 0.1 * math.cos(q), 1.22 + 0.1 * math.sin(q)) for q in t] + [(-L * 0.2, 0.26, 1.14)], 0.012, 10, M); p.cyl(th['metal'], -L * 0.2, 0.46, 0.92, 0.022, 0.05, 14, M)
        n = int((L - 0.5) / 0.62)
        for i in range(n): s.stool(M @ T(-L / 2 + 0.5 + i * 0.64, -W / 2 - 0.28) @ RZ(pi + s.g.uniform(-0.12, 0.12)))
        q = M @ (L * 0.2, 0.05, 0, 1); s.ph_('wooden_bowl_01', q[0], q[1], 0.92, 0.7, 1.2); s.fruit(q[0], q[1], 0.975, s.g.choice(['lemon', 'apple'])); q = M @ (L * 0.36, 0.12, 0, 1); s.vase('ceramic_vase_01', q[0], q[1], 0.92, 1.0, 0.7, size=1.2); A = M @ T(L * 0.02, 0.28, 0.921) @ RZ(0.2); p.soft('w_oak', 0, 0, 0, 0.42, 0.27, 0.024, 0.006, seg=0.1, M=A); s.goblet(-0.13, -0.24, 0, A); s.goblet(0.0, -0.285, 0, A); s.glass(0.33, 0.06, 0, M=A); s.snack(M, L, W)
        for i in range(3): X = M @ ((i - 1) * L * 0.29, 0, 0, 1); s.globe(X[0], X[1], 1.95, 0.15, power=24)
    def kitchen(s):
        w, d = s.w, s.d; b = s.best(('back', 'left', 'right'), 2.4); s.run(b[0], b[1], b[2])
        if b[0] == 'back': s.island(max(-w / 2 + 2.3, min(w / 2 - 2.3, (b[1] + b[2]) / 2)), d - 2.75, min(3.4, w - 2.6))
        else: s.island(0.3 if b[0] == 'left' else -0.3, d * 0.52, min(3.4, d - 2.8), 'v')
        if d > 7 and b[0] == 'back': s.rug(0, 1.6, 3.0, 2.2); s.flamp(1.55, 1.1, 1.55); s.tub(T(-0.7, 1.5) @ RZ(pi + 0.3), s.th['chair']); s.tub(T(0.75, 1.5) @ RZ(pi - 0.3), s.th['chair']); s.p.lathe(s.th['stone'], [(0, 0), (0.2, 0), (0.2, 0.44), (0.27, 0.46), (0, 0.46)], 0.02, 1.95, seg=26)
        for k in ('left', 'right', 'back'):
            for a, c in s.free(k):
                if k != b[0] and c - a > 2.2: s.sideboard(k, (a + c) / 2, min(2.4, c - a - 0.4))
        s.plant(w / 2 - 0.7 if s.sides['right']['kind'] == 'glass' else -w / 2 + 0.7, 0.9, 1.1)
    def eatin(s):
        w, d = s.w, s.d; b = s.best(('back', 'left', 'right'), 2.6); s.run(b[0], b[1], b[2]); wide = w > 8.6
        if b[0] == 'back': s.island(max(-w / 2 + 2.4, min(w / 2 - 2.4, (b[1] + b[2]) / 2)), d - 2.65, min(3.4, w - 2.2))
        else: s.island((-w / 2 + 2.6) if b[0] == 'left' else (w / 2 - 2.6), d * 0.55, min(3.4, d - 2.8), 'v')
        if b[0] == 'back': s.table(0, 2.05, min(3.4 if wide else 2.4, w - 2.6), 4 if wide else 3, 'u')
        else: s.table((w * 0.2) if b[0] == 'left' else (-w * 0.2), d * 0.48, 2.8, 3, 'v')
        for k in ('left', 'right', 'back'):
            for a, c in s.free(k):
                if k != b[0] and c - a > 2.4: s.art(k, (a + c) / 2, min(2, c - a - 0.6))
        s.drapes('front', width=0.6)
    def floor_sign(s, M, x, z):
        """The number of the floor in the head of the lift frame, in thin bars of light."""
        p = s.p; p.quad('screen', (x - 0.075, -0.1112, z - 0.034), (0.15, 0, 0), (0, 0, 0.068), M, lit=False); w, h, t = 0.021, 0.02, 0.0036; bars = {'0': 'abcdef', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg'}
        for i, c in enumerate(str(s.ph['floor'])):
            o = x + (i - 0.5) * 0.038
            for b in bars.get(c, ''): cx, cz, up = dict(a=(0, h, 0), g=(0, 0, 0), d=(0, -h, 0), f=(-w / 2, h / 2, 1), b=(w / 2, h / 2, 1), e=(-w / 2, -h / 2, 1), c=(w / 2, -h / 2, 1))[b]; q, v = (t, h - t * 0.6) if up else (w - t * 0.6, t); p.quad('glow_cove', (o + cx - q / 2, -0.1118, z + cz - v / 2), (q, 0, 0), (0, 0, v), M)
    def foyer(s):
        w, d, th, p = s.w, s.d, s.th, s.p; core = [k for k in s.sides if s.sides[k].get('core')]; k = core[0] if core else 'back'; L = w if k in ('back', 'front') else d; c0 = 0 if k in ('back', 'front') else d / 2; M = s.wall(k, c0)
        s.slats(M, -L / 2 + 0.08, L / 2 - 0.08, s.H - 0.02)
        for x in (-1.0, 1.0) if L > 4.6 else (0,):
            dark, leaf = 'blacksteel', 'lift_steel' if th['metal'] == 'steel' else 'lift_brass'; bare = dict(M=M, lit=False)  # a dark frame that stands out from the wall, the doors set back in it
            for h in (-1, 1): p.box(dark, x + h * 0.62, -0.055, 0, 0.12, 0.11, 2.52, skip='kb', seg=0.6, **bare); p.quad(leaf, (x + (0.002 if h > 0 else -0.56), -0.046, 0.012), (0.558, 0, 0), (0, 0, 2.388), seg=0.28, **bare)
            p.box(dark, x, -0.055, 2.4, 1.12, 0.11, 0.12, skip='klr', seg=0.6, **bare); p.quad(dark, (x - 0.004, -0.0452, 0.012), (0.008, 0, 0), (0, 0, 2.388), **bare); p.quad(leaf, (x - 0.56, -0.11, 0.006), (1.12, 0, 0), (0, 0.066, 0), **bare)
            s.floor_sign(M, x, 2.46)
            s.light('spot', x, -0.6, s.H - 0.1, 40, SOFT, 0.05, M, aim=(0, 0.25, -1), angle=1.1)
        x = 0 if L > 4.6 else 0.80; leaf = 'lift_steel' if th['metal'] == 'steel' else 'lift_brass'; p.box(leaf, x, -0.024, 1.0, 0.085, 0.048, 0.21, M, 'k', lit=False)  # the call buttons between the doors
        for z, on in ((1.135, 1), (1.075, 0)): B = M @ T(x, -0.048, z) @ RX(pi / 2); p.lathe('blacksteel', [(0.0165, 0), (0.0165, 0.0012), (0.0145, 0.0016)], seg=20, M=B); p.lathe('glow_cove' if on else 'steel', [(0.0145, 0.0012), (0.0145, 0.0026), (0, 0.003)], seg=20, M=B)
        r = [q for q in ('back', 'left', 'right', 'front') if q != k and s.free(q)]; b = s.best(tuple(r), 1.3) if r else None
        if b:
            W = min(1.9, b[2] - b[1] - 0.2); m = s.wall(b[0], (b[1] + b[2]) / 2); p.soft(th['stone'], 0, -0.2, 0.8, W, 0.38, 0.06, 0.008, seg=0.15, M=m)
            for x in (-W / 2 + 0.2, W / 2 - 0.2): p.soft(th['stone'], x, -0.2, 0, 0.07, 0.3, 0.8, 0.008, seg=0.2, M=m)
            q = m @ (0.35 * W, -0.2, 0, 1); s.lamp(q[0], q[1], 0.86, 1.15); q = m @ (-0.25 * W, -0.2, 0, 1); s.ph_('marble_bust_01', q[0], q[1], 0.86, {'left': pi / 2, 'right': -pi / 2, 'front': pi}.get(b[0], 0), 0.95); s.art(b[0], (b[1] + b[2]) / 2, min(1.35, W), 1.5)
        s.rug(0, d / 2, min(2.6, w - 1.4), min(3.4, d - 1.8)); s.p.lathe(th['table'], [(0, 0), (0.26, 0), (0.06, 0.06), (0.06, 0.68), (0.55, 0.72), (0.55, 0.76), (0, 0.76)], 0, d / 2, seg=36); s.vase('antique_ceramic_vase_01' if th['metal'] != 'blacksteel' else 'ceramic_vase_02', 0, d / 2, 0.76, 1.0, 0, size=1.7); s.rings(0, d / 2, s.H - 1.35, 0.55)
    def hall(s):
        w, d = s.w, s.d; n = [k for k in ('back', 'left', 'right', 'front') for a, b in s.free(k) if b - a > 1.8]
        for i, k in enumerate(n[:2]):
            a, b = sorted(s.free(k), key=lambda t: t[0] - t[1])[n[:i].count(k)]
            if i and b - a > 1.9:  # a row of photographs in place of the second painting, which stays reserved
                kept = s.p, s.lights; s.p, s.lights = Nothing(), []; s.art(k, (a + b) / 2, min(1.7, b - a - 0.4)); s.p, s.lights = kept; s.photos(k, (a + b) / 2, min(5, int((b - a - 0.2) / 0.64)))
            else: s.art(k, (a + b) / 2, min(1.7, b - a - 0.4))
        s.rug(0, d / 2, min(w, 9) - 0.8, d - 0.8)
    def study(s):
        w, d = s.w, s.d; b = s.best(('back', 'left', 'right'), 1.6); s.shelves(b[0], b[1], b[2]); k = min(1.9, w / 2 - 0.6), min(1.5, d / 2 - 0.8); s.carpet(-k[0], max(0.3, d * 0.45 - k[1] - 0.22), k[0], d * 0.45 + k[1]); s.desk(0, 1.75, 0); s.drapes('front')
        for k in ('left', 'right', 'back'):
            for a, c in s.free(k):
                if k != b[0] and c - a > 1.7: s.art(k, (a + c) / 2, min(1.7, c - a - 0.4))
        s.tub(T(w / 2 - 1.0, d - 1.25) @ RZ(-0.5), s.th['chair2']); s.globe(0, d * 0.5, 2.5, 0.2, power=34)
    def library(s):
        w, d = s.w, s.d; used = []
        for k in ('back', 'left', 'right'):
            for a, b in s.free(k):
                if b - a > 1.5: s.shelves(k, a, b); used.append(k)
        s.carpet(-min(2.5, w / 2 - 1.2), d * 0.48 - min(1.9, d / 2 - 1.3), min(2.5, w / 2 - 1.2), d * 0.48 + 1.08); s.sofa(T(0, d * 0.48 + 1.45), 3.0, 1.0, pil=('chair', 'chair2')); s.tub(T(-1.7, d * 0.48 - 0.9) @ RZ(pi - 0.6), s.th['chair2']); s.desk(1.0, 1.55, 0); s.p.soft(s.th['table'], 0, d * 0.48, 0, 1.2, 0.8, 0.36, 0.01, seg=0.15); s.stack(-0.3, d * 0.48, 0.36, 4); s.vase('ceramic_vase_04', 0.05, d * 0.48 + 0.12, 0.36, 0.9, 0, size=0.9); s.candles(0.32, d * 0.48 - 0.12, 0.36); s.cup(T(0.44, d * 0.48 + 0.21, 0.36), 0.4); s.cup(T(-0.1, d * 0.48 - 0.26, 0.36), 2.9); s.flamp(-2.05, d * 0.48 + 1.5); s.rings(0, d * 0.5, s.H - 1.5, 0.75); s.drapes('front')
        for k in ('left', 'right'): s.drapes(k)
        s.plant(w / 2 - 0.7, 0.9 if s.sides['right']['kind'] != 'wall' else 0.7, 1.0)
    def piano(s, M):
        p = s.p; b = 'lacquer_black'; pts = [(-0.75, -0.75), (0.75, -0.75), (0.75, 0.0), (0.7, 0.35), (0.5, 0.7), (0.3, 1.0), (0.05, 1.22), (-0.25, 1.3), (-0.55, 1.22), (-0.71, 1.0), (-0.75, 0.75)]; pts = pts[:2] + flow(pts[2:]); inner = [(x * 0.94, y * 0.94 + 0.02) for x, y in pts]; p.poly(b, pts, 0.62, 0.34, M, hole=inner); p.poly('w_oak', inner, 0.835, 0.01, M); gold = 'cast_gold'
        cut = [(x * 0.86, max(-0.3, y * 0.86 + 0.02)) for x, y in inner]; p.poly(gold, [(x * 0.992, y * 0.992) for x, y in inner], 0.862, 0.012, M, hole=cut, plan=False); C = np.array([q for q in cut if q[1] > -0.29]); C = C[np.argsort(C[:, 0], kind='stable')]; X, i = np.unique(C[:, 0].round(4), return_index=True); far = lambda x: float(np.interp(x, X, [C[np.abs(C[:, 0] - q) < 0.0015][:, 1].max() for q in X]))  # the open iron frame, painted gold, and where it ends
        for x in (-0.47, -0.16, 0.13, 0.4): p.soft(gold, x, (far(x) - 0.3) / 2, 0.868, 0.03, far(x) + 0.32, 0.026, 0.008, seg=0.25, M=M)
        p.tube('w_walnut', flow([(-0.5, 0.86, 0.852), (-0.2, 0.84, 0.852), (0.1, 0.62, 0.852), (0.3, 0.3, 0.852), (0.5, 0.02, 0.852), (0.6, -0.2, 0.852)], 4), 0.014, 6, M)
        for i in range(84):  # strings, tuning pins and dampers
            x = -0.655 + 1.31 * (i + 0.5) / 84; low_ = i < 22; e = max(-0.2, far(max(-0.6, min(0.6, x * 0.97))) - 0.03); p.quad('brass' if low_ else 'steel', (x, -0.5, 0.889), (0.0034 if low_ else 0.0017, 0, 0), (-0.02 * x, e + 0.5, 0), M, lit=False, seg=0.6); p.box('steel', x + 0.002, -0.5 - 0.035 * (i % 3), 0.874, 0.0045, 0.0045, 0.022, M, 'b', lit=False)
            if i < 66: p.box(b, x + 0.0015, -0.345, 0.893, 0.0118, 0.03, 0.03, M, 'b', lit=False)
        p.soft('wool_char', 0, -0.4, 0.8755, 1.28, 0.02, 0.004, 0.0015, seg=0.4, M=M)
        lid = M @ T(-0.75, 0, 0.99) @ RY(-0.62) @ T(0.75, 0, 0); p.poly(b, [(x, y) for x, y in pts if y > -0.4] + [(-0.75, -0.35)] if False else [(-0.75, -0.35), (0.75, -0.35)] + pts[2:], 0, 0.02, lid); p.tube(b, [tuple((T(0.5, 0.2, 0.96) @ (0, 0, 0, 1))[:3]), (0.27, 0.2, 1.66)], 0.012, 6, M)
        p.soft(b, 0, -0.92, 0.6, 1.5, 0.34, 0.08, 0.01, seg=0.3, M=M); p.soft('porcelain', 0, -0.98, 0.68, 1.24, 0.15, 0.022, 0.003, seg=0.4, M=M)
        for i in range(36):
            if i % 7 in (0, 1, 3, 4, 5): p.box('lacquer_black', -0.6 + i * 0.0344, -0.945, 0.7, 0.014, 0.09, 0.014, M, 'b', lit=False)
        p.soft(b, 0, -0.72, 0.96, 1.2, 0.02, 0.2, 0.004, seg=0.4, M=M @ T(0, -0.72, 0.96) @ RX(-0.25) @ T(0, 0.72, -0.96))
        for x, y in ((-0.6, -0.6), (0.6, -0.6), (-0.2, 0.95)): p.lathe(b, [(0.055, 0), (0.04, 0.04), (0.05, 0.3), (0.075, 0.62)], x, y, 0, 14, M)
        p.soft('leather_black', 0, -1.5, 0.42, 0.75, 0.35, 0.07, 0.02, 0.008, 0.12, M)
        for x in (-0.32, 0.32): p.soft(b, x, -1.5, 0, 0.04, 0.3, 0.42, 0.005, seg=0.4, M=M)
    def music(s):
        w, d = s.w, s.d; s.rug(0, d * 0.48, min(4.4, w - 1.8), min(3.3, d - 1.6)); s.piano(T(-0.2, d * 0.5) @ RZ(0.5)); b = s.best(('back', 'left', 'right'), 1.6);
        if b: s.shelves(b[0], b[1], min(b[2], b[1] + 3.8))
        for k in ('left', 'right', 'back'):
            for a, c in s.free(k):
                if (not b or k != b[0]) and c - a > 1.6:
                    s.art(k, (a + c) / 2, min(1.9, c - a - 0.4))
                    if 'ukulele' not in s.shown: s.shown.append('ukulele'); s.thing('Ukulele_01', s.wall(k, (a + c) / 2 + min(0.7, (c - a) / 2 - 0.3)) @ T(0, -0.165, 0) @ RX(-0.25), 1.1)
        s.ph_('mid_century_lounge_chair', w / 2 - 1.1, 1.5, 0, -0.9 + pi / 2); s.flamp(w / 2 - 0.55, 2.35); s.plant(-w / 2 + 0.7, 0.9, 1.05); s.drapes('front'); s.rings(0, d * 0.5, s.H - 1.4, 0.6)
    def primary(s): s.sleep(2.1, True)
    def bed_(s): s.sleep(1.8, False)
    def sleep(s, bw, main):
        w, d, th = s.w, s.d, s.th; need = bw + 1.7; b = s.best(('back',), need) or s.best(('left', 'right'), need) or s.best(('back', 'left', 'right')); side, c = b[0], (b[1] + b[2]) / 2
        if side in ('left', 'right'): c = min(c, max(d * 0.55, need / 2 + 0.2)); c = max(b[1] + need / 2 - 0.1, min(b[2] - need / 2 + 0.1, c))
        M = s.wall(side, c); W = min(b[2] - b[1], bw + 2.6 if main else bw + 1.9); h = min(s.H - 0.4, 2.9); lo, hi = max(b[1], c - W / 2), min(b[2], c + W / 2); M2 = s.wall(side, (lo + hi) / 2); n = max(4, round((hi - lo) / 0.42))
        if 'slat' in th: s.slats(M2, -(hi - lo) / 2, (hi - lo) / 2, h)
        else: [s.p.box(th['panel'], -(hi - lo) / 2 + (i + 0.5) * (hi - lo) / n, -0.015, 0, (hi - lo) / n - 0.012, 0.03, h, M2, 'kb') for i in range(n)]
        s.p.quad('glow_cove', (-(hi - lo) / 2 + 0.05, -0.004, h + 0.004), (hi - lo - 0.1, 0, 0), (0, -0.012, 0), M2)
        for i in range(4): s.light('spot', ((i + 0.5) / 4 - 0.5) * (hi - lo), -0.08, h + 0.03, 9, WARM, 0.06, M2, aim=(0, 0, 1), angle=2.4)
        s.bed(side, c, bw)
        if side == 'back':
            for i, u in enumerate((c - 0.9, c + 0.75) if w > 6 else (c,)):
                if d > 6 or not main: s.tub(T(max(-w / 2 + 0.9, min(w / 2 - 0.9, u if d > 6 else (w / 2 - 1.0 if c < 0 else -w / 2 + 1.0))), 1.25) @ RZ(pi + (0.35 if i == 0 else -0.35) if d > 6 else (0.8 if c < 0 else -0.8)), th['chair2'])
                if d <= 6: break
            if d > 6:
                m = (c - 0.08) if w > 6 else c + 0.9; s.rug(m, 1.45, 2.9, 2.2, 'rug_01'); s.p.lathe(th['stone'], [(0, 0), (0.17, 0), (0.17, 0.4), (0.25, 0.42), (0.25, 0.45), (0, 0.45)], m, 1.95 if w > 6 else 1.3, seg=26); s.stack(m, 1.95 if w > 6 else 1.3, 0.45, 2)
                sg = -1 if c > 0 else 1; q = c + sg * 3.9
                if w > 8.4 and abs(q) < w / 2 - 1.5: s.desk(q, 1.55, 0)
                elif w > 7: s.flamp(max(-w / 2 + 0.5, c - 1.75), 1.5, 1.55)
        else: sg = 1 if side == 'left' else -1; s.tub(T(sg * (w / 2 - 1.1), 1.3) @ RZ(pi + sg * 0.5), th['chair2']); s.flamp(sg * (w / 2 - 0.5), 2.1, 1.5)
        for k in ('left', 'right', 'back'):
            for a, e in s.free(k):
                if k != side and e - a > 1.9: s.sideboard(k, (a + e) / 2, min(1.9, e - a - 0.3))
                elif k == side and (a, e) != (b[1], b[2]) and e - a > 1.4: s.art(k, (a + e) / 2, min(1.4, e - a - 0.4))
        (s.rings(0, d * 0.45, s.H - 1.2, 0.6) if main else s.globe(0, d * 0.45, s.H - 0.9, 0.2, power=30)); s.drapes('front')
        for k in ('left', 'right'): s.drapes(k)
        s.plant((-w / 2 + 0.6) if side != 'left' else (w / 2 - 0.6), 0.75, 0.95)
    def bath(s):
        w, d, th, p = s.w, s.d, s.th, s.p; st = th['stone']; u = 0; M = T(u, 1.35); c_ = TERRY.get(th['bed'], 'linen_terry_sand')
        p.lathe('porcelain', [(0.0, 0.0), (0.8, 0.0), (0.84, 0.06), (0.92, 0.4), (1.0, 0.6), (0.985, 0.615), (0.95, 0.6), (0.88, 0.42), (0.8, 0.2), (0.6, 0.14), (0, 0.13)], seg=56, M=M, sq=(0.92, 0.44, 2.7)); t = th['metal']; p.tube(t, [(0, 0.62, 0), (0, 0.62, 0.9), (0, 0.6, 0.96), (0, 0.5, 0.98), (0, 0.36, 0.96), (0, 0.34, 0.9)], 0.014, 10, M); p.cyl(t, 0, 0.62, 0, 0.04, 0.02, 18, M)
        p.lathe('w_walnut', [(0, 0), (0.175, 0), (0.175, 0.44), (0, 0.44)], u + 1.25, 1.2, seg=32); p.folded([c_, 'linen_terry'], 0, 0, 0.44, 0.25, 0.23, T(u + 1.25, 1.2) @ RZ(pi + 0.2), 1); s.ph_('brass_vase_03', u + 1.35, 1.33, 0.44, 0, 0.0001)
        b = s.best(('left', 'right', 'back'), 1.9); k, a, e = b; W = min(2.6, e - a - 0.1); c = (a + e) / 2 if k == 'back' else max(a + W / 2 + 0.05, min(e - W / 2 - 0.05, d * 0.52)); m = s.wall(k, c)
        p.foot([(-W / 2, -0.56), (W / 2, -0.56), (W / 2, 0), (-W / 2, 0)], 0.85, m); p.box(th['panel'], 0, -0.28, 0.42, W, 0.54, 0.38, m, 'kt'); p.box(th['counter'], 0, -0.285, 0.8, W + 0.02, 0.56, 0.05, m, 'k')
        for i in (-1, 1): x = i * W * 0.25; p.lathe('porcelain', [(0, 0.0), (0.14, 0.0), (0.21, 0.1), (0.215, 0.125), (0.2, 0.125), (0.13, 0.03), (0, 0.025)], x, -0.29, 0.85, 34, m); p.tube(t, [(x, -0.06, 0.85), (x, -0.06, 1.1), (x, -0.09, 1.13), (x, -0.2, 1.13), (x, -0.21, 1.1)], 0.01, 8, m); p.quad('blacksteel', (x - W * 0.24, -0.5512, 0.6), (W * 0.48, 0, 0), (0, 0, 0.004), m, lit=False)
        [p.lathe(mt, [(0, 0), (0.031, 0), (0.033, 0.005), (0.033, 0.13), (0.012, 0.15), (0.012, 0.17), (0, 0.17)], x, -0.12, 0.85, 20, m) or p.tube('blacksteel', [(x, -0.12, 1.02), (x, -0.12, 1.045), (x, -0.165, 1.045)], 0.005, 6, m) for x, mt in ((-0.05, 'amber'), (0.04, 'amber'))]; p.soft('stoneware', 0, -0.42, 0.85, 0.24, 0.12, 0.014, 0.005, seg=0.1, M=m); p.soft('wax', -0.06, -0.425, 0.863, 0.08, 0.052, 0.024, 0.011, seg=0.03, M=m @ T(-0.06, -0.425) @ RZ(0.09) @ T(0.06, 0.425)); p.folded([c_], 0.052, -0.42, 0.864, 0.105, 0.098, m, 7, 0.0072); p.quad('mirror', (-W / 2 + 0.12, -0.03, 1.2), (W - 0.24, 0, 0), (0, 0, min(1.35, s.H - 1.7)), m, lit=False, seg=0.4)
        for x in (-W / 2 + 0.05, 0, W / 2 - 0.05): p.soft('glow_warm', x, -0.05, 1.28, 0.035, 0.035, 1.05, 0.01, seg=1, M=m); s.light('point', x, -0.13, 1.8, 17, SOFT, 0.06, m); s.light('point', x, -0.13, 1.45, 10, SOFT, 0.06, m)
        o = 'right' if k == 'left' else 'left'; sg = 1 if o == 'right' else -1; W = s.shower(o)  # in the back corner, on the side of the door
        x = sg * (w / 2 - 0.075 - W); R = s.wall('back', x - sg * 0.42); [p.tube(t, [(i, -0.07, 0.35), (i, -0.07, 1.75)], 0.013, 10, R) for i in (-0.24, 0.24)]; [p.tube(t, [(-0.24, -0.07, z), (0.24, -0.07, z)], 0.008, 8, R) for z in (0.42, 0.52, 0.62, 0.72, 0.92, 1.02, 1.12, 1.32, 1.42, 1.52, 1.7)]; [p.tube(t, [(i, 0, z), (i, -0.07, z)], 0.007, 6, R) for i in (-0.24, 0.24) for z in (0.45, 1.65)]; s.towel(R @ T(0, -0.07, 0), 1.12, 0.4, 0.55, 0.008); s.towel(R @ T(0, -0.07, 0), 1.52, 0.36, 0.3, 0.008, True)
        s.glass(0.135, -0.12, 0.85, 0.034, 0.095, m, None); [(p.tube(q, [(0.135 + 0.012 * i, -0.12 + 0.006 * i, 0.866), (0.135 + 0.026 * i, -0.105 + 0.012 * i, 1.024)], 0.0033, 6, m), p.soft('white', 0.135 + 0.026 * i, -0.112 + 0.012 * i, 1.006, 0.01, 0.014, 0.026, 0.002, seg=1, M=m)) for i, q in ((-1, 'w_oak'), (1, 'lacquer_ink'))]  # a beaker with two toothbrushes
        if w > 4.9:  # a basket with rolled towels at the end of the bath
            B = T(-1.3, 1.12) @ RZ(0.12); s.thing('wicker_basket_01', B, 1.25)
            for i, (x_, z_) in enumerate(((-0.122, 0.07), (0.0, 0.072), (0.122, 0.07), (-0.062, 0.17), (0.06, 0.171))): p.scroll('linen_terry' if i in (0, 2, 3) else c_, 0.059, 0.3, 0.0125, B @ T(x_, 0.004 * (i % 2), z_) @ RZ(pi / 2 + 0.03 * (i - 2)) @ RX(1.1 * i), i)
        rest = w - 0.15 - W - 0.85
        if rest > 1.3: s.art('back', -sg * (w / 2 - 0.075 - rest / 2), min(1.2, rest - 0.4), pale=th['stone'] in ('s_black', 's_green'))
        s.plant(-w / 2 + 0.55, 0.7, 0.85); s.globe(0, d * 0.62, 2.55, 0.16, power=30); s.rug(0, 2.75, min(2.2, w - 1.6), 1.1, 'rug_01'); p.piece('bench', T(0.1, 3.75, 0.32) @ SC(0.77, 0.92, 1), main=th['chair'], foot=(1.5, 0.46, 0.45)) if d > 5.4 else None; [p.soft(th['metal'], 0.1 + q, 3.75, 0, 0.03, 0.34, 0.32, 0.004, seg=0.4) for q in (-0.45, 0.45)] if d > 5.4 else None
        for i in range(2): p.piece(f'curtain{i}', s.wall('front', (-1 if i else 1) * (w / 2 - 0.4), 0.24) @ SC(0.62, -1, (s.H - 0.22) / 3), main='curtain')
    def towel(s, M, z, w=0.44, h=0.6, r=0.009, white=False):
        """A towel over a rail that runs along x."""
        c = TERRY.get(s.th['bed'], 'linen_terry_sand'); s.p.hung(*(('linen_terry', 'bedlinen') if white or c == 'linen_terry' else (c, s.th['bed'] if s.th['bed'] in TERRY else 'linen_sand')), z, w, h, r, M, seed=int(z * 100))
    def shower(s, o):
        """Walk-in shower in the back corner on side o. a runs out from the side wall, b from the back wall, z up. Returns its width."""
        p, th = s.p, s.th; t, tile, st, look = th['metal'], th['tile'], th['stone'], th['screen']; sg = 1 if o == 'right' else -1; top = s.H - 0.172; hs = s.H - 0.22; q, h = 0.12, 2.2
        W = min(2.4, s.w * 0.46); D = min(1.72, s.d - 0.075 - max([hi for _, hi in s.sides[o]['doors']] + [0]) - 0.13); M = T(sg * (s.w / 2 - 0.075), s.d - 0.075) @ np.diag([-sg, -1.0, 1.0, 1.0]); p.foot([(0, 0), (W, 0), (W, D), (0, D)], 0.9, M)
        # tiles on the walls and the floor, with a lit niche in the back
        n0, n1, z0, z1 = 0.5, 1.22, 1.08, 1.42; f = lambda m, a0, a1, lo, hi, b=q: p.quad(m, (a1, b, lo), (a0 - a1, 0, 0), (0, 0, hi - lo), M)
        f(tile, 0, W, 0, z0); f(tile, 0, W, z1, top); f(tile, 0, n0, z0, z1); f(tile, n1, W, z0, z1); f(st, n0, n1, z0, z1, 0.012); g = q - 0.012
        p.quad(st, (n0, 0.012, z0), (n1 - n0, 0, 0), (0, g, 0), M); p.quad(st, (n0, q, z1), (n1 - n0, 0, 0), (0, -g, 0), M); p.quad(st, (n0, 0.012, z0), (0, g, 0), (0, 0, z1 - z0), M); p.quad(st, (n1, q, z0), (0, -g, 0), (0, 0, z1 - z0), M)
        for x, z, a, b in (((n0 + n1) / 2, z0 - 0.008, n1 - n0 + 0.016, 0.008), ((n0 + n1) / 2, z1, n1 - n0 + 0.016, 0.008), (n0 - 0.004, z0, 0.008, z1 - z0), (n1 + 0.004, z0, 0.008, z1 - z0)): p.box(t, x, q + 0.001, z, a, 0.008, b, M, 'f', lit=False)
        p.quad('glow_cove', (n0 + 0.03, 0.05, z1 - 0.003), (n1 - n0 - 0.06, 0, 0), (0, -0.014, 0), M); [s.light('spot', x, 0.06, z1 - 0.012, 5, SOFT, 0.03, M, aim=(0, 0, -1), angle=2.4) for x in (n0 + 0.18, n1 - 0.18)]
        for x, m, k in ((0.62, 'amber', 1.0), (0.71, 'amber', 1.0), (0.82, 'porcelain', 0.8)): p.lathe(m, [(0, 0), (0.031 * k, 0), (0.033 * k, 0.005), (0.033 * k, 0.13 * k), (0.012, 0.15 * k), (0.012, 0.17 * k), (0, 0.17 * k)], x, 0.064, z0, 20, M); p.tube('blacksteel', [(x, 0.064, z0 + 0.17 * k), (x, 0.064, z0 + 0.195 * k), (x, 0.105, z0 + 0.195 * k)], 0.0045, 6, M)
        p.soft('stoneware', 1.06, 0.064, z0, 0.13, 0.075, 0.014, 0.005, seg=0.1, M=M); p.soft('wax', 1.06, 0.064, z0 + 0.013, 0.075, 0.045, 0.022, 0.009, seg=0.05, M=M)
        p.quad(tile, (W, 0, 0), (0, q, 0), (0, 0, top), M); p.quad(tile, (0.012, q, 0), (0, D - q, 0), (0, 0, top), M); p.box(t, 0.007, D + 0.003, 0, 0.014, 0.006, top, M, lit=False, seg=0.5); p.quad(tile, (0, q, 0.004), (W, 0, 0), (0, D - q, 0), M); p.quad('grille', (0.55, q + 0.03, 0.006), (W - 0.7, 0, 0), (0, 0.07, 0), M)
        p.box(st, W / 2, D, 0, W + 0.045, 0.09, 0.045, M, 'b', lit=False, seg=0.4); p.box(st, W, (q + D - 0.045) / 2, 0, 0.09, D - q - 0.045, 0.045, M, 'b', lit=False, seg=0.4)
        # a floating bench along the side wall, light under it, towels on it
        L = D - q - 0.05; p.soft(st, 0.222, q + L / 2, 0.4, 0.42, L, 0.07, 0.008, seg=0.12, M=M); p.quad('glow_cove', (0.016, q + 0.06, 0.375), (0, L - 0.12, 0), (0, 0, 0.012), M); [s.light('spot', 0.1, q + L * e, 0.385, 8, WARM, 0.05, M, aim=(0.3, 0, -1), angle=2.3) for e in (0.28, 0.72)]
        p.folded([TERRY.get(th['bed'], 'linen_terry_sand'), 'linen_terry', 'linen_terry'], 0, 0, 0.47, 0.35, 0.27, M @ T(0.2, q + 0.27) @ RZ(pi / 2), 2)
        # rain head, mixer and a hand shower on its hose
        ar, br = 1.52, (q + D) / 2 + 0.02; p.tube(t, [(ar, q, 2.44), (ar, br - 0.07, 2.44), (ar, br - 0.02, 2.43), (ar, br, 2.4), (ar, br, 2.35)], 0.011, 10, M); p.cyl(t, 0, 0, 0, 0.032, 0.01, 24, M @ T(ar, q, 2.44) @ RX(-pi / 2)); p.lathe(t, [(0, 0.018), (0.03, 0.018), (0.145, 0.009), (0.15, 0.005), (0.148, 0), (0, 0)], ar, br, 2.332, 44, M)
        K = M @ T(ar, q, 0.98); p.soft(t, 0, 0.007, 0, 0.1, 0.014, 0.26, 0.005, seg=0.3, M=K)
        for z in (0.07, 0.19): p.cyl(t, 0, 0, 0, 0.027, 0.04, 24, K @ T(0, 0.014, z) @ RX(-pi / 2)); p.tube(t, [(0, 0.045, z), (0.015, 0.05, z + 0.03), (0.022, 0.052, z + 0.055)], 0.0055, 8, K)
        R = M @ T(ar + 0.38, q + 0.055, 0); p.tube(t, [(0, 0, 0.98), (0, 0, 1.9)], 0.009, 12, R); [p.tube(t, [(0, -0.055, z), (0, 0, z)], 0.008, 8, R) for z in (1.0, 1.88)]; p.soft(t, 0, 0.012, 1.6, 0.03, 0.045, 0.035, 0.005, seg=0.3, M=R)
        p.tube(t, flow([(0, 0.025, 1.52), (0, 0.032, 1.66), (0, 0.045, 1.75), (0, 0.075, 1.8)], 3), 0.0105, 12, R); p.lathe(t, [(0, 0), (0.05, 0), (0.054, 0.006), (0.05, 0.014), (0.02, 0.026), (0, 0.028)], 0, 0, 0, 28, R @ T(0, 0.108, 1.775) @ RX(0.55)); p.tube(t, flow([(-0.33, -0.03, 1.02), (-0.33, 0.0, 0.92), (-0.27, 0.03, 0.7), (-0.15, 0.04, 0.58), (-0.04, 0.04, 0.72), (0, 0.03, 1.1), (0, 0.025, 1.52)], 5), 0.0062, 8, R)
        for i in range(8): p.box('w_oak', ar - 0.02, br + 0.02 + (i - 3.5) * 0.078, 0.024, 0.98, 0.058, 0.02, M, 'b', lit=False, seg=0.5)
        for x in (-0.38, 0.34): p.box('w_oak', ar + x, br + 0.02, 0.006, 0.05, 0.6, 0.018, M, 'bt', lit=False)
        # the glass: a front, a fixed pane beside the door, and the door standing open
        kz = 0.045; gap = 0.76; side = D - q - gap; turn = 0.92; F = M @ T(0, D, 0); G = M @ T(W, q, 0) @ RZ(pi / 2); L_ = M @ T(W, D - gap, 0) @ RZ(pi / 2 - turn)
        def pane(kind, E, x0, x1, lo, hi, edges=True):
            p.quad(kind, (x0, 0, lo), (x1 - x0, 0, 0), (0, 0, hi - lo), E, lit=False)
            if edges: [p.box('glass_edge', x, 0, lo, 0.004, 0.011, hi - lo, E, 'bt', lit=False, seg=0.5) for x in (x0 + 0.002, x1 - 0.002)]; p.box('glass_edge', (x0 + x1) / 2, 0, hi - 0.004, x1 - x0, 0.011, 0.004, E, 'b', lit=False, seg=0.5)
        def bar(E, x, z, w, hh, dp): p.soft(t, x, 0, z, w, dp, hh, 0.003, seg=0.5, M=E)
        def framed(kind, E, x0, x1, lo, hi, cols, rows, b, dp):
            """Glass in a metal frame, divided into cols by rows."""
            pane(kind, E, x0, x1, lo, hi, False); [bar(E, x0 + b / 2 + (x1 - x0 - b) * i / cols, lo, b if i in (0, cols) else b * 0.72, hi - lo, dp if i in (0, cols) else dp * 0.8) for i in range(cols + 1)]; [bar(E, (x0 + x1) / 2, lo + (hi - lo - b) * i / rows, x1 - x0, b if i in (0, rows) else b * 0.72, dp * (0.98 if i in (0, rows) else 0.78)) for i in range(rows + 1)]
        if look == 'clear':  # no frame: thick clear glass with polished green edges, a round rail on top and small clamps
            pane('shower', F, 0.004, W - 0.004, kz, h); pane('shower', G, 0.004, side, kz, h); pane('shower', L_, 0.012, gap - 0.04, kz + 0.012, h - 0.03); p.tube(t, [(0, D, h + 0.012), (W, D, h + 0.012)], 0.0125, 12, M); p.tube(t, [(W, q, h + 0.012), (W, D, h + 0.012)], 0.0125, 12, M); p.ball(t, W, D, h + 0.012, 0.019, seg=16, M=M)
            for z in (0.32, 1.86): p.soft(t, 0.02, 0, z, 0.05, 0.03, 0.06, 0.004, seg=0.3, M=F); p.soft(t, side + 0.012, 0, z, 0.075, 0.034, 0.07, 0.004, seg=0.3, M=G)
            for x in (0.35, W - 0.35): p.soft(t, x, 0, kz - 0.001, 0.05, 0.03, 0.045, 0.004, seg=0.3, M=F)
            p.soft(t, W / 2, 0, kz - 0.004, W, 0.018, 0.012, 0.002, seg=0.5, M=F); p.soft(t, side / 2, 0, kz - 0.004, side, 0.018, 0.012, 0.002, seg=0.5, M=G)
        elif look == 'grid': framed('shower', F, 0, W, kz, h, 3, 4, 0.03, 0.035); framed('shower', G, 0, side, kz, h, 1, 4, 0.03, 0.035); bar(G, (side + D - q) / 2, h - 0.03, D - q - side, 0.03, 0.035); framed('shower', L_, 0.004, gap - 0.05, kz + 0.01, h - 0.036, 1, 4, 0.028, 0.03)
        else: framed('reeded', F, 0, W, kz, h, 2, 1, 0.024, 0.03); framed('shower', G, 0, side, kz, h, 1, 1, 0.024, 0.03); bar(G, (side + D - q) / 2, h - 0.024, D - q - side, 0.024, 0.03); framed('reeded', L_, 0.004, gap - 0.05, kz + 0.01, h - 0.03, 1, 1, 0.022, 0.026)
        x = gap - 0.125
        for y in (-0.048, 0.048): p.tube(t, [(x, y, 0.9), (x, y, 1.32)], 0.0095, 12, L_); [p.tube(t, [(x, 0, z), (x, y, z)], 0.007, 8, L_) for z in (0.94, 1.28)]
        c = 0.62; p.tube(t, [(c - 0.33, 0.065, 1.16), (c + 0.33, 0.065, 1.16)], 0.009, 10, F); [p.tube(t, [(x, 0, 1.16), (x, 0.065, 1.16)], 0.008, 8, F) for x in (c - 0.29, c + 0.29)]; s.towel(F @ T(c - 0.02, 0.065, 0), 1.16, 0.46, 0.66)
        s.light('spot', ar, br, hs, 62, SOFT, 0.05, M, aim=(0, 0, -1), angle=1.25); [s.light('spot', x, q + 0.2, hs, 44, SOFT, 0.04, M, aim=(0, -0.05, -1), angle=1.1) for x in (0.55, W - 0.45)]; s.light('spot', 0.24, D * 0.62, hs, 36, SOFT, 0.04, M, aim=(-0.05, 0, -1), angle=1.1)
        return W
    def furnish(s): getattr(s, 'bed_' if s.type == 'bed' else s.type)()

def terrace(R, part, L, D, guard_far, theme_out):
    """One terrace strip. u along the facade (0 centred), v outwards from the glass (0..D)."""
    p, th = R.p, R.th; m = theme_out; g = R.g; wood = 'w_oak'
    def osofa(M, w):
        p.soft('blacksteel', 0, 0, 0.1, w, 0.86, 0.05, 0.006, seg=0.3, M=M); n = round(w / 0.85)
        for x in (-w / 2 + 0.06, w / 2 - 0.06): p.soft(wood, x, 0, 0, 0.09, 0.84, 0.55, 0.01, seg=0.2, M=M)
        p.soft(wood, 0, 0.4, 0.15, w, 0.05, 0.5, 0.01, seg=0.2, M=M); iw = (w - 0.24) / n
        for i in range(n): x = -w / 2 + 0.12 + iw * (i + 0.5); p.piece(f'seat{i % 3}', M @ T(x, -0.03, 0.15) @ SC((iw - 0.004) / 1.007, 0.78 / 0.827, 1), main=m, foot=(1.0, 0.82, 0.34)); p.piece(f'back{i % 3}', M @ T(x, 0.372, 0.335) @ SC((iw - 0.004) / 1.03, 0.9, 0.95), main=m)
    def lounger(M, k):
        """A sun lounger of oak slats, its head end raised, with a cushion sewn in three parts and a small pillow. Its foot is towards -y."""
        for x in (-0.3375, 0.3375): p.soft(wood, x, 0, 0.18, 0.045, 1.96, 0.075, 0.006, seg=0.3, M=M)
        for y in (-0.9575, 0.9575): p.soft(wood, 0, y, 0.18, 0.632, 0.045, 0.075, 0.006, seg=0.3, M=M)
        for x, y in ((-0.335, -0.86), (0.335, -0.86), (-0.335, 0.86), (0.335, 0.86)): p.soft(wood, x, y, 0, 0.05, 0.06, 0.182, 0.004, seg=1, M=M)
        for i in range(13): p.box(wood, 0, -0.87 + i * 0.145, 0.228, 0.632, 0.1, 0.018, M, lit=False)
        B = M @ T(0, 0.42, 0.262) @ RX(0.6) @ T(0, -0.42, -0.262)
        for i in range(6): p.box(wood, 0, 0.475 + i * 0.128, 0.246, 0.632, 0.09, 0.016, B, lit=False)
        for x in (-0.27, 0.27): p.box(wood, x, 0.8, 0.222, 0.035, 0.74, 0.024, B, lit=False); p.tube('steel', [(x, 0.78, 0.25), (x, 0.9, 0.51)], 0.006, 8, M)
        for i, y in enumerate((-0.594, 0.082)): p.piece(f'seat{(i + k) % 3}', M @ T(0, y, 0.244) @ SC((-1 if (i + k) % 2 else 1) * 0.675, 0.812, 0.5), main=m)
        p.piece(f'seat{(k + 2) % 3}', B @ T(0, 0.79, 0.26) @ SC(0.675, 0.88, 0.5), main=m); p.piece('lumbar', B @ T(0.012 - 0.02 * k, 0.8, 0.372) @ RX(-pi / 2) @ SC(0.8, 0.62, 0.82), main='linen_sand' if m != 'linen_sand' else 'linen'); p.foot([(-0.35, -0.98), (0.35, -0.98), (0.35, 0.98), (-0.35, 0.98)], 0.4, M)
    def planter(u, v, w, d=0.42):
        p.box('blacksteel' if th['metal'] != 'blacksteel' else 'concrete', u, v, 0, w, d, 0.52, skip='bt'); p.quad('soil', (u - w / 2, v - d / 2, 0.47), (w, 0, 0), (0, d, 0)); n = max(1, round(w / 0.42))
        for i in range(n): p.bush('leaf', u - w / 2 + (i + 0.5) * w / n, v, 0.74, 0.27, 0.24, 0.27, 600, 0.05, g.randrange(9999))
        R.light('spot', u, v - d / 2 - 0.12, 0.06, 5, WARM, 0.05, aim=(0, 0.2, 1), angle=2.2)
    x = -L / 2 + 0.7
    if D >= 2.5 and L > 4.6:
        c = 0 if L < 9 else -L / 4
        osofa(T(c, D - 0.75) , 2.5); p.soft(th['stone'], c, D - 2.0 if D > 2.9 else D - 1.85, 0, 1.3, 0.62, 0.34, 0.01, seg=0.15); q = (c, D - 2.0 if D > 2.9 else D - 1.85)
        p.soft('blacksteel', *q, 0.332, 0.98, 0.27, 0.024, 0.004, seg=0.3); p.stones('lava', *q, 0.356, 0.9, 0.2, 0.022, R.seed); p.box('flame', *q, 0.37, 0.86, 0.17, 0.29)
        R.light('point', q[0], q[1], 0.5, 22, FIRE, 0.12); osofa(T(c - 1.95, D - 1.55) @ RZ(pi / 2), 0.95); osofa(T(c + 1.95, D - 1.55) @ RZ(-pi / 2), 0.95)
        for sx in (-1, 1): R.light('point', c + sx * 1.9, D - 0.35, 0.3, 5, WARM, 0.08); p.lathe('glow_shade', [(0.09, 0), (0.09, 0.26)], c + sx * 1.62, D - 0.4, 0.02, 18)
        if L >= 9:
            for i in range(2):
                M = T(L / 4 + i * 1.15, max(D / 2 + 0.1, min(1.72, D - 1.08))) @ RZ(pi); lounger(M, i)  # 74 cm stay free between its head and the windows
                if i == 0: p.folded(['linen_terry', TERRY.get(th['bed'], 'linen_terry_sand')], 0.03, -0.7, 0.348, 0.42, 0.3, M, 3)
            q = T(L / 4 - 0.72, D / 2 - 0.2) @ RZ(0.4); p.lathe(wood, [(0, 0), (0.22, 0), (0.22, 0.4), (0, 0.4)], M=q, seg=40); p.soft('steel', 0, 0, 0.4, 0.3, 0.2, 0.01, 0.004, seg=0.1, M=q); R.jug(-0.07, 0.01, 0.41, q); R.glass(0.055, 0.045, 0.41, 0.034, 0.1, q, 'water', 0.55); R.glass(0.085, -0.045, 0.41, 0.034, 0.1, q, 'water', 0.4)
    elif L > 2.4: R.ph_('outdoor_table_chair_set_01', 0, D / 2, 0, 0.4, 1.05)
    for s_ in (-1, 1): planter(s_ * (L / 2 - 0.95), D - 0.36, 1.35)
