import math, secrets
_ic=[0]
def _id(p): _ic[0]+=1; return f"{p}{secrets.token_hex(3)}{_ic[0]}"
LOGO_URL="/_blob/dadc7e09f421ca78c354b6ee3d7a2775"
WHITE="filter: grayscale(1) brightness(2.6) contrast(1.35);"
def _logo(size,left="50%",top="50%",extra=""):
    return f'<img src="{LOGO_URL}" alt="" style="position: absolute; left: {left}; top: {top}; width: {size}px; height: {size}px; margin: -{size/2}px 0 0 -{size/2}px; mix-blend-mode: screen; {WHITE} {extra}">'
def _lhex(r,cx=50,cy=50):
    return " ".join(f"{cx+r*math.cos(math.radians(-90+60*k)):.2f},{cy+r*math.sin(math.radians(-90+60*k)):.2f}" for k in range(6))
LEAGUE={"default":dict(ext="#1A1E28",o1="#2C3240",o2="#9AA3B6",light="#E6EBF4",light2="#AEB6C8",glow="rgba(190,200,225,0.30)",name="DEFAULT"),
        "qual":dict(ext="#5A3004",o1="#A8620A",o2="#FFC21E",light="#FFE066",light2="#F2A812",glow="rgba(255,180,30,0.45)",name="QUAL"),
        "fpl":dict(ext="#4A0812",o1="#9A1020",o2="#FF4A55",light="#FF8A8A",light2="#FF3040",glow="rgba(255,50,70,0.45)",name="FPL")}
def league(kind,size=60,glow=True):
    c=LEAGUE[kind]; g=_id("lo"); gl=_id("ll")
    sh=f"filter: drop-shadow(0 0 {max(3,size//7)}px {c['glow']});" if glow else ""
    J='stroke-linejoin="round"'
    svg=f'''<svg width="{size}" height="{size}" viewBox="0 0 100 100" aria-hidden="true" style="position: absolute; inset: 0; overflow: visible; {sh}">
<defs><linearGradient id="{g}" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="{c['o2']}"></stop><stop offset="0.5" stop-color="{c['o1']}"></stop><stop offset="1" stop-color="{c['o2']}"></stop></linearGradient>
<linearGradient id="{gl}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{c['light']}"></stop><stop offset="1" stop-color="{c['light2']}"></stop></linearGradient></defs>
<polygon points="{_lhex(42,47,53)}" fill="{c['ext']}" stroke="#050506" stroke-width="9" {J}></polygon>
<polygon points="{_lhex(42,47,53)}" fill="{c['ext']}" stroke="{c['ext']}" stroke-width="6" {J}></polygon>
<polygon points="{_lhex(42)}" fill="url(#{g})" stroke="#050506" stroke-width="9" {J}></polygon>
<polygon points="{_lhex(42)}" fill="url(#{g})" stroke="url(#{g})" stroke-width="6" {J}></polygon>
<polygon points="{_lhex(35.5)}" fill="#08080A" stroke="#08080A" stroke-width="4" {J}></polygon>
<polygon points="{_lhex(33)}" fill="url(#{gl})" stroke="url(#{gl})" stroke-width="3" {J}></polygon>
<polygon points="{_lhex(29)}" fill="#0B0B0E" stroke="#0B0B0E" stroke-width="3" {J}></polygon>
<polygon points="{_lhex(26)}" fill="#020203" stroke="#3B4256" stroke-width="1.6" {J}></polygon>
</svg>'''
    return f'<span role="img" aria-label="Лига {c["name"]}" style="position: relative; display: inline-block; width: {size}px; height: {size}px; flex-shrink: 0">{svg}{_logo(round(size*0.44))}</span>'
def premium(size=60,glow=True):
    g1=_id("pr"); g2=_id("pf"); g3=_id("py")
    star="M50 8 L61 36 L91 38 L68 57 L76 87 L50 70 L24 87 L32 57 L9 38 L39 36 Z"
    sh=f"filter: drop-shadow(0 0 {max(3,size//9)}px rgba(255,110,0,0.7));" if glow else ""
    svg=f'''<svg width="{size}" height="{size}" viewBox="0 0 100 100" aria-hidden="true" style="position: absolute; inset: 0; overflow: visible; {sh}">
<defs><linearGradient id="{g1}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC21A"></stop><stop offset="1" stop-color="#FF5A00"></stop></linearGradient>
<linearGradient id="{g3}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE45A"></stop><stop offset="1" stop-color="#FFA21A"></stop></linearGradient>
<radialGradient id="{g2}" cx="0.5" cy="0.58" r="0.5"><stop offset="0" stop-color="#B85A0A"></stop><stop offset="0.45" stop-color="#3A1A06"></stop><stop offset="1" stop-color="#1A0B04"></stop></radialGradient></defs>
<path d="{star}" fill="url(#{g2})" stroke="url(#{g1})" stroke-width="9" stroke-linejoin="round"></path>
<path d="{star}" fill="none" stroke="url(#{g3})" stroke-width="3" stroke-linejoin="round"></path>
<path d="{star}" fill="none" stroke="rgba(60,20,0,0.85)" stroke-width="1.4" stroke-linejoin="round" transform="translate(50 54) scale(0.84) translate(-50 -54)"></path></svg>'''
    return f'<span role="img" aria-label="Premium" style="position: relative; display: inline-block; width: {size}px; height: {size}px; flex-shrink: 0">{svg}{_logo(round(size*0.40),top="56%")}</span>'
CF="#EC4A5E"; CL="#F7798A"; CS="#7C1626"; CSD="#4E0C17"; CO="#2A060C"
def coin(size=16):
    ls=round(size*0.74)
    return f'<span role="img" aria-label="Clutch Coins" style="position: relative; display: inline-block; width: {size}px; height: {size}px; flex-shrink: 0; border-radius: 50%; background: linear-gradient(135deg, {CL} 0 38%, {CF} 38% 62%, #E03C52 62%); box-shadow: inset 0 0 0 {max(1,round(size/12))}px {CS}, 0 {max(1,round(size/10))}px 0 {CSD}, 0 0 0 1px {CO}">{_logo(ls)}</span>'
def coin_stack(w=220):
    gid=_id("ct"); clip=_id("cc")
    coins=[(118,128),(82,114),(134,100),(86,72)]
    rx,ry,th=44,26,13
    parts=""; defs=""
    for i,(cx,cy) in enumerate(coins):
        cid=f"{clip}{i}"
        defs+=f'<clipPath id="{cid}"><ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}"></ellipse></clipPath>'
        parts+=f'<path d="M{cx-rx} {cy} v{th} a{rx} {ry} 0 0 0 {2*rx} 0 v-{th}" fill="{CS}" stroke="{CO}" stroke-width="3" stroke-linejoin="round"></path>'
        for k in range(1,10):
            x=cx-rx+2*rx*k/10; dy=ry*math.sqrt(max(0,1-((x-cx)/rx)**2))
            parts+=f'<path d="M{x:.1f} {cy+dy:.1f} v{th}" stroke="{CSD}" stroke-width="1.6"></path>'
        parts+=f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{CF}" stroke="{CO}" stroke-width="3"></ellipse>'
        parts+=f'<g clip-path="url(#{cid})"><path d="M{cx-rx} {cy+ry} L{cx+rx*0.1} {cy-ry} L{cx+rx*0.55} {cy-ry} L{cx-rx*0.4} {cy+ry}z" fill="{CL}" opacity="0.75"></path><path d="M{cx+rx*0.2} {cy+ry} L{cx+rx*0.9} {cy-ry*0.4} L{cx+rx} {cy-ry*0.1} L{cx+rx*0.42} {cy+ry}z" fill="{CL}" opacity="0.45"></path></g>'
        parts+=f'<ellipse cx="{cx}" cy="{cy}" rx="{rx-6}" ry="{ry-4}" fill="none" stroke="rgba(120,20,40,0.35)" stroke-width="1.4"></ellipse>'
    H=w*0.78
    svg=f'''<svg width="{w}" height="{H:.0f}" viewBox="36 34 146 136" aria-hidden="true" style="position: absolute; inset: 0; overflow: visible; filter: drop-shadow(0 0 2px #FFD9DF) drop-shadow(0 8px 12px rgba(0,0,0,0.55))"><defs>{defs}</defs>{parts}</svg>'''
    sx=w/146; sy=H/136
    logos=""
    for cx,cy in (coins[2],coins[3]):
        L=58*sx
        logos+=f'<img src="{LOGO_URL}" alt="" style="position: absolute; left: {(cx-36)*sx-L/2:.1f}px; top: {(cy-34)*sy-L/2:.1f}px; width: {L:.1f}px; height: {L:.1f}px; transform: scaleY(0.62); mix-blend-mode: screen; {WHITE}">'
    return f'<span role="img" aria-label="Clutch Coins" style="position: relative; display: inline-block; width: {w}px; height: {H:.0f}px">{svg}{logos}</span>'
def _star(R=40,r=20,cx=50,cy=53):
    pts=[]
    for k in range(10):
        a=math.radians(-90+36*k); rr=R if k%2==0 else r
        pts.append(f"{cx+rr*math.cos(a):.2f},{cy+rr*math.sin(a):.2f}")
    return "M"+" L".join(pts)+" Z"
def prem_a(size=60):
    g=_id("pa"); gi=_id("pi")
    s=_star()
    svg=f'''<svg width="{size}" height="{size}" viewBox="0 0 100 100" aria-hidden="true" style="position: absolute; inset: 0; overflow: visible; filter: drop-shadow(0 0 {max(3,size//10)}px rgba(255,90,0,0.85))">
<defs><linearGradient id="{g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD21A"></stop><stop offset="1" stop-color="#FF8A00"></stop></linearGradient>
<radialGradient id="{gi}" cx="0.5" cy="0.6" r="0.45"><stop offset="0" stop-color="#C4600A"></stop><stop offset="0.5" stop-color="#4A2006"></stop><stop offset="1" stop-color="#1E0C04"></stop></radialGradient></defs>
<path d="{s}" fill="#FF4A00" stroke="#FF4A00" stroke-width="17" stroke-linejoin="round"></path>
<path d="{s}" fill="url(#{g})" stroke="url(#{g})" stroke-width="12" stroke-linejoin="round"></path>
<path d="{s}" fill="url(#{gi})" stroke="#2A1004" stroke-width="1.5" stroke-linejoin="round" transform="translate(50 53) scale(0.9) translate(-50 -53)"></path></svg>'''
    return f'<span role="img" aria-label="Premium" style="position: relative; display: inline-block; width: {size}px; height: {size}px; flex-shrink: 0">{svg}{_logo(round(size*0.42),top="56%")}</span>'
def prem_b(size=60):
    g=_id("pb"); gl=_id("pl"); J='stroke-linejoin="round"'
    s=_star(16,7.5,50,50)
    svg=f'''<svg width="{size}" height="{size}" viewBox="0 0 100 100" aria-hidden="true" style="position: absolute; inset: 0; overflow: visible; filter: drop-shadow(0 0 {max(3,size//8)}px rgba(255,170,20,0.5))">
<defs><linearGradient id="{g}" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="#FFE27A"></stop><stop offset="0.5" stop-color="#B8740A"></stop><stop offset="1" stop-color="#FFD24A"></stop></linearGradient>
<linearGradient id="{gl}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF2B0"></stop><stop offset="1" stop-color="#F2B21A"></stop></linearGradient></defs>
<polygon points="{_lhex(42,47,53)}" fill="#4A2A04" stroke="#050506" stroke-width="9" {J}></polygon><polygon points="{_lhex(42,47,53)}" fill="#4A2A04" stroke="#4A2A04" stroke-width="6" {J}></polygon>
<polygon points="{_lhex(42)}" fill="url(#{g})" stroke="#050506" stroke-width="9" {J}></polygon><polygon points="{_lhex(42)}" fill="url(#{g})" stroke="url(#{g})" stroke-width="6" {J}></polygon>
<polygon points="{_lhex(35.5)}" fill="#08080A" stroke="#08080A" stroke-width="4" {J}></polygon>
<polygon points="{_lhex(33)}" fill="url(#{gl})" stroke="url(#{gl})" stroke-width="3" {J}></polygon>
<polygon points="{_lhex(29)}" fill="#0B0B0E" stroke="#0B0B0E" stroke-width="3" {J}></polygon>
<polygon points="{_lhex(26)}" fill="#020203" stroke="#6A4A10" stroke-width="1.6" {J}></polygon>
<path d="{_star(9,4.2,50,9)}" fill="#FFE27A" stroke="#050506" stroke-width="1.6" stroke-linejoin="round"></path></svg>'''
    return f'<span role="img" aria-label="Premium" style="position: relative; display: inline-block; width: {size}px; height: {size}px; flex-shrink: 0">{svg}{_logo(round(size*0.44))}</span>'
def prem_c(size=60):
    g=_id("pc")
    svg=f'''<svg width="{size}" height="{size}" viewBox="0 0 100 100" aria-hidden="true" style="position: absolute; inset: 0; overflow: visible; filter: drop-shadow(0 0 {max(3,size//9)}px rgba(255,180,30,0.55))">
<defs><linearGradient id="{g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF0A0"></stop><stop offset="0.45" stop-color="#FFC21E"></stop><stop offset="1" stop-color="#C46A06"></stop></linearGradient></defs>
<path d="M14 40 L32 54 L50 22 L68 54 L86 40 L78 84 H22 Z" fill="url(#{g})" stroke="#2A1402" stroke-width="4" stroke-linejoin="round"></path>
<path d="M24 76 H76" stroke="rgba(90,40,0,0.6)" stroke-width="2.5"></path>
<circle cx="14" cy="38" r="5" fill="url(#{g})" stroke="#2A1402" stroke-width="2.5"></circle><circle cx="50" cy="19" r="5" fill="url(#{g})" stroke="#2A1402" stroke-width="2.5"></circle><circle cx="86" cy="38" r="5" fill="url(#{g})" stroke="#2A1402" stroke-width="2.5"></circle>
<path d="M36 58 Q50 46 64 58 L60 72 H40 Z" fill="#0B0B0E" stroke="#5A3004" stroke-width="1.5" stroke-linejoin="round"></path></svg>'''
    return f'<span role="img" aria-label="Premium" style="position: relative; display: inline-block; width: {size}px; height: {size}px; flex-shrink: 0">{svg}{_logo(round(size*0.30),top="63%")}</span>'
def prem_d(size=60):
    g1=_id("pd"); g2=_id("pe")
    svg=f'''<svg width="{size}" height="{size}" viewBox="0 0 100 100" aria-hidden="true" style="position: absolute; inset: 0; overflow: visible; filter: drop-shadow(0 0 {max(3,size//8)}px rgba(255,110,10,0.7))">
<defs><linearGradient id="{g1}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFD25A"></stop><stop offset="1" stop-color="#FF4A00"></stop></linearGradient>
<radialGradient id="{g2}" cx="0.5" cy="0.45" r="0.6"><stop offset="0" stop-color="#5A2606"></stop><stop offset="1" stop-color="#120804"></stop></radialGradient></defs>
<path d="M50 6 L90 44 L50 94 L10 44 Z" fill="url(#{g1})" stroke="url(#{g1})" stroke-width="8" stroke-linejoin="round"></path>
<path d="M50 15 L81 44 L50 83 L19 44 Z" fill="url(#{g2})" stroke="#FFE27A" stroke-width="1.6" stroke-linejoin="round"></path>
<path d="M19 44 H81 M35 44 L50 15 L65 44 M35 44 L50 83 L65 44" fill="none" stroke="rgba(255,190,90,0.22)" stroke-width="1.2"></path></svg>'''
    return f'<span role="img" aria-label="Premium" style="position: relative; display: inline-block; width: {size}px; height: {size}px; flex-shrink: 0">{svg}{_logo(round(size*0.38),top="47%")}</span>'
premium=lambda size=60,glow=True: prem_a(size)
def case_art(size=64, glow=True):
    g=_id("cb"); gl=_id("cl")
    sh=f"filter: drop-shadow(0 0 {max(3,size//7)}px rgba(255,110,10,0.55)) drop-shadow(0 {max(2,size//16)}px {max(3,size//10)}px rgba(0,0,0,0.6));" if glow else ""
    svg=f'''<svg width="{size}" height="{size}" viewBox="0 0 100 100" aria-hidden="true" style="position: absolute; inset: 0; overflow: visible; {sh}">
<defs><linearGradient id="{g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A3A42"></stop><stop offset="1" stop-color="#141418"></stop></linearGradient>
<linearGradient id="{gl}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB45A"></stop><stop offset="1" stop-color="#FF5500"></stop></linearGradient></defs>
<rect x="10" y="40" width="80" height="48" rx="6" fill="url(#{g})" stroke="#050506" stroke-width="3"></rect>
<path d="M12 40 L18 22 H82 L88 40 Z" fill="#2A2A30" stroke="#050506" stroke-width="3" stroke-linejoin="round"></path>
<path d="M18 22 H82" stroke="rgba(255,255,255,0.25)" stroke-width="1.5"></path>
<rect x="8" y="36" width="84" height="9" rx="3" fill="url(#{gl})" stroke="#050506" stroke-width="2.5"></rect>
<rect x="22" y="22" width="9" height="66" fill="url(#{gl})" stroke="#050506" stroke-width="2"></rect>
<rect x="69" y="22" width="9" height="66" fill="url(#{gl})" stroke="#050506" stroke-width="2"></rect>
<rect x="37" y="52" width="26" height="24" rx="4" fill="#050506" stroke="#FF7A33" stroke-width="1.6"></rect>
<path d="M14 84 H86" stroke="rgba(0,0,0,0.5)" stroke-width="2"></path></svg>'''
    return f'<span role="img" aria-label="Кейс" style="position: relative; display: inline-block; width: {size}px; height: {size}px; flex-shrink: 0">{svg}{_logo(round(size*0.26),top="64%")}</span>'
def gift(size=64):
    g=_id("gb"); r=_id("gr")
    svg=f'''<svg width="{size}" height="{size}" viewBox="0 0 100 100" aria-hidden="true" style="position: absolute; inset: 0; overflow: visible; filter: drop-shadow(0 0 {max(3,size//6)}px rgba(255,110,10,0.6))">
<defs><linearGradient id="{g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF8A3A"></stop><stop offset="1" stop-color="#C23A00"></stop></linearGradient>
<linearGradient id="{r}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF0B0"></stop><stop offset="1" stop-color="#FFC21E"></stop></linearGradient></defs>
<rect x="16" y="46" width="68" height="44" rx="6" fill="url(#{g})" stroke="#2A0A00" stroke-width="3"></rect>
<rect x="11" y="33" width="78" height="17" rx="5" fill="#FF7A33" stroke="#2A0A00" stroke-width="3"></rect>
<rect x="44" y="33" width="12" height="57" fill="url(#{r})" stroke="#2A0A00" stroke-width="2.5"></rect>
<path d="M50 33 C38 14 20 18 26 28 C30 34 44 33 50 33 Z" fill="url(#{r})" stroke="#2A0A00" stroke-width="2.5" stroke-linejoin="round"></path>
<path d="M50 33 C62 14 80 18 74 28 C70 34 56 33 50 33 Z" fill="url(#{r})" stroke="#2A0A00" stroke-width="2.5" stroke-linejoin="round"></path>
<path d="M20 52 H40" stroke="rgba(255,255,255,0.35)" stroke-width="3" stroke-linecap="round"></path></svg>'''
    return f'<span role="img" aria-label="Подарок" style="position: relative; display: inline-block; width: {size}px; height: {size}px; flex-shrink: 0">{svg}</span>'
WIRES=[("#C9363A","красный"),("#2F6FD0","синий"),("#D8A630","жёлтый"),("#2E9E5A","зелёный")]
def bomb(size=120, timer="0:07", wires_len=0):
    # C4 block; wires_len>0 draws wires down by that many px (in viewBox units)
    W=200; H=130+wires_len
    xs=[52,84,116,148]
    wires=""
    for (c,_),x in zip(WIRES,xs):
        if wires_len:
            wires+=f'<path d="M{x} 112 C{x} {130+wires_len*0.3} {x+(12 if x<100 else -12)} {112+wires_len*0.6} {x} {108+wires_len}" fill="none" stroke="#050506" stroke-width="9" stroke-linecap="round"></path><path d="M{x} 112 C{x} {130+wires_len*0.3} {x+(12 if x<100 else -12)} {112+wires_len*0.6} {x} {108+wires_len}" fill="none" stroke="{c}" stroke-width="5.5" stroke-linecap="round"></path>'
        else:
            wires+=f'<path d="M{x} 104 q{6 if x<100 else -6} 14 0 24" fill="none" stroke="#050506" stroke-width="8" stroke-linecap="round"></path><path d="M{x} 104 q{6 if x<100 else -6} 14 0 24" fill="none" stroke="{c}" stroke-width="4.5" stroke-linecap="round"></path>'
    svg=f'''<svg width="{size}" height="{size*H/W:.0f}" viewBox="0 0 {W} {H}" aria-hidden="true" style="display: block; overflow: visible; filter: drop-shadow(0 10px 18px rgba(0,0,0,0.6))">
{wires}
<rect x="14" y="20" width="172" height="88" rx="10" fill="#3A3A2C" stroke="#050506" stroke-width="4"></rect>
<rect x="22" y="28" width="48" height="72" rx="6" fill="#4A4A36" stroke="#1A1A12" stroke-width="2"></rect>
<rect x="130" y="28" width="48" height="72" rx="6" fill="#4A4A36" stroke="#1A1A12" stroke-width="2"></rect>
<rect x="14" y="44" width="172" height="12" fill="#1A1A16" opacity="0.85"></rect><rect x="14" y="76" width="172" height="12" fill="#1A1A16" opacity="0.85"></rect>
<rect x="66" y="12" width="68" height="76" rx="8" fill="#141416" stroke="#050506" stroke-width="4"></rect>
<rect x="73" y="20" width="54" height="24" rx="4" fill="#160404" stroke="#FF3B30" stroke-width="1.5"></rect>
<text x="100" y="38" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="700" font-size="17" fill="#FF3B30" style="filter: drop-shadow(0 0 4px rgba(255,40,40,0.9))">{timer}</text>
<g fill="#2A2A30" stroke="#050506" stroke-width="1.2">{"".join(f'<rect x="{75+c*17}" y="{50+r*12}" width="14" height="9" rx="2"></rect>' for r in range(3) for c in range(3))}</g>
<circle cx="172" cy="16" r="5" fill="#FF3B30" style="filter: drop-shadow(0 0 6px #FF3B30)"></circle></svg>'''
    return svg
WHEEL_SEGS=[("50","coin"),("КЕЙС","case"),("100","coin"),("×2","boost"),("25","coin"),("РАМКА","frame"),("200","coin"),("500","gold")]
def wheel(size=300, rot=0, anim=False):
    G_OPEN = '<g style="transform: rotate({{wRot}}deg); transform-origin: 170px 170px; transition: transform {{wDur}}s cubic-bezier(.12,.7,.1,1)">' if anim else f'<g transform="rotate({rot} 170 170)">'
    cx=cy=170; R=150; n=len(WHEEL_SEGS); g=_id("wg"); gg=_id("wy"); hub=_id("wh")
    segs=""; labels=""
    for i,(lab,kind) in enumerate(WHEEL_SEGS):
        a0=math.radians(-90-180/n+i*360/n); a1=math.radians(-90+180/n+i*360/n)
        p0=(cx+R*math.cos(a0),cy+R*math.sin(a0)); p1=(cx+R*math.cos(a1),cy+R*math.sin(a1))
        fill={"case":f"url(#{g})","gold":f"url(#{gg})"}.get(kind,"#16161A" if i%2==0 else "#24130A")
        segs+=f'<path d="M{cx} {cy} L{p0[0]:.1f} {p0[1]:.1f} A{R} {R} 0 0 1 {p1[0]:.1f} {p1[1]:.1f} Z" fill="{fill}" stroke="#050506" stroke-width="2"></path>'
        tc="#1A0800" if kind in ("case","gold") else "#FFFFFF"
        icon=""
        if kind=="coin": icon=f'<circle cx="{cx}" cy="{cy-118}" r="11" fill="#EC4A5E" stroke="#2A060C" stroke-width="2.5"></circle><circle cx="{cx}" cy="{cy-118}" r="6.5" fill="none" stroke="#FFFFFF" stroke-width="2"></circle>'
        elif kind=="gold": icon=f'<circle cx="{cx}" cy="{cy-118}" r="12" fill="#EC4A5E" stroke="#2A060C" stroke-width="2.5"></circle><circle cx="{cx}" cy="{cy-118}" r="7" fill="none" stroke="#FFFFFF" stroke-width="2"></circle>'
        elif kind=="case": icon=f'<rect x="{cx-13}" y="{cy-128}" width="26" height="18" rx="3" fill="#141418" stroke="#2A0A00" stroke-width="2"></rect><rect x="{cx-15}" y="{cy-130}" width="30" height="5" rx="1.5" fill="#FFE27A" stroke="#2A0A00" stroke-width="1.5"></rect>'
        elif kind=="frame": icon=f'<rect x="{cx-11}" y="{cy-129}" width="22" height="22" rx="5" fill="none" stroke="#9FE3FF" stroke-width="4"></rect>'
        elif kind=="boost": icon=f'<path d="M{cx-4} {cy-131} L{cx-10} {cy-115} H{cx} L{cx-4} {cy-103} L{cx+10} {cy-122} H{cx} L{cx+4} {cy-131} Z" fill="#FFC53D" stroke="#2A0A00" stroke-width="1.5" stroke-linejoin="round"></path>'
        fs=13 if len(lab)>3 else 20
        labels+=f'<g transform="rotate({i*360/n} {cx} {cy})">{icon}<text x="{cx}" y="{cy-82}" text-anchor="middle" font-family="Saira Condensed, Chakra Petch, sans-serif" font-weight="800" font-size="{fs}" fill="{tc}" letter-spacing="0.5">{lab}</text></g>'
    bulbs="".join(f'<circle cx="{cx+(R+9)*math.cos(math.radians(k*360/24)):.1f}" cy="{cy+(R+9)*math.sin(math.radians(k*360/24)):.1f}" r="3.4" fill="{"#FFE9B0" if k%2==0 else "#FF7A33"}" style="filter: drop-shadow(0 0 4px {"#FFD27A" if k%2==0 else "#FF5500"})"></circle>' for k in range(24))
    svg=f'''<svg width="{size}" height="{size}" viewBox="0 0 340 340" aria-hidden="true" style="position: absolute; inset: 0; overflow: visible">
<defs><linearGradient id="{g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF9A4A"></stop><stop offset="1" stop-color="#E04A00"></stop></linearGradient>
<linearGradient id="{gg}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE27A"></stop><stop offset="1" stop-color="#E09A10"></stop></linearGradient>
<radialGradient id="{hub}" cx="0.5" cy="0.4" r="0.6"><stop offset="0" stop-color="#2A2A30"></stop><stop offset="1" stop-color="#08080A"></stop></radialGradient></defs>
<circle cx="{cx}" cy="{cy}" r="{R+18}" fill="#0B0B0D" stroke="#050506" stroke-width="3"></circle>
<circle cx="{cx}" cy="{cy}" r="{R+18}" fill="none" stroke="rgba(255,122,51,0.55)" stroke-width="1.5"></circle>
{bulbs}
{G_OPEN}{segs}{labels}</g>
<circle cx="{cx}" cy="{cy}" r="{R}" fill="none" stroke="#050506" stroke-width="3"></circle>
<circle cx="{cx}" cy="{cy}" r="34" fill="url(#{hub})" stroke="#FF7A33" stroke-width="3"></circle>
<circle cx="{cx}" cy="{cy}" r="40" fill="none" stroke="#050506" stroke-width="3"></circle>
<path d="M{cx-16} {cy-R-30} H{cx+16} L{cx} {cy-R+8} Z" fill="#FF5500" stroke="#FFFFFF" stroke-width="3" stroke-linejoin="round" style="filter: drop-shadow(0 0 8px rgba(255,85,0,0.9))"></path></svg>'''
    return f'<span role="img" aria-label="Колесо призов" style="position: relative; display: inline-block; width: {size}px; height: {size}px; flex-shrink: 0">{svg}{_logo(round(size*0.16))}</span>'
# ---------- serious redesign (no cartoon outlines) ----------
def case_art(size=64, glow=True):
    b=_id("sb"); l=_id("sl"); a=_id("sa"); m=_id("sm")
    sh=f"filter: drop-shadow(0 {max(2,size//10)}px {max(4,size//6)}px rgba(0,0,0,0.75));"
    svg=f'''<svg width="{size}" height="{size}" viewBox="0 0 100 100" aria-hidden="true" style="position: absolute; inset: 0; overflow: visible; {sh}">
<defs><linearGradient id="{b}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2F3036"></stop><stop offset="0.55" stop-color="#1A1B1F"></stop><stop offset="1" stop-color="#0E0E11"></stop></linearGradient>
<linearGradient id="{l}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3C3D44"></stop><stop offset="1" stop-color="#232429"></stop></linearGradient>
<linearGradient id="{a}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FF5500" stop-opacity="0"></stop><stop offset="0.5" stop-color="#FF7A33"></stop><stop offset="1" stop-color="#FF5500" stop-opacity="0"></stop></linearGradient>
<linearGradient id="{m}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8C8E96"></stop><stop offset="1" stop-color="#3A3B41"></stop></linearGradient></defs>
{f'<ellipse cx="50" cy="92" rx="40" ry="5" fill="rgba(255,85,0,0.18)"></ellipse>' if glow else ''}
<path d="M40 22 V17 Q40 14 43 14 H57 Q60 14 60 17 V22" fill="none" stroke="#4A4B52" stroke-width="3"></path>
<path d="M12 30 Q12 24 18 24 H82 Q88 24 88 30 V40 H12 Z" fill="url(#{l})"></path>
<path d="M12 40 H88 V82 Q88 88 82 88 H18 Q12 88 12 82 Z" fill="url(#{b})"></path>
<path d="M18 24.6 H82" stroke="rgba(255,255,255,0.22)" stroke-width="1"></path>
<path d="M12 40 H88" stroke="#08080A" stroke-width="2"></path>
<path d="M12 41.5 H88" stroke="rgba(255,255,255,0.07)" stroke-width="1"></path>
<rect x="12" y="33" width="76" height="1.6" fill="url(#{a})"></rect>
<rect x="20" y="36" width="9" height="10" rx="1.5" fill="url(#{m})"></rect><rect x="71" y="36" width="9" height="10" rx="1.5" fill="url(#{m})"></rect>
<rect x="38" y="52" width="24" height="24" rx="3" fill="#0A0A0C" stroke="rgba(255,122,51,0.55)" stroke-width="0.8"></rect>
<path d="M16 84 H84" stroke="rgba(255,255,255,0.05)" stroke-width="1"></path></svg>'''
    return f'<span role="img" aria-label="Кейс" style="position: relative; display: inline-block; width: {size}px; height: {size}px; flex-shrink: 0">{svg}{_logo(round(size*0.22),top="64%",extra="opacity: 0.9;")}</span>'
def wheel_serious(size=300, rot=0):
    cx=cy=170; R=148; n=len(WHEEL_SEGS); bz=_id("wb"); hub=_id("wh"); ac=_id("wa"); au=_id("wu")
    segs=""; labels=""
    for i,(lab,kind) in enumerate(WHEEL_SEGS):
        a0=math.radians(-90-180/n+i*360/n); a1=math.radians(-90+180/n+i*360/n)
        p0=(cx+R*math.cos(a0),cy+R*math.sin(a0)); p1=(cx+R*math.cos(a1),cy+R*math.sin(a1))
        fill={"case":f"url(#{ac})","gold":f"url(#{au})"}.get(kind,"#141417" if i%2==0 else "#1B1B1F")
        segs+=f'<path d="M{cx} {cy} L{p0[0]:.1f} {p0[1]:.1f} A{R} {R} 0 0 1 {p1[0]:.1f} {p1[1]:.1f} Z" fill="{fill}"></path><path d="M{cx} {cy} L{p0[0]:.1f} {p0[1]:.1f}" stroke="rgba(255,255,255,0.10)" stroke-width="1"></path>'
        col={"case":"#FF9A5C","gold":"#FFD66B"}.get(kind,"#FFFFFF")
        sub={"coin":"COINS","gold":"COINS","case":"КЕЙС","frame":"РАМКА","boost":"БУСТ"}[kind]
        main=lab if kind in ("coin","gold","boost") else ""
        if kind=="case": main="CASE"
        if kind=="frame": main="FRAME"
        fs=22 if len(main)<=3 else 15
        labels+=f'<g transform="rotate({i*360/n} {cx} {cy})"><text x="{cx}" y="{cy-100}" text-anchor="middle" font-family="Saira Condensed, Chakra Petch, sans-serif" font-weight="700" font-size="{fs}" fill="{col}" letter-spacing="1">{main}</text><text x="{cx}" y="{cy-84}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="rgba(255,255,255,0.45)" letter-spacing="1.5">{sub}</text><rect x="{cx-9}" y="{cy-128}" width="18" height="2" rx="1" fill="{col}" opacity="0.7"></rect></g>'
    ticks="".join(f'<line x1="{cx+(R+6)*math.cos(math.radians(k*6)):.1f}" y1="{cy+(R+6)*math.sin(math.radians(k*6)):.1f}" x2="{cx+(R+(12 if k%5==0 else 9))*math.cos(math.radians(k*6)):.1f}" y2="{cy+(R+(12 if k%5==0 else 9))*math.sin(math.radians(k*6)):.1f}" stroke="rgba(255,255,255,{0.35 if k%5==0 else 0.14})" stroke-width="1"></line>' for k in range(60))
    svg=f'''<svg width="{size}" height="{size}" viewBox="0 0 340 340" aria-hidden="true" style="position: absolute; inset: 0; overflow: visible; filter: drop-shadow(0 16px 30px rgba(0,0,0,0.7))">
<defs><linearGradient id="{bz}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A4B52"></stop><stop offset="0.5" stop-color="#1C1D21"></stop><stop offset="1" stop-color="#36373D"></stop></linearGradient>
<radialGradient id="{hub}" cx="0.5" cy="0.35" r="0.7"><stop offset="0" stop-color="#34353B"></stop><stop offset="1" stop-color="#0C0C0E"></stop></radialGradient>
<linearGradient id="{ac}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A1A08"></stop><stop offset="1" stop-color="#1A0D06"></stop></linearGradient>
<linearGradient id="{au}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A2C08"></stop><stop offset="1" stop-color="#1A1406"></stop></linearGradient></defs>
<circle cx="{cx}" cy="{cy}" r="{R+16}" fill="#0B0B0D"></circle>
<circle cx="{cx}" cy="{cy}" r="{R+15}" fill="none" stroke="url(#{bz})" stroke-width="2"></circle>
{ticks}
<g transform="rotate({rot} {cx} {cy})">{segs}{labels}</g>
<circle cx="{cx}" cy="{cy}" r="{R}" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1"></circle>
<circle cx="{cx}" cy="{cy}" r="{R-56}" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="1"></circle>
<circle cx="{cx}" cy="{cy}" r="38" fill="url(#{hub})"></circle>
<circle cx="{cx}" cy="{cy}" r="38" fill="none" stroke="rgba(255,122,51,0.7)" stroke-width="1.2"></circle>
<circle cx="{cx}" cy="{cy}" r="43" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1"></circle>
<path d="M{cx-9} {cy-R-24} H{cx+9} L{cx} {cy-R+6} Z" fill="#FF5500" style="filter: drop-shadow(0 0 6px rgba(255,85,0,0.8))"></path>
<path d="M{cx-9} {cy-R-24} H{cx+9}" stroke="#FFB27A" stroke-width="1.5"></path></svg>'''
    return f'<span role="img" aria-label="Колесо призов" style="position: relative; display: inline-block; width: {size}px; height: {size}px; flex-shrink: 0">{svg}{_logo(round(size*0.15))}</span>'
def bomb(size=120, timer="0:07", wires_len=0):
    W=200; H=124+wires_len; o=_id("bo"); t=_id("bt"); d=_id("bd")
    xs=[58,86,114,142]; WC=["#C9363A","#2F6FD0","#D8A630","#2E9E5A"]
    wires=""
    for c,x in zip(WC,xs):
        if wires_len:
            wires+=f'<path d="M{x} 104 C{x} {120+wires_len*0.35} {x+(10 if x<100 else -10)} {104+wires_len*0.65} {x} {100+wires_len}" fill="none" stroke="{c}" stroke-width="3.2" stroke-linecap="round"></path><circle cx="{x}" cy="{100+wires_len}" r="4" fill="#1A1A1E" stroke="{c}" stroke-width="1.5"></circle>'
        else:
            wires+=f'<path d="M{x} 104 q{5 if x<100 else -5} 10 0 18" fill="none" stroke="{c}" stroke-width="2.6" stroke-linecap="round"></path>'
    svg=f'''<svg width="{size}" height="{size*H/W:.0f}" viewBox="0 0 {W} {H}" aria-hidden="true" style="display: block; overflow: visible; filter: drop-shadow(0 12px 20px rgba(0,0,0,0.7))">
<defs><linearGradient id="{o}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#55574A"></stop><stop offset="1" stop-color="#2C2D26"></stop></linearGradient>
<linearGradient id="{t}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A2A2C"></stop><stop offset="1" stop-color="#151517"></stop></linearGradient>
<linearGradient id="{d}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26272B"></stop><stop offset="1" stop-color="#0E0E10"></stop></linearGradient></defs>
{wires}
<rect x="16" y="24" width="168" height="80" rx="7" fill="url(#{o})"></rect>
<path d="M58 24 V104 M142 24 V104" stroke="rgba(0,0,0,0.35)" stroke-width="1.5"></path>
<path d="M22 25 H178" stroke="rgba(255,255,255,0.18)" stroke-width="1"></path>
<rect x="16" y="44" width="168" height="10" fill="url(#{t})"></rect><rect x="16" y="76" width="168" height="10" fill="url(#{t})"></rect>
<rect x="66" y="14" width="68" height="76" rx="6" fill="url(#{d})"></rect>
<path d="M70 14.6 H130" stroke="rgba(255,255,255,0.15)" stroke-width="1"></path>
<rect x="73" y="21" width="54" height="22" rx="3" fill="#0A0202"></rect>
<text x="100" y="37.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="700" font-size="15" fill="#FF3B30" style="filter: drop-shadow(0 0 3px rgba(255,40,40,0.9))">{timer}</text>
<g>{"".join(f'<rect x="{76+c*17}" y="{50+r*11}" width="14" height="8" rx="1.5" fill="#202126"></rect><path d="M{77+c*17} {50.6+r*11} H{89+c*17}" stroke="rgba(255,255,255,0.10)" stroke-width="0.8"></path>' for r in range(3) for c in range(3))}</g>
<circle cx="176" cy="18" r="3.2" fill="#FF3B30" style="filter: drop-shadow(0 0 5px #FF3B30)"></circle></svg>'''
    return svg
# ---------- patterned 3/4 case (like the reference) ----------
CASE_COLORS={
 "crimson":dict(base="#6E0E1C",hi="#B0283C",pat="#D8475A",name="CRIMSON"),
 "emerald":dict(base="#0C3E24",hi="#1E7A48",pat="#3FB878",name="EMERALD"),
 "cobalt": dict(base="#0C2260",hi="#2A4FB0",pat="#5A86F0",name="COBALT"),
 "violet": dict(base="#2E0C48",hi="#6A2A9A",pat="#A060E0",name="VIOLET"),
 "onyx":   dict(base="#141418",hi="#34343C",pat="#8A8C96",name="ONYX"),
 "ember":  dict(base="#5A1E04",hi="#B04A0E",pat="#FF8A3A",name="EMBER"),
 "gold":   dict(base="#4A3204",hi="#9A6E12",pat="#F2C24A",name="GOLD"),
}
def case3d(size=160, color="crimson", glow=True):
    c=CASE_COLORS[color]; p=_id("cp"); f=_id("cf"); sd=_id("cs"); tp=_id("ct"); mt=_id("cm"); sh=_id("ch")
    pat=f'''<pattern id="{p}" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">
<path d="M9 5 A6 6 0 1 0 9 15" fill="none" stroke="{c['pat']}" stroke-width="1.6" stroke-linecap="round" opacity="0.55"></path>
<path d="M4 10.5 Q10 7 15 9" fill="none" stroke="{c['pat']}" stroke-width="0.9" opacity="0.45"></path>
<path d="M19 18 l3 5 h-6 z" fill="none" stroke="{c['pat']}" stroke-width="0.9" opacity="0.4"></path>
<circle cx="21" cy="6" r="1.1" fill="{c['pat']}" opacity="0.45"></circle>
<path d="M3 21 h5" stroke="{c['pat']}" stroke-width="1" opacity="0.35"></path></pattern>'''
    svg=f'''<svg width="{size}" height="{size*0.8:.0f}" viewBox="0 0 200 160" aria-hidden="true" style="position: absolute; inset: 0; overflow: visible; filter: drop-shadow(0 {size//18}px {size//10}px rgba(0,0,0,0.75))">
<defs>{pat}
<linearGradient id="{f}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{c['hi']}"></stop><stop offset="1" stop-color="{c['base']}"></stop></linearGradient>
<linearGradient id="{sd}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="rgba(0,0,0,0.45)"></stop><stop offset="1" stop-color="rgba(0,0,0,0.7)"></stop></linearGradient>
<linearGradient id="{tp}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="rgba(255,255,255,0.22)"></stop><stop offset="1" stop-color="rgba(255,255,255,0.04)"></stop></linearGradient>
<linearGradient id="{mt}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2F3F6"></stop><stop offset="0.5" stop-color="#9A9CA6"></stop><stop offset="1" stop-color="#55575F"></stop></linearGradient>
<linearGradient id="{sh}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="rgba(255,255,255,0.20)"></stop><stop offset="0.45" stop-color="rgba(255,255,255,0)"></stop></linearGradient></defs>
{f'<ellipse cx="104" cy="140" rx="86" ry="10" fill="{c["pat"]}" opacity="0.22"></ellipse>' if glow else ''}
<path d="M30 60 L58 42 H178 L150 60 Z" fill="url(#{f})"></path><path d="M30 60 L58 42 H178 L150 60 Z" fill="url(#{p})"></path><path d="M30 60 L58 42 H178 L150 60 Z" fill="url(#{tp})"></path>
<path d="M150 60 L178 42 V112 L150 132 Z" fill="url(#{f})"></path><path d="M150 60 L178 42 V112 L150 132 Z" fill="url(#{p})"></path><path d="M150 60 L178 42 V112 L150 132 Z" fill="url(#{sd})"></path>
<rect x="30" y="60" width="120" height="72" fill="url(#{f})"></rect><rect x="30" y="60" width="120" height="72" fill="url(#{p})"></rect><rect x="30" y="60" width="120" height="72" fill="url(#{sh})"></rect>
<path d="M30 80 H150 L178 62" fill="none" stroke="rgba(0,0,0,0.55)" stroke-width="2"></path><path d="M30 81.5 H150" stroke="rgba(255,255,255,0.12)" stroke-width="0.8"></path>
<path d="M30 60 H150 L178 42" fill="none" stroke="url(#{mt})" stroke-width="1.6"></path><path d="M150 60 V132" stroke="url(#{mt})" stroke-width="1.6"></path>
<path d="M30 132 H150 L178 112" fill="none" stroke="#2A2B30" stroke-width="2"></path>
<path d="M30 70 V60 H42" fill="none" stroke="url(#{mt})" stroke-width="4" stroke-linejoin="round"></path><path d="M138 60 H150 V70" fill="none" stroke="url(#{mt})" stroke-width="4" stroke-linejoin="round"></path>
<path d="M30 122 V132 H42" fill="none" stroke="url(#{mt})" stroke-width="4" stroke-linejoin="round"></path><path d="M138 132 H150 V122" fill="none" stroke="url(#{mt})" stroke-width="4" stroke-linejoin="round"></path>
<path d="M172 50 V42 H178" fill="none" stroke="url(#{mt})" stroke-width="3"></path>
<rect x="50" y="74" width="12" height="14" rx="2" fill="url(#{mt})"></rect><rect x="53" y="83" width="6" height="2" fill="#2A2B30"></rect>
<rect x="118" y="74" width="12" height="14" rx="2" fill="url(#{mt})"></rect><rect x="121" y="83" width="6" height="2" fill="#2A2B30"></rect>
<path d="M90 52 V44 Q90 34 100 34 H118 Q128 34 128 44 V52" fill="none" stroke="#1A1B1F" stroke-width="6" stroke-linecap="round"></path>
<path d="M90 52 V44 Q90 34 100 34 H118 Q128 34 128 44 V52" fill="none" stroke="url(#{mt})" stroke-width="3.5" stroke-linecap="round"></path></svg>'''
    L=size*0.26
    return f'<span role="img" aria-label="Кейс {c["name"]}" style="position: relative; display: inline-block; width: {size}px; height: {size*0.8:.0f}px; flex-shrink: 0">{svg}{_logo(round(L),left=f"{90/200*100:.0f}%",top=f"{106/160*100:.0f}%")}</span>'
