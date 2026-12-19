# Placeholder skin pictures (simple weapon silhouettes) until real Standoff 2 screenshots are supplied.
import urllib.parse as _sq

def _svg(body, defs):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100"><defs>{defs}</defs>{body}</svg>'

def _butterfly():
    d = ('<linearGradient id="b1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE9A8"/><stop offset=".45" stop-color="#E3A936"/><stop offset="1" stop-color="#7A4A0E"/></linearGradient>'
         '<linearGradient id="b2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A2A1A"/><stop offset="1" stop-color="#120C07"/></linearGradient>')
    b = ('<g transform="rotate(-14 100 50)">'
         '<path d="M96 43 L150 41 L184 47 L150 55 L96 57 Z" fill="url(#b1)" stroke="#2A1A08" stroke-width="1.2"/>'
         '<path d="M104 46 L150 44.5 L176 47" fill="none" stroke="#FFF6D6" stroke-width="1.2" opacity=".7"/>'
         '<path d="M18 36 L98 42 L98 48 L16 44 Q10 40 18 36 Z" fill="url(#b2)" stroke="#E3A936" stroke-width="1.4"/>'
         '<path d="M16 58 L98 52 L98 58 L18 66 Q10 62 16 58 Z" fill="url(#b2)" stroke="#E3A936" stroke-width="1.4"/>'
         '<circle cx="28" cy="40" r="2.2" fill="#E3A936"/><circle cx="48" cy="41.5" r="2.2" fill="#E3A936"/><circle cx="68" cy="43" r="2.2" fill="#E3A936"/>'
         '<circle cx="28" cy="61" r="2.2" fill="#E3A936"/><circle cx="48" cy="59.5" r="2.2" fill="#E3A936"/><circle cx="68" cy="58" r="2.2" fill="#E3A936"/>'
         '<circle cx="98" cy="50" r="4" fill="#E3A936" stroke="#2A1A08"/></g>')
    return _svg(b, d)

def _karambit():
    d = ('<linearGradient id="k1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F2F4F7"/><stop offset=".5" stop-color="#9AA1AB"/><stop offset="1" stop-color="#3E434B"/></linearGradient>'
         '<linearGradient id="k2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E3238"/><stop offset="1" stop-color="#121417"/></linearGradient>')
    b = ('<path d="M78 58 Q120 70 150 50 Q172 34 168 12 Q178 40 160 62 Q132 88 84 72 Z" fill="url(#k1)" stroke="#1C1F24" stroke-width="1.2"/>'
         '<path d="M96 66 L104 60 M112 70 L118 62 M128 66 L132 58 M144 58 L146 50 M156 46 L160 38" stroke="#5A616B" stroke-width="1.3" stroke-linecap="round"/>'
         '<path d="M86 60 L40 62 Q30 63 28 72 L86 72 Z" fill="url(#k2)" stroke="#9AA1AB" stroke-width="1.2"/>'
         '<circle cx="22" cy="67" r="11" fill="none" stroke="url(#k2)" stroke-width="6"/><circle cx="22" cy="67" r="11" fill="none" stroke="#9AA1AB" stroke-width="1.2"/>'
         '<path d="M44 64 L44 70 M54 64 L54 70 M64 64 L64 70" stroke="#5A616B" stroke-width="1.6"/>')
    return _svg(b, d)

def _rifle(c1, c2, c3, accent, ak=False, pid="r"):
    d = (f'<linearGradient id="{pid}1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{c1}"/><stop offset=".5" stop-color="{c2}"/><stop offset="1" stop-color="{c3}"/></linearGradient>'
         f'<linearGradient id="{pid}2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#34363D"/><stop offset="1" stop-color="#121317"/></linearGradient>')
    S = 'stroke="#0B0C0E" stroke-width="1"'
    if ak:
        b = (f'<path d="M8 47 L44 42 L44 53 L12 60 Z" fill="url(#{pid}1)" {S}/>'
             f'<path d="M148 45 L190 45 L190 48 L148 48 Z" fill="url(#{pid}2)"/><path d="M176 39 L179 39 L179 45 L176 45 Z" fill="url(#{pid}2)"/>'
             f'<path d="M106 37 L146 37 L146 41 L106 41 Z" fill="url(#{pid}2)" {S}/>'
             f'<path d="M80 52 L93 52 Q97 66 108 76 L95 81 Q82 69 80 52 Z" fill="url(#{pid}1)" {S}/>'
             f'<path d="M56 52 L66 52 L62 69 L51 69 Z" fill="url(#{pid}2)" {S}/>'
             f'<path d="M44 40 L106 40 L106 53 L44 53 Z" fill="url(#{pid}1)" {S}/>'
             f'<path d="M106 42 L148 42 L148 51 L106 51 Z" fill="url(#{pid}1)" {S}/>'
             f'<path d="M50 44 L100 44 M112 46 L142 46" stroke="{accent}" stroke-width="1.6" opacity=".9"/>')
    else:
        b = (f'<path d="M8 44 L38 42 L40 40 L40 58 L34 58 L10 56 Z" fill="url(#{pid}1)" {S}/>'
             f'<path d="M36 46 L48 46 L48 52 L36 52 Z" fill="url(#{pid}2)"/>'
             f'<path d="M146 45 L190 45 L190 48 L146 48 Z" fill="url(#{pid}2)"/><path d="M160 39 L164 39 L164 45 L160 45 Z" fill="url(#{pid}2)"/>'
             f'<path d="M52 35 L140 35 L140 40 L52 40 Z" fill="url(#{pid}2)" {S}/>'
             f'<path d="M74 54 L87 54 L93 75 L80 77 Z" fill="url(#{pid}1)" {S}/>'
             f'<path d="M54 54 L64 54 L60 70 L50 70 Z" fill="url(#{pid}2)" {S}/>'
             f'<path d="M46 40 L100 40 L100 54 L46 54 Z" fill="url(#{pid}1)" {S}/>'
             f'<path d="M100 41 L146 41 L146 52 L100 52 Z" fill="url(#{pid}1)" {S}/>'
             f'<path d="M52 44 L96 44 M106 45 L140 45" stroke="{accent}" stroke-width="1.6" opacity=".9"/>')
    return _svg(b, d)

def _uri(svg):
    return "data:image/svg+xml;charset=utf-8," + _sq.quote(svg, safe="=:/,;")

# [name, rarity, picture, case key]
import base64 as _b64, os as _os
_SKIN_DIR = '/home/claude/clutch/design/assets'
def _img(name):
    return 'data:image/webp;base64,' + _b64.b64encode(open(_os.path.join(_SKIN_DIR, name), 'rb').read()).decode()

# Real Standoff 2 skin pictures from the owner, cut out onto transparency (400x200).
SKINS = [
    ["Butterfly «Legacy»", "legend", _img("butterfly.webp"), "jack"],
    ["M4A1 «Bubblegum»", "epic", _img("m4.webp"), "jack"],
    ["Karambit «Scratch»", "legend", _img("karambit.webp"), "wtfbob"],
    ["AKR «Necromancer»", "epic", _img("akr.webp"), "wtfbob"],
]
