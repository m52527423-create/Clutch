"""Clutch emoji pack, second look (owner's reference 27.12: the «news» emoji of Telegram): strict and bright. python3 emoji20.py -> plain/*.tgs
Rules: one plain object seen from the front; one two-stop gradient; the outline is the same hue, darker; one or two short white glints; flat details;
every emoji has a colour of its own; one short clear movement; frame 0 is the full picture.
Since 30.12 the pack is built by pack.py with the effects of emojifx*.py; this file keeps the shapes, the colours and the order (its own movements = the plain version)."""
import json, math, os, sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from svgelements import Path, Move, CubicBezier
from lot import *
HERE = os.path.dirname(os.path.abspath(__file__)); W = 46   # the outline: half of the stroke shows
C = {  # top, bottom, outline
    'orange': ('#FFB62E', '#FF5200', '#8F2A00'), 'yellow': ('#FFF385', '#FFB90F', '#F07800'), 'red': ('#FF7A45', '#FF1420', '#94000C'), 'crimson': ('#FF7A8C', '#E3123F', '#7A001E'),
    'blue': ('#A5EBFF', '#2B8FFF', '#0B47B8'), 'green': ('#C2FF66', '#2FC20A', '#0A6E12'), 'violet': ('#B9A6FF', '#6A28E8', '#260A7A'), 'pink': ('#FF9FDA', '#F01F8E', '#85084C'),
    'teal': ('#7DFFE0', '#0FB39A', '#055A50'), 'white': ('#FFFFFF', '#D3E6FF', '#1B5FD9'), 'steel': ('#FFFFFF', '#B5CBEA', '#23408A')}
def lg(c, y0, y1): a, b, _ = C[c]; return Lin((256, y0), (256, y1), (0, a), (1, b))
def ob(d, c, y0, y1, w=W, more=(), **t):
    """an object: outline under everything, then the fill; more = shapes that share the outline"""
    ds = d if isinstance(d, list) else [d]; return G(S(ds + list(more), C[c][2], C[c][2], w), S(ds, lg(c, y0, y1)), **t)
gl = lambda d, w=19, o=95: S(d, st='#FFFFFF', w=w, so=o)   # a glint
_F = TTFont(HERE + '/montserrat-latin-900-normal.woff2'); _G, _M = _F.getGlyphSet(), _F.getBestCmap()
def word(t, cx, cy, h, gap=0):
    k = h / _F['OS/2'].sCapHeight; x = 0; L = []
    for ch in t: g = _M[ord(ch)]; p = SVGPathPen(_G); _G[g].draw(p); L.append((p.getCommands(), x)); x += _F['hmtx'][g][0] * k + gap
    x -= gap; out = []
    for d, q in L: p = Path(d); p *= f'translate({cx - x / 2 + q:.2f},{cy + h / 2:.2f}) scale({k:.5f},{-k:.5f})'; p.reify(); out.append(p.d(relative=False))
    return out
def ring(cx, cy, R, r): return ci(cx, cy, R) + cr(cx, cy, r)
def pop(t, a=112, **k): return K((0, 100), (t, 100, 'out'), (t + 9, a), (t + 20, 95), (t + 30, 100))

def e_logo():
    a0, R, r = 42, 202, 112; P = lambda q, z: (256 + z * math.cos(math.radians(q)), 256 + z * math.sin(math.radians(q)))
    p1, p2, p3, p4 = P(-a0, R), P(a0, R), P(a0 + 8, r), P(-a0 - 8, r); c = f'M{p1[0]:.1f} {p1[1]:.1f}A{R} {R} 0 1 0 {p2[0]:.1f} {p2[1]:.1f}L{p3[0]:.1f} {p3[1]:.1f}A{r} {r} 0 1 1 {p4[0]:.1f} {p4[1]:.1f}Z'
    orb = lambda f: 'M20 256A236 60 0 0 %d 492 256' % f; T = dict(p=(256, 256), a=(256, 256), r=-26); turn = lambda k: (K((0, 0), (30, 0, 'soft'), (90, 100)), 100)
    back, front = S(orb(1), st=C['orange'][2], w=52, cap=2, **T), S(orb(0), st=C['orange'][2], w=52, **T)
    dot = lambda t0, t1, a0_, a1_: K(*[(t0 + (t1 - t0) * i / 16, (256 + 236 * math.cos(math.radians(a0_ + (a1_ - a0_) * i / 16)), 256 + 60 * math.sin(math.radians(a0_ + (a1_ - a0_) * i / 16))), 'lin') for i in range(17)])
    pl = lambda t0, t1, a, b: G(S(ci(0, 0, 44), C['orange'][2]), S(ci(0, 0, 25), '#FFFFFF'), p=dot(t0, t1, a, b), o=K((0, 100 if t0 == 0 else 0, 'hold'), (t0, 100, 'hold'), (t1, 0, 'hold')))
    return doc(back, S(orb(1), st='#FFE27A', w=20, **T), G(pl(90, 180, 180, 360), **T), ob(c, 'orange', 60, 452), gl('M118 206A148 148 0 0 1 196 118'), front, S(orb(0), st='#FFE27A', w=20, **T), G(pl(0, 90, 0, 180), **T))

def e_coin():
    R, TH, cx = 212, 66, 256; ks = {k: [] for k in ('back', 'mid', 'face', 'ring')}; lt = []; t0, t1 = 16, 112
    def at(t): u = 0 if t <= t0 else 1 if t >= t1 else (t - t0) / (t1 - t0); u = u * u * (3 - 2 * u); return u * 2 * math.pi
    fr = sorted(set([0] + [t0 + i * 3 for i in range((t1 - t0) // 3 + 1)] + [t1, 180])); psi = lambda t: (at(t) + math.pi / 2) % math.pi - math.pi / 2
    for n, t in enumerate(fr):
        q = psi(t) if t0 < t < t1 else 0; q2 = psi(fr[n + 1]) if n + 1 < len(fr) and t0 < fr[n + 1] < t1 else 0; e = 'hold' if abs(q2 - q) > 1.8 else 'lin'; dx, rx = TH / 2 * math.sin(q), max(2, R * math.cos(q))
        ks['back'].append((t, ci(cx - dx, 256, rx, R), e)); ks['face'].append((t, ci(cx + dx, 256, rx, R), e)); ks['ring'].append((t, ci(cx + dx, 256, rx * .78, R * .78), e)); a, b = cx - abs(dx), cx + abs(dx)
        ks['mid'].append((t, pg((a, 256 - R), (b + .1, 256 - R), (b + .1, 256 + R), (a, 256 + R)), e)); lt.append((t, dx, max(.6, 100 * math.cos(q)), e))
    M = lambda k: K(*ks[k]); o = C['crimson'][2]; A = [S('', o, o, W, morph=M(k)) for k in ('back', 'mid', 'face')]
    return doc(*A, S('', '#B00A30', morph=M('back')), S('', '#B00A30', morph=M('mid')), S('', lg('crimson', 44, 468), morph=M('face')), S('', st='#A80D32', w=20, morph=M('ring')),
        S(word('C', 0, 0, 176), '#FFFFFF', p=K(*[(t, (cx + d, 256), e) for t, d, k, e in lt]), s=K(*[(t, (k, 100), e) for t, d, k, e in lt])), S('M92 214A170 170 0 0 1 146 126', st='#FFFFFF', w=19, o=K((0, 100), (t0, 100, 'hold'), (t0 + 4, 0, 'hold'), (t1 - 6, 0), (t1 + 6, 100))))

def e_fire():
    O = 'M252 482C144 482 70 414 70 318C70 236 126 196 146 116C186 138 206 172 208 214C236 176 246 98 214 30C318 62 366 140 372 212C388 200 396 184 398 164C432 208 446 262 442 318C436 418 360 482 252 482Z'
    I = 'M256 446C198 446 158 408 158 354C158 304 196 282 214 226C262 248 290 288 296 330C308 322 314 310 316 296C340 320 352 340 352 366C350 414 314 446 256 446Z'
    def warp(d, amp, ph):
        ks = []
        for t in range(0, 181, 9):
            def f(z): h = max(0, (482 - z.y) / 452); q = 2 * math.pi * 3 * t / 180 - ph - h * 3.2; return f'{z.x + amp * h ** 1.4 * math.sin(q):.0f} {z.y - 9 * h * h * math.sin(q + 1):.0f}'
            o = ''
            for s in Path(d): o += 'M' + f(s.end) if isinstance(s, Move) else f'C{f(s.control1)} {f(s.control2)} {f(s.end)}' if isinstance(s, CubicBezier) else ''
            ks.append((t, o + 'Z', 'lin'))
        return K(*ks)
    a, b = warp(O, 22, 0), warp(I, 20, .9)
    return doc(S('', '#A31000', '#A31000', W, morph=a), S('', Lin((256, 60), (256, 480), (0, '#FF8A3D'), (1, '#FF1E1E')), morph=a), S('', Lin((256, 230), (256, 446), (0, '#FFF27A'), (1, '#FFB01F')), morph=b))

def e_pad():
    B = 'M150 124L362 124C432 124 462 186 482 300C496 386 470 420 432 420C392 420 372 380 342 346L170 346C140 380 120 420 80 420C42 420 16 386 30 300C50 186 80 124 150 124Z'; cross = rp([(-20, -56), (20, -56), (20, -20), (56, -20), (56, 20), (20, 20), (20, 56), (-20, 56), (-20, 20), (-56, 20), (-56, -20), (-20, -20)], 9)
    b = lambda x, y, c, t: S(ci(0, 0, 27), c, p=(x, y), s=K((0, 100), (t, 100, 'out'), (t + 7, 60, 'out'), (t + 18, 118), (t + 28, 100)))
    return doc(G(ob(B, 'violet', 124, 420), S(cross, '#FFFFFF', p=(160, 232), r=K((0, 0), (70, 0, 'out'), (80, 16), (94, -10), (106, 0))), b(330, 262, '#FFD21F', 24), b(382, 206, '#35F0C0', 40), gl('M92 196C102 172 118 162 140 160'),
        p=(256, 270), a=(256, 270), r=K((0, 0), (20, 0, 'out'), (34, -8), (54, 7), (74, -6), (94, 4), (110, 0))))

def e_swords():
    def one(k):
        bl = 'M0 -250L34 -196L34 56L-34 56L-34 -196Z'; h = [rp([(-84, 54), (84, 54), (84, 96), (-84, 96)], 14), rr(-20, 90, 40, 92, 10), ci(0, 194, 32)]; s, o = C['steel'], C['orange']; c = (256, 262)
        g = [S(bl, s[2], s[2], 42), S(h, o[2], o[2], 42), S(bl, Lin((0, -250), (0, 56), (0, s[0]), (1, s[1]))), S('M0 -176L0 30', st='#7C9AD0', w=12), S(h, Lin((0, 54), (0, 226), (0, o[0]), (1, o[1])))]
        return G(*g, p=K((0, c), (22, c, 'io'), (48, (c[0] - k * 46, c[1] + 10), 'in'), (60, c, 'out'), (68, (c[0] - k * 16, c[1])), (82, c)), r=K((0, 45 * k), (22, 45 * k, 'io'), (48, 20 * k, 'in'), (60, 50 * k, 'out'), (68, 41 * k), (82, 45 * k)))
    st = pg(*[(math.cos(math.pi * i / 8) * (128 if i % 2 == 0 else 52), math.sin(math.pi * i / 8) * (128 if i % 2 == 0 else 52)) for i in range(16)])
    return doc(one(-1), one(1), S(st, '#FFF06A', '#FF7A00', 34, p=(256, 262), s=K((0, 0, 'hold'), (59, 0, 'out'), (68, 100, 'io'), (86, 0)), r=K((59, 0), (86, 30))))

def e_target():
    tk = [tf(rr(-25, -236, 50, 122, 14), 1, 256, 256, a) for a in (0, 90, 180, 270)]; rg = ring(256, 256, 176, 122); c = C['red']; sc = K((0, 100), (10, 100, 'io'), (48, 82, 'io'), (62, 82, 'out'), (70, 108), (84, 97), (96, 100)); R = K((0, 0), (10, 0, 'io'), (48, 90), (180, 90)); T = dict(p=(256, 256), a=(256, 256))
    return doc(G(S(tk, c[2], c[2], W, r=R, **T), S(rg, c[2], c[2], W), S(tk, '#FF3B2E', r=R, **T), S(rg, lg('red', 80, 432)), gl('M112 224A150 150 0 0 1 182 126'), s=sc, **T), G(S(ci(0, 0, 40), c[2], c[2], 40), S(ci(0, 0, 40), '#FFFFFF'), p=(256, 256), s=K((0, 100), (48, 100), (62, 84, 'out'), (69, 150), (84, 92), (96, 100))))

def e_trophy():
    cup = 'M130 44L382 44L382 160C382 254 330 306 256 306C182 306 130 254 130 160Z'; st = 'M226 296L286 296L294 386L218 386Z'; bs = rr(146, 380, 220, 88, 20); hd = ['M130 88L62 88C52 176 88 226 160 232', 'M382 88L450 88C460 176 424 226 352 232']; o = C['yellow'][2]
    star = rp([(256 + (74 if i % 2 == 0 else 33) * math.sin(math.pi * i / 5), 168 - (74 if i % 2 == 0 else 33) * math.cos(math.pi * i / 5)) for i in range(10)], 6)
    return doc(G(S(hd, st=o, w=78), S([cup, st, bs], o, o, W), S(hd, st='#FFC928', w=33), S(st, '#FFB000'), S(bs, lg('yellow', 380, 468)), S(cup, lg('yellow', 44, 306)), S(star, '#FF7A00', p=(256, 168), a=(256, 168), s=pop(40, 128), r=K((0, 0), (40, 0, 'soft'), (84, 72))), gl('M160 82L160 156'),
        p=K((0, (256, 468)), (8, (256, 468), 'out'), (24, (256, 440), 'in'), (38, (256, 468))), a=(256, 468), s=K((0, 100), (8, (107, 92), 'out'), (22, (95, 105), 'in'), (38, (107, 92), 'out'), (52, (98, 102)), (64, 100))))

def e_shield():
    A = 'M256 28C312 66 378 84 446 84L446 236C446 356 372 440 256 486C140 440 66 356 66 236L66 84C134 84 200 66 256 28Z'; H = 'M256 28C312 66 378 84 446 84L446 236C446 356 372 440 256 486Z'
    return doc(G(ob(A, 'teal', 28, 486), S(H, '#04796B', fo=38), S(word('C', 250, 246, 196), '#FFFFFF', p=(256, 246), a=(256, 246), s=pop(22, 122)), gl('M104 128L104 208'), p=(256, 256), a=(256, 256), s=K((0, 100), (14, 94, 'out'), (24, 106), (38, 98), (50, 100))))

def e_timer():
    cy = 290; c = C['blue']; hd = [rr(222, 40, 68, 66, 10), rr(186, 22, 140, 54, 20)]; sd = tf(rr(-30, -232, 60, 60, 14), 1, 256, cy, 43); b = ci(256, cy, 194)
    return doc(G(S([b, sd] + hd, c[2], c[2], W), S([sd, hd[0]], '#2B8FFF'), S(hd[1], '#8FDFFF'), S(b, lg('blue', 96, 484)), S(ci(256, cy, 146), '#FFFFFF'), S([tf(rr(-9, -128, 18, 30, 7), 1, 256, cy, a) for a in (0, 90, 180, 270)], c[2]), G(S('M0 22L0 -98', st='#FF1F2E', w=26), S(ci(0, 0, 25), c[2]), p=(256, cy), r=K((0, 40), (12, 40, 'io'), (102, 400), (180, 400))),
        p=(256, cy), a=(256, cy), r=K((0, 0), (102, 0, 'out'), (107, -11), (114, 10), (121, -8), (128, 6), (135, -3), (142, 0)), s=K((0, 100), (4, (104, 94)), (12, 100))))

def e_rocket():
    b = 'M0 -238C84 -166 96 -44 72 92L-72 92C-96 -44 -84 -166 0 -238Z'; nose = 'M0 -238C44 -200 70 -150 81 -98C30 -84 -30 -84 -81 -98C-70 -150 -44 -200 0 -238Z'; fn = ['M-78 -4C-134 34 -150 92 -140 162L-66 112Z', 'M78 -4C134 34 150 92 140 162L66 112Z']; w, r = C['white'], C['red']; o = '#123A9C'
    fl = 'M-46 100C-74 156 -30 190 0 250C30 190 74 156 46 100Z'; fk = K(*[(i * 9, (100 - (v - 90) * .3, v)) for i, v in enumerate([100, 78, 104, 84, 98, 76, 106, 82, 100, 80, 104, 78, 98, 86, 106, 76, 102, 84, 98, 80, 100])])
    sh = G(G(S(fl, C['orange'][2], C['orange'][2], 42), S(fl, Lin((0, 100), (0, 250), (0, '#FFF06A'), (1, '#FF7A00'))), p=(0, 100), a=(0, 100), s=fk), S([b] + fn, o, o, W), S(fn, Lin((0, 0), (0, 160), (0, r[0]), (1, r[1]))), S(b, Lin((0, -238), (0, 92), (0, w[0]), (1, w[1]))), S(nose, '#FF2A2A'), S(ci(0, -24, 40), '#4FC3FF', o, 40), gl('M-20 -36A24 24 0 0 1 -4 -46', 13),
        p=K((0, (262, 250)), (30, (280, 232)), (60, (262, 250)), (90, (252, 260)), (120, (270, 242)), (150, (256, 256)), (180, (262, 250))), r=K((0, 45), (40, 42), (90, 47), (140, 43), (180, 45)))
    return doc(sh)

def e_warn():
    H = rp([(256, 18), (468, 138), (468, 374), (256, 494), (44, 374), (44, 138)], 58); ex = 'M214 116L298 116L284 296L228 296Z'
    return doc(G(ob(H, 'yellow', 18, 494), S(H, st='#FFFBD0', w=12, so=80, p=(256, 256), a=(256, 256), s=88), G(S(ex, '#17120A'), S(ci(256, 358, 40), '#17120A'), p=(256, 256), a=(256, 256), s=K((0, 100), (14, 100, 'out'), (22, 122), (36, 96), (46, 100))),
        p=(256, 256), a=(256, 256), r=K((0, 0), (14, 0, 'out'), (20, -9), (28, 9), (36, -7), (44, 5), (52, 0))))

def e_ban():
    w = [tf(d, 1, 0, 0) for d in word('BAN', 256, 256, 196, -10)]; c = C['red']
    return doc(G(S(w, c[2], c[2], 58), S(w, lg('red', 170, 342)), p=(256, 256), a=(256, 256), r=K((0, -9), (12, -9, 'out'), (30, -3, 'in'), (42, -9), (180, -9)), s=K((0, 100), (12, 100, 'out'), (30, 109, 'in'), (42, 80, 'out'), (54, 105), (66, 98), (76, 100))))

def e_mega():
    cone = 'M150 196L352 88L352 396L150 292Z'; bk = rr(52, 180, 116, 128, 34); hn = rp([(126, 296), (206, 330), (226, 434), (150, 434)], 18); rm = rr(338, 62, 58, 360, 28); c = C['pink']; wv = lambda d, t: G(S(d, st='#F07800', w=66), S(d, st='#FFE14A', w=26), o=K((0, 100), (t, 100, 'hold'), (t + 1, 0, 'hold'), (t + 12, 100, 'hold'), (t + 40, 100, 'hold'), (t + 41, 0, 'hold'), (t + 52, 100, 'hold')))
    return doc(wv('M440 176C468 220 468 264 440 308', 16), G(S([cone, bk, hn, rm], c[2], c[2], W), S(hn, '#B80F6A'), S(bk, '#FFFFFF'), S(cone, lg('pink', 88, 396)), S(rm, Lin((256, 62), (256, 422), (0, '#FFFFFF'), (1, '#FFD0EA'))), gl('M206 196L286 152'),
        p=(220, 250), a=(220, 250), r=K((0, -8), (12, -8, 'out'), (18, -15), (25, -3), (32, -13), (40, -8), (52, -8, 'out'), (58, -15), (65, -3), (72, -13), (80, -8)), s=K((0, 100), (12, 96, 'out'), (20, 106), (40, 100), (52, 96, 'out'), (60, 106), (80, 100))))

def e_gift():
    bx, ld = rr(74, 220, 364, 258, 30), rr(40, 132, 432, 106, 26); c, y = C['violet'], C['yellow']; bw = ['M250 128C196 128 116 122 120 72C124 26 206 24 250 128Z', 'M262 128C316 128 396 122 392 72C388 26 306 24 262 128Z']
    L_ = G(S(bw, y[2], y[2], 44), S(ld, c[2], c[2], W), S(ld, lg('violet', 132, 238)), S(rr(210, 132, 92, 106, 2), '#FFCF24'), S(bw, lg('yellow', 34, 128)), gl('M78 166L150 166'),
        p=K((0, (256, 238)), (20, (256, 238), 'out'), (38, (256, 186), 'in'), (54, (256, 238))), a=(256, 238), r=K((0, 0), (20, 0, 'out'), (38, -9, 'in'), (54, 0)))
    return doc(G(S(bx, c[2], c[2], W), S(bx, lg('violet', 200, 478)), S(rr(210, 220, 92, 258, 2), '#FFCF24'), L_, p=(256, 478), a=(256, 478), s=K((0, 100), (12, (106, 92), 'out'), (26, (96, 104)), (54, 100, 'out'), (60, (106, 93)), (74, 100))))

def e_case():
    b, l, hn = rr(32, 232, 448, 230, 38), rr(32, 118, 448, 134, 38), 'M178 118L178 86C178 64 192 50 214 50L298 50C320 50 334 64 334 86L334 118'; c = C['green']; up = K((0, (0, 0)), (24, (0, 0), 'out'), (38, (0, -44)), (72, (0, -44), 'in'), (84, (0, 0)))
    return doc(G(S(rr(60, 176, 392, 90, 10), '#FFF06A', '#FF9A00', 20, o=K((0, 0, 'hold'), (24, 100, 'hold'), (84, 0, 'hold'))), G(S(hn, st=c[2], w=84), S(hn, st='#D9FFB0', w=38), S(l, c[2], c[2], W), S(l, lg('green', 118, 320)), gl('M76 160L190 160'), p=up), S(b, c[2], c[2], W), S(b, lg('green', 160, 462)),
        G(S(rr(204, 246, 104, 116, 22), c[2], c[2], 40), S(rr(204, 246, 104, 116, 22), lg('yellow', 246, 362)), S('M256 290L256 320', st='#8A3D00', w=24), p=(256, 304), a=(256, 304), s=pop(12, 116)), p=(256, 462), a=(256, 462), r=K((0, 0), (4, -4), (11, 4), (18, -4), (24, 0)), s=K((0, 100), (24, 100, 'out'), (34, 94), (72, 94, 'in'), (84, (104, 94), 'out'), (98, 100))))

def e_elo():
    w = word('ELO', 256, 388, 176, -8); c = C['green']; ln = 'M56 238L172 140L252 196L420 62'; hd = rp([(476, 22), (458, 136), (364, 40)], 10); T = (0, K((0, 100, 'hold'), (22, 0, 'soft'), (62, 100))); H = K((0, 100), (14, 100, 'io'), (22, 0, 'hold'), (52, 0, 'out'), (62, 126), (74, 94), (82, 100)); hide = K((0, 100), (12, 100, 'io'), (21, 0, 'hold'), (22, 100, 'hold'))
    A = dict(p=(432, 66), a=(432, 66), s=H)
    return doc(S(w, c[2], c[2], 54), S(ln, st=c[2], w=80, trim=T, o=hide), S(hd, c[2], c[2], W, **A), S(ln, st='#5CE01E', w=36, trim=T, o=hide), S(hd, '#8CF23A', **A), S(w, lg('green', 300, 476)))

def e_phones():
    bd = 'M88 300C74 140 146 58 256 58C366 58 438 140 424 300'; L_, R_ = rr(30, 246, 120, 206, 48), rr(362, 246, 120, 206, 48); c = C['blue']; w = lambda x, h, d: S(rr(-15, -h / 2, 30, h, 15), '#FFD21F', p=(x, 350), s=K(*[(t, (100, v)) for t, v in zip((0, 30, 60, 90, 120, 150, 180), (d + d[:1])[:7])]))
    return doc(G(S(bd, st=c[2], w=98), S([L_, R_], c[2], c[2], W), S(bd, st='#E6F6FF', w=52), S([L_, R_], lg('blue', 246, 452)), gl('M66 306L66 352'), gl('M398 306L398 352'), w(206, 64, [100, 180, 60, 150, 90, 190]), w(256, 128, [100, 50, 130, 70, 125, 60]), w(306, 64, [100, 60, 170, 90, 190, 70]),
        p=K((0, (256, 256)), (22, (256, 268)), (45, (256, 256)), (67, (256, 268)), (90, (256, 256)), (112, (256, 268)), (135, (256, 256)), (157, (256, 268)), (180, (256, 256))), a=(256, 256), r=K((0, 0), (45, -5), (90, 0), (135, 5), (180, 0))))

def e_mvp():
    w = word('MVP', 256, 384, 168, -8); v, y = C['violet'], C['yellow']; cr_ = rp([(130, 246), (104, 74), (188, 146), (256, 28), (324, 146), (408, 74), (382, 246)], [14, 12, 8, 12, 8, 12, 14])
    return doc(S(w, v[2], v[2], 54), S(w, Lin((256, 300), (256, 468), (0, '#D9A6FF'), (1, '#8A2BFF'))), G(S(cr_, y[2], y[2], W), S(cr_, lg('yellow', 28, 246)), S(ci(256, 186, 26), '#F01F6E'), gl('M150 196L146 164', 17), p=K((0, (256, 246)), (14, (256, 246), 'out'), (32, (256, 196), 'in'), (46, (256, 246), 'out'), (54, (256, 236)), (64, (256, 246))), a=(256, 246), r=K((0, 0), (14, 0, 'out'), (32, -12, 'in'), (46, 0)), s=K((0, 100), (32, 100, 'in'), (46, (108, 88), 'out'), (58, 100))))

def e_down():
    A = rp([(178, 32), (334, 32), (334, 232), (462, 232), (256, 480), (50, 232), (178, 232)], [18, 18, 4, 18, 18, 18, 4]); P = (256, 256)
    return doc(G(S(A, C['orange'][2], C['orange'][2], W), S(A, lg('orange', 32, 480)), gl('M214 74L214 166'), p=K((0, P), (16, (256, 226), 'in'), (30, (256, 274), 'out'), (46, P), (60, P), (76, (256, 226), 'in'), (90, (256, 274), 'out'), (106, P)), a=P, s=K((0, 100), (16, (96, 104), 'in'), (30, (106, 92), 'out'), (46, 100), (60, 100), (76, (96, 104), 'in'), (90, (106, 92), 'out'), (106, 100))))

def e_live():
    w = word('LIVE', 256, 372, 130, -3); c = C['red']; pl = rr(20, 270, 472, 204, 54); a = lambda r, d: G(S(f'M{256 - r * .78:.0f} {190 - r * .62:.0f}A{r} {r} 0 0 0 {256 - r * .78:.0f} {190 + r * .44:.0f}M{256 + r * .78:.0f} {190 - r * .62:.0f}A{r} {r} 0 0 1 {256 + r * .78:.0f} {190 + r * .44:.0f}', st=c[2], w=66), S(f'M{256 - r * .78:.0f} {190 - r * .62:.0f}A{r} {r} 0 0 0 {256 - r * .78:.0f} {190 + r * .44:.0f}M{256 + r * .78:.0f} {190 - r * .62:.0f}A{r} {r} 0 0 1 {256 + r * .78:.0f} {190 + r * .44:.0f}', st='#FF5A3C', w=28), o=K((0, 100), (12, 100, 'hold'), (13, 0, 'hold'), (d, 100, 'hold'), (100, 100, 'hold'), (101, 0, 'hold'), (88 + d, 100, 'hold')))
    dot = G(S(ci(0, 0, 44), c[2], c[2], W), S(ci(0, 0, 44), Lin((0, -44), (0, 44), (0, '#FF7A45'), (1, '#FF1420'))), p=(256, 146), s=K((0, 100), (12, 80, 'out'), (20, 118), (34, 100), (100, 80, 'out'), (108, 118), (122, 100)))
    return doc(a(196, 46), a(112, 30), dot, S(pl, c[2], c[2], W), S(pl, lg('red', 270, 474)), S(w, '#FFFFFF'))

PACK = [('logo', '⚡', e_logo), ('coin', '🪙', e_coin), ('fire', '🔥', e_fire), ('gamepad', '🎮', e_pad), ('swords', '⚔️', e_swords), ('target', '🎯', e_target), ('trophy', '🏆', e_trophy), ('shield', '🛡', e_shield), ('timer', '⏱', e_timer), ('rocket', '🚀', e_rocket),
    ('warn', '⚠️', e_warn), ('ban', '🔨', e_ban), ('megaphone', '📢', e_mega), ('gift', '🎁', e_gift), ('case', '💼', e_case), ('elo', '📈', e_elo), ('support', '🎧', e_phones), ('mvp', '🥇', e_mvp), ('down', '👇', e_down), ('live', '🔴', e_live)]
if __name__ == '__main__':
    os.makedirs(HERE + '/plain', exist_ok=True); only = sys.argv[1:]
    for i, (n, e, f) in enumerate(PACK):
        if only and n not in only: continue
        z = save(fit(f()), f'{HERE}/plain/{i+1:02d}_{n}.tgs'); print(f'{n} {z/1024:.1f}', end=' · ' if z <= 65536 else ' TOO BIG · ')
