# The prize wheel (25.12, the owner's reference picture): six sectors, glowing ring, hub with the logo.
# Exec'd by prizes_ui2.py before the «РУЛЕТКА» pane; the server's catalog takes WH_PRIZES / WH_W from here too.
# The prizes stay upright: each one turns back by the wheel's own angle with the same transition.
# Colours: orange accents only (hue 14-30, set through style), so they follow the player's theme.
import json as _wj, math as _wm
WH_PRIZES = [["coin", 500, "rare"], ["case", 0, "epic"], ["skin", 3, "epic"], ["coin", 1000, "epic"], ["coin", 200, "common"], ["frame", -1, "rare"]]
WH_W = [18, 2, 0.1, 5, 70.4, 4.5]   # percent; the skin's 0.1 % was set by the owner
WH_NAMES = ["500 монет", "Кейс Crimson", "AKR «Necromancer»", "1000 монет", "200 монет", "Редкая рамка"]
assert abs(sum(WH_W) - 100) < 1e-9
_WNF = {v: '/_blob/' + k for k, v in _wj.load(open('/home/claude/clutch/design/assets/blobs.json')).items()}
_WCASE = 'M2.0 43.4 L3.4 40.2 L8.0 38.6 L11.0 38.2 L47.4 19.6 L53.0 19.8 L65.8 21.4 L66.6 10.0 L69.0 5.0 L74.0 2.2 L80.0 2.0 L117.0 5.8 L122.0 8.6 L125.0 14.0 L125.4 28.0 L178.0 33.4 L190.0 33.8 L194.2 36.2 L195.6 40.0 L195.2 52.0 L195.2 61.0 L195.0 131.0 L193.0 133.4 L156.2 158.6 L155.6 160.6 L152.0 163.8 L148.0 164.6 L133.4 161.8 L132.2 160.0 L132.2 158.2 L20.2 142.2 L20.2 143.8 L8.0 141.4 L4.2 139.8 L2.4 136.6 L2.4 123.0 L4.6 122.0 L4.2 68.0 L3.0 66.2 L3.4 57.0 L2.2 56.2 Z M75.8 21.4 L75.8 14.6 L77.4 11.4 L81.0 10.4 L112.0 14.4 L115.4 17.0 L116.4 21.0 L116.4 26.6 Z'

def _wp(r, deg):
    a = _wm.radians(deg - 90); return f'{500 + r * _wm.cos(a):.1f} {500 + r * _wm.sin(a):.1f}'

def wheel6(S=330):
    u = S / 1000
    tint = {1, 2, 5}
    seg = ''.join(f'<path d="M500 500 L{_wp(410, i*60-30)} A410 410 0 0 1 {_wp(410, i*60+30)} Z" style="fill: {"url(#wh6t)" if i in tint else "url(#wh6d)"}"></path>' for i in range(6))
    sep = ''.join(f'<path d="M{_wp(100, i*60+30)} L{_wp(410, i*60+30)}" style="stroke: #050506; stroke-width: 15"></path><path d="M{_wp(100, i*60+30)} L{_wp(408, i*60+30)}" style="stroke: #FF5500; stroke-width: 4.5"></path>' for i in range(6))
    DEF = '''<defs><radialGradient id="wh6d" gradientUnits="userSpaceOnUse" cx="500" cy="500" r="410"><stop offset="0" style="stop-color: #1B1B1F"></stop><stop offset="1" style="stop-color: #0C0C0E"></stop></radialGradient>
<radialGradient id="wh6t" gradientUnits="userSpaceOnUse" cx="500" cy="500" r="410"><stop offset="0.2" style="stop-color: #FF5500; stop-opacity: 0.42"></stop><stop offset="0.5" style="stop-color: #FF5500; stop-opacity: 0.2"></stop><stop offset="1" style="stop-color: #FF5500; stop-opacity: 0.13"></stop></radialGradient></defs>'''
    TR = f'transition: transform {H("wDur")}s cubic-bezier(.12,.7,.1,1)'
    turn = f'<svg width="{S}" height="{S}" viewBox="0 0 1000 1000" aria-hidden="true" style="position: absolute; inset: 0; display: block">{DEF}<circle cx="500" cy="500" r="410" style="fill: #0B0B0D"></circle>{seg}{sep}</svg>'
    def item(k, w, h, inner, r=276):
        a = _wm.radians(k * 60 - 90); x = (500 + r * _wm.cos(a)) * u; y = (500 + r * _wm.sin(a)) * u
        return f'<div style="position: absolute; left: {x - w/2:.1f}px; top: {y - h/2:.1f}px; width: {w}px; height: {h}px; transform: rotate({H("wRotN")}deg); {TR}">{inner}</div>'
    def coins(n):
        return f'<div style="display: flex; flex-direction: column; align-items: center; gap: 3px"><img src="{_WNF["w_coins.webp"]}" alt="" style="width: 62px; height: 48.6px; display: block"><span style="{SA}; font-size: 22px; line-height: 1; letter-spacing: 0.5px; color: #FFFFFF; text-shadow: 0 2px 4px rgba(0,0,0,0.8)">{n}</span></div>'
    case = f'<svg width="78" height="65.8" viewBox="0 0 198 167" aria-hidden="true" style="position: absolute; left: 0; top: 0; overflow: visible"><path d="{_WCASE}" style="fill: #FF5500; fill-rule: evenodd"></path></svg><img src="{_WNF["w_case.webp"]}" alt="" style="position: absolute; left: 0; top: 0; width: 78px; height: 65.8px">'
    glow = 'position: absolute; border-radius: 50%; background: radial-gradient(circle, rgba(255,85,0,0.5), rgba(255,85,0,0) 68%)'
    skin = f'<div style="{glow}; left: 6px; top: -16px; width: 84px; height: 80px"></div><img src="{_img("akr.webp")}" alt="" style="position: absolute; left: 0; top: 0; width: 96px; height: 48px; transform: rotate(-24deg)">'
    frame = f'<div style="{glow}; left: 0; top: 0; width: 68px; height: 68px; opacity: 0.6"></div><img src="{CAT_FRAMES[1][0]}" alt="" style="position: absolute; inset: 0; width: 68px; height: 68px">'
    items = item(0, 72, 74, coins(500)) + item(1, 78, 66, case) + item(2, 96, 48, skin, 282) + item(3, 72, 74, coins(1000)) + item(4, 72, 74, coins(200)) + item(5, 68, 68, frame, 270)
    dots = ''.join((lambda q: f'<circle cx="{q[0]}" cy="{q[1]}" r="17" style="fill: #FF5500; opacity: 0.35"></circle><circle cx="{q[0]}" cy="{q[1]}" r="8.5" style="fill: #FFC9A6"></circle>')(_wp(433, i*60+30).split()) for i in range(6))
    rim = f'''<div aria-hidden="true" style="position: absolute; left: {40*u:.1f}px; top: {40*u:.1f}px; width: {920*u:.1f}px; height: {920*u:.1f}px; border-radius: 50%; background: #0A0A0B; box-shadow: 0 0 34px rgba(255,85,0,0.55), 0 0 90px rgba(255,85,0,0.28)"></div>
<svg width="{S}" height="{S}" viewBox="0 0 1000 1000" aria-hidden="true" style="position: absolute; inset: 0; display: block"><circle cx="500" cy="500" r="434" style="fill: none; stroke: #FF5500; stroke-width: 46; opacity: 0.2"></circle></svg>'''
    ring = f'''<svg width="{S}" height="{S}" viewBox="0 0 1000 1000" aria-hidden="true" style="position: absolute; inset: 0; display: block; overflow: visible"><defs><linearGradient id="wh6r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color: #FF7A33"></stop><stop offset="0.28" style="stop-color: #FFA266"></stop><stop offset="0.55" style="stop-color: #FF5500"></stop><stop offset="1" style="stop-color: #E04A00"></stop></linearGradient><linearGradient id="wh6p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color: #B83D00"></stop><stop offset="1" style="stop-color: #FF6A1A"></stop></linearGradient></defs>
<circle cx="500" cy="500" r="457" style="fill: none; stroke: url(#wh6r); stroke-width: 10"></circle><circle cx="500" cy="500" r="412" style="fill: none; stroke: #050506; stroke-width: 9"></circle>{dots}
<circle cx="500" cy="500" r="107" style="fill: #050506"></circle><circle cx="500" cy="500" r="97" style="fill: #0B0B0D; stroke: #FF5500; stroke-width: 7"></circle></svg>'''
    ptr = f'<svg width="{150*u:.1f}" height="{150*u:.1f}" viewBox="0 0 150 150" aria-hidden="true" style="position: absolute; left: {425*u:.1f}px; top: {-14*u:.1f}px; overflow: visible; filter: drop-shadow(0 0 9px rgba(255,85,0,0.85))"><path d="M22 20 H128 L75 126 Z" style="fill: url(#wh6p); stroke: #FFA266; stroke-width: 9; stroke-linejoin: round"></path></svg>'
    return f'''<span role="img" aria-label="Рулетка: 500, 1000 и 200 монет, кейс, скин, рамка" style="position: relative; display: block; width: {S}px; height: {S}px; flex-shrink: 0">{rim}
<div style="position: absolute; inset: 0; transform: rotate({H("wRot")}deg); {TR}; will-change: transform">{turn}{items}</div>{ring}{_logo(round(S*0.15))}{ptr}</span>'''

def _wbg():
    """Large faint «C» and blades behind the wheel, as in the reference."""
    def c(x, y, r, w, o): return f'<path d="M{x+r*0.74:.0f} {y-r*0.62:.0f} A{r} {r} 0 1 0 {x+r*0.74:.0f} {y+r*0.62:.0f}" transform="translate({x} {y}) skewX(-14) translate({-x} {-y})" style="fill: none; stroke: #FF5500; stroke-width: {w}; opacity: {o}"></path>'
    def b(d, o): return f'<path d="{d}" style="fill: #FF5500; opacity: {o}"></path>'
    return f'''<svg width="390" height="470" viewBox="0 0 390 470" aria-hidden="true" style="position: absolute; left: 50%; margin-left: -195px; top: 0; pointer-events: none; -webkit-mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent); mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)">
{c(30, 250, 21, 9, 0.12)}{c(48, 76, 17, 8, 0.10)}{c(352, 42, 21, 9, 0.12)}{c(374, 232, 17, 8, 0.10)}{c(346, 366, 20, 9, 0.11)}{c(44, 404, 20, 9, 0.09)}
{b("M-4 70 L64 26 L18 66 L-4 84 Z", 0.10)}{b("M394 60 L344 98 L394 82 Z", 0.09)}{b("M394 256 L296 350 L394 292 Z", 0.09)}{b("M-4 366 L104 296 L26 372 L-4 384 Z", 0.09)}{b("M394 404 L300 456 L394 426 Z", 0.07)}</svg>'''

SPIN = f'''<button type="button" onClick="{H("spin")}" style="align-self: center; width: 318px; height: 60px; border-radius: 17px; border: 1.5px solid {H("spBd")}; background: {H("spBg")}; box-shadow: {H("spSh")}; color: {H("spFg")}; {RU}; font-size: 23px; line-height: 1; letter-spacing: 2px; padding: 0">{H("spLbl")}</button>'''
TRIES = f'<div style="text-align: center; font-size: 15px; line-height: 1.35; color: rgba(255,255,255,0.6); min-height: 20px; font-variant-numeric: tabular-nums">{H("spTry")}</div>'
def _wpc(w): return f'{w:g}'.replace('.', ',') + '%'
WCH = '<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 6px">' + ''.join(f'<div style="display: flex; justify-content: space-between; gap: 8px; padding: 9px 11px; border-radius: 11px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); font-size: 12.5px; color: rgba(255,255,255,0.75); white-space: nowrap"><span style="overflow: hidden; text-overflow: ellipsis">{a}</span><span style="{FM}; color: rgba(255,255,255,0.5)">{_wpc(b)}</span></div>' for a, b in sorted(zip(WH_NAMES, WH_W), key=lambda t: -t[1])) + '</div>'
PANE1 = f'''<div style="position: relative; width: 358px; flex-shrink: 0; display: flex; flex-direction: column; gap: 13px">{_wbg()}
<div style="position: relative; display: flex; justify-content: center; padding: 8px 0 4px"><div style="opacity: {H("wDim")}; transition: opacity 0.4s ease">{wheel6(320)}</div></div>{SPIN}{TRIES}{sec("ШАНСЫ")}{WCH}
<div style="font-size: 12px; line-height: 1.45; color: rgba(255,255,255,0.45)">Одна бесплатная прокрутка каждые 24 часа.</div></div>'''
