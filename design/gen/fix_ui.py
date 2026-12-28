# Fixes of 22.12: the real player rating (podium + top 100), complaints from the match room, shop search,
# pictures in the match chat, another player's last matches, party invites from a player's page, coins for friends.
# Exec'd last in friends_ui.py (after ach_ui.py); FIX_PATCH works on the finished screen in build_app.py.
import re as _xre, json as _xj

# ---------- rating ----------
def _tp_av(sz, r, p):
    """Avatar box with the frame; p = hole prefix ('tp0' or 'c.')."""
    return (f'<div style="position: relative; width: {sz}px; height: {sz}px; flex-shrink: 0"><div style="position: absolute; inset: 0; border-radius: {H(p + "AvR")}; overflow: hidden; background: #0B0B0C; display: flex; align-items: center; justify-content: center">'
            f'<img src="{LOGO}" alt="" style="position: absolute; left: 50%; top: 50%; width: {round(sz * .85)}px; height: {round(sz * .85)}px; transform: translate(-50%, -50%); mix-blend-mode: screen; opacity: 0.45"><span style="position: relative; {FC}; font-size: {round(sz * .56)}px; font-weight: 700; line-height: 1; color: #8E8E95">?</span>'
            f'<img src="{H(p + "Av")}" alt="" style="display: {H(p + "AvD")}; position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover"></div>'
            f'<img src="{H(p + "Fr")}" alt="" style="display: {H(p + "FrD")}; position: absolute; left: {H(p + "FrL")}; top: {H(p + "FrT")}; width: {H(p + "FrW")}; height: {H(p + "FrW")}; pointer-events: none"></div>')

def _tp_nick(p, fs):
    return (f'<span style="{FC}; font-size: {fs}px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%"><span class="{H(p + "TNc")}" style="display: {H(p + "TD")}; margin-right: 0.28em">{H(p + "T")}</span><span class="{H(p + "Nc")}">{H(p + "N")}</span></span>')

TP_AV = {0: 78, 1: 62, 2: 62}
def tp_pod(i):
    _, fl, h, bd, sh, sth, stg, stf, stgl, num, top = CL_POD[i]
    p = f'tp{i}'; dl = ['0s', '-2.4s', '-4.7s'][i]
    return f"""<div style="flex: {fl}; min-width: 0; display: flex; flex-direction: column; gap: 12px; position: relative">
<button type="button" class="podf" onClick="{H(p + "Go")}" style="--lift: {'-11px' if i == 0 else '-8px'}; animation-delay: {dl}; position: relative; width: 100%; height: {h}px; border-radius: 22px; overflow: hidden; background: radial-gradient(ellipse 90% 55% at 50% 0%, {top}, rgba(0,0,0,0) 70%), linear-gradient(180deg, #17171B, #0E0E10); border: 1px solid {bd}; box-shadow: {sh}inset 0 1px 0 rgba(255,255,255,0.14); display: flex; flex-direction: column; align-items: center; justify-content: flex-end; padding: 0 8px 12px; box-sizing: border-box; font-family: inherit; color: inherit">
<img src="{H(p + "Bn")}" alt="" aria-hidden="true" style="display: {H(p + "BnD")}; position: absolute; left: 0; top: 0; width: 100%; height: 120px; object-fit: cover; object-position: {H(p + "BnP")} center; -webkit-mask-image: linear-gradient(180deg, #000 50%, transparent); mask-image: linear-gradient(180deg, #000 50%, transparent)"><div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(10,10,12,0), rgba(10,10,12,0.35) 45%, rgba(10,10,12,0.95) 80%)"></div>
{CL_CROWN if i == 0 else ''}<div style="position: absolute; top: {50 if i == 0 else 30}px; left: 50%; transform: translateX(-50%)">{_tp_av(TP_AV[i], 16 if i == 0 else 12, p)}</div>
<div style="position: relative; display: flex; justify-content: center; max-width: 100%">{_tp_nick(p, 14 if i == 0 else 12.5)}</div>
<div style="position: relative; display: {H(p + "ED")}; align-items: center; gap: 6px; margin-top: 6px"><img src="{H(p + "L")}" alt="" style="width: 33px; height: 33px; object-fit: contain"><span style="font-family: 'Saira Condensed', sans-serif; font-weight: 800; font-size: {28 if i == 0 else 22}px; color: #FFFFFF; line-height: 1">{H(p + "E")}</span></div>
<span style="position: relative; font-size: 10.5px; color: rgba(255,255,255,0.6); margin-top: 4px; white-space: nowrap"><b style="color: #2BD46A">{H(p + "Kd")}</b>{H(p + "S")}</span></button>
<div style="position: relative; height: {sth}px; border-radius: 12px 12px 6px 6px; background: {stg}; box-shadow: inset 0 2px 0 rgba(255,255,255,0.55), inset 0 -6px 12px rgba(0,0,0,0.25), 0 10px 26px rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center"><span style="font-family: 'Russo One', 'Chakra Petch', sans-serif; font-size: {stf}px; color: rgba(0,0,0,0.38); text-shadow: 0 1px 0 rgba(255,255,255,0.5)">{num}</span><span class="podg" aria-hidden="true" style="position: absolute; left: 4%; right: 4%; top: -16px; height: 22px; border-radius: 50%; background: radial-gradient(ellipse at center, {stgl}, rgba(0,0,0,0) 70%); animation-delay: {dl}; pointer-events: none"></span><span class="pods" aria-hidden="true" style="position: absolute; left: 14%; right: 14%; top: -5px; height: 12px; border-radius: 50%; background: radial-gradient(ellipse at center, rgba(0,0,0,0.6), rgba(0,0,0,0) 72%); animation-delay: {dl}; pointer-events: none"></span></div></div>"""

TP_ROW = f"""<button type="button" onClick="{H("c.go")}" style="position: relative; overflow: hidden; width: 100%; border-radius: 16px; background: {H("c.bg")}; border: 1px solid {H("c.bd")}; box-shadow: inset 0 1px 0 rgba(255,255,255,0.05); display: flex; align-items: center; gap: 10px; padding: 14px 12px 14px 8px; text-align: left; font-family: inherit; color: inherit">
<img loading="lazy" src="{H("c.Bn")}" alt="" aria-hidden="true" style="display: {H("c.BnD")}; position: absolute; right: 0; top: 0; width: 66%; height: 100%; object-fit: cover; object-position: {H("c.BnP")} center; opacity: 0.42; -webkit-mask-image: linear-gradient(270deg, #000 35%, transparent); mask-image: linear-gradient(270deg, #000 35%, transparent)">
<span style="position: relative; width: 30px; flex-shrink: 0; text-align: center; font-family: 'Saira Condensed', sans-serif; font-weight: 800; font-size: 20px; color: rgba(255,255,255,0.6)">{H("c.n")}</span>
<span style="position: relative; z-index: 1; margin: 0 9px 0 5px; display: block">{_tp_av(40, 8, "c.")}</span>
<span style="position: relative; flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px"><span style="display: flex; align-items: center; gap: 6px; min-width: 0">{_tp_nick("c.", 15)}<span style="display: {H("c.meD")}; flex-shrink: 0; padding: 1px 6px; border-radius: 6px; background: #FF5500; color: #0B0B0C; {FC}; font-size: 10px; font-weight: 700">ТЫ</span></span>
<span style="font-size: 11px; color: rgba(255,255,255,0.6); white-space: nowrap; overflow: hidden; text-overflow: ellipsis">K/D <b style="color: #FFFFFF">{H("c.Kd")}</b> · AVG <b style="color: #FFFFFF">{H("c.avg")}</b></span></span>
<img src="{H("c.L")}" alt="" style="position: relative; width: 36px; height: 36px; object-fit: contain; flex-shrink: 0">
<span style="position: relative; width: 50px; flex-shrink: 0; display: flex; flex-direction: column; align-items: flex-end; gap: 2px; text-shadow: 0 1px 3px rgba(0,0,0,0.95), 0 0 9px rgba(0,0,0,0.85)"><span style="font-family: 'Saira Condensed', sans-serif; font-weight: 800; font-size: 21px; line-height: 1; color: #FFFFFF">{H("c.E")}</span><span style="font-family: 'JetBrains Mono', monospace; font-size: 10px; font-weight: 700; color: {H("c.wc")}">{H("c.wr")}% WR</span></span></button>"""
_TP_SEP = '<div style="display: {{tpNrD}}; align-items: center; justify-content: center; gap: 10px; padding: 6px 0"><span style="flex: 1; height: 1px; background: rgba(255,255,255,0.10)"></span><span style="font-family: \'JetBrains Mono\', monospace; font-size: 11px; color: rgba(255,255,255,0.4)">· · · ТВОЯ ПОЗИЦИЯ · · ·</span><span style="flex: 1; height: 1px; background: rgba(255,255,255,0.10)"></span></div>'
TP_HTML = f"""<div style="display: {H("tpD")}; align-items: flex-end; gap: 8px; margin-top: 10px">{tp_pod(1)}{tp_pod(0)}{tp_pod(2)}</div>
<div style="display: flex; flex-direction: column; gap: 8px; margin-top: 6px"><sc-for list="{H("tpL")}" as="c">{TP_ROW}</sc-for>{_TP_SEP}<sc-for list="{H("tpNr")}" as="c">{TP_ROW}</sc-for></div>
<div style="display: {H("tpED")}; flex-direction: column; align-items: center; gap: 6px; padding: 34px 16px; text-align: center; border-radius: 20px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08)"><span style="{FC}; font-size: 16px; font-weight: 700; color: rgba(255,255,255,0.75)">{H("tpET")}</span><span style="font-size: 13px; line-height: 1.5; color: rgba(255,255,255,0.45)">{H("tpES")}</span></div>
<button type="button" onClick="{H("tpAll")}" style="display: {H("tpAllD")}; height: 56px; border-radius: 18px; border: 1px solid rgba(255,255,255,0.10); background: linear-gradient(180deg, rgba(255,255,255,0.07), rgba(255,255,255,0.02)); box-shadow: inset 0 1px 0 rgba(255,255,255,0.10); color: #FFFFFF; {FC}; font-size: 15px; font-weight: 700; letter-spacing: 2px">{H("tpAllT")}</button>"""

# ---------- complaint sheet ----------
RP_R = [("cheat", "Читы"), ("ruin", "Руин игры"), ("noshow", "Не зашёл в лобби"), ("toxic", "Оскорбления"), ("other", "Другое")]
_RP_BODY = f'''<div style="display: flex; align-items: center; justify-content: space-between; gap: 12px"><div style="min-width: 0; display: flex; flex-direction: column; gap: 2px"><span style="{FC}; font-size: 22px; font-weight: 700; color: #FFFFFF">Жалоба на игрока</span><span style="font-size: 13px; color: rgba(255,255,255,0.55); white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("rpN")}</span></div>
<button type="button" onClick="{H("rpX")}" aria-label="Закрыть" style="width: 40px; height: 40px; flex-shrink: 0; border-radius: 12px; border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.04); color: #FFFFFF; font-size: 17px; padding: 0">✕</button></div>
<div style="display: flex; flex-wrap: wrap; gap: 8px">''' + ''.join(
    f'<button type="button" onClick="{H("rpG_" + k)}" style="height: 44px; padding: 0 14px; border-radius: 13px; border: 1px solid {H("rpBd_" + k)}; background: {H("rpBg_" + k)}; color: #FFFFFF; {FC}; font-size: 14px; font-weight: 700">{t}</button>' for k, t in RP_R) + f'''</div>
<textarea value="{H("rpT")}" onChange="{H("rpIn")}" rows="3" maxlength="300" placeholder="Что случилось (необязательно)" aria-label="Комментарий к жалобе" style="width: 100%; box-sizing: border-box; padding: 12px 14px; border-radius: 14px; border: 1px solid rgba(255,255,255,0.12); background: #0D0D0F; color: #FFFFFF; font-family: inherit; font-size: 16px; line-height: 1.4; resize: none; outline: none"></textarea>
<button type="button" onClick="{H("rpGo")}" style="height: 56px; border: 0; border-radius: 16px; background: linear-gradient(180deg, #FF7A33, #FF5500); color: #0B0B0C; opacity: {H("rpOk")}; {FC}; font-size: 16px; font-weight: 700; letter-spacing: 1.5px">{H("rpL")}</button>
<span style="font-size: 12px; line-height: 1.45; color: rgba(255,255,255,0.45); text-align: center">Жалобу увидит администрация. Ответ придёт в «Ещё» → Поддержка.</span>'''
OVERLAYS = OVERLAYS + "\n" + _ma_sheet("rpPe", "rpOp", "rpY", "rpX", _RP_BODY)
# full-screen picture from the match chat
TOPLAYER = TOPLAYER + f'''\n<div role="dialog" aria-label="Картинка" onClick="{H("ivwX")}" style="position: absolute; inset: 0; z-index: 90; display: {H("ivwD")}; align-items: center; justify-content: center; background: rgba(0,0,0,0.92); padding: 16px; box-sizing: border-box"><img src="{H("ivwU")}" alt="Картинка из чата" style="max-width: 100%; max-height: 100%; object-fit: contain; border-radius: 12px"><span style="position: absolute; right: 16px; top: 16px; width: 44px; height: 44px; border-radius: 14px; background: rgba(255,255,255,0.12); color: #FFFFFF; font-size: 18px; display: flex; align-items: center; justify-content: center">✕</span></div>'''

LV_ERR2 = {"banned": "Аккаунт заблокирован", "mate_ban": "У игрока в твоей пати закрыт поиск матчей", "inv_many": "Слишком много приглашений, подожди немного",
           "inv_no": "Игрок только что отказался — попробуй через минуту", "registered": "Матч уже зарегистрирован"}
_i = JS_ADD.index("\nLVE = {") + len("\nLVE = {")
JS_ADD = JS_ADD[:_i] + _xj.dumps(LV_ERR2, ensure_ascii=False)[1:-1] + ", " + JS_ADD[_i:]

STATE_ADD = STATE_ADD + " tpS: null, tpNear: [], tpFull: false, ppg: null, rpK: '', rpNk: '', rpR: '', rpT: '', rpB: false, shQ: '', ivw: '', refC: 2000, refM: 10,"
JS_ADD = JS_ADD + r"""
/* ---------- real player rating ---------- */
tpLoad_() { this.srv_('top').then(r => { if (!r || !r.ok) { if (!this.state.tpS) this.setState({ tpS: false }); return; } const RU = this.RU = this.RU || {}; (r.list || []).concat(r.near || []).forEach(p => { if (/^u/.test(p.key)) RU[p.key] = p; }); this.tmV_ = null; this.setState({ tpS: r.list || [], tpNear: r.near || [] }); }); }
tpAll = () => { this.click(); this.setState({ tpFull: !this.state.tpFull }); };
tpGo_(p) { if (p.me) { this.setTab(0); return; } if (/^u/.test(p.key)) this.plPfOpen(p.key); }
tpItem_(p, sz) { const fi = p.fEq >= 0 && p.fEq < this.FR.length ? p.fEq : -1, bi = p.bEq >= 0 && p.bEq < this.BN.length ? p.bEq : -1, g = fi >= 0 ? this.fg(fi, sz) : ['0', '0', '0px'];
  return { n: String(p.n), N: p.nick, Nc: p.nc ? 'nc nc-' + p.nc : '', T: p.ct ? '[' + p.ct + ']' : '', TD: p.ct ? 'inline' : 'none', TNc: p.cc ? 'nc nc-' + p.cc : '', Av: p.av ? '/api/av/' + p.key : '', AvD: p.av ? 'block' : 'none', AvR: this.fr_(fi, sz, { 78: 16, 62: 12 }[sz] || 8),
    Fr: fi >= 0 ? this.FR[fi][0] : '', FrD: fi >= 0 ? 'block' : 'none', FrL: g[0], FrT: g[1], FrW: g[2], Bn: bi >= 0 ? this.BN[bi][0] : '', BnD: bi >= 0 ? 'block' : 'none', BnP: (bi >= 0 ? this.BFOC[bi] : 50) + '%',
    L: this.LVURL[this.lvOf_(p.elo) - 1], E: String(p.elo), Kd: p.kd, avg: p.avg, wr: String(p.wr), wc: p.wr >= 50 ? '#2BD46A' : '#FF6B72', meD: p.me ? 'inline' : 'none', bg: p.me ? 'linear-gradient(120deg, rgba(255,85,0,0.16), #0F0F11 60%)' : '#0F0F11', bd: p.me ? 'rgba(255,122,51,0.45)' : 'rgba(255,255,255,0.07)', go: () => this.tpGo_(p) }; }
/* ---------- complaint ---------- */
plReport(k) { this.click(); const t = this.state, m = (t.M || [])[k]; if (!m) return; if (t.mT > 0) { this.showToast('Жалобы откроются после таймера'); return; } if (m[15]) { this.showToast('Это тестовый бот'); return; }
  this.setState({ rpK: m[13] || 'demo' + k, rpNk: m[0], rpM: 0, rpR: '', rpT: '', rpB: false }); }
rpX = () => { this.click(); this.setState({ rpK: '' }); };
rpIn = (e) => this.setState({ rpT: String(e.target.value || '').slice(0, 300) });
rpGo = () => { const s = this.state; this.click(); if (s.rpB) return; if (!s.rpR) { this.showToast('Выбери причину'); return; } this.setState({ rpB: true });
  this.srv_('match/report', { k: s.rpK, reason: s.rpR, text: s.rpT, match: s.rpM || 0 }).then(r => { this.setState({ rpB: false }); if (!r || !r.ok) { this.showToast({ already: 'Ты уже жаловался на этого игрока в этом матче', no_room: 'Матч уже закрыт. Открой его в истории матчей и нажми на флажок у игрока', late: 'Жалобу можно отправить в течение 7 дней после матча', no_match: 'Матч не найден', not_yours: 'Жалобу отправляют игроки этого матча', no_player: 'Аккаунта больше нет', bot: 'Это тестовый бот', network: 'Нет связи с сервером' }[r && r.error] || 'Не отправилось, попробуй ещё раз'); if (r && r.error === 'already') { this.setState({ rpK: '' }); if (s.rpM) this.mpRepOk_(s.rpM, s.rpK); } return; }
    if (s.rpM) this.mpRepOk_(s.rpM, s.rpK); this.setState({ rpK: '' }); this.beep(660, 990, 0.15, 0.05, 'triangle'); this.showToast('Жалоба на ' + s.rpNk + ' отправлена' + (r.id ? ' · обращение #' + r.id : '')); }); };
/* ---------- pictures in the match chat ---------- */
plImgF = (e) => { const f = e.target.files && e.target.files[0]; if (!f || this.imgB_) return; if (f.size > 20e6) { this.showToast('Файл слишком большой'); return; } const url = URL.createObjectURL(f); try { e.target.value = ''; } catch (x) {}
  const img = new Image(); img.onerror = () => { URL.revokeObjectURL(url); this.showToast('Картинка не подошла'); };
  img.onload = () => { const K = Math.min(1, 1280 / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(img.width * K)); c.height = Math.max(1, Math.round(img.height * K)); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
    let q = 0.82, d = c.toDataURL('image/jpeg', q); while (d.length > 480000 && q > 0.35) { q -= 0.12; d = c.toDataURL('image/jpeg', q); }
    if (!this.lv_()) { this.setState({ chat: this.state.chat.concat([[this.state.nick || 'player', '', 1, d]]).slice(-6) }); return; }
    this.imgB_ = true; this.showToast('Отправляем картинку…'); this.srv_('match/img', { img: d }).then(r => { this.imgB_ = false; if (!r || !r.ok) this.showToast({ img_many: 'Не больше 10 картинок за матч', no_room: 'Матч уже закрыт', network: 'Нет связи с сервером' }[r && r.error] || 'Картинка не отправилась'); }); };
  img.src = url; };
ivwX = () => this.setState({ ivw: '' });
/* ---------- another player's page ---------- */
ppLoad_(k) { this.srv_('player?key=' + k).then(r => { if (this.state.pf !== k) return; if (!r || !r.ok) { this.setState({ ppg: { key: k, hist: [], err: 1 } }); return; } if (r.player) { this.RU = this.RU || {}; this.RU[k] = Object.assign({}, this.RU[k], r.player); } this.setState({ ppg: { key: k, hist: r.hist || [], avg: r.avg } }); }); }
/* ---------- shop search ---------- */
shQIn = (e) => this.setState({ shQ: String(e.target.value || '').slice(0, 30) });
shQX = () => { this.click(); this.setState({ shQ: '' }); };
shFind_(q) { const n = (x) => String(x).toLowerCase().replace(/ё/g, 'е'), Q = n(q).trim(), R = [], f = this.fmt.bind(this), s = this.state; if (!Q) return R;
  const add = (words, t, sub, img, ic, go) => { if (n(words + ' ' + t).indexOf(Q) >= 0) R.push({ t, sub, img: img || '', imgD: img ? 'block' : 'none', ic: ic || '', icD: img ? 'none' : 'block', go }); };
  [['смена поменять имя', 'Смена ника', 'Услуга', this.openNick], ['цветной градиентный цвет', 'Градиентный ник', 'Услуга', this.openNick], ['предупреждение варн снять разбан', 'Снятие варна', 'Услуга', this.openSrv], ['обнулить кд статистика', 'Сброс статистики', 'Услуга', this.openSrv], ['тема оформление', 'Цвет оформления', 'Тема приложения', this.moTheme]].forEach(x => { if (x[3]) add(x[0], x[1], x[2], '', '★', x[3]); });
  this.FR.forEach((x, i) => add('рамка рамки', x[1], 'Рамка · ' + (s.fOwn && s.fOwn[i] ? 'куплено' : f(x[3]) + ' монет'), x[0], '', () => { this.openFrames(); this.setState({ fSel: i }); }));
  this.BN.slice(0, this.NBS || 13).forEach((x, i) => add('баннер баннеры', x[1], 'Баннер · ' + (s.bOwn && s.bOwn[i] ? 'куплено' : f(x[3]) + ' монет'), x[0], '', () => { this.openBanners(); this.setState({ bSel: i }); }));
  this.CASES.forEach(x => add('кейс кейсы', x[1], 'Кейс · ' + f(x[2]) + ' монет', '', '▣', this.openCases));
  return R; }
"""
# demo answers for the canvas
_d = "srv_(path, body) {\n"
assert JS_ADD.count(_d) == 1
JS_ADD = JS_ADD.replace(_d, _d + r"""  if (path === 'top') { const N = ['ZeVS', 'Shadow', 'russianplug', 'quantix', 'lucid', 'Amae', 'alone', 'mysa', 'cr3yson', 'lonelyPAPA', 'Volt', 'Myth', 'Hex'], G = { 0: 'CLT', 1: 'RAGE', 4: 'NOVA', 7: 'ICE' }; return new Promise(r => setTimeout(() => r({ ok: true, near: [], list: N.map((nick, i) => ({ n: i + 1, key: 'd' + i, nick, elo: 2971 - i * 97, kd: (1.62 - i * 0.04).toFixed(2), avg: (27.4 - i * 0.6).toFixed(1), wr: 72 - i * 2, av: false, fEq: i % 4 === 3 ? -1 : (i * 3) % 10, bEq: i % 5 === 4 ? -1 : (i * 5) % 13, nc: '', ct: G[i] || '', cc: '' })) }), 200)); }
  if (path === 'match/report') return new Promise(r => setTimeout(() => r({ ok: true, id: 7 }), 300));
""", 1)
# chat rows carry the picture; the friend's coins come with the invite list
_a = "L.chat.slice(-6).map(c => [nick(c[0]), c[1], c[0] === me ? 1 : 0]);"
assert JS_ADD.count(_a) == 1
JS_ADD = JS_ADD.replace(_a, "L.chat.slice(-6).map(c => [nick(c[0]), c[1], c[0] === me ? 1 : 0, c[3] ? '/api/cimg/' + c[3] : '']);", 1)
_a = "if (r.ok) this.setState({ refLink: r.link, refI: r.invited || [] });"
assert JS_ADD.count(_a) == 1
JS_ADD = JS_ADD.replace(_a, "if (r.ok) this.setState({ refLink: r.link, refI: r.invited || [], refC: r.coins || 2000, refM: r.matches || 10 });", 1)
_a = "plPfOpen(r) { this.click(); this.swipe(); this.setState({ pf: r }); }"
assert JS_ADD.count(_a) == 1
JS_ADD = JS_ADD.replace(_a, "plPfOpen(r) { this.click(); this.swipe(); this.setState({ pf: r, ppg: null }); if (/^u/.test(String(r)) && this.ppLoad_) this.ppLoad_(r); }", 1)

RENDER_FN = RENDER_FN + r"""
fixVals(s) {
  const v = {}, f = this.fmt.bind(this);
  /* rating: fresh every 20 s while it is open */
  if (s.phase === 5 && s.tab === 1 && !s.pl && !s.more && Date.now() - (this.tpAt_ || 0) > 20000) { this.tpAt_ = Date.now(); setTimeout(() => this.tpLoad_(), 0); }
  const T = s.tpS || [], SZ = [78, 62, 62];
  for (let i = 0; i < 3; i++) { const p = T[i], k = 'tp' + i, x = p ? this.tpItem_(p, SZ[i]) : null;
    if (x) Object.keys(x).forEach(q => { v[k + q] = x[q]; }); else ['Nc', 'T', 'TNc', 'Av', 'Fr', 'Bn', 'L', 'E', 'Kd'].forEach(q => { v[k + q] = ''; });
    if (!x) { this.bdPut_(v, k, '', 4); v[k + 'N'] = 'Свободно'; v[k + 'TD'] = v[k + 'AvD'] = v[k + 'FrD'] = v[k + 'BnD'] = 'none'; v[k + 'FrL'] = v[k + 'FrT'] = v[k + 'FrW'] = '0px'; v[k + 'BnP'] = '50%'; v[k + 'AvR'] = i ? '12px' : '16px'; }
    v[k + 'ED'] = x ? 'flex' : 'none'; v[k + 'S'] = x ? ' · ' + x.avg + ' · ' + x.wr + '%' : 'место ждёт игрока'; v[k + 'Go'] = x ? x.go : () => {}; }
  v.tpD = T.length ? 'flex' : 'none'; const end = s.tpFull ? 100 : 10; v.tpL = T.slice(3, end).map(p => this.tpItem_(p, 40));
  const mi = T.findIndex(p => p.me), nr = s.tpNear && s.tpNear.length ? s.tpNear : mi >= end ? T.slice(mi - 1, mi + 2) : [];
  v.tpNr = nr.map(p => this.tpItem_(p, 40)); v.tpNrD = nr.length ? 'flex' : 'none';
  v.tpED = T.length ? 'none' : 'flex'; v.tpET = s.tpS === null ? 'Загружаем…' : s.tpS === false ? 'Нет связи с сервером' : 'В рейтинге пока никого'; v.tpES = s.tpS && !T.length ? 'Сюда попадают игроки, которые прошли калибровку — 10 матчей' : '';
  v.tpAll = this.tpAll; v.tpAllD = T.length > 10 ? 'block' : 'none'; v.tpAllT = s.tpFull ? 'СВЕРНУТЬ' : 'ПОКАЗАТЬ ЕЩЁ';
  /* complaint */
  const on = !!s.rpK; v.rpPe = on ? 'auto' : 'none'; v.rpOp = on ? 1 : 0; v.rpY = on ? '0%' : '110%'; v.rpX = this.rpX; v.rpIn = this.rpIn; v.rpGo = this.rpGo; v.rpT = s.rpT; v.rpN = s.rpNk + ' · матч #' + (s.rpM || s.mId); v.rpL = s.rpB ? 'ОТПРАВЛЯЕМ…' : 'ОТПРАВИТЬ ЖАЛОБУ'; v.rpOk = s.rpR && !s.rpB ? 1 : 0.5;
  """ + _xj.dumps([k for k, _ in RP_R]) + r""".forEach(k => { const a = s.rpR === k; v['rpG_' + k] = () => { this.click(); this.setState({ rpR: k }); }; v['rpBd_' + k] = a ? '#FF7A33' : 'rgba(255,255,255,0.12)'; v['rpBg_' + k] = a ? 'rgba(255,85,0,0.22)' : 'rgba(255,255,255,0.04)'; });
  /* chat pictures */
  v.plImgF = this.plImgF; v.ivwX = this.ivwX; v.ivwD = s.ivw ? 'flex' : 'none'; v.ivwU = s.ivw || '';
  for (let i = 0; i < 6; i++) { const c = (s.chat || [])[i], u = c && c[3] || ''; v['ch' + i + 'Im'] = u; v['ch' + i + 'ImD'] = u ? 'block' : 'none'; v['ch' + i + 'TD'] = u && !c[1] ? 'none' : 'inline'; v['ch' + i + 'ImGo'] = () => { if (u) { this.click(); this.setState({ ivw: u }); } }; }
  /* invited friends */
  v.refTx = 'Отправь другу свою ссылку. Когда он зарегистрируется и сыграет ' + s.refM + ' матчей, ты получишь ' + f(s.refC) + ' монет.';
  v.refI = (s.refI || []).map(r => ({ nick: r.nick, ini: (r.nick || '?')[0].toUpperCase(), sub: (r.paid ? '✓ +' + f(s.refC) + ' монет получено' : 'Матчи ' + Math.min(r.played, s.refM) + '/' + s.refM) + ' · ' + this.ago_(r.at) }));
  /* shop search */
  const q = (s.shQ || '').trim(), F = q ? this.shFind_(q) : []; v.shQ = s.shQ; v.shQIn = this.shQIn; v.shQX = this.shQX; v.shQXD = q ? 'flex' : 'none'; v.shQD = q ? 'flex' : 'none'; v.shQL = F.slice(0, 12); v.shQE = q && !F.length ? 'block' : 'none'; v.shQBd = q ? 'rgba(255,122,51,0.6)' : 'rgba(255,255,255,0.09)';
  /* another player's page: last matches, maps never shown while calibrating */
  for (let j = 0; j < 5; j++) v['pm' + j + 'D'] = 'flex';
  const r = String(s.pf || ''); if (/^u/.test(r)) {
    const P = this.frP_(r), G = s.ppg && s.ppg.key === r ? s.ppg : null, Hh = G ? G.hist.slice(0, 5) : [];
    v.pfMD = Hh.length ? 'flex' : 'none'; v.pfNoMD = Hh.length ? 'none' : 'flex'; v.pfNoMT = !G ? 'Загружаем матчи…' : G.err ? 'Не получилось загрузить' : 'Матчей пока нет'; v.pfNoMS = P.cal ? 'Калибровка · ' + Math.min(P.mt, 10) + '/10' : ''; if (G && G.avg) v.pfAvg = G.avg;
    for (let j = 0; j < 5; j++) { const m = Hh[j], k = 'pm' + j; v[k + 'D'] = m ? 'flex' : 'none'; if (!m) continue; const d = m.after - m.before, c = d > 0 ? '#2BD46A' : d < 0 ? '#FF3B45' : '#8E8E95';
      v[k + 'R'] = m.win ? 'W' : 'L'; v[k + 'RC'] = m.win ? '#2BD46A' : '#FF3B45'; v[k + 'RB'] = m.win ? 'rgba(43,212,106,0.12)' : 'rgba(255,59,69,0.12)'; v[k + 'Map'] = m.map || '—'; v[k + 'Kd'] = 'K/A/D ' + m.k + '/' + m.a + '/' + m.d; v[k + 'T'] = this.frAgo_(m.at); v[k + 'Sc'] = '#' + m.id; v[k + 'E'] = (d > 0 ? '+' : d < 0 ? '−' : '') + (m.cal ? '?' : Math.abs(d)); v[k + 'EC'] = c; }
    /* party invite right from the page */
    if (this.lv_() && s.frL.indexOf(r) >= 0) { const inP = s.lvMemK.indexOf(r) >= 0, pend = s.lvInvK.indexOf(r) >= 0, full = 1 + s.lvMemK.length + s.lvInvK.length >= 3;
      const t = inP ? 'УЖЕ В ПАТИ' : pend ? 'ЖДЁМ ОТВЕТА' : !s.lvLead ? 'ЗОВЁТ ЛИДЕР' : full ? 'ПАТИ ПОЛНАЯ' : s.mLive ? 'ТЫ В МАТЧЕ' : '';
      v.pfA1L = t || 'ПОЗВАТЬ В ПАТИ'; v.pfA1B = t ? 'rgba(255,255,255,0.05)' : '#FF5500'; v.pfA1F = t ? 'rgba(255,255,255,0.5)' : '#0B0B0C'; v.pfA1Bd = t ? '1px solid rgba(255,255,255,0.10)' : '0';
      v.plPfA1 = () => { this.click(); if (t) return; this.lvDo_({ a: 'p_inv', k: r }, P.st === 'online' ? 'Приглашение отправлено' : P.nick + ' не в сети — бот пришлёт ему приглашение'); }; }
  }
  return v;
}
"""
RENDER_ADD = RENDER_ADD + " ...this.fixVals(s),"

def FIX_PATCH(s):
    def one(a, b):
        nonlocal s
        assert s.count(a) == 1, (a[:110], s.count(a))
        s = s.replace(a, b, 1)
    # rating: no made-up season timer and «Прошлый», real podium and rows
    one('СЕЗОН 1 · ДО КОНЦА 12 ДНЕЙ', 'СЕЗОН 1')
    i = s.index('<div style="display: flex; justify-content: flex-end; margin-top: -4px"><div style="width: 200px;'); s = s[:i] + s[_bal_end(s, i):]
    c = s.index('ТВОЁ МЕСТО'); a = s.index('<div style="display: flex; align-items: flex-end; gap: 8px; margin-top: 10px">', c)
    b = s.index('ПОКАЗАТЬ ЕЩЁ · ДО 100 МЕСТА</button>', a) + len('ПОКАЗАТЬ ЕЩЁ · ДО 100 МЕСТА</button>')
    s = s[:a] + TP_HTML + s[b:]
    # chat: the picture button is a file picker, messages can hold a picture
    a = s.index('<button type="button" onClick="{{plImg}}"'); b = s.index('</button>', a) + 9
    btn = s[a:b].replace('<button type="button" onClick="{{plImg}}" aria-label="Прикрепить картинку" style="', '<label aria-label="Прикрепить картинку" style="cursor: pointer; ', 1)
    s = s[:a] + btn[:-9] + '<input type="file" accept="image/*" onChange="{{plImgF}}" style="position: absolute; width: 1px; height: 1px; opacity: 0; pointer-events: none"></label>' + s[b:]
    for k in range(6):
        one('<span style="font-size: 13px; line-height: 1.35; color: #FFFFFF; word-break: break-word">{{ch%dT}}</span>' % k,
            '<img src="{{ch%dIm}}" alt="Картинка" onClick="{{ch%dImGo}}" style="display: {{ch%dImD}}; width: 190px; max-width: 100%%; height: 130px; object-fit: cover; border-radius: 9px; margin-top: 2px"><span style="display: {{ch%dTD}}; font-size: 13px; line-height: 1.35; color: #FFFFFF; word-break: break-word">{{ch%dT}}</span>' % (k, k, k, k, k))
    # shop search
    i = s.index('Найти рамку, баннер, услугу…'); a = s.rindex('<div style="display: flex; align-items: center; gap: 10px; height: 50px;', 0, i); b = _bal_end(s, a); box = s[a:b]
    box = box.replace('border: 1px solid rgba(255,255,255,0.09)', 'border: 1px solid {{shQBd}}', 1)
    box = _xre.sub(r'<span style="[^"]*">Найти рамку, баннер, услугу…</span>', '<input type="text" value="{{shQ}}" onChange="{{shQIn}}" placeholder="Найти рамку, баннер, услугу…" aria-label="Поиск в магазине" style="flex-grow: 1; min-width: 0; height: 100%; border: 0; background: transparent; color: #FFFFFF; font-family: inherit; font-size: 16px; outline: none; padding: 0"><button type="button" onClick="{{shQX}}" aria-label="Очистить" style="display: {{shQXD}}; width: 34px; height: 34px; border-radius: 10px; border: 0; background: rgba(255,255,255,0.08); color: #FFFFFF; font-size: 14px; align-items: center; justify-content: center; padding: 0; flex-shrink: 0">✕</button>', box)
    assert 'shQIn' in box
    res = ('<div style="display: {{shQD}}; flex-direction: column; gap: 6px; padding: 8px; border-radius: 18px; background: #131316; border: 1px solid rgba(255,255,255,0.10)"><sc-for list="{{shQL}}" as="q"><button type="button" onClick="{{q.go}}" style="display: flex; align-items: center; gap: 12px; width: 100%; padding: 8px; border: 0; border-radius: 13px; background: rgba(255,255,255,0.03); text-align: left; font-family: inherit; color: inherit">'
           '<span style="position: relative; width: 64px; height: 42px; border-radius: 9px; overflow: hidden; flex-shrink: 0; background: rgba(255,85,0,0.12); display: flex; align-items: center; justify-content: center; color: #FF9A5C; font-size: 18px"><img src="{{q.img}}" alt="" style="display: {{q.imgD}}; width: 100%; height: 100%; object-fit: contain"><span style="display: {{q.icD}}">{{q.ic}}</span></span>'
           '<span style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"><span style="font-family: \'Chakra Petch\', sans-serif; font-size: 15px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{q.t}}</span><span style="font-size: 12px; color: rgba(255,255,255,0.55)">{{q.sub}}</span></span></button></sc-for>'
           '<span style="display: {{shQE}}; padding: 16px 10px; text-align: center; font-size: 13.5px; color: rgba(255,255,255,0.5)">Ничего не нашлось</span></div>')
    s = s[:a] + box + res + s[b:]
    # another player's matches: only the rows there are
    for k in range(5):
        i = s.index('{{pm%dRB}}' % k); a = s.rindex('<div style="display: flex; align-items: center; gap: 12px; padding: 12px 14px;', 0, i)
        s = s[:a] + s[a:].replace('<div style="display: flex;', '<div style="display: {{pm%dD}};' % k, 1)
    # coins for friends
    one('Отправь другу свою ссылку. Когда он зайдёт по ней в бота и пройдёт регистрацию — он появится в списке ниже.', '{{refTx}}')
    return s
