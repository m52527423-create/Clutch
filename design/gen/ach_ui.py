# Achievements: the split row under the profile card (clan left, achievements right), the achievements page
# (summary, category bar, «ЗАБРАТЬ ВСЁ», level banner panel, tiles), a detail sheet and the reward popup.
# Exec'd at the end of friends_ui.py (after live_ui.py). Server: src/ach.ts + Hub achState/achClaim, routes ach, ach/claim.
import json as _aj2

ACJ = _aj2.load(open('/home/claude/clutch/src/achievements.json'))
ACI = _aj2.load(open('/home/claude/gen/achids.json'))
ACUP = ACI['cups']
ATC = {'c': '#A8B0C0', 'r': '#4A8CFF', 'e': '#A35CFF', 'l': '#FFB020'}
ALVP = ['/_blob/' + x for x in _aj2.load(open('/home/claude/gen/lvids.json'))]
A_ICO = {
    'rank': '<path d="M12 2.5l8 4.6v9.8l-8 4.6-8-4.6V7.1z"></path><path d="M8.6 13.6L12 10.2l3.4 3.4"></path>',
    'match': '<path d="M14.5 17.5L4 7V4h3l10.5 10.5"></path><path d="M13 19l6-6M16.5 16.5L20 20M18.5 21.5l3-3"></path><path d="M9.5 14.5L5.5 18.5M3 17l4 4"></path><path d="M14 9.8L19.8 4H21v1.2L15.2 11"></path>',
    'shoot': '<circle cx="12" cy="12" r="7.5"></circle><circle cx="12" cy="12" r="2"></circle><path d="M12 1.8v4M12 18.2v4M1.8 12h4M18.2 12h4"></path>',
    'team': '<circle cx="9" cy="8" r="3.3"></circle><path d="M2.8 20c0-3.4 2.8-6 6.2-6s6.2 2.6 6.2 6"></path><circle cx="17" cy="9" r="2.6"></circle><path d="M16 14.2c3 .1 5.2 2.4 5.2 5.3"></path>',
    'econ': '<circle cx="12" cy="12" r="9"></circle><path d="M15.2 9a4.2 4.2 0 1 0 0 6"></path>',
}
A_LOCK = '<svg width="{s}" height="{s}" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2" fill="#9A9EA8"></rect><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="#9A9EA8" stroke-width="2.4"></path></svg>'
A_ORB = 'background: linear-gradient(160deg, #FF8A3D, #FF5500); color: #0B0B0C'

def a_cup(src, size, filt, lock=None):
    """A trophy picture; lock: a hole that shows a small lock badge (flex/none)."""
    lk = ''
    if lock:
        b = round(size * 0.38)
        lk = f'<span style="display: {H(lock)}; position: absolute; right: -2px; bottom: -2px; width: {b}px; height: {b}px; border-radius: 50%; background: #1A1A1E; border: 1.5px solid rgba(255,255,255,0.18); align-items: center; justify-content: center">{A_LOCK.format(s=round(size * 0.2))}</span>'
    return f'<span style="position: relative; display: block; flex-shrink: 0; width: {size}px; height: {size}px"><img src="{src}" alt="" style="width: 100%; height: 100%; object-fit: contain; display: block; filter: {filt}">{lk}</span>'

# ---------- the row under the profile card: clan | achievements ----------
A_BADGE = lambda d, n: f'<span style="display: {H(d)}; position: absolute; right: -4px; top: -6px; min-width: 22px; height: 22px; padding: 0 6px; border-radius: 11px; background: #FF3B45; color: #FFFFFF; {MF}; font-size: 12px; font-weight: 700; align-items: center; justify-content: center; box-sizing: border-box; box-shadow: 0 0 0 3px #0B0B0C">{H(n)}</span>'
A_ROW = f'''<div style="display: flex; gap: 10px; width: 100%; flex-shrink: 0; opacity: {H("h1Op")}; transform: {H("h1Tf")}; transition: opacity 0.35s ease, transform 0.85s cubic-bezier(.2,1.15,.3,1)">
<button type="button" onClick="{H("clRowGo")}" style="position: relative; flex: 1 1 0; min-width: 0; display: flex; align-items: center; gap: 10px; padding: 10px 12px 10px 10px; border-radius: 20px; {MGL}; text-align: left; font-family: inherit; color: inherit">
{cl_av(44, "clr", 12)}
<span style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px"><span style="{MF}; font-size: 9.5px; font-weight: 700; letter-spacing: 1px; color: rgba(255,255,255,0.45); white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("clrLab")}</span><span style="{MR}; font-size: 15px; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("clrNm")}</span></span>
{A_BADGE("clrBdgD", "clrBdg")}</button>
<button type="button" onClick="{H("achGo")}" style="position: relative; flex: 1 1 0; min-width: 0; display: flex; align-items: center; gap: 10px; padding: 10px 12px 10px 10px; border-radius: 20px; {MGL}; text-align: left; font-family: inherit; color: inherit">
{a_cup(ACUP["l"], 40, "drop-shadow(0 0 5px rgba(255,176,32,0.45))")}
<span style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px"><span style="{MF}; font-size: 9.5px; font-weight: 700; letter-spacing: 1px; color: rgba(255,255,255,0.45)">ДОСТИЖЕНИЯ</span><span style="display: flex; align-items: center; gap: 8px"><span style="{MR}; font-size: 15px; color: #FFFFFF; white-space: nowrap">{H("achRN")}<span style="color: rgba(255,255,255,0.4)">{H("achRT")}</span></span><span style="position: relative; flex-grow: 1; height: 4px; border-radius: 2px; background: rgba(255,255,255,0.1); overflow: hidden"><span style="position: absolute; left: 0; top: 0; bottom: 0; width: {H("achRBar")}; background: linear-gradient(90deg, #FF5500, #FF7A33)"></span></span></span></span>
{A_BADGE("achRBdgD", "achRBdg")}</button></div>'''

# ---------- the page ----------
A_CHIP = f'<span style="{MF}; height: 32px; padding: 0 11px; border-radius: 10px; display: flex; align-items: center; gap: 6px; {MGL}; font-size: 13px; font-weight: 700; color: #FFFFFF; white-space: nowrap; flex-shrink: 0">{a_cup(ACUP["l"], 18, "none")}{H("achN")} / {H("achT")}</span>'
A_SUM = f'''<div style="padding: 12px 14px; border-radius: 20px; {MGL}; display: flex; align-items: center; gap: 12px">{a_cup(ACUP["l"], 50, "drop-shadow(0 0 8px rgba(255,176,32,0.4))")}
<div style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 7px"><div style="display: flex; align-items: baseline; justify-content: space-between; gap: 8px"><span style="{MR}; font-size: 18px; color: #FFFFFF; white-space: nowrap">{H("achN")} из {H("achT")}</span><span style="display: flex; align-items: center; gap: 4px; font-size: 12px; color: rgba(255,255,255,0.55); white-space: nowrap">{coin(13)}<b style="{MF}; color: #FFFFFF">{H("achCoins")}</b></span></div>
<span style="position: relative; display: block; height: 5px; border-radius: 3px; background: rgba(255,255,255,0.1); overflow: hidden"><span style="position: absolute; left: 0; top: 0; bottom: 0; width: {H("achBar")}; background: linear-gradient(90deg, #FF5500, #FF7A33)"></span></span>
<div style="display: flex; justify-content: space-between">''' + "".join(f'<span style="display: flex; align-items: center; gap: 3px">{a_cup(ACUP[t], 18, H("achKF_" + t))}<span style="{MF}; font-size: 12px; font-weight: 700; color: #FFFFFF">{H("achK_" + t)}<span style="color: rgba(255,255,255,0.4)">/{H("achKT_" + t)}</span></span></span>' for t in "crel") + '</div></div></div>'

def a_tab(i, key, label):
    return f'''<button type="button" onClick="{H("achT" + str(i))}" style="position: relative; display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 8px 0 7px; border-radius: 14px; border: 0; background: {H("achTBg" + str(i))}; box-shadow: {H("achTSh" + str(i))}; font-family: inherit; min-width: 0">
<span style="line-height: 0; color: {H("achTI" + str(i))}">{ico(A_ICO[key], 20, "currentColor", 1.9)}</span>
<span style="{MF}; font-size: 9.5px; font-weight: 700; letter-spacing: 0.3px; color: {H("achTL" + str(i))}; white-space: nowrap">{label}</span><span style="{MF}; font-size: 10px; font-weight: 700; color: {H("achTN" + str(i))}">{H("achTc" + str(i))}</span>
<span style="display: {H("achTd" + str(i))}; position: absolute; top: 5px; right: 9px; width: 8px; height: 8px; border-radius: 50%; background: #FF3B45; box-shadow: 0 0 0 2px #0F0F11"></span></button>'''
A_TABS = '<div style="padding: 4px; border-radius: 18px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 3px">' + "".join(a_tab(i, k, n) for i, (k, n) in enumerate(ACJ['cats'])) + '</div>'

A_STRIP = f'''<div style="display: {H("achStD")}; height: 50px; padding: 0 8px 0 12px; border-radius: 16px; align-items: center; gap: 10px; background: linear-gradient(90deg, rgba(255,85,0,0.18), rgba(255,85,0,0.05)); border: 1px solid rgba(255,122,51,0.45)">{a_cup(ACUP["l"], 26, "drop-shadow(0 0 5px rgba(255,176,32,0.5))")}<span style="flex-grow: 1; {MF}; font-size: 13.5px; font-weight: 700; color: #FFFFFF">{H("achStN")}</span>
<button type="button" onClick="{H("achAll")}" style="height: 34px; padding: 0 12px; border-radius: 11px; border: 0; {A_ORB}; {MF}; font-size: 11.5px; font-weight: 700; letter-spacing: 1px; flex-shrink: 0">ЗАБРАТЬ ВСЁ</button></div>'''

A_LVP = f'''<div style="display: {H("achLvD")}; border-radius: 20px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1); background: #0D0D10; flex-direction: column">
<div style="position: relative; height: 92px"><img src="{H("achLvImg")}" alt="" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: {H("achLvPos")} center; filter: {H("achLvF")}"><div style="position: absolute; inset: 0; background: linear-gradient(90deg, rgba(13,13,16,0.95) 18%, rgba(13,13,16,0.2) 70%)"></div>
<div style="position: absolute; left: 14px; top: 50%; transform: translateY(-50%); display: flex; flex-direction: column; gap: 4px"><span style="{MF}; font-size: 10.5px; font-weight: 700; letter-spacing: 2px; color: #FF7A33">БАННЕР УРОВНЯ</span><span style="{MR}; font-size: 20px; color: #FFFFFF">{H("achLvT")}</span><span style="font-size: 11.5px; color: rgba(255,255,255,0.6)">{H("achLvS")}</span></div>
<button type="button" onClick="{H("achLvEq")}" style="display: {H("achLvEqD")}; position: absolute; right: 10px; bottom: 10px; height: 30px; padding: 0 12px; border-radius: 10px; border: 0; {A_ORB}; {MF}; font-size: 11px; font-weight: 700; letter-spacing: 1px">НАДЕТЬ</button></div>
<div style="padding: 10px 12px 12px; display: flex; flex-direction: column; gap: 8px"><div style="display: grid; grid-template-columns: repeat(10, minmax(0, 1fr)); gap: 4px">''' + "".join(f'<span style="position: relative; height: 30px; border-radius: 8px; overflow: hidden; border: 1px solid {H("achLcB" + str(i))}"><img src="{H("achLc" + str(i))}" alt="" loading="lazy" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 88% center; filter: {H("achLcF" + str(i))}"><span style="position: relative; display: flex; height: 100%; align-items: center; justify-content: center; {MR}; font-size: 13px; color: {H("achLcC" + str(i))}; text-shadow: 0 1px 4px #000">{i + 1}</span></span>' for i in range(10)) + f'''</div>
<span style="display: flex; align-items: center; gap: 6px; font-size: 11.5px; line-height: 1.35; color: rgba(255,255,255,0.55)">{a_cup(ACUP["l"], 18, "none")}Баннер 10 уровня остаётся у тебя навсегда, даже если упадёшь ниже</span></div></div>'''

A_TILE = f'''<button type="button" onClick="{H("a.go")}" style="position: relative; height: 168px; border-radius: 16px; overflow: hidden; background: #0D0D10; border: 1px solid {H("a.bd")}; box-shadow: {H("a.sh")}; padding: 0; font-family: inherit; color: inherit; text-align: center">
<img src="{H("a.img")}" alt="" loading="lazy" style="display: {H("a.imgD")}; position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: {H("a.pos")} center; filter: {H("a.filt")}">
<img src="{H("a.lvI")}" alt="" loading="lazy" style="display: {H("a.lvD")}; position: absolute; right: -18px; top: -10px; width: 96px; height: 96px; object-fit: contain; opacity: {H("a.lvO")}; filter: {H("a.lvF")}">
<span aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(13,13,16,0.05) 0%, rgba(13,13,16,0.35) 38%, rgba(13,13,16,0.88) 62%, #0D0D10 84%)"></span>
<span aria-hidden="true" style="position: absolute; left: 0; right: 0; top: 0; height: 2px; background: {H("a.top")}; opacity: 0.85"></span>
<span style="position: relative; height: 100%; display: flex; flex-direction: column; align-items: center; padding: 12px 9px 9px; box-sizing: border-box">
<span style="position: relative; display: block; flex-shrink: 0; width: 44px; height: 44px"><img src="{H("a.cup")}" alt="" style="width: 100%; height: 100%; object-fit: contain; display: block; filter: {H("a.cupF")}"><span style="display: {H("a.lkD")}; position: absolute; right: -2px; bottom: -2px; width: 17px; height: 17px; border-radius: 50%; background: #1A1A1E; border: 1.5px solid rgba(255,255,255,0.18); align-items: center; justify-content: center">{A_LOCK.format(s=9)}</span></span>
<span style="margin-top: 7px; {MR}; font-size: 12.5px; line-height: 1.15; color: {H("a.tc")}; text-align: center; height: 29px; overflow: hidden; display: flex; align-items: center; justify-content: center">{H("a.t")}</span>
<span style="margin-top: 3px; display: flex; flex-direction: column; align-items: center; gap: 1px"><span style="display: flex; align-items: center; gap: 3px; {MF}; font-size: 10.5px; font-weight: 700; color: rgba(255,255,255,0.75); white-space: nowrap">{coin(11)}{H("a.coins")}<span style="display: {H("a.rwD")}; color: rgba(255,255,255,0.4)">&nbsp;+ баннер</span></span><span style="display: {H("a.rw2D")}; {MF}; font-size: 9.5px; font-weight: 700; color: {H("a.rw2C")}; white-space: nowrap">{H("a.rw2")}</span></span>
<span style="margin-top: auto; align-self: stretch; display: flex; flex-direction: column">
<span style="display: {H("a.clD")}; height: 24px; border-radius: 8px; align-items: center; justify-content: center; {A_ORB}; {MF}; font-size: 10.5px; font-weight: 700; letter-spacing: 1px; box-shadow: 0 4px 14px rgba(255,85,0,0.45)">ЗАБРАТЬ</span>
<span style="display: {H("a.gotD")}; height: 24px; align-items: center; justify-content: center; gap: 4px; color: #2BD46A; {MF}; font-size: 10.5px; font-weight: 700; letter-spacing: 0.6px">✓ ПОЛУЧЕНО</span>
<span style="display: {H("a.prD")}; flex-direction: column; gap: 4px"><span style="position: relative; display: block; height: 4px; border-radius: 2px; background: rgba(255,255,255,0.12); overflow: hidden"><span style="position: absolute; left: 0; top: 0; bottom: 0; width: {H("a.pct")}; background: {H("a.pc")}"></span></span><span style="{MF}; font-size: 10.5px; font-weight: 700; color: rgba(255,255,255,0.7); text-align: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("a.ptx")}</span></span></span></span></button>'''

A_PAGE = overlay("achX", "achPe", 52, hdr2("Достижения", "achSub", "achClose", A_CHIP) + A_SUM + A_TABS + A_STRIP + A_LVP +
    f'<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px"><sc-for list="{H("achL")}" as="a">{A_TILE}</sc-for></div>' +
    f'<span style="display: {H("achLoadD")}; text-align: center; padding: 30px; font-size: 13px; color: rgba(255,255,255,0.45)">Загружаем достижения…</span>')

# ---------- one task: bottom sheet ----------
A_SHEET = f'''<div style="position: absolute; inset: 0; z-index: 69; pointer-events: {H("achSPe")}">
<div onClick="{H("achSX")}" style="position: absolute; inset: 0; background: rgba(0,0,0,0.62); opacity: {H("achSOp")}; transition: opacity .25s ease"></div>
<div role="dialog" aria-modal="true" aria-label="Достижение" style="position: absolute; left: 0; right: 0; bottom: 0; padding: 10px 16px 24px; border-radius: 26px 26px 0 0; background: #131316; border-top: 1px solid rgba(255,255,255,0.1); transform: translateY({H("achSY")}); transition: transform .3s cubic-bezier(.2,.9,.25,1); display: flex; flex-direction: column; gap: 13px">
<span aria-hidden="true" style="align-self: center; width: 40px; height: 4px; border-radius: 2px; background: rgba(255,255,255,0.2)"></span>
<div style="display: flex; align-items: center; gap: 14px">{a_cup(H("achSCup"), 60, H("achSCupF"), "achSLkD")}<div style="display: flex; flex-direction: column; gap: 4px; min-width: 0"><span style="{MF}; font-size: 10.5px; font-weight: 700; letter-spacing: 2px; color: {H("achSTc")}">{H("achSTier")}</span><span style="{MR}; font-size: 21px; line-height: 1.15; color: #FFFFFF">{H("achST")}</span><span style="font-size: 12.5px; line-height: 1.35; color: rgba(255,255,255,0.55)">{H("achSC")}</span></div></div>
<div style="display: flex; flex-direction: column; gap: 8px; padding: 12px; border-radius: 16px; background: rgba(255,255,255,0.035); border: 1px solid rgba(255,255,255,0.07)">
<div style="display: flex; justify-content: space-between; align-items: baseline"><span style="{MF}; font-size: 11px; font-weight: 700; letter-spacing: 1.6px; color: rgba(255,255,255,0.5)">ПРОГРЕСС</span><span style="{MF}; font-size: 14px; font-weight: 700; color: #FFFFFF">{H("achSHave")}</span></div>
<div style="display: {H("achSSegD")}; gap: 4px"><sc-for list="{H("achSSeg")}" as="g"><span style="flex: 1; height: 8px; border-radius: 3px; background: {H("g.bg")}"></span></sc-for></div>
<span style="display: {H("achSBarD")}; position: relative; height: 8px; border-radius: 4px; background: rgba(255,255,255,0.1); overflow: hidden"><span style="position: absolute; left: 0; top: 0; bottom: 0; width: {H("achSBar")}; background: {H("achSBarC")}"></span></span>
<span style="display: {H("achSNoteD")}; font-size: 12px; line-height: 1.4; color: {H("achSNoteC")}">{H("achSNote")}</span></div>
<span style="display: {H("achSBnD")}; {MF}; font-size: 11px; font-weight: 700; letter-spacing: 1.6px; color: rgba(255,255,255,0.5); margin-bottom: -5px">НАГРАДА · ТАК БАННЕР ВЫГЛЯДИТ В ПРОФИЛЕ</span>
<div style="display: {H("achSBnD")}; position: relative; height: 98px; border-radius: 18px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1); background: #141416">
<img src="{H("achSBn")}" alt="" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: {H("achSBnPos")} center">
<div style="position: absolute; inset: 0; background: linear-gradient(90deg, rgba(20,20,22,0.92) 12%, rgba(20,20,22,0.12) 62%)"></div>
<div style="position: absolute; left: 14px; right: 14px; top: 50%; transform: translateY(-50%); display: flex; align-items: center; gap: 11px"><span style="width: 54px; height: 54px; border-radius: 12px; overflow: hidden; border: 2px solid rgba(255,255,255,0.85); background: #0B0B0C; flex-shrink: 0"><img src="{H("avShow")}" alt="" style="width: 100%; height: 100%; object-fit: cover"></span><div style="display: flex; flex-direction: column; gap: 3px; min-width: 0"><span style="{MR}; font-size: 17px; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis"><span class="{H("peTgNc")}" style="display: {H("peTgD")}; margin-right: 0.3em">{H("peTg")}</span><span class="{H("peNc")}">{H("peNick")}</span></span><span style="{MF}; font-size: 12px; color: rgba(255,255,255,0.6)">ID {H("gidShow")}</span></div></div></div>
<div style="display: flex; align-items: center; justify-content: center; gap: 8px; {MF}; font-size: 15px; font-weight: 700; color: #FFFFFF">{coin(18)}{H("achSCoins")}<span style="color: rgba(255,255,255,0.4); font-weight: 600">{H("achSRw")}</span></div>
<button type="button" onClick="{H("achSBtn")}" style="height: 56px; border-radius: 16px; border: {H("achSBtnBd")}; background: {H("achSBtnBg")}; color: {H("achSBtnC")}; {MF}; font-size: 15px; font-weight: 700; letter-spacing: 2.5px; box-shadow: {H("achSBtnSh")}">{H("achSBtnL")}</button></div></div>'''

# ---------- reward popup ----------
A_RAYS = '<svg width="190" height="190" viewBox="0 0 170 170" aria-hidden="true" class="achRays" style="position: absolute; left: -10px; top: -10px; opacity: 0.6">' + "".join(
    '<path d="M85 85 L%.1f %.1f L%.1f %.1fZ" fill="currentColor" opacity="0.22"></path>' % (85 + 90 * __import__('math').cos((i * 22.5 - 3) * 3.14159265 / 180), 85 + 90 * __import__('math').sin((i * 22.5 - 3) * 3.14159265 / 180),
                                                                                              85 + 90 * __import__('math').cos((i * 22.5 + 3) * 3.14159265 / 180), 85 + 90 * __import__('math').sin((i * 22.5 + 3) * 3.14159265 / 180)) for i in range(16)) + '</svg>'
A_POP = f'''<div role="dialog" aria-modal="true" aria-label="Награда за достижение" style="position: absolute; inset: 0; z-index: 72; pointer-events: {H("achUPe")}; opacity: {H("achUOp")}; transition: opacity .3s ease">
<div aria-hidden="true" style="position: absolute; inset: 0; background: {H("achUBg")}"></div>
<div style="position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; padding: 0 22px; text-align: center; transform: scale({H("achUSc")}); transition: transform .45s cubic-bezier(.2,1.3,.4,1)">
<div style="position: relative; width: 170px; height: 170px; display: flex; align-items: center; justify-content: center; color: {H("achUTc")}">{A_RAYS}{a_cup(H("achUCup"), 124, H("achUCupF"))}</div>
<span style="{MF}; font-size: 12px; font-weight: 700; letter-spacing: 3px; color: {H("achUTc")}">{H("achUK")}</span>
<span style="{MR}; font-size: 30px; line-height: 1.1; color: #FFFFFF">{H("achUT")}</span>
<span style="font-size: 13.5px; line-height: 1.4; color: rgba(255,255,255,0.6); margin-top: -8px">{H("achUC")}</span>
<div style="display: {H("achUBnD")}; position: relative; width: 100%; height: 74px; border-radius: 16px; overflow: hidden; border: 1px solid {H("achUBnBd")}"><img src="{H("achUBn")}" alt="" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: {H("achUBnPos")} center"><div style="position: absolute; inset: 0; background: linear-gradient(90deg, rgba(10,10,12,0.9), rgba(10,10,12,0.1) 70%)"></div><span style="position: absolute; left: 14px; top: 50%; transform: translateY(-50%); {MF}; font-size: 13px; font-weight: 700; color: #FFFFFF; text-align: left">Баннер<br><span style="{MR}; font-size: 16px">{H("achUBnN")}</span></span></div>
<div style="display: flex; align-items: center; gap: 8px; {MF}; font-size: 22px; font-weight: 700; color: #FFFFFF">{coin(24)}{H("achUCoins")} Clutch Coins</div>
<button type="button" onClick="{H("achUGo")}" style="width: 100%; height: 58px; border-radius: 16px; border: 0; {A_ORB}; {MF}; font-size: 16px; font-weight: 700; letter-spacing: 3px; box-shadow: 0 12px 34px rgba(255,85,0,0.45); opacity: {H("achUGoOp")}">{H("achUGoL")}</button>
<span style="font-size: 12px; color: rgba(255,255,255,0.4)">{H("achUFoot")}</span></div></div>'''

OVERLAYS = OVERLAYS + "\n" + A_PAGE + "\n" + A_SHEET + "\n" + A_POP

STATE_ADD = STATE_ADD + " ach: false, achD: null, achSum: null, achCat: 0, achS: '', achU: null,"
_ca = "clf: false, clA: '' }; }"
assert JS_ADD.count(_ca) == 1
JS_ADD = JS_ADD.replace(_ca, "clf: false, clA: '', ach: false, achS: '', achU: null }; }", 1)
_d = "srv_(path, body) {\n"
assert JS_ADD.count(_d) == 1
JS_ADD = JS_ADD.replace(_d, _d + "  if (path === 'ach' || /^ach\\//.test(path)) return this.achDemo_(path, body || {});\n", 1)

A_JS = {
    'cats': ACJ['cats'], 'tiers': {t: {'n': ACJ['tiers'][t]['name'], 'coins': ACJ['tiers'][t]['coins'], 'col': ATC[t]} for t in 'crel'}, 'cups': ACUP,
    'lvp': ALVP, 'set': ACJ['levelSets'][-1], 'first': ACJ['first'],
    'list': [[d['id'], d['cat'], d['tier'], d['bn'], d['rw'], d['t'], d['c'], d['goal']] for d in ACJ['list']],
}
JS_ADD = JS_ADD + "\nACH = " + _aj2.dumps(A_JS, ensure_ascii=False) + ";\n" + r"""
achGo = () => { if (this.state.phase !== 5) return; this.click(); this.swipe(); const D = this.state.achD; this.setState(Object.assign(this.closeAll(), { ach: true, achCat: D ? this.achFirst_(D) : this.state.achCat })); this.achLoad_(true); };
achClose = () => { this.click(); this.swipe(); this.setState({ ach: false, achS: '', achU: null }); };
achLoad_(first) { this.srv_('ach').then(r => { if (!r || !r.ok) return; const up = { achD: r, achSum: { done: r.done, total: r.total, ready: r.ready } }; if (first && !this.state.achD) up.achCat = this.achFirst_(r); this.setState(up); }); }
achFirst_(D) { const i = this.ACH.cats.findIndex(c => D.list.some(a => a.cat === c[0] && a.st === 'ready')); return i < 0 ? (this.state.achCat || 0) : i; }
achGet_(id) { const D = this.state.achD; return D ? D.list.find(a => a.id === id) || null : null; }
achTab_(i) { if (i === this.state.achCat) return; this.click(); this.setState({ achCat: i }); }
""" + "".join(f"achT{i} = () => this.achTab_({i});\n" for i in range(len(ACJ['cats']))) + r"""
achTap_(id) { const a = this.achGet_(id); if (!a) return; this.click(); if (a.st === 'ready') { this.beep(520, 780, 0.12, 0.05, 'triangle'); this.setState({ achU: { id } }); } else this.setState({ achS: id }); }
achSX = () => { this.setState({ achS: '' }); };
achSBtn = () => { const a = this.achGet_(this.state.achS); if (a && a.st === 'ready') { this.click(); this.setState({ achS: '', achU: { id: a.id } }); } else this.setState({ achS: '' }); };
achClaim_(id, ok) { if (this.achBusy_) return; this.achBusy_ = true; this.setState({});
  this.srv_('ach/claim', { id }).then(r => { this.achBusy_ = false; if (!r || !r.ok) { this.showToast(r && r.error === 'already' ? 'Награда уже получена' : 'Не получилось, попробуй ещё раз'); this.setState({ achU: null }); if (r && r.ach) this.setState({ achD: r.ach }); else this.achLoad_(); return; }
    if (r.state) this.econApply_(r.state); const A = r.ach; this.setState({ achD: A, achSum: { done: A.done, total: A.total, ready: A.ready } }); ok(r); }); }
achAll = () => { this.click(); this.achClaim_('all', r => { this.beep(660, 990, 0.18, 0.06, 'triangle'); const bn = r.got.filter(g => g.bn != null).length; this.setState({ achU: { all: true, done: true, n: r.got.length, coins: r.coins, bn, tier: r.got.reduce((m, g) => 'crel'.indexOf(g.tier) > 'crel'.indexOf(m) ? g.tier : m, 'c') } }); }); };
achUGo = () => { const u = this.state.achU; if (!u) return; if (u.done) { this.click(); this.setState({ achU: null }); return; }
  this.click(); this.achClaim_(u.id, r => { this.beep(660, 990, 0.18, 0.06, 'triangle'); const g = r.got[0]; this.setState({ achU: null }); this.showToast('+' + this.fmt(r.coins) + ' Clutch Coins' + (g && g.bn != null ? ' и баннер' : '')); }); };
achLvEq = () => { const D = this.state.achD; if (!D || D.lv.cur < 0) return; this.peEqB_(D.lv.cur); this.showToast('Баннер уровня надет'); };
/* the canvas: demo answers */
achDemo_(path, b) {
  const ok = (x) => Promise.resolve(Object.assign({ ok: true }, x));
  if (!this.achDm_) { const H = { cal: 10, cal10: 10, lv5: 1000, lv8: 1000, lv10: 1000, m1: 14, w1: 9, m25: 14, m100: 14, m500: 14, w100: 9, s5: 3, s10: 3, maps: 4, close: 0, clean: 14, day5: 3, week7: 3, night: 2,
    k100: 268, k500: 268, k1000: 268, k2500: 268, k5000: 268, k30: 24, k40: 24, kd2: 1, kd3: 0, zen: 0, mvp1: 1, mvp10: 4, mvp50: 4, fr5: 2, clan: 1, party: 0, cap: 2, host: 1, case10: 4, case50: 4, lucky: 0, daily7: 3, spin25: 6 };
    this.achDm_ = { have: H, got: { cal: 1, m1: 1, w1: 1, k100: 1, mvp1: 1, clan: 1, kd2: 1 } }; }
  const M = this.achDm_, T = this.ACH.tiers;
  const st = () => { const list = this.ACH.list.map(d => { const [id, cat, tier, bn, rw, t, c, goal] = d, have = Math.min(M.have[id] || 0, goal), got = !!M.got[id];
      return { id, cat, tier, t, c, goal, have, st: got ? 'got' : have >= goal ? 'ready' : have > 0 ? 'prog' : 'lock', coins: T[tier].coins, bn, rw, note: '', at: got ? 1 : 0 }; });
    const g = list.filter(a => a.st === 'got'); return { list, done: g.length, total: list.length, ready: list.filter(a => a.st === 'ready').length, coins: g.reduce((n, a) => n + a.coins, 0), lv: { cur: this.ACH.set[3], level: 4, set: this.ACH.set, ten: false } }; };
  if (path === 'ach') return ok(st());
  if (path === 'ach/claim') { const S0 = st(), take = S0.list.filter(a => a.st === 'ready' && (b.id === 'all' || a.id === b.id)); if (!take.length) return ok({ ok: false, error: 'not_ready' });
    let coins = 0; const own = (this.state.bOwn || []).slice(); take.forEach(a => { M.got[a.id] = 1; coins += a.coins; if (a.bn != null) own[a.bn] = true; });
    this.setState({ bal: this.state.bal + coins, bOwn: own }); return ok({ got: take.map(a => ({ id: a.id, t: a.t, tier: a.tier, coins: a.coins, bn: a.bn })), coins, ach: st() }); }
  return ok({});
}
"""

RENDER_FN = RENDER_FN + r"""
achVals(s) {
  const v = {}, f = this.fmt.bind(this), A = this.ACH, T = A.tiers, D = s.achD, S = s.achSum || D, MC = s.myClan;
  const bnU = (i) => (this.BN[i] || this.BN[0])[0], bnP = (i) => (this.BFOC[i] || 75) + '%';
  /* the row under the profile card */
  v.achGo = this.achGo; const done = S ? S.done : 0, tot = S ? S.total : A.list.length, rd = S ? S.ready : 0;
  v.achRN = String(done); v.achRT = '/' + tot; v.achRBar = Math.round(done / Math.max(1, tot) * 100) + '%'; v.achRBdg = String(rd); v.achRBdgD = rd > 0 ? 'flex' : 'none';
  v.clrLab = MC ? 'КЛАН · ' + (s.myClR === 'leader' ? 'ЛИДЕР' : 'УЧАСТНИК') : 'КЛАН'; v.clrNm = MC ? MC.name : 'Найти клан';
  /* the page */
  v.achX = s.ach ? '0%' : '105%'; v.achPe = s.ach ? 'auto' : 'none'; v.achClose = this.achClose; v.achSub = 'Задания за баннеры и коины';
  v.achN = String(done); v.achT = String(tot); v.achCoins = f(D ? D.coins : 0); v.achBar = Math.round(done / Math.max(1, tot) * 100) + '%';
  const L = D ? D.list : [];
  'crel'.split('').forEach(t => { const x = L.filter(a => a.tier === t), d = x.filter(a => a.st === 'got').length; v['achK_' + t] = String(d); v['achKT_' + t] = String(x.length || A.list.filter(a => a[2] === t).length); v['achKF_' + t] = d ? 'none' : 'grayscale(1) brightness(0.55)'; });
  const cat = A.cats[s.achCat] ? A.cats[s.achCat][0] : 'rank';
  A.cats.forEach((c, i) => { const on = i === s.achCat, x = L.filter(a => a.cat === c[0]);
    v['achT' + i] = this['achT' + i]; v['achTBg' + i] = on ? 'linear-gradient(180deg, rgba(255,122,51,0.22), rgba(255,85,0,0.08))' : 'transparent'; v['achTSh' + i] = on ? 'inset 0 0 0 1px rgba(255,122,51,0.55)' : 'none';
    v['achTI' + i] = on ? '#FF7A33' : 'rgba(255,255,255,0.6)'; v['achTL' + i] = on ? '#FFFFFF' : 'rgba(255,255,255,0.55)'; v['achTN' + i] = on ? '#FF7A33' : 'rgba(255,255,255,0.35)';
    v['achTc' + i] = x.filter(a => a.st === 'got').length + '/' + (x.length || A.list.filter(a => a[1] === c[0]).length); v['achTd' + i] = x.some(a => a.st === 'ready') ? 'block' : 'none'; });
  const ready = L.filter(a => a.st === 'ready').length;
  v.achStD = ready ? 'flex' : 'none'; v.achAll = this.achAll; v.achStN = ready === 1 ? '1 награда ждёт' : ready + (ready % 10 >= 2 && ready % 10 <= 4 && (ready % 100 < 12 || ready % 100 > 14) ? ' награды ждут' : ' наград ждут');
  /* level banner panel (rank tab) */
  const lv = D ? D.lv : null, set = lv ? lv.set : A.set, lvl = lv ? lv.level : 0, curI = lv ? lv.cur : -1;
  v.achLvD = cat === 'rank' && D ? 'flex' : 'none'; v.achLvImg = D ? bnU(curI >= 0 ? curI : set[0]) : ''; v.achLvPos = bnP(curI >= 0 ? curI : set[0]); v.achLvF = curI >= 0 ? 'none' : 'grayscale(1) brightness(0.45)';
  const worn = curI >= 0 && s.bEq === curI, owned = curI >= 0 && !!(s.bOwn || [])[curI];
  v.achLvT = curI >= 0 ? 'Уровень ' + lvl + (worn ? ' · надет' : '') : 'Пока нет'; v.achLvS = curI >= 0 ? 'Меняется вместе с твоим уровнем' : 'Появится после 10 матчей калибровки';
  v.achLvEq = this.achLvEq; v.achLvEqD = owned && !worn ? 'block' : 'none';
  for (let i = 0; i < 10; i++) { const on = lvl === i + 1 && curI >= 0; v['achLc' + i] = D ? bnU(set[i]) : ''; v['achLcF' + i] = on ? 'none' : 'grayscale(0.8) brightness(0.35)'; v['achLcB' + i] = on ? '#FFFFFF' : (i === 9 && lv && lv.ten ? '#FFB020' : 'rgba(255,255,255,0.1)'); v['achLcC' + i] = on ? '#FFFFFF' : 'rgba(255,255,255,0.55)'; }
  /* tiles */
  const ord = { ready: 0, prog: 1, lock: 2, fail: 3, got: 4 };
  const lvPic = (id) => id === 'lv5' ? A.lvp[4] : id === 'lv8' ? A.lvp[7] : '';
  v.achL = L.filter(a => a.cat === cat).sort((x, y) => ord[x.st] - ord[y.st] || (y.have / y.goal) - (x.have / x.goal)).map(a => {
    const t = T[a.tier], lock = a.st === 'lock' || a.st === 'fail', got = a.st === 'got', rdy = a.st === 'ready';
    const bi = a.bn != null ? a.bn : a.rw === 'lvl' ? (curI >= 0 ? curI : set[0]) : a.rw === 'lvl10' ? set[9] : -1, pic = lvPic(a.id);
    const ptx = a.note && !got && a.st !== 'ready' ? a.note : a.goal > 1 ? f(a.have) + ' / ' + f(a.goal) : (a.st === 'fail' ? 'уже не получить' : 'ещё не было');
    return { go: () => this.achTap_(a.id), img: bi >= 0 ? bnU(bi) : '', imgD: bi >= 0 ? 'block' : 'none', pos: bi >= 0 ? bnP(bi) : '50%',
      filt: lock ? 'grayscale(1) brightness(0.4)' : (got || rdy ? 'brightness(0.85)' : 'grayscale(0.6) brightness(0.55)'),
      lvI: pic, lvD: pic ? 'block' : 'none', lvO: lock ? 0.18 : 0.34, lvF: lock ? 'grayscale(1)' : 'none',
      bd: rdy ? t.col + 'B0' : 'rgba(255,255,255,0.08)', sh: rdy ? '0 0 18px ' + t.col + '2E' : 'none', top: lock ? 'transparent' : t.col,
      cup: A.cups[a.tier], cupF: lock ? 'grayscale(1) brightness(0.42)' : (got || rdy ? 'drop-shadow(0 0 6px ' + t.col + '80)' : 'none'), lkD: lock ? 'flex' : 'none',
      t: a.t, tc: lock ? 'rgba(255,255,255,0.55)' : '#FFFFFF', coins: f(a.coins), rwD: a.bn != null ? 'inline' : 'none',
      rw2: a.rw === 'lvl10' ? '+ баннер навсегда' : a.rw === 'lvl' ? '+ баннер уровня' : '', rw2D: a.rw ? 'block' : 'none', rw2C: a.rw === 'lvl10' ? '#FFB020' : 'rgba(255,255,255,0.45)',
      clD: rdy ? 'flex' : 'none', gotD: got ? 'flex' : 'none', prD: !rdy && !got ? 'flex' : 'none',
      pct: Math.max(0, Math.min(100, Math.round(a.have / Math.max(1, a.goal) * 100))) + '%', pc: lock ? 'rgba(255,255,255,0.35)' : t.col, ptx };
  });
  v.achLoadD = s.ach && !D ? 'block' : 'none';
  /* the sheet */
  const a = s.achS ? this.achGet_(s.achS) : null, sh = !!a;
  v.achSPe = sh ? 'auto' : 'none'; v.achSOp = sh ? 1 : 0; v.achSY = sh ? '0%' : '110%'; v.achSX = this.achSX; v.achSBtn = this.achSBtn;
  if (a) { const t = T[a.tier], lock = a.st === 'lock' || a.st === 'fail', got = a.st === 'got';
    v.achSCup = A.cups[a.tier]; v.achSCupF = lock ? 'grayscale(1) brightness(0.42)' : 'drop-shadow(0 0 8px ' + t.col + '80)'; v.achSLkD = lock ? 'flex' : 'none';
    v.achSTier = t.n + (got ? ' · ПОЛУЧЕНО' : a.st === 'ready' ? ' · ВЫПОЛНЕНО' : ''); v.achSTc = t.col; v.achST = a.t; v.achSC = a.c;
    const lvTask = /^lv/.test(a.id), seg = a.goal <= 10 && !lvTask;
    v.achSHave = (lvTask ? f(a.have) + ' / ' + f(a.goal) + ' ELO' : f(a.have) + ' / ' + f(a.goal));
    v.achSSegD = seg ? 'flex' : 'none'; v.achSSeg = seg ? Array.from({ length: a.goal }, (_, i) => ({ bg: i < a.have ? t.col : 'rgba(255,255,255,0.1)' })) : [];
    v.achSBarD = seg ? 'none' : 'block'; v.achSBar = Math.round(a.have / Math.max(1, a.goal) * 100) + '%'; v.achSBarC = t.col;
    v.achSNote = a.note || (got ? 'Награда получена' : a.st === 'ready' ? 'Готово — забирай награду' : 'Считается само, ничего нажимать не нужно'); v.achSNoteD = 'block'; v.achSNoteC = a.note ? '#FF9A5C' : 'rgba(255,255,255,0.5)';
    const bi = a.bn != null ? a.bn : a.rw === 'lvl10' ? set[9] : a.rw === 'lvl' ? (curI >= 0 ? curI : set[0]) : -1;
    v.achSBnD = bi >= 0 ? 'block' : 'none'; v.achSBn = bi >= 0 ? bnU(bi) : ''; v.achSBnPos = bi >= 0 ? bnP(bi) : '75%';
    v.achSCoins = '+' + f(a.coins); v.achSRw = a.bn != null ? 'и баннер' : a.rw === 'lvl10' ? 'и баннер навсегда' : a.rw === 'lvl' ? 'и баннер уровня' : '';
    const rdy = a.st === 'ready';
    v.achSBtnL = rdy ? 'ЗАБРАТЬ НАГРАДУ' : got ? 'ПОЛУЧЕНО ✓' : 'ПОНЯТНО'; v.achSBtnBg = rdy ? 'linear-gradient(160deg, #FF8A3D, #FF5500)' : 'rgba(255,255,255,0.05)'; v.achSBtnC = rdy ? '#0B0B0C' : 'rgba(255,255,255,0.8)';
    v.achSBtnBd = rdy ? '0' : '1px solid rgba(255,255,255,0.14)'; v.achSBtnSh = rdy ? '0 10px 30px rgba(255,85,0,0.4)' : 'none';
  } else { ['achSCup', 'achSBn'].forEach(k => { v[k] = A.cups.c; }); v.achSSeg = []; }
  /* the reward popup */
  const u = s.achU, ua = u && u.id ? this.achGet_(u.id) : null, on = !!(u && (ua || u.all));
  v.achUPe = on ? 'auto' : 'none'; v.achUOp = on ? 1 : 0; v.achUSc = on ? 1 : 0.86; v.achUGo = this.achUGo; v.achUGoOp = this.achBusy_ ? 0.6 : 1;
  const tier = ua ? ua.tier : (u && u.tier) || 'l', tc = T[tier].col;
  v.achUTc = tc; v.achUCup = A.cups[tier]; v.achUCupF = 'drop-shadow(0 0 14px ' + tc + '99)';
  v.achUBg = 'radial-gradient(ellipse 70% 45% at 50% 40%, ' + tc + '26, rgba(0,0,0,0) 70%), rgba(5,5,6,0.95)';
  if (ua) { const bi = ua.bn != null ? ua.bn : -1;
    v.achUK = 'ДОСТИЖЕНИЕ ВЫПОЛНЕНО'; v.achUT = ua.t; v.achUC = ua.c; v.achUBnD = bi >= 0 ? 'block' : 'none'; v.achUBn = bi >= 0 ? bnU(bi) : ''; v.achUBnPos = bi >= 0 ? bnP(bi) : '75%'; v.achUBnN = '«' + ua.t + '»'; v.achUBnBd = tc + '66';
    v.achUCoins = '+' + f(ua.coins); v.achUGoL = this.achBusy_ ? '…' : 'ЗАБРАТЬ'; v.achUFoot = bi >= 0 ? 'Баннер сразу появится в редакторе профиля' : ua.rw === 'lvl10' ? 'Баннер 10 уровня уже у тебя — навсегда' : ua.rw === 'lvl' ? 'Баннер уровня уже у тебя в редакторе профиля' : '';
  } else if (u && u.all) {
    v.achUK = 'НАГРАДЫ ПОЛУЧЕНЫ'; v.achUT = u.n === 1 ? '1 достижение' : u.n + (u.n % 10 >= 2 && u.n % 10 <= 4 && (u.n % 100 < 12 || u.n % 100 > 14) ? ' достижения' : ' достижений'); v.achUC = 'Коины уже на балансе'; v.achUBnD = 'none'; v.achUBn = ''; v.achUBnPos = '75%'; v.achUBnN = ''; v.achUBnBd = 'transparent';
    v.achUCoins = '+' + f(u.coins); v.achUGoL = 'ОТЛИЧНО'; v.achUFoot = u.bn ? (u.bn === 1 ? 'Новый баннер' : 'Новые баннеры (' + u.bn + ')') + ' — в редакторе профиля' : '';
  } else { v.achUK = ''; v.achUT = ''; v.achUC = ''; v.achUBnD = 'none'; v.achUBn = ''; v.achUBnPos = '75%'; v.achUBnN = ''; v.achUBnBd = 'transparent'; v.achUCoins = ''; v.achUGoL = ''; v.achUFoot = ''; }
  return v;
}
"""
RENDER_ADD = RENDER_ADD + " ...this.achVals(s),"

def ACH_PATCH(s):
    """The clan row under the profile card becomes two halves: clan | achievements."""
    assert s.count(CL_PROW) == 1, 'clan row'
    s = s.replace(CL_PROW, A_ROW, 1)
    # the rays turn slowly behind the trophy
    a = '</style>'
    i = s.index(a)
    s = s[:i] + '\n@keyframes achSpin { to { transform: rotate(360deg) } }\n.achRays { animation: achSpin 18s linear infinite }\n' + s[i:]
    return s
