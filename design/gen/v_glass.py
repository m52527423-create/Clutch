exec(open('/home/claude/gen/variants.py').read())
GL="background: linear-gradient(180deg, rgba(255,255,255,0.065), rgba(255,255,255,0.025)); border: 1px solid rgba(255,255,255,0.09); border-radius: 26px; box-shadow: inset 0 1px 0 rgba(255,255,255,0.08), 0 20px 50px rgba(0,0,0,0.35); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); box-sizing: border-box"
LBL=lambda t: f'<span style="font-size: 12px; font-weight: 600; letter-spacing: 1.5px; color: rgba(255,255,255,0.5)">{t}</span>'
def sec(t,r=""):
    return f'<div style="display: flex; align-items: baseline; justify-content: space-between; margin-top: 14px; padding: 0 6px"><span style="{FC}; font-size: 20px; font-weight: 700; color: #FFFFFF">{t}</span>{r}</div>'
AVA=f'''<div style="position: relative; width: 132px; height: 132px">
<div style="position: absolute; inset: 0; border-radius: 50%; background: conic-gradient(from 200deg, #FF5500, #FFC53D, #FF7A33, #FF5500); box-shadow: 0 0 40px rgba(255,85,0,0.45)"></div>
<div style="position: absolute; inset: 5px; border-radius: 50%; background: #0B0B0C; overflow: hidden; display: flex; align-items: center; justify-content: center"><img src="{LOGO}" alt="" style="position: absolute; width: 96px; height: 96px; mix-blend-mode: screen; opacity: 0.45"><span style="position: relative; {FC}; font-size: 58px; font-weight: 700; color: #8E8E95">?</span></div>
<div style="position: absolute; right: -14px; bottom: -10px">{LVL}</div>
</div>'''
ROLE=lambda t,c: f'<span style="display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px 6px 8px; border-radius: 999px; background: {c}1F; border: 1px solid {c}66; {FC}; font-size: 12px; font-weight: 700; letter-spacing: 1.5px; color: {c}"><span style="width: 16px; height: 16px; border-radius: 50%; background: {c}; display: flex; align-items: center; justify-content: center">{CHECK}</span>{t}</span>'
HERO=f'''<div style="display: flex; flex-direction: column; align-items: center; gap: 10px; padding-top: 86px">
{AVA}
<div style="display: flex; align-items: center; gap: 8px; margin-top: 8px"><span style="{FC}; font-size: 32px; font-weight: 700; color: #FFFFFF; letter-spacing: 0.5px">ke1ze</span></div>
<div style="display: flex; align-items: center; gap: 8px; font-size: 13px; color: rgba(255,255,255,0.55)"><span style="width: 8px; height: 8px; border-radius: 50%; background: #2BD46A; box-shadow: 0 0 8px #2BD46A"></span>В сети · ID 177003915 <span style="color: rgba(255,255,255,0.55); display: flex">{PHONE}</span></div>
<div style="display: flex; gap: 8px; margin-top: 4px">{ROLE("PRO","#FF7A33")}{ROLE("QUALIFICATION","#FFC53D")}</div>
</div>'''
ELO=f'''<div style="{GL}; padding: 20px; display: flex; flex-direction: column; align-items: center; gap: 8px; margin-top: 8px">
{LBL("РЕЙТИНГ ELO")}
<span style="{FC}; font-size: 58px; font-weight: 700; line-height: 1; background: linear-gradient(180deg, #FFFFFF 30%, #FF9A5C); -webkit-background-clip: text; background-clip: text; color: transparent">1650</span>
<span style="font-size: 13px; font-weight: 600; color: #2BD46A">+25 за последний матч</span>
<div style="width: 100%; height: 6px; border-radius: 3px; background: rgba(255,255,255,0.08); margin-top: 8px; overflow: hidden"><div style="width: 80%; height: 100%; border-radius: 3px; background: linear-gradient(90deg, #FF5500, #FFC53D); box-shadow: 0 0 14px rgba(255,140,40,0.8)"></div></div>
<div style="width: 100%; display: flex; justify-content: space-between; font-size: 12px; color: rgba(255,255,255,0.45)"><span>LVL 7</span><span>50 до LVL 8</span></div>
</div>'''
r=40; c=2*math.pi*r
STATS=f'''<div style="{GL}; padding: 18px; display: flex; align-items: center; gap: 18px">
<div style="position: relative; width: 96px; height: 96px; flex-shrink: 0"><svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true" style="transform: rotate(-90deg)"><circle cx="48" cy="48" r="{r}" fill="none" stroke="rgba(255,255,255,0.07)" stroke-width="8"></circle><circle cx="48" cy="48" r="{r}" fill="none" stroke="#2BD46A" stroke-width="8" stroke-linecap="round" stroke-dasharray="{c*0.62:.1f} {c:.1f}" style="filter: drop-shadow(0 0 6px rgba(43,212,106,0.6))"></circle></svg><div style="position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center"><span style="{FC}; font-size: 24px; font-weight: 700; color: #FFFFFF">1.24</span><span style="font-size: 11px; color: rgba(255,255,255,0.5)">K/D</span></div></div>
<div style="flex-grow: 1; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); row-gap: 14px; column-gap: 10px">
<div style="display: flex; flex-direction: column; gap: 2px">{LBL("ВИНРЕЙТ")}<span style="{FC}; font-size: 22px; font-weight: 700; color: #FFFFFF">56%</span></div>
<div style="display: flex; flex-direction: column; gap: 2px">{LBL("МАТЧИ")}<span style="{FC}; font-size: 22px; font-weight: 700; color: #FFFFFF">248</span></div>
<div style="display: flex; flex-direction: column; gap: 2px">{LBL("HS")}<span style="{FC}; font-size: 22px; font-weight: 700; color: #FFFFFF">42%</span></div>
<div style="display: flex; flex-direction: column; gap: 2px">{LBL("СЕРИЯ")}<span style="{FC}; font-size: 22px; font-weight: 700; color: #FF7A33">W5</span></div>
</div></div>'''
d,a,(lx,ly)=chart_path(318,130,True)
CH=f'''<div style="{GL}; padding: 18px 16px 14px">
<div style="display: flex; justify-content: space-between; align-items: baseline">{LBL("ИСТОРИЯ ELO")}<span style="font-size: 12px; color: rgba(255,255,255,0.45)">30 дней</span></div>
<svg width="100%" height="130" viewBox="0 0 318 130" preserveAspectRatio="none" role="img" aria-label="ELO за 30 дней: с 1380 до 1650" style="margin-top: 14px; overflow: visible"><defs><linearGradient id="glf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(255,122,51,0.45)"></stop><stop offset="1" stop-color="rgba(255,122,51,0)"></stop></linearGradient><linearGradient id="gll" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FF5500"></stop><stop offset="1" stop-color="#FFC53D"></stop></linearGradient></defs><path d="{a}" fill="url(#glf)"></path><path d="{d}" fill="none" stroke="url(#gll)" stroke-width="3" stroke-linecap="round" style="filter: drop-shadow(0 0 6px rgba(255,122,51,0.7))"></path><circle cx="{lx:.1f}" cy="{ly:.1f}" r="6" fill="#FFC53D" stroke="#0B0B0C" stroke-width="3"></circle></svg>
<div style="display: flex; justify-content: space-between; font-size: 12px; color: rgba(255,255,255,0.4); margin-top: 6px"><span>19 нояб.</span><span>19 дек.</span></div></div>'''
MAPC={"Rust":("#D46A2E","#2A1810"),"Breeze":("#3FB3C9","#0F2228"),"Zone 9":("#E0473A","#2A1010"),"Province":("#D9B36A","#2A2416")}
def mp(n,wr,m,kd):
    a_,b_=MAPC[n]
    return f'''<div style="flex-shrink: 0; width: 160px; height: 190px; border-radius: 24px; position: relative; overflow: hidden; background: radial-gradient(circle at 70% 20%, {a_}66, rgba(0,0,0,0) 60%), linear-gradient(180deg, {b_}, #0E0E10); border: 1px solid rgba(255,255,255,0.09); padding: 16px; box-sizing: border-box; display: flex; flex-direction: column; justify-content: space-between">
<span style="{FC}; font-size: 18px; font-weight: 700; color: #FFFFFF">{n}</span>
<div style="display: flex; flex-direction: column; gap: 4px"><span style="{FC}; font-size: 36px; font-weight: 700; line-height: 1; color: #FFFFFF">{wr}<span style="font-size: 18px; color: rgba(255,255,255,0.6)">%</span></span><span style="font-size: 12px; color: rgba(255,255,255,0.6)">{m} матч. · K/D {kd}</span><div style="height: 4px; border-radius: 2px; background: rgba(255,255,255,0.12); overflow: hidden; margin-top: 4px"><div style="width: {wr}%; height: 100%; background: {a_}"></div></div></div></div>'''
MAPSG=f'<div class="hs" style="display: flex; gap: 12px; overflow-x: auto; margin: 0 -20px; padding: 0 20px 4px">{"".join(mp(*m) for m in MAPS)}</div>'
def hr(res,m,side,num,dt,kda,kd,elo,mvp):
    c="#2BD46A" if res=="W" else "#FF3B30"
    chip=f'<span style="display: inline-flex; align-items: center; gap: 3px; padding: 2px 7px; border-radius: 999px; background: linear-gradient(90deg, #FFC53D, #FF7A33); color: #0B0B0C; {FC}; font-size: 10px; font-weight: 700">{CROWN}MVP</span>' if mvp else ""
    return f'''<div style="display: flex; align-items: center; gap: 12px; padding: 14px 4px; border-top: 1px solid rgba(255,255,255,0.06)">
<div style="width: 42px; height: 42px; border-radius: 14px; background: {c}22; display: flex; align-items: center; justify-content: center; {FC}; font-size: 16px; font-weight: 700; color: {c}; flex-shrink: 0">{res}</div>
<div style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px"><div style="display: flex; align-items: center; gap: 8px"><span style="{FC}; font-size: 16px; font-weight: 700; color: #FFFFFF">{m}</span>{chip}</div><span style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: rgba(255,255,255,0.45); white-space: nowrap"><span style="display: flex">{CT if side=="CT" else TT}</span>{side} · {dt}</span></div>
<div style="display: flex; flex-direction: column; align-items: flex-end; gap: 2px"><span style="{FC}; font-size: 16px; font-weight: 700; color: {c if res=="L" else "#FFFFFF"}">{elo}</span><span style="font-size: 12px; color: rgba(255,255,255,0.45)">{kda}</span></div></div>'''
HIS=f'<div style="{GL}; padding: 2px 14px">{"".join(hr(*h) for h in HIST).replace("border-top: 1px solid rgba(255,255,255,0.06)","border-top: 1px solid rgba(255,255,255,0.06)",1)}</div>'
TOP=f'''<div style="position: absolute; left: 20px; right: 20px; top: 22px; display: flex; align-items: center; justify-content: space-between; z-index: 2"><div style="display: flex; align-items: center; gap: 8px"><img src="{LOGO}" alt="Логотип Clutch" style="width: 36px; height: 36px; mix-blend-mode: screen"><span style="{FC}; font-size: 17px; font-weight: 700; letter-spacing: 2px; color: #FFFFFF">CLUTCH <span style="color: #FF7A33; font-weight: 600">FACEIT</span></span></div>
<div style="display: flex; align-items: center; gap: 7px; padding: 7px 12px; border-radius: 999px; {GL.replace("border-radius: 26px;","")}; {FC}; font-size: 14px; font-weight: 700; color: #FFFFFF"><span style="width: 16px; height: 16px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #FFD27A, #FF8A00)"></span>5 853</div></div>'''
body=f'''<div style="width: 390px; height: 1900px; position: relative; overflow: hidden; background: #070708; font-family: system-ui, sans-serif; display: flex; flex-direction: column">
<div aria-hidden="true" style="position: absolute; left: -80px; top: -120px; width: 560px; height: 560px; border-radius: 50%; background: radial-gradient(circle, rgba(255,85,0,0.42), rgba(255,85,0,0) 62%)"></div>
<div aria-hidden="true" style="position: absolute; left: -200px; top: 900px; width: 520px; height: 520px; border-radius: 50%; background: radial-gradient(circle, rgba(255,140,40,0.16), rgba(255,140,40,0) 62%)"></div>
<img src="{LOGO}" alt="" aria-hidden="true" style="position: absolute; left: 50%; top: 40px; width: 360px; height: 360px; margin-left: -180px; mix-blend-mode: screen; opacity: 0.06">
{TOP}
<div style="position: relative; flex-grow: 1; padding: 0 20px 24px; display: flex; flex-direction: column; gap: 12px">
{HERO}
{ELO}
{sec("Статистика",'<span style="font-size: 13px; color: rgba(255,255,255,0.45)">за всё время</span>')}
{STATS}
{CH}
{sec("Карты",'<span style="font-size: 14px; font-weight: 600; color: #FF7A33">Все ›</span>')}
{MAPSG}
{sec("Последние матчи",'<span style="font-size: 14px; font-weight: 600; color: #FF7A33">История ›</span>')}
{HIS}
</div>
{NAV}
</div>'''
open(f"{P}/VarGlass.dc.html","w").write(page("VarGlass","Стекло",".hs{scrollbar-width:none}.hs::-webkit-scrollbar{display:none}",body,1900))
print('ok')
