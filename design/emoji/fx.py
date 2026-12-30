"""Effects for the emoji (30.12, the owner: «анимировать как в NewsEmoji, с эффектами»). Everything is drawn in the canvas 0..512; the object itself stands
in a group scaled by k, so the effects have room round it. Only fills, strokes and gradients Telegram allows."""
import math, random
from emoji20 import *
P0 = (256, 256)
def polar(x, y, r, a): return x + r * math.cos(math.radians(a)), y + r * math.sin(math.radians(a))
def scene(back, core, front, k=.86, c=P0):
    """back effects, the object, front effects"""
    f = lambda L: [z for q in L for z in (q if isinstance(q, list) else [q])]
    return doc(*f(back), G(*f(core), p=c, a=P0, s=k * 100), *f(front))
def on(t0, t1, v=100): return K((0, 0, 'hold'), (max(t0, .1), v, 'hold'), (t1, 0, 'hold'))   # seen only from t0 to t1
def ring_(x, y, r0, r1, t, dur=26, w=26, c='#FFFFFF', ry=1.0):
    """a shock ring: grows and gets thinner"""
    q = lambda r: ci(x, y, r, r * ry)
    return S('', st=c, w=K((0, w, 'hold'), (t, w, 'out'), (t + dur, 0)), so=on(t, t + dur - 1), morph=K((0, q(r0), 'hold'), (t, q(r0), 'out'), (t + dur, q(r1))))
def shards(x, y, r0, r1, n, t, dur=24, L=70, w=30, c='#FFC53D', off=0, arc=360, alt=.66):
    """pointed splinters thrown out of a point; every second one is shorter"""
    out = []
    for i in range(n):
        a = off + arc * i / (n if arc == 360 else max(1, n - 1)); q = alt if i % 2 else 1; l, h = L * q, w * (.8 if i % 2 else 1) / 2
        d = f'M{-l * .35:.1f} 0Q{l * .1:.1f} {-h:.1f} {l * .65:.1f} 0Q{l * .1:.1f} {h:.1f} {-l * .35:.1f} 0Z'
        out.append(S(d, c if isinstance(c, str) else c[i % len(c)], p=K((0, polar(x, y, r0, a), 'hold'), (t, polar(x, y, r0, a), 'out'), (t + dur, polar(x, y, r0 + (r1 - r0) * (.86 if i % 2 else 1), a))), r=a, s=K((0, 0, 'hold'), (t, 40, 'out'), (t + dur * .3, 100, 'in'), (t + dur, (30, 0)))))
    return out
def glow(x, y, r, c, o, a=.75, **t): return S(ci(0, 0, r), Rad((0, 0), (r, 0), (0, c, a), (.45, c, a * .45), (1, c, 0)), fo=o, **dict(dict(p=(x, y)), **t))
def flash(x, y, r, t, c1='#FF9A00', c2='#FFF6B8', n=8, dur=22, rot=0):
    """a comic flash: a spiky star in two colours that jumps out and closes"""
    st = lambda R, q: pg(*[(math.cos(math.pi * i / n) * R * (1 if i % 2 == 0 else q), math.sin(math.pi * i / n) * R * (1 if i % 2 == 0 else q)) for i in range(2 * n)])
    s = lambda v: K((0, 0, 'hold'), (t, 20, 'out'), (t + 5, v, 'io'), (t + dur, 0)); R = K((0, rot, 'hold'), (t, rot), (t + dur, rot + 26))
    return [S(st(r, .46), c1, p=(x, y), s=s(100), r=R), S(st(r * .66, .46), c2, p=(x, y), s=s(100), r=R)]
def fly(x, y, vx, vy, t, dur, g=.35, step=6):
    """the way of a thrown thing: speed per frame, gravity per frame^2"""
    ks = [(0, (x, y), 'hold')]; i = 0
    while i <= dur: ks.append((t + i, (x + vx * i, y + vy * i + g * i * i / 2), 'lin')); i += step
    return K(*ks)
CONF = ['#FFD21F', '#FF4D9D', '#4FC3FF', '#7BE33A', '#B06BFF', '#FF7A1A']
def confetti(x, y, n, t, a0, a1, v0=7.5, v1=11, g=.34, dur=66, seed=1, size=34):
    R = random.Random(seed); out = []
    for i in range(n):
        a = math.radians(a0 + (a1 - a0) * (i + R.uniform(.2, .8)) / n); v = R.uniform(v0, v1); T = t + R.randint(0, 5); w = size * R.uniform(.55, .8); sp = R.choice((-1, 1)) * R.uniform(3, 7); fl = R.uniform(8, 13)
        d = rr(-w / 2, -size / 2, w, size, 7) if i % 3 else ci(0, 0, size * .36)
        out.append(S(d, CONF[i % 6], p=fly(x, y, v * math.cos(a), v * math.sin(a), T, dur, g), r=K((T, i * 47), (T + dur, i * 47 + sp * dur)),
                     s=K((0, 0, 'hold'), (T, 0, 'out'), (T + 6, 100), *[(T + 6 + fl * (j + 1), (100 if j % 2 else 25, 100)) for j in range(3)], (T + dur * .8, 90, 'in'), (T + dur, 0))))
    return out
def bits(x, y, n, t, a0, a1, v0, v1, g=.4, dur=36, r=15, c=('#FFC53D', '#FF8A00', '#FFF06A'), seed=3):
    """hot drops with gravity"""
    R = random.Random(seed); out = []
    for i in range(n): a = math.radians(a0 + (a1 - a0) * (i + .5) / n); v = R.uniform(v0, v1); out.append(S(ci(0, 0, r * R.uniform(.7, 1.15)), c[i % len(c)], p=fly(x, y, v * math.cos(a), v * math.sin(a), t, dur, g), s=K((0, 0, 'hold'), (t, 100, 'hold'), (t + dur * .4, 100, 'in'), (t + dur, 0))))
    return out
def puff(x, y, dx, dy, r, t, dur=34, c='#E9EEF6'):
    """a ball of dust: swells, drifts, closes"""
    return S(ci(0, 0, r), c, p=K((0, (x, y), 'hold'), (t, (x, y), 'out'), (t + dur, (x + dx, y + dy))), s=K((0, 0, 'hold'), (t, 20, 'out'), (t + dur * .35, 100, 'io'), (t + dur, 0)))
def beams(x, y, R, n, t0, t1, c='#FFE27A', a=.8, turn=50, w=.42):
    """a sunburst behind the object"""
    L = []
    for i in range(n): q, h = 360 * i / n, 180 / n * w * 2 / 2; A, B = polar(0, 0, R, q - h), polar(0, 0, R, q + h); L.append(pg((0, 0), A, B))
    return S(L, Rad((0, 0), (R, 0), (0, c, a), (.74, c, a), (1, c, 0)), p=(x, y), r=K((0, 0), (t0, 0, 'lin'), (t1, turn)), s=K((0, 0, 'hold'), (t0, 30, 'out'), (t0 + 14, 106), (t0 + 24, 100), (t1 - 16, 100, 'in'), (t1, 0)), fo=K((0, 0, 'hold'), (t0, 100, 'hold'), (t1 - 20, 100), (t1, 0)))
def swoosh(x, y, R, w, a0, a1, t, dur, c='#FFFFFF', o=85, n=0, step=3):
    """the trace of a fast swing: a crescent on the circle R, the head runs a0 -> a1, the tail catches up and thins out"""
    n = n or max(12, round(abs(a1 - a0) / 11)); e = lambda u: 1 - (1 - max(0, min(1, u))) ** 2.2
    def q(T):
        u = (T - t) / dur; h, b = a0 + (a1 - a0) * e(u / .5), a0 + (a1 - a0) * e((u - .28) / .72); L = [b + (h - b) * k / n for k in range(n + 1)]
        A = [polar(x, y, R, a) for a in L]; B = [polar(x, y, R - w * (k / n) ** .8 * (1 - .4 * u), a) for k, a in enumerate(L)][::-1]; return pg(*[(round(p, 1), round(z, 1)) for p, z in A + B])
    ks = [(t + i * step, q(t + i * step), 'lin') for i in range(int(dur / step) + 1)]
    return S('', c, fo=on(t, t + dur - 1, o), morph=K((0, ks[0][1], 'hold'), *ks))
def waves(x, y, rs, t, side, c, dur=30, w=22, span=38, gap=6):
    """sound: arcs that run away from the object"""
    out = []
    for i, r in enumerate(rs):
        q = lambda R: (lambda a, b: f'M{a[0]:.1f} {a[1]:.1f}A{R:.1f} {R:.1f} 0 0 1 {b[0]:.1f} {b[1]:.1f}')(polar(x, y, R, side - span), polar(x, y, R, side + span)); T = t + i * gap
        out.append(S('', st=c, w=K((0, 0, 'hold'), (T, 4, 'out'), (T + 8, w, 'io'), (T + dur, 0)), so=on(T, T + dur - 1), morph=K((0, q(r), 'hold'), (T, q(r), 'out'), (T + dur, q(r + 46)))))
    return out
def twinkle(x, y, r, t, dur=34, c='#FFFFFF'): return [S(star4(0, 0, r, .16), c, p=(x, y), s=K((0, 0, 'hold'), (t, 0, 'out'), (t + dur * .4, 100, 'io'), (t + dur, 0)), r=K((t, -20), (t + dur, 40)))]
def jitter(t, dur, a=9, x=256, y=256, step=3):
    """the camera shakes after a blow and calms down"""
    R = random.Random(int(t)); ks = [(0, (x, y), 'hold'), (t, (x, y), 'lin')]; i = step
    while i < dur: k = a * (1 - i / dur); s = 1 if (i // step) % 2 else -1; ks.append((t + i, (x + s * k, y + R.uniform(-.7, .7) * k), 'lin')); i += step
    return K(*ks, (t + dur, (x, y)))
