# Fixes of 27.12, part two: the admin's tools (matches, account data, clan, purchases, delete, QUAL warns and ELO), broadcast progress,
# answering and closing one's own tickets, registration errors, second taps, shop texts. Exec'd after audit_ui.py; AUD_PATCH3 runs right after AUD_PATCH1.

_ACC = 'letter-spacing: 1px; white-space: nowrap'
def _acc(k, title, inner):
    """A folded block of the player's admin page: only one is open at a time."""
    return (f'<div style="display: {H("apOD_" + k)}; flex-direction: column; gap: 12px; border-radius: 20px; {MGL}; padding: 14px">'
            f'<button type="button" onClick="{H("apOG_" + k)}" aria-expanded="{H("apOA_" + k)}" style="display: flex; align-items: center; gap: 10px; width: 100%; padding: 0; border: 0; background: transparent; text-align: left; font-family: inherit"><span style="flex-grow: 1; {MF}; font-size: 12px; font-weight: 700; letter-spacing: 2.5px; color: rgba(255,255,255,0.45)">{title}</span><span style="line-height: 0; transform: rotate({H("apOR_" + k)}); transition: transform .25s ease">{A_CHEV}</span></button>'
            f'<div style="display: {H("apOV_" + k)}; flex-direction: column; gap: 10px">{inner}</div></div>')

def _inbtn(hole, on, ph, btn, label, aria, mode=''):
    return (f'<div style="display: flex; gap: 8px"><input type="text" value="{H(hole)}" onChange="{H(on)}" placeholder="{ph}" aria-label="{aria}" autocomplete="off" autocapitalize="off" spellcheck="false" style="{INPUT}; flex: 1 1 0; min-width: 0">'
            f'<button type="button" onClick="{H(btn)}" style="{BTN2}; height: auto; min-height: 48px; padding: 0 14px; font-size: 12px; flex-shrink: 0">{label}</button></div>')

_WHY = f'<input type="text" value="{H("apWhy")}" onChange="{H("apWhyIn")}" placeholder="Причина (игрок её увидит)" aria-label="Причина" maxlength="200" style="{INPUT}">'
_RED = f'border-color: rgba(255,90,90,0.45); color: #FF7A7A'
_OR_ROW = f'''<div style="display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 12px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07)"><span style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 2px"><span style="{MF}; font-size: 13.5px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("o.t")}</span><span style="font-size: 11.5px; color: {H("o.sc")}">{H("o.s")}</span></span>
<span style="display: inline-flex; align-items: center; gap: 4px; {MS}; font-size: 17px; color: #FFFFFF; flex-shrink: 0">{H("o.p")}{SH_STAR(15, "rgb(255 197 61)")}</span><button type="button" onClick="{H("o.go")}" style="display: {H("o.gd")}; {BTN2}; height: 36px; padding: 0 11px; font-size: 11px; flex-shrink: 0; color: {H("o.gc")}">{H("o.gl")}</button></div>'''

AP2 = (_acc('ed', 'ДАННЫЕ АККАУНТА', _WHY + _inbtn('apNk', 'apNkIn', 'Новый ник', 'apNkGo', 'СМЕНИТЬ', 'Новый ник') + _inbtn('apGd', 'apGdIn', 'Новый WalkerX ID', 'apGdGo', 'СМЕНИТЬ', 'Новый WalkerX ID')
            + f'<button type="button" onClick="{H("apAvX")}" style="display: {H("apAvXD")}; {BTN2}">УБРАТЬ АВАТАРКУ</button>')
       + _acc('cl', f'КЛАН · {H("apCl")}', _WHY + _inbtn('apCn', 'apCnIn', 'Новое название', 'apCnGo', 'СМЕНИТЬ', 'Новое название клана') + _inbtn('apCt', 'apCtIn', 'Новый тег', 'apCtGo', 'СМЕНИТЬ', 'Новый тег клана')
              + f'<button type="button" onClick="{H("apCaX")}" style="{BTN2}">УБРАТЬ КАРТИНКУ И ОПИСАНИЕ</button><button type="button" onClick="{H("apCLd")}" style="display: {H("apCLdD")}; {BTN2}">СДЕЛАТЬ ИГРОКА ЛИДЕРОМ</button><button type="button" onClick="{H("apCDel")}" style="{BTN2}; {_RED}">{H("apCDelL")}</button>')
       + _acc('or', 'ПОКУПКИ ЗА ЗВЁЗДЫ', f'<div style="display: {H("apOrW")}; flex-direction: column">{_WHY}</div><sc-for list="{H("apOr")}" as="o">{_OR_ROW}</sc-for><span style="display: {H("apOrE")}; font-size: 13px; color: rgba(255,255,255,0.5)">{H("apOrT")}</span>')
       + _acc('del', 'УДАЛЕНИЕ АККАУНТА', '<span style="font-size: 13px; line-height: 1.5; color: rgba(255,255,255,0.6)">Пропадут ELO, монеты, скины, друзья и достижения. Матчи и наказания останутся. Человек сможет зарегистрироваться заново.</span>' + _WHY
              + f'<button type="button" onClick="{H("apDel")}" style="{BTN}; background: linear-gradient(180deg, #FF5A5A, #E0283A); color: #FFFFFF">{H("apDelL")}</button>'))

# a match in the admin's list: the row opens its page, buttons under it for the ones that hang
MT_ADM = f'''<div style="display: flex; flex-direction: column; gap: 10px; padding: 12px 14px; border-radius: 16px; {MGL}"><div role="button" onClick="{H("m.open")}" style="cursor: pointer; display: flex; align-items: center; gap: 12px"><span style="{MS}; font-size: 20px; color: #FFFFFF; min-width: 44px">#{H("m.id")}</span>
<span style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"><span style="{MF}; font-size: 14px; font-weight: 700; color: #FFFFFF">{H("m.map")}</span><span style="font-size: 12px; color: rgba(255,255,255,0.5); white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("m.sub")}</span></span>
<span style="padding: 3px 8px; border-radius: 8px; background: {H("m.stBg")}; color: {H("m.stC")}; {MF}; font-size: 10.5px; font-weight: 700; white-space: nowrap">{H("m.stT")}</span></div>
<div style="display: {H("m.aD")}; gap: 6px"><button type="button" onClick="{H("m.url")}" style="display: {H("m.uD")}; {BTN2}; flex: 1 1 0; min-width: 0; height: 36px; padding: 0 6px; font-size: 11px; {_ACC}">ВЕТКА</button><button type="button" onClick="{H("m.free")}" style="display: {H("m.fD")}; {BTN2}; flex: 1 1 0; min-width: 0; height: 36px; padding: 0 6px; font-size: 11px; {_ACC}">ОСВОБОДИТЬ</button><button type="button" onClick="{H("m.cls")}" style="display: {H("m.cD")}; {BTN2}; flex: 1.35 1 0; min-width: 0; height: 36px; padding: 0 6px; font-size: 11px; {_ACC}; {_RED}">{H("m.cL")}</button></div></div>'''

BC_BOX = f'''<div style="display: {H("bcD")}; flex-direction: column; gap: 9px; padding: 14px; border-radius: 18px; {MGL}"><div style="display: flex; align-items: baseline; justify-content: space-between; gap: 10px"><span style="{MF}; font-size: 14px; font-weight: 700; color: {H("bcC")}">{H("bcT")}</span><span style="{MS}; font-size: 17px; color: #FFFFFF; flex-shrink: 0">{H("bcN")}</span></div>
<div style="height: 6px; border-radius: 3px; background: rgba(255,255,255,0.08); overflow: hidden"><span style="display: block; height: 100%; width: {H("bcW")}; border-radius: 3px; background: linear-gradient(90deg, #FF5500, #FF9A5C); transition: width .5s ease"></span></div>
<span style="font-size: 12.5px; line-height: 1.45; color: rgba(255,255,255,0.55)">{H("bcS")}</span><span style="font-size: 12.5px; line-height: 1.4; color: rgba(255,255,255,0.4); white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("bcX")}</span></div>'''

TK_ANS = f'''<div style="display: {H("t.rB")}; gap: 8px"><button type="button" onClick="{H("t.rOpen")}" style="{BTN2}; flex: 1 1 0; height: 40px; font-size: 12px">{H("t.rL")}</button><button type="button" onClick="{H("t.rClose")}" style="display: {H("t.rCD")}; {BTN2}; flex: 1 1 0; height: 40px; font-size: 12px; color: #2BD46A; border-color: rgba(43,212,106,0.4)">ВОПРОС РЕШЁН</button></div>
<div style="display: {H("t.rD")}; flex-direction: column; gap: 8px"><textarea value="{H("t.rT")}" onChange="{H("t.rIn")}" placeholder="Твоё сообщение" aria-label="Сообщение в обращение" maxlength="1000" style="{AREA}; min-height: 80px"></textarea><div style="display: flex; gap: 8px"><button type="button" onClick="{H("t.rSend")}" style="{BTN}; height: 44px; flex: 1.6 1 0; font-size: 13px">ОТПРАВИТЬ</button><button type="button" onClick="{H("t.rOpen")}" style="{BTN2}; height: 44px; flex: 1 1 0; font-size: 12px">ОТМЕНА</button></div></div>'''

STATE_ADD = STATE_ADD + " cf2: '', apOp: '', apWhy: '', apNk: '', apGd: '', apCn: '', apCt: '', apOrL: null, apLg: '', adBcL: null, tkRO: 0, tkRT: '', rgE: null, qw: 0,"

# ---------- second taps ----------
_aw("apSetRole_(role) { const P = this.state.apP; if (!P || this.state.adBusy) return; this.click();", "apSetRole_(role) { const P = this.state.apP; if (!P || this.state.adBusy) return; if ((P.player.role || 'none') === role) { this.click(); this.showToast(role === 'none' ? 'Роли и так нет' : 'Эта роль уже стоит'); return; } if (!this.sure_('role:' + role, role === 'none' ? 'Нажми ещё раз, чтобы снять роль' : 'Нажми ещё раз, чтобы выдать роль ' + this.ROLE_T[role])) return; this.click();")
_aw("asSet_(st, days) { const s = this.state, P = s.apP; if (!P || s.asB) return;", "asSet_(st, days) { const s = this.state, P = s.apP; if (!P || s.asB) return; const nm = ({ f: 'FPL', q: 'QUAL', p: 'Premium', v: 'Verification', y: 'YouTube', t: 'TikTok' })[st]; if (!((st === 'y' || st === 't') && days && !String((s.asU || {})[st + P.player.id] || '').trim()) && !this.sure_('st:' + st + days, 'Нажми ещё раз: ' + (days ? 'выдать ' + nm + (st === 'q' || st === 'p' ? ' на ' + days + ' ' + this.plural_(days, 'день', 'дня', 'дней') : '') : 'снять ' + nm))) return;")
_aw("clColPick_(id, inCreate) { const s = this.state; this.click(); if (inCreate) { this.setState({ clcCol: id }); return; } const c = s.clV && s.clV.clan; if (!c || c.color === id) return;", "clColPick_(id, inCreate) { const s = this.state; if (inCreate) { this.click(); this.setState({ clcCol: id }); return; } const c = s.clV && s.clV.clan; if (!c || c.color === id) return; if (id && !(c.colors || []).includes(id) && s.bal >= s.clCfg.color && !this.sure_('clc:' + id, 'Новый цвет стоит ' + this.fmt(s.clCfg.color) + ' монет. Нажми ещё раз, чтобы купить')) return; this.click();")
_aw("this.showToast('Не хватает монет — пополни в магазине'); return; } this.clSet_('slots', n,", "this.showToast('Не хватает монет — пополни в магазине'); return; } if (!this.sure_('cls:' + n, '+' + n + ' ' + this.plural_(n, 'место', 'места', 'мест') + ' за ' + this.fmt(P) + ' монет. Нажми ещё раз, чтобы купить')) return; this.clSet_('slots', n,")

# ---------- admin: labels, QUAL warns, the league of the ELO ----------
_aw("['warn', 'mm', 'ban'].forEach(k => { const a = s.apT === k; v['apTTo_' + k] = () => { this.click(); this.setState({ apT: k }); }; v['apTD_' + k] = 'block';", "['warn', 'mm', 'ban', 'qwarn'].forEach(k => { const a = s.apT === k; v['apTTo_' + k] = () => { this.click(); this.setState({ apT: k }); }; v['apTD_' + k] = k !== 'qwarn' || (A && A.q && A.q.on) ? 'block' : 'none';")
_aw("['1h', '1d', '3d', '7d', '30d', 'forever'].forEach(k =>", "['1h', '2h', '1d', '3d', '7d', '30d', 'forever'].forEach(k =>")
_aw("v.apDurD = s.apT === 'warn' ? 'none' : 'flex';", "v.apDurD = s.apT === 'warn' || s.apT === 'qwarn' ? 'none' : 'flex';")
_aw("(s.apT === 'warn' ? '' : ' · ' + { '1h': '1 ЧАС',", "(s.apT === 'warn' || s.apT === 'qwarn' ? '' : ' · ' + { '2h': '2 ЧАСА', '1h': '1 ЧАС',")
_aw("isWarn = u.type === 'warn';", "isWarn = u.type === 'warn' || u.type === 'qwarn';")
_aw("tc: u.type === 'warn' ? '#FFC53D' : '#FF5A5A'", "tc: isWarn ? '#FFC53D' : '#FF5A5A'")
_aw("this.showToast({ forbidden: 'Нет прав наказать этого игрока', self: 'Себя наказать нельзя' }", "this.showToast({ forbidden: 'Нет прав наказать этого игрока', self: 'Себя наказать нельзя', no_qual: 'У игрока нет QUAL', network: 'Нет связи с сервером' }")
_aw("if (!r.ok) { this.showToast('Не получилось'); return; } this.showToast('Наказание снято');", "if (!r.ok) { this.showToast({ self: 'Своё наказание снять нельзя', network: 'Нет связи с сервером' }[r.error] || 'Не получилось'); return; } this.showToast('Наказание снято');")
_aw("apOpen_(id) { this.click(); this.swipe(); this.setState({ ap: true, apP: null, apReason: '',", "apOpen_(id) { this.click(); this.swipe(); this.setState({ ap: true, apP: null, apOp: '', apWhy: '', apNk: '', apGd: '', apCn: '', apCt: '', apOrL: null, apLg: '', cf2: '', apReason: '',")
_aw("this.setState({ apP: r, apElo: String(r.player.elo) });", "const lq = this.state.apLg === 'q' && r.q; this.setState({ apP: r, apElo: String(lq ? r.q.elo : r.player.elo), ...(this.state.apT === 'qwarn' && !(r.q && r.q.on) ? { apT: 'warn' } : {}) });")
_aw("this.srv_('admin/elo', { id: P.player.id, elo: v, reason: s.apEloR.trim() })", "this.srv_('admin/elo', { id: P.player.id, elo: v, reason: s.apEloR.trim(), lg: s.apLg })")
_aw("unpunish: 'снял наказание с',", "unpunish: 'снял наказание с', edit: 'изменил данные', delete: 'удалил аккаунт', refund: 'вернул звёзды', clan: 'изменил клан', match: 'матч',")
_aw("const MST = { new:", "const MST = { cancel: ['ОТМЕНЁН', 'rgba(255,255,255,0.08)', 'rgba(255,255,255,0.6)'], void: ['БЕЗ ELO', 'rgba(255,255,255,0.08)', 'rgba(255,255,255,0.6)'], noshot: ['БЕЗ СКРИНА', 'rgba(255,255,255,0.08)', 'rgba(255,255,255,0.6)'], new:")
_aw("const st = MST[m.status] || MST.new; return { id: m.id,", "const st = m.wait && !['done', 'cancel', 'void', 'noshot'].includes(m.status) ? ['ЖДЁТ СКРИН', 'rgba(255,122,51,0.14)', '#FF9A5C'] : MST[m.status] || MST.new; return { ...this.adMtX_(m), id: m.id,")
_aw("sub: (m.taker ? 'Рег: ' + m.taker + ' · ' : '') + 'игроков '", "sub: (m.lg === 'q' ? 'QUAL · ' : '') + (m.taker ? 'Рег: ' + m.taker + ' · ' : '') + 'игроков '")
_aw("v.apHist = A ? A.hist.map(m => ({ id: m.id,", "v.apHist = A ? A.hist.map(m => ({ open: () => this.mpOpen_(m.id), id: m.id,")
_aw("nick_taken: 'Этот ник уже занят', bad_nick:", "nick_tag: 'Скобки в нике нельзя: тег клана ставится сам', nick_reserved: 'Такой ник занят для администрации', nick_rude: 'Такой ник не подойдёт, выбери другой', nick_wait: 'Дождись регистрации матча QUAL: до неё ник менять нельзя (правило 6.2)', nick_taken: 'Этот ник уже занят', bad_nick:")
# ---------- broadcast ----------
_aw("this.showToast('Рассылка запущена · ' + r.count + ' получателей'); this.setState({ adBc: '' });", "this.showToast('Рассылка пошла · ' + r.count + ' ' + this.plural_(r.count, 'получатель', 'получателя', 'получателей')); this.setState({ adBc: '' }); this.bcLoad_();")
_aw("  if (k === 'st') this.srv_('admin/staff')", "  if (k === 'bc') this.bcLoad_();\n  if (k === 'st') this.srv_('admin/staff')")
# ---------- my tickets ----------
_aw("v.myTk = (s.myTk || []).map(tkView);", "v.myTk = (s.myTk || []).map(t => Object.assign(tkView(t), this.tkMine_(t)));")
_aw("too_many_tickets: 'У тебя уже 3 открытых обращения — дождись ответа'", "too_many_tickets: 'У тебя уже 3 открытых обращения. Допиши в одно из них или закрой решённое'")
# ---------- clans: a tap on a person opens the page ----------
_aw("actD: lead && !you ? 'flex' : 'none', act: () => this.clMemAct_(m),", "actD: lead && !you ? 'flex' : 'none', act: () => this.clMemAct_(m), go: (e) => { if (this.inBtn_(e)) return; if (you) { this.click(); this.showToast('Это ты'); } else if (/^u/.test(m.key)) this.plPfOpen(m.key); },")
_aw("ok: () => this.clReq_('accept', m.key),", "go: (e) => { if (!this.inBtn_(e) && /^u/.test(m.key)) this.plPfOpen(m.key); }, ok: () => this.clReq_('accept', m.key),")
_aw("v['mr' + t + j + 'Go'] = () => { if (!m) return;", "v['mr' + t + j + 'Go'] = (e) => { if (!m || this.inBtn_(e)) return;")
# the admin's page steps aside for the match and the player's page like the others
_aw("back.pf = s.pf; back.ppg = s.ppg;", "back.ap = s.ap; back.pts = s.pts; back.pf = s.pf; back.ppg = s.ppg;")
_aw("if (s.mp || s.mh || s.nt || s.pf) (this.pfS_", "if (s.mp || s.mh || s.nt || s.pf || s.ap || s.pts) (this.pfS_")
_aw("this.setState({ pf: r, ppg: null, pfBl: false, mp: 0, mh: '', nt: false });", "this.setState({ pf: r, ppg: null, pfq: '', pfBl: false, mp: 0, mh: '', nt: false, ap: false, pts: '' });")
# ---------- a repeated prize pays what the settings say ----------
_aw("'УЖЕ ЕСТЬ · +2 000 МОНЕТ'", "'УЖЕ ЕСТЬ · +' + this.fmt(this.DUPC_()) + ' МОНЕТ'", 2)
_aw("'ЗАБРАТЬ 2 000'", "'ЗАБРАТЬ ' + this.fmt(this.DUPC_())", 2)

JS_ADD = JS_ADD + r"""
/* What costs coins or cannot be taken back asks for a second tap within 4 seconds. */
sure_(k, text) { clearTimeout(this.cfT_); if (this.state.cf2 === k) { this.setState({ cf2: '' }); return true; } this.click(); this.setState({ cf2: k }); if (text) this.showToast(text); this.cfT_ = setTimeout(() => { if (this.state.cf2 === k) this.setState({ cf2: '' }); }, 4000); return false; }
/* A row that opens something has its own buttons inside: a tap on them is not a tap on the row. */
inBtn_(e) { const b = e && e.target && e.target.closest ? e.target.closest('button') : null; return !!b && b !== e.currentTarget; }
DUPC_() { const c = this.state.cfg; return (c && c.dupCoins) || 2000; }
/* admin: matches */
adMtX_(m) { const over = ['done', 'cancel', 'void', 'noshot'].includes(m.status), ed = this.has_('edit'), busy = ['taken', 'reg', 'side', 'confirm'].includes(m.status), sure = this.state.cf2 === 'mt:' + m.id;
  return { open: () => this.mpOpen_(m.id), aD: !over && (m.url || ed) ? 'flex' : 'none', uD: m.url ? 'block' : 'none', url: () => { this.click(); if (this.openLink_) this.openLink_(m.url); else window.open(m.url, '_blank'); }, fD: ed && busy ? 'block' : 'none', free: () => this.adMtAct_(m, 'free'), cD: ed ? 'block' : 'none', cL: sure ? 'ТОЧНО ЗАКРЫТЬ?' : 'ЗАКРЫТЬ БЕЗ ELO', cls: () => { if (this.sure_('mt:' + m.id, 'Матч #' + m.id + ' закроется, ELO не изменится. Нажми ещё раз')) this.adMtAct_(m, 'close'); } }; }
adMtAct_(m, act) { if (this.mtB_) return; this.mtB_ = true; this.click(); this.srv_('admin/match', { id: m.id, act }).then(r => { this.mtB_ = false; if (!r || !r.ok) { this.showToast({ match_state: 'С этим матчем уже разобрались', forbidden: 'Нет прав' }[r && r.error] || 'Не получилось'); this.adTab_('mt'); return; } this.showToast(act === 'free' ? 'Матч #' + m.id + ' снова свободен' : 'Матч #' + m.id + ' закрыт без ELO'); this.adTab_('mt'); }); }
/* admin: the account */
APE = { bad_reason: 'Напиши причину, игрок её увидит', forbidden: 'Нет прав', network: 'Нет связи с сервером', no_player: 'Игрок не найден', bad_nick: 'Ник: от 2 до 20 символов', same_nick: 'Это его нынешний ник', nick_taken: 'Ник занят или слишком похож на чужой', bad_gid: 'ID: от 4 до 16 букв или цифр', same: 'Так уже стоит', gid_taken: 'Этот ID уже у другого игрока', no_avatar: 'Своей аватарки у игрока нет', bad_clan_name: 'Название: от 3 до 20 букв или цифр', clan_name_taken: 'Такое название занято', bad_tag: 'Тег: 2–5 латинских букв или цифр', tag_taken: 'Такой тег занят', not_member: 'Игрок уже не в клане', no_clan: 'Клана больше нет', no_order: 'Покупка не найдена', refunded: 'Звёзды уже вернули', owner: 'Аккаунт владельца удалить нельзя', in_match: 'Игрок сейчас в матче, дождись конца' };
apPost_(path, body, ok, after) { const s = this.state, P = s.apP; if (!P || s.adBusy) return; const reason = (s.apWhy || '').trim(); if (reason.length < 3) { this.click(); this.showToast(this.APE.bad_reason); return; }
  this.click(); this.setState({ adBusy: true }); this.srv_(path, Object.assign({ reason }, body)).then(r => { this.setState({ adBusy: false }); if (!r || !r.ok) { this.showToast((r && r.text) || this.APE[r && r.error] || 'Не получилось'); return; } this.showToast(ok); this.setState({ apWhy: '', apNk: '', apGd: '', apCn: '', apCt: '' }); if (after) after(r); else this.apLoad_(P.player.id); }); }
apEdit_(f, v) { this.apPost_('admin/edit', { id: this.state.apP.player.id, f, v }, 'Готово, игрок получил сообщение'); }
apClan_(act, v, ok) { const C = this.state.apP && this.state.apP.clan; if (C) this.apPost_('admin/clan', { id: C.id, act, v }, ok || 'Клан изменён, лидер получил сообщение'); }
apFold_(k) { const s = this.state; this.click(); this.setState({ apOp: s.apOp === k ? '' : k, cf2: '' }); if (k === 'or' && s.apOp !== 'or') this.apOrLoad_(); }
apOrLoad_() { const P = this.state.apP; if (!P) return; this.setState({ apOrL: null }); this.srv_('admin/orders?id=' + P.player.id).then(r => this.setState({ apOrL: r && r.ok ? r.orders || [] : false })); }
apNkGo = () => { const v = (this.state.apNk || '').trim(); if (!v) { this.click(); this.showToast('Напиши новый ник'); return; } this.apEdit_('nick', v); };
apGdGo = () => { const v = (this.state.apGd || '').trim(); if (!v) { this.click(); this.showToast('Напиши новый WalkerX ID'); return; } this.apEdit_('gid', v); };
apAvX = () => this.apEdit_('avatar', '');
apCnGo = () => { const v = (this.state.apCn || '').trim(); if (!v) { this.click(); this.showToast('Напиши новое название'); return; } this.apClan_('name', v); };
apCtGo = () => { const v = (this.state.apCt || '').trim(); if (!v) { this.click(); this.showToast('Напиши новый тег'); return; } this.apClan_('tag', v); };
apCaX = () => this.apClan_('avatar', '');
apCLd = () => { const P = this.state.apP; if (P) this.apClan_('leader', 'u' + P.player.id, 'Лидер сменён'); };
apCDel = () => { if ((this.state.apWhy || '').trim().length < 3) { this.click(); this.showToast(this.APE.bad_reason); return; } if (this.sure_('cdel', 'Клан пропадёт у всех участников. Нажми ещё раз')) this.apClan_('delete', '', 'Клан удалён'); };
apRef_(o) { if ((this.state.apWhy || '').trim().length < 3) { this.click(); this.showToast(this.APE.bad_reason); return; } if (this.sure_('ref:' + o.id, 'Вернуть ' + o.stars + ' звёзд и забрать покупку? Нажми ещё раз')) this.apPost_('admin/refund', { order: o.id }, 'Звёзды вернулись игроку', () => { this.apOrLoad_(); this.apLoad_(this.state.apP.player.id); }); }
apDel = () => { const P = this.state.apP; if (!P) return; if ((this.state.apWhy || '').trim().length < 3) { this.click(); this.showToast(this.APE.bad_reason); return; } if (this.sure_('adel', 'Аккаунт ' + P.player.nick + ' пропадёт навсегда. Нажми ещё раз')) this.apPost_('admin/delete', { id: P.player.id }, 'Аккаунт удалён', () => { this.setState({ ap: false, apP: null }); this.adTab_('pl'); }); };
apLgSet_(g) { const s = this.state, A = s.apP; if (s.apLg === g || !A) return; this.click(); this.setState({ apLg: g, apElo: String(g === 'q' && A.q ? A.q.elo : A.player.elo) }); }
/* admin: how the broadcast goes */
bcLoad_() { clearTimeout(this.bcT_); this.srv_('admin/broadcast').then(r => { if (!r || !r.ok) return; this.setState({ adBcL: r.last || null }); const s = this.state; if (r.last && !r.last.done && s.more && s.mv === 'adm' && s.adT === 'bc') this.bcT_ = setTimeout(() => this.bcLoad_(), 2000); }); }
/* my tickets: one more message, «вопрос решён» */
tkMine_(t) { const s = this.state, old = t.status === 'closed' && Date.now() - (t.updated || t.at || 0) > 7 * 864e5, op = s.tkRO === t.id;
  return { rB: op || old ? 'none' : 'flex', rL: t.status === 'closed' ? 'НАПИСАТЬ ЕЩЁ' : t.status === 'answered' ? 'ОТВЕТИТЬ' : 'ДОПИСАТЬ', rCD: t.status === 'closed' ? 'none' : 'block', rD: op ? 'flex' : 'none', rT: op ? s.tkRT : '', rIn: (e) => this.setState({ tkRT: String(e.target.value || '').slice(0, 1000) }), rOpen: () => { this.click(); this.setState({ tkRO: op ? 0 : t.id, tkRT: '' }); }, rSend: () => this.tkSay_(t.id), rClose: () => this.tkDone_(t.id) }; }
tkSay_(id) { const text = (this.state.tkRT || '').trim(); if (this.tkB_) return; if (text.length < 2) { this.click(); this.showToast('Напиши сообщение'); return; } this.tkB_ = true; this.click();
  this.srv_('ticket/say', { id, text }).then(r => { this.tkB_ = false; if (!r || !r.ok) { this.showToast({ short_text: 'Напиши сообщение', ticket_old: 'Обращение закрыто давно, создай новое', ticket_wait: 'Уже 5 сообщений подряд, дождись ответа', no_ticket: 'Обращение не найдено', network: 'Нет связи с сервером' }[r && r.error] || 'Не отправилось, попробуй ещё раз'); return; } this.showToast('Отправлено в поддержку'); this.setState({ tkRO: 0, tkRT: '' }); this.loadMyTk_(); }); }
tkDone_(id) { if (this.tkB_) return; this.tkB_ = true; this.click(); this.srv_('ticket/close', { id }).then(r => { this.tkB_ = false; if (!r || !r.ok) { this.showToast('Не получилось, попробуй ещё раз'); return; } this.showToast('Обращение закрыто'); this.setState({ tkRO: 0 }); this.loadMyTk_(); }); }
/* registration: «Это мой ID» asks the staff to check who owns it */
rgMine = () => { const s = this.state; if (this.rgB_) return; this.rgB_ = true; this.click(); this.srv_('gid/claim', { gid: s.gid }).then(r => { this.rgB_ = false; if (r && r.ok) { this.setState({ rgE: Object.assign({}, s.rgE, { sent: true }) }); this.showToast('Заявка у администрации, ответ придёт от бота'); return; } this.showToast({ already: 'Заявка уже отправлена сегодня, жди ответа от бота', gid_free: 'Этот ID уже свободен, жми «Далее» ещё раз', bad_gid: 'ID: от 4 до 16 букв или цифр', network: 'Нет связи с сервером' }[r && r.error] || 'Не получилось, попробуй ещё раз'); }); };
"""

RENDER_FN = RENDER_FN + r"""
aud2Vals(s) {
  const v = {}, f = this.fmt.bind(this), A = s.apP, P = A ? A.player : null, ed = this.has_('edit'), sure = (k) => s.cf2 === k;
  /* the folded blocks of the admin's player page */
  const own = !!(A && A.isOwner), show = { ed: P && ed && !(own && s.role !== 'owner'), cl: P && ed && A.clan, or: P && this.has_('economy'), del: P && this.has_('danger') && !own };
  ['ed', 'cl', 'or', 'del'].forEach(k => { const o = s.apOp === k; v['apOD_' + k] = show[k] ? 'flex' : 'none'; v['apOG_' + k] = () => this.apFold_(k); v['apOA_' + k] = o ? 'true' : 'false'; v['apOR_' + k] = o ? '90deg' : '0deg'; v['apOV_' + k] = o ? 'flex' : 'none'; });
  v.apWhy = s.apWhy; v.apWhyIn = (e) => this.setState({ apWhy: String(e.target.value || '').slice(0, 200) }); [['apNk', 20], ['apGd', 16], ['apCn', 20], ['apCt', 5]].forEach(([k, n]) => { v[k] = s[k]; v[k + 'In'] = (e) => this.setState({ [k]: String(e.target.value || '').slice(0, n) }); });
  ['apNkGo', 'apGdGo', 'apAvX', 'apCnGo', 'apCtGo', 'apCaX', 'apCLd', 'apCDel', 'apDel', 'rgMine'].forEach(k => { v[k] = this[k]; });
  v.apAvXD = P && P.av ? 'block' : 'none'; v.apCl = A && A.clan ? '[' + A.clan.tag + '] ' + A.clan.name.toUpperCase() : ''; v.apCLdD = A && A.clan && !A.clan.lead ? 'block' : 'none'; v.apCDelL = sure('cdel') ? 'ТОЧНО УДАЛИТЬ КЛАН?' : 'УДАЛИТЬ КЛАН'; v.apDelL = sure('adel') ? 'ТОЧНО УДАЛИТЬ НАВСЕГДА?' : 'УДАЛИТЬ АККАУНТ';
  const OS = { done: ['Выдано', 'rgba(255,255,255,0.5)'], refunded: ['Звёзды вернули', '#8E8E95'] }, L = s.apOrL, back = this.has_('danger'); v.apOr = (L || []).map(o => { const st = OS[o.status] || ['Не выдано', '#FF9A5C'], can = back && o.status !== 'refunded', sr = sure('ref:' + o.id); return { t: o.title + (o.arg ? ': ' + o.arg : ''), s: st[0] + ' · ' + new Date(o.at).toLocaleDateString('ru-RU') + ' · #' + o.id, sc: st[1], p: f(o.stars), gd: can ? 'block' : 'none', gl: sr ? 'ТОЧНО?' : 'ВЕРНУТЬ', gc: sr ? '#FF7A7A' : '#FFFFFF', go: () => this.apRef_(o) }; });
  v.apOrW = back && L && L.length ? 'flex' : 'none'; v.apOrE = L && L.length ? 'none' : 'block'; v.apOrT = L === null ? 'Загружаем…' : L === false ? 'Не получилось загрузить' : 'За звёзды ничего не покупал';
  const hq = A && A.q && (A.q.on || A.q.played > 0); v.apLgD = hq ? 'flex' : 'none'; ['', 'q'].forEach((g, i) => { const a = s.apLg === g; v['apLg' + i + 'G'] = () => this.apLgSet_(g); v['apLg' + i + 'Bg'] = a ? 'rgba(255,85,0,0.16)' : 'rgba(255,255,255,0.04)'; v['apLg' + i + 'Bd'] = a ? 'rgba(255,122,51,0.7)' : 'rgba(255,255,255,0.10)'; v['apLg' + i + 'C'] = a ? '#FF9A5C' : 'rgba(255,255,255,0.7)'; });
  /* a role that waits for the second tap */
  { const m = /^role:(\w+)$/.exec(s.cf2 || ''); if (m) { v['apRB_' + m[1]] = 'rgba(255,59,69,0.16)'; v['apRBd_' + m[1]] = 'rgba(255,90,90,0.7)'; v['apRC_' + m[1]] = '#FF7A7A'; } }
  /* the last broadcast */
  const B = s.adBcL, bn = B ? B.sent + B.failed : 0; v.bcD = B ? 'flex' : 'none'; v.bcT = !B ? '' : B.done ? 'Рассылка дошла' : 'Рассылаем…'; v.bcC = B && B.done ? '#2BD46A' : '#FF9A5C'; v.bcN = B ? (B.done ? f(B.sent) : f(bn) + ' / ' + f(B.total)) : ''; v.bcW = B ? (B.done ? 100 : Math.min(100, Math.round(bn / Math.max(1, B.total) * 100))) + '%' : '0%';
  v.bcS = !B ? '' : B.done ? (B.failed ? 'Не дошло: ' + f(B.failed) + ' (закрыли чат с ботом)' : 'Дошло всем') + ' · ' + this.ago_(B.at) : 'Можно закрыть приложение, бот продолжит сам'; v.bcX = B ? '«' + B.text + '»' : '';
  /* registration: what is wrong, right under the field */
  const E = s.rgE, en = E && E.f === 'nick' && E.v === (s.nick || '').trim(), eg = E && E.f === 'gid' && E.v === s.gid; v.rgND = en ? 'block' : 'none'; v.rgNT = en ? E.t : ''; v.rgGD = eg ? 'flex' : 'none'; v.rgGT = eg ? E.t : ''; v.rgMD = eg && E.own ? 'block' : 'none'; v.rgML = E && E.sent ? 'ЗАЯВКА ОТПРАВЛЕНА' : 'ЭТО МОЙ ID';
  /* QUAL warnings in the standard's box */
  v.qwD = s.qw > 0 && s.phase === 5 ? 'flex' : 'none'; v.qwT = 'Варны QUAL: ' + s.qw + ' из 3. На третьем лига закроется.';
  /* shop: how many frames and banners are sold for coins */
  const pm = this.FRPM; v.shFrN = this.FR.filter((x, i) => i !== pm && !this.FRG.includes(i)).length + ' шт'; v.shBnN = (this.NBS || this.BN.length) + ' шт';
  v.claProf = () => { const k = s.clA; if (/^u/.test(String(k))) { this.setState({ clA: '' }); this.plPfOpen(k); } };
  return v;
}
"""
RENDER_ADD = RENDER_ADD + " ...this.aud2Vals(s),"
_d = "srv_(path, body) {\n"; assert JS_ADD.count(_d) == 1
JS_ADD = JS_ADD.replace(_d, _d + r"""  if (path === 'admin/broadcast' && !body) return new Promise(r => setTimeout(() => r({ ok: true, last: { total: 214, sent: 198, failed: 16, done: true, at: Date.now() - 864e5, text: 'Сегодня турнир, начало в 20:00 МСК' } }), 200));
  if (path.indexOf('admin/orders') === 0) return new Promise(r => setTimeout(() => r({ ok: true, orders: [{ id: 12, title: 'Premium на 30 дней', arg: '', stars: 100, status: 'done', at: Date.now() - 2 * 864e5 }, { id: 7, title: 'Смена ника', arg: 'ke1ze', stars: 29, status: 'refunded', at: Date.now() - 9 * 864e5 }] }), 200));
""", 1)

def AUD_PATCH3(s):
    def one(a, b, n=1):
        nonlocal s
        assert s.count(a) == n, (a[:140], s.count(a)); s = s.replace(a, b)
    # admin: the player's page
    a = f'<span style="margin: 6px 2px -4px; {MF}; font-size: 12px; font-weight: 700; letter-spacing: 3px; color: rgba(255,255,255,0.45)">ИСТОРИЯ НАКАЗАНИЙ</span>'; one(a, AP2 + '\n' + a)
    q = pchip("apT", "ban", "БЛОКИРОВКА"); one(q, q + pchip("apT", "qwarn", "ВАРН QUAL")); q = pchip("apDu", "1h", "1 ЧАС"); one(q, q + pchip("apDu", "2h", "2 ЧАСА"))
    i = s.index('ИЗМЕНИТЬ ELO</span>') + len('ИЗМЕНИТЬ ELO</span>'); s = s[:i] + f'\n<div style="display: {{{{apLgD}}}}; gap: 8px">{_seg("apLg0", "DEFAULT")}{_seg("apLg1", "QUAL")}</div>' + s[i:]
    # admin: matches, broadcast
    one('<sc-for list="{{adMt}}" as="m">' + MT_ROW + '</sc-for>', '<sc-for list="{{adMt}}" as="m">' + MT_ADM + '</sc-for>'); one('<sc-for list="{{apHist}}" as="m">' + MT_ROW, '<sc-for list="{{apHist}}" as="m">' + MT_ROW.replace('<div style="', '<div role="button" onClick="{{m.open}}" style="cursor: pointer; ', 1))
    a = '{{adBcBtn}}</button>'; one(a, a + '\n' + BC_BOX)
    # my tickets
    i = s.index('<sc-for list="{{myTk}}" as="t">'); e = s.index('</sc-for>', s.index('{{m.text}}', i)) + 9; assert s[e:e + 15] == '</div></sc-for>', s[e:e + 40]; s = s[:e] + TK_ANS + s[e:]
    # clans
    one(CL_MEM, CL_MEM.replace('<div style="', '<div role="button" onClick="{{m.go}}" style="cursor: pointer; ', 1)); one(CL_REQ, CL_REQ.replace('<div style="', '<div role="button" onClick="{{q.go}}" style="cursor: pointer; ', 1))
    a = f'<button type="button" onClick="{H("claLead")}"'; one(a, f'<button type="button" onClick="{H("claProf")}" style="{BTN2}; height: 52px">ОТКРЫТЬ ПРОФИЛЬ</button>\n' + a)
    # registration: the reason under the field
    i = s.index('onChange="{{onNick}}"'); e = s.index('>', s.index('style="', i)) + 1; s = s[:e] + '<span style="display: {{rgND}}; font-size: 13px; line-height: 1.4; color: #FF7A7A">{{rgNT}}</span>' + s[e:]
    i = s.index('onChange="{{onGid}}"'); e = s.index('>', s.index('style="', i)) + 1; s = s[:e] + f'<span style="display: {{{{rgGD}}}}; align-items: center; justify-content: space-between; gap: 10px; font-size: 13px; line-height: 1.4; color: #FF7A7A"><span>{{{{rgGT}}}}</span><button type="button" onClick="{{{{rgMine}}}}" style="display: {{{{rgMD}}}}; flex-shrink: 0; height: 36px; padding: 0 12px; border-radius: 11px; border: 1px solid rgba(255,122,51,0.6); background: rgba(255,85,0,0.12); color: #FF9A5C; {MF}; font-size: 11.5px; font-weight: 700; letter-spacing: 0.6px">{{{{rgML}}}}</button></span>' + s[e:]
    # shop: real counts, no eternal «new»
    one('>10 шт<span aria-hidden="true">·</span>', '>{{shFrN}}<span aria-hidden="true">·</span>'); one('>13 шт<span aria-hidden="true">·</span>', '>{{shBnN}}<span aria-hidden="true">·</span>')
    m = _are.search(r'<span style="align-self: flex-start;[^"]*">\+\d+ НОВЫХ</span>', s); assert m; s = s[:m.start()] + s[m.end():]
    one('Старт, повторы, рулетка', 'Стартовый баланс, монеты за повтор')
    # the lobby: «Пригласить» and «Отменить поиск» right under the search card (on low screens the menu covered them)
    i = s.index('onClick="{{plLbInv}}"', s.index('В ЛОББИ</span>')); a = s.rindex('<div style="display: flex; gap: 10px; margin-top: 4px">', 0, i); e = _abal(s, a); row = s[a:e]; assert '{{plLeave}}' in row
    s = s[:a] + s[e:]; k = '{{lbHint}}</span></div>'; assert s.count(k) == 1; s = s.replace(k, k + '\n' + row.replace('margin-top: 4px', 'margin-top: 0', 1))
    return s

def AUD_PATCH4(s):
    """After the QUAL pass: the warnings line inside both boxes of the standard."""
    a = '{{qsS}}</span></div>'; assert s.count(a) == 2, s.count(a)
    return s.replace(a, '{{qsS}}</span><span style="display: {{qwD}}; align-items: center; gap: 8px; font-size: 12.5px; line-height: 1.35; color: #FF8A5B"><span style="width: 7px; height: 7px; border-radius: 50%; background: #FF8A5B; flex-shrink: 0"></span>{{qwT}}</span></div>')
