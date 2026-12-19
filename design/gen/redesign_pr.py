import json, re
exec(open('/home/claude/gen/redesign.py').read().split("# ---- Variant 1")[0])
exec(open('/home/claude/gen/rating2.py').read().split("H=1860")[0])
_r=open('/home/claude/gen/redesign.py').read(); exec("def board("+_r.split("def board(")[1].split("\nY=14200")[0])
P="/home/claude/clutch-bg/project"
GREEN="#3DD68C"; RED="#F2555A"
MED={1:"#E8B53A",2:"#B8BEC8",3:"#C9804A"}

def lvl(n,size=40):
    b=hx(n,size)
    b=re.sub(r'filter: drop-shadow\([^)]*\)','',b)
    b=re.sub(r'text-shadow: [^;"]*;?','',b)
    b=b.replace(SA, IN+"; font-weight: 700")
    return b
def lg(kind,size=18): return league(kind,size,False)
def ico(path,size=18,stroke=TX2):
    return f'<svg width="{size}" height="{size}" viewBox="0 0 24 24" aria-hidden="true"><path d="{path}" fill="none" stroke="{stroke}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path></svg>'
BELL="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0"
GEAR="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 13.5l1.6 1.2-2 3.4-1.9-.7a7 7 0 0 1-2 1.2L14.8 21h-4l-.3-2.4a7 7 0 0 1-2-1.2l-1.9.7-2-3.4 1.6-1.2a7 7 0 0 1 0-2.4L4.6 9.9l2-3.4 1.9.7a7 7 0 0 1 2-1.2L10.8 3.6h4l.3 2.4a7 7 0 0 1 2 1.2l1.9-.7 2 3.4-1.6 1.2a7 7 0 0 1 0 2.4z"
SEARCH="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4"
COPY="M9 9h10v10H9zM5 15V5h10"
def ibtn(path,label): return f'<span role="button" aria-label="{label}" style="width: 40px; height: 40px; border-radius: 10px; background: {S1}; border: 1px solid {BD}; display: flex; align-items: center; justify-content: center; flex-shrink: 0">{ico(path,18,TX)}</span>'
VCHK=f'<span role="img" aria-label="Подтверждён" style="width: 16px; height: 16px; border-radius: 50%; background: {OR}; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0"><svg width="10" height="10" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"></path></svg></span>'
def chip(inner): return f'<span style="display: inline-flex; align-items: center; gap: 6px; height: 26px; padding: 0 9px; border-radius: 7px; background: {S2}; border: 1px solid {BD}; {IN}; font-size: 12px; font-weight: 500; color: {TX}; white-space: nowrap">{inner}</span>'
ROLE=chip(f'<span style="width: 6px; height: 6px; border-radius: 2px; background: {OR}"></span>PRO')
LEAGUECHIP=chip(f'{lg("default",16)}Лига Default')
def label(t): return f'<span style="{IN}; font-size: 12px; color: {TX3}">{t}</span>'
def sec(t,r=""): return f'<div style="display: flex; align-items: baseline; justify-content: space-between; margin-top: 8px"><span style="{IN}; font-size: 16px; font-weight: 600; color: {TX}">{t}</span><span style="{IN}; font-size: 13px; color: {TX2}">{r}</span></div>'
CARD=f"background: {S1}; border: 1px solid {BD}; border-radius: 14px"
BANNER_U=CAT_BANNERS[0][0]
def sq_av(sz,r=None,border=None):
    r=r if r is not None else round(sz*0.18)
    b=f"border: {border};" if border else ""
    return f'<div style="width: {sz}px; height: {sz}px; border-radius: {r}px; overflow: hidden; flex-shrink: 0; box-sizing: border-box; {b} background: #24242A">{AV}</div>'
def ini_av(sz,ini,col):
    return f'<div style="width: {sz}px; height: {sz}px; border-radius: {round(sz*0.2)}px; flex-shrink: 0; background: {S3}; border: 1px solid {BD}; box-sizing: border-box; display: flex; align-items: center; justify-content: center; position: relative; overflow: hidden"><span style="position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: {col}"></span><span style="{IN}; font-size: {round(sz*0.42)}px; font-weight: 600; color: {TX2}">{ini}</span></div>'
def seg(items,act,h=34):
    return f'<div style="display: flex; gap: 2px; padding: 3px; border-radius: 10px; background: {S1}; border: 1px solid {BD}">'+"".join(f'<span style="flex: 1; display: flex; align-items: center; justify-content: center; gap: 6px; height: {h}px; border-radius: 8px; {IN}; font-size: 13px; font-weight: {600 if t==act else 500}; color: {TX if t==act else TX2}; {"background: "+S3 if t==act else ""}">{t}</span>' for t in items)+'</div>'
def pill(items,act):
    return '<div style="display: flex; gap: 4px">'+"".join(f'<span style="{IN}; font-size: 12px; font-weight: 500; padding: 5px 9px; border-radius: 7px; color: {TX if t==act else TX3}; {"background: "+S3 if t==act else ""}">{t}</span>' for t in items)+'</div>'

# ---- data ----
ELO_PTS=[1380,1402,1395,1420,1441,1430,1455,1478,1470,1496,1512,1505,1530,1548,1539,1561,1580,1572,1598,1620,1611,1633,1652,1644,1668,1690,1722,1701,1676,1650]
MAPS=[("Rust",18,"1.54",69),("Breeze",6,"1.58",83),("Zone 9",4,"1.40",100),("Province",3,"1.29",100),("Sandstone",11,"1.12",45)]
MATCHES=[(True,"Zone 9","16 : 8","18/16/1","+20","Сегодня, 23:25"),(True,"Breeze","16 : 12","25/14/2","+20","Сегодня, 22:33"),(False,"Rust","11 : 16","27/18/5","−25","Вчера, 23:27"),(True,"Breeze","16 : 14","22/10/1","+23","Вчера, 20:56"),(True,"Province","16 : 9","10/7/3","+20","15.12, 01:25")]
def line_chart(w=326,h=130,pts=ELO_PTS):
    lo,hi=min(pts)-20,max(pts)+20
    xs=[i*(w/(len(pts)-1)) for i in range(len(pts))]; ys=[h-(p-lo)/(hi-lo)*h for p in pts]
    poly=" ".join(f"{x:.1f},{y:.1f}" for x,y in zip(xs,ys))
    grid="".join(f'<line x1="0" x2="{w}" y1="{h*k/4:.1f}" y2="{h*k/4:.1f}" stroke="rgba(255,255,255,0.05)" stroke-width="1"></line>' for k in range(5))
    pk=pts.index(max(pts))
    return f'''<svg width="{w}" height="{h}" viewBox="0 0 {w} {h}" aria-label="График ELO за 30 дней" role="img" style="display: block; overflow: visible">{grid}
<defs><linearGradient id="ar1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{OR}" stop-opacity="0.14"></stop><stop offset="1" stop-color="{OR}" stop-opacity="0"></stop></linearGradient></defs>
<polygon points="0,{h} {poly} {w},{h}" fill="url(#ar1)"></polygon><polyline points="{poly}" fill="none" stroke="{OR}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"></polyline>
<circle cx="{xs[pk]:.1f}" cy="{ys[pk]:.1f}" r="3.5" fill="{BG}" stroke="{TX}" stroke-width="1.5"></circle><circle cx="{xs[-1]:.1f}" cy="{ys[-1]:.1f}" r="4" fill="{OR}"></circle></svg>'''
def bars_chart(w=326,h=96):
    d=[20,23,-25,20,20,18,-22,21,25,-19,20,22,-24,-20,21,19,23,20,-21,24,20,22,-18,20,25,21,-23,20,20,23]
    n=len(d); bw=w/n; mid=h/2
    out="".join(f'<rect x="{i*bw+1.5:.1f}" y="{mid-v/25*mid*0.9 if v>0 else mid:.1f}" width="{bw-3:.1f}" height="{abs(v)/25*mid*0.9:.1f}" rx="1.5" fill="{GREEN if v>0 else RED}" opacity="0.85"></rect>' for i,v in enumerate(d))
    return f'<svg width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img" aria-label="ELO за каждый из последних 30 матчей" style="display: block"><line x1="0" x2="{w}" y1="{mid}" y2="{mid}" stroke="rgba(255,255,255,0.08)"></line>{out}</svg>'
def prog(frac,h=6): return f'<div style="height: {h}px; border-radius: 3px; background: {S3}; overflow: hidden"><div style="width: {frac*100:.0f}%; height: 100%; background: {OR}; border-radius: 3px"></div></div>'

# ================= PROFILE V1 — cards =================
TOPP=f'''<div style="display: flex; align-items: center; gap: 10px"><img src="{LOGO}" alt="Логотип Clutch" style="width: 30px; height: 30px; mix-blend-mode: screen"><span style="flex-grow: 1; {IN}; font-size: 20px; font-weight: 600; color: {TX}">Профиль</span>{ibtn(BELL,"Уведомления")}{ibtn(GEAR,"Настройки")}</div>'''
IDCARD=f'''<div style="{CARD}; overflow: hidden">
<div style="position: relative; height: 104px"><img src="{BANNER_U}" alt="Баннер профиля" style="width: 100%; height: 100%; object-fit: cover; object-position: 80% center; display: block"><div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(21,21,24,0) 40%, {S1})"></div></div>
<div style="position: relative; padding: 0 16px 16px">
<div style="position: absolute; left: 16px; top: -40px">{sq_av(80,14,"3px solid "+S1)}</div>
<div style="position: absolute; right: 12px; top: -10px">{lvl(7,46)}</div>
<div style="padding-top: 48px; display: flex; flex-direction: column; gap: 4px">
<div style="display: flex; align-items: center; gap: 7px"><span style="{IN}; font-size: 21px; font-weight: 600; color: {TX}">ke1ze</span>{VCHK}</div>
<span style="display: flex; align-items: center; gap: 6px; {IN}; font-size: 13px; color: {TX2}">ID 177003915 {ico(COPY,14,TX3)}<span style="width: 3px; height: 3px; border-radius: 50%; background: {TX3}"></span>Mobile</span>
<div style="display: flex; gap: 6px; margin-top: 8px">{ROLE}{LEAGUECHIP}</div></div></div></div>'''
ELOCARD=f'''<div style="{CARD}; padding: 16px; display: flex; flex-direction: column; gap: 12px">
<div style="display: flex; align-items: flex-end; justify-content: space-between"><div style="display: flex; flex-direction: column; gap: 2px">{label("ELO")}<span style="{IN}; font-size: 34px; font-weight: 700; letter-spacing: -0.5px; color: {TX}; line-height: 1.05">1 650</span></div><span style="{IN}; font-size: 13px; font-weight: 500; color: {GREEN}; padding-bottom: 4px">+25 сегодня</span></div>
{prog(0.8)}
<div style="display: flex; justify-content: space-between; {IN}; font-size: 12px; color: {TX3}"><span>Уровень 7 · 1 451</span><span style="color: {TX2}">ещё 50 до 8 уровня</span><span>1 700</span></div></div>'''
def stile(l,v,c=TX): return f'<div style="{CARD}; border-radius: 12px; padding: 12px; display: flex; flex-direction: column; gap: 4px">{label(l)}<span style="{IN}; font-size: 20px; font-weight: 600; color: {c}">{v}</span></div>'
STATS1=f'<div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px">{stile("K/D","1.24")}{stile("Винрейт","56%")}{stile("AVG","18.6")}{stile("Матчи","248")}{stile("Победы","139")}{stile("Серия","W5",GREEN)}</div>'
CHART1=f'''<div style="{CARD}; padding: 16px; display: flex; flex-direction: column; gap: 14px">
<div style="display: flex; align-items: center; justify-content: space-between"><span style="{IN}; font-size: 15px; font-weight: 600; color: {TX}">История ELO</span>{pill(["7 д","30 д","Всё"],"30 д")}</div>
<div style="display: flex; align-items: baseline; gap: 8px"><span style="{IN}; font-size: 22px; font-weight: 600; color: {TX}">1 650</span><span style="{IN}; font-size: 13px; color: {GREEN}">+270 за 30 дней</span></div>
{line_chart()}
<div style="display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid {BD}; padding-top: 12px">{"".join(f'<div style="display: flex; flex-direction: column; gap: 2px">{label(a)}<span style="{IN}; font-size: 15px; font-weight: 600; color: {TX}">{b}</span></div>' for a,b in [("Минимум","1 380"),("Пик","1 722"),("Матчей","30")])}</div></div>'''
def maprow1(m):
    n,c,kd,wr=m; col=GREEN if wr>=60 else (TX if wr>=50 else RED)
    return f'''<div style="display: flex; flex-direction: column; gap: 8px; padding: 12px 0; border-top: 1px solid {BD}">
<div style="display: flex; align-items: baseline; justify-content: space-between"><div style="display: flex; flex-direction: column; gap: 2px"><span style="{IN}; font-size: 15px; font-weight: 600; color: {TX}">{n}</span><span style="{IN}; font-size: 12px; color: {TX3}">{c} матчей · K/D {kd}</span></div><span style="{IN}; font-size: 15px; font-weight: 600; color: {col}">{wr}%</span></div>
<div style="height: 3px; border-radius: 2px; background: {S3}"><div style="width: {wr}%; height: 100%; border-radius: 2px; background: {col if wr<60 else TX2}"></div></div></div>'''
MAPS1=f'<div style="{CARD}; padding: 4px 16px 6px">'+"".join(maprow1(m) for m in MAPS[:4]).replace(f"border-top: 1px solid {BD}","border-top: none",1)+'</div>'
def mrow1(m):
    w,mp,sc,kda,elo,ago=m; c=GREEN if w else RED
    return f'''<div style="display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-top: 1px solid {BD}">
<span style="width: 3px; align-self: stretch; border-radius: 2px; background: {c}"></span>
<div style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"><span style="{IN}; font-size: 14px; font-weight: 600; color: {TX}">{mp}</span><span style="{IN}; font-size: 12px; color: {TX3}">{ago}</span></div>
<div style="display: flex; flex-direction: column; align-items: flex-end; gap: 2px"><span style="{IN}; font-size: 14px; font-weight: 600; color: {TX}">{sc}</span><span style="{IN}; font-size: 12px; color: {TX3}">{kda}</span></div>
<span style="width: 40px; text-align: right; {IN}; font-size: 14px; font-weight: 600; color: {c}">{elo}</span></div>'''
MATCH1=f'<div style="{CARD}; overflow: hidden">'+"".join(mrow1(m) for m in MATCHES).replace(f"border-top: 1px solid {BD}","border-top: none",1)+f'</div>{GHOST("Вся история",44).replace("padding: 0 16px","padding: 0 16px; width: 100%; box-sizing: border-box")}'
PV1=TOPP+IDCARD+ELOCARD+sec("Статистика","248 матчей")+STATS1+CHART1+sec("Карты","Все карты")+MAPS1+sec("Последние матчи","W4 · L1")+MATCH1

# ================= PROFILE V2 — dense, table-like =================
HERO2=f'''<div style="position: relative; margin: -20px -16px 0; height: 236px; overflow: hidden">
<img src="{BANNER_U}" alt="Баннер профиля" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 80% center">
<div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(13,13,15,0.35), rgba(13,13,15,0.2) 30%, {BG} 92%)"></div>
<div style="position: absolute; left: 16px; right: 16px; top: 18px; display: flex; justify-content: space-between"><span style="{IN}; font-size: 15px; font-weight: 600; color: {TX}">Профиль</span><div style="display: flex; gap: 8px">{ibtn(BELL,"Уведомления").replace(S1,"rgba(13,13,15,0.6)")}{ibtn(GEAR,"Настройки").replace(S1,"rgba(13,13,15,0.6)")}</div></div>
<div style="position: absolute; left: 16px; right: 16px; bottom: 6px; display: flex; align-items: flex-end; gap: 14px">{sq_av(88,12,"1px solid rgba(255,255,255,0.14)")}
<div style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; padding-bottom: 4px">
<div style="display: flex; align-items: center; gap: 7px"><span style="{IN}; font-size: 22px; font-weight: 700; color: {TX}">ke1ze</span>{VCHK}</div>
<span style="{IN}; font-size: 13px; color: {TX2}">ID 177003915 · Mobile</span>
<div style="display: flex; gap: 6px; margin-top: 4px">{ROLE}{chip(lg("default",16)+"Default")}</div></div>
<div style="padding-bottom: 2px">{lvl(7,50)}</div></div></div>'''
def kcol(l,v,sub="",c=TX): return f'<div style="flex: 1; padding: 12px 10px; display: flex; flex-direction: column; gap: 3px; border-left: 1px solid {BD}">{label(l)}<span style="{IN}; font-size: 18px; font-weight: 600; color: {c}">{v}</span>{f"<span style=\"{IN}; font-size: 11px; color: {GREEN}\">{sub}</span>" if sub else ""}</div>'
STRIP=f'<div style="{CARD}; display: flex; overflow: hidden">'+(kcol("ELO","1 650","+25")+kcol("K/D","1.24")+kcol("Винрейт","56%")+kcol("Матчи","248")).replace(f"border-left: 1px solid {BD}","border-left: none",1)+'</div>'
segs="".join(f'<span style="flex: 1; height: 6px; border-radius: 2px; background: {OR if i<6 else S3}; position: relative; overflow: hidden">{f"<span style=\"position: absolute; left: 0; top: 0; bottom: 0; width: 80%; background: {OR}\"></span>" if i==6 else ""}</span>' for i in range(10))
LEVEL2=f'''<div style="{CARD}; padding: 14px 16px; display: flex; flex-direction: column; gap: 10px">
<div style="display: flex; justify-content: space-between; {IN}; font-size: 13px"><span style="color: {TX}; font-weight: 600">Уровень 7</span><span style="color: {TX2}">ещё 50 ELO до 8</span></div>
<div style="display: flex; gap: 3px">{segs}</div>
<div style="display: flex; justify-content: space-between; {IN}; font-size: 11px; color: {TX3}"><span>1</span><span>5</span><span>10</span></div></div>'''
CHART2=f'''<div style="{CARD}; padding: 14px 16px; display: flex; flex-direction: column; gap: 12px">
<div style="display: flex; align-items: center; justify-content: space-between"><div style="display: flex; flex-direction: column; gap: 2px"><span style="{IN}; font-size: 15px; font-weight: 600; color: {TX}">ELO за последние 30 матчей</span><span style="{IN}; font-size: 12px; color: {TX3}">21 победа · 9 поражений · <span style="color: {GREEN}">+270</span></span></div></div>
{bars_chart()}</div>'''
TH=lambda cols: '<div style="display: flex; align-items: center; gap: 8px; padding: 10px 14px; border-bottom: 1px solid '+BD+'">'+"".join(f'<span style="{IN}; font-size: 11px; font-weight: 500; color: {TX3}; {st}">{t}</span>' for t,st in cols)+'</div>'
def mrow2(m):
    w,mp,sc,kda,elo,ago=m; c=GREEN if w else RED
    return f'''<div style="display: flex; align-items: center; gap: 8px; padding: 11px 14px; border-bottom: 1px solid {BD}">
<span style="width: 22px; height: 22px; border-radius: 6px; background: {c}22; color: {c}; {IN}; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex-shrink: 0">{"W" if w else "L"}</span>
<div style="flex: 1.4; min-width: 0; display: flex; flex-direction: column; gap: 1px"><span style="{IN}; font-size: 14px; font-weight: 600; color: {TX}">{mp}</span><span style="{IN}; font-size: 11px; color: {TX3}">{ago}</span></div>
<span style="flex: 1; {IN}; font-size: 13px; color: {TX}">{sc}</span><span style="flex: 1; {IN}; font-size: 13px; color: {TX2}">{kda}</span>
<span style="width: 36px; text-align: right; {IN}; font-size: 13px; font-weight: 600; color: {c}">{elo}</span></div>'''
MT2=f'<div style="{CARD}; overflow: hidden">'+TH([("","width: 22px"),("Карта","flex: 1.4"),("Счёт","flex: 1"),("K/D/A","flex: 1"),("ELO","width: 36px; text-align: right")])+"".join(mrow2(m) for m in MATCHES)+f'<div style="display: flex; align-items: center; justify-content: center; height: 44px; {IN}; font-size: 13px; font-weight: 500; color: {TX2}">Вся история</div></div>'
def maprow2(m):
    n,c,kd,wr=m; col=GREEN if wr>=60 else (TX if wr>=50 else RED)
    return f'<div style="display: flex; align-items: center; gap: 8px; padding: 11px 14px; border-bottom: 1px solid {BD}"><span style="flex: 1.4; {IN}; font-size: 14px; font-weight: 600; color: {TX}">{n}</span><span style="flex: 1; {IN}; font-size: 13px; color: {TX2}">{c}</span><span style="flex: 1; {IN}; font-size: 13px; color: {TX2}">{kd}</span><span style="width: 44px; text-align: right; {IN}; font-size: 13px; font-weight: 600; color: {col}">{wr}%</span></div>'
MAPS2=f'<div style="{CARD}; overflow: hidden">'+TH([("Карта","flex: 1.4"),("Матчи","flex: 1"),("K/D","flex: 1"),("Винрейт","width: 44px; text-align: right")])+"".join(maprow2(m) for m in MAPS)+'</div>'
PV2=HERO2+STRIP+LEVEL2+sec("Динамика")+CHART2+sec("Последние матчи","W4 · L1")+MT2+sec("Карты")+MAPS2

# ================= RATING shared =================
RHEAD=f'''<div style="display: flex; align-items: center; gap: 10px"><div style="flex-grow: 1; display: flex; flex-direction: column; gap: 2px"><span style="{IN}; font-size: 24px; font-weight: 700; color: {TX}">Рейтинг</span><span style="{IN}; font-size: 13px; color: {TX2}">Сезон 1 · до конца 12 дней</span></div>{ibtn(SEARCH,"Поиск игрока")}</div>'''
LEAGUES=f'<div style="display: flex; gap: 2px; padding: 3px; border-radius: 10px; background: {S1}; border: 1px solid {BD}">'+"".join(f'<span style="flex: 1; display: flex; align-items: center; justify-content: center; gap: 7px; height: 38px; border-radius: 8px; {IN}; font-size: 13px; font-weight: {600 if a else 500}; color: {TX if a else TX2}; {"background: "+S3 if a else ""}">{lg(k,18)}{n}</span>' for k,n,a in [("default","Default",True),("qual","Qual",False),("fpl","FPL",False)])+'</div>'
SEASON=f'<div style="display: flex; align-items: center; justify-content: space-between">{pill(["Сезон","Неделя","Друзья"],"Сезон")}{pill(["Все","Mobile","PC"],"Все")}</div>'
def nm(tag,name,fs=14,maxw=150):
    t=f'<span style="color: {TAGC[tag]}; font-weight: 500">{tag}</span> ' if tag else ""
    return f'<span style="{IN}; font-size: {fs}px; font-weight: 600; color: {TX}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; max-width: {maxw}px">{t}{name}</span>'
def tr2(t):
    if t>0: return f'<span style="{IN}; font-size: 11px; color: {GREEN}">▲{t}</span>'
    if t<0: return f'<span style="{IN}; font-size: 11px; color: {RED}">▼{-t}</span>'
    return f'<span style="{IN}; font-size: 11px; color: {TX3}">—</span>'
ALL=TOP+ROWS

# ================= RATING V1 — table =================
MY1=f'''<div style="{CARD}; padding: 14px 16px; display: flex; align-items: center; gap: 14px; border-left: 3px solid {OR}">
<div style="display: flex; flex-direction: column; gap: 2px">{label("Твоё место")}<span style="{IN}; font-size: 26px; font-weight: 700; color: {TX}">#128</span></div>
<div style="width: 1px; align-self: stretch; background: {BD}"></div>
<div style="flex-grow: 1; display: flex; flex-direction: column; gap: 2px">{label("ELO")}<span style="{IN}; font-size: 18px; font-weight: 600; color: {TX}">1 650</span></div>
<div style="display: flex; flex-direction: column; align-items: flex-end; gap: 3px"><span style="{IN}; font-size: 12px; color: {TX2}">до #127 — 6 ELO</span><span style="{IN}; font-size: 12px; color: {GREEN}">▲3 за неделю</span></div></div>'''
def trow(r,me=False):
    rk,tag,name,elo,kd,avg,wr,m,b,ini,ver,t=r
    rc=MED.get(rk,TX2)
    bg=f"background: {S2}; box-shadow: inset 2px 0 0 {OR};" if me else ""
    you=f'<span style="{IN}; font-size: 11px; font-weight: 600; color: {OR}; margin-left: 2px">Ты</span>' if me else ""
    return f'''<div style="display: flex; align-items: center; gap: 10px; padding: 10px 14px; border-top: 1px solid {BD}; {bg}">
<div style="width: 30px; flex-shrink: 0; display: flex; flex-direction: column; gap: 1px"><span style="{IN}; font-size: {13 if rk>99 else 15}px; font-weight: 700; color: {rc}">{rk}</span>{tr2(t)}</div>
{ini_av(34,ini,AVC[b])}
<div style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 2px"><div style="display: flex; align-items: center; gap: 5px; min-width: 0">{nm(tag,name)}{VCHK if ver else ""}{you}</div><span style="{IN}; font-size: 11px; color: {TX3}">{m} матчей · {wr}%</span></div>
<div style="flex-shrink: 0">{lvl(lvl_of(elo),28)}</div>
<span style="width: 46px; text-align: right; {IN}; font-size: 15px; font-weight: 600; color: {TX}">{elo}</span>
<span style="width: 34px; text-align: right; {IN}; font-size: 13px; color: {TX2}">{kd}</span></div>'''
GAP=f'<div style="display: flex; align-items: center; justify-content: center; height: 30px; border-top: 1px solid {BD}; {IN}; font-size: 12px; color: {TX3}">···</div>'
TABLE1=f'<div style="{CARD}; overflow: hidden">'+TH([("#","width: 30px"),("Игрок","flex-grow: 1; padding-left: 44px"),("Ур.","width: 28px; text-align: center"),("ELO","width: 46px; text-align: right"),("K/D","width: 34px; text-align: right")]).replace(f"border-bottom: 1px solid {BD}","")+"".join(trow(r) for r in ALL)+GAP+trow(AROUND[0])+trow(AROUND[1],True)+trow(AROUND[2])+f'<div style="display: flex; align-items: center; justify-content: center; height: 46px; border-top: 1px solid {BD}; {IN}; font-size: 13px; font-weight: 500; color: {TX2}">Показать ещё</div></div>'
RV1=RHEAD+LEAGUES+SEASON+MY1+TABLE1

# ================= RATING V2 — restrained top-3 + rows =================
def topc(r,place):
    rk,tag,name,elo,kd,avg,wr,m,b,ini,ver,t=r; c=MED[place]; big=place==1
    return f'''<div style="flex: 1; min-width: 0; {CARD}; border-radius: 12px; padding: {18 if big else 14}px 8px 12px; margin-top: {0 if big else 18}px; position: relative; display: flex; flex-direction: column; align-items: center; gap: 6px; overflow: hidden">
<span style="position: absolute; left: 0; right: 0; top: 0; height: 2px; background: {c}"></span>
<span style="position: absolute; left: 8px; top: 8px; {IN}; font-size: 12px; font-weight: 700; color: {c}">{place}</span>
{ini_av(60 if big else 52,ini,AVC[b])}
<div style="display: flex; align-items: center; gap: 4px; max-width: 100%; margin-top: 2px">{nm(tag,name,13,86)}</div>
<div style="display: flex; align-items: center; gap: 5px">{lvl(10,22)}<span style="{IN}; font-size: {18 if big else 16}px; font-weight: 700; color: {TX}">{elo}</span></div>
<span style="{IN}; font-size: 11px; color: {TX3}">K/D {kd} · {wr}%</span></div>'''
PODIUM2=f'<div style="display: flex; gap: 8px; align-items: flex-start">{topc(TOP[1],2)}{topc(TOP[0],1)}{topc(TOP[2],3)}</div>'
def crow(r,me=False):
    rk,tag,name,elo,kd,avg,wr,m,b,ini,ver,t=r
    bd=f"border: 1px solid {OR}66; background: {S2};" if me else f"border: 1px solid {BD}; background: {S1};"
    return f'''<div style="display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 12px; {bd}">
<div style="width: 28px; flex-shrink: 0; display: flex; flex-direction: column; align-items: center; gap: 1px"><span style="{IN}; font-size: {13 if rk>99 else 15}px; font-weight: 600; color: {TX2}">{rk}</span>{tr2(t)}</div>
{ini_av(38,ini,AVC[b])}
<div style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 3px"><div style="display: flex; align-items: center; gap: 5px; min-width: 0">{nm(tag,name,14,140)}{VCHK if ver else ""}{f'<span style="{IN}; font-size: 11px; font-weight: 600; color: {OR}">Ты</span>' if me else ""}</div><span style="{IN}; font-size: 11px; color: {TX3}">K/D {kd} · AVG {avg} · {wr}%</span></div>
{lvl(lvl_of(elo),28)}
<span style="width: 44px; text-align: right; {IN}; font-size: 15px; font-weight: 600; color: {TX}">{elo}</span></div>'''
LIST2='<div style="display: flex; flex-direction: column; gap: 6px">'+"".join(crow(r) for r in ROWS)+f'<div style="text-align: center; {IN}; font-size: 12px; color: {TX3}; padding: 4px 0">Твоя позиция</div>'+crow(AROUND[0])+crow(AROUND[1],True)+crow(AROUND[2])+'</div>'
MORE2=GHOST("Показать до 100 места",44).replace("padding: 0 16px","padding: 0 16px; width: 100%; box-sizing: border-box")
RV2=RHEAD+LEAGUES+SEASON+PODIUM2+sec("Места 4–10")+LIST2+MORE2

Y2=15900
board("ProfileV1.dc.html","Профиль · вариант 1",1780,PV1,0,Y2,"Профиль · вариант 1 (карточки)")
board("ProfileV2.dc.html","Профиль · вариант 2",1420,PV2,470,Y2,"Профиль · вариант 2 (таблицы)")
board("RatingV1.dc.html","Рейтинг · вариант 1",1340,RV1,940,Y2,"Рейтинг · вариант 1 (таблица)")
board("RatingV2.dc.html","Рейтинг · вариант 2",1220,RV2,1410,Y2,"Рейтинг · вариант 2 (топ-3 + список)")
d=json.load(open(f"{P}/canvas.json"))
d['notes']['prTitle']={"x":0,"y":Y2-260,"text":"Профиль и рейтинг · новый стиль · варианты","kind":"title1","maxW":1800}
json.dump(d,open(f"{P}/canvas.json","w"),ensure_ascii=False)
print("ok")
