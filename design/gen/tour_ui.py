# Tournaments on a phone (31.12): the card on «Играть» (the one that concerns me; no photo of a map behind, the owner 31.12), the row in «Ещё» (31.12: a sign of the bracket on a gold tile; the owner turned down the 3D cup there). The pages themselves are web/src/tour
# (one for the mini app, the site and the open link), app.js opens them over the app: window.__clutchTour. TOUR_PATCH stands before BG_PATCH.
TR_CARD = f'''<button type="button" onClick="{H("trGo")}" style="display: {H("trD")}; position: relative; overflow: hidden; align-items: center; gap: 12px; width: 100%; min-height: 68px; box-sizing: border-box; padding: 10px 14px 10px 10px; border-radius: 18px; border: 1px solid {H("trBd")}; background: rgba(255,255,255,0.06); color: #FFFFFF; text-align: left; font-family: inherit; flex-shrink: 0">
<span aria-hidden="true" style="flex-shrink: 0; display: flex; align-items: center; justify-content: center; width: 48px; height: 48px; border-radius: 13px; background: {H("trTb")}; color: {H("trTc")}; {MF}; font-size: 17px; font-weight: 400">{H("trSz")}</span>
<span style="position: relative; flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"><span style="{MF}; font-size: 16px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("trT")}</span><span style="font-size: 13px; line-height: 1.35; color: rgba(255,255,255,0.86)">{H("trS")}</span></span>
<span style="position: relative; flex-shrink: 0; display: flex; align-items: center; height: 40px; padding: 0 14px; border-radius: 12px; background: {H("trBg")}; color: {H("trCl")}; {MF}; font-size: 14px; font-weight: 700; white-space: nowrap">{H("trB")}</span></button>'''
TR_ROW = f'''<button type="button" onClick="{H("trAll")}" style="display: flex; position: relative; overflow: hidden; align-items: center; gap: 14px; width: 100%; padding: 14px 14px 14px 16px; border-radius: 22px; border: 1px solid rgba(255,197,61,0.42); background: linear-gradient(120deg, #221A08, #121212 65%); text-align: left; font-family: inherit; color: inherit">
<span style="width: 50px; height: 50px; border-radius: 15px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; background: linear-gradient(145deg, #FFD45E, #F0A41C)"><svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4.5h4.5a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5H3M3 13.5h4.5a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5H3M9 7.5h4a1.5 1.5 0 0 1 1.5 1.5v6a1.5 1.5 0 0 1-1.5 1.5H9M14.5 12H21" fill="none" stroke="#1A1002" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"></path></svg></span>
<span style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px"><span style="{MF}; font-size: 16px; font-weight: 700; color: #FFFFFF">Турниры</span><span style="font-size: 12.5px; line-height: 1.35; color: {H("trRowC")}">{H("trRow")}</span></span>{CHEV}</button>'''
STATE_ADD = STATE_ADD + " tr: false, tour: null,"
JS_ADD = JS_ADD + r"""
/* ---------- tournaments: the page is web/src/tour, opened by app.js ---------- */
trOpen_(id, n) { this.click(); if (typeof window !== 'undefined' && window.__clutchTour) window.__clutchTour.open(id || 0, n || 0); else this.showToast('Турниры открываются в приложении'); }
trGo = () => { const t = this.state.tour; if (t) this.trOpen_(t.id, t.act === 'ban' || t.act === 'play' ? t.n : 0); };
trAll = () => this.trOpen_(0);
trBack = () => { if (window.__clutchTour) window.__clutchTour.back(); };
trWhen_(at) { const d = new Date(at), n = new Date(), k = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(n.getFullYear(), n.getMonth(), n.getDate())) / 864e5), p = x => String(x).padStart(2, '0'), hm = p(d.getHours()) + ':' + p(d.getMinutes()); return (k === 0 ? 'сегодня' : k === 1 ? 'завтра' : d.getDate() + ' ' + ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'][d.getMonth()]) + ' в ' + hm; }
trVals_(v, s) {
  const t = s.tour, hot = !!t && ['ci', 'ban', 'play'].includes(t.act), w = t && t.todo || {},  pl = (n, a, b, c) => { const m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 12 || h > 14) ? b : c; };
  v.trGo = this.trGo; v.trAll = this.trAll; v.trD = t ? 'flex' : 'none'; v.trT = t ? t.title : ''; v.trSz = t ? t.size + '×' + t.size : '';
  v.trS = !t ? '' : t.act === 'ci' ? 'Отметься до начала, иначе место уйдёт запасу' : t.act === 'ban' ? 'Твой ход: бан карт' : t.act === 'play' ? 'Твой матч идёт' : t.st === 'live' ? (t.my ? 'Турнир идёт, жди свой матч' : 'Турнир идёт, смотри сетку') : t.st === 'check' ? 'Начало ' + this.trWhen_(t.start) : t.my ? { new: 'Заявка на проверке', ok: 'Команда принята, начало ' + this.trWhen_(t.start), res: 'Команда в запасе', no: 'Заявку отклонили' }[t.my] || '' : t.size + '×' + t.size + ', ' + this.trWhen_(t.start) + (t.prize ? '. Приз: ' + t.prize : '');
  v.trB = !t ? '' : t.act === 'ci' ? 'Мы здесь' : t.act === 'ban' ? 'Банить' : t.st === 'reg' && !t.my ? 'Участвовать' : 'Открыть'; v.trBg = hot || (t && t.st === 'reg' && !t.my) ? '#FF5500' : 'rgba(255,255,255,0.16)'; v.trCl = hot || (t && t.st === 'reg' && !t.my) ? ([4, 8, 9].includes(s.thmPrev >= 0 ? s.thmPrev : s.tEq) ? '#0B0B0C' : '#FFFFFF') : '#FFFFFF'; v.trBd = hot ? '#FF5500' : 'rgba(255,255,255,0.14)';
  const todo = [w.go ? 'пора начинать' : '', w.apps ? w.apps + ' ' + pl(w.apps, 'новая заявка', 'новые заявки', 'новых заявок') : '', w.score ? w.score + ' ' + pl(w.score, 'матч ждёт счёт', 'матча ждут счёт', 'матчей ждут счёт') : ''].filter(Boolean).join(', '); v.trRowC = todo ? 'rgba(255,209,92,1)' : 'rgba(255,255,255,0.62)'; v.trTb = v.trBg; v.trTc = v.trCl;
  v.trRow = todo ? todo[0].toUpperCase() + todo.slice(1) : !t ? '2×2 и 5×5, сетки и результаты' : t.more > 0 ? 'Сейчас ' + (t.more + 1) + ' ' + pl(t.more + 1, 'турнир', 'турнира', 'турниров') : t.st === 'reg' ? 'Открыта запись: ' + t.title : t.st === 'live' ? 'Идёт: ' + t.title : 'Скоро: ' + t.title;
}
"""
def TOUR_PATCH(s):
    def one(a, b, n=1):
        nonlocal s
        assert s.count(a) == n, (a[:90], s.count(a)); s = s.replace(a, b)
    one('<button type="button" onClick="{{plResume}}" style="display: {{mcD}};', TR_CARD + '<button type="button" onClick="{{plResume}}" style="display: {{mcD}};')
    one('<button type="button" onClick="{{moPromo}}"', TR_ROW + '\n<button type="button" onClick="{{moPromo}}"')
    one('Правила, поддержка, настройки и друзья', 'Турниры, правила, поддержка и друзья')
    one('topX_() { ', 'topX_() { if (this.state.tr && !this.state.pf && !this.state.sb) return this.trBack; ')
    one('  this.fanVals_(v, s, live);', '  this.fanVals_(v, s, live); this.trVals_(v, s);')
    return s
