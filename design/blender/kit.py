"""Blender helpers for our models: lathe, blades, logo, studio light, render"""
import bpy, bmesh, sys, json, math, time, warnings
from mathutils import Vector, Matrix, Euler
warnings.filterwarnings('ignore'); sys.path.insert(0, '/home/claude/clutch/design/emoji'); from lot import bez
D = bpy.data
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
def hx(h): c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]; return tuple(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c)
def mat(n, c, metal=1., rough=.25, coat=0., emit=0., bump=0.):
    m = D.materials.new(n); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*hx(c), 1); b.inputs['Metallic'].default_value = metal; b.inputs['Roughness'].default_value = rough; b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = .05
    if emit: b.inputs['Emission Color'].default_value = (*hx(c), 1); b.inputs['Emission Strength'].default_value = emit
    if bump: # fine turned / hammered metal
        t = nt.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = 26; t.inputs['Detail'].default_value = 2; k = nt.nodes.new('ShaderNodeBump'); k.inputs['Strength'].default_value = bump; k.inputs['Distance'].default_value = .02; nt.links.new(t.outputs[0], k.inputs['Height']); nt.links.new(k.outputs[0], b.inputs['Normal'])
    return m
def add(name, me, m, parent=None):
    o = D.objects.new(name, me); bpy.context.scene.collection.objects.link(o); o.data.materials.append(m); o.parent = parent; return o
def smooth(o, deg=35):
    for p in o.data.polygons: p.use_smooth = True
    bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.object.shade_smooth_by_angle(angle=math.radians(deg)); o.select_set(False); return o
def bevel(o, w, seg=3, ang=30): b = o.modifiers.new('b', 'BEVEL'); b.width = w; b.segments = seg; b.limit_method = 'ANGLE'; b.angle_limit = math.radians(ang); b.harden_normals = False; return o
def spline(pts, n=10):
    """catmull-rom through the points; a point given as (r, z, 'c') is a sharp corner"""
    P = [p[:2] for p in pts]; C_ = [len(p) > 2 for p in pts]; out = [P[0]]
    for i in range(len(P) - 1):
        a, b = P[i], P[i + 1]; p0 = P[i - 1] if i and not C_[i] else a; p3 = P[i + 2] if i + 2 < len(P) and not C_[i + 1] else b
        for k in range(1, n + 1):
            t = k / n; out.append(tuple(.5 * (2 * a[j] + (b[j] - p0[j]) * t + (2 * p0[j] - 5 * a[j] + 4 * b[j] - p3[j]) * t * t + (3 * a[j] - p0[j] - 3 * b[j] + p3[j]) * t ** 3) for j in (0, 1)))
    return out
def lathe(name, pts, m, seg=128, parent=None, n=10, rib=None, deg=40, twist=0):
    """rib(z, angle) -> radius factor (flutes, facets)"""
    pr = spline(pts, n) if n > 1 else [p[:2] for p in pts]; bm = bmesh.new(); R = []
    for r, z in pr:
        r = max(r, .0005); R.append([bm.verts.new((r * (rib(z, 2 * math.pi * i / seg) if rib else 1) * math.cos(2 * math.pi * i / seg + twist * z), r * (rib(z, 2 * math.pi * i / seg) if rib else 1) * math.sin(2 * math.pi * i / seg + twist * z), z)) for i in range(seg)])
    for a, b in zip(R, R[1:]):
        for i in range(seg): bm.faces.new((a[i], a[(i + 1) % seg], b[(i + 1) % seg], b[i]))
    me = D.meshes.new(name); bm.to_mesh(me); bm.free(); return smooth(add(name, me, m, parent), deg)
def prism(name, n, r, z0, z1, m, parent=None, bev=.04, top=None, turn=0.):
    """n-sided block, top = radius above"""
    top = top or r; bm = bmesh.new(); A = [bm.verts.new((r * math.cos(2 * math.pi * (i + .5) / n + turn), r * math.sin(2 * math.pi * (i + .5) / n + turn), z0)) for i in range(n)]; B = [bm.verts.new((top * math.cos(2 * math.pi * (i + .5) / n + turn), top * math.sin(2 * math.pi * (i + .5) / n + turn), z1)) for i in range(n)]
    bm.faces.new(A[::-1]); bm.faces.new(B); [bm.faces.new((A[i], A[(i + 1) % n], B[(i + 1) % n], B[i])) for i in range(n)]; me = D.meshes.new(name); bm.to_mesh(me); bm.free(); o = bevel(add(name, me, m, parent), bev, 4); return o
def flat(name, paths, m, k, cx, cy, ext=.03, bev=.008, parent=None, res=3):
    """svg path(s) (y down) -> extruded shape standing in the XZ plane, facing -Y"""
    cu = D.curves.new(name, 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'; cu.extrude = ext; cu.bevel_depth = bev; cu.bevel_resolution = res; f = lambda x, y: ((x - cx) * k, -(y - cy) * k, 0)
    for d in paths:
        for b in bez(d):
            s = cu.splines.new('BEZIER'); s.bezier_points.add(len(b['v']) - 1); s.use_cyclic_u = True; s.resolution_u = 16
            for q, v, a, c in zip(s.bezier_points, b['v'], b['i'], b['o']): q.handle_left_type = q.handle_right_type = 'FREE'; q.co = f(*v); q.handle_left = f(v[0] + a[0], v[1] + a[1]); q.handle_right = f(v[0] + c[0], v[1] + c[1])
    o = add(name, cu, m, parent); o.rotation_euler = (math.radians(90), 0, 0); return o
LOGO = [json.load(open('/home/claude/clutch/design/emoji/logo_paths.json'))[i] for i in (1, 2, 3, 5, 6)]
def logo(m, w, parent=None, ext=.03, bev=.007): return flat('logo', LOGO, m, w / 915, 590, 588, ext, bev, parent)
def tube(name, pts, rad, m, parent=None, prof=None, radii=None, cyc=False):
    """bent rod through 3D points; radii = thickness along it; prof = (w, h) flattens it"""
    cu = D.curves.new(name, 'CURVE'); cu.dimensions = '3D'; cu.resolution_u = 24; s = cu.splines.new('BEZIER'); s.bezier_points.add(len(pts) - 1); s.use_cyclic_u = cyc
    for i, (q, p) in enumerate(zip(s.bezier_points, pts)): q.co = p; q.handle_left_type = q.handle_right_type = 'AUTO'; q.radius = radii[i] if radii else 1
    if prof:
        pc = D.curves.new(name + 'p', 'CURVE'); pc.dimensions = '2D'; ps = pc.splines.new('BEZIER'); ps.bezier_points.add(3); ps.use_cyclic_u = True
        for q, (x, y) in zip(ps.bezier_points, ((prof[0], 0), (0, prof[1]), (-prof[0], 0), (0, -prof[1]))): q.co = (x * rad, y * rad, 0); q.handle_left_type = q.handle_right_type = 'AUTO'
        po = D.objects.new(name + 'p', pc); bpy.context.scene.collection.objects.link(po); po.hide_render = True; cu.bevel_mode = 'OBJECT'; cu.bevel_object = po; cu.use_fill_caps = True
    else: cu.bevel_depth = rad; cu.bevel_resolution = 8; cu.use_fill_caps = True
    return add(name, cu, m, parent)
def ball(name, r, loc, m, parent=None, sc=(1, 1, 1), sub=4, facet=False):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=1 if facet else sub, radius=r); me = D.meshes.new(name); bm.to_mesh(me); bm.free(); o = add(name, me, m, parent); o.location = loc; o.scale = sc
    if not facet: [setattr(p, 'use_smooth', True) for p in me.polygons]
    return o
def torus(name, R, r, m, parent=None, loc=(0, 0, 0), rot=(0, 0, 0), sc=(1, 1, 1)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, major_segments=180, minor_segments=24); o = bpy.context.object; o.name = name; o.data.materials.append(m); o.parent = parent; o.location = loc; o.rotation_euler = [math.radians(a) for a in rot]; o.scale = sc; [setattr(p, 'use_smooth', True) for p in o.data.polygons]; return o
def card(loc, w, h, e, c='#FFFFFF', aim=(0, 0, 1.5)):
    """a softbox: seen in the metal, not by the camera"""
    bpy.ops.mesh.primitive_plane_add(size=1); o = bpy.context.object; o.location = loc; o.scale = (w, h, 1); o.rotation_euler = (Vector(aim) - Vector(loc)).to_track_quat('Z', 'Y').to_euler(); m = D.materials.new('card'); m.use_nodes = True; n = m.node_tree; n.nodes.clear(); q = n.nodes.new('ShaderNodeEmission'); q.inputs[0].default_value = (*hx(c), 1); q.inputs[1].default_value = e; u = n.nodes.new('ShaderNodeOutputMaterial'); n.links.new(q.outputs[0], u.inputs[0]); o.data.materials.append(m); o.visible_camera = False; o.visible_shadow = False; return o
def studio(tint='#FFFFFF', key=7, rim=14, top='#D5DCEA', mid='#3A4252', low='#0A0C12', front=1.25):
    w = D.worlds.new('w'); bpy.context.scene.world = w; w.use_nodes = True; nt = w.node_tree; bg = nt.nodes['Background']; tc = nt.nodes.new('ShaderNodeTexCoord'); sp = nt.nodes.new('ShaderNodeSeparateXYZ'); mr = nt.nodes.new('ShaderNodeMapRange'); cr = nt.nodes.new('ShaderNodeValToRGB')
    mr.inputs[1].default_value = -1; nt.links.new(tc.outputs['Generated'], sp.inputs[0]); nt.links.new(sp.outputs[2], mr.inputs[0]); nt.links.new(mr.outputs[0], cr.inputs[0]); nt.links.new(cr.outputs[0], bg.inputs[0])
    e = cr.color_ramp.elements; e[0].position, e[0].color = .30, (*hx(low), 1); e[1].position, e[1].color = 1, (*hx(top), 1); q = e.new(.52); q.color = (*hx(mid), 1)
    card((-5.2, -5.2, 4.4), 2.8, 5.5, key); card((5.6, -4.2, 2.6), 1.3, 6, key * .8); card((0, -2.6, 8.4), 6, 2.4, key * .8); card((-4.8, 4, 3), 1.8, 7, rim, tint); card((4.8, 4, 3), 1.8, 7, rim, tint)
    card((-4.5, -16, 6), 9, 8, front); card((2.2, -9, .2), 2.2, 3.2, front * 1.6); card((0, -8, -1.4), 7, 1.2, 1.6, tint)
def camera(z=1.5, dist=13, up=7, lens=100, x=0):
    a = math.radians(up); c = D.cameras.new('c'); c.lens = lens; o = D.objects.new('c', c); o.location = (x, -dist * math.cos(a), z + dist * math.sin(a)); o.rotation_euler = (math.radians(90) - a, 0, 0); bpy.context.scene.collection.objects.link(o); bpy.context.scene.camera = o; return o
def shot(path, size=400, samples=48, ev=0):
    s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'; s.cycles.samples = samples; s.cycles.use_denoising = True; s.cycles.max_bounces = 8; s.render.film_transparent = True; s.view_settings.view_transform = 'Khronos PBR Neutral'; s.view_settings.exposure = ev; s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'; s.render.resolution_x = s.render.resolution_y = size; s.render.filepath = path; t = time.time(); bpy.ops.render.render(write_still=True); return round(time.time() - t, 1)
