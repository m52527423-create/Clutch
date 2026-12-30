"""The fire of the pack (30.12, third try). The owner: the drawn shape was right, the burning was not (first: spikes that wobble; second: tongues that climb like on rails; the gas simulation: too much).
So the drawing stays flat (dark outline, red, yellow, white) and only the motion comes from a flow: every point of the picture asks where its gas was before. The gas leaves the round body, rises faster and
faster, is drawn together towards the tip, is rocked by eddies that climb with it, and cools down; where it is still hot enough there is flame. Tongues are born, stretch, tear off and go out by themselves.
Everything in time is a whole number of periods, so the loop has no seam."""
import numpy as np, math, os
PI = math.pi; BOX = 600   # the flow is worked out on a square a bit bigger than the picture: x -44 … 556, y -88 … 512
P = 180   # frames of the period (60 a second)
CX, Y0, HT = 256., 482., 452.
class Fire:
    """puffs = (when it leaves the body, side -1 … 1, half width, how long it lives, strength): each is a tongue: thin at first (the tip), then wide"""
    def __init__(s, seed=1, H=1., W=1., v0=4.2, v1=8.5, swirl=1., cool=1.1, cx=CX, y0=Y0, r=172., foot=.36, per=P, lag=0, core=(.66, 1.16, .07), puffs=((4, -.70, .46, 42, 1.3), (48, .68, .46, 42, 1.26), (28, .42, .3, 30, 1.05), (73, -.40, .3, 30, 1.05), (92, -.66, .5, 42, 1.34), (137, .70, .44, 40, 1.2), (119, .36, .32, 30, 1.0), (164, -.44, .3, 30, 1.1))):
        s.per, s.H, s.W, s.v0, s.v1, s.sw, s.cool, s.cx, s.y0, s.r, s.foot, s.lag, s.core, s.puffs = per, H, W, v0, v1, swirl, cool, cx, y0, r, foot, lag, core, puffs
        g = np.random.RandomState(seed); s.m = []
        for m, ly, lx, a in ((1, 330, 620, 1.), (1, 280, -480, .7), (2, 260, 420, .8), (2, 220, -360, .5), (3, 200, 300, .3)):   # eddies: turns in half a period, size up, size across, strength
            s.m.append((2 * PI * 2 * m / per, 2 * PI / ly, 2 * PI / lx, a, g.uniform(0, 2 * PI)))
        s.m += [(2 * PI / per, 2 * PI / 420, 2 * PI / 700, .3, 1.), (2 * PI * 3 / per, 2 * PI / 280, -2 * PI / 460, .3, 2.6)]   # two slow ones, so that the second half is not the first again
    def width(s, h):   # half width of the stream at the height h (0 foot … 1 tip)
        return np.interp(h, (-.1, .30, .40, .5, .65, .8, 1., 1.3), (1., 1., .99, .95, .82, .62, .35, .14))
    def vel(s, x, y, t):
        h = np.clip((s.y0 - y) / (HT * s.H), -.1, 1.3); vy = s.v0 + s.v1 * np.clip(h - s.foot, 0, .9); e = .05; w = s.width(h); c = (s.width(h + e) - s.width(h - e)) / (2 * e) / w / (HT * s.H) * vy
        amp = s.sw * 2.0 * (.1 + 1.3 * np.clip(h - .2, 0, .9)); vx = c * (x - s.cx); wy = 0
        for w_, ky, kx, a, p in s.m:
            q = ky * (y - s.y0) + kx * (x - s.cx) + w_ * t + p; co = np.cos(q) * a * amp; vx = vx + co; wy = wy - co * kx / ky * .6
        return vx, -vy + wy
    def heat(s, u, t0, age):
        """what is left of the heat of the gas that left the body at the place u and the time t0"""
        a = age * s.cool / 40.; v = 1 - u * u - 1.5 * a ** 2.3; w, k, z = s.core; pu = 1 + z * np.sin(2 * PI * 4 * (t0 - s.lag) / s.per + .6) + z * .7 * np.sin(2 * PI * 5 * (t0 - s.lag) / s.per + 2.1); v = np.maximum(v, k * pu * (1 - np.abs(u / w) ** 1.5 * .9) - 1.0 * a)
        for t1, u1, w1, L, k1 in s.puffs:
            z = ((t0 - s.lag - t1) % s.per) / L; g = np.where(z < 1, np.clip(z / .7, 0, 1) ** 1.2, 0); fade = 1 - np.clip((z - .5) / .5, 0, 1) ** 2; v = np.maximum(v, np.where(z < 1, k1 * (1 - np.abs((u - u1) / (w1 * g + 1e-3)) ** 1.6) * fade * np.clip((1 - np.abs(u)) * 5, 0, 1) - .92 * a, -9))
        return v
    def shape(s, t, n=171):
        """> 0 = flame"""
        g = (np.arange(n) + .5) * BOX / n; x, y = np.meshgrid(g - 44, g - 88); X, Y = x.copy(), y.copy(); ys = s.y0 - s.foot * HT * s.H; R = s.r * s.W; val = np.full(x.shape, -2.); done = Y >= ys; dt = 1.5; T = 0; cx = s.cx
        for i in range(60):
            vx, vy = s.vel(X, Y, t - T); vx, vy = s.vel(X - vx * dt / 2, Y - vy * dt / 2, t - T - dt / 2); X2, Y2 = X - vx * dt, Y - vy * dt
            hit = (~done) & (Y2 >= ys); k = np.where(hit, (ys - Y) / np.where(hit, Y2 - Y, 1), 0); age = T + dt * k; val = np.where(hit, s.heat((X + (X2 - X) * k - cx) / R, t - age, age), val); done |= hit; X, Y = np.where(done, X, X2), np.where(done, Y, Y2); T += dt
        return np.where(y >= ys, 1 - ((x - cx) / R) ** 2 - ((y - ys) / (s.y0 - ys)) ** 2, np.clip(val - 1.2 * np.clip((s.y0 - y) / (HT * s.H) - 1., 0, 1), -1, 2))

# ---- from the field to a drawing ----
def _fit(p, tol):
    """a closed line of points -> corners and smooth nodes of a bezier path (Schneider's fit between corners)"""
    n = len(p); d = np.linalg.norm(np.roll(p, -1, 0) - p, axis=1); L = d.sum(); m = max(24, int(L / 3.4)); cum = np.concatenate([[0], np.cumsum(d)]); q = np.vstack([p, p[:1]]); u = np.linspace(0, L, m, endpoint=False); p = np.stack([np.interp(u, cum, q[:, i]) for i in (0, 1)], 1)
    k = 3; a = p - np.roll(p, k, 0); b = np.roll(p, -k, 0) - p; ang = np.degrees(np.abs(np.arctan2(a[:, 0] * b[:, 1] - a[:, 1] * b[:, 0], (a * b).sum(1)))); cor = [i for i in range(m) if ang[i] > 62 and ang[i] == max(ang[(i + j) % m] for j in range(-5, 6))]
    if not cor: cor = [int(np.argmax(p[:, 1]))]
    out = []
    tan = lambda i: (lambda v: v / (np.linalg.norm(v) + 1e-9))(p[(i + 2) % m] - p[(i - 2) % m])
    def bz(P, t): t = t[:, None]; return P[0] * (1 - t) ** 3 + 3 * P[1] * t * (1 - t) ** 2 + 3 * P[2] * t * t * (1 - t) + P[3] * t ** 3
    def seg(ix, t1, t2):
        Q = p[[i % m for i in ix]]; D = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(Q, axis=0), axis=1))]); t = D / D[-1]; best = None
        for it in range(4):
            b0, b1, b2, b3 = (1 - t) ** 3, 3 * t * (1 - t) ** 2, 3 * t * t * (1 - t), t ** 3; A1, A2 = b1[:, None] * t1, b2[:, None] * t2; R = Q - Q[0] * (b0 + b1)[:, None] - Q[-1] * (b2 + b3)[:, None]; C = np.array([[(A1 * A1).sum(), (A1 * A2).sum()], [(A1 * A2).sum(), (A2 * A2).sum()]]); X = np.array([(A1 * R).sum(), (A2 * R).sum()]); dt = np.linalg.det(C); al = np.linalg.solve(C, X) if abs(dt) > 1e-9 else np.array([D[-1] / 3] * 2)
            if al.min() < D[-1] * .05 or al.max() > D[-1] * 1.5: al = np.array([D[-1] / 3] * 2)
            P = np.array([Q[0], Q[0] + t1 * al[0], Q[-1] + t2 * al[1], Q[-1]]); E = bz(P, t) - Q; e = (E ** 2).sum(1); w = int(np.argmax(e))
            if best is None or e[w] < best[0]: best = (e[w], w, P)
            if e[w] < tol * tol: break
            tt = t[:, None]; d1 = 3 * ((P[1] - P[0]) * (1 - tt) ** 2 + 2 * (P[2] - P[1]) * tt * (1 - tt) + (P[3] - P[2]) * tt * tt); den = (d1 * d1).sum(1) + 1e-9; t = np.clip(t - (E * d1).sum(1) / den, 0, 1); t = np.maximum.accumulate(t)
        if best[0] < tol * tol or len(ix) <= 4: out.append(best[2]); return
        c = min(max(best[1], 2), len(ix) - 3) if len(ix) > 5 else len(ix) // 2; v = tan(ix[c]); seg(ix[:c + 1], t1, -v); seg(ix[c:], v, t2)
    for a, b in zip(cor, cor[1:] + [cor[0] + m]):
        ix = list(range(a, b + 1)); f = lambda v: v / (np.linalg.norm(v) + 1e-9)
        if len(cor) == 1 and ang[a] < 62: t1, t2 = tan(a), -tan(a)
        else: t1, t2 = f(p[(a + 2) % m] - p[a % m]), f(p[(b - 2) % m] - p[b % m])
        seg(ix, t1, t2)
    V = [s[0] for s in out]; return {'c': True, 'v': [tuple(v) for v in V], 'i': [tuple(out[i - 1][2] - V[i]) for i in range(len(V))], 'o': [tuple(s[1] - s[0]) for s in out]}
def contours(f, tol, least, most):
    import contourpy; from scipy.ndimage import gaussian_filter, zoom
    n = f.shape[0]; f = np.pad(f, 2, constant_values=-1); st = BOX / n; out = []
    for l in contourpy.contour_generator(z=f).lines(0.0):
        p = (np.asarray(l)[:-1] - 2 + .5) * st - (44, 88)
        if len(p) < 6: continue
        A = abs(.5 * np.sum(p[:, 0] * np.roll(p[:, 1], -1) - p[:, 1] * np.roll(p[:, 0], -1)))
        if A > least: out.append((A, p))
    out.sort(key=lambda z: -z[0]); return [_fit(p, tol) for _, p in out[:most]]
OUT, MID, HOT = dict(swirl=.8), dict(H=.56, W=.54, y0=460, v0=3.2, v1=5.6, swirl=.7, lag=-6), dict(H=.34, W=.31, y0=446, v0=2.5, v1=3.8, swirl=.5, lag=-10)
def _field(a): return Fire(**a[0]).shape(a[1], a[2]).astype(np.float32)
def _one(a):
    from scipy.ndimage import gaussian_filter
    f, tol = a; f = [gaussian_filter(z, b) for z, b in zip(f, (1.0, 1.25, 1.25))]; f[1] = np.minimum(f[1], f[0] * 3 - .12); f[2] = np.minimum(f[2], f[1] * 3 - .12)
    return [contours(f[0], tol, 500, 3), contours(f[1], tol, 420, 2), contours(f[2], tol, 300, 1)]
def r_fire(step=1, tol=1.5, off=42, k=.86, c=(256, 262), n=171, cache=None):
    import multiprocessing as mp; from rub import S, G, Lin, glow, K, scene, prop, tr, grad, rgb, N, ci, _path
    ts = list(range(0, P, step))
    if cache and os.path.exists(cache): FL = np.load(cache)
    else:
        with mp.Pool() as p: FL = np.array(p.map(_field, [(q, t, n) for q in (OUT, MID, HOT) for t in range(P)], chunksize=4)).reshape(3, P, n, n)
        if cache: np.save(cache, FL)
    with mp.Pool() as p: fr = p.map(_one, [(FL[:, (t + off) % P], tol) for t in ts])
    def pad(b, m):
        """rlottie cuts a contour to the number of points of the NEXT key, even when it holds: every key of a slot gets the same number (the first point again and again)"""
        q = m - len(b['v'])
        if q <= 0: return b
        return {'c': True, 'v': b['v'] + [b['v'][0]] * q, 'i': [[0, 0]] + b['i'][1:] + [b['i'][0]] + [[0, 0]] * (q - 1), 'o': b['o'] + [[0, 0]] * q}
    none = {'c': True, 'v': [[-900, -900]], 'i': [[0, 0]], 'o': [[0, 0]]}
    def lay(j, m, fill, st=None, w=0):
        it = []
        for s in range(m):
            kk = [(t + q * P, _path(f[j][s]) if s < len(f[j]) else none, 'hold') for q in range(N // P) for t, f in zip(ts, fr)]; kk = [z for i, z in enumerate(kk) if i == 0 or z[1] != kk[i - 1][1]]
            top = max(len(z[1]['v']) for z in kk); kk = [(a, pad(b, top), e) for a, b, e in kk]
            if len(kk) > 1: it.append({'ty': 'sh', 'ks': prop(K(*kk), True)})
        it.append(grad(fill, 100) if isinstance(fill, Lin) else {'ty': 'fl', 'c': {'a': 0, 'k': rgb(fill) + [1]}, 'o': prop(100), 'r': 1})
        if st: it.append({'ty': 'st', 'c': {'a': 0, 'k': rgb(st) + [1]}, 'o': prop(100), 'w': prop(w), 'lc': 2, 'lj': 2})
        it.append(tr()); return {'ty': 'gr', 'it': it}
    sp = [S(ci(0, 0, r), col, p=K((0, (x, 250), 'hold'), (t, (x, 250), 'out'), (t + 22, (x + dx * .7, 120), 'lin'), (t + 46, (x + dx, 18))), s=K((0, 0, 'hold'), (t, 0, 'out'), (t + 8, 100), (t + 24, 80), (t + 46, 0))) for x, dx, t, r, col in ((92, -26, 14, 10, '#FF9A2E'), (420, 22, 46, 11, '#FFC53D'), (110, 12, 84, 9, '#FFC53D'), (408, 34, 112, 10, '#FF9A2E'))]
    return scene([glow(256, 290, 250, '#FF4A00', K((0, 62), (45, 90), (90, 62), (135, 90), (180, 62)))] + sp, [lay(0, 3, Lin((256, 60), (256, 478), (0, '#FF9A3D'), (.45, '#FF5A24'), (1, '#FF1A1E')), '#A31000', 44), lay(1, 2, Lin((256, 210), (256, 462), (0, '#FFF27A'), (1, '#FFB01F'))), lay(2, 1, '#FFFCE0')], [], k, c)
if __name__ == '__main__':
    import sys; from rub import save; z = save(r_fire(cache=sys.argv[2] if len(sys.argv) > 2 else None), sys.argv[1]); print(round(z / 1024, 1))
