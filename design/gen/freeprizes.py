import json
exec(open('/home/claude/gen/shop.py').read().split("H=1820")[0])
exec(open('/home/claude/gen/icons.py').read())
COINR=lambda s=14: coin(s)
FIRE='<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4-3 5-3 9a3 3 0 0 0 6 0c0-1-.4-2-1-3 3 1 5 4 5 7a7 7 0 0 1-14 0c0-6 7-8 7-13z" fill="#FF7A33"></path></svg>'
CLOCK='<svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"></circle><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path></svg>'
CHEV='<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></path></svg>'
BACK='<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></path></svg>'
CHECK2='<svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#0B0B0C" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"></path></svg>'
LOCK='<svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="2"></rect><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="2"></path></svg>'
CHECK9=CHECK2.replace('width="12" height="12"','width="9" height="9"')
GL="background: linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02)); border: 1px solid rgba(255,255,255,0.09); box-shadow: inset 0 1px 0 rgba(255,255,255,0.08)"
def sec(title,right=""): return f'<div style="display: flex; align-items: center; justify-content: space-between; margin-top: 4px"><span style="{FC}; font-size: 13px; font-weight: 700; letter-spacing: 3px; color: rgba(255,255,255,0.6)">{title}</span>{right}</div>'
def pill(txt,col="#FF9A5C",bg="rgba(255,122,51,0.12)",bd="rgba(255,122,51,0.35)"): return f'<span style="display: inline-flex; align-items: center; gap: 5px; padding: 4px 9px; border-radius: 999px; background: {bg}; border: 1px solid {bd}; {FC}; font-size: 11.5px; font-weight: 700; color: {col}; white-space: nowrap">{txt}</span>'
AMT=[25,50,75,100,150,200]
TODAY=3
def day_cell(d,amt):
    st="done" if d<TODAY else ("today" if d==TODAY else "lock")
    if st=="done":
        box=f"background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07)"
        top=''
        art=f'<span style="opacity: 0.45">{coin(30)}</span>'; ac="rgba(255,255,255,0.4)"; bottom=f'<span style="display: inline-flex; align-items: center; gap: 3px; {FC}; font-size: 10px; font-weight: 700; letter-spacing: 0.5px; color: #2BD46A"><span style="width: 13px; height: 13px; border-radius: 50%; background: #2BD46A; display: inline-flex; align-items: center; justify-content: center">{CHECK9}</span>ЗАБРАНО</span>'
    elif st=="today":
        box="background: radial-gradient(circle at 50% 30%, rgba(255,85,0,0.35), rgba(255,85,0,0.05) 70%); border: 1.5px solid #FF5500; box-shadow: 0 0 22px rgba(255,85,0,0.35), inset 0 1px 0 rgba(255,255,255,0.12)"
        top=""; art=coin(36); ac="#FFFFFF"; bottom=f'<span style="{FC}; font-size: 10px; font-weight: 700; letter-spacing: 1px; color: #0B0B0C; background: #FF5500; border-radius: 6px; padding: 2px 7px">ЗАБРАТЬ</span>'
    else:
        box="background: rgba(255,255,255,0.025); border: 1px dashed rgba(255,255,255,0.10)"
        top=f'<span style="position: absolute; top: 7px; right: 7px">{LOCK}</span>'; art=f'<span style="opacity: 0.35; filter: grayscale(0.6)">{coin(30)}</span>'; ac="rgba(255,255,255,0.45)"; bottom=f'<span style="{FC}; font-size: 10px; font-weight: 700; letter-spacing: 1px; color: rgba(255,255,255,0.3)">ДЕНЬ {d}</span>'
    lab=f'<span style="{FC}; font-size: 10px; font-weight: 700; letter-spacing: 1.5px; color: {"#FF9A5C" if st=="today" else "rgba(255,255,255,0.45)"}">{"СЕГОДНЯ" if st=="today" else f"ДЕНЬ {d}"}</span>' if st!="lock" else '<span style="height: 12px"></span>'
    return f'<div style="position: relative; height: 112px; border-radius: 16px; {box}; display: flex; flex-direction: column; align-items: center; justify-content: space-between; padding: 9px 4px 9px">{top}{lab}{art}<span style="{SA}; font-size: 18px; line-height: 1; color: {ac}">+{amt}</span>{bottom}</div>'
def day7(wide=True):
    return f'''<div style="grid-column: span 2; position: relative; overflow: hidden; height: 112px; border-radius: 16px; background: radial-gradient(circle at 25% 50%, rgba(255,197,61,0.25), rgba(255,197,61,0) 60%), linear-gradient(120deg, #1E1406, #0F0F11); border: 1px solid rgba(255,197,61,0.5); box-shadow: inset 0 1px 0 rgba(255,255,255,0.08); display: flex; align-items: center; gap: 10px; padding: 0 12px">
<span style="position: absolute; top: 7px; right: 8px">{LOCK}</span>
{case_art(70)}
<div style="display: flex; flex-direction: column; gap: 3px"><span style="{FC}; font-size: 10px; font-weight: 700; letter-spacing: 1.5px; color: #FFC53D">ДЕНЬ 7</span><span style="{RU}; font-size: 18px; color: #FFFFFF; letter-spacing: 1px">КЕЙС</span><span style="font-size: 11px; color: rgba(255,255,255,0.5)">Главный приз недели</span></div></div>'''
def daily_grid():
    cells="".join(day_cell(i+1,a) for i,a in enumerate(AMT))
    return f'''<div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 7px">{cells}{day7()}</div>'''
def daily_head():
    return sec("ЕЖЕДНЕВНАЯ НАГРАДА", pill(FIRE+"СЕРИЯ 3 ДНЯ"))
CLAIM=f'<button type="button" style="height: 54px; border-radius: 16px; border: 0; background: linear-gradient(180deg, #FF7A33, #FF5500); box-shadow: 0 8px 24px rgba(255,85,0,0.35), inset 0 1px 0 rgba(255,255,255,0.35); color: #0B0B0C; {FC}; font-size: 16px; font-weight: 700; letter-spacing: 1.5px; display: flex; align-items: center; justify-content: center; gap: 8px">ЗАБРАТЬ +75 {coin(20)}</button>'
NEXT=f'<div style="display: flex; align-items: center; justify-content: center; gap: 6px; font-size: 12px; color: rgba(255,255,255,0.45)">{CLOCK}Пропустишь день — серия начнётся с 1-го дня</div>'
SPIN=f'<button type="button" style="height: 58px; border-radius: 18px; border: 0; background: linear-gradient(180deg, #FF7A33, #FF5500); box-shadow: 0 8px 24px rgba(255,85,0,0.3), inset 0 1px 0 rgba(255,255,255,0.3); color: #0B0B0C; {RU}; font-size: 19px; letter-spacing: 2px; display: flex; align-items: center; justify-content: center; gap: 10px">КРУТИТЬ<span style="{FC}; font-size: 12px; font-weight: 700; letter-spacing: 1px; background: rgba(0,0,0,0.18); border-radius: 8px; padding: 3px 8px">1 БЕСПЛАТНО</span></button>'
def tries(n=1,tot=3):
    dots="".join(f'<span style="width: 10px; height: 10px; border-radius: 50%; background: {"#FFC53D" if k<n else "rgba(255,255,255,0.12)"}; box-shadow: {"0 0 8px rgba(255,197,61,0.7)" if k<n else "none"}"></span>' for k in range(tot))
    return f'<div style="display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 12px; color: rgba(255,255,255,0.55)">Попытки {dots}<span>· +1 за каждые 3 матча</span></div>'
def defuse_card():
    return f'''<div style="position: relative; overflow: hidden; border-radius: 22px; padding: 16px; background: linear-gradient(140deg, #151314, #0E0E10 60%); border: 1px solid rgba(255,255,255,0.09); box-shadow: inset 0 1px 0 rgba(255,255,255,0.06); display: flex; align-items: center; gap: 12px">
<div style="width: 130px; flex-shrink: 0">{bomb(130)}</div>
<div style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><span style="{RU}; font-size: 16px; color: #FFFFFF; letter-spacing: 0.5px">РАЗМИНИРОВАНИЕ</span><span style="font-size: 12px; line-height: 1.4; color: rgba(255,255,255,0.6)">Перережь правильный провод — забери до <b style="color: #FFFFFF">300</b> монет</span>
<button type="button" style="align-self: flex-start; margin-top: 2px; height: 36px; padding: 0 16px; border-radius: 11px; border: 1px solid rgba(255,59,48,0.6); background: rgba(255,59,48,0.14); color: #FF6A60; {FC}; font-size: 13px; font-weight: 700; letter-spacing: 1.5px">ИГРАТЬ · 1/1</button></div></div>'''
def header(title,sub):
    return f'''<div style="display: flex; align-items: center; gap: 12px"><span style="width: 42px; height: 42px; border-radius: 12px; {GL}; display: flex; align-items: center; justify-content: center">{BACK}</span><div style="display: flex; flex-direction: column; gap: 2px; flex-grow: 1; min-width: 0"><span style="{RU}; font-size: 20px; line-height: 1.1; color: #FFFFFF; white-space: nowrap">{title}</span><span style="font-size: 12px; color: rgba(255,255,255,0.5); white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{sub}</span></div>
<div style="display: flex; align-items: center; gap: 7px; padding: 8px 12px; border-radius: 999px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.10); {SA}; font-size: 16px; color: #FFFFFF; white-space: nowrap; flex-shrink: 0">{coin(18)}5 853</div></div>'''
def page(fname,title,H,body,x,y,bt,nav=True):
    html=f'''<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><title>{title}</title><script src="./support.js"></script></head>
<body><x-dc><helmet>{FONTS2}<style>img[src*="dadc7e09f421"]{{filter: grayscale(1) brightness(2.6) contrast(1.35) !important}} body{{margin:0}} {FLOATCSS}</style></helmet>
<div style="width: 390px; height: {H}px; position: relative; overflow: hidden; background: #070708; font-family: system-ui, sans-serif">
<div aria-hidden="true" style="position: absolute; left: -100px; top: -140px; width: 600px; height: 600px; border-radius: 50%; background: radial-gradient(circle, rgba(255,85,0,0.18), rgba(255,85,0,0) 62%)"></div>
<div style="position: relative; padding: 22px 16px {120 if nav else 24}px; display: flex; flex-direction: column; gap: 14px">{body}</div>
{nav_shop() if nav else ""}
</div></x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":390,"height":{H}}}}}'>
class Component extends DCLogic {{ renderVals() {{ return {{}}; }} }}
</script></body></html>'''
    open(f"{P}/{fname}","w").write(html)
    d=json.load(open(f"{P}/canvas.json"))
    d['boards'][fname]={"x":x,"y":y,"w":390,"h":H,"title":bt}
    if fname not in d['order']: d['order'].append(fname)
    json.dump(d,open(f"{P}/canvas.json","w"),ensure_ascii=False)
Y=10800
# ---- Board 1: entry variants
def label(n,t): return f'<div style="display: flex; align-items: center; gap: 8px; margin-top: 10px"><span style="{FC}; font-size: 12px; font-weight: 700; color: #0B0B0C; background: #FF7A33; border-radius: 6px; padding: 1px 7px">{n}</span><span style="{FC}; font-size: 14px; font-weight: 700; letter-spacing: 1px; color: #FFFFFF">{t}</span></div>'
E1=free_banner()
def tile(art,title,sub,accent,badge=""):
    return f'''<div style="flex: 1; min-width: 0; position: relative; height: 132px; border-radius: 20px; background: radial-gradient(circle at 50% 30%, {accent}1f, {accent}00 65%), #111113; border: 1px solid rgba(255,255,255,0.09); box-shadow: inset 0 1px 0 rgba(255,255,255,0.08); display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 6px; padding: 0 6px 10px">{badge}
<div style="flex-grow: 1; display: flex; align-items: center; justify-content: center">{art}</div><span style="{FC}; font-size: 12.5px; font-weight: 700; color: #FFFFFF; letter-spacing: 0.5px; text-align: center; line-height: 1.1">{title}</span><span style="font-size: 10.5px; color: {accent}; font-weight: 700">{sub}</span></div>'''
DOT='<span style="position: absolute; top: 8px; right: 8px; width: 10px; height: 10px; border-radius: 50%; background: #2BD46A; box-shadow: 0 0 8px #2BD46A"></span>'
E2=f'''<div style="display: flex; flex-direction: column; gap: 10px"><div style="display: flex; align-items: center; justify-content: space-between"><span style="{RU}; font-size: 20px; color: #FFFFFF">БЕСПЛАТНО</span><span style="font-size: 12px; color: rgba(255,255,255,0.5)">Обновится через 14:22</span></div>
<div style="display: flex; gap: 8px">{tile(coin(46),"Награда дня","День 3 из 7","#FF7A33",DOT)}{tile(wheel(70),"Рулетка","1 попытка","#FFC53D",DOT)}{tile('<div style="width: 92px">'+bomb(92)+'</div>',"Разминиро&shy;вание","1 попытка","#FF3B45",DOT)}</div></div>'''
E3=f'''<div style="position: relative; overflow: hidden; border-radius: 26px; padding: 18px 16px 16px; background: linear-gradient(180deg, #161414, #0C0C0E); border: 1px solid rgba(255,255,255,0.09); display: flex; flex-direction: column; align-items: center; gap: 10px">
<div aria-hidden="true" style="position: absolute; left: 50%; top: 0; width: 220px; height: 180px; margin-left: -110px; background: linear-gradient(180deg, rgba(255,140,40,0.22), rgba(255,140,40,0)); clip-path: polygon(38% 0, 62% 0, 100% 100%, 0 100%)"></div>
<div style="position: relative">{case_art(130)}</div>
<span style="position: relative; {RU}; font-size: 22px; color: #FFFFFF; letter-spacing: 1px">БЕСПЛАТНЫЕ ПРИЗЫ</span>
<div style="position: relative; display: flex; gap: 6px">{pill("Награда дня")}{pill("Рулетка","#FFD66B","rgba(255,197,61,0.10)","rgba(255,197,61,0.35)")}{pill("Разминирование","#FF6A60","rgba(255,59,48,0.10)","rgba(255,59,48,0.35)")}</div>
<button type="button" style="position: relative; width: 100%; height: 50px; border-radius: 15px; border: 0; background: linear-gradient(180deg, #FF7A33, #FF5500); box-shadow: 0 8px 22px rgba(255,85,0,0.35), inset 0 1px 0 rgba(255,255,255,0.35); color: #0B0B0C; {FC}; font-size: 15px; font-weight: 700; letter-spacing: 1.5px">ЗАБРАТЬ ПРИЗЫ · 3 ДОСТУПНО</button></div>'''
B1=f'''{TOP2}
{label(1,"Баннер вместо заголовка")}{E1}{SEARCH}
{label(2,"Три плитки")}{E2}
{label(3,"Витрина с кейсом")}{E3}'''
page("FreeEntry.dc.html","Clutch — вход в призы",940,B1,0,Y,"Призы · кнопка в магазине (3 варианта)",nav=False)
# ---- Board 2: prizes screen A (one feed)
BA=f'''{header("Бесплатные призы","Заходи каждый день")}
{daily_head()}{daily_grid()}{CLAIM}{NEXT}
{sec("РУЛЕТКА", pill("1 ПОПЫТКА","#FFD66B","rgba(255,197,61,0.10)","rgba(255,197,61,0.35)"))}
<div style="display: flex; justify-content: center; padding: 6px 0">{wheel(320)}</div>
{SPIN}{tries()}'''
page("FreePrizesA.dc.html","Clutch — призы A",1300,BA,470,Y,"Призы · вариант А (всё на одном экране)")
# ---- Board 3: prizes screen B (tabs, wheel tab)
def tabs(active):
    it=[("НАГРАДЫ",coin(16)),("РУЛЕТКА",'<span style="width: 8px; height: 8px; border-radius: 50%; background: #2BD46A"></span>')]
    return '<div style="display: flex; gap: 4px; padding: 4px; border-radius: 15px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08)">'+"".join(f'<span style="flex: 1; display: flex; align-items: center; justify-content: center; gap: 6px; height: 40px; border-radius: 11px; {FC}; font-size: 12px; font-weight: 700; letter-spacing: 1px; {"background: linear-gradient(180deg, #2A2A30, #18181C); color: #FFFFFF; box-shadow: inset 0 -2px 0 #FF5500" if t==active else "color: rgba(255,255,255,0.45)"}">{t}{ic if t!=active else ""}</span>' for t,ic in it)+'</div>'
def track():
    nodes=""
    for i in range(7):
        d=i+1; st="done" if d<TODAY else ("today" if d==TODAY else "lock")
        if d==7: art=case_art(40,False); ring="#FFC53D"
        else: art=f'<span style="{"opacity: 0.4" if st!="today" else ""}">{coin(26 if st=="today" else 22)}</span>'; ring="#FF5500" if st=="today" else ("#2BD46A" if st=="done" else "rgba(255,255,255,0.14)")
        sz=54 if (st=="today" or d==7) else 44
        nodes+=f'<div style="display: flex; flex-direction: column; align-items: center; gap: 4px; z-index: 1"><div style="width: {sz}px; height: {sz}px; border-radius: 50%; background: #111113; border: 2px solid {ring}; box-shadow: {"0 0 16px rgba(255,85,0,0.6)" if st=="today" else "none"}; display: flex; align-items: center; justify-content: center">{art}</div><span style="{FC}; font-size: 10px; font-weight: 700; color: {"#FF9A5C" if st=="today" else "rgba(255,255,255,0.4)"}">{"СЕГОДНЯ" if st=="today" else ("+"+str(AMT[i]) if d<7 else "КЕЙС")}</span></div>'
    return f'<div style="position: relative; display: flex; align-items: flex-start; justify-content: space-between; padding: 14px 10px 12px; border-radius: 20px; {GL}"><div aria-hidden="true" style="position: absolute; left: 30px; right: 30px; top: 40px; height: 4px; border-radius: 2px; background: linear-gradient(90deg, #2BD46A 0%, #2BD46A 28%, #FF5500 36%, rgba(255,255,255,0.10) 40%)"></div>{nodes}</div>'
WINS=[("ZeVS","КЕЙС","#FF7A33"),("lucid","500","#FFC53D"),("Amae","РАМКА","#9FE3FF"),("mysa","100","#FFFFFF")]
feed="".join(f'<div style="display: flex; align-items: center; gap: 10px; padding: 9px 12px; border-radius: 14px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06)"><span style="width: 30px; height: 30px; border-radius: 9px; background: linear-gradient(160deg, #3A3A44, #121214); display: flex; align-items: center; justify-content: center; {SA}; font-size: 14px; color: #FFFFFF">{n[0]}</span><span style="flex-grow: 1; font-size: 13px; color: rgba(255,255,255,0.7)"><b style="color: #FFFFFF">{n}</b> выбил</span><span style="{SA}; font-size: 16px; color: {c}">{p}</span><span style="font-size: 11px; color: rgba(255,255,255,0.35)">{m} мин</span></div>' for (n,p,c),m in zip(WINS,[1,4,9,12]))
CH=[("25 монет","30%"),("50 монет","25%"),("100 монет","18%"),("Буст ×2","10%"),("200 монет","8%"),("Рамка","5%"),("500 монет","3%"),("Кейс","1%")]
chances='<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 6px">'+"".join(f'<div style="display: flex; justify-content: space-between; padding: 8px 11px; border-radius: 11px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); font-size: 12.5px; color: rgba(255,255,255,0.75)"><span>{a}</span><span style="{FM}; color: rgba(255,255,255,0.45)">{b}</span></div>' for a,b in CH)+'</div>'
BB=f'''{header("Бесплатные призы","3 приза доступно")}
{tabs("РУЛЕТКА")}
{sec("ЕЖЕДНЕВНАЯ НАГРАДА · ДОРОЖКА", pill(FIRE+"3 ДНЯ"))}{track()}
<div style="position: relative; display: flex; justify-content: center; padding: 14px 0 4px"><div aria-hidden="true" style="position: absolute; left: 50%; top: 50%; width: 420px; height: 420px; margin: -210px 0 0 -210px; border-radius: 50%; background: radial-gradient(circle, rgba(255,85,0,0.10), rgba(255,85,0,0) 60%)"></div>{wheel_serious(350, rot=-12)}</div>
{SPIN}{tries()}
{sec("ПОСЛЕДНИЕ ВЫИГРЫШИ")}<div style="display: flex; flex-direction: column; gap: 6px">{feed}</div>
{sec("ШАНСЫ")}{chances}'''
page("FreePrizesB.dc.html","Clutch — призы B",1420,BB,940,Y,"Призы · вариант Б (вкладки, рулетка крупно)")
# ---- Board 4: defuse game
cut='<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="6" r="3" fill="none" stroke="currentColor" stroke-width="2"></circle><circle cx="6" cy="18" r="3" fill="none" stroke="currentColor" stroke-width="2"></circle><path d="M8.5 7.5L20 18M8.5 16.5L20 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path></svg>'
btns='<div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; padding: 0 12px">'+"".join(f'<button type="button" aria-label="Перерезать {n} провод" style="height: 52px; border-radius: 12px; border: 1px solid {c}88; background: rgba(255,255,255,0.03); color: {c}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; {FC}; font-size: 10px; font-weight: 700; letter-spacing: 1px; ">{cut}РЕЗАТЬ</button>' for c,n in WIRES)+'</div>'
def res(win):
    if win: return f'<div style="flex: 1; border-radius: 18px; padding: 14px 10px; background: radial-gradient(circle at 50% 30%, rgba(43,212,106,0.25), rgba(43,212,106,0) 65%), #0F0F11; border: 1px solid rgba(43,212,106,0.5); display: flex; flex-direction: column; align-items: center; gap: 6px; text-align: center"><span style="{RU}; font-size: 15px; color: #2BD46A">РАЗМИНИРОВАНО</span><span style="display: flex; align-items: center; gap: 5px; {SA}; font-size: 22px; color: #FFFFFF">+150 {coin(20)}</span><span style="font-size: 11px; color: rgba(255,255,255,0.5)">Синий был верным</span></div>'
    return f'<div style="flex: 1; border-radius: 18px; padding: 14px 10px; background: radial-gradient(circle at 50% 30%, rgba(255,59,48,0.35), rgba(255,59,48,0) 65%), #0F0F11; border: 1px solid rgba(255,59,48,0.55); display: flex; flex-direction: column; align-items: center; gap: 6px; text-align: center"><span style="{RU}; font-size: 22px; color: #FF3B30">ВЗРЫВ</span><span style="font-size: 12px; color: rgba(255,255,255,0.7)">Утешительный приз <b style="color: #FFFFFF">+10</b></span><span style="font-size: 11px; color: rgba(255,255,255,0.5)">Новая бомба через 14:22</span></div>'
BD=f'''{header("Разминирование","1 попытка сегодня")}
<div style="position: relative; border-radius: 26px; padding: 22px 0 18px; background: linear-gradient(180deg, #121113, #0B0B0D); border: 1px solid rgba(255,255,255,0.08); display: flex; flex-direction: column; align-items: center; gap: 14px">
<span style="{FC}; font-size: 12px; font-weight: 700; letter-spacing: 3px; color: #FF6A60">ДО ВЗРЫВА</span>
<span style="{FM}; font-size: 44px; font-weight: 700; line-height: 1; color: #FF3B30; text-shadow: 0 0 10px rgba(255,59,48,0.6)">00:07</span>
<div style="width: 330px">{bomb(330, wires_len=120)}</div>
{btns}
<span style="font-size: 12.5px; line-height: 1.45; color: rgba(255,255,255,0.6); text-align: center; padding: 0 22px">Только один провод разминирует бомбу. Угадаешь — <b style="color: #FFFFFF">до 300 монет</b>, серия угадываний увеличивает приз</span></div>
{sec("ЛЕСЕНКА ПРИЗА")}
<div style="display: flex; gap: 6px">{"".join(f'<div style="flex: 1; padding: 10px 4px; border-radius: 13px; text-align: center; {"background: rgba(255,85,0,0.14); border: 1px solid #FF5500" if i==1 else "background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07)"}"><div style="{FC}; font-size: 10px; font-weight: 700; letter-spacing: 1px; color: rgba(255,255,255,0.45)">{l}</div><div style="{SA}; font-size: 18px; color: #FFFFFF">{v}</div></div>' for i,(l,v) in enumerate([("1-Я","100"),("2-Я ПОДРЯД","150"),("3-Я","200"),("4+","300")]))}</div>
{sec("ЧЕМ МОЖЕТ ЗАКОНЧИТЬСЯ")}<div style="display: flex; gap: 8px">{res(True)}{res(False)}</div>'''
page("FreeDefuse.dc.html","Clutch — разминирование",1160,BD,1410,Y,"Разминирование · отложено")
d=json.load(open(f"{P}/canvas.json"))
d['notes']['freeTitle']={"x":0,"y":Y-260,"text":"Бесплатные призы","kind":"title1","maxW":1800}
json.dump(d,open(f"{P}/canvas.json","w"),ensure_ascii=False)
print("ok")
