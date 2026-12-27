# Profile editor (the pencil on the profile card, «Ещё» → Редактировать профиль) and colour themes of the app.
# Exec'd at the end of friends_ui.py, after admin2_ui.py (same namespace).
#
# Themes: the app swaps every orange accent colour for the theme colour when it builds the screen (web/src/app.js
# themeText). Colours that must stay as they are (the theme swatches themselves) are written as 8-digit hex here,
# which the theme pass does not touch.
import json as _pj

THM = [('orange', 'Оранж', '#FF5500'), ('red', 'Красный', '#F03246'), ('green', 'Зелёный', '#22C55E'), ('blue', 'Синий', '#3B82F6'),
       ('yellow', 'Жёлтый', '#F5B70A'), ('violet', 'Фиолет', '#8B5CF6'), ('pink', 'Розовый', '#EC4899'), ('teal', 'Бирюза', '#14B8A6'),
       ('lime', 'Лайм', '#84CC16'), ('bw', 'Ч/Б', '#E8E8E8')]
THM_PRICE = [0, 1000, 1000, 1000, 1000, 1500, 1500, 1500, 1500, 2500]
I_LOCK = '<rect x="5" y="11" width="14" height="9" rx="2"></rect><path d="M8 11V8a4 4 0 0 1 8 0v3"></path>'
I_PAL = '<path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.8-.8 1.8-1.7 0-1.2-1-1.6-1-2.6 0-.9.7-1.5 1.6-1.5H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z"></path><circle cx="7.5" cy="11" r="1.2" fill="currentColor"></circle><circle cx="10" cy="7" r="1.2" fill="currentColor"></circle><circle cx="14.5" cy="7" r="1.2" fill="currentColor"></circle>'
I_USER = '<circle cx="12" cy="8" r="4"></circle><path d="M4 21c1-4.5 4.5-7 8-7s7 2.5 8 7"></path>'
I_CAM = '<path d="M4 8h3l2-3h6l2 3h3v11H4z"></path><circle cx="12" cy="13" r="3.5"></circle>'
I_BOX = '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"></path><path d="M4 7.5l8 4.5 8-4.5M12 12v9"></path>'

def swatch(i, size=40):
    tid, n, c = THM[i]
    sp = lambda h: 'rgb(%d %d %d)' % (int(h[1:3], 16), int(h[3:5], 16), int(h[5:7], 16))
    bg = 'linear-gradient(135deg, rgb(242 242 242) 50%, rgb(20 20 20) 50%)' if tid == 'bw' else sp(c)
    return f'<span style="display: block; width: {size}px; height: {size}px; border-radius: 50%; background: {bg}; box-shadow: inset 0 0 0 1px rgba(255,255,255,0.14), 0 4px 14px rgba(0,0,0,0.5); flex-shrink: 0"></span>'

THM_GRID = '<div style="display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px">' + "".join(f'''<button type="button" onClick="{H("thm" + str(i))}" style="position: relative; height: 96px; border-radius: 16px; padding: 10px 4px 8px; border: 2px solid {H("thmB" + str(i))}; background: #121214; display: flex; flex-direction: column; align-items: center; justify-content: space-between; font-family: inherit">
{swatch(i)}<span style="{MF}; font-size: 11.5px; font-weight: 700; color: {H("thmC" + str(i))}; white-space: nowrap">{THM[i][1]}</span>
<span style="display: {H("thmPD" + str(i))}; align-items: center; gap: 3px; {MF}; font-size: 11px; font-weight: 700; color: #FFFFFFB0">{ico(I_LOCK, 11, "#FFFFFF")}{H("thmP" + str(i))}</span>
<span style="display: {H("thmOD" + str(i))}; {MF}; font-size: 10px; font-weight: 700; letter-spacing: 1px; color: {H("thmOC" + str(i))}">{H("thmO" + str(i))}</span></button>''' for i in range(len(THM))) + '</div>'
THM_BAR = f'''<div style="position: absolute; inset: 0; z-index: 68; pointer-events: {H("thsPe")}">
<div onClick="{H("thmUndo")}" style="position: absolute; inset: 0; background: rgba(0,0,0,0.35); opacity: {H("thsOp")}; transition: opacity .25s ease"></div>
<div role="dialog" aria-modal="true" aria-label="Покупка цвета оформления" style="position: absolute; left: 0; right: 0; bottom: 0; padding: 20px 18px 26px; border-radius: 26px 26px 0 0; background: #121214; border-top: 1px solid rgba(255,255,255,0.10); box-shadow: 0 -18px 50px rgba(0,0,0,0.6); transform: translateY({H("thsY")}); transition: transform .32s cubic-bezier(.2,.9,.25,1); display: flex; flex-direction: column; gap: 14px">
<span aria-hidden="true" style="align-self: center; width: 40px; height: 4px; border-radius: 2px; background: rgba(255,255,255,0.18); margin-top: -8px"></span>
<div style="display: flex; align-items: center; gap: 14px">{''.join(f'<span style="display: {H("thmBS" + str(i))}">{swatch(i, 46)}</span>' for i in range(len(THM)))}
<div style="display: flex; flex-direction: column; gap: 4px; min-width: 0"><span style="{MR}; font-size: 22px; line-height: 1.1; color: #FFFFFF">{H("thmBarT")}</span><span style="font-size: 13px; line-height: 1.4; color: rgba(255,255,255,0.6)">{H("thmBarS")}</span></div></div>
<div style="display: grid; grid-template-columns: 1fr 1.6fr; gap: 10px"><button type="button" onClick="{H("thmUndo")}" style="{BTN2}; height: 54px; border-radius: 16px">ОТМЕНА</button>
<button type="button" onClick="{H("thmBuy")}" style="{BTN}; display: flex; align-items: center; justify-content: center; gap: 8px">{H("thmBuyL")}<span style="display: {H("thmBuyCD")}; line-height: 0">{coin(18)}</span></button></div></div></div>'''
THM_INTRO = '<span style="font-size: 13px; line-height: 1.5; color: rgba(255,255,255,0.55); margin-top: -4px">Меняет цвет всего приложения: профиль, игра, пати, магазин и остальные разделы. Любой цвет можно примерить перед покупкой.</span>'

THEME_SHEET = ov("thmX", "thmPe", 59, hdr2("Оформление", "thmSub", "thmClose", f'<span style="display: flex; align-items: center; gap: 6px; height: 36px; padding: 0 12px; border-radius: 12px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.10); {MS}; font-size: 16px; color: #FFFFFF; flex-shrink: 0">{coin(16)}{H("thmBal")}</span>') + f'''
{THM_INTRO}{THM_GRID}''')

# ---------- profile editor ----------
PE_FRAMES = "".join(frame_img(i, 92, f'display: {H("peFr" + str(i))}') for i in FRAMES_ON)
PE_PREVIEW = f'''<div style="position: relative; overflow: hidden; border-radius: 26px; background: #141416; border: 1px solid rgba(255,255,255,0.12); box-shadow: 0 16px 40px rgba(0,0,0,0.5)">
<div style="position: relative; height: 128px; overflow: hidden; background: radial-gradient(circle at 85% 15%, rgba(255,85,0,0.5), rgba(255,85,0,0) 55%), linear-gradient(135deg, #2A1206, #0F0F11 70%)">
<img src="{H("peBan")}" alt="" style="display: {H("peBanD")}; position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: {H("peBanPos")}">
<div style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(20,20,22,0) 40%, #141416)"></div>
<span style="position: absolute; left: 14px; top: 12px; padding: 5px 10px; border-radius: 9px; background: rgba(0,0,0,0.5); border: 1px solid rgba(255,255,255,0.14); {MF}; font-size: 10.5px; font-weight: 700; letter-spacing: 2px; color: #FFFFFFD0">ПРЕДПРОСМОТР</span></div>
<div style="display: flex; align-items: flex-end; gap: {H("peGp")}; padding: 0 16px {H("pePb")} {H("pePl")}; margin-top: {H("peMt")}; position: relative; transition: padding 0.3s ease, gap 0.3s ease">
<div style="position: relative; width: 92px; height: 92px; flex-shrink: 0">
<div style="position: absolute; inset: 0; border-radius: {H("peAvR")}; overflow: hidden; background: linear-gradient(145deg, #FF7A33, #B83600); border: {H("peAvB")}; box-sizing: border-box; display: flex; align-items: center; justify-content: center; {MR}; font-size: 38px; color: #0B0B0C">{H("peIni")}<img src="{H("peAv")}" alt="" style="display: {H("peAvD")}; position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover"></div>
{PE_FRAMES}</div>
<div style="display: flex; flex-direction: column; gap: 4px; min-width: 0; padding-bottom: 6px"><span data-mq="1" style="display: block; {MR}; font-size: 24px; line-height: 1.1; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis"><span class="{H("peTgNc")}" style="display: {H("peTgD")}; margin-right: 0.3em">{H("peTg")}</span><span class="{H("peNc")}">{H("peNick")}</span></span>
<span style="font-size: 12.5px; color: rgba(255,255,255,0.55); white-space: nowrap">{H("peSub")}</span></div></div></div>'''
PE_FR_PICK = '<div class="scr" style="display: flex; gap: 8px; overflow-x: auto; padding: 2px 2px 6px">' + f'''<button type="button" onClick="{H("peF_n")}" style="flex: 0 0 auto; width: 76px; height: 86px; border-radius: 16px; border: 2px solid {H("peFB_n")}; background: #121214; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; font-family: inherit"><span style="width: 40px; height: 40px; border-radius: 10px; border: 2px dashed rgba(255,255,255,0.25)"></span><span style="{MF}; font-size: 10.5px; font-weight: 700; color: rgba(255,255,255,0.7)">БЕЗ РАМКИ</span></button>''' + "".join(f'''<button type="button" onClick="{H("peF_" + str(i))}" style="display: {H("peFD_" + str(i))}; flex: 0 0 auto; position: relative; width: 76px; height: 86px; border-radius: 16px; border: 2px solid {H("peFB_" + str(i))}; background: #121214; padding: 0; align-items: center; justify-content: center; font-family: inherit">{frame_on(i, round(60*FRFIT[i][0]/360))}</button>''' for i in FRAMES_ON) + f'''<button type="button" onClick="{H("peBuyF")}" style="flex: 0 0 auto; width: 76px; height: 86px; border-radius: 16px; border: 1px dashed rgba(255,122,51,0.6); background: rgba(255,85,0,0.06); color: #FF9A5C; {MF}; font-size: 11px; font-weight: 700; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px"><span style="font-size: 22px; line-height: 1">+</span>ЕЩЁ</button></div>'''
PE_BN_PICK = '<div class="scr" style="display: flex; gap: 8px; overflow-x: auto; padding: 2px 2px 6px">' + f'''<button type="button" onClick="{H("peB_n")}" style="flex: 0 0 auto; width: 118px; height: 64px; border-radius: 14px; border: 2px solid {H("peBB_n")}; background: #121214; {MF}; font-size: 10.5px; font-weight: 700; color: rgba(255,255,255,0.7)">БЕЗ БАННЕРА</button>''' + "".join(f'''<button type="button" onClick="{H("peB_" + str(i))}" style="display: {H("peBD_" + str(i))}; flex: 0 0 auto; position: relative; overflow: hidden; width: 168px; height: 64px; border-radius: 14px; border: 2px solid {H("peBB_" + str(i))}; background: #121214; padding: 0; font-family: inherit"><img src="{u if i < len(CAT_BANNERS) else H("peBI_" + str(i))}" alt="" style="position: absolute; inset: 0; width: 100%; height: 100%; {banner_style(i)}"><span style="position: absolute; left: 0; right: 0; bottom: 0; padding: 14px 8px 5px; background: linear-gradient(180deg, rgba(0,0,0,0), rgba(0,0,0,0.75)); {MF}; font-size: 11px; font-weight: 700; color: #FFFFFF; text-align: left">{n}</span></button>''' for i, (u, n, r, pr) in enumerate(ALL_BANNERS)) + f'''<button type="button" onClick="{H("peBuyB")}" style="flex: 0 0 auto; width: 76px; height: 64px; border-radius: 14px; border: 1px dashed rgba(255,122,51,0.6); background: rgba(255,85,0,0.06); color: #FF9A5C; {MF}; font-size: 11px; font-weight: 700">+ ЕЩЁ</button></div>'''

def pe_card(title, sub, inner, icon):
    return f'''<div style="border-radius: 22px; {MGL}; padding: 14px; display: flex; flex-direction: column; gap: 12px">
<div style="display: flex; align-items: center; gap: 12px"><span style="width: 38px; height: 38px; border-radius: 12px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; background: radial-gradient(circle at 30% 25%, rgba(255,122,51,0.28), rgba(255,85,0,0.08)); border: 1px solid rgba(255,122,51,0.30)">{ico(icon, 19, "#FF9A5C")}</span>
<div style="display: flex; flex-direction: column; gap: 2px; min-width: 0; flex-grow: 1"><span style="{MF}; font-size: 15.5px; font-weight: 700; color: #FFFFFF">{title}</span><span style="font-size: 12px; color: rgba(255,255,255,0.5)">{sub}</span></div></div>{inner}</div>'''

PE_AV = f'''<div style="display: grid; grid-template-columns: 1fr; gap: 8px"><label style="{BTN}; display: flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer; position: relative">{ico(I_CAM, 19, "#0B0B0C", 2.2)}{H("peAvL")}<input type="file" accept="image/*" onChange="{H("peFile")}" aria-label="Выбрать фото" style="position: absolute; width: 1px; height: 1px; opacity: 0; pointer-events: none"></label></div>'''
PE_NICK = f'''<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px"><button type="button" onClick="{H("peNickCh")}" style="{BTN2}; height: 48px">СМЕНИТЬ НИК</button><button type="button" onClick="{H("peNickCol")}" style="{BTN2}; height: 48px; display: flex; align-items: center; justify-content: center; gap: 6px"><span class="nc nc-rainbow" style="{MR}; font-size: 15px">Aa</span>ЦВЕТНОЙ НИК</button></div>
<span style="display: {H("peNcInfD")}; font-size: 12px; color: rgba(255,255,255,0.5)">{H("peNcInf")}</span>'''
PE_INV = f'''<button type="button" onClick="{H("peInv")}" style="display: flex; align-items: center; gap: 12px; width: 100%; padding: 12px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.1); background: rgba(255,255,255,0.04); text-align: left; font-family: inherit"><span style="display: flex; gap: 6px; flex-grow: 1; flex-wrap: wrap"><sc-for list="{H("peInvC")}" as="c"><span style="padding: 6px 10px; border-radius: 10px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08); font-size: 12.5px; color: #FFFFFFD0; white-space: nowrap"><b style="{MS}; font-size: 15px; color: #FFFFFF; margin-right: 4px">{H("c.n")}</b>{H("c.t")}</span></sc-for></span>{CHEV}</button>'''

PE = ov("peX", "pePe", 51, hdr2("Мой профиль", "peSubH", "peClose") + f'''
{PE_PREVIEW}
{pe_card("Аватарка", "Фото видят все: профиль, лобби, карточки матчей", PE_AV, I_CAM)}
{pe_card("Рамка", "Твои рамки — нажми, чтобы надеть", PE_FR_PICK, I_USER)}
{pe_card("Баннер", "Фон профиля и строки в карточках матчей", PE_BN_PICK, I_BOX)}
{pe_card("Цвет оформления", "Цвет всего приложения", THM_INTRO + THM_GRID, I_PAL)}
{pe_card("Ник", "Смена ника и цветной ник за Telegram Stars", PE_NICK, I_PEN)}
{pe_card("Инвентарь", "Скины, рамки, баннеры, кейсы и купоны", PE_INV, I_BOX)}''')

OVERLAYS = OVERLAYS + "\n" + PE + "\n" + THEME_SHEET + "\n" + THM_BAR

# «Ещё»: profile section above «Информация»
_inf = 'ИНФОРМАЦИЯ</span>'
assert OVERLAYS.count(_inf) == 1
_i = OVERLAYS.index(_inf); _a = OVERLAYS.rfind('<span', 0, _i)
OVERLAYS = OVERLAYS[:_a] + sect("ПРОФИЛЬ") + mrow(I_USER, "Редактировать профиль", "Аватарка, рамка, баннер, ник", "moEdit") + mrow(I_PAL, "Цвет оформления", H("moThSub"), "moTheme") + OVERLAYS[_a:]

STATE_ADD = STATE_ADD + " pe: false, thm: false, tEq: 0, tOwn: [true, false, false, false, false, false, false, false, false, false], thmPrev: -1,"
JS_ADD = JS_ADD.replace("bag: false, bgCf: 0, pb: false }; }", "bag: false, bgCf: 0, pb: false, pe: false, thm: false }; }", 1)
assert "pb: false, pe: false, thm: false }; }" in JS_ADD

# themes owned come with the economy state; the demo knows them too
_ea = "econApply_(st, credit) { if (!st) return; this.setState({"
assert JS_ADD.count(_ea) == 1
JS_ADD = JS_ADD.replace(_ea, _ea + " tOwn: st.tOwn || this.state.tOwn,", 1)
_eb = "  if (path === 'econ/buy') {"
assert JS_ADD.count(_eb) == 1
JS_ADD = JS_ADD.replace(_eb, "  if (path === 'econ/buy' && b.kind === 'theme') { const P = this.thmPrice_(b.idx); if (this.state.tOwn[b.idx]) return done({ ok: false, error: 'owned' }); if (bal < P) return done({ ok: false, error: 'no_coins' }); bal -= P; const t = this.state.tOwn.slice(); t[b.idx] = true; return new Promise(res => setTimeout(() => res({ ok: true, state: Object.assign(st(), { tOwn: t }) }), 250)); }\n" + _eb, 1)

JS_ADD = JS_ADD + "\nTHM = " + _pj.dumps([[t[0], t[1]] for t in THM], ensure_ascii=False) + ";\nTHMP = " + _pj.dumps(THM_PRICE) + ";\n" + r"""
/* ---------- colour themes ---------- */
thmPrice_(i) { const c = this.state.cfg; return c && c.themes && c.themes[i] != null ? c.themes[i] : this.THMP[i]; }
thmApply_(i) { if (typeof window !== 'undefined' && window.__clutchTheme) window.__clutchTheme(i); }
thmPick_(i) { const s = this.state; this.click();
  if (s.tOwn[i]) { const same = s.tEq === i && s.thmPrev < 0; this.setState({ tEq: i, thmPrev: -1 }); this.thmApply_(i); if (!same) this.showToast(typeof window !== 'undefined' && window.__clutchTheme ? 'Цвет оформления изменён' : 'Цвет применится в приложении'); return; }
  this.setState({ thmPrev: i }); this.thmApply_(i); }
thmUndo = () => { if (this.state.thmPrev < 0) return; this.click(); const t = this.state.tEq; this.setState({ thmPrev: -1 }); this.thmApply_(t); this.showToast('Вернули «' + this.THM[t][1] + '»'); };
thmRevert_() { if (this.state.thmPrev >= 0) { this.setState({ thmPrev: -1 }); this.thmApply_(this.state.tEq); } }
thmBuy = () => { const s = this.state, i = s.thmPrev; if (i < 0 || this.thmBusy_) return; const P = this.thmPrice_(i);
  if (s.bal < P) { this.click(); this.thmRevert_(); this.setState(Object.assign(this.closeAll(), { tab: 2 })); this.showToast('Пополни монеты и возвращайся за цветом'); return; }
  this.thmBusy_ = true; this.click();
  this.srv_('econ/buy', { kind: 'theme', idx: i }).then(r => { this.thmBusy_ = false;
    if (!r || !r.ok) { if (r && r.state) this.econApply_(r.state, 0); this.showToast(this.ECE[r && r.error] || 'Не получилось купить'); return; }
    this.econApply_(r.state, 0); this.beep(660, 990, 0.15, 0.05, 'triangle'); this.setState({ tEq: i, thmPrev: -1 }); this.showToast('Цвет «' + this.THM[i][1] + '» твой'); }); };
moTheme = () => { this.click(); this.swipe(); this.setState({ thm: true }); };
thmClose = () => { this.swipe(); this.thmRevert_(); this.setState({ thm: false }); };
/* ---------- profile editor ---------- */
peOpen = () => { if (this.state.phase !== 5) return; this.click(); this.swipe(); this.setState({ pe: true }); if (this.econLoad_) this.econLoad_(0); };
moEdit = () => { this.setState({ more: false }); this.later_(() => this.peOpen(), 200); };
peClose = () => { this.swipe(); this.thmRevert_(); this.setState({ pe: false }); };
peFile = (e) => { const f = e.target.files && e.target.files[0]; if (!f) return; if (f.size > 15e6) { this.showToast('Файл слишком большой'); return; } const url = URL.createObjectURL(f); this.click(); this.setState({ avUrl: url }); this.saveAv_(url); this.later_(() => this.showToast('Аватарка обновлена'), 300); try { e.target.value = ''; } catch (x) {} };
peEqF_(i) { const s = this.state; this.click(); this.setState({ fEq: i }); }
peEqB_(i) { const s = this.state; this.click(); this.setState({ bEq: i }); }
peBuyF = () => this.openFrames();
peBuyB = () => this.openBanners();
peNickCh = () => this.openNick();
peNickCol = () => this.openNick();
peInv = () => this.openBag();
""" + "".join(f"thm{i} = () => this.thmPick_({i});\n" for i in range(len(THM))) + "".join(f"peF_{i} = () => this.peEqF_({i});\n" for i in range(len(CAT_FRAMES))) + "".join(f"peB_{i} = () => this.peEqB_({i});\n" for i in range(len(ALL_BANNERS))) + "peF_n = () => this.peEqF_(-1);\npeB_n = () => this.peEqB_(-1);\n"

RENDER_FN = RENDER_FN + r"""
peVals(s) {
  const v = {}, f = this.fmt.bind(this);
  /* themes */
  const cur = s.thmPrev >= 0 ? s.thmPrev : s.tEq;
  this.THM.forEach((t, i) => { const own = !!s.tOwn[i], on = cur === i;
    v['thm' + i] = this['thm' + i]; v['thmB' + i] = on ? '#FFFFFF' : 'rgba(255,255,255,0.08)'; v['thmC' + i] = on ? '#FFFFFF' : 'rgba(255,255,255,0.6)';
    v['thmPD' + i] = own ? 'none' : 'flex'; v['thmP' + i] = f(this.thmPrice_(i));
    v['thmOD' + i] = own ? 'block' : 'none'; v['thmO' + i] = s.tEq === i ? '✓ ВКЛ' : 'ТВОЙ'; v['thmOC' + i] = s.tEq === i ? '#2BD46A' : 'rgba(255,255,255,0.4)';
  });
  const pv = s.thmPrev; if (pv >= 0) this.thmLast_ = pv; const sh = pv >= 0 ? pv : (this.thmLast_ || 1), TP = this.thmPrice_(sh), rich = s.bal >= TP;
  v.thsPe = pv >= 0 ? 'auto' : 'none'; v.thsOp = pv >= 0 ? 1 : 0; v.thsY = pv >= 0 ? '0%' : '110%';
  this.THM.forEach((t, i) => { v['thmBS' + i] = sh === i ? 'block' : 'none'; });
  v.thmBarT = 'Тема «' + this.THM[sh][1] + '»';
  v.thmBarS = rich ? 'Так выглядит приложение в этой теме. Купить навсегда за ' + f(TP) + ' монет?' : 'Так выглядит приложение в этой теме. Не хватает монет: у тебя ' + f(s.bal) + ', нужно ' + f(TP) + '.';
  v.thmBuyL = rich ? 'КУПИТЬ ЗА ' + f(TP) : 'ПОПОЛНИТЬ'; v.thmBuyCD = rich ? 'block' : 'none';
  v.thmBuy = this.thmBuy; v.thmUndo = this.thmUndo;
  v.thmX = s.thm ? '0%' : '105%'; v.thmPe = s.thm ? 'auto' : 'none'; v.thmClose = this.thmClose; v.thmSub = 'Сейчас: ' + this.THM[s.tEq][1]; v.thmBal = f(s.bal);
  v.moTheme = this.moTheme; v.moEdit = this.moEdit; v.moThSub = 'Сейчас: ' + this.THM[s.tEq][1] + ' · 10 цветов';
  /* profile editor */
  v.peX = s.pe ? '0%' : '105%'; v.pePe = s.pe ? 'auto' : 'none'; v.peClose = this.peClose; v.peSubH = 'Как тебя видят другие';
  const nick = s.nick || 'Игрок'; v.peNick = nick; v.peNc = s.myNc && (s.myNcUntil || 0) > Date.now() ? 'nc nc-' + s.myNc : ''; v.peIni = (nick.trim()[0] || 'C').toUpperCase(); const MC = s.myClan; v.peTg = MC ? '[' + MC.tag + ']' : ''; v.peTgD = MC ? 'inline' : 'none'; v.peTgNc = MC && MC.color ? 'nc nc-' + MC.color : '';
  v.peSub = (s.gid ? 'WalkerX ID · ' + s.gid : 'Clutch Faceit') + (s.myNc && (s.myNcUntil || 0) > Date.now() ? ' · цветной ник' : '');
  v.peAv = s.avUrl || ''; v.peAvD = s.avUrl ? 'block' : 'none'; v.peAvL = s.avUrl ? 'ЗАМЕНИТЬ ФОТО' : 'ЗАГРУЗИТЬ ФОТО'; v.peFile = this.peFile;
  const bq = s.bEq >= 0 && this.BN[s.bEq]; v.peBan = bq ? this.BN[s.bEq][0] : ''; v.peBanD = bq ? 'block' : 'none'; v.peBanPos = bq ? (this.BFOC[s.bEq] || 70) + '% center' : 'center';
  const fr0 = s.fEq >= 0; v.peAvR = this.fr_(s.fEq, 92, 20); v.peAvB = fr0 ? '0' : '3px solid #141416'; v.peGp = fr0 ? '27px' : '14px'; v.pePl = fr0 ? '32px' : '16px'; v.pePb = fr0 ? '24px' : '16px'; v.peMt = fr0 ? '-60px' : '-52px';
  const on = '#FF5500', off = 'rgba(255,255,255,0.08)';
  this.FR.forEach((x, i) => { v['peFr' + i] = s.fEq === i ? 'block' : 'none'; v['peF_' + i] = this['peF_' + i]; v['peFD_' + i] = s.fOwn[i] ? 'flex' : 'none'; v['peFB_' + i] = s.fEq === i ? on : off; });
  this.BN.forEach((x, i) => { v['peB_' + i] = this['peB_' + i]; v['peBD_' + i] = s.bOwn[i] ? 'block' : 'none'; if (i >= this.NBS) v['peBI_' + i] = s.pe && s.bOwn[i] ? x[0] : ''; v['peBB_' + i] = s.bEq === i ? on : off; });
  v.peF_n = this.peF_n; v.peB_n = this.peB_n; v.peFB_n = s.fEq < 0 ? on : off; v.peBB_n = s.bEq < 0 ? on : off;
  v.peBuyF = this.peBuyF; v.peBuyB = this.peBuyB; v.peNickCh = this.peNickCh; v.peNickCol = this.peNickCol; v.peInv = this.peInv;
  const live = s.myNc && (s.myNcUntil || 0) > Date.now(); v.peNcInfD = live ? 'block' : 'none'; v.peNcInf = live ? 'Цветной ник до ' + new Date(s.myNcUntil).toLocaleDateString('ru-RU') : '';
  const skins = (s.bagL || []).filter(x => x.status !== 'paid').length, fr = s.fOwn.filter(Boolean).length, bn = s.bOwn.filter(Boolean).length, keys = (s.ckeys || []).reduce((a, b) => a + b, 0), vc = Object.values(s.vch || {}).reduce((a, b) => a + b, 0);
  const P = this.plural_.bind(this); v.peInvC = [[skins, P(skins, 'скин', 'скина', 'скинов')], [fr, P(fr, 'рамка', 'рамки', 'рамок')], [bn, P(bn, 'баннер', 'баннера', 'баннеров')], [keys, P(keys, 'кейс', 'кейса', 'кейсов')], [vc, P(vc, 'купон', 'купона', 'купонов')]].filter(x => x[0] > 0).map(x => ({ n: String(x[0]), t: x[1] }));
  if (!v.peInvC.length) v.peInvC = [{ n: '0', t: 'пока пусто — выбивай в кейсах' }];
  return v;
}
"""
RENDER_ADD = RENDER_ADD + " ...this.peVals(s),"
