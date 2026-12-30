# Play screen: party, live lobbies, accept, captains, draft, map ban, teams.
# exec'd at the end of prizes_ui2.py (uses its helpers: H, FC, RU, SA, FM, GL, BACK, coin, hdr, overlay, CAT_FRAMES, CAT_BANNERS, FRFIT, BFOC)
import json as _pj
OR="#FF5500"; GRN="#2BD46A"; RED_="#FF3B45"; CT="#4A8CFF"; TT="#FFB020"
PL_POOL=[("Halcyon","","#3C8CFF",1725,"1.18","17.2",55),("Feelz","","#2BC8C8",1744,"1.31","19.4",60),("Nova","NV","#FF3B45",1735,"1.27","15.9",54),("Ferox","","#9B5CFF",1664,"1.12","16.8",51),
("z0nic","","#2BC8C8",1768,"1.22","17.9",57),("unN","SN","#FFC53D",1611,"1.08","13.7",45),("Sable","","#9B5CFF",1803,"1.35","20.3",62),("Vantage","","#FF5500",1742,"1.21","18.0",58),
("Oldfrager","SN","#3C8CFF",1734,"1.15","15.5",58),("Orn1or7","","#FF3B45",1690,"1.19","16.4",53),("Rexa","","#FFC53D",1580,"1.02","14.1",48),("Jaguar","WX","#2BC8C8",1702,"1.17","16.9",55),
("Kirito","","#9B5CFF",1655,"1.10","15.2",52),("Volt","","#3C8CFF",1598,"1.05","14.6",50),("bl1tz","RAGE","#FF3B45",1820,"1.38","21.0",63),("Ghosty","","#A8B0C0",1540,"0.97","13.2",46),
("NeoN","","#FF5500",1633,"1.11","15.8",51),("Saint","","#FFC53D",1712,"1.24","17.5",56),("Draco","CLT","#FF5500",1867,"1.41","21.6",64),("Mirage","","#2BC8C8",1575,"1.01","14.0",47),
("Vortex","","#9B5CFF",1688,"1.16","16.1",53),("Kaito","","#3C8CFF",1626,"1.09","15.0",50),("Rush","","#FF3B45",1758,"1.26","18.3",57),("Lynx","ICE","#2BC8C8",1670,"1.14","16.0",52),
("Hex","","#FFC53D",1599,"1.04","14.4",49),("Myth","","#9B5CFF",1781,"1.29","18.8",59),("Toxa","","#FF5500",1561,"0.99","13.6",47),("Wraith","","#A8B0C0",1716,"1.20","17.0",55)]
# friends: nick, tag, colour, elo, status, frame, banner
PL_FR=[("Re1n","SN","#3C8CFF",1702,"online",8,0),("Feel","","#2BC8C8",1688,"online",-1,2),("mysa","ICE","#9B5CFF",1610,"online",3,-1),("Kenpachi","WX","#FFC53D",1656,"ingame",7,4),("ave","","#9B5CFF",1648,"offline",-1,-1)]
PL_MAPS=[("Sandstone","#D4A962","#5A3F1C"),("Rust","#B5562E","#3E1A0D"),("Province","#C98A55","#4F2E17"),("Zone 7","#7C98B4","#1A2633"),("Dune","#E0A441","#5B3A10"),("Breeze","#3FA7C9","#123A4A"),("Sakura","#E87CA6","#4A1430")]  # WalkerX 0.28.0 map pool
import json as _mj, os as _mos
_MH=_mj.load(open("/home/claude/clutch/design/assets/maps/hashes.json"))
def calhex(sz, uid):
    # Same silver hexagon with a lock as the calibration badge in the profile.
    return (f'<svg width="{sz}" height="{sz}" viewBox="0 0 64 64" aria-hidden="true" style="display: block; filter: drop-shadow(0 0 6px rgba(255,140,60,0.25))"><defs>'
        f'<linearGradient id="{uid}o" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E2E34"></stop><stop offset="1" stop-color="#09090A"></stop></linearGradient>'
        f'<linearGradient id="{uid}b" x1="0.15" y1="0" x2="0.85" y2="1"><stop offset="0" stop-color="#F4F4F7"></stop><stop offset="0.45" stop-color="#A6A6AE"></stop><stop offset="1" stop-color="#3C3C42"></stop></linearGradient>'
        f'<radialGradient id="{uid}f" cx="0.5" cy="0.4" r="0.6"><stop offset="0" stop-color="#24242A"></stop><stop offset="1" stop-color="#0A0A0C"></stop></radialGradient></defs>'
        f'<polygon points="32.00,1.00 58.85,16.50 58.85,47.50 32.00,63.00 5.15,47.50 5.15,16.50" fill="url(#{uid}o)"></polygon>'
        f'<polygon points="32.00,5.00 55.38,18.50 55.38,45.50 32.00,59.00 8.62,45.50 8.62,18.50" fill="url(#{uid}b)"></polygon>'
        f'<polygon points="32.00,9.00 51.92,20.50 51.92,43.50 32.00,55.00 12.08,43.50 12.08,20.50" fill="#0A0A0C"></polygon>'
        f'<polygon points="32.00,11.00 50.19,21.50 50.19,42.50 32.00,53.00 13.81,42.50 13.81,21.50" fill="url(#{uid}f)" stroke="rgba(255,255,255,0.10)" stroke-width="0.8"></polygon>'
        f'<g transform="translate(21 20) scale(0.92)"><path d="M7 10.5V8a5 5 0 0 1 10 0v2.5" fill="none" stroke="#B4B4BC" stroke-width="2.6" stroke-linecap="round"></path><rect x="4.5" y="10.5" width="15" height="11" rx="2.2" fill="#B4B4BC"></rect><circle cx="12" cy="15.2" r="1.7" fill="#0A0A0C"></circle><path d="M12 16v2.4" stroke="#0A0A0C" stroke-width="1.8" stroke-linecap="round"></path></g></svg>')

def _mimg(n,sfx=""):
    k=n.lower().replace(" ","")+sfx
    return f"maps/{k}.webp?v={_MH[k]}" if k in _MH else ""
PL_MAPI=[[_mimg(m[0]),_mimg(m[0],"-s")] for m in PL_MAPS]
LOBN=5
def sq(sz,bg,txt,col,extra=""):
    return f'<span style="width: {sz}px; height: {sz}px; border-radius: {round(sz*0.24)}px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; {SA}; font-size: {round(sz*0.46)}px; background: {bg}; color: {col}; {extra}">{txt}</span>'
def qinner(sz):
    return f'<img src="{LOGO}" alt="" style="position: absolute; left: 50%; top: 50%; width: {round(sz*0.84)}px; height: {round(sz*0.84)}px; transform: translate(-50%, -50%); mix-blend-mode: screen; opacity: 0.45"><span style="position: relative; {FC}; font-size: {round(sz*0.56)}px; font-weight: 700; line-height: 1; color: #8E8E95; text-shadow: 0 2px 10px #0B0B0C">?</span>'
def qav(sz,r=None,extra=""):
    r=r if r is not None else round(sz*0.24)
    return f'<div style="position: relative; width: {sz}px; height: {sz}px; flex-shrink: 0; border-radius: {r}px; overflow: hidden; background: #0B0B0C; display: flex; align-items: center; justify-content: center; {extra}">{qinner(sz)}</div>'
def defban(h,op_hole=None):
    op=f"opacity: {H(op_hole)};" if op_hole else ""
    return f'<div aria-hidden="true" style="position: absolute; left: 0; top: 0; right: 0; height: {h}; overflow: hidden; background: radial-gradient(circle at 85% 15%, rgba(255,85,0,0.55), rgba(255,85,0,0) 55%), linear-gradient(135deg, #2A1206, #0F0F11 70%); {op}"><img src="{LOGO}" alt="" style="position: absolute; right: -24px; top: -30px; width: 170px; height: 170px; mix-blend-mode: screen; opacity: 0.13"></div>'
def stage(op,pe,inner,z=56,pad="22px 16px 120px"):
    return f'''<div class="scr" style="position: absolute; inset: 0; z-index: {z}; overflow-y: auto; overflow-x: hidden; background: #070708; opacity: {H(op)}; pointer-events: {H(pe)}; transition: opacity 0.35s ease">
<div style="position: relative; min-height: 844px"><div aria-hidden="true" style="position: absolute; left: 50%; top: -160px; width: 620px; height: 620px; margin-left: -310px; border-radius: 50%; background: radial-gradient(circle, rgba(255,85,0,0.13), rgba(255,85,0,0) 62%)"></div>
<div style="position: relative; padding: {pad}; display: flex; flex-direction: column; gap: 14px">{inner}</div></div></div>'''
def cap_lbl(t,c=OR): return f'<span style="{FC}; font-size: 11px; font-weight: 700; letter-spacing: 3px; color: {c}">{t}</span>'
def h2(t): return f'<h2 style="margin: 0; {RU}; font-size: 26px; line-height: 1.1; color: #FFFFFF">{t}</h2>'
LIVE=f'<span style="display: inline-flex; align-items: center; gap: 6px; font-size: 11px; color: rgba(255,255,255,0.55)"><span style="width: 7px; height: 7px; border-radius: 50%; background: {GRN}; box-shadow: 0 0 8px {GRN}"></span>в реальном времени</span>'
# ---------- home ----------
PL_LEAGUE=f'''<div style="display: flex; align-items: center; gap: 10px; padding: 12px 14px; border-radius: 16px; {GL}; border: 1px solid {H("plLgBd")}; background: {H("plLgBg")}"><span style="display: {H("plLgID")}; line-height: 0">{league("default",30,False)}</span><span style="display: {H("plLgLD")}; width: 34px; height: 34px; border-radius: 10px; background: rgba(255,59,69,0.16); border: 1px solid rgba(255,90,90,0.45); align-items: center; justify-content: center; flex-shrink: 0"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#FF6B6B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"></rect><path d="M8 11V8a4 4 0 0 1 8 0v3"></path></svg></span><div style="display: flex; flex-direction: column; gap: 2px; flex-grow: 1; min-width: 0"><span style="{FC}; font-size: {H("plLgFs")}; font-weight: 700; letter-spacing: {H("plLgLs")}; white-space: nowrap; color: {H("plLgTC")}">{H("plLgT")}</span><span style="font-size: 12px; color: rgba(255,255,255,0.55)">{H("plLgS")}</span></div><span style="{SA}; font-size: 18px; color: {H("plLgNC")}; white-space: nowrap">{H("plLgN")}</span><span style="font-size: 11px; color: rgba(255,255,255,0.5); margin-left: -4px">{H("plLgNL")}</span></div>'''
def pcard(k):
    av_me=f'<img src="{H("pcAv"+str(k))}" alt="" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: {H("pcImg"+str(k))}">'
    kick='' if k==0 else f'<button type="button" onClick="{H("plKick"+str(k))}" aria-label="Убрать из пати" style="position: absolute; right: 6px; top: 6px; z-index: 3; width: 24px; height: 24px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.15); background: rgba(0,0,0,0.55); color: #FFFFFF; font-size: 14px; line-height: 1; padding: 0; display: {H("pcKickD"+str(k))}">×</button>'
    return f'''<div style="position: relative; width: 100%; height: 212px; border-radius: 18px; overflow: hidden; background: {H("pcBg"+str(k))}; border: 1px solid {H("pcBd"+str(k))}; box-shadow: inset 0 1px 0 rgba(255,255,255,0.08)">
{defban("132px","pcDbOp"+str(k)).replace("overflow: hidden;","overflow: hidden; -webkit-mask-image: linear-gradient(180deg, #000 55%, transparent); mask-image: linear-gradient(180deg, #000 55%, transparent);")}<img src="{H("pcBan"+str(k))}" alt="" style="position: absolute; left: 0; top: 0; width: 100%; height: 132px; object-fit: cover; -webkit-mask-image: linear-gradient(180deg, #000 55%, transparent); mask-image: linear-gradient(180deg, #000 55%, transparent); object-position: {H("pcBanPos"+str(k))} center; opacity: {H("pcBanOp"+str(k))}">
<div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(8,8,10,0.15) 0%, rgba(8,8,10,0.35) 40%, rgba(8,8,10,0.92) 78%); opacity: {H("pcOp"+str(k))}"></div>{kick}
<span style="position: absolute; left: 8px; top: 8px; z-index: 2; {FC}; font-size: 9px; font-weight: 700; letter-spacing: 1px; padding: 3px 6px; border-radius: 6px; color: #0B0B0C; background: {H("pcRoleC"+str(k))}; opacity: {H("pcOp"+str(k))}">{H("pcRole"+str(k))}</span>
<div style="position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; padding-top: 38px; opacity: {H("pcOp"+str(k))}; transform: translateY({H("pcY"+str(k))}); transition: opacity 0.4s ease, transform 0.5s cubic-bezier(.2,1.3,.4,1)">
<div style="position: relative; width: 60px; height: 60px; flex-shrink: 0"><div style="position: absolute; inset: 0; border-radius: {H("pcAvR"+str(k))}; overflow: hidden; background: {H("pcCol"+str(k))}; border: {H("pcAvB"+str(k))}; box-sizing: border-box; display: flex; align-items: center; justify-content: center; box-shadow: 0 8px 20px rgba(0,0,0,0.5)">{qinner(60)}{av_me}</div>
<img src="{H("pcFr"+str(k))}" alt="" style="position: absolute; left: {H("pcFrL"+str(k))}; top: {H("pcFrT"+str(k))}; width: {H("pcFrW"+str(k))}; height: {H("pcFrW"+str(k))}; opacity: {H("pcFrOp"+str(k))}; pointer-events: none"></div>
<span data-mq="1" style="flex-shrink: 0; margin-top: 11px; max-width: 100%; box-sizing: border-box; padding: 0 6px; line-height: 1.25; {FC}; font-size: 13.5px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; text-shadow: 0 1px 6px rgba(0,0,0,0.8)"><span class="{H("pcTagNc"+str(k))}" style="color: {H("pcTagC"+str(k))}">{H("pcTag"+str(k))}</span>{H("pcNick"+str(k))}</span>
<span style="flex-shrink: 0; margin-top: 6px; display: {H("pcPillD"+str(k))}; align-items: center; gap: 4px; padding: 3px 10px; border-radius: 9px; background: rgba(0,0,0,0.45); border: 1px solid rgba(255,255,255,0.10)"><span style="{SA}; font-size: 17px; color: #FFFFFF">{H("pcElo"+str(k))}</span><span style="{FC}; font-size: 9px; font-weight: 700; letter-spacing: 1px; color: #FF9A5C">{H("pcEloS"+str(k))}</span></span><div role="img" aria-label="Калибровка" style="flex-shrink: 0; margin-top: 0; position: relative; display: {H("pcCalD"+str(k))}; flex-direction: column; align-items: center">{calhex(34, "pch"+str(k))}<span style="position: relative; margin-top: -6px; font-size: 10px; padding: 1px 6px; border-radius: 6px; background: #141416; border: 1px solid rgba(255,85,0,0.55); {FC}; font-weight: 700; color: #FF7A33; white-space: nowrap">{H("pcElo"+str(k))}</span></div>
<div style="flex-shrink: 0; margin-top: 5px; display: flex; gap: 10px"><div style="display: flex; flex-direction: column; align-items: center; gap: 1px"><span style="{FC}; font-size: 8px; font-weight: 700; letter-spacing: 1px; color: rgba(255,255,255,0.45)">K/D</span><span style="{SA}; font-size: 13px; color: #FFFFFF">{H("pcKD"+str(k))}</span></div><div style="display: flex; flex-direction: column; align-items: center; gap: 1px"><span style="{FC}; font-size: 8px; font-weight: 700; letter-spacing: 1px; color: rgba(255,255,255,0.45)">AVG</span><span style="{SA}; font-size: 13px; color: #FFFFFF">{H("pcAV"+str(k))}</span></div></div></div>
<button type="button" onClick="{H("plInvOpen")}" aria-label="Позвать друга" style="position: absolute; inset: 0; border: 0; background: transparent; padding: 0; display: {H("pcED"+str(k))}; flex-direction: column; align-items: center; justify-content: center; gap: 12px; font-family: inherit">
<span style="width: 48px; height: 48px; border-radius: 14px; border: 1.5px dashed rgba(255,255,255,0.22); display: flex; align-items: center; justify-content: center; color: rgba(255,255,255,0.65); font-size: 26px; line-height: 1">+</span>
<span style="{FC}; font-size: 10.5px; font-weight: 700; letter-spacing: 1px; color: rgba(255,255,255,0.5); text-align: center; line-height: 1.35; white-space: pre-line">{H("pcET"+str(k))}</span></button></div>'''
PARTY=f'''<div style="display: flex; align-items: center; justify-content: space-between; margin-top: 4px"><span style="{FC}; font-size: 13px; font-weight: 700; letter-spacing: 3px; color: rgba(255,255,255,0.6)">ТВОЯ ПАТИ · {H("plPartyN")}</span><span style="display: flex; align-items: center; gap: 8px">
<button type="button" onClick="{H("ptGo")}" aria-label="Выйти из пати" style="display: {H("ptGoD")}; height: 30px; padding: 0 11px; border-radius: 10px; border: 1px solid {H("ptGoE")}; background: {H("ptGoB")}; color: {H("ptGoC")}; {FC}; font-size: 11px; font-weight: 700; letter-spacing: 1px; white-space: nowrap">{H("ptGoL")}</button>
<button type="button" onClick="{H("plFrOpen")}" style="position: relative; height: 30px; padding: 0 12px; border-radius: 10px; border: 1px solid rgba(255,85,0,0.5); background: rgba(255,85,0,0.10); color: #FF9A5C; {FC}; font-size: 11px; font-weight: 700; letter-spacing: 1px">+ ДРУЗЬЯ<span aria-label="Заявок в друзья: {H("frBdg")}" style="display: {H("frBdgD")}; position: absolute; top: -9px; right: -9px; min-width: 20px; height: 20px; padding: 0 5px; box-sizing: border-box; border-radius: 10px; background: #FF3B45; color: #FFFFFF; {FC}; font-size: 11px; font-weight: 700; letter-spacing: 0; align-items: center; justify-content: center; animation: frBdg 1.8s ease-in-out infinite">{H("frBdg")}</span></button></span></div>
<div style="display: flex; gap: 8px; align-items: flex-start; padding-top: 4px">{"".join(f'<div style="flex: 1 1 0; min-width: 0; margin-top: {0 if k==0 else 16}px; animation-name: {H("pcAn"+str(k))}; animation-duration: {6.5 if k==0 else 7}s; animation-delay: {dl}s; animation-timing-function: ease-in-out; animation-iteration-count: infinite">{pcard(k)}</div>' for k,dl in ((1,-2.3),(0,0),(2,-4.6)))}</div>'''
exec(open('/home/claude/gen/lobby_ui.py').read())
FEED=f'<div style="display: flex; flex-direction: column; gap: 4px">'+"".join(f'<span style="font-size: 12px; color: rgba(255,255,255,{0.75-0.2*i}); white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("plF"+str(i))}</span>' for i in range(3))+'</div>'
MCARD=f'''<button type="button" onClick="{H("plResume")}" style="display: {H("mcD")}; align-items: center; gap: 12px; padding: 14px; border-radius: 16px; border: 1px solid rgba(255,85,0,0.45); background: linear-gradient(90deg, rgba(255,85,0,0.12), rgba(255,255,255,0.02)); font-family: inherit; text-align: left">
<span style="width: 8px; height: 8px; border-radius: 50%; background: #FF5500; box-shadow: 0 0 10px #FF5500; flex-shrink: 0"></span><div style="flex-grow: 1; display: flex; flex-direction: column; gap: 2px"><span style="{FC}; font-size: 11px; font-weight: 700; letter-spacing: 2px; color: #FF9A5C">ИДЁТ ИГРА · #{H("mId")}</span><span style="{FC}; font-size: 16px; font-weight: 700; color: #FFFFFF">{H("mMapU")}</span></div><span style="{FC}; font-size: 12px; font-weight: 700; letter-spacing: 1px; color: #FFFFFF">ВЕРНУТЬСЯ ›</span></button>'''
PL_HOME=overlay("plX","plPe",55,f'''{hdr("Играть",H("plSub"),"plClose")}{PL_LEAGUE}{MCARD}{PARTY}
<div style="display: flex; align-items: center; justify-content: space-between; margin-top: 4px"><span style="{FC}; font-size: 13px; font-weight: 700; letter-spacing: 3px; color: rgba(255,255,255,0.6)">ЛОББИ · DEFAULT</span>{LIVE}</div>
<div style="display: flex; flex-direction: column; gap: 10px">{"".join(lrow(l) for l in range(LOBN))}</div>''')
# ---------- lobby ----------
# ---------- top layers: friends sheet + accept ----------
def frow(i):
    n,tag,c,elo,st,fr,bn=PL_FR[i]
    stc={"online":GRN,"ingame":"#FFB020","offline":"rgba(255,255,255,0.3)"}[st]; stt={"online":"В сети","ingame":"В матче","offline":"Не в сети"}[st]
    t=f'<span style="color: {TAGC.get(tag,"#FF7A33")}">{tag}</span> ' if tag else ''
    return f'''<div style="display: {H(f"fi{i}D")}; align-items: center; gap: 12px; padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.06)">{qav(42,10)}
<div style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 3px"><span style="{FC}; font-size: 15px; font-weight: 700; color: #FFFFFF">{t}{n}</span><span style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: rgba(255,255,255,0.55)"><span style="width: 7px; height: 7px; border-radius: 50%; background: {stc}"></span>{stt} · {elo} ELO</span></div>
<button type="button" onClick="{H("plInv"+str(i))}" style="height: 36px; padding: 0 14px; border-radius: 11px; border: {H(f"fi{i}Bd")}; background: {H(f"fi{i}B")}; color: {H(f"fi{i}F")}; {FC}; font-size: 11px; font-weight: 700; letter-spacing: 1px; white-space: nowrap">{H(f"fi{i}L")}</button></div>'''
def urow(j):
    p = f"iu{j}"
    return f'''<div style="display: {H(p+"D")}; align-items: center; gap: 12px; padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.06)"><span style="position: relative; width: 42px; height: 42px; flex-shrink: 0; display: block">{qav(42,10)}<img src="{H(p+"Av")}" alt="" style="display: {H(p+"AvD")}; position: absolute; inset: 0; width: 42px; height: 42px; border-radius: 10px; object-fit: cover"></span>
<div style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 3px"><span style="{FC}; font-size: 15px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H(p+"N")}</span><span style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: rgba(255,255,255,0.55); white-space: nowrap"><span style="width: 7px; height: 7px; border-radius: 50%; background: {H(p+"SC")}; flex-shrink: 0"></span>{H(p+"S")}</span></div>
<button type="button" onClick="{H("plInvU"+str(j))}" style="height: 36px; padding: 0 14px; border-radius: 11px; border: {H(p+"Bd")}; background: {H(p+"B")}; color: {H(p+"F")}; {FC}; font-size: 11px; font-weight: 700; letter-spacing: 1px; white-space: nowrap; flex-shrink: 0">{H(p+"L")}</button></div>'''
SHEET=f'''<div style="position: absolute; inset: 0; z-index: 88; pointer-events: {H("ivPe")}">
<div onClick="{H("plInvClose")}" style="position: absolute; inset: 0; background: rgba(0,0,0,0.6); opacity: {H("ivOp")}; transition: opacity 0.3s ease"></div>
<div role="dialog" aria-label="Друзья" style="position: absolute; left: 0; right: 0; bottom: 0; padding: 10px 18px 34px; border-radius: 24px 24px 0 0; background: #121214; border-top: 1px solid rgba(255,255,255,0.10); transform: translateY({H("ivY")}); transition: transform 0.45s cubic-bezier(.2,.9,.25,1)">
<div style="width: 40px; height: 4px; border-radius: 2px; background: rgba(255,255,255,0.2); margin: 0 auto 14px"></div>
<div style="display: flex; align-items: baseline; justify-content: space-between"><span style="{RU}; font-size: 20px; color: #FFFFFF">Позвать в пати</span><span style="{FC}; font-size: 12px; font-weight: 700; color: rgba(255,255,255,0.5)">{H("plPartyN")}</span></div>
<div style="display: flex; flex-direction: column; margin-top: 6px; max-height: 52vh; overflow-y: auto">{"".join(frow(i) for i in range(len(PL_FR)))}{"".join(urow(j) for j in range(12))}
<div style="display: {H("iuED")}; flex-direction: column; align-items: center; gap: 8px; padding: 22px 10px 6px; text-align: center"><span style="{FC}; font-size: 16px; font-weight: 700; color: rgba(255,255,255,0.75)">Друзей пока нет</span><span style="font-size: 13px; line-height: 1.45; color: rgba(255,255,255,0.45)">Найди игроков по нику или ID и добавь их в друзья — потом зови в пати</span>
<button type="button" onClick="{H("plInvFind")}" style="margin-top: 6px; height: 46px; padding: 0 22px; border: 0; border-radius: 14px; background: linear-gradient(180deg, #FF7A33, #FF5500); color: #0B0B0C; {FC}; font-size: 13px; font-weight: 700; letter-spacing: 1px">НАЙТИ ДРУЗЕЙ</button></div></div></div></div>'''
PL_CSS="@keyframes plspin{to{transform:rotate(360deg)}}"
exec(open("/home/claude/gen/play_stages.py").read())
OVERLAYS=OVERLAYS+"\n"+PL_HOME+"\n"+LOBBY+"\n"+CAPS+"\n"+DRAFT+"\n"+BAN+"\n"+TEAMS+"\n"+LOAD+"\n"+MATCH
TOPLAYER=SHEET+"\n"+ACC+"\n"+TOPLAYER
STATE_ADD=STATE_ADD+" pl: false, plv: 'home', party: [], invd: [], inv: false, lobs: [], feed: [], nextId: 6, myLob: -1, lbId: 0, lobP: [], acc: false, accT: 60, accN: 0, iAcc: false, M: [], caps: [-1, -1], caPh: 0, caRot: 0, caDur: 0, tA: [], tB: [], dI: 0, dT: 20, bans: [], bT: 20, mLive: false, mMap: 5, mId: 1, plOn: 312, mHost: 0, mSid: '', mT: 300, voice: false, chat: [], chIn: '', mSel: -1, accO: [], lbSec: 0, picks: [], dLast: '', dLastOn: false, bnDate: '',"
JS_ADD=JS_ADD+"\nTAGC = "+_pj.dumps(TAGC)+";\nPLP = "+_pj.dumps(PL_POOL,ensure_ascii=False)+";\nPLF = "+_pj.dumps(PL_FR,ensure_ascii=False)+";\nPLM = "+_pj.dumps(PL_MAPS,ensure_ascii=False)+";\nPLMI = "+_pj.dumps(PL_MAPI)+";\n"+r"""
plIv_(k, fn, ms) { clearInterval(this.ivs[k]); this.ivs[k] = setInterval(fn, ms); }
plStop_(k) { clearInterval(this.ivs[k]); delete this.ivs[k]; }
plStopAll_() { ['pl', 'lb', 'lt', 'acc', 'dr', 'dt', 'bn'].forEach(k => this.plStop_(k)); }
lvl_(e) { return this.lvOf_(e); }
plLbInv = () => { if (this.state.plv !== 'lobby') return; this.click(); this.setState({ inv: true }); };
plFree_(L, extra) { const used = new Set(extra || []); L.forEach(o => o.p.forEach(i => used.add(i))); return this.PLP.map((_, i) => i).filter(i => !used.has(i)); }
plShuf_(a) { return a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]); }
plMkLobs_() { const L = []; [3, 7, 5, 8, 2].forEach((n, l) => { const fr = this.plFree_(L); L.push({ id: l + 1, p: this.plShuf_(fr).slice(0, n), st: 0 }); }); return L; }
plOpen() { if (this.state.phase !== 5 || this.state.hstep < 5) return; this.click(); this.swipe(); const up = Object.assign(this.closeAll(), { pl: true }); if (this.state.mLive) up.plv = 'match'; if (!this.state.lobs.length) up.lobs = this.plMkLobs_(); this.setState(up); this.plTick_(); }
plClose = () => { this.click(); if (this.plLocked_ && this.plLocked_()) { this.showToast('Выйти можно после отправки скрина или отмены игры'); return; } this.swipe(); this.plStop_('pl'); this.setState({ pl: false, inv: false, fr: false, frQ: '', pf: '' }); };
plTick_() { this.plIv_('pl', () => { const s = this.state; if (!s.pl) return; const L = s.lobs.map(o => ({ id: o.id, p: o.p.slice(), st: o.st })); const l = Math.floor(Math.random() * L.length); if (l === s.myLob && s.plv !== 'home') return; const o = L[l]; let msg = '', nid = s.nextId;
  if (o.st > 0) { o.st++; if (o.st > 3) { o.id = nid++; o.p = this.plShuf_(this.plFree_(L.filter((_, k) => k !== l))).slice(0, 1 + Math.floor(Math.random() * 3)); o.st = 0; msg = 'Открыто новое лобби #' + o.id; } }
  else if (o.p.length < 10 && Math.random() < 0.7) { const fr = this.plFree_(L); if (fr.length) { const i = fr[Math.floor(Math.random() * fr.length)]; o.p.push(i); msg = this.PLP[i][0] + ' зашёл в #' + o.id; if (o.p.length === 10) { o.st = 1; msg = 'Лобби #' + o.id + ' заполнено — матч начинается'; } } }
  else if (o.p.length > 2) { const i = o.p.splice(Math.floor(Math.random() * o.p.length), 1)[0]; msg = this.PLP[i][0] + ' вышел из #' + o.id; }
  this.setState({ lobs: L, nextId: nid, feed: msg ? [msg].concat(s.feed).slice(0, 3) : s.feed, plOn: s.plOn + Math.round((Math.random() - 0.45) * 4) }); }, 1100); }
plInvOpen = () => { if (this.state.plv !== 'home') return; this.click(); this.setState({ inv: true }); };
plInvClose = () => { this.click(); this.setState({ inv: false }); };
plInvite(i) { const s = this.state, f = this.PLF[i]; if (s.party.includes(i) || s.invd.includes(i)) return; if (s.plv === 'lobby' && 1 + s.party.length + s.invd.length + s.lobP.length >= 10) { this.click(); this.showToast('В лобби больше нет мест'); return; } if (s.plv !== 'home' && s.plv !== 'lobby') { this.click(); this.showToast('Матч уже начался'); return; } if (f[4] !== 'online') { this.click(); this.showToast(f[4] === 'ingame' ? f[0] + ' сейчас в матче' : f[0] + ' не в сети'); return; } if (1 + s.party.length + s.invd.length >= 3) { this.click(); this.showToast('В пати максимум 3 игрока'); return; } this.click(); this.setState({ invd: s.invd.concat([i]) });
  this.later_(() => { const t = this.state; if (!t.invd.includes(i)) return; this.beep(660, 990, 0.18, 0.05, 'triangle'); this.setState({ invd: t.invd.filter(x => x !== i), party: t.party.concat([i]) }); this.showToast(f[0] + ' зашёл в пати'); }, 1600); }
plKick(k) { const s = this.state; if (s.plv !== 'home') return; const i = s.party[k - 1]; if (i === undefined) return; this.click(); this.setState({ party: s.party.filter(x => x !== i) }); }
plJoin(l) { if (this.mmBlock_ && this.mmBlock_()) return; const s = this.state, o = s.lobs[l], need = 1 + s.party.length; if (s.mLive) { this.click(); this.showToast('Сначала заверши текущий матч'); return; } if (o.st > 0 || o.p.length + need > 10) { this.click(); this.showToast(o.st > 0 ? 'Матч в этом лобби уже начинается' : 'Не хватает мест для твоей пати'); return; }
  this.click(); this.whoosh(); this.plIv_('lt', () => { if (this.state.plv !== 'lobby') { this.plStop_('lt'); return; } this.setState({ lbSec: (this.state.lbSec || 0) + 1 }); }, 1000); this.setState({ lbSec: 0, plv: 'lobby', inv: false, myLob: l, lbId: o.id, lobP: o.p.slice(), feed: ['Ты зашёл в лобби #' + o.id + (s.party.length ? ' с пати' : '')].concat(s.feed).slice(0, 3) }); this.later_(() => this.plFill_(), 900); }
plFill_() { this.plIv_('lb', () => { const s = this.state; if (s.plv !== 'lobby') { this.plStop_('lb'); return; } const need = 1 + s.party.length; if (s.lobP.length + need >= 10) { this.plStop_('lb'); this.later_(() => this.plAccStart_(), 800); return; }
  let L = s.lobs, fr = this.plFree_(L.filter((_, k) => k !== s.myLob), s.lobP), i;
  if (fr.length) i = fr[Math.floor(Math.random() * fr.length)]; else { L = L.map(o => ({ id: o.id, p: o.p.slice(), st: o.st })); const src = L.findIndex((o, k) => k !== s.myLob && o.st === 0 && o.p.length > 0); if (src < 0) return; i = L[src].p.pop(); }
  this.tick(); this.setState({ lobs: L, lobP: s.lobP.concat([i]), feed: [this.PLP[i][0] + ' зашёл в лобби'].concat(s.feed).slice(0, 3) }); }, 1400); }
plLeave = () => { const s = this.state; if (s.plv !== 'lobby') return; this.click(); this.swipe(); this.plStop_('lb'); this.plStop_('lt'); this.setState({ plv: 'home', myLob: -1, inv: false }); };
plAccStart_() { this.beep(523, 1046, 0.5, 0.08, 'triangle'); this.later_(() => this.beep(784, 1318, 0.4, 0.06, 'triangle'), 220); this.setState({ acc: true, accT: 60, accN: 0, iAcc: false });
  this.plIv_('acc', () => { const s = this.state; const t = s.accT - 1; let n = s.accN; if (n < 9 && Math.random() < 0.75) n++; if (s.iAcc && n >= 9) { this.plStop_('acc'); this.setState({ accN: 9, accT: t }); this.later_(() => this.plCapStart_(), 800); return; }
  if (t <= 0) { this.plStop_('acc'); this.setState({ acc: false, plv: 'home', myLob: -1 }); this.showToast('Матч отменён — не все приняли'); return; } this.setState({ accT: t, accN: n }); }, 1000); }
plAccept = () => { if (this.state.iAcc) return; this.click(); this.beep(880, 1320, 0.15, 0.05, 'triangle'); this.setState({ iAcc: true }); };
plMe_() { const s = this.state, me = this.meSt_(); return [s.nick || 'player', '', '#FF5500', me.elo, me.kd, me.avg, me.wr, 0]; }
meSt_() { const R = this.state.meR || {}, pl = R.played || 0, k = R.kills || 0, d = R.deaths || 0; return { elo: pl < 10 ? 1000 : R.elo || 1000, cal: pl < 10, played: pl, kd: (k || d) ? (k / Math.max(1, d)).toFixed(2) : '—', avg: pl ? (k / pl).toFixed(1) : '—', wr: pl ? Math.round((R.wins || 0) / pl * 100) : 0 }; }
plCapStart_() { const s = this.state; const M = [this.plMe_()].concat(s.party.map(i => { const f = this.PLF[i]; return [f[0], f[1], f[2], f[3], '1.' + (10 + i * 7), (15 + i).toFixed(1), 52 + i, 1]; }));
  s.lobP.slice(0, 10 - M.length).forEach(i => { const p = this.PLP[i]; M.push([p[0], p[1], p[2], p[3], p[4], p[5], p[6], 2]); });
  const others = this.plShuf_(M.map((m, k) => k).filter(k => M[k][7] === 2)); const caps = [others[0], others[1]];
  this.swipe(); this.setState({ acc: false, plv: 'cap', M, caps: [-1, -1], caPh: 0, caRot: 0, caDur: 0, tA: [], tB: [], bans: [] });
  const spin = (k, ph, at) => { this.later_(() => { const cur = this.state.caRot; const target = cur - (cur % 360) + 1080 + k * 36; this.whoosh(); this.setState({ caDur: 2.8, caRot: target, caPh: ph }); }, at); };
  spin(caps[0], 0, 700); this.later_(() => { this.beep(523, 784, 0.25, 0.06, 'triangle'); this.setState({ caps: [caps[0], -1], caPh: 1 }); }, 3700);
  spin(caps[1], 1, 4600); this.later_(() => { this.beep(523, 784, 0.25, 0.06, 'triangle'); this.setState({ caps: [caps[0], caps[1]], caPh: 2 }); }, 7600);
  this.later_(() => this.plDraftStart_(), 9000); }
plDraftStart_() { const s = this.state; this.swipe(); this.setState({ plv: 'draft', tA: [s.caps[0]], tB: [s.caps[1]], dI: 0, dT: 20 });
  this.plIv_('dt', () => this.setState({ dT: Math.max(0, this.state.dT - 1) }), 1000);
  this.plIv_('dr', () => { const t = this.state, M = t.M, seq = 'ABBAABBA'; let picked = new Set(t.tA.concat(t.tB)); const left = M.map((m, k) => k).filter(k => !picked.has(k)); if (!left.length) { this.plStop_('dr'); this.plStop_('dt'); this.later_(() => this.plBanStart_(), 900); return; }
    let i = t.dI; let team = seq[i] || (t.tA.length < 5 ? 'A' : 'B'); if ((team === 'A' ? t.tA : t.tB).length >= 5) team = team === 'A' ? 'B' : 'A'; const room = 5 - (team === 'A' ? t.tA : t.tB).length;
    const party = left.filter(k => M[k][7] < 2); const singles = left.filter(k => M[k][7] === 2).sort((a, b) => M[b][3] - M[a][3]); let unit;
    if (party.length && party.length <= room && (Math.random() < 0.4 || !singles.length)) unit = party; else unit = singles.length ? [singles[Math.floor(Math.random() * Math.min(3, singles.length))]] : party.slice(0, room);
    this.tick(); const up = { dI: i + unit.length, dT: 20 }; up[team === 'A' ? 'tA' : 'tB'] = (team === 'A' ? t.tA : t.tB).concat(unit); this.setState(up);
    if (unit.includes(0)) { this.beep(660, 990, 0.25, 0.06, 'triangle'); this.showToast('Тебя выбрал капитан ' + M[team === 'A' ? t.caps[0] : t.caps[1]][0]); } }, 1500); }
plBanStart_() { this.swipe(); this.setState({ plv: 'ban', bans: [], bT: 20 });
  this.plIv_('dt', () => this.setState({ bT: Math.max(0, this.state.bT - 1) }), 1000);
  this.plIv_('bn', () => { const t = this.state; if (t.bans.length >= 6) { this.plStop_('bn'); this.plStop_('dt'); const left = [0, 1, 2, 3, 4, 5, 6].filter(m => !t.bans.some(b => b[0] === m)); this.setState({ mMap: left[0] }); this.later_(() => this.plTeams_(), 1300); return; }
    const free = [0, 1, 2, 3, 4, 5, 6].filter(m => !t.bans.some(b => b[0] === m)); const m = free[Math.floor(Math.random() * free.length)]; this.tick(); this.setState({ bans: t.bans.concat([[m, t.bans.length % 2]]), bT: 20 }); }, 1700); }
plTeams_() { this.swipe(); this.beep(523, 1046, 0.4, 0.06, 'triangle'); this.setState({ plv: 'teams' }); this.later_(() => { this.whoosh(); this.setState({ plv: 'load' }); }, 3600); this.later_(() => { const s = this.state; this.swipe(); this.setState({ plv: 'home', myLob: -1, mLive: true }); const a = this.plAvg_(s.tA), b = this.plAvg_(s.tB), p = Math.round(100 / (1 + Math.pow(10, (b - a) / 400))); this.showToast('Составы готовы · баланс ' + p + ' : ' + (100 - p)); }, 6400); }
plAvg_(t) { const M = this.state.M; return t.length ? Math.round(t.reduce((x, k) => x + M[k][3], 0) / t.length) : 0; }
plEnd = () => { this.click(); this.setState({ mLive: false, mId: this.state.mId + 1 }); this.showToast('Матч завершён'); };
plCopyId = () => { this.click(); this.showToast('ID лобби скопирован'); };
plCopyPw = () => { this.click(); this.showToast('Пароль скопирован'); };
"""
RENDER_FN=RENDER_FN+r"""
plVals(s) {
  const v = {}, P = this.PLP, F = this.PLF, M = s.M, f = this.fmt.bind(this), meNick = s.nick || 'player';
  v.plX = s.pl ? '0%' : '105%'; v.plPe = s.pl ? 'auto' : 'none'; v.plClose = this.plClose; v.plOnline = f(s.plOn);
  v.plSub = s.mLive ? 'Ты в матче' : (s.party.length ? 'Пати ' + (1 + s.party.length) + '/3 · выбери лобби' : 'Выбери лобби или позови друзей');
  v.plPartyN = (1 + s.party.length) + '/3'; v.plInvOpen = this.plInvOpen; v.plInvClose = this.plInvClose;
  const LOGO = '/_blob/dadc7e09f421ca78c354b6ee3d7a2775';
  for (let k = 0; k < 3; k++) { const i = k === 0 ? -2 : s.party[k - 1]; const has = k === 0 || i !== undefined; let fr = -1, bn = -1;
    if (k === 0) { const MC = s.myClan; v['pcNick0'] = meNick; v['pcTag0'] = MC ? '[' + MC.tag + '] ' : ''; v['pcTagC0'] = '#FFFFFF'; v['pcTagNc0'] = MC && MC.color ? 'nc nc-' + MC.color : ''; { const me = this.meSt_(); v['pcElo0'] = me.cal ? Math.min(me.played, 10) + '/10' : String(me.elo); v['pcEloS0'] = 'ELO'; v['pcCalD0'] = me.cal ? 'flex' : 'none'; v['pcPillD0'] = me.cal ? 'none' : 'inline-flex'; v['pcKD0'] = me.kd; v['pcAV0'] = me.avg; } v['pcIni0'] = ''; v['pcCol0'] = '#0B0B0C'; v['pcImg0'] = s.avUrl ? 1 : 0; v['pcRole0'] = 'ЛИДЕР'; v['pcRoleC0'] = '#FF9A5C'; fr = s.fEq; bn = s.bEq; }
    else if (has) { const p = F[i]; v['pcTagNc' + k] = ''; v['pcNick' + k] = p[0]; v['pcTag' + k] = p[1] ? p[1] + ' ' : ''; v['pcTagC' + k] = this.TAGC[p[1]] || '#FF7A33'; v['pcKD' + k] = '1.' + (10 + i * 7); v['pcAV' + k] = (15 + i).toFixed(1); v['pcElo' + k] = String(p[3]); v['pcEloS' + k] = 'ELO'; v['pcCalD' + k] = 'none'; v['pcPillD' + k] = 'inline-flex'; v['pcIni' + k] = ''; v['pcCol' + k] = '#0B0B0C'; v['pcImg' + k] = 0; v['pcRole' + k] = 'В ПАТИ'; v['pcRoleC' + k] = '#2BD46A'; fr = p[5]; bn = p[6]; v['plKick' + k] = () => this.plKick(k); }
    else { v['pcTagNc' + k] = ''; v['pcNick' + k] = ''; v['pcTag' + k] = ''; v['pcTagC' + k] = 'transparent'; v['pcKD' + k] = ''; v['pcAV' + k] = ''; v['pcElo' + k] = ''; v['pcEloS' + k] = 'ELO'; v['pcCalD' + k] = 'none'; v['pcPillD' + k] = 'inline-flex'; v['pcIni' + k] = ''; v['pcCol' + k] = 'transparent'; v['pcImg' + k] = 0; v['pcRole' + k] = ''; v['pcRoleC' + k] = 'transparent'; v['plKick' + k] = () => {}; }
    v['pcAn' + k] = has ? 'pcFloat' : 'none'; v['pcOp' + k] = has ? 1 : 0; v['pcY' + k] = has ? '0px' : '14px'; v['pcED' + k] = has ? 'none' : 'flex'; v['pcKickD' + k] = has && k > 0 && s.plv === 'home' ? 'block' : 'none';
    v['pcBd' + k] = k === 0 ? 'rgba(255,85,0,0.55)' : (has ? 'rgba(43,212,106,0.45)' : 'rgba(255,255,255,0.08)'); v['pcBg' + k] = has ? '#0E0E10' : 'rgba(255,255,255,0.02)'; v['pcAvB' + k] = fr >= 0 && has ? '0' : '2px solid rgba(255,255,255,0.85)'; v['pcAvR' + k] = this.fr_(has ? fr : -1, 60, 12);
    v['pcFr' + k] = this.FR[fr >= 0 ? fr : 0][0]; v['pcFrOp' + k] = fr >= 0 && has ? 1 : 0; const g = this.fg(fr >= 0 ? fr : 0, 60); v['pcFrL' + k] = g[0]; v['pcFrT' + k] = g[1]; v['pcFrW' + k] = g[2];
    v['pcBan' + k] = this.BN[bn >= 0 ? bn : 0][0]; v['pcBanOp' + k] = bn >= 0 && has ? 1 : 0; v['pcDbOp' + k] = bn < 0 && has ? 1 : 0; v['pcBanPos' + k] = this.BFOC[bn >= 0 ? bn : 0] + '%'; }
  
  for (let i = 0; i < F.length; i++) { const inP = s.party.includes(i), pend = s.invd.includes(i), st = F[i][4], full = 1 + s.party.length + s.invd.length >= 3;
    let L = 'ПОЗВАТЬ', B = 'linear-gradient(180deg, #FF7A33, #FF5500)', Fg = '#0B0B0C', Bd = '0';
    if (inP) { L = 'В ПАТИ ✓'; B = 'transparent'; Fg = '#2BD46A'; Bd = '1px solid rgba(43,212,106,0.5)'; } else if (pend) { L = 'ЖДЁМ…'; B = 'rgba(255,255,255,0.06)'; Fg = '#FFFFFF'; Bd = '1px solid rgba(255,255,255,0.15)'; }
    else if (st !== 'online' || full) { L = st === 'ingame' ? 'В МАТЧЕ' : (st === 'offline' ? 'НЕ В СЕТИ' : 'ПАТИ ПОЛНАЯ'); B = 'rgba(255,255,255,0.04)'; Fg = 'rgba(255,255,255,0.35)'; Bd = '1px solid rgba(255,255,255,0.08)'; }
    v['fi' + i + 'D'] = s.frL.includes('f' + i) ? 'flex' : 'none'; v['fi' + i + 'L'] = L; v['fi' + i + 'B'] = B; v['fi' + i + 'F'] = Fg; v['fi' + i + 'Bd'] = Bd; v['plInv' + i] = () => this.plInvite(i); }
  { const U = s.frL.filter(r => String(r)[0] === 'u'), demoF = s.frL.some(r => String(r)[0] === 'f');
    for (let j = 0; j < 12; j++) { const r = U[j], p = 'iu' + j; if (!r) { v[p + 'D'] = 'none'; v[p + 'N'] = ''; v[p + 'S'] = ''; v[p + 'SC'] = 'transparent'; v[p + 'Av'] = ''; v[p + 'AvD'] = 'none'; v[p + 'L'] = ''; v[p + 'B'] = 'transparent'; v[p + 'F'] = 'transparent'; v[p + 'Bd'] = '0'; v['plInvU' + j] = () => {}; continue; }
      const P = this.frP_(r), on = P.st === 'online';
      v[p + 'D'] = 'flex'; v[p + 'N'] = P.nick; v[p + 'Av'] = P.av || ''; v[p + 'AvD'] = P.av ? 'block' : 'none'; v[p + 'SC'] = on ? '#2BD46A' : 'rgba(255,255,255,0.3)';
      v[p + 'S'] = (on ? 'В сети' : 'Не в сети') + ' · ' + (P.cal ? 'калибровка ' + Math.min(P.mt, 10) + '/10' : 'уровень ' + this.lvOf_(P.elo) + ' · ' + P.elo + ' ELO');
      v[p + 'L'] = on ? 'ПОЗВАТЬ' : 'НЕ В СЕТИ'; v[p + 'B'] = on ? 'linear-gradient(180deg, #FF7A33, #FF5500)' : 'rgba(255,255,255,0.04)'; v[p + 'F'] = on ? '#0B0B0C' : 'rgba(255,255,255,0.35)'; v[p + 'Bd'] = on ? '0' : '1px solid rgba(255,255,255,0.08)';
      v['plInvU' + j] = () => { this.click(); this.showToast(on ? 'Пати с друзьями заработает вместе с живыми лобби' : P.nick + ' сейчас не в сети'); }; }
    v.iuED = !U.length && !demoF ? 'flex' : 'none'; v.plInvFind = () => { this.setState({ inv: false }); this.plFrOpen(); }; }
  v.ivPe = s.inv ? 'auto' : 'none'; v.ivOp = s.inv ? 1 : 0; v.ivY = s.inv ? '0%' : '105%';
  for (let i = 0; i < 3; i++) v['plF' + i] = s.feed[i] || ' ';
  const need = 1 + s.party.length;
  const LVC = e => { const L = this.lvl_(e); return [L, L >= 10 ? '#FF3B45' : L >= 8 ? '#FF7A33' : L >= 4 ? '#FFC53D' : L >= 2 ? '#2BD46A' : '#B4B4BC']; };
  for (let l = 0; l < 5; l++) { const o = s.lobs[l] || { id: 0, p: [], st: 0 }; const n = o.p.length, startF = o.st > 0;
    v['lId' + l] = o.id; v['lN' + l] = n; v['lBd' + l] = startF ? 'rgba(255,176,32,0.5)' : (n ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.06)');
    const ok = !startF && n + need <= 10 && !s.mLive; v['lBt' + l] = startF ? 'ЗАПУСК' : (s.mLive ? 'В МАТЧЕ' : (ok ? 'ВОЙТИ' : 'НЕТ МЕСТ'));
    v['lBtB' + l] = ok ? 'linear-gradient(180deg, #FF7A33, #FF5500)' : 'rgba(255,255,255,0.06)'; v['lBtF' + l] = ok ? '#0B0B0C' : 'rgba(255,255,255,0.4)'; v['lBtS' + l] = ok ? '0 6px 18px rgba(255,85,0,0.35)' : 'none'; v['plJ' + l] = () => this.plJoin(l);
    for (let j = 0; j < 10; j++) { v['lg' + l + '_' + j] = j < n ? 'linear-gradient(90deg, #FF5500, #FF7A33)' : 'rgba(255,255,255,0.08)'; v['lgs' + l + '_' + j] = j < n ? '0 0 8px rgba(255,85,0,0.45)' : 'none';
      const i = o.p[j], k = 'lc' + l + '_' + j; if (i !== undefined) { const p = P[i], c = LVC(p[3]); v[k + 'D'] = 'flex'; v[k + 'N'] = p[0]; v[k + 'LC'] = c[1]; v[k + 'LN'] = String(c[0]); v[k + 'Bd'] = 'rgba(255,255,255,0.10)'; }
      else { v[k + 'D'] = 'none'; v[k + 'N'] = ''; v[k + 'LC'] = '#B4B4BC'; v[k + 'LN'] = ''; v[k + 'Bd'] = 'transparent'; } }
    v['lPD' + l] = n ? 'flex' : 'none';
    v['lFt' + l] = n ? 'ср. ELO ' + f(Math.round(o.p.reduce((x, i) => x + P[i][3], 0) / n)) : 'пусто — зайди первым';
    v['lStD' + l] = startF || n >= 8 ? 'inline-block' : 'none'; v['lSt' + l] = startF ? 'МАТЧ НАЧИНАЕТСЯ' : 'ПОЧТИ ЗАПОЛНЕНО'; v['lStC' + l] = startF ? '#0B0B0C' : '#FFB020'; v['lStB' + l] = startF ? '#FFB020' : 'rgba(255,176,32,0.14)'; }
  // lobby
  const inLobby = s.plv === 'lobby'; v.lbOp = s.pl && inLobby ? 1 : 0; v.lbPe = s.pl && inLobby ? 'auto' : 'none'; v.plLeave = this.plLeave; v.plLbInv = this.plLbInv; v.lbId = s.lbId;
  const LV = [['me']].concat(s.party.map(i => ['f', i])).concat(s.lobP.map(i => ['p', i])); const cnt = Math.min(10, LV.length);
  const sec = s.lbSec || 0; v.lbMM = String(Math.floor(sec / 60)).padStart(2, '0'); v.lbSS = String(sec % 60).padStart(2, '0');
  const elos = LV.slice(0, 10).map(e => e[0] === 'me' ? this.meSt_().elo : e[0] === 'f' ? F[e[1]][3] : P[e[1]][3]); v.lbAvg = f(Math.round(elos.reduce((a, b) => a + b, 0) / elos.length));
  v.lbN = cnt; v.lbPct = cnt * 10 + '%'; const left = 10 - cnt;
  v.lbEta = left > 0 ? '≈ ' + Math.max(1, Math.round(left * 2.7)) + ' мин до матча' : 'Лобби заполнено'; v.lbHint = left > 0 ? 'ищем ещё ' + left + ' — матч стартует, как только лобби заполнится' : 'все на месте — сейчас начнётся подтверждение матча';
  for (let j = 0; j < 10; j++) { const e = LV[j], k = 'lv' + j;
    if (e) { let nk, el, mine = e[0] === 'me', pty = e[0] === 'f'; if (mine) { nk = meNick; el = this.meSt_().elo; } else if (pty) { nk = F[e[1]][0]; el = F[e[1]][3]; } else { nk = P[e[1]][0]; el = P[e[1]][3]; } const c = mine && this.meSt_().cal ? ['?', '#B4B4BC'] : LVC(el);
      v[k + 'FD'] = 'block'; v[k + 'ED'] = 'none'; v[k + 'K'] = 1; v[k + 'N'] = nk; v[k + 'E'] = mine && this.meSt_().cal ? Math.min(this.meSt_().played, 10) + '/10' : f(el); const lc_ = mine && this.meSt_().cal; v[k + 'CalD'] = lc_ ? 'block' : 'none'; v[k + 'ENd'] = lc_ ? 'none' : 'inline'; v[k + 'LvD'] = lc_ ? 'none' : 'block'; v[k + 'LC'] = c[1]; v[k + 'LN'] = String(c[0]); v[k + 'Img'] = mine && s.avUrl ? 1 : 0;
      v[k + 'B'] = mine ? 'linear-gradient(180deg, rgba(255,85,0,0.14), #121215)' : '#121215'; v[k + 'Bd'] = mine ? '2px solid #FF5500' : (pty ? '1px solid rgba(255,122,51,0.45)' : '1px solid rgba(255,255,255,0.08)'); v[k + 'Sh'] = mine ? '0 0 18px rgba(255,85,0,0.35)' : 'none';
      v[k + 'NC'] = '#FFFFFF'; v[k + 'EC'] = mine ? '#FF9A5C' : 'rgba(255,255,255,0.85)'; }
    else { v[k + 'CalD'] = 'none'; v[k + 'ENd'] = 'inline'; v[k + 'LvD'] = 'block'; v[k + 'FD'] = 'none'; v[k + 'ED'] = 'flex'; v[k + 'K'] = 0.6; v[k + 'N'] = 'ждём…'; v[k + 'E'] = ' '; v[k + 'LC'] = '#B4B4BC'; v[k + 'LN'] = ''; v[k + 'Img'] = 0; v[k + 'B'] = 'rgba(255,255,255,0.015)'; v[k + 'Bd'] = '1px solid rgba(255,255,255,0.06)'; v[k + 'Sh'] = 'none'; v[k + 'NC'] = 'rgba(255,255,255,0.3)'; v[k + 'EC'] = 'rgba(255,255,255,0.3)'; } }
  return v;
}
"""
RENDER_ADD=RENDER_ADD+"\n    ...this.plVals(s), ...this.plVals2(s), ...this.plVals3(s),"
JS_ADD=JS_ADD+PS_JS+PS2_JS
RENDER_FN=RENDER_FN+PS_RENDER+PS2_RENDER
exec(open('/home/claude/gen/friends_ui.py').read())
