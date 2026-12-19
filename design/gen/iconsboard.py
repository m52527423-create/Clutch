import json
exec(open('/home/claude/gen/icons.py').read())
P="/home/claude/clutch-bg/project"
FC="font-family: 'Chakra Petch', sans-serif"
def cell(art,title,sub):
    return f'<div style="display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 18px 10px; border-radius: 22px; background: linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.015)); border: 1px solid rgba(255,255,255,0.08)"><div style="height: 130px; display: flex; align-items: center; justify-content: center">{art}</div><span style="{FC}; font-size: 15px; font-weight: 700; letter-spacing: 2px; color: #FFFFFF">{title}</span><span style="font-size: 12px; color: rgba(255,255,255,0.5); text-align: center">{sub}</span></div>'
small=f'<div style="display: flex; align-items: center; justify-content: center; gap: 18px; padding: 16px; border-radius: 18px; background: #0F0F11; border: 1px solid rgba(255,255,255,0.08)">{coin(16)}{coin(24)}{coin(36)}{premium(28)}{league("default",30)}{league("qual",30)}{league("fpl",30)}</div>'
H=900
html=f'''<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><title>Clutch — иконки</title><script src="./support.js"></script></head>
<body><x-dc><helmet><style>body{{margin:0}}</style></helmet>
<div style="width: 390px; height: {H}px; position: relative; overflow: hidden; background: #070708; font-family: system-ui, sans-serif">
<div aria-hidden="true" style="position: absolute; left: -100px; top: -140px; width: 600px; height: 600px; border-radius: 50%; background: radial-gradient(circle, rgba(255,85,0,0.16), rgba(255,85,0,0) 62%)"></div>
<div style="position: relative; padding: 24px 16px; display: flex; flex-direction: column; gap: 12px">
<span style="{FC}; font-size: 12px; font-weight: 700; letter-spacing: 3px; color: #FF7A33">ВАЛЮТА · ПОДПИСКА · ЛИГИ</span>
<span style="{FC}; font-size: 28px; font-weight: 700; color: #FFFFFF; margin-top: -6px">Иконки Clutch</span>
<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px">
{cell(coin_stack(150),"CLUTCH COINS","Игровая валюта")}
{cell(premium(120),"PREMIUM","Подписка")}
</div>
<div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px">
{cell(league("default",92),"DEFAULT","Основная лига")}
{cell(league("qual",92),"QUAL","Квалификация")}
{cell(league("fpl",92),"FPL","Высшая лига")}
</div>
<span style="{FC}; font-size: 12px; font-weight: 700; letter-spacing: 3px; color: rgba(255,255,255,0.5); margin-top: 6px">В МЕЛКОМ РАЗМЕРЕ</span>
{small}
</div></div></x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":390,"height":{H}}}}}'>
class Component extends DCLogic {{ renderVals() {{ return {{}}; }} }}
</script></body></html>'''
open(f"{P}/Icons.dc.html","w").write(html)
d=json.load(open(f"{P}/canvas.json"))
d['boards']['Icons.dc.html']={"x":470,"y":8720,"w":390,"h":H,"title":"Иконки · коины, премиум, лиги"}
if 'Icons.dc.html' not in d['order']: d['order'].append('Icons.dc.html')
json.dump(d,open(f"{P}/canvas.json","w"),ensure_ascii=False)
