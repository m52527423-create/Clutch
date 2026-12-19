import json, os
P = "/home/claude/clutch-logo/project"
C = "M108 8 L36 8 L8 36 L8 84 L36 112 L108 112 L108 86 L46 86 L34 74 L34 46 L46 34 L108 34 Z"
def marks(fg, bg):
    return {
 "Main": ("Угловая C", f'<path d="{C}" fill="{fg}"></path>'),
 "Crosshair": ("C-прицел", f'<path d="M93.7 31.7 A44 44 0 1 0 93.7 88.3" fill="none" stroke="{fg}" stroke-width="18"></path><line x1="80" y1="60" x2="116" y2="60" stroke="{fg}" stroke-width="8"></line><circle cx="60" cy="60" r="8" fill="{fg}"></circle>'),
 "Shield": ("Щит", f'<path d="M60 4 L110 20 L110 62 C110 90 88 108 60 117 C32 108 10 90 10 62 L10 20 Z" fill="{fg}"></path><path d="M86 32 L50 32 L34 48 L34 78 L50 94 L86 94 L86 80 L56 80 L48 72 L48 54 L56 46 L86 46 Z" fill="{bg}"></path>'),
 "Slash": ("Разрез", f'<path d="{C}" fill="{fg}"></path><line x1="0" y1="96" x2="120" y2="24" stroke="{bg}" stroke-width="7"></line>'),
 "Hex": ("Шестигранник", f'<path d="M106 42 L106 34 L60 8 L14 34 L14 86 L60 112 L106 86 L106 78" fill="none" stroke="{fg}" stroke-width="18" stroke-linejoin="miter"></path><path d="M64 46 L82 60 L64 74 Z" fill="{fg}"></path>'),
 "Bomb": ("C4", f'<path d="{C}" fill="{fg}"></path><rect x="62" y="50" width="20" height="20" fill="{fg}"></rect>'),
}
names = list(marks("#FF5500","#0B0B0C").keys())
for n in names:
    title, big = marks("{{accent}}", "#0B0B0C")[n]
    _, onorange = marks("#0B0B0C", "{{accent}}")[n]
    _, onwhite = marks("{{accent}}", "#FFFFFF")[n]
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
<div style="width: 480px; height: 480px; box-sizing: border-box; background: #0B0B0C; display: flex; flex-direction: column; align-items: center; justify-content: space-between; padding: 40px 32px 28px">
<div style="flex-grow: 1; display: flex; align-items: center; justify-content: center">
<svg width="260" height="260" viewBox="0 0 120 120" role="img" aria-label="Знак Clutch: {title}">{big}</svg>
</div>
<div style="display: flex; gap: 12px; align-items: center">
<div style="width: 48px; height: 48px; border-radius: 12px; background: {{{{accent}}}}; display: flex; align-items: center; justify-content: center"><svg width="30" height="30" viewBox="0 0 120 120" aria-hidden="true">{onorange}</svg></div>
<div style="width: 48px; height: 48px; border-radius: 24px; background: #FFFFFF; display: flex; align-items: center; justify-content: center"><svg width="30" height="30" viewBox="0 0 120 120" aria-hidden="true">{onwhite}</svg></div>
</div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"accent":{{"editor":"color","default":"#FF5500","options":["#FF5500","#FF7A00","#E63B00"]}},"$preview":{{"width":480,"height":480}}}}'>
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
boards = {}
for i,n in enumerate(names):
    boards[f"{n}.dc.html"] = {"x": (i%3)*560, "y": (i//3)*600, "w":480, "h":480, "title": f"0{i+1} · {marks('','')[n][0]}"}
idx = json.load(open(f"{P}/canvas.json"))
idx["boards"] = boards
idx["order"] = [f"{n}.dc.html" for n in names]
json.dump(idx, open(f"{P}/canvas.json","w"), ensure_ascii=False)
