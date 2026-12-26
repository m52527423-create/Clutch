# «Ещё» menu, rules, support, settings, invite, notifications, ban screen and the admin panel.
# Exec'd at the end of friends_ui.py (PZ namespace: H, overlay, OVERLAYS, TOPLAYER, STATE_ADD, JS_ADD, RENDER_FN, RENDER_ADD).
# Server calls go through this.srv_(path, body): demo data here, the real API in web/src/app.js.
import json as _mj2, re as _mre2

MF = "font-family: 'Chakra Petch', sans-serif"
MR = "font-family: 'Russo One', 'Chakra Petch', sans-serif"
MS = "font-family: 'Saira Condensed', sans-serif; font-weight: 800"
MGL = "background: linear-gradient(180deg, rgba(255,255,255,0.065), rgba(255,255,255,0.02)); border: 1px solid rgba(255,255,255,0.09); box-shadow: inset 0 1px 0 rgba(255,255,255,0.07)"
MBACK = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"></path></svg>'
CHEV = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg>'
ORG = "#FF5500"

def ico(paths, size=22, color="#FF7A33", sw=2):
    return f'<svg width="{size}" height="{size}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="{color}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round">{paths}</svg>'

I_RULES = '<path d="M7 3h7l5 5v13H7z"></path><path d="M14 3v5h5"></path><path d="M10 12.5h6M10 16.5h6"></path>'
I_HELP = '<path d="M4 14v-2a8 8 0 0 1 16 0v2"></path><rect x="3" y="14" width="4.2" height="6" rx="1.5"></rect><rect x="16.8" y="14" width="4.2" height="6" rx="1.5"></rect>'
I_SET = '<path d="M4 7h9M18 7h2M4 17h3M12 17h8"></path><circle cx="15.5" cy="7" r="2.3"></circle><circle cx="9.5" cy="17" r="2.3"></circle>'
I_USERS = '<circle cx="9" cy="8" r="3.2"></circle><path d="M3.5 19c.8-3.2 3-5 5.5-5s4.7 1.8 5.5 5"></path><circle cx="17" cy="9" r="2.4"></circle><path d="M15.6 14.2c2.3.3 3.9 1.9 4.6 4.8"></path>'
I_SEARCH = '<circle cx="11" cy="11" r="6"></circle><path d="M20 20l-4.5-4.5"></path>'
I_INV = '<path d="M12 4v11M7.5 8.5L12 4l4.5 4.5"></path><path d="M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"></path>'
I_SHIELD = '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"></path><path d="M9 12l2 2 4-4"></path>'
I_BELL = '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z"></path><path d="M10 20.5a2 2 0 0 0 4 0"></path>'
I_WARN = '<path d="M12 4l9 16H3z"></path><path d="M12 10v4.5M12 17.2v.3"></path>'
I_TROPHY = '<path d="M8 4h8v5a4 4 0 0 1-8 0z"></path><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7"></path>'
I_CHART = '<path d="M4 20V10M10 20V5M16 20v-7M21 20H3"></path>'
I_LOCK = '<rect x="5" y="11" width="14" height="10" rx="2.4"></rect><path d="M8 11V8a4 4 0 0 1 8 0v3"></path>'
I_COPY = '<rect x="9" y="9" width="11" height="11" rx="2.4"></rect><path d="M5 15V6a2 2 0 0 1 2-2h8"></path>'
I_SEND = '<path d="M4 12l16-8-6 17-3-7z"></path><path d="M11 14l9-10"></path>'

def hdr2(title, sub_hole, back, right=""):
    return f'''<div style="display: flex; align-items: center; gap: 12px"><button type="button" onClick="{H(back)}" aria-label="Назад" style="width: 44px; height: 44px; border-radius: 13px; {MGL}; display: flex; align-items: center; justify-content: center; padding: 0; flex-shrink: 0">{MBACK}</button>
<div style="display: flex; flex-direction: column; gap: 2px; min-width: 0; flex-grow: 1"><span style="{MR}; font-size: 23px; line-height: 1.1; color: #FFFFFF">{title}</span><span style="font-size: 13px; color: rgba(255,255,255,0.5); white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H(sub_hole) if sub_hole else ""}</span></div>{right}</div>'''

def sect(label):
    return f'<span style="margin: 8px 2px -4px; {MF}; font-size: 12px; font-weight: 700; letter-spacing: 3px; color: rgba(255,255,255,0.45)">{label}</span>'

def mrow(icon, title, sub, onclick, disp=None, badge=None):
    d = f"display: {H(disp)};" if disp else "display: flex;"
    b = f'<span style="display: {H(badge+"D")}; min-width: 22px; height: 22px; padding: 0 6px; border-radius: 11px; background: #FF3B45; color: #FFFFFF; {MF}; font-size: 12px; font-weight: 700; align-items: center; justify-content: center; box-sizing: border-box">{H(badge)}</span>' if badge else ""
    return f'''<button type="button" onClick="{H(onclick)}" style="{d} align-items: center; gap: 14px; width: 100%; padding: 14px 14px 14px 12px; border-radius: 20px; {MGL}; text-align: left; font-family: inherit; color: inherit">
<span style="width: 48px; height: 48px; border-radius: 15px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; background: radial-gradient(circle at 30% 25%, rgba(255,122,51,0.28), rgba(255,85,0,0.08)); border: 1px solid rgba(255,122,51,0.30)">{ico(icon)}</span>
<span style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px"><span style="{MF}; font-size: 16px; font-weight: 700; color: #FFFFFF">{title}</span><span style="font-size: 12.5px; line-height: 1.35; color: rgba(255,255,255,0.5)">{sub}</span></span>{b}{CHEV}</button>'''

def chip(label_hole, onclick, bg, bd, col, extra=""):
    return f'<button type="button" onClick="{onclick}" style="height: 38px; padding: 0 14px; border-radius: 12px; border: 1px solid {bd}; background: {bg}; color: {col}; {MF}; font-size: 12.5px; font-weight: 700; letter-spacing: 0.5px; white-space: nowrap; flex-shrink: 0; {extra}">{label_hole}</button>'

def ov(x, pe, z, inner):
    return overlay(x, pe, z, inner)

INPUT = f"width: 100%; box-sizing: border-box; height: 50px; padding: 0 14px; border-radius: 14px; border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.04); color: #FFFFFF; font-size: 15px; font-family: inherit; outline: none"
AREA = f"width: 100%; box-sizing: border-box; min-height: 110px; padding: 12px 14px; border-radius: 14px; border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.04); color: #FFFFFF; font-size: 15px; line-height: 1.45; font-family: inherit; outline: none; resize: none"
BTN = f"height: 54px; width: 100%; border: 0; border-radius: 16px; background: linear-gradient(180deg, #FF7A33, #FF5500); color: #0B0B0C; {MF}; font-size: 15px; font-weight: 700; letter-spacing: 1.5px; box-shadow: 0 10px 26px rgba(255,85,0,0.35)"
BTN2 = f"height: 46px; border-radius: 14px; border: 1px solid rgba(255,255,255,0.14); background: rgba(255,255,255,0.05); color: #FFFFFF; {MF}; font-size: 13px; font-weight: 700; letter-spacing: 1px"
PILL = lambda bg, col, txt: f'<span style="padding: 3px 8px; border-radius: 8px; background: {bg}; color: {col}; {MF}; font-size: 10.5px; font-weight: 700; letter-spacing: 0.8px; white-space: nowrap">{txt}</span>'

# ---------------- «Ещё» menu ----------------
MORE = ov("moX", "moPe", 56, f'''<div style="display: flex; flex-direction: column; gap: 2px; padding: 4px 2px 0"><span style="{MR}; font-size: 30px; color: #FFFFFF">Ещё</span><span style="font-size: 13px; color: rgba(255,255,255,0.5)">Правила, поддержка, настройки и друзья</span></div>
<button type="button" onClick="{H("moAdm")}" style="display: {H("moStD")}; position: relative; overflow: hidden; align-items: center; gap: 14px; width: 100%; margin-top: 4px; padding: 16px 14px 16px 16px; border-radius: 22px; border: 1px solid rgba(255,197,61,0.45); background: radial-gradient(circle at 12% 30%, rgba(255,197,61,0.30), rgba(255,197,61,0) 55%), linear-gradient(120deg, #2A1E08, #141211 60%, #0F0F11); box-shadow: 0 12px 30px rgba(255,170,40,0.16), inset 0 1px 0 rgba(255,230,160,0.18); text-align: left; font-family: inherit; color: inherit">
<span aria-hidden="true" style="position: absolute; left: 0; top: 16px; bottom: 16px; width: 3px; border-radius: 0 3px 3px 0; background: #FFC53D"></span>
<span style="width: 54px; height: 54px; border-radius: 16px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; background: linear-gradient(145deg, #FFD66B, #E89B12); box-shadow: 0 6px 18px rgba(255,180,40,0.35)">{ico(I_SHIELD, 26, "#1A1205", 2.2)}</span>
<span style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px"><span style="{MF}; font-size: 11px; font-weight: 700; letter-spacing: 2.5px; color: #FFC53D">КОМАНДА ПРОЕКТА</span><span style="{MR}; font-size: 20px; color: #FFFFFF">Админ-панель</span><span style="font-size: 12.5px; color: rgba(255,255,255,0.55)">{H("moStSub")}</span></span>
<span style="display: {H("moAdBD")}; min-width: 24px; height: 24px; padding: 0 7px; border-radius: 12px; background: #FF3B45; color: #FFFFFF; {MF}; font-size: 12px; font-weight: 700; align-items: center; justify-content: center; box-sizing: border-box">{H("moAdB")}</span>
<span aria-hidden="true" style="width: 36px; height: 36px; border-radius: 11px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; background: rgba(255,197,61,0.14); border: 1px solid rgba(255,197,61,0.35)"><svg width="14" height="14" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="#FFC53D" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></path></svg></span></button>
{sect("ИНФОРМАЦИЯ")}
{mrow(I_RULES, "Правила", "Правила проекта и наказания", "moRules")}
{mrow(I_HELP, "Поддержка", "Жалоба на игрока или матч, ответы поддержки", "moHelp", badge="moTkB")}
{mrow(I_SET, "Настройки", "Уведомления в Telegram, звук и вибрация", "moSet")}
{sect("СООБЩЕСТВО")}
{mrow(I_USERS, "Друзья", "Заявки, статус онлайн, приглашения в пати", "moFriends", badge="moFrB")}
{mrow(I_SEARCH, "Найти игрока", "Профиль по нику или WalkerX ID", "moFind")}
{mrow(I_INV, "Пригласи друга", "Твоя ссылка и список приглашённых", "moInv")}
<span style="margin-top: 6px; text-align: center; font-size: 11.5px; color: rgba(255,255,255,0.3)">Clutch Faceit · WalkerX 0.28.0</span>''')

# ---------------- rules ----------------
def rules_html():
    src = open('/home/claude/gen/rules_src.md').read()
    out = []
    for block in _mre2.split(r'\n## ', src)[1:]:
        title, *lines = block.strip().split('\n')
        items = []
        for ln in lines:
            m = _mre2.match(r'- \*\*(\d+\.\d+)\*\* (.*)', ln.strip())
            if not m: continue
            num, txt = m.groups()
            pen = ''
            if ' — *Наказание: ' in txt:
                txt, pen = txt.split(' — *Наказание: ', 1); pen = pen.rstrip('*')
            pen_html = f'<span style="display: flex; gap: 6px; align-items: flex-start; margin-top: 6px; font-size: 12.5px; line-height: 1.4; color: #FF9A5C">{ico(I_WARN, 14, "#FF9A5C", 2.2)}<span>{pen}</span></span>' if pen else ''
            items.append(f'<div style="display: flex; gap: 12px; padding: 12px 0; border-top: 1px solid rgba(255,255,255,0.06)"><span style="flex-shrink: 0; min-width: 34px; height: 24px; padding: 0 6px; box-sizing: border-box; border-radius: 8px; background: rgba(255,85,0,0.14); color: #FF7A33; {MF}; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center">{num}</span><div style="display: flex; flex-direction: column; min-width: 0"><span style="font-size: 14px; line-height: 1.5; color: rgba(255,255,255,0.86)">{txt}</span>{pen_html}</div></div>')
        out.append(f'<div style="border-radius: 20px; {MGL}; padding: 16px 16px 6px"><span style="{MF}; font-size: 17px; font-weight: 700; color: #FFFFFF">{title}</span><div style="margin-top: 8px">{"".join(items)}</div></div>')
    return "\n".join(out)

RULES = ov("ruX", "ruPe", 57, hdr2("Правила", "ruSub", "ruClose") + f'''
<div style="border-radius: 18px; padding: 14px 16px; background: linear-gradient(120deg, rgba(255,85,0,0.18), rgba(255,255,255,0.02)); border: 1px solid rgba(255,85,0,0.35); font-size: 13.5px; line-height: 1.5; color: rgba(255,255,255,0.8)">Играя на Clutch Faceit, ты соглашаешься с правилами. Администрация может подобрать наказание по тяжести нарушения.</div>
{rules_html()}''')

# ---------------- support ----------------
def topic_chip(k, label):
    return chip(label, H("tkTo_" + k), H("tkB_" + k), H("tkBd_" + k), H("tkC_" + k), "flex: 1 1 45%")

TK_ITEM = f'''<div style="border-radius: 18px; {MGL}; padding: 14px; display: flex; flex-direction: column; gap: 8px">
<div style="display: flex; align-items: center; gap: 8px"><span style="{MF}; font-size: 15px; font-weight: 700; color: #FFFFFF">#{H("t.id")}</span><span style="flex-grow: 1; font-size: 13px; color: rgba(255,255,255,0.55)">{H("t.topicT")}</span><span style="padding: 3px 8px; border-radius: 8px; background: {H("t.stBg")}; color: {H("t.stC")}; {MF}; font-size: 10.5px; font-weight: 700; letter-spacing: 0.8px">{H("t.stT")}</span></div>
<sc-for list="{H("t.msgs")}" as="m"><div style="display: flex; flex-direction: column; gap: 3px; padding: 9px 11px; border-radius: 12px; background: {H("m.bg")}; border: 1px solid {H("m.bd")}"><span style="{MF}; font-size: 11px; font-weight: 700; letter-spacing: 0.8px; color: {H("m.wc")}">{H("m.who")} · {H("m.ago")}</span><span style="font-size: 13.5px; line-height: 1.45; color: rgba(255,255,255,0.85); white-space: pre-line; word-break: break-word">{H("m.text")}</span></div></sc-for></div>'''

HELP = ov("hpX", "hpPe", 57, hdr2("Поддержка", "hpSub", "hpClose") + f'''
<div style="border-radius: 20px; {MGL}; padding: 16px; display: flex; flex-direction: column; gap: 12px">
<span style="{MF}; font-size: 15px; font-weight: 700; color: #FFFFFF">Новое обращение</span>
<div style="display: flex; flex-wrap: wrap; gap: 8px">{topic_chip("player", "Жалоба на игрока")}{topic_chip("match", "Проблема с матчем")}{topic_chip("bug", "Баг в приложении")}{topic_chip("other", "Другое")}</div>
<input type="text" inputmode="numeric" value="{H("tkM")}" onChange="{H("tkMIn")}" placeholder="Номер матча, если есть (например 12)" aria-label="Номер матча" style="{INPUT}; display: {H("tkMD")}">
<textarea value="{H("tkX")}" onChange="{H("tkXIn")}" placeholder="{H("tkPh")}" aria-label="Текст обращения" maxlength="1000" style="{AREA}"></textarea>
<div style="display: flex; justify-content: space-between; font-size: 12px; color: rgba(255,255,255,0.4)"><span>{H("tkHint")}</span><span>{H("tkCnt")}</span></div>
<button type="button" onClick="{H("tkSend")}" style="{BTN}; opacity: {H("tkOp")}">{H("tkBtn")}</button></div>
<span style="display: {H("myTkHD")}; margin: 6px 2px -4px; {MF}; font-size: 12px; font-weight: 700; letter-spacing: 3px; color: rgba(255,255,255,0.45)">МОИ ОБРАЩЕНИЯ</span>
<sc-for list="{H("myTk")}" as="t">{TK_ITEM}</sc-for>''')

# ---------------- settings ----------------
def toggle(key, title, sub):
    return f'''<button type="button" onClick="{H("pf_" + key)}" role="switch" aria-checked="{H("pfA_" + key)}" style="display: flex; align-items: center; gap: 14px; width: 100%; padding: 13px 14px; border: 0; border-top: 1px solid rgba(255,255,255,0.06); background: transparent; text-align: left; font-family: inherit">
<span style="flex-grow: 1; display: flex; flex-direction: column; gap: 3px"><span style="{MF}; font-size: 15px; font-weight: 700; color: #FFFFFF">{title}</span><span style="font-size: 12.5px; line-height: 1.35; color: rgba(255,255,255,0.5)">{sub}</span></span>
<span style="position: relative; width: 50px; height: 30px; border-radius: 15px; flex-shrink: 0; background: {H("pfB_" + key)}; transition: background 0.25s ease"><span style="position: absolute; top: 3px; left: 3px; width: 24px; height: 24px; border-radius: 50%; background: #FFFFFF; box-shadow: 0 2px 6px rgba(0,0,0,0.4); transform: translateX({H("pfX_" + key)}); transition: transform 0.25s cubic-bezier(.2,1.2,.4,1)"></span></span></button>'''

def card(title, inner):
    return f'<div style="border-radius: 20px; {MGL}; padding: 14px 2px 2px; display: flex; flex-direction: column"><span style="padding: 0 14px 10px; {MF}; font-size: 12px; font-weight: 700; letter-spacing: 2.5px; color: rgba(255,255,255,0.45)">{title}</span>{inner}</div>'

SETTINGS = ov("stX", "stPe", 57, hdr2("Настройки", "stSub", "stClose") + card("УВЕДОМЛЕНИЯ ОТ БОТА",
    toggle("ntfMatch", "Матч найден и готов", "Бот позовёт, когда найдётся матч и когда лобби готово") +
    toggle("ntfResult", "Итоги матчей", "Победа или поражение, K/A/D и изменение ELO") +
    toggle("ntfFriends", "Друзья", "Заявки в друзья и принятые заявки") +
    toggle("ntfNews", "Новости проекта", "Рассылки администрации: турниры, обновления")) +
    card("ПРИЛОЖЕНИЕ", toggle("sound", "Звуки", "Звуки кнопок, кейсов и матча") + toggle("vibro", "Вибрация", "Отклик на нажатия")) +
    f'''<div style="border-radius: 20px; {MGL}; padding: 14px 16px; display: flex; flex-direction: column; gap: 8px"><span style="{MF}; font-size: 12px; font-weight: 700; letter-spacing: 2.5px; color: rgba(255,255,255,0.45)">АККАУНТ</span>
<div style="display: flex; justify-content: space-between; font-size: 14px"><span style="color: rgba(255,255,255,0.55)">Ник</span><span style="color: #FFFFFF; font-weight: 600">{H("stNick")}</span></div>
<div style="display: flex; justify-content: space-between; font-size: 14px"><span style="color: rgba(255,255,255,0.55)">WalkerX ID</span><span style="color: #FFFFFF; font-weight: 600">{H("stGid")}</span></div>
<div style="display: flex; justify-content: space-between; font-size: 14px"><span style="color: rgba(255,255,255,0.55)">Роль</span><span style="color: #FF9A5C; font-weight: 600">{H("stRole")}</span></div></div>''')

# ---------------- invite a friend ----------------
INVITE = ov("rfX", "rfPe", 57, hdr2("Пригласи друга", "ivSub", "ivClose") + f'''
<div style="position: relative; overflow: hidden; border-radius: 24px; padding: 20px 18px; background: linear-gradient(135deg, rgba(255,85,0,0.30), rgba(255,85,0,0.06) 60%), #121214; border: 1px solid rgba(255,122,51,0.45); display: flex; flex-direction: column; gap: 10px">
<span style="{MR}; font-size: 22px; line-height: 1.15; color: #FFFFFF">Играй с друзьями</span>
<span style="font-size: 13.5px; line-height: 1.5; color: rgba(255,255,255,0.75)">Отправь другу свою ссылку. Когда он зайдёт по ней в бота и пройдёт регистрацию — он появится в списке ниже.</span>
<div style="display: flex; align-items: center; gap: 8px; margin-top: 4px; padding: 0 6px 0 14px; height: 50px; border-radius: 14px; background: rgba(0,0,0,0.35); border: 1px solid rgba(255,255,255,0.12)"><span style="flex-grow: 1; min-width: 0; font-size: 13px; color: rgba(255,255,255,0.85); white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("refLink")}</span><button type="button" onClick="{H("ivCopy")}" aria-label="Скопировать ссылку" style="width: 40px; height: 40px; border-radius: 11px; border: 0; background: rgba(255,255,255,0.08); display: flex; align-items: center; justify-content: center; padding: 0">{ico(I_COPY, 20, "#FFFFFF")}</button></div>
<button type="button" onClick="{H("ivShare")}" style="{BTN}; display: flex; align-items: center; justify-content: center; gap: 10px">{ico(I_SEND, 20, "#0B0B0C", 2.2)}ПОДЕЛИТЬСЯ</button></div>
<div style="display: flex; align-items: baseline; justify-content: space-between; margin: 6px 2px -4px"><span style="{MF}; font-size: 12px; font-weight: 700; letter-spacing: 3px; color: rgba(255,255,255,0.45)">ПРИГЛАШЁННЫЕ</span><span style="{MS}; font-size: 20px; color: #FF7A33">{H("refN")}</span></div>
<sc-for list="{H("refI")}" as="r"><div style="display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 16px; {MGL}"><span style="width: 36px; height: 36px; border-radius: 10px; background: rgba(255,85,0,0.14); display: flex; align-items: center; justify-content: center; {MF}; font-weight: 700; color: #FF7A33">{H("r.ini")}</span><span style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"><span style="{MF}; font-size: 15px; font-weight: 700; color: #FFFFFF">{H("r.nick")}</span><span style="font-size: 12px; color: rgba(255,255,255,0.5)">{H("r.sub")}</span></span></div></sc-for>
<div style="display: {H("refED")}; flex-direction: column; align-items: center; gap: 6px; padding: 26px 10px; text-align: center"><span style="{MF}; font-size: 15px; font-weight: 700; color: rgba(255,255,255,0.6)">Пока никого</span><span style="font-size: 13px; color: rgba(255,255,255,0.4)">Поделись ссылкой — друзья появятся здесь</span></div>''')

# ---------------- notifications ----------------
def nicon(kind_hole, paths, color):
    return f'<span style="display: {H(kind_hole)}">{ico(paths, 20, color)}</span>'
NT_ITEM = f'''<div style="position: relative; display: flex; gap: 12px; padding: 14px; border-radius: 18px; background: {H("n.bg")}; border: 1px solid {H("n.bd")}">
<span style="width: 40px; height: 40px; border-radius: 12px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; background: {H("n.ib")}">{nicon("n.dW", I_WARN, "#FF5A5A")}{nicon("n.dS", I_SHIELD, "#FFC53D")}{nicon("n.dH", I_HELP, "#5AB4FF")}{nicon("n.dT", I_TROPHY, "#2BD46A")}{nicon("n.dU", I_USERS, "#FF7A33")}{nicon("n.dC", I_CHART, "#B48CFF")}{nicon("n.dB", I_BELL, "#FF7A33")}</span>
<div style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px"><span style="{MF}; font-size: 14.5px; font-weight: 700; line-height: 1.3; color: #FFFFFF">{H("n.title")}</span><span style="display: {H("n.bD")}; font-size: 13px; line-height: 1.45; color: rgba(255,255,255,0.62); white-space: pre-line; word-break: break-word">{H("n.body")}</span><span style="font-size: 11.5px; color: rgba(255,255,255,0.35)">{H("n.ago")}</span></div>
<span style="display: {H("n.dotD")}; position: absolute; right: 12px; top: 14px; width: 8px; height: 8px; border-radius: 50%; background: #FF5500; box-shadow: 0 0 8px #FF5500"></span></div>'''

NOTIFS = ov("ntX", "ntPe", 58, hdr2("Уведомления", "ntSub", "ntClose") + f'''
<sc-for list="{H("ntL")}" as="n">{NT_ITEM}</sc-for>
<div style="display: {H("ntED")}; flex-direction: column; align-items: center; gap: 10px; padding: 70px 20px; text-align: center">{ico(I_BELL, 44, "rgba(255,255,255,0.25)", 1.6)}<span style="{MF}; font-size: 17px; font-weight: 700; color: rgba(255,255,255,0.6)">Пока пусто</span><span style="font-size: 13px; line-height: 1.5; color: rgba(255,255,255,0.4)">Здесь будут итоги матчей, заявки в друзья, ответы поддержки и сообщения администрации</span></div>''')

# ---------------- ban screen ----------------
BANSCR = f'''<div style="position: absolute; inset: 0; z-index: 120; display: {H("banD")}; flex-direction: column; align-items: center; justify-content: center; gap: 14px; padding: 30px 26px 100px; box-sizing: border-box; background: radial-gradient(circle at 50% 30%, rgba(255,40,40,0.22), rgba(7,7,8,0.98) 60%), #070708; text-align: center">
<span style="width: 92px; height: 92px; border-radius: 28px; display: flex; align-items: center; justify-content: center; background: rgba(255,59,69,0.14); border: 1px solid rgba(255,59,69,0.5); box-shadow: 0 0 40px rgba(255,59,69,0.35)">{ico(I_LOCK, 46, "#FF5A5A", 2)}</span>
<span style="{MR}; font-size: 26px; color: #FFFFFF">Аккаунт заблокирован</span>
<div style="width: 100%; border-radius: 20px; {MGL}; padding: 16px; display: flex; flex-direction: column; gap: 10px; text-align: left">
<div style="display: flex; flex-direction: column; gap: 3px"><span style="{MF}; font-size: 11px; font-weight: 700; letter-spacing: 2px; color: rgba(255,255,255,0.45)">ПРИЧИНА</span><span style="font-size: 15px; line-height: 1.45; color: #FFFFFF">{H("banR")}</span></div>
<div style="display: flex; flex-direction: column; gap: 3px"><span style="{MF}; font-size: 11px; font-weight: 700; letter-spacing: 2px; color: rgba(255,255,255,0.45)">СРОК</span><span style="font-size: 15px; color: #FF9A5C">{H("banT")}</span></div></div>
<span style="font-size: 13px; line-height: 1.5; color: rgba(255,255,255,0.5)">Не согласен с решением — напиши в поддержку, администрация рассмотрит обращение.</span>
<button type="button" onClick="{H("banHelp")}" style="{BTN}">НАПИСАТЬ В ПОДДЕРЖКУ</button></div>'''

# ---------------- admin panel ----------------
def atab(k, label):
    return f'<button type="button" onClick="{H("adTo_" + k)}" style="display: {H("adTD_" + k)}; height: 38px; padding: 0 14px; border-radius: 12px; border: 1px solid {H("adTBd_" + k)}; background: {H("adTB_" + k)}; color: {H("adTC_" + k)}; {MF}; font-size: 12.5px; font-weight: 700; letter-spacing: 0.8px; white-space: nowrap; flex-shrink: 0; align-items: center; gap: 6px">{label}<span style="display: {H("adTND_" + k)}; min-width: 18px; height: 18px; padding: 0 5px; box-sizing: border-box; border-radius: 9px; background: #FF3B45; color: #FFFFFF; font-size: 11px; align-items: center; justify-content: center">{H("adTN_" + k)}</span></button>'

def stat(hole, label):
    return f'<div style="flex: 1 1 0; min-width: 0; border-radius: 16px; {MGL}; padding: 12px 6px; display: flex; flex-direction: column; align-items: center; gap: 2px"><span style="{MS}; font-size: 24px; line-height: 1; color: #FFFFFF">{H(hole)}</span><span style="font-size: 10.5px; color: rgba(255,255,255,0.5); text-align: center">{label}</span></div>'

PL_ROW = f'''<button type="button" onClick="{H("p.open")}" style="display: flex; align-items: center; gap: 12px; width: 100%; padding: 12px 12px; border-radius: 16px; {MGL}; text-align: left; font-family: inherit">
<span style="position: relative; width: 40px; height: 40px; border-radius: 11px; flex-shrink: 0; overflow: hidden; background: #0B0B0C; display: flex; align-items: center; justify-content: center; {MF}; font-weight: 700; color: #8E8E95">{H("p.ini")}<img src="{H("p.av")}" alt="" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: {H("p.avD")}"><span style="display: {H("p.onD")}; position: absolute; right: 2px; bottom: 2px; width: 9px; height: 9px; border-radius: 50%; background: #2BD46A; box-shadow: 0 0 0 2px #0B0B0C"></span></span>
<span style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px"><span style="display: flex; align-items: center; gap: 6px; min-width: 0"><span style="{MF}; font-size: 15px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("p.nick")}</span><span style="display: {H("p.roleD")}; padding: 2px 6px; border-radius: 6px; background: rgba(255,197,61,0.14); color: #FFC53D; {MF}; font-size: 10px; font-weight: 700; white-space: nowrap">{H("p.roleT")}</span><span style="display: {H("p.banD")}; padding: 2px 6px; border-radius: 6px; background: rgba(255,59,69,0.16); color: #FF5A5A; {MF}; font-size: 10px; font-weight: 700; white-space: nowrap">{H("p.banT")}</span></span>
<span style="font-size: 12px; color: rgba(255,255,255,0.5); white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("p.sub")}</span></span>
<span style="{MS}; font-size: 18px; color: {H("p.eloC")}; flex-shrink: 0">{H("p.eloT")}</span>{CHEV}</button>'''

PUN_ROW = f'''<div style="display: flex; align-items: flex-start; gap: 10px; padding: 12px; border-radius: 14px; background: {H("u.bg")}; border: 1px solid {H("u.bd")}">
<span style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px"><span style="display: flex; gap: 6px; align-items: center; flex-wrap: wrap"><span style="{MF}; font-size: 14px; font-weight: 700; color: {H("u.tc")}">{H("u.typeT")}</span><span style="display: {H("u.nickD")}; {MF}; font-size: 14px; font-weight: 700; color: #FFFFFF">· {H("u.nick")}</span><span style="padding: 2px 6px; border-radius: 6px; background: rgba(255,255,255,0.06); color: rgba(255,255,255,0.6); {MF}; font-size: 10px; font-weight: 700">{H("u.stT")}</span></span>
<span style="font-size: 13px; line-height: 1.4; color: rgba(255,255,255,0.8); word-break: break-word">{H("u.reason")}</span><span style="font-size: 11.5px; color: rgba(255,255,255,0.4)">{H("u.sub")}</span></span>
<button type="button" onClick="{H("u.lift")}" style="display: {H("u.liftD")}; height: 34px; padding: 0 12px; border-radius: 10px; border: 1px solid rgba(43,212,106,0.45); background: transparent; color: #2BD46A; {MF}; font-size: 11.5px; font-weight: 700; flex-shrink: 0">СНЯТЬ</button></div>'''

TK_ADM = f'''<div style="border-radius: 18px; {MGL}; padding: 14px; display: flex; flex-direction: column; gap: 8px">
<button type="button" onClick="{H("t.toggle")}" style="display: flex; align-items: center; gap: 8px; padding: 0; border: 0; background: transparent; text-align: left; font-family: inherit"><span style="{MF}; font-size: 15px; font-weight: 700; color: #FFFFFF">#{H("t.id")} · {H("t.nick")}</span><span style="flex-grow: 1; font-size: 12.5px; color: rgba(255,255,255,0.5); white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("t.topicT")}</span><span style="padding: 3px 8px; border-radius: 8px; background: {H("t.stBg")}; color: {H("t.stC")}; {MF}; font-size: 10.5px; font-weight: 700">{H("t.stT")}</span></button>
<span style="display: {H("t.prevD")}; font-size: 13px; line-height: 1.4; color: rgba(255,255,255,0.65); white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("t.prev")}</span>
<div style="display: {H("t.openD")}; flex-direction: column; gap: 8px"><sc-for list="{H("t.msgs")}" as="m"><div style="display: flex; flex-direction: column; gap: 3px; padding: 9px 11px; border-radius: 12px; background: {H("m.bg")}; border: 1px solid {H("m.bd")}"><span style="{MF}; font-size: 11px; font-weight: 700; color: {H("m.wc")}">{H("m.who")} · {H("m.ago")}</span><span style="font-size: 13.5px; line-height: 1.45; color: rgba(255,255,255,0.85); white-space: pre-line; word-break: break-word">{H("m.text")}</span></div></sc-for>
<button type="button" onClick="{H("t.player")}" style="{BTN2}; height: 38px">ПРОФИЛЬ ИГРОКА</button>
<textarea value="{H("adTkX")}" onChange="{H("adTkXIn")}" placeholder="Ответ игроку…" aria-label="Ответ игроку" maxlength="1000" style="{AREA}; min-height: 80px"></textarea>
<div style="display: flex; gap: 8px"><button type="button" onClick="{H("t.reply")}" style="{BTN}; height: 46px; flex: 2 1 0; font-size: 13px">ОТВЕТИТЬ</button><button type="button" onClick="{H("t.close")}" style="{BTN2}; flex: 1 1 0">ЗАКРЫТЬ</button></div></div></div>'''

MT_ROW = f'''<div style="display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 16px; {MGL}"><span style="{MS}; font-size: 20px; color: #FFFFFF; min-width: 44px">#{H("m.id")}</span>
<span style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"><span style="{MF}; font-size: 14px; font-weight: 700; color: #FFFFFF">{H("m.map")}</span><span style="font-size: 12px; color: rgba(255,255,255,0.5); white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("m.sub")}</span></span>
<span style="padding: 3px 8px; border-radius: 8px; background: {H("m.stBg")}; color: {H("m.stC")}; {MF}; font-size: 10.5px; font-weight: 700; white-space: nowrap">{H("m.stT")}</span></div>'''

LG_ROW = f'''<div style="display: flex; flex-direction: column; gap: 3px; padding: 11px 14px; border-radius: 14px; {MGL}"><span style="font-size: 13.5px; line-height: 1.4; color: #FFFFFF"><b style="color: #FF9A5C">{H("l.by")}</b> {H("l.act")} <b>{H("l.target")}</b></span><span style="display: {H("l.dD")}; font-size: 12.5px; color: rgba(255,255,255,0.6); word-break: break-word">{H("l.details")}</span><span style="font-size: 11px; color: rgba(255,255,255,0.35)">{H("l.ago")}</span></div>'''

ADMIN = ov("adX", "adPe", 57, hdr2("Админ-панель", "adSub", "adClose", f'<span style="padding: 6px 10px; border-radius: 10px; background: rgba(255,197,61,0.14); border: 1px solid rgba(255,197,61,0.4); color: #FFC53D; {MF}; font-size: 11px; font-weight: 700; letter-spacing: 1px; white-space: nowrap">{H("adRole")}</span>') + f'''
<div style="display: flex; gap: 8px">{stat("adS1", "игроков")}{stat("adS2", "онлайн")}{stat("adS3", "матчей ждут")}{stat("adS4", "обращений")}</div>
<div class="scr" style="display: flex; gap: 8px; overflow-x: auto; margin: 0 -16px; padding: 2px 16px">{atab("pl", "ИГРОКИ")}{atab("bn", "НАКАЗАНИЯ")}{atab("tk", "ОБРАЩЕНИЯ")}{atab("mt", "МАТЧИ")}{atab("st", "КОМАНДА")}{atab("lg", "ЖУРНАЛ")}{atab("bc", "РАССЫЛКА")}</div>
<div style="display: {H("adV_pl")}; flex-direction: column; gap: 8px">
<input type="text" value="{H("adQ")}" onChange="{H("adQIn")}" placeholder="Ник, WalkerX ID, Telegram ID или @username" aria-label="Поиск игрока" style="{INPUT}">
<sc-for list="{H("adL")}" as="p">{PL_ROW}</sc-for>
<span style="display: {H("adLED")}; padding: 24px 0; text-align: center; font-size: 13px; color: rgba(255,255,255,0.45)">Никого не нашли</span></div>
<div style="display: {H("adV_bn")}; flex-direction: column; gap: 8px"><sc-for list="{H("adBans")}" as="u">{PUN_ROW}</sc-for><span style="display: {H("adBnED")}; padding: 24px 0; text-align: center; font-size: 13px; color: rgba(255,255,255,0.45)">Активных банов нет</span></div>
<div style="display: {H("adV_tk")}; flex-direction: column; gap: 8px"><div style="display: flex; gap: 8px">{chip("ОТКРЫТЫЕ", H("adTkS_open"), H("adTkSB_open"), H("adTkSBd_open"), H("adTkSC_open"))}{chip("ЗАКРЫТЫЕ", H("adTkS_closed"), H("adTkSB_closed"), H("adTkSBd_closed"), H("adTkSC_closed"))}</div>
<sc-for list="{H("adTk")}" as="t">{TK_ADM}</sc-for><span style="display: {H("adTkED")}; padding: 24px 0; text-align: center; font-size: 13px; color: rgba(255,255,255,0.45)">Обращений нет</span></div>
<div style="display: {H("adV_mt")}; flex-direction: column; gap: 8px"><sc-for list="{H("adMt")}" as="m">{MT_ROW}</sc-for><span style="display: {H("adMtED")}; padding: 24px 0; text-align: center; font-size: 13px; color: rgba(255,255,255,0.45)">Матчей пока нет</span></div>
<div style="display: {H("adV_st")}; flex-direction: column; gap: 8px"><span style="font-size: 12.5px; line-height: 1.45; color: rgba(255,255,255,0.5)">Владелец — создатель беседы гейм-регов. Роли выдаются в профиле игрока (вкладка «Игроки»).</span><sc-for list="{H("adSt")}" as="p">{PL_ROW}</sc-for><span style="display: {H("adStED")}; padding: 24px 0; text-align: center; font-size: 13px; color: rgba(255,255,255,0.45)">Ролей пока ни у кого нет</span></div>
<div style="display: {H("adV_lg")}; flex-direction: column; gap: 8px"><sc-for list="{H("adLg")}" as="l">{LG_ROW}</sc-for><span style="display: {H("adLgED")}; padding: 24px 0; text-align: center; font-size: 13px; color: rgba(255,255,255,0.45)">Журнал пуст</span></div>
<div style="display: {H("adV_bc")}; flex-direction: column; gap: 10px"><span style="font-size: 13px; line-height: 1.5; color: rgba(255,255,255,0.6)">Сообщение получат все, кто писал боту (кроме тех, кто выключил «Новости проекта»). Отправляй только важное.</span>
<textarea value="{H("adBc")}" onChange="{H("adBcIn")}" placeholder="Текст рассылки…" aria-label="Текст рассылки" maxlength="2000" style="{AREA}; min-height: 140px"></textarea>
<button type="button" onClick="{H("adBcSend")}" style="{BTN}; background: {H("adBcBg")}">{H("adBcBtn")}</button></div>''')

# player card (opened from the admin panel)
def pchip(group, k, label):
    return chip(label, H(f"{group}To_{k}"), H(f"{group}B_{k}"), H(f"{group}Bd_{k}"), H(f"{group}C_{k}"), f"display: {H(group + 'D_' + k)}")
APL = ov("apX", "apPe", 59, hdr2("Игрок", "apSub", "apClose") + f'''
<div style="border-radius: 22px; padding: 16px; background: linear-gradient(135deg, rgba(255,85,0,0.16), rgba(255,255,255,0.02) 60%); border: 1px solid rgba(255,122,51,0.3); display: flex; flex-direction: column; gap: 12px">
<div style="display: flex; align-items: center; gap: 14px"><span style="position: relative; width: 64px; height: 64px; border-radius: 16px; overflow: hidden; background: #0B0B0C; flex-shrink: 0; display: flex; align-items: center; justify-content: center; {MF}; font-size: 24px; font-weight: 700; color: #8E8E95">{H("apIni")}<img src="{H("apAv")}" alt="" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: {H("apAvD")}"></span>
<div style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px"><span style="{MF}; font-size: 20px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("apNick")}</span><span style="font-size: 12.5px; color: rgba(255,255,255,0.55)">{H("apIds")}</span><span style="font-size: 12.5px; color: rgba(255,255,255,0.55)">{H("apTg")}</span></div></div>
<div style="display: flex; gap: 8px">{stat("apS1", "ELO")}{stat("apS2", "матчей")}{stat("apS3", "винрейт")}{stat("apS4", "K/D")}</div>
<div style="display: flex; flex-wrap: wrap; gap: 6px 14px; font-size: 12.5px; color: rgba(255,255,255,0.55)"><span>{H("apSeen")}</span><span>{H("apReg")}</span><span>{H("apDev")}</span><span>{H("apRef")}</span></div></div>
<div style="display: {H("apRoleD")}; flex-direction: column; gap: 10px; border-radius: 20px; {MGL}; padding: 14px"><span style="{MF}; font-size: 12px; font-weight: 700; letter-spacing: 2.5px; color: rgba(255,255,255,0.45)">РОЛЬ</span>
<div style="display: flex; flex-wrap: wrap; gap: 8px">{pchip("apR", "none", "НЕТ")}{pchip("apR", "game_reg", "GAME REG")}{pchip("apR", "anticheat", "ANTI-CHEAT")}{pchip("apR", "support", "GAME SUPPORT")}{pchip("apR", "admin", "ADMIN")}</div></div>
<div style="display: {H("apPunD")}; flex-direction: column; gap: 10px; border-radius: 20px; {MGL}; padding: 14px"><span style="{MF}; font-size: 12px; font-weight: 700; letter-spacing: 2.5px; color: rgba(255,255,255,0.45)">ВЫДАТЬ НАКАЗАНИЕ</span>
<div style="display: flex; flex-wrap: wrap; gap: 8px">{pchip("apT", "warn", "ПРЕДУПРЕЖДЕНИЕ")}{pchip("apT", "mm", "МУТ")}{pchip("apT", "ban", "БЛОКИРОВКА")}</div>
<div style="display: {H("apDurD")}; flex-wrap: wrap; gap: 8px">{pchip("apDu", "1h", "1 ЧАС")}{pchip("apDu", "1d", "1 ДЕНЬ")}{pchip("apDu", "3d", "3 ДНЯ")}{pchip("apDu", "7d", "7 ДНЕЙ")}{pchip("apDu", "30d", "30 ДНЕЙ")}{pchip("apDu", "forever", "НАВСЕГДА")}</div>
<div style="display: flex; flex-wrap: wrap; gap: 6px">{"".join(chip(t, H("apRs" + str(i)), "rgba(255,255,255,0.04)", "rgba(255,255,255,0.10)", "rgba(255,255,255,0.7)", "height: 30px; padding: 0 10px; font-size: 11px") for i, t in enumerate(["Читы · 2.3", "Эмулятор · 2.2", "Додж · 3.2", "Руин · 3.3", "Незаход · 3.1", "Оскорбления · 5.1", "Подделка скрина · 5.2"]))}</div>
<textarea value="{H("apReason")}" onChange="{H("apReasonIn")}" placeholder="Причина (игрок её увидит)" aria-label="Причина наказания" maxlength="200" style="{AREA}; min-height: 80px"></textarea>
<button type="button" onClick="{H("apPunish")}" style="{BTN}; background: linear-gradient(180deg, #FF5A5A, #E0283A); color: #FFFFFF">{H("apPunBtn")}</button></div>
<div style="display: {H("apEloD")}; flex-direction: column; gap: 10px; border-radius: 20px; {MGL}; padding: 14px"><span style="{MF}; font-size: 12px; font-weight: 700; letter-spacing: 2.5px; color: rgba(255,255,255,0.45)">ИЗМЕНИТЬ ELO</span>
<div style="display: flex; gap: 8px"><input type="text" inputmode="numeric" value="{H("apElo")}" onChange="{H("apEloIn")}" placeholder="ELO" aria-label="Новое ELO" style="{INPUT}; flex: 1 1 0"><input type="text" value="{H("apEloR")}" onChange="{H("apEloRIn")}" placeholder="Причина" aria-label="Причина изменения ELO" style="{INPUT}; flex: 2 1 0"></div>
<button type="button" onClick="{H("apEloSave")}" style="{BTN2}">СОХРАНИТЬ ELO</button></div>
<span style="margin: 6px 2px -4px; {MF}; font-size: 12px; font-weight: 700; letter-spacing: 3px; color: rgba(255,255,255,0.45)">ИСТОРИЯ НАКАЗАНИЙ</span>
<sc-for list="{H("apPun")}" as="u">{PUN_ROW}</sc-for><span style="display: {H("apPunED")}; padding: 10px 0; font-size: 13px; color: rgba(255,255,255,0.45)">Нарушений нет</span>
<span style="margin: 6px 2px -4px; {MF}; font-size: 12px; font-weight: 700; letter-spacing: 3px; color: rgba(255,255,255,0.45)">ПОСЛЕДНИЕ МАТЧИ</span>
<sc-for list="{H("apHist")}" as="m">{MT_ROW}</sc-for><span style="display: {H("apHistED")}; padding: 10px 0; font-size: 13px; color: rgba(255,255,255,0.45)">Зарегистрированных матчей нет</span>''')

OVERLAYS = OVERLAYS + "\n" + MORE + "\n" + RULES + "\n" + HELP + "\n" + SETTINGS + "\n" + INVITE + "\n" + ADMIN + "\n" + APL + "\n" + NOTIFS
TOPLAYER = BANSCR + "\n" + TOPLAYER

ALL_PERMS = ["view", "punish", "roles", "elo", "tickets", "matches", "log", "broadcast"]
STATE_ADD = STATE_ADD + (" more: false, mv: '', nt: false, ntL: [], unread: 2, role: 'owner', perms: " + _mj2.dumps(ALL_PERMS) +
    ", prefs: { ntfMatch: true, ntfResult: true, ntfFriends: true, ntfNews: true, sound: true, vibro: true }, ban: null, mm: null,"
    " tkT: '', tkM: '', tkX: '', tkBusy: false, myTk: [], refLink: '', refI: [], refBusy: false,"
    " adT: 'pl', adQ: '', adL: [], adOv: null, adBans: [], adTk: [], adTkS: 'open', adTkO: 0, adTkX: '', adMt: [], adSt: [], adOwner: 0, adLg: [], adBc: '', adBcSure: false, adBusy: false,"
    " ap: false, apP: null, apT: 'warn', apDu: '1d', apReason: '', apElo: '', apEloR: '',")

JS_ADD = JS_ADD + r"""
/* ---------- «Ещё», notifications, support, settings, invite, admin ---------- */
ROLE_T = { owner: 'ВЛАДЕЛЕЦ', admin: 'ADMIN', game_reg: 'GAME REG', anticheat: 'ANTI-CHEAT', support: 'GAME SUPPORT' };
TOPIC_T = { player: 'Жалоба на игрока', match: 'Проблема с матчем', bug: 'Баг в приложении', other: 'Другое' };
PUN_T = { warn: 'Предупреждение', mm: 'Мут', ban: 'Блокировка', qwarn: 'Варн QUAL' };
RS_T = ['Читы (п. 2.3)', 'Эмулятор (п. 2.2)', 'Додж матча (п. 3.2)', 'Руин игры (п. 3.3)', 'Не зашёл в лобби (п. 3.1)', 'Оскорбления (п. 5.1)', 'Подделка скриншота (п. 5.2)'];
ago_(t) { const d = Math.max(0, Date.now() - t), m = Math.floor(d / 60000); if (m < 1) return 'только что'; if (m < 60) return m + ' мин назад'; const h = Math.floor(m / 60); if (h < 24) return h + ' ч назад'; const dd = Math.floor(h / 24); return dd < 30 ? dd + ' д назад' : new Date(t).toLocaleDateString('ru-RU'); }
when_(t) { if (!t) return 'навсегда'; const d = new Date(t); const p = (n) => String(n).padStart(2, '0'); return 'до ' + p(d.getDate()) + '.' + p(d.getMonth() + 1) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()); }
has_(p) { return (this.state.perms || []).indexOf(p) >= 0; }
/* Demo answers for the design canvas; the mini app replaces srv_ with the real API. */
srv_(path, body) {
  const now = Date.now(), H = 3600e3, D = 24 * H;
  const P = [{ id: 1001, nick: 'ke1ze_new', gid: 'ABC123', user: 'ke1ze', elo: 1180, played: 14, role: 'owner', banned: false, mmBan: false, online: true, av: false },
    { id: 2001, nick: 'Volt', gid: 'VOLT77', user: 'volt', elo: 1342, played: 31, role: 'game_reg', banned: false, mmBan: false, online: true, av: false },
    { id: 2002, nick: 'Toxa', gid: 'TX55', user: '', elo: 1000, played: 3, role: '', banned: false, mmBan: true, online: false, av: false },
    { id: 2003, nick: 'Myth', gid: 'MYTH1', user: 'myth', elo: 1781, played: 58, role: 'anticheat', banned: false, mmBan: false, online: false, av: false }];
  const R = {
    notifs: { ok: true, list: [{ id: 3, kind: 'match', title: 'Победа · матч #12 · Sakura', body: 'K/A/D 24/4/11 · ELO +30', at: now - 40 * 60e3, read: false }, { id: 2, kind: 'friend', title: 'Volt принял твою заявку в друзья', body: '', at: now - 3 * H, read: false }, { id: 1, kind: 'ticket', title: 'Ответ поддержки · Обращение #4', body: 'Починили, попробуй ещё раз', at: now - D, read: true }] },
    tickets: { ok: true, tickets: [{ id: 4, topic: 'bug', status: 'answered', at: now - 2 * D, msgs: [{ staff: false, nick: 'ke1ze_new', text: 'Не открывается кейс после покупки', at: now - 2 * D }, { staff: true, nick: 'Support', text: 'Починили, попробуй ещё раз', at: now - D }] }] },
    ticket: { ok: true, id: 5 }, prefs: { ok: true, prefs: Object.assign({}, this.state.prefs, (body || {}).prefs || {}) }, 'notifs/read': { ok: true },
    ref: { ok: true, link: 'https://t.me/clutchfaceit_bot?start=ref_1001', invited: [{ nick: 'Toxa', played: 3, at: now - 2 * D }] },
    'admin/overview': { ok: true, role: 'owner', perms: this.state.perms, stats: { players: 128, online: 14, matchesWait: 2, tickets: 1 } },
    'admin/find': { ok: true, players: P }, 'admin/staff': { ok: true, ownerId: 1001, staff: P.filter(p => p.role && p.role !== 'owner').map(p => ({ id: p.id, nick: p.nick, role: p.role, at: now })) },
    'admin/bans': { ok: true, bans: [{ id: 7, tg: 2002, nick: 'Toxa', type: 'mm', reason: 'Не зашёл в лобби (п. 3.1)', until: now + 20 * H, by: 'Myth', at: now - 4 * H, lifted: false }] },
    'admin/tickets': { ok: true, tickets: [{ id: 6, tg: 2002, nick: 'Toxa', topic: 'player', match: 12, status: 'open', at: now - H, msgs: [{ staff: false, nick: 'Toxa', text: 'Хост не создал лобби в матче #12', at: now - H }] }] },
    'admin/matches': { ok: true, matches: [{ id: 12, status: 'done', taker: '@volt', map: 'Sakura', at: now - 2 * H, players: 10, real: 4 }, { id: 13, status: 'taken', taker: '@volt', map: 'Rust', at: now - 30 * 60e3, players: 10, real: 2 }, { id: 14, status: 'new', taker: '', map: 'Breeze', at: now - 5 * 60e3, players: 10, real: 1 }] },
    'admin/log': { ok: true, log: [{ by: 'Myth', action: 'punish', target: 'Toxa', details: 'mm · Не зашёл в лобби (п. 3.1)', at: now - 4 * H }, { by: 'ke1ze_new', action: 'role', target: 'Volt', details: 'game_reg', at: now - D }] },
    'admin/player': { ok: true, isOwner: false, player: Object.assign({}, P[2], { name: 'Антон', device: 'mobile', created: now - 9 * D, seen: now - 3 * H, wins: 1, kills: 40, deaths: 39, refBy: 1001, invited: 0 }), punishments: [{ id: 7, tg: 2002, type: 'mm', reason: 'Не зашёл в лобби (п. 3.1)', until: now + 20 * H, by: 'Myth', at: now - 4 * H, lifted: false }], hist: [{ id: 12, map: 'Sakura', win: false, k: 9, a: 3, d: 15, before: 1025, after: 1000, at: now - 2 * H }] },
  };
  const k = path.split('?')[0];
  return new Promise(res => setTimeout(() => res(R[k] || { ok: true }), 250));
}
moreOpen = () => { if (this.state.phase !== 5 || this.state.hstep < 5) return; this.click(); this.swipe(); this.setState(Object.assign(this.closeAll(), { more: true, mv: '' })); this.loadMyTk_(); };
moClose = () => { this.swipe(); this.setState({ more: false, mv: '' }); };
mvOpen_(v) { this.click(); this.swipe(); this.setState({ mv: v }); }
mvBack = () => { this.swipe(); this.setState({ mv: '' }); };
moRules = () => this.mvOpen_('rules');
moHelp = () => { this.mvOpen_('help'); this.loadMyTk_(); };
moSet = () => this.mvOpen_('set');
moInv = () => { this.mvOpen_('inv'); this.loadRef_(); };
moAdm = () => { this.mvOpen_('adm'); this.adLoad_(); };
moFriends = () => { this.click(); this.swipe(); this.setState({ more: true, mv: '', nt: false, ap: false, fr: true, frQ: '', pf: '' }); if (this.loadFriends_) this.loadFriends_(); };
moFind = () => { this.moFriends(); this.later_(() => { const el = document.querySelector('input[aria-label="Поиск по нику или ID игрока"]'); if (el) el.focus(); }, 600); };
setOpen = () => { if (this.state.phase !== 5 || this.state.hstep < 5) return; this.click(); this.swipe(); this.setState(Object.assign(this.closeAll(), { more: true, mv: 'set' })); };
/* notifications */
ntOpen = () => { if (this.state.phase !== 5 || this.state.hstep < 5) return; this.click(); this.swipe(); this.setState({ nt: true }); this.srv_('notifs').then(r => { if (!r.ok) return; this.setState({ ntL: r.list }); if (this.state.unread) { this.srv_('notifs/read', {}); this.later_(() => this.setState({ unread: 0 }), 900); } }); };
ntClose = () => { this.swipe(); this.setState({ nt: false, ntL: this.state.ntL.map(n => Object.assign({}, n, { read: true })) }); };
/* support */
loadMyTk_() { this.srv_('tickets').then(r => { if (r.ok) this.setState({ myTk: r.tickets }); }); }
tkSend = () => { const s = this.state, t = s.tkX.trim(); if (s.tkBusy) return; if (!s.tkT) { this.showToast('Выбери тему обращения'); return; } if (t.length < 10) { this.showToast('Опиши подробнее — хотя бы 10 символов'); return; }
  this.click(); this.setState({ tkBusy: true });
  this.srv_('ticket', { topic: s.tkT, match: s.tkM, text: t }).then(r => { this.setState({ tkBusy: false }); if (!r.ok) { this.showToast({ too_many_tickets: 'У тебя уже 3 открытых обращения — дождись ответа', short_text: 'Опиши подробнее' }[r.error] || 'Не отправилось, попробуй ещё раз'); return; }
    this.showToast('Обращение #' + r.id + ' отправлено — ответ придёт в уведомления'); this.setState({ tkT: '', tkM: '', tkX: '' }); this.loadMyTk_(); }); };
/* settings */
setPref_(k) { const p = Object.assign({}, this.state.prefs); p[k] = !p[k]; this.click(); this.setState({ prefs: p }); clearTimeout(this.prefT_); this.prefT_ = setTimeout(() => this.srv_('prefs', { prefs: this.state.prefs }), 500); }
/* invite */
loadRef_() { this.srv_('ref').then(r => { if (r.ok) this.setState({ refLink: r.link, refI: r.invited || [] }); }); }
ivCopy = () => { const l = this.state.refLink; if (!l) return; this.click(); try { navigator.clipboard.writeText(l); } catch (e) {} this.showToast('Ссылка скопирована'); };
ivShare = () => { const l = this.state.refLink; if (!l) return; this.click(); const u = 'https://t.me/share/url?url=' + encodeURIComponent(l) + '&text=' + encodeURIComponent('Залетай в Clutch Faceit — фейсит по WalkerX. Играем вместе!'); if (this.openLink_) this.openLink_(u); else window.open(u, '_blank'); };
/* account and search bans */
mmBlock_() { const m = this.state.mm; if (!m || (m.until && m.until < Date.now())) return false; this.click(); this.showToast('Мут: поиск закрыт ' + this.when_(m.until) + ' · ' + m.reason); return true; }
banHelp = () => { this.click(); this.setState({ more: true, mv: 'help', tkT: 'other' }); this.loadMyTk_(); };
/* admin */
adLoad_() { this.srv_('admin/overview').then(r => { if (r.ok) this.setState({ adOv: r.stats }); }); this.adTab_(this.state.adT || 'pl'); }
adTab_(k) { this.setState({ adT: k });
  if (k === 'pl') this.adFind_(this.state.adQ);
  if (k === 'bn') this.srv_('admin/bans').then(r => { if (r.ok) this.setState({ adBans: r.bans }); });
  if (k === 'tk') this.srv_('admin/tickets?status=' + this.state.adTkS).then(r => { if (r.ok) this.setState({ adTk: r.tickets }); });
  if (k === 'mt') this.srv_('admin/matches').then(r => { if (r.ok) this.setState({ adMt: r.matches }); });
  if (k === 'st') this.srv_('admin/staff').then(r => { if (r.ok) this.setState({ adSt: r.staff, adOwner: r.ownerId }); });
  if (k === 'lg') this.srv_('admin/log').then(r => { if (r.ok) this.setState({ adLg: r.log }); }); }
adFind_(q) { this.srv_('admin/find?q=' + encodeURIComponent(q || '')).then(r => { if (r.ok && (this.state.adQ || '') === (q || '')) this.setState({ adL: r.players }); }); }
adQIn = (e) => { const q = e.target.value; this.setState({ adQ: q }); clearTimeout(this.adQT_); this.adQT_ = setTimeout(() => this.adFind_(q), 300); };
apOpen_(id) { this.click(); this.swipe(); this.setState({ ap: true, apP: null, apReason: '', apElo: '', apEloR: '' }); this.apLoad_(id); }
apLoad_(id) { this.srv_('admin/player?id=' + id).then(r => { if (!r.ok) { this.showToast('Игрок не найден'); return; } this.setState({ apP: r, apElo: String(r.player.elo) }); }); }
apClose = () => { this.swipe(); this.setState({ ap: false }); this.adTab_(this.state.adT); };
apSetRole_(role) { const P = this.state.apP; if (!P || this.state.adBusy) return; this.click(); this.setState({ adBusy: true });
  this.srv_('admin/role', { id: P.player.id, role: role === 'none' ? null : role }).then(r => { this.setState({ adBusy: false }); if (!r.ok) { this.showToast({ forbidden: 'Нет прав на эту роль', owner: 'Роль владельца менять нельзя' }[r.error] || 'Не получилось'); return; } this.showToast(role === 'none' ? 'Роль снята' : 'Роль ' + this.ROLE_T[role] + ' выдана'); this.apLoad_(P.player.id); }); }
apPunish = () => { const s = this.state, P = s.apP; if (!P || s.adBusy) return; const reason = s.apReason.trim(); if (reason.length < 3) { this.showToast('Напиши причину — игрок её увидит'); return; }
  this.click(); this.setState({ adBusy: true });
  this.srv_('admin/punish', { id: P.player.id, type: s.apT, dur: s.apDu, reason }).then(r => { this.setState({ adBusy: false }); if (!r.ok) { this.showToast({ forbidden: 'Нет прав наказать этого игрока', self: 'Себя наказать нельзя' }[r.error] || 'Не получилось'); return; }
    this.showToast(this.PUN_T[s.apT] + ' выдано · игрок получил уведомление'); this.setState({ apReason: '' }); this.apLoad_(P.player.id); }); };
apLift_(pid) { if (this.state.adBusy) return; this.click(); this.setState({ adBusy: true }); this.srv_('admin/unpunish', { pid }).then(r => { this.setState({ adBusy: false }); if (!r.ok) { this.showToast('Не получилось'); return; } this.showToast('Наказание снято'); if (this.state.ap && this.state.apP) this.apLoad_(this.state.apP.player.id); this.adTab_(this.state.adT); }); }
apEloSave = () => { const s = this.state, P = s.apP, v = Math.round(Number(s.apElo)); if (!P) return; if (!(v >= 100 && v <= 5000)) { this.showToast('ELO от 100 до 5000'); return; } if (s.apEloR.trim().length < 3) { this.showToast('Напиши причину'); return; }
  this.click(); this.srv_('admin/elo', { id: P.player.id, elo: v, reason: s.apEloR.trim() }).then(r => { if (!r.ok) { this.showToast('Не получилось'); return; } this.showToast('ELO сохранён'); this.setState({ apEloR: '' }); this.apLoad_(P.player.id); }); };
adTkAct_(t, close) { const s = this.state, text = s.adTkX.trim(); if (!close && text.length < 2) { this.showToast('Напиши ответ'); return; } this.click();
  this.srv_('admin/ticket', { id: t.id, text, close }).then(r => { if (!r.ok) { this.showToast('Не получилось'); return; } this.showToast(close ? 'Обращение закрыто' : 'Ответ отправлен игроку'); this.setState({ adTkX: '', adTkO: close ? 0 : t.id }); this.adTab_('tk'); }); }
adBcSend = () => { const s = this.state, t = s.adBc.trim(); if (t.length < 5) { this.showToast('Напиши текст рассылки'); return; } if (!s.adBcSure) { this.click(); this.setState({ adBcSure: true }); this.later_(() => this.setState({ adBcSure: false }), 5000); return; }
  this.click(); this.setState({ adBcSure: false }); this.srv_('admin/broadcast', { text: t }).then(r => { if (!r.ok) { this.showToast('Не получилось'); return; } this.showToast('Рассылка запущена · ' + r.count + ' получателей'); this.setState({ adBc: '' }); }); };
"""

RENDER_FN = RENDER_FN + r"""
moreVals(s) {
  const v = {}, on = (b) => b ? '0%' : '100%', pe = (b) => b ? 'auto' : 'none';
  v.moX = on(s.more); v.moPe = pe(s.more); v.moreOpen = this.moreOpen; v.moTc = s.more ? '#FF5500' : '#6E6E78';
  ['rules', 'help', 'set', 'inv', 'adm'].forEach(k => { const o = s.more && s.mv === k, x = { rules: 'ru', help: 'hp', set: 'st', inv: 'rf', adm: 'ad' }[k]; v[x + 'X'] = on(o); v[x + 'Pe'] = pe(o); });
  ['moRules', 'moHelp', 'moSet', 'moInv', 'moAdm', 'moFriends', 'moFind', 'setOpen', 'ntOpen', 'ntClose', 'tkSend', 'ivCopy', 'ivShare', 'banHelp', 'adQIn', 'apClose', 'apPunish', 'apEloSave', 'adBcSend'].forEach(k => { v[k] = this[k]; });
  v.ruClose = v.hpClose = v.stClose = v.ivClose = v.adClose = this.mvBack;
  const role = s.role, staff = !!role && (s.perms || []).length > 0;
  v.moStD = staff ? 'flex' : 'none'; v.moStSub = staff ? 'Твоя роль: ' + (this.ROLE_T[role] || role) : '';
  const openTk = (s.myTk || []).filter(t => t.status === 'answered').length;
  v.moTkB = String(openTk); v.moTkBD = openTk ? 'flex' : 'none';
  const fr = (s.rin || []).length; v.moFrB = String(fr); v.moFrBD = fr ? 'flex' : 'none';
  const adN = s.adOv ? (s.adOv.tickets || 0) : 0; v.moAdB = String(adN); v.moAdBD = adN && this.has_('tickets') ? 'flex' : 'none';
  v.ruSub = 'Действуют с 27.12.2026';
  /* bells */
  v.unreadN = s.unread > 9 ? '9+' : String(s.unread || 0); v.unreadD = s.unread ? 'flex' : 'none'; v.unreadDot = s.unread ? 'block' : 'none';
  v.ntX = s.nt ? '0%' : '100%'; v.ntPe = pe(s.nt); v.ntSub = s.unread ? 'Новых: ' + s.unread : 'Всё прочитано';
  const NK = { punish: 'dW', role: 'dS', ticket: 'dH', match: 'dT', friend: 'dU', elo: 'dC' };
  v.ntL = (s.ntL || []).map(n => { const o = { title: n.title, body: n.body || '', bD: n.body ? 'block' : 'none', ago: this.ago_(n.at), dotD: n.read ? 'none' : 'block', bg: n.read ? 'rgba(255,255,255,0.03)' : 'linear-gradient(120deg, rgba(255,85,0,0.12), rgba(255,255,255,0.03))', bd: n.read ? 'rgba(255,255,255,0.07)' : 'rgba(255,122,51,0.35)', ib: n.kind === 'punish' ? 'rgba(255,59,69,0.14)' : 'rgba(255,255,255,0.06)' };
    ['dW', 'dS', 'dH', 'dT', 'dU', 'dC', 'dB'].forEach(d => { o[d] = (NK[n.kind] || 'dB') === d ? 'flex' : 'none'; }); return o; });
  v.ntED = (s.ntL || []).length ? 'none' : 'flex';
  /* support */
  ['player', 'match', 'bug', 'other'].forEach(k => { const a = s.tkT === k; v['tkTo_' + k] = () => { this.click(); this.setState({ tkT: k }); }; v['tkB_' + k] = a ? 'rgba(255,85,0,0.16)' : 'rgba(255,255,255,0.04)'; v['tkBd_' + k] = a ? 'rgba(255,122,51,0.7)' : 'rgba(255,255,255,0.10)'; v['tkC_' + k] = a ? '#FF9A5C' : 'rgba(255,255,255,0.75)'; });
  v.tkM = s.tkM; v.tkX = s.tkX; v.tkMIn = (e) => this.setState({ tkM: e.target.value.replace(/\D/g, '').slice(0, 7) }); v.tkXIn = (e) => this.setState({ tkX: e.target.value.slice(0, 1000) });
  v.tkMD = s.tkT === 'player' || s.tkT === 'match' ? 'block' : 'none';
  v.tkPh = { player: 'Ник нарушителя и что случилось (читы, оскорбления, руин…)', match: 'Что пошло не так в матче', bug: 'Что не работает и после чего', other: 'Твой вопрос' }[s.tkT] || 'Сначала выбери тему';
  v.tkCnt = (s.tkX || '').length + '/1000'; v.tkHint = 'Ответ придёт в уведомления и в бота';
  v.tkBtn = s.tkBusy ? 'ОТПРАВЛЯЕМ…' : 'ОТПРАВИТЬ'; v.tkOp = s.tkT && (s.tkX || '').trim().length >= 10 ? 1 : 0.55;
  v.hpSub = 'Ответим в течение дня';
  const tkView = (t) => { const st = t.status === 'closed' ? ['ЗАКРЫТО', 'rgba(255,255,255,0.08)', 'rgba(255,255,255,0.55)'] : t.status === 'answered' ? ['ЕСТЬ ОТВЕТ', 'rgba(43,212,106,0.14)', '#2BD46A'] : ['ОТКРЫТО', 'rgba(255,197,61,0.14)', '#FFC53D'];
    return { id: t.id, nick: t.nick || '', topicT: (this.TOPIC_T[t.topic] || t.topic) + (t.match ? ' · матч #' + t.match : ''), stT: st[0], stBg: st[1], stC: st[2],
      msgs: (t.msgs || []).map(m => ({ who: m.staff ? 'Поддержка' : (m.nick || 'Игрок'), wc: m.staff ? '#FF9A5C' : 'rgba(255,255,255,0.5)', text: m.text, ago: this.ago_(m.at), bg: m.staff ? 'rgba(255,85,0,0.08)' : 'rgba(255,255,255,0.03)', bd: m.staff ? 'rgba(255,122,51,0.3)' : 'rgba(255,255,255,0.06)' })) }; };
  v.myTk = (s.myTk || []).map(tkView); v.myTkHD = (s.myTk || []).length ? 'block' : 'none';
  /* settings */
  const PR = s.prefs || {}; ['ntfMatch', 'ntfResult', 'ntfFriends', 'ntfNews', 'sound', 'vibro'].forEach(k => { const a = PR[k] !== false; v['pf_' + k] = () => this.setPref_(k); v['pfA_' + k] = a ? 'true' : 'false'; v['pfB_' + k] = a ? '#FF5500' : 'rgba(255,255,255,0.14)'; v['pfX_' + k] = a ? '20px' : '0px'; });
  v.stSub = 'Уведомления и приложение'; v.stNick = s.nick || '—'; v.stGid = s.gid || '—'; v.stRole = this.ROLE_T[s.role] || 'Игрок';
  /* invite */
  v.ivSub = 'Твоя реферальная ссылка'; v.refLink = s.refLink || 'загружаем…'; v.refN = String((s.refI || []).length);
  v.refI = (s.refI || []).map(r => ({ nick: r.nick, ini: (r.nick || '?')[0].toUpperCase(), sub: (r.played >= 10 ? 'Прошёл калибровку' : 'Калибровка ' + Math.min(r.played, 10) + '/10') + ' · ' + this.ago_(r.at) }));
  v.refED = (s.refI || []).length ? 'none' : 'flex';
  /* ban screen */
  const ban = s.ban && (!s.ban.until || s.ban.until > Date.now()) ? s.ban : null;
  v.banD = ban && !(s.more && s.mv === 'help') ? 'flex' : 'none'; v.banR = ban ? ban.reason : ''; v.banT = ban ? (ban.until ? this.when_(ban.until) : 'Навсегда') : '';
  /* admin */
  const ov = s.adOv || {}; v.adS1 = String(ov.players ?? '—'); v.adS2 = String(ov.online ?? '—'); v.adS3 = String(ov.matchesWait ?? '—'); v.adS4 = String(ov.tickets ?? '—');
  v.adRole = this.ROLE_T[s.role] || ''; v.adSub = 'Управление проектом';
  const TP = { pl: 'view', bn: 'punish', tk: 'tickets', mt: 'matches', st: 'roles', lg: 'log', bc: 'broadcast' };
  Object.keys(TP).forEach(k => { const ok = this.has_(TP[k]), a = s.adT === k; v['adTD_' + k] = ok ? 'flex' : 'none'; v['adTo_' + k] = () => { this.click(); this.adTab_(k); }; v['adTB_' + k] = a ? 'rgba(255,85,0,0.16)' : 'rgba(255,255,255,0.04)'; v['adTBd_' + k] = a ? 'rgba(255,122,51,0.7)' : 'rgba(255,255,255,0.10)'; v['adTC_' + k] = a ? '#FF9A5C' : 'rgba(255,255,255,0.7)'; v['adV_' + k] = a && ok ? 'flex' : 'none'; v['adTN_' + k] = ''; v['adTND_' + k] = 'none'; });
  if (ov.tickets) { v.adTN_tk = String(ov.tickets); v.adTND_tk = 'flex'; }
  const plView = (p) => ({ nick: p.nick, ini: (p.nick || '?')[0].toUpperCase(), av: p.av ? '/api/av/u' + p.id : '', avD: p.av ? 'block' : 'none', onD: p.online ? 'block' : 'none',
    roleD: p.role ? 'inline' : 'none', roleT: this.ROLE_T[p.role] || p.role || '', banD: p.banned || p.mmBan ? 'inline' : 'none', banT: p.banned ? 'БЛОК' : 'МУТ',
    sub: 'ID ' + p.gid + (p.user ? ' · @' + p.user : '') + ' · ' + p.id, eloT: p.played >= 10 ? String(p.elo) : (p.played || 0) + '/10', eloC: p.played >= 10 ? '#FFFFFF' : '#FF9A5C', open: () => this.apOpen_(p.id) });
  v.adQ = s.adQ; v.adL = (s.adL || []).map(plView); v.adLED = (s.adL || []).length ? 'none' : 'block';
  const punView = (u, withNick) => { const live = !u.lifted && (!u.until || u.until > Date.now()), isWarn = u.type === 'warn';
    return { typeT: this.PUN_T[u.type] || u.type, tc: u.type === 'warn' ? '#FFC53D' : '#FF5A5A', nick: u.nick || '', nickD: withNick ? 'inline' : 'none', reason: u.reason,
      stT: u.lifted ? 'СНЯТ' : isWarn ? 'WARN' : live ? 'ДЕЙСТВУЕТ' : 'ИСТЁК', sub: (isWarn ? '' : (u.until ? this.when_(u.until) : 'навсегда') + ' · ') + 'выдал ' + (u.by || '—') + ' · ' + this.ago_(u.at) + (u.lifted ? ' · снял ' + (u.liftedBy || '') : ''),
      bg: live && !isWarn ? 'rgba(255,59,69,0.07)' : 'rgba(255,255,255,0.03)', bd: live && !isWarn ? 'rgba(255,59,69,0.3)' : 'rgba(255,255,255,0.07)',
      liftD: !u.lifted && (isWarn || live) && this.has_('punish') ? 'block' : 'none', lift: () => this.apLift_(u.id) }; };
  v.adBans = (s.adBans || []).map(u => Object.assign(punView(u, true))); v.adBnED = (s.adBans || []).length ? 'none' : 'block';
  ['open', 'closed'].forEach(k => { const a = s.adTkS === k; v['adTkS_' + k] = () => { this.click(); this.setState({ adTkS: k }); this.later_(() => this.adTab_('tk'), 10); }; v['adTkSB_' + k] = a ? 'rgba(255,85,0,0.16)' : 'rgba(255,255,255,0.04)'; v['adTkSBd_' + k] = a ? 'rgba(255,122,51,0.7)' : 'rgba(255,255,255,0.10)'; v['adTkSC_' + k] = a ? '#FF9A5C' : 'rgba(255,255,255,0.7)'; });
  v.adTk = (s.adTk || []).map(t => { const o = tkView(t), open = s.adTkO === t.id, last = (t.msgs || [])[t.msgs.length - 1];
    return Object.assign(o, { openD: open ? 'flex' : 'none', prevD: open ? 'none' : 'block', prev: last ? last.text : '', toggle: () => { this.click(); this.setState({ adTkO: open ? 0 : t.id, adTkX: '' }); }, reply: () => this.adTkAct_(t, false), close: () => this.adTkAct_(t, true), player: () => this.apOpen_(t.tg) }); });
  v.adTkED = (s.adTk || []).length ? 'none' : 'block'; v.adTkX = s.adTkX; v.adTkXIn = (e) => this.setState({ adTkX: e.target.value });
  const MST = { new: ['ЖДЁТ РЕГА', 'rgba(255,197,61,0.14)', '#FFC53D'], taken: ['ВЗЯЛИ', 'rgba(90,180,255,0.14)', '#5AB4FF'], reg: ['РЕГИСТРИРУЮТ', 'rgba(90,180,255,0.14)', '#5AB4FF'], side: ['РЕГИСТРИРУЮТ', 'rgba(90,180,255,0.14)', '#5AB4FF'], confirm: ['ПРОВЕРКА', 'rgba(90,180,255,0.14)', '#5AB4FF'], done: ['ЗАРЕГИСТРИРОВАН', 'rgba(43,212,106,0.14)', '#2BD46A'] };
  v.adMt = (s.adMt || []).map(m => { const st = MST[m.status] || MST.new; return { id: m.id, map: m.map || 'Карта не указана', sub: (m.taker ? 'Рег: ' + m.taker + ' · ' : '') + 'игроков ' + m.real + '/' + m.players + ' · ' + this.ago_(m.at), stT: st[0], stBg: st[1], stC: st[2] }; });
  v.adMtED = (s.adMt || []).length ? 'none' : 'block';
  v.adSt = (s.adSt || []).map(p => plView({ id: p.id, nick: p.nick, gid: '', user: '', elo: 0, played: 10, role: p.role, av: false, online: false })).map((o, i) => Object.assign(o, { sub: 'Роль с ' + new Date(s.adSt[i].at).toLocaleDateString('ru-RU'), eloT: '' }));
  v.adStED = (s.adSt || []).length ? 'none' : 'block';
  const ACT = { punish: 'наказал', unpunish: 'снял наказание с', role: 'выдал роль', unrole: 'снял роль с', status: 'выдал статус', unstatus: 'снял статус с', elo: 'изменил ELO', ticket_reply: 'ответил на обращение', ticket_close: 'закрыл обращение', broadcast: 'сделал рассылку' };
  v.adLg = (s.adLg || []).map(l => ({ by: l.by, act: ACT[l.action] || l.action, target: l.target, details: l.details, dD: l.details ? 'block' : 'none', ago: this.ago_(l.at) }));
  v.adLgED = (s.adLg || []).length ? 'none' : 'block';
  v.adBc = s.adBc; v.adBcIn = (e) => this.setState({ adBc: e.target.value, adBcSure: false }); v.adBcBtn = s.adBcSure ? 'ТОЧНО ОТПРАВИТЬ ВСЕМ?' : 'ОТПРАВИТЬ РАССЫЛКУ'; v.adBcBg = s.adBcSure ? 'linear-gradient(180deg, #FF5A5A, #E0283A)' : 'linear-gradient(180deg, #FF7A33, #FF5500)';
  /* player card */
  v.apX = s.ap ? '0%' : '100%'; v.apPe = pe(s.ap);
  const A = s.apP, P = A ? A.player : null;
  v.apSub = P ? 'Telegram ID ' + P.id : 'загружаем…'; v.apNick = P ? P.nick : '…'; v.apIni = P ? (P.nick || '?')[0].toUpperCase() : ''; v.apAv = P && P.av ? '/api/av/u' + P.id : ''; v.apAvD = P && P.av ? 'block' : 'none';
  v.apIds = P ? 'WalkerX ID ' + P.gid + ' · ' + (P.device === 'pc' ? 'ПК' : 'Телефон') : ''; v.apTg = P ? (P.user ? '@' + P.user + ' · ' : '') + (P.name || '') : '';
  v.apS1 = P ? (P.played >= 10 ? String(P.elo) : P.played + '/10') : '—'; v.apS2 = P ? String(P.played) : '—'; v.apS3 = P && P.played ? Math.round(P.wins / P.played * 100) + '%' : '—'; v.apS4 = P && (P.kills || P.deaths) ? (P.kills / Math.max(1, P.deaths)).toFixed(2) : '—';
  v.apSeen = P ? (P.online ? '● в сети' : 'был ' + this.ago_(P.seen)) : ''; v.apReg = P ? 'регистрация ' + new Date(P.created).toLocaleDateString('ru-RU') : ''; v.apDev = ''; v.apRef = P && P.invited ? 'пригласил ' + P.invited : '';
  const meOwner = s.role === 'owner', targetOwner = !!(A && A.isOwner);
  v.apRoleD = this.has_('roles') && P && !targetOwner ? 'flex' : 'none';
  ['none', 'game_reg', 'anticheat', 'support', 'admin'].forEach(k => { const cur = P ? (P.role || 'none') : '', a = cur === k; v['apRTo_' + k] = () => this.apSetRole_(k); v['apRD_' + k] = k === 'admin' && !meOwner ? 'none' : 'block'; v['apRB_' + k] = a ? 'rgba(255,197,61,0.16)' : 'rgba(255,255,255,0.04)'; v['apRBd_' + k] = a ? 'rgba(255,197,61,0.7)' : 'rgba(255,255,255,0.10)'; v['apRC_' + k] = a ? '#FFC53D' : 'rgba(255,255,255,0.7)'; });
  v.apPunD = this.has_('punish') && P && !targetOwner ? 'flex' : 'none';
  ['warn', 'mm', 'ban'].forEach(k => { const a = s.apT === k; v['apTTo_' + k] = () => { this.click(); this.setState({ apT: k }); }; v['apTD_' + k] = 'block'; v['apTB_' + k] = a ? 'rgba(255,59,69,0.16)' : 'rgba(255,255,255,0.04)'; v['apTBd_' + k] = a ? 'rgba(255,90,90,0.7)' : 'rgba(255,255,255,0.10)'; v['apTC_' + k] = a ? '#FF7A7A' : 'rgba(255,255,255,0.7)'; });
  ['1h', '1d', '3d', '7d', '30d', 'forever'].forEach(k => { const a = s.apDu === k; v['apDuTo_' + k] = () => { this.click(); this.setState({ apDu: k }); }; v['apDuD_' + k] = 'block'; v['apDuB_' + k] = a ? 'rgba(255,59,69,0.16)' : 'rgba(255,255,255,0.04)'; v['apDuBd_' + k] = a ? 'rgba(255,90,90,0.7)' : 'rgba(255,255,255,0.10)'; v['apDuC_' + k] = a ? '#FF7A7A' : 'rgba(255,255,255,0.7)'; });
  v.apDurD = s.apT === 'warn' ? 'none' : 'flex';
  this.RS_T.forEach((t, i) => { v['apRs' + i] = () => { this.click(); this.setState({ apReason: t }); }; });
  v.apReason = s.apReason; v.apReasonIn = (e) => this.setState({ apReason: e.target.value.slice(0, 200) });
  v.apPunBtn = s.adBusy ? 'ВЫДАЁМ…' : 'ВЫДАТЬ: ' + (this.PUN_T[s.apT] || '').toUpperCase() + (s.apT === 'warn' ? '' : ' · ' + { '1h': '1 ЧАС', '1d': '1 ДЕНЬ', '3d': '3 ДНЯ', '7d': '7 ДНЕЙ', '30d': '30 ДНЕЙ', forever: 'НАВСЕГДА' }[s.apDu]);
  v.apEloD = this.has_('elo') && P ? 'flex' : 'none'; v.apElo = s.apElo; v.apEloR = s.apEloR; v.apEloIn = (e) => this.setState({ apElo: e.target.value.replace(/\D/g, '').slice(0, 4) }); v.apEloRIn = (e) => this.setState({ apEloR: e.target.value.slice(0, 200) });
  v.apPun = A ? A.punishments.map(u => punView(u, false)) : []; v.apPunED = A && A.punishments.length ? 'none' : 'block';
  v.apHist = A ? A.hist.map(m => ({ id: m.id, map: m.map || 'Матч', sub: 'K/A/D ' + m.k + '/' + m.a + '/' + m.d + ' · ' + this.ago_(m.at), stT: (m.win ? 'ПОБЕДА ' : 'ПОРАЖЕНИЕ ') + (m.after - m.before > 0 ? '+' : '') + (m.after - m.before), stBg: m.win ? 'rgba(43,212,106,0.14)' : 'rgba(255,59,69,0.14)', stC: m.win ? '#2BD46A' : '#FF5A5A' })) : [];
  v.apHistED = A && A.hist.length ? 'none' : 'block';
  return v;
}
"""
RENDER_ADD = RENDER_ADD + " ...this.moreVals(s),"


def MORE_PATCH(s):
    # Nav «Ещё» opens the menu; the bells and the gear open notifications and settings.
    old = 'onClick="{{tabClick}}" style="position: relative; flex: 1; height: 72px; border: 0; background: transparent; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px; color: #6E6E78; padding: 0">'
    assert s.count(old) == 1, s.count(old)
    s = s.replace(old, old.replace('{{tabClick}}', '{{moreOpen}}').replace('color: #6E6E78', 'color: {{moTc}}'))
    i = s.index('aria-label="Уведомления"'); a = s.rindex('<button', 0, i)
    s = s[:a] + s[a:i].replace('onClick="{{tabClick}}"', 'onClick="{{ntOpen}}"') + s[i:]
    i = s.index('aria-label="Настройки"'); a = s.rindex('<button', 0, i)
    s = s[:a] + s[a:i].replace('onClick="{{tabClick}}"', 'onClick="{{setOpen}}"') + s[i:]
    # profile bell: the orange dot shows only with unread notices
    i = s.index('aria-label="Уведомления"'); b = s.index('</button>', i)
    seg = s[i:b].replace('border-radius: 50%; background: #FF5500; box-shadow: 0 0 8px #FF5500"', 'border-radius: 50%; background: #FF5500; box-shadow: 0 0 8px #FF5500; display: {{unreadDot}}"', 1)
    s = s[:i] + seg + s[b:]
    # shop bell: real counter
    i = s.index('aria-label="Уведомления, 3 новых"'); b = s.index('</button>', i)
    seg = s[i:b]
    seg = seg.replace('aria-label="Уведомления, 3 новых"', 'aria-label="Уведомления" onClick="{{ntOpen}}"', 1)
    seg = _mre2.sub(r'(<span style="[^"]*?)">3</span>', lambda m: m.group(1) + '; display: {{unreadD}}; align-items: center; justify-content: center">{{unreadN}}</span>', seg, count=1)
    s = s[:i] + seg + s[b:]
    # «Звуки» off in settings silences every sound of the app
    old = "audio() { try { if (!this.ac)"
    assert s.count(old) == 1, s.count(old)
    s = s.replace(old, "audio() { if (this.state && this.state.prefs && this.state.prefs.sound === false) return null; try { if (!this.ac)")
    return s
