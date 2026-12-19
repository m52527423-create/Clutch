import json
exec(open('/home/claude/gen/bg.py').read().split("boards=[")[0])
P="/home/claude/clutch-bg/project"
data=json.load(open('/home/claude/gen/rules.json'))
DATA=json.dumps(data,ensure_ascii=False)
es=embers_script.replace("length: 46","length: 34").replace("r: 0.8 + Math.random() * 1.8","r: 0.6 + Math.random() * 1.1").replace("ctx.shadowBlur = 10","ctx.shadowBlur = 6")
es=es.replace("componentDidMount() {","startEmbers() {").replace("componentWillUnmount() {","stopEmbers() {").replace("renderVals() { return { setCv: this.setCv }; }","")
F="font-family: 'Chakra Petch', sans-serif"
E="cubic-bezier(.77,0,.18,1)"
html=f'''<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<title>Clutch — вход: приветствие и правила</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;700&display=swap" rel="stylesheet">
<style>
body{{margin:0}}
a{{color:#FF5500}}a:hover{{color:#FF7A33}}
@keyframes blink{{50%{{opacity:0}}}}
.caret{{animation:blink 0.9s steps(1) infinite}}
@media (prefers-reduced-motion: reduce){{.t,.t *{{transition:none !important}}.caret{{animation:none}}}}
</style>
</helmet>
<div class="t" style="width: 390px; height: 844px; position: relative; overflow: hidden; background: #0B0B0C; font-family: system-ui, sans-serif">
<div style="position: absolute; left: 0; right: 0; bottom: 0; height: 300px; background: radial-gradient(ellipse 70% 60% at 50% 100%, rgba(255,85,0,0.18), rgba(11,11,12,0) 70%)"></div>
<canvas ref="{{{{setCv}}}}" aria-hidden="true" style="position: absolute; inset: 0; width: 390px; height: 844px"></canvas>

<div aria-hidden="true" style="position: absolute; left: 75px; top: 105px; width: 240px; height: 240px; border-radius: 50%; background: radial-gradient(circle, rgba(255,85,0,0.38), rgba(255,85,0,0) 65%); opacity: {{{{glowOp}}}}; transform: scale({{{{glowSc}}}}); transition: opacity 0.6s ease, transform 0.9s {E}"></div>
<div aria-hidden="true" style="position: absolute; left: 20px; top: 24px; width: 42px; height: 42px; border-radius: 12px; background: linear-gradient(145deg, #1E1E22, #111113); border: 1px solid rgba(255,85,0,0.55); box-shadow: 0 0 14px rgba(255,85,0,0.28); box-sizing: border-box; z-index: 29; transform: scale({{{{plateSc}}}}) rotate({{{{plateRot}}}}); opacity: {{{{plateOp}}}}; transition: transform 0.55s cubic-bezier(.2,1.4,.4,1), opacity 0.3s ease"></div>
<img src="{LOGO}" alt="Логотип Clutch" style="position: absolute; z-index: 30; mix-blend-mode: screen; left: {{{{lgX}}}}; top: {{{{lgY}}}}; width: {{{{lgS}}}}; height: {{{{lgS}}}}; transition: left 0.95s {E}, top 0.95s {E}, width 0.95s {E}, height 0.95s {E}">

<div style="position: absolute; left: 0; right: 0; top: 318px; display: flex; justify-content: center; gap: 2px; pointer-events: none">
<sc-for list="{{{{letters}}}}" as="l" hint-placeholder-count="6"><span style="display: inline-block; {F}; font-weight: 700; font-size: 40px; color: #FFFFFF; width: 34px; text-align: center; transform: {{{{l.tf}}}}; opacity: {{{{l.op}}}}; filter: blur({{{{l.blur}}}}); transition: transform 0.8s {E} {{{{l.delay}}}}, opacity 0.6s ease {{{{l.delay}}}}, filter 0.6s ease {{{{l.delay}}}}">{{{{l.ch}}}}</span></sc-for>
</div>
<div style="position: absolute; left: 0; right: 0; top: 374px; display: flex; justify-content: center; align-items: center; gap: 12px; transform: scaleX({{{{faceSc}}}}); opacity: {{{{faceOp}}}}; transition: transform 0.6s {E} 0.15s, opacity 0.5s ease 0.15s"><div style="width: 36px; height: 1px; background: #FF5500"></div><div style="{F}; font-weight: 500; font-size: 15px; letter-spacing: 9px; color: #FF7A33; padding-left: 9px">FACEIT</div><div style="width: 36px; height: 1px; background: #FF5500"></div></div>

<div style="position: absolute; left: 45px; top: 418px; width: 300px; display: flex; flex-direction: column; align-items: center; gap: 12px; opacity: {{{{tagOp}}}}; transform: translateY({{{{tagY}}}}); filter: blur({{{{tagBlur}}}}); transition: opacity 0.45s ease, transform 0.45s ease, filter 0.45s ease">
<div style="width: 100%; height: 1px; background: linear-gradient(90deg, rgba(255,85,0,0), rgba(255,85,0,0.8), rgba(255,85,0,0))"></div>
<div style="{F}; font-size: 14px; font-weight: 500; letter-spacing: 4px; line-height: 1.7; text-transform: uppercase; color: #D4D4D8; text-align: center">Честная игра —<br>единственный путь<br>к вершине</div>
<div style="width: 100%; height: 1px; background: linear-gradient(90deg, rgba(255,85,0,0), rgba(255,85,0,0.8), rgba(255,85,0,0))"></div>
</div>
<div style="position: absolute; left: 40px; top: 430px; width: 310px; min-height: 60px; text-align: center; {F}; font-size: 19px; font-weight: 500; line-height: 1.45; color: #FFFFFF; opacity: {{{{typeOp}}}}; transform: translateY({{{{typeY}}}}); transition: opacity 0.4s ease, transform 0.6s {E}">{{{{typed}}}}<span class="caret" style="color: #FF5500; display: {{{{caretShow}}}}">▍</span></div>

<button type="button" onClick="{{{{mainAct}}}}" disabled="{{{{mainOff}}}}" style="position: absolute; left: 22px; right: 22px; bottom: 32px; height: 56px; border: 0; border-radius: 14px; background: #FF5500; color: #0B0B0C; {F}; font-size: 20px; font-weight: 700; letter-spacing: 1px; z-index: 40; opacity: {{{{btnOp}}}}; transform: translateY({{{{btnY}}}}) scale({{{{btnSc}}}}); pointer-events: {{{{btnPe}}}}; transition: opacity 0.4s ease, transform 0.5s {E}">{{{{btnLabel}}}}</button>

<div style="position: absolute; left: 72px; top: 30px; display: flex; flex-direction: column; gap: 2px; opacity: {{{{hdOp}}}}; transform: translateX({{{{hdX}}}}); transition: opacity 0.4s ease, transform 0.5s {E}"><div style="{F}; font-weight: 700; font-size: 19px; line-height: 1; letter-spacing: 2px; color: #FFFFFF">CLUTCH</div><div style="{F}; font-weight: 500; font-size: 11px; letter-spacing: 6px; color: #FF7A33">FACEIT</div></div>
<div style="position: absolute; left: 20px; top: 84px; display: flex; flex-direction: column; gap: 4px; opacity: {{{{ttOp}}}}; transform: translateX({{{{ttX}}}}); transition: opacity 0.45s ease, transform 0.6s {E}">
<h1 style="margin: 0; {F}; font-size: 28px; font-weight: 700; color: #FFFFFF">Правила</h1>
<div style="font-size: 13px; color: #A8A8AE">Действуют с 19.12.2026 · прочитай перед стартом</div>
</div>
<div style="position: absolute; left: 20px; right: 20px; top: 156px; display: flex; gap: 5px"><sc-for list="{{{{bars}}}}" as="b" hint-placeholder-count="6"><div style="flex-grow: 1; height: 4px; border-radius: 2px; background: {{{{b.c}}}}; transform-origin: left; transform: scaleX({{{{b.sc}}}}); transition: transform 0.45s {E} {{{{b.delay}}}}, background 0.4s ease"></div></sc-for></div>

<div onTouchStart="{{{{ts}}}}" onTouchEnd="{{{{te}}}}" style="position: absolute; left: 20px; right: 20px; top: 178px; bottom: 104px; perspective: 1200px">
<sc-for list="{{{{cards}}}}" as="c" hint-placeholder-count="6">
<div aria-hidden="{{{{c.hidden}}}}" style="position: absolute; inset: 0; box-sizing: border-box; background: rgba(20,20,22,0.94); border: 1px solid {{{{c.border}}}}; border-radius: 20px; padding: 18px 16px; display: flex; flex-direction: column; gap: 6px; overflow-y: auto; box-shadow: 0 10px 40px rgba(0,0,0,0.5), 0 0 30px rgba(255,85,0,0.10); transform: {{{{c.tf}}}}; opacity: {{{{c.op}}}}; z-index: {{{{c.z}}}}; pointer-events: {{{{c.pe}}}}; filter: blur({{{{c.blur}}}}); transition: transform 0.7s cubic-bezier(.2,.9,.25,1.05) {{{{c.delay}}}}, opacity 0.5s ease {{{{c.delay}}}}, filter 0.5s ease {{{{c.delay}}}}">
<div style="display: flex; align-items: center; gap: 12px; padding-bottom: 6px">
<span style="width: 40px; height: 40px; border-radius: 11px; background: #FF5500; color: #0B0B0C; {F}; font-weight: 700; font-size: 20px; display: flex; align-items: center; justify-content: center; flex-shrink: 0">{{{{c.n}}}}</span>
<div style="display: flex; flex-direction: column"><span style="{F}; font-size: 21px; font-weight: 700; color: #FFFFFF">{{{{c.title}}}}</span><span style="font-size: 12px; color: #8E8E95">Раздел {{{{c.n}}}} из 6</span></div>
</div>
<sc-for list="{{{{c.items}}}}" as="r" hint-placeholder-count="4">
<div style="display: flex; flex-direction: column; gap: 8px; padding: 12px 0; border-top: 1px solid rgba(255,255,255,0.06); opacity: {{{{r.op}}}}; transform: translateY({{{{r.y}}}}); transition: opacity 0.45s ease {{{{r.delay}}}}, transform 0.55s {E} {{{{r.delay}}}}">
<div style="display: flex; gap: 10px"><div style="{F}; font-size: 13px; font-weight: 700; color: #FF7A33; min-width: 26px">{{{{r.n}}}}</div><div style="font-size: 14px; line-height: 1.45; color: #E6E6EA">{{{{r.text}}}}</div></div>
<sc-if value="{{{{r.hasPen}}}}" hint-placeholder-val="{{{{ true }}}}"><div style="display: flex; align-items: center; gap: 8px; padding-left: 36px"><span style="font-size: 10px; font-weight: 800; letter-spacing: 1px; padding: 3px 7px; border-radius: 6px; color: {{{{r.color}}}}; background: {{{{r.bg}}}}">{{{{r.tag}}}}</span><span style="font-size: 12px; color: {{{{r.color}}}}">{{{{r.pen}}}}</span></div></sc-if>
</div>
</sc-for>
</div>
</sc-for>
</div>

<div style="position: absolute; left: 20px; right: 20px; bottom: 28px; opacity: {{{{ctlOp}}}}; transform: translateY({{{{ctlY}}}}); pointer-events: {{{{ctlPe}}}}; transition: opacity 0.4s ease, transform 0.5s {E}">
<sc-if value="{{{{notLast}}}}" hint-placeholder-val="{{{{ true }}}}"><div style="display: flex; gap: 10px">
<button type="button" onClick="{{{{prev}}}}" aria-label="Назад" style="width: 54px; height: 54px; border-radius: 14px; border: 1px solid rgba(255,255,255,0.12); background: rgba(20,20,22,0.8); display: flex; align-items: center; justify-content: center"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>
<button type="button" onClick="{{{{next}}}}" style="flex-grow: 1; height: 54px; border: 0; border-radius: 14px; background: #FF5500; color: #0B0B0C; {F}; font-size: 18px; font-weight: 700; letter-spacing: 1px">ДАЛЬШЕ</button>
</div></sc-if>
<sc-if value="{{{{isLast}}}}" hint-placeholder-val="{{{{ false }}}}"><div style="display: flex; flex-direction: column; gap: 6px">
<label style="display: flex; align-items: center; gap: 10px; font-size: 14px; color: #E6E6EA; min-height: 40px"><input type="checkbox" checked="{{{{accepted}}}}" onChange="{{{{toggleAccept}}}}" style="width: 22px; height: 22px; accent-color: #FF5500; margin: 0">Я прочитал и принимаю правила</label>
<div style="display: flex; gap: 10px"><button type="button" onClick="{{{{prev}}}}" aria-label="Назад" style="width: 54px; height: 54px; border-radius: 14px; border: 1px solid rgba(255,255,255,0.12); background: rgba(20,20,22,0.8); display: flex; align-items: center; justify-content: center"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>
<button type="button" disabled="{{{{locked}}}}" style="flex-grow: 1; height: 54px; border: 0; border-radius: 14px; background: {{{{btnBg}}}}; color: {{{{btnColor}}}}; {F}; font-size: 18px; font-weight: 700; letter-spacing: 1px; transition: background 0.3s ease, color 0.3s ease">ДАЛЕЕ</button></div>
</div></sc-if>
</div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":390,"height":844}}}}'>
class Component extends DCLogic {{
{es}
data = {DATA};
TEXT = 'Перед игрой — ознакомься с правилами проекта';
FLY = [[-170,-150,-45],[-70,-230,30],[30,-200,-35],[80,190,40],[170,-110,50],[150,210,-30]];
state = {{ phase: 0, typed: 0, step: 0, idx: 0, accepted: false }};
timers = [];
calm() {{ return !!(this.mq && this.mq.matches); }}
later(fn, ms) {{ this.timers.push(setTimeout(fn, this.calm() ? 0 : ms)); }}
componentDidMount() {{ this.startEmbers(); }}
componentWillUnmount() {{ this.stopEmbers(); this.timers.forEach(clearTimeout); clearInterval(this.iv); }}
start = () => {{
  this.setState({{ phase: 1, typed: 0 }});
  if (this.calm()) {{ this.setState({{ typed: this.TEXT.length }}); return; }}
  this.later(() => {{ this.iv = setInterval(() => {{
    const n = this.state.typed + 1; this.setState({{ typed: n }});
    if (n >= this.TEXT.length) clearInterval(this.iv);
  }}, 38); }}, 500);
}};
open = () => {{
  this.setState({{ phase: 2, step: 0 }});
  [[1, 700], [2, 900], [3, 1080], [4, 1250], [5, 1450], [6, 2150]].forEach(([s, ms]) => this.later(() => this.setState({{ step: s }}), ms));
}};
go = (d) => this.setState({{ idx: Math.max(0, Math.min(this.data.length - 1, this.state.idx + d)) }});
prev = () => this.go(-1);
next = () => this.go(1);
ts = (e) => {{ this.tx = e.touches[0].clientX; }};
te = (e) => {{ const dx = e.changedTouches[0].clientX - (this.tx ?? 0); if (dx < -50) this.go(1); if (dx > 50) this.go(-1); }};
toggleAccept = () => this.setState({{ accepted: !this.state.accepted }});
renderVals() {{
  const {{ phase, typed, step, idx, accepted }} = this.state;
  const built = phase === 2, done = typed >= this.TEXT.length, dealt = built && step >= 5, last = idx === this.data.length - 1;
  const letters = 'CLUTCH'.split('').map((ch, i) => {{ const f = this.FLY[i]; return {{ ch, tf: built ? `translate(${{f[0]}}px, ${{f[1]}}px) rotate(${{f[2]}}deg) scale(0.4)` : 'none', op: built ? 0 : 1, blur: built ? '6px' : '0px', delay: built ? (i * 0.04) + 's' : '0s' }}; }});
  const cards = this.data.map((c, k) => {{
    const d = k - idx; let tf, op, z, blur = '0px';
    if (!dealt) {{ tf = `translateY(110%) rotate(${{8 - k * 3}}deg) scale(0.9)`; op = 0; z = 10 - k; }}
    else if (d < 0) {{ tf = 'translateX(-125%) rotate(-16deg) rotateY(25deg)'; op = 0; z = 20; blur = '4px'; }}
    else if (d === 0) {{ tf = 'none'; op = 1; z = 15; }}
    else {{ const m = Math.min(d, 2); tf = `translateY(${{m * 14}}px) scale(${{1 - m * 0.05}})`; op = d > 2 ? 0 : 1 - m * 0.35; z = 15 - d; blur = d > 0 ? '1px' : '0px'; }}
    const cur = dealt && d === 0;
    const items = c.items.map((r, i) => ({{ ...r, op: cur ? 1 : 0, y: cur ? '0px' : '14px', delay: cur ? (0.28 + i * 0.07) + 's' : '0s' }}));
    return {{ ...c, items, tf, op, z, blur, pe: d === 0 && dealt ? 'auto' : 'none', hidden: d !== 0, border: d === 0 ? 'rgba(255,85,0,0.45)' : 'rgba(255,255,255,0.08)', delay: !dealt ? '0s' : (step === 5 && this.state.idx === 0 ? ((this.data.length - k) * 0.06) + 's' : '0s') }};
  }});
  return {{
    setCv: this.setCv,
    glowOp: built ? 0 : 1, glowSc: built ? 0.2 : 1,
    lgX: built ? '24px' : '120px', lgY: built ? '28px' : '150px', lgS: built ? '34px' : '150px',
    plateSc: step >= 1 ? 1 : 0, plateRot: step >= 1 ? '0deg' : '-90deg', plateOp: step >= 1 ? 1 : 0,
    letters, faceSc: built ? 0 : 1, faceOp: built ? 0 : 1,
    tagOp: phase === 0 ? 1 : 0, tagY: phase === 0 ? '0px' : '-14px', tagBlur: phase === 0 ? '0px' : '6px',
    typed: this.TEXT.slice(0, typed), caretShow: phase === 1 ? 'inline' : 'none',
    typeOp: phase === 1 ? 1 : 0, typeY: phase === 2 ? '-30px' : '0px',
    btnLabel: phase === 0 ? 'НАЧАТЬ' : 'ОЗНАКОМИТЬСЯ', mainAct: phase === 0 ? this.start : this.open, mainOff: phase === 2 || (phase === 1 && !done),
    btnOp: phase === 0 || (phase === 1 && done) ? 1 : 0, btnY: phase === 0 || (phase === 1 && done) ? '0px' : '24px', btnSc: phase === 2 ? 0.9 : 1, btnPe: phase === 2 || (phase === 1 && !done) ? 'none' : 'auto',
    hdOp: step >= 2 ? 1 : 0, hdX: step >= 2 ? '0px' : '-16px',
    ttOp: step >= 3 ? 1 : 0, ttX: step >= 3 ? '0px' : '-40px',
    bars: this.data.map((_, k) => ({{ c: k <= idx ? '#FF5500' : 'rgba(255,255,255,0.14)', sc: step >= 4 ? 1 : 0, delay: step === 4 ? (k * 0.06) + 's' : '0s' }})),
    cards, ctlOp: step >= 6 ? 1 : 0, ctlY: step >= 6 ? '0px' : '30px', ctlPe: step >= 6 ? 'auto' : 'none',
    notLast: !last, isLast: last, prev: this.prev, next: this.next, ts: this.ts, te: this.te,
    accepted, locked: !accepted, toggleAccept: this.toggleAccept, btnBg: accepted ? '#FF5500' : '#2A2A2E', btnColor: accepted ? '#0B0B0C' : '#6E6E75'
  }};
}}
}}
</script>
</body>
</html>
'''
open(f"{P}/Welcome.dc.html","w").write(html)
print(len(html))
