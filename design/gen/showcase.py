import json
exec(open('/home/claude/gen/card.py').read())
P="/home/claude/clutch-bg/project"
PH='<svg role="img" aria-label="Mobile" width="15" height="15" viewBox="0 0 24 24" style="margin-left: 6px; flex-shrink: 0"><rect x="5.5" y="2" width="13" height="20" rx="3" fill="none" stroke="#A8A8AE" stroke-width="2"></rect><path d="M10 5h4" stroke="#A8A8AE" stroke-width="2" stroke-linecap="round"></path><circle cx="12" cy="18.2" r="1.2" fill="#A8A8AE"></circle></svg>'
PCI='<svg role="img" aria-label="PC" width="15" height="15" viewBox="0 0 24 24" style="margin-left: 6px; flex-shrink: 0"><rect x="2.5" y="4" width="19" height="12" rx="2" fill="none" stroke="#A8A8AE" stroke-width="2"></rect><path d="M8 20h8M12 16v4" stroke="#A8A8AE" stroke-width="2" stroke-linecap="round"></path></svg>'
def cardx(n,g,dev,b,c,r):
    return card(n,g,DEFAULT_AVA,b,"X",c,r).replace(" · X", PH if dev=="MOBILE" else PCI)
ex=[("yamars","188436852","MOBILE",calib(0),"","","Новичок · калибровка 0/10"),
("shadow","204551873","PC",calib(6),"","","Калибровка в процессе · 6/10"),
("ke1ze","177003915","MOBILE",level(7),verified("#FF7A33"),role("PRO","#FF7A33"),"Уровень 7 · роль PRO"),
("ZeVS","100200300","PC",level(10),verified("#FF7A33")+verified("#FFC53D"),role("PRO","#FF7A33")+role("QUALIFICATION","#FFC53D")+role("MODER","#4DA3FF",False),"Уровень 10 · несколько ролей")]
body="\n".join(f'<div style="display: flex; flex-direction: column; gap: 6px"><div style="font-size: 12px; color: #8E8E95; letter-spacing: 1px">{lab}</div>{cardx(n,g,d,b,c,r)}</div>' for n,g,d,b,c,r,lab in ex)
levels="".join(level(i) for i in range(1,11)).replace("width: 80px","width: 100%")
html=f'''<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<title>Clutch — карточка профиля: уровни и роли</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;700&display=swap" rel="stylesheet">
<style>
body{{margin:0}}
a{{color:#FF5500}}a:hover{{color:#FF7A33}}
</style>
</helmet>
<div style="width: 390px; height: 1320px; box-sizing: border-box; background: #0B0B0C; padding: 24px 20px; display: flex; flex-direction: column; gap: 14px; font-family: system-ui, sans-serif">
<h1 style="margin: 0; {F}; font-size: 24px; font-weight: 700; color: #FFFFFF">Карточка профиля</h1>
{body}
<div style="font-size: 12px; color: #8E8E95; letter-spacing: 1px; margin-top: 6px">Все уровни 1–10</div>
<div style="display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); row-gap: 12px; background: #141416; border-radius: 20px; padding: 16px 0; border: 1px solid rgba(255,255,255,0.08)">{levels}</div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":390,"height":1320}}}}'>
class Component extends DCLogic {{
renderVals() {{ return {{}}; }}
}}
</script>
</body>
</html>
'''
open(f"{P}/ProfileCards.dc.html","w").write(html)
d=json.load(open(f"{P}/canvas.json")); d["boards"]["ProfileCards.dc.html"]["h"]=1320
json.dump(d,open(f"{P}/canvas.json","w"),ensure_ascii=False)
