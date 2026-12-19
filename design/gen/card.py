import math
LOGO="/_blob/dadc7e09f421ca78c354b6ee3d7a2775"
F="font-family: 'Chakra Petch', sans-serif"
BANNER_BG="background: radial-gradient(circle at 85% 15%, rgba(255,85,0,0.55), rgba(255,85,0,0) 55%), linear-gradient(135deg, #2A1206, #0F0F11 70%)"
DEFAULT_AVA=f'''<div style="width: 100%; height: 100%; background: #0B0B0C; position: relative; display: flex; align-items: center; justify-content: center"><img src="{LOGO}" alt="" style="position: absolute; width: 74px; height: 74px; mix-blend-mode: screen; opacity: 0.45"><span style="position: relative; {F}; font-size: 50px; font-weight: 700; line-height: 1; color: #8E8E95; text-shadow: 0 2px 10px #0B0B0C">?</span></div>'''
import itertools
_uid=itertools.count(1)
def _hex(r,c=32):
    pts=[]
    for k in range(6):
        a=math.radians(-90+60*k); pts.append(f"{c+r*math.cos(a):.2f},{c+r*math.sin(a):.2f}")
    return " ".join(pts)
SHADES={"silver":("#F4F4F7","#A6A6AE","#3C3C42"),1:("#FFFFFF","#C9C9D0","#55555C"),2:("#B8FFD0","#2BD46A","#0F5A2B"),3:("#B8FFD0","#2BD46A","#0F5A2B"),4:("#FFF0B8","#FFC53D","#7A5300"),5:("#FFF0B8","#FFC53D","#7A5300"),6:("#FFF0B8","#FFC53D","#7A5300"),7:("#FFF0B8","#FFC53D","#7A5300"),8:("#FFD2B8","#FF7A33","#7A2A00"),9:("#FFD2B8","#FF7A33","#7A2A00"),10:("#FFC2BE","#FF3B30","#7A0F0A")}
COLORS={k:v[1] for k,v in SHADES.items() if k!="silver"}
def hexbadge(shade,center,label,aria,glow,chip="",size=64):
    i=next(_uid); lt,md,dk=SHADES[shade]
    lab=f'<span style="font-size: 10px; font-weight: 800; letter-spacing: 0.2px; color: #A8A8AE; margin-top: 4px">{label}</span>' if label else ''
    svg=f'''<svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true" style="filter: drop-shadow(0 0 8px {glow})"><defs><linearGradient id="hb{i}o" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E2E34"></stop><stop offset="1" stop-color="#09090A"></stop></linearGradient><linearGradient id="hb{i}b" x1="0.15" y1="0" x2="0.85" y2="1"><stop offset="0" stop-color="{lt}"></stop><stop offset="0.45" stop-color="{md}"></stop><stop offset="1" stop-color="{dk}"></stop></linearGradient><radialGradient id="hb{i}f" cx="0.5" cy="0.4" r="0.6"><stop offset="0" stop-color="#24242A"></stop><stop offset="1" stop-color="#0A0A0C"></stop></radialGradient></defs><polygon points="{_hex(31)}" fill="url(#hb{i}o)"></polygon><polygon points="{_hex(27)}" fill="url(#hb{i}b)"></polygon><polygon points="{_hex(23)}" fill="#0A0A0C"></polygon><polygon points="{_hex(21)}" fill="url(#hb{i}f)" stroke="rgba(255,255,255,0.10)" stroke-width="0.8"></polygon></svg>'''
    return f'''<div role="img" aria-label="{aria}" style="display: flex; flex-direction: column; align-items: center; gap: 2px; flex-shrink: 0; width: 80px">
<div style="position: relative; width: 64px; height: 64px">{svg}<div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center">{center}</div>{chip}</div>
{lab}</div>'''
def level(n):
    c=COLORS[n]
    return hexbadge(n,f'<span style="{F}; font-size: 22px; font-weight: 700; color: {c}; text-shadow: 0 0 10px {c}88">{n}</span>',"",f"Уровень {n}",c+"66")
LOCK='<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10.5V8a5 5 0 0 1 10 0v2.5" fill="none" stroke="#B4B4BC" stroke-width="2.6" stroke-linecap="round"></path><rect x="4.5" y="10.5" width="15" height="11" rx="2.2" fill="#B4B4BC"></rect><circle cx="12" cy="15.2" r="1.7" fill="#0A0A0C"></circle><path d="M12 16v2.4" stroke="#0A0A0C" stroke-width="1.8" stroke-linecap="round"></path></svg>'
def calib(played=0):
    chip=f'<span style="position: absolute; left: 50%; bottom: -5px; transform: translateX(-50%); padding: 1px 6px; border-radius: 6px; background: #141416; border: 1px solid rgba(255,85,0,0.55); {F}; font-size: 10px; font-weight: 700; color: #FF7A33; white-space: nowrap">{played}/10</span>'
    return hexbadge("silver",LOCK,"КАЛИБРОВКА",f"Калибровка: сыграно {played} из 10","rgba(255,140,60,0.25)",chip)
CHECK='<svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#0B0B0C" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"></path></svg>'
def verified(color):
    return f'<span role="img" aria-label="Подтверждённая роль" style="width: 20px; height: 20px; border-radius: 50%; background: {color}; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 0 10px {color}66">{CHECK}</span>'
def role(name,color,icon=True):
    ic=f'<span style="width: 20px; height: 20px; border-radius: 6px; background: {color}; display: flex; align-items: center; justify-content: center">{CHECK}</span>' if icon else ""
    return f'<span style="display: inline-flex; align-items: center; gap: 8px; height: 32px; padding: 0 12px 0 10px; border-radius: 10px; background: #1C1C20; border: 1px solid rgba(255,255,255,0.08); border-left: 3px solid {color}; {F}; font-size: 12px; font-weight: 700; letter-spacing: 2px; color: #FFFFFF">{ic}{name}</span>'
def card(nick, gid, ava, badge, device="MOBILE", checks="", roles="", edit_btn="", copy_btn="", copied=""):
    roles_row=f'<div style="display: flex; flex-wrap: wrap; gap: 8px; padding: 0 16px 16px">{roles}</div>' if roles else ""
    return f'''<div style="border-radius: 24px; overflow: hidden; background: #141416; border: 1px solid rgba(255,255,255,0.10); box-shadow: 0 10px 40px rgba(0,0,0,0.45)">
<div style="height: 110px; position: relative; overflow: hidden; {BANNER_BG}">
<img src="{LOGO}" alt="" style="position: absolute; right: -24px; top: -30px; width: 170px; height: 170px; mix-blend-mode: screen; opacity: 0.13">
<div style="position: absolute; left: 0; right: 0; bottom: 0; height: 44px; background: linear-gradient(180deg, rgba(20,20,22,0), #141416)"></div>
{edit_btn}
</div>
<div style="position: relative; display: flex; align-items: flex-end; gap: 12px; padding: 0 12px 16px 16px; margin-top: -48px">
<div style="position: relative; width: 88px; height: 88px; flex-shrink: 0">
<div style="width: 88px; height: 88px; box-sizing: border-box; border-radius: 20px; border: 3px solid #FF5500; overflow: hidden; box-shadow: 0 0 0 4px #141416">{ava}</div>
<div style="position: absolute; right: -5px; bottom: -5px; width: 18px; height: 18px; border-radius: 50%; background: #2BD46A; border: 3px solid #141416"></div>
</div>
<div style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; padding-bottom: 2px">
<div style="display: flex; align-items: center; gap: 6px; min-width: 0"><span style="{F}; font-size: 22px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{nick}</span>{checks}</div>
<div style="display: flex; align-items: center; gap: 2px; font-size: 12px; color: #8E8E95; white-space: nowrap; letter-spacing: 0.5px; overflow: hidden">ID {gid} · {device}{copy_btn}</div>
{copied}
</div>
{badge}
</div>
{roles_row}
</div>'''
