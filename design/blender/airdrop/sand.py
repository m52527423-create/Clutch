"""the drop in the light of the game's Sandstone. python3 sand.py drop a b step spp thr | test frames"""
import math, env
from drop import *
import env as E_
def light():
    w = D.worlds.new('w'); S().world = w; w.use_nodes = True; h = N(w); bg = h.n['Background']; sp = h('SeparateXYZ', {0: h('TexCoord').outputs['Generated']}); c = h.ramp(h('MapRange', {0: sp.outputs[2], 1: -1., 2: 1.}), [(.5, (.60, .46, .42)), (.62, (.36, .33, .44)), (1., (.22, .23, .42))]); h.l.new(c.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = 1.
    l = D.lights.new('sun', 'SUN'); l.energy = 1; l.angle = math.radians(1.); l.color = (2.75, 2.2, 1.55); l.energy = 1.; o = D.objects.new('sun', l); S().collection.objects.link(o); d = Vector((math.sin(1.0123) * math.cos(.8727), -math.cos(1.0123) * math.cos(.8727), math.sin(.8727))); o.rotation_euler = d.to_track_quat('Z', 'Y').to_euler()
def flatm(n, c): m = D.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*c, 1); b.inputs['Roughness'].default_value = 1; b.inputs['Specular IOR Level'].default_value = 0; return m
def stage():
    g_ = flatm('g', (.62, .42, .32)); w_ = flatm('w', (.62, .36, .24)); L = [box(-40, 40, -20, 60, -1, 0, g_), box(-14, -12.6, 0, 16, 0, 9, w_), box(-12, 8, 17, 18, 0, 4, w_), box(-3.4, -1.9, 8.2, 9.4, 0, 1.3, w_)]
    for o in L: o.visible_camera = False
    return L
def camera_(): c = cam(1280, 720, 611, 9.61, (0, 0, 1.6)); return c
def exr(path):
    im = S().render.image_settings; im.media_type = 'MULTI_LAYER_IMAGE'; im.file_format = 'OPEN_EXR_MULTILAYER'; im.color_depth = '16'; im.exr_codec = 'ZIP'; S().render.filepath = path
if __name__ == '__main__':
    reset(); stage(); light(); camera_(); d = Drop(); s = S(); a, b, st, spp, thr = int(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]), float(sys.argv[5]); pc = int(sys.argv[6]) if len(sys.argv) > 6 else 100; out = 'fr' if pc == 100 else 'pv'
    import os; os.makedirs(out, exist_ok=True); cycles(spp, True, 3); s.cycles.adaptive_threshold = thr; s.view_layers[0].use_pass_z = True; s.render.use_border = s.render.use_crop_to_border = True; s.render.resolution_percentage = pc
    from bpy_extras.object_utils import world_to_camera_view as wc; W, H = 1280, 720
    for fr in range(a, b, st):
        f = f'/home/claude/drop/{out}/d{fr:03d}.exr'
        if os.path.exists(f[:-4] + '.txt') and pc == 100: continue
        d.set(fr); bpy.context.view_layer.update(); P = d.P[fr + d.PRE][::5]; M = d.root.matrix_world; L = [wc(s, s.camera, Vector(p)) for p in P.tolist()] + [wc(s, s.camera, M @ Vector((x, y, z))) for x in (-1.3, 1.3) for y in (-1.05, 1.05) for z in (-.05, 1.8)]
        x0, x1, y0, y1 = min(v.x for v in L) * W - 8, max(v.x for v in L) * W + 8, min(v.y for v in L) * H - 8, max(v.y for v in L) * H + 8; x0, x1, y0, y1 = [int(v) for v in (max(0, x0), min(W, x1 + 1), max(0, y0), min(H, y1 + 1))]
        r = s.render; r.border_min_x, r.border_max_x, r.border_min_y, r.border_max_y = x0 / W, x1 / W, y0 / H, y1 / H; exr(f); t = time.time(); bpy.ops.render.render(write_still=True); open(f[:-4] + '.txt', 'w').write(f'{x0} {x1} {H - y1} {H - y0}'); print(fr, (x1 - x0, y1 - y0), round(time.time() - t, 1), flush=True)
