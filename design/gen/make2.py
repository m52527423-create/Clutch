import json
P = "/home/claude/clutch-logo/project"
ARROW = '<path d="M62 46 L78 55 L94 46 L78 78 Z" fill="#FFFFFF"></path>'
designs = {
 "Blade": ("Клинок", '<path d="M40 12 L112 12 L100 32 L50 32 L36 46 L42 52 L28 57 L36 74 L50 88 L100 88 L112 108 L40 108 L16 84 L24 72 L8 64 L16 50 L10 40 L22 34 Z" fill="{{accent}}"></path>' + ARROW),
 "Split": ("Две половины", '<path d="M20 54 L46 14 L112 14 L100 34 L58 34 L42 58 Z" fill="{{accent}}"></path><path d="M20 66 L42 62 L58 86 L100 86 L112 106 L46 106 Z" fill="{{accent}}"></path>' + ARROW),
 "ShieldCut": ("Щит-обводка", '<path d="M98 34 L98 22 L60 8 L18 22 L18 60 C18 86 36 102 60 112 C72 107 82 100 90 90" fill="none" stroke="{{accent}}" stroke-width="18" stroke-linejoin="miter"></path><line x1="12" y1="18" x2="44" y2="50" stroke="#0B0B0D" stroke-width="7"></line><path d="M84 96 L102 74 L110 82 L94 104 Z" fill="#FFFFFF"></path>'),
 "Classic": ("Угловая C + стрелка", '<path d="M108 8 L36 8 L8 36 L8 84 L36 112 L108 112 L108 86 L46 86 L34 74 L34 46 L46 34 L108 34 Z" fill="{{accent}}"></path>' + ARROW),
}
idx = json.load(open(f"{P}/canvas.json"))
for i,(n,(title,svg)) in enumerate(designs.items()):
    html = f'''<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<title>Clutch — знак «{title}»</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<style>
body{{margin:0}}
a{{color:#FF5500}}a:hover{{color:#FF7A33}}
</style>
</helmet>
<div style="width: 640px; height: 640px; position: relative; overflow: hidden; background: radial-gradient(circle at 70% 78%, rgba(255,85,0,0.30), rgba(11,11,13,0) 55%), #0B0B0D">
<div style="position: absolute; left: 50px; top: 50px; width: 540px; height: 540px; border-radius: 50%; background: rgba(255,255,255,0.025)"></div>
<div style="position: absolute; right: 70px; top: 108px; width: 112px; height: 14px; background: repeating-linear-gradient(-45deg, #FFFFFF 0 3px, rgba(0,0,0,0) 3px 7px)"></div>
<div style="position: absolute; left: 0; top: 430px; width: 176px; height: 14px; background: repeating-linear-gradient(-45deg, #3A3A40 0 3px, rgba(0,0,0,0) 3px 7px)"></div>
<div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center">
<svg width="330" height="330" viewBox="0 0 120 120" role="img" aria-label="Знак Clutch: {title}" style="filter: drop-shadow(0 0 18px rgba(255,85,0,0.45))">{svg}</svg>
</div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"accent":{{"editor":"color","default":"#FF5500","options":["#FF5500","#FF7A00","#E63B00"]}},"$preview":{{"width":640,"height":640}}}}'>
class Component extends DCLogic {{
renderVals() {{
return {{ accent: this.props.accent ?? '#FF5500' }};
}}
}}
</script>
</body>
</html>
'''
    open(f"{P}/{n}.dc.html","w").write(html)
    idx["boards"][f"{n}.dc.html"] = {"x": i*720, "y": 1200, "w":640, "h":640, "title": f"0{i+7} · {title}"}
    idx["order"].append(f"{n}.dc.html")
json.dump(idx, open(f"{P}/canvas.json","w"), ensure_ascii=False)
