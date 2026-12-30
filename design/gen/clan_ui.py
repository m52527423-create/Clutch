# Clans: the row under the profile card, the clan page (members, requests, settings), creating a clan,
# the list of clans and the «Кланы» tab of the rating. Exec'd at the end of friends_ui.py (after nav_ui.py).
# Server: src/clans.ts (prices, checks) + Hub «clans» (src/hub.ts), routes clan/* in src/worker.ts.
import json as _cj, re as _cre

CL_NC = _cj.load(open('/home/claude/clutch/src/nickcolors.json'))
CL_CFG = {"create": 2500, "slot": 250, "startSlots": 10, "maxSlots": 50, "rename": 1000, "color": 1500, "descrMax": 120}
I_PLUS = '<path d="M12 5v14M5 12h14"></path>'
I_DOTS = '<circle cx="5" cy="12" r="1.6" fill="currentColor"></circle><circle cx="12" cy="12" r="1.6" fill="currentColor"></circle><circle cx="19" cy="12" r="1.6" fill="currentColor"></circle>'
exec(open('/home/claude/gen/clan_emb.py').read())

def cl_av(size, p, radius=None, fs=None):
    """Clan avatar box: picture, or the tag on a dark tile, or the clan emblem when there is no clan."""
    r = radius if radius is not None else round(size * 0.26)
    fs = fs or round(size * 0.3)
    return f'''<span style="position: relative; width: {size}px; height: {size}px; border-radius: {r}px; flex-shrink: 0; overflow: hidden; display: flex; align-items: center; justify-content: center; background: {H(p + "Bg")}; border: 1.5px solid {H(p + "Bd")}; box-sizing: border-box">
<span class="{H(p + "TNc")}" style="display: {H(p + "TD")}; {MR}; font-size: {fs}px; color: #FFFFFF; letter-spacing: 0.5px; white-space: nowrap; transform: scale({H(p + "TSc")})">{H(p + "T")}</span>
<span style="display: {H(p + "ID")}; line-height: 0">{cl_emblem(round(size * 0.66))}</span>
<img src="{H(p + "Img")}" alt="" style="display: {H(p + "ImgD")}; position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover"></span>'''

def cl_av_item(size, x, radius=None, fs=None):
    """The same box for a list item (sc-for): fields avBg, avBd, tagNc, avT, avTD, img, imgD."""
    r = radius if radius is not None else round(size * 0.26)
    fs = fs or round(size * 0.3)
    return f'''<span style="position: relative; width: {size}px; height: {size}px; border-radius: {r}px; flex-shrink: 0; overflow: hidden; display: flex; align-items: center; justify-content: center; background: {H(x + ".avBg")}; border: 1.5px solid {H(x + ".avBd")}; box-sizing: border-box">
<span class="{H(x + ".tagNc")}" style="display: {H(x + ".avTD")}; {MR}; font-size: {fs}px; color: #FFFFFF; white-space: nowrap; transform: scale({H(x + ".avSc")})">{H(x + ".avT")}</span>
<img src="{H(x + ".img")}" alt="" style="display: {H(x + ".imgD")}; position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover"></span>'''

CL_TAGNAME = lambda x, fs: f'''<span style="display: flex; align-items: baseline; gap: 6px; min-width: 0"><span class="{H(x + ".tagNc")}" style="{MR}; font-size: {fs}px; color: #FFFFFF; flex-shrink: 0">[{H(x + ".tag")}]</span><span style="{MF}; font-size: {fs}px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H(x + ".name")}</span></span>'''

# one clan in a list (rating «Кланы», the list of clans)
CL_ROW = f'''<button type="button" onClick="{H("c.go")}" style="display: flex; align-items: center; gap: 12px; width: 100%; padding: 12px 14px 12px 10px; border-radius: 20px; background: {H("c.bg")}; border: 1px solid {H("c.bd")}; text-align: left; font-family: inherit; color: inherit">
<span style="width: 30px; flex-shrink: 0; text-align: center; {MS}; font-size: 22px; color: {H("c.rc")}">{H("c.rank")}</span>
{cl_av_item(46, "c")}
<span style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px">{CL_TAGNAME("c", 15)}<span style="font-size: 12px; color: rgba(255,255,255,0.5); white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("c.sub")}</span></span>
<span style="display: flex; flex-direction: column; align-items: flex-end; flex-shrink: 0"><span style="{MS}; font-size: 20px; line-height: 1; color: #FFFFFF">{H("c.elo")}</span><span style="{MF}; font-size: 10px; font-weight: 700; letter-spacing: 1.5px; color: rgba(255,255,255,0.4)">ELO</span></span></button>'''

CL_LIST = f'<div style="display: flex; flex-direction: column; gap: 8px"><sc-for list="{H("LIST")}" as="c">{CL_ROW}</sc-for></div>'

# ---------- the row under the profile card ----------
CL_PROW = f'''<button type="button" onClick="{H("clRowGo")}" style="display: flex; align-items: center; gap: 14px; width: 100%; padding: 12px 14px 12px 12px; border-radius: 22px; {MGL}; text-align: left; font-family: inherit; color: inherit; flex-shrink: 0; opacity: {H("h1Op")}; transform: {H("h1Tf")}; transition: opacity 0.35s ease, transform 0.85s cubic-bezier(.2,1.15,.3,1)">
{cl_av(52, "clr")}
<span style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px"><span style="display: flex; align-items: baseline; gap: 6px; min-width: 0"><span class="{H("clrTagNc")}" style="display: {H("clrTagD")}; {MR}; font-size: 16px; color: #FFFFFF; flex-shrink: 0">{H("clrTag")}</span><span style="{MF}; font-size: 16px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("clrName")}</span></span>
<span style="font-size: 12.5px; color: rgba(255,255,255,0.5); white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("clrSub")}</span></span>
<span style="display: {H("clrBdgD")}; min-width: 22px; height: 22px; padding: 0 6px; border-radius: 11px; background: #FF3B45; color: #FFFFFF; {MF}; font-size: 12px; font-weight: 700; align-items: center; justify-content: center; box-sizing: border-box">{H("clrBdg")}</span>{CHEV}</button>'''

# ---------- colour tiles for the tag (creation and settings) ----------
def cl_colors(lst):
    return f'''<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px"><sc-for list="{H(lst)}" as="o"><button type="button" onClick="{H("o.go")}" style="position: relative; height: 74px; border-radius: 16px; border: 2px solid {H("o.bd")}; background: #121214; padding: 9px 6px 7px; display: flex; flex-direction: column; align-items: center; justify-content: space-between; font-family: inherit">
<span class="{H("o.nc")}" style="{MR}; font-size: 17px; color: #FFFFFF">{H("o.tag")}</span>
<span style="{MF}; font-size: 11px; font-weight: 700; color: rgba(255,255,255,0.75); white-space: nowrap">{H("o.n")}</span>
<span style="{MF}; font-size: 10px; font-weight: 700; letter-spacing: 0.5px; color: {H("o.lc")}">{H("o.lbl")}</span></button></sc-for></div>'''

def cl_input(val, on, ph, maxlen, aria, extra=""):
    return f'<input type="text" value="{H(val)}" onInput="{H(on)}" placeholder="{ph}" maxlength="{maxlen}" autocomplete="off" aria-label="{aria}" style="{INPUT}; {extra}">'

def cl_box(title, inner, sub=""):
    s = f'<span style="font-size: 12.5px; line-height: 1.4; color: rgba(255,255,255,0.5); margin-top: -4px">{sub}</span>' if sub else ""
    return f'<div style="border-radius: 22px; {MGL}; padding: 16px; display: flex; flex-direction: column; gap: 12px"><span style="{MF}; font-size: 12px; font-weight: 700; letter-spacing: 2.5px; color: rgba(255,255,255,0.45)">{title}</span>{s}{inner}</div>'

CL_BAL = f'<span style="display: flex; align-items: center; gap: 6px; height: 36px; padding: 0 12px; border-radius: 12px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.10); {MS}; font-size: 16px; color: #FFFFFF; flex-shrink: 0">{coin(16)}{H("clBal")}</span>'

# ---------- create a clan ----------
CL_CREATE = ov("clcX", "clcPe", 54, hdr2("Создать клан", "clcSub", "clcClose", CL_BAL) + f'''
<div style="position: relative; overflow: hidden; border-radius: 24px; padding: 18px 16px; background: radial-gradient(circle at 88% 0%, rgba(255,85,0,0.28), rgba(255,85,0,0) 55%), #141416; border: 1px solid rgba(255,255,255,0.10); display: flex; align-items: center; gap: 14px">
{cl_av(72, "clcv")}
<span style="display: flex; flex-direction: column; gap: 4px; min-width: 0"><span style="display: flex; align-items: baseline; gap: 7px; min-width: 0"><span class="{H("clcvNc")}" style="{MR}; font-size: 22px; color: #FFFFFF; flex-shrink: 0">[{H("clcvTag")}]</span><span style="{MF}; font-size: 20px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("clcvName")}</span></span>
<span style="font-size: 12.5px; color: rgba(255,255,255,0.5)">1 участник · ты лидер · 10 мест</span></span></div>
{cl_box("НАЗВАНИЕ", cl_input("clcName", "clcNameIn", "Например, Clutch Gods", 20, "Название клана") + f'<span style="font-size: 12px; color: {H("clcNameC")}">{H("clcNameH")}</span>')}
{cl_box("ТЕГ", cl_input("clcTag", "clcTagIn", "2–5 символов", 5, "Тег клана", "text-transform: none; letter-spacing: 2px") + f'<span style="font-size: 12px; color: {H("clcTagC")}">{H("clcTagH")}</span>')}
{cl_box("ЦВЕТ ТЕГА", cl_colors("clcColL"), "Белый бесплатно. Градиент остаётся у клана навсегда, потом его можно сменить в настройках.")}
<div style="display: flex; flex-direction: column; gap: 6px; padding: 2px 4px"><span style="display: flex; justify-content: space-between; font-size: 13px; color: rgba(255,255,255,0.6)"><span>Создание клана</span><span style="color: #FFFFFF; {MF}; font-weight: 700">{H("clcP1")}</span></span>
<span style="display: {H("clcP2D")}; justify-content: space-between; font-size: 13px; color: rgba(255,255,255,0.6)"><span>Цвет тега</span><span style="color: #FFFFFF; {MF}; font-weight: 700">{H("clcP2")}</span></span></div>
<button type="button" onClick="{H("clcGo")}" style="{BTN}; display: flex; align-items: center; justify-content: center; gap: 8px; opacity: {H("clcGoOp")}">{H("clcGoL")}<span style="line-height: 0">{coin(18)}</span></button>
<span style="text-align: center; font-size: 12px; line-height: 1.45; color: rgba(255,255,255,0.4)">Аватарку, описание, набор и места настроишь потом в клане → «Настройки».</span>''')

# ---------- list of clans ----------
CL_FIND = ov("clfX", "clfPe", 52, hdr2("Кланы", "clfSub", "clfClose") + f'''
<div style="position: relative">{cl_input("clfQ", "clfIn", "Найти клан по названию или тегу", 20, "Поиск клана", "padding-left: 42px")}<span style="position: absolute; left: 14px; top: 15px; line-height: 0">{ico(I_SEARCH, 20, "rgba(255,255,255,0.45)")}</span></div>
<button type="button" onClick="{H("clfNew")}" style="display: {H("clfNewD")}; align-items: center; gap: 12px; width: 100%; padding: 14px; border-radius: 20px; border: 1px dashed rgba(255,122,51,0.55); background: rgba(255,85,0,0.07); text-align: left; font-family: inherit">
<span style="width: 44px; height: 44px; border-radius: 14px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; background: rgba(255,85,0,0.16)">{ico(I_PLUS, 22, "#FF9A5C", 2.2)}</span>
<span style="flex-grow: 1; display: flex; flex-direction: column; gap: 2px"><span style="{MF}; font-size: 15px; font-weight: 700; color: #FFFFFF">Создать свой клан</span><span style="font-size: 12px; color: rgba(255,255,255,0.5)">{H("clfNewS")}</span></span>{CHEV}</button>
{sect("ТОП КЛАНОВ ПО ELO")}
{CL_LIST.replace(H("LIST"), H("clfL"))}
<span style="display: {H("clfEmD")}; text-align: center; padding: 22px 10px; font-size: 13px; line-height: 1.5; color: rgba(255,255,255,0.45)">{H("clfEm")}</span>''')

# ---------- the clan page ----------
def cl_stat(v, l):
    return f'<div style="display: flex; flex-direction: column; align-items: center; gap: 2px; flex: 1; min-width: 0"><span style="{MS}; font-size: 22px; line-height: 1.05; color: {H(v + "C")}">{H(v)}</span><span style="font-size: 11px; color: rgba(255,255,255,0.45); white-space: nowrap">{l}</span></div>'
CL_SEP = '<span style="width: 1px; align-self: stretch; background: rgba(255,255,255,0.08)"></span>'
def cl_pill(p):
    return f'<span style="display: {H(p + "D")}; padding: 5px 10px; border-radius: 10px; border: 1px solid {H(p + "Bd")}; background: rgba(255,255,255,0.03); {MF}; font-size: 11px; font-weight: 700; letter-spacing: 1.5px; color: {H(p + "C")}; white-space: nowrap">{H(p)}</span>'
def cl_tab(k, label):
    return f'<button type="button" onClick="{H("clvT" + k)}" style="display: {H("clvTD" + k)}; flex: 1; height: 44px; border-radius: 14px; border: 1px solid {H("clvTB" + k)}; background: {H("clvTBg" + k)}; color: {H("clvTC" + k)}; {MF}; font-size: 12.5px; font-weight: 700; letter-spacing: 1.5px; white-space: nowrap; padding: 0 6px">{label}{H("clvTN" + k)}</button>'

CL_MEM = f'''<div style="display: flex; align-items: center; gap: 12px; padding: 11px 12px 11px 8px; border-radius: 18px; background: {H("m.bg")}; border: 1px solid {H("m.bd")}">
<span style="width: 24px; flex-shrink: 0; text-align: center; {MS}; font-size: 19px; color: {H("m.rc")}">{H("m.rank")}</span>
<span style="position: relative; width: 44px; height: 44px; flex-shrink: 0"><span style="position: absolute; inset: 0; border-radius: 12px; overflow: hidden; background: linear-gradient(145deg, #26262C, #141416); display: flex; align-items: center; justify-content: center"><img src="{H("m.av")}" alt="" style="width: 100%; height: 100%; object-fit: cover; opacity: {H("m.avOp")}"></span>
<img src="{H("m.lvI")}" alt="" style="display: {H("m.lvID")}; position: absolute; right: -9px; bottom: -9px; width: 28px; height: 28px; object-fit: contain"><span style="display: {H("m.lvSD")}; position: absolute; right: -5px; bottom: -5px; min-width: 20px; height: 20px; padding: 0 4px; border-radius: 7px; background: #0B0B0C; border: 1.5px solid {H("m.lc")}; color: {H("m.lc")}; {MF}; font-size: 11px; font-weight: 700; align-items: center; justify-content: center; box-sizing: border-box">{H("m.lv")}</span></span>
<span style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"><span style="{MF}; font-size: 15px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis"><span class="{H("m.nc")}">{H("m.nick")}</span></span><span style="font-size: 12px; color: {H("m.sc")}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("m.sub")}</span></span>
<span style="display: flex; flex-direction: column; align-items: flex-end; flex-shrink: 0"><span style="{MS}; font-size: 18px; line-height: 1; color: #FFFFFF">{H("m.elo")}</span><span style="{MF}; font-size: 9.5px; font-weight: 700; letter-spacing: 1.5px; color: rgba(255,255,255,0.4)">ELO</span></span>
<span style="display: {H("m.youD")}; padding: 4px 9px; border-radius: 9px; border: 1px solid rgba(255,255,255,0.18); {MF}; font-size: 10.5px; font-weight: 700; letter-spacing: 1px; color: #FFFFFF; flex-shrink: 0">ТЫ</span>
<button type="button" onClick="{H("m.act")}" aria-label="Действия с игроком" style="display: {H("m.actD")}; width: 36px; height: 36px; border-radius: 11px; border: 1px solid rgba(255,255,255,0.10); background: rgba(255,255,255,0.04); color: rgba(255,255,255,0.8); padding: 0; align-items: center; justify-content: center; flex-shrink: 0">{ico(I_DOTS, 18, "currentColor", 1)}</button></div>'''

CL_REQ = f'''<div style="display: flex; align-items: center; gap: 12px; padding: 11px 12px; border-radius: 18px; {MGL}">
<span style="width: 44px; height: 44px; flex-shrink: 0; border-radius: 12px; overflow: hidden; background: linear-gradient(145deg, #26262C, #141416)"><img src="{H("q.av")}" alt="" style="width: 100%; height: 100%; object-fit: cover; opacity: {H("q.avOp")}"></span>
<span style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"><span style="{MF}; font-size: 15px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis"><span class="{H("q.nc")}">{H("q.nick")}</span></span><span style="font-size: 12px; color: rgba(255,255,255,0.5)">{H("q.sub")}</span></span>
<button type="button" onClick="{H("q.no")}" aria-label="Отклонить" style="width: 42px; height: 42px; border-radius: 13px; border: 1px solid rgba(255,59,69,0.4); background: rgba(255,59,69,0.08); color: #FF6B72; padding: 0; display: flex; align-items: center; justify-content: center; flex-shrink: 0">{ico('<path d="M6 6l12 12M18 6L6 18"></path>', 18, "currentColor", 2.4)}</button>
<button type="button" onClick="{H("q.ok")}" aria-label="Принять" style="width: 42px; height: 42px; border-radius: 13px; border: 0; background: #2BD46A; color: #0B0B0C; padding: 0; display: flex; align-items: center; justify-content: center; flex-shrink: 0">{ico('<path d="M5 12.5l4.5 4.5L19 7.5"></path>', 19, "currentColor", 2.6)}</button></div>'''

def cl_edit_row(k, label, val_hole, input_ph, maxlen, extra=""):
    return f'''<div style="display: flex; flex-direction: column; gap: 10px; padding-top: 12px; border-top: 1px solid rgba(255,255,255,0.06)">
<div style="display: flex; align-items: center; gap: 12px"><span style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px"><span style="{MF}; font-size: 11px; font-weight: 700; letter-spacing: 2px; color: rgba(255,255,255,0.45)">{label}</span><span style="{MR}; font-size: 18px; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H(val_hole)}</span></span>
<button type="button" onClick="{H("clsE_" + k)}" style="{BTN2}; height: 44px; padding: 0 16px; flex-shrink: 0">{H("clsEL_" + k)}</button></div>
<div style="display: {H("clsED_" + k)}; gap: 8px">{cl_input("clsIn_" + k, "clsInH_" + k, input_ph, maxlen, label, "height: 46px; " + extra)}<button type="button" onClick="{H("clsS_" + k)}" style="height: 46px; padding: 0 14px; border-radius: 14px; border: 0; background: #FF5500; color: #0B0B0C; {MF}; font-size: 13px; font-weight: 700; display: flex; align-items: center; gap: 6px; flex-shrink: 0">{H("clsSL_" + k)}{coin(15)}</button></div></div>'''

# The clan's editor (owner, 30.12: no tab «Настройки», a pencil on the clan's card like on the profile): the same cards as in the profile editor.
I_PIC = '<rect x="3.5" y="5" width="17" height="14" rx="3"></rect><circle cx="9" cy="10" r="1.7"></circle><path d="M4.5 17l4.800-4.300 3.200 2.800 3-2.700 4.500 4"></path>'
I_LINES = '<path d="M5 7h14M5 12h14M5 17h8"></path>'
I_DOOR = '<path d="M14 4h4a1.500 1.500 0 0 1 1.500 1.500v13A1.500 1.500 0 0 1 18 20h-4M4 12h10.500M10.500 8l4 4-4 4"></path>'
I_BIN = '<path d="M5 7h14M9.500 7V4.500h5V7M7 7l.900 12.500h8.200L17 7M10.300 10.500v5.500M13.700 10.500v5.500"></path>'
CL_CARDS = {'АВАТАРКА': ('Аватарка', 'Любая картинка с телефона', I_CAM), 'ОПИСАНИЕ': ('Описание', 'Его видно на странице клана', I_LINES), 'НАЗВАНИЕ И ТЕГ': ('Название и тег', '', I_PEN),
            'ЦВЕТ ТЕГА': ('Цвет тега', '', I_PAL), 'МЕСТА В КЛАНЕ': ('Места в клане', '', I_USERS), 'НАБОР': ('Набор', '', I_DOOR), 'ОПАСНАЯ ЗОНА': ('Удаление клана', 'Вернуть клан нельзя, игроки останутся без него', I_BIN)}
def cl_card(title, inner, sub=""):
    t, d, ic = CL_CARDS[title]
    return pe_card(t, sub or d, inner, ic)
CL_SETTINGS = f'''{cl_card("АВАТАРКА", f"""<div style="display: flex; flex-direction: column; gap: 8px"><label style="{BTN}; display: flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer; position: relative">{ico(I_CAM, 19, "#0B0B0C", 2.2)}{H("clsAvL")}<input type="file" accept="image/*" onChange="{H("clsAvF")}" aria-label="Выбрать картинку клана" style="position: absolute; width: 1px; height: 1px; opacity: 0; pointer-events: none"></label>
<button type="button" onClick="{H("clsAvX")}" style="display: {H("clsAvXD")}; height: 36px; border: 0; background: transparent; color: rgba(255,255,255,0.5); {MF}; font-size: 12px; font-weight: 700; letter-spacing: 1px">УБРАТЬ КАРТИНКУ</button></div>""")}
{cl_card("ОПИСАНИЕ", f"""<textarea onInput="{H("clsDsIn")}" maxlength="120" placeholder="Пара слов о клане" aria-label="Описание клана" style="{AREA}">{H("clsDs")}</textarea>
<div style="display: flex; align-items: center; justify-content: space-between"><span style="{MF}; font-size: 13px; color: rgba(255,255,255,0.45)">{H("clsDsN")}/120</span><button type="button" onClick="{H("clsDsSave")}" style="{BTN}; width: auto; height: 48px; padding: 0 26px; opacity: {H("clsDsOp")}">СОХРАНИТЬ</button></div>""")}
{cl_card("НАЗВАНИЕ И ТЕГ", cl_edit_row("name", "НАЗВАНИЕ", "clsNameV", "3–20 символов", 20) + cl_edit_row("tag", "ТЕГ", "clsTagV", "2–5: английские буквы и цифры", 5, "letter-spacing: 2px"), H("clsRenS"))}
{cl_card("ЦВЕТ ТЕГА", cl_colors("clsColL"), H("clsColS"))}
{cl_card("МЕСТА В КЛАНЕ", f"""<div style="display: flex; align-items: center; justify-content: space-between"><span style="font-size: 14px; color: rgba(255,255,255,0.7)">Сейчас мест</span><span style="{MS}; font-size: 22px; color: #FFFFFF">{H("clsSlN")}</span></div>
<div style="display: {H("clsSlD")}; flex-direction: column; gap: 10px"><input type="range" min="1" max="{H("clsSlMax")}" step="1" value="{H("clsSl")}" onInput="{H("clsSlIn")}" aria-label="Сколько мест добавить" style="width: 100%; accent-color: #FF5500">
<div style="display: flex; justify-content: space-between; {MF}; font-size: 12px; font-weight: 700; color: rgba(255,255,255,0.4)"><span>+1</span><span>+{H("clsSlMax")}</span></div>
<div style="display: flex; align-items: center; gap: 12px; padding: 14px; border-radius: 18px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08)"><span style="flex-grow: 1; display: flex; flex-direction: column; gap: 2px"><span style="{MR}; font-size: 19px; color: #FFFFFF">{H("clsSlT")}</span><span style="font-size: 12.5px; color: rgba(255,255,255,0.5)">{H("clsSlS")}</span></span>
<button type="button" onClick="{H("clsSlBuy")}" style="height: 48px; padding: 0 18px; border-radius: 15px; border: 0; background: linear-gradient(180deg, #FF7A33, #FF5500); color: #0B0B0C; {MF}; font-size: 15px; font-weight: 700; display: flex; align-items: center; gap: 7px; flex-shrink: 0">{H("clsSlP")}{coin(16)}</button></div></div>
<span style="display: {H("clsSlFD")}; font-size: 13px; color: rgba(255,255,255,0.5)">Это максимум мест.</span>""", H("clsSlSub"))}
{cl_card("НАБОР", f"""<button type="button" onClick="{H("clsOpen")}" role="switch" aria-checked="{H("clsOpenA")}" style="display: flex; align-items: center; gap: 14px; width: 100%; padding: 0; border: 0; background: transparent; text-align: left; font-family: inherit">
<span style="flex-grow: 1; display: flex; flex-direction: column; gap: 3px"><span style="{MF}; font-size: 16px; font-weight: 700; color: #FFFFFF">{H("clsOpenT")}</span><span style="font-size: 12.5px; color: rgba(255,255,255,0.5)">{H("clsOpenS")}</span></span>
<span style="position: relative; width: 54px; height: 32px; border-radius: 16px; flex-shrink: 0; background: {H("clsOpenB")}; transition: background 0.25s ease"><span style="position: absolute; top: 3px; left: 3px; width: 26px; height: 26px; border-radius: 50%; background: #FFFFFF; box-shadow: 0 2px 6px rgba(0,0,0,0.4); transform: translateX({H("clsOpenX")}); transition: transform 0.25s cubic-bezier(.2,1.2,.4,1)"></span></span></button>
<button type="button" onClick="{H("clsE_elo")}" style="display: {H("clsEloBD")}; {BTN2}; height: 48px">ИЗМЕНИТЬ МИНИМАЛЬНЫЙ ELO</button>
<div style="display: {H("clsED_elo")}; gap: 8px"><input type="number" inputmode="numeric" value="{H("clsIn_elo")}" onInput="{H("clsInH_elo")}" placeholder="0 — любой ELO" aria-label="Минимальный ELO" style="{INPUT}; height: 46px"><button type="button" onClick="{H("clsS_elo")}" style="height: 46px; padding: 0 16px; border-radius: 14px; border: 0; background: #FF5500; color: #0B0B0C; {MF}; font-size: 13px; font-weight: 700; flex-shrink: 0">СОХРАНИТЬ</button></div>""", "В открытый клан вступают кнопкой, в закрытый по заявке")}
{cl_card("ОПАСНАЯ ЗОНА", f"""<button type="button" onClick="{H("clsDel")}" style="{BTN2}; height: 52px; border-color: rgba(255,59,69,0.45); color: {H("clsDelC")}">{H("clsDelL")}</button>""")}'''

CL_PAGE = ov("clnX", "clnPe", 53, hdr2("Клан", "clnSub", "clnClose") + f'''
<div style="position: relative; overflow: hidden; border-radius: 26px; padding: 18px 16px 16px; background: radial-gradient(circle at 90% 0%, rgba(255,85,0,0.26), rgba(255,85,0,0) 55%), #141416; border: 1px solid rgba(255,255,255,0.10); display: flex; flex-direction: column; gap: 16px">
<div style="display: flex; align-items: center; gap: 14px">{cl_av(84, "clv")}
<div style="display: flex; flex-direction: column; gap: 8px; min-width: 0"><span style="display: flex; align-items: baseline; gap: 7px; min-width: 0"><span class="{H("clvNc")}" style="{MR}; font-size: 21px; color: #FFFFFF; flex-shrink: 0">[{H("clvTag")}]</span><span style="{MF}; font-size: 21px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("clvName")}</span></span>
<div style="display: flex; flex-wrap: wrap; gap: 6px">{cl_pill("clvRole")}{cl_pill("clvOpen")}{cl_pill("clvMin")}</div></div></div>
<div style="display: flex; align-items: stretch; gap: 6px">{cl_stat("clvMem", "Состав")}{CL_SEP}{cl_stat("clvElo", "ELO клана")}{CL_SEP}{cl_stat("clvRank", "Топ")}{CL_SEP}{cl_stat("clvAvg", "Средний ELO")}</div>
<span style="display: {H("clvDsD")}; font-size: 13.5px; line-height: 1.5; color: rgba(255,255,255,0.75); white-space: pre-line; padding-top: 12px; border-top: 1px solid rgba(255,255,255,0.06)">{H("clvDs")}</span></div>
<button type="button" onClick="{H("clvAct")}" style="display: {H("clvActD")}; height: 54px; width: 100%; border-radius: 16px; border: {H("clvActBd")}; background: {H("clvActBg")}; color: {H("clvActC")}; {MF}; font-size: 15px; font-weight: 700; letter-spacing: 1.5px; box-shadow: {H("clvActSh")}">{H("clvActL")}</button>
<span style="display: {H("clvHintD")}; text-align: center; font-size: 12.5px; color: rgba(255,255,255,0.5); margin-top: -6px">{H("clvHint")}</span>
<div style="display: flex; gap: 6px">{cl_tab("m", "УЧАСТНИКИ")}{cl_tab("r", "ЗАЯВКИ")}</div>
<div style="display: {H("clvMD")}; flex-direction: column; gap: 8px"><sc-for list="{H("clvML")}" as="m">{CL_MEM}</sc-for></div>
<div style="display: {H("clvRD")}; flex-direction: column; gap: 8px"><sc-for list="{H("clvRL")}" as="q">{CL_REQ}</sc-for><span style="display: {H("clvREmD")}; text-align: center; padding: 18px; font-size: 13px; color: rgba(255,255,255,0.45)">Заявок пока нет. Их присылают, когда набор закрыт.</span></div>
<span style="display: {H("clvLoadD")}; text-align: center; padding: 30px; font-size: 13px; color: rgba(255,255,255,0.45)">Загружаем клан…</span>''')

# leader's actions on a member: a bottom sheet over everything
CL_ACT = f'''<div style="position: absolute; inset: 0; z-index: 69; pointer-events: {H("claPe")}">
<div onClick="{H("claX")}" style="position: absolute; inset: 0; background: rgba(0,0,0,0.5); opacity: {H("claOp")}; transition: opacity .25s ease"></div>
<div role="dialog" aria-modal="true" aria-label="Действия с участником" style="position: absolute; left: 0; right: 0; bottom: 0; padding: 18px 18px 26px; border-radius: 26px 26px 0 0; background: #121214; border-top: 1px solid rgba(255,255,255,0.10); transform: translateY({H("claY")}); transition: transform .3s cubic-bezier(.2,.9,.25,1); display: flex; flex-direction: column; gap: 10px">
<span aria-hidden="true" style="align-self: center; width: 40px; height: 4px; border-radius: 2px; background: rgba(255,255,255,0.18); margin-top: -6px"></span>
<span style="{MR}; font-size: 20px; color: #FFFFFF; text-align: center">{H("claN")}</span>
<span style="font-size: 12.5px; color: rgba(255,255,255,0.5); text-align: center; margin-top: -4px">{H("claS")}</span>
<button type="button" onClick="{H("claLead")}" style="{BTN2}; height: 52px; color: {H("claLeadC")}">{H("claLeadL")}</button>
<button type="button" onClick="{H("claKick")}" style="{BTN2}; height: 52px; border-color: rgba(255,59,69,0.45); color: {H("claKickC")}">{H("claKickL")}</button>
<button type="button" onClick="{H("claX")}" style="height: 44px; border: 0; background: transparent; color: rgba(255,255,255,0.55); {MF}; font-size: 13px; font-weight: 700; letter-spacing: 1px">ОТМЕНА</button></div></div>'''

CL_EDIT = ov("cleX", "clePe", 54, hdr2("Мой клан", "cleSub", "cleClose") + CL_SETTINGS)

OVERLAYS = OVERLAYS + "\n" + CL_FIND + "\n" + CL_PAGE + "\n" + CL_EDIT + "\n" + CL_CREATE + "\n" + CL_ACT

STATE_ADD = STATE_ADD + " myClan: null, myClR: '', myClReq: 0, clAsked: [], clCfg: " + _cj.dumps(CL_CFG) + ", clTop: [], rtab: 0, cln: false, cle: false, clV: null, clvTab: 'm', clId: 0, clc: false, clcName: '', clcTag: '', clcCol: '', clf: false, clfQ: '', clfL: [], clsDsE: null, clsEd: '', clsIn: {}, clsSl: 1, clA: '', clConf: '',"
_ca = "pb: false, pe: false, thm: false }; }"
assert JS_ADD.count(_ca) == 1
JS_ADD = JS_ADD.replace(_ca, "pb: false, pe: false, thm: false, cln: false, cle: false, clc: false, clf: false, clA: '' }; }", 1)
_d = "srv_(path, body) {\n"
assert JS_ADD.count(_d) == 1
JS_ADD = JS_ADD.replace(_d, _d + "  if (/^clan\\//.test(path)) return this.clanDemo_(path, body || {});\n", 1)

JS_ADD = JS_ADD + "\nCLNC = " + _cj.dumps([[g["id"], g["name"]] for g in CL_NC], ensure_ascii=False) + ";\n" + r"""
/* ---------- clans ---------- */
CLE = { no_coins: 'Не хватает монет', bad_tag: 'Тег: 2–5 английских букв или цифр', bad_clan_name: 'Название: 3–20 символов, буквы и цифры', clan_name_taken: 'Такое название уже занято', tag_taken: 'Такой тег уже занят', in_clan: 'Ты уже в клане', low_elo: 'Не хватает ELO для вступления', clan_full: 'В клане нет свободных мест', too_many_reqs: 'Слишком много заявок — дождись ответа', leader_leave: 'Сначала передай лидерство или удали клан', not_leader: 'Это может только лидер', no_clan: 'Клан не найден', bad_descr: 'Описание до 120 символов', bad_avatar: 'Картинка не подошла', bad_slots: 'Больше мест взять нельзя', in_other_clan: 'Игрок уже вступил в другой клан', same: 'Ничего не изменилось', bad_elo: 'ELO от 0 до 5000', not_member: 'Игрок уже не в клане', no_req: 'Заявка уже не актуальна', banned: 'Доступ закрыт' };
clErr_(r) { this.showToast(this.CLE[r && r.error] || 'Не получилось, попробуй ещё раз'); }
clCoins_(r) { if (r && r.state) this.econApply_(r.state, 0); else if (r && r.demoBal != null) this.setState({ bal: r.demoBal }); }
clTSc_(t) { const n = String(t || '').length; return n >= 5 ? '0.72' : n === 4 ? '0.86' : '1'; }
clNc_(c) { return c ? 'nc nc-' + c : ''; }
clAvV_(c, p, v) { const has = c && c.av > 0, pic = has ? (c.img || '/api/av/c' + c.id + '?v=' + c.av) : '';
  v[p + 'Img'] = pic; v[p + 'ImgD'] = has ? 'block' : 'none'; v[p + 'T'] = c ? c.tag : ''; v[p + 'TSc'] = this.clTSc_(c ? c.tag : ''); v[p + 'TD'] = c && !has ? 'block' : 'none'; v[p + 'ID'] = c ? 'none' : 'block'; v[p + 'TNc'] = c ? this.clNc_(c.color) : '';
  v[p + 'Bg'] = c ? 'linear-gradient(145deg, #2A2A30, #121214)' : 'radial-gradient(circle at 30% 25%, rgba(255,122,51,0.28), rgba(255,85,0,0.08))'; v[p + 'Bd'] = c ? 'rgba(255,255,255,0.14)' : 'rgba(255,122,51,0.30)'; }
clItem_(c, mine) { const f = this.fmt.bind(this), has = c.av > 0, R = ['#FFC53D', '#D8DEE9', '#E0915A'];
  return { id: c.id, tag: c.tag, name: c.name, tagNc: this.clNc_(c.color), rank: '#' + c.rank, rc: c.rank <= 3 ? R[c.rank - 1] : 'rgba(255,255,255,0.45)', elo: f(c.elo),
    sub: c.members + '/' + c.slots + ' · ' + (c.open ? (c.minElo ? 'набор от ' + f(c.minElo) + ' ELO' : 'набор открыт') : 'набор по заявкам'),
    img: has ? (c.img || '/api/av/c' + c.id + '?v=' + c.av) : '', imgD: has ? 'block' : 'none', avT: c.tag, avSc: this.clTSc_(c.tag), avTD: has ? 'none' : 'block', avBg: 'linear-gradient(145deg, #2A2A30, #121214)', avBd: 'rgba(255,255,255,0.14)',
    bg: mine ? 'linear-gradient(120deg, rgba(255,85,0,0.16), rgba(255,255,255,0.02) 60%)' : 'linear-gradient(180deg, rgba(255,255,255,0.055), rgba(255,255,255,0.02))', bd: mine ? 'rgba(255,122,51,0.45)' : 'rgba(255,255,255,0.08)', go: () => this.clOpen_(c.id) }; }
clLoadList_(q) { const n = (this.clLN_ = (this.clLN_ || 0) + 1);
  this.srv_('clan/list', { q: q || '' }).then(r => { if (n !== this.clLN_ || !r || !r.ok) return; const up = { clfL: r.list }; if (!q) up.clTop = r.list; if (r.cfg) up.clCfg = r.cfg; if (r.mine) Object.assign(up, this.clMine_(r.mine)); this.setState(up); }); }
clMine_(m) { return { myClan: m.clan || null, myClR: m.role || '', myClReq: m.reqs || 0, clAsked: m.asked || [] }; }
clOpen_(id) { this.click(); this.swipe(); this.setState({ cln: true, clId: id, clV: this.state.clV && this.state.clV.clan.id === id ? this.state.clV : null, clvTab: 'm', clsEd: '', clConf: '', clsDsE: null }); this.clLoad_(id); }
clLoad_(id) { this.srv_('clan/get', { id }).then(r => { if (!r || !r.ok) { this.clErr_(r); if (r && r.error === 'no_clan') this.setState({ cln: false }); return; } if (this.state.clId !== id) return;
  const up = { clV: r }; if (r.cfg) up.clCfg = r.cfg; if (r.state) this.econApply_(r.state, 0);
  const me = r.me || {}; if (me.role) up.myClan = Object.assign({}, r.clan); if (me.role) { up.myClR = me.role; up.myClReq = (r.reqs || []).length; } else if (this.state.myClan && this.state.myClan.id === id) { up.myClan = null; up.myClR = ''; }
  this.setState(up); }); }
clRowGo = () => { const s = this.state; if (s.myClan) this.clOpen_(s.myClan.id); else this.clfOpen(); };
clfOpen = () => { if (this.state.phase !== 5) return; this.click(); this.swipe(); this.setState({ clf: true, clfQ: '' }); this.clLoadList_(''); };
clfClose = () => { this.swipe(); this.setState({ clf: false }); };
clfIn = (e) => { const q = String(e.target.value || '').slice(0, 20); this.setState({ clfQ: q }); clearTimeout(this.clfT_); this.clfT_ = setTimeout(() => this.clLoadList_(q.trim()), 250); };
clfNew = () => this.clcOpen();
clcOpen = () => { const s = this.state; if (s.myClan) { this.click(); this.showToast(this.CLE.in_clan); return; } this.click(); this.swipe(); this.setState({ clc: true, clcName: '', clcTag: '', clcCol: '' }); };
clcClose = () => { this.swipe(); this.setState({ clc: false }); };
clcNameIn = (e) => this.setState({ clcName: String(e.target.value || '').slice(0, 20) });
clcTagIn = (e) => this.setState({ clcTag: String(e.target.value || '').replace(/[^A-Za-z0-9]/g, '').slice(0, 5) });
clcCheck_() { const s = this.state, n = s.clcName.replace(/\s+/g, ' ').trim(), t = s.clcTag.trim();
  const nOk = n.length >= 3 && n.length <= 20 && /^[\p{L}\p{N} _.\-]+$/u.test(n), tOk = /^[A-Za-z0-9]{2,5}$/.test(t); return { n, t, nOk, tOk }; }
clcPrice_() { const C = this.state.clCfg; return C.create + (this.state.clcCol ? C.color : 0); }
clcGo = () => { const s = this.state, k = this.clcCheck_(); if (!k.nOk) { this.click(); this.showToast(this.CLE.bad_clan_name); return; } if (!k.tOk) { this.click(); this.showToast(this.CLE.bad_tag); return; }
  if (s.bal < this.clcPrice_()) { this.click(); this.showToast('Не хватает монет — пополни в магазине'); return; } if (this.clBusy_) return; this.clBusy_ = true; this.click();
  this.srv_('clan/create', { name: k.n, tag: k.t, color: s.clcCol }).then(r => { this.clBusy_ = false; if (!r || !r.ok) { this.clErr_(r); return; } this.clCoins_(r); this.beep(660, 990, 0.15, 0.05, 'triangle');
    this.setState({ clc: false, clf: false }); this.showToast('Клан [' + k.t + '] создан'); this.later_(() => this.clOpen_(r.id), 300); this.clLoadList_(''); }); };
clnClose = () => { this.swipe(); this.setState({ cln: false, clA: '' }); };
clTab_(t) { this.click(); this.setState({ clvTab: t, clConf: '' }); }
clvTm = () => this.clTab_('m'); clvTr = () => this.clTab_('r');
/* the editor: the pencil on the clan's card */
cleOpen = () => { this.click(); this.swipe(); this.setState({ cle: true, clsEd: '', clConf: '', clsDsE: null, clsSl: 1 }); };
cleClose = () => { this.click(); this.swipe(); this.setState({ cle: false, clConf: '' }); };
clvAct = () => { const s = this.state, V = s.clV; if (!V || this.clBusy_) return; const c = V.clan, me = V.me || {};
  if (me.role === 'member') { if (s.clConf !== 'leave') { this.click(); this.setState({ clConf: 'leave' }); this.later_(() => { if (this.state.clConf === 'leave') this.setState({ clConf: '' }); }, 4000); return; }
    this.clBusy_ = true; this.srv_('clan/leave', {}).then(r => { this.clBusy_ = false; if (!r || !r.ok) { this.clErr_(r); return; } this.setState({ clConf: '', myClan: null, myClR: '' }); this.showToast('Ты вышел из клана'); this.clLoad_(c.id); this.clLoadList_(''); }); return; }
  if (me.role) return;
  if (me.asked) { this.clBusy_ = true; this.srv_('clan/unask', { id: c.id }).then(r => { this.clBusy_ = false; this.showToast('Заявка отменена'); this.setState({ clAsked: s.clAsked.filter(x => x !== c.id) }); this.clLoad_(c.id); }); return; }
  if (s.myClan) { this.click(); this.showToast(this.CLE.in_clan); return; }
  this.clBusy_ = true; this.click(); this.srv_('clan/join', { id: c.id }).then(r => { this.clBusy_ = false; if (!r || !r.ok) { this.clErr_(r); return; }
    this.beep(660, 990, 0.12, 0.05, 'triangle'); this.showToast(r.joined ? 'Ты вступил в [' + c.tag + ']' : 'Заявка отправлена лидеру'); if (!r.joined) this.setState({ clAsked: s.clAsked.concat([c.id]) }); this.clLoad_(c.id); this.clLoadList_(''); }); };
clMemAct_(m) { this.click(); this.setState({ clA: m.key, clConf: '' }); }
claX = () => this.setState({ clA: '', clConf: '' });
clMember_(act, key, ok) { this.clBusy_ = true; this.srv_('clan/member', { act, key }).then(r => { this.clBusy_ = false; if (!r || !r.ok) { this.clErr_(r); return; } this.showToast(ok); this.setState({ clA: '', clConf: '' }); this.clLoad_(this.state.clId); this.clLoadList_(''); }); }
claLead = () => { const s = this.state; if (this.clBusy_) return; if (s.clConf !== 'lead') { this.click(); this.setState({ clConf: 'lead' }); return; } this.clMember_('lead', s.clA, 'Лидерство передано'); };
claKick = () => { const s = this.state; if (this.clBusy_) return; if (s.clConf !== 'kick') { this.click(); this.setState({ clConf: 'kick' }); return; } this.clMember_('kick', s.clA, 'Игрок исключён'); };
clReq_(act, key) { if (this.clBusy_) return; this.click(); this.clMember_(act, key, act === 'accept' ? 'Игрок принят в клан' : 'Заявка отклонена'); }
/* settings */
clSet_(f, v, ok, after) { if (this.clBusy_) return; this.clBusy_ = true; this.click(); this.srv_('clan/set', { f, v }).then(r => { this.clBusy_ = false; if (!r || !r.ok) { this.clErr_(r); return; } this.clCoins_(r); if (ok) this.showToast(ok); if (after) after(); this.clLoad_(this.state.clId); this.clLoadList_(''); }); }
clsAvF = (e) => { const f = e.target.files && e.target.files[0]; if (!f) return; if (f.size > 15e6) { this.showToast('Файл слишком большой'); return; } const url = URL.createObjectURL(f); try { e.target.value = ''; } catch (x) {}
  const img = new Image(); img.onload = () => { const S = 256, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'), m = Math.min(img.width, img.height); g.drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, S, S);
    let q = 0.86, d = c.toDataURL('image/jpeg', q); while (d.length > 200000 && q > 0.4) { q -= 0.12; d = c.toDataURL('image/jpeg', q); } URL.revokeObjectURL(url); this.clDemoImg_ = d; this.clSet_('avatar', d, 'Картинка клана обновлена'); }; img.onerror = () => this.showToast('Картинка не подошла'); img.src = url; };
clsAvX = () => this.clSet_('avatar', '', 'Картинка убрана');
clsDsIn = (e) => this.setState({ clsDsE: String(e.target.value || '').slice(0, 120) });
clsDsSave = () => { const s = this.state; if (s.clsDsE == null) return; this.clSet_('descr', s.clsDsE, 'Описание сохранено', () => this.setState({ clsDsE: null })); };
clEdit_(k) { const s = this.state, c = s.clV && s.clV.clan; this.click(); if (s.clsEd === k) { this.setState({ clsEd: '' }); return; } const In = Object.assign({}, s.clsIn); In[k] = k === 'name' ? c.name : k === 'tag' ? c.tag : String(c.minElo || ''); this.setState({ clsEd: k, clsIn: In }); }
clsE_name = () => this.clEdit_('name'); clsE_tag = () => this.clEdit_('tag'); clsE_elo = () => this.clEdit_('elo');
clIn_(k, e) { const In = Object.assign({}, this.state.clsIn); let v = String(e.target.value || ''); if (k === 'tag') v = v.replace(/[^A-Za-z0-9]/g, '').slice(0, 5); if (k === 'elo') v = v.replace(/\D/g, '').slice(0, 4); In[k] = v.slice(0, 20); this.setState({ clsIn: In }); }
clsInH_name = (e) => this.clIn_('name', e); clsInH_tag = (e) => this.clIn_('tag', e); clsInH_elo = (e) => this.clIn_('elo', e);
clsS_name = () => this.clSet_('name', (this.state.clsIn.name || '').trim(), 'Название изменено', () => this.setState({ clsEd: '' }));
clsS_tag = () => this.clSet_('tag', (this.state.clsIn.tag || '').trim(), 'Тег изменён', () => this.setState({ clsEd: '' }));
clsS_elo = () => this.clSet_('minElo', Number(this.state.clsIn.elo || 0), 'Минимальный ELO сохранён', () => this.setState({ clsEd: '' }));
clsOpen = () => { const c = this.state.clV && this.state.clV.clan; if (!c) return; this.clSet_('open', !c.open, c.open ? 'Набор закрыт: вступление по заявкам' : 'Набор открыт'); };
clsSlIn = (e) => this.setState({ clsSl: Math.max(1, Math.floor(Number(e.target.value) || 1)) });
clsSlBuy = () => { const s = this.state, n = s.clsSl, P = n * s.clCfg.slot; if (s.bal < P) { this.click(); this.showToast('Не хватает монет — пополни в магазине'); return; } this.clSet_('slots', n, '+' + n + ' ' + this.plural_(n, 'место', 'места', 'мест') + ' в клане', () => this.setState({ clsSl: 1 })); };
clColPick_(id, inCreate) { const s = this.state; this.click(); if (inCreate) { this.setState({ clcCol: id }); return; } const c = s.clV && s.clV.clan; if (!c || c.color === id) return;
  const owned = !id || (c.colors || []).indexOf(id) >= 0; if (!owned && s.bal < s.clCfg.color) { this.showToast('Не хватает монет — пополни в магазине'); return; } this.clSet_('color', id, owned ? 'Цвет тега изменён' : 'Цвет тега куплен'); }
clsDel = () => { const s = this.state; if (this.clBusy_) return; if (s.clConf !== 'del') { this.click(); this.setState({ clConf: 'del' }); this.later_(() => { if (this.state.clConf === 'del') this.setState({ clConf: '' }); }, 4000); return; }
  this.clBusy_ = true; this.srv_('clan/delete', {}).then(r => { this.clBusy_ = false; if (!r || !r.ok) { this.clErr_(r); return; } this.setState({ cln: false, cle: false, clConf: '', myClan: null, myClR: '', clV: null }); this.showToast('Клан удалён'); this.clLoadList_(''); }); };
/* nick → [tag, gradient id, colour] for the tag before every nick (shop_srv renderVals) */
tagMap_(s) { const RU = this.RU || {}, n = Object.keys(RU).length; if (this.tmV_ && this.tmK_[0] === n && this.tmK_[1] === s.clV && this.tmK_[2] === this.RU) return this.tmV_;
  const M = {}, TC = this.TAGC || {}; (this.PLP || []).concat(this.PLF || []).forEach(p => { if (p && p[1]) M[p[0]] = [p[1], '', TC[p[1]] || '#FFFFFF']; });
  const add = (u) => { if (u && u.nick && u.ct) M[u.nick] = [u.ct, u.cc || '', '']; };
  Object.keys(RU).forEach(k => add(RU[k])); if (s.clV) (s.clV.members || []).forEach(add);
  this.tmK_ = [n, s.clV, this.RU]; this.tmV_ = M; return M; }
/* rating tabs */
rt0 = () => { if (this.state.rtab === 0) return; this.click(); this.setState({ rtab: 0 }); };
rt1 = () => { this.click(); this.showToast('Рейтинг Qual откроется вместе с лигой Qual'); };
rt2 = () => { if (this.state.rtab === 2) return; this.click(); this.setState({ rtab: 2 }); this.clLoadList_(''); };
rtMy = () => { const s = this.state; if (s.myClan) this.clOpen_(s.myClan.id); else this.clcOpen(); };
rtAll = () => this.clfOpen();
/* demo answers for the design canvas (no server there) */
clanDemo_(path, b) {
  const s = this.state, done = (x) => new Promise(res => setTimeout(() => res(x), 220));
  if (!this.CLD) { const mk = (id, name, tag, color, elo, members, slots, open, minElo, descr) => ({ id, name, tag, color, av: 0, members, slots, elo, open, minElo, leader: 0, descr, colors: color ? [color] : [], mem: [] });
    this.CLD = [mk(1, 'Clutch Team', 'CLT', 'fire', 15840, 10, 12, false, 1500, 'Играем каждый вечер. Набор после двух игр с нами.'), mk(2, 'Nova', 'NOVA', 'royal', 13120, 9, 10, true, 1200, ''), mk(3, 'Rage Mode', 'RAGE', '', 11360, 8, 15, true, 0, 'Без токсика.'), mk(4, 'Ice Cold', 'ICE', 'ice', 8940, 7, 10, false, 0, ''), mk(5, 'WalkerX Pro', 'WX', 'gold', 6210, 5, 10, true, 0, 'Скауты и AWP.')];
    const names = ['ZeVS', 'Shadow', 'quantix', 'lucid', 'Amae', 'Volt', 'Myth', 'Toxa', 'Hex', 'Raze', 'Kira', 'Nox'];
    this.CLD.forEach((c, ci) => { for (let j = 0; j < c.members; j++) c.mem.push({ key: 'd' + ci + '_' + j, nick: names[(ci * 3 + j) % names.length] + (j > 9 ? j : ''), elo: Math.round(c.elo / c.members + (5 - j) * 37), played: 40 + j, av: false, nc: '', role: j === 0 ? 'leader' : 'member', online: j % 3 === 0, seen: Date.now() - j * 3600e3 }); });
    this.CLR = {}; }
  const D = this.CLD, me = { key: 'u1', nick: s.nick || 'Ты', elo: (s.meR && s.meR.elo) || 1000, played: (s.meR && s.meR.played) || 0, av: false, nc: s.myNc || '', online: true, seen: Date.now() };
  const sum = (c) => c.mem.reduce((a, m) => a + m.elo, 0), mine = () => D.find(c => c.mem.some(m => m.key === 'u1'));
  const brief = (c) => { const L = D.slice().sort((a, b2) => sum(b2) - sum(a)); return { id: c.id, name: c.name, tag: c.tag, color: c.color, av: c.av, img: c.img, members: c.mem.length, slots: c.slots, elo: sum(c), open: c.open, minElo: c.minElo, rank: L.indexOf(c) + 1, leader: 0 }; };
  const myInfo = () => { const c = mine(); const r = c ? c.mem.find(m => m.key === 'u1').role : ''; return { clan: c ? brief(c) : null, role: r, reqs: c && r === 'leader' ? (this.CLR[c.id] || []).length : 0, asked: D.filter(x => (this.CLR[x.id] || []).some(m => m.key === 'u1')).map(x => x.id) }; };
  const pay = (p) => { if (s.bal < p) return false; this.setState({ bal: s.bal - p }); return true; };
  const byId = (id) => D.find(c => c.id === Number(id));
  if (path === 'clan/list') { const q = String(b.q || '').toLowerCase(); const L = D.map(brief).sort((a, b2) => b2.elo - a.elo).filter(c => !q || c.name.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q)); return done({ ok: true, list: L, mine: myInfo() }); }
  if (path === 'clan/get') { const c = byId(b.id); if (!c) return done({ ok: false, error: 'no_clan' }); const my = c.mem.find(m => m.key === 'u1');
    const pub = (m) => Object.assign({ gid: '—', fEq: -1, bEq: -1, wins: 0, sp: 0, kd: '—', ct: c.tag, cc: c.color }, m);
    return done({ ok: true, clan: Object.assign(brief(c), { descr: c.descr, colors: my && my.role === 'leader' ? c.colors : [] }), members: c.mem.map(pub).sort((a, b2) => b2.elo - a.elo), reqs: my && my.role === 'leader' ? (this.CLR[c.id] || []) : [], me: { key: 'u1', role: my ? my.role : '', asked: (this.CLR[c.id] || []).some(m => m.key === 'u1') } }); }
  if (path === 'clan/create') { if (mine()) return done({ ok: false, error: 'in_clan' }); const P = 2500 + (b.color ? 1500 : 0); if (D.some(c => c.tag.toLowerCase() === String(b.tag).toLowerCase())) return done({ ok: false, error: 'tag_taken' }); if (!pay(P)) return done({ ok: false, error: 'no_coins' });
    const id = Math.max.apply(null, D.map(c => c.id)) + 1; D.push({ id, name: b.name, tag: b.tag, color: b.color || '', av: 0, slots: 10, open: true, minElo: 0, leader: 0, descr: '', colors: b.color ? [b.color] : [], mem: [Object.assign({ role: 'leader' }, me)] });
    // a demo request, so the leader has something to answer
    this.CLR[id] = [{ key: 'd9_0', nick: 'Kira', elo: 1240, played: 22, av: false, nc: '', online: true, seen: Date.now(), gid: '—' }]; return done({ ok: true, id, demoBal: s.bal - P }); }
  if (path === 'clan/join') { const c = byId(b.id); if (!c) return done({ ok: false, error: 'no_clan' }); if (mine()) return done({ ok: false, error: 'in_clan' }); if (me.elo < c.minElo) return done({ ok: false, error: 'low_elo' }); if (c.mem.length >= c.slots) return done({ ok: false, error: 'clan_full' });
    if (c.open) { c.mem.push(Object.assign({ role: 'member' }, me)); return done({ ok: true, joined: true }); } (this.CLR[c.id] = this.CLR[c.id] || []).push(Object.assign({}, me)); return done({ ok: true, joined: false }); }
  if (path === 'clan/unask') { const c = byId(b.id); if (c) this.CLR[c.id] = (this.CLR[c.id] || []).filter(m => m.key !== 'u1'); return done({ ok: true }); }
  const c = mine(), role = c ? c.mem.find(m => m.key === 'u1').role : '';
  if (path === 'clan/leave') { if (!c) return done({ ok: false, error: 'no_clan' }); if (role === 'leader' && c.mem.length > 1) return done({ ok: false, error: 'leader_leave' }); c.mem = c.mem.filter(m => m.key !== 'u1'); if (!c.mem.length) this.CLD = D.filter(x => x !== c); return done({ ok: true }); }
  if (!c || role !== 'leader') return done({ ok: false, error: 'not_leader' });
  if (path === 'clan/member') { const R = this.CLR[c.id] || []; const q = R.find(m => m.key === b.key), m = c.mem.find(x => x.key === b.key);
    if (b.act === 'accept' && q) { if (c.mem.length >= c.slots) return done({ ok: false, error: 'clan_full' }); this.CLR[c.id] = R.filter(x => x !== q); c.mem.push(Object.assign({ role: 'member' }, q)); return done({ ok: true }); }
    if (b.act === 'decline' && q) { this.CLR[c.id] = R.filter(x => x !== q); return done({ ok: true }); }
    if (b.act === 'kick' && m) { c.mem = c.mem.filter(x => x !== m); return done({ ok: true }); }
    if (b.act === 'lead' && m) { c.mem.forEach(x => { x.role = x === m ? 'leader' : 'member'; }); return done({ ok: true }); }
    return done({ ok: false, error: 'no_req' }); }
  if (path === 'clan/set') { const f = b.f, v = b.v;
    if (f === 'descr') c.descr = String(v || '').slice(0, 120); else if (f === 'open') c.open = !!v; else if (f === 'minElo') c.minElo = Number(v) || 0;
    else if (f === 'avatar') { c.av = v ? (c.av || 0) + 1 : 0; c.img = v || ''; }
    else if (f === 'name' || f === 'tag') { if (!pay(1000)) return done({ ok: false, error: 'no_coins' }); c[f] = String(v); return done({ ok: true, demoBal: s.bal - 1000 }); }
    else if (f === 'color') { if (v && c.colors.indexOf(v) < 0) { if (!pay(1500)) return done({ ok: false, error: 'no_coins' }); c.colors.push(v); c.color = v; return done({ ok: true, demoBal: s.bal - 1500 }); } c.color = v || ''; }
    else if (f === 'slots') { const n = Number(v) || 1; if (c.slots + n > 50) return done({ ok: false, error: 'bad_slots' }); if (!pay(250 * n)) return done({ ok: false, error: 'no_coins' }); c.slots += n; return done({ ok: true, demoBal: s.bal - 250 * n }); }
    return done({ ok: true }); }
  if (path === 'clan/delete') { this.CLD = D.filter(x => x !== c); return done({ ok: true }); }
  return done({ ok: false, error: 'bad' });
}
"""

RENDER_FN = RENDER_FN + r"""
clanVals(s) {
  const v = {}, f = this.fmt.bind(this), C = s.clCfg, MC = s.myClan;
  v.clBal = f(s.bal);
  /* profile row and my tag before the nick */
  this.clAvV_(MC, 'clr', v); v.clRowGo = this.clRowGo;
  v.clrTag = MC ? '[' + MC.tag + ']' : ''; v.clrTagD = MC ? 'inline' : 'none'; v.clrTagNc = MC ? this.clNc_(MC.color) : '';
  v.clrName = MC ? MC.name : 'Клан'; v.clrSub = MC ? (s.myClR === 'leader' ? 'Лидер' : 'Участник') + ' · ' + MC.members + '/' + MC.slots + ' · ' + f(MC.elo) + ' ELO · #' + MC.rank : 'Создай свой или вступи в существующий';
  v.clrBdg = String(s.myClReq || 0); v.clrBdgD = MC && s.myClR === 'leader' && s.myClReq > 0 ? 'inline-flex' : 'none';
  v.myTag = MC ? '[' + MC.tag + ']' : ''; v.myTagD = MC ? 'inline' : 'none'; v.myTagNc = MC ? this.clNc_(MC.color) : '';
  /* rating tabs */
  const on = 'linear-gradient(180deg, #24242A, #15151A)', off = 'rgba(255,255,255,0.03)';
  [0, 1, 2].forEach(i => { const a = s.rtab === i; v['rt' + i] = this['rt' + i]; v['rtBg' + i] = a ? on : off; v['rtBd' + i] = a ? (i === 2 ? '#FF7A33' : '#AEB7C8') : 'rgba(255,255,255,0.07)';
    v['rtSh' + i] = a ? '0 0 16px ' + (i === 2 ? 'rgba(255,122,51,0.25)' : '#AEB7C833') + ', inset 0 1px 0 rgba(255,255,255,0.08)' : 'none'; v['rtC' + i] = a ? '#FFFFFF' : 'rgba(255,255,255,0.5)'; v['rtO' + i] = a ? 1 : 0.6; });
  v.rtPD = s.rtab === 2 ? 'none' : 'flex'; v.rtCD = s.rtab === 2 ? 'flex' : 'none'; v.rtMy = this.rtMy; v.rtAll = this.rtAll;
  this.clAvV_(MC, 'rtm', v); this.clAvV_(null, 'rtn', v); v.rtmTag = MC ? '[' + MC.tag + ']' : ''; v.rtmNc = MC ? this.clNc_(MC.color) : ''; v.rtmName = MC ? MC.name : '';
  const TOP = s.clTop || [], myI = MC ? TOP.findIndex(c => c.id === MC.id) : -1;
  v.rtpD = MC ? 'flex' : 'none'; v.rtcD = MC ? 'none' : 'flex'; v.rtnSub = 'Создание — ' + f(C.create) + ' монет · тег 2–5 символов';
  v.rtpPos = MC ? '#' + MC.rank : '—'; v.rtpElo = MC ? f(MC.elo) : '—'; v.rtpBg = MC ? MC.tag : '';
  const above = myI > 0 ? TOP[myI - 1] : (MC && MC.rank > 1 ? { elo: MC.elo } : null);
  v.rtpBar = MC ? (MC.rank === 1 ? '100%' : Math.max(4, Math.min(100, Math.round(MC.elo / Math.max(1, above ? above.elo : MC.elo) * 100))) + '%') : '0%';
  v.rtpR = MC ? (MC.rank === 1 ? 'Лидер топа' : above && myI > 0 ? 'до #' + (MC.rank - 1) + ' — ' + f(Math.max(1, above.elo - MC.elo + 1)) + ' ELO' : MC.members + '/' + MC.slots) : '';
  v.cpD = TOP.length ? 'flex' : 'none';
  [0, 1, 2].forEach(i => { const c = TOP[i], p = 'cp' + i; this.clAvV_(c || null, p + 'a', v);
    v[p + 'Tag'] = c ? '[' + c.tag + ']' : '—'; v[p + 'Nc'] = c ? this.clNc_(c.color) : ''; v[p + 'Name'] = c ? c.name : 'Свободно'; v[p + 'Elo'] = c ? f(c.elo) : '0';
    v[p + 'Sub'] = c ? c.members + ' ' + this.plural_(c.members, 'игрок', 'игрока', 'игроков') : 'место ждёт клан'; v[p + 'Go'] = c ? () => this.clOpen_(c.id) : () => this.rtMy(); });
  v.clTopL = TOP.slice(3, 50).map((c, j) => { const it = this.clItem_(c, MC && MC.id === c.id); it.n = String(j + 4);
    it.rbg = MC && MC.id === c.id ? 'linear-gradient(120deg, rgba(255,85,0,0.16), #0F0F11 60%)' : '#0F0F11'; it.rbd = MC && MC.id === c.id ? 'rgba(255,122,51,0.45)' : 'rgba(255,255,255,0.07)';
    it.sub = c.members + '/' + c.slots + ' · ' + (c.open ? 'набор открыт' : 'по заявкам'); return it; });
  v.clTopEmD = TOP.length ? 'none' : 'block';
  /* list of clans */
  v.clfX = s.clf ? '0%' : '105%'; v.clfPe = s.clf ? 'auto' : 'none'; v.clfClose = this.clfClose; v.clfIn = this.clfIn; v.clfQ = s.clfQ; v.clfSub = 'Топ по сумме ELO участников';
  v.clfL = (s.clfL || []).map(c => this.clItem_(c, MC && MC.id === c.id)); v.clfNew = this.clfNew; v.clfNewD = MC ? 'none' : 'flex'; v.clfNewS = 'За ' + f(C.create) + ' монет · тег 2–5 символов';
  v.clfEmD = (s.clfL || []).length ? 'none' : 'block'; v.clfEm = s.clfQ.trim() ? 'Ничего не нашли' : 'Кланов пока нет — создай первый';
  /* create */
  v.clcX = s.clc ? '0%' : '105%'; v.clcPe = s.clc ? 'auto' : 'none'; v.clcClose = this.clcClose; v.clcSub = 'Создание — ' + f(C.create) + ' монет';
  const k = this.clcCheck_(), P = this.clcPrice_(); v.clcName = s.clcName; v.clcTag = s.clcTag; v.clcNameIn = this.clcNameIn; v.clcTagIn = this.clcTagIn;
  v.clcvTag = k.t || 'TAG'; v.clcvName = k.n || 'Название клана'; v.clcvNc = this.clNc_(s.clcCol);
  this.clAvV_({ id: 0, tag: k.t || 'TAG', color: s.clcCol, av: 0 }, 'clcv', v);
  v.clcNameH = !s.clcName ? 'От 3 до 20 символов: буквы, цифры, пробел' : (k.nOk ? 'Подходит' : 'От 3 до 20 символов: буквы, цифры, пробел, _ . -'); v.clcNameC = s.clcName && !k.nOk ? '#FF6B72' : (k.nOk ? '#2BD46A' : 'rgba(255,255,255,0.45)');
  v.clcTagH = !s.clcTag ? 'От 2 до 5: только английские буквы и цифры' : (k.tOk ? 'Будет так: [' + k.t + ']' : 'Нужно ещё ' + (2 - k.t.length) + ' символ'); v.clcTagC = s.clcTag && !k.tOk ? '#FF6B72' : (k.tOk ? '#2BD46A' : 'rgba(255,255,255,0.45)');
  const cols = (sel, owned, price, onPick, tag) => [{ id: '', n: 'Белый' }].concat(this.CLNC.map(x => ({ id: x[0], n: x[1] }))).map(o => { const own = !o.id || owned.indexOf(o.id) >= 0, cur = sel === o.id;
    return { tag: tag, n: o.n, nc: this.clNc_(o.id), bd: cur ? '#FFFFFF' : 'rgba(255,255,255,0.08)', lbl: cur ? '✓ ВЫБРАН' : (own ? (o.id ? 'ТВОЙ' : 'БЕСПЛАТНО') : '+' + f(price)), lc: cur ? '#2BD46A' : (own ? 'rgba(255,255,255,0.45)' : '#FFC53D'), go: () => onPick(o.id) }; });
  v.clcColL = cols(s.clcCol, [], C.color, (id) => this.clColPick_(id, true), '[' + (k.t || 'TAG') + ']');
  v.clcP1 = f(C.create); v.clcP2 = '+' + f(C.color); v.clcP2D = s.clcCol ? 'flex' : 'none'; v.clcGo = this.clcGo; v.clcGoL = 'СОЗДАТЬ ЗА ' + f(P); v.clcGoOp = k.nOk && k.tOk ? 1 : 0.45;
  /* clan page */
  const V = s.clV, c = V && V.clan, me = (V && V.me) || {}, lead = me.role === 'leader';
  v.clnX = s.cln ? '0%' : '105%'; v.clnPe = s.cln ? 'auto' : 'none'; v.clnClose = this.clnClose; v.clnSub = c ? '[' + c.tag + '] ' + c.name : 'Клан';
  v.clvLoadD = c ? 'none' : 'block';
  this.clAvV_(c || { id: 0, tag: '…', color: '', av: 0 }, 'clv', v); v.clvTag = c ? c.tag : '…'; v.clvName = c ? c.name : ''; v.clvNc = c ? this.clNc_(c.color) : '';
  const pill = (p, txt, col, bd) => { v[p] = txt; v[p + 'D'] = txt ? 'inline-block' : 'none'; v[p + 'C'] = col; v[p + 'Bd'] = bd; };
  pill('clvRole', me.role ? (lead ? 'ЛИДЕР' : 'УЧАСТНИК') : '', lead ? '#FFC53D' : '#FFFFFF', lead ? 'rgba(255,197,61,0.45)' : 'rgba(255,255,255,0.16)');
  pill('clvOpen', c ? (c.open ? 'ОТКРЫТЫЙ' : 'ПО ЗАЯВКАМ') : '', c && c.open ? '#2BD46A' : '#FF9A5C', c && c.open ? 'rgba(43,212,106,0.4)' : 'rgba(255,122,51,0.4)');
  pill('clvMin', c && c.minElo ? 'ОТ ' + f(c.minElo) + ' ELO' : '', '#FFC53D', 'rgba(255,197,61,0.4)');
  v.clvMem = c ? c.members + '/' + c.slots : '—'; v.clvMemC = '#FFFFFF'; v.clvElo = c ? f(c.elo) : '—'; v.clvEloC = '#FF9A5C'; v.clvRank = c ? '#' + c.rank : '—'; v.clvRankC = c && c.rank <= 3 ? '#FFC53D' : '#FFFFFF';
  v.clvAvg = c && c.members ? f(Math.round(c.elo / c.members)) : '—'; v.clvAvgC = '#FFFFFF';
  v.clvDs = c ? c.descr : ''; v.clvDsD = c && c.descr ? 'block' : 'none';
  /* main button */
  const asked = !!me.asked, full = c && c.members >= c.slots, myElo = (s.meR && s.meR.elo) || 1000, low = c && myElo < c.minElo;
  let L = '', st = 'main', hint = '';
  if (!c || lead) L = ''; else if (me.role) { L = s.clConf === 'leave' ? 'НАЖМИ ЕЩЁ РАЗ, ЧТОБЫ ВЫЙТИ' : 'ПОКИНУТЬ КЛАН'; st = 'ghost'; }
  else if (asked) { L = 'ОТМЕНИТЬ ЗАЯВКУ'; st = 'ghost'; hint = 'Заявка у лидера. Ответ придёт в уведомления'; }
  else if (MC) { L = 'ТЫ УЖЕ В КЛАНЕ [' + MC.tag + ']'; st = 'off'; }
  else if (full) { L = 'МЕСТ НЕТ'; st = 'off'; } else if (low) { L = 'НУЖНО ' + f(c.minElo) + ' ELO'; st = 'off'; hint = 'У тебя ' + f(myElo) + ' ELO'; }
  else { L = c.open ? 'ВСТУПИТЬ В КЛАН' : 'ПОДАТЬ ЗАЯВКУ'; if (!c.open) hint = 'Набор по заявкам: лидер примет или отклонит'; }
  v.clvActL = L; v.clvActD = L ? 'block' : 'none'; v.clvAct = this.clvAct; v.clvHint = hint; v.clvHintD = hint ? 'block' : 'none';
  v.clvActBg = st === 'main' ? 'linear-gradient(180deg, #FF7A33, #FF5500)' : (st === 'off' ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.05)'); v.clvActC = st === 'main' ? '#0B0B0C' : (st === 'off' ? 'rgba(255,255,255,0.4)' : (s.clConf === 'leave' ? '#FF6B72' : '#FFFFFF'));
  v.clvActBd = st === 'main' ? '0' : '1px solid ' + (s.clConf === 'leave' ? 'rgba(255,59,69,0.5)' : 'rgba(255,255,255,0.14)'); v.clvActSh = st === 'main' ? '0 10px 26px rgba(255,85,0,0.35)' : 'none';
  /* tabs */
  const reqs = (V && V.reqs) || [], tab = lead ? s.clvTab : 'm';
  [['m', 'УЧАСТНИКИ', true], ['r', 'ЗАЯВКИ', lead]].forEach(t => { const a = tab === t[0]; v['clvT' + t[0]] = this['clvT' + t[0]]; v['clvTD' + t[0]] = t[2] ? 'block' : 'none';
    v['clvTB' + t[0]] = a ? '#FF7A33' : 'rgba(255,255,255,0.08)'; v['clvTBg' + t[0]] = a ? 'rgba(255,85,0,0.10)' : 'rgba(255,255,255,0.03)'; v['clvTC' + t[0]] = a ? '#FFFFFF' : 'rgba(255,255,255,0.5)'; });
  v.clvTNm = c ? ' · ' + c.members : ''; v.clvTNr = reqs.length ? ' · ' + reqs.length : '';
  v.clvMD = tab === 'm' && c ? 'flex' : 'none'; v.clvRD = tab === 'r' ? 'flex' : 'none'; v.clvREmD = reqs.length ? 'none' : 'block';
  const LOGO = '/_blob/dadc7e09f421ca78c354b6ee3d7a2775', lvc = (l) => (this.FUSH[String(l)] || ['#FFFFFF', '#C9C9D0'])[1];
  v.clvML = ((V && V.members) || []).map((m, i) => { const l = this.lvOf_(m.elo), cal = (m.played || 0) < 10, you = m.key === (me.key || 'u1');
    return { rank: String(i + 1), rc: i < 3 ? ['#FFC53D', '#D8DEE9', '#E0915A'][i] : 'rgba(255,255,255,0.4)', nick: m.nick, nc: m.nc ? 'nc nc-' + m.nc : '', elo: cal ? '—' : f(m.elo), lv: cal ? '?' : String(l), lvI: cal ? 'data:image/gif;base64,R0lGODlhAQABAAAAACw=' : (this.LVURL || [])[l - 1], lvID: cal ? 'none' : 'block', lvSD: cal ? 'flex' : 'none', lc: cal ? 'rgba(255,255,255,0.4)' : lvc(l),
      av: m.av ? '/api/av/' + m.key : LOGO, avOp: m.av ? 1 : 0.35, sub: (m.role === 'leader' ? 'Лидер' : 'Участник') + ' · ' + (m.online ? 'в сети' : this.frAgo_(m.seen)), sc: m.role === 'leader' ? '#FFC53D' : 'rgba(255,255,255,0.5)',
      youD: you ? 'inline-block' : 'none', actD: lead && !you ? 'flex' : 'none', act: () => this.clMemAct_(m), bg: you ? 'linear-gradient(120deg, rgba(255,85,0,0.14), rgba(255,255,255,0.02) 60%)' : 'linear-gradient(180deg, rgba(255,255,255,0.055), rgba(255,255,255,0.02))', bd: you ? 'rgba(255,122,51,0.4)' : 'rgba(255,255,255,0.08)' }; });
  v.clvRL = reqs.map(m => ({ nick: m.nick, nc: m.nc ? 'nc nc-' + m.nc : '', av: m.av ? '/api/av/' + m.key : LOGO, avOp: m.av ? 1 : 0.35, sub: ((m.played || 0) < 10 ? 'Калибровка' : f(m.elo) + ' ELO · уровень ' + this.lvOf_(m.elo)), ok: () => this.clReq_('accept', m.key), no: () => this.clReq_('decline', m.key) }));
  /* settings */
  this.clAvV_(c || { id: 0, tag: '', color: '', av: 0 }, 'clsav', v); v.clsAvF = this.clsAvF; v.clsAvX = this.clsAvX; v.clsAvXD = c && c.av ? 'block' : 'none'; v.clsAvL = c && c.av ? 'ЗАМЕНИТЬ ФОТО' : 'ЗАГРУЗИТЬ ФОТО';
  const ed = s.cle && lead && !!c; v.cleX = ed ? '0%' : '105%'; v.clePe = ed ? 'auto' : 'none'; v.cleClose = this.cleClose; v.cleOpen = this.cleOpen; v.cleD = lead ? 'flex' : 'none'; v.cleSub = c ? 'Видно всем, менять может только лидер' : '';
  const ds = s.clsDsE != null ? s.clsDsE : (c ? c.descr : ''); v.clsDs = ds; v.clsDsN = String(ds.length); v.clsDsIn = this.clsDsIn; v.clsDsSave = this.clsDsSave; v.clsDsOp = s.clsDsE != null && c && s.clsDsE !== c.descr ? 1 : 0.45;
  v.clsRenS = 'Каждая смена стоит ' + f(C.rename) + ' монет.'; v.clsNameV = c ? c.name : ''; v.clsTagV = c ? '[' + c.tag + ']' : '';
  ['name', 'tag', 'elo'].forEach(x => { const ed = s.clsEd === x; v['clsE_' + x] = this['clsE_' + x]; v['clsEL_' + x] = ed ? 'ОТМЕНА' : 'ИЗМЕНИТЬ'; v['clsED_' + x] = ed ? 'flex' : 'none'; v['clsIn_' + x] = s.clsIn[x] || ''; v['clsInH_' + x] = this['clsInH_' + x]; v['clsS_' + x] = this['clsS_' + x]; v['clsSL_' + x] = x === 'elo' ? 'СОХРАНИТЬ' : f(C.rename); });
  v.clsEloBD = s.clsEd === 'elo' ? 'none' : 'block';
  v.clsColL = c ? cols(c.color, c.colors || [], C.color, (id) => this.clColPick_(id, false), '[' + c.tag + ']') : []; v.clsColS = 'Купленный градиент остаётся у клана навсегда: переключай бесплатно. Новый — ' + f(C.color) + ' монет.';
  const sl = c ? c.slots : C.startSlots, room = C.maxSlots - sl, n = Math.min(Math.max(1, s.clsSl), Math.max(1, room));
  v.clsSlN = sl + ' / ' + C.maxSlots; v.clsSlSub = '1 место — ' + f(C.slot) + ' монет, максимум ' + C.maxSlots + '.'; v.clsSlD = room > 0 ? 'flex' : 'none'; v.clsSlFD = room > 0 ? 'none' : 'block'; v.clsSlMax = String(Math.max(1, room)); v.clsSl = String(n); v.clsSlIn = this.clsSlIn;
  v.clsSlT = '+' + n + ' ' + this.plural_(n, 'место', 'места', 'мест'); v.clsSlS = 'станет ' + (sl + n) + ' ' + this.plural_(sl + n, 'место', 'места', 'мест'); v.clsSlP = f(n * C.slot); v.clsSlBuy = this.clsSlBuy;
  const op = c && c.open; v.clsOpen = this.clsOpen; v.clsOpenA = op ? 'true' : 'false'; v.clsOpenT = op ? 'Набор открыт' : 'Набор закрыт'; v.clsOpenS = c && c.minElo ? 'От ' + f(c.minElo) + ' ELO' : 'Любой ELO'; v.clsOpenB = op ? '#2BD46A' : 'rgba(255,255,255,0.14)'; v.clsOpenX = op ? '22px' : '0px';
  v.clsDel = this.clsDel; v.clsDelL = s.clConf === 'del' ? 'НАЖМИ ЕЩЁ РАЗ — КЛАН УДАЛИТСЯ' : 'УДАЛИТЬ КЛАН'; v.clsDelC = s.clConf === 'del' ? '#FF6B72' : '#FFFFFF';
  /* member actions */
  const am = s.clA && V ? (V.members || []).find(m => m.key === s.clA) : null; v.claPe = am ? 'auto' : 'none'; v.claOp = am ? 1 : 0; v.claY = am ? '0%' : '110%'; v.claX = this.claX; v.claLead = this.claLead; v.claKick = this.claKick;
  v.claN = am ? am.nick : ''; v.claS = am ? (am.played < 10 ? 'Калибровка' : f(am.elo) + ' ELO') + ' · в клане с ' + new Date(am.joined || Date.now()).toLocaleDateString('ru-RU') : '';
  v.claLeadL = s.clConf === 'lead' ? 'НАЖМИ ЕЩЁ РАЗ — ТЫ СТАНЕШЬ УЧАСТНИКОМ' : 'СДЕЛАТЬ ЛИДЕРОМ'; v.claLeadC = s.clConf === 'lead' ? '#FFC53D' : '#FFFFFF';
  v.claKickL = s.clConf === 'kick' ? 'НАЖМИ ЕЩЁ РАЗ, ЧТОБЫ ИСКЛЮЧИТЬ' : 'ИСКЛЮЧИТЬ ИЗ КЛАНА'; v.claKickC = s.clConf === 'kick' ? '#FF6B72' : '#FFFFFF';
  return v;
}
"""
RENDER_ADD = RENDER_ADD + " ...this.clanVals(s),"

# ---------- patches on the finished screen (called by build_app.py) ----------
def _bal_end(s, start, tag='div'):
    d = 0
    for m in _cre.finditer(r'<(/?)' + tag + r'\b[^>]*>', s[start:]):
        d += -1 if m.group(1) else 1
        if d == 0:
            return start + m.end()
    raise AssertionError('unbalanced ' + tag)

CL_CROWN = '<svg width="34" height="24" viewBox="0 0 34 24" aria-hidden="true" style="position: absolute; top: 6px; left: 50%; transform: translateX(-50%); filter: drop-shadow(0 0 8px rgba(255,197,61,0.6))"><path d="M3 20 L2 6 L10 12 L17 2 L24 12 L32 6 L31 20 Z" fill="#FFC53D" stroke="#FFE7A0" stroke-width="1.2" stroke-linejoin="round"></path><rect x="3" y="19" width="28" height="4" rx="1.5" fill="#E0A21A"></rect></svg>'

# podium places: [hole prefix, flex, card height, border, glow, step height, step gradient, step font, step glow, number]
CL_POD = {
    0: ("cp0", "1.15", 268, "#FFC53Daa", "0 0 26px rgba(255,197,61,0.18), ", 70, "linear-gradient(180deg, #FFE08A, #E0A21A 60%, #A8740A)", 40, "rgba(255,197,61,0.55)", "1", "rgba(255,197,61,0.30)"),
    1: ("cp1", "1", 236, "#D9DDE366", "", 52, "linear-gradient(180deg, #F4F6F8, #B9BEC6 60%, #8A9099)", 30, "rgba(220,226,235,0.45)", "2", "rgba(220,226,235,0.20)"),
    2: ("cp2", "1", 222, "#E0894A66", "", 40, "linear-gradient(180deg, #F7C49A, #D07A3A 60%, #9A5222)", 30, "rgba(240,150,90,0.5)", "3", "rgba(240,150,90,0.22)"),
}
def cl_pod(i):
    p, fl, h, bd, sh, sth, stg, stf, stgl, num, top = CL_POD[i]
    crown = CL_CROWN if i == 0 else ''
    return f"""<div style="flex: {fl}; min-width: 0; display: flex; flex-direction: column; gap: 12px; position: relative">
<button type="button" class="podf" onClick="{H(p + "Go")}" style="--lift: {'-11px' if i == 0 else '-8px'}; animation-delay: {['0s', '-2.4s', '-4.7s'][i]}; position: relative; height: {h}px; border-radius: 22px; overflow: hidden; background: radial-gradient(ellipse 90% 55% at 50% 0%, {top}, rgba(0,0,0,0) 70%), linear-gradient(180deg, #17171B, #0E0E10); border: 1px solid {bd}; box-shadow: {sh}inset 0 1px 0 rgba(255,255,255,0.14); display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 3px; padding: 0 8px 12px; box-sizing: border-box; width: 100%; font-family: inherit; color: inherit">
{crown}<div style="position: absolute; top: {38 if i == 0 else 26}px; left: 50%; transform: translateX(-50%)">{cl_av(68 if i == 0 else 60, p + "a")}</div>
<span class="{H(p + "Nc")}" style="position: relative; {MR}; font-size: 16px; line-height: 1.1; color: #FFFFFF; white-space: nowrap; max-width: 100%; overflow: hidden; text-overflow: ellipsis">{H(p + "Tag")}</span>
<span style="position: relative; {MF}; font-size: 12.5px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%">{H(p + "Name")}</span>
<span style="position: relative; display: flex; align-items: baseline; gap: 4px; margin-top: 4px; white-space: nowrap"><span style="font-family: 'Saira Condensed', sans-serif; font-weight: 800; font-size: {26 if i == 0 else 21}px; line-height: 1; color: #FFFFFF">{H(p + "Elo")}</span><span style="{MF}; font-size: 9.5px; font-weight: 700; letter-spacing: 1px; color: rgba(255,255,255,0.45)">ELO</span></span>
<span style="position: relative; font-size: 10.5px; color: rgba(255,255,255,0.6); white-space: nowrap">{H(p + "Sub")}</span></button>
<div style="position: relative; height: {sth}px; border-radius: 12px 12px 6px 6px; background: {stg}; box-shadow: inset 0 2px 0 rgba(255,255,255,0.55), inset 0 -6px 12px rgba(0,0,0,0.25), 0 10px 26px rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center"><span style="font-family: 'Russo One', 'Chakra Petch', sans-serif; font-size: {stf}px; color: rgba(0,0,0,0.38); text-shadow: 0 1px 0 rgba(255,255,255,0.5)">{num}</span><span class="podg" aria-hidden="true" style="position: absolute; left: 4%; right: 4%; top: -16px; height: 22px; border-radius: 50%; background: radial-gradient(ellipse at center, {stgl}, rgba(0,0,0,0) 70%); animation-delay: {['0s', '-2.4s', '-4.7s'][i]}; pointer-events: none"></span><span class="pods" aria-hidden="true" style="position: absolute; left: 14%; right: 14%; top: -5px; height: 12px; border-radius: 50%; background: radial-gradient(ellipse at center, rgba(0,0,0,0.6), rgba(0,0,0,0) 72%); animation-delay: {['0s', '-2.4s', '-4.7s'][i]}; pointer-events: none"></span></div></div>"""

# a list row in the style of the players' rating
CL_RROW = f"""<button type="button" onClick="{H("c.go")}" style="position: relative; overflow: hidden; width: 100%; border-radius: 16px; background: {H("c.rbg")}; border: 1px solid {H("c.rbd")}; box-shadow: inset 0 1px 0 rgba(255,255,255,0.05); display: flex; align-items: center; gap: 10px; padding: 12px 12px 12px 8px; text-align: left; font-family: inherit; color: inherit">
<span style="width: 30px; flex-shrink: 0; text-align: center; font-family: 'Saira Condensed', sans-serif; font-weight: 800; font-size: 20px; color: rgba(255,255,255,0.6)">{H("c.n")}</span>
{cl_av_item(42, "c")}
<span style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px">{CL_TAGNAME("c", 15)}<span style="font-size: 11px; color: rgba(255,255,255,0.5); white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("c.sub")}</span></span>
<span style="display: flex; flex-direction: column; align-items: flex-end; flex-shrink: 0"><span style="font-family: 'Saira Condensed', sans-serif; font-weight: 800; font-size: 24px; line-height: 1; color: #FFFFFF">{H("c.elo")}</span><span style="{MF}; font-size: 9.5px; font-weight: 700; letter-spacing: 1.5px; color: rgba(255,255,255,0.4)">ELO</span></span></button>"""

# «Место клана»: the same card as «Твоё место»
CL_PLACE = f"""<button type="button" onClick="{H("rtMy")}" style="display: {H("rtpD")}; position: relative; overflow: hidden; width: 100%; border-radius: 24px; padding: 18px; background: linear-gradient(120deg, rgba(255,85,0,0.22), rgba(255,255,255,0.03) 55%); border: 1px solid rgba(255,85,0,0.45); box-shadow: inset 0 1px 0 rgba(255,255,255,0.10); flex-direction: column; text-align: left; font-family: inherit; color: inherit">
<span aria-hidden="true" style="position: absolute; right: -8px; bottom: -26px; font-family: 'Russo One', 'Chakra Petch', sans-serif; font-size: 110px; color: rgba(255,255,255,0.035); line-height: 1">{H("rtpBg")}</span>
<span style="position: relative; display: flex; align-items: flex-end; gap: 22px; width: 100%">
<span style="display: flex; flex-direction: column; gap: 2px"><span style="font-size: 11px; font-weight: 600; letter-spacing: 2px; color: rgba(255,255,255,0.55)">МЕСТО КЛАНА</span><span style="font-family: 'Saira Condensed', sans-serif; font-weight: 800; font-size: 50px; line-height: 0.9; color: #FFFFFF">{H("rtpPos")}</span></span>
<span style="display: flex; flex-direction: column; gap: 2px"><span style="font-size: 11px; font-weight: 600; letter-spacing: 2px; color: rgba(255,255,255,0.55)">ELO КЛАНА</span><span style="font-family: 'Saira Condensed', sans-serif; font-weight: 800; font-size: 36px; line-height: 1; color: #FFFFFF">{H("rtpElo")}</span></span>
<span style="margin-left: auto">{cl_av(56, "rtm")}</span></span>
<span style="position: relative; display: block; width: 100%; height: 6px; border-radius: 3px; background: rgba(255,255,255,0.08); margin-top: 14px; overflow: hidden"><span style="display: block; width: {H("rtpBar")}; height: 100%; border-radius: 3px; background: linear-gradient(90deg, #FF5500, #FFC53D); box-shadow: 0 0 10px rgba(255,140,40,0.7)"></span></span>
<span style="position: relative; display: flex; justify-content: space-between; gap: 10px; width: 100%; margin-top: 10px; font-size: 13px; color: rgba(255,255,255,0.6)"><span style="display: flex; align-items: baseline; gap: 5px; min-width: 0; white-space: nowrap; overflow: hidden"><span class="{H("rtmNc")}" style="{MR}; color: #FFFFFF; flex-shrink: 0">{H("rtmTag")}</span><b style="color: #FFFFFF; overflow: hidden; text-overflow: ellipsis">{H("rtmName")}</b></span><span style="color: #FF9A5C; font-weight: 700; white-space: nowrap; flex-shrink: 0">{H("rtpR")}</span></span></button>"""

CL_RT_CLANS = f"""<div style="display: {H("rtCD")}; flex-direction: column; gap: 14px">
<span style="font-size: 12.5px; line-height: 1.45; color: rgba(255,255,255,0.5); margin-top: -2px">Место клана — сумма ELO всех его игроков.</span>
{CL_PLACE}
<button type="button" onClick="{H("rtMy")}" style="display: {H("rtcD")}; position: relative; overflow: hidden; align-items: center; gap: 14px; width: 100%; padding: 16px; border-radius: 24px; background: linear-gradient(120deg, rgba(255,85,0,0.22), rgba(255,255,255,0.02) 70%); border: 1px solid rgba(255,122,51,0.45); text-align: left; font-family: inherit">
{cl_av(58, "rtn")}<span style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px"><span style="{MF}; font-size: 11px; font-weight: 700; letter-spacing: 2px; color: rgba(255,255,255,0.55)">КЛАН</span><span style="{MF}; font-size: 17px; font-weight: 700; color: #FFFFFF">Создай свой клан</span><span style="font-size: 12px; color: rgba(255,255,255,0.55)">{H("rtnSub")}</span></span><span style="line-height: 0; flex-shrink: 0">{ico(I_PLUS, 24, "#FF9A5C", 2.2)}</span></button>
<div style="display: {H("cpD")}; align-items: flex-end; gap: 8px; margin-top: 10px">{cl_pod(1)}{cl_pod(0)}{cl_pod(2)}</div>
<div style="display: flex; flex-direction: column; gap: 8px; margin-top: 6px"><sc-for list="{H("clTopL")}" as="c">{CL_RROW}</sc-for></div>
<span style="display: {H("clTopEmD")}; text-align: center; padding: 26px 10px; font-size: 13px; color: rgba(255,255,255,0.45)">Кланов пока нет — создай первый</span>
<button type="button" onClick="{H("rtAll")}" style="{BTN2}; height: 54px; width: 100%">ВСЕ КЛАНЫ И ПОИСК</button></div>"""

def CLAN_PATCH(s):
    # 1. the clan row is the first thing under the profile card
    a = 'gap: 12px; pointer-events: {{homePe}}">'
    assert s.count(a) == 1, 'home stack'
    s = s.replace(a, a + CL_PROW, 1)
    # 2. the clan tag before my nick on the profile card
    a = '{{nickT}}<span class="caret" style="color: #FF5500; display: {{nickCaret}}">'
    assert s.count(a) == 1, ('profile nick', s.count(a))
    s = s.replace(a, '<span class="{{myTagNc}}" style="display: {{myTagD}}; margin-right: 0.3em">{{myTag}}</span>' + a, 1)
    # a «[TAG] nick» line that does not fit runs like a ticker (app.js mqScan)
    d0 = s.rindex('<div style="', 0, s.index(a)); d1 = s.index('>', d0)
    assert 'text-overflow: ellipsis' in s[d0:d1] and 'font-size: 22px' in s[d0:d1], s[d0:d1]
    s = s[:d0] + '<div data-mq="1"' + s[d0 + 4:]
    # 3. rating: tabs Default · Qual · Кланы, and the clan top in place of the players' rating
    r0 = s.index('transform: translateX({{nvR}})')
    t0 = s.index('<div style="display: flex; gap: 6px"><span style="flex: 1; display: flex; align-items: center; justify-content: center; gap: 7px; height: 46px;', r0)
    t1 = _bal_end(s, t0)
    tabs = s[t0:t1]
    icons = []
    for lab in ('Лига DEFAULT', 'Лига QUAL'):
        i0 = tabs.index('<span role="img" aria-label="' + lab + '"')
        icons.append(tabs[i0:_bal_end(tabs, i0, 'span')])
    def tab(i, icon, label):
        return (f'<button type="button" onClick="{{{{rt{i}}}}}" style="flex: 1; display: flex; align-items: center; justify-content: center; gap: 7px; height: 46px; border-radius: 14px; position: relative; background: {{{{rtBg{i}}}}}; background-color: #101012; border: 1px solid {{{{rtBd{i}}}}}; box-shadow: {{{{rtSh{i}}}}}; padding: 0; font-family: inherit">'
                f'<span style="display: flex; opacity: {{{{rtO{i}}}}}">{icon}</span><span style="{MF}; font-size: 13px; font-weight: 700; letter-spacing: 1.5px; color: {{{{rtC{i}}}}}">{label}</span></button>')
    s = s[:t0] + '<div style="display: flex; gap: 6px">' + tab(0, icons[0], 'DEFAULT') + tab(1, icons[1], 'QUAL') + tab(2, cl_emblem(26), 'КЛАНЫ') + '</div>' + s[t1:]
    # the content column holds header, title, tabs, then the players' rating: wrap that rating, add the clans
    c0 = s.rindex('<div style="position: relative; padding: 22px 16px 120px; display: flex; flex-direction: column; gap: 14px">', r0, t0)
    c1 = _bal_end(s, c0)
    p0 = s.index('<div style="display: flex; justify-content: flex-end; margin-top: -4px">', t0)
    inner_end = c1 - len('</div>')
    assert s[inner_end:c1] == '</div>'
    s = s[:p0] + '<div style="display: {{rtPD}}; flex-direction: column; gap: 14px">' + s[p0:inner_end] + '</div>' + CL_RT_CLANS + s[inner_end:]
    return s
