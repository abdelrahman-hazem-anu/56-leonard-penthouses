# Imports the CC0 furniture, trims the polygon count and stores it as one library file.
# blender -b --factory-startup --python make_lib.py -- <models dir> <out.blend> <sheet.png>
import bpy, sys, os, math, json
from mathutils import Vector
src, out, sheet = sys.argv[sys.argv.index('--') + 1:][:3]
bpy.ops.wm.read_factory_settings(use_empty=True)
BUDGET = {'sofa_02': 2700, 'sofa_03': 6000, 'dining_chair_02': 5000, 'bar_chair_round_01': 4500, 'gallinera_chair': 5000, 'modern_arm_chair_01': 6000,
          'pachira_aquatica_01': 26000, 'potted_plant_01': 26000, 'potted_plant_02': 20000, 'calathea_orbifolia_01': 14000, 'chess_set': 9000, 'marble_bust_01': 9000,
          'book_encyclopedia_set_01': 6000, 'brass_candleholders': 9000, 'wine_bottles_01': 8000, 'desk_lamp_arm_01': 6000, 'classic_laptop': 5000, 'fire_hydrant': 4000,
          'street_lamp_01': 6000, 'modern_wooden_cabinet': 7000, 'drawer_cabinet': 7000, 'horse_statue_01': 7000, 'modern_coffee_table_02': 6000, 'covered_car': 6000,
          # everyday things (their own library: models "more", more.blend)
          'alarm_clock_01': 3000, 'brass_pan_01': 1600, 'brass_pot_01': 2600, 'carved_wooden_elephant': 4500, 'concrete_cat_statue': 3500, 'horse_head': 4500, 'round_spectacles': 2600, 'tea_set_01': 8000, 'wooden_cutting_board': 500, 'wooden_spoon': 500, 'croissant': 1400, 'lemon': 600,
          'wicker_basket_01': 6000, 'wicker_basket_02': 6000, 'standing_picture_frame_01': 900, 'standing_picture_frame_02': 900, 'office_notepads': 900, 'digital_wrist_watch': 3000, 'vintage_binocular': 5000, 'Camera_01': 5000, 'mantel_clock_01': 5000, 'Ukulele_01': 3000, 'carrot_cake': 3000, 'stationery_supplies': 3000}
SKIP = {'sofa_03': ['fringe'], 'fire_hydrant': ['aged'], 'brass_candleholders': ['flame'], 'pachira_aquatica_01': ['_a', '_b', '_c'], 'calathea_orbifolia_01': ['_b', '_c', '_d', '_e']}
info, objs = {}, []
for m in sorted(os.listdir(src)):
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=f'{src}/{m}/{m}.gltf')
    new = [o for o in bpy.data.objects if o not in before]
    keep, names = [], [o.name for o in new]
    for o in new:
        if o.type != 'MESH': continue
        nm = o.name.split('.')[0]
        if any((nm.endswith(s) if s.startswith('_') else s in nm) for s in SKIP.get(m, [])): continue
        keep.append(o)
    bpy.ops.object.select_all(action='DESELECT')
    for o in keep:
        if o.data.shape_keys: o.shape_key_clear()
        o.select_set(True)
    bpy.context.view_layer.objects.active = keep[0]
    bpy.ops.object.make_single_user(object=True, obdata=True)
    bpy.ops.object.parent_clear(type='CLEAR_KEEP_TRANSFORM')
    if len(keep) > 1: bpy.ops.object.join()
    o = bpy.context.view_layer.objects.active
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    # drop leaf-card or transparent slivers that would only cost fill rate
    tris = sum(len(p.vertices) - 2 for p in o.data.polygons)
    if tris > BUDGET.get(m, 1e9):
        md = o.modifiers.new('d', 'DECIMATE'); md.ratio = BUDGET[m] / tris; md.use_collapse_triangulate = True
        bpy.ops.object.modifier_apply(modifier='d')
    co = [v.co for v in o.data.vertices]
    mn = Vector((min(c.x for c in co), min(c.y for c in co), min(c.z for c in co))); mx = Vector((max(c.x for c in co), max(c.y for c in co), max(c.z for c in co)))
    off = Vector(((mn.x + mx.x) / 2, (mn.y + mx.y) / 2, mn.z))
    for v in o.data.vertices: v.co -= off
    o.name = m; o.data.name = m
    for a in list(o.data.color_attributes): o.data.color_attributes.remove(a)
    for u in list(o.data.uv_layers)[1:]: o.data.uv_layers.remove(u)
    o.data.uv_layers[0].name = 'UV'
    info[m] = {'size': [round(v, 3) for v in (mx - mn)], 'tris': sum(len(p.vertices) - 2 for p in o.data.polygons), 'mats': [s.material.name for s in o.material_slots]}
    for nm in names:
        x = bpy.data.objects.get(nm)
        if x and x != o: bpy.data.objects.remove(x, do_unlink=True)
    objs.append(o)
bpy.data.libraries.write(out, set(objs), fake_user=True)
json.dump(info, open(out + '.json', 'w'), indent=1)
print('TOTAL', len(objs), sum(i['tris'] for i in info.values()))
# contact sheet seen from the front (camera looks along +Y)
s = bpy.context.scene; n = 9
for i, o in enumerate(objs):
    k = 1.5 / max(info[o.name]['size']); o.scale = (k,) * 3; o.location = ((i % n) * 2, 0, -(i // n) * 2)
    o.rotation_euler = (0, 0, 0)
cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); s.collection.objects.link(cam); s.camera = cam
rows = math.ceil(len(objs) / n); cam.data.type = 'ORTHO'; cam.data.ortho_scale = n * 2
tgt = Vector((n - 1, 0, -(rows - 1) + 0.5)); d = Vector((0.25, -1, 0.32)).normalized(); cam.location = tgt + d * 40; cam.rotation_euler = (-d).to_track_quat('-Z', 'Y').to_euler(); cam.data.clip_end = 200
w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (1, 1, 1, 1); w.node_tree.nodes['Background'].inputs[1].default_value = 0.8
l = bpy.data.objects.new('l', bpy.data.lights.new('l', 'SUN')); l.data.energy = 2.5; l.rotation_euler = (0.7, 0.3, 0.4); s.collection.objects.link(l)
s.render.engine = 'CYCLES'; s.cycles.samples = 12; s.cycles.use_denoising = True; s.cycles.max_bounces = 2; s.render.threads_mode = 'FIXED'; s.render.threads = 10
s.render.resolution_x = 1800; s.render.resolution_y = int(1800 * rows / n) + 60; s.view_settings.view_transform = 'Standard'; s.render.filepath = sheet; bpy.ops.render.render(write_still=True)
print('ORDER', [o.name for o in objs])
