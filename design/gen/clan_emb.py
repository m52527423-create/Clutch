# The clans' badge (owner, 30.12: the shield with hammers was «хуйня»): the metal hexagon of DEFAULT / QUAL in the app's colour with a sign of the
# clan on it. Four signs drawn, the owner took the swords (30.12). viewBox 0 0 100 100; every copy has its own gradient ids (a hidden svg does not lend them).
from math import cos, sin, pi, sqrt
_ep = lambda pts: ' '.join('%.2f,%.2f' % p for p in pts)
def _hexa(cx, cy, r): return [(cx + r * sin(k * pi / 3), cy - r * cos(k * pi / 3)) for k in range(6)]
def _epoly(pts, fill, st, w): return f'<polygon points="{_ep(pts)}" fill="{fill}" stroke="{st}" stroke-width="{w}" stroke-linejoin="round"></polygon>'
def _edefs(u, hi='#FF7A33', md='#6E2408', lo='#FFA06B', l2='#FF5A0A'):
    return (f'<defs><linearGradient id="{u}o" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="{hi}"></stop><stop offset="0.5" stop-color="{md}"></stop><stop offset="1" stop-color="{hi}"></stop></linearGradient>'
            f'<linearGradient id="{u}l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{lo}"></stop><stop offset="1" stop-color="{l2}"></stop></linearGradient>'
            f'<linearGradient id="{u}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"></stop><stop offset="1" stop-color="#C9CED9"></stop></linearGradient></defs>')
_ESIDE = '#3A1404'
def _ering(u, inner=True):
    s = _epoly(_hexa(47, 53, 42), _ESIDE, '#050506', 9) + _epoly(_hexa(47, 53, 42), _ESIDE, _ESIDE, 6)
    s += _epoly(_hexa(50, 50, 42), f'url(#{u}o)', '#050506', 9) + _epoly(_hexa(50, 50, 42), f'url(#{u}o)', f'url(#{u}o)', 6)
    s += _epoly(_hexa(50, 50, 35.5), '#08080A', '#08080A', 4)
    if inner: s += _epoly(_hexa(50, 50, 33), f'url(#{u}l)', f'url(#{u}l)', 3) + _epoly(_hexa(50, 50, 29.6), '#0B0B0E', '#0B0B0E', 3)
    return s
# 1. three cells: one hexagon is a player, three that grew together are a clan
def _e_cells(u):
    R = 25.0; w = sqrt(3) / 2 * R; g = 1.045; y = 50 - 0.5 * R * g - 6; C = [(50 - w * g, y + 1.5 * R * g), (50 + w * g, y + 1.5 * R * g), (50, y)]
    s = _edefs(u)
    for cx, cy in C: s += _epoly(_hexa(cx - 2.2, cy + 3, R - 3), _ESIDE, '#050506', 8.5) + _epoly(_hexa(cx - 2.2, cy + 3, R - 3), _ESIDE, _ESIDE, 5)
    for i, (cx, cy) in enumerate(C):
        s += _epoly(_hexa(cx, cy, R - 3), f'url(#{u}o)', '#050506', 8) + _epoly(_hexa(cx, cy, R - 3), f'url(#{u}o)', f'url(#{u}o)', 4.5)
        s += _epoly(_hexa(cx, cy, R - 8), '#0A0A0D', '#0A0A0D', 3)
        s += _epoly(_hexa(cx, cy, R - 13.5), f'url(#{u}s)' if i == 2 else f'url(#{u}l)', f'url(#{u}s)' if i == 2 else f'url(#{u}l)', 2.5)
    return s
# 2. the war banner hangs over the hexagon
def _e_flag(u):
    s = _edefs(u) + _ering(u)
    B = 'M33 30 H67 V73 L50 64 L33 73 Z'
    s += f'<path d="{B}" fill="#0A0A0D" stroke="#0A0A0D" stroke-width="11" stroke-linejoin="round"></path>'
    s += f'<path d="{B}" fill="url(#{u}s)" stroke="url(#{u}s)" stroke-width="2" stroke-linejoin="round"></path><path d="M50 30 H67 V73 L50 64 Z" fill="#0B0B12" opacity="0.16"></path>'
    s += f'<rect x="24" y="25.500" width="52" height="8.500" rx="4.250" fill="#0A0A0D" stroke="#0A0A0D" stroke-width="5"></rect><rect x="24" y="25.500" width="52" height="8.500" rx="4.250" fill="url(#{u}l)"></rect>'
    s += f'<path d="M41 41.500 L50 48.500 L59 41.500 M41 51 L50 58 L59 51" fill="none" stroke="#C23A06" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"></path>'
    return s
# 3. crossed swords over the hexagon
def _esword(u, flip):
    t = f'translate(50 48) scale({-1 if flip else 1} 1) rotate(45)'
    K = '#07070A'
    return (f'<g transform="{t}"><path d="M-5.500 26 V-42 L0 -53 L5.500 -42 V26 Z" fill="{K}" stroke="{K}" stroke-width="7" stroke-linejoin="round"></path>'
            f'<path d="M-15 24.500 C-9 28 9 28 15 24.500 L15 29.500 C9 33.500 -9 33.500 -15 29.500 Z" fill="{K}" stroke="{K}" stroke-width="7" stroke-linejoin="round"></path><rect x="-3.200" y="31" width="6.400" height="15" fill="{K}" stroke="{K}" stroke-width="7"></rect><circle cx="0" cy="48" r="5" fill="{K}" stroke="{K}" stroke-width="7"></circle>'
            f'<path d="M-5.500 28 V-41 L0 -52 V28 Z" fill="#F6F8FB"></path><path d="M5.500 28 V-41 L0 -52 V28 Z" fill="#98A1B4"></path>'
            f'<rect x="-3.200" y="31" width="6.400" height="15" fill="#555C6E"></rect><path d="M-15 24.500 C-9 28 9 28 15 24.500 L15 29.500 C9 33.500 -9 33.500 -15 29.500 Z" fill="url(#{u}l)" stroke="url(#{u}l)" stroke-width="1.500" stroke-linejoin="round"></path><circle cx="0" cy="48" r="5" fill="url(#{u}l)"></circle></g>')
def _e_swords(u): return _edefs(u) + _ering(u, False) + _esword(u, False) + _esword(u, True)
# 4. the helmet: half of it in the light, half in the shade, the crest rises over the ring
def _e_helm(u):
    s = _edefs(u) + _ering(u)
    L = 'M50 33 C38.500 33 30.500 41 30.500 51 C30.500 60 32.500 67.500 37 75.500 L45.600 79.500 L45.600 63 L36.500 58.500 L36.500 49.500 L46.400 51.500 L47.400 64 L50 67 Z'
    R = 'M50 33 C61.500 33 69.500 41 69.500 51 C69.500 60 67.500 67.500 63 75.500 L54.400 79.500 L54.400 63 L63.500 58.500 L63.500 49.500 L53.600 51.500 L52.600 64 L50 67 Z'
    F = 'M50 33 C61.500 33 69.500 41 69.500 51 C69.500 60 67.500 67.500 63 75.500 L54.400 79.500 H45.600 L37 75.500 C32.500 67.500 30.500 60 30.500 51 C30.500 41 38.500 33 50 33 Z'
    C = 'M28.500 38.500 C27 21 38 10.500 50 10.500 C62 10.500 73 21 71.500 38.500 L64.500 41 C62.500 33.500 57 29.500 50 29.500 C43 29.500 37.500 33.500 35.500 41 Z'
    K = '#0A0A0D'; s += '<g transform="translate(3.500 4.300) scale(0.93)">'
    s += f'<path d="{C}" fill="{K}" stroke="{K}" stroke-width="9" stroke-linejoin="round"></path><path d="{F}" fill="{K}" stroke="{K}" stroke-width="9" stroke-linejoin="round"></path>'
    s += f'<path d="{C}" fill="url(#{u}l)" stroke="url(#{u}l)" stroke-width="1.500" stroke-linejoin="round"></path>'
    s += f'<path d="M50 11 V29 M39 14.500 L42.500 31 M61 14.500 L57.500 31 M30.800 23.500 L37 35.500 M69.200 23.500 L63 35.500" stroke="#5A1A02" stroke-width="2.200" stroke-linecap="round" opacity="0.55"></path>'
    s += f'<path d="{L}" fill="#F8FAFC" stroke="#F8FAFC" stroke-width="1.200" stroke-linejoin="round"></path><path d="{R}" fill="#A7AFC1" stroke="#A7AFC1" stroke-width="1.200" stroke-linejoin="round"></path></g>'
    return s
import os as _eos
CL_EMBS = {'cells': _e_cells, 'flag': _e_flag, 'swords': _e_swords, 'helm': _e_helm}
CL_EMB = _eos.environ.get('CL_EMB', 'swords')
_emn = [0]
def cl_emblem(size, label=""):
    _emn[0] += 1
    return f'<svg width="{size}" height="{size}" viewBox="0 0 100 100" aria-hidden="true" style="overflow: visible; flex-shrink: 0; display: block">{CL_EMBS[CL_EMB]("ce%d" % _emn[0])}</svg>'
