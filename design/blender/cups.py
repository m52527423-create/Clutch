"""the four achievement cups: python3 cups.py <px> <samples> [crel] -> /home/claude/blend/cup_<tier>.png"""
import sys; from kit import *
TAU = 2 * math.pi
BOWL = [(.15, 1.02), (.30, 1.08), (.62, 1.26), (.88, 1.58), (.99, 1.98), (1.02, 2.40), (1.03, 2.46, 'c'), (1.13, 2.47), (1.17, 2.54), (1.13, 2.61), (1.06, 2.62), (1.00, 2.58, 'c'), (.95, 2.3), (.88, 1.9), (.6, 1.45), (0, 1.3)]
def stem(m, p, k=1, z=.36, foot=.62): return lathe('stem', [(foot, z, 'c'), (foot, z + .06), (foot * .92, z + .10, 'c'), (foot * .62, z + .16), (.17 * k, z + .34), (.13 * k, z + .46), (.16 * k, z + .50, 'c'), (.27 * k, z + .56), (.27 * k, z + .64), (.16 * k, z + .70, 'c'), (.15 * k, z + .74), (0, z + .75)], m, 96, p)
def medal(m, ml, p, r=.44, z=1.96, y=-1.0, tilt=-9, w=.62):
    e = D.objects.new('medal', None); bpy.context.scene.collection.objects.link(e); e.parent = p; e.location = (0, y, z); e.rotation_euler = (math.radians(tilt), 0, 0); f = lathe('plate', [(0, .05), (r * .86, .05, 'c'), (r * .88, .09), (r * .96, .09), (r, .05), (r, -.12), (0, -.12)], m, 96, e, 6); f.rotation_euler = (math.radians(90), 0, 0); l = logo(ml, w, e, .022, .007); l.location = (0, -.075, 0); return e
def hsweep(name, side, pts, rad, m, p, prof=(1, 1), radii=None): return tube(name, [(side * x, y, z) for x, y, z in pts], rad, m, p, prof, radii)
def base(p, m, trim, n=8, r=.86, h=.34, tiers=1, plate=None):
    z = 0
    for t in range(tiers): q = r - t * .20; prism('b%d' % t, n, q, z, z + h / tiers * 1.0, m, p, .035, q * .95); z += h / tiers; prism('t%d' % t, n, q * .955, z - .015, z + .03, trim, p, .012)
    return z
def feather(m, L, wd, p, side, x, z, ang, y=0, th=.022, sweep=24):
    """a blade with its root at (x, z): the belly is outside, the tip looks up and a little back"""
    d = f'M-10 {wd*.10:.1f}C{L*.10:.1f} {-wd*.95:.1f} {L*.55:.1f} {-wd*1.05:.1f} {L:.1f} {-wd*.85:.1f}C{L*.88:.1f} {-wd*.10:.1f} {L*.55:.1f} {wd*.55:.1f} {L*.22:.1f} {wd*.62:.1f}C{L*.08:.1f} {wd*.62:.1f} -6 {wd*.45:.1f} -10 {wd*.10:.1f}Z'
    o = flat('f', [d], m, .01, 0, 0, th, .028, p, 4); o.matrix_basis = Matrix.Translation((side * x, y, z)) @ Matrix.Diagonal((side, 1, 1, 1)) @ Matrix.Rotation(math.radians(sweep), 4, 'Z') @ Matrix.Rotation(math.radians(-ang), 4, 'Y') @ Matrix.Rotation(math.radians(90), 4, 'X'); return o
def leaf(m, p, side, a, R, cz, L=.34):
    d = 'M0 0C12 -13 26 -12 34 0C26 12 12 13 0 0Z'
    for k in (32, -32): o = flat('leaf', [d], m, L / 34, 0, 0, .018, .012, p); x, z = R * math.cos(math.radians(a)), cz + R * math.sin(math.radians(a)); o.location = (side * x, -.18, z); t = a + 90 + k; o.rotation_euler = (math.radians(90), math.radians(-t) if side > 0 else math.radians(t), 0); o.scale = (1 if side > 0 else -1, 1, 1)
def root(): r = D.objects.new('cup', None); bpy.context.scene.collection.objects.link(r); return r

def cup_c():
    p = root(); st, dk, br = mat('steel', '#D5DAE2', 1, .24), mat('dark', '#59616D', .85, .34), mat('bright', '#FFFFFF', 1, .14); bk = mat('ink', '#1C2129', .7, .35)
    f = lambda z, a: 1 - .035 * (abs(((a / TAU * 12) % 1) - .5) * 2) ** 2 * (1 if z < 2.44 else 0)
    lathe('bowl', BOWL, st, 192, p, rib=f); stem(st, p); base(p, dk, st, 6, .84, .34)
    for s in (-1, 1): hsweep('h', s, [(.97, 0, 2.26), (1.42, 0, 2.30), (1.46, 0, 1.86), (.84, 0, 1.52)], .085, st, p)
    medal(br, bk, p, .50, w=.70)
def cup_r():
    p = root(); bl, sv, dk, br = mat('blue', '#1F6BFF', .9, .2, .4), mat('silver', '#E3E9F2', 1, .16), mat('deep', '#17458F', .8, .3), mat('bright', '#FFFFFF', 1, .12)
    f = lambda z, a: 1 + (.045 * math.sin(a * 16) * max(0, min(1, (1.62 - z) / .3)) if z < 1.62 else 0)
    lathe('bowl', BOWL[:7], bl, 256, p, rib=f); lathe('lip', [(1.0, 2.36, 'c'), (1.06, 2.36), (1.09, 2.42), (1.13, 2.45), (1.18, 2.53), (1.14, 2.62), (1.06, 2.63), (.99, 2.58, 'c'), (.95, 2.3), (.88, 1.9), (.6, 1.45), (0, 1.3)], sv, 128, p); lathe('belt', [(.915, 1.60, 'c'), (.975, 1.61), (.985, 1.66), (.96, 1.71, 'c')], sv, 128, p, 5)
    stem(sv, p, 1.1); base(p, dk, sv, 8, .92, .36, 2)
    for s in (-1, 1): hsweep('h', s, [(1.0, 0, 2.30), (1.36, 0, 2.52), (1.62, 0, 2.24), (1.40, 0, 1.78), (1.08, 0, 1.52), (.72, 0, 1.38)], .088, sv, p, (1, 1.25), [.8, 1, 1.15, 1, .85, .6]); ball('k', .13, (s * 1.60, 0, 2.30), bl, p)
    medal(sv, bl, p, .50, w=.70)
def cup_e():
    p = root(); vi, gd, dk = mat('violet', '#8B2CFF', .85, .2, .5), mat('trim', '#F1E2FF', 1, .15), mat('deep', '#43138F', .8, .3); gm = mat('gem', '#FF4DF0', .1, .06, 1, 1.6)
    f = lambda z, a: (1 / max(.94, math.cos(((a + TAU / 24) % (TAU / 12)) - TAU / 24)) if z < 2.44 else 1) * .985
    lathe('bowl', BOWL[:7], vi, 192, p, rib=f, deg=12); lathe('lip', [(1.0, 2.34, 'c'), (1.07, 2.34), (1.10, 2.42), (1.15, 2.45), (1.20, 2.54), (1.15, 2.64), (1.06, 2.65), (.99, 2.58, 'c'), (.95, 2.3), (.88, 1.9), (.6, 1.45), (0, 1.3)], gd, 128, p)
    stem(gd, p, 1.25); base(p, dk, gd, 6, .98, .40, 2); ball('gem0', .17, (0, 0, .96), gm, p, (1.9, 1.9, 1), facet=True)
    for s in (-1, 1):
        for i, (L, w, a, x, z) in enumerate(((132, 34, 66, 1.02, 2.22), (116, 33, 50, .98, 2.02), (94, 30, 33, .92, 1.84), (68, 26, 14, .84, 1.68))): feather((vi, gd)[i % 2], L, w, p, s, x, z, a, .16 - .075 * i, .024)
    medal(gd, vi, p, .50, w=.70)
def cup_l():
    p = root(); gd, wh, dk = mat('gold', '#FFBE2C', 1, .2), mat('pale', '#FFE8BE', 1, .16), mat('deep', '#8A4C08', .85, .3); rd = mat('ruby', '#E0121A', .3, .12, 1, .25)
    f = lambda z, a: 1 + (.05 * abs(math.sin(a * 9)) * max(0, min(1, (1.70 - z) / .35)) if z < 1.70 else 0)
    lathe('bowl', BOWL[:7], gd, 288, p, rib=f); lathe('lip', [(1.0, 2.34, 'c'), (1.08, 2.34), (1.11, 2.40), (1.17, 2.44), (1.21, 2.52), (1.16, 2.60), (1.06, 2.62, 'c'), (.98, 2.62)], wh, 128, p)
    lathe('lid', [(1.04, 2.60, 'c'), (1.02, 2.70), (.88, 2.88), (.60, 3.02), (.30, 3.10), (.20, 3.13, 'c'), (.15, 3.18), (.13, 3.22, 'c'), (.21, 3.27), (.24, 3.34), (.20, 3.43), (.12, 3.52), (0, 3.55)], gd, 192, p, rib=lambda z, a: 1 + (.035 * abs(math.sin(a * 9)) * max(0, min(1, (3.02 - z) / .2)) if z < 3.02 else 0))
    stem(gd, p, 1.3, .42); base(p, dk, gd, 8, 1.10, .46, 3)
    for s in (-1, 1):
        for i, (L, w, a, x, z) in enumerate(((168, 38, 70, 1.04, 2.30), (154, 37, 56, 1.02, 2.12), (134, 35, 42, .97, 1.95), (110, 32, 27, .90, 1.79), (80, 28, 10, .82, 1.65))): feather((gd, wh)[i % 2], L, w, p, s, x, z, a, .20 - .075 * i, .024)
    bm = bmesh.new(); V = [bm.verts.new((math.sin(math.pi * i / 5) * (.52 if i % 2 == 0 else .235), 0, math.cos(math.pi * i / 5) * (.52 if i % 2 == 0 else .235))) for i in range(10)]; F_, B_ = bm.verts.new((0, -.16, 0)), bm.verts.new((0, .16, 0))
    for i in range(10): bm.faces.new((F_, V[i], V[(i + 1) % 10])); bm.faces.new((B_, V[(i + 1) % 10], V[i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = D.meshes.new('star'); bm.to_mesh(me); bm.free(); o = bevel(add('star', me, wh, p), .012, 3, 8); o.location = (0, 0, 3.73); medal(wh, rd, p, .50, w=.70)
CUPS = dict(c=cup_c, r=cup_r, e=cup_e, l=cup_l); TINT = dict(c='#DCE8FF', r='#8FC0FF', e='#E0A6FF', l='#FFF0CC'); ENV = dict(l=dict(top='#FFF3E0', mid='#6B4A26', low='#1C0F05'), e=dict(top='#EFE4FF', mid='#3D2F6B', low='#0D0718'))
CAM = dict(c=(1.36, 9.3), r=(1.36, 10.0), e=(1.72, 11.0), l=(2.10, 13.6))
if __name__ == '__main__':
    size, smp = int(sys.argv[1]), int(sys.argv[2])
    for k in (sys.argv[3] if len(sys.argv) > 3 else 'crel'):
        reset(); CUPS[k](); studio(TINT[k], **ENV.get(k, {})); z, d = CAM[k]; camera(z, d); print(k, shot(f'/home/claude/blend/cup_{k}.png', size, smp, .22), 's', flush=True); bpy.ops.wm.save_as_mainfile(filepath=f'/home/claude/blend/cup_{k}.blend')
