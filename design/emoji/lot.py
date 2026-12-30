"""Small vector-animation kit for Telegram animated emoji (.tgs = gzipped Lottie, 512x512, 60 fps, 3 s, <= 64 KB).
Only what Telegram allows: shape layer, paths, solid / gradient FILLS, solid strokes, trims, transforms.
No masks, no merge paths, no gradient strokes, no images, no text. Children go bottom -> top."""
import json, gzip, math
from svgelements import Path, Move, Line, CubicBezier, QuadraticBezier, Arc, Close

END = 180
EASE = {'lin': None, 'io': (.42, 0, .58, 1), 'out': (.16, .7, .3, 1), 'in': (.6, 0, .9, .4), 'soft': (.35, 0, .25, 1), 'hold': 'h'}
R1 = lambda x: round(float(x), 1)
R3 = lambda x: round(float(x), 3)

def rgb(h): h = h.lstrip('#'); return [R3(int(h[i:i + 2], 16) / 255) for i in (0, 2, 4)]

class K:
    """keyframes: K((t, value[, ease]), ...); the ease belongs to the segment that starts at the key"""
    def __init__(self, *keys): self.keys = [(k + ('io',))[:3] for k in keys]
    def shift(self, dt): return K(*[(t + dt, v, e) for t, v, e in self.keys])

def _seq(v): return [R1(x) for x in v] if isinstance(v, (list, tuple)) else [R1(v)]

def prop(v, path=False):
    if not isinstance(v, K):
        if path: return {'a': 0, 'k': v}
        return {'a': 0, 'k': [R1(x) for x in v] if isinstance(v, (list, tuple)) else R1(v)}
    ks = sorted(v.keys, key=lambda k: k[0]); out = []
    for n, (t, val, e) in enumerate(ks):
        d = {'t': R1(t), 's': [val] if path else _seq(val)}
        if n < len(ks) - 1:
            if e == 'hold': d['h'] = 1
            else:
                x1, y1, x2, y2 = EASE[e] or (.333, .333, .667, .667) if isinstance(e, str) else e
                d['o'] = {'x': [x1], 'y': [y1]}; d['i'] = {'x': [x2], 'y': [y2]}
        out.append(d)
    return {'a': 1, 'k': out}

def bez(d):
    """svg path -> list of lottie contours"""
    res = []; cur = None
    def done():
        nonlocal cur
        if cur and len(cur['v']) > 1:
            v = cur['v']
            if cur['c'] and abs(v[0][0] - v[-1][0]) < .05 and abs(v[0][1] - v[-1][1]) < .05 and len(v) > 2:
                cur['i'][0] = cur['i'][-1]; [cur[k].pop() for k in ('v', 'i', 'o')]
            res.append({'c': cur['c'], 'v': [[R1(a), R1(b)] for a, b in cur['v']], 'i': [[R1(a), R1(b)] for a, b in cur['i']], 'o': [[R1(a), R1(b)] for a, b in cur['o']]})
        cur = None
    def add(c1, c2, p):
        a = cur['v'][-1]; cur['o'][-1] = [c1[0] - a[0], c1[1] - a[1]]; cur['v'].append(p); cur['i'].append([c2[0] - p[0], c2[1] - p[1]]); cur['o'].append([0, 0])
    P = lambda z: [z.x, z.y]
    for s in Path(d):
        if isinstance(s, Move): done(); cur = {'c': False, 'v': [P(s.end)], 'i': [[0, 0]], 'o': [[0, 0]]}
        elif isinstance(s, Close): cur['c'] = True; done()
        elif isinstance(s, Line): add(P(s.start), P(s.end), P(s.end))
        elif isinstance(s, CubicBezier): add(P(s.control1), P(s.control2), P(s.end))
        elif isinstance(s, QuadraticBezier):
            a, q, b = P(s.start), P(s.control), P(s.end); add([a[0] + 2 / 3 * (q[0] - a[0]), a[1] + 2 / 3 * (q[1] - a[1])], [b[0] + 2 / 3 * (q[0] - b[0]), b[1] + 2 / 3 * (q[1] - b[1])], b)
        elif isinstance(s, Arc):
            for c in s.as_cubic_curves(): add(P(c.control1), P(c.control2), P(c.end))
    done(); return res

class Lin:
    """linear gradient from a to b (points, may be K); stops (offset, colour[, alpha 0..1])"""
    t = 1
    def __init__(self, a, b, *stops): self.a, self.b, self.stops = a, b, stops
class Rad(Lin): t = 2   # a = centre, b = a point on the edge

def grad(g, o=100):
    k = []; al = any(len(s) > 2 for s in g.stops)
    for s in g.stops: k += [R3(s[0])] + rgb(s[1])
    if al:
        for s in g.stops: k += [R3(s[0]), R3(s[2] if len(s) > 2 else 1)]
    d = {'ty': 'gf', 'o': prop(o), 'r': 1, 'g': {'p': len(g.stops), 'k': {'a': 0, 'k': k}}, 's': prop(g.a), 'e': prop(g.b), 't': g.t}
    if g.t == 2: d['h'] = prop(0); d['a'] = prop(0)
    return d

def tr(p=(0, 0), a=(0, 0), s=100, r=0, o=100, sk=0):
    sc = lambda v: v if isinstance(v, (list, tuple)) else (v, v)
    s = K(*[(t, sc(v), e) for t, v, e in s.keys]) if isinstance(s, K) else sc(s)
    d = {'ty': 'tr', 'p': prop(p), 'a': prop(a), 's': prop(s), 'r': prop(r), 'o': prop(o), 'sk': prop(sk), 'sa': prop(0)}
    return d

def S(d, fill=None, st=None, w=0, fo=100, so=100, trim=None, cap=2, morph=None, **t):
    """one painted shape. st/w = solid stroke under the fill (so half of it shows outside); trim = (start %, end %, offset deg); morph = K of svg paths"""
    it = []
    if morph:
        ks = [(q, bez(x), e) for q, x, e in morph.keys]
        for n in range(len(ks[0][1])): it.append({'ty': 'sh', 'ks': prop(K(*[(q, b[n], e) for q, b, e in ks]), True)})
    else:
        for x in (d if isinstance(d, (list, tuple)) else [d]):
            for b in bez(x): it.append({'ty': 'sh', 'ks': prop(b, True)})
    if trim: it.append({'ty': 'tm', 's': prop(trim[0]), 'e': prop(trim[1]), 'o': prop(trim[2] if len(trim) > 2 else 0), 'm': 1})
    if fill: it.append(grad(fill, fo) if isinstance(fill, Lin) else {'ty': 'fl', 'c': {'a': 0, 'k': rgb(fill) + [1]}, 'o': prop(fo), 'r': 1})
    if st: it.append({'ty': 'st', 'c': {'a': 0, 'k': rgb(st) + [1]}, 'o': prop(so), 'w': prop(w), 'lc': cap, 'lj': 2})
    it.append(tr(**t)); return {'ty': 'gr', 'it': it}

def G(*ch, **t):
    flat = []
    for c in ch: flat += c if isinstance(c, list) else [c]
    return {'ty': 'gr', 'it': [c for c in reversed(flat) if c] + [tr(**t)]}

def doc(*ch):
    g = G(*ch); T = {'o': prop(100), 'r': prop(0), 'p': prop((256, 256, 0)), 'a': prop((256, 256, 0)), 's': prop((100, 100, 100))}
    return {'tgs': 1, 'v': '5.5.2', 'fr': 60, 'ip': 0, 'op': END, 'w': 512, 'h': 512, 'nm': 'Clutch', 'ddd': 0, 'assets': [],
            'layers': [{'ddd': 0, 'ind': 1, 'ty': 4, 'nm': 'c', 'sr': 1, 'ks': T, 'ao': 0, 'shapes': g['it'][:-1], 'ip': 0, 'op': END, 'st': 0, 'bm': 0}]}

def save(d, f):
    b = json.dumps(d, separators=(',', ':')).encode(); z = gzip.compress(b, 9, mtime=0); open(f, 'wb').write(z); return len(z)

# ---------- shapes ----------
def ci(x, y, r, ry=None):
    ry = r if ry is None else ry; k = .5523
    return f'M{x} {y-ry}C{x+k*r} {y-ry} {x+r} {y-k*ry} {x+r} {y}C{x+r} {y+k*ry} {x+k*r} {y+ry} {x} {y+ry}C{x-k*r} {y+ry} {x-r} {y+k*ry} {x-r} {y}C{x-r} {y-k*ry} {x-k*r} {y-ry} {x} {y-ry}Z'
def cr(x, y, r):  # the same circle the other way round (a hole)
    k = .5523; return f'M{x} {y-r}C{x-k*r} {y-r} {x-r} {y-k*r} {x-r} {y}C{x-r} {y+k*r} {x-k*r} {y+r} {x} {y+r}C{x+k*r} {y+r} {x+r} {y+k*r} {x+r} {y}C{x+r} {y-k*r} {x+k*r} {y-r} {x} {y-r}Z'
def rr(x, y, w, h, r):
    r = min(r, w / 2, h / 2); k = .4477 * r; X, Y = x + w, y + h
    return f'M{x+r} {y}L{X-r} {y}C{X-k} {y} {X} {y+k} {X} {y+r}L{X} {Y-r}C{X} {Y-k} {X-k} {Y} {X-r} {Y}L{x+r} {Y}C{x+k} {Y} {x} {Y-k} {x} {Y-r}L{x} {y+r}C{x} {y+k} {x+k} {y} {x+r} {y}Z'
def pg(*p): return 'M' + 'L'.join(f'{a} {b}' for a, b in p) + 'Z'
def rp(pts, r):
    """polygon with rounded corners; r = one radius or one for each corner"""
    n = len(pts); R = r if isinstance(r, (list, tuple)) else [r] * n; o = ''
    for i, (x, y) in enumerate(pts):
        a, b = pts[i - 1], pts[(i + 1) % n]; la, lb = math.dist(a, (x, y)), math.dist(b, (x, y)); q = min(R[i], la / 2, lb / 2)
        p1 = (x + (a[0] - x) / la * q, y + (a[1] - y) / la * q); p2 = (x + (b[0] - x) / lb * q, y + (b[1] - y) / lb * q); k = .62
        o += f'{"L" if o else "M"}{p1[0]:.1f} {p1[1]:.1f}C{p1[0]+(x-p1[0])*k:.1f} {p1[1]+(y-p1[1])*k:.1f} {p2[0]+(x-p2[0])*k:.1f} {p2[1]+(y-p2[1])*k:.1f} {p2[0]:.1f} {p2[1]:.1f}'
    return o + 'Z'
def star4(x, y, r, q=.2):
    k = r * q; return f'M{x} {y-r}Q{x+k*.4} {y-k*.4} {x+r} {y}Q{x+k*.4} {y+k*.4} {x} {y+r}Q{x-k*.4} {y+k*.4} {x-r} {y}Q{x-k*.4} {y-k*.4} {x} {y-r}Z'
def tf(d, s=1, x=0, y=0, r=0):
    p = Path(d); p *= f'translate({x},{y}) rotate({r}) scale({s})'; p.reify(); return p.d(relative=False)

# ---------- effects ----------
def spark(x, y, r, t, dur=36, c='#FFFFFF', rot=60):
    """a four-pointed twinkle"""
    z = [(0, 0)] if t > 0 else []
    return S(star4(0, 0, r), c, p=(x, y), s=K(*[(a, b) for a, b in z], (t, 0, 'out'), (t + dur * .4, 100, 'io'), (t + dur, 0)), r=K((t, 0), (t + dur, rot)))
def shine(d, x0, x1, t0, t1, w=90, tilt=.45, a=.75, y=256, c='#FFFFFF'):
    """a light band that runs over the shape d from x0 to x1: only the gradient's ends move"""
    v = [q for x in (d if isinstance(d, (list, tuple)) else [d]) for b in bez(x) for q in b['v']]; pr = [a + b * tilt for a, b in v]; m = w * (1 + tilt * tilt)  # start and end fully outside the shape
    x0, x1 = min(pr) - y * tilt - m, max(pr) - y * tilt + m; ux, uy = 1, tilt; P = lambda x, k: (x + k * w * ux, y + k * w * uy)
    A = K((0, P(x0, -1), 'hold'), (t0, P(x0, -1), 'io'), (t1, P(x1, -1))); B = K((0, P(x0, 1), 'hold'), (t0, P(x0, 1), 'io'), (t1, P(x1, 1)))
    return S(d, Lin(A, B, (0, c, 0), (.32, c, 0), (.36, c, a), (.6, c, a), (.64, c, 0), (.72, c, 0), (.75, c, a * .7), (.81, c, a * .7), (.84, c, 0), (1, c, 0)))
def rays(x, y, r0, r1, n, t, dur=26, w=14, c='#FFC53D', off=0, arc=360):
    """short lines thrown out of a point"""
    out = []
    for i in range(n):
        q = math.radians(off + arc * i / (n if arc == 360 else max(1, n - 1))); ux, uy = math.cos(q), math.sin(q)
        out.append(S(f'M{x+ux*r0:.1f} {y+uy*r0:.1f}L{x+ux*r1:.1f} {y+uy*r1:.1f}', st=c, w=w, trim=(K((t, 0, 'hold'), (t + dur * .3, 0, 'out'), (t + dur, 100)), K((t, 0, 'out'), (t + dur * .7, 100))), o=K((0, 0, 'hold'), (t, 100, 'hold'), (t + dur * .7, 100, 'lin'), (t + dur * .95, 0))))
    return out

def fit(d, pad=5, big=1.1):
    """the whole movement inside the canvas: measures it in rlottie at half size, then scales and centres the layer"""
    import numpy as np
    from rlottie_python import LottieAnimation
    ks = d['layers'][0]['ks']; ks['s'] = prop((50, 50, 100)); a = LottieAnimation.from_data(json.dumps(d)); u = None
    for i in range(0, 180, 2):
        m = np.asarray(a.render_pillow_frame(frame_num=i).convert('RGBA'))[..., 3] > 6; y, x = np.where(m.any(1))[0], np.where(m.any(0))[0]
        q = [x[0], y[0], x[-1] + 1, y[-1] + 1]; u = q if u is None else [min(u[0], q[0]), min(u[1], q[1]), max(u[2], q[2]), max(u[3], q[3])]
    x0, y0, x1, y1 = [256 + (v - 256) * 2 for v in u]; k = min((512 - 2 * pad) / (x1 - x0), (512 - 2 * pad) / (y1 - y0), big)
    ks['a'] = prop(((x0 + x1) / 2, (y0 + y1) / 2, 0)); ks['s'] = prop((round(k * 100, 1), round(k * 100, 1), 100)); d['_k'] = round(k, 2); d.pop('_k'); return d
