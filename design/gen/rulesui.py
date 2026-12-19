import json,re
exec(open('/home/claude/gen/bg.py').read().split("boards=[")[0])
P="/home/claude/clutch-bg/project"
data=json.load(open('/home/claude/gen/rules.json'))
DATA=json.dumps(data,ensure_ascii=False)
es=embers_script.replace("length: 46","length: 34").replace("r: 0.8 + Math.random() * 1.8","r: 0.6 + Math.random() * 1.1").replace("ctx.shadowBlur = 10","ctx.shadowBlur = 6")
es=es.replace("renderVals() { return { setCv: this.setCv }; }","")
EBG='''<div style="position: absolute; left: 0; right: 0; bottom: 0; height: 300px; background: radial-gradient(ellipse 70% 60% at 50% 100%, rgba(255,85,0,0.18), rgba(11,11,12,0) 70%)"></div>
<canvas ref="{{setCv}}" aria-hidden="true" style="position: absolute; inset: 0; width: 390px; height: 844px"></canvas>'''
HEAD=f'''<div style="display: flex; align-items: center; gap: 10px">
<div style="width: 42px; height: 42px; border-radius: 12px; background: linear-gradient(145deg, #1E1E22, #111113); border: 1px solid rgba(255,85,0,0.55); box-shadow: 0 0 14px rgba(255,85,0,0.28); display: flex; align-items: center; justify-content: center; flex-shrink: 0"><img src="{LOGO}" alt="Логотип Clutch" style="width: 34px; height: 34px; mix-blend-mode: screen"></div>
<div style="display: flex; flex-direction: column; gap: 2px"><div style="font-family: 'Chakra Petch', sans-serif; font-weight: 700; font-size: 19px; line-height: 1; letter-spacing: 2px; color: #FFFFFF">CLUTCH</div><div style="font-family: 'Chakra Petch', sans-serif; font-weight: 500; font-size: 11px; letter-spacing: 6px; color: #FF7A33">FACEIT</div></div>
</div>
<div style="display: flex; flex-direction: column; gap: 4px">
<h1 style="margin: 0; font-family: 'Chakra Petch', sans-serif; font-size: 28px; font-weight: 700; color: #FFFFFF">Правила</h1>
<div style="font-size: 13px; color: #A8A8AE">Действуют с 19.12.2026 · прочитай перед стартом</div>
</div>'''
RULE='''<div style="display: flex; flex-direction: column; gap: 8px; padding: 12px 0; border-top: 1px solid rgba(255,255,255,0.06)">
<div style="display: flex; gap: 10px"><div style="font-family: 'Chakra Petch', sans-serif; font-size: 13px; font-weight: 700; color: #FF7A33; min-width: 26px">{{r.n}}</div><div style="font-size: 14px; line-height: 1.45; color: #E6E6EA">{{r.text}}</div></div>
<sc-if value="{{r.hasPen}}" hint-placeholder-val="{{ true }}"><div style="display: flex; align-items: center; gap: 8px; padding-left: 36px"><span style="font-size: 10px; font-weight: 800; letter-spacing: 1px; padding: 3px 7px; border-radius: 6px; color: {{r.color}}; background: {{r.bg}}">{{r.tag}}</span><span style="font-size: 12px; color: {{r.color}}">{{r.pen}}</span></div></sc-if>
</div>'''
ACCEPT='''<label style="display: flex; align-items: center; gap: 10px; font-size: 14px; color: #E6E6EA; min-height: 44px"><input type="checkbox" checked="{{accepted}}" onChange="{{toggleAccept}}" style="width: 22px; height: 22px; accent-color: #FF5500; margin: 0">Я прочитал и принимаю правила</label>
<button type="button" disabled="{{locked}}" style="height: 54px; border: 0; border-radius: 14px; background: {{btnBg}}; color: {{btnColor}}; font-family: 'Chakra Petch', sans-serif; font-size: 18px; font-weight: 700; letter-spacing: 1px">ДАЛЕЕ</button>'''
def wrap(name,title,body,logic):
    html=page(name,title,"",EBG,es+"\n"+logic)
    return re.sub(r'<div style="position: absolute; inset: 0; display: flex; flex-direction: column; padding: 28px 22px 32px.*?НАЙТИ МАТЧ</button>\n</div>', body, html, count=1, flags=re.S)
# Accordion
acc_body=f'''<div style="position: absolute; inset: 0; display: flex; flex-direction: column; padding: 24px 20px 24px; box-sizing: border-box; gap: 16px">
{HEAD}
<div style="flex-grow: 1; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; gap: 10px">
<sc-for list="{{{{sections}}}}" as="s" hint-placeholder-count="6">
<div style="background: rgba(20,20,22,0.78); border: 1px solid {{{{s.border}}}}; border-radius: 16px; overflow: hidden">
<button type="button" onClick="{{{{s.toggle}}}}" aria-expanded="{{{{s.open}}}}" style="width: 100%; display: flex; align-items: center; gap: 12px; padding: 14px; background: transparent; border: 0; color: #FFFFFF; text-align: left; min-height: 56px">
<span style="width: 32px; height: 32px; border-radius: 9px; background: rgba(255,85,0,0.14); color: #FF7A33; font-family: 'Chakra Petch', sans-serif; font-weight: 700; font-size: 15px; display: flex; align-items: center; justify-content: center; flex-shrink: 0">{{{{s.n}}}}</span>
<span style="flex-grow: 1; font-family: 'Chakra Petch', sans-serif; font-size: 17px; font-weight: 700">{{{{s.title}}}}</span>
<span style="font-size: 12px; color: #8E8E95">{{{{s.count}}}}</span>
<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" style="transform: {{{{s.rot}}}}; transition: transform 0.2s"><path d="M6 9l6 6 6-6" fill="none" stroke="#FF7A33" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg>
</button>
<sc-if value="{{{{s.open}}}}" hint-placeholder-val="{{{{ false }}}}"><div style="padding: 0 14px 4px">
<sc-for list="{{{{s.items}}}}" as="r" hint-placeholder-count="4">{RULE}</sc-for>
</div></sc-if>
</div>
</sc-for>
</div>
<div style="display: flex; flex-direction: column; gap: 8px">{ACCEPT}</div>
</div>'''
common_logic=f'''data = {DATA};
state = {{ open: '1', accepted: false, idx: 0 }};
toggleAccept = () => this.setState({{ accepted: !this.state.accepted }});
btnVals() {{ const a = this.state.accepted; return {{ accepted: a, locked: !a, toggleAccept: this.toggleAccept, btnBg: a ? '#FF5500' : '#2A2A2E', btnColor: a ? '#0B0B0C' : '#6E6E75' }}; }}'''
acc_logic=common_logic+'''
renderVals() {
  const sections = this.data.map((s) => { const open = this.state.open === s.n; return { ...s, open, count: s.items.length + ' п.', rot: open ? 'rotate(180deg)' : 'rotate(0deg)', border: open ? 'rgba(255,85,0,0.45)' : 'rgba(255,255,255,0.07)', toggle: () => this.setState({ open: open ? null : s.n }) }; });
  return { setCv: this.setCv, sections, ...this.btnVals() };
}'''
open(f"{P}/RulesList.dc.html","w").write(wrap("RulesList","Правила: разделы",acc_body,acc_logic))
# Cards
card_body=f'''<div style="position: absolute; inset: 0; display: flex; flex-direction: column; padding: 24px 20px 24px; box-sizing: border-box; gap: 14px">
{HEAD}
<div style="display: flex; gap: 5px"><sc-for list="{{{{bars}}}}" as="b" hint-placeholder-count="6"><div style="flex-grow: 1; height: 4px; border-radius: 2px; background: {{{{b.c}}}}"></div></sc-for></div>
<div onTouchStart="{{{{ts}}}}" onTouchEnd="{{{{te}}}}" style="flex-grow: 1; min-height: 0; background: rgba(20,20,22,0.82); border: 1px solid rgba(255,85,0,0.40); border-radius: 20px; padding: 18px 16px; display: flex; flex-direction: column; gap: 6px; overflow-y: auto; box-shadow: 0 0 30px rgba(255,85,0,0.10)">
<div style="display: flex; align-items: center; gap: 12px; padding-bottom: 6px">
<span style="width: 40px; height: 40px; border-radius: 11px; background: #FF5500; color: #0B0B0C; font-family: 'Chakra Petch', sans-serif; font-weight: 700; font-size: 20px; display: flex; align-items: center; justify-content: center">{{{{cur.n}}}}</span>
<div style="display: flex; flex-direction: column"><span style="font-family: 'Chakra Petch', sans-serif; font-size: 21px; font-weight: 700; color: #FFFFFF">{{{{cur.title}}}}</span><span style="font-size: 12px; color: #8E8E95">Раздел {{{{pos}}}} из {{{{total}}}}</span></div>
</div>
<sc-for list="{{{{cur.items}}}}" as="r" hint-placeholder-count="4">{RULE}</sc-for>
</div>
<sc-if value="{{{{isLast}}}}" hint-placeholder-val="{{{{ false }}}}"><div style="display: flex; flex-direction: column; gap: 8px">{ACCEPT}</div></sc-if>
<sc-if value="{{{{notLast}}}}" hint-placeholder-val="{{{{ true }}}}"><div style="display: flex; gap: 10px">
<button type="button" onClick="{{{{prev}}}}" aria-label="Назад" style="width: 54px; height: 54px; border-radius: 14px; border: 1px solid rgba(255,255,255,0.12); background: rgba(20,20,22,0.8); display: flex; align-items: center; justify-content: center"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>
<button type="button" onClick="{{{{next}}}}" style="flex-grow: 1; height: 54px; border: 0; border-radius: 14px; background: #FF5500; color: #0B0B0C; font-family: 'Chakra Petch', sans-serif; font-size: 18px; font-weight: 700; letter-spacing: 1px">ДАЛЬШЕ</button>
</div></sc-if>
</div>'''
card_logic=common_logic+'''
go = (d) => this.setState({ idx: Math.max(0, Math.min(this.data.length - 1, this.state.idx + d)) });
prev = () => this.go(-1);
next = () => this.go(1);
ts = (e) => { this.tx = e.touches[0].clientX; };
te = (e) => { const dx = e.changedTouches[0].clientX - (this.tx ?? 0); if (dx < -50) this.go(1); if (dx > 50) this.go(-1); };
renderVals() {
  const i = this.state.idx, last = i === this.data.length - 1;
  const bars = this.data.map((_, k) => ({ c: k <= i ? '#FF5500' : 'rgba(255,255,255,0.14)' }));
  return { setCv: this.setCv, cur: this.data[i], pos: i + 1, total: this.data.length, bars, isLast: last, notLast: !last, prev: this.prev, next: this.next, ts: this.ts, te: this.te, ...this.btnVals() };
}'''
open(f"{P}/RulesCards.dc.html","w").write(wrap("RulesCards","Правила: карточки",card_body,card_logic))
idx=json.load(open(f"{P}/canvas.json"))
for i,n in enumerate(["RulesList","RulesCards"]):
    idx["boards"][f"{n}.dc.html"]={"x":1410+i*470,"y":1060,"w":390,"h":844,"title":["Правила · разделы","Правила · карточки"][i],"is_interactive":True}
    if f"{n}.dc.html" not in idx["order"]: idx["order"].append(f"{n}.dc.html")
json.dump(idx,open(f"{P}/canvas.json","w"),ensure_ascii=False)
for n in ["RulesList","RulesCards"]:
    s=open(f"{P}/{n}.dc.html").read(); print(n, "НАЙТИ МАТЧ" in s, len(s))
