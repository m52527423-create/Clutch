# Server-side economy in the app: cases, the prize wheel, daily rewards, frame/banner purchases and coin packs
# ask the server (this.srv_) and only animate what it answered; inventory screen with skin withdrawal.
# Exec'd at the end of friends_ui.py, after shop_srv.py (same namespace).
import json as _ej

AMT_D = [25, 50, 75, 100, 150, 200]
WHEEL_W = WH_W

# ---------- daily grid: seven cells driven by the server's day number ----------
def dcell(d, amt):
    p = f"dc{d}"
    return f'''<div style="position: relative; height: 112px; border-radius: 16px; background: {H(p+"Bg")}; border: {H(p+"Bd")}; box-shadow: {H(p+"Sh")}; display: flex; flex-direction: column; align-items: center; justify-content: space-between; padding: 9px 4px 9px; transition: background 0.4s ease, box-shadow 0.4s ease">
<span style="{FC}; font-size: 10px; font-weight: 700; letter-spacing: 1.5px; color: {H(p+"LabC")}">{H(p+"Lab")}</span>
<span style="opacity: {H(p+"CoinOp")}; transition: opacity 0.4s ease">{coin(36)}</span>
<span style="{SA}; font-size: 18px; line-height: 1; color: {H(p+"AmtC")}">{H(p+"Amt")}</span>
<span style="{FC}; font-size: 10px; font-weight: 700; letter-spacing: 1px; color: {H(p+"BotC")}; background: {H(p+"BotBg")}; border-radius: 6px; padding: 2px 7px; white-space: nowrap">{H(p+"Bot")}</span></div>'''
DAY7 = f'''<button type="button" onClick="{H("openWeek")}" aria-label="Кейс недели: что внутри" style="grid-column: span 2; position: relative; overflow: hidden; min-height: 112px; box-sizing: border-box; border-radius: 16px; background: radial-gradient(circle at 26% 52%, rgb(255 197 61 / 0.22), rgb(255 197 61 / 0) 62%), linear-gradient(120deg, #1E1406, #0F0F11); border: {H("d7Bd")}; box-shadow: {H("d7Sh")}; display: flex; align-items: center; gap: 5px; padding: 8px 6px 8px 4px; font-family: inherit; text-align: left">
<span style="position: absolute; top: 8px; right: 8px; opacity: {H("d7LockOp")}">{LOCK}</span>
<span style="opacity: {H("d7ArtOp")}; flex-shrink: 0; line-height: 0">{week_case(82)}</span>
<span style="display: flex; flex-direction: column; align-items: flex-start; gap: 5px; min-width: 0"><span style="{FC}; font-size: 10px; font-weight: 700; letter-spacing: 1.5px; color: {H("d7LabC")}; white-space: nowrap">{H("d7Lab")}</span><span style="{RU}; font-size: 15.5px; line-height: 1.08; color: #FFFFFF">КЕЙС<br>НЕДЕЛИ</span><span style="margin-top: 2px; padding: 3px 6px; border-radius: 7px; background: {H("d7SBg")}; font-size: 10px; font-weight: 600; color: {H("d7SC")}; white-space: nowrap">{H("d7Sub")}</span></span></button>'''
DAILY_NEW = '<div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 7px">' + "".join(dcell(i + 1, a) for i, a in enumerate(AMT_D)) + DAY7 + '</div>'
assert OVERLAYS.count(DAILY) == 1, 'daily grid'
OVERLAYS = OVERLAYS.replace(DAILY, DAILY_NEW)
assert OVERLAYS.count('СЕРИЯ 3 ДНЯ') == 1
OVERLAYS = OVERLAYS.replace('СЕРИЯ 3 ДНЯ', H("dSer"))

# ---------- inventory ----------
I_BAG = '<path d="M6 8h12l-1 12H7z"></path><path d="M9 8V6a3 3 0 0 1 6 0v2"></path>'
def bgskin(j):
    p = f"bgs{j}"
    return f'''<div style="display: {H(p+"D")}; align-items: center; gap: 12px; padding: 10px 12px 10px 10px; border-radius: 18px; {MGL}; border-left: 3px solid {H(p+"C")}">
<div style="width: 96px; height: 64px; flex-shrink: 0; border-radius: 12px; background: radial-gradient(circle at 50% 60%, {H(p+"C")}44, rgba(0,0,0,0) 70%), #0B0B0D; display: flex; align-items: center; justify-content: center; overflow: hidden"><img src="{H(p+"I")}" alt="" style="width: 92px; height: 46px; object-fit: contain; filter: drop-shadow(0 4px 8px rgba(0,0,0,0.6))"></div>
<div style="display: flex; flex-direction: column; gap: 3px; min-width: 0; flex-grow: 1"><span style="{MF}; font-size: 14.5px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H(p+"N")}</span>
<span style="{MF}; font-size: 10px; font-weight: 700; letter-spacing: 1.5px; color: {H(p+"C")}">{H(p+"R")}</span>
<span style="font-size: 11.5px; color: rgba(255,255,255,0.45); white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H(p+"S")}</span></div>
<button type="button" onClick="{H(p+"Do")}" style="height: 38px; padding: 0 12px; border-radius: 12px; border: {H(p+"Bd")}; background: {H(p+"Bg")}; color: {H(p+"Fg")}; {MF}; font-size: 11.5px; font-weight: 700; letter-spacing: 1px; white-space: nowrap; flex-shrink: 0">{H(p+"L")}</button></div>'''
IV_SKINS = "".join(bgskin(j) for j in range(12))
IV_FR = '<div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px">' + "".join(f'''<button type="button" onClick="{H("bgf"+str(i))}" style="display: {H("bgfD"+str(i))}; position: relative; height: 84px; border-radius: 14px; background: #101012; border: 1.5px solid {H("bgfB"+str(i))}; padding: 0; align-items: center; justify-content: center; font-family: inherit">
<span style="display: block; margin-bottom: 7px">{frame_on(i, round(60*FRFIT[i][0]/360))}</span>
<span style="position: absolute; left: 0; right: 0; bottom: 4px; text-align: center; {MF}; font-size: 9px; font-weight: 700; letter-spacing: 1px; color: #FF7A33; opacity: {H("bgfE"+str(i))}">НАДЕТО</span></button>''' for i in FRAMES_ON) + '</div>'
IV_BN = '<div style="display: flex; flex-direction: column; gap: 8px">' + "".join(f'''<button type="button" onClick="{H("bgb"+str(i))}" style="display: {H("bgbD"+str(i))}; position: relative; overflow: hidden; height: 64px; border-radius: 14px; padding: 0; background: #101012; border: 1.5px solid {H("bgbB"+str(i))}; font-family: inherit; text-align: left">
<img src="{u if i < len(CAT_BANNERS) else H("bgbI" + str(i))}" alt="" style="position: absolute; inset: 0; width: 100%; height: 100%; {banner_style(i)}">
<span aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(90deg, rgba(7,7,9,0.88), rgba(7,7,9,0.5) 35%, rgba(7,7,9,0) 65%)"></span>
<span style="position: absolute; left: 14px; top: 50%; transform: translateY(-50%); {MF}; font-size: 14px; font-weight: 700; color: #FFFFFF">{n}</span>
<span style="position: absolute; right: 10px; bottom: 7px; {MF}; font-size: 10px; font-weight: 700; letter-spacing: 1px; color: #FF7A33; background: rgba(0,0,0,0.6); border-radius: 6px; padding: 2px 7px; opacity: {H("bgbE"+str(i))}">НАДЕТО</span></button>''' for i, (u, n, r, pr) in enumerate(ALL_BANNERS)) + '</div>'
IV_EMPTY = lambda hole, text: f'<div style="display: {H(hole)}; padding: 18px 14px; border-radius: 18px; border: 1px dashed rgba(255,255,255,0.12); text-align: center; font-size: 12.5px; line-height: 1.45; color: rgba(255,255,255,0.45)">{text}</div>'
INV_OV = overlay("bgX", "bgPe", 54, f'''{sh_hdr("Инвентарь", "Скины · рамки · баннеры", "closeBag").replace(f'{SH_STAR(13)}STARS', coin(15) + H("bgBal")).replace("rgba(255,197,61,0.10); border: 1px solid rgba(255,197,61,0.35); color: #FFD66B", "rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.10); color: #FFFFFF")}
{sect("СКИНЫ")}
<span style="font-size: 12px; line-height: 1.45; color: rgba(255,255,255,0.45); margin-top: -6px">Скин из кейса можно вывести: администрация выдаст его тебе в WalkerX.</span>
<div style="display: flex; flex-direction: column; gap: 8px">{IV_SKINS}</div>
{IV_EMPTY("bgSE", "Скинов пока нет. Они падают из именных кейсов JACK и WTFBOB.")}
<div style="display: {H("bgKD")}; flex-direction: column; gap: 8px">{sect("КЕЙСЫ И КУПОНЫ")}<sc-for list="{H("bgK")}" as="k"><div style="display: flex; align-items: center; gap: 12px; padding: 10px 12px 10px 10px; border-radius: 18px; {MGL}">
<span style="width: 46px; height: 46px; flex-shrink: 0; border-radius: 13px; display: flex; align-items: center; justify-content: center; background: {H("k.ib")}; border: 1px solid {H("k.ibd")}"><span style="display: {H("k.dC")}; line-height: 0">{ico('<rect x="3.5" y="8" width="17" height="11.5" rx="2.2"></rect><path d="M9 8V6.5A1.5 1.5 0 0 1 10.5 5h3A1.5 1.5 0 0 1 15 6.5V8M3.5 13.2h17M12 11.6v3.2"></path>', 24, "#FF7A33")}</span><span style="display: {H("k.dV")}; line-height: 0">{ico('<path d="M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z"></path><path d="M10 7v10" stroke-dasharray="2 2"></path>', 22, "#FFC53D")}</span></span>
<span style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px"><span style="{MF}; font-size: 14.5px; font-weight: 700; color: #FFFFFF">{H("k.t")}</span><span style="font-size: 12px; color: rgba(255,255,255,0.5)">{H("k.s")}</span></span>
<button type="button" onClick="{H("k.go")}" style="height: 38px; padding: 0 12px; border-radius: 12px; border: 0; background: #FF5500; color: #0B0B0C; {MF}; font-size: 11.5px; font-weight: 700; letter-spacing: 1px; white-space: nowrap; flex-shrink: 0">{H("k.l")}</button></div></sc-for></div>
{sect("РАМКИ")}{IV_FR}{IV_EMPTY("bgFE", "Рамок пока нет — купи в магазине или выбей в кейсе.")}
{sect("БАННЕРЫ")}{IV_BN}{IV_EMPTY("bgBE", "Баннеров пока нет — купи в магазине или выбей в кейсе.")}
<span style="text-align: center; font-size: 11.5px; color: rgba(255,255,255,0.35)">Нажми на рамку или баннер, чтобы надеть или снять</span>''')
IV_CONFIRM = f'''<div style="position: absolute; inset: 0; z-index: 70; background: rgba(0,0,0,0.6); opacity: {H("bgCfOp")}; pointer-events: {H("bgCfPe")}; transition: opacity 0.25s ease">
<div style="position: absolute; left: 0; right: 0; bottom: 0; border-radius: 26px 26px 0 0; padding: 12px 20px 30px; background: #131315; border-top: 1px solid rgba(255,255,255,0.10); display: flex; flex-direction: column; align-items: center; gap: 10px; transform: translateY({H("bgCfY")}); transition: transform 0.4s cubic-bezier(.2,.9,.2,1)">
<span style="width: 40px; height: 4px; border-radius: 2px; background: rgba(255,255,255,0.18)"></span>
<span style="{MF}; font-size: 12px; font-weight: 700; letter-spacing: 3px; color: rgba(255,255,255,0.5); margin-top: 6px">ВЫВОД СКИНА</span>
<div style="height: 110px; display: flex; align-items: center"><img src="{H("bgCfI")}" alt="" style="width: 240px; height: 110px; object-fit: contain; filter: drop-shadow(0 12px 24px rgba(0,0,0,0.6))"></div>
<span style="{MR}; font-size: 22px; color: #FFFFFF; text-align: center">{H("bgCfN")}</span>
<span style="font-size: 12.5px; line-height: 1.45; color: rgba(255,255,255,0.55); text-align: center; padding: 0 6px">Заявка уйдёт администрации. С тобой свяжутся в Telegram и выдадут скин в игре — голдой или самим скином.</span>
<button type="button" onClick="{H("bgCfOk")}" style="{BTN}; margin-top: 4px">{H("bgCfL")}</button>
<button type="button" onClick="{H("bgCfNo")}" style="width: 100%; height: 44px; border-radius: 14px; border: 0; background: transparent; color: rgba(255,255,255,0.6); {MF}; font-size: 14px; font-weight: 700">Отмена</button></div></div>'''
OVERLAYS = OVERLAYS + "\n" + INV_OV + "\n" + IV_CONFIRM

# shop main: «Инвентарь» card above the categories
_shop_patch_prev = SHOP_PATCH
def SHOP_PATCH(shop):
    shop = _shop_patch_prev(shop)
    i = shop.index('onClick="{{openFrames}}"'); a = shop.rfind('<div', 0, i)
    card = f'''<div onClick="{{{{openBag}}}}" style="position: relative; overflow: hidden; display: flex; align-items: center; gap: 14px; padding: 14px 14px 14px 16px; border-radius: 20px; background: linear-gradient(100deg, rgba(255,197,61,0.16), #0F0F11 55%); border: 1px solid rgba(255,255,255,0.08); box-shadow: inset 0 1px 0 rgba(255,255,255,0.06)">
<div aria-hidden="true" style="position: absolute; left: 0; top: 14px; bottom: 14px; width: 3px; border-radius: 0 3px 3px 0; background: #FFC53D"></div>
<div style="width: 128px; flex-shrink: 0; display: flex; align-items: center"><div style="width: 46px; height: 46px; border-radius: 13px; background: linear-gradient(145deg, #2A2414, #121214); border: 1px solid rgba(255,197,61,0.35); display: flex; align-items: center; justify-content: center">{ico(I_BAG, 22, "#FFC53D")}</div><img src="{{{{bgPrevI}}}}" alt="" style="width: 76px; height: 38px; object-fit: contain; margin-left: 4px; opacity: {{{{bgPrevOp}}}}"></div>
<div style="position: relative; z-index: 3; flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 5px"><span style="{FC}; font-size: 18px; font-weight: 700; color: #FFFFFF">Инвентарь</span>
<span style="font-size: 12px; color: rgba(255,255,255,0.5); white-space: nowrap">{{{{bgCnt}}}}</span></div>
<span aria-hidden="true" style="width: 34px; height: 34px; border-radius: 10px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08); display: flex; align-items: center; justify-content: center; flex-shrink: 0"><svg width="14" height="14" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="rgba(255,255,255,0.7)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></path></svg></span></div>
'''
    return shop[:a] + card + shop[a:]

STATE_ADD = STATE_ADD + " bag: false, bgCf: 0, dayN: 3, ckeys: [0, 0, 0, 0, 0, 0, 0, 0, 0], vch: { nick: 0, unwarn: 0, reset: 0 }, bagL: [{ id: 2, idx: 0, src: 'Кейс Jack', at: 1797780000000, status: 'own', legacy: false }, { id: 1, idx: 3, src: 'Кейс WTFBOB', at: 1797700000000, status: 'pending', legacy: false }],"
JS_ADD = JS_ADD.replace("nk: false, sv: false }; }", "nk: false, sv: false, bag: false, bgCf: 0 }; }", 1)
assert "bag: false, bgCf: 0 }; }" in JS_ADD

# ---------- server calls instead of local dice ----------
def _swap(a, b):
    global JS_ADD
    i = JS_ADD.index(a); j = JS_ADD.index("\n", i)
    # a method may span several lines: cut up to the next line that starts a new member
    k = j
    while True:
        nxt = JS_ADD.find("\n", k + 1)
        line = JS_ADD[k + 1:nxt]
        if not line.startswith("  "): break
        k = nxt
    JS_ADD = JS_ADD[:i] + b + JS_ADD[k:]

_swap("grant(item, from, where) {", r"""grant(item, from, where, dup) { const [kind, v, rar] = item; const s = this.state; this.rvWhere_ = where || 'case'; const srv = dup !== undefined;
  if (kind === 'coin') { this.showReveal({ rvKind: 'coin', rvAmt: v, rvRar: rar, rvFrom: from }); return; }
  if (kind === 'frame') { const own = s.fOwn.slice(), d = srv ? dup : own[v]; if (!srv) { own[v] = true; this.setState({ fOwn: own }); } this.showReveal({ rvKind: 'frame', rvIdx: v, rvRar: this.FR[v][2], rvFrom: from, rvDup: d }); return; }
  if (kind === 'banner') { const own = s.bOwn.slice(), d = srv ? dup : own[v]; if (!srv) { own[v] = true; this.setState({ bOwn: own }); } this.showReveal({ rvKind: 'banner', rvIdx: v, rvRar: this.BN[v][2], rvFrom: from, rvDup: d }); return; }
  if (kind === 'case') { if (!srv) this.setState({ freeOpen: s.freeOpen + 1 }); this.showReveal({ rvKind: 'case', rvIdx: v, rvRar: v === this.WKC ? rar : 'epic', rvFrom: from }); return; }
  if (kind === 'prem' || kind === 'nc') { if (this.shRefresh_) this.shRefresh_(); this.showReveal({ rvKind: kind, rvAmt: v, rvRar: rar, rvFrom: from }); return; }
  if (kind === 'skin') { if (!srv) { const own = (s.sOwn || []).slice(); own[v] = (own[v] || 0) + 1; this.setState({ sOwn: own }); } this.showReveal({ rvKind: 'skin', rvIdx: v, rvRar: this.SK[v][1], rvFrom: from }); return; }
  if (kind === 'spins') { if (!srv) this.setState({ spins: s.spins + v }); this.showReveal({ rvKind: 'spins', rvAmt: v, rvRar: 'rare', rvFrom: from }); } }""")

_swap("openIt = () => {", r"""openIt = () => { if (this.state.rv) this.setState({ rv: false, rvShow: false, coWin: false }); const s = this.state; if (s.opening) return; const ci = s.coIdx, price = this.CASES[ci][2]; const free = ((s.ckeys || [])[ci] || 0) > 0;
  if (!free && s.bal < price) { this.click(); this.showToast('Не хватает монет — пополни в магазине'); return; }
  this.click(); this.whoosh(); this.fxPause_(true); this.setState({ opening: true, coWin: false, slots: this.mkSlots(ci, null), reelDur: 0, reelX: this.reelStart() });
  this.srv_('econ/case', { ci }).then(r => {
    if (!r || !r.ok) { this.setState({ opening: false }); if (r && r.state) this.econApply_(r.state, 0); this.showToast(this.ECE[r && r.error] || 'Не получилось открыть кейс, попробуй ещё раз'); return; }
    const win = r.drop, dup = !!r.dup; this.econApply_(r.state, r.credit); this.setState({ slots: this.mkSlots(ci, win), reelDur: 0, reelX: this.reelStart() });
    const tgt = -48 - 33 * 104 + Math.round((Math.random() - 0.5) * 60);
    this.later_(() => { this.setState({ reelDur: 6.2, reelX: tgt }); this.later_(() => { this.setState({ reelDur: 0.3, reelX: tgt + 0.1 }); this.later_(() => { this.beep(660, 660, 0.12, 0.05, 'triangle'); this.setState({ opening: false, coWin: true }); this.later_(() => this.grant(win, 'Кейс ' + this.CASES[ci][1], 'case', dup), 450); }, 300); }, 6450); }, 60);
    const N = 60; for (let j = 0; j < N; j++) { const t = 6.2 * (1 - Math.pow(1 - j / N, 1 / 2.7)); this.later_(() => this.tick(), 60 + t * 1000); }
  }); };""")

_swap("spin = () => {", r"""spin = () => { if (this.state.rv) this.setState({ rv: false, rvShow: false }); const s = this.state; if (s.spinning || s.spins <= 0) return; this.click(); this.whoosh(); this.setState({ spinning: true });
  this.srv_('econ/spin', {}).then(r => {
    if (!r || !r.ok) { this.setState({ spinning: false }); if (r && r.state) this.econApply_(r.state, 0); this.showToast(this.ECE[r && r.error] || 'Не получилось, попробуй ещё раз'); return; }
    const k = r.k, p = r.drop, dup = !!r.dup, more = p[0] === 'spins' ? p[1] : 0; this.econApply_(r.state, r.credit); if (more) this.setState({ spins: Math.max(0, this.state.spins - more) });
    const w = this.state.wRot, base = Math.ceil(w / 360) * 360 + 360 * 6, target = base - k * this.WHA + (Math.random() - 0.5) * this.WHA * 0.7;
    this.setState({ wDur: 0, wRot: w }); this.later_(() => this.setState({ wDur: 5.2, wRot: target }), 40);
    const N = 48; for (let j = 0; j < N; j++) { const t = 5.2 * (1 - Math.pow(1 - j / N, 1 / 2.4)); this.later_(() => this.tick(), t * 1000); }
    this.later_(() => { this.setState({ spinning: false, spins: this.state.spins + more }); this.grant(p, 'Рулетка', 'wheel', dup); }, 5800);
  }); };""")

_swap("claim = () => {", r"""claim = () => { const s = this.state; if (s.claimed || this.clBusy_) return; this.click(); this.clBusy_ = true;
  this.srv_('daily/claim', {}).then(r => { this.clBusy_ = false;
    if (!r || !r.ok) { if (r && r.error === 'already') { this.setState({ claimed: true }); this.showToast('Награда дня уже забрана — приходи завтра'); } else this.showToast(this.ECE[r && r.error] || 'Не получилось, попробуй ещё раз'); return; }
    this.econApply_(r.state, r.credit); this.rvWhere_ = 'daily';
    if (r.drop[0] === 'case') this.showReveal({ rvKind: 'case', rvIdx: r.drop[1], rvRar: 'epic', rvFrom: 'Награда дня · день 7' });
    else this.showReveal({ rvKind: 'coin', rvAmt: r.drop[1], rvRar: 'common', rvFrom: 'Награда дня · день ' + r.n }); }); };""")

_swap("buyOrEquip(kind) {", r"""buyOrEquip(kind) { const s = this.state, isF = kind === 'f', sel = isF ? s.fSel : s.bSel, own = isF ? s.fOwn : s.bOwn, eq = isF ? s.fEq : s.bEq, item = (isF ? this.FR : this.BN)[sel];
  if (own[sel]) { this.click(); this.setState(isF ? { fEq: eq === sel ? -1 : sel } : { bEq: eq === sel ? -1 : sel }); this.showToast(eq === sel ? 'Снято' : (isF ? 'Рамка надета' : 'Баннер надет')); return; }
  if (s.bal < item[3]) { this.click(); this.showToast('Не хватает монет — пополни в магазине'); return; }
  if (this.buyBusy_) return; this.buyBusy_ = true; this.click();
  this.srv_('econ/buy', { kind: isF ? 'frame' : 'banner', idx: sel }).then(r => { this.buyBusy_ = false;
    if (!r || !r.ok) { if (r && r.state) this.econApply_(r.state, 0); this.showToast(this.ECE[r && r.error] || 'Не получилось купить, попробуй ещё раз'); return; }
    this.econApply_(r.state, 0); this.beep(660, 990, 0.12, 0.06, 'triangle'); this.showToast('Куплено: ' + item[1]); }); }""")

_swap("payOk = () => {", r"""payOk = () => { const s = this.state; this.click(); this.setState({ pa: false }); this.later_(() => this.buy_('pack' + s.paIdx, {}), 250); };""")

# coin packs bought for Stars: the reveal, then the real balance
_a = "  else this.setState({ myNc: extra.nc, myNcSel: extra.nc, myNcUntil: Math.max(Date.now(), s.myNcUntil || 0) + (item === 'nc90' ? 90 : 30) * D });"
assert _a in JS_ADD
JS_ADD = JS_ADD.replace(_a, "  else if (item.indexOf('pack') === 0) { const P = this.PACKS[+item.slice(4)] || this.PACKS[0]; this.rvWhere_ = 'pay'; this.showReveal({ rvKind: 'coin', rvAmt: P[0], rvRar: 'common', rvFrom: 'Покупка · ' + P[1] + ' ★' }); if (this.econLoad_) this.econLoad_(P[0]); return; }\n" + _a, 1)

# demo answers for the canvas (the mini app asks the server)
_d = "srv_(path, body) {\n"
assert JS_ADD.count(_d) == 1
JS_ADD = JS_ADD.replace(_d, _d + "  if (/^(econ\\/|daily\\/claim)/.test(path)) return this.econDemo_(path, body || {});\n", 1)

JS_ADD = JS_ADD + "\nAMTD = " + _ej.dumps(AMT_D) + ";\nWHW = " + _ej.dumps(WHEEL_W) + ";\n" + r"""
/* ---------- economy (server) ---------- */
ECE = { no_coins: 'Не хватает монет — пополни в магазине', week_key: 'Кейс недели открывается за 7 дней подряд', week_only: 'Эта рамка только из кейса недели', no_spins: 'Попыток пока нет — бесплатная раз в 24 часа', already: 'Награда дня уже забрана', owned: 'Уже куплено', pending: 'Заявка уже у администрации', not_registered: 'Сначала пройди регистрацию', banned: 'Аккаунт заблокирован', network: 'Нет связи с сервером' };
/* The free spin comes back 24 hours after the last one: the server tells how long is left, the app counts down while the tab is open. */
spLeft_() { return Math.max(0, (this.state.spNx || 0) - Date.now()); }
spTry_(s) { if (s.spins > 0 || s.spinning) return 'Попытки: ' + s.spins; const t = Math.ceil(this.spLeft_() / 1000); if (!s.spNx) return 'Попытки: 0'; const p = (n) => String(n).padStart(2, '0'); return 'Следующая прокрутка через ' + p(Math.floor(t / 3600)) + ':' + p(Math.floor(t / 60) % 60) + ':' + p(t % 60); }
spWatch_() { clearInterval(this.spIv); this.spIv = setInterval(() => { const s = this.state; if (!s.free || !s.spNx) { clearInterval(this.spIv); return; } if (s.spinning) return; if (this.spLeft_() <= 0) { this.setState({ spNx: 0, spins: s.spins + 1 }); return; } if (s.ptab === 1 && s.spins <= 0) this.setState({ spK: (s.spK || 0) + 1 }); }, 1000); }
econApply_(st, credit) { if (!st) return; this.setState({ spNx: st.spinIn ? Date.now() + st.spinIn : 0, bal: Math.max(0, st.bal - (credit || 0)), spins: st.spins, freeOpen: st.freeOpen, ckeys: st.keys || [st.freeOpen], vch: st.vouch || {}, fOwn: st.fOwn, bOwn: st.bOwn, sOwn: st.sOwn, bagL: st.inv || [], claimed: st.daily ? st.daily.claimed : this.state.claimed, dayN: st.daily ? st.daily.n : this.state.dayN }); if (st.spinIn) this.later_(() => this.spWatch_(), 60); }
econLoad_(credit) { this.srv_('econ').then(r => { if (r && r.ok && r.state && !this.state.opening && !this.state.spinning) this.econApply_(r.state, this.state.rv ? (credit || 0) : 0); }); }
/* Canvas demo: the same rules, worked out here. */
econDemo_(path, b) {
  const s = this.state, D = Date.now(); let spinIn = this.spLeft_(), bal = s.bal, spins = s.spins, keys = this.CASES.map((c, i) => (s.ckeys || [])[i] || 0), vouch = Object.assign({}, s.vch || {}), fOwn = s.fOwn.slice(), bOwn = s.bOwn.slice(), inv = (s.bagL || []).slice(), daily = { n: s.dayN || 1, claimed: !!s.claimed };
  const give = (d, src) => { const [k, v] = d; if (k === 'coin') { bal += v; return { dup: false, credit: v }; } if (k === 'case') { keys[v]++; return { dup: false, credit: 0 }; } if (k === 'spins') { spins += v; return { dup: false, credit: 0 }; }
    if (k === 'frame' || k === 'banner') { const o = k === 'frame' ? fOwn : bOwn; if (o[v]) { bal += 2000; return { dup: true, credit: 2000 }; } o[v] = true; return { dup: false, credit: 0 }; }
    if (k === 'prem') this.setState({ myPr: Math.max(D, s.myPr || 0) + v * 864e5 }); if (k === 'nc') this.setState({ myNc: s.myNc || 'fire', myNcSel: s.myNc || 'fire', myNcUntil: Math.max(D, s.myNcUntil || 0) + v * 864e5 });
    if (k === 'skin') inv.unshift({ id: D, idx: v, src, at: D, status: 'own', legacy: false }); return { dup: false, credit: 0 }; };
  const st = () => ({ bal, spins, spinIn, freeOpen: keys[0], keys, vouch, fOwn, bOwn, inv, daily, sOwn: this.SK.map((x, i) => inv.filter(it => it.idx === i && it.status !== 'paid').length) });
  const done = (o) => new Promise(res => setTimeout(() => res(Object.assign({ ok: true }, o, { state: st() })), 280));
  if (path === 'econ/case') { const C = this.CASES[b.ci] || this.CASES[0], free = keys[b.ci] > 0; if (!free && bal < C[2]) return done({ ok: false, error: 'no_coins' }); if (free) keys[b.ci]--; else bal -= C[2]; const drop = this.pickItem(b.ci); return done(Object.assign({ drop, free }, give(drop, 'Кейс ' + C[1]))); }
  if (path === 'econ/spin') { if (spins <= 0) return done({ ok: false, error: 'no_spins' }); spins--; if (!spinIn) spinIn = 86400000; let r = Math.random() * 100, k = 4; for (let i = 0; i < this.WHW.length; i++) { if (r < this.WHW[i]) { k = i; break; } r -= this.WHW[i]; } const p = this.PRZ[k].slice(); return done(Object.assign({ k, drop: p }, give(p, 'Колесо призов'))); }
  if (path === 'econ/buy') { const L = b.kind === 'frame' ? this.FR : this.BN, o = b.kind === 'frame' ? fOwn : bOwn, it = L[b.idx]; if (!it || o[b.idx]) return done({ ok: false, error: 'owned' }); if (bal < it[3]) return done({ ok: false, error: 'no_coins' }); bal -= it[3]; o[b.idx] = true; return done({}); }
  if (path === 'daily/claim') { if (daily.claimed) return done({ ok: false, error: 'already' }); const n = daily.n, drop = n >= 7 ? ['case', this.WKC, 'epic'] : ['coin', this.AMTD[n - 1], 'common']; daily = { n, claimed: true }; return done(Object.assign({ n, drop }, give(drop, 'Награда дня'))); }
  if (path === 'econ/withdraw') { const it = inv.find(x => x.id === b.id); if (!it || it.status !== 'own') return done({ ok: false, error: 'pending' }); it.status = 'pending'; return done({}); }
  return done({});
}
/* inventory */
openBag = () => { if (this.state.phase !== 5) return; this.click(); this.swipe(); this.setState({ bag: true }); if (this.econLoad_) this.econLoad_(0); };
closeBag = () => { this.click(); this.swipe(); this.setState({ bag: false, bgCf: 0 }); };
bgDo_(j) { const it = (this.state.bagL || [])[j]; if (!it) return; this.click(); if (it.status === 'pending') { this.showToast('Заявка уже у администрации — с тобой свяжутся'); return; } if (it.status === 'paid') { this.showToast('Этот скин уже выдан'); return; } this.setState({ bgCf: it.id }); }
bgCfNo = () => { this.click(); this.setState({ bgCf: 0 }); };
bgCfOk = () => { const id = this.state.bgCf; if (!id || this.bgBusy_) return; this.bgBusy_ = true; this.click();
  this.srv_('econ/withdraw', { id }).then(r => { this.bgBusy_ = false; this.setState({ bgCf: 0 }); if (!r || !r.ok) { this.showToast(this.ECE[r && r.error] || 'Не получилось, попробуй ещё раз'); return; } this.econApply_(r.state, 0); this.beep(660, 990, 0.15, 0.05, 'triangle'); this.showToast('Заявка отправлена — администрация свяжется с тобой в Telegram'); }); };
bgEq_(kind, i) { const s = this.state; this.click(); if (kind === 'f') { this.setState({ fEq: s.fEq === i ? -1 : i }); this.showToast(s.fEq === i ? 'Рамка снята' : 'Рамка надета'); } else { this.setState({ bEq: s.bEq === i ? -1 : i }); this.showToast(s.bEq === i ? 'Баннер снят' : 'Баннер надет'); } }
""" + "".join(f"bgs{j} = () => this.bgDo_({j});\n" for j in range(12)) + "".join(f"bgf{i} = () => this.bgEq_('f', {i});\n" for i in range(len(CAT_FRAMES))) + "".join(f"bgb{i} = () => this.bgEq_('b', {i});\n" for i in range(len(ALL_BANNERS)))

RENDER_FN = RENDER_FN + r"""
econVals(s) {
  const v = {}, R = this.RAR, inv = s.bagL || [], f = this.fmt.bind(this);
  // daily grid
  const n = s.dayN || 1, cl = !!s.claimed;
  for (let d = 1; d <= 6; d++) { const p = 'dc' + d, done = d < n || (d === n && cl), today = d === n && !cl;
    v[p + 'Bg'] = today ? 'radial-gradient(circle at 50% 30%, rgba(255,85,0,0.35), rgba(255,85,0,0.05) 70%)' : 'rgba(255,255,255,0.03)'; v[p + 'Bd'] = today ? '1.5px solid #FF5500' : '1px solid rgba(255,255,255,0.07)'; v[p + 'Sh'] = today ? '0 0 22px rgba(255,85,0,0.35)' : 'none';
    v[p + 'Lab'] = today ? 'СЕГОДНЯ' : 'ДЕНЬ ' + d; v[p + 'LabC'] = today ? '#FF9A5C' : 'rgba(255,255,255,0.45)'; v[p + 'CoinOp'] = today ? 1 : (done ? 0.4 : 0.7); v[p + 'AmtC'] = today ? '#FFFFFF' : (done ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.75)');
    v[p + 'Amt'] = '+' + this.fmt(this.AMTD[d - 1]); v[p + 'Bot'] = done ? '✓ ЗАБРАНО' : (today ? 'ЗАБРАТЬ' : 'СКОРО'); v[p + 'BotC'] = done ? '#2BD46A' : (today ? '#0B0B0C' : 'rgba(255,255,255,0.35)'); v[p + 'BotBg'] = today ? '#FF5500' : 'transparent'; }
  const t7 = n === 7 && !cl, d7 = n === 7 && cl;
  v.d7Bd = t7 ? '1.5px solid #FFC53D' : '1px solid rgba(255,197,61,0.5)'; v.d7Sh = t7 ? '0 0 26px rgba(255,197,61,0.35)' : 'none'; v.d7LockOp = t7 || d7 ? 0 : 1; v.d7ArtOp = d7 ? 0.45 : 1;
  v.d7SBg = t7 ? '#FFC53D' : 'rgb(255 197 61 / 0.14)'; v.d7SC = t7 ? '#1E1406' : '#FFD66B'; v.d7Lab = t7 ? 'СЕГОДНЯ' : (d7 ? '✓ ЗАБРАНО' : 'ДЕНЬ 7'); v.d7LabC = d7 ? '#2BD46A' : '#FFC53D'; v.d7Sub = 'Что внутри ›';
  const ser = cl ? n : n - 1; v.dSer = ser > 0 ? 'СЕРИЯ ' + ser + ' ' + (ser === 1 ? 'ДЕНЬ' : ser < 5 ? 'ДНЯ' : 'ДНЕЙ') : 'НОВАЯ СЕРИЯ';
  // inventory
  v.bgX = s.bag ? '0%' : '105%'; v.bgPe = s.bag ? 'auto' : 'none'; v.openBag = this.openBag; v.closeBag = this.closeBag; v.bgBal = f(s.bal);
  const skins = inv.filter(it => it.status !== 'paid').length, fr = s.fOwn.filter(Boolean).length, bn = s.bOwn.filter(Boolean).length;
  v.bgCnt = skins + fr + bn ? [skins ? skins + ' скин.' : '', fr ? fr + ' рам.' : '', bn ? bn + ' бан.' : ''].filter(Boolean).join(' · ') : 'Пока пусто — выбивай в кейсах';
  const top = inv.find(it => it.status === 'own'); v.bgPrevI = top ? this.SK[top.idx][2] : this.SK[0][2]; v.bgPrevOp = top ? 1 : 0;
  for (let j = 0; j < 12; j++) { const it = inv[j], p = 'bgs' + j; v[p + 'D'] = it ? 'flex' : 'none'; v[p + 'Do'] = this['bgs' + j]; if (!it) { v[p + 'I'] = this.SK[0][2]; v[p + 'N'] = ''; v[p + 'R'] = ''; v[p + 'S'] = ''; v[p + 'C'] = '#555'; v[p + 'L'] = ''; v[p + 'Bg'] = 'transparent'; v[p + 'Fg'] = '#fff'; v[p + 'Bd'] = '0'; continue; }
    const sk = this.SK[it.idx] || this.SK[0], rr = R[sk[1]]; v[p + 'I'] = sk[2]; v[p + 'N'] = sk[0]; v[p + 'R'] = rr[0]; v[p + 'C'] = rr[1];
    const d = new Date(it.at), pd = (x) => String(x).padStart(2, '0'); v[p + 'S'] = (it.src || '—') + ' · ' + pd(d.getDate()) + '.' + pd(d.getMonth() + 1);
    if (it.status === 'pending') { v[p + 'L'] = 'НА ВЫВОДЕ'; v[p + 'Bg'] = 'rgba(255,197,61,0.10)'; v[p + 'Fg'] = '#FFD66B'; v[p + 'Bd'] = '1px solid rgba(255,197,61,0.4)'; }
    else if (it.status === 'paid') { v[p + 'L'] = '✓ ВЫДАН'; v[p + 'Bg'] = 'transparent'; v[p + 'Fg'] = '#2BD46A'; v[p + 'Bd'] = '1px solid rgba(43,212,106,0.4)'; }
    else { v[p + 'L'] = 'ВЫВЕСТИ'; v[p + 'Bg'] = '#FF5500'; v[p + 'Fg'] = '#0B0B0C'; v[p + 'Bd'] = '0'; } }
  const K = [];
  (s.ckeys || []).forEach((n, i) => { if (n > 0) K.push({ t: 'Кейс ' + this.CASES[i][1] + (n > 1 ? ' ×' + n : ''), s: 'Бесплатное открытие', l: 'ОТКРЫТЬ', dC: 'block', dV: 'none', ib: 'rgba(255,85,0,0.10)', ibd: 'rgba(255,122,51,0.35)', go: () => { this.click(); this.setState(Object.assign(this.closeAll(), { cs: true, bag: false })); this.later_(() => this.openCase(i), 350); } }); });
  const VN = { nick: ['Смена ника', 'openNick'], unwarn: ['Снятие варна', 'openSrv'], reset: ['Сброс статистики', 'openSrv'] };
  Object.keys(VN).forEach(k => { const n = (s.vch || {})[k] || 0; if (n > 0) K.push({ t: VN[k][0] + (n > 1 ? ' ×' + n : ''), s: 'Купон · бесплатно в магазине', l: 'ИСПОЛЬЗОВАТЬ', dC: 'none', dV: 'block', ib: 'rgba(255,197,61,0.10)', ibd: 'rgba(255,197,61,0.35)', go: () => { this.setState({ bag: false }); this.later_(() => this[VN[k][1]](), 250); } }); });
  v.bgK = K; v.bgKD = K.length ? 'flex' : 'none';
  v.bgSE = inv.length ? 'none' : 'block'; v.bgFE = fr ? 'none' : 'block'; v.bgBE = bn ? 'none' : 'block';
  this.FR.forEach((x, i) => { v['bgf' + i] = this['bgf' + i]; v['bgfD' + i] = s.fOwn[i] ? 'flex' : 'none'; v['bgfB' + i] = s.fEq === i ? '#FF5500' : 'rgba(255,255,255,0.07)'; v['bgfE' + i] = s.fEq === i ? 1 : 0; });
  this.BN.forEach((x, i) => { v['bgb' + i] = this['bgb' + i]; v['bgbD' + i] = s.bOwn[i] ? 'block' : 'none'; if (i >= this.NBS) v['bgbI' + i] = s.bag && s.bOwn[i] ? x[0] : ''; v['bgbB' + i] = s.bEq === i ? '#FF5500' : 'rgba(255,255,255,0.07)'; v['bgbE' + i] = s.bEq === i ? 1 : 0; });
  const cf = s.bgCf ? inv.find(it => it.id === s.bgCf) : null, csk = cf ? this.SK[cf.idx] : this.SK[0];
  v.bgCfOp = cf ? 1 : 0; v.bgCfPe = cf ? 'auto' : 'none'; v.bgCfY = cf ? '0%' : '100%'; v.bgCfI = csk[2]; v.bgCfN = csk[0]; v.bgCfL = 'ВЫВЕСТИ СКИН'; v.bgCfOk = this.bgCfOk; v.bgCfNo = this.bgCfNo;
  return v;
}
"""
RENDER_ADD = RENDER_ADD + " ...this.econVals(s),"
_c = "clLbl: s.claimed ? 'ЗАБРАНО · ПРИХОДИ ЗАВТРА' : 'ЗАБРАТЬ +75'"
assert _c in RENDER_ADD
RENDER_ADD = RENDER_ADD.replace(_c, "clLbl: s.claimed ? 'ЗАБРАНО · ПРИХОДИ ЗАВТРА' : ((s.dayN || 1) >= 7 ? 'ЗАБРАТЬ КЕЙС' : 'ЗАБРАТЬ +' + this.AMTD[(s.dayN || 1) - 1])", 1)
