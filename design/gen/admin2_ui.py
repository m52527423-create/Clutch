# Promo codes (activation in «Ещё», creation in the admin panel), the admin panel's statistics, project settings
# and player economy, prices taken from the server settings. Exec'd at the end of friends_ui.py, after econ_ui.py.
import json as _aj

CASE_N = len(CASE_LIST)
NCL_A = _aj.load(open('/home/claude/clutch/src/nickcolors.json'))

def albl(t):
    return f'<span style="{MF}; font-size: 11.5px; font-weight: 700; letter-spacing: 2px; color: rgba(255,255,255,0.45)">{t}</span>'

def acard(inner, extra=""):
    return f'<div style="border-radius: 20px; {MGL}; padding: 14px; display: flex; flex-direction: column; gap: 10px; {extra}">{inner}</div>'

def tchip(prefix, k, label, extra=""):
    """Chip whose colours come from holes {prefix}B_k / Bd_k / C_k, onClick {prefix}_k."""
    return chip(label, H(f"{prefix}_{k}"), H(f"{prefix}B_{k}"), H(f"{prefix}Bd_{k}"), H(f"{prefix}C_{k}"), extra)

SMALL = "height: 34px; padding: 0 11px; font-size: 11.5px"
NUM_IN = f"height: 40px; box-sizing: border-box; padding: 0 12px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.04); color: #FFFFFF; font-size: 15px; font-family: inherit; outline: none"
I_WHEEL = '<circle cx="12" cy="12" r="8.5"></circle><path d="M12 3.5v17M3.5 12h17M6 6l12 12M18 6L6 18"></path>'
I_PEN = '<path d="M4 20h4l10.5-10.5a2.8 2.8 0 0 0-4-4L4 16z"></path><path d="M13.5 6.5l4 4"></path>'
I_GIFT = '<rect x="3.5" y="8" width="17" height="4.5" rx="1"></rect><path d="M5 12.5V20h14v-7.5M12 8v12"></path><path d="M12 8c-1.5-3.5-5.5-4-5.5-1.5S10 8 12 8zM12 8c1.5-3.5 5.5-4 5.5-1.5S14 8 12 8z"></path>'
I_TICKET = '<path d="M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z"></path><path d="M10 7v10" stroke-dasharray="2 2"></path>'
I_COINS = '<ellipse cx="12" cy="7" rx="7" ry="3"></ellipse><path d="M5 7v5c0 1.7 3.1 3 7 3s7-1.3 7-3V7M5 12v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"></path>'
I_STAR = '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z"></path>'
I_DICE = '<rect x="4" y="4" width="16" height="16" rx="3.5"></rect><circle cx="9" cy="9" r="1.2" fill="currentColor"></circle><circle cx="15" cy="15" r="1.2" fill="currentColor"></circle><circle cx="15" cy="9" r="1.2" fill="currentColor"></circle><circle cx="9" cy="15" r="1.2" fill="currentColor"></circle>'
I_CASE = '<rect x="3.5" y="8" width="17" height="11.5" rx="2.2"></rect><path d="M9 8V6.5A1.5 1.5 0 0 1 10.5 5h3A1.5 1.5 0 0 1 15 6.5V8M3.5 13.2h17M12 11.6v3.2"></path>'
I_LINK = '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"></path><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"></path>'

# ---------- a reward as a row (promo result, promo builder, admin) ----------
def rw_row(p):
    return f'''<div style="display: flex; align-items: center; gap: 12px; padding: 10px 12px 10px 10px; border-radius: 16px; background: rgba(255,255,255,0.035); border: 1px solid rgba(255,255,255,0.08)">
<span style="position: relative; width: 46px; height: 46px; flex-shrink: 0; border-radius: 13px; overflow: hidden; background: {H(p+".bg")}; border: 1px solid {H(p+".bd")}; display: flex; align-items: center; justify-content: center">
<img src="{H(p+".img")}" alt="" style="display: {H(p+".imgD")}; width: {H(p+".iw")}; height: {H(p+".ih")}; object-fit: {H(p+".fit")}; object-position: {H(p+".pos")}">
<span style="display: {H(p+".coinD")}; line-height: 0">{coin(30)}</span>
<span style="display: {H(p+".dC")}; line-height: 0">{ico(I_CASE, 24, "#FF7A33")}</span>
<span style="display: {H(p+".dS")}; line-height: 0">{ico(I_WHEEL, 24, "#FF9A5C")}</span>
<span style="display: {H(p+".dN")}; line-height: 0">{ico(I_PEN, 22, "#FFC53D")}</span>
<span style="display: {H(p+".dU")}; line-height: 0">{ico(I_UNWARN, 22, "#FFB020")}</span>
<span style="display: {H(p+".dR")}; line-height: 0">{ico(I_RESET2, 22, "#2BD46A")}</span>
<span style="display: {H(p+".dG")}; {MR}; font-size: 19px; background: {H(p+".gr")}; -webkit-background-clip: text; background-clip: text; color: transparent">Aa</span></span>
<span style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px"><span style="{MF}; font-size: 14.5px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H(p+".t")}</span><span style="font-size: 12px; color: {H(p+".sc")}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H(p+".s")}</span></span>
<button type="button" onClick="{H(p+".x")}" aria-label="Убрать" style="display: {H(p+".xD")}; width: 34px; height: 34px; flex-shrink: 0; border-radius: 10px; border: 1px solid rgba(255,90,90,0.4); background: rgba(255,59,69,0.08); color: #FF7A7A; font-size: 16px; font-weight: 700; padding: 0">✕</button></div>'''

# ---------- reward editor (promo builder and «выдать игроку») ----------
RW_TYPES = [('coins', 'МОНЕТЫ'), ('spins', 'РУЛЕТКА'), ('case', 'КЕЙС'), ('frame', 'РАМКА'), ('banner', 'БАННЕР'), ('skin', 'СКИН'),
            ('nc', 'ЦВЕТНОЙ НИК'), ('v_nick', 'СМЕНА НИКА'), ('v_unwarn', 'СНЯТИЕ ВАРНА'), ('v_reset', 'СБРОС СТАТЫ')]
RW_ITEM = f'''<button type="button" onClick="{H("q.pick")}" style="position: relative; overflow: hidden; height: {H("q.h")}; border-radius: 14px; padding: 0; border: 1.5px solid {H("q.bd")}; background: #0E0E10; font-family: inherit">
<img src="{H("q.img")}" alt="" style="position: absolute; left: 50%; top: {H("q.top")}; transform: translate(-50%, -50%); width: {H("q.iw")}; height: {H("q.ih")}; object-fit: {H("q.fit")}; object-position: {H("q.pos")}">
<span aria-hidden="true" style="position: absolute; inset: 0; background: {H("q.sh")}"></span>
<span style="position: absolute; left: 8px; right: 8px; bottom: 6px; display: flex; flex-direction: column; align-items: {H("q.al")}; gap: 1px"><span style="{MF}; font-size: 12px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%">{H("q.n")}</span><span style="{MF}; font-size: 9px; font-weight: 700; letter-spacing: 1px; color: {H("q.rc")}">{H("q.r")}</span></span>
<span style="display: {H("q.ok")}; position: absolute; top: 6px; right: 6px; width: 20px; height: 20px; border-radius: 50%; background: #FF5500; color: #0B0B0C; font-size: 12px; font-weight: 800; align-items: center; justify-content: center">✓</span></button>'''
RW_SW = f'''<button type="button" onClick="{H("g.pick")}" aria-label="{H("g.n")}" style="height: 44px; border-radius: 12px; border: 1.5px solid {H("g.bd")}; background: #0E0E10; padding: 0 6px; display: flex; align-items: center; justify-content: center; font-family: inherit"><span style="{MR}; font-size: 14px; background: {H("g.bg")}; -webkit-background-clip: text; background-clip: text; color: {H("g.c")}; white-space: nowrap">{H("g.n")}</span></button>'''
RW_EDITOR = f'''<div style="display: flex; flex-direction: column; gap: 12px">
<div style="display: flex; flex-wrap: wrap; gap: 6px">{"".join(tchip("rwT", k, t, SMALL) for k, t in RW_TYPES)}</div>
<div style="display: {H("rwND")}; flex-direction: column; gap: 8px">{albl(H("rwNL"))}
<div style="display: flex; gap: 6px; align-items: center">{"".join(chip(H("rwQ" + str(i)), H("rwQo" + str(i)), H("rwQB" + str(i)), H("rwQBd" + str(i)), H("rwQC" + str(i)), "height: 38px; padding: 0 10px; font-size: 12px") for i in range(4))}
<input type="text" inputmode="numeric" value="{H("rwN")}" onChange="{H("rwNIn")}" aria-label="Количество" style="{NUM_IN}; flex: 1 1 0; min-width: 0; text-align: center"></div></div>
<div style="display: {H("rwCD")}; flex-direction: column; gap: 8px">{albl("КАКОЙ КЕЙС")}<div style="display: flex; flex-wrap: wrap; gap: 6px">{"".join(tchip("rwC", str(i), n.upper(), SMALL) for i, (k, n, p) in enumerate(CASE_LIST))}</div></div>
<div style="display: {H("rwID")}; flex-direction: column; gap: 8px">{albl(H("rwIL"))}<div class="scr" style="display: grid; grid-template-columns: {H("rwIG")}; gap: 8px; max-height: 330px; overflow-y: auto; padding: 2px">
<sc-for list="{H("rwItems")}" as="q">{RW_ITEM}</sc-for></div></div>
<div style="display: {H("rwGD")}; flex-direction: column; gap: 8px">{albl("ЦВЕТ НИКА")}<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px"><sc-for list="{H("rwSw")}" as="g">{RW_SW}</sc-for></div></div>
<div style="display: flex; flex-direction: column; gap: 6px">{albl("ПРЕДПРОСМОТР")}<sc-for list="{H("rwPv")}" as="w">{rw_row("w")}</sc-for></div></div>'''

# ---------- «Ещё»: promo code card + sheet ----------
PC_CARD = f'''<button type="button" onClick="{H("moPromo")}" style="display: flex; position: relative; overflow: hidden; align-items: center; gap: 14px; width: 100%; padding: 14px 14px 14px 16px; border-radius: 22px; border: 1px solid rgba(255,122,51,0.45); background: radial-gradient(circle at 88% 20%, rgba(255,85,0,0.30), rgba(255,85,0,0) 55%), linear-gradient(120deg, #1F120A, #121212 65%); text-align: left; font-family: inherit; color: inherit">
<span style="width: 50px; height: 50px; border-radius: 15px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; background: linear-gradient(145deg, #FF8A3D, #FF5500); box-shadow: 0 6px 18px rgba(255,85,0,0.35)">{ico(I_GIFT, 24, "#1A0A02", 2.1)}</span>
<span style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px"><span style="{MF}; font-size: 16px; font-weight: 700; color: #FFFFFF">Промокод</span><span style="font-size: 12.5px; color: rgba(255,255,255,0.55)">Введи код и забери награду</span></span>{CHEV}</button>
'''
assert OVERLAYS.count('{{moStD}}') == 1
_i = OVERLAYS.index('{{moStD}}'); _a = OVERLAYS.rfind('<button', 0, _i); _b = OVERLAYS.index('</button>', _i) + len('</button>')
OVERLAYS = OVERLAYS[:_b] + "\n" + PC_CARD + OVERLAYS[_b:]

PROMO = ov("prmX", "prmPe", 57, hdr2("Промокод", "prmSub", "prmClose") + f'''
<div style="position: relative; overflow: hidden; border-radius: 24px; padding: 22px 16px 18px; background: radial-gradient(circle at 50% 0%, rgba(255,85,0,0.28), rgba(255,85,0,0) 60%), linear-gradient(180deg, #17110D, #0E0E10); border: 1px solid rgba(255,122,51,0.35); display: flex; flex-direction: column; align-items: center; gap: 14px; text-align: center">
<span style="width: 64px; height: 64px; border-radius: 20px; display: flex; align-items: center; justify-content: center; background: linear-gradient(145deg, #FF8A3D, #FF5500); box-shadow: 0 10px 30px rgba(255,85,0,0.4)">{ico(I_GIFT, 32, "#1A0A02", 2)}</span>
<span style="{MR}; font-size: 22px; color: #FFFFFF">Есть промокод?</span>
<span style="font-size: 13px; line-height: 1.5; color: rgba(255,255,255,0.55); margin-top: -6px">Коды раздаём в канале, группе и на турнирах. Один код — один раз на аккаунт.</span>
<input type="text" value="{H("prmIn")}" onChange="{H("prmInIn")}" placeholder="ВВЕДИ КОД" aria-label="Промокод" autocapitalize="characters" autocomplete="off" spellcheck="false" maxlength="24" style="width: 100%; box-sizing: border-box; height: 58px; padding: 0 14px; border-radius: 16px; border: 1.5px solid {H("prmBd")}; background: rgba(0,0,0,0.35); color: #FFFFFF; {MS}; font-size: 26px; letter-spacing: 4px; text-align: center; outline: none">
<span style="display: {H("prmErrD")}; font-size: 13px; line-height: 1.4; color: #FF7A7A">{H("prmErr")}</span>
<button type="button" onClick="{H("prmGo")}" style="{BTN}; opacity: {H("prmOp")}">{H("prmBtn")}</button></div>
<div style="display: {H("prmResD")}; flex-direction: column; gap: 10px; border-radius: 22px; padding: 16px; background: linear-gradient(160deg, rgba(43,212,106,0.14), rgba(255,255,255,0.02) 60%); border: 1px solid rgba(43,212,106,0.4)">
<div style="display: flex; align-items: center; gap: 10px"><span style="width: 34px; height: 34px; border-radius: 50%; background: #2BD46A; color: #0B0B0C; font-size: 18px; font-weight: 800; display: flex; align-items: center; justify-content: center; flex-shrink: 0">✓</span>
<div style="display: flex; flex-direction: column; gap: 2px"><span style="{MF}; font-size: 16px; font-weight: 700; color: #FFFFFF">Промокод активирован</span><span style="font-size: 12.5px; color: rgba(255,255,255,0.55)">{H("prmResC")}</span></div></div>
<sc-for list="{H("prmRes")}" as="w">{rw_row("w")}</sc-for>
<span style="font-size: 12.5px; line-height: 1.45; color: rgba(255,255,255,0.55)">Монеты уже на балансе, предметы — в «Магазин» → «Инвентарь».</span>
<button type="button" onClick="{H("prmBag")}" style="{BTN2}">ОТКРЫТЬ ИНВЕНТАРЬ</button></div>''')

# ---------- admin panel: new tabs ----------
_old_tabs = '{{adTo_pl}}'
assert OVERLAYS.count(_old_tabs) == 1
_i = OVERLAYS.index(_old_tabs); _a = OVERLAYS.rfind('<button', 0, _i)
OVERLAYS = OVERLAYS[:_a] + atab("sx", "СТАТИСТИКА") + OVERLAYS[_a:]
_i = OVERLAYS.index('{{adTo_mt}}'); _b = OVERLAYS.index('</button>', _i) + len('</button>')
OVERLAYS = OVERLAYS[:_b] + atab("pr", "ПРОМОКОДЫ") + atab("dr", "АИРДРОП") + OVERLAYS[_b:]
_i = OVERLAYS.index('{{adTo_bc}}'); _b = OVERLAYS.index('</button>', _i) + len('</button>')
OVERLAYS = OVERLAYS[:_b] + atab("cf", "НАСТРОЙКИ") + OVERLAYS[_b:]

def kpi(k, label, icon, color):
    return f'''<div style="border-radius: 18px; {MGL}; padding: 12px; display: flex; flex-direction: column; gap: 7px; min-width: 0">
<div style="display: flex; align-items: center; gap: 8px"><span style="width: 28px; height: 28px; border-radius: 9px; flex-shrink: 0; background: {color}22; display: flex; align-items: center; justify-content: center">{ico(icon, 16, color)}</span><span style="font-size: 11.5px; line-height: 1.2; color: rgba(255,255,255,0.55)">{label}</span></div>
<span style="{MS}; font-size: 27px; line-height: 1; color: #FFFFFF; white-space: nowrap">{H(k + "V")}</span>
<span style="font-size: 11.5px; color: {H(k + "DC")}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H(k + "D")}</span></div>'''

BAR = f'''<div style="flex: 1 1 0; min-width: 0; height: 100%; display: flex; align-items: flex-end; gap: 1px"><div style="flex: 1 1 0; height: {H("b.h")}; min-height: 2px; border-radius: 3px 3px 1px 1px; background: {H("b.bg")}"></div><div style="display: {H("b.d2")}; flex: 1 1 0; height: {H("b.h2")}; min-height: 2px; border-radius: 3px 3px 1px 1px; background: {H("b.bg2")}"></div></div>'''
def chart(k, title, legend=""):
    return f'''<div style="border-radius: 20px; {MGL}; padding: 14px; display: flex; flex-direction: column; gap: 10px">
<div style="display: flex; align-items: flex-end; justify-content: space-between; gap: 10px"><div style="display: flex; flex-direction: column; gap: 4px; min-width: 0">{albl(title)}{legend}</div><span style="{MS}; font-size: 24px; line-height: 1; color: #FFFFFF; white-space: nowrap">{H(k + "T")}</span></div>
<div style="position: relative; height: 92px; display: flex; align-items: flex-end; gap: {H(k + "G")}; border-bottom: 1px solid rgba(255,255,255,0.08); padding-top: 14px"><span style="position: absolute; left: 0; top: 0; font-size: 10px; color: rgba(255,255,255,0.35)">{H(k + "M")}</span><sc-for list="{H(k + "B")}" as="b">{BAR}</sc-for></div>
<div style="display: flex; justify-content: space-between; font-size: 10.5px; color: rgba(255,255,255,0.4)"><span>{H(k + "X0")}</span><span>{H(k + "X1")}</span><span>{H(k + "X2")}</span></div></div>'''
LEG = lambda a, ca, b, cb: f'<span style="display: flex; gap: 10px; font-size: 11px; color: rgba(255,255,255,0.5)"><span style="display: inline-flex; align-items: center; gap: 4px"><span style="width: 8px; height: 8px; border-radius: 2px; background: {ca}"></span>{a}</span><span style="display: inline-flex; align-items: center; gap: 4px"><span style="width: 8px; height: 8px; border-radius: 2px; background: {cb}"></span>{b}</span></span>'

TOP_ROW = f'''<button type="button" onClick="{H("t.open")}" style="display: flex; align-items: center; gap: 10px; width: 100%; padding: 9px 10px; border-radius: 12px; border: 0; background: rgba(255,255,255,0.03); text-align: left; font-family: inherit"><span style="{MS}; font-size: 16px; color: rgba(255,255,255,0.45); width: 18px">{H("t.k")}</span><span style="flex-grow: 1; {MF}; font-size: 14px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("t.nick")}</span><span style="display: inline-flex; align-items: center; gap: 5px; {MS}; font-size: 16px; color: #FFD66B">{coin(15)}{H("t.n")}</span></button>'''

SX = f'''<div style="display: {H("adV_sx")}; flex-direction: column; gap: 10px">
<div style="display: flex; gap: 8px; align-items: center">{tchip("sxD", "7", "7 ДНЕЙ")}{tchip("sxD", "30", "30 ДНЕЙ")}<span style="flex-grow: 1; text-align: right; font-size: 11.5px; color: rgba(255,255,255,0.4)">{H("sxUpd")}</span></div>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px">{kpi("sk1", "Игроков всего", I_USERS, "#FF7A33")}{kpi("sk2", "Активные за период", I_CHART, "#5AB4FF")}{kpi("sk3", "Матчей за период", I_TROPHY, "#2BD46A")}{kpi("sk4", "Stars за период", I_STAR, "#FFC53D")}{kpi("sk5", "Монет у игроков", I_COINS, "#FF9A5C")}{kpi("sk6", "Выводы ждут", I_TICKET, "#FF5A5A")}</div>
{chart("chA", "АКТИВНЫЕ ИГРОКИ")}{chart("chR", "РЕГИСТРАЦИИ")}{chart("chM", "МАТЧИ")}{chart("chS", "STARS")}
{chart("chC", "МОНЕТЫ", LEG("выдано", "#2BD46A", "потрачено", "#FF5A5A"))}{chart("chK", "КЕЙСЫ И ПРОМОКОДЫ", LEG("кейсов", "#A35CFF", "промокодов", "#FF9A5C"))}
{acard(albl("САМЫЕ БОГАТЫЕ") + f'<sc-for list="{H("sxTop")}" as="t">{TOP_ROW}</sc-for>')}</div>'''

# promo codes in the admin panel
PR_CARD = f'''<div style="border-radius: 20px; padding: 14px; background: {H("p.bg")}; border: 1px solid {H("p.bd")}; display: flex; flex-direction: column; gap: 10px">
<div style="display: flex; align-items: center; gap: 10px"><span style="flex-grow: 1; min-width: 0; {MS}; font-size: 24px; letter-spacing: 2px; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("p.code")}</span><span style="padding: 4px 9px; border-radius: 8px; background: {H("p.stBg")}; color: {H("p.stC")}; {MF}; font-size: 10.5px; font-weight: 700; letter-spacing: 1px; white-space: nowrap">{H("p.stT")}</span></div>
<div style="display: flex; flex-wrap: wrap; gap: 6px"><sc-for list="{H("p.rw")}" as="r"><span style="display: inline-flex; align-items: center; gap: 5px; padding: 5px 9px; border-radius: 9px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08); font-size: 12px; color: rgba(255,255,255,0.85); white-space: nowrap">{H("r.t")}</span></sc-for></div>
<div style="display: flex; flex-direction: column; gap: 5px"><div style="display: flex; justify-content: space-between; font-size: 12px; color: rgba(255,255,255,0.6)"><span>{H("p.useT")}</span><span>{H("p.untilT")}</span></div>
<div style="display: {H("p.barD")}; height: 6px; border-radius: 3px; background: rgba(255,255,255,0.07); overflow: hidden"><div style="width: {H("p.barW")}; height: 100%; border-radius: 3px; background: linear-gradient(90deg, #FF7A33, #FF5500)"></div></div>
<span style="font-size: 11.5px; color: rgba(255,255,255,0.4)">{H("p.meta")}</span></div>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px">
<button type="button" onClick="{H("p.copy")}" style="{BTN2}; height: 38px; font-size: 11.5px; display: flex; align-items: center; justify-content: center; gap: 6px">{ico(I_COPY, 15, "#FFFFFF")}КОД</button>
<button type="button" onClick="{H("p.link")}" style="{BTN2}; height: 38px; font-size: 11.5px; display: flex; align-items: center; justify-content: center; gap: 6px">{ico(I_LINK, 15, "#FFFFFF")}ССЫЛКА</button>
<button type="button" onClick="{H("p.uses")}" style="{BTN2}; height: 38px; font-size: 11.5px">{H("p.usesL")}</button>
<button type="button" onClick="{H("p.tog")}" style="{BTN2}; height: 38px; font-size: 11.5px; grid-column: span 2; color: {H("p.togC")}">{H("p.togL")}</button>
<button type="button" onClick="{H("p.del")}" style="height: 38px; border-radius: 14px; border: 1px solid rgba(255,90,90,0.45); background: {H("p.delBg")}; color: {H("p.delC")}; {MF}; font-size: 11.5px; font-weight: 700; letter-spacing: 1px">{H("p.delL")}</button></div>
<div style="display: {H("p.uD")}; flex-direction: column; gap: 6px"><sc-for list="{H("p.u")}" as="u"><button type="button" onClick="{H("u.open")}" style="display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 8px 10px; border-radius: 10px; border: 0; background: rgba(255,255,255,0.04); font-family: inherit; text-align: left"><span style="{MF}; font-size: 13.5px; font-weight: 700; color: #FFFFFF">{H("u.nick")}</span><span style="font-size: 11.5px; color: rgba(255,255,255,0.45)">{H("u.ago")}</span></button></sc-for><span style="display: {H("p.uED")}; font-size: 12.5px; color: rgba(255,255,255,0.45)">Пока никто не активировал</span></div></div>'''

PRV = f'''<div style="display: {H("adV_pr")}; flex-direction: column; gap: 10px">
<button type="button" onClick="{H("pbOpen")}" style="{BTN}; display: flex; align-items: center; justify-content: center; gap: 8px">{ico(I_GIFT, 20, "#0B0B0C", 2.2)}СОЗДАТЬ ПРОМОКОД</button>
<div style="display: flex; gap: 8px">{tchip("prF", "all", "ВСЕ")}{tchip("prF", "on", "АКТИВНЫЕ")}{tchip("prF", "end", "ЗАВЕРШЁННЫЕ")}</div>
<sc-for list="{H("adPr")}" as="p">{PR_CARD}</sc-for>
<span style="display: {H("adPrED")}; padding: 24px 0; text-align: center; font-size: 13px; color: rgba(255,255,255,0.45)">{H("adPrE")}</span></div>'''

# airdrops: the post in the group's chat (src/airdrop.ts)
I_DROP = '<path d="M3.5 10.5a8.5 7.5 0 0 1 17 0c-1.6-1.5-3.6-1.5-5 0-1.7-1.7-5.300-1.7-7 0-1.400-1.500-3.400-1.500-5 0z"></path><path d="M3.500 10.500L9.500 16.500M20.500 10.500L14.500 16.500M8.500 10.500L11 16.500M15.500 10.500L13 16.500"></path><rect x="8.500" y="16.500" width="7" height="5" rx="1"></rect>'
DR_CARD = f'''<div style="border-radius: 20px; padding: 14px; background: {H("d.bg")}; border: 1px solid {H("d.bd")}; display: flex; flex-direction: column; gap: 10px">
<div style="display: flex; align-items: center; gap: 10px"><span style="line-height: 0">{ico(I_DROP, 24, "#FF7A33")}</span><span style="flex-grow: 1; min-width: 0; {MS}; font-size: 22px; letter-spacing: 1px; color: #FFFFFF; white-space: nowrap">{H("d.n")}</span><span style="padding: 4px 9px; border-radius: 8px; background: {H("d.stBg")}; color: {H("d.stC")}; {MF}; font-size: 10.5px; font-weight: 700; letter-spacing: 1px; white-space: nowrap">{H("d.stT")}</span></div>
<div style="display: flex; flex-wrap: wrap; gap: 6px"><sc-for list="{H("d.rw")}" as="r"><span style="display: inline-flex; align-items: center; gap: 5px; padding: 5px 9px; border-radius: 9px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08); font-size: 12px; color: rgba(255,255,255,0.85); white-space: nowrap">{H("r.t")}</span></sc-for></div>
<div style="display: flex; flex-direction: column; gap: 5px"><span style="font-size: 12px; color: rgba(255,255,255,0.6)">{H("d.useT")}</span>
<div style="height: 6px; border-radius: 3px; background: rgba(255,255,255,0.07); overflow: hidden"><div style="width: {H("d.barW")}; height: 100%; border-radius: 3px; background: linear-gradient(90deg, #FF7A33, #FF5500)"></div></div>
<span style="font-size: 11.5px; color: rgba(255,255,255,0.4)">{H("d.meta")}</span></div>
<div style="display: flex; gap: 6px">
<button type="button" onClick="{H("d.post")}" style="{BTN2}; flex: 1 1 0; height: 38px; font-size: 11.5px; display: {H("d.postD")}; align-items: center; justify-content: center; gap: 6px">{ico(I_LINK, 15, "#FFFFFF")}ПОСТ</button>
<button type="button" onClick="{H("d.uses")}" style="{BTN2}; flex: 1 1 0; height: 38px; font-size: 11.5px">{H("d.usesL")}</button>
<button type="button" onClick="{H("d.stop")}" style="display: {H("d.stopD")}; flex: 1.25 1 0; height: 38px; border-radius: 14px; border: 1px solid rgba(255,90,90,0.45); background: {H("d.stopBg")}; color: {H("d.stopC")}; {MF}; font-size: 11px; font-weight: 700; letter-spacing: 0.4px; padding: 0">{H("d.stopL")}</button></div>
<div style="display: {H("d.uD")}; flex-direction: column; gap: 6px"><sc-for list="{H("d.u")}" as="u"><button type="button" onClick="{H("u.open")}" style="display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 8px 10px; border-radius: 10px; border: 0; background: rgba(255,255,255,0.04); font-family: inherit; text-align: left"><span style="{MF}; font-size: 13.5px; font-weight: 700; color: #FFFFFF">{H("u.nick")}</span><span style="font-size: 11.5px; color: rgba(255,255,255,0.45)">{H("u.ago")}</span></button></sc-for><span style="display: {H("d.uED")}; font-size: 12.5px; color: rgba(255,255,255,0.45)">Пока никто не забрал</span></div></div>'''
DRV = f'''<div style="display: {H("adV_dr")}; flex-direction: column; gap: 10px">
<div style="border-radius: 16px; padding: 12px 14px; background: rgba(255,85,0,0.08); border: 1px solid rgba(255,122,51,0.3); font-size: 12.5px; line-height: 1.5; color: rgba(255,255,255,0.75)">В чат ClutchHub придёт ролик «АИРДРОП ПРИБЫЛ!» с кнопкой «Получить». Приз получат первые, кто нажмёт, каждый по одному разу.</div>
<span style="display: {H("drHubD")}; border-radius: 16px; padding: 12px 14px; background: rgba(255,90,90,0.08); border: 1px solid rgba(255,90,90,0.35); font-size: 12.5px; line-height: 1.5; color: #FFB3B3">Группа не подключена. Напиши /hub в ClutchHub, тогда аирдроп можно будет вызвать.</span>
<button type="button" onClick="{H("dbOpen")}" style="{BTN}; display: flex; align-items: center; justify-content: center; gap: 8px">{ico(I_DROP, 22, "#0B0B0C", 2)}ВЫЗВАТЬ АИРДРОП</button>
<sc-for list="{H("adDr")}" as="d">{DR_CARD}</sc-for>
<span style="display: {H("adDrED")}; padding: 24px 0; text-align: center; font-size: 13px; color: rgba(255,255,255,0.45)">{H("adDrE")}</span></div>'''

# project settings
CF_ROW = f'''<div style="display: flex; align-items: center; gap: 10px; padding: 7px 8px 7px 10px; border-radius: 12px; background: rgba(255,255,255,0.03)">
<span style="display: {H("c.imgD")}; position: relative; width: {H("c.iw")}; height: 36px; border-radius: 8px; overflow: hidden; background: #0B0B0C; flex-shrink: 0"><img src="{H("c.img")}" alt="" style="width: 100%; height: 100%; object-fit: {H("c.fit")}; object-position: {H("c.pos")}"></span>
<span style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px"><span style="{MF}; font-size: 13.5px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("c.n")}</span><span style="display: {H("c.sD")}; font-size: 11px; color: {H("c.sc")}; white-space: nowrap">{H("c.s")}</span></span>
<input type="text" inputmode="numeric" value="{H("c.val")}" onChange="{H("c.on")}" aria-label="{H("c.n")}" style="width: 92px; height: 38px; box-sizing: border-box; padding: 0 10px; border-radius: 10px; border: 1.5px solid {H("c.bd")}; background: rgba(255,255,255,0.04); color: #FFFFFF; {MS}; font-size: 17px; text-align: right; outline: none; flex-shrink: 0">
<span style="width: 18px; flex-shrink: 0; display: flex; justify-content: center; line-height: 0"><span style="display: {H("c.uC")}">{coin(16)}</span><span style="display: {H("c.uS")}">{SH_STAR(16, "#FFC53D")}</span><span style="display: {H("c.uP")}; {MF}; font-size: 13px; font-weight: 700; color: rgba(255,255,255,0.5)">%</span></span></div>'''
CF_PK = f'''<div style="display: flex; align-items: center; gap: 8px; padding: 7px 8px 7px 10px; border-radius: 12px; background: rgba(255,255,255,0.03)">
<span style="{MF}; font-size: 13.5px; font-weight: 700; color: #FFFFFF; width: 64px; flex-shrink: 0">{H("c.n")}</span>
<input type="text" inputmode="numeric" value="{H("c.val")}" onChange="{H("c.on")}" aria-label="Монет в пакете" style="flex: 1 1 0; min-width: 0; height: 38px; box-sizing: border-box; padding: 0 10px; border-radius: 10px; border: 1.5px solid {H("c.bd")}; background: rgba(255,255,255,0.04); color: #FFFFFF; {MS}; font-size: 17px; text-align: right; outline: none">{coin(16)}
<input type="text" inputmode="numeric" value="{H("c.val2")}" onChange="{H("c.on2")}" aria-label="Цена в Stars" style="width: 76px; height: 38px; box-sizing: border-box; padding: 0 10px; border-radius: 10px; border: 1.5px solid {H("c.bd2")}; background: rgba(255,255,255,0.04); color: #FFFFFF; {MS}; font-size: 17px; text-align: right; outline: none; flex-shrink: 0">{SH_STAR(16, "#FFC53D")}</div>'''
def cf_sec(k, title, sub="", tmpl=None):
    t = tmpl or CF_ROW
    return acard(f'''<button type="button" onClick="{H("cfO_" + k)}" style="display: flex; align-items: center; gap: 10px; padding: 0; border: 0; background: transparent; text-align: left; font-family: inherit"><span style="flex-grow: 1; display: flex; flex-direction: column; gap: 3px">{albl(title)}<span style="font-size: 12px; color: rgba(255,255,255,0.45)">{sub}</span></span><span style="display: {H("cfN_" + k + "D")}; padding: 3px 8px; border-radius: 8px; background: rgba(255,122,51,0.16); color: #FF9A5C; {MF}; font-size: 10.5px; font-weight: 700; white-space: nowrap">{H("cfN_" + k)}</span><span style="transform: rotate({H("cfR_" + k)}); transition: transform 0.25s ease; line-height: 0">{CHEV}</span></button>
<div style="display: {H("cfV_" + k)}; flex-direction: column; gap: 6px"><sc-for list="{H("cf_" + k)}" as="c">{t}</sc-for>{H("cfX_" + k) if k == "w" else ""}</div>''')
CFV = f'''<div style="display: {H("adV_cf")}; flex-direction: column; gap: 10px">
<div style="border-radius: 16px; padding: 12px 14px; background: rgba(255,197,61,0.08); border: 1px solid rgba(255,197,61,0.3); font-size: 12.5px; line-height: 1.5; color: rgba(255,255,255,0.75)">Изменения сразу действуют у всех игроков. Каждое сохранение уходит в стафф-группу, тема logs.</div>
{cf_sec("cs", "КЕЙСЫ", "Цена открытия в монетах")}
{acard(f'<button type="button" onClick="{H("cfO_w")}" style="display: flex; align-items: center; gap: 10px; padding: 0; border: 0; background: transparent; text-align: left; font-family: inherit"><span style="flex-grow: 1; display: flex; flex-direction: column; gap: 3px">{albl("ШАНСЫ РЕДКОСТЕЙ")}<span style="font-size: 12px; color: rgba(255,255,255,0.45)">В сумме ровно 100%</span></span><span style="padding: 3px 8px; border-radius: 8px; background: {H("cfWBg")}; color: {H("cfWC")}; {MF}; font-size: 10.5px; font-weight: 700; white-space: nowrap">{H("cfWT")}</span><span style="transform: rotate({H("cfR_w")}); transition: transform 0.25s ease; line-height: 0">{CHEV}</span></button><div style="display: {H("cfV_w")}; flex-direction: column; gap: 6px"><sc-for list="{H("cf_w")}" as="c">{CF_ROW}</sc-for></div>')}
{cf_sec("fr", "РАМКИ", "Цена в магазине")}{cf_sec("bn", "БАННЕРЫ", "Цена в магазине")}{cf_sec("th", "ЦВЕТА ОФОРМЛЕНИЯ", "Цена в монетах, оранжевый всегда бесплатный")}
{cf_sec("dy", "НАГРАДА ДНЯ", "Монеты за дни 1–6, на 7-й день кейс")}
{cf_sec("st", "УСЛУГИ ЗА STARS", "Ник, цветной ник, снятие варна, сброс")}
{cf_sec("pk", "ПАКЕТЫ МОНЕТ", "Сколько монет и за сколько Stars", CF_PK)}
{cf_sec("wk", "ИТОГИ НЕДЕЛИ", "Монеты игроку и пати недели, посты в чат").replace("</sc-for>", "</sc-for><button type=\"button\" onClick=\"" + H("wkTest") + "\" style=\"" + BTN2 + "; margin-top: 4px\">" + H("wkTestL") + "</button><span style=\"font-size: 12px; line-height: 1.45; color: rgba(255,255,255,0.45)\">Каждый понедельник в 18:00 МСК. Пример придёт только тебе в личку от бота, монеты никому не начислятся.</span>")}
{cf_sec("ms", "ПРОЧЕЕ", "Старт, повторы, рулетка")}
<button type="button" onClick="{H("cfSave")}" style="{BTN}; opacity: {H("cfSaveOp")}">{H("cfSaveL")}</button>
<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px"><button type="button" onClick="{H("cfUndo")}" style="{BTN2}">ОТМЕНИТЬ ПРАВКИ</button><button type="button" onClick="{H("cfReset")}" style="{BTN2}; color: {H("cfResetC")}; border-color: {H("cfResetBd")}">{H("cfResetL")}</button></div></div>'''

_end = '{{adBcBtn}}</button></div>'
assert OVERLAYS.count(_end) == 1
OVERLAYS = OVERLAYS.replace(_end, _end + "\n" + SX + "\n" + PRV + "\n" + DRV + "\n" + CFV, 1)

# promo builder (over the admin panel)
PB = ov("pbX", "pbPe", 60, hdr2(H("pbTt"), "pbSub", "pbClose") + f'''
{acard(albl("КОД") + f"""<div style="display: flex; gap: 8px"><input type="text" value="{H("pbCode")}" onChange="{H("pbCodeIn")}" placeholder="НАПРИМЕР CLUTCH2027" aria-label="Код промокода" autocapitalize="characters" autocomplete="off" spellcheck="false" maxlength="24" style="{INPUT}; flex: 1 1 0; min-width: 0; {MS}; font-size: 20px; letter-spacing: 2px">
<button type="button" onClick="{H("pbRand")}" aria-label="Случайный код" style="width: 50px; height: 50px; flex-shrink: 0; border-radius: 14px; border: 1px solid rgba(255,122,51,0.45); background: rgba(255,85,0,0.10); display: flex; align-items: center; justify-content: center; padding: 0">{ico(I_DICE, 22, "#FF9A5C")}</button></div>
<span style="font-size: 12px; color: {H("pbCodeHC")}">{H("pbCodeH")}</span>""").replace("display: flex", "display: " + H("pbPD"), 1)}
{acard(albl(H("pbRwT")) + f"""<sc-for list="{H("pbRw")}" as="w">{rw_row("w")}</sc-for><span style="display: {H("pbRwED")}; font-size: 13px; color: rgba(255,255,255,0.45)">Пока пусто — собери награду ниже. Можно несколько: монеты + кейс + скин…</span>""")}
{acard(albl("ДОБАВИТЬ НАГРАДУ") + RW_EDITOR + f"""<button type="button" onClick="{H("pbAdd")}" style="{BTN2}; height: 48px; border-color: rgba(255,122,51,0.6); color: #FF9A5C">{H("pbAddL")}</button>""")}
{acard(albl("СКОЛЬКО АКТИВАЦИЙ") + f"""<div style="display: flex; flex-wrap: wrap; gap: 6px">{tchip("pbM", "inf", "БЕЗ ЛИМИТА", SMALL + "; display: " + H("pbInfD"))}{"".join(tchip("pbM", k, k, SMALL) for k in ("1", "5", "10", "25", "50", "100", "500"))}</div>
<input type="text" inputmode="numeric" value="{H("pbMax")}" onChange="{H("pbMaxIn")}" placeholder="Или своё число" aria-label="Лимит активаций" style="{INPUT}; height: 44px">""")}
{acard(albl("СРОК ДЕЙСТВИЯ") + f"""<div style="display: flex; flex-wrap: wrap; gap: 6px">{"".join(tchip("pbD", k, t, SMALL) for k, t in [("none", "БЕССРОЧНО"), ("1d", "24 ЧАСА"), ("3d", "3 ДНЯ"), ("7d", "7 ДНЕЙ"), ("30d", "30 ДНЕЙ")])}</div>
<input type="datetime-local" value="{H("pbUntil")}" onChange="{H("pbUntilIn")}" aria-label="Действует до" style="{INPUT}; height: 44px; color-scheme: dark">
<span style="font-size: 12px; color: rgba(255,255,255,0.5)">{H("pbUntilT")}</span>""").replace("display: flex", "display: " + H("pbPD"), 1)}
<button type="button" onClick="{H("pbCreate")}" style="{BTN}; opacity: {H("pbOp")}">{H("pbBtn")}</button>''')

# player card: economy
ITEM_ROW = f'''<div style="display: flex; align-items: center; gap: 10px; padding: 8px 8px 8px 10px; border-radius: 14px; background: rgba(255,255,255,0.035)">
<span style="width: 52px; height: 36px; flex-shrink: 0; border-radius: 9px; overflow: hidden; background: #0B0B0C; display: flex; align-items: center; justify-content: center"><img src="{H("w.img")}" alt="" style="width: {H("w.iw")}; height: {H("w.ih")}; object-fit: {H("w.fit")}; object-position: {H("w.pos")}"></span>
<span style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"><span style="{MF}; font-size: 13.5px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("w.t")}</span><span style="font-size: 11.5px; color: {H("w.sc")}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("w.s")}</span></span>
<button type="button" onClick="{H("w.x")}" style="height: 32px; padding: 0 10px; border-radius: 10px; border: 1px solid rgba(255,90,90,0.4); background: rgba(255,59,69,0.08); color: #FF7A7A; {MF}; font-size: 11px; font-weight: 700; flex-shrink: 0">ЗАБРАТЬ</button></div>'''
LOG_ROW = f'''<div style="display: flex; align-items: flex-start; gap: 10px; padding: 9px 10px; border-radius: 12px; background: rgba(255,255,255,0.03)"><span style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 12.5px; line-height: 1.4; color: rgba(255,255,255,0.85); word-break: break-word">{H("l.d")}</span><span style="font-size: 11px; color: rgba(255,255,255,0.4)">{H("l.ago")}</span></span><span style="display: {H("l.cD")}; {MS}; font-size: 15px; color: {H("l.cc")}; white-space: nowrap">{H("l.c")}</span></div>'''
TK_TYPES = [("coins", "МОНЕТЫ"), ("spins", "ПОПЫТКИ"), ("case", "КЕЙСЫ"), ("v_nick", "КУПОН НИКА"), ("v_unwarn", "КУПОН ВАРНА"), ("v_reset", "КУПОН СБРОСА"), ("nc", "ЦВЕТНОЙ НИК")]
AP_ECON = f'''<div style="display: {H("apEcD")}; flex-direction: column; gap: 12px; border-radius: 20px; padding: 14px; background: linear-gradient(160deg, rgba(255,197,61,0.10), rgba(255,255,255,0.02) 55%); border: 1px solid rgba(255,197,61,0.3)">
<div style="display: flex; align-items: center; justify-content: space-between">{albl("ЭКОНОМИКА")}<span style="font-size: 11.5px; color: rgba(255,255,255,0.4)">{H("apEcUpd")}</span></div>
<div style="display: flex; gap: 8px">{stat("apE1", "монет")}{stat("apE2", "попыток")}{stat("apE3", "кейсов")}{stat("apE4", "скинов")}</div>
<span style="display: {H("apEInfD")}; font-size: 12.5px; line-height: 1.5; color: rgba(255,255,255,0.65); white-space: pre-line">{H("apEInf")}</span>
<div style="display: {H("apEItD")}; flex-direction: column; gap: 6px">{albl("ПРЕДМЕТЫ")}<sc-for list="{H("apEIt")}" as="w">{ITEM_ROW}</sc-for></div>
<div style="display: flex; gap: 8px">{tchip("apEM", "give", "ВЫДАТЬ", "flex: 1 1 0")}{tchip("apEM", "take", "ЗАБРАТЬ", "flex: 1 1 0")}</div>
<div style="display: {H("apEGD")}; flex-direction: column; gap: 12px">{RW_EDITOR}</div>
<div style="display: {H("apETD")}; flex-direction: column; gap: 10px"><div style="display: flex; flex-wrap: wrap; gap: 6px">{"".join(tchip("apTk", k, t, SMALL) for k, t in TK_TYPES)}</div>
<div style="display: {H("apTkCD")}; flex-wrap: wrap; gap: 6px">{"".join(tchip("apTkC", str(i), n.upper(), SMALL) for i, (k, n, p) in enumerate(CASE_LIST))}</div>
<input type="text" inputmode="numeric" value="{H("apTkN")}" onChange="{H("apTkNIn")}" placeholder="{H("apTkPh")}" aria-label="Сколько забрать" style="{INPUT}; height: 44px; display: {H("apTkND")}"></div>
<input type="text" value="{H("apEr")}" onChange="{H("apErIn")}" placeholder="Причина (игрок её увидит)" aria-label="Причина" maxlength="200" style="{INPUT}; height: 46px">
<button type="button" onClick="{H("apEGo")}" style="{BTN}; background: {H("apEGoBg")}; color: {H("apEGoC")}">{H("apEGoL")}</button>
<div style="display: flex; flex-direction: column; gap: 6px">{albl("ИСТОРИЯ ЭКОНОМИКИ")}<sc-for list="{H("apELog")}" as="l">{LOG_ROW}</sc-for><span style="display: {H("apELogED")}; font-size: 12.5px; color: rgba(255,255,255,0.45)">Операций пока нет</span></div></div>'''
_hist = 'ИСТОРИЯ НАКАЗАНИЙ</span>'
assert OVERLAYS.count(_hist) == 1
_i = OVERLAYS.index(_hist); _a = OVERLAYS.rfind('<span', 0, _i)
OVERLAYS = OVERLAYS[:_a] + AP_ECON + "\n" + OVERLAYS[_a:]

OVERLAYS = OVERLAYS + "\n" + PROMO + "\n" + PB

# ---------- prices from the server settings: baked numbers become holes ----------
for _i in range(CASE_N):
    _k = '{{oc' + str(_i) + '}}'
    _p = 0
    while True:
        _p = OVERLAYS.find('onClick="' + _k + '"', _p)
        if _p < 0: break
        _gt = OVERLAYS.index('>', _p) + 1
        _end = OVERLAYS.index('</button>', _p)
        _seg = OVERLAYS[_gt:_end]
        _price = f"{CASE_LIST[_i][2]:,}".replace(",", " ")
        _j = _seg.rfind(_price + '</span>')
        assert _j >= 0, (_i, _seg[-200:])
        _seg = _seg[:_j] + H("cP" + str(_i)) + _seg[_j + len(_price):]
        _badge = f'<span style="display: {H("cKD" + str(_i))}; position: absolute; bottom: 96px; left: 50%; transform: translateX(-50%); white-space: nowrap; box-shadow: 0 4px 14px rgba(43,212,106,0.45); z-index: 3; padding: 3px 8px; border-radius: 8px; background: #2BD46A; color: #0B0B0C; {MF}; font-size: 10.5px; font-weight: 700; letter-spacing: 0.5px">{H("cK" + str(_i))}</span>'
        OVERLAYS = OVERLAYS[:_gt] + _badge + _seg + OVERLAYS[_end:]
        _p = _gt + len(_badge) + len(_seg)
# rarity chances in the case screen
for _r, _w in (("common", 55), ("rare", 28), ("epic", 13), ("legend", 4)):
    _t = f'>{RAR[_r][0]}</div>'
    _i = OVERLAYS.find(_t)
    while _i >= 0:
        _j = OVERLAYS.index(f'{_w}%</div>', _i)
        assert _j - _i < 400
        OVERLAYS = OVERLAYS[:_j] + H("rwP_" + _r) + '%</div>' + OVERLAYS[_j + len(f'{_w}%</div>'):]
        _i = OVERLAYS.find(_t, _j)

_shop_patch_prev2 = SHOP_PATCH
def SHOP_PATCH(shop):
    import re as _r
    shop = _shop_patch_prev2(shop)
    for title, hole in (('>Рамки<', 'fFrom'), ('>Баннеры<', 'bFrom')):
        m = _r.compile(r'от (\d[\d ]*) <span role="img" aria-label="Clutch Coins"').search(shop, shop.index(title))
        assert m and m.start() - shop.index(title) < 900, title
        shop = shop[:m.start(1)] + H(hole) + shop[m.end(1):]
    for i, (amt, st, tag) in enumerate([(1000, 100, ""), (5500, 450, "+10%"), (12000, 900, "+20%"), (32000, 2200, "ВЫГОДНО")]):
        a = shop.index('onClick="{{buyPack' + str(i) + '}}"')
        nxt = shop.find('onClick="{{buyPack' + str(i + 1) + '}}"', a)
        b = nxt if nxt > 0 else shop.index('>' + str(st) + '<svg', a) + 200
        seg = shop[a:b]
        amt_s = f"{amt:,}".replace(",", " ")
        assert ('>' + amt_s + '</span>') in seg, (i, amt_s)
        seg = seg.replace('>' + amt_s + '</span>', '>' + H("pkA" + str(i)) + '</span>', 1)
        assert ('>' + str(st) + '<svg') in seg, (i, st)
        seg = seg.replace('>' + str(st) + '<svg', '>' + H("pkS" + str(i)) + '<svg', 1)
        shop = shop[:a] + seg + shop[b:]
    return shop

# the case screen's «free» button follows the per-case free opens
_fr = "  const free = s.freeOpen > 0 && s.coIdx === 0;"
assert RENDER_FN.count(_fr) == 1
RENDER_FN = RENDER_FN.replace(_fr, "  const free = ((s.ckeys || [])[s.coIdx] || 0) > 0;", 1)

# free service uses: the purchase is applied at once
_b = "    if (!r || !r.ok) { stop(this.SHE[r && r.error] || 'Не получилось, попробуй ещё раз'); return; }"
assert JS_ADD.count(_b) == 1
JS_ADD = JS_ADD.replace(_b, _b + "\n    if (r.applied) { this.setState({ shBusy: '' }); this.shDone_(item, extra); if (this.econLoad_) this.econLoad_(0); return; }", 1)

# demo answers in the canvas
_d = "srv_(path, body) {\n"
JS_ADD = JS_ADD.replace(_d, _d + "  if (/^(promo\\/|admin\\/(stats|promo|drop|econ|cfg))/.test(path)) return this.adm2Demo_(path, body || {});\n", 1)

_pm = '"log", "broadcast"]'
assert STATE_ADD.count(_pm) == 1
STATE_ADD = STATE_ADD.replace(_pm, '"log", "broadcast", "stats", "promo", "economy", "settings"]', 1)
STATE_ADD = STATE_ADD + (" prmIn: '', prmBusy: false, prmErr: '', prmRes: null,"
    " rwT: 'coins', rwN: '1000', rwCi: 0, rwI: 0, rwG: '',"
    " pb: false, pbCode: '', pbRw: [], pbMaxK: 'inf', pbMax: '', pbDur: 'none', pbUntil: '', pbBusy: false,"
    " adPr: [], prF: 'all', prUO: 0, prU: [], prDel: 0, pbK: 'promo', adDr: null, adDrH: true, drO: 0, drU: [], drDel: 0,"
    " adSx: null, sxD: 7, sxAt: 0,"
    " apE: null, apEM: 'give', apEr: '', apTk: 'coins', apTkN: '', apTkC: 0, apEBusy: false,"
    " cfS: null, cfD: null, cfE: null, cfOpen: { cs: true }, cfSure: false, cfBusy: false, cfg: null,")
JS_ADD = JS_ADD.replace("nk: false, sv: false, bag: false, bgCf: 0 }; }", "nk: false, sv: false, bag: false, bgCf: 0, pb: false }; }", 1)
assert "bag: false, bgCf: 0, pb: false }; }" in JS_ADD

JS_ADD = JS_ADD + "\nNCLA = " + _aj.dumps(NCL_A, ensure_ascii=False) + ";\n" + r"""
/* ---------- prices and rewards from the server settings ---------- */
cfgApply_(c) { const p = this.cfgSet_(c); if (p) this.setState(p); }
cfgSet_(c) { if (!c) return null;
  (c.frames || []).forEach((p, i) => { if (this.FR[i]) this.FR[i][3] = p; });
  (c.banners || []).forEach((p, i) => { if (this.BN[i]) this.BN[i][3] = p; });
  (c.cases || []).forEach((p, i) => { if (this.CASES[i]) this.CASES[i][2] = p; });
  if (c.daily) this.AMTD = c.daily.slice();
  (c.packs || []).forEach((p, i) => { if (this.PACKS[i]) { this.PACKS[i][0] = p[0]; this.PACKS[i][1] = p[1]; } });
  if (c.weights) this.RWW = Object.assign({}, c.weights);
  if (c.themes && this.THMP) this.THMP = c.themes.slice();
  return { cfg: c, shPr: Object.assign({}, this.state.shPr || {}, c.stars || {}) }; }
RWW = { common: 55, rare: 28, epic: 13, legend: 4 };
plural_(n, a, b, c) { const m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 12 || h > 14) ? b : c; }
/* a reward line → the row the screens draw */
rwView_(r, x) { const f = this.fmt.bind(this), R = this.RAR;
  const o = { img: '', imgD: 'none', iw: '44px', ih: '44px', fit: 'cover', pos: 'center', coinD: 'none', dC: 'none', dS: 'none', dN: 'none', dU: 'none', dR: 'none', dG: 'none', gr: '', bg: 'rgba(255,255,255,0.05)', bd: 'rgba(255,255,255,0.08)', t: '', s: '', sc: 'rgba(255,255,255,0.5)', x: x || (() => {}), xD: x ? 'block' : 'none' };
  if (r.t === 'coins') { o.coinD = 'block'; o.t = '+' + f(r.n) + ' монет'; o.s = 'Clutch Coins на баланс'; }
  else if (r.t === 'spins') { o.dS = 'block'; o.t = r.n + ' ' + this.plural_(r.n, 'попытка', 'попытки', 'попыток') + ' рулетки'; o.s = 'Колесо призов'; o.bg = 'rgba(255,122,51,0.10)'; }
  else if (r.t === 'case') { const C = this.CASES[r.ci] || this.CASES[0]; o.dC = 'block'; o.t = 'Кейс ' + C[1] + (r.n > 1 ? ' ×' + r.n : ''); o.s = 'Бесплатное открытие'; o.bg = 'rgba(255,85,0,0.10)'; }
  else if (r.t === 'frame') { const F = this.FR[r.i] || this.FR[0]; Object.assign(o, { img: F[0], imgD: 'block', iw: '42px', ih: '42px', fit: 'contain', t: 'Рамка «' + F[1] + '»', s: R[F[2]][0], sc: R[F[2]][1], bd: R[F[2]][1] + '66' }); }
  else if (r.t === 'banner') { const B = this.BN[r.i] || this.BN[0]; Object.assign(o, { img: B[0], imgD: 'block', iw: '100%', ih: '100%', pos: (this.BFOC[r.i] || 70) + '% center', t: 'Баннер «' + B[1] + '»', s: R[B[2]][0], sc: R[B[2]][1], bd: R[B[2]][1] + '66' }); }
  else if (r.t === 'skin') { const S = this.SK[r.i] || this.SK[0]; Object.assign(o, { img: S[2], imgD: 'block', iw: '42px', ih: '24px', fit: 'contain', t: S[0], s: R[S[1]][0] + ' · скин', sc: R[S[1]][1], bd: R[S[1]][1] + '66', bg: '#0B0B0C' }); }
  else if (r.t === 'nc') { const n = this.NCLA.find(c => c.id === r.g); o.dG = 'block'; o.gr = 'linear-gradient(90deg, ' + (n || this.NCLA[0]).c.join(', ') + ')'; o.t = 'Цветной ник · ' + r.days + ' ' + this.plural_(r.days, 'день', 'дня', 'дней'); o.s = n ? 'Цвет «' + n.name + '»' : 'Цвет на выбор игрока'; }
  else { const k = { v_nick: ['dN', 'Смена ника'], v_unwarn: ['dU', 'Снятие варна'], v_reset: ['dR', 'Сброс статистики'] }[r.t] || ['dN', r.t]; o[k[0]] = 'block'; o.t = k[1] + (r.n > 1 ? ' ×' + r.n : ''); o.s = 'Купон · бесплатно в магазине'; o.bg = 'rgba(255,197,61,0.10)'; }
  return o; }
rwText_(r) { const v = this.rwView_(r); return v.t; }
/* ---------- the reward editor ---------- */
RWQ = { coins: [500, 1000, 5000, 10000], spins: [1, 3, 5, 10], case: [1, 2, 3, 5], nc: [7, 14, 30, 90], v_nick: [1, 2, 3, 5], v_unwarn: [1, 2, 3, 5], v_reset: [1, 2, 3, 5] };
RWL = { coins: 'СКОЛЬКО МОНЕТ', spins: 'СКОЛЬКО ПОПЫТОК', case: 'СКОЛЬКО ОТКРЫТИЙ', nc: 'НА СКОЛЬКО ДНЕЙ', v_nick: 'СКОЛЬКО РАЗ', v_unwarn: 'СКОЛЬКО РАЗ', v_reset: 'СКОЛЬКО РАЗ' };
rwPick_(t) { this.click(); const q = this.RWQ[t]; this.setState({ rwT: t, rwN: q ? String(q[t === 'coins' ? 1 : t === 'nc' ? 2 : 0]) : '', rwI: 0 }); }
rwCur_(quiet) { const s = this.state, t = s.rwT, n = Math.floor(Number(s.rwN));
  if (t === 'frame' || t === 'banner' || t === 'skin') return { t, i: s.rwI };
  if (!(n > 0)) { if (!quiet) this.showToast('Укажи количество'); return null; }
  if (t === 'case') return { t, ci: s.rwCi, n };
  if (t === 'nc') return { t, days: Math.min(n, 3650), g: s.rwG };
  return { t, n }; }
/* ---------- promo code in «Ещё» ---------- */
PCE = { promo_not_found: 'Такого промокода нет — проверь, как он написан', promo_expired: 'Срок этого промокода закончился', promo_spent: 'Промокод закончился — его уже активировали все', promo_used: 'Ты уже активировал этот промокод', too_many: 'Слишком много попыток — попробуй через час', not_registered: 'Сначала пройди регистрацию', banned: 'Аккаунт заблокирован', network: 'Нет связи с сервером' };
moPromo = () => { this.mvOpen_('pc'); this.setState({ prmErr: '', prmRes: null }); };
prmInIn = (e) => this.setState({ prmIn: e.target.value.toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 24), prmErr: '' });
prmGo = () => { const s = this.state, code = (s.prmIn || '').trim(); if (s.prmBusy) return; if (code.length < 3) { this.showToast('Введи промокод'); return; }
  this.click(); this.setState({ prmBusy: true, prmErr: '' });
  this.srv_('promo/activate', { code }).then(r => { this.setState({ prmBusy: false });
    if (!r || !r.ok) { this.setState({ prmErr: this.PCE[r && r.error] || 'Не получилось, попробуй ещё раз' }); return; }
    this.econApply_(r.state, 0); this.beep(660, 990, 0.15, 0.05, 'triangle'); this.later_(() => this.beep(990, 1320, 0.15, 0.05, 'triangle'), 130);
    this.setState({ prmRes: { code: r.code, got: r.got }, prmIn: '' });
    if ((r.got || []).some(g => g.r.t === 'nc') && this.shRefresh_) this.shRefresh_(); }); };
prmBag = () => { this.click(); this.setState(Object.assign(this.closeAll(), { tab: 2 })); this.later_(() => this.openBag(), 400); };
/* ---------- admin: tabs ---------- */
adTab2_(k) {
  if (k === 'sx') this.sxLoad_();
  if (k === 'pr') { this.prLoad_(); if (!this.state.refLink && this.loadRef_) this.loadRef_(); }
  if (k === 'dr') this.drLoad_();
  if (k === 'cf') this.cfLoad_(); }
/* statistics */
sxLoad_() { const d = this.state.sxD || 7; this.srv_('admin/stats?days=' + d).then(r => { if (r && r.ok) this.setState({ adSx: r, sxAt: Date.now() }); }); }
/* promo codes */
prLoad_() { this.srv_('admin/promos').then(r => { if (r && r.ok) this.setState({ adPr: r.promos }); }); }
prUses_(p) { this.click(); if (this.state.prUO === p.id) { this.setState({ prUO: 0 }); return; } this.setState({ prUO: p.id, prU: [] }); this.srv_('admin/promo/uses?id=' + p.id).then(r => { if (r && r.ok) this.setState({ prU: r.uses }); }); }
prCopy_(t, what) { this.click(); try { navigator.clipboard.writeText(t); } catch (e) {} this.showToast(what + ' скопирован' + (what === 'Код' ? '' : 'а')); }
prLink_(p) { const l = this.state.refLink; if (!l) { this.showToast('Ссылка ещё загружается'); if (this.loadRef_) this.loadRef_(); return; } this.prCopy_(l.replace(/start=ref_\d+/, 'start=promo_' + p.code), 'Ссылка'); }
prSet_(p, action) { if (this.state.adBusy) return; this.click();
  if (action === 'delete' && this.state.prDel !== p.id) { this.setState({ prDel: p.id }); this.later_(() => { if (this.state.prDel === p.id) this.setState({ prDel: 0 }); }, 4000); return; }
  this.setState({ adBusy: true, prDel: 0 }); this.srv_('admin/promo/set', { id: p.id, action }).then(r => { this.setState({ adBusy: false }); if (!r || !r.ok) { this.showToast('Не получилось'); return; } this.showToast({ on: 'Промокод включён', off: 'Промокод выключен', delete: 'Промокод удалён' }[action]); this.prLoad_(); }); }
pbOpen = () => { this.click(); this.swipe(); this.setState({ pb: true, pbK: 'promo', pbCode: '', pbRw: [], pbMaxK: 'inf', pbMax: '', pbDur: 'none', pbUntil: '', rwT: 'coins', rwN: '1000' }); };
dbOpen = () => { this.click(); this.swipe(); this.setState({ pb: true, pbK: 'drop', pbCode: '', pbRw: [], pbMaxK: '10', pbMax: '', pbDur: 'none', pbUntil: '', rwT: 'coins', rwN: '1000' }); };
/* airdrops */
drLoad_() { clearTimeout(this.drT_); this.srv_('admin/drops').then(r => { if (!r || !r.ok) return; this.setState({ adDr: r.drops || [], adDrH: r.hub !== false }); const s = this.state;
  if ((r.drops || []).some(d => d.st === 'live' || d.st === 'new') && s.more && s.mv === 'adm' && s.adT === 'dr') this.drT_ = setTimeout(() => { const q = this.state; if (q.more && q.mv === 'adm' && q.adT === 'dr') { this.drLoad_(); if (q.drO) this.drUses_(q.drO); } }, 5000); }); }
drUses_(id) { this.srv_('admin/drop/uses?id=' + id).then(r => { if (r && r.ok && this.state.drO === id) this.setState({ drU: r.uses }); }); }
drWho_(d) { this.click(); if (this.state.drO === d.id) { this.setState({ drO: 0 }); return; } this.setState({ drO: d.id, drU: [] }); this.drUses_(d.id); }
drPost_(d) { this.click(); const T = window.Telegram && window.Telegram.WebApp; if (T && T.openTelegramLink) T.openTelegramLink(d.link); else window.open(d.link, '_blank'); }
drStop_(d) { if (this.state.adBusy) return; if (!this.sure_('drs:' + d.id, 'Остановить аирдроп? Нажми ещё раз')) return; this.click(); this.setState({ adBusy: true });
  this.srv_('admin/drop/stop', { id: d.id }).then(r => { this.setState({ adBusy: false }); if (!r || !r.ok) this.showToast(r && r.error === 'over' ? 'Он уже закончился' : 'Не получилось'); else this.showToast('Аирдроп #' + d.id + ' остановлен'); this.drLoad_(); }); }
dbCreate_() { const s = this.state, max = this.pbMaxN_(); if (s.pbBusy) return;
  if (!(s.pbRw || []).length) { this.showToast('Добавь хотя бы один приз'); return; }
  if (!max) { this.showToast('Укажи, сколько игроков могут забрать приз'); return; }
  if (!this.sure_('drop')) return;
  this.click(); this.setState({ pbBusy: true });
  this.srv_('admin/drop/create', { rewards: s.pbRw, max }).then(r => { this.setState({ pbBusy: false });
    if (!r || !r.ok) { this.showToast({ no_hub: 'Группа не подключена: напиши /hub в ClutchHub', bad_rewards: 'Проверь призы', bad_max: 'Активаций: от 1 до 100 000', wait: 'Подожди пару секунд: аирдроп только что вызвали', send: 'Telegram не принял пост' + (r && r.info ? ': ' + r.info : '') }[r && r.error] || 'Не получилось, попробуй ещё раз'); return; }
    this.beep(660, 990, 0.15, 0.05, 'triangle'); this.showToast('Аирдроп #' + r.id + ' уже в чате'); this.setState({ pb: false, drO: 0 }); this.drLoad_(); }); }
pbClose = () => { this.swipe(); this.setState({ pb: false }); };
pbCodeIn = (e) => this.setState({ pbCode: e.target.value.toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 24) });
pbRand = () => { this.click(); const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let c = ''; for (let i = 0; i < 6; i++) c += A[Math.floor(Math.random() * A.length)]; this.setState({ pbCode: 'CLUTCH-' + c }); };
pbAdd = () => { const r = this.rwCur_(); if (!r) return; const L = this.state.pbRw || []; if (L.length >= 12) { this.showToast(this.state.pbK === 'drop' ? 'Максимум 12 призов в одном ящике' : 'Максимум 12 наград в одном коде'); return; }
  this.click(); this.beep(660, 880, 0.08, 0.04, 'triangle'); this.setState({ pbRw: L.concat([r]) }); this.showToast('Добавлено: ' + this.rwText_(r)); };
pbMaxIn = (e) => this.setState({ pbMax: e.target.value.replace(/\D/g, '').slice(0, 7), pbMaxK: '' });
pbUntilIn = (e) => this.setState({ pbUntil: e.target.value, pbDur: 'custom' });
pbUntilTs_() { const s = this.state, D = 86400e3, m = { '1d': D, '3d': 3 * D, '7d': 7 * D, '30d': 30 * D };
  if (s.pbDur === 'none') return null; if (m[s.pbDur]) return Date.now() + m[s.pbDur]; const t = s.pbUntil ? new Date(s.pbUntil).getTime() : NaN; return isFinite(t) ? t : null; }
pbMaxN_() { const s = this.state; if (s.pbMaxK === 'inf') return null; const n = Math.floor(Number(s.pbMaxK || s.pbMax)); return n > 0 ? n : null; }
pbCreate = () => { const s = this.state, code = (s.pbCode || '').trim(); if (s.pbBusy) return; if (s.pbK === 'drop') { this.dbCreate_(); return; }
  if (!/^[A-Z0-9_-]{3,24}$/.test(code)) { this.showToast('Код: от 3 до 24 символов — латиница, цифры, - и _'); return; }
  if (!(s.pbRw || []).length) { this.showToast('Добавь хотя бы одну награду'); return; }
  if (s.pbDur === 'custom' && !(this.pbUntilTs_() > Date.now())) { this.showToast('Дата окончания уже прошла'); return; }
  this.click(); this.setState({ pbBusy: true });
  this.srv_('admin/promo/create', { code, rewards: s.pbRw, max: this.pbMaxN_(), until: this.pbUntilTs_() }).then(r => { this.setState({ pbBusy: false });
    if (!r || !r.ok) { this.showToast({ code_taken: 'Такой код уже есть', bad_code: 'Код: латиница, цифры, - и _', bad_rewards: 'Проверь награды', bad_max: 'Лимит: от 1', bad_until: 'Проверь срок' }[r && r.error] || 'Не получилось создать'); return; }
    this.beep(660, 990, 0.15, 0.05, 'triangle'); try { navigator.clipboard.writeText(code); } catch (e) {}
    this.showToast('Промокод ' + code + ' создан и скопирован'); this.setState({ pb: false, prF: 'all' }); this.prLoad_(); }); };
/* player economy */
apEcLoad_(id) { if (!this.has_('economy')) return; this.srv_('admin/econ?id=' + id).then(r => { if (r && r.ok) this.setState({ apE: Object.assign({ at: Date.now() }, r) }); }); }
apEGo = () => { const s = this.state, P = s.apP, reason = (s.apEr || '').trim(); if (!P || s.apEBusy) return; if (reason.length < 3) { this.showToast('Напиши причину — игрок её увидит'); return; }
  let path, body;
  if (s.apEM === 'give') { const r = this.rwCur_(); if (!r) return; path = 'admin/econ/give'; body = { id: P.player.id, reward: r, reason }; }
  else { const t = s.apTk, n = Math.floor(Number(s.apTkN)); if (t !== 'nc' && !(n > 0)) { this.showToast('Сколько забрать?'); return; } path = 'admin/econ/take'; body = { id: P.player.id, t, n, ci: s.apTkC, reason }; }
  this.click(); this.setState({ apEBusy: true });
  this.srv_(path, body).then(r => { this.setState({ apEBusy: false }); if (!r || !r.ok) { this.showToast({ owned: 'Этот предмет у игрока уже есть', nothing: 'Нечего забирать', bad_reward: 'Проверь награду', bad_reason: 'Напиши причину' }[r && r.error] || 'Не получилось'); return; }
    this.showToast((s.apEM === 'give' ? 'Выдано: ' : 'Забрано: ') + r.text); this.setState({ apEr: '', apTkN: '' }); this.apEcLoad_(P.player.id); }); };
apTakeItem_(it) { const s = this.state, P = s.apP, reason = (s.apEr || '').trim(); if (!P || s.apEBusy) return; if (reason.length < 3) { this.showToast('Сначала напиши причину в поле ниже'); return; }
  this.click(); this.setState({ apEBusy: true });
  this.srv_('admin/econ/take', { id: P.player.id, t: 'item', item: it.id, reason }).then(r => { this.setState({ apEBusy: false }); if (!r || !r.ok) { this.showToast('Не получилось'); return; } this.showToast('Забрано: ' + r.text); this.apEcLoad_(P.player.id); }); };
/* project settings */
cfLoad_() { this.srv_('admin/cfg').then(r => { if (r && r.ok) this.setState({ cfS: r.cfg, cfD: r.def, cfE: this.cfClone_(r.cfg), cfSure: false }); }); }
cfClone_(c) { return JSON.parse(JSON.stringify(c, (k, v) => typeof v === 'number' ? String(v) : v)); }
cfGet_(o, path) { return path.reduce((a, k) => a == null ? a : a[k], o); }
cfSet_(path, val) { const E = JSON.parse(JSON.stringify(this.state.cfE)); let o = E; for (let i = 0; i < path.length - 1; i++) o = o[path[i]]; o[path[path.length - 1]] = String(val).replace(/\D/g, '').slice(0, 9); this.setState({ cfE: E, cfSure: false }); }
cfNum_(e) { const out = JSON.parse(JSON.stringify(e), (k, v) => typeof v === 'string' && /^\d+$/.test(v) ? Number(v) : v); return out; }
cfDiffN_(paths) { const s = this.state; if (!s.cfE || !s.cfS) return 0; return paths.filter(p => String(this.cfGet_(s.cfE, p)) !== String(this.cfGet_(s.cfS, p))).length; }
cfPaths_() { const s = this.state, c = s.cfS; if (!c) return {}; const P = {};
  P.cs = c.cases.map((x, i) => ['cases', i]); P.w = ['common', 'rare', 'epic', 'legend'].map(k => ['weights', k]); P.fr = c.frames.map((x, i) => ['frames', i]); P.bn = c.banners.map((x, i) => ['banners', i]);
  P.dy = c.daily.map((x, i) => ['daily', i]); P.st = ['nick', 'nc30', 'nc90', 'unwarn', 'reset'].map(k => ['stars', k]); P.pk = [].concat(...c.packs.map((x, i) => [['packs', i, 0], ['packs', i, 1]])); P.ms = [['startBal'], ['dupCoins']]; P.th = (c.themes || []).map((x, i) => ['themes', i]).slice(1);
  return P; }
wkTest = () => { const s = this.state; if (s.wkB) return; this.click(); this.setState({ wkB: true }); this.srv_('admin/week/test', { go: 1 }).then(r => { this.setState({ wkB: false }); this.showToast(r && r.ok ? 'Пример придёт в личку от бота в течение минуты' : ({ busy: 'Прошлый пример ещё рисуется, подожди минуту', no_matches: 'За эту и прошлую неделю нет матчей в плюс' }[r && r.error] || 'Не получилось, попробуй ещё раз')); }); };
cfSave = () => { const s = this.state; if (!s.cfE || s.cfBusy) return; const P = this.cfPaths_(), all = [].concat(...Object.values(P));
  if (all.some(p => String(this.cfGet_(s.cfE, p)) === '')) { this.showToast('Заполни все поля'); return; }
  const w = s.cfE.weights, sum = ['common', 'rare', 'epic', 'legend'].reduce((a, k) => a + Number(w[k] || 0), 0); if (sum !== 100) { this.showToast('Шансы в сумме должны давать 100% (сейчас ' + sum + '%)'); return; }
  const n = all.filter(p => String(this.cfGet_(s.cfE, p)) !== String(this.cfGet_(s.cfS, p))).length; if (!n) { this.showToast('Изменений нет'); return; }
  this.click(); this.setState({ cfBusy: true });
  this.srv_('admin/cfg', { cfg: this.cfNum_(s.cfE) }).then(r => { this.setState({ cfBusy: false }); if (!r || !r.ok) { this.showToast('Не сохранилось: проверь числа'); return; }
    this.setState({ cfS: r.cfg, cfE: this.cfClone_(r.cfg) }); this.cfgApply_(r.cfg); this.beep(660, 990, 0.15, 0.05, 'triangle'); this.showToast('Сохранено · изменений: ' + n); }); };
cfUndo = () => { const s = this.state; if (!s.cfS) return; this.click(); this.setState({ cfE: this.cfClone_(s.cfS), cfSure: false }); };
cfReset = () => { const s = this.state; if (s.cfBusy) return; this.click(); if (!s.cfSure) { this.setState({ cfSure: true }); this.later_(() => this.setState({ cfSure: false }), 5000); return; }
  this.setState({ cfBusy: true, cfSure: false }); this.srv_('admin/cfg', { reset: true }).then(r => { this.setState({ cfBusy: false }); if (!r || !r.ok) { this.showToast('Не получилось'); return; } this.setState({ cfS: r.cfg, cfE: this.cfClone_(r.cfg) }); this.cfgApply_(r.cfg); this.showToast('Вернули стандартные настройки'); }); };
/* demo answers for the canvas */
adm2Demo_(path, b) {
  const now = Date.now(), D = 86400e3, k = path.split('?')[0], ok = (o) => new Promise(res => setTimeout(() => res(Object.assign({ ok: true }, o)), 250));
  const def = { frames: this.FR.map(f => f[3]), banners: this.BN.slice(0, this.NBS).map(x => x[3]), cases: this.CASES.map(c => c[2]), weights: Object.assign({}, this.RWW), daily: this.AMTD.slice(), dupCoins: 2000, startBal: 1000, stars: Object.assign({ nick: 29, nc30: 29, nc90: 69, unwarn: 35, reset: 99 }, this.state.shPr || {}), packs: this.PACKS.map(p => [p[0], p[1]]), themes: this.THMP.slice() };
  if (k === 'promo/activate') { const code = String(b.code || '').toUpperCase(); if (code !== 'CLUTCH') return ok({ ok: false, error: 'promo_not_found' }); const got = [{ r: { t: 'coins', n: 1000 } }, { r: { t: 'case', ci: 6, n: 1 } }, { r: { t: 'skin', i: 0 } }]; const st = { bal: this.state.bal + 1000, spins: this.state.spins, freeOpen: 0, keys: this.CASES.map((c, i) => ((this.state.ckeys || [])[i] || 0) + (i === 6 ? 1 : 0)), vouch: this.state.vch, fOwn: this.state.fOwn, bOwn: this.state.bOwn, sOwn: this.state.sOwn, inv: [{ id: now, idx: 0, src: 'Промокод CLUTCH', at: now, status: 'own', legacy: false }].concat(this.state.bagL || []), daily: { n: this.state.dayN, claimed: this.state.claimed } }; return ok({ code, got, state: st }); }
  if (k === 'admin/stats') { const n = Number((path.split('days=')[1] || '7')), series = []; for (let i = n - 1; i >= 0; i--) { const d = new Date(now - i * D); const w = Math.sin(i / 2) * 0.3 + 1; series.push({ day: d.toISOString().slice(0, 10), regs: Math.round(6 * w + (i % 3)), active: Math.round(40 * w + i), matches: Math.round(9 * w), stars: Math.round(i % 4 ? 0 : 129 * w), coinsIn: Math.round(18000 * w), coinsOut: Math.round(15000 * w), cases: Math.round(20 * w), promo: i % 5 ? 0 : 12 }); }
    return ok({ days: n, series, totals: { players: 128, botUsers: 211, online: 14, ranked: 46, coins: 812400, withdrawals: 2, starsAll: 1840, matchesAll: 96, promosOn: 2 }, prev: { regs: 31, matches: 50, stars: 300, active: 60 }, activeAll: 71, topCoins: [{ id: 2003, nick: 'Myth', n: 182000 }, { id: 2001, nick: 'Volt', n: 96500 }, { id: 1001, nick: 'ke1ze_new', n: 41200 }] }); }
  if (k === 'admin/promos') return ok({ promos: [{ id: 2, code: 'NEWYEAR2027', rewards: [{ t: 'coins', n: 5000 }, { t: 'case', ci: 6, n: 1 }, { t: 'nc', days: 7, g: 'ice' }], max: 100, used: 37, until: now + 9 * D, active: true, status: 'on', by: 'ke1ze_new', at: now - D }, { id: 1, code: 'CLUTCH', rewards: [{ t: 'coins', n: 1000 }, { t: 'v_nick', n: 1 }], max: 50, used: 50, until: null, active: true, status: 'spent', by: 'ke1ze_new', at: now - 6 * D }] });
  if (k === 'admin/promo/uses') return ok({ uses: [{ tg: 2001, nick: 'Volt', at: now - 3600e3 }, { tg: 2002, nick: 'Toxa', at: now - 5 * 3600e3 }] });
  if (k === 'admin/promo/create' || k === 'admin/promo/set') return ok({ code: b.code || '' });
  if (k === 'admin/drops') return ok({ hub: true, drops: this.drDemo_ = this.drDemo_ || [{ id: 3, rewards: [{ t: 'coins', n: 2000 }, { t: 'case', ci: 6, n: 1 }], max: 25, used: 9, st: 'live', by: 'ke1ze_new', at: now - 9 * 60e3, done: null, link: 'https://t.me/clutchhubwx' }, { id: 2, rewards: [{ t: 'spins', n: 3 }], max: 10, used: 10, st: 'done', by: 'ke1ze_new', at: now - D, done: now - D + 40e3, link: 'https://t.me/clutchhubwx' }, { id: 1, rewards: [{ t: 'coins', n: 1000 }], max: 50, used: 31, st: 'stop', by: 'ke1ze_new', at: now - 2 * D, done: now - D, link: 'https://t.me/clutchhubwx' }] });
  if (k === 'admin/drop/uses') return ok({ uses: [{ tg: 2001, nick: 'Volt', at: now - 60e3 }, { tg: 2002, nick: 'Toxa', at: now - 5 * 60e3 }] });
  if (k === 'admin/drop/create') { const L = this.drDemo_ || [], n = 1 + Math.max(0, ...L.map(d => d.id)); this.drDemo_ = [{ id: n, rewards: b.rewards, max: b.max, used: 0, st: 'live', by: 'ke1ze_new', at: now, done: null, link: 'https://t.me/clutchhubwx' }].concat(L); return ok({ id: n }); }
  if (k === 'admin/drop/stop') { this.drDemo_ = (this.drDemo_ || []).map(d => d.id === b.id ? Object.assign({}, d, { st: 'stop', done: now }) : d); return ok({}); }
  if (k === 'admin/econ') return ok({ state: { bal: 41200, spins: 2, freeOpen: 0, keys: [0, 0, 0, 0, 0, 0, 1, 0, 0], vouch: { nick: 1, unwarn: 0, reset: 0 }, fOwn: [], bOwn: [], sOwn: [], inv: [], daily: { n: 3, claimed: true } }, items: [{ id: 31, kind: 'skin', idx: 0, src: 'Кейс JACK', at: now - D, status: 'pending' }, { id: 30, kind: 'banner', idx: 4, src: 'Магазин', at: now - 2 * D, status: 'own' }, { id: 29, kind: 'frame', idx: 2, src: 'Промокод NEWYEAR2027', at: now - 3 * D, status: 'own' }], nc: 'ice', ncUntil: now + 6 * D, log: [{ kind: 'case', coins: -22300, detail: 'Кейс Gold → Butterfly «Legacy»', at: now - D }, { kind: 'promo', coins: 5000, detail: 'Промокод NEWYEAR2027: 5 000 Clutch Coins, Кейс Gold', at: now - 3 * D }, { kind: 'daily', coins: 75, detail: 'Награда дня · день 3', at: now - 4 * D }], promos: [{ code: 'NEWYEAR2027', at: now - 3 * D }] });
  if (k === 'admin/econ/give' || k === 'admin/econ/take') return ok({ text: b.reward ? this.rwText_(b.reward) : (b.t === 'item' ? 'предмет' : String(b.n || '') + ' ' + b.t) });
  if (k === 'admin/cfg') { if (b.reset) return ok({ cfg: def, changes: [] }); if (b.cfg) return ok({ cfg: b.cfg, changes: ['…'] }); return ok({ cfg: def, def }); }
  return ok({});
}
"""

_ab = "adTab_(k) { this.setState({ adT: k });"
assert JS_ADD.count(_ab) == 1
JS_ADD = JS_ADD.replace(_ab, _ab + " this.adTab2_(k);", 1)
_al = "adLoad_() { this.srv_('admin/overview').then(r => { if (r.ok) this.setState({ adOv: r.stats }); }); this.adTab_(this.state.adT || 'pl'); }"
assert JS_ADD.count(_al) == 1
JS_ADD = JS_ADD.replace(_al, "adLoad_() { this.srv_('admin/overview').then(r => { if (r.ok) this.setState({ adOv: r.stats }); }); const T = this.state.adT, okT = this.adSeen_ && T && this.has_(({ sx: 'stats', pr: 'promo', dr: 'promo', cf: 'settings' })[T] || 'view'); this.adSeen_ = true; this.adTab_(okT ? T : (this.has_('stats') ? 'sx' : 'pl')); }", 1)
_ap = "apLoad_(id) { this.srv_('admin/player?id=' + id).then(r => { if (!r.ok) { this.showToast('Игрок не найден'); return; } this.setState({ apP: r, apElo: String(r.player.elo) }); }); }"
assert JS_ADD.count(_ap) == 1
JS_ADD = JS_ADD.replace(_ap, "apLoad_(id) { this.setState({ apE: null }); this.srv_('admin/player?id=' + id).then(r => { if (!r.ok) { this.showToast('Игрок не найден'); return; } this.setState({ apP: r, apElo: String(r.player.elo) }); }); this.apEcLoad_(id); }", 1)

# admin tab permissions
_tp = "const TP = { pl: 'view', bn: 'punish', tk: 'tickets', mt: 'matches', st: 'roles', lg: 'log', bc: 'broadcast' };"
assert RENDER_FN.count(_tp) == 1
RENDER_FN = RENDER_FN.replace(_tp, "const TP = { sx: 'stats', pl: 'view', bn: 'punish', tk: 'tickets', mt: 'matches', pr: 'promo', dr: 'promo', st: 'roles', lg: 'log', bc: 'broadcast', cf: 'settings' };", 1)
_lg = "const ACT = { punish: 'наказал',"
assert RENDER_FN.count(_lg) == 1
RENDER_FN = RENDER_FN.replace(_lg, "const ACT = { promo: 'создал промокод', promo_on: 'включил промокод', promo_off: 'выключил промокод', promo_delete: 'удалил промокод', drop: 'вызвал аирдроп', drop_stop: 'остановил аирдроп', give: 'выдал', take: 'забрал у', cfg: 'изменил настройки', shop: 'купил', punish: 'наказал',", 1)

RENDER_FN = RENDER_FN + r"""
adm2Vals(s) {
  const v = {}, f = this.fmt.bind(this), on = (b) => b ? '0%' : '100%', pe = (b) => b ? 'auto' : 'none';
  const chipC = (a, o) => Object.assign({ b: a ? 'rgba(255,85,0,0.16)' : 'rgba(255,255,255,0.04)', bd: a ? 'rgba(255,122,51,0.7)' : 'rgba(255,255,255,0.10)', c: a ? '#FF9A5C' : 'rgba(255,255,255,0.72)' }, o || {});
  const setChip = (pre, k, a, fn) => { const c = chipC(a); v[pre + '_' + k] = fn; v[pre + 'B_' + k] = c.b; v[pre + 'Bd_' + k] = c.bd; v[pre + 'C_' + k] = c.c; };
  /* prices from the settings */
  v.fFrom = f(Math.min.apply(null, this.FR.map(x => x[3]))); v.bFrom = f(Math.min.apply(null, this.BN.slice(0, this.NBS).map(x => x[3])));
  this.PACKS.forEach((p, i) => { v['pkA' + i] = f(p[0]); v['pkS' + i] = String(p[1]); });
  this.CASES.forEach((c, i) => { v['cP' + i] = f(c[2]); const n = (s.ckeys || [])[i] || 0; v['cK' + i] = n > 1 ? 'БЕСПЛАТНО ×' + n : 'БЕСПЛАТНО'; v['cKD' + i] = n > 0 ? 'block' : 'none'; });
  ['common', 'rare', 'epic', 'legend'].forEach(r => { v['rwP_' + r] = String(this.RWW[r]); });
  /* «купоны»: the service buttons say it's free */
  const vc = s.vch || {}, busy = s.shBusy;
  const freeBtn = (k, label, ok) => { v[k + 'L'] = busy === (k === 'nkBuy' ? 'nick' : k) ? 'ПРИМЕНЯЕМ…' : label; v[k + 'LStD'] = 'none'; if (ok) { v[k + 'Bg'] = 'linear-gradient(180deg, #3BE07E, #1FB45A)'; v[k + 'Fg'] = '#04210F'; v[k + 'Sh'] = '0 8px 24px rgba(43,212,106,0.28)'; } };
  if (vc.nick > 0) { const typed = (s.nkIn || '').trim(); freeBtn('nkBuy', 'СМЕНИТЬ НИК · КУПОН', Array.from(typed).length >= 2 && typed !== s.nick); }
  if (vc.unwarn > 0 && (s.warns || 0) > 0) freeBtn('unwarn', 'СНЯТЬ · КУПОН', true);
  if (vc.reset > 0 && this.statsLeft_ && this.statsLeft_()) freeBtn('reset', 'СБРОСИТЬ · КУПОН', true);
  /* «Играть»: league card, or the search ban with its end */
  const mm = s.mm && (!s.mm.until || s.mm.until > Date.now()) ? s.mm : null;
  if (mm) { const left = mm.until ? Math.max(0, mm.until - Date.now()) : 0, hh = Math.floor(left / 3600e3), mi = Math.floor(left % 3600e3 / 60e3);
    v.plLgT = 'МУТ: ПОИСК ЗАКРЫТ'; v.plLgTC = '#FF7A7A'; v.plLgFs = '13px'; v.plLgLs = '0.4px'; v.plLgS = mm.until ? 'До ' + new Date(mm.until).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) + ' · ' + (mm.reason || '') : 'Навсегда · ' + (mm.reason || '');
    v.plLgN = mm.until ? (hh >= 24 ? Math.floor(hh / 24) + 'д ' + (hh % 24) + 'ч' : hh + ':' + String(mi).padStart(2, '0')) : '∞'; v.plLgNL = 'осталось'; v.plLgNC = '#FF7A7A';
    v.plLgBd = 'rgba(255,90,90,0.45)'; v.plLgBg = 'linear-gradient(120deg, rgba(255,59,69,0.14), rgba(255,255,255,0.02) 60%)'; v.plLgID = 'none'; v.plLgLD = 'flex'; }
  else { v.plLgT = 'DEFAULT'; v.plLgTC = '#FFFFFF'; v.plLgFs = '15px'; v.plLgLs = '1.5px'; v.plLgS = 'Твоя лига · Qual и FPL откроются по ELO'; v.plLgN = this.fmt(s.plOn || 0); v.plLgNL = 'онлайн'; v.plLgNC = '#FFFFFF'; v.plLgBd = 'rgba(255,255,255,0.08)'; v.plLgBg = 'rgba(255,255,255,0.03)'; v.plLgID = 'block'; v.plLgLD = 'none'; }
  /* «Ещё» → promo code */
  v.moPromo = this.moPromo; const pc = s.more && s.mv === 'pc'; v.prmX = on(pc); v.prmPe = pe(pc); v.prmClose = this.mvBack;
  v.prmSub = 'Награды за коды'; v.prmIn = s.prmIn || ''; v.prmInIn = this.prmInIn; v.prmGo = this.prmGo; v.prmBag = this.prmBag;
  v.prmBtn = s.prmBusy ? 'ПРОВЕРЯЕМ…' : 'АКТИВИРОВАТЬ'; v.prmOp = (s.prmIn || '').length >= 3 ? 1 : 0.55; v.prmBd = s.prmErr ? 'rgba(255,90,90,0.7)' : 'rgba(255,122,51,0.45)';
  v.prmErr = s.prmErr || ''; v.prmErrD = s.prmErr ? 'block' : 'none';
  const R = s.prmRes; v.prmResD = R ? 'flex' : 'none'; v.prmResC = R ? 'Код ' + R.code : ''; v.prmRes = R ? R.got.map(g => { const o = this.rwView_(g.r); if (g.dup) o.s = 'Уже был — вместо него монеты'; if (g.nc && g.nc.until) o.s += ' · до ' + new Date(g.nc.until).toLocaleDateString('ru-RU'); return o; }) : [];
  /* reward editor */
  const t = s.rwT;
  [['coins'], ['spins'], ['case'], ['frame'], ['banner'], ['skin'], ['nc'], ['v_nick'], ['v_unwarn'], ['v_reset']].forEach(([k]) => setChip('rwT', k, t === k, () => this.rwPick_(k)));
  const q = this.RWQ[t]; v.rwND = q ? 'flex' : 'none'; v.rwNL = this.RWL[t] || ''; v.rwN = s.rwN || ''; v.rwNIn = (e) => this.setState({ rwN: e.target.value.replace(/\D/g, '').slice(0, 9) });
  for (let i = 0; i < 4; i++) { const val = q ? q[i] : 0, a = q && String(val) === String(s.rwN), c = chipC(a); v['rwQ' + i] = q ? (t === 'coins' ? f(val) : String(val)) : ''; v['rwQo' + i] = () => { this.click(); this.setState({ rwN: String(val) }); }; v['rwQB' + i] = c.b; v['rwQBd' + i] = c.bd; v['rwQC' + i] = c.c; }
  v.rwCD = t === 'case' ? 'flex' : 'none'; this.CASES.forEach((c, i) => setChip('rwC', i, s.rwCi === i, () => { this.click(); this.setState({ rwCi: i }); }));
  const isItem = t === 'frame' || t === 'banner' || t === 'skin', RR = this.RAR;
  v.rwID = isItem ? 'flex' : 'none'; v.rwIL = { frame: 'КАКАЯ РАМКА', banner: 'КАКОЙ БАННЕР', skin: 'КАКОЙ СКИН' }[t] || ''; v.rwIG = t === 'banner' ? '1fr' : t === 'skin' ? 'repeat(2, minmax(0, 1fr))' : 'repeat(3, minmax(0, 1fr))';
  const L = t === 'frame' ? this.FR.map((x, i) => ({ img: x[0], n: x[1], r: x[2], i })) : t === 'banner' ? this.BN.slice(0, this.NBS).map((x, i) => ({ img: x[0], n: x[1], r: x[2], i })) : t === 'skin' ? this.SK.map((x, i) => ({ img: x[2], n: x[0], r: x[1], i })) : [];
  v.rwItems = L.map(o => { const a = s.rwI === o.i, ban = t === 'banner';
    return { img: o.img, n: o.n, r: RR[o.r][0], rc: RR[o.r][1], bd: a ? '#FF5500' : RR[o.r][1] + '55', ok: a ? 'flex' : 'none', h: ban ? '64px' : '104px', top: ban ? '50%' : '42%', iw: ban ? '100%' : t === 'skin' ? '86%' : '72px', ih: ban ? '100%' : t === 'skin' ? '56px' : '72px', fit: ban ? 'cover' : 'contain', pos: ban ? (this.BFOC[o.i] || 70) + '% center' : 'center', al: ban ? 'flex-start' : 'center',
      sh: ban ? 'linear-gradient(90deg, rgba(7,7,9,0.85), rgba(7,7,9,0.2) 60%)' : 'linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.75))', pick: () => { this.click(); this.setState({ rwI: o.i }); } }; });
  v.rwGD = t === 'nc' ? 'flex' : 'none';
  v.rwSw = [{ id: '', name: 'НА ВЫБОР', c: ['#FFFFFF', '#FFFFFF'] }].concat(this.NCLA).map(n => { const a = (s.rwG || '') === n.id; return { n: n.id ? n.name : 'На выбор', bg: n.id ? 'linear-gradient(90deg, ' + n.c.join(', ') + ')' : 'none', c: n.id ? 'transparent' : 'rgba(255,255,255,0.75)', bd: a ? '#FF5500' : 'rgba(255,255,255,0.10)', pick: () => { this.click(); this.setState({ rwG: n.id }); } }; });
  const cur = this.rwCur_(true); v.rwPv = cur ? [this.rwView_(cur)] : [];
  /* admin tabs: statistics */
  const X = s.adSx, ser = X ? X.series : [], sum = (k) => ser.reduce((a, d) => a + (d[k] || 0), 0), dd = (d) => d.slice(8, 10) + '.' + d.slice(5, 7);
  [7, 30].forEach(d => setChip('sxD', d, (s.sxD || 7) === d, () => { this.click(); this.setState({ sxD: d }); this.later_(() => this.sxLoad_(), 10); }));
  v.sxUpd = s.sxAt ? 'обновлено ' + this.ago_(s.sxAt) : 'загружаем…';
  const delta = (cur, prev) => { if (!X) return ['', 'rgba(255,255,255,0.4)']; if (!prev && !cur) return ['как в прошлый период', 'rgba(255,255,255,0.4)']; if (!prev) return ['новое за период', '#2BD46A']; const p = Math.round((cur - prev) / prev * 100); return [(p >= 0 ? '▲ +' : '▼ ') + p + '% к прошлому', p >= 0 ? '#2BD46A' : '#FF7A7A']; };
  const T = X ? X.totals : {}, PRV = X ? X.prev : {};
  v.sk1V = X ? f(T.players) : '—'; [v.sk1D, v.sk1DC] = X ? ['+' + sum('regs') + ' за период · бот: ' + f(T.botUsers), '#2BD46A'] : ['', ''];
  v.sk2V = X ? f(X.activeAll) : '—'; v.sk2D = X ? 'сегодня ' + (ser.length ? ser[ser.length - 1].active : 0) + ' · онлайн ' + T.online : ''; v.sk2DC = 'rgba(255,255,255,0.5)';
  v.sk3V = X ? f(sum('matches')) : '—'; [v.sk3D, v.sk3DC] = delta(sum('matches'), PRV.matches);
  v.sk4V = X ? f(sum('stars')) : '—'; [v.sk4D, v.sk4DC] = delta(sum('stars'), PRV.stars);
  v.sk5V = X ? f(T.coins) : '—'; v.sk5D = X ? 'за период +' + f(sum('coinsIn')) + ' / −' + f(sum('coinsOut')) : ''; v.sk5DC = 'rgba(255,255,255,0.5)';
  v.sk6V = X ? String(T.withdrawals) : '—'; v.sk6D = X ? (T.withdrawals ? 'ждут в стафф-группе' : 'всё выдано') : ''; v.sk6DC = X && T.withdrawals ? '#FF9A5C' : '#2BD46A';
  const mk = (k, a, b, ca, cb, fmtT) => { const n = ser.length, mx = Math.max(1, ...ser.map(d => Math.max(d[a] || 0, b ? d[b] || 0 : 0)));
    v[k + 'T'] = fmtT ? fmtT() : f(sum(a)); v[k + 'M'] = 'макс ' + f(mx); v[k + 'G'] = n > 14 ? '2px' : '5px';
    v[k + 'B'] = ser.map((d, i) => { const last = i === n - 1; return { h: Math.round((d[a] || 0) / mx * 100) + '%', bg: last ? ca : ca + 'AA', d2: b ? 'block' : 'none', h2: b ? Math.round((d[b] || 0) / mx * 100) + '%' : '0%', bg2: cb ? (last ? cb : cb + 'AA') : 'transparent' }; });
    v[k + 'X0'] = n ? dd(ser[0].day) : ''; v[k + 'X1'] = n > 2 ? dd(ser[Math.floor(n / 2)].day) : ''; v[k + 'X2'] = n ? (n > 1 ? 'сегодня' : dd(ser[n - 1].day)) : ''; };
  mk('chA', 'active', null, '#5AB4FF', null, () => f(X ? X.activeAll : 0)); mk('chR', 'regs', null, '#FF7A33'); mk('chM', 'matches', null, '#2BD46A'); mk('chS', 'stars', null, '#FFC53D', null, () => f(sum('stars')) + ' ★');
  mk('chC', 'coinsIn', 'coinsOut', '#2BD46A', '#FF5A5A', () => (sum('coinsIn') - sum('coinsOut') >= 0 ? '+' : '−') + f(Math.abs(sum('coinsIn') - sum('coinsOut')))); mk('chK', 'cases', 'promo', '#A35CFF', '#FF9A5C', () => f(sum('cases')) + ' / ' + f(sum('promo')));
  v.sxTop = (X ? X.topCoins : []).map((p, i) => ({ k: String(i + 1), nick: p.nick, n: f(p.n), open: () => this.apOpen_(p.id) }));
  /* promo codes */
  ['all', 'on', 'end'].forEach(k => setChip('prF', k, (s.prF || 'all') === k, () => { this.click(); this.setState({ prF: k }); }));
  v.pbOpen = this.pbOpen;
  const ST = { on: ['АКТИВЕН', 'rgba(43,212,106,0.14)', '#2BD46A'], off: ['ВЫКЛЮЧЕН', 'rgba(255,255,255,0.08)', 'rgba(255,255,255,0.55)'], expired: ['ИСТЁК', 'rgba(255,90,90,0.14)', '#FF7A7A'], spent: ['ЗАКОНЧИЛСЯ', 'rgba(255,197,61,0.14)', '#FFC53D'] };
  const PL = (s.adPr || []).filter(p => s.prF === 'on' ? p.status === 'on' : s.prF === 'end' ? p.status !== 'on' : true);
  v.adPr = PL.map(p => { const st = ST[p.status] || ST.off, liv = p.status === 'on', open = s.prUO === p.id, del = s.prDel === p.id;
    return { code: p.code, stT: st[0], stBg: st[1], stC: st[2], bg: liv ? 'linear-gradient(150deg, rgba(255,85,0,0.10), rgba(255,255,255,0.02) 55%)' : 'rgba(255,255,255,0.025)', bd: liv ? 'rgba(255,122,51,0.35)' : 'rgba(255,255,255,0.08)',
      rw: p.rewards.map(r => ({ t: this.rwText_(r) })), useT: 'Активаций: ' + p.used + (p.max ? ' из ' + p.max : ''), untilT: p.until ? (p.until > Date.now() ? 'до ' + new Date(p.until).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : 'срок вышел') : 'бессрочно',
      barD: p.max ? 'block' : 'none', barW: p.max ? Math.min(100, Math.round(p.used / p.max * 100)) + '%' : '0%', meta: 'создал ' + (p.by || '—') + ' · ' + this.ago_(p.at),
      copy: () => this.prCopy_(p.code, 'Код'), link: () => this.prLink_(p), uses: () => this.prUses_(p), usesL: open ? 'СКРЫТЬ' : 'КТО (' + p.used + ')',
      tog: () => this.prSet_(p, p.active ? 'off' : 'on'), togL: p.active ? 'ВЫКЛЮЧИТЬ' : 'ВКЛЮЧИТЬ', togC: p.active ? '#FFFFFF' : '#2BD46A',
      del: () => this.prSet_(p, 'delete'), delL: del ? 'ТОЧНО?' : 'УДАЛИТЬ', delBg: del ? '#E0283A' : 'transparent', delC: del ? '#FFFFFF' : '#FF7A7A',
      uD: open ? 'flex' : 'none', u: open ? (s.prU || []).map(u => ({ nick: u.nick, ago: this.ago_(u.at), open: () => this.apOpen_(u.tg) })) : [], uED: open && !(s.prU || []).length ? 'block' : 'none' }; });
  v.adPrED = PL.length ? 'none' : 'block'; v.adPrE = (s.adPr || []).length ? 'Здесь пусто' : 'Промокодов пока нет — создай первый';
  /* airdrops */
  v.dbOpen = this.dbOpen; v.drHubD = s.adDrH === false ? 'block' : 'none';
  const DST = { new: ['ОТПРАВЛЯЕМ', 'rgba(255,255,255,0.08)', 'rgba(255,255,255,0.55)'], live: ['В ЧАТЕ', 'rgba(43,212,106,0.14)', '#2BD46A'], done: ['РАЗОБРАЛИ', 'rgba(255,197,61,0.14)', '#FFC53D'], stop: ['ОСТАНОВЛЕН', 'rgba(255,255,255,0.08)', 'rgba(255,255,255,0.55)'] };
  v.adDr = (s.adDr || []).map(d => { const st = DST[d.st] || DST.stop, liv = d.st === 'live' || d.st === 'new', open = s.drO === d.id, sure = s.cf2 === 'drs:' + d.id;
    return { n: 'АИРДРОП #' + d.id, stT: st[0], stBg: st[1], stC: st[2], bg: liv ? 'linear-gradient(150deg, rgba(255,85,0,0.10), rgba(255,255,255,0.02) 55%)' : 'rgba(255,255,255,0.025)', bd: liv ? 'rgba(255,122,51,0.35)' : 'rgba(255,255,255,0.08)',
      rw: d.rewards.map(r => ({ t: this.rwText_(r) })), useT: 'Забрали: ' + f(d.used) + ' из ' + f(d.max), barW: Math.min(100, Math.round(d.used / d.max * 100)) + '%', meta: 'вызвал ' + (d.by || '—') + ' · ' + this.ago_(d.at),
      post: () => this.drPost_(d), postD: d.link ? 'flex' : 'none', uses: () => this.drWho_(d), usesL: open ? 'СКРЫТЬ' : 'КТО (' + d.used + ')', stop: () => this.drStop_(d), stopD: liv ? 'block' : 'none', stopL: sure ? 'ТОЧНО?' : 'ОСТАНОВИТЬ', stopBg: sure ? '#E0283A' : 'transparent', stopC: sure ? '#FFFFFF' : '#FF7A7A',
      uD: open ? 'flex' : 'none', u: open ? (s.drU || []).map(u => ({ nick: u.nick, ago: this.ago_(u.at), open: () => this.apOpen_(u.tg) })) : [], uED: open && !(s.drU || []).length ? 'block' : 'none' }; });
  v.adDrED = (s.adDr || []).length ? 'none' : 'block'; v.adDrE = s.adDr ? 'Аирдропов ещё не было' : 'Загружаем…';
  /* promo builder */
  v.pbX = s.pb ? '0%' : '105%'; v.pbPe = pe(s.pb); v.pbClose = this.pbClose; const drp = s.pbK === 'drop'; v.pbTt = drp ? 'Новый аирдроп' : 'Новый промокод'; v.pbSub = drp ? 'Приз и сколько игроков его заберут' : 'Награда, лимит, срок'; v.pbPD = drp ? 'none' : 'flex'; v.pbInfD = drp ? 'none' : 'block'; v.pbRwT = drp ? 'ПРИЗ В ЯЩИКЕ' : 'НАГРАДЫ В КОДЕ'; v.pbAddL = drp ? '+ ДОБАВИТЬ В ЯЩИК' : '+ ДОБАВИТЬ В ПРОМОКОД';
  v.pbCode = s.pbCode || ''; v.pbCodeIn = this.pbCodeIn; v.pbRand = this.pbRand; v.pbAdd = this.pbAdd; v.pbCreate = this.pbCreate;
  const codeOk = /^[A-Z0-9_-]{3,24}$/.test(s.pbCode || ''); v.pbCodeH = s.pbCode && !codeOk ? 'Минимум 3 символа' : 'Латиница, цифры, - и _ · игрок вводит без учёта регистра'; v.pbCodeHC = s.pbCode && !codeOk ? '#FF9A5C' : 'rgba(255,255,255,0.45)';
  v.pbRw = (s.pbRw || []).map((r, i) => this.rwView_(r, () => { this.click(); this.setState({ pbRw: s.pbRw.filter((x, j) => j !== i) }); })); v.pbRwED = (s.pbRw || []).length ? 'none' : 'block';
  [['inf'], ['1'], ['5'], ['10'], ['25'], ['50'], ['100'], ['500']].forEach(([k]) => setChip('pbM', k, s.pbMaxK === k, () => { this.click(); this.setState({ pbMaxK: k, pbMax: '' }); }));
  v.pbMax = s.pbMax || ''; v.pbMaxIn = this.pbMaxIn;
  [['none'], ['1d'], ['3d'], ['7d'], ['30d']].forEach(([k]) => setChip('pbD', k, s.pbDur === k, () => { this.click(); this.setState({ pbDur: k, pbUntil: '' }); }));
  v.pbUntil = s.pbUntil || ''; v.pbUntilIn = this.pbUntilIn; const ut = this.pbUntilTs_();
  v.pbUntilT = s.pbDur === 'none' ? 'Работает, пока не выключишь' : ut ? 'Действует до ' + new Date(ut).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'Выбери дату и время';
  const mx = this.pbMaxN_(), ready = codeOk && (s.pbRw || []).length;
  v.pbBtn = s.pbBusy ? 'СОЗДАЁМ…' : 'СОЗДАТЬ · ' + (s.pbRw || []).length + ' ' + this.plural_((s.pbRw || []).length, 'НАГРАДА', 'НАГРАДЫ', 'НАГРАД') + ' · ' + (mx ? mx + ' АКТ.' : '∞'); v.pbOp = ready ? 1 : 0.55;
  if (drp) { const nR = (s.pbRw || []).length; v.pbBtn = s.pbBusy ? 'ОТПРАВЛЯЕМ В ЧАТ…' : s.cf2 === 'drop' ? 'УЙДЁТ В ЧАТ. ТОЧНО?' : 'ВЫЗВАТЬ · ' + nR + ' ' + this.plural_(nR, 'ПРИЗ', 'ПРИЗА', 'ПРИЗОВ') + ' · ' + (mx ? mx + ' АКТ.' : '?'); v.pbOp = nR && mx ? 1 : 0.55; }
  /* player card: economy */
  const A = s.apP, E = s.apE, ES = E ? E.state : null;
  v.apEcD = this.has_('economy') && A ? 'flex' : 'none'; v.apEcUpd = E ? 'обновлено ' + this.ago_(E.at) : 'загружаем…';
  const kf = (n) => n >= 10000 ? (n / 1000).toFixed(n >= 100000 ? 0 : 1).replace('.0', '') + 'к' : f(n); v.apE1 = ES ? kf(ES.bal) : '—'; v.apE2 = ES ? String(ES.spins) : '—'; v.apE3 = ES ? String((ES.keys || []).reduce((a, b) => a + b, 0)) : '—'; v.apE4 = ES ? String((E.items || []).filter(i => i.kind === 'skin').length) : '—';
  const inf = []; if (ES) { const vv = ES.vouch || {}, VN = { nick: 'ник', unwarn: 'варн', reset: 'сброс' }; const vl = Object.keys(VN).filter(k => vv[k] > 0).map(k => VN[k] + ' ×' + vv[k]); if (vl.length) inf.push('Купоны: ' + vl.join(', '));
    const keys = (ES.keys || []).map((n, i) => n > 0 ? this.CASES[i][1] + ' ×' + n : '').filter(Boolean); if (keys.length) inf.push('Бесплатные кейсы: ' + keys.join(', '));
    if (E.nc) { const n = this.NCLA.find(c => c.id === E.nc); inf.push('Цветной ник «' + (n ? n.name : E.nc) + '» до ' + new Date(E.ncUntil).toLocaleDateString('ru-RU')); }
    if ((E.promos || []).length) inf.push('Промокоды: ' + E.promos.map(p => p.code).join(', ')); }
  v.apEInf = inf.join('\n'); v.apEInfD = inf.length ? 'block' : 'none';
  const IT = E ? E.items || [] : []; v.apEItD = IT.length ? 'flex' : 'none';
  v.apEIt = IT.map(it => { const r = it.kind === 'skin' ? { t: 'skin', i: it.idx } : { t: it.kind, i: it.idx }, o = this.rwView_(r);
    return Object.assign(o, { s: (it.status === 'pending' ? 'НА ВЫВОДЕ · ' : '') + (it.src || '') + ' · ' + new Date(it.at).toLocaleDateString('ru-RU'), sc: it.status === 'pending' ? '#FFD66B' : 'rgba(255,255,255,0.5)', iw: it.kind === 'banner' ? '100%' : o.iw, ih: it.kind === 'banner' ? '100%' : it.kind === 'skin' ? '24px' : '34px', x: () => this.apTakeItem_(it) }); });
  ['give', 'take'].forEach(k => setChip('apEM', k, s.apEM === k, () => { this.click(); this.setState({ apEM: k }); }));
  v.apEGD = s.apEM === 'give' ? 'flex' : 'none'; v.apETD = s.apEM === 'take' ? 'flex' : 'none';
  ['coins', 'spins', 'case', 'v_nick', 'v_unwarn', 'v_reset', 'nc'].forEach(k => setChip('apTk', k, s.apTk === k, () => { this.click(); this.setState({ apTk: k }); }));
  v.apTkCD = s.apTk === 'case' ? 'flex' : 'none'; this.CASES.forEach((c, i) => setChip('apTkC', i, s.apTkC === i, () => { this.click(); this.setState({ apTkC: i }); }));
  v.apTkN = s.apTkN || ''; v.apTkNIn = (e) => this.setState({ apTkN: e.target.value.replace(/\D/g, '').slice(0, 9) }); v.apTkND = s.apTk === 'nc' ? 'none' : 'block';
  v.apTkPh = { coins: 'Сколько монет забрать', spins: 'Сколько попыток', case: 'Сколько открытий', v_nick: 'Сколько купонов', v_unwarn: 'Сколько купонов', v_reset: 'Сколько купонов' }[s.apTk] || '';
  v.apEr = s.apEr || ''; v.apErIn = (e) => this.setState({ apEr: e.target.value.slice(0, 200) }); v.apEGo = this.apEGo;
  const give = s.apEM === 'give'; v.apEGoL = s.apEBusy ? 'СЕКУНДУ…' : give ? 'ВЫДАТЬ ИГРОКУ' : (s.apTk === 'nc' ? 'ВЫКЛЮЧИТЬ ЦВЕТНОЙ НИК' : 'ЗАБРАТЬ У ИГРОКА');
  v.apEGoBg = give ? 'linear-gradient(180deg, #3BE07E, #1FB45A)' : 'linear-gradient(180deg, #FF5A5A, #E0283A)'; v.apEGoC = give ? '#04210F' : '#FFFFFF';
  v.apELog = (E ? E.log : []).map(l => ({ d: l.detail, ago: this.ago_(l.at), c: (l.coins > 0 ? '+' : '−') + f(Math.abs(l.coins)), cc: l.coins > 0 ? '#2BD46A' : '#FF7A7A', cD: l.coins ? 'block' : 'none' }));
  v.apELogED = E && !E.log.length ? 'block' : 'none';
  /* project settings */
  const S = s.cfS, Ed = s.cfE, P = this.cfPaths_(), RW = this.RAR;
  ['cs', 'w', 'fr', 'bn', 'th', 'dy', 'st', 'pk', 'wk', 'ms'].forEach(k => { const o = !!(s.cfOpen || {})[k]; v['cfO_' + k] = () => { this.click(); this.setState({ cfOpen: Object.assign({}, s.cfOpen, { [k]: !o }) }); }; v['cfV_' + k] = o ? 'flex' : 'none'; v['cfR_' + k] = o ? '90deg' : '0deg';
    const n = S ? this.cfDiffN_(P[k] || []) : 0; v['cfN_' + k] = 'изменено: ' + n; v['cfN_' + k + 'D'] = n ? 'block' : 'none'; });
  const row = (path, n, extra) => { const val = Ed ? String(this.cfGet_(Ed, path)) : '', sv = S ? String(this.cfGet_(S, path)) : '', dv = s.cfD ? String(this.cfGet_(s.cfD, path)) : '';
    return Object.assign({ n, s: dv && dv !== val ? 'стандарт: ' + f(Number(dv)) : '', sD: dv && dv !== val ? 'block' : 'none', sc: 'rgba(255,255,255,0.4)', img: '', imgD: 'none', iw: '36px', fit: 'contain', pos: 'center', val, on: (e) => this.cfSet_(path, e.target.value), bd: val !== sv ? '#FF7A33' : 'rgba(255,255,255,0.12)', uC: 'block', uS: 'none', uP: 'none' }, extra || {}); };
  v.cf_cs = S ? this.CASES.map((c, i) => row(['cases', i], 'Кейс ' + c[1])) : [];
  v.cf_w = S ? ['common', 'rare', 'epic', 'legend'].map(k => row(['weights', k], RW[k][0].charAt(0) + RW[k][0].slice(1).toLowerCase(), { uC: 'none', uP: 'block', sc: RW[k][1] })) : [];
  const wsum = Ed ? ['common', 'rare', 'epic', 'legend'].reduce((a, k) => a + Number(Ed.weights[k] || 0), 0) : 100; v.cfWT = 'СУММА ' + wsum + '%'; v.cfWBg = wsum === 100 ? 'rgba(43,212,106,0.14)' : 'rgba(255,90,90,0.16)'; v.cfWC = wsum === 100 ? '#2BD46A' : '#FF7A7A';
  v.cf_fr = S ? this.FR.map((x, i) => row(['frames', i], x[1], { img: x[0], imgD: 'block' })) : [];
  v.cf_bn = S ? this.BN.slice(0, this.NBS).map((x, i) => row(['banners', i], x[1], { img: x[0], imgD: 'block', iw: '64px', fit: 'cover', pos: (this.BFOC[i] || 70) + '% center' })) : [];
  v.cf_th = S && S.themes ? this.THM.map((t, i) => row(['themes', i], 'Цвет «' + t[1] + '»')).slice(1) : [];
  v.cf_dy = S ? S.daily.map((x, i) => row(['daily', i], 'День ' + (i + 1))) : [];
  const SVN = { nick: 'Смена ника', nc30: 'Цветной ник · 30 дн.', nc90: 'Цветной ник · 90 дн.', unwarn: 'Снятие варна', reset: 'Сброс статистики' };
  v.cf_st = S ? Object.keys(SVN).map(k => row(['stars', k], SVN[k], { uC: 'none', uS: 'block' })) : [];
  v.cf_pk = S ? S.packs.map((p, i) => { const a = row(['packs', i, 0], 'Пакет ' + (i + 1)), b = row(['packs', i, 1], ''); return Object.assign(a, { val2: b.val, on2: b.on, bd2: b.bd }); }) : [];
  v.wkTest = this.wkTest; v.wkTestL = s.wkB ? 'СЕКУНДУ…' : 'ПРИСЛАТЬ МНЕ ПРИМЕР'; v.cf_wk = S ? [row(['weekP'], 'Игроку недели'), row(['weekT'], 'Каждому из пати недели')] : [];
  v.cf_ms = S ? [row(['startBal'], 'Стартовый баланс'), row(['dupCoins'], 'Монет за повтор предмета')] : [];
  const nAll = S ? this.cfDiffN_([].concat(...Object.values(P))) : 0;
  v.cfSave = this.cfSave; v.cfUndo = this.cfUndo; v.cfReset = this.cfReset;
  v.cfSaveL = s.cfBusy ? 'СОХРАНЯЕМ…' : nAll ? 'СОХРАНИТЬ · ИЗМЕНЕНИЙ: ' + nAll : 'ИЗМЕНЕНИЙ НЕТ'; v.cfSaveOp = nAll ? 1 : 0.5;
  v.cfResetL = s.cfSure ? 'ТОЧНО СБРОСИТЬ?' : 'ВЕРНУТЬ СТАНДАРТ'; v.cfResetC = s.cfSure ? '#FFFFFF' : '#FF7A7A'; v.cfResetBd = s.cfSure ? '#E0283A' : 'rgba(255,90,90,0.45)';
  return v;
}
"""
RENDER_ADD = RENDER_ADD + " ...this.adm2Vals(s),"
