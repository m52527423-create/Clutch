import json
exec(open('/home/claude/gen/icons.py').read())
P="/home/claude/clutch-bg/project"
FC="font-family: 'Chakra Petch', sans-serif"
def cell(n,art,title,sub,small):
    return f'<div style="display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 16px 10px; border-radius: 22px; background: linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.015)); border: 1px solid rgba(255,255,255,0.08)"><span style="align-self: flex-start; {FC}; font-size: 12px; font-weight: 700; color: #0B0B0C; background: #FF7A33; border-radius: 6px; padding: 1px 7px">{n}</span><div style="height: 120px; display: flex; align-items: center; justify-content: center">{art}</div><span style="{FC}; font-size: 14px; font-weight: 700; letter-spacing: 1.5px; color: #FFFFFF">{title}</span><span style="font-size: 11.5px; color: rgba(255,255,255,0.5); text-align: center">{sub}</span><div style="display: flex; align-items: center; gap: 10px; margin-top: 4px">{small}</div></div>'
H=760
cells=[cell("A",prem_a(110),"ЗВЕЗДА","Ближе всего к твоему примеру: толстая скруглённая звезда",prem_a(28)+prem_a(18)),
cell("B",prem_b(108),"ЗОЛОТОЙ ЗНАК","Как значки лиг, сверху звезда",prem_b(28)+prem_b(18)),
cell("C",prem_c(108),"КОРОНА","Золотая корона, логотип в центре",prem_c(28)+prem_c(18)),
cell("D",prem_d(108),"КРИСТАЛЛ","Огненный ромб-кристалл",prem_d(28)+prem_d(18))]
html=f'''<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><title>Clutch — premium варианты</title><script src="./support.js"></script></head>
<body><x-dc><helmet><style>img[src*="dadc7e09f421"]{{filter: grayscale(1) brightness(2.6) contrast(1.35) !important}} body{{margin:0}}</style></helmet>
<div style="width: 390px; height: {H}px; position: relative; overflow: hidden; background: #070708; font-family: system-ui, sans-serif">
<div aria-hidden="true" style="position: absolute; left: -100px; top: -140px; width: 600px; height: 600px; border-radius: 50%; background: radial-gradient(circle, rgba(255,85,0,0.14), rgba(255,85,0,0) 62%)"></div>
<div style="position: relative; padding: 24px 16px; display: flex; flex-direction: column; gap: 12px">
<span style="{FC}; font-size: 12px; font-weight: 700; letter-spacing: 3px; color: #FF7A33">ВЫБЕРИ ОДИН</span>
<span style="{FC}; font-size: 28px; font-weight: 700; color: #FFFFFF; margin-top: -6px">Premium · 4 варианта</span>
<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px">{"".join(cells)}</div>
</div></div></x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":390,"height":{H}}}}}'>
class Component extends DCLogic {{ renderVals() {{ return {{}}; }} }}
</script></body></html>'''
open(f"{P}/PremiumOptions.dc.html","w").write(html)
d=json.load(open(f"{P}/canvas.json"))
d['boards']['PremiumOptions.dc.html']={"x":940,"y":8720,"w":390,"h":H,"title":"Premium · 4 варианта"}
if 'PremiumOptions.dc.html' not in d['order']: d['order'].append('PremiumOptions.dc.html')
json.dump(d,open(f"{P}/canvas.json","w"),ensure_ascii=False)
