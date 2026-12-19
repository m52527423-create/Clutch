# Interactive free-prizes overlays for the Welcome prototype
exec(open('/home/claude/gen/freeprizes.py').read().split("Y=10800")[0])
def H(n): return "{{"+n+"}}"
def header_i(title,sub,onclick):
    return f'''<div style="display: flex; align-items: center; gap: 12px"><button type="button" onClick="{H(onclick)}" aria-label="Назад" style="width: 42px; height: 42px; border-radius: 12px; {GL}; display: flex; align-items: center; justify-content: center; padding: 0; flex-shrink: 0">{BACK}</button><div style="display: flex; flex-direction: column; gap: 2px; flex-grow: 1; min-width: 0"><span style="{RU}; font-size: 20px; line-height: 1.1; color: #FFFFFF; white-space: nowrap">{title}</span><span style="font-size: 12px; color: rgba(255,255,255,0.5); white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{sub}</span></div>
<div style="display: flex; align-items: center; gap: 7px; padding: 8px 12px; border-radius: 999px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.10); {SA}; font-size: 16px; color: #FFFFFF; white-space: nowrap; flex-shrink: 0">{coin(18)}{H("balS")}</div></div>'''
def cell3():
    return f'''<div style="position: relative; height: 112px; border-radius: 16px; background: {H("d3Bg")}; border: {H("d3Bd")}; box-shadow: {H("d3Sh")}; display: flex; flex-direction: column; align-items: center; justify-content: space-between; padding: 9px 4px 9px; transition: background 0.4s ease, box-shadow 0.4s ease">
<span style="{FC}; font-size: 10px; font-weight: 700; letter-spacing: 1.5px; color: {H("d3LabC")}">{H("d3Lab")}</span>
<span style="opacity: {H("d3CoinOp")}; transform: scale({H("d3CoinSc")}); transition: opacity 0.4s ease, transform 0.5s cubic-bezier(.2,1.6,.4,1)">{coin(36)}</span>
<span style="{SA}; font-size: 18px; line-height: 1; color: {H("d3AmtC")}">+75</span>
<span style="{FC}; font-size: 10px; font-weight: 700; letter-spacing: 1px; color: {H("d3BotC")}; background: {H("d3BotBg")}; border-radius: 6px; padding: 2px 7px">{H("d3Bot")}</span></div>'''
def daily_i():
    cells=day_cell(1,25)+day_cell(2,50)+cell3()+day_cell(4,100)+day_cell(5,150)+day_cell(6,200)
    return f'<div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 7px">{cells}{day7()}</div>'
CLAIM_I=f'''<button type="button" onClick="{H("claim")}" style="height: 54px; border-radius: 16px; border: 0; background: {H("clBg")}; box-shadow: {H("clSh")}; color: {H("clFg")}; {FC}; font-size: 15px; font-weight: 700; letter-spacing: 1.5px; display: flex; align-items: center; justify-content: center; gap: 8px; transition: background 0.3s ease">{H("clLbl")}</button>'''
SPIN_I=f'''<button type="button" onClick="{H("spin")}" style="height: 58px; border-radius: 18px; border: 0; background: {H("spBg")}; box-shadow: {H("spSh")}; color: {H("spFg")}; {RU}; font-size: 19px; letter-spacing: 2px; display: flex; align-items: center; justify-content: center; gap: 10px; transition: background 0.3s ease">{H("spLbl")}<span style="{FC}; font-size: 12px; font-weight: 700; letter-spacing: 1px; background: rgba(0,0,0,0.15); border-radius: 8px; padding: 3px 8px">{H("spSub")}</span></button>'''
TRIES_I='<div style="display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 12px; color: rgba(255,255,255,0.55)">Попытки '+"".join(f'<span style="width: 10px; height: 10px; border-radius: 50%; background: {H("td"+str(k))}; transition: background 0.3s ease"></span>' for k in range(3))+'<span>· +1 за каждые 3 матча</span></div>'
DEFCARD_I=f'''<div style="position: relative; overflow: hidden; border-radius: 22px; padding: 16px; background: linear-gradient(140deg, #151314, #0E0E10 60%); border: 1px solid rgba(255,255,255,0.09); box-shadow: inset 0 1px 0 rgba(255,255,255,0.06); display: flex; align-items: center; gap: 12px">
<div style="width: 130px; flex-shrink: 0">{bomb(130)}</div>
<div style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><span style="{RU}; font-size: 16px; color: #FFFFFF; letter-spacing: 0.5px">РАЗМИНИРОВАНИЕ</span><span style="font-size: 12px; line-height: 1.4; color: rgba(255,255,255,0.6)">Перережь правильный провод — забери до <b style="color: #FFFFFF">300</b> монет</span>
<button type="button" onClick="{H("openDef")}" style="align-self: flex-start; margin-top: 2px; height: 36px; padding: 0 16px; border-radius: 11px; border: 1px solid rgba(255,59,48,0.6); background: rgba(255,59,48,0.14); color: #FF6A60; {FC}; font-size: 13px; font-weight: 700; letter-spacing: 1.5px">{H("dfLbl")}</button></div></div>'''
FREE_HTML=f'''<div class="scr" style="position: absolute; inset: 0; z-index: 50; overflow-y: auto; overflow-x: hidden; background: #070708; transform: translateX({H("freeX")}); transition: transform 0.55s cubic-bezier(.77,0,.18,1); pointer-events: {H("freePe")}">
<div style="position: relative; width: 390px; min-height: 844px"><div aria-hidden="true" style="position: absolute; left: -100px; top: -140px; width: 600px; height: 600px; border-radius: 50%; background: radial-gradient(circle, rgba(255,85,0,0.18), rgba(255,85,0,0) 62%)"></div>
<div style="position: relative; padding: 22px 16px 120px; display: flex; flex-direction: column; gap: 14px">
{header_i("Бесплатные призы","Заходи каждый день","closeFree")}
{daily_head()}{daily_i()}{CLAIM_I}{NEXT}
{sec("РУЛЕТКА", pill("1 ПОПЫТКА","#FFD66B","rgba(255,197,61,0.10)","rgba(255,197,61,0.35)"))}
<div style="display: flex; justify-content: center; padding: 6px 0">{wheel(320, anim=True)}</div>
{SPIN_I}{TRIES_I}
{sec("МИНИ-ИГРА")}{DEFCARD_I}
</div></div></div>'''
# ---- defuse
B=bomb(330, timer="__T__", wires_len=120)
B=B.replace(">__T__</text>",">"+H("dTs")+"</text>")
for i,c in enumerate(["#C9363A","#2F6FD0","#D8A630","#2E9E5A"]):
    B=B.replace(f'stroke="{c}" stroke-width="3.2" stroke-linecap="round"></path>',f'stroke="{c}" stroke-width="3.2" stroke-linecap="round" style="opacity: {H("wo"+str(i))}; transition: opacity 0.25s ease"></path>',1)
CUT='<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="6" r="3" fill="none" stroke="currentColor" stroke-width="2"></circle><circle cx="6" cy="18" r="3" fill="none" stroke="currentColor" stroke-width="2"></circle><path d="M8.5 7.5L20 18M8.5 16.5L20 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path></svg>'
WN=["красный","синий","жёлтый","зелёный"]
BTNS='<div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; padding: 0 12px; pointer-events: '+H("cutPe")+'">'+"".join(f'<button type="button" onClick="{H("cut"+str(i))}" aria-label="Перерезать {WN[i]} провод" style="height: 52px; border-radius: 12px; border: 1px solid {c}88; background: rgba(255,255,255,0.03); color: {c}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; {FC}; font-size: 10px; font-weight: 700; letter-spacing: 1px; opacity: {H("cb"+str(i))}; transition: opacity 0.3s ease">{CUT}РЕЗАТЬ</button>' for i,c in enumerate(["#C9363A","#2F6FD0","#D8A630","#2E9E5A"]))+'</div>'
LADDER=f'''<div style="display: flex; gap: 6px">{"".join(f'<div style="flex: 1; padding: 10px 4px; border-radius: 13px; text-align: center; {"background: rgba(255,85,0,0.14); border: 1px solid #FF5500" if i==0 else "background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07)"}"><div style="{FC}; font-size: 10px; font-weight: 700; letter-spacing: 1px; color: rgba(255,255,255,0.45)">{l}</div><div style="{SA}; font-size: 18px; color: #FFFFFF">{v}</div></div>' for i,(l,v) in enumerate([("1-Я","150"),("2 ПОДРЯД","200"),("3 ПОДРЯД","250"),("4+","300")]))}</div>'''
DEF_HTML=f'''<div class="scr" style="position: absolute; inset: 0; z-index: 55; overflow-y: auto; overflow-x: hidden; background: #070708; transform: translateX({H("defX")}); transition: transform 0.55s cubic-bezier(.77,0,.18,1); pointer-events: {H("defPe")}">
<div style="position: relative; width: 390px; min-height: 844px"><div aria-hidden="true" style="position: absolute; left: -100px; top: -140px; width: 600px; height: 600px; border-radius: 50%; background: radial-gradient(circle, rgba(255,59,48,0.12), rgba(255,59,48,0) 62%)"></div>
<div style="position: relative; padding: 22px 16px 120px; display: flex; flex-direction: column; gap: 14px">
{header_i("Разминирование",H("dSub"),"closeDef")}
<div style="position: relative; overflow: hidden; border-radius: 26px; padding: 22px 0 18px; background: linear-gradient(180deg, #121113, #0B0B0D); border: 1px solid {H("dBd")}; box-shadow: {H("dGlow")}; display: flex; flex-direction: column; align-items: center; gap: 14px; transform: translateX({H("shk")}); transition: border-color 0.4s ease, box-shadow 0.4s ease">
<div aria-hidden="true" style="position: absolute; inset: 0; background: radial-gradient(circle at 50% 45%, rgba(255,230,200,0.95), rgba(255,90,20,0.8) 35%, rgba(120,10,0,0.6) 70%); opacity: {H("exOp")}; transition: opacity 0.35s ease; pointer-events: none; z-index: 3"></div>
<span style="{FC}; font-size: 12px; font-weight: 700; letter-spacing: 3px; color: {H("dLabC")}">{H("dLab")}</span>
<span style="{FM}; font-size: 44px; font-weight: 700; line-height: 1; color: {H("dTc")}; text-shadow: 0 0 10px {H("dTg")}">{H("dTb")}</span>
<div style="width: 330px">{B}</div>
{BTNS}
<span style="font-size: 12.5px; line-height: 1.45; color: rgba(255,255,255,0.6); text-align: center; padding: 0 22px; min-height: 36px">{H("dHint")}</span>
<button type="button" onClick="{H("arm")}" style="height: 50px; width: calc(100% - 32px); border-radius: 15px; border: 0; background: {H("armBg")}; color: {H("armFg")}; {FC}; font-size: 15px; font-weight: 700; letter-spacing: 1.5px; opacity: {H("armOp")}; pointer-events: {H("armPe")}; transition: opacity 0.3s ease">{H("armLbl")}</button>
</div>
{sec("ЛЕСЕНКА ПРИЗА")}{LADDER}
</div></div></div>'''
def rwart(kind,html,extra=""):
    return f'<div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; opacity: {H("rw_"+kind)}; transform: scale({H("rws_"+kind)}); transition: opacity 0.3s ease, transform 0.6s cubic-bezier(.2,1.6,.4,1)">{html}</div>'
FRAME_ART='<div style="width: 84px; height: 84px; border-radius: 20px; padding: 5px; box-sizing: border-box; background: conic-gradient(from 45deg, #9FE3FF, #3C8CFF, #CDEFFF, #3C8CFF, #9FE3FF); box-shadow: 0 0 26px rgba(80,170,255,0.6)"><div style="width: 100%; height: 100%; border-radius: 15px; background: linear-gradient(160deg, #1E3A66, #0E0E10)"></div></div>'
BOOST_ART='<svg width="76" height="76" viewBox="0 0 24 24" aria-hidden="true" style="filter: drop-shadow(0 0 14px rgba(255,197,61,0.7))"><path d="M13 2L4 14h7l-1 8 9-12h-7z" fill="#FFC53D"></path></svg>'
MODAL_HTML=f'''<div role="dialog" aria-modal="true" aria-label="Награда" style="position: absolute; inset: 0; z-index: 90; background: rgba(0,0,0,0.72); display: flex; align-items: center; justify-content: center; opacity: {H("rwOp")}; pointer-events: {H("rwPe")}; transition: opacity 0.3s ease">
<div style="width: 300px; box-sizing: border-box; border-radius: 26px; padding: 26px 20px 20px; background: radial-gradient(circle at 50% 28%, rgba(255,85,0,0.28), rgba(255,85,0,0) 60%), #111113; border: 1px solid rgba(255,122,51,0.5); box-shadow: 0 20px 60px rgba(0,0,0,0.6); display: flex; flex-direction: column; align-items: center; gap: 10px; text-align: center; transform: scale({H("rwSc")}); transition: transform 0.5s cubic-bezier(.2,1.5,.4,1)">
<span style="{FC}; font-size: 12px; font-weight: 700; letter-spacing: 3px; color: #FF9A5C">{H("rwTitle")}</span>
<div style="position: relative; width: 130px; height: 120px">{rwart("coin",coin(78))}{rwart("case",case_art(120))}{rwart("frame",FRAME_ART)}{rwart("boost",BOOST_ART)}</div>
<span style="{SA}; font-size: 40px; line-height: 1; color: #FFFFFF">{H("rwPrize")}</span>
<span style="font-size: 13px; line-height: 1.4; color: rgba(255,255,255,0.6)">{H("rwSub")}</span>
<button type="button" onClick="{H("takeRw")}" style="margin-top: 6px; width: 100%; height: 50px; border-radius: 15px; border: 0; background: linear-gradient(180deg, #FF7A33, #FF5500); box-shadow: 0 8px 22px rgba(255,85,0,0.35); color: #0B0B0C; {FC}; font-size: 15px; font-weight: 700; letter-spacing: 1.5px">ЗАБРАТЬ</button></div></div>'''
STATE_ADD="free: false, def: false, claimed: false, bal: 5853, spins: 1, wRot: 0, wDur: 0, spinning: false, dTries: 1, dT: 10, dState: 'idle', cutW: -1, shk: 0, exOp: 0, rw: false, rwKind: 'coin', rwAmt: 0, rwTitle: '', rwSub: '', "
JS_ADD=r"""
WN = ['Красный', 'Синий', 'Жёлтый', 'Зелёный'];
PRIZES = [['coin', 50, 'Рулетка', 'Монеты зачислены на баланс'], ['case', 0, 'Рулетка · джекпот', 'Кейс отправлен в инвентарь'], ['coin', 100, 'Рулетка', 'Монеты зачислены на баланс'], ['boost', 0, 'Рулетка', 'Буст ×2 монет на 3 матча'], ['coin', 25, 'Рулетка', 'Монеты зачислены на баланс'], ['frame', 0, 'Рулетка', 'Новая рамка в инвентаре'], ['coin', 200, 'Рулетка', 'Монеты зачислены на баланс'], ['coin', 500, 'Рулетка · крупный выигрыш', 'Монеты зачислены на баланс']];
fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
openFree = () => { if (this.state.phase !== 5) return; this.click(); this.whoosh(); this.setState({ free: true }); };
closeFree = () => { this.click(); this.whoosh(); this.stopBomb(); this.setState({ free: false, def: false, dState: this.state.dState === 'armed' ? 'idle' : this.state.dState }); };
reward(kind, amt, title, sub) { this.later_(() => { this.beep(660, 990, 0.12, 0.08, 'triangle'); this.later_(() => this.beep(990, 1480, 0.2, 0.08, 'triangle'), 130); this.setState({ rw: true, rwKind: kind, rwAmt: amt, rwTitle: title, rwSub: sub }); }, 200); }
takeRw = () => { const s = this.state; this.click(); this.setState({ rw: false }); if (s.rwAmt > 0) this.countUp(s.bal, s.bal + s.rwAmt); };
countUp(a, b) { const n = 14; let k = 0; clearInterval(this.cu); this.cu = setInterval(() => { k++; this.setState({ bal: Math.round(a + (b - a) * k / n) }); if (k % 2) this.tick(); if (k >= n) clearInterval(this.cu); }, 45); }
claim = () => { if (this.state.claimed) return; this.click(); this.setState({ claimed: true }); this.reward('coin', 75, 'Награда дня', 'День 3 из 7 · завтра +100'); };
spin = () => { const s = this.state; if (s.spinning || s.spins <= 0) return; this.click(); this.whoosh();
  const W = [[0, 25], [1, 1], [2, 18], [3, 10], [4, 30], [5, 5], [6, 8], [7, 3]];
  let r = Math.random() * 100, k = 4; for (const [i, w] of W) { if (r < w) { k = i; break; } r -= w; }
  const base = Math.ceil(s.wRot / 360) * 360 + 360 * 6, target = base - k * 45 + (Math.random() - 0.5) * 28;
  this.setState({ spinning: true, spins: s.spins - 1, wDur: 5.2, wRot: target });
  const N = 48; for (let j = 0; j < N; j++) { const t = 5.2 * (1 - Math.pow(1 - j / N, 1 / 2.4)); this.later_(() => this.tick(), t * 1000); }
  this.later_(() => { this.setState({ spinning: false }); const P = this.PRIZES[k]; this.reward(P[0], P[1], P[2], P[3]); }, 5400); };
openDef = () => { this.click(); this.whoosh(); this.setState({ free: true, def: true }); };
closeDef = () => { this.click(); this.whoosh(); if (this.state.dState === 'armed') { this.stopBomb(); this.setState({ dState: 'idle', dT: 10, cutW: -1 }); } this.setState({ def: false }); };
arm = () => { if (this.state.dTries <= 0 || this.state.dState === 'armed') return; this.click(); this.armBomb(); };
armBomb() { this.stopBomb(); this.goodW = Math.floor(Math.random() * 4); this.beep(400, 900, 0.15, 0.08, 'square'); this.setState({ dState: 'armed', dT: 10, cutW: -1 }); this.bi = setInterval(() => { const t = this.state.dT - 1; this.beep(1900, 1900, 0.05, 0.05, 'square'); if (t <= 0) { this.setState({ dT: 0 }); this.boom(); } else this.setState({ dT: t }); }, 1000); }
stopBomb() { clearInterval(this.bi); }
cutWire(i) { const s = this.state; if (s.dState !== 'armed') return; this.stopBomb(); this.beep(320, 110, 0.08, 0.12, 'square'); this.setState({ cutW: i });
  if (i === this.goodW) this.later_(() => { this.beep(523, 1046, 0.25, 0.08, 'triangle'); this.setState({ dState: 'win', dTries: Math.max(0, s.dTries - 1) }); this.reward('coin', 150, 'Разминировано', this.WN[i] + ' провод был верным'); }, 380);
  else this.later_(() => this.boom(), 380); }
cut0 = () => this.cutWire(0);
cut1 = () => this.cutWire(1);
cut2 = () => this.cutWire(2);
cut3 = () => this.cutWire(3);
boom() { this.stopBomb(); this.whoosh(); this.beep(150, 28, 0.8, 0.35, 'sawtooth'); this.beep(90, 20, 0.9, 0.3, 'sine'); this.setState({ dState: 'boom', dTries: Math.max(0, this.state.dTries - 1), exOp: 1 }); [[0, 12], [50, -12], [100, 10], [150, -8], [200, 6], [250, -4], [300, 2], [350, 0]].forEach(([ms, x]) => this.later_(() => this.setState({ shk: x }), ms)); this.later_(() => this.setState({ exOp: 0 }), 320); this.later_(() => this.reward('coin', 10, 'Взрыв', 'Утешительный приз · верным был ' + this.WN[this.goodW].toLowerCase()), 900); }
"""
RENDER_ADD=r"""
    balS: this.fmt(s.bal), openFree: this.openFree, closeFree: this.closeFree, claim: this.claim, spin: this.spin, takeRw: this.takeRw,
    openDef: this.openDef, closeDef: this.closeDef, arm: this.arm, cut0: this.cut0, cut1: this.cut1, cut2: this.cut2, cut3: this.cut3,
    freeX: s.free ? '0%' : '105%', freePe: s.free ? 'auto' : 'none', defX: s.def ? '0%' : '105%', defPe: s.def ? 'auto' : 'none',
    d3Bg: s.claimed ? 'rgba(255,255,255,0.03)' : 'radial-gradient(circle at 50% 30%, rgba(255,85,0,0.35), rgba(255,85,0,0.05) 70%)', d3Bd: s.claimed ? '1px solid rgba(255,255,255,0.07)' : '1.5px solid #FF5500', d3Sh: s.claimed ? 'none' : '0 0 22px rgba(255,85,0,0.35)',
    d3Lab: s.claimed ? 'ДЕНЬ 3' : 'СЕГОДНЯ', d3LabC: s.claimed ? 'rgba(255,255,255,0.45)' : '#FF9A5C', d3CoinOp: s.claimed ? 0.45 : 1, d3CoinSc: s.claimed ? 0.85 : 1, d3AmtC: s.claimed ? 'rgba(255,255,255,0.4)' : '#FFFFFF',
    d3Bot: s.claimed ? '✓ ЗАБРАНО' : 'ЗАБРАТЬ', d3BotC: s.claimed ? '#2BD46A' : '#0B0B0C', d3BotBg: s.claimed ? 'transparent' : '#FF5500',
    clLbl: s.claimed ? 'ЗАБРАНО · ПРИХОДИ ЗАВТРА' : 'ЗАБРАТЬ +75', clBg: s.claimed ? '#1C1C20' : 'linear-gradient(180deg, #FF7A33, #FF5500)', clFg: s.claimed ? '#6E6E75' : '#0B0B0C', clSh: s.claimed ? 'none' : '0 8px 24px rgba(255,85,0,0.35)',
    wRot: s.wRot, wDur: s.wDur,
    spLbl: s.spinning ? 'КРУТИТСЯ…' : (s.spins > 0 ? 'КРУТИТЬ' : 'ПОПЫТОК НЕТ'), spSub: s.spins > 0 && !s.spinning ? '1 БЕСПЛАТНО' : '+1 ЗА 3 МАТЧА',
    spBg: s.spins > 0 || s.spinning ? 'linear-gradient(180deg, #FFD66B, #E0A21A)' : '#1C1C20', spFg: s.spins > 0 || s.spinning ? '#2A1A00' : '#6E6E75', spSh: s.spins > 0 && !s.spinning ? '0 8px 26px rgba(255,180,40,0.35)' : 'none',
    td0: s.spins >= 1 ? '#FFC53D' : 'rgba(255,255,255,0.12)', td1: 'rgba(255,255,255,0.12)', td2: 'rgba(255,255,255,0.12)',
    dfLbl: s.dTries > 0 ? 'ИГРАТЬ · 1/1' : 'ЗАВТРА',
    dSub: s.dTries > 0 ? '1 попытка сегодня' : 'Попыток нет · новая бомба через 23:59',
    dTs: '0:' + String(s.dT).padStart(2, '0'), dTb: s.dState === 'idle' && s.dTries <= 0 ? '--:--' : '00:' + String(s.dT).padStart(2, '0'),
    dTc: s.dState === 'win' ? '#2BD46A' : (s.dState === 'armed' || s.dState === 'boom' ? '#FF3B30' : '#6E6E75'), dTg: s.dState === 'armed' ? 'rgba(255,59,48,0.6)' : 'transparent',
    dLab: s.dState === 'win' ? 'ОБЕЗВРЕЖЕНО' : (s.dState === 'boom' ? 'ВЗРЫВ' : 'ДО ВЗРЫВА'), dLabC: s.dState === 'win' ? '#2BD46A' : '#FF6A60',
    dBd: s.dState === 'win' ? 'rgba(43,212,106,0.6)' : (s.dState === 'boom' ? 'rgba(255,59,48,0.6)' : 'rgba(255,255,255,0.08)'), dGlow: s.dState === 'win' ? '0 0 30px rgba(43,212,106,0.25)' : (s.dState === 'boom' ? '0 0 30px rgba(255,59,48,0.3)' : 'none'),
    shk: s.shk + 'px', exOp: s.exOp,
    wo0: s.cutW === 0 ? 0.15 : 1, wo1: s.cutW === 1 ? 0.15 : 1, wo2: s.cutW === 2 ? 0.15 : 1, wo3: s.cutW === 3 ? 0.15 : 1,
    cb0: s.dState === 'armed' || s.cutW === 0 ? 1 : 0.35, cb1: s.dState === 'armed' || s.cutW === 1 ? 1 : 0.35, cb2: s.dState === 'armed' || s.cutW === 2 ? 1 : 0.35, cb3: s.dState === 'armed' || s.cutW === 3 ? 1 : 0.35, cutPe: s.dState === 'armed' ? 'auto' : 'none',
    dHint: s.dState === 'armed' ? 'Только один провод обезвреживает бомбу. Режь, пока не вышло время' : (s.dState === 'win' ? 'Бомба обезврежена. Следующая через 23:59' : (s.dState === 'boom' ? 'Не тот провод. Следующая бомба через 23:59' : (s.dTries > 0 ? 'У тебя 10 секунд и 4 провода. Взводи, когда готов' : 'Попыток нет. Следующая бомба через 23:59'))),
    armLbl: 'ВЗВЕСТИ БОМБУ', armOp: s.dState === 'idle' && s.dTries > 0 ? 1 : 0, armPe: s.dState === 'idle' && s.dTries > 0 ? 'auto' : 'none', armBg: 'linear-gradient(180deg, #FF4A40, #C8221A)', armFg: '#FFFFFF',
    rwOp: s.rw ? 1 : 0, rwPe: s.rw ? 'auto' : 'none', rwSc: s.rw ? 1 : 0.8, rwTitle: s.rwTitle, rwSub: s.rwSub,
    rwPrize: s.rwKind === 'coin' ? '+' + s.rwAmt : ({ case: 'КЕЙС', frame: 'РАМКА', boost: 'БУСТ ×2' })[s.rwKind],
    rw_coin: s.rwKind === 'coin' ? 1 : 0, rw_case: s.rwKind === 'case' ? 1 : 0, rw_frame: s.rwKind === 'frame' ? 1 : 0, rw_boost: s.rwKind === 'boost' ? 1 : 0,
    rws_coin: s.rw && s.rwKind === 'coin' ? 1 : 0.4, rws_case: s.rw && s.rwKind === 'case' ? 1 : 0.4, rws_frame: s.rw && s.rwKind === 'frame' ? 1 : 0.4, rws_boost: s.rw && s.rwKind === 'boost' ? 1 : 0.4,"""
