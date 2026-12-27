"""the supply crate of Clutch: steel body, tarp (cloth sim), straps, logo. origin = middle of the bottom, front = -Y"""
from env import *
CW, CD, CH = 2.10, 1.62, 1.42
F = '/home/claude/drop/fonts/chakra-petch-latin-700-normal.ttf'
def paint(name, c, rough=.42, worn=.60, under='#6A6D72', metal=0.):
    """painted steel with chips, dust and scratches (object space)"""
    m, h, b = new(name); tc = h('TexCoord'); p = tc.outputs['Object']; n = h('TexNoise', {'Vector': p, 'Scale': 7, 'Detail': 12, 'Roughness': .72, 'Distortion': .4}); f = h('TexNoise', {'Vector': p, 'Scale': 60, 'Detail': 6, 'Roughness': .7}); big = h('TexNoise', {'Vector': p, 'Scale': 1.7, 'Detail': 8, 'Roughness': .6})
    bv = h('Bevel', {0: .022}, samples=6); dt = h('VectorMath', {0: bv.outputs[0], 1: h('NewGeometry').outputs['Normal']}, operation='DOT_PRODUCT'); edge = h.m('SUBTRACT', 1., dt.outputs['Value']); ch = h.ramp(h.m('ADD', h.m('MULTIPLY', edge, 1.8), n), [(worn + .06, g(0)), (worn + .085, g(1))])
    sm = h('Mapping', {'Vector': p, 'Scale': (3, 3, 70), 'Rotation': (.3, .5, .2)}); sc = h.ramp(h('TexNoise', {'Vector': sm, 'Scale': 1.6, 'Detail': 3}), [(.74, g(0)), (.78, g(1))]); col = h.mix(h.ramp(big, [(.3, g(0)), (.7, g(1))]), tuple(x * .80 for x in hx(c)), hx(c)); col = h.mix(h.m('MULTIPLY', sc, .35), col, tuple(min(1, x * 1.5 + .04) for x in hx(c)))
    ug = h.mix(h.ramp(f, [(.4, g(0)), (.6, g(1))]), hx('#3C2A20'), hx(under)); col = h.mix(ch, col, ug); up = h('SeparateXYZ', {0: h('NewGeometry').outputs['Normal']}); z = h('SeparateXYZ', {0: p}); dust = h.m('ADD', h.m('MULTIPLY', h.ramp(up.outputs[2], [(.3, g(0)), (1, g(1))]), .35), h.m('MULTIPLY', h.ramp(big, [(.45, g(0)), (.8, g(1))]), .22)); col = h.mix(dust, col, hx('#B08A5C')); h.l.new(col.outputs[2], b.inputs['Base Color'])
    h.l.new(h.m('ADD', h.m('MULTIPLY', ch, metal or .8), metal, True).outputs[0], b.inputs['Metallic']); h.l.new(h.m('ADD', rough - .1, h.m('ADD', h.m('MULTIPLY', n, .25), h.m('MULTIPLY', dust, .5))).outputs[0], b.inputs['Roughness']); bp = h('Bump', {'Height': h.m('SUBTRACT', h.m('MULTIPLY', f, .10), h.m('MULTIPLY', ch, .5)), 'Strength': .5, 'Distance': .004, 'Normal': None} if 0 else {'Height': h.m('SUBTRACT', h.m('MULTIPLY', f, .10), h.m('MULTIPLY', ch, .5)), 'Strength': .5, 'Distance': .004}); h.l.new(bp.outputs[0], b.inputs['Normal']); return m
def fabric(name, c, scale=240, rough=.9, dust=.25, sheen=.3):
    m, h, b = new(name); p = h('TexCoord').outputs['Object']; w = h('TexNoise', {'Vector': p, 'Scale': scale, 'Detail': 2}); n = h('TexNoise', {'Vector': p, 'Scale': 2.4, 'Detail': 9, 'Roughness': .65}); col = h.mix(h.ramp(n, [(.3, g(1)), (.7, g(0))]), hx(c), tuple(x * .62 for x in hx(c))); up = h('SeparateXYZ', {0: h('NewGeometry').outputs['Normal']}); col = h.mix(h.m('MULTIPLY', h.ramp(up.outputs[2], [(.2, g(0)), (1, g(1))]), h.m('MULTIPLY', n, dust * 1.8)), col, hx('#B08A5C')); h.l.new(col.outputs[2], b.inputs['Base Color']); b.inputs['Roughness'].default_value = rough; b.inputs['Sheen Weight'].default_value = sheen; bp = h('Bump', {'Height': w, 'Strength': .25, 'Distance': .002}); h.l.new(bp.outputs[0], b.inputs['Normal']); return m
def glow(name, c, e):
    m, h, b = new(name); b.inputs['Base Color'].default_value = (*hx(c), 1); b.inputs['Emission Color'].default_value = (*hx(c), 1); b.inputs['Emission Strength'].default_value = e; return m
def text(s, size, m, x, z, y, ext=.006, parent=None, align='LEFT', sp=1.):
    cu = D.curves.new(s, 'FONT'); cu.body = s; cu.font = D.fonts.load(F, check_existing=True); cu.size = size; cu.extrude = ext; cu.align_x = align; cu.space_character = sp; cu.bevel_depth = .0015; o = add('t' + s, cu, m, parent); o.location = (x, y, z); o.rotation_euler = (math.radians(90), 0, 0); return o
def tarp_mesh():
    """simulate once, keep in tarp.npz"""
    f = '/home/claude/drop/tarp.npz'
    import os
    if not os.path.exists(f):
        o = box(-CW / 2 - .01, CW / 2 + .01, -CD / 2 - .01, CD / 2 + .01, 0, CH + .02, None, 'col'); o2 = box(-.42, .30, -.35, .35, CH, CH + .17, None, 'col2'); bevel(o, .03, 3); bevel(o2, .05, 3); L = [o, o2]
        for c in L: bpy.context.view_layer.objects.active = c; q = c.modifiers.new('c', 'COLLISION'); c.collision.thickness_outer = .012; c.collision.cloth_friction = 25
        nx, ny = 132, 116; bpy.ops.mesh.primitive_grid_add(x_subdivisions=nx, y_subdivisions=ny, size=1, location=(0.02, .01, CH + .24)); c = bpy.context.object; c.scale = (CW + .98, CD + .92, 1); c.rotation_euler = (0, 0, .035); bpy.ops.object.transform_apply(rotation=True, scale=True, location=True); rn = np.random.default_rng(3)
        for v in c.data.vertices: v.co.z += float(rn.normal(0, .004)) + .02 * math.sin(v.co.x * 3.1) * math.sin(v.co.y * 2.3)
        q = c.modifiers.new('cloth', 'CLOTH'); s = q.settings; s.quality = 9; s.mass = .35; s.tension_stiffness = s.compression_stiffness = 22; s.shear_stiffness = 12; s.bending_stiffness = .9; s.air_damping = 1.2; s.tension_damping = 12; q.collision_settings.collision_quality = 4; q.collision_settings.distance_min = .008; q.collision_settings.use_self_collision = True; q.collision_settings.self_distance_min = .008; q.point_cache.frame_end = 90
        for fr in range(1, 91): S().frame_set(fr)
        dg = bpy.context.evaluated_depsgraph_get(); me = D.meshes.new_from_object(c.evaluated_get(dg)); v = np.array([tuple(x.co) for x in me.vertices]); np.savez(f, v=v, f=np.array([tuple(p.vertices) for p in me.polygons])); print('tarp', v.min(0), v.max(0)); [D.objects.remove(k) for k in L + [c]]; S().frame_set(1)
    d = np.load(f); me = D.meshes.new('tarp'); me.from_pydata(d['v'].tolist(), [], d['f'].tolist()); return me
def crate_model():
    root = D.objects.new('crate', None); S().collection.objects.link(root); L = []
    red = paint('body', '#E8480A', .40, .62); blk = paint('frame', '#15161A', .45, .64, '#85888E'); st = paint('steel', '#4A4D53', .38, .66, '#9A9DA3', .7); wt = simple('white', '#F2F2F0', .5, var=.04); led = glow('led', '#FF6A1A', 5.); tr = fabric('tarpm', '#1B1D22', 200, .82, .35); sb = fabric('strap', '#0F1013', 420, .75, .12); se = fabric('strapo', '#FF5A12', 420, .75, .1)
    def B(x0, x1, y0, y1, z0, z1, m, bv=.012, n=3): o = box(x0, x1, y0, y1, z0, z1, m, 'cb'); bevel(o, bv, n); o.parent = root; L.append(o); return o
    w, d, H = CW / 2, CD / 2, CH; t = .10
    B(-w + .05, w - .05, -d + .05, d - .05, .14, H - .02, red, .004)
    # corrugated walls
    k = 15; pw = (CW - 2 * t) / k
    for i in range(k):
        x = -w + t + pw * (i + .5)
        for s in (-1, 1): B(x - pw * .30, x + pw * .30, min(s * (d - .055), s * (d - .012)), max(s * (d - .055), s * (d - .012)), .20, H - .08, red, .014, 3)
    k = 11; pw = (CD - 2 * t) / k
    for i in range(k):
        y = -d + t + pw * (i + .5)
        for s in (-1, 1): B(min(s * (w - .055), s * (w - .012)), max(s * (w - .055), s * (w - .012)), y - pw * .30, y + pw * .30, .20, H - .08, red, .014, 3)
    # frame
    for sx in (-1, 1):
        for sy in (-1, 1): B(sx * w - t * (sx > 0), sx * w + t * (sx < 0), sy * d - t * (sy > 0), sy * d + t * (sy < 0), .06, H, blk, .016)
    for z0, z1 in ((.10, .22), (H - .11, H)):
        for s in (-1, 1): B(-w, w, s * d - .085 * (s > 0), s * d + .085 * (s < 0), z0, z1, blk, .014); B(s * w - .085 * (s > 0), s * w + .085 * (s < 0), -d, d, z0, z1, blk, .014)
    # corner castings with holes, orange marks
    for sx in (-1, 1):
        for sy in (-1, 1):
            for z in (.06, H - .17):
                B(sx * (w + .018) - .19 * (sx > 0), sx * (w + .018) + .19 * (sx < 0), sy * (d + .018) - .19 * (sy > 0), sy * (d + .018) + .19 * (sy < 0), z, z + .19, st, .02, 4)
                o = lathe('hole', [(0, 0, 'c'), (.042, 0, 'c'), (.042, .012, 'c'), (0, .012)], D.materials.get('hole') or simple('hole', '#060607', .9), 32, root, 1); o.location = (sx * (w + .018 - .095), sy * (d + .018) + (0 if sy > 0 else -.0), z + .095); o.rotation_euler = (math.radians(90 if sy < 0 else -90), 0, 0); L.append(o)
    # skids
    for x in (-.72, 0, .72): B(x - .09, x + .09, -d - .02, d + .02, 0, .11, st, .012)
    # front plate with the name
    y = -d - .012; B(-.80, .80, y - .012, -d + .03, .30, .93, blk, .02, 4)
    for x in (-.755, .755):
        for z in (.345, .885): o = lathe('bolt', [(0, 0, 'c'), (.020, 0, 'c'), (.020, .008), (.012, .014), (0, .015)], st, 20, root, 3); o.location = (x, y - .012, z); o.rotation_euler = (math.radians(90), 0, 0); L.append(o)
    lg = logo(wt, .50, root, .004, .002); lg.location = (-.475, y - .017, .615); L.append(lg); L += [text('CLUTCH', .285, wt, -.165, .635, y - .015, .005, root), text('FACEIT', .285, se, -.165, .405, y - .015, .005, root)]
    # led line under the lid, side plates
    for s in (-1, 1): L.append(B(-w + .2, w - .2, min(s * (d + .001), s * (d - .02)), max(s * (d + .001), s * (d - .02)), .235, .25, led, .003, 1))
    for s in (-1, 1): B(min(s * (w + .012), s * (w - .03)), max(s * (w + .012), s * (w - .03)), -.40, .40, .36, .90, blk, .02, 4); lg = logo(wt, .42, root, .004, .002); lg.location = (s * (w + .016), 0, .63); lg.rotation_euler = (math.radians(90), 0, math.radians(90 * s)); L.append(lg)
    # tarp + straps over it
    me = tarp_mesh(); tp = add('tarp', me, tr, root); [setattr(p, 'use_smooth', True) for p in me.polygons]; q = tp.modifiers.new('s', 'SOLIDIFY'); q.thickness = .010; q = tp.modifiers.new('ss', 'SUBSURF'); q.levels = q.render_levels = 1; L.append(tp)
    V = np.load('/home/claude/drop/tarp.npz')['v']
    def strap(u, along, sw=.042, m=sb, off=.014):
        """a belt over the tarp: at x=u running along y, or at y=u running along x"""
        a = 1 if along == 'y' else 0; o_ = 1 - a; half = (d if a else w); near = V[np.abs(V[:, o_] - u) < sw * 1.6]; P = []
        for s_ in np.linspace(-half + .03, half - .03, 34):
            q = near[np.abs(near[:, a] - s_) < .06]; P.append((s_, max(H + .02, q[:, 2].max() if len(q) else H + .02) + off))
        def side(sg):
            out = []
            for z in np.linspace(H - .02, .24, 30): q = near[(np.abs(near[:, 2] - z) < .05) & (near[:, a] * sg > half - .15)]; e = (np.abs(q[:, a]).max() if len(q) else half) ; out.append((sg * (max(half + .008, e) + off), z))
            return out
        P = side(-1)[::-1] + P + side(1); P = np.array(P)
        for _ in range(3): P[1:-1] = P[1:-1] * .5 + (P[:-2] + P[2:]) * .25
        T = np.gradient(P, axis=0); Nn = np.stack([T[:, 1], -T[:, 0]], 1); Nn /= np.linalg.norm(Nn, axis=1)[:, None]; Nn = -Nn; bm = bmesh.new(); rows = []
        for (p0, z0), nn in zip(P, Nn):
            r = []
            for e, th in ((-sw, 0), (-sw, .010), (sw, .010), (sw, 0)): c = [0, 0, 0]; c[a] = p0 + nn[0] * th; c[2] = z0 + nn[1] * th; c[o_] = u + e; r.append(bm.verts.new(c))
            rows.append(r)
        for r0, r1 in zip(rows, rows[1:]): [bm.faces.new((r0[i], r0[(i + 1) % 4], r1[(i + 1) % 4], r1[i])) for i in range(4)]
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = D.meshes.new('strap'); bm.to_mesh(me); bm.free(); o = add('strap', me, m, root); L.append(o); return P
    for u in (-.868, .868): strap(u, 'y'); strap(u, 'y', .010, se, .0255)
    for u in (-.50, .50): strap(u, 'x', .042); strap(u, 'x', .010, se, .0255)
    for u in (-.868, .868):  # buckles
        B(u - .062, u + .062, -d - .075, -d - .045, H - .30, H - .19, st, .008); B(u - .045, u + .045, -d - .085, -d - .07, H - .275, H - .215, blk, .006)
    # lift rings: where the lines come to
    rings = [(sx * (w - .065), sy * (d - .10), H + .13) for sx in (-1, 1) for sy in (-1, 1)]
    for x, y_, z in rings: o = torus('ring', .062, .015, st, root, (x, y_, z), (90, 0, 45 if x * y_ > 0 else -45)); L.append(o); B(x - .05, x + .05, y_ - .05, y_ + .05, H - .01, z - .045, st, .012)
    # the smoke can on the lid
    o = lathe('can', [(0, 0, 'c'), (.055, 0, 'c'), (.055, .03), (.058, .035), (.055, .04), (.055, .20), (.050, .215), (.028, .225), (.028, .25, 'c'), (0, .25)], D.materials['body'], 48, root, 3); o.location = (-.06, 0, H + .19); L.append(o)
    return root, L
if __name__ == '__main__':
    reset(); r, L = crate_model(); r.rotation_euler = (0, 0, math.radians(-24)); bpy.ops.mesh.primitive_plane_add(size=30); bpy.context.object.data.materials.append(simple('fl', '#B48C5C', .95)); sky(); sunlamp(); c = cam(900, 700, 1500, -9, (0, -7.4, 2.05)); cycles(48); S().render.filepath = 'out/crate.png'; S().render.filepath = '/home/claude/drop/out/crate.png'; t = time.time(); bpy.ops.render.render(write_still=True); print('render', round(time.time() - t, 1))
