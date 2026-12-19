exec(open('/home/claude/gen/variants.py').read())
O="#FF7A33"
def br(inner,pad="16px",col="rgba(255,122,51,0.9)",bg="rgba(255,122,51,0.03)"):
    k=f"position: absolute; width: 12px; height: 12px; border-color: {col}; border-style: solid"
    return f'''<div style="position: relative; padding: {pad}; background: {bg}; border: 1px solid rgba(255,122,51,0.16); box-sizing: border-box">
<span aria-hidden="true" style="{k}; left: -1px; top: -1px; border-width: 2px 0 0 2px"></span><span aria-hidden="true" style="{k}; right: -1px; top: -1px; border-width: 2px 2px 0 0"></span><span aria-hidden="true" style="{k}; left: -1px; bottom: -1px; border-width: 0 0 2px 2px"></span><span aria-hidden="true" style="{k}; right: -1px; bottom: -1px; border-width: 0 2px 2px 0"></span>
{inner}</div>'''
TAG=lambda t,r="": f'<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px"><span style="{FM}; font-size: 11px; font-weight: 700; letter-spacing: 1.5px; color: {O}">// {t}</span><span style="{FM}; font-size: 10px; color: #5C5C66">{r}</span></div>'
def row(k,v,c="#FFFFFF"):
    return f'<div style="display: flex; align-items: baseline; gap: 8px; padding: 7px 0"><span style="{FC}; font-size: 13px; font-weight: 600; letter-spacing: 1.5px; color: #9A9AA2">{k}</span><span aria-hidden="true" style="flex-grow: 1; border-bottom: 1px dotted rgba(255,255,255,0.18); transform: translateY(-3px)"></span><span style="{FM}; font-size: 16px; font-weight: 700; color: {c}">{v}</span></div>'
AVA=f'<div style="position: relative; width: 92px; height: 92px; flex-shrink: 0; border: 1px solid rgba(255,122,51,0.5); padding: 4px; box-sizing: border-box"><div style="width: 100%; height: 100%; background: #0B0B0C; position: relative; display: flex; align-items: center; justify-content: center; overflow: hidden"><img src="{LOGO}" alt="" style="position: absolute; width: 70px; height: 70px; mix-blend-mode: screen; opacity: 0.45"><span style="position: relative; {FC}; font-size: 44px; font-weight: 700; color: #8E8E95">?</span><span aria-hidden="true" style="position: absolute; inset: 0; background: repeating-linear-gradient(0deg, rgba(255,255,255,0.04) 0 1px, rgba(0,0,0,0) 1px 3px)"></span></div></div>'
ROLE=lambda t,c: f'<span style="{FM}; font-size: 11px; font-weight: 700; letter-spacing: 1px; color: {c}; border: 1px solid {c}; padding: 4px 8px; background: {c}14">[{t}]</span>'
HERO=br(f'''{TAG("PLAYER","SEASON 01")}
<div style="display: flex; gap: 14px; align-items: center">{AVA}
<div style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 5px">
<span style="{FC}; font-size: 28px; font-weight: 700; line-height: 1; color: #FFFFFF; text-transform: uppercase; letter-spacing: 1px">ke1ze</span>
<span style="display: flex; align-items: center; gap: 6px; {FM}; font-size: 11px; color: #9A9AA2">ID 177003915 · <span style="display: flex; color: #9A9AA2">{PHONE}</span> MOBILE</span>
<span style="{FM}; font-size: 11px; font-weight: 700; color: #2BD46A">● STATUS: ONLINE</span>
</div>{LVL}</div>
<div style="display: flex; gap: 8px; margin-top: 14px">{ROLE("PRO",O)}{ROLE("QUALIFICATION","#FFC53D")}</div>''')
ticks="".join(f'<span style="position: absolute; left: {i*10}%; bottom: 0; width: 1px; height: {10 if i%5==0 else 5}px; background: rgba(255,255,255,{0.4 if i%5==0 else 0.18})"></span>' for i in range(11))
ELO=br(f'''{TAG("ELO RATING","LVL 07 → 08")}
<div style="display: flex; align-items: flex-end; justify-content: space-between"><span style="{FM}; font-size: 48px; font-weight: 700; line-height: 0.9; color: #FFFFFF">1650</span><span style="{FM}; font-size: 14px; font-weight: 700; color: #2BD46A">+25 ▲</span></div>
<div style="position: relative; height: 22px; margin-top: 14px">{ticks}<div style="position: absolute; left: 0; right: 0; top: 0; height: 6px; background: rgba(255,255,255,0.07)"></div><div style="position: absolute; left: 0; top: 0; height: 6px; width: 80%; background: {O}; box-shadow: 0 0 10px {O}"></div><span style="position: absolute; left: 80%; top: -4px; width: 2px; height: 14px; margin-left: -1px; background: #FFFFFF"></span></div>
<div style="display: flex; justify-content: space-between; {FM}; font-size: 10px; color: #5C5C66; margin-top: 4px"><span>1451</span><span>NEXT 1700 · −50</span></div>''')
STATS=br(TAG("COMBAT STATS","248 MATCHES")+row("K/D","1.24","#2BD46A")+row("ВИНРЕЙТ","56%")+row("СРЕДНИЕ УБИЙСТВА","18.6")+row("ХЕДШОТЫ","42%")+row("СЕРИЯ","W5",O),"16px 16px 10px")
d,a,(lx,ly)=chart_path(318,120)
grid="".join(f'<line x1="0" y1="{y}" x2="318" y2="{y}" stroke="rgba(255,122,51,0.10)" stroke-dasharray="2 4"></line>' for y in (30,60,90))
CH=br(f'''{TAG("ELO HISTORY","30D")}
<svg width="100%" height="120" viewBox="0 0 318 120" preserveAspectRatio="none" role="img" aria-label="ELO за 30 дней: с 1380 до 1650" style="overflow: visible">{grid}<path d="{a}" fill="rgba(255,122,51,0.08)"></path><path d="{d}" fill="none" stroke="{O}" stroke-width="2"></path><line x1="{lx:.1f}" y1="0" x2="{lx:.1f}" y2="120" stroke="rgba(255,255,255,0.25)" stroke-dasharray="3 3"></line><circle cx="{lx:.1f}" cy="{ly:.1f}" r="4" fill="#FFFFFF"></circle></svg>
<div style="display: flex; justify-content: space-between; {FM}; font-size: 10px; color: #5C5C66; margin-top: 6px"><span>19.11</span><span>1650 ◂ 19.12</span></div>''')
def mrow(n,wr,m,kd):
    segs="".join(f'<span style="flex: 1; height: 8px; background: {O if i<round(wr/10) else "rgba(255,255,255,0.08)"}"></span>' for i in range(10))
    return f'''<div style="display: flex; flex-direction: column; gap: 6px; padding: 10px 0; border-top: 1px solid rgba(255,255,255,0.06)"><div style="display: flex; justify-content: space-between; align-items: baseline"><span style="{FC}; font-size: 15px; font-weight: 700; color: #FFFFFF; letter-spacing: 1px; text-transform: uppercase">{n}</span><span style="{FM}; font-size: 11px; color: #9A9AA2">{m} M · K/D {kd} · <span style="color: #FFFFFF; font-weight: 700">{wr}%</span></span></div><div style="display: flex; gap: 2px">{segs}</div></div>'''
MAPSG=br(TAG("MAPS","WINRATE")+"".join(mrow(*m) for m in MAPS),"16px 16px 8px")
def hrow(res,m,side,num,dt,kda,kd,elo,mvp):
    c="#2BD46A" if res=="W" else "#FF3B30"
    mv=f'<span style="color: #FFC53D">★MVP</span>' if mvp else ""
    return f'''<div style="display: grid; grid-template-columns: 26px 1fr auto auto; align-items: center; gap: 10px; padding: 10px 0; border-top: 1px solid rgba(255,255,255,0.06); {FM}; font-size: 12px">
<span style="font-weight: 700; color: {c}; border: 1px solid {c}; text-align: center; padding: 2px 0">{res}</span>
<div style="display: flex; flex-direction: column; gap: 2px; min-width: 0"><span style="{FC}; font-size: 14px; font-weight: 700; color: #FFFFFF; text-transform: uppercase; letter-spacing: 1px">{m} {mv}</span><span style="font-size: 10px; color: #5C5C66">#{num} · {side} · {dt}</span></div>
<span style="color: #D4D4D8">{kda}</span><span style="font-weight: 700; color: {c}; width: 34px; text-align: right">{elo}</span></div>'''
HIS=br(TAG("MATCH LOG","LAST 4")+"".join(hrow(*h) for h in HIST)+f'<a href="#" style="display: block; text-align: center; padding: 12px 0 4px; {FM}; font-size: 12px; font-weight: 700; letter-spacing: 1.5px; color: {O}; text-decoration: none">[ ПОЛНАЯ ИСТОРИЯ ]</a>',"16px 16px 10px")
TOP=f'''<div style="display: flex; align-items: center; justify-content: space-between; padding: 22px 0 6px"><div style="display: flex; align-items: center; gap: 10px"><img src="{LOGO}" alt="Логотип Clutch" style="width: 36px; height: 36px; mix-blend-mode: screen"><div style="display: flex; flex-direction: column; gap: 1px"><span style="{FC}; font-size: 17px; font-weight: 700; letter-spacing: 3px; color: #FFFFFF; line-height: 1">CLUTCH</span><span style="{FM}; font-size: 9px; letter-spacing: 3px; color: {O}">FACEIT · S01</span></div></div>
<span style="{FM}; font-size: 13px; font-weight: 700; color: #FFFFFF; border: 1px solid rgba(255,122,51,0.4); padding: 6px 10px">◆ 5 853</span></div>'''
body=f'''<div style="width: 390px; height: 1820px; position: relative; overflow: hidden; background-color: #070708; background-image: linear-gradient(rgba(255,122,51,0.045) 1px, rgba(0,0,0,0) 1px), linear-gradient(90deg, rgba(255,122,51,0.045) 1px, rgba(0,0,0,0) 1px); background-size: 26px 26px; font-family: system-ui, sans-serif; display: flex; flex-direction: column">
<div aria-hidden="true" style="position: absolute; left: 0; right: 0; top: 0; height: 360px; background: radial-gradient(ellipse 80% 60% at 50% 0%, rgba(255,85,0,0.22), rgba(255,85,0,0) 70%)"></div>
<div style="position: relative; flex-grow: 1; padding: 0 20px 24px; display: flex; flex-direction: column; gap: 14px">
{TOP}
{HERO}
{ELO}
{STATS}
{CH}
{MAPSG}
{HIS}
</div>
{NAV}
</div>'''
open(f"{P}/VarHud.dc.html","w").write(page("VarHud","Тактический HUD","",body,1820))
print('ok')
