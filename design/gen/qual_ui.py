# The Qual League (24.12): the sheet that sells it (like Premium's), the switch DEFAULT | QUAL on the profile with the standard
# (20 games with an average rating from 0.90 in 30 days), its own ELO, level badges (qlv1..10.webp of the owner), lobbies and top.
# Exec'd after patch_ui.py; QUAL_PATCH runs before BG_PATCH. Server: src/qual.ts, players.q_* + ql_from/ql_end, matches.lg, elo_log.lg/rt.
QLVURL = ['/_blob/' + _NF['qlv%d.webp' % i] for i in range(1, 11)]
_Q1, _Q2, _QT = 'rgb(255 214 90)', 'rgb(250 193 44)', 'rgb(38 26 0)'
_Q_ICO = {'swords': A_ICO['match'], 'chart': '<path d="M4 19h16M5 15l4.500-5 3.500 3L20 5.500"></path><path d="M15.500 5.500H20V10"></path>',
          'top': '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 5H4.500c0 3.500 1.500 5 3.700 5M16 5h3.500c0 3.500-1.500 5-3.700 5M12 13v3.500M8.500 20h7M10 20c0-2 .8-3.500 2-3.500s2 1.500 2 3.500"></path>',
          'tag': '<rect x="3" y="7" width="18" height="10" rx="3"></rect><path d="M7 12h10"></path>'}
def _qperk(ic, t, sub, right=''):
    return (f'<div style="display: flex; align-items: center; gap: 12px; padding: 6px 0"><span style="width: 40px; height: 40px; border-radius: 13px; background: rgb(250 193 44 / 0.10); border: 1px solid rgb(250 193 44 / 0.28); display: flex; align-items: center; justify-content: center; flex-shrink: 0"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="{_Q1}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">{_Q_ICO[ic]}</svg></span>'
            f'<div style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 1px"><span style="{FC}; font-size: 15px; font-weight: 700; color: #FFFFFF">{t}</span><span style="font-size: 12.5px; line-height: 1.3; color: rgba(255,255,255,0.55)">{sub}</span></div>{right}</div>')

# ---------- the standard: on the profile in QUAL mode and in the sheet ----------
def _q_half(lab, big, rest, bar, col, mark=''):
    return (f'<div style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 7px"><span style="{MF}; font-size: 10px; font-weight: 700; letter-spacing: 1.5px; color: rgba(255,255,255,0.45)">{lab}</span>'
            f'<span style="{SA}; font-size: 27px; line-height: 0.95; color: #FFFFFF; white-space: nowrap">{H(big)}<span style="font-size: 16px; color: rgba(255,255,255,0.4)"> {H(rest)}</span></span>'
            f'<span style="position: relative; display: block; height: 7px; border-radius: 4px; background: rgba(255,255,255,0.10)"><span style="position: absolute; left: 0; top: 0; bottom: 0; width: {H(bar)}; border-radius: 4px; background: {H(col)}; transition: width .8s cubic-bezier(.2,.9,.3,1)"></span>{mark}</span></div>')
def q_std(disp, box):
    return (f'<div style="display: {H(disp)}; flex-direction: column; gap: 11px; padding: 13px 15px 13px; border-radius: 18px; width: 100%; box-sizing: border-box; flex-shrink: 0; {box}">'
            f'<div style="display: flex; align-items: center; justify-content: space-between; gap: 10px"><span style="{MF}; font-size: 11px; font-weight: 700; letter-spacing: 2px; color: {_Q1}">СТАНДАРТ</span><span style="font-size: 12px; color: rgba(255,255,255,0.55); white-space: nowrap">{H("qsT")}</span></div>'
            f'<div style="display: {H("qsD")}; gap: 18px">' + _q_half('ИГРЫ', 'qsG', 'qsN', 'qsGW', 'qsGC') + _q_half('СРЕДНИЙ РЕЙТИНГ', 'qsR', 'qsM', 'qsRW', 'qsRC', f'<span style="position: absolute; left: 50%; top: -3px; bottom: -3px; width: 2px; margin-left: -1px; border-radius: 1px; background: rgba(255,255,255,0.75)"></span>') + '</div>'
            f'<span style="display: flex; align-items: center; gap: 8px; font-size: 12.5px; line-height: 1.35; color: {H("qsSC")}"><span style="width: 7px; height: 7px; border-radius: 50%; background: {H("qsSC")}; flex-shrink: 0"></span>{H("qsS")}</span></div>')
_QBOX = 'background: radial-gradient(120% 130% at 0% 0%, rgb(250 193 44 / 0.13), rgb(250 193 44 / 0.02) 60%), rgb(20 20 22); border: 1px solid rgb(250 193 44 / 0.32)'

# the league button in the page's header (owner, 24.12: variant «В шапке»): shows the league you look at, a tap flips it; without QUAL it is locked and opens the purchase sheet
_QLOCK = '<span style="position: absolute; right: -5px; bottom: -4px; width: 14px; height: 14px; border-radius: 5px; background: #141416; display: {{%sLgK}}; align-items: center; justify-content: center"><svg width="10" height="10" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10.5" width="16" height="10.5" rx="2.5" fill="rgb(255 214 107)"></rect><path d="M7.5 10.5V8a4.5 4.5 0 0 1 9 0v2.5" fill="none" stroke="rgb(255 214 107)" stroke-width="2.6"></path></svg></span>'
def q_btn(p, extra=''):
    return (f'<button type="button" onClick="{H(p + "LgGo")}" aria-label="{H(p + "LgA")}" style="display: {H(p + "LgD")}; width: 101px; height: 44px; box-sizing: border-box; flex-shrink: 0; border-radius: 12px; border: 1px solid {H(p + "LgB")}; background: {H(p + "LgG")}; align-items: center; gap: 7px; padding: 0 0 0 9px; text-align: left; font-family: inherit; transition: border-color .25s ease, background .25s ease{extra}">'
            f'<span style="position: relative; width: 21px; height: 21px; flex-shrink: 0"><span style="display: {H(p + "LgI0")}; line-height: 0">{league("default", 21, False)}</span><span style="display: {H(p + "LgI1")}; line-height: 0">{league("qual", 21, False)}</span>{_QLOCK % p}</span>'
            f'<span style="display: flex; flex-direction: column; gap: 3px; min-width: 0"><span style="{MF}; font-size: 8.5px; line-height: 1; font-weight: 700; letter-spacing: 1.3px; color: rgba(255,255,255,0.5); white-space: nowrap">{H(p + "LgS")}</span><span style="{MF}; font-size: 12.5px; line-height: 1; font-weight: 700; letter-spacing: 0.4px; color: #FFFFFF; white-space: nowrap">{H(p + "LgT")}</span></span></button>')

# ---------- the sheet ----------
_QRULE = ''.join(f'<div style="display: flex; align-items: center; gap: 10px"><span style="width: 22px; height: 22px; border-radius: 7px; background: {bg}; color: {c}; font-size: 13px; line-height: 22px; text-align: center; flex-shrink: 0">{ic}</span><span style="font-size: 13px; line-height: 1.35; color: rgba(255,255,255,0.8)">{t}</span></div>'
                 for ic, bg, c, t in (('✓', 'rgb(43 212 106 / 0.16)', '#2BD46A', 'Выполнил: следующие 30 дней бесплатно'), ('✕', 'rgb(255 77 94 / 0.16)', 'rgb(255 107 114)', 'Не выполнил: QUAL закрывается, вход покупается заново')))
QUAL_SHEET = f'''<div style="position: absolute; inset: 0; z-index: 66; pointer-events: {H("qlPe")}">
<div onClick="{H("qlX")}" style="position: absolute; inset: 0; background: rgba(0,0,0,0.62); opacity: {H("qlOp")}; transition: opacity .35s ease"></div>
<div role="dialog" aria-label="QUAL Лига" style="position: absolute; left: 0; right: 0; bottom: 0; max-height: min(88%, 690px); box-sizing: border-box; transform: translateY({H("qlY")}); transition: transform .45s cubic-bezier(.2,.9,.25,1); background: radial-gradient(120% 200px at 50% 0, rgb(72 47 4), rgb(22 18 10) 70%, #121214); border-radius: 28px 28px 0 0; border-top: 1px solid rgb(250 193 44 / 0.45); box-shadow: 0 -20px 60px rgba(0,0,0,0.5); padding: 10px 18px 24px; display: flex; flex-direction: column; gap: 11px">
<div style="align-self: center; width: 42px; height: 5px; border-radius: 3px; background: rgba(255,255,255,0.22); flex-shrink: 0"></div>
<div style="display: flex; align-items: center; gap: 13px; flex-shrink: 0">{league('qual', 52)}<div style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 1px"><span style="{RU}; font-size: 24px; letter-spacing: 1.2px; background: linear-gradient(180deg, rgb(255 243 196), {_Q2}); -webkit-background-clip: text; background-clip: text; color: transparent">QUAL ЛИГА</span><span style="font-size: 13px; color: {H("qlSubC")}">{H("qlSub")}</span></div>
<button type="button" onClick="{H("qlX")}" aria-label="Закрыть" style="width: 40px; height: 40px; flex-shrink: 0; border-radius: 12px; border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.04); color: #FFFFFF; font-size: 17px; padding: 0">✕</button></div>
<div class="scr" style="flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 10px">
{q_std("qlStD", _QBOX)}
<div style="display: flex; flex-direction: column">{_qperk('swords', 'Свои лобби', 'Играешь только с теми, у кого есть QUAL')}{_qperk('chart', 'Свой ELO и уровень', 'Сначала калибровка: 10 матчей в лиге. Default не меняется', f'<img src="{QLVURL[9]}" alt="" style="width: 40px; height: 40px; flex-shrink: 0">')}{_qperk('top', 'Свой топ', 'Отдельный рейтинг игроков QUAL')}{_qperk('tag', 'Плашка в профиле', 'И отдельная статистика по лиге', f'<img src="{CHIPS["q"]["src"]}" alt="QUAL" style="height: 22px; width: auto; flex-shrink: 0">')}</div>
<div style="display: {H("qlRuD")}; flex-direction: column; gap: 10px; padding: 13px 15px; border-radius: 18px; {_QBOX}"><div style="display: flex; align-items: baseline; justify-content: space-between; gap: 10px"><span style="{MF}; font-size: 11px; font-weight: 700; letter-spacing: 2px; color: {_Q1}">СТАНДАРТ НА 30 ДНЕЙ</span></div>
<div style="display: flex; gap: 10px"><div style="flex: 1 1 0; display: flex; flex-direction: column; gap: 1px"><span style="{SA}; font-size: 26px; line-height: 1; color: #FFFFFF">20</span><span style="font-size: 12px; color: rgba(255,255,255,0.55)">игр в QUAL</span></div><div style="flex: 1.500 1 0; display: flex; flex-direction: column; gap: 1px"><span style="{SA}; font-size: 26px; line-height: 1; color: #FFFFFF">от 0.90</span><span style="font-size: 12px; color: rgba(255,255,255,0.55)">средний рейтинг за эти игры</span></div></div>{_QRULE}</div></div>
<button type="button" onClick="{H("qlBuy")}" style="{GOLD_BTN}; flex-shrink: 0; background: linear-gradient(180deg, {_Q1}, rgb(226 160 20)); color: {_QT}; box-shadow: 0 8px 26px rgb(255 180 40 / 0.3)">{H("qlBuyL")}<span style="display: {H("qlBuyD")}; line-height: 0">{SH_STAR(15)}</span></button>
</div></div>'''
OVERLAYS = OVERLAYS + "\n" + QUAL_SHEET

# ---------- play: the league is picked with two cards ----------
def _q_lg(i, kind, name):
    p = 'lgP' + str(i)
    return (f'<button type="button" onClick="{H(p + "Go")}" aria-pressed="{H(p + "A")}" style="flex: 1 1 0; min-width: 0; display: flex; align-items: center; gap: 10px; padding: 11px 12px; border-radius: 16px; border: 1px solid {H(p + "B")}; background: {H(p + "G")}; text-align: left; font-family: inherit; color: inherit"><span style="line-height: 0; opacity: {H(p + "O")}">{league(kind, 32, False)}</span>'
            f'<span style="min-width: 0; display: flex; flex-direction: column; gap: 2px"><span style="{FC}; font-size: 15px; font-weight: 700; letter-spacing: 1.2px; color: {H(p + "C")}">{name}</span><span style="font-size: 12px; color: rgba(255,255,255,0.55); white-space: nowrap">{H(p + "S")}</span></span></button>')
PL_LGS = f'<div style="display: {H("lgPD")}; gap: 10px">{_q_lg(0, "default", "DEFAULT")}{_q_lg(1, "qual", "QUAL")}</div>'

# ---------- logic ----------
_QDAY = 864e5
STATE_ADD = STATE_ADD + " qlO: false, qp: false, plLg: '', tpQ: null, tpQN: [], pfq: '', pts: '', ptF: '',"
_ca = "ach: false, achS: '', achU: null }; }"; assert JS_ADD.count(_ca) == 1
JS_ADD = JS_ADD.replace(_ca, "ach: false, achS: '', achU: null, pts: '' }; }", 1)
JS_ADD = JS_ADD + "\nQLVURL = " + _pj.dumps(QLVURL) + ";\n" + r"""
/* ---------- the Qual League ---------- */
/* my league data: from the server; in the design canvas a made-up player */
qOf_(s) { const q = s.meR && s.meR.q; if (q) return q.on ? q : null; if (typeof window !== 'undefined' && window.__clutchLive || (s.mySt || '').indexOf('q') < 0) return null; if (!this.qDm_) { const n = Date.now(), D = 864e5, M = ['Province', 'Rust', 'Sandstone', 'Dune', 'Breeze'];
    const H = Array.from({ length: 14 }, (_, i) => ({ id: 214 - i * 3, map: M[i % 5], win: i % 3 !== 1, k: 15 + (i * 5) % 11, a: 3 + i % 5, d: 12 + (i * 3) % 7, before: 0, after: 0, at: n - i * 0.8 * D, cal: false })); let e = 1000; const C = []; H.slice().reverse().forEach((m, i) => { m.before = e; e += m.win ? 24 + i % 5 : -(18 + i % 6); m.after = e; C.push([m.at, e]); });
    this.qDm_ = { on: true, fpl: false, until: n + 18 * D, std: { from: n - 12 * D, end: n + 18 * D, games: 14, need: 20, rate: 1.06, min: 0.9, ok: false }, elo: e, played: 14, wins: H.filter(m => m.win).length, kills: H.reduce((x, m) => x + m.k, 0), deaths: H.reduce((x, m) => x + m.d, 0), assists: 60, rate: 1.06, rank: 4, ranked: 31, toNext: 22, hist: H, chart: C, maps: M.map((m, i) => ({ m, n: 3 - (i > 3 ? 1 : 0), w: 2 - i % 2, k: 52 - i * 3, d: 41 })) }; } return this.qDm_; }
/* the same shape as my Default numbers, for the screens that show them */
qR_(q) { return { q: true, elo: q.elo, played: q.played, wins: q.wins, kills: q.kills, deaths: q.deaths, hist: q.hist || [], chart: q.chart || [], maps: q.maps || [], rank: q.rank, ranked: q.ranked, toNext: q.toNext }; }
qlOpen = () => { if (this.state.phase !== 5) return; this.click(); this.setState({ qlO: true }); };
qlX = () => { this.click(); this.setState({ qlO: false }); };
qlBuy = () => { if (this.qOf_(this.state)) { this.setState({ plLg: 'q', qlO: false }); this.plOpen(); if (this.LS) this.later_(() => this.liveApply_(this.LS), 0); return; } this.buy_('ql30', {}); };
qpSet_(on) { if (!!this.state.qp === on) return; this.click(); this.setState({ qp: on }); }
lgSet_(x) { const s = this.state; if ((s.plLg || '') === x) return; if (this.LS && this.LS.lobby) { this.click(); this.showToast('Сначала выйди из лобби'); return; } this.click(); this.setState({ plLg: x }); if (this.LS) this.later_(() => this.liveApply_(this.LS), 0); }
qDm2_(t) { const d = new Date(t), p = x => String(x).padStart(2, '0'); return p(d.getDate()) + '.' + p(d.getMonth() + 1); }
"""
# my Default numbers or the league's, by what is open
_psw("  const v = {}, R = s.meR || { elo: 1000, played: 0, wins: 0, kills: 0, deaths: 0, hist: [] }, pl = R.played || 0, cal = pl < 10;", "  const v = {}, R = R0 || { elo: 1000, played: 0, wins: 0, kills: 0, deaths: 0, hist: [] }, pl = R.played || 0, cal = pl < 10;")
_psw("meVals(s) {\n", r"""meVals(s) { const q = this.qOf_(s), v = this.meVals0_(s, q && s.qp ? this.qR_(q) : s.meR); if ((s.rtab === 1) === !!(q && s.qp)) return v;
  const w = this.meVals0_(s, s.rtab === 1 ? this.qR_(q || { elo: 1000, played: 0 }) : s.meR); Object.keys(w).forEach(k => { if (k.indexOf('mr') === 0) v[k] = w[k]; }); return v; }
meVals0_(s, R0) {
""")
_psw("else { v.mrTa = ''; v.mrTb = rk === 1 ? 'Ты первый' : '';", "else { v.mrTa = ''; v.mrTb = rk === 1 ? 'Ты первый' : '';")
# without the league: how to get in, not «calibration 0/10»
_psw("v.mrTc = ' — место после '; v.mrTd = '10 матчей'; }", "v.mrTc = ' — место после '; v.mrTd = '10 матчей'; if (R.q && !this.qOf_(s)) { v.mrTa = 'QUAL открывается в магазине'; v.mrTb = v.mrTc = v.mrTd = ''; v.mrBarW = '0%'; } }")
_psw("meSt_() { const R = this.state.meR || {}, pl", "meSt_() { const q = this.state.plLg === 'q' ? this.qOf_(this.state) : null, R = q ? this.qR_(q) : this.state.meR || {}, pl")
# level badges of the league
_psw("  const CAL = this.LVCAL || NOI,", "  const LQ = this.QLVURL || LU, LP = s.plLg === 'q' ? LQ : LU, LB = { meh: s.qp && this.qOf_(s) ? LQ : LU, mrh: s.rtab === 1 ? LQ : LU, pfh: s.pfq && s.pfq === s.pf ? LQ : LU };\n  const CAL = this.LVCAL || NOI,")
_psw("v[k + 'LI'] = ok ? LU[n - 1] : (cal ? CAL : NOI);", "v[k + 'LI'] = ok ? LP[n - 1] : (cal ? CAL : NOI);")
_psw("v[p + 'I'] = ok ? LU[n - 1] : (cal ? CAL : NOI);", "v[p + 'I'] = ok ? LB[p][n - 1] : (cal ? CAL : NOI);")
_psw("L: this.LVURL[this.lvOf_(p.elo) - 1],", "L: (this.state.rtab === 1 ? this.QLVURL : this.LVURL)[this.lvOf_(p.elo) - 1],")
# rating: the tab QUAL
_psw("rt1 = () => { this.click(); this.showToast('Рейтинг Qual откроется вместе с лигой Qual'); };", "rt1 = () => { if (this.state.rtab === 1) return; this.click(); this.setState({ rtab: 1, tpFull: false }); this.tpLoad_(); };")
_psw("if (this.state.rtab === 0) return; this.click(); this.setState({ rtab: 0 }); };", "if (this.state.rtab === 0) return; this.click(); this.setState({ rtab: 0, tpFull: false }); this.tpLoad_(); };")
_psw("tpLoad_() { this.srv_('top').then(r => { if (!r || !r.ok) { if (!this.state.tpS) this.setState({ tpS: false }); return; }", "tpLoad_() { const q = this.state.rtab === 1, K = q ? 'tpQ' : 'tpS', N = q ? 'tpQN' : 'tpNear'; this.srv_(q ? 'top?lg=q' : 'top').then(r => { if (!r || !r.ok) { if (!this.state[K]) this.setState({ [K]: false }); return; }")
_psw("if (/^u/.test(p.key)) RU[p.key] = p; }); this.tmV_ = null; this.setState({ tpS: r.list || [], tpNear: r.near || [] }); }); }", "if (/^u/.test(p.key)) RU[p.key] = p.base || p; }); this.tmV_ = null; this.setState({ [K]: r.list || [], [N]: r.near || [] }); }); }")
_psw("  const T = s.tpS || [], SZ = [78, 62, 62];", "  const TQ = s.rtab === 1, TS = TQ ? s.tpQ : s.tpS, TN = TQ ? s.tpQN : s.tpNear, T = TS || [], SZ = [78, 62, 62];")
_psw("nr = s.tpNear && s.tpNear.length ? s.tpNear : mi >= end", "nr = TN && TN.length ? TN : mi >= end")
_psw("v.tpET = s.tpS === null ? 'Загружаем…' : s.tpS === false ? 'Нет связи с сервером' : 'В рейтинге пока никого'; v.tpES = s.tpS && !T.length ? 'Сюда попадают игроки, которые прошли калибровку — 10 матчей' : '';", "v.tpET = TS === null ? 'Загружаем…' : TS === false ? 'Нет связи с сервером' : 'В рейтинге пока никого'; v.tpES = TS && !T.length ? (TQ ? 'Сюда попадают игроки QUAL, которые прошли калибровку лиги — 10 матчей' : 'Сюда попадают игроки, которые прошли калибровку — 10 матчей') : '';")
_psw("  if (path === 'top') {", "  if (path === 'top?lg=q') return this.srv_('top').then(r => ({ ok: true, near: [], list: r.list.filter((p, i) => i % 2 === 0).map((p, i) => Object.assign({}, p, { n: i + 1, elo: 2140 - i * 131 })) }));\n  if (path === 'top') {")
# lobbies: only the open league, with the league's ELO
_psw("  const s = this.state, me = S.me, P = S.people || {}, nick", "  const s = this.state, me = S.me, lg = S.lobby ? S.lobby.lg || '' : S.ql ? s.plLg || '' : '', P0 = S.people || {}, P = lg ? {} : P0; if (lg) Object.keys(P0).forEach(k => { P[k] = P0[k].q ? Object.assign({}, P0[k], P0[k].q) : P0[k]; });\n  const nick")
_psw("  const lobs = (S.lobbies || []).map(", "  const lobs = (S.lobbies || []).filter(l => (l.lg || '') === lg).map(")
_psw("  const up = { lvIn: (S.invites || [])", "  const up = { plLg: lg, lvIn: (S.invites || [])")
_i = JS_ADD.index("\nLVE = {") + len("\nLVE = {")
JS_ADD = JS_ADD[:_i] + '"no_qual": "Это лобби QUAL: вход открывается в магазине", "mate_qual": "В твоей пати не у всех есть QUAL", ' + JS_ADD[_i:]
_psw("v.plLgS = 'Твоя лига · Qual и FPL откроются по ELO';", "v.plLgS = 'Твоя лига · QUAL открывается в магазине';")
# another player's page
_psw("this.setState({ ppg: { key: k, hist: r.hist || [], avg: r.avg } }); }); }", "this.setState({ ppg: { key: k, hist: r.hist || [], avg: r.avg, q: r.q || null, pts: r.pts || null } }); }); }")
_psw("this.setState({ pf: r, ppg: null });", "this.setState({ pf: r, ppg: null, pfq: '' });")
_psw("    /* party invite right from the page */", "    if (s.pfq === r && G && G.q) this.pfQ_(v, G.q);\n    /* party invite right from the page */")
# the purchase
_psw("SHE = { ", "SHE = { has_qual: 'QUAL у тебя уже открыта', ")
_psw("  else if (item.indexOf('pr') === 0) { const u", "  else if (item === 'ql30') { const n = Date.now(), end = n + 30 * D; this.setState({ qlO: false, qp: true, mySt: (s.mySt || '').replace('q', '') + 'q', meR: Object.assign({}, s.meR || {}, { q: { elo: 1000, played: 0, wins: 0, kills: 0, deaths: 0, rate: 0, hist: [], ...((s.meR || {}).q || {}), on: true, fpl: false, until: end, std: { from: n, end, games: 0, need: 20, rate: 0, min: 0.9, ok: false } } }) }); }\n  else if (item.indexOf('pr') === 0) { const u")
_psw("[item] || (item.indexOf('pr') === 0 ? 'Premium", "[item] || (item === 'ql30' ? 'QUAL открыта на 30 дней. Стандарт в твоём профиле' : item.indexOf('pr') === 0 ? 'Premium")
_psw("  add('премиум premium прем подписка',", "  add('квал квалы qual лига квалификация', 'QUAL Лига', 'Высшая лига', '', '★', this.qlOpen);\n  add('премиум premium прем подписка',")
_psw("'pr30', 'pr90', 'pr180'].map(", "'pr30', 'pr90', 'pr180', 'ql30'].map(")
_psw("stars: Object.assign({ pr30: 100,", "stars: Object.assign({ ql30: 300, pr30: 100,")
_psw("pr180: 'Premium · 180 дн.' };", "pr180: 'Premium · 180 дн.', ql30: 'QUAL Лига · 30 дн.' };")

RENDER_FN = RENDER_FN + r"""
/* another player's numbers in the league instead of Default */
pfQ_(v, q) { const L = this.lvOf_(q.elo), SH = this.FUSH[String(L)], H = (q.hist || []).slice(0, 5), pl = q.played || 0; v.pfhLt = SH[0]; v.pfhMd = SH[1]; v.pfhDk = SH[2]; v.pfhGl = SH[1] + '66'; v.pfhN = String(L); v.pfLvA = 'QUAL, уровень ' + L; v.pfLvL = 'УРОВЕНЬ'; v.pfLvT = 'Уровень ' + L; v.pfElo = String(q.elo);
  if (L < 10) { const lo = this.LVF[L - 1], hi = this.LVF[L]; v.pfBarW = Math.max(4, Math.min(100, Math.round((q.elo - lo) / (hi - lo) * 100))) + '%'; v.pfBarT = 'До ' + (L + 1) + ' уровня — ' + (hi - q.elo) + ' ELO'; } else { v.pfBarW = '100%'; v.pfBarT = 'Максимальный уровень'; }
  if (pl < 10) { const C = this.FUSH['1']; v.pfhLt = C[0]; v.pfhMd = C[1]; v.pfhDk = C[2]; v.pfhGl = 'rgba(0,0,0,0)'; v.pfhN = '?'; v.pfLvA = 'QUAL, калибровка'; v.pfLvL = 'КАЛИБРОВКА'; v.pfLvT = 'Калибровка'; v.pfElo = '—'; v.pfBarW = '0%'; v.pfBarT = 'Калибровка QUAL: ' + pl + '/10'; }
  v.pfMt = String(pl); v.pfWr = pl ? Math.round((q.wins || 0) / pl * 100) + '%' : '—'; v.pfKd = q.kills || q.deaths ? (q.kills / Math.max(1, q.deaths)).toFixed(2) : '—'; v.pfAvg = pl ? (q.kills / pl).toFixed(1) : '—';
  v.pfMD = H.length ? 'flex' : 'none'; v.pfNoMD = H.length ? 'none' : 'flex'; v.pfNoMT = 'В QUAL матчей пока нет'; v.pfNoMS = '';
  for (let j = 0; j < 5; j++) { const m = H[j], k = 'pm' + j; v[k + 'D'] = m ? 'flex' : 'none'; if (!m) continue; const d = m.after - m.before; v[k + 'R'] = m.win ? 'W' : 'L'; v[k + 'RC'] = m.win ? '#2BD46A' : '#FF3B45'; v[k + 'RB'] = m.win ? 'rgba(43,212,106,0.12)' : 'rgba(255,59,69,0.12)'; v[k + 'Map'] = m.map || '—'; v[k + 'Kd'] = 'K/A/D ' + m.k + '/' + m.a + '/' + m.d; v[k + 'T'] = this.frAgo_(m.at); v[k + 'Sc'] = '#' + m.id; v[k + 'E'] = (d > 0 ? '+' : d < 0 ? '−' : '') + (m.cal ? '?' : Math.abs(d)); v[k + 'EC'] = d >= 0 ? '#2BD46A' : '#FF3B45'; } }
qualVals(s) { const v = {}, q = this.qOf_(s), f = this.fmt.bind(this), now = Date.now(), P = s.shPr || {}, price = P.ql30 || 300, G = '#2BD46A', Y = 'rgb(250 193 44)', R = 'rgb(255 107 114)', days = t => Math.max(0, Math.ceil((t - now) / 864e5));
  // the league button on my profile and on another player's page (null = not shown)
  const sw = (p, has, on, go) => { v[p + 'LgD'] = has === null ? 'none' : 'flex'; const k = !has, g = k || on; v[p + 'LgGo'] = go; v[p + 'LgS'] = k ? 'ОТКРЫТЬ' : 'ЛИГА'; v[p + 'LgT'] = g ? 'QUAL' : 'DEFAULT'; v[p + 'LgA'] = k ? 'Открыть QUAL Лигу' : 'Лига ' + v[p + 'LgT'] + ', переключить'; v[p + 'LgI0'] = g ? 'none' : 'block'; v[p + 'LgI1'] = g ? 'block' : 'none'; v[p + 'LgK'] = k ? 'flex' : 'none'; v[p + 'LgB'] = k ? 'rgba(255,255,255,0.12)' : on ? 'rgb(250 193 44 / 0.6)' : 'rgb(174 183 200 / 0.45)'; v[p + 'LgG'] = k ? 'rgba(20,20,22,0.8)' : on ? 'rgb(48 36 10 / 0.9)' : 'rgb(28 30 36 / 0.9)'; };
  const r = String(s.pf || ''), Gp = r && s.ppg && s.ppg.key === r ? s.ppg : null;
  sw('my', s.phase === 5 ? !!q : null, !!s.qp, q ? () => this.qpSet_(!this.state.qp) : this.qlOpen); sw('pf', Gp && Gp.q ? true : null, s.pfq === r, () => { this.click(); this.setState({ pfq: this.state.pfq === r ? '' : r }); });
  // the standard
  const S = q && q.std, fpl = q && q.fpl; v.qsD = S ? 'flex' : 'none'; v.qsT = fpl ? 'навсегда' : S ? 'до ' + this.qDm2_(S.end) + ' · ' + days(S.end) + ' дн.' : '';
  const g = S ? S.games : 0, need = S ? S.need : 20, rt = S ? S.rate : 0, mn = S ? S.min : 0.9, rOk = Math.round(rt * 100) >= Math.round(mn * 100);
  v.qsG = String(g); v.qsN = '/ ' + need; v.qsGW = Math.min(100, Math.round(g / need * 100)) + '%'; v.qsGC = g >= need ? G : Y; v.qsR = g ? rt.toFixed(2) : '—'; v.qsM = '/ ' + mn.toFixed(2); v.qsRW = g ? Math.max(3, Math.min(100, Math.round(rt / mn * 50))) + '%' : '0%'; v.qsRC = rOk ? G : R;
  const left = need - g, w = left % 10 === 1 && left % 100 !== 11 ? 'игра' : [2, 3, 4].includes(left % 10) && ![12, 13, 14].includes(left % 100) ? 'игры' : 'игр';
  v.qsS = fpl ? 'С FPL стандарт не нужен' : !S ? '' : S.from > now ? 'Отсчёт начнётся ' + this.qDm2_(S.from) : S.ok ? 'Выполнен: следующие 30 дней бесплатно' : g >= need ? 'Игр хватает, подними рейтинг до ' + mn.toFixed(2) : (left % 10 === 1 && left % 100 !== 11 ? 'Осталась ' : 'Осталось ') + left + ' ' + w + (g && !rOk ? ', рейтинг ниже нормы' : '');
  v.qsSC = fpl || (S && S.ok) ? G : g && !rOk ? R : 'rgba(255,255,255,0.7)';
  v.myStdD = q && s.qp && s.phase === 5 ? 'flex' : 'none'; v.qlStD = q ? 'flex' : 'none'; v.qlRuD = fpl ? 'none' : 'flex';
  // the sheet and the shop card
  const busy = s.shBusy === 'ql30'; v.qlPe = s.qlO ? 'auto' : 'none'; v.qlOp = s.qlO ? 1 : 0; v.qlY = s.qlO ? '0%' : '105%'; v.qlX = this.qlX; v.qlOpen = this.qlOpen; v.qlBuy = this.qlBuy;
  v.qlSub = fpl ? 'Открыта навсегда вместе с FPL' : q ? 'Открыта до ' + this.dmy_(q.until) : 'Высшая лига Clutch Faceit'; v.qlSubC = q ? G : 'rgba(255,255,255,0.6)';
  v.qlBuyL = busy ? 'ОПЛАТА…' : q ? 'ИГРАТЬ В QUAL' : 'КУПИТЬ · ' + f(price); v.qlBuyD = busy || q ? 'none' : 'block';
  v.qlcA = q ? 'none' : 'inline-flex'; v.qlcB = q ? 'inline' : 'none'; v.qlcP = f(price); v.qlcT = fpl ? 'Открыта навсегда' : q ? 'До ' + this.dmy_(q.until) : ''; v.qlcL = q ? 'ОТКРЫТА' : 'КУПИТЬ · ' + f(price); v.qlcS = q ? 'none' : 'block'; v.qlcG = q ? 'rgba(43,212,106,0.10)' : 'linear-gradient(180deg, rgb(255 214 90), rgb(226 160 20))'; v.qlcF = q ? G : 'rgb(38 26 0)'; v.qlcD = q ? '1px solid rgba(43,212,106,0.55)' : '0';
  // play: the league
  const lq = s.plLg === 'q', D = s.meR || {}, dc = (D.played || 0) < 10, ban = !!(s.mm && (!s.mm.until || s.mm.until > now)); v.lgPD = q && !ban ? 'flex' : 'none'; v.plLg1D = q && !ban ? 'none' : 'flex';
  [['lgP0', !lq, dc ? 'Калибровка ' + Math.min(D.played || 0, 10) + '/10' : (D.elo || 1000) + ' ELO', ''], ['lgP1', lq, !q ? '' : (q.played || 0) < 10 ? 'Калибровка ' + (q.played || 0) + '/10' : q.elo + ' ELO', 'q']].forEach(([p, a, t, x], i) => { v[p + 'Go'] = () => this.lgSet_(x); v[p + 'A'] = a ? 'true' : 'false'; v[p + 'S'] = t; v[p + 'B'] = a ? (i ? 'rgb(250 193 44 / 0.65)' : 'rgb(174 183 200 / 0.6)') : 'rgba(255,255,255,0.08)'; v[p + 'G'] = a ? (i ? 'linear-gradient(120deg, rgb(250 193 44 / 0.18), rgb(20 20 22) 75%)' : 'linear-gradient(120deg, rgb(174 183 200 / 0.14), rgb(20 20 22) 75%)') : 'rgba(255,255,255,0.03)'; v[p + 'C'] = a ? '#FFFFFF' : 'rgba(255,255,255,0.6)'; v[p + 'O'] = a ? 1 : 0.6; });
  v.lgU = lq ? 'QUAL' : 'DEFAULT'; v.lgN = lq ? 'Qual' : 'Default'; v.lgDD = lq ? 'none' : 'inline-flex'; v.lgQD = lq ? 'inline-flex' : 'none';
  return v; }
"""
RENDER_ADD = RENDER_ADD + " ...this.qualVals(s),"

def QUAL_PATCH(s):
    x0, x1 = s.index('<x-dc>'), s.index('</x-dc>'); h = s[x0:x1]
    def one(a, b):
        nonlocal h
        assert h.count(a) == 1, (a[:110], h.count(a)); h = h.replace(a, b, 1)
    # my profile: the standard stands first under the card, the league button in the header before the bell
    i = h.index('<div style="display: {{myPtD}};'); h = h[:i] + q_std('myStdD', _QBOX) + '\n' + h[i:]
    a = '<button type="button" onClick="{{ntOpen}}" aria-label="Уведомления" style="position: relative; width: 44px;'; i = h.index(a, h.index('opacity: {{hIcOp}}')); h = h[:i] + q_btn('my') + h[i:]
    one('>Профиль игрока</span></div>', '>Профиль игрока</span>' + q_btn('pf', '; margin-left: auto') + '</div>')
    # play
    a = '<div style="display: flex; align-items: center; gap: 10px; padding: 12px 14px; border-radius: 16px;'; i = h.rindex(a, 0, h.index('{{plLgT}}')); h = h[:i] + PL_LGS + h[i:].replace('<div style="display: flex;', '<div style="display: {{plLg1D}};', 1)
    one('>ЛОББИ · DEFAULT<', '>ЛОББИ · {{lgU}}<'); one('>DEFAULT · 10 ИГРОКОВ<', '>{{lgU}} · 10 ИГРОКОВ<'); one('>Default · RU · {{bnDate}} · BO1<', '>{{lgN}} · RU · {{bnDate}} · BO1<'); one('>DEFAULT · ДРАФТ ЗАВЕРШЁН<', '>{{lgU}} · ДРАФТ ЗАВЕРШЁН<')
    one('>RU · Default · BO1 · 5v5<', '>RU · {{lgN}} · BO1 · 5v5<'); one('>5×5 · DEFAULT · СЕЗОН 1<', '>5×5 · {{lgU}} · СЕЗОН 1<'); one('</span>DEFAULT · 5×5 · Лобби #{{lbId}}</span>', '</span>{{lgU}} · 5×5 · Лобби #{{lbId}}</span>')
    i = h.index('>DEFAULT</span>', h.index('background: #FF5500; color: #0B0B0C; white-space: nowrap">DEFAULT<') - 5); h = h[:i] + '>{{lgU}}</span>' + h[i + len('>DEFAULT</span>'):]
    # the badge of the league in the match room
    i = h.index('>5×5 · {{lgU}} · СЕЗОН 1<'); a = h.rindex('<span role="img" aria-label="Лига DEFAULT"', 0, i); b = _bal_end(h, a, 'span')
    h = h[:a] + '<span style="display: {{lgDD}}; line-height: 0">' + h[a:b] + '</span><span style="display: {{lgQD}}; line-height: 0">' + league('qual', 18, False) + '</span>' + h[b:]
    # the shop card
    i = h.index('>QUAL LEAGUE</span>'); a = h.index('<span', i + 5); b = h.index('</span>', a) + 7
    h = h[:a] + (f'<span style="display: {{{{qlcA}}}}; align-items: center; gap: 4px; font-size: 13px; color: rgba(255,255,255,0.6)"><b style="{SA}; font-size: 16px; color: {_Q1}">{{{{qlcP}}}}</b>{SH_STAR(13, _Q1)} за 30 дней</span><span style="display: {{{{qlcB}}}}; font-size: 13px; color: #2BD46A; font-weight: 700">{{{{qlcT}}}}</span>') + h[b:]
    for old, new in (('Лига сильнейших игроков', 'Свои лобби и соперники'), ('Отдельный рейтинг', 'Свой ELO, уровень и топ'), ('Турниры с призами', 'Выполнил стандарт: месяц бесплатно')):
        j = h.index(old, i); h = h[:j] + new + h[j + len(old):]
    j = h.index('КУПЛЕНО</div>', i); a = h.rindex('<div style="height: 42px;', 0, j); b = j + len('КУПЛЕНО</div>')
    h = h[:a] + (f'<button type="button" onClick="{{{{qlOpen}}}}" style="height: 42px; border-radius: 12px; border: {{{{qlcD}}}}; background: {{{{qlcG}}}}; color: {{{{qlcF}}}}; {FC}; font-size: 13px; font-weight: 700; letter-spacing: 1px; display: flex; align-items: center; justify-content: center; gap: 5px; padding: 0"><span>{{{{qlcL}}}}</span><span style="display: {{{{qlcS}}}}; line-height: 0">{SH_STAR(14)}</span></button>') + h[b:]
    return s[:x0] + h + s[x1:]
