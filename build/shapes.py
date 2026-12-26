# Moves small loose things (a glass, a vase) in a home that is already lit, hangs other paintings in the same frames or cuts a stone floor into slabs, without baking again: takes the new shapes and keeps the light.
# first:  SHAPES=1 blender -b --factory-startup --python build_ph.py -- PH60 <work dir> <shapes dir> 1536 40 4      then:  python shapes.py <work dir> <shapes dir> PH60 [...]      then: light.py
# When furniture was hiding something before, use TOUCH=1 with build_ph.py instead: it also lights the points that come to light.
import sys, numpy as np
work, new, *ids = sys.argv[1:]
def finish(a): return np.where(np.char.startswith(a, 'art_'), 'art', np.char.replace(a, '_slab', '')) if a.dtype.kind == 'U' else a  # one painting is as good as another, and a stone floor may get joints
for pid in ids:
    path = f'{work}/{pid}_bake.npz'; old, fresh = dict(np.load(path)), np.load(f'{new}/{pid}_shapes.npz'); moved = 0
    for k in fresh.files:
        same = old[k].shape == fresh[k].shape
        if k[-1] in '345': same = same and (finish(old[k]) == finish(fresh[k])).all()  # faces, finishes and rooms
        if k.startswith('lit') and k[-1] in '01': same = same and np.abs(old[k] - fresh[k]).max() < (0.08 if k[-1] == '0' else 1e-6)  # walls and floors keep their light only if they stay where they are, give or take a few centimetres
        if not same: sys.exit(f'{pid}: {k} is not the same any more, this home has to be baked again')
        if k[-1] == '0': moved += int((np.abs(old[k] - fresh[k]).max(1) > 1e-6).sum())
    far = np.abs(old['vtx0'] - fresh['vtx0']).max(); old.update({k: fresh[k] for k in fresh.files}); np.savez(path, **old); print(pid, moved, 'points moved, furniture by at most %.2f m' % far)
