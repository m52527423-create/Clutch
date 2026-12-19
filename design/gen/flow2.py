import json
exec(open('/home/claude/gen/bg.py').read().split("boards=[")[0])
P="/home/claude/clutch-bg/project"
DATA=json.dumps(json.load(open('/home/claude/gen/rules.json')),ensure_ascii=False)
es=embers_script.replace("length: 46","length: 34").replace("r: 0.8 + Math.random() * 1.8","r: 0.6 + Math.random() * 1.1").replace("ctx.shadowBlur = 10","ctx.shadowBlur = 6")
es=es.replace("componentDidMount() {","startEmbers() {").replace("componentWillUnmount() {","stopEmbers() {").replace("renderVals() { return { setCv: this.setCv }; }","")
F="font-family: 'Chakra Petch', sans-serif"
E="cubic-bezier(.77,0,.18,1)"
def mv(op,tf,extra=""):  # style fragment for an animated block
    return f"opacity: {{{{{op}}}}}; transform: {{{{{tf}}}}}; transition: opacity 0.45s ease, transform 0.6s {E}{extra}"
BACK='<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg>'
INPUT="width: 100%; box-sizing: border-box; height: 54px; border-radius: 14px; border: 1px solid rgba(255,255,255,0.12); background: #141416; color: #FFFFFF; font-size: 17px; padding: 0 16px; outline: none; " + F
html=f'''<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<title>Clutch — вход: приветствие, правила, аккаунт, профиль</title>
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
@keyframes ring{{0%{{box-shadow:0 0 0 0 rgba(255,85,0,0.55)}}100%{{box-shadow:0 0 0 18px rgba(255,85,0,0)}}}}
.caret{{animation:blink 0.9s steps(1) infinite}}
.ring{{animation:ring 1.6s ease-out infinite}}
.deck{{scrollbar-width:thin;scrollbar-color:rgba(255,85,0,0.6) transparent}}
.inp:focus{{border-color:#FF5500 !important;box-shadow:0 0 0 3px rgba(255,85,0,0.18)}}
@media (prefers-reduced-motion: reduce){{.t,.t *{{transition:none !important}}.caret,.ring{{animation:none}}}}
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
<div style="position: absolute; left: 40px; top: 430px; width: 310px; min-height: 60px; text-align: center; {F}; font-size: 19px; font-weight: 500; line-height: 1.45; color: #FFFFFF; opacity: {{{{typeOp}}}}; transform: translateY({{{{typeY}}}}); transition: opacity 0.4s ease, transform 0.6s {E}">{{{{introT}}}}<span class="caret" style="color: #FF5500; display: {{{{caretShow}}}}">▍</span></div>

<button type="button" onClick="{{{{mainAct}}}}" disabled="{{{{mainOff}}}}" style="position: absolute; left: 22px; right: 22px; bottom: 32px; height: 56px; border: 0; border-radius: 14px; background: #FF5500; color: #0B0B0C; {F}; font-size: 20px; font-weight: 700; letter-spacing: 1px; z-index: 40; opacity: {{{{btnOp}}}}; transform: translateY({{{{btnY}}}}) scale({{{{btnSc}}}}); pointer-events: {{{{btnPe}}}}; transition: opacity 0.4s ease, transform 0.5s {E}">{{{{btnLabel}}}}</button>

<div style="position: absolute; left: 72px; top: 30px; display: flex; flex-direction: column; gap: 2px; opacity: {{{{hdOp}}}}; transform: translateX({{{{hdX}}}}); transition: opacity 0.4s ease, transform 0.5s {E}"><div style="{F}; font-weight: 700; font-size: 19px; line-height: 1; letter-spacing: 2px; color: #FFFFFF">CLUTCH</div><div style="{F}; font-weight: 500; font-size: 11px; letter-spacing: 6px; color: #FF7A33">FACEIT</div></div>

<sc-for list="{{{{titles}}}}" as="h" hint-placeholder-count="3"><div style="position: absolute; left: 20px; right: 20px; top: 84px; display: flex; flex-direction: column; gap: 4px; opacity: {{{{h.op}}}}; transform: translateX({{{{h.x}}}}); transition: opacity 0.45s ease, transform 0.6s {E}; pointer-events: none">
<div style="{F}; font-size: 28px; font-weight: 700; color: #FFFFFF">{{{{h.title}}}}</div>
<div style="font-size: 13px; color: #A8A8AE; min-height: 18px">{{{{h.sub}}}}<span class="caret" style="color: #FF5500; display: {{{{h.caret}}}}">▍</span></div>
</div></sc-for>
<div style="position: absolute; left: 20px; right: 20px; top: 156px; display: flex; gap: 5px; opacity: {{{{barsOp}}}}; transition: opacity 0.4s ease"><sc-for list="{{{{bars}}}}" as="b" hint-placeholder-count="6"><div style="flex-grow: 1; height: 4px; border-radius: 2px; background: {{{{b.c}}}}; transform-origin: left; transform: scaleX({{{{b.sc}}}}); transition: transform 0.45s {E} {{{{b.delay}}}}, background 0.4s ease"></div></sc-for></div>

<div onTouchStart="{{{{ts}}}}" onTouchEnd="{{{{te}}}}" style="position: absolute; left: 20px; right: 20px; top: 178px; bottom: 104px; perspective: 1200px; pointer-events: {{{{deckPe}}}}">
<sc-for list="{{{{cards}}}}" as="c" hint-placeholder-count="6">
<div class="deck" aria-hidden="{{{{c.hidden}}}}" style="position: absolute; inset: 0; box-sizing: border-box; background: #141416; border: 1px solid {{{{c.border}}}}; border-radius: 20px; padding: 18px 16px; display: flex; flex-direction: column; gap: 6px; overflow-y: auto; box-shadow: 0 10px 40px rgba(0,0,0,0.5), 0 0 30px rgba(255,85,0,0.10); transform: {{{{c.tf}}}}; opacity: {{{{c.op}}}}; z-index: {{{{c.z}}}}; pointer-events: {{{{c.pe}}}}; filter: blur({{{{c.blur}}}}); transition: transform 0.7s cubic-bezier(.2,.9,.25,1.05) {{{{c.delay}}}}, opacity 0.5s ease {{{{c.delay}}}}, filter 0.5s ease {{{{c.delay}}}}">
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

<div style="position: absolute; left: 20px; right: 20px; bottom: 28px; {mv('ctlOp','ctlTf')}; pointer-events: {{{{ctlPe}}}}">
<sc-if value="{{{{notLast}}}}" hint-placeholder-val="{{{{ true }}}}"><div style="display: flex; gap: 10px">
<button type="button" onClick="{{{{prev}}}}" aria-label="Назад" style="width: 54px; height: 54px; border-radius: 14px; border: 1px solid rgba(255,255,255,0.12); background: rgba(20,20,22,0.8); display: flex; align-items: center; justify-content: center">{BACK}</button>
<button type="button" onClick="{{{{next}}}}" style="flex-grow: 1; height: 54px; border: 0; border-radius: 14px; background: #FF5500; color: #0B0B0C; {F}; font-size: 18px; font-weight: 700; letter-spacing: 1px">ДАЛЬШЕ</button>
</div></sc-if>
<sc-if value="{{{{isLast}}}}" hint-placeholder-val="{{{{ false }}}}"><div style="display: flex; flex-direction: column; gap: 6px">
<label style="display: flex; align-items: center; gap: 10px; font-size: 14px; color: #E6E6EA; min-height: 40px"><input type="checkbox" checked="{{{{accepted}}}}" onChange="{{{{toggleAccept}}}}" style="width: 22px; height: 22px; accent-color: #FF5500; margin: 0">Я прочитал и принимаю правила</label>
<div style="display: flex; gap: 10px"><button type="button" onClick="{{{{prev}}}}" aria-label="Назад" style="width: 54px; height: 54px; border-radius: 14px; border: 1px solid rgba(255,255,255,0.12); background: rgba(20,20,22,0.8); display: flex; align-items: center; justify-content: center">{BACK}</button>
<button type="button" onClick="{{{{toForm}}}}" disabled="{{{{locked}}}}" style="flex-grow: 1; height: 54px; border: 0; border-radius: 14px; background: {{{{acBg}}}}; color: {{{{acColor}}}}; {F}; font-size: 18px; font-weight: 700; letter-spacing: 1px; transition: background 0.3s ease, color 0.3s ease">ДАЛЕЕ</button></div>
</div></sc-if>
</div>

<div style="position: absolute; left: 20px; right: 20px; top: 180px; display: flex; flex-direction: column; gap: 18px; pointer-events: {{{{formPe}}}}">
<div style="display: flex; flex-direction: column; gap: 8px; {mv('f1Op','f1Tf')}"><label for="cf-nick" style="font-size: 13px; color: #A8A8AE; letter-spacing: 1px">НИКНЕЙМ В WALKERX</label><input id="cf-nick" class="inp" type="text" maxlength="20" autocomplete="off" placeholder="Как в игре, буква в букву" value="{{{{nick}}}}" onChange="{{{{onNick}}}}" style="{INPUT}"></div>
<div style="display: flex; flex-direction: column; gap: 8px; {mv('f2Op','f2Tf')}"><label for="cf-id" style="font-size: 13px; color: #A8A8AE; letter-spacing: 1px">ИГРОВОЙ ID</label><input id="cf-id" class="inp" type="text" inputmode="numeric" maxlength="12" autocomplete="off" placeholder="Только цифры" value="{{{{gid}}}}" onChange="{{{{onGid}}}}" style="{INPUT}"></div>
<div style="display: flex; gap: 10px; align-items: flex-start; padding: 12px 14px; border-radius: 12px; background: rgba(255,85,0,0.08); border: 1px solid rgba(255,85,0,0.22); {mv('f3Op','f3Tf')}"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" style="flex-shrink: 0; margin-top: 1px"><circle cx="12" cy="12" r="9" fill="none" stroke="#FF7A33" stroke-width="2"></circle><path d="M12 8v5M12 16.5v.5" stroke="#FF7A33" stroke-width="2" stroke-linecap="round"></path></svg><div style="font-size: 13px; line-height: 1.45; color: #E6E6EA">Ник и ID должны совпадать с игрой — иначе смена ника и мут по п. 1.2</div></div>
</div>
<button type="button" onClick="{{{{toProfile}}}}" disabled="{{{{formLocked}}}}" style="position: absolute; left: 20px; right: 20px; bottom: 32px; height: 56px; border: 0; border-radius: 14px; background: {{{{fBg}}}}; color: {{{{fColor}}}}; {F}; font-size: 20px; font-weight: 700; letter-spacing: 1px; {mv('f4Op','f4Tf',', background 0.3s ease, color 0.3s ease')}; pointer-events: {{{{f4Pe}}}}">ПРИВЯЗАТЬ</button>

<div style="position: absolute; left: 20px; right: 20px; top: 170px; box-sizing: border-box; padding: 20px; border-radius: 24px; background: #141416; border: 1px solid rgba(255,255,255,0.10); box-shadow: 0 0 40px rgba(255,85,0,{{{{cardGlow}}}}); opacity: {{{{p1Op}}}}; transform: {{{{p1Tf}}}}; transition: opacity 0.5s ease, transform 0.7s cubic-bezier(.2,1.25,.4,1), box-shadow 1s ease; pointer-events: {{{{profPe}}}}">
<div style="display: flex; align-items: center; gap: 16px">
<div style="position: relative; width: 92px; height: 92px; flex-shrink: 0; transform: scale({{{{avSc}}}}); transition: transform 0.5s cubic-bezier(.2,1.6,.4,1)">
<div style="width: 92px; height: 92px; box-sizing: border-box; border-radius: 18px; border: 3px solid #FF5500; overflow: hidden; background: linear-gradient(145deg, #FF7A33, #B33A00); display: flex; align-items: center; justify-content: center">
<sc-if value="{{{{hasAv}}}}" hint-placeholder-val="{{{{ false }}}}"><img src="{{{{avUrl}}}}" alt="Твоя аватарка" style="width: 100%; height: 100%; object-fit: cover"></sc-if>
<sc-if value="{{{{noAv}}}}" hint-placeholder-val="{{{{ true }}}}"><span style="{F}; font-size: 40px; font-weight: 700; color: #0B0B0C">{{{{initial}}}}</span></sc-if>
</div>
<div style="position: absolute; right: -5px; bottom: -5px; width: 18px; height: 18px; border-radius: 50%; background: #2BD46A; border: 3px solid #141416"></div>
</div>
<div style="display: flex; flex-direction: column; gap: 6px; min-width: 0; flex-grow: 1">
<div style="{F}; font-size: 24px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{{{nickT}}}}<span class="caret" style="color: #FF5500; display: {{{{nickCaret}}}}">▍</span></div>
<div style="display: flex; align-items: center; gap: 6px; font-size: 13px; color: #8E8E95; opacity: {{{{metaOp}}}}; transition: opacity 0.4s ease"><span style="font-size: 10px; font-weight: 800; letter-spacing: 1px; padding: 3px 7px; border-radius: 6px; color: #FF7A33; background: rgba(255,85,0,0.14)">НОВИЧОК</span><span>ID {{{{gid}}}}</span>
<button type="button" onClick="{{{{copyId}}}}" aria-label="Скопировать ID" style="width: 32px; height: 32px; border: 0; background: transparent; display: flex; align-items: center; justify-content: center; padding: 0"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2" fill="none" stroke="#8E8E95" stroke-width="2"></rect><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" fill="none" stroke="#8E8E95" stroke-width="2"></path></svg></button></div>
<div style="font-size: 12px; color: #2BD46A; min-height: 16px; opacity: {{{{copiedOp}}}}; transition: opacity 0.3s ease">ID скопирован</div>
</div>
<button type="button" onClick="{{{{editAcc}}}}" aria-label="Изменить ник и ID" style="position: absolute; right: 14px; top: 14px; width: 44px; height: 44px; border-radius: 50%; border: 1px solid rgba(255,255,255,0.16); background: transparent; display: flex; align-items: center; justify-content: center"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4l10-10-4-4L4 16v4zM14 6l4 4" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"></path></svg></button>
</div>
</div>
<div style="position: absolute; left: 20px; right: 20px; top: 392px; display: flex; flex-direction: column; align-items: center; gap: 10px; text-align: center; {mv('p2Op','p2Tf')}">
<div class="ring" style="width: 64px; height: 64px; border-radius: 50%; background: rgba(255,85,0,0.12); display: flex; align-items: center; justify-content: center"><svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z" fill="none" stroke="#FF7A33" stroke-width="2" stroke-linejoin="round"></path><circle cx="12" cy="13" r="3.5" fill="none" stroke="#FF7A33" stroke-width="2"></circle></svg></div>
<div style="{F}; font-size: 22px; font-weight: 700; color: #FFFFFF">{{{{avTitle}}}}</div>
<div style="font-size: 14px; line-height: 1.5; color: #A8A8AE; max-width: 300px">{{{{avText}}}}</div>
</div>
<div style="position: absolute; left: 20px; right: 20px; bottom: 32px; display: flex; flex-direction: column; gap: 10px; {mv('p3Op','p3Tf')}; pointer-events: {{{{profPe}}}}">
<label onClick="{{{{clickSnd}}}}" style="height: 56px; border-radius: 14px; background: #FF5500; color: #0B0B0C; {F}; font-size: 18px; font-weight: 700; letter-spacing: 1px; display: flex; align-items: center; justify-content: center; cursor: pointer">{{{{upLabel}}}}<input type="file" accept="image/*" onChange="{{{{onFile}}}}" style="position: absolute; width: 1px; height: 1px; opacity: 0; pointer-events: none"></label>
<button type="button" onClick="{{{{later}}}}" style="height: 50px; border-radius: 14px; border: 1px solid rgba(255,255,255,0.14); background: transparent; color: #E6E6EA; {F}; font-size: 16px; font-weight: 700; letter-spacing: 1px">{{{{laterLabel}}}}</button>
</div>
<div role="status" style="position: absolute; left: 40px; right: 40px; top: 760px; padding: 12px; border-radius: 12px; background: #1E1E22; border: 1px solid rgba(255,85,0,0.4); color: #FFFFFF; font-size: 14px; text-align: center; opacity: {{{{toastOp}}}}; transform: translateY({{{{toastY}}}}); transition: opacity 0.35s ease, transform 0.45s {E}; pointer-events: none; z-index: 50">Профиль готов! Дальше — главный экран</div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":390,"height":844}}}}'>
class Component extends DCLogic {{
{es}
data = {DATA};
INTRO = 'Перед игрой — ознакомься с правилами проекта';
FORMSUB = 'Последний шаг — привяжи игровой аккаунт';
FLY = [[-170,-150,-45],[-70,-230,30],[30,-200,-35],[80,190,40],[170,-110,50],[150,210,-30]];
state = {{ phase: 0, step: 0, fstep: 0, pstep: 0, idx: 0, accepted: false, introT: '', introDone: false, formT: '', nick: '', gid: '', nickT: '', avUrl: '', pop: false, copied: false, toast: false }};
timers = [];
ivs = {{}};
calm() {{ return !!(this.mq && this.mq.matches); }}
later_(fn, ms) {{ this.timers.push(setTimeout(fn, this.calm() ? 0 : ms)); }}
componentDidMount() {{ this.startEmbers(); }}
componentWillUnmount() {{ this.stopEmbers(); this.timers.forEach(clearTimeout); Object.values(this.ivs).forEach(clearInterval); if (this.ac) this.ac.close(); }}
audio() {{ try {{ if (!this.ac) {{ const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; this.ac = new A(); }} if (this.ac.state === 'suspended') this.ac.resume(); return this.ac; }} catch (e) {{ return null; }} }}
beep(f1, f2, dur, vol, type) {{ const ac = this.audio(); if (!ac) return; try {{ const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + dur + 0.02); }} catch (e) {{}} }}
click() {{ this.beep(1500, 600, 0.06, 0.09, 'triangle'); this.beep(190, 80, 0.09, 0.14, 'sine'); }}
tick() {{ this.beep(2000 + Math.random() * 700, 1500, 0.02, 0.03, 'square'); }}
whoosh() {{ const ac = this.audio(); if (!ac) return; try {{ const t = ac.currentTime, len = Math.floor(ac.sampleRate * 0.5), buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1; const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = buf; f.type = 'bandpass'; f.Q.value = 1.2; f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(2600, t + 0.45); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.12, t + 0.12); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5); s.connect(f); f.connect(g); g.connect(ac.destination); s.start(t); s.stop(t + 0.52); }} catch (e) {{}} }}
typeInto(key, text, speed, done) {{
  clearInterval(this.ivs[key]);
  if (this.calm()) {{ this.setState({{ [key]: text }}); if (done) done(); return; }}
  let n = 0; this.setState({{ [key]: '' }});
  this.ivs[key] = setInterval(() => {{ n++; this.setState({{ [key]: text.slice(0, n) }}); if (text[n - 1] !== ' ') this.tick(); if (n >= text.length) {{ clearInterval(this.ivs[key]); if (done) done(); }} }}, speed);
}}
clickSnd = () => this.click();
start = () => {{ this.click(); this.setState({{ phase: 1 }}); this.later_(() => this.typeInto('introT', this.INTRO, 40, () => this.setState({{ introDone: true }})), 500); }};
open = () => {{ this.click(); this.whoosh(); this.setState({{ phase: 2, step: 0 }}); [[1, 700], [2, 900], [3, 1080], [4, 1250], [5, 1450], [6, 2150]].forEach(([s, ms]) => this.later_(() => {{ this.setState({{ step: s }}); if (s === 5) this.whoosh(); }}, ms)); }};
go = (d) => {{ const i = Math.max(0, Math.min(this.data.length - 1, this.state.idx + d)); if (i !== this.state.idx) {{ this.click(); this.whoosh(); }} this.setState({{ idx: i }}); }};
prev = () => this.go(-1);
next = () => this.go(1);
ts = (e) => {{ this.tx = e.touches[0].clientX; }};
te = (e) => {{ const dx = e.changedTouches[0].clientX - (this.tx ?? 0); if (dx < -50) this.go(1); if (dx > 50) this.go(-1); }};
toggleAccept = () => {{ this.click(); this.setState({{ accepted: !this.state.accepted }}); }};
toForm = () => {{ if (!this.state.accepted) return; this.click(); this.whoosh(); this.setState({{ phase: 3, fstep: 0 }}); [[1, 450], [2, 700], [3, 820], [4, 950], [5, 1100]].forEach(([s, ms]) => this.later_(() => this.setState({{ fstep: s }}), ms)); this.later_(() => this.typeInto('formT', this.FORMSUB, 32), 600); }};
onNick = (e) => {{ this.setState({{ nick: e.target.value.slice(0, 20) }}); this.tick(); }};
onGid = (e) => {{ this.setState({{ gid: e.target.value.replace(/\\D/g, '').slice(0, 12) }}); this.tick(); }};
toProfile = () => {{ const s = this.state; if (!s.nick.trim() || s.gid.length < 4) return; this.click(); this.whoosh(); this.setState({{ phase: 4, pstep: 0, nickT: '', toast: false }}); [[1, 300], [2, 450], [3, 700]].forEach(([k, ms]) => this.later_(() => this.setState({{ pstep: k }}), ms)); this.later_(() => {{ this.setState({{ pop: true }}); this.later_(() => this.setState({{ pop: false }}), 260); }}, 750); this.later_(() => this.typeInto('nickT', s.nick.trim(), 70, () => {{ this.setState({{ pstep: 4 }}); this.later_(() => this.setState({{ pstep: 5 }}), 250); this.later_(() => this.setState({{ pstep: 6 }}), 420); }}), 850); }};
editAcc = () => {{ this.click(); this.whoosh(); this.setState({{ phase: 3, fstep: 5, toast: false }}); }};
copyId = () => {{ this.click(); try {{ navigator.clipboard.writeText(this.state.gid); }} catch (e) {{}} this.setState({{ copied: true }}); this.later_(() => this.setState({{ copied: false }}), 1500); }};
onFile = (e) => {{ const f = e.target.files && e.target.files[0]; if (!f) return; const url = URL.createObjectURL(f); this.click(); this.setState({{ avUrl: url, pop: true }}); this.later_(() => this.setState({{ pop: false }}), 280); }};
later = () => {{ this.click(); this.setState({{ toast: true }}); this.later_(() => this.setState({{ toast: false }}), 2600); }};
renderVals() {{
  const s = this.state, {{ phase, step, fstep, pstep, idx, accepted }} = s;
  const built = phase >= 2, dealt = phase === 2 && step >= 5, gone = phase >= 3, last = idx === this.data.length - 1;
  const on = (v) => v ? 1 : 0;
  const slide = (show, past) => show ? 'translateY(0px)' : (past ? 'translateY(-18px)' : 'translateY(22px)');
  const letters = 'CLUTCH'.split('').map((ch, i) => {{ const f = this.FLY[i]; return {{ ch, tf: built ? `translate(${{f[0]}}px, ${{f[1]}}px) rotate(${{f[2]}}deg) scale(0.4)` : 'none', op: built ? 0 : 1, blur: built ? '6px' : '0px', delay: built ? (i * 0.04) + 's' : '0s' }}; }});
  const cards = this.data.map((c, k) => {{
    const d = k - idx; let tf, op, z, blur = '0px', delay = '0s';
    if (gone) {{ tf = `translateY(-130%) rotate(${{k * 5 - 12}}deg) scale(0.85)`; op = 0; z = 10 - k; delay = (k * 0.04) + 's'; }}
    else if (!dealt) {{ tf = `translateY(110%) rotate(${{8 - k * 3}}deg) scale(0.9)`; op = 0; z = 10 - k; }}
    else if (d < 0) {{ tf = 'translateX(-125%) rotate(-16deg) rotateY(25deg)'; op = 0; z = 20; blur = '4px'; }}
    else if (d === 0) {{ tf = 'none'; op = 1; z = 15; }}
    else {{ const m = Math.min(d, 2); tf = `translateY(${{m * 14}}px) scale(${{1 - m * 0.05}})`; op = d > 2 ? 0 : 1 - m * 0.35; z = 15 - d; blur = '1px'; }}
    if (dealt && step === 5 && idx === 0) delay = ((this.data.length - k) * 0.06) + 's';
    const cur = dealt && d === 0;
    const items = c.items.map((r, i) => ({{ ...r, op: cur ? 1 : 0, y: cur ? '0px' : '14px', delay: cur ? (0.28 + i * 0.07) + 's' : '0s' }}));
    return {{ ...c, items, tf, op, z, blur, delay, pe: cur ? 'auto' : 'none', hidden: !cur, border: d === 0 ? 'rgba(255,85,0,0.45)' : 'rgba(255,255,255,0.08)' }};
  }});
  const tState = (show, past) => ({{ op: on(show), x: show ? '0px' : (past ? '-40px' : '40px') }});
  const titles = [
    {{ title: 'Правила', sub: 'Действуют с 19.12.2026 · прочитай перед стартом', caret: 'none', ...tState(phase === 2 && step >= 3, phase > 2) }},
    {{ title: 'Игровой аккаунт', sub: s.formT, caret: phase === 3 && s.formT.length < this.FORMSUB.length ? 'inline' : 'none', ...tState(phase === 3 && fstep >= 1, phase > 3) }},
    {{ title: 'Твой профиль', sub: 'Аккаунт создан — добро пожаловать в Clutch', caret: 'none', ...tState(phase === 4 && pstep >= 1, false) }}
  ];
  const fShow = (n) => phase === 3 && fstep >= n;
  const formOk = s.nick.trim().length > 0 && s.gid.length >= 4;
  const pShow = (n) => phase === 4 && pstep >= n;
  const hasAv = !!s.avUrl;
  return {{
    setCv: this.setCv,
    glowOp: built ? 0 : 1, glowSc: built ? 0.2 : 1,
    lgX: built ? '24px' : '120px', lgY: built ? '28px' : '150px', lgS: built ? '34px' : '150px',
    plateSc: built && step >= 1 || phase > 2 ? 1 : 0, plateRot: built && step >= 1 || phase > 2 ? '0deg' : '-90deg', plateOp: built && step >= 1 || phase > 2 ? 1 : 0,
    letters, faceSc: built ? 0 : 1, faceOp: built ? 0 : 1,
    tagOp: on(phase === 0), tagY: phase === 0 ? '0px' : '-14px', tagBlur: phase === 0 ? '0px' : '6px',
    introT: s.introT, caretShow: phase === 1 ? 'inline' : 'none', typeOp: on(phase === 1), typeY: phase >= 2 ? '-30px' : '0px',
    btnLabel: phase === 0 ? 'НАЧАТЬ' : 'ОЗНАКОМИТЬСЯ', mainAct: phase === 0 ? this.start : this.open, mainOff: phase >= 2 || (phase === 1 && !s.introDone),
    btnOp: on(phase === 0 || (phase === 1 && s.introDone)), btnY: phase === 0 || (phase === 1 && s.introDone) ? '0px' : '24px', btnSc: phase >= 2 ? 0.9 : 1, btnPe: phase === 0 || (phase === 1 && s.introDone) ? 'auto' : 'none',
    hdOp: on(built && (step >= 2 || phase > 2)), hdX: built && (step >= 2 || phase > 2) ? '0px' : '-16px',
    titles,
    barsOp: on(phase === 2), bars: this.data.map((_, k) => ({{ c: k <= idx ? '#FF5500' : 'rgba(255,255,255,0.14)', sc: phase === 2 && step >= 4 ? 1 : 0, delay: step === 4 ? (k * 0.06) + 's' : '0s' }})),
    cards, deckPe: phase === 2 ? 'auto' : 'none',
    ctlOp: on(phase === 2 && step >= 6), ctlTf: slide(phase === 2 && step >= 6, false), ctlPe: phase === 2 && step >= 6 ? 'auto' : 'none',
    notLast: !last, isLast: last, prev: this.prev, next: this.next, ts: this.ts, te: this.te,
    accepted, locked: !accepted, toggleAccept: this.toggleAccept, toForm: this.toForm, acBg: accepted ? '#FF5500' : '#2A2A2E', acColor: accepted ? '#0B0B0C' : '#6E6E75',
    formPe: phase === 3 ? 'auto' : 'none',
    f1Op: on(fShow(2)), f1Tf: slide(fShow(2), phase > 3), f2Op: on(fShow(3)), f2Tf: slide(fShow(3), phase > 3), f3Op: on(fShow(4)), f3Tf: slide(fShow(4), phase > 3),
    f4Op: on(fShow(5)), f4Tf: slide(fShow(5), phase > 3), f4Pe: fShow(5) ? 'auto' : 'none',
    nick: s.nick, gid: s.gid, onNick: this.onNick, onGid: this.onGid, toProfile: this.toProfile, formLocked: !formOk, fBg: formOk ? '#FF5500' : '#2A2A2E', fColor: formOk ? '#0B0B0C' : '#6E6E75',
    p1Op: on(pShow(2)), p1Tf: pShow(2) ? 'translateY(0px) scale(1)' : 'translateY(30px) scale(0.85)', cardGlow: pShow(3) ? 0.22 : 0, profPe: phase === 4 ? 'auto' : 'none',
    avSc: s.pop ? 1.14 : (pShow(3) ? 1 : 0.4), hasAv, noAv: !hasAv, avUrl: s.avUrl, initial: (s.nick.trim()[0] || 'C').toUpperCase(),
    nickT: s.nickT, nickCaret: phase === 4 && pstep < 4 ? 'inline' : 'none', metaOp: on(pShow(4)), copyId: this.copyId, copiedOp: on(s.copied), editAcc: this.editAcc,
    p2Op: on(pShow(5)), p2Tf: slide(pShow(5), false), p3Op: on(pShow(6)), p3Tf: slide(pShow(6), false),
    avTitle: hasAv ? 'Отличная аватарка!' : 'Добавь аватарку', avText: hasAv ? 'Так тебя сразу узнают в лобби и в рейтинге' : 'С фото тебя узнают в лобби и в рейтинге. Можно сделать позже в профиле',
    upLabel: hasAv ? 'СМЕНИТЬ ФОТО' : 'ЗАГРУЗИТЬ АВАТАРКУ', laterLabel: hasAv ? 'ПРОДОЛЖИТЬ' : 'ПОЗЖЕ', onFile: this.onFile, later: this.later, clickSnd: this.clickSnd,
    toastOp: on(s.toast), toastY: s.toast ? '0px' : '20px'
  }};
}}
}}
</script>
</body>
</html>
'''
open(f"{P}/Welcome.dc.html","w").write(html)
js=html.split("data-dc-script")[1].split(">",1)[1].split("</script>")[0]
open('/home/claude/gen/check.js','w').write("class DCLogic{};"+js+";new Component();console.log('ok')")
