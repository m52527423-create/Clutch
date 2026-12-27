"""the courtyard: adobe walls, arch, doors, palms, sky. metres, camera at (0,0,1.6) looking +Y"""
import sys; sys.path.insert(0, '/home/claude/blend')
from kit import *
import random, numpy as np
R = random.Random(7)
S = lambda: bpy.context.scene
SUN = (math.radians(47), math.radians(-38))  # elevation, azimuth: from behind the camera on the left
def sun_dir():
    e, a = SUN; return Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e)))
class N:
    """tiny node helper"""
    def __init__(s, m): s.nt = m.node_tree; s.n = s.nt.nodes; s.l = s.nt.links
    def __call__(s, t, ins=None, **kw):
        q = s.n.new('ShaderNode' + t)
        for k, v in kw.items(): setattr(q, k, v)
        for k, v in (ins or {}).items():
            i = q.inputs[k]
            if isinstance(v, bpy.types.NodeSocket): s.l.new(v, i)
            elif isinstance(v, bpy.types.Node): s.l.new(v.outputs[0], i)
            else: i.default_value = v
        return q
    def ramp(s, f, stops, ip='LINEAR'):
        q = s.n.new('ShaderNodeValToRGB'); s.l.new(f if isinstance(f, bpy.types.NodeSocket) else f.outputs[0], q.inputs[0]); e = q.color_ramp; e.interpolation = ip
        while len(e.elements) < len(stops): e.elements.new(.5)
        for x, (p, c) in zip(e.elements, stops): x.position = p; x.color = (*c, 1) if len(c) == 3 else c
        return q
    def mix(s, f, a, b, mode='MIX'):
        q = s.n.new('ShaderNodeMix'); q.data_type = 'RGBA'; q.blend_type = mode
        for i, v in ((0, f), (6, a), (7, b)):
            if isinstance(v, bpy.types.NodeSocket): s.l.new(v, q.inputs[i])
            elif isinstance(v, bpy.types.Node): s.l.new(v.outputs[0] if v.bl_idname != 'ShaderNodeMix' else v.outputs[2], q.inputs[i])
            else: q.inputs[i].default_value = (*v, 1) if isinstance(v, tuple) and len(v) == 3 else v
        return q
    def m(s, op, a, b=0., clamp=False):
        q = s.n.new('ShaderNodeMath'); q.operation = op; q.use_clamp = clamp
        for i, v in ((0, a), (1, b)):
            if isinstance(v, bpy.types.NodeSocket): s.l.new(v, q.inputs[i])
            elif isinstance(v, bpy.types.Node): s.l.new(v.outputs[0], q.inputs[i])
            else: q.inputs[i].default_value = v
        return q
def new(n):
    m = D.materials.new(n); m.use_nodes = True; h = N(m); return m, h, m.node_tree.nodes['Principled BSDF']
def g(v): return (v, v, v)
def plaster(name, base='#C99C66', light='#E0BB86', dark='#9A6C40', seed=0., brick=.62, dirt=1.):
    m, h, b = new(name); geo = h('NewGeometry'); pos = h('VectorMath', {0: geo.outputs['Position'], 1: (seed * 13.7, seed * 7.1, seed * 3.3)}, operation='ADD')
    big = h('TexNoise', {'Vector': pos, 'Scale': .45, 'Detail': 6, 'Roughness': .6}); mid = h('TexNoise', {'Vector': pos, 'Scale': 2.6, 'Detail': 9, 'Roughness': .68, 'Distortion': .5}); fine = h('TexNoise', {'Vector': pos, 'Scale': 26, 'Detail': 8, 'Roughness': .75})
    c = h.mix(h.ramp(big, [(.34, g(0)), (.66, g(1))]), hx(base), hx(light)); c = h.mix(h.ramp(mid, [(.38, g(.75)), (.60, g(0))]), c, hx(dark)); c = h.mix(.35, c, h.ramp(fine, [(.25, g(.35)), (.75, g(.72))]), 'OVERLAY')
    # rain streaks from the top and dirt at the bottom
    st = h('Mapping', {'Vector': pos, 'Scale': (2.6, 2.6, .16)}); sn = h('TexNoise', {'Vector': st, 'Scale': 1.6, 'Detail': 7, 'Roughness': .62}); c = h.mix(h.m('MULTIPLY', h.ramp(sn, [(.52, g(0)), (.72, g(1))]), .42 * dirt), c, tuple(x * .42 for x in hx(dark)))
    sep = h('SeparateXYZ', {0: geo.outputs['Position']}); low = h.m('ADD', sep.outputs[2], h.m('MULTIPLY', h.m('SUBTRACT', mid, .5), 1.6)); c = h.mix(h.ramp(h.m('DIVIDE', low, 1.6), [(.0, g(.62 * dirt)), (.62, g(0))]), c, hx('#6E4A2B'))
    # fallen plaster shows mud bricks
    uv = h('CombineXYZ', {0: h.m('ADD', h('SeparateXYZ', {0: pos}).outputs[0], h('SeparateXYZ', {0: pos}).outputs[1]), 1: sep.outputs[2]}); br = h('TexBrick', {'Vector': uv, 'Color1': (*hx('#A9713F'), 1), 'Color2': (*hx('#8C5A33'), 1), 'Mortar': (*hx('#7A5B3C'), 1), 'Scale': 1., 'Mortar Size': .014, 'Mortar Smooth': .4, 'Brick Width': .42, 'Row Height': .16})
    hn = h('TexNoise', {'Vector': pos, 'Scale': .55, 'Detail': 10, 'Roughness': .62, 'Distortion': .4}); hole = h.ramp(hn, [(brick, g(0)), (brick + .012, g(1))]); rim = h.ramp(hn, [(brick - .03, g(0)), (brick, g(1))])
    c = h.mix(hole, c, h.mix(.5, br, h.ramp(fine, [(.2, g(.3)), (.8, g(.75))]), 'OVERLAY'))
    # cracks
    vd = h('VectorMath', {0: pos, 1: h('VectorMath', {0: h('TexNoise', {'Vector': pos, 'Scale': 2.2, 'Detail': 8}).outputs[1], 1: (.55, .55, .55)}, operation='MULTIPLY')}, operation='ADD'); vo = h('TexVoronoi', {'Vector': vd, 'Scale': .55}, feature='DISTANCE_TO_EDGE'); ck = h.m('MULTIPLY', h.ramp(vo, [(.0, g(1)), (.012, g(0))]), h.ramp(big, [(.46, g(0)), (.56, g(1))])); c = h.mix(h.m('MULTIPLY', ck, .75), c, hx('#4A2F1A'))
    h.l.new(c.outputs[2], b.inputs['Base Color']); b.inputs['Roughness'].default_value = .93; b.inputs['Specular IOR Level'].default_value = .2
    ht = h.m('ADD', h.m('MULTIPLY', mid, .5), h.m('MULTIPLY', fine, .10)); ht = h.m('SUBTRACT', ht, h.m('MULTIPLY', ck, .18)); ht = h.m('SUBTRACT', ht, h.m('MULTIPLY', hole, h.m('ADD', .55, h.m('MULTIPLY', br.outputs[1], .35))))
    bp = h('Bump', {'Height': ht, 'Strength': .85, 'Distance': .07}); h.l.new(bp.outputs[0], b.inputs['Normal']); return m
def wood(name, a='#5A3A22', b_='#2E1C10', axis=2, scale=1.):
    m, h, b = new(name); tc = h('TexCoord'); sc = [14 * scale] * 3; sc[axis] = .9 * scale; mp = h('Mapping', {'Vector': tc.outputs['Object'], 'Scale': tuple(sc)}); n = h('TexNoise', {'Vector': mp, 'Scale': 1.3, 'Detail': 9, 'Roughness': .7, 'Distortion': .6}); oi = h('ObjectInfo')
    c = h.ramp(n, [(.3, hx(b_)), (.7, hx(a))]); hs = h('HueSaturation', {'Color': c, 'Value': h('MapRange', {0: oi.outputs['Random'], 3: .65, 4: 1.35})}); h.l.new(hs.outputs[0], b.inputs['Base Color']); b.inputs['Roughness'].default_value = .78; bp = h('Bump', {'Height': n, 'Strength': .6, 'Distance': .012}); h.l.new(bp.outputs[0], b.inputs['Normal']); return m
def ground():
    m, h, b = new('ground'); geo = h('NewGeometry'); pos = geo.outputs['Position']; big = h('TexNoise', {'Vector': pos, 'Scale': .38, 'Detail': 7, 'Roughness': .6}); fine = h('TexNoise', {'Vector': pos, 'Scale': 34, 'Detail': 8, 'Roughness': .8}); mid = h('TexNoise', {'Vector': pos, 'Scale': 3.2, 'Detail': 8, 'Roughness': .65})
    wv = h('VectorMath', {0: pos, 1: h('VectorMath', {0: h('TexNoise', {'Vector': pos, 'Scale': 1.7, 'Detail': 4}).outputs[1], 1: (.16, .16, 0)}, operation='MULTIPLY')}, operation='ADD'); vo = h('TexVoronoi', {'Vector': wv, 'Scale': 1.55, 'Randomness': .72}, feature='DISTANCE_TO_EDGE', voronoi_dimensions='2D'); vc = h('TexVoronoi', {'Vector': wv, 'Scale': 1.55, 'Randomness': .72}, voronoi_dimensions='2D')
    joint = h.ramp(vo, [(.012, g(1)), (.05, g(0))]); stone = h.mix(h('SeparateColor', {0: vc.outputs[1]}).outputs[0], hx('#A98457'), hx('#C6A376')); stone = h.mix(h.ramp(mid, [(.35, g(.7)), (.62, g(0))]), stone, hx('#80603C'))
    sand = h.mix(h.ramp(mid, [(.3, g(0)), (.7, g(1))]), hx('#B98C58'), hx('#D3AC78')); cover = h.ramp(h.m('ADD', big, h.m('MULTIPLY', h.m('SUBTRACT', mid, .5), .35)), [(.44, g(0)), (.56, g(1))]); cv = h.m('MAXIMUM', cover, joint)
    c = h.mix(cv, stone, sand); c = h.mix(.45, c, h.ramp(fine, [(.25, g(.3)), (.75, g(.75))]), 'OVERLAY'); h.l.new(c.outputs[2], b.inputs['Base Color']); b.inputs['Roughness'].default_value = .95; b.inputs['Specular IOR Level'].default_value = .2
    ht = h.m('ADD', h.m('MULTIPLY', h.m('SUBTRACT', 1., cv), .30), h.m('ADD', h.m('MULTIPLY', mid, .28), h.m('MULTIPLY', fine, .09))); bp = h('Bump', {'Height': ht, 'Strength': .8, 'Distance': .07}); h.l.new(bp.outputs[0], b.inputs['Normal']); return m
def simple(n, c, rough=.8, metal=0., var=.25, bump=0.):
    m, h, b = new(n); geo = h('NewGeometry'); no = h('TexNoise', {'Vector': geo.outputs['Position'], 'Scale': 5, 'Detail': 8, 'Roughness': .7}); k = h.mix(h.ramp(no, [(.3, g(1)), (.7, g(0))]), hx(c), tuple(x * (1 - var * 2) for x in hx(c))); h.l.new(k.outputs[2], b.inputs['Base Color']); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if bump: bp = h('Bump', {'Height': no, 'Strength': bump, 'Distance': .02}); h.l.new(bp.outputs[0], b.inputs['Normal'])
    return m
def box(x0, x1, y0, y1, z0, z1, m=None, name='box'):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); me = D.meshes.new(name); bm.to_mesh(me); bm.free(); o = D.objects.new(name, me); S().collection.objects.link(o); o.location = ((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); o.scale = (x1 - x0, y1 - y0, z1 - z0)
    if m: me.materials.append(m)
    bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.object.transform_apply(location=False, rotation=False, scale=True); o.select_set(False); return o
def arch(x, y0, y1, w, h, name='arch', axis='y'):
    """a cutter: door with a round top, through y0..y1 (or along x)"""
    bm = bmesh.new(); r = w / 2; pts = [(-r, -.5), (r, -.5)] + [(r * math.cos(a), h - r + r * math.sin(a)) for a in [math.pi * i / 20 for i in range(21)]]; A = [bm.verts.new((px, 0, pz)) for px, pz in pts]; B = [bm.verts.new((px, 1, pz)) for px, pz in pts]; n = len(pts); bm.faces.new(A); bm.faces.new(B[::-1]); [bm.faces.new((A[i], B[i], B[(i + 1) % n], A[(i + 1) % n])) for i in range(n)]; bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = D.meshes.new(name); bm.to_mesh(me); bm.free(); o = D.objects.new(name, me); S().collection.objects.link(o); o.scale = (1, y1 - y0, 1)
    if axis == 'y': o.location = (x, y0, 0)
    else: o.location = (y0, x, 0); o.rotation_euler = (0, 0, -math.pi / 2)
    return o
def adobe(parts, cuts, m, name, vox=.075, rough=.05):
    """boxes joined, openings cut, everything softened like hand made clay"""
    base = parts[0]
    for p in parts[1:]:
        q = base.modifiers.new('u', 'BOOLEAN'); q.operation = 'UNION'; q.object = p; q.solver = 'EXACT'
    for c in cuts:
        q = base.modifiers.new('d', 'BOOLEAN'); q.operation = 'DIFFERENCE'; q.object = c; q.solver = 'EXACT'
    q = base.modifiers.new('r', 'REMESH'); q.mode = 'VOXEL'; q.voxel_size = vox; q.use_smooth_shade = True
    q = base.modifiers.new('s', 'SMOOTH'); q.factor = .5; q.iterations = 2
    for sc, st in ((1.6, rough * 1.3), (.35, rough * .5)):
        t = D.textures.new(name + str(sc), 'CLOUDS'); t.noise_scale = sc; t.noise_depth = 3; q = base.modifiers.new('n', 'DISPLACE'); q.texture = t; q.strength = st; q.mid_level = .5; q.texture_coords = 'GLOBAL'
    dg = bpy.context.evaluated_depsgraph_get(); me = D.meshes.new_from_object(base.evaluated_get(dg)); o = D.objects.new(name, me); o.matrix_world = base.matrix_world.copy(); S().collection.objects.link(o); me.materials.clear(); me.materials.append(m)
    for p in parts + cuts: D.objects.remove(p)
    return o
def planks(x0, x1, z0, z1, y, m, n=6, face='y', gap=.012, th=.05, tilt=0):
    """a board door / shutter, returns the objects"""
    L = []; w = (x1 - x0) / n
    for i in range(n):
        a, b = x0 + i * w + gap / 2, x0 + (i + 1) * w - gap / 2; j = R.uniform(-.008, .008)
        o = box(a, b, y + j, y + th + j, z0, z1 + R.uniform(-.015, .01), m, 'plank') if face == 'y' else box(y + j, y + th + j, a, b, z0, z1 + R.uniform(-.015, .01), m, 'plank'); bevel(o, .006, 2); L.append(o)
    for z in (z0 + (z1 - z0) * .16, z0 + (z1 - z0) * .84):
        o = box(x0 + .02, x1 - .02, y - .035, y, z - .06, z + .06, m, 'rail') if face == 'y' else box(y - .035, y, x0 + .02, x1 - .02, z - .06, z + .06, m, 'rail'); bevel(o, .006, 2); L.append(o)
    return L
def window(x, z, w, h, y, wd, dark, face='y', shut=None, sgn=1):
    """frame, lattice, dark room behind"""
    def bx(a0, a1, d0, d1, z0, z1, m):
        o = box(a0, a1, y + d0, y + d1, z0, z1, m, 'win') if face == 'y' else box(y + min(d0 * sgn, d1 * sgn), y + max(d0 * sgn, d1 * sgn), a0, a1, z0, z1, m, 'win'); bevel(o, .006, 2); return o
    bx(x - w / 2 - .1, x + w / 2 + .1, .34, .40, z - .1, z + h + .1, dark); t = .07
    for a0, a1, z0, z1 in ((x - w / 2 - .02, x + w / 2 + .02, z + h - t, z + h + .02), (x - w / 2 - .02, x + w / 2 + .02, z - .02, z + t), (x - w / 2 - .02, x - w / 2 + t, z, z + h), (x + w / 2 - t, x + w / 2 + .02, z, z + h), (x - t / 2, x + t / 2, z, z + h)): bx(a0, a1, .14, .24, z0, z1, wd)
    n = max(3, int(h / .22))
    for i in range(1, n): bx(x - w / 2, x + w / 2, .18, .21, z + h * i / n - .014, z + h * i / n + .014, wd)
    bx(x - w / 2 - .14, x + w / 2 + .14, -.10, .16, z - .10, z - .01, wd)
def frond(L, droop, m, name, w=.42):
    """a palm leaf along +X that bends down, with two rows of narrow blades"""
    bm = bmesh.new(); n = 46; P = []
    for i in range(n + 1):
        t = i / n; P.append(Vector((L * (t - .16 * droop * t * t), 0, L * (.42 * t - droop * t * t))))
    for i in range(n):
        a, b = P[i], P[i + 1]; r = .022 * (1 - i / n) + .004; q = [bm.verts.new(a + Vector((0, -r, 0))), bm.verts.new(a + Vector((0, r, 0))), bm.verts.new(b + Vector((0, r, 0))), bm.verts.new(b + Vector((0, -r, 0)))]; bm.faces.new(q)
        if i < 5: continue
        t = i / n; ln = w * L * .62 * math.sin(math.pi * min(1, .16 + t * .86)) ** .7; T = (b - a).normalized()
        for s in (-1, 1):
            d = (T * R.uniform(.55, .85) + Vector((0, s, 0)) + Vector((0, 0, R.uniform(-.55, -.05)))).normalized(); up = T * .020; tip = a + d * ln * R.uniform(.82, 1.05) + Vector((0, 0, -.16 * ln)); md = a + d * ln * .5 + Vector((0, 0, .03))
            v = [bm.verts.new(a - up), bm.verts.new(a + up), bm.verts.new(md + up * 1.25), bm.verts.new(md - up * 1.25), bm.verts.new(tip)]; bm.faces.new((v[0], v[1], v[2], v[3])); bm.faces.new((v[3], v[2], v[4]))
    me = D.meshes.new(name); bm.to_mesh(me); bm.free(); me.materials.append(m); return me
def palm(x, y, h, lean, leaf, trunk, L=2.6, n=26, z=0):
    top = Vector((x + lean[0], y + lean[1], z + h)); pts = [(x + lean[0] * t * t, y + lean[1] * t * t, z + h * t) for t in [i / 5 for i in range(6)]]; tube('trunk', pts, .17, trunk, radii=[1.35, 1.0, .92, .88, .9, 1.0])
    for i in range(n):
        a = i * 2.39996 + R.uniform(-.2, .2); up = i / n; me = frond(L * R.uniform(.82, 1.06), .30 + .85 * up + R.uniform(-.06, .1), leaf, 'fr'); o = D.objects.new('fr', me); S().collection.objects.link(o); o.location = top; o.rotation_euler = (R.uniform(-.25, .25), math.radians(-34 + 62 * up + R.uniform(-8, 8)), a)
def bush(x, y, z, r, leaf, n=26):
    for i in range(n):
        me = frond(r * R.uniform(.7, 1.1), R.uniform(.25, .75), leaf, 'bs', .5); o = D.objects.new('bs', me); S().collection.objects.link(o); o.location = (x + R.uniform(-.12, .12), y + R.uniform(-.12, .12), z); o.rotation_euler = (R.uniform(-.3, .3), math.radians(R.uniform(-62, -8)), i * 2.4)
def leafmat(n, a, b_):
    m, h, b = new(n); oi = h('ObjectInfo'); c = h.mix(oi.outputs['Random'], hx(a), hx(b_)); h.l.new(c.outputs[2], b.inputs['Base Color']); b.inputs['Roughness'].default_value = .5; tr = h('BsdfTranslucent', {0: (*[min(1, x * 1.6) for x in hx(a)], 1)}); mx = h('MixShader', {0: .30, 1: b.outputs[0], 2: tr.outputs[0]}); h.l.new(mx.outputs[0], h.n['Material Output'].inputs[0]); return m
def sky(clouds=True, strength=.17):
    w = D.worlds.new('w'); S().world = w; w.use_nodes = True; h = N(w); bg = h.n['Background']; e, a = SUN; sk = h('TexSky', {}); sk.sky_type = 'MULTIPLE_SCATTERING'; sk.sun_disc = False; sk.sun_elevation = e; sk.sun_rotation = math.pi - a if False else math.pi + a; sk.air_density = 1.0; sk.aerosol_density = .9; sk.ozone_density = 3.2
    tc = h('TexCoord'); sp = h('SeparateXYZ', {0: tc.outputs['Generated']}); z = h.m('MAXIMUM', sp.outputs[2], .045); u = h('CombineXYZ', {0: h.m('DIVIDE', sp.outputs[0], h.m('ADD', z, .10)), 1: h.m('DIVIDE', sp.outputs[1], h.m('ADD', z, .10))})
    n = h('TexNoise', {'Vector': h('Mapping', {'Vector': u, 'Location': (3.1, 1.4, 0), 'Scale': (.62, .95, 1)}), 'Scale': 1.0, 'Detail': 12, 'Roughness': .57, 'Distortion': .35}); n2 = h('TexNoise', {'Vector': h('Mapping', {'Vector': u, 'Location': (.4, 7.7, 0), 'Rotation': (0, 0, .5), 'Scale': (.34, 1.9, 1)}), 'Scale': 1.2, 'Detail': 10, 'Roughness': .62, 'Distortion': .6})
    cu = h.ramp(n, [(.50, g(0)), (.66, g(1))], 'EASE'); ci = h.m('MULTIPLY', h.ramp(n2, [(.48, g(0)), (.85, g(1))]), .45); d = h.m('MAXIMUM', cu, ci); fade = h.ramp(sp.outputs[2], [(.02, g(.25)), (.22, g(1))]); shade = h.mix(h.ramp(n, [(.6, g(0)), (.86, g(1))]), (8.6, 8.5, 8.5), (6.0, 6.2, 6.7))
    skc = h('HueSaturation', {'Color': sk.outputs[0], 'Saturation': 1.38, 'Value': .86}); c = h.mix(h.m('MULTIPLY', d, fade), skc.outputs[0], shade) if clouds else sk
    h.l.new(c.outputs[2] if clouds else sk.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = strength; return w
def sunlamp(e=4.6):
    l = D.lights.new('sun', 'SUN'); l.energy = e; l.angle = math.radians(.55); l.color = (1, .90, .76); o = D.objects.new('sun', l); S().collection.objects.link(o); o.rotation_euler = sun_dir().to_track_quat('Z', 'Y').to_euler(); return o
def cam(W=1400, H=800, f=872, pitch=12.5, pos=(0, 0, 1.6)):
    c = D.cameras.new('cam'); c.sensor_width = 36; c.lens = 36 * f / W; o = D.objects.new('cam', c); S().collection.objects.link(o); o.location = pos; o.rotation_euler = (math.radians(90 + pitch), 0, 0); S().camera = o; S().render.resolution_x = W; S().render.resolution_y = H; S().render.resolution_percentage = 100; return o
def yard():
    pa = plaster('pa', seed=1); pb = plaster('pb', '#BF8F58', '#D9B07A', '#8C5F36', 2, .60); pc = plaster('pc', '#D1A873', '#E8C894', '#A67B4C', 3, .66); pd = plaster('pd', '#B98A58', '#D0A672', '#87593200'[:7], 5, .58)
    wd = wood('wd'); wh = wood('wh', '#6B4A2E', '#38241500'[:7], 0); wy = wood('wy', '#6B4A2E', '#382415', 1); blue = wood('blue', '#3E6E78', '#234048', 2); dk = simple('dark', '#120C08', .9)
    # ground
    bpy.ops.mesh.primitive_grid_add(x_subdivisions=200, y_subdivisions=200, size=60, location=(0, 18, 0)); gr = bpy.context.object; gr.name = 'ground'; gr.data.materials.append(ground()); t = D.textures.new('gt', 'CLOUDS'); t.noise_scale = 2.4; q = gr.modifiers.new('n', 'DISPLACE'); q.texture = t; q.strength = .10; q.texture_coords = 'GLOBAL'
    # back wall with the arch
    adobe([box(-8.4, 9.4, 17, 18.6, -.5, 6.2), box(-8.5, 9.5, 16.86, 17.2, 5.75, 6.75), box(1.2, 6.4, 16.8, 17.3, -.5, 5.0)], [arch(3.8, 16, 19.5, 2.7, 3.7), box(-.95, .15, 16, 17.45, 2.8, 4.3), box(-4.3, -3.2, 16, 17.45, 2.8, 4.3), box(6.9, 7.9, 16, 17.45, 2.8, 4.3), box(2.3, 5.3, 16, 17.0, 4.15, 4.6)], pa, 'back')
    for x in (-.4, -3.75, 7.4): window(x, 2.8, 1.1 if x < 5 else 1.0, 1.5, 17.0, wd, dk)
    for i in range(13): x = -7.8 + i * 1.33; o = tube('beam', [(x, 16.35 + R.uniform(-.08, .08), 5.35), (x, 17.4, 5.38)], .095, wy)
    # street behind the arch, lit
    adobe([box(1.0, 7.2, 25, 26, -.5, 7.6)], [arch(4.6, 24, 27, 1.3, 2.5), box(2.6, 3.4, 24, 25.4, 3.4, 4.5)], pc, 'street', .09); adobe([box(1.0, 2.0, 18.5, 25.2, -.5, 5.4)], [], pb, 'street2', .09); planks(4.0, 5.2, 0, 2.4, 25.35, blue, 6)
    # left house: long side wall going away from the camera
    adobe([box(-10.5, -6.6, 2.5, 13.6, -.5, 4.7), box(-10.6, -6.48, 2.4, 13.75, 4.35, 5.15), box(-10.5, -7.6, 13, 17.5, -.5, 7.6), box(-10.6, -7.48, 12.9, 17.6, 7.2, 8.0), box(-7.2, -6.1, 6.2, 6.9, -.5, 3.3)], [arch(10.6, -7.4, -5.8, 1.5, 2.75, axis='x'), box(-7.05, -6, 7.7, 8.7, 1.7, 3.0), box(-8.1, -7, 14.5, 15.4, 4.6, 6.1)], pb, 'left')
    planks(9.95, 11.25, 0, 2.7, -7.0, blue, 6, 'x'); window(8.2, 1.7, 1.0, 1.3, -6.6, wd, dk, 'x', sgn=-1); window(14.95, 4.6, .9, 1.5, -7.6, wd, dk, 'x', sgn=-1)
    for i in range(8): y = 3.4 + i * 1.35; tube('beam', [(-6.1 + R.uniform(-.06, .06), y, 4.0), (-7, y, 4.02)], .085, wh)
    # a high block with a dome far behind and a tower
    adobe([box(-7.5, -2.2, 23, 28, -.5, 9.4), box(-7.6, -2.1, 22.9, 28.1, 9.0, 9.8)], [box(-6.3, -5.4, 22, 23.5, 6.6, 8.2), box(-4.4, -3.5, 22, 23.5, 6.6, 8.2)], pc, 'far', .1)
    for x in (-5.85, -3.95): window(x, 6.6, .9, 1.6, 23, wd, dk)
    wt_ = wood('tank', '#7A5636', '#3E2817', 2, .8); lathe('tank', [(0, 11.0, 'c'), (1.35, 11.0, 'c'), (1.38, 12.2), (1.32, 13.4, 'c'), (0, 13.4)], wt_, 40, n=1).location = (-4.9, 25.4, 0); lathe('tankr', [(1.55, 13.35, 'c'), (0, 14.4)], simple('tin', '#6E6A62', .5, .6, .3, .3), 40, n=1).location = (-4.9, 25.4, 0)
    for z in (11.3, 12.2, 13.1): torus('hoop', 1.385, .022, D.materials['tin'], None, (-4.9, 25.4, z))
    for x in (-5.8, -4.0):
        for y in (24.5, 26.3): tube('leg', [(x, y, 9.6), (x * .98 - .1, y, 11.05)], .08, wd)
    # right house, taller, with a balcony
    adobe([box(7.2, 12.5, 7.0, 17.6, -.5, 7.0), box(7.08, 12.6, 6.9, 17.7, 6.6, 7.5), box(6.5, 8.0, 3.0, 7.4, -.5, 3.4), box(6.4, 8.1, 2.9, 7.5, 3.1, 3.65)], [arch(9.2, 6.3, 8.0, 1.5, 2.7, axis='x'), box(6.6, 7.65, 11.6, 13.1, 3.6, 5.9), box(6.6, 7.65, 8.6, 9.6, 4.1, 5.5), box(6.6, 7.65, 14.4, 15.3, 1.4, 2.7)], pd, 'right')
    planks(8.45, 9.95, 0, 2.7, 7.55, wd, 7, 'x'); window(9.1, 4.1, 1.0, 1.4, 7.2, wd, dk, 'x'); window(14.85, 1.4, .9, 1.3, 7.2, wd, dk, 'x'); window(12.35, 3.65, 1.4, 2.2, 7.2, wd, dk, 'x')
    bal = [box(6.15, 7.3, 11.0, 13.7, 3.42, 3.56, wy)] + [box(6.17, 6.27, y - .05, y + .05, 3.5, 4.55, wd) for y in (11.05, 11.95, 12.8, 13.65)] + [box(6.15, 6.29, 11.0, 13.7, 4.5, 4.6, wy)] + [box(6.2, 6.24, 11.05 + i * .13, 11.09 + i * .13, 3.56, 4.5, wd) for i in range(20)] + [box(6.2, 7.3, y, y + .12, 3.28, 3.42, wh) for y in (11.2, 12.3, 13.4)]
    for o in bal: bevel(o, .008, 2)
    # awning over the left door
    cl = simple('cloth', '#8A3B22', .9, var=.2); bm = bmesh.new(); V = [[bm.verts.new((-6.6 + 1.7 * i / 14, 9.5 + 2.2 * j / 24, 3.35 - .55 * i / 14 + .05 * math.sin(j * 1.05) * (i / 14) - .08 * math.sin(math.pi * i / 14))) for j in range(25)] for i in range(15)]
    for i in range(14):
        for j in range(24): bm.faces.new((V[i][j], V[i + 1][j], V[i + 1][j + 1], V[i][j + 1]))
    me = D.meshes.new('aw'); bm.to_mesh(me); bm.free(); me.materials.append(cl); o = D.objects.new('aw', me); S().collection.objects.link(o); [setattr(p, 'use_smooth', True) for p in me.polygons]
    for y in (9.55, 11.65): tube('pole', [(-4.95, y, 0), (-4.93, y, 2.86)], .04, wd)
    # palms and plants
    lf = leafmat('leaf', '#4C6B2A', '#6F8436'); tk = simple('trunk', '#6A4C31', .95, var=.3, bump=1.); palm(8.4, 21.2, 9.6, (-.6, .3), lf, tk, 3.3); palm(.3, 21.4, 8.9, (.7, .2), lf, tk, 3.0); palm(11.2, 23.5, 11.6, (.6, 0), lf, tk, 3.4); palm(-10.6, 20.5, 11.4, (.5, 0), lf, tk, 3.0)
    lathe('pot', [(0, 0, 'c'), (.30, 0, 'c'), (.42, .35), (.46, .62), (.40, .70, 'c'), (.34, .68, 'c'), (.33, .55, 'c'), (0, .55)], simple('clay', '#9A5733', .85, var=.15, bump=.2), 48).location = (5.7, 14.6, 0); bush(5.7, 14.6, .55, 1.15, lf); lathe('pot2', [(0, 0, 'c'), (.22, 0, 'c'), (.40, .3), (.36, .62), (.20, .78), (.24, .86, 'c'), (.18, .85, 'c'), (0, .6)], D.materials['clay'], 48).location = (-4.7, 14.9, 0)
    adobe([box(-6.7, -2.6, 15.3, 17.2, -.5, .75)], [], pd, 'bed', .05, .03); [bush(x, y, .72, r, lf, 20) for x, y, r in ((-5.9, 16.1, 1.1), (-4.4, 16.3, .95), (-3.2, 16.0, .8))]
    # crates, barrels
    cw = wood('cw', '#8A6A45', '#4F3820', 0)
    def crate(x, y, z, s, a):
        L = [box(-s / 2 + .02, s / 2 - .02, -s / 2 + .02, s / 2 - .02, .02, s - .02, cw)]
        for sx in (-1, 1):
            for sy in (-1, 1): L.append(box(sx * s / 2 - .045, sx * s / 2 + .045, sy * s / 2 - .045, sy * s / 2 + .045, 0, s, wd))
        for zz in (.05, s - .05):
            for q in (-1, 1): L += [box(-s / 2, s / 2, q * s / 2 - .03, q * s / 2 + .03, zz - .05, zz + .05, cw), box(q * s / 2 - .03, q * s / 2 + .03, -s / 2, s / 2, zz - .05, zz + .05, cw)]
        e = D.objects.new('cr', None); S().collection.objects.link(e); e.location = (x, y, z); e.rotation_euler = (0, 0, a)
        for o in L: bevel(o, .008, 2); o.parent = e
    crate(6.0, 11.6, 0, 1.05, .2); crate(5.9, 12.9, 0, .95, -.15); crate(6.05, 11.9, 1.05, .8, .5); crate(-5.9, 13.0, 0, 1.0, -.3)
    ms = simple('rust', '#5C3A27', .6, .4, .3, .4)
    for x, y in ((-5.6, 7.6), (-5.75, 8.35)): lathe('bar', [(0, 0, 'c'), (.29, 0, 'c'), (.30, .28), (.315, .30), (.30, .32), (.30, .58), (.315, .60), (.30, .62), (.30, .9, 'c'), (.28, .9, 'c'), (.28, .87, 'c'), (0, .87)], ms, 48, n=1).location = (x, y, 0)
    # ropes with cables across the yard, antenna
    ck = simple('cable', '#15110E', .7)
    for a, b_, s in (((-6.6, 12.8, 4.9), (7.2, 15.6, 6.4), .9), ((-7.6, 15.5, 7.3), (7.2, 10.6, 6.9), .7)):
        a, b_ = Vector(a), Vector(b_); tube('cab', [tuple(a.lerp(b_, t) - Vector((0, 0, 4 * s * t * (1 - t)))) for t in [i / 8 for i in range(9)]], .013, ck)
    for x, y, z, hh in ((-9.0, 15.5, 8.0, 2.3), (8.7, 12.5, 7.4, 2.0)):
        tube('ant', [(x, y, z - .3), (x, y, z + hh)], .022, ck)
        for k in range(5): w = .55 - .06 * k; tube('an', [(x - w, y, z + hh - .1 - k * .22), (x + w, y, z + hh - .1 - k * .22)], .011, ck)
    for i in range(70):  # pebbles
        ball('peb', R.uniform(.015, .055), (R.uniform(-6, 6), R.uniform(5, 16), .0), D.materials['clay'] if i % 9 == 0 else D.materials['peb'] if 'peb' in D.materials else simple('peb', '#A98A62', .95), sc=(1, R.uniform(.7, 1.2), .7), sub=2)
def cycles(spp, transparent=False, bounces=5):
    s = S(); s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'; s.cycles.samples = spp; s.cycles.use_denoising = True; s.cycles.max_bounces = bounces; s.cycles.diffuse_bounces = min(4, bounces); s.cycles.caustics_reflective = s.cycles.caustics_refractive = False; s.render.film_transparent = transparent; s.view_settings.view_transform = 'AgX'; s.view_settings.look = 'AgX - Medium High Contrast'; s.cycles.use_adaptive_sampling = True; s.cycles.adaptive_threshold = .02; s.render.use_persistent_data = True
if __name__ == '__main__':
    reset(); yard(); sky(); sunlamp(); cam(); cycles(int(sys.argv[2]) if len(sys.argv) > 2 else 24); S().render.resolution_percentage = int(sys.argv[1]) if len(sys.argv) > 1 else 50; S().render.filepath = '/home/claude/drop/out/env.png'; t = time.time(); bpy.ops.render.render(write_still=True); print('render', round(time.time() - t, 1), 'tris', sum(len(o.data.polygons) for o in D.objects if o.type == 'MESH'))
