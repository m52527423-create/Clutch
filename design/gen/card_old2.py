import math
LOGO="/_blob/dadc7e09f421ca78c354b6ee3d7a2775"
F="font-family: 'Chakra Petch', sans-serif"
BANNER_BG="background: radial-gradient(circle at 85% 15%, rgba(255,85,0,0.55), rgba(255,85,0,0) 55%), linear-gradient(135deg, #2A1206, #0F0F11 70%)"
DEFAULT_AVA=f'''<div style="width: 100%; height: 100%; background: #0B0B0C; position: relative; display: flex; align-items: center; justify-content: center"><img src="{LOGO}" alt="" style="position: absolute; width: 74px; height: 74px; mix-blend-mode: screen; opacity: 0.45"><span style="position: relative; {F}; font-size: 50px; font-weight: 700; line-height: 1; color: #8E8E95; text-shadow: 0 2px 10px #0B0B0C">?</span></div>'''
def _arc(cx,cy,r,a0,a1):
    p=lambda a:(cx+r*math.cos(math.radians(a)),cy+r*math.sin(math.radians(a)))
    x0,y0=p(a0);x1,y1=p(a1)
    return f"M{x0:.2f} {y0:.2f} A{r} {r} 0 0 1 {x1:.2f} {y1:.2f}"
def gauge(filled,color,center,label,aria,glow=True):
    segs=[]
    for i in range(10):
        a0=135+i*27; a1=a0+22
        c=color if i<filled else "rgba(255,255,255,0.12)"
        segs.append(f'<path d="{_arc(32,32,26,a0,a1)}" fill="none" stroke="{c}" stroke-width="6"></path>')
    flt=f"filter: drop-shadow(0 0 6px {color}55);" if glow and filled else ""
    return f'''<div role="img" aria-label="{aria}" style="display: flex; flex-direction: column; align-items: center; gap: 0; flex-shrink: 0; width: 80px">
<div style="position: relative; width: 64px; height: 64px"><svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true" style="{flt}">{''.join(segs)}</svg><div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center">{center}</div></div>
<span style="font-size: 10px; font-weight: 800; letter-spacing: 0.2px; color: #A8A8AE; margin-top: -8px">{label}</span></div>'''
COLORS={1:"#E6E6EA",2:"#2BD46A",3:"#2BD46A",4:"#FFC53D",5:"#FFC53D",6:"#FFC53D",7:"#FFC53D",8:"#FF7A33",9:"#FF7A33",10:"#FF3B30"}
def level(n):
    c=COLORS[n]
    return gauge(n,c,f'<span style="{F}; font-size: 22px; font-weight: 700; color: {c}">{n}</span>',"LVL",f"Уровень {n}")
def calib(played=0):
    center=f'<div style="display: flex; flex-direction: column; align-items: center; line-height: 1"><svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6" fill="none" stroke="#FF7A33" stroke-width="2.4"></circle><path d="M12 2v5M12 17v5M2 12h5M17 12h5" stroke="#FF7A33" stroke-width="2.4" stroke-linecap="round"></path></svg><span style="{F}; font-size: 12px; font-weight: 700; color: #FFFFFF; margin-top: 2px">{played}/10</span></div>'
    return gauge(played,"#FF7A33",center,"КАЛИБРОВКА",f"Калибровка: сыграно {played} из 10")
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
