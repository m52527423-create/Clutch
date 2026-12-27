# Anti-cheat in the app (27.12): the call for a check over everything (z 121), «Пройти проверку» on the ban screen, the strip of a moved check
# on the profile, the admin's tab «АНТИЧИТ» and the block on the player's admin page. Server: src/anticheat.ts. Exec'd last; ANTI_PATCH after AUD_PATCH2.
# State: ck = null | { id, st, why, match, end, link, later, ask, ban } from /api/me (app.js meState), ckNow = the clock's last tick, ckC = choosing how long to move.

def _ckrow(label, val, col="#FFFFFF"):
    return f'<div style="display: flex; flex-direction: column; gap: 3px"><span style="{MF}; font-size: 11px; font-weight: 700; letter-spacing: 2px; color: rgba(255,255,255,0.45)">{label}</span><span style="font-size: 15px; line-height: 1.4; color: {col}">{val}</span></div>'

CK_RING = '<svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true" style="position: absolute; left: -8px; top: -8px; display: {{ckRgD}}"><circle cx="48" cy="48" r="45" fill="none" stroke="rgba(255,122,51,0.18)" stroke-width="3"></circle><path d="M48 3a45 45 0 0 1 45 45" fill="none" stroke="#FF7A33" stroke-width="3" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" from="0 48 48" to="360 48 48" dur="1.1s" repeatCount="indefinite"></animateTransform></path></svg>'

CHKSCR = f'''<div role="dialog" aria-label="Проверка античита" style="position: absolute; inset: 0; z-index: 121; display: {H("ckD")}; overflow-y: auto; overflow-x: hidden; background: radial-gradient(70% 220px at 50% 100%, rgba(255,85,0,0.22), rgba(11,11,12,0) 70%), #0B0B0C">
<div style="min-height: 100%; box-sizing: border-box; max-width: 480px; margin: 0 auto; display: flex; flex-direction: column; align-items: center; gap: 14px; padding: 30px 22px 24px; text-align: center">
<span style="position: relative; width: 80px; height: 80px; border-radius: 26px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 8px; background: {H("ckIb")}; border: 1px solid {H("ckIbd")}; box-shadow: 0 0 40px rgba(255,85,0,0.30)">{CK_RING}{ico('<path d="M12 2.8l7.4 2.7v5.6c0 4.7-3.1 8.4-7.4 10.1-4.3-1.7-7.4-5.4-7.4-10.1V5.5z"></path><path d="M8.7 12l2.3 2.3 4.4-4.6"></path>', 42, "#FF7A33", 1.9)}</span>
<span style="{MR}; font-size: 25px; line-height: 1.15; color: #FFFFFF">{H("ckT")}</span>
<span style="display: {H("ckSD")}; font-size: 14px; line-height: 1.5; color: rgba(255,255,255,0.65)">{H("ckS")}</span>
<div style="display: {H("ckTmD")}; flex-direction: column; align-items: center; gap: 2px"><span style="{MS}; font-size: 64px; line-height: 1; letter-spacing: 1px; color: {H("ckTc")}">{H("ckClock")}</span><span style="{MF}; font-size: 11px; font-weight: 700; letter-spacing: 2px; color: rgba(255,255,255,0.45)">ОСТАЛОСЬ НА ОТВЕТ</span></div>
<div style="display: {H("ckInD")}; width: 100%; box-sizing: border-box; border-radius: 20px; {MGL}; padding: 15px 16px; flex-direction: column; gap: 11px; text-align: left">{_ckrow("ПРИЧИНА", H("ckWhy"))}{_ckrow("ЧТО БУДЕТ", "Звонок в Telegram с показом экрана, минут десять")}{_ckrow("ДО КОНЦА ПРОВЕРКИ", "Матчи закрыты. Файлы и приложения не удаляй", "#FF9A5C")}</div>
<div style="display: {H("ckShD")}; width: 100%; box-sizing: border-box; border-radius: 20px; {MGL}; padding: 14px 16px; flex-direction: column; gap: 10px; text-align: left"><span style="{MF}; font-size: 11px; font-weight: 700; letter-spacing: 2px; color: rgba(255,255,255,0.45)">ЧТО СДЕЛАТЬ В ЗВОНКЕ</span><sc-for list="{H("ckL")}" as="k"><div style="display: flex; gap: 11px; align-items: flex-start"><span style="width: 24px; height: 24px; border-radius: 8px; box-sizing: border-box; border: 1.5px solid rgba(255,122,51,0.7); color: #FF7A33; {MF}; font-size: 13px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex-shrink: 0">{H("k.n")}</span><span style="font-size: 14px; line-height: 1.4; color: #FFFFFF; padding-top: 2px">{H("k.t")}</span></div></sc-for></div>
<span style="font-size: 12.5px; line-height: 1.5; color: rgba(255,255,255,0.5)">Античит никогда не просит пароль, код из СМС и удалённый доступ.</span>
<span style="flex: 1 1 0; min-height: 0"></span>
<span style="display: {H("ckNtD")}; font-size: 13.5px; line-height: 1.45; color: #FF9A5C">{H("ckNt")}</span>
<div style="display: {H("ckChD")}; width: 100%; flex-direction: column; gap: 8px"><span style="font-size: 13px; line-height: 1.45; color: rgba(255,255,255,0.6)">На сколько перенести? Попросить можно один раз, решает античит. Пока ждёшь ответа, время идёт.</span><div style="display: flex; gap: 8px"><button type="button" onClick="{H("ckP30")}" style="{BTN2}; flex: 1 1 0">30 МИНУТ</button><button type="button" onClick="{H("ckP60")}" style="{BTN2}; flex: 1 1 0">1 ЧАС</button><button type="button" onClick="{H("ckP120")}" style="{BTN2}; flex: 1 1 0">2 ЧАСА</button></div></div>
<button type="button" onClick="{H("ckGo")}" style="display: {H("ckB1D")}; {BTN}; flex-shrink: 0">{H("ckB1")}</button>
<button type="button" onClick="{H("ckLate")}" style="display: {H("ckLtD")}; {BTN2}; width: 100%; flex-shrink: 0">{H("ckLtL")}</button></div></div>'''
TOPLAYER = CHKSCR + "\n" + TOPLAYER

# the ban «до проверки»: the way out right on the ban screen
_a = 'Не согласен с решением — напиши в поддержку, администрация рассмотрит обращение.'; assert TOPLAYER.count(_a) == 1
TOPLAYER = TOPLAYER.replace(_a, H("banTx"))
_a = f'<button type="button" onClick="{H("banHelp")}"'; assert TOPLAYER.count(_a) == 1
TOPLAYER = TOPLAYER.replace(_a, f'<button type="button" onClick="{H("ckGo")}" style="display: {H("banCkD")}; {BTN}">ПРОЙТИ ПРОВЕРКУ</button>\n<button type="button" onClick="{H("banHelp")}" style="display: {H("banCkD")}; {BTN2}; width: 100%">НАПИСАТЬ В ПОДДЕРЖКУ</button>\n' + _a)
_a = f'<button type="button" onClick="{H("banHelp")}" style="{BTN}">'; assert TOPLAYER.count(_a) == 1
TOPLAYER = TOPLAYER.replace(_a, _a.replace('style="', f'style="display: {H("banHpD")}; ', 1))
_a = f'<div style="width: 100%; border-radius: 20px; {MGL}; padding: 16px; display: flex; flex-direction: column; gap: 10px; text-align: left">'; assert TOPLAYER.count(_a) == 1
TOPLAYER = TOPLAYER.replace(_a, _a.replace('width: 100%;', 'width: 100%; box-sizing: border-box;', 1))

# a moved check: a strip under the profile card
CK_STRIP = f'''<div style="display: {H("ckStD")}; align-items: center; gap: 12px; padding: 12px 12px 12px 14px; border-radius: 18px; background: rgba(255,85,0,0.10); border: 1px solid rgba(255,122,51,0.45)">{ico(I_SHIELD, 24, "#FF7A33", 2)}<span style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 2px"><span style="{MF}; font-size: 14.5px; font-weight: 700; color: #FFFFFF">Проверка в {H("ckAt")}</span><span style="font-size: 12.5px; line-height: 1.35; color: rgba(255,255,255,0.55)">До неё матчи закрыты</span></span><button type="button" onClick="{H("ckGo")}" style="{BTN2}; height: 40px; padding: 0 14px; font-size: 12px; flex-shrink: 0">Я ГОТОВ</button></div>'''

# ---------- the admin panel ----------
CK_ROW = f'''<button type="button" onClick="{H("k.go")}" style="display: flex; align-items: center; gap: 12px; width: 100%; padding: 12px 14px; border-radius: 16px; {MGL}; text-align: left; font-family: inherit"><span style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 3px"><span style="display: flex; align-items: center; gap: 8px; min-width: 0"><span style="{MF}; font-size: 15px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("k.t")}</span><span style="padding: 3px 8px; border-radius: 8px; background: {H("k.b")}; color: {H("k.c")}; {MF}; font-size: 10.5px; font-weight: 700; white-space: nowrap; flex-shrink: 0">{H("k.st")}</span></span><span style="font-size: 12.5px; line-height: 1.4; color: rgba(255,255,255,0.55)">{H("k.s")}</span></span>{A_CHEV}</button>'''
_empty = lambda hole, t: f'<span style="display: {H(hole)}; padding: 14px 0; text-align: center; font-size: 13px; color: rgba(255,255,255,0.45)">{t}</span>'
_a = '<div style="display: {{adV_bn}};'; assert OVERLAYS.count(_a) == 1
OVERLAYS = OVERLAYS.replace(_a, f'''<div style="display: {H("adV_ck")}; flex-direction: column; gap: 8px"><span style="font-size: 12.5px; line-height: 1.45; color: rgba(255,255,255,0.5)">Вызвать можно со страницы игрока, из жалобы в теме «Проверки» или командой /check ник в стафф-группе.</span>
{sect("ИДУТ СЕЙЧАС")}<sc-for list="{H("ckAct")}" as="k">{CK_ROW}</sc-for>{_empty("ckActE", "Никого не вызвали")}
{sect("ЖАЛОБЫ НА ЧИТЫ ЗА 7 ДНЕЙ")}<sc-for list="{H("ckRep")}" as="k">{CK_ROW}</sc-for>{_empty("ckRepE", "Новых жалоб нет")}
{sect("ПРОШЛЫЕ ПРОВЕРКИ")}<sc-for list="{H("ckPast")}" as="k">{CK_ROW}</sc-for>{_empty("ckPastE", "Пока не было")}</div>
''' + _a)
_a = atab("bn", "НАКАЗАНИЯ"); assert OVERLAYS.count(_a) == 1
OVERLAYS = OVERLAYS.replace(_a, _a + atab("ck", "АНТИЧИТ"))
AP_CK = f'''<div style="display: {H("apCkD")}; flex-direction: column; gap: 10px; border-radius: 20px; {MGL}; padding: 14px"><span style="{MF}; font-size: 12px; font-weight: 700; letter-spacing: 2.5px; color: rgba(255,255,255,0.45)">ПРОВЕРКА АНТИЧИТА</span>
<span style="font-size: 13px; line-height: 1.5; color: rgba(255,255,255,0.7)">{H("apCkS")}</span>
<div style="display: {H("apCkN")}; flex-direction: column; gap: 10px"><div style="display: flex; flex-wrap: wrap; gap: 8px">{pchip("apCw", "sus", "ПОДОЗРЕНИЕ")}{pchip("apCw", "rep", "ЖАЛОБЫ")}{pchip("apCw", "stat", "СТАТИСТИКА")}{pchip("apCw", "plan", "ПЛАНОВАЯ")}</div>
<input type="text" value="{H("apCkT")}" onChange="{H("apCkTIn")}" placeholder="Заметка для античита (игрок не увидит)" aria-label="Заметка для античита" maxlength="200" style="{INPUT}">
<button type="button" onClick="{H("apCkGo")}" style="{BTN}">{H("apCkL")}</button></div>
<button type="button" onClick="{H("apCkX")}" style="display: {H("apCkXD")}; {BTN2}; width: 100%; border-color: rgba(255,90,90,0.45); color: #FF7A7A">{H("apCkXL")}</button></div>
'''
_a = '<div style="display: {{apPunD}};'; assert OVERLAYS.count(_a) == 1
OVERLAYS = OVERLAYS.replace(_a, AP_CK + _a)

STATE_ADD = STATE_ADD + " ck: null, ckNow: 0, ckC: false, ckB: false, adCk: null, apCw: 'sus', apCkT: '',"
_i = JS_ADD.index("\nLVE = {") + len("\nLVE = {"); JS_ADD = JS_ADD[:_i] + '"check": "Тебя вызвали на проверку: матчи закрыты", ' + JS_ADD[_i:]
_aw("mmBlock_() { const m = this.state.mm;", "mmBlock_() { if (this.ckBlk_()) return true; const m = this.state.mm;")
_aw("s.sb || s.acc || s.ban || s.opening || s.spinning) return false;", "s.sb || s.acc || s.ban || this.ckOn_(s) || s.opening || s.spinning) return false;")
_aw("' отправлена' + (r.id ? ' · обращение #' + r.id : '')", "(r.ac ? ' уже у античита' : ' отправлена' + (r.id ? ' · обращение #' + r.id : ''))")
_aw("if (k === 'bn') this.srv_('admin/bans')", "if (k === 'ck') this.srv_('admin/checks').then(r => { if (r.ok) this.setState({ adCk: r }); });\n  if (k === 'bn') this.srv_('admin/bans')")
_aw("bn: 'punish', tk: 'tickets', mt: 'matches', pr: 'promo'", "bn: 'punish', ck: 'check', tk: 'tickets', mt: 'matches', pr: 'promo'")
_aw("this.setState({ ap: true, apP: null, apOp: '',", "this.setState({ ap: true, apP: null, apCw: 'sus', apCkT: '', apOp: '',")
_aw("sub: (isWarn ? '' : (u.until ? this.when_(u.until) : 'навсегда') + ' · ')", "sub: (isWarn ? '' : (u.until ? this.when_(u.until) : this.ckBan_(u.reason) ? 'до проверки' : 'навсегда') + ' · ')")
_aw("v.banT = ban ? (ban.until ? this.when_(ban.until) : 'Навсегда') : '';", "v.banT = ban ? (ban.until ? this.when_(ban.until) : this.ckBan_(ban.reason) ? 'До проверки' : 'Навсегда') : ''; const bck = !!(ban && s.ck && s.ck.st === 'ref' && s.ck.ban === ban.id); v.banCkD = bck ? 'block' : 'none'; v.banHpD = bck ? 'none' : 'block'; v.banTx = bck ? 'Бан снимется, как только пройдёшь проверку: это звонок в Telegram с показом экрана, минут десять.' : 'Не согласен с решением? Напиши в поддержку, администрация рассмотрит обращение.';")
_aw("const ACT = { promo: 'создал промокод',", "const ACT = { check: 'вызвал на проверку', check_clean: 'проверил, чисто:', check_cheat: 'поймал на проверке', check_void: 'отменил проверку', check_ban: 'забанил вместо проверки', promo: 'создал промокод',")

JS_ADD = JS_ADD + r"""
/* ================= anti-cheat ================= */
ckBan_(t) { return /^Отказ от проверки #\d+/.test(String(t || '')); }
/* The call covers the app until it is over; a moved one is a strip on the profile. */
ckOn_(s) { return !!(s.ck && s.phase === 5 && ['wait', 'seen', 'ready', 'call'].includes(s.ck.st)); }
ckAt_(c) { const d = new Date(c.end || Date.now()), p = (n) => String(n).padStart(2, '0'); return p(d.getHours()) + ':' + p(d.getMinutes()); }
ckBlk_() { const c = this.state.ck; if (!c || !['wait', 'seen', 'later', 'ready', 'call'].includes(c.st)) return false; this.click(); this.showToast(c.st === 'later' ? 'Проверка античита в ' + this.ckAt_(c) + ': до неё матчи закрыты' : 'Тебя вызвали на проверку: матчи закрыты'); return true; }
/* After every /api/me: tells the server the call was seen (the 15 minutes start then), runs the clock, sounds when something new comes. */
ckSync_() { const s = this.state, c = s.ck, on = this.ckOn_(s), key = c ? c.id + c.st : '';
  if (on && key !== this.ckK_ && (c.st === 'wait' || c.st === 'seen' || c.st === 'call') && typeof document !== 'undefined' && !document.hidden) { if (!(c.st === 'seen' && this.ckK_ === c.id + 'wait')) { this.beep(440, 330, 0.22, 0.06, 'triangle'); this.later_(() => this.beep(440, 330, 0.22, 0.06, 'triangle'), 260); } this.ckK_ = key; }
  if (on && c.st === 'wait' && this.ckSn_ !== c.id && !document.hidden) { this.ckSn_ = c.id; this.srv_('check/seen', {}).then(r => { if (!r || !r.ok) this.ckSn_ = 0; if (this.loadMe_) this.loadMe_(); }); }
  /* the push may not reach the phone (a blocked player has no live connection): while something is awaited the app asks by itself */
  clearTimeout(this.ckP_); if (c && this.loadMe_ && c.st !== 'later') this.ckP_ = setTimeout(() => { if (typeof document === 'undefined' || !document.hidden) this.loadMe_(); }, c.st === 'ref' ? 20000 : 5000);
  const run = on && c.st === 'seen'; if (run && !this.ckI_) this.ckI_ = setInterval(() => { const x = this.state.ck; if (!this.ckOn_(this.state) || x.st !== 'seen') { clearInterval(this.ckI_); this.ckI_ = 0; return; } this.setState({ ckNow: Date.now() }); if (x.end && Date.now() > x.end + 1500 && this.ckEx_ !== x.id) { this.ckEx_ = x.id; if (this.loadMe_) this.loadMe_(); } }, 1000); }
ckGo = () => { const s = this.state, c = s.ck; if (!c || s.ckB) return; this.click();
  if (c.st === 'call') { this.srv_('check/join', {}); if (this.openLink_) this.openLink_(c.link); else window.open(c.link, '_blank'); return; }
  if (c.st === 'ready') { const u = 'https://t.me/clutchfaceit_bot'; if (this.openLink_) this.openLink_(u); else window.open(u, '_blank'); return; }
  this.setState({ ckB: true }); this.srv_('check/ready', {}).then(r => { this.setState({ ckB: false, ckC: false }); if (!r || !r.ok) { this.showToast(r && r.error === 'network' ? 'Нет связи с сервером, попробуй ещё раз' : 'Проверка уже в другом состоянии'); if (this.loadMe_) this.loadMe_(); return; } this.beep(523, 1046, 0.3, 0.06, 'triangle'); this.setState({ ck: Object.assign({}, c, { st: 'ready' }) }); if (this.loadMe_) this.loadMe_(); }); };
ckLate = () => { this.click(); this.setState({ ckC: !this.state.ckC }); };
ckAsk_(min) { const s = this.state, c = s.ck; if (!c || s.ckB) return; this.click(); this.setState({ ckB: true }); this.srv_('check/later', { min }).then(r => { this.setState({ ckB: false, ckC: false }); if (!r || !r.ok) { this.showToast({ ck_asked: 'Ты уже попросил, жди ответа', ck_once: 'Перенести можно только один раз', network: 'Нет связи с сервером' }[r && r.error] || 'Перенести уже нельзя'); if (this.loadMe_) this.loadMe_(); return; } this.setState({ ck: Object.assign({}, c, { later: 1, ask: min }) }); if (this.loadMe_) this.loadMe_(); }); }
/* admin: call a player, take the call back */
apCkGo = () => { const s = this.state, P = s.apP; if (!P || s.adBusy) return; if (!this.sure_('ck:' + P.player.id, 'Вызвать ' + P.player.nick + ' на проверку? Нажми ещё раз')) return; this.click(); this.setState({ adBusy: true });
  this.srv_('admin/check', { id: P.player.id, why: s.apCw, note: (s.apCkT || '').trim() }).then(r => { this.setState({ adBusy: false }); if (!r || !r.ok) { this.showToast((r && r.text) || (r && r.error === 'network' ? 'Нет связи с сервером' : 'Не получилось')); return; } this.showToast(r.st === 'hold' ? 'Он в матче: вызов уйдёт сразу после игры' : 'Вызов отправлен, карточка в теме «Проверки»'); this.setState({ apCkT: '' }); this.apLoad_(P.player.id); }); };
apCkX = () => { const s = this.state, P = s.apP, c = P && P.check; if (!c || s.adBusy) return; if (!this.sure_('ckx:' + c.id, c.st === 'ref' ? 'Снять бан без проверки? Нажми ещё раз' : 'Отменить вызов без наказания? Нажми ещё раз')) return; this.click(); this.setState({ adBusy: true });
  this.srv_('admin/check/cancel', { id: c.id }).then(r => { this.setState({ adBusy: false }); if (!r || !r.ok) { this.showToast((r && r.text) || 'Не получилось'); return; } this.showToast(c.st === 'ref' ? 'Бан снят' : 'Вызов отменён'); this.apLoad_(P.player.id); }); };
CKS = { hold: ['ПОСЛЕ МАТЧА', '#5AB4FF'], wait: ['НЕ ВИДЕЛ', '#FFC53D'], seen: ['УВИДЕЛ', '#FFC53D'], later: ['ПЕРЕНОС', '#5AB4FF'], ready: ['ЖДЁТ ЗВОНКА', '#FF9A5C'], call: ['В ЗВОНКЕ', '#2BD46A'], ref: ['ОТКАЗ · БАН', '#FF5A5A'] };
CKV = { clean: ['ЧИСТО', '#2BD46A'], cheat: ['ЧИТЫ', '#FF5A5A'], ban: ['ЗАБАНЕН', '#FF5A5A'], void: ['ОТМЕНЕНА', '#A8A8AE'] };
CKW = { rep: 'Жалобы на читы', stat: 'Статистика', sus: 'Подозрение', plan: 'Плановая' };
"""

RENDER_FN = RENDER_FN + r"""
antiVals(s) {
  const v = {}, c = s.ck, on = this.ckOn_(s), st = on ? c.st : '', call = st === 'wait' || st === 'seen', left = c && c.end ? Math.max(0, Math.ceil((c.end - Date.now()) / 1000)) : 900, pc = s.device === 'pc';
  v.ckD = on ? 'block' : 'none'; v.ckGo = this.ckGo; v.ckLate = this.ckLate; v.ckP30 = () => this.ckAsk_(30); v.ckP60 = () => this.ckAsk_(60); v.ckP120 = () => this.ckAsk_(120);
  v.ckT = st === 'ready' ? 'Ждём античит' : st === 'call' ? 'Античит ждёт в звонке' : 'Вызов на проверку'; v.ckSD = st === 'ready' || st === 'call' ? 'block' : 'none';
  v.ckS = st === 'call' ? 'Подключайся и сразу включи показ экрана. Выйти до конца проверки нельзя: это отказ.' : 'Сейчас придёт ссылка на звонок, обычно это пара минут. Приложение можно свернуть: бот пришлёт кнопку.';
  v.ckRgD = st === 'ready' ? 'block' : 'none'; v.ckIb = st === 'call' ? 'rgba(255,85,0,0.24)' : 'rgba(255,85,0,0.14)'; v.ckIbd = st === 'ready' ? 'rgba(255,122,51,0)' : 'rgba(255,122,51,0.5)';
  v.ckTmD = call ? 'flex' : 'none'; v.ckClock = (left >= 600 ? '' : '0') + Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0'); v.ckTc = left <= 300 ? '#FF5A5A' : '#FF7A33';
  v.ckInD = call ? 'flex' : 'none'; v.ckWhy = c ? c.why + (c.match ? ', матч #' + c.match : '') : ''; v.ckShD = st === 'ready' || st === 'call' ? 'flex' : 'none';
  v.ckL = on && !call ? ['Включи показ экрана: кнопка камеры → «Экран телефона»'.replace('Экран телефона', pc ? 'Экран' : 'Экран телефона')].concat(pc ? ['Диспетчер задач: что запущено и автозагрузка', 'Проводник: «Загрузки», корзина и папка игры'] : ['Настройки: «О телефоне» и список всех приложений', 'Файлы: «Загрузки» и папка игры'], ['WalkerX: версия и твой профиль', 'Telegram: подписки и поиск по слову «чит». Переписки не открываем']).map((t, i) => ({ n: String(i + 1), t })) : [];
  v.ckB1D = on ? 'block' : 'none'; v.ckB1 = s.ckB ? 'ОТПРАВЛЯЕМ…' : st === 'call' ? 'ПОДКЛЮЧИТЬСЯ' : st === 'ready' ? 'НАПИСАТЬ АНТИЧИТУ В БОТЕ' : 'Я ГОТОВ';
  v.ckLtD = call && c.later === 0 ? 'block' : 'none'; v.ckLtL = s.ckC ? 'НАЗАД' : 'НЕ МОГУ СЕЙЧАС'; v.ckChD = call && s.ckC && c.later === 0 ? 'flex' : 'none';
  const nt = call && c.later === 1 ? 'Попросили перенести на ' + (c.ask === 30 ? '30 минут' : c.ask === 60 ? '1 час' : '2 часа') + '. Ждём ответ античита, время пока идёт.' : call && c.later === 3 ? 'Перенести не разрешили. Ответь, пока не вышло время.' : ''; v.ckNt = nt; v.ckNtD = nt ? 'block' : 'none';
  v.ckStD = c && c.st === 'later' ? 'flex' : 'none'; v.ckAt = c && c.st === 'later' ? this.ckAt_(c) : '';
  /* admin: the tab */
  const A = s.adCk, tint = (x) => x === '#2BD46A' ? 'rgba(43,212,106,0.14)' : x === '#FF5A5A' ? 'rgba(255,59,69,0.14)' : x === '#5AB4FF' ? 'rgba(90,180,255,0.14)' : x === '#A8A8AE' ? 'rgba(255,255,255,0.08)' : 'rgba(255,197,61,0.14)';
  const row = (x, S, sub) => ({ t: x.nick, st: S[0], c: S[1], b: tint(S[1]), s: sub, go: () => this.apOpen_(x.tg) }), why = (x) => (this.CKW[x.why] || 'Проверка') + (x.match ? ' · матч #' + x.match : '');
  v.ckAct = A ? A.act.map(x => row(x, this.CKS[x.st] || this.CKS.wait, '#' + x.id + ' · ' + why(x) + ' · вызвал ' + x.byNick + ' ' + this.ago_(x.at))) : []; v.ckActE = v.ckAct.length ? 'none' : 'block';
  v.ckRep = A ? A.reps.map(x => row(x, x.people >= 3 ? [x.people + ' ЧЕЛ', '#FF5A5A'] : x.people ? [x.people + ' ЧЕЛ', '#FFC53D'] : ['СТАТИСТИКА', '#5AB4FF'], (x.total ? 'Жалоб: ' + x.total + ' · ' : '') + (x.stat ? x.stat + ' · ' : '') + this.ago_(x.at))) : []; v.ckRepE = v.ckRep.length ? 'none' : 'block';
  v.ckPast = A ? A.past.map(x => row(x, this.CKV[x.verdict] || this.CKV.void, '#' + x.id + ' · ' + why(x) + ' · ' + (x.doneBy || x.byNick) + ' ' + this.ago_(x.done))) : []; v.ckPastE = v.ckPast.length ? 'none' : 'block';
  { const n = A ? A.act.length : 0; v.adTN_ck = String(n); v.adTND_ck = n ? 'flex' : 'none'; }
  /* admin: the player's page */
  const P = s.apP, p = P && P.player, k = P && P.check, mine = p && s.meR && 'u' + p.id === s.meR.key; v.apCkD = p && this.has_('check') && !P.isOwner && !mine && (!p.banned || k) ? 'flex' : 'none';
  const past = (P && P.checks) || [], rp = (P && P.reps) || { people: 0, total: 0 }, head = (rp.total ? 'Жалоб на читы за 7 дней: ' + rp.total + ', от ' + rp.people + ' ' + this.plural_(rp.people, 'игрока', 'игроков', 'игроков') + '. ' : 'Жалоб на читы нет. ') + (past.length ? 'Проверки: ' + past.map(x => '#' + x.id + ' ' + (this.CKV[x.verdict] || this.CKV.void)[0].toLowerCase()).join(', ') + '.' : 'Раньше не проверяли.');
  v.apCkS = !k ? head : 'Проверка #' + k.id + ': ' + ({ hold: 'он в матче, вызов уйдёт сразу после игры', wait: 'вызов отправлен, ещё не видел', seen: 'увидел, ждём ответ', later: 'перенесена', ready: 'готов, ждёт ссылку на звонок', call: 'идёт звонок, проверяет ' + (k.takerNick || '—'), ref: 'отказ, бан до проверки' }[k.st] || '') + '. Вызвал ' + k.byNick + ', ' + this.ago_(k.at) + '. Дальше всё в теме «Проверки».';
  v.apCkN = k ? 'none' : 'flex'; v.apCkXD = k ? 'block' : 'none'; v.apCkXL = p && s.cf2 === 'ckx:' + (k && k.id) ? 'ТОЧНО?' : k && k.st === 'ref' ? 'СНЯТЬ БАН БЕЗ ПРОВЕРКИ' : 'ОТМЕНИТЬ ВЫЗОВ'; v.apCkL = s.adBusy ? 'ОТПРАВЛЯЕМ…' : p && s.cf2 === 'ck:' + p.id ? 'ТОЧНО ВЫЗВАТЬ?' : 'ВЫЗВАТЬ НА ПРОВЕРКУ';
  ['sus', 'rep', 'stat', 'plan'].forEach(w => { const a = s.apCw === w; v['apCwTo_' + w] = () => { this.click(); this.setState({ apCw: w }); }; v['apCwD_' + w] = 'block'; v['apCwB_' + w] = a ? 'rgba(255,85,0,0.16)' : 'rgba(255,255,255,0.04)'; v['apCwBd_' + w] = a ? 'rgba(255,122,51,0.7)' : 'rgba(255,255,255,0.10)'; v['apCwC_' + w] = a ? '#FF9A5C' : 'rgba(255,255,255,0.7)'; });
  v.apCkT = s.apCkT; v.apCkTIn = (e) => this.setState({ apCkT: String(e.target.value || '').slice(0, 200) }); v.apCkGo = this.apCkGo; v.apCkX = this.apCkX;
  return v;
}
"""
RENDER_ADD = RENDER_ADD + " ...this.antiVals(s),"
_d = "srv_(path, body) {\n"; assert JS_ADD.count(_d) == 1
JS_ADD = JS_ADD.replace(_d, _d + r"""  if (path === 'admin/checks') { const n = Date.now(); return new Promise(r => setTimeout(() => r({ ok: true, act: [{ id: 12, tg: 2002, nick: 'Toxa', st: 'ready', why: 'rep', match: 348, byNick: 'Myth', at: n - 9 * 6e4 }], reps: [{ tg: 2001, nick: 'Volt', people: 3, total: 4, stat: '', at: n - 36e5 }], past: [{ id: 11, tg: 2001, nick: 'Volt', st: 'done', verdict: 'clean', why: 'stat', match: 0, byNick: 'Myth', doneBy: 'Myth', at: n - 864e5, done: n - 864e5 }] }), 200)); }
""", 1)
ALL_PERMS_CK = STATE_ADD.count('"punish", "roles"'); assert ALL_PERMS_CK == 1
STATE_ADD = STATE_ADD.replace('"punish", "roles"', '"punish", "check", "roles"')

def ANTI_PATCH(s):
    i = s.index('<div style="display: {{rejD}};'); s = s[:i] + CK_STRIP + '\n' + s[i:]
    a = 'pointer-events: none; z-index: 70">{{toastText}}</div>'; assert s.count(a) == 1; s = s.replace(a, a.replace('z-index: 70', 'z-index: 130'))  # messages stand over the ban and check screens too
    a = 'if (this.topX_() || s.acc || s.ban || s.sb'; assert s.count(a) == 1; s = s.replace(a, 'if (this.topX_() || s.acc || s.ban || this.ckOn_(s) || s.sb')
    return s
