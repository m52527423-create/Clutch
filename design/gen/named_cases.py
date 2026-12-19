# Hand-drawn named cases: JACK (blue puzzle flames) and WTFBOB (teal chains and smoke).
import math as _nm

NC = {
    "jack":   dict(base="#060A26", hi="#16247E", pat="#3D6BFF", glow="#4F7BFF", lite="#A9BEFF", name="JACK"),
    "wtfbob": dict(base="#03120E", hi="#0C3A30", pat="#19D3B0", glow="#2EF0C8", lite="#B6FFF0", name="WTFBOB"),
}

def _puzzle(x, y, s, rot, fill, op, stroke=None):
    # a single jigsaw piece (unit 10x10 with two knobs), scaled by s
    d = ("M0 0 H3.6 C3.2 -1.6 6.8 -1.6 6.4 0 H10 V3.6 C11.6 3.2 11.6 6.8 10 6.4 V10 H6.4 "
         "C6.8 8.4 3.2 8.4 3.6 10 H0 V6.4 C1.6 6.8 1.6 3.2 0 3.6 Z")
    st = f' stroke="{stroke}" stroke-width="{0.6/s:.2f}"' if stroke else ""
    return f'<path d="{d}" transform="translate({x} {y}) rotate({rot}) scale({s})" fill="{fill}" opacity="{op}"{st}></path>'

def _chain(x0, y0, x1, y1, n, w, h, metal, glow):
    ang = _nm.degrees(_nm.atan2(y1 - y0, x1 - x0))
    out = ""
    for i in range(n):
        t = i / (n - 1)
        x = x0 + (x1 - x0) * t; y = y0 + (y1 - y0) * t
        if i % 2 == 0:
            out += (f'<g transform="translate({x:.1f} {y:.1f}) rotate({ang:.1f})"><rect x="{-w/2:.1f}" y="{-h/2:.1f}" width="{w}" height="{h}" rx="{h/2:.1f}" fill="none" stroke="#0B0F0E" stroke-width="4.6"></rect>'
                    f'<rect x="{-w/2:.1f}" y="{-h/2:.1f}" width="{w}" height="{h}" rx="{h/2:.1f}" fill="none" stroke="url(#{metal})" stroke-width="3"></rect>'
                    f'<rect x="{-w/2:.1f}" y="{-h/2:.1f}" width="{w}" height="{h}" rx="{h/2:.1f}" fill="none" stroke="{glow}" stroke-width="0.8" opacity="0.6"></rect></g>')
        else:
            out += (f'<g transform="translate({x:.1f} {y:.1f}) rotate({ang:.1f})"><rect x="{-w/2:.1f}" y="-1.6" width="{w}" height="3.2" rx="1.6" fill="url(#{metal})" stroke="#0B0F0E" stroke-width="1"></rect></g>')
    return out

def named_case(size=230, key="jack"):
    c = NC[key]
    p, f, sd, tp, mt, sh, bl, bl2, fl, au = (_id(x) for x in ("np", "nf", "ns", "nt", "nm", "nh", "nb", "nb2", "nfl", "nau"))
    if key == "jack":
        cells = "".join(_puzzle(x, y, s, r, c["pat"], o) for x, y, s, r, o in
                        [(2, 3, 1.0, 8, .55), (19, 1, .8, -14, .35), (8, 18, 1.1, 20, .45), (24, 16, .7, 40, .55), (30, 4, .9, -30, .4)])
        pat = f'<pattern id="{p}" width="40" height="32" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)">{cells}</pattern>'
    else:
        blobs = ('<path d="M3 6 Q8 1 14 5 Q18 10 12 13 Q5 14 3 6 Z" fill="{0}" opacity=".5"></path>'
                 '<path d="M22 3 Q30 2 31 8 Q28 13 22 10 Q19 6 22 3 Z" fill="{0}" opacity=".32"></path>'
                 '<path d="M15 18 Q24 15 27 21 Q25 28 17 27 Q11 24 15 18 Z" fill="{0}" opacity=".45"></path>'
                 '<path d="M1 22 Q5 19 8 23 Q7 28 2 27 Z" fill="{0}" opacity=".3"></path>').format(c["pat"])
        pat = f'<pattern id="{p}" width="34" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">{blobs}</pattern>'
    defs = (f'{pat}'
            f'<linearGradient id="{f}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{c["hi"]}"></stop><stop offset="1" stop-color="{c["base"]}"></stop></linearGradient>'
            f'<linearGradient id="{sd}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="rgba(0,0,0,0.45)"></stop><stop offset="1" stop-color="rgba(0,0,0,0.7)"></stop></linearGradient>'
            f'<linearGradient id="{tp}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="rgba(255,255,255,0.22)"></stop><stop offset="1" stop-color="rgba(255,255,255,0.04)"></stop></linearGradient>'
            f'<linearGradient id="{mt}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2F3F6"></stop><stop offset="0.5" stop-color="#9A9CA6"></stop><stop offset="1" stop-color="#55575F"></stop></linearGradient>'
            f'<linearGradient id="{sh}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="rgba(255,255,255,0.18)"></stop><stop offset="0.45" stop-color="rgba(255,255,255,0)"></stop></linearGradient>'
            f'<filter id="{bl}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.2"></feGaussianBlur></filter>'
            f'<filter id="{bl2}" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="9"></feGaussianBlur></filter>'
            f'<linearGradient id="{fl}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="{c["glow"]}" stop-opacity="0.95"></stop><stop offset="0.55" stop-color="{c["pat"]}" stop-opacity="0.55"></stop><stop offset="1" stop-color="{c["pat"]}" stop-opacity="0"></stop></linearGradient>'
            f'<radialGradient id="{au}" cx="0.5" cy="0.55" r="0.5"><stop offset="0" stop-color="{c["glow"]}" stop-opacity="0.55"></stop><stop offset="1" stop-color="{c["glow"]}" stop-opacity="0"></stop></radialGradient>')
    # ---- behind the case
    back = f'<ellipse cx="104" cy="92" rx="124" ry="92" fill="url(#{au})"></ellipse>'
    if key == "jack":
        tongues = ""
        for i, (x, h, w, dl) in enumerate([(16, 78, 18, 0), (34, 96, 20, .5), (56, 60, 16, 1.1), (154, 74, 18, .3), (176, 104, 20, .9), (194, 70, 15, 1.4), (96, 40, 20, .7), (126, 46, 18, 1.2)]):
            tongues += (f'<path d="M{x-w/2} 140 Q{x-w/2-4} {140-h*0.55} {x} {140-h} Q{x+w/2+4} {140-h*0.5} {x+w/2} 140 Z" fill="url(#{fl})" filter="url(#{bl})">'
                        f'<animate attributeName="opacity" values="0.55;1;0.6;0.9;0.55" dur="{2.2+i*0.17:.2f}s" begin="{dl}s" repeatCount="indefinite"></animate></path>')
        back += tongues
        back += (f'<path d="M14 120 Q-6 70 40 40" fill="none" stroke="{c["glow"]}" stroke-width="3" opacity=".7" filter="url(#{bl})"></path>'
                 f'<path d="M190 118 Q214 76 176 34" fill="none" stroke="{c["glow"]}" stroke-width="3" opacity=".6" filter="url(#{bl})"></path>')
    else:
        smoke = ""
        for i, (x, y, rx, ry, op, dx, dur) in enumerate([(30, 70, 46, 30, .55, 10, 7), (170, 64, 48, 34, .5, -12, 8), (100, 30, 60, 26, .35, 8, 9), (60, 128, 54, 18, .5, -8, 6), (150, 128, 54, 18, .5, 8, 6.5)]):
            smoke += (f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{c["pat"]}" opacity="{op}" filter="url(#{bl2})">'
                      f'<animateTransform attributeName="transform" type="translate" values="0 0;{dx} -6;0 0" dur="{dur}s" repeatCount="indefinite"></animateTransform></ellipse>')
        back += smoke
        back += _chain(-14, 30, 214, 96, 15, 20, 11, mt, c["glow"])
    # ---- platform
    plat = (f'<ellipse cx="102" cy="142" rx="92" ry="13" fill="{c["glow"]}" opacity="0.35" filter="url(#{bl})"></ellipse>'
            f'<ellipse cx="102" cy="142" rx="80" ry="9" fill="none" stroke="{c["lite"]}" stroke-width="1.2" opacity="0.7"></ellipse>'
            f'<ellipse cx="102" cy="142" rx="92" ry="12" fill="none" stroke="{c["glow"]}" stroke-width="2.2" opacity="0.8" filter="url(#{bl})"><animate attributeName="opacity" values="0.5;0.95;0.5" dur="3s" repeatCount="indefinite"></animate></ellipse>')
    # ---- the case (same build as the shop cases)
    body = (f'<path d="M30 60 L58 42 H178 L150 60 Z" fill="url(#{f})"></path><path d="M30 60 L58 42 H178 L150 60 Z" fill="url(#{p})"></path><path d="M30 60 L58 42 H178 L150 60 Z" fill="url(#{tp})"></path>'
            f'<path d="M150 60 L178 42 V112 L150 132 Z" fill="url(#{f})"></path><path d="M150 60 L178 42 V112 L150 132 Z" fill="url(#{p})"></path><path d="M150 60 L178 42 V112 L150 132 Z" fill="url(#{sd})"></path>'
            f'<rect x="30" y="60" width="120" height="72" fill="url(#{f})"></rect><rect x="30" y="60" width="120" height="72" fill="url(#{p})"></rect><rect x="30" y="60" width="120" height="72" fill="url(#{sh})"></rect>'
            f'<path d="M30 60 H150 V132 H30 Z M150 60 L178 42 V112 L150 132 M30 60 L58 42 H178" fill="none" stroke="{c["glow"]}" stroke-width="2.4" opacity="0.85" filter="url(#{bl})"></path>'
            f'<path d="M30 80 H150 L178 62" fill="none" stroke="rgba(0,0,0,0.55)" stroke-width="2"></path><path d="M30 81.5 H150" stroke="rgba(255,255,255,0.12)" stroke-width="0.8"></path>'
            f'<path d="M30 60 H150 L178 42" fill="none" stroke="url(#{mt})" stroke-width="1.6"></path><path d="M150 60 V132" stroke="url(#{mt})" stroke-width="1.6"></path>'
            f'<path d="M30 132 H150 L178 112" fill="none" stroke="#1A1C22" stroke-width="2"></path>'
            f'<path d="M30 70 V60 H42" fill="none" stroke="url(#{mt})" stroke-width="4" stroke-linejoin="round"></path><path d="M138 60 H150 V70" fill="none" stroke="url(#{mt})" stroke-width="4" stroke-linejoin="round"></path>'
            f'<path d="M30 122 V132 H42" fill="none" stroke="url(#{mt})" stroke-width="4" stroke-linejoin="round"></path><path d="M138 132 H150 V122" fill="none" stroke="url(#{mt})" stroke-width="4" stroke-linejoin="round"></path>'
            f'<path d="M172 50 V42 H178" fill="none" stroke="url(#{mt})" stroke-width="3"></path>'
            f'<rect x="50" y="74" width="12" height="14" rx="2" fill="url(#{mt})"></rect><rect x="53" y="83" width="6" height="2" fill="#2A2B30"></rect>'
            f'<rect x="118" y="74" width="12" height="14" rx="2" fill="url(#{mt})"></rect><rect x="121" y="83" width="6" height="2" fill="#2A2B30"></rect>'
            f'<path d="M90 52 V44 Q90 34 100 34 H118 Q128 34 128 44 V52" fill="none" stroke="#1A1B1F" stroke-width="6" stroke-linecap="round"></path>'
            f'<path d="M90 52 V44 Q90 34 100 34 H118 Q128 34 128 44 V52" fill="none" stroke="url(#{mt})" stroke-width="3.5" stroke-linecap="round"></path>')
    # ---- in front
    front = ""
    if key == "jack":
        for i, (x, y, s, r, dy, dur) in enumerate([(6, 26, 1.5, -18, -6, 3.4), (182, 20, 1.3, 24, -5, 3.9), (192, 92, 1.1, -30, -4, 3.1), (-2, 96, 1.2, 14, -5, 3.6)]):
            front += (f'<g><animateTransform attributeName="transform" type="translate" values="0 0;0 {dy};0 0" dur="{dur}s" repeatCount="indefinite"></animateTransform>'
                      f'{_puzzle(x, y, s, r, c["glow"], 0.5, None).replace("<path", f"<path filter=\"url(#{bl})\"", 1)}{_puzzle(x, y, s, r, c["pat"], 0.95, c["lite"])}</g>')
    else:
        front += _chain(-10, 118, 212, 54, 15, 20, 11, mt, c["glow"])
    svg = (f'<svg width="{size}" height="{size*0.8:.0f}" viewBox="0 0 200 160" aria-hidden="true" style="position: absolute; inset: 0; overflow: visible; filter: drop-shadow(0 {size//18}px {size//10}px rgba(0,0,0,0.7))">'
           f'<defs>{defs}</defs>{back}{plat}{body}{front}</svg>')
    L = size * 0.26
    return f'<span role="img" aria-label="Кейс {c["name"]}" style="position: relative; display: inline-block; width: {size}px; height: {size*0.8:.0f}px; flex-shrink: 0">{svg}{_logo(round(L), left=f"{90/200*100:.0f}%", top=f"{106/160*100:.0f}%")}</span>'
