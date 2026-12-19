import json
exec(open('/home/claude/gen/card.py').read())
exec(open('/home/claude/gen/home.py').read())
P="/home/claude/clutch-bg/project"
FC="font-family: 'Chakra Petch', sans-serif"
FM="font-family: 'JetBrains Mono', monospace"
SA="font-family: 'Saira Condensed', sans-serif; font-weight: 800"
FONTS='<link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=JetBrains+Mono:wght@500;700&family=Saira+Condensed:wght@600;700;800&display=swap" rel="stylesheet">'
GL="background: linear-gradient(180deg, rgba(255,255,255,0.07), rgba(255,255,255,0.02)); border: 1px solid rgba(255,255,255,0.10); box-shadow: inset 0 1px 0 rgba(255,255,255,0.10); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); box-sizing: border-box"
GOLD="#FFC53D"; SILV="#D9DDE3"; BRONZE="#E0894A"
def hx(n,size=40,fs=None):
    fs=fs or round(size*0.40)
    b=level(n).replace("width: 80px",f"width: {size}px")
    b=b.replace(f'<span style="{F}; font-size: 22px; font-weight: 700;',f'<span style="{SA}; font-size: {fs}px;')
    return b.replace('width="64" height="64" viewBox="0 0 64 64"',f'width="{size}" height="{size}" viewBox="0 0 64 64"').replace('width: 64px; height: 64px">',f'width: {size}px; height: {size}px">')
BANNERS={"orange":"radial-gradient(circle at 85% 15%, rgba(255,85,0,0.65), rgba(255,85,0,0) 60%), linear-gradient(135deg, #2A1206, #0F0F11 75%)",
"purple":"radial-gradient(circle at 85% 15%, rgba(150,80,255,0.6), rgba(0,0,0,0) 60%), linear-gradient(135deg, #1C0F33, #0F0F11 75%)",
"teal":"radial-gradient(circle at 85% 15%, rgba(40,200,200,0.5), rgba(0,0,0,0) 60%), linear-gradient(135deg, #082527, #0F0F11 75%)",
"red":"radial-gradient(circle at 85% 15%, rgba(255,50,60,0.6), rgba(0,0,0,0) 60%), linear-gradient(135deg, #2C0A0E, #0F0F11 75%)",
"gold":"radial-gradient(circle at 85% 15%, rgba(255,197,61,0.6), rgba(0,0,0,0) 60%), linear-gradient(135deg, #2A2008, #0F0F11 75%)",
"blue":"radial-gradient(circle at 85% 15%, rgba(60,140,255,0.55), rgba(0,0,0,0) 60%), linear-gradient(135deg, #0A1830, #0F0F11 75%)"}
AVC={"orange":"#FF5500","purple":"#9B5CFF","teal":"#2BC8C8","red":"#FF3B45","gold":"#FFC53D","blue":"#3C8CFF"}
PL=[("ZeVS",2890,10,"1.62","27.4",71,"gold","PC"),("Shadow",2744,10,"1.48","25.1",66,"purple","MOBILE"),("ke1ze_dad",2610,10,"1.41","24.8",64,"red","PC"),
("Frost",2455,10,"1.37","23.9",61,"teal","MOBILE"),("NeoN",2390,10,"1.33","23.1",60,"blue","MOBILE"),("Vortex",2302,10,"1.30","22.6",58,"orange","PC"),
("Kairo",2241,10,"1.28","22.0",59,"purple","MOBILE"),("Mamba",2190,10,"1.25","21.4",57,"red","MOBILE"),("Rush",2104,10,"1.22","21.0",55,"teal","PC"),("Ace",2011,10,"1.20","20.3",56,"blue","MOBILE")]
ME=("ke1ze",1650,7,"1.24","18.6",56,"orange","MOBILE",128)
def ava(size,color,radius=None):
    r=radius if radius is not None else round(size*0.24)
    return f'<div style="width: {size}px; height: {size}px; box-sizing: border-box; border-radius: {r}px; border: 2px solid {color}; overflow: hidden; background: #0B0B0C; position: relative; display: flex; align-items: center; justify-content: center; flex-shrink: 0"><img src="{LOGO}" alt="" style="position: absolute; width: {round(size*0.8)}px; height: {round(size*0.8)}px; mix-blend-mode: screen; opacity: 0.45"><span style="position: relative; {FC}; font-size: {round(size*0.5)}px; font-weight: 700; line-height: 1; color: #8E8E95">?</span></div>'
def stat(v,l,c="#FFFFFF",fs=15):
    return f'<div style="display: flex; flex-direction: column; gap: 1px"><span style="{SA}; font-size: {fs}px; line-height: 1.1; color: {c}">{v}</span><span style="font-size: 10px; letter-spacing: 1px; color: rgba(255,255,255,0.45)">{l}</span></div>'
def tabs(items,act):
    return '<div style="display: flex; gap: 4px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; padding: 3px">'+"".join(f'<span style="flex: 1; text-align: center; {FC}; font-size: 12px; font-weight: 700; letter-spacing: 1px; padding: 7px 10px; border-radius: 9px; {"background: #FF5500; color: #0B0B0C" if t==act else "color: rgba(255,255,255,0.55)"}">{t}</span>' for t in items)+'</div>'
def nav_r():
    n=nav()
    n=n.replace('color: #FF5500; padding: 0"><span style="position: absolute; top: 0; left: 50%; width: 26px; height: 3px; margin-left: -13px; border-radius: 0 0 3px 3px; background: #FF5500; box-shadow: 0 0 12px #FF5500"></span><svg width="25" height="25" viewBox="0 0 24 24" aria-hidden="true" style="filter: drop-shadow(0 0 6px rgba(255,85,0,0.6))">','color: #6E6E78; padding: 0"><svg width="25" height="25" viewBox="0 0 24 24" aria-hidden="true" style="">',1)
    n=n.replace('font-weight: 700; letter-spacing: 1px; text-shadow: 0 0 12px rgba(255,85,0,0.7); ">ПРОФИЛЬ','font-weight: 700; letter-spacing: 1px; ">ПРОФИЛЬ')
    n=n.replace(' aria-current="page"','')
    a='color: #6E6E78; padding: 0"><svg width="25" height="25" viewBox="0 0 24 24" aria-hidden="true" style="">'+ICON["trophy"]
    n=n.replace(a,'color: #FF5500; padding: 0"><span style="position: absolute; top: 0; left: 50%; width: 26px; height: 3px; margin-left: -13px; border-radius: 0 0 3px 3px; background: #FF5500; box-shadow: 0 0 12px #FF5500"></span><svg width="25" height="25" viewBox="0 0 24 24" aria-hidden="true" style="filter: drop-shadow(0 0 6px rgba(255,85,0,0.6))">'+ICON["trophy"],1)
    n=n.replace('letter-spacing: 1px; ">РЕЙТИНГ','letter-spacing: 1px; text-shadow: 0 0 12px rgba(255,85,0,0.7); ">РЕЙТИНГ')
    n=n.replace('<button type="button" style="position: relative; flex: 1; height: 72px; border: 0; background: transparent; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px; color: #FF5500','<button type="button" aria-current="page" style="position: relative; flex: 1; height: 72px; border: 0; background: transparent; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px; color: #FF5500')
    return n
NAV=nav_r()
HEAD=f'''<div style="display: flex; align-items: center; justify-content: space-between"><div style="display: flex; flex-direction: column; gap: 2px"><span style="{FC}; font-size: 28px; font-weight: 700; color: #FFFFFF">Рейтинг</span><span style="font-size: 13px; color: rgba(255,255,255,0.5)">Сезон 1 · до конца 12 дней</span></div>
<button type="button" aria-label="Поиск игрока" style="width: 44px; height: 44px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.10); background: rgba(255,255,255,0.05); display: flex; align-items: center; justify-content: center"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="#FFFFFF" stroke-width="2"></circle><path d="M16 16l4.5 4.5" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"></path></svg></button></div>
{tabs(["СЕЗОН","НЕДЕЛЯ","ДРУЗЬЯ"],"СЕЗОН")}
<div style="display: flex; gap: 8px">{"".join(f'<span style="{FC}; font-size: 12px; font-weight: 700; letter-spacing: 1px; padding: 6px 14px; border-radius: 999px; {"background: rgba(255,85,0,0.16); border: 1px solid rgba(255,85,0,0.6); color: #FF9A5C" if t=="ВСЕ" else "border: 1px solid rgba(255,255,255,0.10); color: rgba(255,255,255,0.55)"}">{t}</span>' for t in ("ВСЕ","MOBILE","PC"))}</div>'''
def wrap(name,title,inner,h,me_bar):
    return f'''<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<title>Clutch — рейтинг, {title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
{FONTS}
<style>
body{{margin:0}}
a{{color:#FF7A33}}a:hover{{color:#FF9A5C}}
</style>
</helmet>
<div style="width: 390px; height: {h}px; position: relative; overflow: hidden; background: #070708; font-family: system-ui, sans-serif">
<div aria-hidden="true" style="position: absolute; left: -60px; top: -100px; width: 520px; height: 520px; border-radius: 50%; background: radial-gradient(circle, rgba(255,85,0,0.26), rgba(255,85,0,0) 62%)"></div>
<div style="position: relative; padding: 24px 20px 220px; display: flex; flex-direction: column; gap: 14px">
{HEAD}
{inner}
</div>
<div style="position: absolute; left: 12px; right: 12px; bottom: 116px; z-index: 55">{me_bar}</div>
{NAV}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":390,"height":{h}}}}}'>
class Component extends DCLogic {{
renderVals() {{ return {{}}; }}
}}
</script>
</body>
</html>
'''
def me_bar():
    n,elo,l,kd,avg,wr,b,dev,rank=ME
    return f'''<div style="display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: 20px; background: linear-gradient(90deg, rgba(255,85,0,0.30), rgba(20,20,22,0.96) 55%); border: 1px solid rgba(255,85,0,0.6); box-shadow: 0 10px 30px rgba(0,0,0,0.6), 0 0 20px rgba(255,85,0,0.25); backdrop-filter: blur(16px)">
<span style="{SA}; font-size: 20px; color: #FF9A5C; width: 40px">#{rank}</span>{ava(40,AVC[b])}
<div style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column"><span style="{FC}; font-size: 15px; font-weight: 700; color: #FFFFFF">{n} · ты</span><span style="font-size: 11px; color: rgba(255,255,255,0.6); white-space: nowrap"><b style="color: #2BD46A">{kd}</b> K/D · <b style="color: #FFFFFF">{avg}</b> AVG · <b style="color: #FFFFFF">{wr}%</b></span></div>
<span style="{SA}; font-size: 20px; color: #FFFFFF">{elo}</span>{hx(l,36)}</div>'''
# ---------- R1 podium + rows with banner strip
def podium(p,place,h,col):
    n,elo,l,kd,avg,wr,b,dev=p
    crown='<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z" fill="#FFC53D"></path></svg>' if place==1 else ""
    return f'''<div style="flex: 1; display: flex; flex-direction: column; align-items: center; gap: 6px">
{crown}<div style="position: relative">{ava(64 if place==1 else 54,col,18)}<span style="position: absolute; left: 50%; bottom: -10px; transform: translateX(-50%); {SA}; font-size: 13px; color: #0B0B0C; background: {col}; border-radius: 999px; padding: 1px 9px">{place}</span></div>
<span style="{FC}; font-size: 14px; font-weight: 700; color: #FFFFFF; margin-top: 8px; max-width: 100px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap">{n}</span>
<div style="width: 100%; height: {h}px; border-radius: 18px 18px 6px 6px; position: relative; overflow: hidden; background: {BANNERS[b]}; border: 1px solid {col}66; display: flex; flex-direction: column; align-items: center; justify-content: flex-start; padding-top: 10px; gap: 4px; box-sizing: border-box">
{hx(l,34)}<span style="{SA}; font-size: 22px; color: #FFFFFF; line-height: 1">{elo}</span><span style="{FM}; font-size: 10px; color: rgba(255,255,255,0.6)">K/D {kd}</span></div></div>'''
def row1(i,p):
    n,elo,l,kd,avg,wr,b,dev=p
    return f'''<div style="position: relative; overflow: hidden; border-radius: 20px; {GL}; display: flex; align-items: center; gap: 12px; padding: 10px 12px 10px 14px">
<div aria-hidden="true" style="position: absolute; left: 0; top: 0; bottom: 0; width: 55%; background: {BANNERS[b]}; opacity: 0.55; -webkit-mask-image: linear-gradient(90deg, #000, transparent); mask-image: linear-gradient(90deg, #000, transparent)"></div>
<span style="position: relative; {SA}; font-size: 18px; color: rgba(255,255,255,0.55); width: 22px">{i}</span>
<div style="position: relative">{ava(44,AVC[b])}</div>
<div style="position: relative; flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px"><span style="{FC}; font-size: 15px; font-weight: 700; color: #FFFFFF">{n}</span><span style="font-size: 11px; color: rgba(255,255,255,0.55); white-space: nowrap"><b style="color: #2BD46A">{kd}</b> K/D · <b style="color: #FFFFFF">{avg}</b> AVG · <b style="color: #FFFFFF">{wr}%</b></span></div>
<div style="position: relative; display: flex; flex-direction: column; align-items: flex-end"><span style="{SA}; font-size: 19px; color: #FFFFFF; line-height: 1">{elo}</span><span style="font-size: 10px; letter-spacing: 1px; color: rgba(255,255,255,0.45)">ELO</span></div>
<div style="position: relative">{hx(l,38)}</div></div>'''
R1=f'''<div style="display: flex; align-items: flex-end; gap: 10px; margin-top: 18px">{podium(PL[1],2,118,SILV)}{podium(PL[0],1,150,GOLD)}{podium(PL[2],3,100,BRONZE)}</div>
<div style="display: flex; flex-direction: column; gap: 8px">{"".join(row1(i+4,p) for i,p in enumerate(PL[3:10]))}</div>'''
open(f"{P}/RatingPodium.dc.html","w").write(wrap("RatingPodium","вариант 1 — пьедестал",R1,1290,me_bar()))
# ---------- R2 banner cards
def card2(i,p,big=False):
    n,elo,l,kd,avg,wr,b,dev=p
    col={1:GOLD,2:SILV,3:BRONZE}.get(i,"rgba(255,255,255,0.12)")
    rk=f'<span style="{SA}; font-size: {44 if big else 30}px; line-height: 1; color: {col if i<=3 else "rgba(255,255,255,0.35)"}; text-shadow: 0 2px 12px rgba(0,0,0,0.6)">#{i}</span>'
    return f'''<div style="border-radius: 22px; overflow: hidden; border: 1px solid {col if i<=3 else "rgba(255,255,255,0.10)"}; background: #141416; box-shadow: 0 10px 30px rgba(0,0,0,0.4){", 0 0 24px rgba(255,197,61,0.25)" if i==1 else ""}">
<div style="height: {78 if big else 56}px; position: relative; background: {BANNERS[b]}; padding: 10px 14px; box-sizing: border-box; display: flex; justify-content: space-between; align-items: flex-start"><img src="{LOGO}" alt="" style="position: absolute; right: -16px; top: -24px; width: 120px; height: 120px; mix-blend-mode: screen; opacity: 0.10">{rk}<span style="position: relative; {FM}; font-size: 10px; color: rgba(255,255,255,0.6); background: rgba(0,0,0,0.35); padding: 3px 7px; border-radius: 6px">{dev}</span></div>
<div style="display: flex; align-items: flex-end; gap: 12px; padding: 0 14px 12px; margin-top: -{28 if big else 22}px; position: relative">
<div style="box-shadow: 0 0 0 4px #141416; border-radius: 16px">{ava(60 if big else 48,AVC[b],16)}</div>
<div style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 6px; padding-bottom: 2px"><span style="{FC}; font-size: {19 if big else 16}px; font-weight: 700; color: #FFFFFF">{n}</span>
<div style="display: flex; gap: 14px">{stat(elo,"ELO","#FFFFFF",17)}{stat(kd,"K/D","#2BD46A")}{stat(avg,"AVG")}{stat(str(wr)+"%","WIN")}</div></div>
{hx(l,46 if big else 40)}</div></div>'''
R2="".join(card2(i+1,p,i==0) for i,p in enumerate(PL[:7]))
open(f"{P}/RatingCards.dc.html","w").write(wrap("RatingCards","вариант 2 — карточки с баннерами",f'<div style="display: flex; flex-direction: column; gap: 10px">{R2}</div>',1300,me_bar()))
# ---------- R3 table
def row3(i,p):
    n,elo,l,kd,avg,wr,b,dev=p
    col={1:GOLD,2:SILV,3:BRONZE}.get(i,"rgba(255,255,255,0.45)")
    return f'''<div style="display: grid; grid-template-columns: 22px minmax(0, 1fr) 32px 42px 34px 34px; align-items: center; gap: 8px; padding: 9px 8px; border-radius: 16px; position: relative; overflow: hidden; {"background: linear-gradient(90deg, rgba(255,197,61,0.14), rgba(255,255,255,0.02))" if i==1 else ""}">
<span style="{SA}; font-size: 17px; color: {col}; text-align: center">{i}</span>
<div style="display: flex; align-items: center; gap: 9px; min-width: 0"><div style="position: relative; width: 34px; height: 34px; flex-shrink: 0"><div aria-hidden="true" style="position: absolute; inset: -3px; border-radius: 12px; background: {BANNERS[b]}"></div><div style="position: relative">{ava(34,AVC[b],10)}</div></div><div style="display: flex; flex-direction: column; min-width: 0"><span style="{FC}; font-size: 14px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{n}</span><span style="{FM}; font-size: 9.5px; color: rgba(255,255,255,0.4)">{dev}</span></div></div>
<div style="display: flex; justify-content: center">{hx(l,30)}</div>
<span style="{SA}; font-size: 15px; color: #FFFFFF; text-align: right">{elo}</span>
<span style="{SA}; font-size: 14px; color: #2BD46A; text-align: right">{kd}</span>
<span style="{SA}; font-size: 14px; color: #FFFFFF; text-align: right">{wr}%</span></div>'''
hdr=f'<div style="display: grid; grid-template-columns: 22px minmax(0, 1fr) 32px 42px 34px 34px; gap: 8px; padding: 0 8px; {FM}; font-size: 10px; letter-spacing: 1px; color: rgba(255,255,255,0.4)"><span style="text-align: center">#</span><span>ИГРОК</span><span style="text-align: center">LVL</span><span style="text-align: right">ELO</span><span style="text-align: right">K/D</span><span style="text-align: right">WIN</span></div>'
TOP1=PL[0]
hero=f'''<div style="border-radius: 24px; overflow: hidden; position: relative; background: {BANNERS[TOP1[6]]}; border: 1px solid rgba(255,197,61,0.55); box-shadow: 0 0 30px rgba(255,197,61,0.2); padding: 16px">
<img src="{LOGO}" alt="" style="position: absolute; right: -30px; top: -30px; width: 190px; height: 190px; mix-blend-mode: screen; opacity: 0.12">
<div style="position: relative; display: flex; align-items: center; gap: 14px">{ava(72,GOLD,20)}
<div style="flex-grow: 1; display: flex; flex-direction: column; gap: 4px"><span style="{FC}; font-size: 11px; font-weight: 700; letter-spacing: 2px; color: {GOLD}">ЛИДЕР СЕЗОНА</span><span style="{FC}; font-size: 24px; font-weight: 700; color: #FFFFFF; line-height: 1">{TOP1[0]}</span><span style="{SA}; font-size: 22px; color: #FFFFFF">{TOP1[1]} <span style="font-size: 12px; color: rgba(255,255,255,0.5)">ELO</span></span></div>{hx(10,54)}</div>
<div style="position: relative; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); margin-top: 14px; padding-top: 12px; border-top: 1px solid rgba(255,255,255,0.12)">{stat(TOP1[3],"K/D","#2BD46A",18)}{stat(TOP1[4],"AVG","#FFFFFF",18)}{stat(str(TOP1[5])+"%","WIN","#FFFFFF",18)}</div></div>'''
R3=f'{hero}<div style="{GL}; border-radius: 24px; padding: 12px 4px 8px; display: flex; flex-direction: column; gap: 2px">{hdr}{"".join(row3(i+1,p) for i,p in enumerate(PL))}</div>'
open(f"{P}/RatingTable.dc.html","w").write(wrap("RatingTable","вариант 3 — таблица",R3,1290,me_bar()))
d=json.load(open(f"{P}/canvas.json"))
for i,(n,t,h) in enumerate([("RatingPodium","Рейтинг · 1 пьедестал",1290),("RatingCards","Рейтинг · 2 карточки с баннерами",1300),("RatingTable","Рейтинг · 3 таблица",1290)]):
    d['boards'][n+'.dc.html']={"x":i*470,"y":6520,"w":390,"h":h,"title":t}
    if n+'.dc.html' not in d['order']: d['order'].append(n+'.dc.html')
d['notes']['ratingTitle']={"x":0,"y":6260,"text":"Рейтинг — 3 варианта","kind":"title1","maxW":1330}
json.dump(d,open(f"{P}/canvas.json","w"),ensure_ascii=False)
print('ok')
