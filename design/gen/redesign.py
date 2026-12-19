import json
exec(open('/home/claude/gen/cases.py').read().split("GRID=")[0])   # brings HERO (limited case), helpers, icons
exec(open('/home/claude/gen/catalog.py').read())
P="/home/claude/clutch-bg/project"
# ---- tokens (FACEIT-like graphite + orange) ----
BG="#0D0D0F"; S1="#151518"; S2="#1C1C20"; S3="#26262C"; BD="rgba(255,255,255,0.07)"; TX="#F4F4F5"; TX2="#A1A1AA"; TX3="#6E6E78"; OR="#FF5500"
IN="font-family: 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
RC={"common":("Обычная","#9AA3B2"),"rare":("Редкая","#3D7BFF"),"epic":("Эпическая","#8B5CF6"),"legend":("Легендарная","#F5A623")}
FONTS_IN='<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Chakra+Petch:wght@500;600;700&family=JetBrains+Mono:wght@500;700&family=Saira+Condensed:wght@600;700;800&family=Russo+One&display=swap" rel="stylesheet">'
AV='<svg viewBox="0 0 40 40" aria-hidden="true" style="width: 100%; height: 100%; display: block"><rect width="40" height="40" fill="#24242A"></rect><circle cx="20" cy="16" r="6.5" fill="#3A3A42"></circle><path d="M8 36c1.5-7 6.5-10.5 12-10.5S30.5 29 32 36z" fill="#3A3A42"></path></svg>'
def coinp(n,fs=15,c=TX): return f'<span style="display: inline-flex; align-items: center; gap: 6px; {IN}; font-size: {fs}px; font-weight: 600; color: {c}; white-space: nowrap">{coin(fs+1)}{n}</span>'
def fmt(n): return f"{n:,}".replace(","," ")
def item_tile(kind,idx,size=72):
    if kind=="f":
        u,n,r,p=CAT_FRAMES[idx]; inner=round(size*0.56); off=(size-inner)//2
        art=f'<div style="position: absolute; left: {off}px; top: {off}px; width: {inner}px; height: {inner}px; border-radius: 6px; overflow: hidden">{AV}</div><img src="{u}" alt="" style="position: absolute; inset: 0; width: {size}px; height: {size}px">'
    else:
        u,n,r,p=CAT_BANNERS[idx]
        art=f'<img src="{u}" alt="" style="position: absolute; left: 4px; right: 4px; top: 50%; height: {round(size*0.42)}px; width: calc(100% - 8px); transform: translateY(-50%); object-fit: cover; object-position: 85% center; border-radius: 4px">'
    col=RC[r][1]
    return f'<div title="{n}" style="position: relative; width: {size}px; height: {size}px; flex-shrink: 0; border-radius: 8px; overflow: hidden; background: linear-gradient(180deg, {S2}, {S1} 70%, {col}14); border: 1px solid {BD}">{art}<span style="position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: {col}"></span></div>'
CASES_R=[("Ember","Огненная коллекция",4500,[("f",5),("f",6),("b",2),("f",9)],"#FF5500"),
         ("Frost","Ледяная коллекция",5500,[("f",3),("f",0),("f",7),("b",0)],"#3D9BFF"),
         ("Neon","Неоновая коллекция",6500,[("f",9),("f",1),("b",1)],"#B45CFF"),
         ("Relic","Коллекция реликвий",9000,[("f",2),("f",8),("b",4)],"#F5A623"),
         ("Shadow","Тёмная коллекция",7500,[("f",4),("b",5),("b",3)],"#9AA3B2")]
def top_item(items):
    order={"legend":3,"epic":2,"rare":1,"common":0}
    return max(items,key=lambda it: order[(CAT_FRAMES if it[0]=="f" else CAT_BANNERS)[it[1]][2]])
RARBAR=f'<div style="display: flex; height: 3px; border-radius: 2px; overflow: hidden; gap: 2px"><span style="flex: 55; background: {RC["common"][1]}"></span><span style="flex: 28; background: {RC["rare"][1]}"></span><span style="flex: 13; background: {RC["epic"][1]}"></span><span style="flex: 4; background: {RC["legend"][1]}"></span></div>'
BTN=lambda t,h=40,w="auto": f'<span style="display: inline-flex; align-items: center; justify-content: center; height: {h}px; padding: 0 18px; width: {w}; box-sizing: border-box; border-radius: 10px; background: {OR}; color: #FFFFFF; {IN}; font-size: 14px; font-weight: 600">{t}</span>'
GHOST=lambda t,h=40: f'<span style="display: inline-flex; align-items: center; justify-content: center; height: {h}px; padding: 0 16px; border-radius: 10px; border: 1px solid {S3}; color: {TX}; {IN}; font-size: 14px; font-weight: 500">{t}</span>'
# ---- Variant 1: collection row card ----
def card_v1(c):
    name,sub,price,items,acc=c
    tiles="".join(item_tile(k,i,70) for k,i in items[:4])
    return f'''<div style="background: {S1}; border: 1px solid {BD}; border-radius: 14px; padding: 14px; display: flex; flex-direction: column; gap: 12px">
<div style="display: flex; align-items: flex-start; justify-content: space-between; gap: 10px"><div style="display: flex; flex-direction: column; gap: 3px; min-width: 0"><span style="display: flex; align-items: center; gap: 8px; {IN}; font-size: 17px; font-weight: 600; color: {TX}"><span style="width: 3px; height: 14px; border-radius: 2px; background: {acc}"></span>{name}</span><span style="{IN}; font-size: 13px; color: {TX2}">{sub} · {len(items)} предмета</span></div>{coinp(fmt(price))}</div>
<div style="display: flex; gap: 8px">{tiles}</div>
<div style="display: flex; flex-direction: column; gap: 6px">{RARBAR}<div style="display: flex; justify-content: space-between; {IN}; font-size: 12px; color: {TX3}"><span>Шанс легендарной — 4%</span><span>Дубликат → 2 000 монет</span></div></div>
<div style="display: flex; gap: 8px">{GHOST("Содержимое")}<span style="flex: 1; display: flex">{BTN("Открыть",40,"100%")}</span></div></div>'''
# ---- Variant 2: Steam-like tile (2 columns) ----
def big_preview(kind,idx,h=128):
    if kind=="f":
        u=CAT_FRAMES[idx][0]
        return f'<div style="position: relative; width: 104px; height: 104px"><div style="position: absolute; left: 22px; top: 22px; width: 60px; height: 60px; border-radius: 10px; overflow: hidden">{AV}</div><img src="{u}" alt="" style="position: absolute; inset: 0; width: 104px; height: 104px"></div>'
    u=CAT_BANNERS[idx][0]
    return f'<img src="{u}" alt="" style="width: 150px; height: 60px; object-fit: cover; object-position: 85% center; border-radius: 6px; border: 1px solid {BD}">'
def card_v2(c):
    name,sub,price,items,acc=c
    k,i=top_item(items); r=(CAT_FRAMES if k=="f" else CAT_BANNERS)[i][2]
    return f'''<div style="background: {S1}; border: 1px solid {BD}; border-radius: 12px; overflow: hidden; display: flex; flex-direction: column">
<div style="position: relative; height: 132px; background: linear-gradient(180deg, {S2}, {S1}); display: flex; align-items: center; justify-content: center; border-bottom: 1px solid {BD}">
<span style="position: absolute; left: 0; right: 0; top: 0; height: 2px; background: {acc}"></span>
<div aria-hidden="true" style="position: absolute; inset: 0; background-image: linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px); background-size: 16px 16px"></div>
<div style="position: relative">{big_preview(k,i)}</div>
<span style="position: absolute; right: 8px; top: 10px; {IN}; font-size: 11px; font-weight: 600; color: {TX2}; background: rgba(0,0,0,0.45); border: 1px solid {BD}; border-radius: 6px; padding: 2px 6px">{len(items)} шт</span>
<span style="position: absolute; left: 8px; bottom: 8px; display: inline-flex; align-items: center; gap: 5px; {IN}; font-size: 11px; font-weight: 500; color: {RC[r][1]}"><span style="width: 6px; height: 6px; border-radius: 50%; background: {RC[r][1]}"></span>{RC[r][0]}</span></div>
<div style="padding: 11px 12px 12px; display: flex; flex-direction: column; gap: 8px">
<div style="display: flex; flex-direction: column; gap: 2px"><span style="{IN}; font-size: 15px; font-weight: 600; color: {TX}">{name}</span><span style="{IN}; font-size: 12px; color: {TX2}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{sub}</span></div>
<div style="display: flex; align-items: center; justify-content: space-between">{coinp(fmt(price),14)}<span style="display: inline-flex; align-items: center; height: 32px; padding: 0 12px; border-radius: 8px; background: {OR}; color: #FFFFFF; {IN}; font-size: 13px; font-weight: 600">Открыть</span></div></div></div>'''
def head(title,sub):
    return f'''<div style="display: flex; align-items: center; gap: 12px"><span style="width: 40px; height: 40px; border-radius: 10px; background: {S1}; border: 1px solid {BD}; display: flex; align-items: center; justify-content: center"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="{TX}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></span>
<div style="flex-grow: 1; display: flex; flex-direction: column; gap: 2px"><span style="{IN}; font-size: 20px; font-weight: 600; color: {TX}">{title}</span><span style="{IN}; font-size: 13px; color: {TX2}">{sub}</span></div>
<span style="display: inline-flex; align-items: center; gap: 6px; height: 36px; padding: 0 12px; border-radius: 10px; background: {S1}; border: 1px solid {BD}">{coinp("5 853",14)}</span></div>'''
def sec2(t,r=""): return f'<div style="display: flex; align-items: baseline; justify-content: space-between; margin-top: 6px"><span style="{IN}; font-size: 15px; font-weight: 600; color: {TX}">{t}</span><span style="{IN}; font-size: 13px; color: {TX2}">{r}</span></div>'
def board(fname,title,H,body,x,y,bt):
    html=f'''<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><title>{title}</title><script src="./support.js"></script></head>
<body><x-dc><helmet>{FONTS_IN}<style>img[src*="dadc7e09f421"]{{filter: grayscale(1) brightness(2.6) contrast(1.35) !important}} body{{margin:0}} {FLOATCSS}</style></helmet>
<div style="width: 390px; height: {H}px; position: relative; overflow: hidden; background: {BG}; {IN}">
<div style="position: relative; padding: 20px 16px 32px; display: flex; flex-direction: column; gap: 12px">{body}</div></div></x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":390,"height":{H}}}}}'>
class Component extends DCLogic {{ renderVals() {{ return {{}}; }} }}
</script></body></html>'''
    open(f"{P}/{fname}","w").write(html)
    d=json.load(open(f"{P}/canvas.json"))
    d['boards'][fname]={"x":x,"y":y,"w":390,"h":H,"title":bt}
    if fname not in d['order']: d['order'].append(fname)
    json.dump(d,open(f"{P}/canvas.json","w"),ensure_ascii=False)
Y=14200
LIMITED=f'<div style="display: flex; flex-direction: column; gap: 6px"><span style="{IN}; font-size: 12px; color: {TX3}">Лимитированный кейс — без изменений</span>{HERO}</div>'
B1=f'''{head("Кейсы","Открываются за Clutch Coins")}{LIMITED}{sec2("Коллекции","5 кейсов")}{"".join(card_v1(c) for c in CASES_R[:3])}'''
board("CaseCardV1.dc.html","Кейсы · вариант 1",1300,B1,0,Y,"Обычный кейс · вариант 1 (коллекция)")
B2=f'''{head("Кейсы","Открываются за Clutch Coins")}{LIMITED}{sec2("Коллекции","5 кейсов")}<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px">{"".join(card_v2(c) for c in CASES_R)}<div style="border: 1px dashed {S3}; border-radius: 12px; display: flex; align-items: center; justify-content: center; {IN}; font-size: 13px; color: {TX3}; min-height: 200px">Скоро новые</div></div>'''
board("CaseCardV2.dc.html","Кейсы · вариант 2",1300,B2,470,Y,"Обычный кейс · вариант 2 (плитки инвентаря)")
# ---- Result screens ----
IT=("f",6); u,n,r,p=CAT_FRAMES[6]; rcol=RC[r][1]
def frame_big(sz):
    inner=round(sz*0.6); off=(sz-inner)//2
    return f'<div style="position: relative; width: {sz}px; height: {sz}px"><div style="position: absolute; left: {off}px; top: {off}px; width: {inner}px; height: {inner}px; border-radius: 14px; overflow: hidden">{AV}</div><img src="{u}" alt="" style="position: absolute; inset: 0; width: {sz}px; height: {sz}px"></div>'
CHECK=f'<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#1F3B2C"></circle><path d="M7.5 12.5l3 3 6-6.5" fill="none" stroke="#3DD68C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg>'
BACKDROP=f'''<div aria-hidden="true" style="position: absolute; inset: 0; padding: 20px 16px; display: flex; flex-direction: column; gap: 12px; opacity: 0.35; filter: blur(2px)">{head("Кейс Ember","Огненная коллекция")}<div style="height: 220px; border-radius: 14px; background: {S1}; border: 1px solid {BD}"></div><div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px">{"".join(item_tile(k,i,78) for k,i in CASES_R[0][3])}</div></div>'''
R1=f'''<div style="width: 390px; height: 844px; position: relative; overflow: hidden; background: {BG}; {IN}">{BACKDROP}
<div style="position: absolute; inset: 0; background: rgba(8,8,10,0.78)"></div>
<div role="dialog" aria-label="Получен предмет" style="position: absolute; left: 20px; right: 20px; top: 92px; background: {S1}; border: 1px solid {BD}; border-radius: 16px; overflow: hidden">
<div style="position: relative; height: 290px; background: radial-gradient(circle at 50% 50%, {rcol}12, rgba(0,0,0,0) 60%), {S2}; display: flex; align-items: center; justify-content: center; border-bottom: 2px solid {rcol}">{frame_big(210)}
<span style="position: absolute; left: 14px; top: 14px; {IN}; font-size: 12px; color: {TX2}">Кейс Ember</span></div>
<div style="padding: 18px 20px 20px; display: flex; flex-direction: column; gap: 10px">
<div style="display: flex; flex-direction: column; gap: 4px"><span style="{IN}; font-size: 22px; font-weight: 600; color: {TX}">{n}</span><span style="display: flex; align-items: center; gap: 8px; {IN}; font-size: 13px; color: {TX2}">Рамка для аватара<span style="width: 3px; height: 3px; border-radius: 50%; background: {TX3}"></span><span style="display: inline-flex; align-items: center; gap: 5px; color: {rcol}; font-weight: 500"><span style="width: 6px; height: 6px; border-radius: 50%; background: {rcol}"></span>{RC[r][0]}</span></span></div>
<span style="{IN}; font-size: 14px; line-height: 1.5; color: {TX2}">Отображается вокруг аватара в профиле, рейтинге и лобби.</span>
<span style="display: flex; align-items: center; gap: 8px; {IN}; font-size: 13px; font-weight: 500; color: #3DD68C">{CHECK}Добавлено в инвентарь</span>
<div style="display: flex; flex-direction: column; gap: 8px; margin-top: 6px">{BTN("Готово",48,"100%")}<span style="display: flex; align-items: center; justify-content: center; height: 44px; border-radius: 10px; {IN}; font-size: 14px; font-weight: 500; color: {TX2}">В инвентарь</span></div></div></div>
<span style="position: absolute; left: 0; right: 0; bottom: 26px; text-align: center; {IN}; font-size: 12px; color: {TX3}">Появление: затемнение 200 мс, карточка — fade + сдвиг 8 px, 240 мс</span></div>'''
def kv(k,v): return f'<div style="display: flex; justify-content: space-between; gap: 12px; padding: 11px 0; border-top: 1px solid {BD}"><span style="{IN}; font-size: 13px; color: {TX3}">{k}</span><span style="{IN}; font-size: 13px; font-weight: 500; color: {TX}; text-align: right">{v}</span></div>'
R2=f'''<div style="width: 390px; height: 844px; position: relative; overflow: hidden; background: {BG}; {IN}">
<div style="position: relative; padding: 18px 16px 20px; height: 100%; box-sizing: border-box; display: flex; flex-direction: column; gap: 14px">
<div style="display: flex; align-items: center; justify-content: space-between"><span style="width: 40px; height: 40px; border-radius: 10px; background: {S1}; border: 1px solid {BD}; display: flex; align-items: center; justify-content: center"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="{TX}" stroke-width="2.2" stroke-linecap="round"></path></svg></span><span style="{IN}; font-size: 15px; font-weight: 600; color: {TX}">Новый предмет</span><span style="width: 40px"></span></div>
<div style="position: relative; height: 330px; border-radius: 14px; background: radial-gradient(circle at 50% 50%, {rcol}10, rgba(0,0,0,0) 62%), {S1}; border: 1px solid {BD}; display: flex; align-items: center; justify-content: center">
<div aria-hidden="true" style="position: absolute; inset: 0; border-radius: 14px; background-image: linear-gradient(rgba(255,255,255,0.022) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.022) 1px, transparent 1px); background-size: 20px 20px"></div>
<div style="position: relative">{frame_big(230)}</div>
<span style="position: absolute; left: 12px; bottom: 12px; display: inline-flex; align-items: center; gap: 6px; height: 26px; padding: 0 10px; border-radius: 7px; background: rgba(0,0,0,0.5); border: 1px solid {BD}; {IN}; font-size: 12px; font-weight: 500; color: {rcol}"><span style="width: 6px; height: 6px; border-radius: 50%; background: {rcol}"></span>{RC[r][0]}</span></div>
<div style="display: flex; flex-direction: column; gap: 4px; margin-top: 2px"><span style="{IN}; font-size: 24px; font-weight: 600; color: {TX}">{n}</span><span style="{IN}; font-size: 14px; color: {TX2}">Рамка для аватара · из кейса Ember</span></div>
<div style="display: flex; flex-direction: column">{kv("Категория","Рамка")}{kv("Редкость",f'<span style="color: {rcol}">{RC[r][0]}</span>')}{kv("Где видно","Профиль, рейтинг, лобби")}{kv("Статус",f'<span style="display: inline-flex; align-items: center; gap: 6px; color: #3DD68C">{CHECK}В инвентаре</span>')}</div>
<div style="flex-grow: 1"></div>
<div style="display: flex; gap: 10px">{GHOST("В инвентарь",48).replace("padding: 0 16px","padding: 0 16px; flex: 1")}<span style="flex: 1.3; display: flex">{BTN("Готово",48,"100%")}</span></div></div></div>'''
def rboard(fname,title,inner,x,bt):
    html=f'''<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><title>{title}</title><script src="./support.js"></script></head>
<body><x-dc><helmet>{FONTS_IN}<style>img[src*="dadc7e09f421"]{{filter: grayscale(1) brightness(2.6) contrast(1.35) !important}} body{{margin:0}}</style></helmet>
{inner}</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":390,"height":844}}}}'>
class Component extends DCLogic {{ renderVals() {{ return {{}}; }} }}
</script></body></html>'''
    open(f"{P}/{fname}","w").write(html)
    d=json.load(open(f"{P}/canvas.json"))
    d['boards'][fname]={"x":x,"y":Y,"w":390,"h":844,"title":bt}
    if fname not in d['order']: d['order'].append(fname)
    json.dump(d,open(f"{P}/canvas.json","w"),ensure_ascii=False)
rboard("ResultV1.dc.html","Результат · вариант 1",R1,940,"Результат · вариант 1 (карточка поверх)")
rboard("ResultV2.dc.html","Результат · вариант 2",R2,1410,"Результат · вариант 2 (экран предмета)")
d=json.load(open(f"{P}/canvas.json"))
d['notes']['redesignTitle']={"x":0,"y":Y-260,"text":"Редизайн обычных кейсов · варианты","kind":"title1","maxW":1800}
json.dump(d,open(f"{P}/canvas.json","w"),ensure_ascii=False)
print("ok")
