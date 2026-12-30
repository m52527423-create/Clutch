# Premium for Stars (23.12): the sheet with the perks (shop card → half-screen sheet), the nick colour that comes with it, the exclusive frame,
# and the badges Staff / Verification / YouTube / TikTok next to every nick with their admin block.
# Exec'd after status_ui.py; PREMIUM_PATCH is the very last pass of build_app.py.
# Server: players.st_pr + pr_nc, st_v / st_yt / st_tt, letters s v y t in `vs` (project docs claude/premium.md, claude/statuses.md).
import re as _pre, json as _pj
_PB = _pj.load(open('/home/claude/clutch/design/assets/blobs.json')); _PF = {v: k for k, v in _PB.items()}
BDG = {c: '/_blob/' + _PF['bd_' + f + '.webp'] for c, f in (('s', 'staff'), ('v', 'verif'), ('y', 'yt'), ('t', 'tt'), ('yt', 'y_t'),
       *[(x, x) for x in ('sv', 'sy', 'st', 'vy', 'vt', 'svy', 'svt', 'syt', 'vyt', 'svyt')])}
WKB = {c: '/_blob/' + _PF['bd_week_' + n + '.webp'] for c, n in (('w', 'player'), ('u', 'party'))}  # the week's badges (28.12): 'w' = «Игрок недели», 'u' = «Пати недели»; a hole of their own <k>Vk / <k>VkD after the crown
BDN = (('s', 'Staff'), ('v', 'Verification'), ('y', 'YouTube'), ('t', 'TikTok'))

# ---------- the sheet ----------
_PI = {'coin': '<circle cx="12" cy="12" r="8.5"></circle><path d="M14.8 9.3a4 4 0 1 0 0 5.4"></path>',
       'flag': '<path d="M6 21V4M6 4.5h12l-2.500 4 2.500 4H6"></path>',
       'brush': '<path d="M4 20c3 0 5-1 5-3.5S7 13.5 6 15s0 3-2 5zM10 14L19.5 4.5"></path>',
       'crown': '<path d="M4 18h16M4.5 15L3 7l5 3.5L12 5l4 5.5L21 7l-1.5 8z"></path>',
       'gift': '<path d="M4 11h16v9H4zM3 7.5h18V11H3zM12 7.5V20M12 7.5S10.5 3 8 4.3 9 7.5 12 7.5zM12 7.5s1.500-4.500 4-3.200-1 3.200-4 3.200z"></path>',
       'tag': '<path d="M4 4h7l9 9-7 7-9-9zM8.2 8.2h.01"></path>',
       'spin': '<circle cx="12" cy="12" r="8.5"></circle><path d="M12 3.5v17M3.5 12h17M6 6l12 12M18 6L6 18"></path>',
       'film': '<rect x="3.5" y="5" width="17" height="14" rx="3"></rect><path d="M10.2 9.2v5.6l4.8-2.8z"></path>',
       'frame': '<rect x="3.5" y="3.5" width="17" height="17" rx="3"></rect><rect x="7.5" y="7.5" width="9" height="9" rx="1.5"></rect>'}
_G1, _G2 = 'rgb(255 214 107)', 'rgb(255 197 61)'
def _perk(ic, t, sub, right=''):
    return (f'<div style="display: flex; align-items: center; gap: 12px; padding: 6px 0"><span style="width: 40px; height: 40px; border-radius: 13px; background: rgb(255 200 60 / 0.10); border: 1px solid rgb(255 200 60 / 0.25); display: flex; align-items: center; justify-content: center; flex-shrink: 0"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="{_G1}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">{_PI[ic]}</svg></span>'
            f'<div style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 1px"><span style="{FC}; font-size: 15px; font-weight: 700; color: #FFFFFF">{t}</span><span style="font-size: 12.5px; line-height: 1.3; color: rgba(255,255,255,0.55)">{sub}</span></div>{right}</div>')
_fl, _ft, _fw = frame_geo(FRAME_PREM, 27)
_PFR = (f'<span style="position: relative; width: 27px; height: 27px; margin: 0 7px; flex-shrink: 0; border-radius: 4px; background: linear-gradient(160deg, #2A2A30, #141416)"><img src="{CAT_FRAMES[FRAME_PREM][0]}" alt="Рамка Premium" style="position: absolute; left: {_fl}px; top: {_ft}px; width: {_fw}px; height: {_fw}px; max-width: none"></span>')
_PERKS = (_perk('coin', '×2 Clutch Coins', 'В два раза больше Clutch Coins после игры', '')
          + _perk('crown', 'Корона у ника', 'Видна в профиле, лобби и рейтинге', f'<img src="{CROWN_IMG}" alt="" style="height: 25px; width: auto; flex-shrink: 0">')
          + _perk('frame', 'Рамка «Premium»', 'Только с Premium, купить нельзя', _PFR)
          + _perk('film', 'Анимированный баннер', 'Видео или гифка в профиль и свой клан')
          + _perk('brush', 'Цветной ник', 'Один из 12 цветов на весь срок', f'<span style="{FC}; font-size: 14px; font-weight: 700; max-width: 96px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap"><span class="{H("prNkC")}">{H("prNk")}</span></span>')
          + _perk('flag', 'Капитан первым', 'В лобби тебя ставят капитаном раньше всех')
          + _perk('gift', 'Награда дня ×2', 'Вдвое больше монет каждый день')
          + _perk('tag', '−10% на всё за монеты', 'Кейсы, рамки, баннеры и цвета')
          + _perk('spin', '+1 прокрутка рулетки в день', 'Зайди в приложение, и она твоя'))
_PSW = ''.join(f'<button type="button" onClick="{H("prC" + str(i))}" aria-label="{n["name"]}" style="width: 36px; height: 36px; flex-shrink: 0; padding: 3px; border-radius: 12px; border: 2px solid {H("prCB" + str(i))}; background: transparent"><span style="display: block; width: 100%; height: 100%; border-radius: 7px; background: linear-gradient(120deg, {", ".join(_ncrgb(x) for x in n["c"])})"></span></button>' for i, n in enumerate(NCL))
_PTM = ''.join(f'<button type="button" onClick="{H("prT" + d)}" style="position: relative; flex: 1 1 0; min-width: 0; height: 60px; border-radius: 15px; border: 1.5px solid {H("prTB" + d)}; background: {H("prTG" + d)}; color: #FFFFFF; font-family: inherit; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px"><span style="display: {H("prTSD" + d)}; position: absolute; right: 8px; top: -9px; padding: 1px 6px; border-radius: 6px; background: {_G2}; color: rgb(42 26 0); {FC}; font-size: 10.5px; font-weight: 700">{H("prTS" + d)}</span><span style="{FC}; font-size: 13px; font-weight: 700">{d} дней</span><span style="display: flex; align-items: center; gap: 3px; {SA}; font-size: 18px; color: {_G1}">{H("prTP" + d)}{SH_STAR(13)}</span></button>' for d in ('30', '90', '180'))
PREM_SHEET = f'''<div style="position: absolute; inset: 0; z-index: 66; pointer-events: {H("prPe")}">
<div onClick="{H("prX")}" style="position: absolute; inset: 0; background: rgba(0,0,0,0.62); opacity: {H("prOp")}; transition: opacity .35s ease"></div>
<div role="dialog" aria-label="Premium" style="position: absolute; left: 0; right: 0; bottom: 0; max-height: min(88%, 690px); box-sizing: border-box; transform: translateY({H("prY")}); transition: transform .45s cubic-bezier(.2,.9,.25,1); background: radial-gradient(120% 200px at 50% 0, rgb(74 51 8), rgb(23 19 11) 70%, #121214); border-radius: 28px 28px 0 0; border-top: 1px solid rgb(255 210 100 / 0.45); box-shadow: 0 -20px 60px rgba(0,0,0,0.5); padding: 10px 18px 24px; display: flex; flex-direction: column; gap: 10px">
<div style="align-self: center; width: 42px; height: 5px; border-radius: 3px; background: rgba(255,255,255,0.22); flex-shrink: 0"></div>
<div style="display: flex; align-items: center; gap: 13px; flex-shrink: 0"><img src="{CROWN_IMG}" alt="" style="width: auto; height: 46px; filter: drop-shadow(0 0 12px rgb(255 180 0 / 0.5))"><div style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 1px"><span style="{RU}; font-size: 25px; letter-spacing: 1.5px; background: linear-gradient(180deg, rgb(255 243 196), {_G2}); -webkit-background-clip: text; background-clip: text; color: transparent">PREMIUM</span><span style="font-size: 13px; color: {H("prSubC")}">{H("prSub")}</span></div>
<button type="button" onClick="{H("prX")}" aria-label="Закрыть" style="width: 40px; height: 40px; flex-shrink: 0; border-radius: 12px; border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.04); color: #FFFFFF; font-size: 17px; padding: 0">✕</button></div>
<div class="scr" style="flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column">{_PERKS}</div>
<div style="flex-shrink: 0; display: flex; flex-direction: column; gap: 7px; padding-top: 10px; border-top: 1px solid rgba(255,255,255,0.08)"><div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; min-height: 18px"><span style="{FC}; font-size: 11.5px; font-weight: 700; letter-spacing: 1.8px; color: rgba(255,255,255,0.5)">ЦВЕТ НИКА · <span style="color: #FFFFFF">{H("prCN")}</span></span><button type="button" onClick="{H("prNcGo")}" style="display: {H("prNcD")}; height: 32px; padding: 0 12px; border-radius: 10px; border: 0; background: {_G2}; color: rgb(42 26 0); {FC}; font-size: 12px; font-weight: 700">ПОСТАВИТЬ</button></div>
<div class="scr" style="display: flex; gap: 5px; overflow-x: auto; margin: 0 -18px; padding: 0 18px">{_PSW}</div></div>
<div style="flex-shrink: 0; display: flex; gap: 8px; padding-top: 8px">{_PTM}</div>
<button type="button" onClick="{H("prBuy")}" style="{GOLD_BTN}; flex-shrink: 0; background: linear-gradient(180deg, {_G1}, rgb(224 162 26)); color: rgb(42 26 0); box-shadow: 0 8px 26px rgb(255 180 40 / 0.3)">{H("prBuyL")}<span style="display: {H("prBuyD")}; line-height: 0">{SH_STAR(15)}</span></button>
</div></div>'''
OVERLAYS = OVERLAYS + "\n" + PREM_SHEET

# ---------- admin: the badges ----------
def _bd_adm(c, name):
    inp = '' if c == 'v' else f'<input type="url" value="{H("asU_" + c)}" onChange="{H("asUI_" + c)}" placeholder="{"youtube.com/@канал" if c == "y" else "tiktok.com/@канал"}" aria-label="Ссылка на {name}" autocapitalize="none" autocomplete="off" spellcheck="false" maxlength="200" style="flex: 1 1 0; min-width: 0; height: 42px; box-sizing: border-box; padding: 0 12px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.14); background: rgba(0,0,0,0.3); color: #FFFFFF; font-family: inherit; font-size: 14px; outline: none">'
    return (f'<div style="display: flex; flex-direction: column; gap: 9px; padding: 12px; border-radius: 15px; background: rgba(0,0,0,0.22); border: 1px solid rgba(255,255,255,0.07)"><div style="display: flex; align-items: center; gap: 9px"><img src="{BDG[c]}" alt="{name}" style="width: 24px; height: 24px; flex-shrink: 0"><span style="{FC}; font-size: 14px; font-weight: 700; color: #FFFFFF">{name}</span><span style="flex: 1 1 0; min-width: 0; font-size: 12.5px; color: {H("asC_" + c)}; text-align: right; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("asT_" + c)}</span></div>'
            f'<div style="display: {H("asGD_" + c)}; gap: 8px">{inp}<button type="button" onClick="{H("asG_" + c + "90")}" style="{_SB}; border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.05); color: #FFFFFF">ВЫДАТЬ</button></div>'
            f'<button type="button" onClick="{H("asG_" + c + "0")}" style="{_SB}; align-self: flex-start; display: {H("asXD_" + c)}; border: 1px solid rgba(255,90,90,0.45); background: rgba(255,59,69,0.12); color: #FF7A7A">СНЯТЬ</button></div>')
BD_ADM = (f'<div style="display: {H("asD")}; flex-direction: column; gap: 10px; border-radius: 20px; {MGL}; padding: 14px"><span style="{MF}; font-size: 12px; font-weight: 700; letter-spacing: 2.5px; color: rgba(255,255,255,0.45)">ЗНАЧКИ У НИКА</span>'
          + _bd_adm('v', 'Verification') + _bd_adm('y', 'YouTube') + _bd_adm('t', 'TikTok')
          + f'<span style="display: flex; align-items: center; gap: 8px; font-size: 12px; line-height: 1.45; color: rgba(255,255,255,0.45)"><img src="{BDG["s"]}" alt="Staff" style="width: 18px; height: 18px; flex-shrink: 0">Staff появляется сам вместе с ролью и пропадает, когда роль сняли.</span></div>')

# ---------- logic ----------
STATE_ADD = STATE_ADD + " prO: false, prD: 30, prS: '', prB: false, myPr: 0, myPrNc: '', myYt: '', myTt: '', asU: {},"
def _psw(a, b):
    """One replacement in the methods or in the render code, wherever the text is."""
    global JS_ADD, RENDER_FN
    assert (JS_ADD + RENDER_FN).count(a) == 1, (a[:90], JS_ADD.count(a), RENDER_FN.count(a)); JS_ADD = JS_ADD.replace(a, b); RENDER_FN = RENDER_FN.replace(a, b)
_psw("const v = ['fq', '', 'q', 'p', '', 'qp', ''][i % 7]", "const v = ['fqs', 'vw', 'qy', 'pu', 't', 'qpvt', ''][i % 7]")
STATE_ADD = STATE_ADD.replace("mySt: 'fqp'", "mySt: 'fqpsy'")
_psw("Kd: p.kd, avg: p.avg, wr: String(p.wr),", "...(() => { const o = {}; this.bdPut_(o, '', p.vs, 4); return o; })(), Kd: p.kd, avg: p.avg, wr: String(p.wr),")
# giving a badge uses the same call as the statuses, with the channel link
_psw("asSet_(st, days) { const s = this.state, P = s.apP; if (!P || s.asB) return;", "asSet_(st, days) { const s = this.state, P = s.apP; if (!P || s.asB) return; const url = days && (st === 'y' || st === 't') ? String((s.asU || {})[st + P.player.id] || '').trim() : ''; if (days && (st === 'y' || st === 't') && !url) { this.click(); this.showToast('Вставь ссылку на канал'); return; }")
_psw("{ id: P.player.id, st, days }", "{ id: P.player.id, st, days, url }")
_psw("{ forbidden: 'Нет прав на статусы',", "{ forbidden: 'Нет прав на статусы', bad_url: st === 'y' ? 'Нужна ссылка на youtube.com' : 'Нужна ссылка на tiktok.com',")
_psw("({ f: 'FPL', q: 'QUAL', p: 'Premium' })[st]", "({ f: 'FPL', q: 'QUAL', p: 'Premium', v: 'Verification', y: 'Значок YouTube', t: 'Значок TikTok' })[st]")
_psw("if (body.st === 'f') o.fpl = !!body.days;", "if (body.st === 'f') o.fpl = !!body.days; else if (body.st === 'v') o.v = !!body.days; else if (body.st === 'y' || body.st === 't') o[body.st] = body.days ? body.url : '';")
# paid with Stars
_psw("  else if (item.indexOf('pack') === 0) {", "  else if (item.indexOf('pr') === 0) { const u = Math.max(Date.now(), s.myPr || 0) + Number(item.slice(2)) * D, own = s.fOwn.slice(); own[this.FRPM] = true; const st = { myPr: u, myPrNc: extra.nc, mySt: (s.mySt || '').replace('p', '') + 'p', fOwn: own, prO: false }; if (!this.ncOn_()) st.myNc = extra.nc; this.setState(st); }\n  else if (item.indexOf('pack') === 0) {")
_psw("[item] || 'Цветной ник включён');", "[item] || (item.indexOf('pr') === 0 ? 'Premium включён. Рамка ждёт в профиле' : 'Цветной ник включён'));")
_psw("SHE = { ", "SHE = { no_prem: 'Premium закончился', nc_set: 'Цвет на этот срок уже выбран', ")
# own coloured nick: bought on its own or with Premium
_psw("nc = s.myNc && this.ncOn_ && this.ncOn_() ? s.myNc : '';", "nc = this.ncShow_();")
_psw("ncOn_() {", "ncShow_() { const s = this.state; return s.myNc && (this.ncOn_() || (s.myPr || 0) > Date.now()) ? s.myNc : ''; }\nncOn_() {")
_psw("const me = s.myNc && this.ncOn_() ? 'nc nc-' + s.myNc : ''", "const me = this.ncShow_() ? 'nc nc-' + s.myNc : ''")
_psw("v.peNc = s.myNc && (s.myNcUntil || 0) > Date.now() ? 'nc nc-' + s.myNc : ''", "v.peNc = this.ncShow_() ? 'nc nc-' + s.myNc : ''")
# the Premium frame is never sold: shop page, search, admin lists (nor are the frames taken out of the project, FRG)
_psw("  if (s.bal < item[3]) { this.click(); this.showToast('Не хватает монет — пополни в магазине'); return; }\n  if (this.buyBusy_) return;", "  if (isF && sel === this.FRPM) { this.prOpen(); return; }\n  if (s.bal < item[3]) { this.click(); this.showToast('Не хватает монет — пополни в магазине'); return; }\n  if (this.buyBusy_) return;")
_psw("(s.fOwn && s.fOwn[i] ? 'куплено' : f(x[3]) + ' монет')", "(i === this.FRPM ? 'с Premium' : s.fOwn && s.fOwn[i] ? 'куплено' : f(x[3]) + ' монет')")
_psw("  this.FR.forEach((x, i) => add('рамка рамки'", "  add('премиум premium прем подписка', 'Premium', 'Подписка', '', '★', this.prOpen);\n  this.FR.forEach((x, i) => this.FRG.includes(i) || add('рамка рамки'")
_psw("Math.min.apply(null, this.FR.map(x => x[3]))", "Math.min.apply(null, this.FR.filter((x, i) => !this.FRG.includes(i)).map(x => x[3]).filter(x => x > 0))")
_psw("t === 'frame' ? this.FR.map((x, i) => ({ img: x[0], n: x[1], r: x[2], i }))", "t === 'frame' ? this.FR.map((x, i) => ({ img: x[0], n: x[1], r: x[2], i })).filter(x => x.i !== this.FRPM && !this.FRG.includes(x.i))")
_psw("row(['frames', i], x[1], { img: x[0], imgD: 'block' })) : [];", "row(['frames', i], x[1], { img: x[0], imgD: 'block' })).filter((x, i) => i !== this.FRPM && !this.FRG.includes(i)) : [];")
# settings: Premium prices, coins for a match
_psw("P.st = ['nick', 'nc30', 'nc90', 'unwarn', 'reset'].map(", "P.st = ['nick', 'nc30', 'nc90', 'unwarn', 'reset', 'pr30', 'pr90', 'pr180'].map(")
_psw("P.ms = [['startBal'], ['dupCoins']]", "P.ms = [['startBal'], ['dupCoins'], ['matchCoins'], ['killCoins']]; P.wk = [['weekP'], ['weekT']]")
_psw("startBal: 1000, stars: Object.assign({ nick: 29,", "startBal: 1000, matchCoins: 20, killCoins: 1, weekP: 5000, weekT: 3000, stars: Object.assign({ pr30: 100, pr90: 250, pr180: 450, nick: 29,")
_psw("reset: 'Сброс статистики' };", "reset: 'Сброс статистики', pr30: 'Premium · 30 дн.', pr90: 'Premium · 90 дн.', pr180: 'Premium · 180 дн.' };")
_psw("row(['dupCoins'], 'Монет за повтор предмета')", "row(['dupCoins'], 'Монет за повтор предмета'), row(['matchCoins'], 'Монет за матч'), row(['killCoins'], 'Монет за килл')")

JS_ADD = JS_ADD + "\nFRPM = " + str(FRAME_PREM) + ";\nBDI = " + _pj.dumps(BDG) + ";\nWKB = " + _pj.dumps(WKB) + ";\n" + r"""
/* badges by a nick: one picture per combination (s staff, v verified, y YouTube, t TikTok), at most mx of them */
bdPut_(v, k, vs, mx) { vs = vs || ''; const p = vs.indexOf('p') >= 0, w = vs.indexOf('w') >= 0 ? 'w' : vs.indexOf('u') >= 0 ? 'u' : '', c = ['s', 'v', 'y', 't'].filter(x => vs.indexOf(x) >= 0).slice(0, Math.max(0, mx - (p ? 1 : 0) - (w ? 1 : 0))).join(''); v[k + 'Vk'] = w ? this.WKB[w] : 'data:image/gif;base64,R0lGODlhAQABAAAAACw='; v[k + 'VkD'] = w ? 'block' : 'none'; v[k + 'Vb'] = c ? this.BDI[c] : 'data:image/gif;base64,R0lGODlhAQABAAAAACw='; v[k + 'VbD'] = c ? 'block' : 'none'; v[k + 'VpD'] = p ? 'block' : 'none'; v[k + 'VwD'] = p || c || w ? 'inline-flex' : 'none'; }
bdTap_(c, url) { if (c === 'p' && url === 'me') { this.prOpen(); return; } this.click(); if (url && (c === 'y' || c === 't')) { if (this.openLink_) this.openLink_(url); else this.showToast(url.replace('https://', '')); return; }
  this.showToast({ s: 'Staff: команда Clutch Faceit', v: 'Verification: проверенный игрок', y: 'Автор на YouTube', t: 'Автор в TikTok', p: 'Premium', w: 'Игрок недели: больше всех ELO за прошлую неделю', u: 'Пати недели: лучшая пати прошлой недели' }[c]); }
prOpen = () => { if (this.state.phase !== 5) return; this.click(); const s = this.state; this.setState({ prO: true, prS: s.myPrNc || s.prS || s.myNcSel || 'gold' }); };
prX = () => { this.click(); this.setState({ prO: false }); };
prBuy = () => { const s = this.state; this.buy_('pr' + s.prD, { nc: s.prS || 'gold' }); };
prNcGo = () => { const s = this.state, id = s.prS || 'gold'; if (s.prB) return; this.click(); this.setState({ prB: true }); this.srv_('shop/prnc', { id }).then(r => { this.setState({ prB: false }); if (!r || !r.ok) { this.showToast(this.SHE[r && r.error] || 'Не получилось, попробуй ещё раз'); return; }
  this.beep(660, 990, 0.15, 0.05, 'triangle'); this.setState(Object.assign({ myPrNc: id }, this.ncOn_() ? {} : { myNc: id })); this.showToast('Цвет ника поставлен'); }); };
"""
_d = "srv_(path, body) {\n"
assert JS_ADD.count(_d) == 1
JS_ADD = JS_ADD.replace(_d, _d + "  if (path === 'shop/prnc') return new Promise(r => setTimeout(() => r({ ok: true }), 250));\n", 1)

RENDER_FN = RENDER_FN + r"""
bdNicks_(v, s) { const K = this.BDK || [], M = this.stMap_(s), me = s.nick; for (let i = 0; i < K.length; i++) { const t = v[K[i][1]]; let e = ''; if (typeof t === 'string' && t) e = M[t] || (me && t.indexOf(me + ' ') === 0 ? s.mySt : '') || ''; this.bdPut_(v, K[i][0], e, K[i][2]); } return v; }
premVals(s) { const v = {}, on = (s.myPr || 0) > Date.now(), P = s.shPr || {}, f = this.fmt.bind(this), c = s.cfg || {}, D = this.dmy_(s.myPr || 0), pr = { 30: P.pr30 || 100, 90: P.pr90 || 250, 180: P.pr180 || 450 };
  v.prPe = s.prO ? 'auto' : 'none'; v.prOp = s.prO ? 1 : 0; v.prY = s.prO ? '0%' : '105%'; v.prX = this.prX; v.prOpen = this.prOpen;
  v.prSub = on ? 'Активен до ' + D : 'Больше монет и свой стиль'; v.prSubC = on ? '#2BD46A' : 'rgba(255,255,255,0.6)';
  const sel = s.prS || s.myPrNc || 'gold'; v.prNk = s.nick || 'player'; v.prNkC = s.prO ? 'nc nc-' + sel : '';
  this.NCL.forEach((n, i) => { v['prC' + i] = () => { if (sel === n.id) return; this.tick(); this.setState({ prS: n.id }); }; v['prCB' + i] = sel === n.id ? '#FFFFFF' : 'transparent'; if (n.id === sel) v.prCN = n.name.toUpperCase(); });
  v.prNcD = on && !s.myPrNc ? 'block' : 'none'; v.prNcGo = this.prNcGo;
  [30, 90, 180].forEach(d => { const a = s.prD === d, cut = Math.round((1 - pr[d] / (pr[30] * d / 30)) * 100); v['prT' + d] = () => { if (s.prD === d) return; this.tick(); this.setState({ prD: d }); }; v['prTB' + d] = a ? 'rgb(255 197 61)' : 'rgba(255,255,255,0.12)'; v['prTG' + d] = a ? 'rgb(255 197 61 / 0.12)' : 'rgba(255,255,255,0.04)'; v['prTP' + d] = f(pr[d]); v['prTS' + d] = '−' + cut + '%'; v['prTSD' + d] = cut > 0 ? 'block' : 'none'; });
  const b = String(s.shBusy || '').indexOf('pr') === 0; v.prBuy = this.prBuy; v.prBuyL = b ? 'ОПЛАТА…' : (on ? 'ПРОДЛИТЬ · ' : 'КУПИТЬ · ') + f(pr[s.prD]); v.prBuyD = b ? 'none' : 'block';
  // the shop card
  v.prcA = on ? 'none' : 'inline-flex'; v.prcB = on ? 'inline' : 'none'; v.prcP = f(pr[30]); v.prcT = 'Активен до ' + D; v.prcL = on ? 'ПРОДЛИТЬ' : 'КУПИТЬ · ' + f(pr[30]); v.prcS = on ? 'none' : 'block';
  // the frame on the frames page
  const i = this.FRPM; if (!s.fOwn[i]) { v['fTP' + i] = 'PREMIUM'; v['fTC' + i] = 'rgb(255 214 107)'; if (s.fSel === i) { v.fsAct = 'С PREMIUM'; v.fsActBg = 'linear-gradient(180deg, rgb(255 214 107), rgb(224 162 26))'; v.fsActFg = 'rgb(42 26 0)'; v.fsCoinD = 'none'; } } else if (s.fEq !== i) v['fTP' + i] = 'ДОСТУПНО';
  // my badges and the ones on another player's page; a tap explains the badge or opens the channel
  const my = s.phase === 5 ? s.mySt || '' : '', r = String(s.pf || ''), R = r ? this.frP_(r) : null, U = (r && ((this.RU || {})[r] || ((this.LS && this.LS.people) || {})[r])) || {}, ps = R ? this.stMap_(s)[R.nick] || '' : '';
  ['s', 'v', 'y', 't', 'p', 'w', 'u'].forEach(c => { v['myB' + c] = my.indexOf(c) >= 0 ? 'block' : 'none'; v['pfB' + c] = ps.indexOf(c) >= 0 ? 'block' : 'none'; v['myBg' + c] = () => this.bdTap_(c, c === 'y' ? s.myYt : c === 't' ? s.myTt : 'me'); v['pfBg' + c] = () => this.bdTap_(c, c === 'y' ? U.yt : c === 't' ? U.tt : ''); });
  // beside the nick when it keeps at least 70 px, else on a line of their own (the blocks below move down by it)
  const fit = (p, bs, fr, tag) => { const n = ['s', 'v', 'y', 't', 'w', 'u'].filter(c => bs.indexOf(c) >= 0).length, w = n * 22 + (bs.indexOf('p') >= 0 ? 32 : 0), u = w > 0 && w > (fr ? 45 : 56) - (tag ? 45 : 0); v[p + 'BiD'] = w && !u ? 'flex' : 'none'; v[p + 'BuD'] = u ? 'flex' : 'none'; return u; };
  const ch = /[fqwu]/, u1 = fit('my', my, s.fEq >= 0, s.myClan), u2 = fit('pf', ps, R && R.fr >= 0, R && R.tag); v.stTop = (256 + (ch.test(my) ? 24 : 0) + (u1 ? 20 : 0)) + 'px'; v.pfCMt = (-48 + (ch.test(ps) ? 16 : 0) + (u2 ? 20 : 0)) + 'px';
  // admin block
  const A = s.apP ? s.apP.player : null, st = (A && A.st) || {}, id = A ? A.id : 0, sh = u => String(u).replace(/^https:\/\/(www\.)?/, '');
  [['v', !!st.v, 'выдан'], ['y', !!st.y, sh(st.y || '')], ['t', !!st.t, sh(st.t || '')]].forEach(([c, h, t]) => { v['asT_' + c] = h ? t : 'нет'; v['asC_' + c] = h ? '#2BD46A' : '#8E8E95'; v['asGD_' + c] = h ? 'none' : 'flex'; v['asXD_' + c] = h ? 'block' : 'none';
    v['asG_' + c + '90'] = () => this.asSet_(c, 90); v['asG_' + c + '0'] = () => this.asSet_(c, 0); v['asU_' + c] = (s.asU || {})[c + id] || ''; v['asUI_' + c] = e => { const t = e.target.value; this.setState(q => ({ asU: Object.assign({}, q.asU, { [c + id]: t }) })); }; });
  return v; }
"""
RENDER_ADD = RENDER_ADD + " ...this.premVals(s),"

_PTAG = _pre.compile(r'<(/?)([a-zA-Z][\w-]*)((?:[^>"]|"[^"]*")*)>')
_PVOID = {'img', 'input', 'br', 'path', 'circle', 'rect', 'stop', 'line', 'hr'}
_PIN = ('font', 'color', 'white-space', 'overflow', 'text-overflow', 'text-shadow', 'letter-spacing', 'line-height')

def PREMIUM_PATCH(s):
    x0, x1 = s.index('<x-dc>'), s.index('</x-dc>'); h = s[x0:x1]
    def one(a, b):
        nonlocal h
        assert h.count(a) == 1, (a[:110], h.count(a)); h = h.replace(a, b, 1)
    def parent(i):
        """Open tag that holds the element starting at i."""
        d = 0; a = max(0, i - 6000)
        for m in reversed(list(_PTAG.finditer(h, h.index('<', a), i))):
            if m[2] in _PVOID or m[3].endswith('/'): continue
            if m[1]: d += 1
            elif d: d -= 1
            else: return m
        raise AssertionError('no parent')
    def close(m):
        d = 0
        for t in _PTAG.finditer(h, m.start()):
            if t[2] in _PVOID or t[3].endswith('/'): continue
            d += -1 if t[1] else 1
            if d == 0: return t
    def wrap(i, badge, low=False, col=''):
        """The nick keeps its ellipsis in an inner box, the badges stand right after it and are never cut."""
        nonlocal h
        m = parent(i); e = close(m); attrs = m[3]; st = _pre.search(r'style="([^"]*)"', attrs)[1]
        rules = [x.strip() for x in st.split(';') if x.strip()]; inn = [r for r in rules if r.split(':')[0].strip().startswith(_PIN)]; out = [r for r in rules if r not in inn and not r.startswith(('display', 'text-align'))]
        mq = ' data-mq="1"' if 'data-mq' in attrs else ''
        if not any(r.startswith('min-width') for r in out): out.append('min-width: 0')
        if not any(r.startswith('max-width') for r in out): out.append('max-width: 100%')
        if any(r == 'text-align: center' for r in rules): out.append('justify-content: center')
        al = 'flex-end' if low else 'center'
        if col: out = [r for r in out if not r.startswith('justify-content')]; al = col + '; flex-direction: column'; inn.append('max-width: 100%'); inn.append('box-sizing: border-box')
        a = f'<{m[2]} style="{"; ".join(out)}; display: flex; align-items: {al}; gap: {2 if col else 4}px"><span{mq} style="{"; ".join(inn)}; min-width: 0; flex: 0 1 auto">'
        h = h[:m.start()] + a + h[m.end():e.start()] + '</span>' + badge + h[e.start():]
    keys = []
    SZ = [(r'tp\d', 'N', 13, 4), (r'dp\d+', 'N', 11, 2), (r'pcNick[012]', '', 14, 2), (r'lc\d+_\d+', 'N', 13, 4), (r'lv\d+', 'N', 12, 3), (r'cn\d+', 'N', 10, 3),
          (r'tm[AB]\d+', 'N', 13, 4), (r'mHost', '', 15, 4), (r'mr[AB]\d+', 'N', 14, 4), (r'ch\d+', 'N', 11, 4), (r'fq[rab]\d+', 'N', 15, 4), (r'iu\d+', 'N', 14, 4), (r'peNick', '', 19, 4), (r'c\.', 'N', 14, 4), (r'dc[AB]', 'N', 14, 4), (r'cc[AB]', 'N', 12, 2)]
    low = _pre.compile(r'^dp\d')
    # narrow cards: the badges stand in a line of their own under the nick; lobby slots and lobby chips: on the top edge, so the nick keeps its room
    col = _pre.compile(r'^(tp|tm|mr|cn|mHost)'); top = _pre.compile(r'^(lv|lc)\d')
    for pat, suf, px, mx in SZ:
        found = sorted(set(_pre.findall(r'<span class="\{\{[\w.]+Nc\}\}">\{\{(' + pat + suf + r')\}\}</span>', h)))
        if not found and pat in (r'ch\d+', r'iu\d+'): continue  # one repeated row since 27.12 (audit_ui.py): «c.»
        assert found, pat
        for nk in found:
            k = nk[:-1] if suf else nk; r = _pre.compile(r'<span class="\{\{[\w.]+Nc\}\}">\{\{' + _pre.escape(nk) + r'\}\}</span>')
            img = f'<img src="{{{{{k}Vb}}}}" alt="" aria-hidden="true" style="display: {{{{{k}VbD}}}}; height: {px}px; width: auto; flex-shrink: 0{"; margin-bottom: 1px" if low.match(nk) else ""}">'
            img += f'<img src="{CROWN_IMG}" alt="Premium" style="display: {{{{{k}VpD}}}}; height: {px - 1}px; width: auto; flex-shrink: 0{"; margin-bottom: 1px" if low.match(nk) else ""}">'
            img += f'<img src="{{{{{k}Vk}}}}" alt="" aria-hidden="true" style="display: {{{{{k}VkD}}}}; height: {px + 1}px; width: auto; flex-shrink: 0{"; margin-bottom: 1px" if low.match(nk) else ""}">'
            if top.match(nk):
                t = f'<span style="display: {{{{{k}VwD}}}}; align-items: center; gap: 3px; position: absolute; %s">' + img + '</span>'
                if nk.startswith('lv'):
                    a = '<div style="position: absolute; inset: 0; display: {{%sFD}}; transform: scale({{%sK}});' % (k, k); assert h.count(a) == 1; j = h.index('>', h.index(a)) + 1; h = h[:j] + t % 'left: 50%; top: -6px; transform: translateX(-50%); z-index: 4' + h[j:]
                else:
                    a = '<div style="display: {{%sD}}; align-items: center; gap: 9px; min-width: 0; height: 44px;' % k; assert h.count(a) == 1; i = h.index(a); j = h.index('>', i) + 1
                    h = h[:i] + h[i:j].replace('<div style="', '<div style="position: relative; ', 1) + t % 'right: 12px; top: -7px' + h[j:]
                keys.append([k, nk, mx]); continue
            c = '' if not col.match(nk) else 'center' if nk[:2] in ('tp', 'cn') else 'flex-start'
            if c: img = f'<span style="display: {{{{{k}VwD}}}}; align-items: center; gap: 3px; flex-shrink: 0">' + img + '</span>'
            n = len(r.findall(h)); pos = 0
            for _ in range(n):
                i = r.search(h, pos).start(); wrap(i, img, bool(low.match(nk)), c); pos = r.search(h, i).end()
            if k != 'c.' and not nk.startswith('tp'): keys.append([k, nk, mx])
    # draft cards: on the ELO line, always whole
    for m in sorted(set(_pre.findall(r'\{\{((?:pc\d+|pb\d+r\d+)E)\}\}</span></div>', h))):
        k = m[:-1]; one('{{' + m + '}}</span></div>', '{{' + m + '}}' + f'<img src="{{{{{k}Vb}}}}" alt="" aria-hidden="true" style="display: {{{{{k}VbD}}}}; height: 14px; width: auto; flex-shrink: 0; margin-left: 2px"><img src="{CROWN_IMG}" alt="Premium" style="display: {{{{{k}VpD}}}}; height: 13px; width: auto; flex-shrink: 0"><img src="{{{{{k}Vk}}}}" alt="" aria-hidden="true" style="display: {{{{{k}VkD}}}}; height: 14px; width: auto; flex-shrink: 0"></span></div>'); keys.append([k, k + 'N', 2])
    a = 'display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; width: 100%"><div style="position: relative; display: {{lc'
    assert h.count(a) >= 1; h = h.replace(a, a.replace('gap: 8px', 'gap: 11px 8px'))
    # profiles: every badge apart, a tap explains it or opens the channel
    def tap(p, z): return f'<span style="display: {{{{{p}BiD}}}}; align-items: center; gap: 4px; flex-shrink: 0">' + taps(p, z) + '</span>'
    def taps(p, z): return ''.join(f'<img src="{BDG[c]}" alt="{n}" onClick="{{{{{p}Bg{c}}}}}" style="display: {{{{{p}B{c}}}}}; width: {z}px; height: {z}px; flex-shrink: 0">' for c, n in BDN) + f'<img src="{CROWN_IMG}" alt="Premium" onClick="{{{{{p}Bgp}}}}" style="display: {{{{{p}Bp}}}}; height: {z - 1}px; width: auto; flex-shrink: 0">' + ''.join(f'<img src="{WKB[c]}" alt="{n}" onClick="{{{{{p}Bg{c}}}}}" style="display: {{{{{p}B{c}}}}}; width: {z + 1}px; height: {z + 1}px; flex-shrink: 0">' for c, n in (('w', 'Игрок недели'), ('u', 'Пати недели')))
    for hole, p in (('nickT', 'my'), ('pfN', 'pf')):
        q = '<span class="{{%sNc}}">{{%s}}</span>' % (hole, hole); wrap(h.index(q), tap(p, 18)); e = close(parent(parent(h.index(q)).start())).end()
        h = h[:e] + '<div style="display: {{%sBuD}}; align-items: center; gap: 5px; height: 18px">' % p + taps(p, 17) + '</div>' + h[e:]
    i = parent(h.index('<span class="{{pfNNc}}">')).start(); assert h[i:i + 6] == '<span '; h = h[:i] + '<span data-mq="1" ' + h[i + 6:]
    # the shop card
    i = h.index('>КУПИТЬ · 200<'); a = h.rindex('<button', 0, i); b = h.index('</button>', i); t = h[a:b]
    h = h[:a] + t.replace('<button type="button"', '<button type="button" onClick="{{prOpen}}"', 1).replace('КУПИТЬ · 200', '{{prcL}}', 1).replace('<svg', '<svg style="display: {{prcS}}"', 1) + h[b:]
    c0 = h.rindex('<ul', 0, a); c1 = h.index('</ul>', c0); L = h[c0:c1]; li = _pre.findall(r'<li\b.*?</li>', L, _pre.S); assert len(li) == 3
    for old, new in zip(li, ('Clutch Coins ×2 за игру', 'Рамка, корона, цветной ник', 'Анимированный баннер')): L = L.replace(old, _pre.sub(r'(</span>)[^<]*(</li>)', lambda m: m[1] + new + m[2], old), 1)
    h = h[:c0] + L + h[c1:]
    m = _pre.search(r'<span style="display: inline-flex;[^"]*"><b style="[^"]*">200</b>.*? за 7 дней</span>', h[:c0], _pre.S); assert m
    sub = m[0].replace('display: inline-flex', 'display: {{prcA}}', 1).replace('>200<', '>{{prcP}}<', 1).replace(' за 7 дней', ' за 30 дней') + '<span style="display: {{prcB}}; font-size: 13px; color: #2BD46A; font-weight: 700">{{prcT}}</span>'
    h = h[:m.start()] + sub + h[m.end():]
    k0 = h.rindex('<svg' if '<svg' in h[h.rindex('box-shadow: 0 0 20px #FFC53D33', 0, c0):c0] else '<img', 0, m.start()); k1 = h.index('</div>', k0)
    print('shop icon:', h[k0:k0 + 60]); h = h[:h.index('>', h.rindex('box-shadow: 0 0 20px #FFC53D33', 0, k1)) + 1] + f'<img src="{CROWN_IMG}" alt="" style="width: 44px; height: auto">' + h[k1:]
    # admin: the badges after the statuses
    one(ST_ADM, ST_ADM + '\n' + BD_ADM)
    s = s[:x0] + h + s[x1:]
    print('badges by nicks:', len(keys))
    a = '\nrenderVals0() {\n'; assert s.count(a) == 1
    return s.replace(a, '\nBDK = ' + _pj.dumps(keys) + ';' + a, 1)
