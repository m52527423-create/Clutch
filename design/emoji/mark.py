"""Our logo on the emoji (30.12, the owner: «ввезде наше лого впихивать»). The one-colour mark is traced from design/assets/logo.png (python3 mark.py writes mark.json); it is one still shape, moved
by position, turn and scale taken from the field of the part it lies on, so it costs little and squashes with the thing.
ON = where it lies: name: [(part, x, y, width, colour, how)]; how: '+' = over the part, '=' = instead of the part, '-' = the part is left out. Not on signs that must be read at once
(yes, no, stop, arrows, words) and not on the sad ones (skull, trash, ban, mute, lose). The ones built by hand (coin, gift, trophy, star, wheel, ticket, door, chat, bot, phone, live) call stick() themselves."""
import json, math, os
H = os.path.dirname(os.path.abspath(__file__)); W_ = '#FFFFFF'
ON = dict(gamepad=[(1, 286, 180, 104, W_, '+')], target=[(6, 256, 256, 66, '#E01020', '+')], shield=[(3, 252, 246, 268, W_, '=')], timer=[(4, 256, 361, 88, '#2B8FFF', '+')], rocket=[(6, 279, 233, 74, W_, '+')],
    megaphone=[(5, 262, 238, 140, W_, '+')], case=[(9, 256, 304, 88, '#8A3D00', '=')], support=[(4, 96, 398, 88, W_, '+'), (5, 422, 398, 88, W_, '+')], mvp=[(4, 256, 188, 116, '#F01F6E', '=')], party=[(9, 256, 392, 168, W_, '+')],
    invite=[(3, 246, 374, 112, W_, '+')], bell=[(4, 256, 232, 176, '#F07800', '+')], user=[(1, 256, 390, 190, W_, '+')], wave=[(1, 288, 362, 160, '#F07800', '+')], chart=[(7, 404, 262, 100, W_, '+')],
    calendar=[(5, 300, 329, 62, W_, '+')], map=[(8, 300, 186, 70, '#E0141E', '+')], crown=[(4, 256, 312, 150, '#E3123F', '=')], lock=[(4, 256, 350, 210, '#F07800', '='), (5, 0, 0, 0, 0, '-')], unlock=[(4, 256, 350, 210, '#0A6E12', '='), (5, 0, 0, 0, 0, '-')],
    drop=[(3, 256, 128, 150, '#F06A00', '+')], clan=[(4, 311, 64, 88, W_, '+')], camera=[(5, 256, 292, 116, W_, '+')], id=[(2, 144, 256, 170, W_, '=')], cart=[(4, 298, 230, 190, W_, '=')], medal=[(6, 256, 330, 180, '#FF7A00', '=')],
    gear=[(3, 256, 256, 134, W_, '+')], flag=[(3, 284, 182, 230, W_, '+')], note=[(1, 166, 430, 86, '#2B8FFF', '+')])
def _load():
    from lot import prop; return [{'ty': 'sh', 'ks': prop(b, True)} for b in json.load(open(H + '/mark.json'))]
def aff(F, c, e):
    """what the field does to the neighbourhood of c: place, turn, scales; a thing that stands on its edge keeps the turn of its long side"""
    def f(t):
        m = F(t); p = m(*c); a, b, u, d = m(c[0] - e, c[1]), m(c[0] + e, c[1]), m(c[0], c[1] - e), m(c[0], c[1] + e); X = ((b[0] - a[0]) / 2 / e, (b[1] - a[1]) / 2 / e); Y = ((d[0] - u[0]) / 2 / e, (d[1] - u[1]) / 2 / e); lx, ly = math.hypot(*X), math.hypot(*Y); D = X[0] * Y[1] - X[1] * Y[0]
        if lx >= ly * .45: return p, math.degrees(math.atan2(X[1], X[0])), lx, D / max(lx, 1e-6)
        return p, math.degrees(math.atan2(-Y[0], Y[1])), D / max(ly, 1e-6), ly
    return f
def stick(F, x, y, w, fill, rot=0, step=2, ts=None, k=None, **t):
    """the mark, w wide, at (x, y) of the thing that F moves; k(t) = its own size on top of that"""
    from rub import kthin, frames, N, rgb, tr, K, prop
    f = aff(F, (x, y), max(6, w * .3)); ts = ts or frames(0, N, step); V = [f(q) for q in ts]; r, last = [], None
    for v in V: a = v[1]; a = a if last is None else a - 360 * round((a - last) / 360); r.append(a); last = a
    ix = {q: i for i, q in enumerate(ts)}; one = len({(round(v[0][0], 1), round(v[0][1], 1), round(z, 1), round(v[2], 3), round(v[3], 3)) for v, z in zip(V, r)}) == 1 and not k; g = lambda q: (k(q) if k else 1)
    P, R, S_ = lambda q: V[ix[q]][0], lambda q: r[ix[q]] + rot, lambda q: tuple(max(-900, min(900, V[ix[q]][j] * w / 4 * g(q))) for j in (2, 3))
    if one: T = dict(p=P(0), r=R(0), s=S_(0))
    else: T = dict(p=kthin(P, ts, 1), r=kthin(R, ts, 1.2), s=kthin(S_, ts, max(.4, 160 / w)))
    return {'ty': 'gr', 'it': _load() + [{'ty': 'fl', 'c': {'a': 0, 'k': rgb(fill) + [1]}, 'o': prop(100), 'r': 1}, tr(**T, **t)]}
def tag(name, pr):
    for i, x, y, w, c, how in ON.get(name, []): pr[i].mk = (x, y, w, c, how)
    return pr
if __name__ == '__main__':
    import numpy as np, cv2, contourpy; from PIL import Image; from flame import _fit
    a = np.asarray(Image.open(H + '/../assets/logo.png').convert('RGB')).astype(np.float32).max(2); m = (cv2.GaussianBlur(a, (0, 0), 1.5) > 50).astype(np.uint8); n, l, s, c = cv2.connectedComponentsWithStats(m)
    for i in range(1, n):
        if s[i][4] < 3000: m[l == i] = 0
    m = cv2.dilate(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))); f = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 2.2) - .5; ys, xs = np.where(m); x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max(); k = 400 / (x1 - x0); out = []
    for q in contourpy.contour_generator(z=f).lines(0.0):
        q = np.asarray(q)[:-1]; A = abs(.5 * np.sum(q[:, 0] * np.roll(q[:, 1], -1) - q[:, 1] * np.roll(q[:, 0], -1)))
        if A < 1500: continue
        q = (q - ((x0 + x1) / 2, (y0 + y1) / 2)) * k; b = _fit(q, 1.6); out.append({'c': True, **{z: [[round(float(p[0])), round(float(p[1]))] for p in b[z]] for z in 'vio'}})
    json.dump(out, open(H + '/mark.json', 'w'), separators=(',', ':')); print(len(out), 'contours', sum(len(b['v']) for b in out), 'points', os.path.getsize(H + '/mark.json'), 'bytes', 'height', round((y1 - y0) * k))
