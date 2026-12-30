"""Rubber (30.12, the owner's comparison with NewsEmoji: «больше динамики»): the SHAPE itself moves. A drawing is frozen into flat painted parts (flat), every part gets a
field (rig: base, stretch, bend, taper, turn, way) that is a function of the frame, and its paths are written as morphs with the needless keys thrown away.
Loops are seamless because springs are simulated until they repeat (period 180)."""
import math
from fx import *
from lot import _seq
import lot
N = END; PI = math.pi

# ---------- functions of time ----------
def _bz(e, u):
    if e == 'hold': return 0
    q = EASE[e] if isinstance(e, str) else e
    if not q: return u
    x1, y1, x2, y2 = q; lo, hi = 0, 1
    for _ in range(22):
        m = (lo + hi) / 2; x = 3 * (1 - m) ** 2 * m * x1 + 3 * (1 - m) * m * m * x2 + m ** 3
        if x < u: lo = m
        else: hi = m
    m = (lo + hi) / 2; return 3 * (1 - m) ** 2 * m * y1 + 3 * (1 - m) * m * m * y2 + m ** 3
def tw(*keys):
    """a value by keys (t, v, ease of the segment that starts here), numbers or points"""
    ks = sorted([(k + ('io',))[:3] for k in keys], key=lambda k: k[0])
    def f(t):
        if t <= ks[0][0]: return ks[0][1]
        for (a, va, e), (b, vb, _) in zip(ks, ks[1:]):
            if t < b:
                u = _bz(e, (t - a) / (b - a)); return tuple(p + (q - p) * u for p, q in zip(va, vb)) if isinstance(va, (tuple, list)) else va + (vb - va) * u
        return ks[-1][1]
    return f
fn = lambda v: v if callable(v) else (lambda t: v)
def _tab(a): return lambda t: a[int(t) % N] + (a[(int(t) + 1) % N] - a[int(t) % N]) * (t % 1)
def spring(f, k=.09, c=.22, loops=4):
    """follows f like something on a spring: overshoots and settles"""
    x, v = f(0), 0; a = [0] * N
    for n in range(loops * N): v += k * (f(n % N) - x) - c * v; x += v; a[n % N] = x
    return _tab(a)
def lag(f, gain=.02, k=.07, c=.14, loops=4):
    """a loose end on something that moves by f: swings against the acceleration"""
    g = [f(t) for t in range(N)]; th, w = 0, 0; a = [0] * N
    for n in range(loops * N): i = n % N; acc = g[(i + 1) % N] - 2 * g[i] + g[i - 1]; acc = max(-14, min(14, acc)); w += -k * th - c * w - gain * acc; th += w; a[i] = th
    return _tab(a)
def add(*f): return lambda t: sum(fn(g)(t) for g in f)
def mul(f, k): return lambda t: fn(f)(t) * fn(k)(t)
inv = lambda f, p=1: (lambda t: f(t) ** -p)   # what gets longer gets thinner

# ---------- fields ----------
def rig(bx, by, H, x=0, y=0, r=0, sx=1, sy=1, bend=0, tap=0):
    """(bx, by) = the foot, H = height; bend = the angle of the top against the foot in degrees (+ to the right), tap = wider at the top, x/y = the way, r = turn round the foot"""
    X, Y, R, SX, SY, B, T = map(fn, (x, y, r, sx, sy, bend, tap))
    def F(t):
        dx, dy, a, kx, ky, b, tp = X(t), Y(t), math.radians(R(t)), SX(t), SY(t), math.radians(B(t)), T(t); L = H * ky; ca, sa = math.cos(a), math.sin(a)
        def m(px, py):
            v = (by - py) / H; u = (px - bx) * kx * (1 + tp * (v - .5)); th = b * v
            if abs(b) < 1e-3: cx, cy = 0, v * L
            else: cx, cy = L * (1 - math.cos(th)) / b, L * math.sin(th) / b
            qx, qy = cx + u * math.cos(th), cy - u * math.sin(th); return bx + dx + qx * ca + qy * sa, by + dy - (qy * ca - qx * sa)
        return m
    return F
def comp(*Fs):
    """first field first"""
    def F(t):
        ms = [f(t) for f in Fs]
        def m(x, y):
            for q in ms: x, y = q(x, y)
            return x, y
        return m
    return F
def zoom(k, c=P0, to=None): to = to or c; return lambda t: (lambda K_: (lambda x, y: (to[0] + (x - c[0]) * K_, to[1] + (y - c[1]) * K_)))(fn(k)(t))

# ---------- parts ----------
def cut(B, L=70):
    """long pieces are divided so that they can bend"""
    out = []
    for b in B:
        v, i, o, n = b['v'], b['i'], b['o'], len(b['v']); V, I, O = [list(v[0])], [list(i[0])], [list(o[0])]
        for j in range(n if b['c'] else n - 1):
            q = (j + 1) % n; p0, p3 = v[j], v[q]; p1 = [p0[0] + o[j][0], p0[1] + o[j][1]]; p2 = [p3[0] + i[q][0], p3[1] + i[q][1]]; m = max(1, min(5, round(math.dist(p0, p3) / L)))
            for s in range(m, 0, -1):
                f = 1 / s; l = lambda a, c: [a[0] + (c[0] - a[0]) * f, a[1] + (c[1] - a[1]) * f]; a, b_, c = l(p0, p1), l(p1, p2), l(p2, p3); d, e = l(a, b_), l(b_, c); g = l(d, e)
                O[-1] = [a[0] - p0[0], a[1] - p0[1]]
                if s > 1: V.append(g); I.append([d[0] - g[0], d[1] - g[1]]); O.append([e[0] - g[0], e[1] - g[1]]); p0, p1, p2 = g, e, c
                else:
                    if q == 0: I[0] = [b_[0] - p3[0], b_[1] - p3[1]] if False else [p2[0] - p3[0], p2[1] - p3[1]]
                    else: V.append(list(p3)); I.append([p2[0] - p3[0], p2[1] - p3[1]]); O.append([0, 0])
        out.append({'c': b['c'], 'v': V, 'i': I, 'o': O})
    return out
def bend_(B, m):
    """contours through a map"""
    out = []
    for b in B:
        V, I, O = [], [], []
        for v, i, o in zip(b['v'], b['i'], b['o']): p = m(*v); a = m(v[0] + i[0], v[1] + i[1]); c = m(v[0] + o[0], v[1] + o[1]); V.append(p); I.append((a[0] - p[0], a[1] - p[1])); O.append((c[0] - p[0], c[1] - p[1]))
        out.append({'c': b['c'], 'v': V, 'i': I, 'o': O})
    return out
def _thin(ts, vec, tol):
    """keeps only the keys that a straight line between neighbours can not replace"""
    keep = [0]; a = 0
    while a < len(ts) - 1:
        b = a + 1
        while b + 1 < len(ts):
            q = b + 1; ok = True
            for m in range(a + 1, q):
                u = (ts[m] - ts[a]) / (ts[q] - ts[a])
                if any(abs(x + (y - x) * u - z) > tol for x, y, z in zip(vec[a], vec[q], vec[m])): ok = False; break
            if not ok: break
            b = q
        keep.append(b); a = b
    return keep
def _path(B): r = lambda p: [round(p[0]), round(p[1])]; return {'c': B['c'], 'v': [r(p) for p in B['v']], 'i': [r(p) for p in B['i']], 'o': [r(p) for p in B['o']]}
def frames(t0=0, t1=N, step=2): return sorted(set([0, N] + list(range(t0, t1 + 1, step))))
def kthin(f, ts, tol=.6):
    """a function of the frame as a short list of keys"""
    V = [f(t) for t in ts]; vec = [v if isinstance(v, (tuple, list)) else (v,) for v in V]; k = _thin(ts, vec, tol)
    if len(k) == 2 and all(abs(a - b) <= tol for a, b in zip(vec[0], vec[-1])): return V[0]
    return K(*[(ts[i], V[i], 'lin') for i in k])
def M(shape, fill=None, st=None, w=0, fo=100, so=100, ts=None, tol=1.2, trim=None, g=None, jumps=(), **t):
    """a painted shape whose contours are a function of the frame: shape(t) -> contours (as bez gives them); g(t) = a map for the ends of the gradient; jumps = frames where the
    points change their places (the picture does not)"""
    ts = ts or frames(); S_ = [shape(q) for q in ts]; it = []
    for n in range(len(S_[0])):
        out = []; seg = [i for i, q in enumerate(ts) if q in jumps]; cuts = [0] + seg + [len(ts) - 1]; vec = [[z for a in ('v', 'i', 'o') for p in B[n][a] for z in p] for B in S_]
        for a, b in zip(cuts, cuts[1:]):
            if a >= b: continue
            T, Vv, BB = ts[a:b + 1], vec[a:b + 1], [x[n] for x in S_[a:b + 1]]
            if ts[b] in jumps: last = shape(ts[b] - .001)[n]; BB = BB[:-1] + [last]; Vv = Vv[:-1] + [[z for q in ('v', 'i', 'o') for p in last[q] for z in p]]
            kk = _thin(T, Vv, tol); L = [(T[i], _path(BB[i]), 'lin') for i in kk]
            if out: L[0] = (L[0][0] + .1, L[0][1], 'lin'); out[-1] = out[-1][:2] + ('hold',)
            out += L
        if len(out) == 2 and out[0][1] == out[1][1]: it.append({'ty': 'sh', 'ks': prop(out[0][1], True)})
        else: it.append({'ty': 'sh', 'ks': prop(K(*out), True)})
    if trim: it.append({'ty': 'tm', 's': prop(trim[0]), 'e': prop(trim[1]), 'o': prop(0), 'm': 1})
    if isinstance(fill, Lin) and g:
        a = kthin(lambda q: g(q)(*fill.a), ts, 2); b = kthin(lambda q: g(q)(*fill.b), ts, 2); fill = type(fill)(a, b, *fill.stops)
    if fill: it.append(grad(fill, fo) if isinstance(fill, Lin) else {'ty': 'fl', 'c': {'a': 0, 'k': rgb(fill) + [1]}, 'o': prop(fo), 'r': 1})
    if st: it.append({'ty': 'st', 'c': {'a': 0, 'k': rgb(st) + [1]}, 'o': prop(so), 'w': prop(w), 'lc': 2, 'lj': 2})
    it.append(tr(**t)); return {'ty': 'gr', 'it': it}
def rub(d, F, fill=None, st=None, w=0, L=70, **k):
    """an svg path (or a list) through a field"""
    B = cut([b for x in (d if isinstance(d, (list, tuple)) else [d]) for b in bez(x)], L); return M(lambda t: bend_(B, F(t)), fill, st, w, g=F, **k)

# ---------- a finished drawing, frozen at frame 0 ----------
def _v0(p): k = p['k']; return (k if not p['a'] else k[0]['s'])
def _mat(t):
    p, a, s, r = _v0(t['p']), _v0(t['a']), _v0(t['s']), _v0(t['r']); r = math.radians(r[0] if isinstance(r, list) else r); kx, ky = s[0] / 100, s[1] / 100; c, q = math.cos(r), math.sin(r)
    return (c * kx, q * kx, -q * ky, c * ky, p[0] - (c * kx * a[0] - q * ky * a[1]), p[1] - (q * kx * a[0] + c * ky * a[1]))
def _mm(A, B): a, b, c, d, e, f = A; g, h, i, j, k, l = B; return (a * g + c * h, b * g + d * h, a * i + c * j, b * i + d * j, a * k + c * l + e, b * k + d * l + f)
class Part:
    def __init__(s, B, fill, st, w, fo, so, trim): s.B, s.fill, s.st, s.w, s.fo, s.so, s.trim = B, fill, st, w, fo, so, trim
    def box(s): v = [p for b in s.B for p in b['v']]; return [round(f(p[i] for p in v)) for f, i in ((min, 0), (min, 1), (max, 0), (max, 1))]
    def __repr__(s): return f'{"grad" if isinstance(s.fill, Lin) else s.fill} st={s.st} w={s.w:.0f} n={len(s.B)}/{sum(len(b["v"]) for b in s.B)} {s.box()} {s.fo:.0f}/{s.so:.0f}'
    mk = None   # our logo on this part: see mark.py
    def go(s, F, L=70, **k):
        if not s.mk: return s._go(F, L, **k)
        import mark; x, y, w, c, how = s.mk
        if how == '-': return None
        z = mark.stick(F, x, y, w, c, **{q: v for q, v in k.items() if q == 'o'}); return z if how == '=' else G(s._go(F, L, **k), z)
    def _go(s, F, L=70, **k):
        B = cut(s.B, L); return M(lambda t: bend_(B, F(t)), s.fill, s.st, s.w, **dict(dict(fo=s.fo, so=s.so, g=F, trim=s.trim), **k))
_hex = lambda c: '#%02X%02X%02X' % tuple(round(x * 255) for x in c[:3])
def flat(d):
    """the parts of a drawing from the bottom to the top, in canvas points"""
    out = []
    def walk(it, A, o):
        t = it[-1]; A = _mm(A, _mat(t)); q = _v0(t['o']); o = o * (q[0] if isinstance(q, list) else q) / 100
        if o < 1 or abs(A[0] * A[3] - A[1] * A[2]) < 1e-4: return
        sh = [x for x in it if x['ty'] == 'sh']
        if not sh:
            for c in reversed(it[:-1]): walk(c['it'], A, o)
            return
        f = lambda x, y: (A[0] * x + A[2] * y + A[4], A[1] * x + A[3] * y + A[5]); B = bend_([_v0(x['ks']) if not isinstance(_v0(x['ks']), list) else _v0(x['ks'])[0] for x in sh], f); fill = st = None; w = 0; fo = so = 0; trim = None; one = lambda p: (lambda z: z[0] if isinstance(z, list) else z)(_v0(p))
        for x in it:
            if x['ty'] == 'fl': fill = _hex(x['c']['k']); fo = one(x['o']) * o / 100
            elif x['ty'] == 'gf':
                k = x['g']['k']['k']; n = x['g']['p']; al = len(k) > 4 * n; fo = one(x['o']) * o / 100; fill = (Lin if x['t'] == 1 else Rad)(f(*_v0(x['s'])[:2]), f(*_v0(x['e'])[:2]), *[(k[4 * i], _hex(k[4 * i + 1:4 * i + 4])) + ((k[4 * n + 2 * i + 1],) if al else ()) for i in range(n)])
            elif x['ty'] == 'st': st = _hex(x['c']['k']); w = one(x['w']) * math.sqrt(abs(A[0] * A[3] - A[1] * A[2])); so = one(x['o']) * o / 100
            elif x['ty'] == 'tm': trim = (one(x['s']), one(x['e']))
        if fill and fo < 1: fill = None
        if st and (so < 1 or w < .5): st = None
        if trim and (trim[0] <= 0 and trim[1] >= 100): trim = None
        if fill or st: out.append(Part(B, fill, st, w, fo, so, trim))
    o0 = 100; it = d['layers'][0]['shapes']; ks = d['layers'][0]['ks']; walk(it + [tr(p=_v0(ks['p'])[:2], a=_v0(ks['a'])[:2], s=_v0(ks['s'])[:2])], (1, 0, 0, 1, 0, 0), o0); return out

# ---------- movement in one word ----------
def turn(c, deg): D = fn(deg); return lambda t: (lambda ca, sa: (lambda x, y: (c[0] + (x - c[0]) * ca - (y - c[1]) * sa, c[1] + (x - c[0]) * sa + (y - c[1]) * ca)))(math.cos(math.radians(D(t))), math.sin(math.radians(D(t))))
def move(x=0, y=0): X, Y = fn(x), fn(y); return lambda t: (lambda a, b: (lambda px, py: (px + a, py + b)))(X(t), Y(t))
def stretch(c, kx, ky=None): KX, KY = fn(kx), fn(ky if ky is not None else kx); return lambda t: (lambda a, b: (lambda x, y: (c[0] + (x - c[0]) * a, c[1] + (y - c[1]) * b)))(KX(t), KY(t))
def leaf(c, H, a, bend=0, sy=1, sx=1, swing=0, tap=0):
    """a long thing held at c and pointing along a (degrees clockwise from up): bends, stretches along itself, swings round c"""
    return comp(turn(c, -a), rig(*c, H, bend=bend, sy=sy, sx=sx, tap=tap), turn(c, add(a, swing)))
def every(parts, F, **k): return [p.go(F, **k) for p in parts]
def wav(n, amp, ph=0): return lambda t: amp * math.sin(2 * PI * n * t / N + ph)
def hump(t0, w, a=1): return lambda t: a * math.exp(-(min(abs(t - t0), N - abs(t - t0)) / w) ** 2)
