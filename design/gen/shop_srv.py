# Shop: «Никнейм» (nick change + gradient nick) and «Услуги» (unwarn, stats reset), paid with Telegram Stars.
# Exec'd at the end of friends_ui.py, after more_ui.py (same namespace: H, overlay, OVERLAYS, STATE_ADD, JS_ADD, RENDER_FN, RENDER_ADD,
# MF/MR/MS/MGL/BTN/INPUT/sect/ico/hdr2 from more_ui.py).
# Server calls go through this.srv_(): demo answers here, the real API in web/src/app.js; payStars_() opens the Telegram invoice there.
import json as _sj

NCL = _sj.load(open('/home/claude/clutch/src/nickcolors.json'))
# space-separated rgb(): the theme pass never touches these, so a gradient (the «Clutch» one too) looks the same in every theme
def _ncrgb(h): return "rgb(%d %d %d)" % (int(h[1:3], 16), int(h[3:5], 16), int(h[5:7], 16))
def ncg(c): return "linear-gradient(90deg, " + ", ".join(_ncrgb(x) for x in c + [c[0]]) + ")"
NCCSS = (".nc{-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent;background-size:200% 100%;text-shadow:none !important;animation:ncFlow 6s linear infinite}"
         "@keyframes ncFlow{from{background-position:0% 50%}to{background-position:-200% 50%}}"
         + "".join(f".nc-{n['id']}{{background-image:{ncg(n['c'])}}}" for n in NCL) +
         ".fxpause .nc{animation-play-state:paused !important}@media (prefers-reduced-motion: reduce){.nc{animation:none}}")

SH_STAR = lambda sz=14, col="currentColor": f'<svg width="{sz}" height="{sz}" viewBox="0 0 24 24" aria-hidden="true" style="flex-shrink: 0"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" fill="{col}"></path></svg>'
GOLD_BTN = f"height: 54px; width: 100%; border: 0; border-radius: 16px; {MF}; font-size: 15px; font-weight: 700; letter-spacing: 1.2px; display: flex; align-items: center; justify-content: center; gap: 7px"
def gold_btn(label_hole, onclick, bg, fg, sh):
    return f'<button type="button" onClick="{H(onclick)}" style="{GOLD_BTN}; background: {H(bg)}; color: {H(fg)}; box-shadow: {H(sh)}">{H(label_hole)}<span style="display: {H(label_hole+"StD")}; line-height: 0">{SH_STAR(15)}</span></button>'
SH_CARD = f"border-radius: 22px; {MGL}; padding: 16px; display: flex; flex-direction: column; gap: 12px"
def sh_hdr(title, sub, back):
    return f'''<div style="display: flex; align-items: center; gap: 12px"><button type="button" onClick="{H(back)}" aria-label="Назад" style="width: 44px; height: 44px; border-radius: 13px; {MGL}; display: flex; align-items: center; justify-content: center; padding: 0; flex-shrink: 0">{MBACK}</button>
<div style="display: flex; flex-direction: column; gap: 2px; min-width: 0; flex-grow: 1"><span style="{MR}; font-size: 23px; line-height: 1.1; color: #FFFFFF">{title}</span><span style="font-size: 13px; color: rgba(255,255,255,0.5); white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{sub}</span></div>
<span style="display: inline-flex; align-items: center; gap: 6px; height: 34px; padding: 0 12px; border-radius: 999px; background: rgba(255,197,61,0.10); border: 1px solid rgba(255,197,61,0.35); color: #FFD66B; {MF}; font-size: 12px; font-weight: 700; letter-spacing: 1px; flex-shrink: 0">{SH_STAR(13)}STARS</span></div>'''
PAYNOTE = f'<span style="text-align: center; font-size: 12px; line-height: 1.45; color: rgba(255,255,255,0.4); padding: 0 10px">Оплата проходит в Telegram. Если услуга не применится, звёзды вернутся автоматически.</span>'

# ---------- «Никнейм» ----------
NK_PREVIEW = f'''<div style="position: relative; overflow: hidden; border-radius: 24px; padding: 18px 16px; background: radial-gradient(circle at 85% 0%, rgba(255,85,0,0.22), rgba(255,85,0,0) 55%), linear-gradient(160deg, #18181B, #0E0E10 70%); border: 1px solid rgba(255,255,255,0.10); display: flex; align-items: center; gap: 14px">
<span style="position: absolute; top: 10px; right: 12px; {MF}; font-size: 10px; font-weight: 700; letter-spacing: 2px; color: rgba(255,255,255,0.45)">ПРЕДПРОСМОТР</span>
<div style="width: 64px; height: 64px; border-radius: 18px; overflow: hidden; flex-shrink: 0; background: linear-gradient(160deg, #2A2A30, #111113); border: 2px solid rgba(255,122,51,0.6)"><img src="{H("avShow")}" alt="" style="width: 100%; height: 100%; object-fit: cover"></div>
<div style="display: flex; flex-direction: column; gap: 5px; min-width: 0; flex-grow: 1">
<span style="{MF}; font-size: 26px; line-height: 1.1; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis"><span class="{H("nkPvC")}">{H("nkPvN")}</span></span>
<span style="display: inline-flex; align-items: center; gap: 6px; font-size: 12.5px; color: {H("nkStC")}"><span style="width: 7px; height: 7px; border-radius: 50%; background: {H("nkStC")}; flex-shrink: 0"></span>{H("nkSt")}</span></div></div>'''

NK_CHANGE = f'''<div style="{SH_CARD}">
<div style="display: flex; flex-direction: column; gap: 3px"><span style="{MF}; font-size: 17px; font-weight: 700; color: #FFFFFF">Новый никнейм</span><span style="font-size: 12.5px; line-height: 1.4; color: rgba(255,255,255,0.5)">Сначала поменяй ник в WalkerX — здесь он должен совпадать с игрой, буква в букву.</span></div>
<input type="text" maxlength="20" autocomplete="off" aria-label="Новый никнейм" placeholder="{H("nkPh")}" value="{H("nkIn")}" onChange="{H("nkInput")}" style="{INPUT}">
<span style="font-size: 12px; color: {H("nkHintC")}; margin-top: -4px">{H("nkHint")}</span>
{gold_btn("nkBuyL", "buyNick", "nkBuyBg", "nkBuyFg", "nkBuySh")}</div>'''

def swatch(i, n):
    return f'''<button type="button" onClick="{H("ncP"+str(i))}" aria-label="Цвет {n["name"]}" style="position: relative; height: 76px; border-radius: 16px; background: {H("ncBg"+str(i))}; border: 1.5px solid {H("ncBd"+str(i))}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 9px; padding: 0 6px; font-family: inherit; transition: border-color 0.2s ease, background 0.2s ease">
<span aria-hidden="true" style="width: 74%; height: 7px; border-radius: 4px; background: {ncg(n["c"])}; box-shadow: 0 0 12px {n["c"][len(n["c"])//2]}55"></span>
<span class="nc nc-{n["id"]}" style="{MF}; font-size: 15px; font-weight: 700; letter-spacing: 0.3px">{n["name"]}</span>
<span aria-hidden="true" style="position: absolute; top: 6px; right: 6px; width: 18px; height: 18px; border-radius: 50%; background: #FF5500; display: {H("ncK"+str(i))}; align-items: center; justify-content: center"><svg width="11" height="11" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#0B0B0C" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"></path></svg></span></button>'''
NC_GRID = '<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px">' + "".join(swatch(i, n) for i, n in enumerate(NCL)) + '</div>'
def term_chip(k, days):
    return f'''<button type="button" onClick="{H("ncT"+str(days))}" style="flex: 1; height: 58px; border-radius: 15px; border: 1.5px solid {H("ncTBd"+str(days))}; background: {H("ncTBg"+str(days))}; color: #FFFFFF; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; font-family: inherit; position: relative">
<span style="{MF}; font-size: 14px; font-weight: 700; letter-spacing: 1px">{days} ДНЕЙ</span><span style="display: inline-flex; align-items: center; gap: 4px; {MS}; font-size: 16px; color: #FFD66B">{H("ncTP"+str(days))}{SH_STAR(12, "#FFC53D")}</span>
{'<span style="position: absolute; top: -8px; right: 10px; ' + MF + '; font-size: 10px; font-weight: 700; letter-spacing: 1px; color: #0B0B0C; background: #2BD46A; border-radius: 5px; padding: 1px 6px">' + H("ncSave") + '</span>' if days == 90 else ''}</button>'''
NK_COLOR = f'''<div style="{SH_CARD}">
<div style="display: flex; align-items: flex-start; justify-content: space-between; gap: 10px"><div style="display: flex; flex-direction: column; gap: 3px"><span style="{MF}; font-size: 17px; font-weight: 700; color: #FFFFFF">Цветной ник</span><span style="font-size: 12.5px; line-height: 1.4; color: rgba(255,255,255,0.5)">Покупается срок. Цвет меняешь сколько угодно, пока он идёт.</span></div>
<button type="button" onClick="{H("ncOff")}" style="display: {H("ncOffD")}; height: 32px; padding: 0 10px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.14); background: transparent; color: rgba(255,255,255,0.7); {MF}; font-size: 11px; font-weight: 700; letter-spacing: 1px; white-space: nowrap; flex-shrink: 0">БЕЗ ЦВЕТА</button></div>
{NC_GRID}
<button type="button" onClick="{H("ncApply")}" style="display: {H("ncApD")}; {BTN}">ПРИМЕНИТЬ ЦВЕТ · БЕСПЛАТНО</button>
<span style="{MF}; font-size: 12px; font-weight: 700; letter-spacing: 2.5px; color: rgba(255,255,255,0.45); margin-top: 2px">{H("ncTermH")}</span>
<div style="display: flex; gap: 8px; margin-top: 4px">{term_chip(0, 30)}{term_chip(1, 90)}</div>
{gold_btn("ncBuyL", "buyNc", "ncBuyBg", "ncBuyFg", "ncBuySh")}</div>'''

NICK_OV = overlay("nkX", "nkPe", 53, f'''{sh_hdr("Никнейм", "Смена ника и цветной ник", "closeNk")}
{NK_PREVIEW}
{NK_COLOR}
{NK_CHANGE}
{PAYNOTE}''')

# ---------- «Услуги» ----------
I_UNWARN = '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"></path><path d="M9.5 9.5l5 5M14.5 9.5l-5 5"></path>'
I_RESET2 = '<path d="M19 12a7 7 0 1 1-2.1-5"></path><path d="M17.5 3.5v4h-4"></path>'
def srv_card(key, icon, col, title, desc):
    return f'''<div style="{SH_CARD}">
<div style="display: flex; align-items: flex-start; gap: 14px"><span style="width: 52px; height: 52px; border-radius: 16px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; background: radial-gradient(circle at 30% 25%, {col}47, {col}14); border: 1px solid {col}55">{ico(icon, 24, col)}</span>
<div style="display: flex; flex-direction: column; gap: 4px; min-width: 0"><span style="{MF}; font-size: 17px; font-weight: 700; color: #FFFFFF">{title}</span><span style="font-size: 12.5px; line-height: 1.45; color: rgba(255,255,255,0.55)">{desc}</span></div></div>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 10px 12px; border-radius: 13px; background: rgba(0,0,0,0.28); border: 1px solid rgba(255,255,255,0.06)"><span style="font-size: 12.5px; color: rgba(255,255,255,0.5)">{H(key+"Lb")}</span><span style="{MF}; font-size: 14px; font-weight: 700; color: {H(key+"VC")}; white-space: nowrap">{H(key+"V")}</span></div>
{gold_btn(key+"L", "buy"+key.capitalize(), key+"Bg", key+"Fg", key+"Sh")}</div>'''
SRV_OV = overlay("svX", "svPe", 53, f'''{sh_hdr("Услуги", "Оплата Telegram Stars", "closeSv")}
{srv_card("unwarn", I_UNWARN, "#FFB020", "Снять предупреждение", "Снимает одно активное предупреждение с аккаунта.")}
{srv_card("reset", I_RESET2, "#2BD46A", "Сброс статистики", "K/D, AVG, победы и винрейт — в ноль. Матчи, история, ELO и уровень остаются.")}
{PAYNOTE}''')

OVERLAYS = OVERLAYS + "\n" + NICK_OV + "\n" + SRV_OV

# ---------- shop main: category cards open the two sheets, prices in Stars ----------
def SHOP_PATCH(shop):
    import re as _r
    def star_price(hole): return f'от {H(hole)} {SH_STAR(12, "#FFC53D")}'
    coin_re = _r.compile(r'от (2 500|5 000) <span role="img" aria-label="Clutch Coins"[^>]*><img[^>]*></span>')
    for title, hole in (('>Никнейм<', 'shFromNk'), ('>Услуги<', 'shFromSv')):
        m = coin_re.search(shop, shop.index(title))
        assert m and m.start() - shop.index(title) < 800, title
        shop = shop[:m.start()] + star_price(hole) + shop[m.end():]
    assert shop.count('data-open=""') == 2
    shop = shop.replace('data-open=""', 'onClick="{{openNick}}"', 1).replace('data-open=""', 'onClick="{{openSrv}}"', 1)
    shop = shop.replace('>3 шт<span aria-hidden="true">·</span>', '>2 услуги<span aria-hidden="true">·</span>', 1)
    shop = shop.replace('>2 шт<span aria-hidden="true">·</span>', '>2 услуги<span aria-hidden="true">·</span>', 1)
    # Баннеры: real count and the «new» badge (moved from Рамки)
    new_badge = shop[shop.index('<span style="align-self: flex-start;'):shop.index('НОВЫХ</span>') + len('НОВЫХ</span>')]
    shop = shop.replace(new_badge, '', 1)
    i = shop.index('>6 шт<span aria-hidden="true">·</span>')
    shop = shop[:i] + '>' + str(len(CAT_BANNERS)) + ' шт' + shop[i + len('>6 шт'):]
    j = shop.index('</span></span></span></div>', i) + len('</span></span></span>')
    shop = shop[:j] + new_badge.replace('+3 НОВЫХ', '+' + str(len(CAT_BANNERS) - 6) + ' НОВЫХ') + shop[j:]
    # Услуги preview: shield (unwarn) + reset instead of the team/hash tiles
    i = shop.index('{{openSrv}}'); a = shop.index('<div style="width: 128px', i); b = shop.index('</div></div>', a) + len('</div>')
    tile2 = lambda svg, ml, z: f'<div style="width: 46px; height: 46px; border-radius: 13px; background: linear-gradient(145deg, #222226, #121214); border: 1px solid rgba(255,255,255,0.10); box-shadow: 0 4px 10px rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; margin-left: {ml}px; z-index: {z}; flex-shrink: 0">{svg}</div>'
    shop = shop[:a] + '<div style="width: 128px; flex-shrink: 0; display: flex; align-items: center">' + tile2(ico(I_UNWARN, 20, "#FFB020"), 0, 0) + tile2(ico(I_RESET2, 20, "#2BD46A"), -12, 1) + shop[b:]
    return shop

STATE_ADD = STATE_ADD + " nk: false, sv: false, nkIn: '', ncSel: 'fire', ncTerm: 30, shBusy: '', shPr: { nick: 29, nc30: 29, nc90: 69, unwarn: 35, reset: 99 }, myNc: 'fire', myNcSel: 'fire', myNcUntil: 1799900000000, warns: 1,"

# closeAll / swipe guards know the two sheets
JS_ADD = JS_ADD.replace("nt: false, ap: false }; }", "nt: false, ap: false, nk: false, sv: false }; }", 1)
assert "nk: false, sv: false }; }" in JS_ADD
# stats after a paid reset: K/D, AVG and winrate count matches since the reset (sp), the match count stays whole
_r1 = "v.meWr = pl ? Math.round((R.wins || 0) / pl * 100) + '%' : '—';"
assert _r1 in RENDER_FN
RENDER_FN = RENDER_FN.replace(_r1, "const sp_ = R.sp != null ? R.sp : pl; v.meWr = sp_ ? Math.round((R.wins || 0) / sp_ * 100) + '%' : '—'; v.meAvg = sp_ ? ((R.kills || 0) / sp_).toFixed(1) : '—';", 1)
_r2 = "avg: pl ? (k / pl).toFixed(1) : '—', wr: pl ? Math.round((R.wins || 0) / pl * 100) : 0 }; }"
assert _r2 in JS_ADD
JS_ADD = JS_ADD.replace(_r2, "avg: (R.sp != null ? R.sp : pl) ? (k / (R.sp != null ? R.sp : pl)).toFixed(1) : '—', wr: (R.sp != null ? R.sp : pl) ? Math.round((R.wins || 0) / (R.sp != null ? R.sp : pl) * 100) : 0 }; }", 1)
_r3 = "wr: pl ? Math.round((u.wins || 0) / pl * 100) : 0,"
assert _r3 in JS_ADD
JS_ADD = JS_ADD.replace(_r3, "wr: (u.sp != null ? u.sp : pl) ? Math.round((u.wins || 0) / (u.sp != null ? u.sp : pl) * 100) : 0, nc: u.nc || '',", 1)
# other players' gradient nicks: friends lists, search, player profile (demo: a couple of coloured friends)
_r4 = "return { r, k: 'f', i, nick: f[0], tag: f[1],"
assert _r4 in JS_ADD
JS_ADD = JS_ADD.replace(_r4, "return { r, k: 'f', i, nc: ['neon', '', 'gold', '', '', 'toxic'][i] || '', nick: f[0], tag: f[1],", 1)
for _a, _b in [("v[p + 'N'] = P ? P.nick : '';", "v[p + 'N'] = P ? P.nick : ''; v[p + 'NNc'] = P && P.nc ? 'nc nc-' + P.nc : '';"),
               ("const t = this.frSt_(P); v[p + 'N'] = P.nick;", "const t = this.frSt_(P); v[p + 'N'] = P.nick; v[p + 'NNc'] = P.nc ? 'nc nc-' + P.nc : '';"),
               ("v.pfN = P.nick;", "v.pfN = P.nick; v.pfNNc = P.nc ? 'nc nc-' + P.nc : '';")]:
    assert RENDER_FN.count(_a) == 1, _a
    RENDER_FN = RENDER_FN.replace(_a, _b, 1)
_r6 = "broadcast: 'сделал рассылку' };"
assert _r6 in RENDER_FN
RENDER_FN = RENDER_FN.replace(_r6, "broadcast: 'сделал рассылку', shop: 'купил в магазине' };", 1)
# demo answers for the canvas
_r5 = "'notifs/read': { ok: true },"
assert _r5 in JS_ADD
JS_ADD = JS_ADD.replace(_r5, _r5 + " shop: { ok: true, prices: this.state.shPr }, 'shop/buy': { ok: true, link: 'demo', order: 1 }, 'shop/order': { ok: true, status: 'done' }, 'shop/nc': { ok: true },", 1)

JS_ADD = JS_ADD + "\nNCL = " + _sj.dumps(NCL, ensure_ascii=False) + ";\n" + r"""
/* ---------- shop: nick, gradient nick, services (Telegram Stars) ---------- */
SHE = { nick_taken: 'Этот ник уже занят', bad_nick: 'Ник: от 2 до 20 символов', same_nick: 'Это и так твой ник', no_warns: 'У тебя нет активных предупреждений', nothing_to_reset: 'Статистика и так пустая', bad_color: 'Выбери цвет', nc_expired: 'Срок цветного ника закончился — продли его', not_registered: 'Сначала пройди регистрацию', banned: 'Аккаунт заблокирован', invoice: 'Telegram не создал счёт, попробуй ещё раз', network: 'Нет связи с сервером, попробуй ещё раз' };
ncOn_() { return (this.state.myNcUntil || 0) > Date.now(); }
openNick = () => { if (this.state.phase !== 5) return; this.click(); this.swipe(); const s = this.state; this.setState({ nk: true, nkIn: '', ncSel: s.myNc || s.myNcSel || 'fire' }); this.shLoad_(); };
closeNk = () => { this.click(); this.swipe(); this.setState({ nk: false }); };
openSrv = () => { if (this.state.phase !== 5) return; this.click(); this.swipe(); this.setState({ sv: true }); this.shLoad_(); };
closeSv = () => { this.click(); this.swipe(); this.setState({ sv: false }); };
shLoad_() { this.srv_('shop').then(r => { if (r && r.ok && r.prices) this.setState({ shPr: Object.assign({}, this.state.shPr, r.prices) }); }); if (this.shRefresh_) this.shRefresh_(); }
nkInput = (e) => { this.setState({ nkIn: String(e && e.target ? e.target.value : '').slice(0, 20) }); };
ncPick_(i) { const id = this.NCL[i].id; if (this.state.ncSel === id) return; this.tick(); this.setState({ ncSel: id }); }
ncT30 = () => { this.tick(); this.setState({ ncTerm: 30 }); };
ncT90 = () => { this.tick(); this.setState({ ncTerm: 90 }); };
ncApply = () => this.ncSet_(this.state.ncSel);
ncOff = () => this.ncSet_('');
ncSet_(id) { if (this.state.shBusy || !this.ncOn_()) return; this.click(); this.setState({ shBusy: 'nc' }); this.srv_('shop/nc', { id }).then(r => { this.setState({ shBusy: '' }); if (!r || !r.ok) { this.showToast(this.SHE[r && r.error] || 'Не получилось, попробуй ещё раз'); return; } this.beep(660, 990, 0.15, 0.05, 'triangle'); this.setState({ myNc: id, myNcSel: id || this.state.myNcSel }); this.showToast(id ? 'Цвет ника изменён' : 'Ник снова обычный'); }); }
buyNick = () => { const n = (this.state.nkIn || '').replace(/\s+/g, ' ').trim(); if (Array.from(n).length < 2) { this.click(); this.showToast('Ник: от 2 до 20 символов'); return; } if (n === this.state.nick) { this.click(); this.showToast('Это и так твой ник'); return; } this.buy_('nick', { nick: n }); };
buyNc = () => this.buy_(this.state.ncTerm === 90 ? 'nc90' : 'nc30', { nc: this.state.ncSel });
buyUnwarn = () => { if (!this.state.warns) { this.click(); this.showToast('Активных предупреждений нет'); return; } this.buy_('unwarn', {}); };
buyReset = () => { if (!this.statsLeft_()) { this.click(); this.showToast('Статистика и так пустая'); return; } this.buy_('reset', {}); };
statsLeft_() { const R = this.state.meR || {}; return !!((R.kills || 0) + (R.deaths || 0) + (R.sp != null ? R.sp : (R.played || 0))); }
buy_(item, extra) {
  if (this.state.shBusy) return; this.click(); this.setState({ shBusy: item });
  const stop = (t) => { this.setState({ shBusy: '' }); if (t) this.showToast(t); };
  this.srv_('shop/buy', Object.assign({ item }, extra)).then(r => {
    if (!r || !r.ok) { stop(this.SHE[r && r.error] || 'Не получилось, попробуй ещё раз'); return; }
    return this.payStars_(r.link).then(st => {
      if (st === 'paid') return this.shWait_(r.order, item, extra, 0);
      stop(st === 'failed' ? 'Оплата не прошла' : '');
    });
  }).catch(() => stop('Не получилось, попробуй ещё раз'));
}
/* Canvas demo: pretend the invoice was paid. The mini app opens Telegram's invoice instead. */
payStars_(link) { return new Promise(res => this.later_(() => res('paid'), 600)); }
shWait_(id, item, extra, n) {
  return this.srv_('shop/order?id=' + id).then(r => {
    const st = r && r.ok ? r.status : '';
    if (st === 'done') { this.setState({ shBusy: '' }); this.shDone_(item, extra); return; }
    if (st === 'refunded' || st === 'refund_failed' || st === 'failed') { this.setState({ shBusy: '' }); this.showToast('Не получилось применить — звёзды вернутся'); return; }
    if (n >= 15) { this.setState({ shBusy: '' }); this.showToast('Оплата принята, услуга применится через минуту'); if (this.shRefresh_) this.shRefresh_(); return; }
    return new Promise(res => this.later_(res, 1000)).then(() => this.shWait_(id, item, extra, n + 1));
  });
}
shDone_(item, extra) {
  const s = this.state, D = 86400e3;
  this.beep(660, 990, 0.15, 0.05, 'triangle'); this.later_(() => this.beep(990, 1320, 0.15, 0.05, 'triangle'), 120);
  if (item === 'nick') this.setState({ nick: extra.nick, nickT: extra.nick, nkIn: '' });
  else if (item === 'unwarn') this.setState({ warns: Math.max(0, (s.warns || 0) - 1) });
  else if (item === 'reset') this.setState({ meR: Object.assign({}, s.meR || {}, { kills: 0, deaths: 0, assists: 0, wins: 0, sp: 0 }) });
  else this.setState({ myNc: extra.nc, myNcSel: extra.nc, myNcUntil: Math.max(Date.now(), s.myNcUntil || 0) + (item === 'nc90' ? 90 : 30) * D });
  this.showToast({ nick: 'Ник изменён', unwarn: 'Предупреждение снято', reset: 'Статистика сброшена' }[item] || 'Цветной ник включён');
  if (this.shRefresh_) this.later_(() => this.shRefresh_(), 400);
}
dmy_(t) { const d = new Date(t), p = (x) => String(x).padStart(2, '0'); return p(d.getDate()) + '.' + p(d.getMonth() + 1) + '.' + d.getFullYear(); }
/* Case opening and the prize reveal: background effects (sparks, floating cases, animated art) stay paused until the reveal closes. */
fxHold_(on) { if (on === !!this.fxHeld_) return; this.fxHeld_ = on; if (this.fxPause_) this.fxPause_(on); }
/* Own nick in any wrapped nick hole gets the paid gradient (holes listed in NCK at build time). */
renderVals() { const v = this.renderVals0(); const s = this.state; if (this.bdNicks_) this.bdNicks_(v, s); this.fxHold_(!!(s.rv || s.opening || (s.coWin && s.co)));
  const me = s.myNc && this.ncOn_() ? 'nc nc-' + s.myNc : '', nick = s.nick || ''; const K = this.NCK || [];
  const NM = this.ncMap_ ? this.ncMap_(s) : {};
  for (let i = 0; i < K.length; i++) { const k = K[i], c = k + 'Nc'; if (v[c]) continue; const t = v[k]; v[c] = me && nick && typeof t === 'string' && (t === nick || t.indexOf(nick + ' ') === 0) ? me : (typeof t === 'string' && NM[t] ? 'nc nc-' + NM[t] : ''); }
  /* Level pictures (build_app «level badges»): a number 1–10 shows the picture, anything else (calibration «?») the old hexagon. */
  const LK = this.LVK || [], LU = this.LVURL || [], NOI = 'data:image/gif;base64,R0lGODlhAQABAAAAACw=';
  const CAL = this.LVCAL || NOI, isCal = x => String(x == null ? '' : x).trim() === '?';
  for (let i = 0; i < LK.length; i++) { const k = LK[i], n = parseInt(v[k + 'LN'], 10), ok = n >= 1 && n <= 10 && String(n) === String(v[k + 'LN']).trim(), cal = !ok && isCal(v[k + 'LN']);
    v[k + 'LI'] = ok ? LU[n - 1] : (cal ? CAL : NOI); v[k + 'LID'] = ok || cal ? 'block' : 'none'; v[k + 'LSD'] = ok || cal ? 'none' : 'block'; if (cal && v[k + 'CalD'] !== undefined) v[k + 'CalD'] = 'none'; }
  ['meh', 'pfh', 'mrh'].forEach(p => { const n = parseInt(v[p + 'N'], 10), ok = n >= 1 && n <= 10 && String(n) === String(v[p + 'N']).trim(), cal = !ok && isCal(v[p + 'N']);
    v[p + 'I'] = ok ? LU[n - 1] : (cal ? CAL : NOI); v[p + 'ID'] = ok || cal ? 'block' : 'none'; v[p + 'SD'] = ok || cal ? 'none' : 'block'; v[p + 'SpD'] = ok || cal ? 'none' : 'flex'; });
  /* Clan tag before every nick (clan_ui.py): mine from myClan, real players from server lists, demo players from their pool. */
  const TG = this.TGK || [], TB = this.TGB_ || (this.TGB_ = (this.TGB || []).reduce((o, k) => (o[k] = 1, o), {})), MC = s.myClan, TM = this.tagMap_ ? this.tagMap_(s) : {};
  for (let i = 0; i < TG.length; i++) { const k = TG[i], t = v[k]; let e = null;
    if (typeof t === 'string' && t) { if (MC && nick && (t === nick || t.indexOf(nick + ' ') === 0)) e = [MC.tag, MC.color || '', '']; else e = TM[t] || TM[t.replace(' ♛', '')] || null; }
    v[k + 'Tg'] = e ? '[' + e[0] + ']' : ''; v[k + 'TgD'] = e ? (TB[k] ? 'block' : 'inline') : 'none'; v[k + 'TgNc'] = e && e[1] ? 'nc nc-' + e[1] : ''; v[k + 'TgC'] = e && !e[1] && e[2] ? e[2] : '#FFFFFF'; }
  return v; }
"""
RENDER_FN = RENDER_FN + r"""
shopVals(s) {
  const v = {}, P = s.shPr || {}, on = this.ncOn_(), busy = s.shBusy, sel = s.ncSel || 'fire';
  v.nkX = s.nk ? '0%' : '105%'; v.nkPe = s.nk ? 'auto' : 'none'; v.svX = s.sv ? '0%' : '105%'; v.svPe = s.sv ? 'auto' : 'none';
  v.openNick = this.openNick; v.openSrv = this.openSrv; v.closeNk = this.closeNk; v.closeSv = this.closeSv;
  v.shFromNk = String(Math.min(P.nick || 29, P.nc30 || 29)); v.shFromSv = String(Math.min(P.unwarn || 35, P.reset || 99));
  // preview: typed nick (if any) in the selected gradient
  const typed = (s.nkIn || '').trim();
  v.nkPvN = typed || s.nick || 'player'; v.nkPvC = 'nc nc-' + sel;
  const nm = (id) => { const n = this.NCL.find(x => x.id === id); return n ? n.name : ''; };
  if (on) { v.nkSt = (s.myNc ? '«' + nm(s.myNc) + '»' : 'Без цвета') + ' · до ' + this.dmy_(s.myNcUntil); v.nkStC = '#2BD46A'; }
  else if (s.myNcUntil) { v.nkSt = 'Срок цветного ника закончился'; v.nkStC = '#FF9A5C'; }
  else { v.nkSt = 'Цвет не куплен · выбери и попробуй'; v.nkStC = 'rgba(255,255,255,0.5)'; }
  this.NCL.forEach((n, i) => { const a = sel === n.id, cur = on && s.myNc === n.id; v['ncP' + i] = () => this.ncPick_(i); v['ncBd' + i] = a ? '#FF5500' : (cur ? 'rgba(43,212,106,0.6)' : 'rgba(255,255,255,0.08)'); v['ncBg' + i] = a ? 'rgba(255,85,0,0.10)' : '#101012'; v['ncK' + i] = a ? 'flex' : 'none'; });
  v.ncOff = this.ncOff; v.ncOffD = on && s.myNc ? 'block' : 'none';
  v.ncApply = this.ncApply; v.ncApD = on && sel !== s.myNc ? 'block' : 'none';
  v.ncTermH = on ? 'ПРОДЛИТЬ СРОК' : 'СРОК'; v.ncT30 = this.ncT30; v.ncT90 = this.ncT90;
  [30, 90].forEach(d => { const a = (s.ncTerm || 30) === d; v['ncTBd' + d] = a ? '#FFC53D' : 'rgba(255,255,255,0.10)'; v['ncTBg' + d] = a ? 'rgba(255,197,61,0.10)' : 'rgba(255,255,255,0.03)'; v['ncTP' + d] = String(P['nc' + d] || (d === 30 ? 29 : 69)); });
  const p30 = P.nc30 || 29, p90 = P.nc90 || 69; v.ncSave = '−' + Math.max(0, Math.round((1 - p90 / (p30 * 3)) * 100)) + '%';
  const gold = (k, label, ok, b) => { v[k + 'L'] = b ? 'ОПЛАТА…' : label; v[k + 'LStD'] = ok && !b ? 'inline' : 'none'; v[k + 'Bg'] = ok ? 'linear-gradient(180deg, #FFD66B, #E0A21A)' : '#1C1C20'; v[k + 'Fg'] = ok ? '#2A1A00' : '#6E6E75'; v[k + 'Sh'] = ok && !b ? '0 8px 24px rgba(255,180,40,0.28)' : 'none'; };
  const nP = (s.ncTerm || 30) === 90 ? p90 : p30;
  gold('ncBuy', (on ? 'ПРОДЛИТЬ · ' : 'КУПИТЬ · ') + nP, true, busy === 'nc30' || busy === 'nc90'); v.buyNc = this.buyNc;
  // nick change
  const nOk = Array.from(typed).length >= 2 && typed !== s.nick;
  v.nkIn = s.nkIn || ''; v.nkInput = this.nkInput; v.nkPh = s.nick ? 'Сейчас: ' + s.nick : 'Новый ник';
  v.nkHint = typed && !nOk ? (typed === s.nick ? 'Это и так твой ник' : 'Минимум 2 символа') : 'От 2 до 20 символов'; v.nkHintC = typed && !nOk ? '#FF9A5C' : 'rgba(255,255,255,0.4)';
  gold('nkBuy', 'СМЕНИТЬ НИК · ' + (P.nick || 29), nOk, busy === 'nick'); v.buyNick = this.buyNick;
  // services
  const w = s.warns || 0, R = s.meR || {}, sp = R.sp != null ? R.sp : (R.played || 0), k = R.kills || 0, d = R.deaths || 0;
  v.unwarnLb = 'Активных предупреждений'; v.unwarnV = String(w); v.unwarnVC = w ? '#FFB020' : '#2BD46A';
  gold('unwarn', w ? 'СНЯТЬ · ' + (P.unwarn || 35) : 'ПРЕДУПРЕЖДЕНИЙ НЕТ', w > 0, busy === 'unwarn'); v.buyUnwarn = this.buyUnwarn;
  const left = this.statsLeft_();
  v.resetLb = 'Сейчас'; v.resetV = left ? 'K/D ' + ((k || d) ? (k / Math.max(1, d)).toFixed(2) : '—') + ' · WR ' + (sp ? Math.round((R.wins || 0) / sp * 100) : 0) + '%' : 'пусто'; v.resetVC = '#FFFFFF';
  gold('reset', left ? 'СБРОСИТЬ · ' + (P.reset || 99) : 'СТАТИСТИКА ПУСТАЯ', left, busy === 'reset'); v.buyReset = this.buyReset;
  return v;
}
"""
RENDER_ADD = RENDER_ADD + " ...this.shopVals(s),"
