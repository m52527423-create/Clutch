import json, random, math
exec(open('/home/claude/gen/card.py').read())
exec(open('/home/claude/gen/home.py').read())
P="/home/claude/clutch-bg/project"
PH=open('showcase.py').read().split("PH='")[1].split("'\n")[0]
HEADER=f'''<div style="display: flex; align-items: center; gap: 10px">
<div style="width: 42px; height: 42px; border-radius: 12px; background: linear-gradient(145deg, #1E1E22, #111113); border: 1px solid rgba(255,85,0,0.55); box-shadow: 0 0 14px rgba(255,85,0,0.28); display: flex; align-items: center; justify-content: center; flex-shrink: 0"><img src="{LOGO}" alt="Логотип Clutch" style="width: 34px; height: 34px; mix-blend-mode: screen"></div>
<div style="display: flex; flex-direction: column; gap: 2px"><div style="{F}; font-weight: 700; font-size: 19px; line-height: 1; letter-spacing: 2px; color: #FFFFFF">CLUTCH</div><div style="{F}; font-weight: 500; font-size: 11px; letter-spacing: 6px; color: #FF7A33">FACEIT</div></div>
</div>'''
EDIT='<button type="button" aria-label="Редактировать профиль" style="position: absolute; right: 12px; top: 12px; width: 44px; height: 44px; border-radius: 50%; border: 1px solid rgba(255,255,255,0.18); background: rgba(0,0,0,0.45); display: flex; align-items: center; justify-content: center"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4l10-10-4-4L4 16v4zM14 6l4 4" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"></path></svg></button>'
CARDBOX="background: #121214; border: 1px solid rgba(255,255,255,0.07); border-radius: 22px; box-sizing: border-box"
HEAD=lambda n,t,r="": f'<div style="display: flex; align-items: center; justify-content: space-between; padding: 10px 2px 10px; border-bottom: 1px solid rgba(255,85,0,0.18)"><div style="display: flex; align-items: center; gap: 10px"><span style="{F}; font-size: 13px; font-weight: 700; color: #FFFFFF; background: #FF5500; border-radius: 999px; padding: 2px 9px">{n}</span><span style="{F}; font-size: 15px; font-weight: 700; letter-spacing: 2px; color: #FFFFFF; white-space: nowrap">{t}</span></div>{r}</div>'
# ELO block
lvl=7; elo=1650; lo=1451; hi=1700; pct=(elo-lo)/(hi-lo)
r=37; circ=2*math.pi*r
ring=f'<svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true" style="position: absolute; inset: 0; transform: rotate(-90deg)"><circle cx="42" cy="42" r="{r}" fill="none" stroke="rgba(255,255,255,0.07)" stroke-width="5"></circle><circle cx="42" cy="42" r="{r}" fill="none" stroke="#FFC53D" stroke-width="5" stroke-linecap="round" stroke-dasharray="{circ*pct:.1f} {circ:.1f}" style="filter: drop-shadow(0 0 4px rgba(255,197,61,0.7))"></circle></svg>'
ELOB=f'''<div style="{CARDBOX}; padding: 16px; display: flex; align-items: center; gap: 14px">
<div style="position: relative; width: 84px; height: 84px; flex-shrink: 0; display: flex; align-items: center; justify-content: center">{ring}{level(lvl).replace("width: 80px","width: 64px")}</div>
<div style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 8px">
<div style="display: flex; align-items: center; gap: 10px"><span style="{F}; font-size: 32px; font-weight: 700; line-height: 1; color: #FFFFFF">1650</span><span style="{F}; font-size: 12px; font-weight: 700; letter-spacing: 2px; color: #FF7A33; padding: 3px 10px; border-radius: 999px; border: 1px solid rgba(255,85,0,0.6); background: rgba(255,85,0,0.12)">ELO</span></div>
<div style="height: 6px; border-radius: 3px; background: rgba(255,255,255,0.08); overflow: hidden"><div style="width: {pct*100:.0f}%; height: 100%; border-radius: 3px; background: linear-gradient(90deg, #B83600, #FF7A33); box-shadow: 0 0 10px rgba(255,85,0,0.6)"></div></div>
<div style="display: flex; justify-content: space-between; font-size: 13px"><span style="color: #8E8E95">1650 / 1700</span><span style="color: #FF7A33">50 до уровня</span></div>
</div></div>'''
# KD hero
kd=1.24; kdp=min(kd/2,1); r2=31; c2=2*math.pi*r2
KD=f'''<div style="{CARDBOX}; padding: 18px 16px; display: flex; align-items: center; gap: 18px">
<svg width="72" height="72" viewBox="0 0 72 72" aria-hidden="true" style="flex-shrink: 0; transform: rotate(-90deg)"><circle cx="36" cy="36" r="{r2}" fill="none" stroke="rgba(43,212,106,0.15)" stroke-width="7"></circle><circle cx="36" cy="36" r="{r2}" fill="none" stroke="#2BD46A" stroke-width="7" stroke-linecap="round" stroke-dasharray="{c2*kdp:.1f} {c2:.1f}" style="filter: drop-shadow(0 0 6px rgba(43,212,106,0.6))"></circle></svg>
<div style="flex-grow: 1; display: flex; flex-direction: column; gap: 2px">
<span style="{F}; font-size: 40px; font-weight: 700; line-height: 1; color: #2BD46A">1.24</span>
<span style="{F}; font-size: 14px; font-weight: 700; letter-spacing: 2px; color: #FFFFFF">K/D</span>
<span style="font-size: 13px; color: #8E8E95">Винрейт 56% · AVG 18.6</span>
</div>
<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="#6E6E78" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg>
</div>'''
STRIP=f'''<div style="{CARDBOX}; padding: 14px 6px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr))">
<div style="display: flex; flex-direction: column; align-items: center; gap: 2px"><span style="{F}; font-size: 20px; font-weight: 700; color: #FFFFFF">248</span><span style="font-size: 12px; color: #8E8E95">матчей</span></div>
<div style="display: flex; flex-direction: column; align-items: center; gap: 2px; border-left: 1px solid rgba(255,255,255,0.07); border-right: 1px solid rgba(255,255,255,0.07)"><span style="{F}; font-size: 20px; font-weight: 700; color: #FFFFFF">139</span><span style="font-size: 12px; color: #8E8E95">побед</span></div>
<div style="display: flex; flex-direction: column; align-items: center; gap: 2px"><span style="{F}; font-size: 20px; font-weight: 700; color: #FF7A33">W5</span><span style="font-size: 12px; color: #8E8E95">серия побед</span></div>
</div>'''
# chart
random.seed(7); v=1380; pts=[]
for i in range(42):
    v+=random.choice([22,25,19,-18,-21,24,-17,20,-23,21]); pts.append(v)
pts[-2]=1625; pts[-1]=1650
W,H=314,130; mn,mx=min(pts)-20,max(pts)+20
xy=[(i*W/(len(pts)-1), H-(p-mn)/(mx-mn)*H) for i,p in enumerate(pts)]
line="M"+" L".join(f"{x:.1f} {y:.1f}" for x,y in xy)
area=line+f" L{W} {H} L0 {H} Z"
grid="".join(f'<line x1="0" y1="{y}" x2="{W}" y2="{y}" stroke="rgba(255,255,255,0.06)" stroke-width="1"></line>' for y in (H*0.25,H*0.5,H*0.75))
lx,ly=xy[-1]
CHART=f'''<div style="{CARDBOX}; padding: 16px 16px 12px; display: flex; flex-direction: column; gap: 10px">
<span style="{F}; font-size: 13px; font-weight: 700; letter-spacing: 3px; color: #8E8E95">ИСТОРИЯ РЕЙТИНГА</span>
<div style="display: flex; align-items: baseline; justify-content: space-between"><div style="display: flex; align-items: baseline; gap: 10px"><span style="{F}; font-size: 30px; font-weight: 700; color: #FFFFFF">1650</span><span style="{F}; font-size: 16px; font-weight: 700; color: #2BD46A">+25</span></div><span style="font-size: 13px; color: #8E8E95">19 дек.</span></div>
<svg width="100%" height="{H}" viewBox="0 0 {W} {H}" preserveAspectRatio="none" role="img" aria-label="График ELO за месяц: с 1380 до 1650" style="overflow: visible"><defs><linearGradient id="elofill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(255,85,0,0.35)"></stop><stop offset="1" stop-color="rgba(255,85,0,0)"></stop></linearGradient></defs>{grid}<path d="{area}" fill="url(#elofill)"></path><path d="{line}" fill="none" stroke="#FF7A33" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" style="filter: drop-shadow(0 0 4px rgba(255,85,0,0.7))"></path><circle cx="{lx:.1f}" cy="{ly:.1f}" r="5" fill="#0B0B0C" stroke="#FF7A33" stroke-width="3"></circle></svg>
<div style="display: flex; justify-content: space-between; font-size: 12px; color: #6E6E78"><span>19 нояб.</span><span>19 дек.</span></div>
</div>'''
SIDE_CT='<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l8 3v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10v-6z" fill="#A8A8AE"></path><path d="M12 8l1.3 2.6 2.9.4-2.1 2 .5 2.9-2.6-1.4-2.6 1.4.5-2.9-2.1-2 2.9-.4z" fill="#121214"></path></svg>'
SIDE_T='<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="14" r="7" fill="#A8A8AE"></circle><path d="M15 8.5l2.5-2.5M17.5 3.5v2M20 6h-2M19.5 4l-1.2 1.2" stroke="#A8A8AE" stroke-width="2" stroke-linecap="round"></path></svg>'

MAPS=[("Rust",69,16,"1.54","radial-gradient(circle at 80% 10%, rgba(214,110,50,0.45), rgba(0,0,0,0) 60%), linear-gradient(160deg, #3A2418, #141012)"),
("Breeze",83,6,"1.58","radial-gradient(circle at 80% 10%, rgba(80,170,200,0.40), rgba(0,0,0,0) 60%), linear-gradient(160deg, #18303A, #101214)"),
("Zone 9",100,4,"1.40","radial-gradient(circle at 80% 10%, rgba(230,70,50,0.42), rgba(0,0,0,0) 60%), linear-gradient(160deg, #3A1616, #121012)"),
("Province",100,3,"1.29","radial-gradient(circle at 80% 10%, rgba(220,190,130,0.40), rgba(0,0,0,0) 60%), linear-gradient(160deg, #3A3222, #121110)")]
def mapcard(name,wr,n,kd,bg):
    return f'''<a href="#" style="position: relative; overflow: hidden; border-radius: 20px; border: 1px solid rgba(255,255,255,0.08); background: {bg}; padding: 14px; display: flex; flex-direction: column; gap: 8px; text-decoration: none; min-height: 128px; box-sizing: border-box">
<span aria-hidden="true" style="position: absolute; right: -10px; bottom: -26px; {F}; font-size: 88px; font-weight: 700; color: rgba(255,255,255,0.05); line-height: 1">{name[0]}</span>
<div style="display: flex; justify-content: space-between; align-items: baseline"><span style="{F}; font-size: 18px; font-weight: 700; color: #FFFFFF">{name}</span><span style="{F}; font-size: 18px; font-weight: 700; color: #FFFFFF">{wr}%</span></div>
<span style="font-size: 12px; color: #C4C4CA">{n} матч. · K/D {kd}</span>
<div style="height: 5px; border-radius: 3px; background: rgba(255,255,255,0.12); overflow: hidden"><div style="width: {wr}%; height: 100%; background: #FF5500; box-shadow: 0 0 8px #FF5500"></div></div>
<span style="{F}; font-size: 12px; font-weight: 700; letter-spacing: 1.5px; color: #FF7A33">ВСЕ МАТЧИ ›</span>
</a>'''
MAPSEC=f'<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px">{"".join(mapcard(*m) for m in MAPS)}</div>'
PILL=lambda t: f'<a href="#" style="{F}; font-size: 13px; font-weight: 700; color: #FFFFFF; text-decoration: none; padding: 7px 14px; border-radius: 999px; background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.10)">{t} ›</a>'
MVPCHIP='<span style="display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 999px; background: #FF5500; color: #0B0B0C; font-family: \'Chakra Petch\', sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 1px"><svg width="11" height="11" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z" fill="#0B0B0C"></path></svg>MVP</span>'
def hrow(res,mp,side,num,dt,kda,kd,elo,mvp=False):
    win=res=="W"; c="#2BD46A" if win else "#FF3B30"; ec="#FFFFFF" if win else "#FF3B30"
    sideic=SIDE_CT if side=="CT" else SIDE_T
    hl="border: 1px solid rgba(255,85,0,0.55); box-shadow: inset 3px 0 0 #FF5500, 0 0 18px rgba(255,85,0,0.15);" if mvp else "border: 1px solid rgba(255,255,255,0.07);"
    chip=MVPCHIP if mvp else ""
    return f'''<div style="display: flex; align-items: center; gap: 12px; padding: 12px; border-radius: 18px; background: #121214; {hl}">
<span style="width: 38px; height: 38px; border-radius: 10px; border: 1.5px solid {c}66; background: {c}14; display: flex; align-items: center; justify-content: center; {F}; font-size: 17px; font-weight: 700; color: {c}; flex-shrink: 0">{res}</span>
<div style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px"><div style="display: flex; align-items: center; gap: 8px"><span style="{F}; font-size: 16px; font-weight: 700; color: #FFFFFF">{mp}</span>{chip}</div><div style="display: flex; align-items: center; gap: 5px; font-size: 11px; color: #8E8E95; white-space: nowrap">{sideic}<span>{side} · #{num} · {dt}</span></div></div>
<div style="display: flex; flex-direction: column; align-items: flex-end; gap: 2px"><span style="{F}; font-size: 15px; font-weight: 700; color: #FFFFFF">{kda}</span><span style="font-size: 11px; color: #8E8E95">K/D {kd}</span></div>
<span style="{F}; font-size: 17px; font-weight: 700; color: {ec}; width: 38px; text-align: right">{elo}</span>
</div>'''
HIST="".join([hrow("W","Zone 9","CT",4924,"18.12 23:25","16/16/1","1.00","+20"),hrow("W","Breeze","T",4921,"18.12 22:33","25/14/2","1.79","+20"),hrow("L","Rust","T",4900,"17.12 23:27","27/18/5","1.50","−25"),hrow("W","Breeze","CT",4895,"17.12 20:54","22/10/1","2.20","+23",True),hrow("W","Province","T",4815,"15.12 01:25","10/7/3","1.43","+20")])
ALLBTN=f'<button type="button" style="height: 54px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.10); background: #121214; color: #FFFFFF; {F}; font-size: 15px; font-weight: 700; letter-spacing: 3px">ВСЯ ИСТОРИЯ</button>'
MVPSUM=f'<span style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: #A8A8AE; white-space: nowrap">{MVPCHIP}×4 · 70%</span>'

crd=card("ke1ze","177003915",DEFAULT_AVA,level(7),"X",verified("#FF7A33"),role("PRO","#FF7A33"),EDIT).replace(" · X",PH)
def mrow(mp,score,win,kda,elo,ago):
    c="#2BD46A" if win else "#FF3B30"
    return f'''<div style="display: flex; align-items: center; gap: 12px; padding: 12px 4px; border-top: 1px solid rgba(255,255,255,0.06)">
<span style="width: 6px; height: 34px; border-radius: 3px; background: {c}; box-shadow: 0 0 8px {c}88; flex-shrink: 0"></span>
<div style="display: flex; flex-direction: column; gap: 2px; min-width: 0; flex-grow: 1"><span style="{F}; font-size: 15px; font-weight: 700; color: #FFFFFF">{mp}</span><span style="font-size: 12px; color: #8E8E95">{kda} · {ago}</span></div>
<div style="display: flex; flex-direction: column; align-items: flex-end; gap: 2px"><span style="{F}; font-size: 17px; font-weight: 700; color: #FFFFFF">{score}</span><span style="{F}; font-size: 13px; font-weight: 700; color: {c}">{elo}</span></div>
</div>'''
rows="".join([mrow("Sandstone","13 : 9",True,"21-14-5","+25","2 ч назад"),mrow("Province","11 : 13",False,"17-18-3","−18","вчера"),mrow("Rust","13 : 6",True,"24-11-7","+22","вчера"),mrow("Zone 7","13 : 11",True,"19-16-4","+19","2 дня назад")])
MATCHES=f'<div style="{CARDBOX}; padding: 4px 12px">{rows}</div>'
html=f'''<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<title>Clutch — профиль активного игрока</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;700&display=swap" rel="stylesheet">
<style>
body{{margin:0}}
a{{color:#FF5500}}a:hover{{color:#FF7A33}}
.scroll{{scrollbar-width:none}}
.scroll::-webkit-scrollbar{{display:none}}
.scroll>*{{flex-shrink:0}}
</style>
</helmet>
<div style="width: 390px; height: 844px; position: relative; overflow: hidden; background: #0B0B0C; font-family: system-ui, sans-serif">
<div aria-hidden="true" style="position: absolute; left: -120px; top: 380px; width: 420px; height: 420px; border-radius: 50%; background: radial-gradient(circle, rgba(255,85,0,0.10), rgba(255,85,0,0) 65%)"></div>
<div class="scroll" style="position: absolute; inset: 0; overflow-y: auto; padding: 24px 20px 120px; box-sizing: border-box; display: flex; flex-direction: column; gap: 12px">
<div style="display: flex; align-items: center; justify-content: space-between">{HEADER}<div style="display: flex; gap: 8px">{iconbtn(BELL,"Уведомления","",True)}{iconbtn(GEAR,"Настройки")}</div></div>
{crd}
{ELOB}
{HEAD("01","СТАТИСТИКА",f'<span style="{F}; font-size: 13px; font-weight: 700; color: #FF7A33">248 матчей</span>')}
{KD}
{STRIP}
{CHART}
{HEAD("02","КАРТЫ",PILL("Все карты"))}
{MAPSEC}
{HEAD("03","ПОСЛЕДНИЕ МАТЧИ",MVPSUM)}
{HIST}
{ALLBTN}
</div>
{nav()}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":390,"height":844}}}}'>
class Component extends DCLogic {{
renderVals() {{ return {{}}; }}
}}
</script>
</body>
</html>
'''
open(f"{P}/ProfileActive.dc.html","w").write(html)
# tall preview copy to check everything
open(f"/home/claude/gen/ProfileActiveTall.html","w").write(html)
print(len(html))
