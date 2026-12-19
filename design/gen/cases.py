import json
exec(open('/home/claude/gen/freeprizes.py').read().split("Y=10800")[0])
CASES=[("crimson","Crimson",0,5000,"Рамки и баннеры"),("emerald","Emerald",0,5000,"Рамки и баннеры"),("cobalt","Cobalt",0,7500,"Цветной ник и рамки"),("violet","Violet",0,9000,"Редкие рамки"),("onyx","Onyx",0,12000,"Тёмная коллекция"),("ember","Ember",0,15000,"Огненная коллекция")]
def ccard(key,name,stars,coins,sub,sz=150):
    c=CASE_COLORS[key]
    return f'''<div style="position: relative; overflow: hidden; border-radius: 20px; padding: 12px 10px 12px; background: radial-gradient(circle at 50% 38%, {c['pat']}2e, {c['pat']}00 60%), #101012; border: 1px solid rgba(255,255,255,0.08); box-shadow: inset 0 1px 0 rgba(255,255,255,0.06); display: flex; flex-direction: column; align-items: center; gap: 6px">
<div style="height: 124px; display: flex; align-items: center; justify-content: center">{case3d(sz,key)}</div>
<span style="{RU}; font-size: 15px; letter-spacing: 1px; color: #FFFFFF">{name.upper()}</span>
<span style="font-size: 11px; color: rgba(255,255,255,0.5)">{sub}</span>
<div style="display: flex; gap: 6px; margin-top: 2px"><span style="display: inline-flex; align-items: center; gap: 5px; padding: 5px 10px; border-radius: 9px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.10); {SA}; font-size: 15px; color: #FFFFFF">{coin(14)}{f"{coins:,}".replace(","," ")}</span></div></div>'''
HERO=f'''<div style="position: relative; overflow: hidden; border-radius: 28px; padding: 18px 16px 18px; background: radial-gradient(circle at 50% 42%, rgba(242,194,74,0.28), rgba(242,194,74,0) 55%), linear-gradient(180deg, #17130C, #0C0C0E); border: 1px solid rgba(242,194,74,0.45); display: flex; flex-direction: column; align-items: center; gap: 8px">
<div aria-hidden="true" style="position: absolute; left: 50%; top: 0; width: 260px; height: 230px; margin-left: -130px; background: linear-gradient(180deg, rgba(255,220,140,0.20), rgba(255,220,140,0)); clip-path: polygon(40% 0, 60% 0, 100% 100%, 0 100%)"></div>
<div style="position: relative; display: flex; align-items: center; justify-content: space-between; width: 100%"><span style="{FC}; font-size: 11px; font-weight: 700; letter-spacing: 2px; color: #F2C24A">ЛЕГЕНДАРНЫЙ</span><span style="{FC}; font-size: 11px; font-weight: 700; letter-spacing: 1px; color: rgba(255,255,255,0.55)">ОСТАЛОСЬ 3 ДНЯ</span></div>
<div style="position: relative; height: 200px; display: flex; align-items: center; justify-content: center"><span class="floatcase" style="display: block; line-height: 0">{case3d(250,"gold")}</span></div>
<span style="position: relative; {RU}; font-size: 24px; letter-spacing: 2px; color: #FFFFFF">GOLD CASE</span>
<span style="position: relative; font-size: 12.5px; color: rgba(255,255,255,0.6); text-align: center">Золотые рамки, анимированные баннеры, шанс на Premium</span>
<button type="button" style="position: relative; width: 100%; height: 52px; margin-top: 4px; border-radius: 15px; border: 0; background: linear-gradient(180deg, #FFD66B, #E0A21A); color: #2A1A00; {FC}; font-size: 15px; font-weight: 700; letter-spacing: 1px; display: flex; align-items: center; justify-content: center; gap: 8px">ОТКРЫТЬ · 25 000{coin(17)}</button>
<span style="position: relative; font-size: 12px; color: #FF9A5C; font-weight: 700">Что внутри ›</span></div>'''
GRID='<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px">'+"".join(ccard(*x) for x in CASES)+'</div>'
BODY=f'''{header("Кейсы","7 кейсов · открываются за Clutch Coins")}
{HERO}
{sec("ВСЕ КЕЙСЫ", '<span style="font-size: 12px; color: rgba(255,255,255,0.5)">Сортировка: цена</span>')}
{GRID}'''
Y=12500
page("CasesScreen.dc.html","Clutch — кейсы",1420,BODY,0,Y,"Кейсы · экран")
# colorway sheet
sheet='<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px">'+"".join(f'<div style="display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 14px 6px; border-radius: 18px; background: #0F0F11; border: 1px solid rgba(255,255,255,0.07)">{case3d(160,k)}<span style="{FC}; font-size: 13px; font-weight: 700; letter-spacing: 2px; color: {CASE_COLORS[k]["pat"]}">{CASE_COLORS[k]["name"]}</span></div>' for k in CASE_COLORS)+'</div>'
page("CasesSheet.dc.html","Clutch — кейсы, расцветки",900,f'<span style="{FC}; font-size: 12px; font-weight: 700; letter-spacing: 3px; color: #FF7A33">СТИЛЬ КЕЙСОВ</span><span style="{FC}; font-size: 28px; font-weight: 700; color: #FFFFFF; margin-top: -6px">7 расцветок</span>{sheet}',470,Y,"Кейсы · расцветки",nav=False)
d=json.load(open(f"{P}/canvas.json"))
d['notes']['casesTitle']={"x":0,"y":Y-260,"text":"Кейсы","kind":"title1","maxW":1800}
json.dump(d,open(f"{P}/canvas.json","w"),ensure_ascii=False)
print("ok")
