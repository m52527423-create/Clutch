"""The frame «Оковы» of the weekly case (30.12, goes with the owner's banner of black chains): steel chain round the avatar, rings on the corners, thin chains hanging over them (owner, 30.12: no padlock, no logo).
python3 frame.py <size> <samples> [out.png] ; then post.py. Units: 3.6 = the 360 px picture, the avatar's edge is at ±1.43."""
import sys, math, random; sys.argv0 = sys.argv[:]
sys.path.insert(0, '/home/claude/clutch/design/blender'); from kit import *
size, smp = int(sys.argv[1]), int(sys.argv[2]); out = sys.argv[3] if len(sys.argv) > 3 else '/tmp/chain.png'
reset(); random.seed(5)
STEEL = mat('steel', '#8E929D', 1, .30, bump=.08); STEEL2 = mat('steel2', '#5C5F69', 1, .30, bump=.08); DARK = mat('dark', '#24262C', 1, .34, bump=.14); LITE = mat('lite', '#B9BDC8', 1, .2, bump=.06); BODY = mat('body', '#1C1D22', 1, .30, coat=.4, bump=.10); HOLE = mat('hole', '#000000', 0, .9); WHITE = mat('w', '#F2F4FA', 1, .22)
E = 1.43; T = Matrix()
def link(L, W, r, m, pos, ang, roll, z=0., gap=False):
    """one stadium link: L long, W wide (outside), wire r; gap = a broken one"""
    a, b = L / 2 - W / 2, W / 2 - r; P = []
    n = 14
    for k in range(n + 1): t = -math.pi / 2 + math.pi * k / n; P.append((a + b * math.cos(t), b * math.sin(t), 0))
    for k in range(n + 1): t = math.pi / 2 + math.pi * k / n; P.append((-a + b * math.cos(t), b * math.sin(t), 0))
    if gap: P = P[4:-1]
    cu = D.curves.new('l', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = 7; cu.use_fill_caps = True; s = cu.splines.new('POLY'); s.points.add(len(P) - 1); s.use_cyclic_u = not gap
    for q, p in zip(s.points, P): q.co = (*p, 1)
    o = add('l', cu, m); o.matrix_world = T @ Matrix.Translation((*pos, z)) @ Matrix.Rotation(ang, 4, 'Z') @ Matrix.Rotation(roll, 4, 'X'); return o
def chain(path, L, W, r, mats, z=0., roll0=38, jit=7, closed=False, last_open=False):
    """links along a function path(s) -> (x, y), total length path.len"""
    pitch = L - 4 * r; N = round(path.len / pitch); N += N % 2 if closed else 0; st = path.len / N
    for i in range(N):
        s = (i + (.0 if closed else .5)) * st; x, y = path(s); x1, y1 = path(s + .01); x0, y0 = path(s - .01); ang = math.atan2(y1 - y0, x1 - x0)
        link(L * st / pitch if closed else L, W, r, mats[i % len(mats)], (x, y), ang, math.radians((roll0 if i % 2 else -roll0) + random.uniform(-jit, jit)), z, gap=last_open and i == N - 1)
class RoundSq:
    def __init__(s, e, c): s.e, s.c = e, c; s.st = 2 * (e - c); s.ar = math.pi / 2 * c; s.len = 4 * (s.st + s.ar)
    def __call__(s, t):
        t %= s.len; k = int(t // (s.st + s.ar)); t -= k * (s.st + s.ar); h = s.e - s.c
        x, y = (-h + t, s.e) if t <= s.st else (h + s.c * math.sin((t - s.st) / s.c), h + s.c * math.cos((t - s.st) / s.c))
        for _ in range(k): x, y = y, -x
        return x, y
class Poly:
    def __init__(s, pts, sag=0.): 
        s.P = []; n = 60
        (ax, ay), (bx, by) = pts
        for i in range(n + 1): t = i / n; s.P.append((ax + (bx - ax) * t, ay + (by - ay) * t - sag * 4 * t * (1 - t)))
        s.D = [0]
        for a, b in zip(s.P, s.P[1:]): s.D.append(s.D[-1] + math.dist(a, b))
        s.len = s.D[-1]
    def __call__(s, d):
        d = max(0, min(s.len, d))
        for i in range(len(s.D) - 1):
            if d <= s.D[i + 1]: k = (d - s.D[i]) / (s.D[i + 1] - s.D[i]); a, b = s.P[i], s.P[i + 1]; return a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k
        return s.P[-1]
def rbox(w, h, d, c, m, loc, bev):
    bm = bmesh.new(); V = []
    for cx, cy, a0 in ((w / 2 - c, h / 2 - c, 0), (-w / 2 + c, h / 2 - c, 90), (-w / 2 + c, -h / 2 + c, 180), (w / 2 - c, -h / 2 + c, 270)):
        for k in range(9): a = math.radians(a0 + 90 * k / 8); V.append((cx + c * math.cos(a), cy + c * math.sin(a)))
    A = [bm.verts.new((*p, -d / 2)) for p in V]; B = [bm.verts.new((*p, d / 2)) for p in V]; bm.faces.new(A[::-1]); bm.faces.new(B); [bm.faces.new((A[i], A[(i + 1) % len(V)], B[(i + 1) % len(V)], B[i])) for i in range(len(V))]
    me = D.meshes.new('b'); bm.to_mesh(me); bm.free(); o = bevel(add('b', me, m), bev, 5); o.location = loc; return o
# a flat rail under the chain: the edge of the avatar is always covered
bm = bmesh.new(); R1, R2 = [], []; q1, q2 = RoundSq(E + .03, .2), RoundSq(E - .03, .16); n = 240
for i in range(n): R1.append(bm.verts.new((*q1(q1.len * i / n), -.16))); R2.append(bm.verts.new((*q2(q2.len * i / n), -.16)))
[bm.faces.new((R1[i], R1[(i + 1) % n], R2[(i + 1) % n], R2[i])) for i in range(n)]; bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = D.meshes.new('rail'); bm.to_mesh(me); bm.free(); o = add('rail', me, DARK); so = o.modifiers.new('s', 'SOLIDIFY'); so.thickness = .07; bevel(o, .022, 3)
chain(RoundSq(E, .24), .56, .335, .064, [STEEL, STEEL2], z=0, closed=True)
# rings on the corners, a second thin chain wound over them
for sx, sy in ((-1, 1), (1, 1), (1, -1), (-1, -1)):
    c = E - .045; torus('ring', .235, .058, LITE, loc=(sx * c, sy * c, .13)); torus('ring2', .235, .012, DARK, loc=(sx * c, sy * c, .195))
    ball('bolt', .085, (sx * c, sy * c, .1), DARK, sc=(1, 1, .6)); ball('bolt2', .045, (sx * c, sy * c, .15), LITE, sc=(1, 1, .6))
thin = dict(L=.255, W=.165, r=.029)
chain(Poly(((-1.60, 1.34), (-1.03, 1.60)), .05), mats=[LITE], z=.26, **thin); 
chain(Poly(((1.62, 1.30), (1.62, .30))), mats=[LITE], z=.05, last_open=True, **thin)
chain(Poly(((-1.62, -.38), (-1.62, -1.28))), mats=[LITE], z=.05, **thin)
chain(Poly(((-1.33, -1.58), (1.33, -1.58)), .10), mats=[LITE], z=.22, **thin)
chain(Poly(((.62, 1.60), (1.33, 1.24)), -.03), mats=[LITE], z=.27, **thin)
# light: a hard key from the upper left, a white rim from below right
w = D.worlds.new('w'); bpy.context.scene.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.10, .105, .12, 1)
card((-3.2, 3.4, 4.2), 3.2, 1.6, 9, aim=(0, 0, 0)); card((3.4, -3.2, 2.6), 3.4, .9, 9, aim=(0, 0, 0)); card((-1.2, 1.4, 7), 3.4, 2.2, 3.2, aim=(0, 0, 0)); card((4.2, 3.0, 1.6), 1.0, 3.4, 7, aim=(0, 0, 0)); card((-4.4, -2.4, 1.4), 1.0, 3.4, 6, aim=(0, 0, 0))
c = D.cameras.new('c'); c.type = 'ORTHO'; c.ortho_scale = 3.6; o = D.objects.new('c', c); o.location = (0, 0, 9); bpy.context.scene.collection.objects.link(o); bpy.context.scene.camera = o
print('render', shot(out, size, smp), 's')
