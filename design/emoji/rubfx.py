"""The pack with a rubber body (30.12, after the owner's comparison with NewsEmoji): python3 rubfx.py <dir> [names]"""
import os, sys
from rub import *
import emoji20 as E1, emoji63 as E2
DR = {r[0]: r[2] for r in E1.PACK + E2.PACK2}
def P(n): return flat(DR[n]())

# ---------- fire: tongues that run up the body ----------
def flame(cx, y0, H, w, n, cyc, A, lean=0, vb=.3, seed=0, top=.94, flare=None):
    """contours(t) of a flame: a drop with n tongues on each side that climb from the foot to the tip; cyc = climbs in a loop. The right side is half a step behind."""
    fl = flare or (lambda t: 0)
    def base(v, s):
        q = w * math.sqrt(max(0, 1 - (1 - v / vb) ** 2)) if v < vb else w * max(0, 1 - ((v - vb) / (1 - vb)) ** 1.12) ** 1.02
        return (s * q, v * H)
    def shape(t):
        a = 1 + fl(t); out = []
        for s in (-1, 1):
            ph = (t * cyc / N + (0 if s < 0 else .5) + seed) % 1; side = []
            for i in range(n):
                v = .07 + (i + ph) / n * (top - .07); e = math.sin(PI * min(1, max(0, (v - .07) / (top - .07)))) ** .85; e *= 1.28 - .86 * (v - .07) / (top - .07); k = A * a * e * (1 + .3 * math.sin(2 * PI * 3 * t / N + (0 if s < 0 else 2.4) + i * 1.9))
                bx, by = base(v, s); tx, ty = base(min(1, v + .13 * e), s); side.append(((bx - s * k * .2, by + 4), (tx + s * k * .46, ty + k * .84), k))
            out.append(side)
        L, R = out; tip = (w * .16 * math.sin(2 * PI * cyc * t / N + 1), H * (1 + .06 * fl(t))); pts = [((0, 0), None, None)]; V, I, O = [(0, 0)], [(-w * .5, 0)], [(w * .5, 0)]
        def put(p, i, o): V.append(p); I.append(i); O.append(o)
        for (b, tp, k) in R:   # up the right side
            put(b, (k * .02, k * .34), (k * .62, k * .02)); put(tp, (k * .1, -k * .66), (-k * .2, -k * .4))
        put(tip, (H * .06, -H * .17), (-H * .035, -H * .13))
        for (b, tp, k) in reversed(L): put(tp, (k * .2, -k * .4), (-k * .1, -k * .66)); put(b, (-k * .62, k * .02), (-k * .02, k * .34))
        m = lambda p: (cx + p[0], y0 - p[1]); d = lambda p: (p[0], -p[1]); return [{'c': True, 'v': [m(p) for p in V], 'i': [d(p) for p in I], 'o': [d(p) for p in O]}]
    j = [round((q + z - seed) * N / cyc) for q in range(-2, cyc + 3) for z in (0, .5)]; return shape, sorted(set(x for x in j if 0 < x <= N))
def r_fire():
    fl = add(hump(64, 20, .55), hump(150, 12, .2)); sy = add(.97, wav(5, .055), wav(8, .035, 1), hump(64, 18, .07), hump(38, 9, -.14)); F = rig(256, 488, 440, sy=sy, sx=inv(sy, .8), bend=add(wav(2, 9), wav(5, 6, 2), wav(7, 4, 4)))
    def lay(sh, jm, F_, fill, st=None, w=0): return M(lambda t: bend_(sh(t), F_(t)), fill, st, w, ts=frames(0, N, 2), jumps=jm, tol=1.6)
    a, ja = flame(256, 488, 452, 186, 3, 5, 104, flare=fl, vb=.32); I = 'M256 446C198 446 158 408 158 354C158 304 196 282 214 226C262 248 290 288 296 330C308 322 314 310 316 296C340 320 352 340 352 366C350 414 314 446 256 446Z'; J = 'M256 440C224 440 202 418 202 388C202 356 226 344 238 312C266 328 284 352 286 374C292 370 296 364 298 356C308 370 312 382 310 394C306 424 284 440 256 440Z'
    F2 = rig(256, 448, 226, sy=add(1.06, wav(5, .13, 2), wav(8, .07), hump(64, 18, .3)), sx=add(1, wav(5, -.08, 2)), bend=add(wav(5, 17, 1), wav(8, 11, 3))); F3 = rig(256, 442, 134, sy=add(1, wav(5, .15, 3), wav(9, .08), hump(64, 18, .3)), sx=add(1, wav(5, -.09, 3)), bend=add(wav(5, 24, .2), wav(9, 13, 1)))
    drop = lambda x, y, dx, h, t, z: S(ci(0, 0, 15, 21), '#FF5A1E', '#A31000', 15, p=K((0, (x, y), 'hold'), (t, (x, y), 'out'), (t + 30, (x + dx, y - h))), r=dx * .5, s=K((0, 0, 'hold'), (t, 60, 'out'), (t + 7, 100 * z, 'io'), (t + 30, 0)))
    dr = [drop(*q) for q in ((106, 250, -34, 150, 6, 1), (410, 230, 30, 170, 24, 1.1), (150, 150, -20, 110, 44, .9), (96, 280, -40, 190, 60, 1.3), (420, 250, 34, 200, 66, 1.35), (346, 130, 26, 100, 74, 1.1), (108, 240, -30, 160, 98, 1), (412, 240, 26, 150, 116, 1.05), (156, 160, -16, 120, 134, .9), (400, 220, 30, 150, 148, .8))]
    return scene([glow(256, 300, 254, '#FF4A00', K((0, 55), (38, 35), (62, 100), (100, 50), (150, 70), (180, 55)))], [dr, lay(a, ja, F, '#A31000', '#A31000', 46), lay(a, ja, F, Lin((256, 70), (256, 488), (0, '#FF9A45'), (1, '#FF1E1E'))), rub(I, F2, Lin((256, 230), (256, 446), (0, '#FFF27A'), (1, '#FFB01F'))), rub(J, F3, '#FFFCE0')], [], .93, (256, 252))

# ---------- LIVE: the plate rolls up into the record button and back ----------
def rre(x, y, w, h, rx, ry):
    kx, ky = .4477 * rx, .4477 * ry; X, Y = x + w, y + h
    return f'M{x+rx} {y}L{X-rx} {y}C{X-kx} {y} {X} {y+ky} {X} {y+ry}L{X} {Y-ry}C{X} {Y-ky} {X-kx} {Y} {X-rx} {Y}L{x+rx} {Y}C{x+kx} {Y} {x} {Y-ky} {x} {Y-ry}L{x} {y+ry}C{x} {y+ky} {x+kx} {y} {x+rx} {y}Z'
def r_live():
    c = C['red']; L = word('LIVE', 256, 372, 130, -3); T, D = 26, 112; u = spring(tw((0, 0), (T - 4, 0, 'in'), (T + 4, 1), (D - 4, 1, 'in'), (D + 3, 0)), .2, .42); u2 = spring(tw((0, 0), (T - 4, 0, 'in'), (T + 4, 1), (D - 4, 1, 'in'), (D + 3, 0)), .13, .24)
    R = spring(tw((0, 168), (44, 168), (52, 132, 'in'), (58, 206, 'out'), (74, 172), (82, 132, 'in'), (88, 212, 'out'), (102, 176), (108, 200), (180, 168)), .3, .5); sq = spring(tw((0, 1), (8, 1), (15, .84), (T - 6, 1.05, 'in'), (T, .55, 'out'), (T + 5, 1), (D + 2, 1.1, 'in'), (D + 6, .6, 'out'), (D + 14, 1.12), (D + 24, 1)), .28, .3)
    def plate(t):
        a, b = u(t), u2(t); w = 472 + (2 * R(t) - 472) * a; h = (204 + (2 * R(t) - 204) * b) * sq(t); w /= sq(t) ** .45; r = min(w, h) / 2 * max(0, min(1, .53 + .47 * a)); cy = 474 + (256 + R(t) - 474) * b; rx, ry = 54 + (w / 2 - 54) * min(1, max(0, a)), 54 + (h / 2 - 54) * min(1, max(0, a)); return bez(rre(256 - w / 2, cy - h, w, h, min(rx, w / 2), min(ry, h / 2)))
    gp = lambda t: (lambda B: (lambda x, y: (x, B[0] if y < 300 else B[1])))((min(p[1] for p in plate(t)[0]['v']), max(p[1] for p in plate(t)[0]['v'])))
    out = [M(plate, c[2], c[2], W), M(plate, Lin((256, 270), (256, 474), (0, c[0]), (1, c[1])), g=gp)]
    for i, d in enumerate(L):
        x = [104, 176, 270, 396][i]; a, b = 18 + (3 - i) * 1.5, D + 4 + i * 6; z = spring(tw((0, 1), (a, 1, 'in'), (a + 8, 0), (b, 0, 'out'), (b + 5, 1)), .24, .3); jy = spring(tw((0, 1), (b, .3), (b + 6, 1.5, 'out'), (b + 13, .8), (b + 20, 1)), .3, .34); cx = tw((0, 0), (a, 0, 'in'), (a + 9, 1), (b - 1, 1, 'hold'), (b, 0))
        out.append(rub(d, comp(rig(x, 437, 130, sy=lambda t, z=z, j=jy: max(0, z(t) * j(t)), sx=lambda t, z=z, j=jy: max(0, z(t)) / max(.4, j(t)) ** .4), move(lambda t, q=cx, x=x: (256 - x) * .8 * q(t), lambda t, q=cx: -120 * q(t))), '#FFFFFF', so=0, o=K((0, 100, 'hold'), (T + 10, 0, 'hold'), (D + 4, 100, 'hold'))))
    gb = M(lambda t: bend_(bez('M-.72 -.12C-.66 -.44 -.44 -.66 -.14 -.72'), (lambda B: lambda x, y: ((B[0] + B[2]) / 2 + x * (B[2] - B[0]) / 2, (B[1] + B[3]) / 2 + y * (B[3] - B[1]) / 2))([min(p[0] for p in plate(t)[0]['v']), min(p[1] for p in plate(t)[0]['v']), max(p[0] for p in plate(t)[0]['v']), max(p[1] for p in plate(t)[0]['v'])])), None, '#FFFFFF', 24, so=K((0, 0, 'hold'), (T + 4, 0), (T + 12, 95, 'hold'), (D - 8, 95), (D - 2, 0))); out.append(gb)
    dy = tw((0, 0), (6, 0, 'out'), (16, -74, 'in'), (T, 190, 'hold'), (D + 2, 190, 'hold'), (D + 3, 120, 'out'), (D + 16, -70, 'in'), (D + 28, 6, 'out'), (D + 36, -16, 'in'), (D + 43, 0)); vis = K((0, 100), (T, 0, 'hold'), (D + 2, 100, 'hold')); vis = K((0, 100, 'hold'), (T - 1, 0, 'hold'), (D + 3, 100, 'hold'))
    st = spring(tw((0, 1), (6, .84), (11, 1.35), (16, 1), (T, 1.5), (D + 3, 1.6), (D + 14, 1), (D + 25, 1.25), (D + 28, .66, 'out'), (D + 35, 1.1), (D + 43, .86, 'out'), (D + 50, 1)), .5, .7); FD = rig(256, 194, 88, sy=st, sx=inv(st, .8), y=dy)
    dot = [G(rub(ci(256, 146, 44), FD, c[2], c[2], W), rub(ci(256, 146, 44), FD, Lin((256, 102), (256, 190), (0, '#FF7A45'), (1, '#FF1420'))), rub(ci(243, 130, 11), FD, '#FFFFFF'), o=vis)]
    q = lambda r: f'M{256 - r * .78:.0f} {190 - r * .62:.0f}A{r} {r} 0 0 0 {256 - r * .78:.0f} {190 + r * .44:.0f}M{256 + r * .78:.0f} {190 - r * .62:.0f}A{r} {r} 0 0 1 {256 + r * .78:.0f} {190 + r * .44:.0f}'
    def arc(r, a, b): z = spring(tw((0, 1), (a, 1, 'in'), (a + 7, 0), (b, 0, 'out'), (b + 6, 1), (158, 1), (163, 1.1), (170, 1)), .22, .22); F = stretch((256, 160), lambda t: max(.02, z(t))); o = K((0, 100, 'hold'), (a + 9, 0, 'hold'), (b, 100, 'hold')); return G(rub(q(r), F, None, c[2], 66), rub(q(r), F, None, '#FF5A3C', 28), o=o)
    rg = [ring_(256, 256, 170, 262, t, 26, 44, '#FF3B2E') for t in (57, 87)] + [ring_(256, 256, 150, 250, T + 2, 24, 40, '#FFB01F')]
    return scene([glow(256, 256, 256, '#FF1E1E', K((0, 0, 'hold'), (T - 2, 0, 'out'), (T + 6, 80), (54, 40), (60, 100), (84, 40), (90, 100), (D, 60), (D + 20, 0)))] + rg, [arc(196, 8, D + 26), arc(112, 11, D + 18), *out, dot], [ring_(256, 400, 120, 256, D + 2, 22, 30, '#FFB01F', .3)], .92, (256, 262))

# ---------- W ----------
def r_win():
    pr = P('win'); T = 46; sy = spring(tw((0, 1), (4, 1), (14, .64), (19, 1.32, 'out'), (30, 1.06), (T - 4, 1.3, 'in'), (T, .5, 'out'), (T + 7, 1.24), (T + 16, .86), (T + 24, 1), (82, 1), *[(90 + i * 16 + d, v) for i in range(4) for d, v in ((0, .8), (7, 1.16))], (158, 1)), .42, .52)
    y = tw((0, 0), (15, 0, 'out'), (31, -70, 'in'), (T - 1, 0, 'hold'), (T, 0, 'out'), (T + 11, -34, 'in'), (T + 21, 0), (90, 0, 'out'), *[(90 + i * 16 + d, v, e) for i in range(4) for d, v, e in ((8, -44, 'in'), (16, 0, 'out'))]); b = spring(tw((0, 0), (80, 0), (90, -30), (98, -30), (106, 30), (114, 30), (122, -30), (130, -30), (138, 24), (150, 0)), .3, .36)
    F = comp(rig(256, 433, 330, sy=sy, sx=inv(sy, .62), bend=b, tap=tw((0, 0), (T - 1, 0), (T + 4, -.35), (T + 14, .15), (T + 24, 0))), turn((256, 268), tw((0, 0), (15, 0, 'soft'), (T - 2, 360))), move(0, y))
    return scene([glow(256, 270, 256, '#53E01E', K((0, 0, 'hold'), (T - 2, 0, 'out'), (T + 4, 100), (90, 50), (150, 30), (176, 0))), beams(256, 262, 250, 10, T, 172, '#A8F55A', .7, 60, .42)], every(pr, F), [ring_(256, 420, 130, 262, T - 1, 24, 44, '#D9FF7A', .28), shards(256, 400, 170, 250, 6, T, 22, 92, 44, ['#FFD21F', '#D9FF7A'], -176, 172)], .72, (256, 286))

# ---------- ELO: the line is a whip ----------
def r_elo():
    c = C['green']; A0 = [(56, 238), (172, 140), (252, 196), (420, 62)]; low = [(56, 236), (150, 224), (210, 246), (300, 226)]; T, D = 24, 96
    def pt(i):
        a, b = A0[i], low[i]; t1, t2 = T + i * 3, D + i * 3; m = (a[0] + (b[0] - a[0]) * .7, a[1] + (b[1] - a[1]) * .7); q = tw((0, a), (5 + i, a), (T - 5, b), (t1, b, 'out'), (t1 + 3, (a[0] + i * 6, a[1] - 14 * i)), (t1 + 16, a), (D - 16 + i, a), (D - 3, m), (t2, m, 'out'), (t2 + 3, (a[0] + i * 5, a[1] - 12 * i)), (t2 + 14, a)); return spring(lambda t: q(t)[0], .17, .2), spring(lambda t: q(t)[1], .17, .17)
    pp = [pt(i) for i in range(4)]; at = lambda t: [(p[0](t), p[1](t)) for p in pp]
    def ln(t):
        q = at(t); V = [list(x) for x in q]; z = [(0, 0)] * 4; return [{'c': False, 'v': V, 'i': z, 'o': z}]
    def head(t):
        q = at(t); a = math.degrees(math.atan2(q[3][1] - q[2][1], q[3][0] - q[2][0])) + 38.6; sp = math.dist(at(max(0, t - 1))[3], q[3]); k = 1 + min(.35, sp * .012); return bend_(bez(rp([(476, 22), (458, 136), (364, 40)], 10)), comp(stretch((420, 62), k), turn((420, 62), a), move(q[3][0] - 420, q[3][1] - 62))(0))
    L = word('ELO', 256, 388, 176, -8); X = (92, 246, 408); out = []
    for i, d in enumerate(L):
        a, b = T + 4 + i * 6, D + 4 + (2 - i) * 6; sy = spring(tw((0, 1), (T - 14, 1), (T - 4, .74), (a, .68, 'out'), (a + 6, 1.5), (a + 15, .9), (a + 21, .62), (a + 29, 1.12), (a + 37, 1), (b - 9, 1), (b, .72, 'out'), (b + 6, 1.4), (b + 15, .95), (b + 20, .68), (b + 28, 1.08), (b + 36, 1)), .45, .55)
        y = tw((0, 0), (a, 0, 'out'), (a + 10, -74, 'in'), (a + 20, 0, 'hold'), (b, 0, 'out'), (b + 10, -52, 'in'), (b + 19, 0)); r = tw((0, 0), (a, 0), (a + 10, (-10, 0, 10)[i]), (a + 20, 0), (b, 0), (b + 10, (8, -8, -8)[i]), (b + 19, 0)); F = comp(rig(X[i], 480, 184, sy=sy, sx=inv(sy, .55), r=r), move(0, y)); out.append((d, F))
    gr = Lin((256, 300), (256, 476), (0, c[0]), (1, c[1])); fx_ = [ring_(400, 118, 40, 130, T + 11, 22, 40, '#E8FF9A'), shards(400, 118, 70, 128, 7, T + 11, 22, 80, 40, ['#FFE14A', '#D9FF7A'], -150, 240)]
    return scene([glow(400, 110, 108, '#7BE33A', K((0, 0, 'hold'), (T + 8, 0, 'out'), (T + 12, 100), (T + 50, 0))), fx_], [M(ln, None, c[2], 80), M(head, c[2], c[2], W), M(ln, None, '#5CE01E', 36), M(head, '#8CF23A'), [rub(d, F, c[2], c[2], 54) for d, F in out], [rub(d, F, gr) for d, F in out]], [], .78, (238, 284))

# ---------- swords: rubber blades ----------
def r_swords():
    pr = P('swords'); hA, hB = (408, 414), (104, 414); a, b, D = 30, 78, 108   # two blows, then the wheel
    sw = tw((0, 0), (5, 0, 'io'), (22, 46, 'in'), (a, -26, 'out'), (a + 9, 12), (a + 18, 8), (b - 9, 50, 'in'), (b, -34, 'out'), (b + 10, 10), (b + 22, 0)); bn = add(lag(sw, .1, .16, .13), spring(tw((0, 0), (a, 0, 'hold'), (a + 1, 34), (a + 4, 0), (b, 0, 'hold'), (b + 1, 52), (b + 4, 0)), .5, .1)); ln = tw((0, 1), (22, .92, 'in'), (a - 2, 1.12), (a + 5, .95), (a + 14, 1), (b - 9, .9, 'in'), (b - 2, 1.14), (b + 6, .94), (b + 16, 1)); hop = tw((0, 0), (22, 14, 'in'), (a, -14), (a + 14, 0), (b - 9, 12, 'in'), (b, -18), (b + 14, 0))
    sp = spring(tw((0, 0), (D - 8, 0), (D, -26, 'in'), (D + 22, 380), (D + 30, 360), (N - 1, 360, 'hold'), (N, 360)), 1, 1) if 0 else tw((0, 0), (D - 6, 0), (D + 2, -24, (.5, 0, .3, 1)), (D + 34, 374), (D + 44, 356), (D + 52, 360), (N, 360)); big = tw((0, 1), (D + 2, 1), (D + 16, .8), (D + 34, 1.06), (D + 46, 1))
    neg = lambda f: (lambda t: -f(t)); ts = frames(0, 120, 2)
    A = comp(leaf(hA, 470, -45, neg(bn), ln, inv(ln, .7), sw), move(hop, 0)); B = comp(leaf(hB, 470, 45, bn, ln, inv(ln, .7), neg(sw)), move(neg(hop), 0)); H = (256, 212); q = cv_(.82, (256, 262)); X = q(*H)
    return scene([glow(*X, 220, '#FF8A00', K((0, 0, 'hold'), (a - 1, 0, 'out'), (a + 3, 90), (a + 26, 0, 'hold'), (b - 1, 0, 'out'), (b + 3, 100), (b + 40, 0))), swoosh(256, 256, 246, 90, -140, 40, D + 6, 26, '#BFD6FF', 80), swoosh(256, 256, 246, 90, 40, 220, D + 6, 26, '#BFD6FF', 80)], [G(*every(pr[:5], A, ts=ts, tol=1.7), *every(pr[5:], B, ts=ts, tol=1.7), p=(256, 262), a=(256, 262), r=K((0, 0), (D - 6, 0), (D + 2, -24, (.5, 0, .3, 1)), (D + 34, 374), (D + 44, 356), (D + 52, 360), (N, 360)), s=K((0, 100), (D + 2, 100), (D + 16, 78), (D + 34, 106), (D + 46, 100)))],
        [ring_(*X, 40, 190, a, 20, 40, '#FFE27A'), flash(*X, 128, a - 1, '#FF7A00', '#FFF9D0', 7, 13), ring_(*X, 40, 246, b, 24, 52, '#FFE27A'), flash(*X, 176, b - 1, '#FF7A00', '#FFF9D0', 8, 15, 12), shards(*X, 90, 210, 8, b, 22, 104, 44, ['#FFC53D', '#FFF06A'], 22)], .82, (256, 262))
def cv_(k, c): return lambda x, y: (c[0] + (x - 256) * k, c[1] + (y - 256) * k)

# ---------- trophy: the star jumps out and fills the picture ----------
def r_trophy():
    pr = P('trophy'); T, D = 18, 76; sy = spring(tw((0, 1), (3, 1), (13, .7), (T, 1.12, 'out'), (T + 9, .74), (T + 22, .8), (D - 8, .8), (D - 1, .84, 'in'), (D + 2, .52, 'out'), (D + 12, 1.12), (D + 22, 1.03), (D + 33, .68), (D + 41, 1.1), (D + 47, .9), (D + 52, 1.07), (D + 57, .9), (D + 62, 1.07), (D + 67, .9), (D + 72, 1.05), (D + 80, 1)), .4, .5); b = spring(tw((0, 0), (T + 6, 0), (T + 14, 12), (T + 24, -12), (T + 34, 12), (T + 44, -10), (D, 0), (D + 40, 0), (D + 45, 16), (D + 54, -16), (D + 63, 16), (D + 72, -13), (D + 81, 7), (D + 90, 0)), .25, .3)
    y = tw((0, 0), (D + 4, 0, 'out'), (D + 19, -26, 'in'), (D + 32, 0)); F = comp(rig(256, 468, 424, sy=sy, sx=inv(sy, .6), bend=b), move(0, y)); S0 = (256, 168)
    z = spring(tw((0, 1), (6, 1), (13, .6), (T, .8, 'out'), (T + 7, 3.5), (T + 20, 2.7), (T + 32, 3), (D - 16, 2.7), (D - 9, 3.2, 'in'), (D, .8), (D + 6, 1.4), (D + 16, 1)), .3, .38); r = tw((0, 0), (12, -20, 'soft'), (T + 24, 350), (T + 40, 366), (D - 10, 352, 'in'), (D, 432, 'hold'), (N, 432)); tws = spring(tw((0, 0), (T, 0), (T + 5, -30), (T + 14, 0), (D - 9, 0), (D - 3, 26), (D + 3, 0)), .16, .2); go = tw((0, 0), (T - 4, 0, 'out'), (T + 8, 1), (D - 10, 1, 'in'), (D, 0))
    def st(t):
        q = F(t)(*S0); u = go(t); cx, cy = q[0] + (256 - q[0]) * u, q[1] + (250 - q[1]) * u; k = z(t); o = []
        for i in range(10): R, w = (72, 0) if i % 2 == 0 else (35, tws(t)); o.append(polar(cx, cy, R * k, -90 + i * 36 + r(t) + w))
        return bez(rp(o, 7 * k))
    show = K((0, 0, 'hold'), (T - 3, 100, 'hold'), (D, 0, 'hold'))
    return scene([beams(256, 256, 256, 12, T + 2, D + 4, '#FFD84A', .85, 50), glow(256, 250, 256, '#FFB000', K((0, 0, 'hold'), (T, 0, 'out'), (T + 6, 100), (D, 90), (D + 40, 0)))], every(pr[:6] + pr[7:], F) + [M(st, '#FF7A00', '#B83F00', 34, so=show), M(st, Lin((0, 0), (0, 1), (0, '#FFC23D'), (1, '#FF5A00')), g=lambda t: (lambda B: lambda x, y: (256, B[0] + (B[1] - B[0]) * y))((min(p[1] for p in st(t)[0]['v']), max(p[1] for p in st(t)[0]['v']))), o=show), M(st, '#FF7A00', o=K((0, 100, 'hold'), (T - 3, 0, 'hold'), (D, 100, 'hold'))), S('M206 250L236 176', st='#FFFFFF', w=22, so=K((0, 0, 'hold'), (T + 14, 0), (T + 22, 95), (D - 14, 95), (D - 8, 0)))],
        [ring_(256, 256, 120, 262, T + 3, 22, 46, '#FFF6B8'), ring_(256, 440, 110, 256, D + 32, 22, 34, '#FFE27A', .24), shards(256, 200, 130, 236, 7, D, 22, 90, 42, ['#FFD21F', '#FF7A1A'], -178, 176)], .82, (256, 270))

# ---------- coin ----------
def r_coin():
    R, TH = 212, 74; T = 58; o = C['crimson'][2]; f = lambda t: 0 if t <= 14 else 6 if t >= T - 2 else 6 * (1 - (1 - (t - 14) / (T - 16)) ** 1.25)   # half turns
    E_ = 100; q2 = lambda t: 0 if t <= E_ else 2 if t >= E_ + 36 else 2 * _bz('io', (t - E_) / 36); ang = lambda t: PI * (f(t) + q2(t)); psi = lambda t: (ang(t) + PI / 2) % PI - PI / 2
    sy = spring(tw((0, 1), (4, 1), (13, .7), (17, 1.1, 'out'), (34, 1), (T - 4, 1.16, 'in'), (T, .52, 'out'), (T + 8, 1.22), (T + 18, .84), (T + 27, 1), (E_ - 6, 1), (E_ + 1, .86), (E_ + 8, 1.12), (E_ + 32, 1.06), (E_ + 38, .76), (E_ + 47, 1.06), (E_ + 56, 1)), .42, .52)
    y = tw((0, 0), (14, 0, 'out'), (35, -36, 'in'), (T - 1, 0, 'hold'), (E_, 0, 'out'), (E_ + 18, -34, 'in'), (E_ + 36, 0)); F = comp(rig(256, 468, 424, sy=sy, sx=inv(sy, .7), bend=spring(tw((0, 0), (T + 8, 0), (T + 14, 9), (T + 23, -8), (T + 31, 0)), .3, .3)), move(0, y))
    off = lambda t: TH / 2 * math.sin(psi(t)); rx = lambda t: max(3, R * math.cos(psi(t))); X = lambda t: 256 + off(t)
    back = lambda t: bend_(bez(ci(256 - off(t), 256, rx(t), R)), F(t)); face = lambda t: bend_(bez(ci(X(t), 256, rx(t), R)), F(t)); rng = lambda t: bend_(bez(ci(X(t), 256, rx(t) * .78, R * .78)), F(t)); mid = lambda t: (lambda a, b: bend_(cut(bez(pg((a, 44), (b, 44), (b, 468), (a, 468)))), F(t)))(256 - abs(off(t)), 256 + abs(off(t)) + .1)
    CC = bez(word('C', 0, 0, 176)[0]); zc = spring(tw((0, 1), (T, 1), (T + 2, .6), (T + 9, 1.5), (T + 20, 1)), .3, .35); let = lambda t: bend_(CC, lambda x, y_: F(t)(X(t) + x * math.cos(psi(t)) * zc(t), 256 + y_ * zc(t))); gq = lambda t: F(t)
    gg = lambda t: bend_(bez('M92 214A170 170 0 0 1 146 126'), F(t)); far = 1.6; core = [M(s_, o, o, W, tol=far) for s_ in (back, mid, face)] + [M(back, '#B00A30', tol=far), M(mid, '#B00A30', tol=far), M(face, lg('crimson', 44, 468), tol=far), M(rng, None, '#A80D32', 20, tol=far), M(let, '#FFFFFF', tol=1.4), M(gg, None, '#FFFFFF', 19, tol=2, so=K((0, 100), (12, 100), (15, 0, 'hold'), (T, 0), (T + 10, 100, 'hold'), (E_ - 1, 100), (E_ + 3, 0, 'hold'), (E_ + 36, 0), (E_ + 44, 100)))]
    return scene([glow(256, 256, 256, '#FF3D6A', K((0, 0, 'hold'), (T - 1, 0, 'out'), (T + 4, 100), (T + 46, 0))), beams(256, 256, 250, 10, T, E_ + 6, '#FF9FB0', .6, 40)], core, [ring_(256, 446, 120, 262, T, 22, 44, '#FFC53D', .26), shards(256, 256, 206, 250, 8, T, 20, 90, 42, ['#FFC53D', '#FF9FB0'], 22)], .8, (256, 270))
from rub import _bz

# ---------- bell ----------
def r_bell():
    pr = P('bell'); c = (256, 34); hits = [16 + i * 12 for i in range(13)]; am = [48, 52, 48, 42, 32, 20, 12, 30, 46, 42, 30, 16, 6]; sw = tw((0, 0), (6, 0, 'io'), *[(t, (-1 if i % 2 == 0 else 1) * a, 'io') for i, (t, a) in enumerate(zip(hits, am))], (172, 0))
    bn = lag(sw, .045, .13, .16); y = tw((0, 0), (6, 0, 'out'), *[z for i, (t, a) in enumerate(zip(hits, am)) for z in ((t - 6.5, a * .5, 'out'), (t, -a * .3, 'in'))], (172, 0)); sy = add(1, lambda t: .0011 * abs(sw(t)) ** 1.25 * 1.2 - .06 * hump(8, 5)(t))
    sx_ = lambda t: 176 * math.sin(math.radians(sw(t)))
    F = comp(turn(c, 180), rig(*c, 380, bend=lambda t: -bn(t) * 1.0, sy=sy, sx=inv(sy, .5), tap=lambda t: .004 * abs(sw(t))), turn(c, add(180, sw)), move(sx_, y)); s2 = lambda t: sw((t - 3.5) % N); F2 = comp(turn(c, 180), rig(*c, 430, bend=lambda t: -bn(t), sy=sy), turn(c, add(180, lambda t: s2(t) * 1.1)), move(sx_, y))
    X = (256, 236); w = []
    for i, (t, a) in enumerate(zip(hits, am)):
        if a < 24: continue
        sd = 180 if i % 2 == 0 else 0; w += waves(*X, [200], t - 1, sd, '#FF9A1F' if i % 2 else '#FFC53D', 24, max(16, a * .9), 30)
    return scene([glow(256, 250, 256, '#FFB90F', K((0, 0, 'hold'), (8, 0, 'out'), (18, 100), (76, 30), (112, 90), (166, 0)))] + w, every(pr[:2], F2, tol=1.5) + every(pr[2:], F, tol=1.5), [], .76, (256, 262))

# ---------- rocket: a loop in the sky ----------
def r_rocket():
    pr = P('rocket'); T, D = 18, 92; h = tw((0, 45), (T, 45, (.3, .1, .5, 1)), (D, -315), (N, -315)); Rr = spring(tw((0, 0), (T - 2, 0), (T + 10, 142), (D - 16, 142), (D, 0)), .22, .5); k = spring(tw((0, 1), (T - 2, 1), (T + 12, .6), (D - 14, .56, 'in'), (D, 1.16, 'out'), (D + 12, .94), (D + 22, 1)), .3, .5)
    back = tw((0, 0), (4, 0, 'out'), (T - 3, -44, 'in'), (T + 3, 8), (T + 12, 0), (D - 4, 0), (D + 3, 34, 'out'), (D + 16, -16), (D + 28, 0), (124, 0, 'out'), (133, -30, 'in'), (141, 34, 'out'), (154, -10), (164, 0)); sy = spring(tw((0, 1), (3, 1), (T - 3, .7, 'in'), (T + 3, 1.4), (T + 14, 1.16), (D - 12, 1.2), (D, 1.24, 'out'), (D + 7, .76), (D + 17, 1.1), (D + 27, 1), (124, 1), (133, .76, 'in'), (140, 1.24), (150, .92), (160, 1.04), (168, 1)), .4, .5)
    bn = spring(tw((0, 0), (T, 0), (T + 8, -46), (D - 18, -40), (D - 4, 0), (D + 2, 16), (D + 8, 0)), .2, .25); tail = (120, 392); H = 440
    place = lambda t: (lambda a, q, r_, b: (lambda x, y: (lambda ux, uy: (256 + r_ * math.cos(a) + b * math.sin(a) + (ux * math.cos(a) - uy * math.sin(a)) * q, 256 + r_ * math.sin(a) - b * math.cos(a) + (ux * math.sin(a) + uy * math.cos(a)) * q))(x - 256, y - 256)))(math.radians(h(t)), k(t), Rr(t), back(t))
    def F_(flame):
        fl = (lambda t: 1 + (.55 if T - 2 <= t <= D + 2 else 0) + .16 * math.sin(t * 1.45)) if flame else (lambda t: 1); up = lambda t: turn(P0, -45)(t); body = rig(256, 448, 440, sy=sy, sx=inv(sy, .7), bend=bn, tap=0)
        def F(t):
            u, b, p, z = up(t), body(t), place(t), fl(t)
            def m(x, y):
                x, y = u(x, y)
                if flame: y = 356 + (y - 356) * z; x = 256 + (x - 256) * (1 + (z - 1) * -.15)
                return p(*b(x, y))
            return m
        return F
    wst = K(*[(t, W_) for t, W_ in ((0, 1),)]); core = every(pr[:2], F_(True), tol=1.8) + every(pr[2:], F_(False), tol=1.6)
    pf = [puff(*polar(256, 256, 205, a), *[z * .22 for z in polar(0, 0, 205, a)], r_, t, 30, c) for a, r_, t, c in ((52, 46, T + 2, '#FFFFFF'), (28, 34, T + 5, '#DCE5F2'), (70, 34, T + 4, '#DCE5F2'), (-30, 26, T + 17, '#FFFFFF'), (-100, 24, T + 28, '#DCE5F2'), (-165, 24, T + 39, '#FFFFFF'), (-230, 24, T + 52, '#DCE5F2'))]
    def trail(w, len_):
        def f(t):
            sp = min(1, abs(h(min(N, t + 1)) - h(max(0, t - 1))) / 10) * min(1, max(0, (t - T) / 8)); a0, L, n = h(t) + 26, len_ * sp, 10; r_ = Rr(t) * .84 + 2; A = [polar(256, 256, r_ + w * .5 * sp * (1 - i / n) ** .7, a0 + L * i / n) for i in range(n + 1)]; B = [polar(256, 256, r_ - w * .5 * sp * (1 - i / n) ** .7, a0 + L * i / n) for i in range(n + 1)][::-1]
            V = A + B; return [{'c': True, 'v': V, 'i': [(0, 0)] * len(V), 'o': [(0, 0)] * len(V)}]
        return f
    tv = K((0, 0, 'hold'), (T, 100, 'hold'), (D + 2, 0, 'hold')); tt = [0] + list(range(T, D + 3, 2)) + [N]
    return scene([M(trail(92, 175), '#FF8A00', ts=tt, o=tv), M(trail(60, 150), '#FFC53D', ts=tt, o=tv), M(trail(28, 118), '#FFF6B8', ts=tt, o=tv)] + pf, core, [ring_(256, 256, 130, 262, D + 1, 22, 40, '#9FD4FF')], .84)

# ---------- gift: our coin jumps out ----------
def r_gift():
    pr = P('gift'); T, D = 38, 104; box, lid = pr[:3], pr[3:]; c, o = C['crimson'], C['crimson'][2]
    bn = spring(tw((0, 0), (5, 0), (11, -12), (18, 14), (25, -17), (32, 17), (T, 0), (T + 30, 0), (T + 36, 7), (T + 46, -7), (T + 56, 0), (D, 0), (D + 8, -12), (D + 17, 9), (D + 26, 0), (D + 34, -10), (D + 41, 12), (D + 48, -12), (D + 55, 9), (D + 63, 0)), .35, .4); sy = spring(tw((0, 1), (5, 1), (14, .94), (T - 6, .72, 'in'), (T, 1.2, 'out'), (T + 10, .66), (T + 20, .8), (D - 11, .8), (D - 6, .7, 'out'), (D - 1, 1), (D + 2, .62, 'out'), (D + 11, 1.18), (D + 21, .92), (D + 30, 1)), .42, .5)
    F = rig(256, 478, 258, sy=sy, sx=inv(sy, .7), bend=bn); top = lambda t: F(t)(256, 236)
    ly = tw((0, 0), (T - 1, 0, 'out'), (T + 13, -150, 'io'), (T + 40, -120, 'io'), (D - 14, -140, 'in'), (D, 0)); lx = tw((0, 0), (T - 1, 0, 'out'), (T + 14, 150), (T + 34, 176), (D - 14, 120, 'in'), (D, 0)); lr = tw((0, 0), (T - 1, 0, 'out'), (T + 26, 384), (T + 46, 340), (D - 14, 366, 'in'), (D, 360, 'hold'), (N, 360)); lk = spring(tw((0, 1), (T, 1), (T + 6, .5), (D - 14, .48), (D, 1)), .35, .6); lb = spring(tw((0, 0), (T, 0), (T + 2, 40), (T + 10, 0), (D, 0), (D + 1, -34), (D + 4, 0)), .3, .22)
    def FL(t):
        a = t < T - 1 or t >= D; f = F(t); q = top(t); b = turn(P0, lambda _: bn(t) * .9 if a else 0)(t); w = rig(256, 238, 170, bend=lb, sy=(lambda u: 1), sx=lambda u: 1)(t); r_ = math.radians(lr(t)); k = lk(t); jx, jy = (q[0], q[1]) if a else top(T - 1 if t < T + 4 else t); jy = q[1] if a else 236 if t > T + 8 else q[1]
        def m(x, y):
            if a: return f(x, y) if y >= 236 else (lambda p: (p[0], p[1]))(f(x, y))
            x, y = w(x, y); x, y = (x - 256) * k, (y - 185) * k; return 256 + lx(t) + x * math.cos(r_) - y * math.sin(r_), 185 + ly(t) + x * math.sin(r_) + y * math.cos(r_)
        return m
    cy = tw((0, 330), (T - 2, 330, 'out'), (T + 13, 84, 'io'), (T + 30, 128, 'io'), (D - 18, 92, 'in'), (D - 7, 340), (N, 340)); ck = spring(tw((0, .5), (T - 2, .5), (T + 4, 1.1), (T + 12, .92), (D - 16, 1), (D - 7, .6)), .35, .5); sp = lambda t: 0 if t < T + 2 else 4 * PI * min(1, _bz('out', min(1, (t - T - 2) / 44))); cs = lambda t: math.cos(sp(t)); st_ = spring(tw((0, 1), (T, 1.5), (T + 10, .86), (T + 18, 1), (D - 18, .9), (D - 9, 1.35)), .35, .45); R = 158
    disc = lambda r_: (lambda t: bez(ci(256, cy(t), max(10, R * r_ * ck(t) * abs(cs(t))) / st_(t) ** .5, R * r_ * ck(t) * st_(t)))); CC = bez(word('C', 0, 0, 134)[0]); let = lambda t: bend_(CC, lambda x, y: (256 + x * ck(t) * abs(cs(t)) / st_(t) ** .5, cy(t) + y * ck(t) * st_(t))); see = K((0, 0, 'hold'), (T - 2, 100, 'hold'), (D - 6, 0, 'hold')); ts = [0] + list(range(T - 2, D - 3, 2)) + [N]
    coin = G(M(disc(1), o, o, W, ts=ts), M(disc(1), Lin((256, 0), (256, 256), (0, c[0]), (1, c[1])), ts=ts, g=lambda t: (lambda x, y: (256, cy(t) + (-R if y < 100 else R) * ck(t)))), M(disc(.78), None, '#A80D32', 14, ts=ts), M(let, '#FFFFFF', ts=ts), o=see)
    return scene([beams(256, 200, 250, 12, T, D - 4, '#FFE27A', .8, 50, .42), glow(256, 220, 256, '#8A3DFF', K((0, 0, 'hold'), (T - 1, 0, 'out'), (T + 5, 100), (D, 60), (D + 30, 0)))], [coin, *every(box, F, tol=2.2), *every(lid, FL, tol=2.8)], [ring_(256, 180, 70, 230, T + 3, 22, 40, '#FFF06A'), ring_(256, 440, 150, 262, D + 1, 22, 38, '#C9BBFF', .24), confetti(256, 190, 7, T + 1, -160, -20, 6, 10, .32, 60, 4, 52)], .78, (256, 292))

# ---------- BAN: three blows ----------
def r_ban():
    L = word('BAN', 256, 256, 196, -10); c = C['red']; X = [70, 250, 446]; Ts = [26, 40, 54]; F_ = 78; out = []; fx_ = []
    for i, d in enumerate(L):
        u, T = 8 + i * 3, Ts[i]; hop = [(q, 26) for q in Ts if q > T]
        y = tw((0, 0), (u - 4, 0, 'out'), (u, 12, 'in'), (u + 9, -560, 'hold'), (T - 7, -560, 'in'), (T, 0, 'hold'), *[z for q, a in hop for z in ((q, 0, 'out'), (q + 6, -a, 'in'), (q + 12, 0, 'hold'))], (F_ + 30, 0)); sy = spring(tw((0, 1), (u - 4, 1), (u, .66, 'out'), (u + 5, 1.6), (T - 6, 1.7), (T - 1, 1.75, 'hold'), (T, .42, 'out'), (T + 6, 1.24), (T + 13, .9), (T + 20, 1), (F_ - 6, 1), (F_, .74, 'out'), (F_ + 6, 1.2), (F_ + 14, .94), (F_ + 22, 1), *[(118 + i * 6 + a, b) for a, b in ((0, 1), (5, .74), (12, 1.24), (20, .92), (27, 1))]), .5, .6)
        j = tw((0, 0), (118 + i * 6 + 5, 0, 'out'), (118 + i * 6 + 13, -40, 'in'), (118 + i * 6 + 20, 0)); r = tw((0, 0), (T, 0, 'hold'), (T + .5, (-9, 6, 8)[i], 'out'), (T + 22, 0), (N, 0)); out.append((d, comp(rig(X[i], 354, 196, sy=sy, sx=inv(sy, .5), r=r), move(0, add(y, j)))))
        fx_ += [ring_(*(lambda q: q)((256 + (X[i] - 256) * .68, 256 + 104 * .68 + 6)), 40, 130, T, 18, 34, '#FFC53D', .3)] + shards(256 + (X[i] - 256) * .68, 330, 60, 140, 5, T, 20, 80, 40, ['#FFC53D', '#FF5A3C'], -170, 160)
    big = K((0, 100), (F_ - 6, 100, 'in'), (F_ - 1, 82, 'out'), (F_ + 6, 118), (F_ + 17, 96), (F_ + 26, 100)); shake = jitter(F_, 26, 16); ts = sorted(set(range(0, N + 1, 2)) | set(Ts)); gr = lg('red', 158, 354)
    return scene([glow(256, 256, 256, '#FF1420', K((0, 0, 'hold'), (F_ - 1, 0, 'out'), (F_ + 4, 100), (F_ + 50, 0))), beams(256, 256, 256, 12, F_, 150, '#FF6A4A', .7, 40)], [G(G([rub(d, F, c[2], c[2], 58, ts=ts, tol=1.5) for d, F in out], [rub(d, F, gr, ts=ts, tol=1.5) for d, F in out], p=P0, a=P0, r=-9, s=big), p=shake, a=P0)], fx_ + [ring_(256, 256, 170, 262, F_, 24, 52, '#FF6A4A')], .68)

# ---------- the logo ----------
def r_logo():
    pr = P('logo'); T = 64; sy = spring(tw((0, 1), (4, 1), (15, .72), (20, 1.14, 'out'), (40, 1.04), (T - 6, 1.2, 'in'), (T, .56, 'out'), (T + 8, 1.14), (T + 18, .9), (T + 27, 1), (118, 1), (126, 1.14), (134, .88), (142, 1.06), (150, 1)), .42, .5); y = tw((0, 0), (17, 0, 'out'), (39, -30, 'in'), (T - 1, 0)); rr_ = tw((0, 0), (16, 0, 'soft'), (T - 2, -360, 'hold'), (N, -360)); F = comp(turn(P0, rr_), rig(256, 456, 400, sy=sy, sx=inv(sy, .75)), move(0, y))
    tilt = spring(tw((0, -26), (12, -10), (T - 8, -206 - 180), (T, -386, 'hold'), (N, -386)), .22, .3) if 0 else tw((0, -26), (8, -26, 'io'), (18, -4, 'soft'), (T + 2, -398), (T + 14, -380), (T + 24, -386), (N, -386)); a = lambda t: 236 * (1 + .1 * (hump(T, 6)(t) - hump(16, 7)(t))); b = spring(tw((0, 60), (10, 60), (24, 150), (44, 40), (T, 60), (T + 4, 110), (T + 14, 40), (T + 24, 60), (118, 60), (130, 96), (144, 48), (154, 60)), .3, .4)
    def orb(sgn):
        def f(t):
            n = 8; A = [i * 180 / n * sgn for i in range(n + 1)]; al = 4 / 3 * math.tan(math.radians(180 / n) / 4) * sgn; R_ = math.radians(tilt(t)); aa, bb = a(t), b(t); rot = lambda x, y: (x * math.cos(R_) - y * math.sin(R_), x * math.sin(R_) + y * math.cos(R_)); V, I, O = [], [], []
            for q in A: x, y_ = aa * math.cos(math.radians(q)), bb * math.sin(math.radians(q)); dx, dy = -aa * math.sin(math.radians(q)) * al, bb * math.cos(math.radians(q)) * al; p = rot(x, y_); d = rot(dx, dy); V.append((256 + p[0], 256 + p[1])); I.append((-d[0], -d[1])); O.append(d)
            return [{'c': False, 'v': V, 'i': I, 'o': O}]
        return f
    ph = tw((0, 0), (10, 0, 'in'), (T, 720), (110, 1080), (N - 14, 1440), (N, 1440)); ball = lambda t, d=0: (lambda q, R_: (256 + a(t) * math.cos(q) * math.cos(R_) - b(t) * math.sin(q) * math.sin(R_), 256 + a(t) * math.cos(q) * math.sin(R_) + b(t) * math.sin(q) * math.cos(R_)))(math.radians(ph(t) - d), math.radians(tilt(t)))
    fr_ = lambda t: math.sin(math.radians(ph(t) + .5)) >= 0; ks = list(range(0, N + 1, 2)); vis = lambda f: K(*[(t, 100 if fr_(t) == f else 0, 'hold') for t in ks if t == 0 or fr_(t) != fr_(t - 2)]) ; way = lambda d: K(*[(t, ball(t, d), 'lin') for t in ks]); sp = lambda t: min(40, abs(ph(t) - ph(max(0, t - 1))) * 2.4)
    com = lambda f: G(*[S(ci(0, 0, 34 - 5 * j), ['#FFF6B8', '#FFD84A', '#FFB01F', '#FF7A00'][j - 1], p=K(*[(t, ball(t, sp(t) * j), 'lin') for t in ks])) for j in (4, 3, 2, 1)], S(ci(0, 0, 44), C['orange'][2], p=way(0)), S(ci(0, 0, 27), '#FFFFFF', p=way(0)), o=vis(f)); oc = C['orange'][2]
    return scene([glow(256, 256, 256, '#FF6A00', K((0, 0), (16, 0), (40, 70), (T, 100), (T + 50, 0)))], [M(orb(-1), None, oc, 52), M(orb(-1), None, '#FFE27A', 20), com(False), *every(pr[2:5], F, tol=1.5), M(orb(1), None, oc, 52), M(orb(1), None, '#FFE27A', 20), com(True)], [ring_(256, 256, 150, 262, T, 24, 46, '#FFE27A'), shards(256, 256, 180, 240, 8, T, 22, 88, 40, ['#FFC53D', '#FF7A00'], 22)], .82)
SMP = dict(fire=r_fire, live=r_live, win=r_win, elo=r_elo, swords=r_swords, trophy=r_trophy, coin=r_coin, bell=r_bell, rocket=r_rocket, gift=r_gift, ban=r_ban, logo=r_logo)
if __name__ == '__main__':
    d = sys.argv[1]; os.makedirs(d, exist_ok=True)
    for n in sys.argv[2:] or SMP: z = save(SMP[n](), f'{d}/{n}.tgs'); print(f'{n} {z / 1024:.1f}', end=' · ' if z <= 65536 else ' TOO BIG · ', flush=True)
