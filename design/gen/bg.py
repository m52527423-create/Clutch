import json
P="/home/claude/clutch-bg/project"
LOGO="/_blob/dadc7e09f421ca78c354b6ee3d7a2775"
UI=f'''<div style="position: absolute; inset: 0; display: flex; flex-direction: column; padding: 28px 22px 32px; box-sizing: border-box; gap: 20px">
<div style="display: flex; align-items: center; gap: 10px">
<img src="{LOGO}" alt="Логотип Clutch" style="width: 44px; height: 44px; mix-blend-mode: screen">
<div style="font-family: 'Chakra Petch', sans-serif; font-weight: 700; font-size: 22px; letter-spacing: 2px; color: #FFFFFF">CLUTCH <span style="color: #FF5500; font-weight: 500">FACEIT</span></div>
</div>
<div style="flex-grow: 1"></div>
<div style="background: rgba(20,20,22,0.72); border: 1px solid rgba(255,255,255,0.08); border-radius: 18px; padding: 20px; display: flex; flex-direction: column; gap: 6px; backdrop-filter: blur(8px)">
<div style="font-size: 14px; color: #A8A8AE">Твой рейтинг</div>
<div style="font-family: 'Chakra Petch', sans-serif; font-size: 40px; font-weight: 700; color: #FFFFFF">— <span style="font-size: 18px; color: #FF7A33">ELO</span></div>
</div>
<button type="button" style="height: 56px; border: 0; border-radius: 14px; background: #FF5500; color: #0B0B0C; font-family: 'Chakra Petch', sans-serif; font-size: 20px; font-weight: 700; letter-spacing: 1px">НАЙТИ МАТЧ</button>
</div>'''
HELMET_HEAD='''<link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;700&display=swap" rel="stylesheet">
<style>
body{margin:0}
a{color:#FF5500}a:hover{color:#FF7A33}
'''
def page(name,title,css,bg,script_body):
    return f'''<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<title>Clutch — фон «{title}»</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
{HELMET_HEAD}{css}
@media (prefers-reduced-motion: reduce){{.anim{{animation:none !important}}}}
</style>
</helmet>
<div style="width: 390px; height: 844px; position: relative; overflow: hidden; background: #0B0B0C; font-family: system-ui, sans-serif">
{bg}
{UI}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":390,"height":844}}}}'>
class Component extends DCLogic {{
{script_body}
}}
</script>
</body>
</html>
'''
SIMPLE="renderVals() { return {}; }"
embers_script='''setCv = (el) => { this.cv = el; };
componentDidMount() {
  const cv = this.cv; if (!cv) return;
  const W = 390, H = 844, dpr = window.devicePixelRatio || 1;
  cv.width = W * dpr; cv.height = H * dpr;
  const ctx = cv.getContext('2d'); ctx.scale(dpr, dpr);
  const mk = (y) => ({ x: Math.random() * W, y: y ?? Math.random() * H, r: 0.8 + Math.random() * 1.8, v: 0.25 + Math.random() * 0.55, d: Math.random() * 6.28, a: 0.35 + Math.random() * 0.5 });
  this.ps = Array.from({ length: 46 }, () => mk());
  const draw = (t) => {
    ctx.clearRect(0, 0, W, H);
    for (const p of this.ps) {
      const fl = p.a * (0.7 + 0.3 * Math.sin(t / 300 + p.d));
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283);
      ctx.fillStyle = 'rgba(255,' + (90 + Math.round(p.r * 30)) + ',20,' + fl + ')';
      ctx.shadowColor = 'rgba(255,85,0,0.9)'; ctx.shadowBlur = 10; ctx.fill();
    }
  };
  const step = (t) => {
    for (const p of this.ps) {
      p.y -= p.v; p.x += Math.sin(t / 1400 + p.d) * 0.25;
      if (p.y < -10) Object.assign(p, mk(H + 10));
    }
    draw(t); this.raf = requestAnimationFrame(step);
  };
  this.mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  this.apply = () => { cancelAnimationFrame(this.raf); if (this.mq.matches) draw(0); else this.raf = requestAnimationFrame(step); };
  this.mq.addEventListener('change', this.apply); this.apply();
}
componentWillUnmount() { cancelAnimationFrame(this.raf); if (this.mq) this.mq.removeEventListener('change', this.apply); }
renderVals() { return { setCv: this.setCv }; }'''
embers_bg='''<div style="position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 110%, rgba(255,85,0,0.28), rgba(11,11,12,0) 60%)"></div>
<canvas ref="{{setCv}}" aria-hidden="true" style="position: absolute; inset: 0; width: 390px; height: 844px"></canvas>'''
glow_css='''@keyframes g1{0%{transform:translate(0,0)}50%{transform:translate(120px,160px)}100%{transform:translate(0,0)}}
@keyframes g2{0%{transform:translate(0,0)}50%{transform:translate(-140px,-120px)}100%{transform:translate(0,0)}}
@keyframes g3{0%{transform:translate(0,0) scale(1)}50%{transform:translate(60px,-80px) scale(1.3)}100%{transform:translate(0,0) scale(1)}}
.b1{animation:g1 18s ease-in-out infinite}.b2{animation:g2 22s ease-in-out infinite}.b3{animation:g3 26s ease-in-out infinite}'''
glow_bg='''<div class="anim b1" aria-hidden="true" style="position: absolute; left: -120px; top: 40px; width: 380px; height: 380px; border-radius: 50%; background: radial-gradient(circle, rgba(255,85,0,0.35), rgba(255,85,0,0) 70%); filter: blur(20px)"></div>
<div class="anim b2" aria-hidden="true" style="position: absolute; right: -140px; bottom: 120px; width: 420px; height: 420px; border-radius: 50%; background: radial-gradient(circle, rgba(255,122,0,0.28), rgba(255,122,0,0) 70%); filter: blur(24px)"></div>
<div class="anim b3" aria-hidden="true" style="position: absolute; left: 60px; top: 380px; width: 260px; height: 260px; border-radius: 50%; background: radial-gradient(circle, rgba(200,50,0,0.30), rgba(200,50,0,0) 70%); filter: blur(18px)"></div>'''
grid_css='''@keyframes run1{from{transform:translateX(-40px)}to{transform:translateX(430px)}}
@keyframes run2{from{transform:translateY(-40px)}to{transform:translateY(884px)}}
.r1{animation:run1 6s linear infinite}.r2{animation:run2 9s linear infinite}.r3{animation:run1 8s linear infinite 2s}.r4{animation:run2 7s linear infinite 3s}
.gridbg{background-image:linear-gradient(rgba(255,85,0,0.10) 1px,transparent 1px),linear-gradient(90deg,rgba(255,85,0,0.10) 1px,transparent 1px);background-size:44px 44px}'''
dot_h='width: 40px; height: 2px; background: linear-gradient(90deg, rgba(255,85,0,0), #FF7A33); box-shadow: 0 0 10px #FF5500'
dot_v='width: 2px; height: 40px; background: linear-gradient(180deg, rgba(255,85,0,0), #FF7A33); box-shadow: 0 0 10px #FF5500'
grid_bg=f'''<div class="gridbg" aria-hidden="true" style="position: absolute; inset: 0"></div>
<div aria-hidden="true" style="position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 45%, rgba(11,11,12,0) 30%, #0B0B0C 85%)"></div>
<div class="anim r1" aria-hidden="true" style="position: absolute; left: 0; top: 175px; {dot_h}"></div>
<div class="anim r3" aria-hidden="true" style="position: absolute; left: 0; top: 527px; {dot_h}"></div>
<div class="anim r2" aria-hidden="true" style="position: absolute; left: 87px; top: 0; {dot_v}"></div>
<div class="anim r4" aria-hidden="true" style="position: absolute; left: 263px; top: 0; {dot_v}"></div>'''
orb_css='''@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes spinr{from{transform:rotate(360deg)}to{transform:rotate(0deg)}}
.o1{animation:spin 40s linear infinite}.o2{animation:spinr 60s linear infinite}.o3{animation:spin 80s linear infinite}'''
def ring(cls,size,rx,ry,tilt,op):
    return f'''<div class="anim {cls}" aria-hidden="true" style="position: absolute; left: {195-size//2}px; top: {360-size//2}px; width: {size}px; height: {size}px"><svg width="{size}" height="{size}" viewBox="0 0 {size} {size}"><ellipse cx="{size//2}" cy="{size//2}" rx="{rx}" ry="{ry}" transform="rotate({tilt} {size//2} {size//2})" fill="none" stroke="rgba(255,85,0,{op})" stroke-width="1.5"></ellipse><circle cx="{size//2+rx}" cy="{size//2}" r="3" fill="#FF7A33" transform="rotate({tilt} {size//2} {size//2})"></circle></svg></div>'''
orb_bg='<div aria-hidden="true" style="position: absolute; left: 45px; top: 210px; width: 300px; height: 300px; border-radius: 50%; background: radial-gradient(circle, rgba(255,85,0,0.18), rgba(255,85,0,0) 70%)"></div>\n'+ring('o1',560,260,90,-20,0.45)+'\n'+ring('o2',700,330,120,25,0.30)+'\n'+ring('o3',820,390,150,-8,0.18)
boards=[("Main","Искры","",embers_bg,embers_script),("Glow","Переливы свечения",glow_css,glow_bg,SIMPLE),("Grid","Кибер-сетка",grid_css,grid_bg,SIMPLE),("Orbits","Орбиты",orb_css,orb_bg,SIMPLE)]
idx={"v":3,"createdOnFiles":{"v":1,"at":"2026-12-19T00:10:00Z"},"title":"Clutch Faceit — фон","launch":{"view":"canvas"},"pages":[],"boards":{},"order":[],"notes":{},"designSystems":[]}
for i,(n,t,c,b,s) in enumerate(boards):
    open(f"{P}/{n}.dc.html","w").write(page(n,t,c,b,s))
    idx["boards"][f"{n}.dc.html"]={"x":i*470,"y":0,"w":390,"h":844,"title":f"0{i+1} · {t}","is_interactive":True}
    idx["order"].append(f"{n}.dc.html")
json.dump(idx,open(f"{P}/canvas.json","w"),ensure_ascii=False)
