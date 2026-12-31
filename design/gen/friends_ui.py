# Friends screen (search by nick / ID) + other player's profile. Exec'd at the end of play_ui.py.
import math as _fm, json as _fj

FU_GL = "background: linear-gradient(180deg, rgba(255,255,255,0.07), rgba(255,255,255,0.02)); border: 1px solid rgba(255,255,255,0.10); border-radius: 22px; box-shadow: inset 0 1px 0 rgba(255,255,255,0.10); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); box-sizing: border-box"
FU_BACK = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"></path></svg>'
FU_SEARCH = '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="2.2"></circle><path d="M15.5 15.5l5 5" stroke="rgba(255,255,255,0.55)" stroke-width="2.4" stroke-linecap="round"></path></svg>'
FU_CLR = '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="rgba(255,255,255,0.7)" stroke-width="2.4" stroke-linecap="round"></path></svg>'
FU_CHEV = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"></path></svg>'
FU_COPY = '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2.5" fill="none" stroke="#8E8E95" stroke-width="2"></rect><path d="M16 5.5V5a1.5 1.5 0 0 0-1.5-1.5h-9A1.5 1.5 0 0 0 4 5v9a1.5 1.5 0 0 0 1.5 1.5h.5" fill="none" stroke="#8E8E95" stroke-width="2"></path></svg>'
FU_PEOPLE = '<svg width="44" height="44" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.5" fill="#3A3A42"></circle><path d="M2.5 20c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5z" fill="#3A3A42"></path><circle cx="17" cy="9" r="2.8" fill="#2A2A30"></circle><path d="M14.8 14.2c.7-.2 1.4-.3 2.2-.3 2.9 0 5 2.4 5 5.6v.5h-4.6" fill="#2A2A30"></path></svg>'
FU_TARGET = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="#FF7A33" stroke-width="2"></circle><circle cx="12" cy="12" r="3" fill="none" stroke="#FF7A33" stroke-width="2"></circle></svg>'

def fu_hex(r, c=32):
    return " ".join(f"{c+r*_fm.cos(_fm.radians(-90+60*k)):.2f},{c+r*_fm.sin(_fm.radians(-90+60*k)):.2f}" for k in range(6))

def fu_level(p, size=64):
    # 3D level hexagon (same build as the profile badge), colours from holes
    return f'''<div style="position: relative; width: {size}px; height: {size}px; flex-shrink: 0"><svg width="{size}" height="{size}" viewBox="0 0 64 64" aria-hidden="true" style="filter: drop-shadow(0 0 8px {H(p+"Gl")})"><defs><linearGradient id="fuhbo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E2E34"></stop><stop offset="1" stop-color="#09090A"></stop></linearGradient><linearGradient id="fuhbb" x1="0.15" y1="0" x2="0.85" y2="1"><stop offset="0" stop-color="{H(p+"Lt")}"></stop><stop offset="0.45" stop-color="{H(p+"Md")}"></stop><stop offset="1" stop-color="{H(p+"Dk")}"></stop></linearGradient><radialGradient id="fuhbf" cx="0.5" cy="0.4" r="0.6"><stop offset="0" stop-color="#24242A"></stop><stop offset="1" stop-color="#0A0A0C"></stop></radialGradient></defs><polygon points="{fu_hex(31)}" fill="url(#fuhbo)"></polygon><polygon points="{fu_hex(27)}" fill="url(#fuhbb)"></polygon><polygon points="{fu_hex(23)}" fill="#0A0A0C"></polygon><polygon points="{fu_hex(21)}" fill="url(#fuhbf)" stroke="rgba(255,255,255,0.10)" stroke-width="0.8"></polygon></svg>
<span style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; {FC}; font-size: 22px; font-weight: 700; color: {H(p+"Md")}; text-shadow: 0 0 10px {H(p+"Gl")}">{H(p+"N")}</span></div>'''

def fu_row(p):
    return f'''<div style="display: {H(p+"D")}; align-items: center; gap: 10px; min-height: 62px">
<button type="button" onClick="{H(p+"Op")}" style="flex: 1 1 0; min-width: 0; display: flex; align-items: center; gap: 14px; border: 0; background: transparent; padding: 0; text-align: left; font-family: inherit"><span style="position: relative; width: 44px; height: 44px; flex-shrink: 0; display: block">{qav(44,12)}<img src="{H(p+"Av")}" alt="" style="display: {H(p+"AvD")}; position: absolute; inset: 0; width: 44px; height: 44px; border-radius: 12px; object-fit: cover"></span>
<span style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 3px"><span style="{FC}; font-size: 16px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis"><span class="{H(p+"TNc")}" style="display: {H(p+"TD")}; color: {H(p+"TC")}">[{H(p+"T")}] </span>{H(p+"N")}</span>
<span style="display: flex; align-items: center; gap: 6px; font-size: 12.5px; color: rgba(255,255,255,0.42); white-space: nowrap; overflow: hidden"><span style="display: {H(p+"SD")}; width: 7px; height: 7px; border-radius: 50%; background: {H(p+"SC")}; flex-shrink: 0"></span><span style="color: {H(p+"STC")}">{H(p+"S")}</span><span>· #{H(p+"Id")}</span></span></span></button>
<button type="button" onClick="{H(p+"Iv")}" style="display: {H(p+"IvD")}; height: 32px; padding: 0 12px; border-radius: 10px; border: {H(p+"IvBd")}; background: {H(p+"IvB")}; color: {H(p+"IvF")}; {FC}; font-size: 11px; font-weight: 700; letter-spacing: 1px; white-space: nowrap; flex-shrink: 0">{H(p+"IvL")}</button>
<button type="button" onClick="{H(p+"Op")}" aria-label="Открыть профиль" style="width: 28px; height: 44px; border: 0; background: transparent; padding: 0; display: flex; align-items: center; justify-content: center; flex-shrink: 0">{FU_CHEV}</button></div>'''

def fu_sec(lab, cnt, disp):
    return f'''<div style="display: {H(disp)}; align-items: center; justify-content: space-between; margin-top: 8px"><span style="{FC}; font-size: 13px; font-weight: 700; letter-spacing: 3px; color: rgba(255,255,255,0.55)">{H(lab)}</span><span style="{FC}; font-size: 15px; font-weight: 700; color: #FF7A33">{H(cnt)}</span></div>'''

FU_NA, FU_NB, FU_NR = 12, 8, 6
FU_X = '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="rgba(255,255,255,0.75)" stroke-width="2.6" stroke-linecap="round"></path></svg>'
FU_OK = '<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#0B0B0C" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"></path></svg>'

def fu_req(j):
    p = f"fqr{j}"
    return f'''<div style="display: {H(p+"D")}; align-items: center; gap: 10px; padding: 10px 10px 10px 12px; border-radius: 18px; background: linear-gradient(135deg, rgba(255,85,0,0.14), rgba(255,85,0,0.03)); border: 1px solid rgba(255,122,51,0.35); animation: frReqIn .5s cubic-bezier(.2,.9,.3,1.25) {j * 0.07:.2f}s both">
<button type="button" onClick="{H(p+"Op")}" style="flex: 1 1 0; min-width: 0; display: flex; align-items: center; gap: 12px; border: 0; background: transparent; padding: 0; text-align: left; font-family: inherit"><span style="position: relative; width: 44px; height: 44px; flex-shrink: 0; display: block">{qav(44,12)}<img src="{H(p+"Av")}" alt="" style="display: {H(p+"AvD")}; position: absolute; inset: 0; width: 44px; height: 44px; border-radius: 12px; object-fit: cover"></span>
<span style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 3px"><span style="{FC}; font-size: 15px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis"><span class="{H(p+"TNc")}" style="display: {H(p+"TD")}; color: {H(p+"TC")}">[{H(p+"T")}] </span>{H(p+"N")}</span>
<span style="font-size: 12px; color: #FF9A5C; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">ID {H(p+"Id")}</span></span></button>
<button type="button" onClick="{H(p+"Ac")}" aria-label="Принять заявку" style="height: 36px; padding: 0 11px; border-radius: 11px; border: 0; background: linear-gradient(180deg, #3BE07A, #22B85A); color: #0B0B0C; {FC}; font-size: 11px; font-weight: 700; letter-spacing: 0.8px; display: flex; align-items: center; gap: 5px; flex-shrink: 0; box-shadow: 0 6px 16px rgba(43,212,106,0.25)">{FU_OK}ПРИНЯТЬ</button>
<button type="button" onClick="{H(p+"Dc")}" aria-label="Отклонить заявку" style="width: 36px; height: 36px; border-radius: 11px; border: 1px solid rgba(255,255,255,0.14); background: rgba(255,255,255,0.04); display: flex; align-items: center; justify-content: center; padding: 0; flex-shrink: 0">{FU_X}</button></div>'''

FRIENDS = overlay("fqX", "fqPe", 57, f'''<div style="display: flex; align-items: center; gap: 12px"><button type="button" onClick="{H("plFrClose")}" aria-label="Назад" style="width: 44px; height: 44px; border-radius: 13px; {FU_GL}; border-radius: 13px; display: flex; align-items: center; justify-content: center; padding: 0; flex-shrink: 0">{FU_BACK}</button>
<div style="display: flex; flex-direction: column; gap: 2px; min-width: 0"><span style="{RU}; font-size: 24px; line-height: 1.1; color: #FFFFFF">Друзья</span><span style="font-size: 13px; color: rgba(255,255,255,0.5); white-space: nowrap">{H("fqSub")}</span></div></div>
<label style="position: relative; display: flex; align-items: center; gap: 12px; height: 54px; padding: 0 14px 0 18px; border-radius: 18px; border: 1px solid {H("fqBd")}; background: rgba(255,255,255,0.03); transition: border-color 0.25s ease">{FU_SEARCH}<input type="text" value="{H("frQ")}" onChange="{H("plFrQ")}" placeholder="Поиск по нику или ID игрока" aria-label="Поиск по нику или ID игрока" style="flex-grow: 1; min-width: 0; height: 100%; border: 0; outline: none; background: transparent; color: #FFFFFF; font-size: 15px; font-family: inherit">
<button type="button" onClick="{H("plFrClr")}" aria-label="Очистить поиск" style="display: {H("fqClrD")}; width: 28px; height: 28px; border-radius: 50%; border: 0; background: rgba(255,255,255,0.10); align-items: center; justify-content: center; padding: 0; flex-shrink: 0">{FU_CLR}</button></label>
<style>
@keyframes frReqIn {{ 0% {{ opacity: 0; transform: translateY(14px) scale(.96); }} 100% {{ opacity: 1; transform: none; }} }}
@keyframes frBdg {{ 0%, 100% {{ transform: scale(1); box-shadow: 0 0 0 2px #0B0B0C, 0 0 0 0 rgba(255,59,69,0.55); }} 50% {{ transform: scale(1.08); box-shadow: 0 0 0 2px #0B0B0C, 0 0 0 7px rgba(255,59,69,0); }} }}
</style>
{fu_sec("fqHR","fqCR","fqSRD")}
<div style="display: flex; flex-direction: column; gap: 8px">{"".join(fu_req(j) for j in range(FU_NR))}</div>
{fu_sec("fqH1","fqC1","fqS1D")}
<div style="display: flex; flex-direction: column; gap: 6px">{"".join(fu_row(f"fqa{j}") for j in range(FU_NA))}</div>
<div style="display: {H("fqNoFr")}; flex-direction: column; align-items: center; gap: 8px; padding: 40px 10px; text-align: center">{FU_PEOPLE}<span style="{FC}; font-size: 17px; font-weight: 700; color: rgba(255,255,255,0.6)">Пока нет друзей</span><span style="font-size: 13px; line-height: 1.5; color: rgba(255,255,255,0.4)">Найди игрока по нику или ID и добавь его в друзья</span></div>
{fu_sec("fqH2","fqC2","fqS2D")}
<div style="display: flex; flex-direction: column; gap: 6px">{"".join(fu_row(f"fqb{j}") for j in range(FU_NB))}</div>
<div style="display: {H("fqED")}; flex-direction: column; align-items: center; gap: 8px; padding: 40px 10px; text-align: center">{FU_PEOPLE}<span style="{FC}; font-size: 17px; font-weight: 700; color: rgba(255,255,255,0.6)">Никого не нашли</span><span style="font-size: 13px; line-height: 1.5; color: rgba(255,255,255,0.4)">Проверь ник или ID игрока</span></div>''')

def fu_tile(val, lab):
    return f'<div style="{FU_GL}; padding: 12px 6px; display: flex; flex-direction: column; align-items: center; gap: 3px"><span style="{FC}; font-size: 20px; font-weight: 700; color: #FFFFFF">{H(val)}</span><span style="font-size: 11px; color: #8E8E95; letter-spacing: 0.5px">{lab}</span></div>'

def fu_match(j):
    p = f"pm{j}"
    return f'''<div style="display: flex; align-items: center; gap: 12px; padding: 12px 14px; {"border-top: 1px solid rgba(255,255,255,0.06)" if j else ""}"><span style="width: 34px; height: 34px; border-radius: 10px; background: {H(p+"RB")}; display: flex; align-items: center; justify-content: center; {FC}; font-size: 15px; font-weight: 700; color: {H(p+"RC")}; flex-shrink: 0">{H(p+"R")}</span>
<div style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 2px"><span style="{FC}; font-size: 15px; font-weight: 700; color: #FFFFFF">{H(p+"Map")}</span><span style="font-size: 12px; color: rgba(255,255,255,0.45)">{H(p+"Kd")} · {H(p+"T")}</span></div>
<div style="display: flex; flex-direction: column; align-items: flex-end; gap: 2px"><span style="{FC}; font-size: 15px; font-weight: 700; color: #FFFFFF">{H(p+"Sc")}</span><span style="{FC}; font-size: 12px; font-weight: 700; color: {H(p+"EC")}">{H(p+"E")} ELO</span></div></div>'''

PROFILE = overlay("pfX", "pfPe", 58, f'''<div style="display: flex; align-items: center; gap: 12px"><button type="button" onClick="{H("plPfClose")}" aria-label="Назад" style="width: 44px; height: 44px; border-radius: 13px; {FU_GL}; border-radius: 13px; display: flex; align-items: center; justify-content: center; padding: 0; flex-shrink: 0">{FU_BACK}</button>
<span style="{RU}; font-size: 22px; line-height: 1.1; color: #FFFFFF">Профиль игрока</span></div>
<div style="border-radius: 26px; overflow: hidden; background: #141416; border: 1px solid rgba(255,255,255,0.12); box-shadow: inset 0 1px 0 rgba(255,255,255,0.12), 0 14px 40px rgba(0,0,0,0.45)">
<div style="height: 110px; position: relative; overflow: hidden; background: radial-gradient(circle at 85% 15%, rgba(255,85,0,0.55), rgba(255,85,0,0) 55%), linear-gradient(135deg, #2A1206, #0F0F11 70%)">
<img src="{LOGO}" alt="" style="position: absolute; right: -24px; top: -30px; width: 170px; height: 170px; mix-blend-mode: screen; opacity: 0.13"><img src="{H("pfBan")}" alt="" style="position: absolute; left: 0; top: 0; width: 100%; height: 132px; object-fit: cover; object-position: {H("pfBanPos")} center; transform: scale(1.04); transform-origin: {H("pfBanPos")} center; -webkit-mask-image: linear-gradient(180deg, #000 55%, transparent); mask-image: linear-gradient(180deg, #000 55%, transparent); opacity: {H("pfBanOp")}">
<div style="position: absolute; left: 0; right: 0; bottom: 0; height: 44px; background: linear-gradient(180deg, rgba(20,20,22,0), #141416)"></div></div>
<div style="position: relative; display: flex; align-items: flex-end; gap: {H("pfGap")}; padding: 0 12px 16px {H("pfPL")}; margin-top: -48px">
<div style="position: relative; width: 88px; height: 88px; flex-shrink: 0">
<div style="position: relative; width: 88px; height: 88px; box-sizing: border-box; border-radius: 20px; border: 3px solid #FF5500; overflow: hidden; box-shadow: 0 0 0 4px #141416; background: #0B0B0C; display: flex; align-items: center; justify-content: center">{qinner(82)}<img src="{H("pfAv")}" alt="" style="display: {H("pfAvD")}; position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover"></div>
<img src="{H("pfFr")}" alt="" style="position: absolute; left: {H("pfFrL")}; top: {H("pfFrT")}; width: {H("pfFrW")}; height: {H("pfFrW")}; pointer-events: none; opacity: {H("pfFrOp")}; z-index: 2"><div style="position: absolute; right: -5px; bottom: -5px; width: 18px; height: 18px; border-radius: 50%; background: {H("pfDot")}; border: 3px solid #141416; z-index: 3"></div></div>
<div style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; padding-bottom: 2px">
<div style="{FC}; font-size: 21px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis"><span class="{H("pfTNc")}" style="display: {H("pfTD")}; color: {H("pfTC")}">[{H("pfT")}] </span>{H("pfN")}</div>
<div style="display: flex; align-items: center; gap: 2px; font-size: 12px; letter-spacing: 0.5px; color: #8E8E95; white-space: nowrap">ID {H("pfId")}<button type="button" onClick="{H("plPfCopy")}" aria-label="Скопировать ID" style="width: 32px; height: 28px; border: 0; background: transparent; display: flex; align-items: center; justify-content: center; padding: 0">{FU_COPY}</button></div>
<div style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: {H("pfStC")}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("pfSt")}</div></div>
<div role="img" aria-label="{H("pfLvA")}" style="display: flex; flex-direction: column; align-items: center; gap: 2px; flex-shrink: 0; width: 72px">{fu_level("pfh")}<span style="font-size: 10px; font-weight: 800; letter-spacing: 0.2px; color: #A8A8AE; margin-top: 2px">{H("pfLvL")}</span></div>
</div></div>
<div style="display: flex; gap: 10px"><button type="button" onClick="{H("plPfA1")}" style="flex: 1.4 1 0; min-width: 0; height: 52px; border-radius: 14px; border: {H("pfA1Bd")}; background: {H("pfA1B")}; color: {H("pfA1F")}; {FC}; font-size: 14px; font-weight: 700; letter-spacing: 1.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; padding: 0 10px">{H("pfA1L")}</button>
<button type="button" onClick="{H("plPfA2")}" style="display: {H("pfA2D")}; flex: 1 1 0; min-width: 0; height: 52px; border-radius: 14px; border: 1px solid rgba(255,255,255,0.14); background: transparent; color: {H("pfA2F")}; {FC}; font-size: 13px; font-weight: 700; letter-spacing: 1px; white-space: nowrap; padding: 0 10px">{H("pfA2L")}</button></div>
<div style="{FU_GL}; padding: 14px 16px; display: flex; flex-direction: column; gap: 10px">
<div style="display: flex; align-items: flex-end; justify-content: space-between"><div style="display: flex; flex-direction: column; gap: 2px"><span style="{FC}; font-size: 11px; font-weight: 700; letter-spacing: 2.5px; color: rgba(255,255,255,0.5)">ELO</span><span style="{SA}; font-size: 40px; line-height: 0.95; color: #FFFFFF">{H("pfElo")}</span></div><span style="{FC}; font-size: 14px; font-weight: 700; color: {H("pfhMd")}">{H("pfLvT")}</span></div>
<div style="height: 6px; border-radius: 3px; background: rgba(255,255,255,0.10); overflow: hidden"><div style="width: {H("pfBarW")}; height: 100%; border-radius: 3px; background: linear-gradient(90deg, #FF5500, #FFC53D)"></div></div>
<span style="font-size: 12.5px; color: #A8A8AE">{H("pfBarT")}</span></div>
<div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px">{fu_tile("pfMt","Матчи")}{fu_tile("pfWr","Винрейт")}{fu_tile("pfAvg","AVG")}{fu_tile("pfKd","K/D")}</div>
<div style="display: flex; align-items: center; justify-content: space-between"><span style="{FC}; font-size: 16px; font-weight: 700; color: #FFFFFF">Последние матчи</span></div>
<div style="{FU_GL}; padding: 2px 0; display: {H("pfMD")}; flex-direction: column">{"".join(fu_match(j) for j in range(5))}</div>
<div style="{FU_GL}; display: {H("pfNoMD")}; flex-direction: column; align-items: center; gap: 6px; padding: 22px 16px; text-align: center">{FU_TARGET}<span style="{FC}; font-size: 15px; font-weight: 700; color: rgba(255,255,255,0.7)">{H("pfNoMT")}</span><span style="font-size: 12.5px; color: rgba(255,255,255,0.42)">{H("pfNoMS")}</span></div>''')

OVERLAYS = OVERLAYS + "\n" + FRIENDS + "\n" + PROFILE
STATE_ADD = STATE_ADD + " fr: false, frQ: '', frL: ['f0', 'f1', 'f2', 'f3', 'f4'], pf: '', rin: ['p2', 'p6'], rout: [], rq: [],"

_FU_SH = {1:("#FFFFFF","#C9C9D0","#55555C"),2:("#B8FFD0","#2BD46A","#0F5A2B"),3:("#B8FFD0","#2BD46A","#0F5A2B"),4:("#FFF0B8","#FFC53D","#7A5300"),5:("#FFF0B8","#FFC53D","#7A5300"),6:("#FFF0B8","#FFC53D","#7A5300"),7:("#FFF0B8","#FFC53D","#7A5300"),8:("#FFD2B8","#FF7A33","#7A2A00"),9:("#FFD2B8","#FF7A33","#7A2A00"),10:("#FFC2BE","#FF3B30","#7A0F0A")}
JS_ADD = JS_ADD + "\nFUSH = " + _fj.dumps({str(k): v for k, v in _FU_SH.items()}) + ";\n" + r"""
frId_(n) { let h = 7; for (const ch of n) h = (h * 131 + ch.charCodeAt(0)) >>> 0; return String(100000000 + h % 900000000); }
frP_(r) { return String(r)[0] === 'u' ? this.frU_(r) : this.frPd_(r); }
frU_(r) { const u = (this.RU || {})[r] || { nick: 'Игрок', gid: '—', online: false, seen: 0, fEq: -1, bEq: -1, av: false }; const ok = (x, L) => typeof x === 'number' && x >= 0 && x < L.length ? x : -1;
  const pl = u.played || 0; return { r, k: 'u', i: -1, nick: u.nick, tag: u.ct || '', tagNc: u.cc ? 'nc nc-' + u.cc : '', elo: u.elo || 1000, st: u.online ? 'online' : 'off', fr: ok(u.fEq, this.FR), bn: ok(u.bEq, this.BN), kd: u.kd || '—', avg: '—', wr: pl ? Math.round((u.wins || 0) / pl * 100) : 0, mt: pl, id: u.gid, av: u.av ? '/api/av/' + r : '', seen: u.seen || 0, cal: pl < 10 }; }
frAgo_(t) { const m = Math.max(1, Math.round((Date.now() - t) / 60000)); if (!t) return 'давно'; if (m < 60) return m + ' мин назад'; const h = Math.round(m / 60); if (h < 24) return h + ' ч назад'; const d = Math.round(h / 24); return d === 1 ? 'вчера' : d + ' дн. назад'; }
frSearch_(q, s) { const pool = []; this.PLF.forEach((_, i) => { if (!s.frL.includes('f' + i)) pool.push('f' + i); }); this.PLP.forEach((_, i) => { if (!s.frL.includes('p' + i)) pool.push('p' + i); }); return pool.map(r => this.frP_(r)).filter(P => P.nick.toLowerCase().includes(q) || P.id.includes(q)).slice(0, 8); }
plFrAcc(r) { const s = this.state; this.click(); this.beep(660, 990, 0.15, 0.05, 'triangle'); this.setState({ rin: s.rin.filter(x => x !== r), frL: s.frL.includes(r) ? s.frL : s.frL.concat([r]) }); this.showToast(this.frP_(r).nick + ' теперь в друзьях'); }
plFrDec(r) { const s = this.state; this.click(); this.setState({ rin: s.rin.filter(x => x !== r) }); this.showToast('Заявка отклонена'); }
plFrCancel(r) { const s = this.state; this.click(); this.setState({ rout: s.rout.filter(x => x !== r) }); this.showToast('Заявка отменена'); }
frPd_(r) { const i = +String(r).slice(1) || 0; if (r[0] === 'p') { const p = this.PLP[i] || this.PLP[0] || ['—', '', '#FFFFFF', 1000, '—', '—', 0]; return { r, k: 'p', i, nick: p[0], tag: p[1], elo: p[3], st: 'online', fr: i % 3 === 1 ? -1 : (i * 7) % 10, bn: i % 4 === 0 ? -1 : (i * 5) % this.BN.length, kd: p[4], avg: p[5], wr: p[6], mt: 60 + i * 23, id: this.frId_(p[0]) }; }
  const f = this.PLF[i] || this.PLF[0] || ['—', '', '#FFFFFF', 1000, 'offline', -1, -1]; return { r, k: 'f', i, nick: f[0], tag: f[1], elo: f[3], st: f[4], fr: f[5], bn: f[6], kd: '1.' + (10 + i * 7), avg: (15 + i).toFixed(1), wr: 52 + i, mt: 140 + i * 37, id: this.frId_(f[0]) }; }
frSt_(P) { const s = this.state, G = '#2BD46A', O = '#FFB020', D = 'rgba(255,255,255,0.45)';
  if (P.k === 'u') return P.st === 'online' ? ['В сети', G, 1] : ['Был в сети ' + this.frAgo_(P.seen), D, 0];
  if (P.k === 'f') { if (s.party.includes(P.i)) return ['В пати с тобой', '#FF7A33', 1]; if (s.invd.includes(P.i)) return ['Приглашён в пати', '#FF7A33', 1]; if (P.st === 'online') return ['В сети', G, 1]; if (P.st === 'ingame') return ['В матче', O, 1]; return ['Был в сети ' + ['3 ч назад', 'вчера', '2 дн. назад', '5 ч назад', '3 дн. назад'][P.i % 5], D, 0]; }
  const lb = (s.lobs || []).find(o => o.p.includes(P.i)); if (lb) return ['В лобби #' + lb.id, O, 1]; return ['Был в сети ' + (5 + (P.i * 7) % 50) + ' мин назад', D, 0]; }
frRoom_() { const s = this.state; return 1 + s.party.length + s.invd.length < 3; }
plFrOpen = () => { if (this.state.plv !== 'home') return; this.click(); this.swipe(); this.setState({ fr: true, frQ: '', inv: false }); };
plFrClose = () => { this.click(); this.swipe(); this.setState({ fr: false, frQ: '' }); };
plFrQ = (e) => { this.setState({ frQ: String(e.target.value || '').slice(0, 24) }); };
plFrClr = () => { this.click(); this.setState({ frQ: '' }); };
plPfOpen(r) { this.click(); this.swipe(); this.setState({ pf: r }); }
plPfClose = () => { this.click(); this.swipe(); this.setState({ pf: '' }); };
plFrAdd(r) { const s = this.state; if (s.frL.includes(r)) return; if (s.rin.includes(r)) { this.plFrAcc(r); return; } if (s.rout.includes(r)) return; if (s.frL.length >= 12) { this.click(); this.showToast('Список друзей полон'); return; } this.click(); this.beep(660, 990, 0.15, 0.05, 'triangle'); this.setState({ rout: s.rout.concat([r]) }); this.showToast('Заявка отправлена ' + this.frP_(r).nick);
  this.later_(() => { const t = this.state; if (!t.rout.includes(r)) return; this.setState({ rout: t.rout.filter(x => x !== r), frL: t.frL.concat([r]) }); this.showToast(this.frP_(r).nick + ' принял заявку'); }, 3000); }
plFrDel(r) { const s = this.state, P = this.frP_(r); this.click(); const inP = P.k === 'f' && (s.party.includes(P.i) || s.invd.includes(P.i)); const ch = { frL: s.frL.filter(x => x !== r) }; if (inP) { ch.party = s.party.filter(x => x !== P.i); ch.invd = s.invd.filter(x => x !== P.i); } this.setState(ch); this.showToast(P.nick + (inP ? ' удалён из друзей и пати' : ' удалён из друзей')); }
plFrInv(r) { const P = this.frP_(r); if (P.k !== 'f' || !this.state.frL.includes(r)) return; this.plInvite(P.i); }
plPfCopy = () => { const id = this.frP_(this.state.pf || 'f0').id; try { if (navigator.clipboard) navigator.clipboard.writeText(id).catch(() => {}); } catch (e) {} this.click(); this.showToast('ID ' + id + ' скопирован'); };
"""
RENDER_FN = RENDER_FN + r"""
plVals4(s) {
  const v = {}, TC = this.TAGC, q = String(s.frQ || '').trim().toLowerCase().replace(/^#/, '');
  v.fqX = s.fr ? '0%' : '105%'; v.fqPe = s.fr ? 'auto' : 'none'; v.plFrOpen = this.plFrOpen; v.plFrClose = this.plFrClose; v.plFrQ = this.plFrQ; v.plFrClr = this.plFrClr;
  v.frQ = s.frQ || ''; v.fqClrD = s.frQ ? 'flex' : 'none'; v.fqBd = s.frQ ? 'rgba(255,122,51,0.6)' : 'rgba(255,255,255,0.12)';
  const all = s.frL.map(r => this.frP_(r)), on = all.filter(P => this.frSt_(P)[2]).length;
  v.fqSub = all.length + ' в списке · ' + on + ' в сети' + ((s.rin || []).length ? ' · заявок: ' + s.rin.length : '');
  const rank = P => { const t = this.frSt_(P); return t[1] === '#FF7A33' ? 0 : t[1] === '#2BD46A' ? 1 : t[2] ? 2 : 3; };
  const hit = P => !q || P.nick.toLowerCase().includes(q) || P.id.includes(q);
  const A = all.filter(hit).sort((a, b) => rank(a) - rank(b));
  const B = q ? this.frSearch_(q, s) : [];
  const R = (s.rin || []).map(r => this.frP_(r));
  v.fqHR = 'ЗАЯВКИ В ДРУЗЬЯ'; v.fqCR = String(R.length); v.fqSRD = R.length && !q ? 'flex' : 'none'; v.frBdg = R.length > 9 ? '9+' : String(R.length); v.frBdgD = R.length ? 'flex' : 'none';
  for (let j = 0; j < 6; j++) { const P = R[j], p = 'fqr' + j; v[p + 'D'] = P && !q ? 'flex' : 'none'; v[p + 'N'] = P ? P.nick : ''; v[p + 'T'] = P ? P.tag : ''; v[p + 'TNc'] = P && P.tagNc || ''; v[p + 'TD'] = P && P.tag ? 'inline' : 'none'; v[p + 'TC'] = P ? (P.k === 'u' ? '#FFFFFF' : TC[P.tag] || '#FF7A33') : '#FF7A33'; v[p + 'Id'] = P ? P.id : ''; v[p + 'Av'] = P && P.av ? P.av : ''; v[p + 'AvD'] = P && P.av ? 'block' : 'none';
    v[p + 'Op'] = P ? () => this.plPfOpen(P.r) : () => {}; v[p + 'Ac'] = P ? () => this.plFrAcc(P.r) : () => {}; v[p + 'Dc'] = P ? () => this.plFrDec(P.r) : () => {}; }
  v.fqH1 = q ? 'ДРУЗЬЯ' : 'СПИСОК'; v.fqC1 = String(A.length); v.fqS1D = q && !A.length ? 'none' : 'flex'; v.fqNoFr = !q && !A.length && !(s.rin || []).length ? 'flex' : 'none';
  v.fqH2 = 'ИГРОКИ'; v.fqC2 = String(B.length); v.fqS2D = q && B.length ? 'flex' : 'none'; v.fqED = q && !A.length && !B.length ? 'flex' : 'none';
  const room = this.frRoom_();
  const fill = (pre, n, L, fr) => { for (let j = 0; j < n; j++) { const P = L[j], p = pre + j; v[p + 'D'] = P ? 'flex' : 'none';
    if (!P) { v[p + 'N'] = ''; v[p + 'T'] = ''; v[p + 'TD'] = 'none'; v[p + 'TC'] = '#FF7A33'; v[p + 'S'] = ''; v[p + 'STC'] = '#FFFFFF'; v[p + 'SC'] = 'transparent'; v[p + 'SD'] = 'none'; v[p + 'Id'] = ''; v[p + 'Av'] = ''; v[p + 'AvD'] = 'none'; v[p + 'Op'] = () => {}; v[p + 'Iv'] = () => {}; v[p + 'IvD'] = 'none'; v[p + 'IvL'] = ''; v[p + 'IvB'] = 'transparent'; v[p + 'IvF'] = '#FFFFFF'; v[p + 'IvBd'] = '0'; continue; }
    const t = this.frSt_(P); v[p + 'N'] = P.nick; v[p + 'T'] = P.tag; v[p + 'TNc'] = P.tagNc || ''; v[p + 'TD'] = P.tag ? 'inline' : 'none'; v[p + 'TC'] = (P.k === 'u' ? '#FFFFFF' : TC[P.tag] || '#FF7A33'); v[p + 'S'] = t[0]; v[p + 'STC'] = t[2] ? t[1] : 'rgba(255,255,255,0.42)'; v[p + 'SC'] = t[1]; v[p + 'SD'] = t[2] ? 'inline-block' : 'none'; v[p + 'Id'] = P.id; v[p + 'Av'] = P.av || ''; v[p + 'AvD'] = P.av ? 'block' : 'none'; v[p + 'Op'] = () => this.plPfOpen(P.r);
    let L2 = '', B2 = 'transparent', F2 = '#FFFFFF', Bd2 = '0', D2 = 'none', fn = () => {};
    if (!fr && s.rin.includes(P.r)) { D2 = 'block'; L2 = 'ПРИНЯТЬ'; B2 = '#2BD46A'; F2 = '#0B0B0C'; fn = () => this.plFrAcc(P.r); }
    else if (!fr && s.rout.includes(P.r)) { D2 = 'block'; L2 = 'ОТПРАВЛЕНО'; F2 = 'rgba(255,255,255,0.55)'; Bd2 = '1px solid rgba(255,255,255,0.14)'; fn = () => { this.click(); this.showToast('Ждём ответа от ' + P.nick); }; }
    else if (!fr) { D2 = 'block'; L2 = 'ДОБАВИТЬ'; B2 = 'rgba(255,85,0,0.10)'; F2 = '#FF9A5C'; Bd2 = '1px solid rgba(255,85,0,0.5)'; fn = () => this.plFrAdd(P.r); }
    else if (P.k === 'f' && s.invd.includes(P.i)) { D2 = 'block'; L2 = 'ЖДЁМ…'; F2 = 'rgba(255,255,255,0.55)'; Bd2 = '1px solid rgba(255,255,255,0.14)'; }
    else if (P.k === 'f' && P.st === 'online' && !s.party.includes(P.i) && room) { D2 = 'block'; L2 = 'ПОЗВАТЬ'; B2 = '#FF5500'; F2 = '#0B0B0C'; fn = () => this.plFrInv(P.r); }
    v[p + 'IvD'] = D2; v[p + 'IvL'] = L2; v[p + 'IvB'] = B2; v[p + 'IvF'] = F2; v[p + 'IvBd'] = Bd2; v[p + 'Iv'] = fn; } };
  fill('fqa', 12, A, true); fill('fqb', 8, B, false);
  // profile
  const P = this.frP_(s.pf || 'f0'), isF = s.frL.includes(P.r), t = this.frSt_(P);
  v.pfX = s.pf ? '0%' : '105%'; v.pfPe = s.pf ? 'auto' : 'none'; v.plPfClose = this.plPfClose; v.plPfCopy = this.plPfCopy;
  v.pfN = P.nick; v.pfT = P.tag; v.pfTNc = P.tagNc || ''; v.pfTD = P.tag ? 'inline' : 'none'; v.pfTC = (P.k === 'u' ? '#FFFFFF' : TC[P.tag] || '#FF7A33'); v.pfId = P.id; v.pfSt = t[0]; v.pfStC = t[2] ? t[1] : '#8E8E95'; v.pfDot = t[2] ? t[1] : '#55555C';
  const fr = P.fr, g = this.fg(fr >= 0 ? fr : 0, 88); v.pfFr = this.FR[fr >= 0 ? fr : 0][0]; v.pfFrOp = fr >= 0 ? 1 : 0; v.pfFrL = g[0]; v.pfFrT = g[1]; v.pfFrW = g[2]; v.pfPL = fr >= 0 ? '34px' : '16px'; v.pfGap = fr >= 0 ? '30px' : '14px';
  const bn = P.bn; v.pfBan = this.BN[bn >= 0 ? bn : 0][0]; v.pfBanOp = bn >= 0 ? 1 : 0; v.pfBanPos = this.BFOC[bn >= 0 ? bn : 0] + '%';
  const e = P.elo, L = P.k === 'u' ? this.lvOf_(e) : e > 2000 ? 10 : e > 1850 ? 9 : e > 1700 ? 8 : e > 1550 ? 7 : e > 1400 ? 6 : 5, SH = this.FUSH[String(L)], LB = P.k === 'u' ? Object.fromEntries(this.LVF.map((x, i) => [i + 1, x])) : { 5: 1250, 6: 1401, 7: 1551, 8: 1701, 9: 1851, 10: 2001 };
  v.pfhLt = SH[0]; v.pfhMd = SH[1]; v.pfhDk = SH[2]; v.pfhGl = SH[1] + '66'; v.pfhN = String(L); v.pfLvA = 'Уровень ' + L; v.pfLvL = 'УРОВЕНЬ'; v.pfLvT = 'Уровень ' + L;
  v.pfElo = String(e); if (L < 10) { const lo = LB[L], hi = LB[L + 1]; v.pfBarW = Math.max(4, Math.min(100, Math.round((e - lo) / (hi - lo) * 100))) + '%'; v.pfBarT = 'До ' + (L + 1) + ' уровня — ' + (hi - e) + ' ELO'; } else { v.pfBarW = '100%'; v.pfBarT = 'Максимальный уровень'; }
  v.pfAv = P.av || ''; v.pfAvD = P.av ? 'block' : 'none'; v.pfMD = P.cal || P.k === 'u' ? 'none' : 'flex'; v.pfNoMD = P.cal || P.k === 'u' ? 'flex' : 'none'; v.pfNoMT = P.cal ? 'Матчей пока нет' : 'Сыграно матчей: ' + P.mt; v.pfNoMS = P.cal ? 'Игрок проходит калибровку · ' + Math.min(P.mt, 10) + '/10' : 'История матчей игрока появится позже';
  v.pfMt = String(P.mt); v.pfWr = P.wr + '%'; v.pfKd = P.kd; v.pfAvg = P.avg;
  if (P.cal) { const C = this.FUSH['1']; v.pfhLt = C[0]; v.pfhMd = C[1]; v.pfhDk = C[2]; v.pfhGl = 'rgba(0,0,0,0)'; v.pfhN = '?'; v.pfLvA = 'Калибровка'; v.pfLvL = 'КАЛИБРОВКА'; v.pfLvT = 'Калибровка'; v.pfElo = '—'; v.pfBarW = '0%'; v.pfBarT = 'Калибровка: ' + Math.min(P.mt, 10) + '/10 матчей'; v.pfWr = P.mt ? P.wr + '%' : '—'; }
  let x = (+String(P.id).replace(/\D/g, '').slice(-6)) || 7; const rnd = () => (x = (x * 9301 + 49297) % 233280) / 233280; const ago = ['сегодня', 'сегодня', 'вчера', 'вчера', '2 дн. назад'];
  for (let j = 0; j < 5; j++) { const w = rnd() < P.wr / 100, os = 4 + Math.floor(rnd() * 9), m = this.PLM[Math.floor(rnd() * this.PLM.length)], d = 16 + Math.floor(rnd() * 12), kd = (w ? 1.0 + rnd() * 0.8 : 0.55 + rnd() * 0.6).toFixed(2), pre = 'pm' + j;
    v[pre + 'R'] = w ? 'W' : 'L'; v[pre + 'RC'] = w ? '#2BD46A' : '#FF3B45'; v[pre + 'RB'] = w ? 'rgba(43,212,106,0.12)' : 'rgba(255,59,69,0.12)'; v[pre + 'Map'] = m[0]; v[pre + 'Kd'] = 'K/D ' + kd; v[pre + 'T'] = ago[j]; v[pre + 'Sc'] = w ? '13 : ' + os : os + ' : 13'; v[pre + 'E'] = (w ? '+' : '−') + d; v[pre + 'EC'] = w ? '#2BD46A' : '#FF3B45'; }
  // actions
  let a1 = 'ДОБАВИТЬ В ДРУЗЬЯ', b1 = '#FF5500', f1 = '#0B0B0C', bd1 = '0', h1 = () => this.plFrAdd(P.r), a2 = 'УДАЛИТЬ', a2D = isF, h2 = () => this.plFrDel(P.r);
  if (!isF && s.rin.includes(P.r)) { a1 = 'ПРИНЯТЬ ЗАЯВКУ'; b1 = '#2BD46A'; h1 = () => this.plFrAcc(P.r); a2 = 'ОТКЛОНИТЬ'; a2D = true; h2 = () => this.plFrDec(P.r); }
  else if (!isF && s.rout.includes(P.r)) { a1 = 'ЖДЁМ ОТВЕТА'; b1 = 'rgba(255,255,255,0.05)'; f1 = 'rgba(255,255,255,0.5)'; bd1 = '1px solid rgba(255,255,255,0.10)'; h1 = () => { this.click(); this.showToast('Ждём ответа от ' + P.nick); }; a2 = 'ОТМЕНИТЬ'; a2D = true; h2 = () => this.plFrCancel(P.r); }
  if (isF) { const off = (txt) => { a1 = txt; b1 = 'rgba(255,255,255,0.05)'; f1 = 'rgba(255,255,255,0.5)'; bd1 = '1px solid rgba(255,255,255,0.10)'; h1 = () => { this.click(); this.showToast(t[0]); }; };
    if (P.k === 'u') { if (P.st !== 'online') off('НЕ В СЕТИ'); else { a1 = 'ПОЗВАТЬ В ПАТИ'; h1 = () => { this.click(); this.showToast('Пати с друзьями заработает вместе с живыми лобби'); }; } }
    else if (P.k !== 'f') off(t[2] ? 'ИГРАЕТ В ЛОББИ' : 'НЕ В СЕТИ');
    else if (s.party.includes(P.i)) off('УЖЕ В ПАТИ');
    else if (s.invd.includes(P.i)) off('ПРИГЛАШЕНИЕ ОТПРАВЛЕНО');
    else if (P.st === 'ingame') off('В МАТЧЕ');
    else if (P.st !== 'online') off('НЕ В СЕТИ');
    else if (!room) off('ПАТИ ЗАПОЛНЕНА');
    else { a1 = 'ПОЗВАТЬ В ПАТИ'; h1 = () => this.plFrInv(P.r); } }
  v.pfA1L = a1; v.pfA1B = b1; v.pfA1F = f1; v.pfA1Bd = bd1; v.plPfA1 = h1;
  v.pfA2D = a2D ? 'block' : 'none'; v.pfA2L = a2; v.pfA2F = '#FF6B6B'; v.plPfA2 = h2;
  return v;
}
"""
RENDER_ADD = RENDER_ADD + " ...this.plVals4(s),"
exec(open('/home/claude/gen/subs_ui.py').read())
exec(open('/home/claude/gen/match_actions.py').read())
exec(open('/home/claude/gen/me_profile.py').read())
exec(open('/home/claude/gen/more_ui.py').read())
exec(open('/home/claude/gen/shop_srv.py').read())
exec(open('/home/claude/gen/econ_ui.py').read())
exec(open('/home/claude/gen/admin2_ui.py').read())
exec(open('/home/claude/gen/profile_ui.py').read())
exec(open('/home/claude/gen/clan_ui.py').read())
exec(open('/home/claude/gen/nav_ui.py').read())
exec(open('/home/claude/gen/live_ui.py').read())
exec(open('/home/claude/gen/party_ui.py').read())
exec(open('/home/claude/gen/voice_ui.py').read())
exec(open('/home/claude/gen/ach_ui.py').read())
exec(open('/home/claude/gen/fix_ui.py').read())
exec(open('/home/claude/gen/status_ui.py').read())
exec(open('/home/claude/gen/premium_ui.py').read())
exec(open('/home/claude/gen/patch_ui.py').read())
exec(open('/home/claude/gen/qual_ui.py').read())
exec(open('/home/claude/gen/card_ui.py').read())
exec(open('/home/claude/gen/bg_ui.py').read())
exec(open('/home/claude/gen/glow_ui.py').read())
exec(open('/home/claude/gen/pc_ui.py').read())
exec(open('/home/claude/gen/audit_ui.py').read())
exec(open('/home/claude/gen/audit2_ui.py').read())
exec(open('/home/claude/gen/maps_ui.py').read())
exec(open('/home/claude/gen/abn_ui.py').read())
exec(open('/home/claude/gen/clan2_ui.py').read())
exec(open('/home/claude/gen/anti_ui.py').read())
exec(open('/home/claude/gen/cool_ui.py').read())
exec(open('/home/claude/gen/week_ui.py').read())
exec(open('/home/claude/gen/fan_ui.py').read())
exec(open('/home/claude/gen/tour_ui.py').read())
