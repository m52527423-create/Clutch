"""the whole drop: crate + chute for a frame"""
from crate import *
def nylon():
    m, h, b = new('nylon'); uv = h('UVMap'); uv.uv_map = 'uv'; sp = h('SeparateXYZ', {0: uv.outputs[0]}); u, vv = sp.outputs[0], sp.outputs[1]
    band = h.ramp(vv, [(0, g(1)), (.075, g(0)), (.715, g(1)), (.86, g(0))], 'CONSTANT'); seamu = h.m('ABSOLUTE', h.m('SUBTRACT', h.m('FRACT', h.m('MULTIPLY', u, 24.)), .5)); seam = h.ramp(seamu, [(.470, g(0)), (.480, g(1))]); rib = h.ramp(h.m('ABSOLUTE', h.m('SUBTRACT', h.m('FRACT', h.m('MULTIPLY', vv, 7.)), .5)), [(.482, g(0)), (.488, g(1))])
    n = h('TexNoise', {'Vector': h('TexCoord').outputs['Object'], 'Scale': 3, 'Detail': 6}); col = h.mix(band, hx('#24272D'), hx('#F04A08')); col = h.mix(h.m('MULTIPLY', h.m('MAXIMUM', seam, h.m('MULTIPLY', rib, .5)), .55), col, hx('#08090B')); col = h.mix(h.m('MULTIPLY', n, .25), col, hx('#5C5148'))
    lu = h('UVMap'); lu.uv_map = 'logo'; im = h('TexImage', {0: lu.outputs[0]}); im.image = D.images.load('/home/claude/clutch/design/assets/card/logo-w.png', check_existing=True); im.extension = 'CLIP'; col = h.mix(h.m('MULTIPLY', im.outputs[1], .92), col, hx('#E9E9E6'))
    h.l.new(col.outputs[2], b.inputs['Base Color']); b.inputs['Roughness'].default_value = .55; b.inputs['Sheen Weight'].default_value = .2
    tcol = h('HueSaturation', {'Color': col.outputs[2], 'Value': 1.5, 'Saturation': 1.1}); tr = h('BsdfTranslucent', {0: tcol.outputs[0]}); mx = h('MixShader', {0: .42, 1: b.outputs[0], 2: tr.outputs[0]}); h.l.new(mx.outputs[0], h.n['Material Output'].inputs[0]); return m
class Drop:
    def __init__(s, chute='/home/claude/drop/chute.bin'):
        from motion import mats, PRE, SUB; s.PRE = PRE; s.M = mats(sub=1) if False else None
        f = open(chute, 'rb'); s.NA, s.NR, s.G, s.LS, s.F, s.SEG = np.frombuffer(f.read(24), np.int32); s.NC = s.NA * s.NR; n = s.NC + s.G * s.LS; s.P = np.fromfile(f, np.float32).reshape(s.F, n, 3); s.mo = np.fromfile('/home/claude/drop/motion.bin', np.float32).reshape(-1, 12)[::SUB]
        s.root, s.L = crate_model(); NA, NR = int(s.NA), int(s.NR); fc = [(r * NA + i, (r + 1) * NA + i, (r + 1) * NA + (i + 1) % NA, r * NA + (i + 1) % NA) for r in range(NR - 1) for i in range(NA)]
        me = D.meshes.new('chute'); me.from_pydata(s.P[0][:s.NC].tolist(), [], fc); uv = me.uv_layers.new(name='uv'); lg = me.uv_layers.new(name='logo'); rest = s.P[40][:s.NC]; c = rest.mean(0); ang = 0
        for fi, (r, i) in enumerate((r, i) for r in range(NR - 1) for i in range(NA)):
            Q = [(rr, ii, rest[rr * NA + ii % NA] - c) for rr, ii in ((r, i), (r + 1, i), (r + 1, i + 1), (r, i + 1))]; ok = all(q[1] < 0 and abs(q[0]) < .80 and .24 < rr / (NR - 1) < .74 for rr, ii, q in Q)
            for k, (rr, ii, q) in enumerate(Q): uv.data[fi * 4 + k].uv = (ii / NA, rr / (NR - 1)); lg.data[fi * 4 + k].uv = (q[0] / 1.5 + .5, (.695 - rr / (NR - 1)) / .42) if ok else (5, 5)
        [setattr(p, 'use_smooth', True) for p in me.polygons]; s.ch = add('chute', me, nylon()); q = s.ch.modifiers.new('s', 'SUBSURF'); q.levels = q.render_levels = 1
        cu = D.curves.new('lines', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = .0085; cu.bevel_resolution = 1; s.cu = cu
        for k in range(s.G): sp = cu.splines.new('POLY'); sp.points.add(int(s.LS))
        s.ln = add('lines', cu, fabric('cord', '#2B2A28', 300, .8, .1))
        hm = D.curves.new('hem', 'CURVE'); hm.dimensions = '3D'; hm.bevel_depth = .014; hm.bevel_resolution = 1; s.hm = hm
        for r in (0, 1): sp = hm.splines.new('POLY'); sp.points.add(NA - 1); sp.use_cyclic_u = True
        s.hem = add('hem', hm, D.materials['strap']); s.objs = s.L + [s.ch, s.ln, s.hem]
    def set(s, fr):
        fr += s.PRE; P = s.P[fr]; M = s.mo[fr].reshape(3, 4); s.root.matrix_world = Matrix(np.vstack([M, [0, 0, 0, 1]]).tolist()); s.ch.data.vertices.foreach_set('co', P[:s.NC].ravel()); s.ch.data.update(); NA = int(s.NA)
        for k, sp in enumerate(s.cu.splines): q = np.vstack([P[s.NC + k * s.LS:s.NC + (k + 1) * s.LS], P[(s.NR - 1) * NA + k * s.SEG]]); sp.points.foreach_set('co', np.c_[q, np.ones(len(q))].ravel())
        for r, sp in zip((0, s.NR - 1), s.hm.splines): q = P[r * NA:(r + 1) * NA]; sp.points.foreach_set('co', np.c_[q, np.ones(NA)].ravel())
        s.cu.update_tag(); s.hm.update_tag()
if __name__ == '__main__':
    reset(); yard(); sky(); sunlamp(); cam(); d = Drop(); cycles(10); S().render.resolution_percentage = 40
    for fr in [int(x) for x in sys.argv[1].split(',')]: d.set(fr); S().render.filepath = f'/home/claude/drop/out/p{fr:03d}.png'; t = time.time(); bpy.ops.render.render(write_still=True); print(fr, round(time.time() - t, 1), flush=True)
