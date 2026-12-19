import json, random, math
exec(open('/home/claude/gen/card.py').read())
P="/home/claude/clutch-bg/project"
FC="font-family: 'Chakra Petch', sans-serif"
FM="font-family: 'JetBrains Mono', monospace"
FONTS='<link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">'
# data
random.seed(7); v=1380; pts=[]
for i in range(42):
    v+=random.choice([22,25,19,-18,-21,24,-17,20,-23,21]); pts.append(v)
pts[-2]=1625; pts[-1]=1650
MAPS=[("Rust",69,16,"1.54"),("Breeze",83,6,"1.58"),("Zone 9",100,4,"1.40"),("Province",100,3,"1.29")]
HIST=[("W","Zone 9","CT",4924,"18.12 · 23:25","16/16/1","1.00","+20",False),("W","Breeze","T",4921,"18.12 · 22:33","25/14/2","1.79","+20",False),("L","Rust","T",4900,"17.12 · 23:27","27/18/5","1.50","−25",False),("W","Breeze","CT",4895,"17.12 · 20:54","22/10/1","2.20","+23",True)]
def chart_path(W,H,smooth=False):
    mn,mx=min(pts)-20,max(pts)+20
    xy=[(i*W/(len(pts)-1), H-(p-mn)/(mx-mn)*H) for i,p in enumerate(pts)]
    if smooth:
        d=f"M{xy[0][0]:.1f} {xy[0][1]:.1f}"
        for i in range(1,len(xy)):
            x0,y0=xy[i-1]; x1,y1=xy[i]; cx=(x0+x1)/2
            d+=f" C{cx:.1f} {y0:.1f} {cx:.1f} {y1:.1f} {x1:.1f} {y1:.1f}"
    else:
        d="M"+" L".join(f"{x:.1f} {y:.1f}" for x,y in xy)
    return d, d+f" L{W} {H} L0 {H} Z", xy[-1]
CHECK='<svg width="11" height="11" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#0B0B0C" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"></path></svg>'
PHONE='<svg role="img" aria-label="Mobile" width="14" height="14" viewBox="0 0 24 24"><rect x="5.5" y="2" width="13" height="20" rx="3" fill="none" stroke="currentColor" stroke-width="2"></rect><path d="M10 5h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path><circle cx="12" cy="18.2" r="1.2" fill="currentColor"></circle></svg>'
CT='<svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l8 3v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10v-6z" fill="currentColor"></path></svg>'
TT='<svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="14" r="7" fill="currentColor"></circle><path d="M15 8.5l2.5-2.5M17.5 3.5v2M20 6h-2" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path></svg>'
CROWN='<svg width="11" height="11" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z" fill="currentColor"></path></svg>'
LVL=level(7).replace("width: 80px","width: 64px")
def page(name,title,css,body,h):
    return f'''<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<title>Clutch — профиль, вариант: {title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
{FONTS}
<style>
body{{margin:0}}
a{{color:#FF7A33}}a:hover{{color:#FF9A5C}}
{css}
</style>
</helmet>
{body}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":390,"height":{h}}}}}'>
class Component extends DCLogic {{
renderVals() {{ return {{}}; }}
}}
</script>
</body>
</html>
'''
exec(open('/home/claude/gen/home.py').read())
NAV=nav().replace('position: absolute; left: 0; right: 0; bottom: 0;','position: relative;')
