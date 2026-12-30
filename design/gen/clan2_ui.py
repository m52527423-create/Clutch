# Clans, second part (30.12, the owner: deputies, invitations, what everybody does for the clan, any avatar and any banner for free).
# The banner on the clan's page and in the lists, the box «БАННЕР» in the settings (a photo, a video, a GIF or a ready one; the file is placed
# on the page of the animated banners, mode abM = 'clan'), «Позвать в клан» (page cli: the link, search, friends; a button on a player's page),
# incoming invitations (state clInv), the switch «ВКЛАД ЗА НЕДЕЛЮ» in the members' list, deputies.
# Server: src/clans.ts, src/clanbot.ts, Hub «clans». Exec'd after abn_ui.py; CLN2_PATCH right after ABN_PATCH.
def _ov(a, b, n=1):
    global OVERLAYS
    assert OVERLAYS.count(a) == n, (OVERLAYS.count(a), a[:120]); OVERLAYS = OVERLAYS.replace(a, b)
C2_LINK = '<path d="M9.500 14.500l5-5M8 11.500l-1.800 1.800a3.500 3.500 0 0 0 5 5L13 16.500M11 7.500l1.800-1.800a3.500 3.500 0 0 1 5 5L16 12.500"></path>'
C2_CALL = '<circle cx="9.500" cy="8" r="3.500"></circle><path d="M3.500 19.500c0-3.300 2.700-5.500 6-5.500 1.300 0 2.500 0.300 3.500 0.900M17.500 13.500v6M14.500 16.500h6"></path>'

# ---------- the head of the clan's page: the banner, the avatar on its edge ----------
_a = OVERLAYS.index('<div style="position: relative; overflow: hidden; border-radius: 26px; padding: 18px 16px 16px; background: radial-gradient(circle at 90% 0%'); _e = OVERLAYS.index(f'<div style="display: flex; align-items: stretch; gap: 6px">{cl_stat("clvMem", "Состав")}', _a)
OVERLAYS = OVERLAYS[:_a] + f'''<div style="position: relative; overflow: hidden; border-radius: 26px; background: #141416; border: 1px solid rgba(255,255,255,0.10); flex-shrink: 0">
<div style="position: relative; height: 100px; overflow: hidden; background: radial-gradient(circle at 85% 15%, rgba(255,85,0,0.50), rgba(255,85,0,0) 55%), linear-gradient(135deg, #2A1206, #0F0F11 70%)"><span aria-hidden="true" style="position: absolute; right: 2px; top: -14px; {MR}; font-size: 96px; line-height: 1.2; color: rgba(255,255,255,0.06); white-space: nowrap">{H("clvTag")}</span>
<img src="{H("clvBan")}" alt="" style="display: {H("clvBanD")}; position: absolute; left: 0; top: 0; width: 100%; height: 100%; object-fit: cover; object-position: {H("clvBanP")} center"><div style="position: absolute; left: 0; right: 0; bottom: -1px; height: 50px; background: linear-gradient(180deg, rgba(20,20,22,0), #141416)"></div>
<button type="button" onClick="{H("cleOpen")}" aria-label="Изменить клан" style="position: absolute; right: 12px; top: 12px; width: 44px; height: 44px; border-radius: 50%; border: 1px solid rgba(255,255,255,0.18); background: rgba(0,0,0,0.45); padding: 0; display: {H("cleD")}; align-items: center; justify-content: center">{ico(I_PEN, 18, "#FFFFFF", 2)}</button></div>
<div style="position: relative; display: flex; flex-direction: column; gap: 14px; padding: 0 16px 16px; margin-top: -44px">
<div style="display: flex; align-items: flex-end; gap: 13px"><span style="border-radius: 24px; box-shadow: 0 0 0 4px #141416; display: flex; flex-shrink: 0">{cl_av(84, "clv")}</span>
<div style="display: flex; flex-direction: column; gap: 2px; min-width: 0; padding-bottom: 1px"><span class="{H("clvNc")}" style="align-self: flex-start; {MR}; font-size: 17px; line-height: 1.15; color: #FFFFFF; white-space: nowrap">[{H("clvTag")}]</span><span style="{MF}; font-size: 21px; line-height: 1.15; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("clvName")}</span></div></div>
<div style="display: flex; flex-wrap: wrap; gap: 6px">{cl_pill("clvRole")}{cl_pill("clvOpen")}{cl_pill("clvMin")}</div>
''' + OVERLAYS[_e:]
_ov(f'white-space: pre-line; padding-top: 12px; border-top: 1px solid rgba(255,255,255,0.06)">{H("clvDs")}</span></div>', f'white-space: pre-line; padding-top: 12px; border-top: 1px solid rgba(255,255,255,0.06)">{H("clvDs")}</span></div></div>')

# ---------- «Позвать в клан» over the tabs, the switch and the week in the members' list ----------
C2_CALLB = f'''<button type="button" onClick="{H("cliOpen")}" style="display: {H("clvCallD")}; align-items: center; gap: 12px; width: 100%; padding: 12px 14px; border-radius: 20px; border: 1px solid rgba(255,122,51,0.45); background: linear-gradient(120deg, rgba(255,85,0,0.20), rgba(255,255,255,0.02) 70%); text-align: left; font-family: inherit"><span style="width: 42px; height: 42px; border-radius: 13px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; background: rgba(255,85,0,0.16)">{ico(C2_CALL, 22, "#FF9A5C", 2)}</span>
<span style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"><span style="{MF}; font-size: 15px; font-weight: 700; color: #FFFFFF">Позвать в клан</span><span style="font-size: 12.5px; color: rgba(255,255,255,0.55)">Ссылкой, по нику или из друзей</span></span>{CHEV}</button>'''
C2_ROW = f'''<div role="button" onClick="{H("w.go")}" style="cursor: pointer; display: flex; align-items: center; gap: 12px; padding: 11px 14px 11px 8px; border-radius: 18px; background: {H("w.bg")}; border: 1px solid {H("w.bd")}">
<span style="width: 24px; flex-shrink: 0; text-align: center; {MS}; font-size: 19px; color: {H("w.rc")}">{H("w.rank")}</span>
<span style="width: 42px; height: 42px; flex-shrink: 0; border-radius: 12px; overflow: hidden; background: linear-gradient(145deg, #26262C, #141416)"><img src="{H("w.av")}" alt="" style="width: 100%; height: 100%; object-fit: cover; opacity: {H("w.avOp")}"></span>
<span style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"><span style="{MF}; font-size: 15px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis"><span class="{H("w.nc")}">{H("w.name")}</span></span><span style="font-size: 12px; color: {H("w.sc")}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("w.sub")}</span></span>
<span style="display: flex; flex-direction: column; align-items: flex-end; flex-shrink: 0"><span style="{MS}; font-size: 20px; line-height: 1; color: {H("w.dc")}">{H("w.d")}</span><span style="{MF}; font-size: 9.5px; font-weight: 700; letter-spacing: 1.5px; color: rgba(255,255,255,0.4)">ELO</span></span></div>'''
C2_WEEK = f'''<div style="display: {H("clvSgD")}; gap: 8px">{_seg("clvS0", "ПО ELO")}{_seg("clvS1", "ВКЛАД ЗА НЕДЕЛЮ")}</div>
<div style="display: {H("clvWD")}; flex-direction: column; gap: 8px"><div style="border-radius: 20px; {MGL}; padding: 14px 10px 12px; display: flex; flex-direction: column; gap: 10px"><div style="display: flex; align-items: stretch; gap: 6px">{cl_stat("clvWa", "ELO клану")}{CL_SEP}{cl_stat("clvWb", "Матчей")}{CL_SEP}{cl_stat("clvWc", "Играли")}</div><span style="font-size: 12px; line-height: 1.4; color: rgba(255,255,255,0.45); text-align: center">{H("clvWs")}</span></div>
<sc-for list="{H("clvWL")}" as="w">{C2_ROW}</sc-for></div>
'''
_a = f'<div style="display: flex; gap: 6px">{cl_tab("m", "УЧАСТНИКИ")}'; _ov(_a, C2_CALLB + '\n' + _a)
_a = f'<div style="display: {H("clvMD")}; flex-direction: column; gap: 8px">'; _ov(_a, C2_WEEK + _a)

# ---------- the editor (the pencil): the preview and the banner; own files only (owner, 30.12), moving ones with the leader's Premium ----------
def _c2_pick(label, accept, style, ic="#FFFFFF", disp="flex"):
    return _ab_pick(label, accept, style, ic).replace("display: flex; align-items", f"display: {disp}; align-items", 1).replace(H("abFile"), H("clbFile"), 1)
_C2B = f"{BTN2}; height: 46px; flex: 1 1 0; padding: 0 4px; box-sizing: border-box"
C2_PRE = f"""<div style="position: relative; overflow: hidden; border-radius: 26px; background: #141416; border: 1px solid rgba(255,255,255,0.12); box-shadow: 0 16px 40px rgba(0,0,0,0.5)">
<div style="position: relative; height: 128px; overflow: hidden; background: radial-gradient(circle at 85% 15%, rgba(255,85,0,0.5), rgba(255,85,0,0) 55%), linear-gradient(135deg, #2A1206, #0F0F11 70%)"><img src="{H("clbI")}" alt="" style="display: {H("clbID")}; position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover"><div style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(20,20,22,0) 40%, #141416)"></div>
<span style="position: absolute; left: 14px; top: 12px; padding: 5px 10px; border-radius: 9px; background: rgba(0,0,0,0.5); border: 1px solid rgba(255,255,255,0.14); {MF}; font-size: 10.5px; font-weight: 700; letter-spacing: 2px; color: #FFFFFFD0">ПРЕДПРОСМОТР</span></div>
<div style="display: flex; align-items: flex-end; gap: 13px; padding: 0 16px 16px; margin-top: -46px; position: relative"><span style="border-radius: 24px; box-shadow: 0 0 0 4px #141416; display: flex; flex-shrink: 0">{cl_av(88, "clsav")}</span>
<div style="display: flex; flex-direction: column; gap: 2px; min-width: 0; padding-bottom: 3px"><span class="{H("clvNc")}" style="align-self: flex-start; {MR}; font-size: 17px; line-height: 1.15; color: #FFFFFF; white-space: nowrap">[{H("clvTag")}]</span><span style="{MF}; font-size: 21px; line-height: 1.15; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("clvName")}</span></div></div></div>"""
C2_CROWN = f'<svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true" style="flex-shrink: 0"><path d="M4 18.500L2.800 7.500l5 3.800L12 5l4.200 6.300 5-3.800L20 18.500z" fill="{_G1}"></path></svg>'
def _c2_lock(label):
    return f'<button type="button" onClick="{H("prOpen")}" aria-label="{label.capitalize()}, нужен Premium" style="{_C2B}; display: {H("clbNoP")}; align-items: center; justify-content: center; gap: 7px; border-color: rgb(255 200 60 / 0.40); color: {_G1}">{C2_CROWN}{label}</button>'
C2_BAN = pe_card("Баннер", H("clbS"), f"""<div style="display: flex; gap: 8px">{_c2_pick("ФОТО", "image/*", _C2B)}{_c2_pick("ВИДЕО", "video/*", _C2B, disp=H("clbP"))}{_c2_pick("ГИФКА", "image/gif", _C2B, disp=H("clbP"))}{_c2_lock("ВИДЕО")}{_c2_lock("ГИФКА")}</div>
<button type="button" onClick="{H("clbX")}" style="display: {H("clbXD")}; height: 36px; border: 0; background: transparent; color: {H("clbXC")}; {MF}; font-size: 12px; font-weight: 700; letter-spacing: 1px">{H("clbXL")}</button>""", I_PIC)
_a = cl_card("АВАТАРКА", "\0").split("\0")[0]; _ov(_a, C2_PRE + "\n" + C2_BAN + "\n" + _a)

# ---------- the page where the file is placed: the clan's avatar in the window, a photo too ----------
_b = AB_PAGE.replace("Анимированный баннер", H("abTtl"), 1)
_c = f'{H("peIni")}<img src="{H("peAv")}" alt="" style="display: {H("peAvD")};'; assert _b.count(_c) == 1; _b = _b.replace(_c, f'<span style="font-size: {H("abIniF")}">{H("abIni")}</span><img src="{H("abAv")}" alt="" style="display: {H("abAvD")};', 1)
_c = _ab_two(H("abGoD"), BTN2, "#FFFFFF"); assert _b.count(_c) == 1; _b = _b.replace(_c, _c.replace('flex-shrink: 0">', 'flex-shrink: 0">' + _ab_pick("ФОТО", "image/*", "flex: 1 1 0; " + BTN2, "#FFFFFF").replace("display: flex; align-items", f'display: {H("abPhD")}; align-items', 1), 1).replace(f'<label style="flex: 1 1 0; {BTN2}; display: flex; align-items', f'<label style="flex: 1 1 0; {BTN2}; display: {H("abViD")}; align-items'), 1)
_ov(AB_PAGE, _b)

# ---------- calling people into the clan ----------
C2_MAN = f'''<div role="button" onClick="{H("p.go")}" style="cursor: pointer; display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 18px; {MGL}"><span style="width: 42px; height: 42px; flex-shrink: 0; border-radius: 12px; overflow: hidden; background: linear-gradient(145deg, #26262C, #141416)"><img src="{H("p.av")}" alt="" style="width: 100%; height: 100%; object-fit: cover; opacity: {H("p.avOp")}"></span>
<span style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"><span style="{MF}; font-size: 15px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis"><span class="{H("p.nc")}">{H("p.name")}</span></span><span style="font-size: 12px; color: rgba(255,255,255,0.5); white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("p.sub")}</span></span>
<button type="button" onClick="{H("p.call")}" style="height: 40px; padding: 0 14px; border-radius: 12px; border: {H("p.b")}; background: {H("p.bg")}; color: {H("p.fg")}; {MF}; font-size: 12.5px; font-weight: 700; letter-spacing: 0.8px; white-space: nowrap; flex-shrink: 0">{H("p.lbl")}</button></div>'''
C2_PAGE = overlay("cliX", "cliPe", 55, hdr2("Позвать в клан", "cliSub", "cliClose") + f'''
{cl_box("ССЫЛКА КЛАНА", f"""<div style="display: flex; align-items: center; gap: 10px; height: 48px; padding: 0 14px; border-radius: 14px; background: rgba(0,0,0,0.35); border: 1px solid rgba(255,255,255,0.12); box-sizing: border-box"><span style="line-height: 0; flex-shrink: 0">{ico(C2_LINK, 19, "#FF9A5C", 2)}</span><span style="flex: 1 1 0; min-width: 0; font-size: 13.5px; color: rgba(255,255,255,0.8); white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("cliL")}</span></div>
<button type="button" onClick="{H("cliShare")}" style="{BTN}; opacity: {H("cliO")}">ОТПРАВИТЬ В TELEGRAM</button><div style="display: flex; gap: 8px"><button type="button" onClick="{H("cliCopy")}" style="{BTN2}; flex: 1 1 0; opacity: {H("cliO")}">СКОПИРОВАТЬ</button><button type="button" onClick="{H("cliNew")}" style="{BTN2}; flex: 1 1 0; color: {H("cliNewC")}">{H("cliNewL")}</button></div>""", "Кто откроет ссылку, вступит без заявки и без проверки ELO. Работает и для тех, кого ещё нет на Clutch.")}
{sect("НАЙТИ ИГРОКА")}
<div style="position: relative">{cl_input("cliQ", "cliIn", "Ник или WalkerX ID", 20, "Кого позвать в клан", "padding-left: 42px")}<span style="position: absolute; left: 14px; top: 15px; line-height: 0">{ico(I_SEARCH, 20, "rgba(255,255,255,0.45)")}</span></div>
<span style="font-size: 12.5px; color: rgba(255,255,255,0.5); margin: 0 2px -4px">{H("cliH")}</span>
<div style="display: flex; flex-direction: column; gap: 8px"><sc-for list="{H("cliPL")}" as="p">{C2_MAN}</sc-for></div>''')
OVERLAYS = OVERLAYS + "\n" + C2_PAGE

# ---------- who calls me: over the list of clans ----------
C2_INV = f'''<div style="display: {H("clfIvD")}; flex-direction: column; gap: 8px">{sect("ТЕБЯ ЗОВУТ")}<span style="height: 2px"></span><sc-for list="{H("clfIv")}" as="n"><div role="button" onClick="{H("n.go")}" style="cursor: pointer; position: relative; isolation: isolate; overflow: hidden; display: flex; align-items: center; gap: 12px; padding: 12px; border-radius: 20px; background: linear-gradient(120deg, rgba(255,85,0,0.18), #121214 70%); border: 1px solid rgba(255,122,51,0.50)">
<img src="{H("n.bnI")}" alt="" style="display: {H("n.bnD")}; position: absolute; z-index: -1; right: 0; top: 0; width: 75%; height: 100%; object-fit: cover; object-position: {H("n.bnP")} center; opacity: 0.30; -webkit-mask-image: linear-gradient(90deg, transparent, #000 60%); mask-image: linear-gradient(90deg, transparent, #000 60%)">{cl_av_item(46, "n")}
<span style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px">{CL_TAGNAME("n", 15)}<span style="font-size: 12px; color: rgba(255,255,255,0.65); white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("n.sub")}</span></span>
<button type="button" onClick="{H("n.no")}" aria-label="Отказаться" style="width: 42px; height: 42px; border-radius: 13px; border: 1px solid rgba(255,59,69,0.4); background: rgba(20,10,11,0.75); color: #FF6B72; padding: 0; display: flex; align-items: center; justify-content: center; flex-shrink: 0">{ico('<path d="M6 6l12 12M18 6L6 18"></path>', 18, "currentColor", 2.4)}</button><button type="button" onClick="{H("n.ok")}" aria-label="Вступить" style="width: 42px; height: 42px; border-radius: 13px; border: 0; background: #2BD46A; color: #0B0B0C; padding: 0; display: flex; align-items: center; justify-content: center; flex-shrink: 0">{ico('<path d="M5 12.5l4.5 4.5L19 7.5"></path>', 19, "currentColor", 2.6)}</button></div></sc-for></div>'''
_a = sect("ТОП КЛАНОВ ПО ELO"); _ov(_a, C2_INV + '\n' + _a)

# ---------- the banner behind the rows of the lists ----------
_C2_BG = lambda x, z: f'<img src="{H(x + ".bnI")}" alt="" style="display: {H(x + ".bnD")}; position: absolute; z-index: {z}; right: 0; top: 0; width: 72%; height: 100%; object-fit: cover; object-position: {H(x + ".bnP")} center; opacity: 0.34; -webkit-mask-image: linear-gradient(90deg, transparent, #000 70%); mask-image: linear-gradient(90deg, transparent, #000 70%)">'
_a = CL_ROW[:CL_ROW.index('>') + 1]; _ov(_a, _a.replace('style="', 'style="position: relative; isolation: isolate; overflow: hidden; ', 1) + _C2_BG("c", -1))

# ---------- a player's page ----------
C2_PF = f'<button type="button" onClick="{H("pfClGo")}" style="display: {H("pfClD")}; align-items: center; justify-content: center; gap: 8px; width: 100%; height: 50px; border-radius: 14px; border: 1px solid {H("pfClB")}; background: rgba(255,255,255,0.04); color: {H("pfClC")}; {MF}; font-size: 13.5px; font-weight: 700; letter-spacing: 1px; flex-shrink: 0">{ico(C2_CALL, 19, "currentColor", 2)}{H("pfClL")}</button>'
_a = f'<button type="button" onClick="{H("plPfA2")}"'; assert OVERLAYS.count(_a) == 1; _i = OVERLAYS.index('</button></div>', OVERLAYS.index(_a)) + len('</button></div>'); OVERLAYS = OVERLAYS[:_i] + '\n' + C2_PF + OVERLAYS[_i:]
assert AP2.count('УБРАТЬ КАРТИНКУ И ОПИСАНИЕ') == 1; AP2 = AP2.replace('УБРАТЬ КАРТИНКУ И ОПИСАНИЕ', 'УБРАТЬ АВУ, БАННЕР И ОПИСАНИЕ')  # AUD_PATCH3 puts AP2 on the page

STATE_ADD = STATE_ADD + " clInv: [], clvW: false, cli: false, cliU: '', cliQ: '', cliR: [], clInvd: {}, abM: '',"
_aw("ptF: '', mh: '', mz: '', mp: 0, abO: false,", "ptF: '', mh: '', mz: '', mp: 0, abO: false, cli: false,")
_aw("['clc', this.clcClose], ['bag', this.closeBag],", "['cli', this.cliClose], ['cle', this.cleClose], ['clc', this.clcClose], ['bag', this.closeBag],")
# errors
_aw("CLE = { no_coins:", "CLE = { not_helper: 'Звать в клан могут лидер и его заместители', in_this_clan: 'Игрок уже в этом клане', inv_closed: 'Этот игрок не принимает приглашения', inv_waits: 'Приглашение уже у игрока, ждём ответа', inv_refused: 'Он недавно отказался. Снова позвать можно через 3 дня', inv_day: 'На сегодня хватит, это 40 приглашений. Продолжишь завтра', no_inv: 'Приглашение уже не действует', many_deputies: 'Заместителей может быть не больше трёх', bad_banner: 'Баннер не подошёл, выбери другой', no_player: 'Игрок не найден', network: 'Нет связи с сервером', no_coins:")
_aw("bad_banner: 'Баннер не подошёл, попробуй другой файл' };", "bad_banner: 'Баннер не подошёл, попробуй другой файл', not_leader: 'Баннер клана ставит лидер' };")
# roles
_aw("(s.myClR === 'leader' ? 'Лидер' : 'Участник') + ' · ' + MC.members", "this.clRole_(s.myClR) + ' · ' + MC.members")
_aw("v.clrBdg = String(s.myClReq || 0); v.clrBdgD = MC && s.myClR === 'leader' && s.myClReq > 0 ? 'inline-flex' : 'none';", "const iv = s.clInv || []; v.clrBdg = String(MC ? s.myClReq || 0 : iv.length); v.clrBdgD = (MC ? this.clHelp_(s.myClR) && s.myClReq > 0 : iv.length > 0) ? 'inline-flex' : 'none';")
_aw("v.clrLab = MC ? 'КЛАН · ' + (s.myClR === 'leader' ? 'ЛИДЕР' : 'УЧАСТНИК') : 'КЛАН'; v.clrNm = MC ? MC.name : 'Найти клан';", "v.clrLab = MC ? 'КЛАН · ' + (s.myClR === 'deputy' ? 'ЗАМ' : this.clRole_(s.myClR).toUpperCase()) : (s.clInv || []).length ? 'ТЕБЯ ЗОВУТ' : 'КЛАН'; v.clrNm = MC ? MC.name : (s.clInv || []).length ? (s.clInv.length > 1 ? s.clInv.length + ' ' + this.plural_(s.clInv.length, 'клан', 'клана', 'кланов') : '[' + s.clInv[0].tag + '] ' + s.clInv[0].name) : 'Найти клан';")
_aw("pill('clvRole', me.role ? (lead ? 'ЛИДЕР' : 'УЧАСТНИК') : '',", "pill('clvRole', me.role ? this.clRole_(me.role).toUpperCase() : '',")
_aw("(m.role === 'leader' ? 'Лидер' : 'Участник') + ' · ' + (m.online", "this.clRole_(m.role) + ' · ' + (m.online")
_aw("sc: m.role === 'leader' ? '#FFC53D' : 'rgba(255,255,255,0.5)',", "sc: m.role === 'leader' ? '#FFC53D' : m.role === 'deputy' ? '#FF9A5C' : 'rgba(255,255,255,0.5)',")
_aw("tab = lead ? s.clvTab : 'm';", "help = this.clHelp_(me.role), tab = lead || (help && s.clvTab === 'r') ? s.clvTab : 'm';")
_aw("['r', 'ЗАЯВКИ', lead]", "['r', 'ЗАЯВКИ', help]")
_aw("v.clvMD = tab === 'm' && c ? 'flex' : 'none';", "const wk = tab === 'm' && !!me.role && !!V.work && s.clvW; v.clvMD = tab === 'm' && c && !wk ? 'flex' : 'none'; v.clvSgD = tab === 'm' && me.role && V.work ? 'flex' : 'none'; v.clvWD = wk ? 'flex' : 'none'; v.clvCallD = help ? 'flex' : 'none'; this.clWork_(v, V, wk);")
_aw("if (me.role === 'member') { if (s.clConf !== 'leave')", "if (me.role && me.role !== 'leader') { if (s.clConf !== 'leave')")
# an invitation on the clan's own page
_aw("  else if (asked) { L = 'ОТМЕНИТЬ ЗАЯВКУ';", "  else if (me.inv && !MC && !full) { L = 'ВСТУПИТЬ В КЛАН'; hint = 'Тебя сюда пригласили: заявка не нужна'; }\n  else if (asked) { L = 'ОТМЕНИТЬ ЗАЯВКУ';")
_aw("hint = 'Заявка у лидера. Ответ придёт в уведомления';", "hint = 'Заявка у лидера и его заместителей. Ответ придёт в уведомления';")
_aw("hint = 'Набор по заявкам: лидер примет или отклонит';", "hint = 'Набор по заявкам: лидер или заместитель примет или отклонит';")
_aw("if (me.asked) { this.clBusy_ = true;", "if (me.asked && !me.inv) { this.clBusy_ = true;")
# the banner in the lists and on the page
_aw("bd: mine ? 'rgba(255,122,51,0.45)' : 'rgba(255,255,255,0.08)', go: () => this.clOpen_(c.id) }; }", "bd: mine ? 'rgba(255,122,51,0.45)' : 'rgba(255,255,255,0.08)', go: () => this.clOpen_(c.id), ...this.clBnI_(c) }; }")
_aw("v.clvDs = c ? c.descr : '';", "const cb = this.clBn_(c); v.clvBan = cb >= 0 && s.cln ? (c.mv ? this.bnA_(cb) : this.BN[cb][0]) : ''; v.clvBanD = cb >= 0 ? 'block' : 'none'; v.clvBanP = (this.BFOC[cb] || 50) + '%'; v.clvDs = c ? c.descr : '';")
_aw("v.claLeadL = s.clConf === 'lead'", "v.claDep = this.claDep; v.claDepL = am && am.role === 'deputy' ? 'СНЯТЬ С ЗАМЕСТИТЕЛЕЙ' : 'СДЕЛАТЬ ЗАМЕСТИТЕЛЕМ'; v.claLeadL = s.clConf === 'lead'")
_aw("clOpen_(id) { this.click(); this.swipe(); this.setState({ cln: true, clId: id,", "clOpen_(id) { this.click(); this.swipe(); this.setState({ clvW: false, cle: false, cln: true, clId: id,")
_aw("v[p + 'Go'] = c ? () => this.clOpen_(c.id) : () => this.rtMy(); });", "v[p + 'Go'] = c ? () => this.clOpen_(c.id) : () => this.rtMy(); const bi = this.clBnI_(c); v[p + 'BnI'] = s.rtab === 2 ? bi.bnI : ''; v[p + 'BnD'] = bi.bnD; v[p + 'BnP'] = bi.bnP; }); { const bi = this.clBnI_(MC); v.rtpBnI = s.rtab === 2 ? bi.bnI : ''; v.rtpBnD = bi.bnD; v.rtpBnP = bi.bnP; }")
# the page of the animated banners in the clan's mode
_aw("abFile = (e) => { const f = e.target.files", "clbFile = (e) => this.abFile(e, 'clan');\nabFile = (e, mode) => { const M = mode === 'clan' || (this.state.abO && this.state.abM === 'clan') ? 'clan' : ''; const f = e.target.files")
_aw("this.setState({ abO: true, abSt: 'load',", "this.setState({ abM: M, abO: true, abSt: 'load',")
_aw("{ wasm: window.CLUTCH_WASM, onZoom:", "{ wasm: window.CLUTCH_WASM, still: M === 'clan', onZoom:")
_aw("if (t !== this.abT_) { a.close(); return; } this.abA_ = a;", "if (t !== this.abT_) { a.close(); return; } if (M === 'clan' && !a.info.pic && !this.abPrem_()) { a.close(); throw { code: 'no_prem' }; } this.abA_ = a;")
_aw("this.setState({ abO: false, abSt: '' }); this.showToast(this.ABE[x && x.code] || this.ABE.broken); })", "this.setState({ abO: false, abSt: '' }); this.showToast(this.ABE[x && x.code] || this.ABE.broken); if (x && x.code === 'no_prem') this.later_(() => this.prOpen(), 500); })")
_aw("return this.abSend_(r.bytes); })", "return this.abSend_(r.bytes, s.abM === 'clan'); })")
_aw("this.setState({ abI: r.id, bEq: 1000 + r.id });", "if (s.abM === 'clan') { this.clLoad_(this.state.clId); this.clLoadList_(''); } else this.setState({ abI: r.id, bEq: 1000 + r.id });")
_aw("this.showToast('Баннер стоит, его видят все'); })", "this.showToast(s.abM === 'clan' ? 'Баннер клана стоит, его видят все' : 'Баннер стоит, его видят все'); })")
_aw("v.abSub = 'Своё видео или гифка, до 6 секунд';", "const cM = s.abM === 'clan', cC = s.clV && s.clV.clan, cA = cM && cC && cC.av > 0; v.abTtl = cM ? 'Баннер клана' : 'Анимированный баннер'; v.abPhD = cM ? 'flex' : 'none'; v.abViD = cM && !prem ? 'none' : 'flex'; v.abSub = cM ? (prem ? 'Фото, видео или гифка' : 'Своё фото на фон клана') : 'Своё видео или гифка, до 6 секунд'; v.abIni = cM ? (cC ? cC.tag : '') : (s.nick || '?')[0].toUpperCase(); v.abIniF = cM ? '17px' : '30px'; v.abAv = cM ? (cA ? cC.img || '/api/av/c' + cC.id + '?v=' + cC.av : '') : s.avUrl || ''; v.abAvD = (cM ? cA : !!s.avUrl) ? 'block' : 'none';")
_aw("v.abWkT = s.abSt === 'send' ? 'Отправляем…' : 'Готовим баннер';", "v.abWkT = s.abSt === 'send' ? 'Отправляем…' : 'Готовим баннер'; v.clbFile = this.clbFile;")

JS_ADD = JS_ADD + r"""
/* ---------- clans: deputies, the week, the banner, invitations ---------- */
clRole_(r) { return r === 'leader' ? 'Лидер' : r === 'deputy' ? 'Заместитель' : 'Участник'; }
clHelp_(r) { return r === 'leader' || r === 'deputy'; }
clBn_(c) { return c && this.bnIs_(c.bn) ? c.bn : -1; }
clBnI_(c) { const b = this.clBn_(c); return { bnI: b >= 0 ? this.BN[b][0] : '', bnD: b >= 0 ? 'block' : 'none', bnP: (this.BFOC[b] || 50) + '%' }; }
clvS0G = () => { if (!this.state.clvW) return; this.click(); this.setState({ clvW: false }); };
clvS1G = () => { if (this.state.clvW) return; this.click(); this.setState({ clvW: true }); };
clWork_(v, V, on) { const f = this.fmt.bind(this); v.clvS0G = this.clvS0G; v.clvS1G = this.clvS1G; [[0, !this.state.clvW], [1, this.state.clvW]].forEach(x => { const k = 'clvS' + x[0]; v[k + 'Bd'] = x[1] ? '#FF7A33' : 'rgba(255,255,255,0.10)'; v[k + 'Bg'] = x[1] ? 'rgba(255,85,0,0.16)' : 'rgba(255,255,255,0.03)'; v[k + 'C'] = x[1] ? '#FFFFFF' : 'rgba(255,255,255,0.55)'; });
  v.clvWL = []; v.clvWa = v.clvWb = v.clvWc = v.clvWs = ''; v.clvWaC = v.clvWbC = v.clvWcC = '#FFFFFF'; if (!on) return;
  const W = V.work, sg = (n) => (n > 0 ? '+' : n < 0 ? '−' : '') + f(Math.abs(n)), L = V.members.map(m => ({ m, w: W[m.key] || { d: 0, n: 0, w: 0, last: 0 } })).sort((a, b) => (b.w.n > 0) - (a.w.n > 0) || b.w.d - a.w.d || b.w.n - a.w.n || b.w.last - a.w.last), T = L.reduce((a, x) => [a[0] + x.w.d, a[1] + x.w.n, a[2] + (x.w.n > 0 ? 1 : 0)], [0, 0, 0]), LOGO = '/_blob/dadc7e09f421ca78c354b6ee3d7a2775';
  v.clvWa = sg(T[0]); v.clvWaC = T[0] > 0 ? '#2BD46A' : T[0] < 0 ? '#FF6B72' : '#FFFFFF'; v.clvWb = f(T[1]); v.clvWc = T[2] + ' из ' + L.length; const D = new Date((V.week || Date.now()) + 36e5 * 12); v.clvWs = 'С понедельника, ' + D.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' }) + '. Считаются обе лиги, калибровка без ELO';
  v.clvWL = L.map((x, i) => { const w = x.w, m = x.m, you = m.key === (V.me && V.me.key), days = w.last ? Math.floor((Date.now() - w.last) / 864e5) : -1, idle = !w.n && (days < 0 || days >= 7), top = i < 3 && w.d > 0;
    return { rank: String(i + 1), rc: top ? ['#FFC53D', '#D8DEE9', '#E0915A'][i] : 'rgba(255,255,255,0.4)', av: m.av ? '/api/av/' + m.key : LOGO, avOp: m.av ? 1 : 0.35, name: m.nick, nc: m.nc ? 'nc nc-' + m.nc : '',
      sub: w.n ? f(w.n) + ' ' + this.plural_(w.n, 'матч', 'матча', 'матчей') + ' · ' + f(w.w) + ' ' + this.plural_(w.w, 'победа', 'победы', 'побед') : days < 0 ? 'Ещё не сыграл ни одного матча' : days >= 1 ? 'Не играет ' + days + ' ' + this.plural_(days, 'день', 'дня', 'дней') : 'На этой неделе не играл', sc: idle ? '#FF6B72' : 'rgba(255,255,255,0.5)',
      d: w.n ? sg(w.d) : '—', dc: !w.n ? 'rgba(255,255,255,0.35)' : w.d > 0 ? '#2BD46A' : w.d < 0 ? '#FF6B72' : '#FFFFFF', go: () => { if (you) { this.click(); this.showToast('Это ты'); } else if (/^u/.test(m.key)) this.plPfOpen(m.key); },
      bg: you ? 'linear-gradient(120deg, rgba(255,85,0,0.14), rgba(255,255,255,0.02) 60%)' : 'linear-gradient(180deg, rgba(255,255,255,0.055), rgba(255,255,255,0.02))', bd: you ? 'rgba(255,122,51,0.4)' : 'rgba(255,255,255,0.08)' }; }); }
claDep = () => { const s = this.state; if (this.clBusy_ || !s.clV) return; const m = s.clV.members.find(x => x.key === s.clA); if (!m) return; this.click(); const on = m.role !== 'deputy'; this.clMember_(on ? 'dep' : 'undep', s.clA, on ? m.nick + ' теперь заместитель' : m.nick + ' больше не заместитель'); };
clbX = () => { if (this.sure_('clb', 'Убрать баннер клана? Нажми ещё раз')) this.clSet_('bn', -1, 'Баннер убран'); };
/* the page «Позвать в клан» */
cliOpen = () => { this.click(); this.swipe(); this.setState({ cli: true, cliQ: '', cliR: [] }); if (!this.state.cliU) this.cliLoad_(false); };
cliClose = () => { this.swipe(); this.setState({ cli: false }); };
cliLoad_(reset) { this.srv_('clan/link', { reset }).then(r => { if (!r || !r.ok) { this.clErr_(r); return; } this.setState({ cliU: r.link }); if (reset) this.showToast('Готово: старая ссылка больше не работает'); }); }
cliNew = () => { if (this.sure_('cli', 'Старая ссылка перестанет работать. Нажми ещё раз')) { this.click(); this.cliLoad_(true); } };
cliCopy = () => { const l = this.state.cliU; if (!l) return; this.click(); this.copy_(l, 'Ссылка скопирована'); };
cliShare = () => { const s = this.state, l = s.cliU, c = s.myClan; if (!l || !c) return; this.click(); const u = 'https://t.me/share/url?url=' + encodeURIComponent(l) + '&text=' + encodeURIComponent('Залетай в клан [' + c.tag + '] ' + c.name + ' на Clutch Faceit'); if (this.openLink_) this.openLink_(u); else window.open(u, '_blank'); };
cliIn = (e) => { const q = String(e.target.value || '').slice(0, 20); this.setState({ cliQ: q }); clearTimeout(this.cliT_); const t = q.trim(); if (t.length < 2) { this.setState({ cliR: [] }); return; }
  this.cliT_ = setTimeout(() => this.srv_('search?q=' + encodeURIComponent(t)).then(r => { if (!r || !r.ok || this.state.cliQ.trim() !== t) return; this.setState({ cliR: this.takePlayers_ ? this.takePlayers_(r.players) : [] }); }), 300); };
clCall_(k) { if (this.clBusy_ || this.state.clInvd[k]) return; this.clBusy_ = true; this.click(); this.srv_('clan/invite', { key: k }).then(r => { this.clBusy_ = false; const done = r && (r.ok || r.error === 'inv_waits'); if (done) this.setState({ clInvd: Object.assign({}, this.state.clInvd, { [k]: 1 }) }); if (!r || !r.ok) { this.clErr_(r); return; }
  this.beep(660, 990, 0.12, 0.05, 'triangle'); this.showToast(r.joined ? 'Игрок сам просился, теперь он в клане' : 'Приглашение отправлено'); if (r.joined) this.clLoad_(this.state.myClan ? this.state.myClan.id : this.state.clId); }); }
clAns_(id, yes) { if (this.clBusy_) return; this.clBusy_ = true; this.click(); this.srv_('clan/answer', { id, yes }).then(r => { this.clBusy_ = false; const gone = r && (r.ok || r.error === 'no_inv' || r.error === 'no_clan'); if (gone) this.setState({ clInv: (this.state.clInv || []).filter(x => x.id !== id) }); if (!r || !r.ok) { this.clErr_(r); return; }
  this.showToast(yes ? 'Ты вступил в ' + r.clan : 'Приглашение отклонено'); if (yes) { this.beep(660, 990, 0.15, 0.05, 'triangle'); this.setState({ clInv: [] }); this.clOpen_(id); this.clLoadList_(''); } }); }
"""
RENDER_FN = RENDER_FN + r"""
cln2Vals(s) { const v = {}, f = this.fmt.bind(this), V = s.clV, c = V && V.clan, me = (V && V.me) || {}, lead = me.role === 'leader', MC = s.myClan, help = MC && this.clHelp_(s.myClR), LOGO = '/_blob/dadc7e09f421ca78c354b6ee3d7a2775';
  ['cliOpen', 'cliClose', 'cliNew', 'cliCopy', 'cliShare', 'cliIn'].forEach(k => { v[k] = this[k]; });
  /* the editor: the banner. The picture is loaded only while the editor is open. */
  const b = this.clBn_(c), on = s.cle && lead, pr = this.abPrem_(), sX = s.cf2 === 'clb'; v.clbI = on && b >= 0 ? (pr ? this.bnA_(b) : this.BN[b][0]) : ''; v.clbID = b >= 0 ? 'block' : 'none';
  v.clbS = pr ? 'Своё фото, видео до 6 секунд или гифка' : 'Фото бесплатно, видео и гифка с Premium'; v.clbP = pr ? 'flex' : 'none'; v.clbNoP = pr ? 'none' : 'flex'; v.clbX = this.clbX; v.clbXD = b >= 0 ? 'block' : 'none'; v.clbXL = sX ? 'ТОЧНО УБРАТЬ?' : 'УБРАТЬ БАННЕР'; v.clbXC = sX ? '#FF6B72' : 'rgba(255,255,255,0.5)';
  /* who calls me */
  const IV = MC ? [] : (s.clInv || []); v.clfIvD = IV.length ? 'flex' : 'none'; v.clfIv = IV.map(n => Object.assign(this.clItem_(n, false), { sub: (n.by ? n.by + ' зовёт' : 'По ссылке клана') + ' · ' + n.members + '/' + n.slots + ' · #' + n.rank, go: (e) => { if (!this.inBtn_(e)) this.clOpen_(n.id); }, ok: () => this.clAns_(n.id, true), no: () => this.clAns_(n.id, false) }));
  /* calling people */
  v.cliX = s.cli ? '0%' : '105%'; v.cliPe = s.cli ? 'auto' : 'none'; v.cliSub = MC ? '[' + MC.tag + '] ' + MC.name + ' · ' + MC.members + ' из ' + MC.slots : ''; v.cliL = s.cliU ? s.cliU.replace('https://', '') : 'Загружаем ссылку…'; v.cliO = s.cliU ? 1 : 0.45; const nw = s.cf2 === 'cli'; v.cliNewL = nw ? 'ТОЧНО?' : 'НОВАЯ ССЫЛКА'; v.cliNewC = nw ? '#FFC53D' : '#FFFFFF'; v.cliQ = s.cliQ;
  const q = s.cliQ.trim(), srch = q.length > 1, F = !s.cli ? [] : (srch ? s.cliR : (s.frL || [])).filter(k => /^u/.test(k)).map(k => (this.RU || {})[k]).filter(u => u && (srch || !u.ct)).slice(0, srch ? 8 : 30);
  v.cliH = srch ? (F.length ? 'Нашли:' : 'Никого не нашли') : F.length ? 'Друзья без клана:' : 'Введи хотя бы 2 символа';
  v.cliPL = F.map(u => { const sent = s.clInvd[u.key], inC = !!u.ct; return { av: u.av ? '/api/av/' + u.key : LOGO, avOp: u.av ? 1 : 0.35, name: u.nick, nc: u.nc ? 'nc nc-' + u.nc : '', sub: inC ? 'В клане [' + u.ct + ']' : (u.played || 0) < 10 ? 'Калибровка' : f(u.elo) + ' ELO · уровень ' + this.lvOf_(u.elo), lbl: inC ? 'В КЛАНЕ' : sent ? 'ПОЗВАЛИ ✓' : 'ПОЗВАТЬ', bg: inC || sent ? 'transparent' : 'linear-gradient(180deg, #FF7A33, #FF5500)', fg: sent ? '#2BD46A' : inC ? 'rgba(255,255,255,0.4)' : '#0B0B0C', b: sent ? '1px solid rgba(43,212,106,0.5)' : inC ? '1px solid rgba(255,255,255,0.10)' : '0', call: () => { if (!inC) this.clCall_(u.key); }, go: (e) => { if (!this.inBtn_(e)) this.plPfOpen(u.key); } }; });
  /* another player's page */
  const r = String(s.pf || ''), u = /^u/.test(r) ? (this.RU || {})[r] : null, sent = s.clInvd[r]; v.pfClD = u && help && !u.ct && !s.pfBl ? 'flex' : 'none'; v.pfClL = sent ? 'ПОЗВАЛИ В КЛАН, ЖДЁМ ОТВЕТА' : 'ПОЗВАТЬ В [' + (MC ? MC.tag : '') + ']'; v.pfClC = sent ? '#2BD46A' : '#FFFFFF'; v.pfClB = sent ? 'rgba(43,212,106,0.45)' : 'rgba(255,122,51,0.45)'; v.pfClGo = () => { if (r) this.clCall_(r); };
  return v; }
"""
RENDER_ADD = RENDER_ADD + " ...this.cln2Vals(s),"
# the design canvas has no server: answers for the new questions
_aw("  if (path === 'clan/list') {", "  if (path === 'clan/link') return done({ ok: true, link: 'https://t.me/clutchfaceit_bot?start=clan_DEMO1234' });\n  if (path === 'clan/invite') return done({ ok: true, joined: false });\n  if (path === 'clan/answer') return done({ ok: false, error: 'no_inv' });\n  if (path === 'clan/list') {")
_aw("if (b.act === 'kick' && m) {", "if ((b.act === 'dep' || b.act === 'undep') && m) { m.role = b.act === 'dep' ? 'deputy' : 'member'; return done({ ok: true }); }\n    if (b.act === 'kick' && m) {")
_aw("if (f === 'descr') c.descr = String(v || '').slice(0, 120); else if (f === 'open')", "if (f === 'descr') c.descr = String(v || '').slice(0, 120); else if (f === 'bn') c.bn = Number(v); else if (f === 'open')")
_aw("return { id: c.id, name: c.name, tag: c.tag, color: c.color, av: c.av, img: c.img,", "return { bn: c.bn == null ? -1 : c.bn, id: c.id, name: c.name, tag: c.tag, color: c.color, av: c.av, img: c.img,")
_aw("me: { key: 'u1', role: my ? my.role : '',", "week: Date.now() - 2 * 864e5, work: my ? Object.fromEntries(c.mem.map((m, i) => [m.key, { d: i % 4 === 3 ? 0 : 96 - i * 23, n: i % 4 === 3 ? 0 : 9 - i % 6, w: i % 4 === 3 ? 0 : 5 - i % 4, last: Date.now() - i * 864e5 * 1.7 }])) : null, me: { key: 'u1', role: my ? my.role : '',")

def CLN2_PATCH(s):
    """The rows of the rating's tab «Кланы» stand in the screen itself, not in the overlays."""
    a = f'<button type="button" onClick="{H("claLead")}"'; assert s.count(a) == 1  # the leader's sheet: after «Открыть профиль»
    s = s.replace(a, f'<button type="button" onClick="{H("claDep")}" style="{BTN2}; height: 52px">{H("claDepL")}</button>\n' + a, 1)
    a = CL_RROW[:CL_RROW.index('>') + 1]; assert s.count(a) == 1, s.count(a)
    s = s.replace(a, a.replace('position: relative;', 'position: relative; isolation: isolate;', 1) + _C2_BG("c", -1), 1)
    # the podium: the banner at the top of the card; «Место клана»: behind it
    for i in range(3):
        a = f'<button type="button" class="podf" onClick="{H(f"cp{i}Go")}"'; assert s.count(a) == 1; e = s.index('>', s.index(a)) + 1
        s = s[:e] + f'<img src="{H(f"cp{i}BnI")}" alt="" style="display: {H(f"cp{i}BnD")}; position: absolute; left: 0; top: 0; width: 100%; height: 62%; object-fit: cover; object-position: {H(f"cp{i}BnP")} center; opacity: 0.7; -webkit-mask-image: linear-gradient(180deg, #000 35%, transparent); mask-image: linear-gradient(180deg, #000 35%, transparent)">' + s[e:]
    a = f'<span aria-hidden="true" style="position: absolute; right: -8px; bottom: -26px;'; i = s.index(H("rtpBg")); k = s.rindex('<span aria-hidden="true"', 0, i)
    s = s[:k] + f'<img src="{H("rtpBnI")}" alt="" style="display: {H("rtpBnD")}; position: absolute; right: 0; top: 0; width: 80%; height: 100%; object-fit: cover; object-position: {H("rtpBnP")} center; opacity: 0.32; -webkit-mask-image: linear-gradient(90deg, transparent, #000 75%); mask-image: linear-gradient(90deg, transparent, #000 75%)">' + s[k:]
    # the big cup of the rating lay over «КЛАНЫ» and caught the taps on its upper half
    a = 'viewBox="0 0 190 170" aria-hidden="true" style="position: absolute; right: -6px; top: -8px">'; assert s.count(a) == 1
    return s.replace(a, a.replace('top: -8px">', 'top: -8px; pointer-events: none">'), 1)
