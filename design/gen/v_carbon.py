exec(open('/home/claude/gen/variants.py').read())
CL=lambda c: f"clip-path: polygon({c}px 0, 100% 0, 100% calc(100% - {c}px), calc(100% - {c}px) 100%, 0 100%, 0 {c}px)"
def cb(inner,pad="16px",c=14,edge="linear-gradient(135deg, rgba(255,122,51,0.85), rgba(255,255,255,0.10) 35%, rgba(255,255,255,0.04) 70%, rgba(255,122,51,0.45))",bg="linear-gradient(180deg, #1A1A1D, #111113)",extra=""):
    return f'<div style="padding: 1px; background: {edge}; {CL(c)}; {extra}"><div style="background: {bg}; {CL(c)}; padding: {pad}; box-sizing: border-box">{inner}</div></div>'
LBL=lambda t: f'<span style="{FC}; font-size: 11px; font-weight: 700; letter-spacing: 3px; color: #8A8A92">{t}</span>'
def sec(n,t,r=""):
    return f'<div style="display: flex; align-items: center; justify-content: space-between; margin-top: 10px"><div style="display: flex; align-items: center; gap: 10px"><span style="{FM}; font-size: 12px; font-weight: 700; color: #FF7A33">{n}</span><span style="width: 18px; height: 1px; background: #FF5500"></span><span style="{FC}; font-size: 15px; font-weight: 700; letter-spacing: 3px; color: #FFFFFF">{t}</span></div>{r}</div>'
HEXAVA=f'<div style="width: 96px; height: 106px; padding: 3px; box-sizing: border-box; background: linear-gradient(160deg, #FFB07A, #FF5500 45%, #7A2A00); clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); flex-shrink: 0"><div style="width: 100%; height: 100%; background: #0B0B0C; clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); position: relative; display: flex; align-items: center; justify-content: center"><img src="{LOGO}" alt="" style="position: absolute; width: 70px; height: 70px; mix-blend-mode: screen; opacity: 0.45"><span style="position: relative; {FC}; font-size: 46px; font-weight: 700; color: #8E8E95">?</span></div></div>'
ROLE=lambda t,c: f'<span style="{FC}; font-size: 11px; font-weight: 700; letter-spacing: 2px; color: #0B0B0C; background: {c}; padding: 5px 12px 5px 10px; {CL(6)}; display: inline-flex; align-items: center; gap: 6px">{CHECK}{t}</span>'
HERO=f'''<div style="position: relative; margin: 0 -20px; padding: 76px 20px 18px; background: radial-gradient(ellipse 80% 70% at 75% 0%, rgba(255,85,0,0.45), rgba(255,85,0,0) 70%), linear-gradient(180deg, #1B0F08, rgba(11,11,12,0))">
<img src="{LOGO}" alt="" style="position: absolute; right: -40px; top: 10px; width: 230px; height: 230px; mix-blend-mode: screen; opacity: 0.10">
<div style="position: relative; display: flex; align-items: flex-end; gap: 14px">{HEXAVA}
<div style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 6px; padding-bottom: 6px">
<div style="display: flex; align-items: center; gap: 6px"><span style="width: 8px; height: 8px; border-radius: 50%; background: #2BD46A; box-shadow: 0 0 8px #2BD46A"></span><span style="{FC}; font-size: 11px; font-weight: 700; letter-spacing: 2px; color: #2BD46A">В СЕТИ</span></div>
<span style="{FC}; font-size: 32px; font-weight: 700; line-height: 1; color: #FFFFFF; text-transform: uppercase; letter-spacing: 1px">ke1ze</span>
<span style="display: flex; align-items: center; gap: 6px; {FM}; font-size: 12px; color: #8A8A92">ID 177003915 <span style="color: #6E6E78">{PHONE}</span></span>
</div>{LVL}</div>
<div style="position: relative; display: flex; gap: 8px; margin-top: 14px">{ROLE("PRO","#FF7A33")}{ROLE("QUALIFICATION","#FFC53D")}</div>
</div>'''
segs="".join(f'<span style="flex: 1; height: 10px; background: {"linear-gradient(180deg,#FF9A5C,#FF5500)" if i<15 else "rgba(255,255,255,0.08)"}; {"box-shadow: 0 0 8px rgba(255,85,0,0.6);" if i<15 else ""} transform: skewX(-20deg)"></span>' for i in range(20))
ELO=cb(f'''<div style="display: flex; align-items: flex-end; justify-content: space-between"><div style="display: flex; flex-direction: column; gap: 4px">{LBL("РЕЙТИНГ ELO")}<span style="{FC}; font-size: 46px; font-weight: 700; line-height: 0.9; color: #FFFFFF">1650</span></div><div style="display: flex; flex-direction: column; align-items: flex-end; gap: 4px"><span style="{FM}; font-size: 14px; font-weight: 700; color: #2BD46A">▲ +25</span><span style="font-size: 12px; color: #8A8A92">до LVL 8 · 50</span></div></div>
<div style="display: flex; gap: 3px; margin-top: 14px; padding: 0 4px">{segs}</div>
<div style="display: flex; justify-content: space-between; margin-top: 8px; {FM}; font-size: 11px; color: #6E6E78"><span>1451</span><span>1700</span></div>''')
def tile(v,l,c="#FFFFFF",big=False):
    return cb(f'<div style="display: flex; flex-direction: column; gap: 6px">{LBL(l)}<span style="{FC}; font-size: {34 if big else 26}px; font-weight: 700; line-height: 1; color: {c}">{v}</span></div>',"14px",10)
STATS=f'<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px">{tile("1.24","K/D","#2BD46A",True)}{tile("56%","ВИНРЕЙТ","#FFFFFF",True)}{tile("248","МАТЧЕЙ")}{tile("42%","ХЕДШОТЫ")}</div>'
d,a,(lx,ly)=chart_path(318,120)
CH=cb(f'''<div style="display: flex; justify-content: space-between; align-items: baseline">{LBL("ИСТОРИЯ ELO · 30 ДНЕЙ")}<span style="{FM}; font-size: 12px; color: #2BD46A">+270</span></div>
<svg width="100%" height="120" viewBox="0 0 318 120" preserveAspectRatio="none" role="img" aria-label="ELO за 30 дней: с 1380 до 1650" style="margin-top: 12px; overflow: visible"><defs><linearGradient id="cbf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(255,85,0,0.40)"></stop><stop offset="1" stop-color="rgba(255,85,0,0)"></stop></linearGradient><pattern id="cbg" width="15.9" height="30" patternUnits="userSpaceOnUse"><path d="M0 0V30" stroke="rgba(255,255,255,0.05)"></path></pattern></defs><rect width="318" height="120" fill="url(#cbg)"></rect><path d="{a}" fill="url(#cbf)"></path><path d="{d}" fill="none" stroke="#FF7A33" stroke-width="2.4" stroke-linejoin="round"></path><rect x="{lx-5:.1f}" y="{ly-5:.1f}" width="10" height="10" transform="rotate(45 {lx:.1f} {ly:.1f})" fill="#FF5500" stroke="#FFFFFF" stroke-width="1.5"></rect></svg>''')
MAPTINT={"Rust":"#8A3A12","Breeze":"#12505E","Zone 9":"#6A1414","Province":"#6A5A30"}
def mp(n,wr,m,kd):
    t=MAPTINT[n]
    return cb(f'''<div style="position: relative; display: flex; flex-direction: column; gap: 6px"><span aria-hidden="true" style="position: absolute; right: -6px; top: -8px; {FC}; font-size: 60px; font-weight: 700; color: rgba(255,255,255,0.05); line-height: 1">{n.split()[0][:2].upper()}</span>
<span style="{FC}; font-size: 17px; font-weight: 700; color: #FFFFFF; text-transform: uppercase; letter-spacing: 1px">{n}</span>
<span style="{FC}; font-size: 28px; font-weight: 700; line-height: 1; color: #FF7A33">{wr}%</span>
<span style="{FM}; font-size: 11px; color: #A8A8AE">{m} МАТЧ · K/D {kd}</span></div>''',"14px",12,bg=f"linear-gradient(155deg, {t}, #121214 70%)")
MAPSG=f'<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px">{"".join(mp(*m) for m in MAPS)}</div>'
def hr(res,m,side,num,dt,kda,kd,elo,mvp):
    c="#2BD46A" if res=="W" else "#FF3B30"
    chip=f'<span style="display: inline-flex; align-items: center; gap: 3px; color: #0B0B0C; background: #FFC53D; {FC}; font-size: 10px; font-weight: 700; letter-spacing: 1px; padding: 2px 6px; {CL(4)}">{CROWN}MVP</span>' if mvp else ""
    return cb(f'''<div style="display: flex; align-items: center; gap: 12px"><span style="width: 34px; height: 34px; display: flex; align-items: center; justify-content: center; background: {c}; color: #0B0B0C; {FC}; font-weight: 700; font-size: 16px; {CL(7)}; flex-shrink: 0">{res}</span>
<div style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px"><div style="display: flex; align-items: center; gap: 8px"><span style="{FC}; font-size: 15px; font-weight: 700; color: #FFFFFF; text-transform: uppercase">{m}</span>{chip}</div><span style="display: flex; align-items: center; gap: 5px; {FM}; font-size: 10px; color: #8A8A92; white-space: nowrap"><span style="color: #8A8A92">{CT if side=="CT" else TT}</span>{side} · #{num} · {dt}</span></div>
<div style="display: flex; flex-direction: column; align-items: flex-end"><span style="{FM}; font-size: 14px; font-weight: 700; color: #FFFFFF">{kda}</span><span style="{FM}; font-size: 13px; font-weight: 700; color: {c}">{elo}</span></div></div>''',"12px",10,edge=("linear-gradient(135deg, #FFC53D, rgba(255,255,255,0.08) 40%, rgba(255,197,61,0.5))" if mvp else "linear-gradient(135deg, rgba(255,255,255,0.14), rgba(255,255,255,0.04))"))
HIS="".join(hr(*h) for h in HIST)
TOP=f'''<div style="position: absolute; left: 20px; right: 20px; top: 22px; display: flex; align-items: center; justify-content: space-between; z-index: 2"><div style="display: flex; align-items: center; gap: 10px"><img src="{LOGO}" alt="Логотип Clutch" style="width: 38px; height: 38px; mix-blend-mode: screen"><div style="display: flex; flex-direction: column; gap: 2px"><span style="{FC}; font-size: 18px; font-weight: 700; letter-spacing: 3px; color: #FFFFFF; line-height: 1">CLUTCH</span><span style="{FC}; font-size: 10px; font-weight: 600; letter-spacing: 6px; color: #FF7A33">FACEIT</span></div></div>
<div style="display: flex; align-items: center; gap: 8px; {FM}; font-size: 13px; font-weight: 700; color: #FFFFFF; padding: 7px 12px; background: rgba(0,0,0,0.5); border: 1px solid rgba(255,122,51,0.5); {CL(8)}"><span style="width: 16px; height: 16px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #FFD27A, #FF8A00); box-shadow: 0 0 8px rgba(255,160,0,0.6)"></span>5 853</div></div>'''
body=f'''<div style="width: 390px; height: 1880px; position: relative; overflow: hidden; background-color: #0A0A0B; background-image: repeating-linear-gradient(45deg, rgba(255,255,255,0.018) 0 2px, rgba(0,0,0,0) 2px 4px), repeating-linear-gradient(-45deg, rgba(255,255,255,0.018) 0 2px, rgba(0,0,0,0) 2px 4px); font-family: system-ui, sans-serif; display: flex; flex-direction: column">
{TOP}
<div style="flex-grow: 1; padding: 0 20px 24px; display: flex; flex-direction: column; gap: 12px">
{HERO}
{ELO}
{sec("01","СТАТИСТИКА")}
{STATS}
{CH}
{sec("02","КАРТЫ",f'<span style="{FC}; font-size: 12px; font-weight: 700; letter-spacing: 1px; color: #FF7A33">ВСЕ ›</span>')}
{MAPSG}
{sec("03","ПОСЛЕДНИЕ МАТЧИ",f'<span style="{FM}; font-size: 11px; color: #8A8A92">MVP ×4 · 70%</span>')}
{HIS}
</div>
{NAV}
</div>'''
open(f"{P}/VarCarbon.dc.html","w").write(page("VarCarbon","Карбон","",body,1880))
print('ok')
