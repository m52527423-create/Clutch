import json, random, math
exec(open('/home/claude/gen/card.py').read())
P="/home/claude/clutch-bg/project"
FC="font-family: 'Chakra Petch', sans-serif"
FM="font-family: 'JetBrains Mono', monospace"
FONTS='<link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=JetBrains+Mono:wght@500;700&family=Saira+Condensed:wght@600;700;800&family=Rajdhani:wght@600;700&family=Russo+One&family=Unbounded:wght@600;700&display=swap" rel="stylesheet">'
GL="background: linear-gradient(180deg, rgba(255,255,255,0.07), rgba(255,255,255,0.02)); border: 1px solid rgba(255,255,255,0.10); border-radius: 26px; box-shadow: inset 0 1px 0 rgba(255,255,255,0.10); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); box-sizing: border-box"
GOLD="#FFC53D"
def hexn(n,font,fs,size=64):
    b=level(n).replace("width: 80px",f"width: {size}px")
    b=b.replace(f'<span style="{F}; font-size: 22px; font-weight: 700;',f'<span style="{font}; font-size: {fs}px;')
    if size!=64:
        b=b.replace('width="64" height="64" viewBox="0 0 64 64"',f'width="{size}" height="{size}" viewBox="0 0 64 64"').replace('width: 64px; height: 64px">',f'width: {size}px; height: {size}px">')
    return b
def dim(html): return f'<div style="opacity: 0.35; filter: grayscale(0.6)">{html}</div>'
def label(t): return f'<span style="font-size: 11px; font-weight: 600; letter-spacing: 2px; color: rgba(255,255,255,0.5)">{t}</span>'
def cap(n,t,font):
    return f'<div style="display: flex; align-items: center; gap: 10px; padding: 18px 6px 8px"><span style="{FM}; font-size: 11px; font-weight: 700; color: #0B0B0C; background: #FF7A33; border-radius: 6px; padding: 2px 6px">{n}</span><span style="{FC}; font-size: 14px; font-weight: 700; color: #FFFFFF">{t}</span><span style="font-size: 12px; color: rgba(255,255,255,0.45)">{font}</span></div>'
SAIRA="font-family: 'Saira Condensed', sans-serif; font-weight: 800"
RAJ="font-family: 'Rajdhani', sans-serif; font-weight: 700"
RUSSO="font-family: 'Russo One', sans-serif; font-weight: 400"
UNB="font-family: 'Unbounded', sans-serif; font-weight: 700"
r=37; circ=2*math.pi*r
ring=lambda col: f'<svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true" style="position: absolute; inset: 0; transform: rotate(-90deg)"><circle cx="42" cy="42" r="{r}" fill="none" stroke="rgba(255,255,255,0.07)" stroke-width="5"></circle><circle cx="42" cy="42" r="{r}" fill="none" stroke="{col}" stroke-width="5" stroke-linecap="round" stroke-dasharray="{circ*0.8:.1f} {circ:.1f}" style="filter: drop-shadow(0 0 5px {col}AA)"></circle></svg>'
bar=lambda h=6: f'<div style="height: {h}px; border-radius: {h//2}px; background: rgba(255,255,255,0.08); overflow: hidden"><div style="width: 80%; height: 100%; border-radius: {h//2}px; background: linear-gradient(90deg, #FF5500, {GOLD}); box-shadow: 0 0 12px rgba(255,140,40,0.7)"></div></div>'
# E1 Saira
E1=f'''<div style="{GL}; padding: 18px; display: flex; align-items: center; gap: 16px">
<div style="position: relative; width: 84px; height: 84px; flex-shrink: 0; display: flex; align-items: center; justify-content: center">{ring(GOLD)}{hexn(7,SAIRA,26)}</div>
<div style="flex-grow: 1; display: flex; flex-direction: column; gap: 6px">
<div style="display: flex; align-items: baseline; gap: 8px">{label("ELO")}<span style="{SAIRA}; font-size: 13px; color: #2BD46A">▲ 25</span></div>
<span style="{SAIRA}; font-size: 56px; line-height: 0.85; color: #FFFFFF; letter-spacing: 0.5px">1650</span>
{bar()}
<div style="display: flex; justify-content: space-between; font-size: 12px; color: rgba(255,255,255,0.5)"><span>1451</span><span style="color: #FF9A5C">50 до 8 уровня</span></div>
</div></div>'''
# E2 Rajdhani centered with badges both ends
segs="".join(f'<span style="flex: 1; height: 8px; border-radius: 2px; background: {"linear-gradient(180deg,#FFB070,#FF5500)" if i<8 else "rgba(255,255,255,0.08)"}; {"box-shadow: 0 0 8px rgba(255,85,0,0.55);" if i<8 else ""}"></span>' for i in range(10))
E2=f'''<div style="{GL}; padding: 20px 18px 18px; display: flex; flex-direction: column; align-items: center; gap: 4px">
{label("РЕЙТИНГ ELO")}
<div style="display: flex; align-items: flex-start; gap: 6px"><span style="{RAJ}; font-size: 76px; line-height: 0.9; color: #FFFFFF">1650</span><span style="{RAJ}; font-size: 18px; color: #2BD46A; margin-top: 8px">+25</span></div>
<div style="width: 100%; display: flex; align-items: center; gap: 10px; margin-top: 10px">{hexn(7,RAJ,24,44)}<div style="flex-grow: 1; display: flex; gap: 3px">{segs}</div>{dim(hexn(8,RAJ,24,44))}</div>
<span style="font-size: 12px; color: rgba(255,255,255,0.5); margin-top: 2px">ещё <span style="color: #FF9A5C; font-weight: 700">50 ELO</span> до следующего уровня</span>
</div>'''
# E3 Russo with side stats
E3=f'''<div style="{GL}; padding: 18px; display: flex; flex-direction: column; gap: 14px">
<div style="display: flex; align-items: center; gap: 14px">{hexn(7,RUSSO,22)}
<div style="flex-grow: 1; display: flex; flex-direction: column; gap: 2px">{label("ELO")}<span style="{RUSSO}; font-size: 44px; line-height: 1; color: #FFFFFF">1650</span></div>
<div style="display: flex; flex-direction: column; gap: 6px; padding-left: 14px; border-left: 1px solid rgba(255,255,255,0.10)">
<div style="display: flex; flex-direction: column"><span style="font-size: 10px; letter-spacing: 1.5px; color: rgba(255,255,255,0.45)">ПИК</span><span style="{RUSSO}; font-size: 16px; color: {GOLD}">1722</span></div>
<div style="display: flex; flex-direction: column"><span style="font-size: 10px; letter-spacing: 1.5px; color: rgba(255,255,255,0.45)">СЕЗОН</span><span style="{RUSSO}; font-size: 16px; color: #2BD46A">+270</span></div></div></div>
{bar(8)}
<div style="display: flex; justify-content: space-between; font-size: 12px; color: rgba(255,255,255,0.5)"><span>LVL 7 · 1451</span><span>LVL 8 · 1700</span></div>
</div>'''
# E4 Unbounded compact
E4=f'''<div style="{GL}; padding: 18px 18px 16px; display: flex; flex-direction: column; gap: 12px">
<div style="display: flex; align-items: center; justify-content: space-between">
<div style="display: flex; flex-direction: column; gap: 4px">{label("ТВОЙ ELO")}<div style="display: flex; align-items: flex-start; gap: 6px"><span style="{UNB}; font-size: 42px; line-height: 1; color: #FFFFFF; letter-spacing: -1px">1650</span><span style="{UNB}; font-size: 12px; color: #2BD46A; background: rgba(43,212,106,0.14); border-radius: 6px; padding: 2px 6px; margin-top: 4px">+25</span></div></div>
{hexn(7,UNB,20,72)}</div>
{bar(4)}
<div style="display: flex; justify-content: space-between; font-size: 12px; color: rgba(255,255,255,0.5)"><span>Уровень 7</span><span>50 ELO до 8</span></div>
</div>'''
# chart data per match
deltas=[19, 22, 23, 21, 22, 24, 23, 21, 21, 23, 20, -22, 21, -22, 22, 22, 19, 22, 20, 21, -18, -22, -20, -19, -19, 22, -18, -23, 20, 25]
start=1380
cum=[start]; [cum.append(cum[-1]+d) for d in deltas]
peak=max(cum); pidx=cum.index(peak); mn=min(cum)
W,H=318,150
lo,hi=1350,1750
X=lambda i: i*W/(len(cum)-1); Y=lambda v: H-(v-lo)/(hi-lo)*H
line="M"+" L".join(f"{X(i):.1f} {Y(v):.1f}" for i,v in enumerate(cum))
area=line+f" L{W} {H} L0 {H} Z"
tabs=lambda act: '<div style="display: flex; gap: 4px; background: rgba(255,255,255,0.05); border-radius: 10px; padding: 3px">'+"".join(f'<span style="{FC}; font-size: 11px; font-weight: 700; padding: 4px 9px; border-radius: 7px; {"background: #FF5500; color: #0B0B0C" if t==act else "color: rgba(255,255,255,0.5)"}">{t}</span>' for t in ("7Д","30Д","ВСЁ"))+'</div>'
yl="".join(f'<line x1="0" y1="{Y(v):.1f}" x2="{W}" y2="{Y(v):.1f}" stroke="rgba(255,255,255,0.07)" stroke-dasharray="3 5"></line><text x="{W+6}" y="{Y(v)+4:.1f}" fill="rgba(255,255,255,0.4)" font-size="10" font-family="JetBrains Mono, monospace">{v}</text>' for v in (1400,1500,1600,1700))
lx,ly=X(len(cum)-1),Y(cum[-1]); px,py=X(pidx),Y(peak)
C1=f'''<div style="{GL}; padding: 18px 16px 16px; display: flex; flex-direction: column; gap: 12px">
<div style="display: flex; justify-content: space-between; align-items: center">{label("ДИНАМИКА ELO")}{tabs("30Д")}</div>
<div style="display: flex; align-items: baseline; gap: 10px"><span style="{SAIRA}; font-size: 36px; color: #FFFFFF; line-height: 1">1650</span><span style="{SAIRA}; font-size: 16px; color: #2BD46A">+270 за 30 дней</span></div>
<svg width="100%" height="{H}" viewBox="0 0 {W+34} {H}" role="img" aria-label="ELO за 30 дней: с 1380 до 1650, пик 1712" style="overflow: visible"><defs><linearGradient id="c1f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(255,122,51,0.38)"></stop><stop offset="1" stop-color="rgba(255,122,51,0)"></stop></linearGradient></defs>{yl}<path d="{area}" fill="url(#c1f)"></path><path d="{line}" fill="none" stroke="#FF7A33" stroke-width="2.4" stroke-linejoin="round" style="filter: drop-shadow(0 0 5px rgba(255,122,51,0.8))"></path>
<line x1="{px:.1f}" y1="{py:.1f}" x2="{px:.1f}" y2="{H}" stroke="{GOLD}" stroke-opacity="0.5" stroke-dasharray="2 3"></line><circle cx="{px:.1f}" cy="{py:.1f}" r="4" fill="{GOLD}"></circle><text x="{px:.1f}" y="{py-10:.1f}" fill="{GOLD}" font-size="10" font-weight="700" text-anchor="middle" font-family="JetBrains Mono, monospace">ПИК {peak}</text>
<circle cx="{lx:.1f}" cy="{ly:.1f}" r="5" fill="#0B0B0C" stroke="#FFFFFF" stroke-width="2.5"></circle></svg>
<div style="display: flex; justify-content: space-between; {FM}; font-size: 10px; color: rgba(255,255,255,0.4)"><span>19.11</span><span>29.11</span><span>09.12</span><span>19.12</span></div>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); border-top: 1px solid rgba(255,255,255,0.08); padding-top: 12px">
<div style="display: flex; flex-direction: column; gap: 2px">{label("МИН")}<span style="{SAIRA}; font-size: 20px; color: #FFFFFF">{mn}</span></div>
<div style="display: flex; flex-direction: column; gap: 2px">{label("ПИК")}<span style="{SAIRA}; font-size: 20px; color: {GOLD}">{peak}</span></div>
<div style="display: flex; flex-direction: column; gap: 2px">{label("МАТЧЕЙ")}<span style="{SAIRA}; font-size: 20px; color: #FFFFFF">30</span></div></div>
</div>'''
# C2 per-match bars
bw=W/len(deltas)
mid=70
bars="".join(f'<rect x="{i*bw+1.5:.1f}" y="{mid-d*2.2 if d>0 else mid:.1f}" width="{bw-3:.1f}" height="{abs(d)*2.2:.1f}" rx="1.5" fill="{"#2BD46A" if d>0 else "#FF3B30"}" fill-opacity="0.85"></rect>' for i,d in enumerate(deltas))
wins=sum(1 for d in deltas if d>0)
C2=f'''<div style="{GL}; padding: 18px 16px 16px; display: flex; flex-direction: column; gap: 12px">
<div style="display: flex; justify-content: space-between; align-items: center">{label("ELO ЗА МАТЧ")}{tabs("30Д")}</div>
<div style="display: flex; align-items: baseline; justify-content: space-between"><div style="display: flex; align-items: baseline; gap: 10px"><span style="{SAIRA}; font-size: 36px; color: #2BD46A; line-height: 1">+270</span><span style="font-size: 13px; color: rgba(255,255,255,0.5)">за 30 матчей</span></div><span style="{SAIRA}; font-size: 16px; color: #FFFFFF">{wins}W <span style="color: #FF3B30">{30-wins}L</span></span></div>
<svg width="100%" height="140" viewBox="0 0 {W} 140" preserveAspectRatio="none" role="img" aria-label="Изменение ELO по каждому из 30 матчей: {wins} побед, {30-wins} поражений"><line x1="0" y1="{mid}" x2="{W}" y2="{mid}" stroke="rgba(255,255,255,0.18)"></line>{bars}</svg>
<div style="display: flex; justify-content: space-between; {FM}; font-size: 10px; color: rgba(255,255,255,0.4)"><span>30 матчей назад</span><span>сейчас</span></div>
</div>'''
# C3 smooth line with W/L dots
d3=f"M{X(0):.1f} {Y(cum[0]):.1f}"
for i in range(1,len(cum)):
    x0,y0=X(i-1),Y(cum[i-1]); x1,y1=X(i),Y(cum[i]); cx=(x0+x1)/2
    d3+=f" C{cx:.1f} {y0:.1f} {cx:.1f} {y1:.1f} {x1:.1f} {y1:.1f}"
dots="".join(f'<circle cx="{X(i+1):.1f}" cy="{Y(cum[i+1]):.1f}" r="3" fill="{"#2BD46A" if d>0 else "#FF3B30"}" stroke="#0B0B0C" stroke-width="1.5"></circle>' for i,d in enumerate(deltas))
C3=f'''<div style="{GL}; padding: 18px 16px 16px; display: flex; flex-direction: column; gap: 12px">
<div style="display: flex; justify-content: space-between; align-items: center">{label("ИСТОРИЯ ELO")}{tabs("30Д")}</div>
<div style="display: flex; align-items: baseline; gap: 10px"><span style="{SAIRA}; font-size: 36px; color: #FFFFFF; line-height: 1">1650</span><span style="{SAIRA}; font-size: 16px; color: #2BD46A">▲ 270</span><span style="font-size: 12px; color: rgba(255,255,255,0.45); margin-left: auto">ПИК <span style="color: {GOLD}; font-weight: 700">{peak}</span></span></div>
<svg width="100%" height="{H}" viewBox="0 0 {W} {H}" preserveAspectRatio="none" role="img" aria-label="ELO по матчам с отметками побед и поражений" style="overflow: visible"><defs><linearGradient id="c3f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(255,197,61,0.22)"></stop><stop offset="1" stop-color="rgba(255,197,61,0)"></stop></linearGradient><linearGradient id="c3l" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FF5500"></stop><stop offset="1" stop-color="{GOLD}"></stop></linearGradient></defs><path d="{d3} L{W} {H} L0 {H} Z" fill="url(#c3f)"></path><path d="{d3}" fill="none" stroke="url(#c3l)" stroke-width="2.4"></path>{dots}</svg>
<div style="display: flex; gap: 14px; font-size: 12px; color: rgba(255,255,255,0.5)"><span style="display: flex; align-items: center; gap: 6px"><span style="width: 8px; height: 8px; border-radius: 50%; background: #2BD46A"></span>победа</span><span style="display: flex; align-items: center; gap: 6px"><span style="width: 8px; height: 8px; border-radius: 50%; background: #FF3B30"></span>поражение</span></div>
</div>'''
HT=2380
body=f'''<div style="width: 390px; height: {HT}px; position: relative; overflow: hidden; background: #070708; font-family: system-ui, sans-serif; padding: 24px 20px; box-sizing: border-box; display: flex; flex-direction: column; gap: 4px">
<div aria-hidden="true" style="position: absolute; left: -60px; top: -80px; width: 520px; height: 520px; border-radius: 50%; background: radial-gradient(circle, rgba(255,85,0,0.28), rgba(255,85,0,0) 62%)"></div>
<div aria-hidden="true" style="position: absolute; left: -160px; top: 1400px; width: 520px; height: 520px; border-radius: 50%; background: radial-gradient(circle, rgba(255,120,30,0.14), rgba(255,120,30,0) 62%)"></div>
<h1 style="position: relative; margin: 0 0 4px; {FC}; font-size: 24px; font-weight: 700; color: #FFFFFF">Блок ELO — 4 варианта</h1>
<div style="position: relative; display: flex; flex-direction: column; gap: 2px">
{cap("E1","Кольцо + уровень","Saira Condensed")}{E1}
{cap("E2","По центру, уровни по краям","Rajdhani")}{E2}
{cap("E3","С пиком и сезоном","Russo One")}{E3}
{cap("E4","Компактный","Unbounded")}{E4}
</div>
<h1 style="position: relative; margin: 28px 0 4px; {FC}; font-size: 24px; font-weight: 700; color: #FFFFFF">Динамика ELO — 3 варианта</h1>
<div style="position: relative; display: flex; flex-direction: column; gap: 2px">
{cap("D1","Шкала, пик, итоги","график-линия")}{C1}
{cap("D2","Плюс/минус за каждый матч","столбики")}{C2}
{cap("D3","Линия с победами и поражениями","")}{C3}
</div>
</div>'''
html=f'''<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<title>Clutch — варианты блока ELO и динамики</title>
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
{body}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":390,"height":{HT}}}}}'>
class Component extends DCLogic {{
renderVals() {{ return {{}}; }}
}}
</script>
</body>
</html>
'''
open(f"{P}/EloOptions.dc.html","w").write(html)
d=json.load(open(f"{P}/canvas.json"))
d['boards']['EloOptions.dc.html']={"x":1880,"y":3700,"w":390,"h":HT,"title":"ELO и динамика — варианты"}
if 'EloOptions.dc.html' not in d['order']: d['order'].append('EloOptions.dc.html')
json.dump(d,open(f"{P}/canvas.json","w"),ensure_ascii=False)
print(peak,mn,wins,cum[-1])
