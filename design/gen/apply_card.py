import re,json
exec(open('/home/claude/gen/card.py').read())
P="/home/claude/clutch-bg/project"
s=open('/home/claude/gen/Welcome.final.html').read()
# 1 text
s=s.replace("Аккаунт создан — добро пожаловать в Clutch'","Аккаунт создан — добро пожаловать в Clutch Faceit'")
# 2 typing sound
old_tick=re.search(r"tick\(\) \{ this\.beep\(2000.*?\}\n",s).group(0)
new_tick="""tick() { const ac = this.audio(); if (!ac) return; try { const t = ac.currentTime, len = Math.floor(ac.sampleRate * 0.014), buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); src.buffer = buf; f.type = 'bandpass'; f.frequency.value = 1500 + Math.random() * 400; f.Q.value = 0.8; g.gain.value = 0.28; src.connect(f); f.connect(g); g.connect(ac.destination); src.start(t); } catch (e) {} this.beep(150, 70, 0.03, 0.06, 'sine'); }
"""
s=s.replace(old_tick,new_tick)
# 3 card
start=s.index('<div style="position: absolute; left: 20px; right: 20px; top: 170px; box-sizing: border-box; padding: 20px; border-radius: 24px;')
end=s.index('<div style="position: absolute; left: 20px; right: 20px; top: 376px;')
edit='<button type="button" onClick="{{editAcc}}" aria-label="Изменить ник и ID" style="position: absolute; right: 12px; top: 12px; width: 44px; height: 44px; border-radius: 50%; border: 1px solid rgba(255,255,255,0.18); background: rgba(0,0,0,0.45); display: flex; align-items: center; justify-content: center"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4l10-10-4-4L4 16v4zM14 6l4 4" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"></path></svg></button>'
copyb='<button type="button" onClick="{{copyId}}" aria-label="Скопировать ID" style="width: 32px; height: 28px; border: 0; background: transparent; display: flex; align-items: center; justify-content: center; padding: 0"><svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2" fill="none" stroke="#8E8E95" stroke-width="2"></rect><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" fill="none" stroke="#8E8E95" stroke-width="2"></path></svg></button>'
copied='<div style="font-size: 12px; color: #2BD46A; min-height: 15px; opacity: {{copiedOp}}; transition: opacity 0.3s ease">ID скопирован</div>'
ava=f'<sc-if value="{{{{hasAv}}}}" hint-placeholder-val="{{{{ false }}}}"><img src="{{{{avUrl}}}}" alt="Твоя аватарка" style="width: 100%; height: 100%; object-fit: cover"></sc-if><sc-if value="{{{{noAv}}}}" hint-placeholder-val="{{{{ true }}}}">{DEFAULT_AVA}</sc-if>'
nick='{{nickT}}<span class="caret" style="color: #FF5500; display: {{nickCaret}}">▍</span>'
badge=f'<div style="opacity: {{{{metaOp}}}}; transform: scale({{{{badgeSc}}}}); transition: opacity 0.4s ease, transform 0.5s cubic-bezier(.2,1.6,.4,1)">{CALIB}</div>'
inner=card(nick,'{{gid}}',f'<div style="width: 100%; height: 100%; transform: scale({{{{avSc}}}}); transition: transform 0.5s cubic-bezier(.2,1.6,.4,1)">{ava}</div>',badge,"",edit,copyb,copied)
inner=inner.replace('<div style="display: flex; align-items: center; gap: 2px; font-size: 13px; color: #8E8E95; white-space: nowrap">','<div style="display: flex; align-items: center; gap: 2px; font-size: 13px; color: #8E8E95; white-space: nowrap; opacity: {{metaOp}}; transition: opacity 0.4s ease">')
wrapper=f'<div style="position: absolute; left: 20px; right: 20px; top: 170px; opacity: {{{{p1Op}}}}; transform: {{{{p1Tf}}}}; transition: opacity 0.5s ease, transform 0.7s cubic-bezier(.2,1.25,.4,1); pointer-events: {{{{profPe}}}}; border-radius: 24px; box-shadow: 0 0 40px rgba(255,85,0,{{{{cardGlow}}}})">\n{inner}\n</div>\n'
s=s[:start]+wrapper+s[end:]
s=s.replace('left: 20px; right: 20px; top: 376px;','left: 20px; right: 20px; top: 408px;')
s=s.replace("avSc: s.pop ? 1.14 : (pShow(3) ? 1 : 0.4),","avSc: s.pop ? 1.1 : (pShow(3) ? 1 : 0.4), badgeSc: pShow(4) ? 1 : 0.3,")
s=s.replace(", initial: (s.nick.trim()[0] || 'C').toUpperCase(),",",")
open('/home/claude/gen/Welcome.final.html','w').write(s)
open(f'{P}/Welcome.dc.html','w').write(s)
js=s.split("data-dc-script")[1].split(">",1)[1].split("</script>")[0]
open('/home/claude/gen/check.js','w').write("class DCLogic{};"+js+";const c=new Component();c.state={...c.state};console.log(Object.keys(c.renderVals()).length)")
print('initial' in s, s.count('КАЛИБРОВКА'), 'Clutch Faceit\'' in s)
