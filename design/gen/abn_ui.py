# Animated banners (28.12, owner: only with Premium, the player's own GIF or video, worn at once, the staff takes it off).
# A plate at the top of «Баннер» in the profile editor, the page where the file is placed in the banner's window (#abStage is filled by
# web/src/anim.js), a strip on the shop's page of banners, a perk of Premium, «СНЯТЬ» in the admin panel.
# Number 1000 + id = somebody's animated banner: BN / BFOC answer for it with the still picture, the big places ask bnA_ for the moving one.
# Server: src/abanner.ts. Exec'd after maps_ui.py; ABN_PATCH right after MAPS_PATCH.
AB_FILM = '<rect x="3.500" y="5" width="17" height="14" rx="3"></rect><path d="M10.200 9.200v5.600l4.800-2.800z"></path>'
AB_PLUS = '<path d="M12 16V5M7.500 9.500L12 5l4.500 4.500M5 19h14"></path>'
_AB_CHIP = f'<span style="padding: 2px 7px; border-radius: 7px; background: linear-gradient(180deg, {_G1}, rgb(224 162 26)); color: rgb(42 26 0); {MF}; font-size: 10px; font-weight: 700; letter-spacing: 0.8px; flex-shrink: 0">PREMIUM</span>'
# Two buttons, not one «file»: Android's file window inside Telegram listens only to the first type of a list.
def _ab_pick(label, accept, style, ic="#0B0B0C"):
    return (f'<label style="{style}; display: flex; align-items: center; justify-content: center; gap: 7px; position: relative; cursor: pointer">{ico(AB_PLUS, 17, ic, 2.4)}{label}'
            f'<input type="file" accept="{accept}" onChange="{H("abFile")}" aria-label="Выбрать {label.lower()}" style="position: absolute; width: 1px; height: 1px; opacity: 0; pointer-events: none"></label>')
def _ab_two(disp, style, ic="#0B0B0C"):
    return f'<div style="display: {disp}; gap: 8px; flex-shrink: 0">{_ab_pick("ВИДЕО", "video/*", "flex: 1 1 0; " + style, ic)}{_ab_pick("ГИФКА", "image/gif", "flex: 1 1 0; " + style, ic)}</div>'
_AB_B = f"height: 44px; border-radius: 13px; {MF}; font-size: 12.5px; font-weight: 700; letter-spacing: 0.8px; padding: 0 14px; box-sizing: border-box"
AB_TILE = f'''<div style="position: relative; isolation: isolate; overflow: hidden; border-radius: 18px; border: 1.5px solid {H("abTB")}; background: linear-gradient(120deg, rgb(58 41 8), rgb(23 20 14) 60%, #141416); box-sizing: border-box"><img src="{H("abTI")}" alt="" style="display: {H("abTID")}; position: absolute; z-index: -2; inset: 0; width: 100%; height: 100%; object-fit: cover"><span aria-hidden="true" style="display: {H("abTID")}; position: absolute; z-index: -1; inset: 0; background: linear-gradient(180deg, rgba(11,11,12,0.35), rgba(11,11,12,0.78))"></span>
<div style="display: flex; flex-direction: column; gap: 11px; padding: 13px">
<div style="display: flex; align-items: center; gap: 11px"><span style="width: 38px; height: 38px; border-radius: 12px; background: rgb(20 16 6 / 0.55); border: 1px solid rgb(255 200 60 / 0.35); display: flex; align-items: center; justify-content: center; flex-shrink: 0">{ico(AB_FILM, 20, _G1, 2)}</span>
<span style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 3px"><span style="display: flex; align-items: center; gap: 7px; min-width: 0"><span style="{MF}; font-size: 14.5px; line-height: 1.2; font-weight: 700; color: #FFFFFF; white-space: nowrap">Анимированный</span>{_AB_CHIP}</span><span style="font-size: 12px; line-height: 1.35; color: rgba(255,255,255,0.78)">{H("abTS")}</span></span></div>
<button type="button" onClick="{H("prOpen")}" style="display: {H("abTPD")}; border: 0; background: linear-gradient(180deg, {_G1}, rgb(224 162 26)); color: rgb(42 26 0); {_AB_B}">ОТКРЫТЬ С PREMIUM</button><button type="button" onClick="{H("abWear")}" style="display: {H("abTWD")}; border: 0; background: linear-gradient(180deg, #FF7A33, #FF5500); color: #0B0B0C; {_AB_B}">НАДЕТЬ</button>{_ab_two(H("abTND"), "border: 0; background: linear-gradient(180deg, #FF7A33, #FF5500); color: #0B0B0C; " + _AB_B)}{_ab_two(H("abTRD"), "border: 1px solid rgba(255,255,255,0.22); background: rgba(11,11,12,0.55); color: #FFFFFF; " + _AB_B, "#FFFFFF")}</div></div>'''
assert OVERLAYS.count(PE_BN_PICK) == 1
OVERLAYS = OVERLAYS.replace(PE_BN_PICK, AB_TILE + PE_BN_PICK, 1)

def _ab_range(lab, val, hole, mn, mx, step, aria):
    return f'<div style="display: flex; flex-direction: column; gap: 8px"><div style="display: flex; align-items: baseline; justify-content: space-between; gap: 10px"><span style="{MF}; font-size: 13.5px; font-weight: 700; color: #FFFFFF">{lab}</span><span style="font-size: 12.5px; color: rgba(255,255,255,0.6)">{val}</span></div><input type="range" min="{mn}" max="{mx}" step="{step}" value="{H(hole)}" onInput="{H(hole + "In")}" aria-label="{aria}" style="width: 100%; height: 26px; margin: 0; accent-color: #FF5500"></div>'
AB_PAGE = overlay("abX", "abPe", 60, hdr2("Анимированный баннер", "abSub", "abClose") + f'''
<div style="position: relative; flex-shrink: 0"><div id="abStage" style="position: relative; height: 236px; border-radius: 24px; overflow: hidden; background: #0E0E10; border: 1px solid rgba(255,255,255,0.12); box-sizing: border-box; touch-action: none"></div>
<div aria-hidden="true" style="position: absolute; inset: 1px; border-radius: 23px; overflow: hidden; pointer-events: none; opacity: {H("abRdO")}; transition: opacity 0.25s ease"><div style="position: absolute; left: 0; right: 0; top: 50%; aspect-ratio: 4 / 1; transform: translateY(-50%); box-shadow: 0 0 0 300px rgba(11,11,12,0.72), inset 0 0 0 2px #FF5500; background: linear-gradient(180deg, rgba(14,14,16,0) 50%, rgba(14,14,16,0.55))"><div style="position: absolute; left: 4.5%; bottom: -52px; width: 74px; height: 74px; border-radius: 17px; overflow: hidden; border: 3px solid #141416; box-sizing: border-box; background: linear-gradient(145deg, #FF7A33, #B83600); display: flex; align-items: center; justify-content: center; {MR}; font-size: 30px; color: #0B0B0C">{H("peIni")}<img src="{H("peAv")}" alt="" style="display: {H("peAvD")}; position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover"></div></div></div>
<div style="display: {H("abLdD")}; position: absolute; inset: 0; align-items: center; justify-content: center; font-size: 13.5px; color: rgba(255,255,255,0.6); pointer-events: none">Открываем файл…</div></div>
<span style="font-size: 13px; line-height: 1.45; color: rgba(255,255,255,0.6); text-align: center">Двигай картинку пальцем. В баннер попадёт то, что внутри рамки</span>
<div style="display: flex; flex-direction: column; gap: 14px; padding: 15px; border-radius: 20px; {MGL}">{_ab_range("Приближение", H("abZT"), "abZ", 1, 4, 0.05, "Приближение")}<div style="display: {H("abSD")}; flex-direction: column">{_ab_range("Какой кусок взять", H("abST"), "abS", 0, H("abSM"), 0.1, "Начало куска")}</div><span style="display: {H("abGD")}; font-size: 12.5px; line-height: 1.45; color: rgba(255,255,255,0.55)">{H("abGT")}</span></div>
<span style="font-size: 12.5px; line-height: 1.5; color: rgba(255,255,255,0.5)">Баннер увидят все. Нельзя 18+, рекламу и оскорбления: администрация снимет баннер, и новый не загрузить сутки.</span>
<button type="button" onClick="{H("abGo")}" style="display: {H("abGoD")}; {BTN}; align-items: center; justify-content: center; opacity: {H("abGoO")}; flex-shrink: 0">ПОСТАВИТЬ БАННЕР</button>
<div role="progressbar" aria-label="Готовим баннер" style="display: {H("abWkD")}; position: relative; overflow: hidden; height: 54px; border-radius: 16px; background: rgba(255,255,255,0.07); border: 1px solid rgba(255,122,51,0.45); box-sizing: border-box; align-items: center; justify-content: center; {MF}; font-size: 14px; font-weight: 700; letter-spacing: 0.6px; color: #FFFFFF; flex-shrink: 0"><span id="abBar" style="position: absolute; left: 0; top: 0; bottom: 0; width: 100%; transform-origin: 0 50%; transform: scaleX(0); background: linear-gradient(90deg, rgba(255,85,0,0.55), rgba(255,122,51,0.8))"></span><span style="position: relative">{H("abWkT")} <span id="abPct"></span></span></div>
<span style="display: {H("abGoD")}; justify-content: center; margin-bottom: -6px; font-size: 12.5px; color: rgba(255,255,255,0.5)">Или выбери другой файл</span>{_ab_two(H("abGoD"), BTN2, "#FFFFFF")}''')
OVERLAYS = OVERLAYS + "\n" + AB_PAGE

STATE_ADD = STATE_ADD + " abI: 0, abOff: 0, abO: false, abSt: '', abIn: null, abZ: 1, abS: 0,"
_aw("ptF: '', mh: '', mz: '', mp: 0,", "ptF: '', mh: '', mz: '', mp: 0, abO: false,")
_aw("    ['mp', this.mpClose], ['mz', this.mzClose],", "    ['abO', this.abClose], ['mp', this.mpClose], ['mz', this.mzClose],")
# whoever may wear one
_aw("p.bEq >= 0 && p.bEq < this.BN.length ? p.bEq : -1", "this.bnIs_(p.bEq) ? p.bEq : -1")
_aw("x.bEq >= 0 && x.bEq < this.BN.length ? x.bEq : -1", "this.bnIs_(x.bEq) ? x.bEq : -1")
_aw("bn: ok(u.bEq, this.BN)", "bn: this.bnIs_(u.bEq) ? u.bEq : -1")
_aw("bSel: this.state.bEq >= 0 ? this.state.bEq : 0", "bSel: this.state.bEq >= 0 && this.state.bEq < 1000 ? this.state.bEq : 0")
# the big places: it moves there
_aw("v.pfBan = this.BN[bn >= 0 ? bn : 0][0];", "v.pfBan = this.bnA_(bn >= 0 ? bn : 0);")
_aw("v.pvBan = s.bEq >= 0 ? B[s.bEq][0] : B[0][0];", "v.pvBan = this.bnA_(s.bEq >= 0 ? s.bEq : 0);")
_aw("v.peBan = bq ? this.BN[s.bEq][0] : '';", "v.peBan = bq ? this.bnA_(s.bEq) : '';")
_i = JS_ADD.index("tpItem_(p, sz) {"); _b = "Bn: bi >= 0 ? this.BN[bi][0] : ''"; _k = JS_ADD.index(_b, _i); assert _k - _i < 1200  # the rating: the podium and the rows
JS_ADD = JS_ADD[:_k] + "Bn: bi >= 0 ? (sz > 50 ? this.bnA_(bi) : this.bnM_(bi)) : ''" + JS_ADD[_k + len(_b):]
_aw("v['pcBan' + k] = this.BN[bn >= 0 ? bn : 0][0];", "v['pcBan' + k] = this.bnA_(bn >= 0 ? bn : 0);")
# the page of a match: every player's plate
_i = RENDER_FN.index("const face = (x, sz, side, room) =>"); _k = RENDER_FN.index(_b, _i); assert _k - _i < 1500
RENDER_FN = RENDER_FN[:_k] + "Bn: bi >= 0 ? this.bnA_(bi) : ''" + RENDER_FN[_k + len(_b):]
# admin: the player's animated banner
_a = f'<button type="button" onClick="{H("apAvX")}" style="display: {H("apAvXD")}; {BTN2}">УБРАТЬ АВАТАРКУ</button>'
assert AP2.count(_a) == 1  # AUD_PATCH3 puts AP2 on the page
AP2 = AP2.replace(_a, _a + f'<div style="display: {H("apAbD")}; flex-direction: column; gap: 8px"><img src="{H("apAbI")}" alt="Анимированный баннер игрока" style="display: block; width: 100%; aspect-ratio: 4 / 1; object-fit: cover; border-radius: 14px; background: #0B0B0C"><button type="button" onClick="{H("apAbX")}" style="{BTN2}">СНЯТЬ АНИМИРОВАННЫЙ БАННЕР</button></div>', 1)
_aw("apAvX = () => this.apEdit_('avatar', '');", "apAvX = () => this.apEdit_('avatar', '');\napAbX = () => this.apEdit_('banner', '');")
_aw("no_avatar: 'Своей аватарки у игрока нет',", "no_avatar: 'Своей аватарки у игрока нет', no_banner: 'Анимированного баннера у игрока уже нет',")

JS_ADD = JS_ADD + r"""
/* ---------- animated banners ---------- */
ABX = (() => { const w = (o, f) => new Proxy(o, { get: (t, k) => typeof k === 'string' && k.length > 3 && +k >= 1000 ? f(+k) : t[k] }); this.BN = w(this.BN, i => ['/api/bn/' + (i - 1000) + 's', 'Свой баннер', 'leg', 0]); this.BFOC = w(this.BFOC, () => 50); return true; })();
bnIs_(i) { return typeof i === 'number' && i >= 0 && (i < this.BN.length || i >= 1000); }
/* a banner for a big place: moving, unless the phone asks for less motion or is a weak one and the banner is not mine */
bnA_(i) { if (i < 1000) return this.BN[i][0]; if (this.abCalm_ === undefined) { let c = 0; try { c = matchMedia('(prefers-reduced-motion: reduce)').matches ? 2 : /Telegram-Android.*; LOW\)/.test(navigator.userAgent) ? 1 : 0; } catch (e) { c = 0; } this.abCalm_ = c; } const calm = this.abCalm_ === 2 || (this.abCalm_ === 1 && i !== this.state.bEq); return '/api/bn/' + (i - 1000) + (calm ? 's' : ''); }
/* the same for a row of a list: the light copy */
bnM_(i) { const u = this.bnA_(i); return i >= 1000 && !/s$/.test(u) ? u + 'm' : u; }
abPrem_() { return (this.state.myPr || 0) > Date.now(); }
ABE = { still: 'Это картинка, а нужно видео или гифка', broken: 'Файл не открылся, попробуй другой', video: 'Телефон не прочитал это видео. Попробуй другое или гифку', heavy: 'Файл слишком тяжёлый, выбери поменьше', short: 'Видео слишком короткое', small: 'Картинка слишком маленькая', encode: 'Не получилось обработать файл, попробуй другой', network: 'Нет связи с сервером, попробуй ещё раз', no_prem: 'Анимированный баннер работает с Premium', ab_off: 'Администрация сняла твой баннер, новый можно загрузить позже', ab_day: 'На сегодня хватит: 6 баннеров в день. Попробуй завтра', bad_banner: 'Баннер не подошёл, попробуй другой файл' };
abFile = (e) => { const f = e.target.files && e.target.files[0]; try { e.target.value = ''; } catch (x) {} if (!f) return; this.click(); const lib = this.abLib_ ? this.abLib_() : null; if (!lib) { this.showToast('Загрузка работает в приложении'); return; } this.abShut_(); const t = this.abT_; this.swipe();
  this.setState({ abO: true, abSt: 'load', abIn: null, abZ: 1, abS: 0 }); this.later_(() => lib.then(A => A.open(document.getElementById('abStage'), f, { wasm: window.CLUTCH_WASM, onZoom: z => this.setState({ abZ: z }), gone: () => t !== this.abT_ })).then(a => { if (t !== this.abT_) { a.close(); return; } this.abA_ = a; this.setState({ abSt: 'ready', abIn: a.info }); }).catch(x => { if (t !== this.abT_ || (x && x.code === 'busy')) return; this.abShut_(); this.setState({ abO: false, abSt: '' }); this.showToast(this.ABE[x && x.code] || this.ABE.broken); }), 420); };
abShut_() { this.abT_ = (this.abT_ || 0) + 1; const a = this.abA_; this.abA_ = null; if (a) a.close(); }
abClose = () => { this.click(); this.swipe(); this.setState({ abO: false }); const t = this.abT_; this.later_(() => { if (t === this.abT_) { this.abShut_(); this.setState({ abSt: '', abIn: null }); } }, 420); if (this.abA_ && this.state.abSt !== 'ready') this.abShut_(); };
/* the bar moves past the renderer: a whole new picture of the app per percent would steal frames from the video */
abStep_(p) { const b = document.getElementById('abBar'), c = document.getElementById('abPct'); if (b) b.style.transform = 'scaleX(' + (p / 100).toFixed(3) + ')'; if (c) c.textContent = p ? Math.round(p) + '%' : ''; }
abGo = () => { const s = this.state, a = this.abA_; if (s.abSt !== 'ready' || !a) return; this.click(); const t = this.abT_; this.abStep_(0); this.setState({ abSt: 'make' });
  a.make(p => this.abStep_(p)).then(r => { if (t !== this.abT_) throw { code: 'busy' }; this.setState({ abSt: 'send' }); return this.abSend_(r.bytes); }).then(r => { if (!r || !r.ok) throw { code: (r && r.error) || 'network' }; this.setState({ abI: r.id, bEq: 1000 + r.id }); if (t !== this.abT_) return; this.abShut_(); this.beep(660, 990, 0.15, 0.05, 'triangle'); this.swipe(); this.setState({ abO: false, abSt: '', abIn: null }); this.showToast('Баннер стоит, его видят все'); })
    .catch(x => { if (t !== this.abT_ || (x && x.code === 'busy')) return; this.setState({ abSt: 'ready' }); this.showToast(this.ABE[x && x.code] || this.ABE.encode); }); };
abZIn = (e) => { const z = Number(e.target.value) || 1; this.setState({ abZ: z }); if (this.abA_) this.abA_.setZoom(z); };
abSIn = (e) => { const x = Number(e.target.value) || 0; this.setState({ abS: x }); if (this.abA_) this.abA_.setStart(x); };
abWear = () => { const s = this.state; if (!s.abI || !this.abPrem_()) return; this.click(); this.setState({ bEq: 1000 + s.abI }); this.showToast('Баннер надет'); };
abShop = () => { if (!this.abPrem_()) { this.prOpen(); return; } this.click(); this.swipe(); this.setState({ bs: false, pe: true }); };
"""
RENDER_FN = RENDER_FN + r"""
abVals(s) { const v = {}, prem = this.abPrem_(), has = s.abI > 0, worn = has && s.bEq === 1000 + s.abI, off = (s.abOff || 0) > Date.now(), I = s.abIn, rd = s.abSt === 'ready', wk = s.abSt === 'make' || s.abSt === 'send', p2 = (x) => String(x).padStart(2, '0'), cl = (x) => Math.floor(x / 60) + ':' + p2(Math.floor(x % 60));
  ['abFile', 'abGo', 'abClose', 'abWear', 'abShop', 'abZIn', 'abSIn', 'apAbX'].forEach(k => { v[k] = this[k]; });
  /* the plate in the editor: the picture of it is loaded only while the editor is open */
  const D = new Date(s.abOff || 0); v.abTI = has && s.pe ? '/api/bn/' + s.abI + (worn ? 's' : '') : ''; v.abTID = has ? 'block' : 'none'; v.abTB = worn && prem ? '#FF5500' : 'rgb(255 200 60 / 0.35)'; v.abTS = off && prem ? 'Администрация сняла баннер. Новый можно загрузить ' + p2(D.getDate()) + '.' + p2(D.getMonth() + 1) + ' в ' + p2(D.getHours()) + ':' + p2(D.getMinutes()) : !prem ? (has ? 'Твой баннер сохранён, вернётся вместе с Premium' : 'Своё видео или гифка на фон профиля') : worn ? 'Стоит в профиле. Можно заменить:' : has ? 'Готов, осталось надеть. Или замени:' : 'Своё видео или гифка, до 6 секунд';
  v.abTPD = prem ? 'none' : 'block'; v.abTWD = prem && has && !worn ? 'block' : 'none'; v.abTND = prem && !has && !off ? 'flex' : 'none'; v.abTRD = prem && has ? 'flex' : 'none';
  v.abShS = prem ? (worn ? 'Стоит в профиле' : has ? 'Готов, осталось надеть' : 'Загрузи своё видео или гифку') : 'Своё видео или гифка, с Premium';
  /* the page */
  v.abX = s.abO ? '0%' : '105%'; v.abPe = s.abO ? 'auto' : 'none'; v.abSub = 'Своё видео или гифка, до 6 секунд'; v.abRdO = I ? 1 : 0; v.abLdD = s.abSt === 'load' ? 'flex' : 'none'; v.abZ = s.abZ; v.abZT = '×' + s.abZ.toFixed(1).replace('.', ',');
  const long = I && !I.gif && I.dur > I.max + 0.2; v.abSD = long ? 'flex' : 'none'; v.abSM = long ? (I.dur - I.max).toFixed(1) : 1; v.abS = s.abS; v.abST = I ? cl(s.abS) + ' – ' + cl(Math.min(I.dur, s.abS + I.max)) + ' из ' + cl(I.dur) : ''; const lg = I && I.gif && I.dur > I.max + 0.2; v.abGD = lg ? 'block' : 'none'; v.abGT = lg ? 'Гифка длиннее 6 секунд, возьмём её начало' : '';
  v.abGoD = wk ? 'none' : 'flex'; v.abGoO = rd ? 1 : 0.4; v.abWkD = wk ? 'flex' : 'none'; v.abWkT = s.abSt === 'send' ? 'Отправляем…' : 'Готовим баннер';
  const A = s.apP && s.apP.player; v.apAbD = A && A.ab ? 'flex' : 'none'; v.apAbI = A && A.ab ? '/api/bn/' + A.ab : '';
  return v; }
"""
RENDER_ADD = RENDER_ADD + " ...this.abVals(s),"

def ABN_PATCH(s):
    # my own card on the profile
    a = 'banUrl: s.bEq >= 0 ? this.BN[s.bEq][0] : this.BN[0][0],'; assert s.count(a) == 1; s = s.replace(a, 'banUrl: this.bnA_(s.bEq >= 0 ? s.bEq : 0),', 1)
    # the shop's page of banners: a strip over the tiles
    assert s.count('>ВСЕ БАННЕРЫ</span>') == 1; a = s.rindex('<div', 0, s.index('>ВСЕ БАННЕРЫ</span>'))
    strip = f'''<button type="button" onClick="{{{{abShop}}}}" style="display: flex; align-items: center; gap: 12px; width: 100%; padding: 13px 14px; border-radius: 18px; border: 1px solid rgb(255 200 60 / 0.35); background: linear-gradient(120deg, rgb(58 41 8), rgb(23 20 14) 60%, #141416); box-sizing: border-box; text-align: left; font-family: inherit"><span style="width: 40px; height: 40px; border-radius: 12px; background: rgb(255 200 60 / 0.10); border: 1px solid rgb(255 200 60 / 0.30); display: flex; align-items: center; justify-content: center; flex-shrink: 0">{ico(AB_FILM, 21, _G1, 2)}</span><span style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 2px"><span style="{MF}; font-size: 15px; font-weight: 700; color: #FFFFFF">Анимированный баннер</span><span style="font-size: 12.5px; color: rgba(255,255,255,0.65)">{{{{abShS}}}}</span></span>{A_CHEV}</button>'''
    return s[:a] + strip + s[a:]
