# The film the page is developed on: Blender's own AgX with a little more contrast, measured colour by colour into a small table.
# blender -b --factory-startup --python film.py -- <out file>     -> 32 x 32 x 32 colours, 3 bytes each: red runs fastest, then green, then blue. Light runs from 2^-11 to 2^6 in equal steps of its logarithm
import bpy, sys, os
import numpy as np
out = sys.argv[sys.argv.index('--') + 1]; N, LO, HI = 32, -11.0, 6.0; sc = bpy.context.scene
v = 2.0 ** (LO + (HI - LO) * np.arange(N) / (N - 1)); b, g, r = np.meshgrid(v, v, v, indexing='ij'); q = np.stack([r, g, b, np.ones_like(r)], 3).reshape(N * N, N, 4)  # one row of the picture per green and blue
im = bpy.data.images.new('table', N, N * N, float_buffer=True); im.colorspace_settings.name = 'Linear Rec.709'; im.pixels.foreach_set(q.astype(np.float32).ravel()); im.update()
sc.display_settings.display_device = 'sRGB'; sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'; sc.view_settings.exposure = 0; sc.view_settings.gamma = 1; sc.render.dither_intensity = 0
f = sc.render.image_settings; f.file_format = 'PNG'; f.color_mode = 'RGB'; f.color_depth = '16'; tmp = out + '.png'; im.save_render(tmp, scene=sc)
p = bpy.data.images.load(tmp); p.colorspace_settings.name = 'Non-Color'; w, h = p.size; a = np.empty(w * h * 4, np.float32); p.pixels.foreach_get(a); a = a.reshape(N, N, N, 4)[..., :3]; os.remove(tmp)
grey = [a[i, i, i].round(3).tolist() for i in range(0, N, 3)]; np.round(np.clip(a, 0, 1) * 255).astype(np.uint8).tofile(out); print('FILM', os.path.getsize(out), 'bytes, greys', grey)
