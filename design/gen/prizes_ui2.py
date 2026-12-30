# Interactive overlays v2: tabs prizes, cosmetics shop, cases, reveal, coin purchase
exec(open('/home/claude/gen/freeprizes.py').read().split("Y=10800")[0])
exec(open('/home/claude/gen/catalog.py').read())
_src=open('/home/claude/gen/freeprizes.py').read()
exec(_src[_src.index("WINS=["):_src.index("BB=f'''")])
def H(n): return "{{"+n+"}}"
LOGOU="/_blob/dadc7e09f421ca78c354b6ee3d7a2775"
CSTAR='<svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" fill="currentColor"></path></svg>'
def overlay(xhole,pehole,z,inner):
    return f'''<div class="scr" style="position: absolute; inset: 0; z-index: {z}; overflow-y: auto; overflow-x: hidden; background: #070708; transform: translateX({H(xhole)}); transition: transform 0.55s cubic-bezier(.77,0,.18,1); pointer-events: {H(pehole)}">
<div style="position: relative; width: 390px; min-height: 844px"><div aria-hidden="true" style="position: absolute; left: -100px; top: -140px; width: 600px; height: 600px; border-radius: 50%; background: radial-gradient(circle, rgba(255,85,0,0.16), rgba(255,85,0,0) 62%)"></div>
<div style="position: relative; padding: 22px 16px 120px; display: flex; flex-direction: column; gap: 14px">{inner}</div></div></div>'''
def hdr(title,sub,onclick):
    return f'''<div style="display: flex; align-items: center; gap: 12px"><button type="button" onClick="{H(onclick)}" aria-label="Назад" style="width: 42px; height: 42px; border-radius: 12px; {GL}; display: flex; align-items: center; justify-content: center; padding: 0; flex-shrink: 0">{BACK}</button><div style="display: flex; flex-direction: column; gap: 2px; flex-grow: 1; min-width: 0"><span style="{RU}; font-size: 20px; line-height: 1.1; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{title}</span><span style="font-size: 12px; color: rgba(255,255,255,0.5); white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{sub}</span></div>
<div style="display: flex; align-items: center; gap: 7px; padding: 8px 12px; border-radius: 999px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.10); {SA}; font-size: 16px; color: #FFFFFF; white-space: nowrap; flex-shrink: 0">{coin(18)}{H("balS")}</div></div>'''
# ---------------- prizes (variant B tabs) ----------------
def cell3():
    return f'''<div style="position: relative; height: 112px; border-radius: 16px; background: {H("d3Bg")}; border: {H("d3Bd")}; box-shadow: {H("d3Sh")}; display: flex; flex-direction: column; align-items: center; justify-content: space-between; padding: 9px 4px 9px; transition: background 0.4s ease, box-shadow 0.4s ease">
<span style="{FC}; font-size: 10px; font-weight: 700; letter-spacing: 1.5px; color: {H("d3LabC")}">{H("d3Lab")}</span>
<span style="opacity: {H("d3CoinOp")}; transition: opacity 0.4s ease">{coin(36)}</span>
<span style="{SA}; font-size: 18px; line-height: 1; color: {H("d3AmtC")}">+75</span>
<span style="{FC}; font-size: 10px; font-weight: 700; letter-spacing: 1px; color: {H("d3BotC")}; background: {H("d3BotBg")}; border-radius: 6px; padding: 2px 7px">{H("d3Bot")}</span></div>'''
DAILY='<div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 7px">'+day_cell(1,25)+day_cell(2,50)+cell3()+day_cell(4,100)+day_cell(5,150)+day_cell(6,200)+day7()+'</div>'
CLAIM=f'''<button type="button" onClick="{H("claim")}" style="height: 54px; border-radius: 16px; border: 0; background: {H("clBg")}; box-shadow: {H("clSh")}; color: {H("clFg")}; {FC}; font-size: 15px; font-weight: 700; letter-spacing: 1.5px; transition: background 0.3s ease">{H("clLbl")}</button>'''
SPIN=f'''<button type="button" onClick="{H("spin")}" style="height: 58px; border-radius: 18px; border: 0; background: {H("spBg")}; box-shadow: {H("spSh")}; color: {H("spFg")}; {RU}; font-size: 19px; letter-spacing: 2px; display: flex; align-items: center; justify-content: center; gap: 10px">{H("spLbl")}<span style="{FC}; font-size: 12px; font-weight: 700; letter-spacing: 1px; background: rgba(0,0,0,0.15); border-radius: 8px; padding: 3px 8px">{H("spSub")}</span></button>'''
TRIES='<div style="display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 12px; color: rgba(255,255,255,0.55)">Попытки '+"".join(f'<span style="width: 10px; height: 10px; border-radius: 50%; background: {H("td"+str(k))}"></span>' for k in range(3))+'<span>· +1 за каждые 3 матча</span></div>'
def ptabbtn(i,label,dot):
    return f'<button type="button" onClick="{H("pt"+str(i))}" style="flex: 1; display: flex; align-items: center; justify-content: center; gap: 7px; height: 42px; border-radius: 12px; border: 0; background: {H("ptBg"+str(i))}; box-shadow: {H("ptSh"+str(i))}; color: {H("ptC"+str(i))}; {FC}; font-size: 13px; font-weight: 700; letter-spacing: 1.5px; transition: background 0.3s ease, color 0.3s ease">{label}<span style="width: 7px; height: 7px; border-radius: 50%; background: #2BD46A; opacity: {H(dot)}"></span></button>'
TABS=f'<div style="display: flex; gap: 4px; padding: 4px; border-radius: 15px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08)">{ptabbtn(0,"НАГРАДЫ","dotD")}{ptabbtn(1,"РУЛЕТКА","dotS")}</div>'

def wc_art(kind,html):
    return f'<div style="position: absolute; inset: 0; display: {H("rkf_"+kind)}; align-items: center; justify-content: center; opacity: {H("rk_"+kind)}">{html}</div>'
WC_FRAME=f'<div style="position: relative; width: 92px; height: 92px"><div style="position: absolute; inset: 0; border-radius: 20px; overflow: hidden; background: linear-gradient(160deg, #2A2A30, #111113)"><img src="{H("avShow")}" alt="" style="width: 100%; height: 100%; object-fit: cover"></div><img src="{H("rvFrame")}" alt="" style="position: absolute; left: -24px; top: -24px; width: 140px; height: 140px"></div>'
WC_BANNER=f'<div style="width: 300px; height: 92px; border-radius: 12px; overflow: hidden; border: 1px solid rgba(255,255,255,0.10)"><img src="{H("rvBanner")}" alt="" style="width: 100%; height: 100%; object-fit: cover; object-position: {H("rvBPos")} center"></div>'
def wincard(ctx,top,origin,fill=False):
    return f'''<div role="dialog" aria-label="Получен предмет" style="position: absolute; left: 0; right: 0; top: {top}; {"bottom: 0; display: flex; flex-direction: column;" if fill else ""} z-index: 5; opacity: {H("wc"+ctx+"Op")}; transform: scale({H("wc"+ctx+"S")}); transform-origin: {origin}; pointer-events: {H("wc"+ctx+"Pe")}; transition: opacity 0.3s ease, transform 0.45s cubic-bezier(.2,.8,.2,1)">
<div style="border-radius: 20px; background: #111113; border: 1px solid rgba(255,255,255,0.10); border-top: 3px solid {H("rvRarC")}; box-shadow: 0 18px 44px rgba(0,0,0,0.65); padding: 14px 16px 16px; display: flex; flex-direction: column; gap: 10px; box-sizing: border-box; {"flex: 1;" if fill else ""}">
<div style="display: flex; align-items: center; justify-content: space-between; gap: 10px"><span style="font-size: 12px; color: rgba(255,255,255,0.5); white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("rvHead")}</span><span style="display: inline-flex; align-items: center; gap: 6px; flex-shrink: 0; {FC}; font-size: 12px; font-weight: 700; color: {H("rvRarC")}"><span style="width: 7px; height: 7px; border-radius: 2px; background: {H("rvRarC")}"></span>{H("rvRarT")}</span></div>
<div style="position: relative; {"flex: 1; min-height: 120px" if fill else "height: 140px"}; border-radius: 14px; background: #0B0B0D; border: 1px solid rgba(255,255,255,0.06); overflow: hidden">
{wc_art("coin",coin_stack(120))}{wc_art("frame",WC_FRAME)}{wc_art("banner",WC_BANNER)}{wc_art("case",case3d(150,"crimson"))}</div>
<div style="display: flex; flex-direction: column; gap: 4px"><span style="{FC}; font-size: 22px; font-weight: 700; line-height: 1.15; color: #FFFFFF">{H("rvName")}</span><span style="font-size: 13px; line-height: 1.4; color: rgba(255,255,255,0.55)">{H("rvSub")}</span></div>
<div style="display: flex; gap: 8px; margin-top: 2px"><button type="button" onClick="{H("rvMain")}" style="flex: 1.3; height: 48px; border-radius: 14px; border: 0; background: #FF5500; color: #0B0B0C; {FC}; font-size: 15px; font-weight: 700; letter-spacing: 1px">{H("rvB1")}</button><button type="button" onClick="{H("rvAlt")}" style="flex: 1; height: 48px; border-radius: 14px; border: 1px solid rgba(255,255,255,0.14); background: transparent; color: #FFFFFF; {FC}; font-size: 14px; font-weight: 700; letter-spacing: 1px; display: {H("rvB2D")}">{H("rvB2")}</button></div></div></div>'''
PANE0=f'<div style="width: 358px; flex-shrink: 0; display: flex; flex-direction: column; gap: 14px">{daily_head()}{DAILY}{CLAIM}{NEXT}</div>'
exec(open('/home/claude/gen/skins.py').read())
exec(open('/home/claude/gen/wheel_ui.py').read())
FREE=overlay("freeX","freePe",50,f'''{hdr("Бесплатные призы",H("freeSub"),"closeFree")}{TABS}
<div style="overflow: hidden; margin: -14px -16px 0; padding: 14px 16px 0"><div style="display: flex; gap: 32px; align-items: flex-start; transform: translateX({H("ptX")}); transition: transform 0.5s cubic-bezier(.77,0,.18,1)">{PANE0}{PANE1}</div></div>''')
# ---------------- cosmetics ----------------
def avatar_box(size, frame_hole_src, frame_hole_op, extra=""):
    pad=round(size*0.25)
    return f'''<div style="position: relative; width: {size}px; height: {size}px; flex-shrink: 0; {extra}"><div style="position: absolute; inset: 0; border-radius: {H(frame_hole_src+"R")}; overflow: hidden; background: linear-gradient(160deg, #2A2A30, #111113); border: {H(frame_hole_src+"B")}; box-sizing: border-box"><img src="{H("avShow")}" alt="" style="width: 100%; height: 100%; object-fit: cover"></div>
<img src="{H(frame_hole_src)}" alt="" style="position: absolute; left: {H(frame_hole_src+"L")}; top: {H(frame_hole_src+"T")}; width: {H(frame_hole_src+"W")}; height: {H(frame_hole_src+"W")}; pointer-events: none; opacity: {H(frame_hole_op)}; transition: opacity 0.3s ease"></div>'''
def mini_profile(ban_src,ban_op,fr_src,fr_op):
    return f'''<div style="position: relative; overflow: hidden; border-radius: 22px; background: #121214; border: 1px solid rgba(255,255,255,0.10)">
<div style="position: relative; height: 92px; background: linear-gradient(135deg, #2A1206, #0F0F11 70%)"><img src="{H(ban_src)}" alt="" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: {H(ban_src+"Pos")} center; transform: scale(1.04); transform-origin: {H(ban_src+"Pos")} center; opacity: {H(ban_op)}; transition: opacity 0.3s ease"><div style="position: absolute; left: 0; right: 0; bottom: 0; height: 40px; background: linear-gradient(180deg, rgba(18,18,20,0), #121214)"></div>
<span style="position: absolute; top: 10px; left: 12px; {FC}; font-size: 10px; font-weight: 700; letter-spacing: 2px; color: rgba(255,255,255,0.6); background: rgba(0,0,0,0.45); border-radius: 6px; padding: 2px 7px">ПРЕДПРОСМОТР</span></div>
<div style="position: relative; z-index: 1; display: flex; align-items: flex-end; gap: 24px; padding: 0 14px 18px 28px; margin-top: -44px">{avatar_box(72,fr_src,fr_op)}
<div style="display: flex; flex-direction: column; gap: 3px; padding-bottom: 4px; min-width: 0"><span style="{FC}; font-size: 19px; font-weight: 700; color: #FFFFFF">{H("nickShow")}</span><span style="font-size: 12px; color: rgba(255,255,255,0.5)">ID {H("gidShow")}</span></div></div></div>'''
def selinfo(p):
    return f'''<div style="display: flex; align-items: center; justify-content: space-between; gap: 10px"><div style="display: flex; flex-direction: column; gap: 3px; min-width: 0"><span style="{RU}; font-size: 18px; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H(p+"Name")}</span><span style="{FC}; font-size: 11px; font-weight: 700; letter-spacing: 2px; color: {H(p+"RarC")}">{H(p+"Rar")}</span></div>
<button type="button" onClick="{H(p+"Do")}" style="height: 48px; padding: 0 18px; border-radius: 14px; border: {H(p+"ActBd")}; background: {H(p+"ActBg")}; color: {H(p+"ActFg")}; {FC}; font-size: 14px; font-weight: 700; letter-spacing: 1px; display: flex; align-items: center; gap: 6px; white-space: nowrap; flex-shrink: 0">{H(p+"Act")}<span style="display: {H(p+"CoinD")}; line-height: 0">{coin(16)}</span></button></div>'''
FTILES='<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px">'+"".join(f'''<button type="button" onClick="{H("sf"+str(i))}" style="position: relative; overflow: hidden; border-radius: 16px; padding: 10px 6px 9px; background: #101012; border: 1.5px solid {H("fTB"+str(i))}; display: flex; flex-direction: column; align-items: center; gap: 4px; font-family: inherit">
<span aria-hidden="true" style="position: absolute; left: 0; right: 0; top: 0; height: 2px; background: {RAR[r][1]}"></span>
<div style="position: relative; width: 82px; height: 80px; display: flex; align-items: center; justify-content: center">{frame_on(i,round(76*FRFIT[i][0]/360))}</div>
<span style="font-size: 11.5px; font-weight: 600; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%">{n}</span>
<span style="{SA}; font-size: 13px; color: {H("fTC"+str(i))}">{H("fTP"+str(i))}</span></button>''' for i,(u,n,r,pr) in enumerate(CAT_FRAMES) if i not in FRAME_GONE)+'</div>'
FRAMES_OV=overlay("fsX","fsPe",52,f'''{hdr("Рамки",f"{len(FRAMES_ON) - 2} рамок · за монеты","closeFS")}{mini_profile("pvBan","pvBanOp","fsPrev","fsPrevOp")}{selinfo("fs")}{sec("ВСЕ РАМКИ")}{FTILES}''')
BTILES='<div style="display: flex; flex-direction: column; gap: 8px">'+"".join(f'''<button type="button" onClick="{H("sb"+str(i))}" style="position: relative; overflow: hidden; height: 78px; border-radius: 16px; padding: 0; background: #101012; border: 1.5px solid {H("bTB"+str(i))}; font-family: inherit; text-align: left">
<img src="{u}" alt="" style="position: absolute; inset: 0; width: 100%; height: 100%; {banner_style(i)}">
<span aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(90deg, rgba(7,7,9,0.88), rgba(7,7,9,0.62) 30%, rgba(7,7,9,0) 62%), linear-gradient(0deg, rgba(7,7,9,0.55), rgba(7,7,9,0) 45%)"></span>
<span aria-hidden="true" style="position: absolute; left: 0; top: 0; bottom: 0; width: 3px; background: {RAR[r][1]}"></span>
<div style="position: absolute; left: 16px; top: 50%; transform: translateY(-50%); display: flex; flex-direction: column; gap: 3px"><span style="{FC}; font-size: 15px; font-weight: 700; color: #FFFFFF">{n}</span><span style="{FC}; font-size: 10px; font-weight: 700; letter-spacing: 1.5px; color: {RAR[r][1]}">{RAR[r][0]}</span></div>
<span style="position: absolute; right: 10px; bottom: 8px; {SA}; font-size: 13px; color: {H("bTC"+str(i))}; background: rgba(0,0,0,0.55); border-radius: 7px; padding: 2px 8px">{H("bTP"+str(i))}</span></button>''' for i,(u,n,r,pr) in enumerate(CAT_BANNERS))+'</div>'
BANNERS_OV=overlay("bsX","bsPe",52,f'''{hdr("Баннеры",f"{len(CAT_BANNERS)} баннеров · за монеты","closeBS")}{mini_profile("bsPrev","bsPrevOp","pvFr","pvFrOp")}{selinfo("bs")}{sec("ВСЕ БАННЕРЫ")}{BTILES}''')
# ---------------- cases ----------------
CASE_LIST=[("crimson","Crimson",5000),("emerald","Emerald",5000),("cobalt","Cobalt",7500),("violet","Violet",9000),("onyx","Onyx",12000),("ember","Ember",15000),("gold","Gold",25000),("jack","Jack",25000),("wtfbob","WTFBOB",25000),("week","недели",0)] # the last one is the case of the 7th day (catalog.py WEEK_CASE)
assert CASE_LIST[WEEK_CASE][0]=="week"
def week_case(z): return f'<img src="{WK_ART}" alt="Кейс недели" style="display: block; width: {z}px; height: {z}px; object-fit: contain">'
NAMED={"jack":("/_blob/c8bb632928c637701fa26087ee30935e","#3D6BFF"),"wtfbob":("/_blob/2f304e5b85ac9964016ba904c7931b04","#19D3B0")}
exec(open("/home/claude/gen/skins.py").read())
exec(open("/home/claude/gen/named_cases.py").read())
def ntile(i):
    k,n,p=CASE_LIST[i]; url,c=NAMED[k]; price=f"{p:,}".replace(","," ")
    return f'''<button type="button" onClick="{H("oc"+str(i))}" style="position: relative; overflow: hidden; border-radius: 22px; padding: 12px 10px 14px; background: linear-gradient(180deg, {c}26, #0C0C10 62%); border: 1px solid {c}AA; box-shadow: 0 0 24px {c}33; display: flex; flex-direction: column; align-items: center; gap: 10px; text-align: center">
<span style="align-self: flex-start; {FC}; font-size: 10.5px; font-weight: 700; letter-spacing: 2px; color: #F2C24A">ЛЕГЕНДАРНЫЙ</span>
<div style="position: relative; width: 100%; height: 132px; border-radius: 14px; background: radial-gradient(circle at 50% 60%, {c}30, rgba(0,0,0,0) 65%), #07070A; display: flex; align-items: center; justify-content: center; overflow: hidden"><span class="floatcase" style="display: block; line-height: 0">{named_case(140,k)}</span></div>
<span style="{RU}; font-size: 20px; letter-spacing: 1.5px; color: #FFFFFF">{n.upper()}</span>
<span style="display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 11px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.10); {SA}; font-size: 17px; color: #FFD66B">{coin(16)}{price}</span></button>'''
def ctile(i):
    k,n,p=CASE_LIST[i]; c=CASE_COLORS[k]
    return f'''<button type="button" onClick="{H("oc"+str(i))}" style="position: relative; overflow: hidden; border-radius: 20px; padding: 10px 8px 12px; background: radial-gradient(circle at 50% 38%, {c['pat']}2e, {c['pat']}00 60%), #101012; border: 1px solid rgba(255,255,255,0.08); display: flex; flex-direction: column; align-items: center; gap: 6px; font-family: inherit">
<div style="height: 116px; display: flex; align-items: center; justify-content: center">{case3d(144,k)}</div>
<span style="{RU}; font-size: 15px; letter-spacing: 1px; color: #FFFFFF">{n.upper()}</span>
<span style="display: inline-flex; align-items: center; gap: 5px; padding: 5px 10px; border-radius: 9px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.10); {SA}; font-size: 15px; color: #FFFFFF">{coin(14)}{p:,}</span></button>'''.replace(f"{p:,}",f"{p:,}".replace(","," "))
CHERO=f'''<button type="button" onClick="{H("oc6")}" style="position: relative; overflow: hidden; border-radius: 26px; padding: 16px; background: radial-gradient(circle at 50% 42%, rgba(242,194,74,0.26), rgba(242,194,74,0) 55%), linear-gradient(180deg, #17130C, #0C0C0E); border: 1px solid rgba(242,194,74,0.45); display: flex; flex-direction: column; align-items: center; gap: 6px; font-family: inherit">
<div aria-hidden="true" style="position: absolute; left: 50%; top: 0; width: 240px; height: 210px; margin-left: -120px; background: linear-gradient(180deg, rgba(255,220,140,0.18), rgba(255,220,140,0)); clip-path: polygon(40% 0, 60% 0, 100% 100%, 0 100%)"></div>
<span style="position: relative; align-self: flex-start; {FC}; font-size: 11px; font-weight: 700; letter-spacing: 2px; color: #F2C24A">ЛЕГЕНДАРНЫЙ</span>
<div style="position: relative; height: 176px; display: flex; align-items: center; justify-content: center"><span class="floatcase" style="display: block; line-height: 0">{case3d(220,"gold")}</span></div>
<span style="position: relative; {RU}; font-size: 22px; letter-spacing: 2px; color: #FFFFFF">GOLD CASE</span>
<span style="position: relative; display: inline-flex; align-items: center; gap: 6px; {SA}; font-size: 18px; color: #FFD66B">{coin(18)}25 000</span></button>'''
CASES_OV=overlay("csX","csPe",52,f'''{hdr("Кейсы","Открывай за Clutch Coins","closeCS")}{CHERO}{sec("ИМЕННЫЕ КЕЙСЫ")}<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px">{ntile(7)}{ntile(8)}</div>{sec("ВСЕ КЕЙСЫ")}<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px">{"".join(ctile(i) for i in range(6))}</div>''')
NSLOT=40
SLOTS="".join(f'''<div style="position: relative; box-sizing: border-box; width: 96px; height: 112px; flex-shrink: 0; border-radius: 12px; overflow: hidden; background: linear-gradient(180deg, #1A1A1E, #0F0F11); border: 1px solid {H("rbd"+str(j))}; opacity: {H("rd"+str(j))}; transition: opacity 0.4s ease, border-color 0.4s ease">
<div style="position: absolute; left: 0; right: 0; bottom: 0; height: 46px; background: linear-gradient(180deg, rgba(0,0,0,0), {H("rg"+str(j))})"></div>
<img src="{H("ri"+str(j))}" alt="" style="position: absolute; left: 50%; top: 50%; width: {H("rw"+str(j))}; height: {H("rh"+str(j))}; transform: translate(-50%, -54%); object-fit: cover; object-position: {H("rp"+str(j))} center; border-radius: {H("rr"+str(j))}; opacity: {H("ro"+str(j))}">
<div style="position: absolute; left: 50%; top: 44%; transform: translate(-50%, -50%); opacity: {H("rc"+str(j))}">{coin(48)}</div>
<span style="position: absolute; left: 0; right: 0; bottom: 6px; text-align: center; {SA}; font-size: 12px; color: #FFFFFF">{H("rl"+str(j))}</span>
<span style="position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: {H("rb"+str(j))}"></span></div>''' for j in range(NSLOT))
CASE_ARTS="".join(f'<div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; opacity: {H("ca"+str(i))}; transition: opacity 0.2s ease"><span class="floatcase" style="display: block; line-height: 0">{week_case(214)}</span></div>' if k=="week" else (f'<div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; opacity: {H("ca"+str(i))}; transition: opacity 0.2s ease"><span class="floatcase" style="display: block; line-height: 0">{case3d(230,k)}</span></div>' if k not in NAMED else f'<div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; opacity: {H("ca"+str(i))}; transition: opacity 0.2s ease"><span class="floatcase" style="display: block; line-height: 0">{named_case(230,k)}</span></div>') for i,(k,n,p) in enumerate(CASE_LIST))
RARROW='<div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px">'+"".join(f'<div style="padding: 9px 4px; border-radius: 12px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); border-top: 2px solid {RAR[r][1]}; text-align: center"><div style="{FC}; font-size: 9.5px; font-weight: 700; letter-spacing: 1px; color: {RAR[r][1]}">{RAR[r][0]}</div><div style="{FM}; font-size: 13px; color: #FFFFFF; margin-top: 2px">{pc}</div></div>' for r,pc in [("common","55%"),("rare","28%"),("epic","13%"),("legend","4%")])+'</div>'

def dtile(j):
    p=f"dp{j}"
    return f'''<div style="display: {H(p+"D")}; flex-direction: column; align-items: center; gap: 3px; min-width: 0; padding: 8px 4px 7px; border-radius: 12px; background: linear-gradient(180deg, {H(p+"C")}24, #121215 72%); border: 1px solid rgba(255,255,255,0.06); border-bottom: 2px solid {H(p+"C")}"><div style="position: relative; width: 100%; height: 58px; display: flex; align-items: center; justify-content: center"><img src="{H(p+"I")}" alt="" style="width: {H(p+"W")}; height: {H(p+"H")}; object-fit: cover; object-position: {H(p+"P")} center; border-radius: {H(p+"R")}; opacity: {H(p+"IO")}"><div style="position: absolute; inset: 0; display: {H(p+"CD")}; align-items: center; justify-content: center">{coin(30)}</div></div><span style="max-width: 100%; {FC}; font-size: 11.5px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H(p+"N")}</span><span style="font-size: 9px; font-weight: 700; letter-spacing: 0.5px; color: {H(p+"C")}">{H(p+"T")}</span></div>'''
DROPS='<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px">'+"".join(dtile(j) for j in range(32))+'</div>'
OPEN_OV=overlay("coX","coPe",56,f'''{hdr(H("coName"),H("coSub"),"closeCO")}
<div style="position: relative; display: flex; flex-direction: column; gap: 14px"><div style="position: relative; height: 200px; opacity: {H("coArtOp")}; transition: opacity 0.4s ease; will-change: opacity">{CASE_ARTS}</div>
<div style="position: relative; height: 128px; margin: 0 -16px; overflow: hidden; background: linear-gradient(180deg, #0B0B0D, #121215 50%, #0B0B0D); border-top: 1px solid rgba(255,255,255,0.06); border-bottom: 1px solid rgba(255,255,255,0.06)">
<div style="position: absolute; left: 50%; top: 8px; display: flex; gap: 8px; transform: translateX({H("reelX")}); transition: transform {H("reelDur")}s cubic-bezier(.08,.6,.1,1)">{SLOTS}</div>
<div aria-hidden="true" style="position: absolute; left: 0; top: 0; bottom: 0; width: 70px; background: linear-gradient(90deg, #070708, rgba(7,7,8,0))"></div><div aria-hidden="true" style="position: absolute; right: 0; top: 0; bottom: 0; width: 70px; background: linear-gradient(270deg, #070708, rgba(7,7,8,0))"></div>
<div aria-hidden="true" style="position: absolute; left: 50%; top: 0; bottom: 0; width: 2px; margin-left: -1px; background: #FF5500; box-shadow: 0 0 12px #FF5500"></div>
<div aria-hidden="true" style="position: absolute; left: 50%; top: 0; width: 0; height: 0; margin-left: -8px; border-left: 8px solid transparent; border-right: 8px solid transparent; border-top: 10px solid #FF5500"></div></div></div>
<button type="button" onClick="{H("openIt")}" style="height: 56px; border-radius: 16px; border: 0; background: {H("oiBg")}; box-shadow: {H("oiSh")}; color: {H("oiFg")}; {FC}; font-size: 16px; font-weight: 700; letter-spacing: 1.5px; display: flex; align-items: center; justify-content: center; gap: 8px">{H("oiLbl")}<span style="display: {H("oiCoinD")}; line-height: 0">{coin(18)}</span></button>
{sec("ШАНСЫ ПО РЕДКОСТИ")}{RARROW}{sec("СОДЕРЖИМОЕ КЕЙСА", '<span style="font-size: 12px; color: rgba(255,255,255,0.45)">'+H("dpCnt")+'</span>')}{DROPS}''')
# ---------------- reveal ----------------
def rvart(kind,html):
    return f'<div style="position: absolute; inset: 0; display: {H("rkf_"+kind)}; align-items: center; justify-content: center; opacity: {H("rk_"+kind)}">{html}</div>'
RV_FRAME=f'<div style="position: relative; width: 150px; height: 150px"><div style="position: absolute; inset: 0; border-radius: 34px; overflow: hidden; background: linear-gradient(160deg, #2A2A30, #111113)"><img src="{H("avShow")}" alt="" style="width: 100%; height: 100%; object-fit: cover"></div><img src="{H("rvFrame")}" alt="" style="position: absolute; left: -38px; top: -38px; width: 226px; height: 226px"></div>'
RV_BANNER=f'<div style="width: 330px; height: 110px; border-radius: 18px; overflow: hidden; border: 1px solid rgba(255,255,255,0.14); box-shadow: 0 20px 50px rgba(0,0,0,0.6)"><img src="{H("rvBanner")}" alt="" style="width: 100%; height: 100%; object-fit: cover; object-position: 85% center"></div>'
REVEAL=f'''<div role="dialog" aria-modal="true" aria-label="Получен предмет" style="position: absolute; inset: 0; z-index: 95; background: radial-gradient(circle at 50% 40%, {H("rvGlow")}, rgba(7,7,8,0) 58%), rgba(6,6,7,0.97); opacity: {H("rvOp")}; pointer-events: {H("rvPe")}; transition: opacity 0.35s ease; display: flex; flex-direction: column; align-items: center; padding: 96px 24px 40px; box-sizing: border-box">
<div aria-hidden="true" style="position: absolute; left: 50%; top: 150px; width: 300px; height: 330px; margin-left: -150px; background: linear-gradient(180deg, {H("rvBeam")}, rgba(0,0,0,0)); clip-path: polygon(44% 0, 56% 0, 100% 100%, 0 100%); opacity: {H("rvOp")}"></div>
<span style="position: relative; {FC}; font-size: 12px; font-weight: 700; letter-spacing: 5px; color: rgba(255,255,255,0.45)">{H("rvHead")}</span>
<div style="position: relative; display: flex; align-items: center; gap: 12px; margin-top: 12px"><span style="width: 56px; height: 1px; background: linear-gradient(90deg, rgba(0,0,0,0), {H("rvRarC")}); transform: scaleX({H("rvLine")}); transform-origin: right; transition: transform 0.6s ease 0.15s"></span><span style="{FC}; font-size: 13px; font-weight: 700; letter-spacing: 4px; color: {H("rvRarC")}">{H("rvRar")}</span><span style="width: 56px; height: 1px; background: linear-gradient(270deg, rgba(0,0,0,0), {H("rvRarC")}); transform: scaleX({H("rvLine")}); transform-origin: left; transition: transform 0.6s ease 0.15s"></span></div>
<div style="position: relative; width: 340px; height: 290px; margin-top: 10px; opacity: {H("rvItOp")}; transform: translateY({H("rvItY")}) scale({H("rvItS")}); filter: blur({H("rvItB")}); transition: opacity 0.5s ease 0.1s, transform 0.7s cubic-bezier(.2,.8,.2,1) 0.1s, filter 0.5s ease 0.1s">
{rvart("coin",coin_stack(210))}{rvart("frame",RV_FRAME)}{rvart("banner",RV_BANNER)}{rvart("case",case3d(250,"crimson"))}{rvart("spins",SPIN2(130))}</div>
<span style="position: relative; {RU}; font-size: 30px; line-height: 1.1; color: #FFFFFF; text-align: center; margin-top: 6px">{H("rvName")}</span>
<span style="position: relative; font-size: 13.5px; color: rgba(255,255,255,0.55); text-align: center; margin-top: 8px; max-width: 300px; line-height: 1.45">{H("rvSub")}</span>
<div style="flex-grow: 1"></div>
<button type="button" onClick="{H("rvMain")}" style="position: relative; width: 100%; height: 56px; border-radius: 16px; border: 0; background: linear-gradient(180deg, #FF7A33, #FF5500); box-shadow: 0 8px 24px rgba(255,85,0,0.3); color: #0B0B0C; {FC}; font-size: 16px; font-weight: 700; letter-spacing: 1.5px">{H("rvB1")}</button>
<button type="button" onClick="{H("rvAlt")}" style="position: relative; width: 100%; height: 48px; margin-top: 8px; border-radius: 14px; border: 1px solid rgba(255,255,255,0.12); background: transparent; color: rgba(255,255,255,0.8); {FC}; font-size: 14px; font-weight: 700; letter-spacing: 1px; opacity: {H("rvB2Op")}; pointer-events: {H("rvB2Pe")}">{H("rvB2")}</button></div>'''
# ---------------- pay sheet ----------------
PAY=f'''<div style="position: absolute; inset: 0; z-index: 92; background: rgba(0,0,0,0.6); opacity: {H("paOp")}; pointer-events: {H("paPe")}; transition: opacity 0.3s ease">
<div style="position: absolute; left: 0; right: 0; bottom: 0; border-radius: 26px 26px 0 0; padding: 12px 20px 30px; background: #131315; border-top: 1px solid rgba(255,255,255,0.10); display: flex; flex-direction: column; align-items: center; gap: 10px; transform: translateY({H("paY")}); transition: transform 0.45s cubic-bezier(.2,.9,.2,1)">
<span style="width: 40px; height: 4px; border-radius: 2px; background: rgba(255,255,255,0.18)"></span>
<span style="{FC}; font-size: 12px; font-weight: 700; letter-spacing: 3px; color: rgba(255,255,255,0.5); margin-top: 6px">ПОКУПКА МОНЕТ</span>
<div style="height: 110px; display: flex; align-items: center">{coin_stack(130)}</div>
<span style="{SA}; font-size: 34px; line-height: 1; color: #FFFFFF">{H("paAmt")}</span>
<span style="font-size: 12.5px; color: rgba(255,255,255,0.5)">Оплата через Telegram Stars · монеты придут сразу</span>
<button type="button" onClick="{H("payOk")}" style="width: 100%; height: 54px; margin-top: 6px; border-radius: 16px; border: 0; background: linear-gradient(180deg, #FFD66B, #E0A21A); color: #2A1A00; {FC}; font-size: 16px; font-weight: 700; letter-spacing: 1px; display: flex; align-items: center; justify-content: center; gap: 6px">ОПЛАТИТЬ {H("paSt")}{CSTAR}</button>
<button type="button" onClick="{H("payNo")}" style="width: 100%; height: 44px; border-radius: 14px; border: 0; background: transparent; color: rgba(255,255,255,0.6); {FC}; font-size: 14px; font-weight: 700">Отмена</button></div></div>'''
OVERLAYS=FREE+"\n"+FRAMES_OV+"\n"+BANNERS_OV+"\n"+CASES_OV+"\n"+OPEN_OV

FLY_FRAME=f'<div style="position: relative; width: 132px; height: 132px"><div style="position: absolute; inset: 0; border-radius: {H("rvFR")}; overflow: hidden; background: linear-gradient(160deg, #2A2A30, #111113)"><img src="{H("avShow")}" alt="" style="width: 100%; height: 100%; object-fit: cover"></div><img src="{H("rvFrame")}" alt="" style="position: absolute; left: {H("rvFL")}; top: {H("rvFT")}; width: {H("rvFW")}; height: {H("rvFW")}"></div>'
FLY_BANNER=f'<div style="width: 340px; height: 112px; border-radius: 16px; overflow: hidden"><img src="{H("rvBanner")}" alt="" style="width: 100%; height: 100%; object-fit: cover; object-position: {H("rvBPos")} center; transform: scale(1.04)"></div>'
FLY_SPINS=SPIN2(140)
def flyart(kind,html):
    return f'<div style="position: absolute; left: 0; top: 0; transform: translate(-50%, -50%); opacity: {H("rk_"+kind)}; display: {H("rkd_"+kind)}; line-height: 0">{html}</div>'
REVEAL=f'''<div role="dialog" aria-modal="true" aria-label="Получен приз" style="position: absolute; inset: 0; z-index: 95; background: rgba(5,5,6,0.95); opacity: {H("rvOp")}; pointer-events: {H("rvPe")}; transition: opacity 0.25s ease">
<div style="position: absolute; left: 0; right: 0; top: 150px; display: flex; flex-direction: column; align-items: center; gap: 8px; opacity: {H("rvTxOp")}; transform: translateY({H("rvTxY")}); transition: opacity 0.35s ease 0.35s, transform 0.35s ease 0.35s"><span style="{FC}; font-size: 16px; font-weight: 700; letter-spacing: 5px; color: #FFFFFF">{H("rvTitle")}</span><span style="font-size: 13px; color: rgba(255,255,255,0.5)">{H("rvHead")}</span></div>
<div style="position: absolute; left: 50%; top: min(370px, calc(100% - 352px)); width: 0; height: 0; transform: translate({H("rvFx")}, {H("rvFy")}) scale({H("rvSc")}); opacity: {H("rvItOp")}; transition: {H("rvTr")}; will-change: transform, opacity">
{flyart("coin",coin(170))}{flyart("frame",FLY_FRAME)}{flyart("banner",FLY_BANNER)}{flyart("case",f'<span style="display: {H("rvCaA")}">{case3d(230,"crimson")}</span><span style="display: {H("rvCaW")}">{week_case(236)}</span>')}{flyart("prem",f'<img src="{WK_CROWN}" alt="" style="display: block; width: 214px; height: auto; filter: drop-shadow(0 14px 30px rgba(0,0,0,0.7))">')}{flyart("nc",f'<img src="{WK_NICK}" alt="" style="display: block; width: 280px; height: auto">')}{flyart("spins",FLY_SPINS)}{flyart("skin",'<img src="'+H("rvSkin")+'" alt="" style="width: 300px; height: 150px; filter: drop-shadow(0 12px 30px rgba(0,0,0,0.7))">')}</div>
<div style="position: absolute; left: 24px; right: 24px; top: min(500px, calc(100% - 226px)); display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center; opacity: {H("rvTxOp")}; transform: translateY({H("rvTxY")}); transition: opacity 0.35s ease 0.5s, transform 0.35s ease 0.5s"><span style="{RU}; font-size: {H("rvNameFs")}; line-height: 1.05; color: #FFFFFF">{H("rvName")}</span><span style="{FC}; font-size: 13px; font-weight: 700; letter-spacing: 2px; color: {H("rvRarC")}">{H("rvSub")}</span></div>
<div style="position: absolute; left: 24px; right: 24px; bottom: 40px; display: flex; flex-direction: column; gap: 8px; opacity: {H("rvTxOp")}; transition: opacity 0.3s ease 0.7s">
<button type="button" onClick="{H("rvMain")}" style="height: 56px; border-radius: 16px; border: 0; background: #FF5500; color: #0B0B0C; {FC}; font-size: 16px; font-weight: 700; letter-spacing: 1.5px">{H("rvB1")}</button>
<button type="button" onClick="{H("rvAlt")}" style="height: 48px; border-radius: 14px; border: 1px solid rgba(255,255,255,0.12); background: transparent; color: rgba(255,255,255,0.8); {FC}; font-size: 14px; font-weight: 700; letter-spacing: 1px; display: {H("rvB2D")}">{H("rvB2")}</button></div></div>'''
TOPLAYER=REVEAL+"\n"+PAY
import json as _j
JS_DATA="NOCASE = "+_j.dumps(FRAME_NOCASE)+";\nFRG = "+_j.dumps(FRAME_GONE)+"; // frames taken out of the project\nFR = "+_j.dumps([[u,n,r,p] for u,n,r,p in CAT_FRAMES],ensure_ascii=False)+";\nBN = "+_j.dumps([[u,n,r,p] for u,n,r,p in ALL_BANNERS],ensure_ascii=False)+";\nNBS = "+str(len(CAT_BANNERS))+";\nRAR = "+_j.dumps(RAR,ensure_ascii=False)+";\nFRFIT = "+_j.dumps(FRFIT)+";\nBFOC = "+_j.dumps(BFOC)+";\nCASES = "+_j.dumps(CASE_LIST)+";\nSK = "+_j.dumps([[a,b,c,d] for a,b,c,d in SKINS],ensure_ascii=False)+";\nNAMEDK = "+_j.dumps({k:1 for k in NAMED})+";\nWKC = "+str(WEEK_CASE)+";\nWKF = "+str(FRAME_WEEK)+";\nWKB_ = "+str(WEEK_BANNER)+";\nWKP = "+_j.dumps(WK_PRIZES)+";\nWKW = "+_j.dumps(WK_W)+";\nWKI = "+_j.dumps({'prem': WK_CROWN, 'nc': WK_NICK, 'case': WK_ART})+";\nPACKS = [[1000, 100], [5500, 450], [12000, 900], [32000, 2200]];\n"
STATE_ADD="sOwn: [0, 0, 0, 0], free: false, ptab: 0, claimed: false, bal: 5853, spins: 1, wRot: 0, wDur: 0, spinning: false, fs: false, bs: false, cs: false, co: false, fOwn: ["+",".join(["false"]*len(CAT_FRAMES))+"], bOwn: ["+",".join(["false"]*len(CAT_BANNERS))+"], fEq: -1, bEq: -1, fSel: 0, bSel: 0, coIdx: 0, slots: [], reelX: 0, reelDur: 0, opening: false, freeOpen: 0, rv: false, rvShow: false, rvWhere: '', coWin: false, fly: 0, rvKind: 'coin', rvIdx: 0, rvAmt: 0, rvSrc: '', pa: false, paIdx: 0, "
JS_ADD=JS_DATA+r"""
fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
swipe() { const ac = this.audio(); if (!ac) return; try { const t = ac.currentTime, len = Math.floor(ac.sampleRate * 0.26), buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / len); const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); src.buffer = buf; f.type = 'bandpass'; f.Q.value = 1.4; f.frequency.setValueAtTime(2600, t); f.frequency.exponentialRampToValueAtTime(500, t + 0.24); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.09, t + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.26); src.connect(f); f.connect(g); g.connect(ac.destination); src.start(t); } catch (e) {} }
closeAll() { return { free: false, fs: false, bs: false, cs: false, co: false, pl: false, inv: false, fr: false, frQ: '', pf: '', more: false, mv: '', nt: false, ap: false }; }
openFree = () => { if (this.state.phase !== 5) return; this.click(); this.swipe(); this.setState({ free: true }); this.spWatch_(); };
closeFree = () => { this.click(); this.swipe(); this.setState({ free: false }); };
pt0 = () => { if (this.state.ptab === 0) return; this.swipe(); this.setState({ ptab: 0 }); };
pt1 = () => { if (this.state.ptab === 1) return; this.swipe(); this.setState({ ptab: 1 }); this.spWatch_(); };
openFrames = () => { if (this.state.phase !== 5) return; this.click(); this.swipe(); this.setState({ fs: true, fSel: this.state.fEq >= 0 ? this.state.fEq : 0 }); };
closeFS = () => { this.click(); this.swipe(); this.setState({ fs: false }); };
openBanners = () => { if (this.state.phase !== 5) return; this.click(); this.swipe(); this.setState({ bs: true, bSel: this.state.bEq >= 0 ? this.state.bEq : 0 }); };
closeBS = () => { this.click(); this.swipe(); this.setState({ bs: false }); };
openCases = () => { if (this.state.phase !== 5) return; this.click(); this.swipe(); this.setState({ cs: true }); };
closeCS = () => { this.click(); this.swipe(); this.setState({ cs: false }); };
closeCO = () => { if (this.state.opening) return; this.click(); this.swipe(); this.setState({ co: false, rv: false, rvShow: false, coWin: false }); };
openCase(i) { this.click(); this.swipe(); this.setState({ co: true, coIdx: i, slots: this.mkSlots(i, null), reelDur: 0, reelX: this.reelStart() }); }
reelStart() { const W = (typeof window !== 'undefined' && window.__W) || 390; return -48 - Math.max(2, Math.ceil((W / 2 - 48) / 104)) * 104; }
wkPick_() { let r = Math.random() * 100; for (let i = 0; i < this.WKP.length; i++) { if (r < this.WKW[i]) return this.WKP[i].slice(); r -= this.WKW[i]; } return this.WKP[this.WKP.length - 1].slice(); }
pickItem(ci) { if (ci === this.WKC) return this.wkPick_(); const w = { common: 55, rare: 28, epic: 13, legend: 4 }; let r = Math.random() * 100, rar = 'legend'; for (const k of ['common', 'rare', 'epic', 'legend']) { if (r < w[k]) { rar = k; break; } r -= w[k]; }
  const ck = this.CASES[ci][0], named = !!this.NAMEDK[ck], pool = []; if (!named) this.FR.forEach((f, i) => { if (f[2] === rar && this.NOCASE.indexOf(i) < 0) pool.push(['frame', i]); }); this.BN.forEach((b, i) => { if (b[2] === rar && i < this.NBS) pool.push(['banner', i]); }); this.SK.forEach((k, i) => { if (k[3] === ck && k[1] === rar) { pool.push(['skin', i]); pool.push(['skin', i]); } });
  if (rar === 'common' || pool.length === 0 || Math.random() < 0.35) { const base = this.CASES[ci][2]; const mult = { common: 0.3, rare: 0.7, epic: 1.4, legend: 3 }[rar]; return ['coin', Math.round(base * mult / 100) * 100, rar]; }
  const p = pool[Math.floor(Math.random() * pool.length)]; return [p[0], p[1], rar]; }
mkSlots(ci, win) { const a = []; for (let j = 0; j < 40; j++) a.push(this.pickItem(ci)); if (win) a[33] = win; return a; }
openIt = () => { if (this.state.rv) this.setState({ rv: false, rvShow: false, coWin: false }); const s = this.state; if (s.opening) return; const price = this.CASES[s.coIdx][2]; const free = s.freeOpen > 0 && s.coIdx === 0;
  if (!free && s.bal < price) { this.click(); this.showToast('Не хватает монет — пополни в магазине'); return; }
  this.click(); this.whoosh(); const win = this.pickItem(s.coIdx); const slots = this.mkSlots(s.coIdx, win);
  this.setState({ opening: true, bal: free ? s.bal : s.bal - price, freeOpen: free ? s.freeOpen - 1 : s.freeOpen, slots, reelDur: 0, reelX: this.reelStart() });
  const tgt = -48 - 33 * 104 + Math.round((Math.random() - 0.5) * 60);
  this.later_(() => { this.setState({ reelDur: 6.2, reelX: tgt }); this.later_(() => { this.setState({ reelDur: 0.3, reelX: tgt + 0.1 }); this.later_(() => { this.beep(660, 660, 0.12, 0.05, 'triangle'); this.setState({ opening: false, coWin: true }); this.later_(() => this.grant(win, 'Кейс ' + this.CASES[s.coIdx][1], 'case'), 450); }, 300); }, 6450); }, 60);
  const N = 60; for (let j = 0; j < N; j++) { const t = 6.2 * (1 - Math.pow(1 - j / N, 1 / 2.7)); this.later_(() => this.tick(), 60 + t * 1000); }
   };
grant(item, from, where) { const [kind, v, rar] = item; const s = this.state; this.rvWhere_ = where || 'case';
  if (kind === 'coin') { this.showReveal({ rvKind: 'coin', rvAmt: v, rvRar: rar, rvFrom: from }); return; }
  if (kind === 'frame') { const own = s.fOwn.slice(); const dup = own[v]; own[v] = true; this.setState({ fOwn: own }); this.showReveal({ rvKind: 'frame', rvIdx: v, rvRar: this.FR[v][2], rvFrom: from, rvDup: dup }); return; }
  if (kind === 'banner') { const own = s.bOwn.slice(); const dup = own[v]; own[v] = true; this.setState({ bOwn: own }); this.showReveal({ rvKind: 'banner', rvIdx: v, rvRar: this.BN[v][2], rvFrom: from, rvDup: dup }); return; }
  if (kind === 'case') { this.setState({ freeOpen: s.freeOpen + 1 }); this.showReveal({ rvKind: 'case', rvRar: 'epic', rvFrom: from }); return; }
  if (kind === 'skin') { const own = (s.sOwn || []).slice(); own[v] = (own[v] || 0) + 1; this.setState({ sOwn: own }); this.showReveal({ rvKind: 'skin', rvIdx: v, rvRar: this.SK[v][1], rvFrom: from }); return; }
  if (kind === 'spins') { this.setState({ spins: s.spins + v }); this.showReveal({ rvKind: 'spins', rvAmt: v, rvRar: 'rare', rvFrom: from }); } }
caseDrops_(ci) { if (ci === this.WKC) return this.WKP; const C = this.CASES[ci] || this.CASES[0], k = C[0], named = !!this.NAMEDK[k], L = []; this.SK.forEach((x, i) => { if (x[3] === k) L.push(['skin', i, x[1]]); }); if (!named) this.FR.forEach((x, i) => { if (this.NOCASE.indexOf(i) < 0) L.push(['frame', i, x[2]]); }); this.BN.forEach((x, i) => { if (i < this.NBS) L.push(['banner', i, x[2]]); });
  [['legend', 3], ['epic', 1.4], ['rare', 0.7], ['common', 0.3]].forEach(([r, m]) => L.push(['coin', Math.round(C[2] * m / 100) * 100, r])); const o = { legend: 0, epic: 1, rare: 2, common: 3 }; return L.sort((a, b) => o[a[2]] - o[b[2]]); }
showReveal(o) { this.whoosh(); this.later_(() => this.beep(392, 784, 0.35, 0.05, 'triangle'), 380); this.setState(Object.assign({ rv: true, rvShow: false, rvDup: false, rvWhere: this.rvWhere_ || 'case' }, o)); this.later_(() => this.setState({ rvShow: true }), 50); }
rvMain = () => { const s = this.state; this.click(); this.setState({ rv: false, rvShow: false, coWin: false });
  if (s.rvKind === 'coin') this.countUp(s.bal, s.bal + s.rvAmt);
  else if ((s.rvKind === 'frame' || s.rvKind === 'banner') && s.rvDup) this.countUp(s.bal, s.bal + 2000);
  else if (s.rvKind === 'frame') { this.setState({ fEq: s.rvIdx }); this.showToast('Рамка надета'); }
  else if (s.rvKind === 'banner') { this.setState({ bEq: s.rvIdx }); this.showToast('Баннер надет'); }
  else if (s.rvKind === 'prem') this.prOpen();
  else if (s.rvKind === 'nc') { this.setState({ co: false, cs: false, free: false, bag: false }); this.openNick(); }
  else if (s.rvKind === 'case' && s.rvIdx === this.WKC) { if (s.co && s.coIdx === this.WKC) { if (s.rvWhere === 'case') this.openIt(); } else this.openCase(this.WKC); }
  else if (s.rvKind === 'case') { this.setState(Object.assign(this.closeAll(), { cs: true })); this.later_(() => this.openCase(0), 400); }
  else if (s.rvKind === 'skin') this.showToast('Скин добавлен в инвентарь'); };
rvAlt = () => { this.click(); this.setState({ rv: false, rvShow: false, coWin: false }); };
countUp(a, b) { const n = 14; let k = 0; clearInterval(this.cu); this.cu = setInterval(() => { k++; this.setState({ bal: Math.round(a + (b - a) * k / n) }); if (k >= n) clearInterval(this.cu); }, 45); }
/* corner radius of an avatar of side A: under a frame its own small one, without a frame r */
fr_(i, A, r) { const f = i >= 0 && this.FRFIT[i]; return f ? (A * f[3] / 100).toFixed(1) + 'px' : r + 'px'; }
fg(i, A) { const f = this.FRFIT[i], W = A * 360 / f[0]; return [(A / 2 - f[1] / 360 * W).toFixed(1) + 'px', (A / 2 - f[2] / 360 * W).toFixed(1) + 'px', W.toFixed(1) + 'px']; }
claim = () => { const s = this.state; if (s.claimed) return; this.click(); this.setState({ claimed: true }); this.rvWhere_ = 'daily'; this.showReveal({ rvKind: 'coin', rvAmt: 75, rvRar: 'common', rvFrom: 'Награда дня · день 3' }); };
PRZ = """+_j.dumps(WH_PRIZES, ensure_ascii=False)+r""";
WHA = """+f"{WH_A:g}"+r"""; // degrees of one sector of the wheel
spin = () => { if (this.state.rv) this.setState({ rv: false, rvShow: false }); const s = this.state; if (s.spinning || s.spins <= 0) return; this.click(); this.whoosh();
  const W = [[0, 25], [1, 1], [2, 18], [3, 10], [4, 30], [5, 5], [6, 8], [7, 3]];
  let r = Math.random() * 100, k = 4; for (const [i, w] of W) { if (r < w) { k = i; break; } r -= w; }
  const base = Math.ceil(s.wRot / 360) * 360 + 360 * 6, target = base - k * 45 + (Math.random() - 0.5) * 28;
  this.setState({ spinning: true, spins: s.spins - 1, wDur: 0, wRot: this.state.wRot }); this.later_(() => this.setState({ wDur: 5.2, wRot: target }), 40);
  const N = 48; for (let j = 0; j < N; j++) { const t = 5.2 * (1 - Math.pow(1 - j / N, 1 / 2.4)); this.later_(() => this.tick(), t * 1000); }
  this.later_(() => { this.setState({ spinning: false }); let p = this.PRZ[k].slice(); if (p[0] === 'frame') { const own = this.state.fOwn; const cand = this.FR.map((f, i) => i).filter(i => !own[i] && this.FR[i][2] === 'rare'); p = ['frame', cand.length ? cand[Math.floor(Math.random() * cand.length)] : 1, 'rare']; } this.grant(p, 'Рулетка', 'wheel'); }, 5800); };
selF(i) { if (i === this.state.fSel) return; this.click(); this.setState({ fSel: i }); }
selB(i) { if (i === this.state.bSel) return; this.click(); this.setState({ bSel: i }); }
buyOrEquip(kind) { const s = this.state, isF = kind === 'f', sel = isF ? s.fSel : s.bSel, own = (isF ? s.fOwn : s.bOwn).slice(), eq = isF ? s.fEq : s.bEq, item = (isF ? this.FR : this.BN)[sel];
  if (own[sel]) { this.click(); this.setState(isF ? { fEq: eq === sel ? -1 : sel } : { bEq: eq === sel ? -1 : sel }); this.showToast(eq === sel ? 'Снято' : (isF ? 'Рамка надета' : 'Баннер надет')); return; }
  if (s.bal < item[3]) { this.click(); this.showToast('Не хватает монет — пополни в магазине'); return; }
  own[sel] = true; this.click(); this.beep(660, 990, 0.12, 0.06, 'triangle'); this.setState(isF ? { fOwn: own, bal: s.bal - item[3] } : { bOwn: own, bal: s.bal - item[3] }); this.showToast('Куплено: ' + item[1]); }
fsDo = () => this.buyOrEquip('f');
bsDo = () => this.buyOrEquip('b');
buyPack(i) { this.click(); this.setState({ pa: true, paIdx: i }); }
payOk = () => { const s = this.state, p = this.PACKS[s.paIdx]; this.click(); this.setState({ pa: false }); this.rvWhere_ = 'pay'; this.later_(() => this.showReveal({ rvKind: 'coin', rvAmt: p[0], rvRar: 'common', rvFrom: 'Покупка · ' + p[1] + ' ★' }), 300); };
payNo = () => { this.click(); this.setState({ pa: false }); };
"""+"".join(f"sf{i} = () => this.selF({i});\n" for i in range(len(CAT_FRAMES)))+"".join(f"sb{i} = () => this.selB({i});\n" for i in range(len(CAT_BANNERS)))+"".join(f"oc{i} = () => this.openCase({i});\n" for i in range(len(CASE_LIST)))+"".join(f"buyPack{i} = () => this.buyPack({i});\n" for i in range(4))
RENDER_FN=r"""
cosmVals(s) {
  const v = {}, F = this.FR, B = this.BN, R = this.RAR, f = this.fmt.bind(this), LOGO = '/_blob/dadc7e09f421ca78c354b6ee3d7a2775';
  v.avShow = s.avUrl || LOGO; v.nickShow = s.nick || 'player'; v.gidShow = s.gid || '—';
  v.pvAvBd = 'rgba(255,255,255,0.12)';
  v.pvBan = s.bEq >= 0 ? B[s.bEq][0] : B[0][0]; v.pvBanOp = s.bEq >= 0 ? 1 : 0;
  v.pvFr = s.fEq >= 0 ? F[s.fEq][0] : F[0][0]; v.pvFrOp = s.fEq >= 0 ? 1 : 0;
  v.fsPrev = F[s.fSel][0]; v.fsPrevOp = 1; v.bsPrev = B[s.bSel][0]; v.bsPrevOp = 1;
  v.fsPrevR = this.fr_(s.fSel, 72, 16); v.fsPrevB = '0'; v.pvFrR = this.fr_(s.fEq, 72, 16); v.pvFrB = s.fEq >= 0 ? '0' : '2px solid rgba(255,255,255,0.12)';
  let g = this.fg(s.fSel, 72); v.fsPrevL = g[0]; v.fsPrevT = g[1]; v.fsPrevW = g[2];
  g = this.fg(s.fEq >= 0 ? s.fEq : 0, 72); v.pvFrL = g[0]; v.pvFrT = g[1]; v.pvFrW = g[2];
  v.bsPrevPos = this.BFOC[s.bSel] + '%'; v.pvBanPos = this.BFOC[s.bEq >= 0 ? s.bEq : 0] + '%';
  const act = (own, eq, sel, price) => own ? (eq === sel ? ['СНЯТЬ', '1px solid rgba(255,255,255,0.18)', 'transparent', '#FFFFFF', 'none'] : ['НАДЕТЬ', '0', 'linear-gradient(180deg, #FF7A33, #FF5500)', '#0B0B0C', 'none']) : ['КУПИТЬ · ' + f(price), '0', 'linear-gradient(180deg, #FF7A33, #FF5500)', '#0B0B0C', 'inline-block'];
  let a = act(s.fOwn[s.fSel], s.fEq, s.fSel, F[s.fSel][3]); v.fsName = F[s.fSel][1]; v.fsRar = R[F[s.fSel][2]][0]; v.fsRarC = R[F[s.fSel][2]][1]; v.fsAct = a[0]; v.fsActBd = a[1]; v.fsActBg = a[2]; v.fsActFg = a[3]; v.fsCoinD = a[4]; v.fsDo = this.fsDo;
  a = act(s.bOwn[s.bSel], s.bEq, s.bSel, B[s.bSel][3]); v.bsName = B[s.bSel][1]; v.bsRar = R[B[s.bSel][2]][0]; v.bsRarC = R[B[s.bSel][2]][1]; v.bsAct = a[0]; v.bsActBd = a[1]; v.bsActBg = a[2]; v.bsActFg = a[3]; v.bsCoinD = a[4]; v.bsDo = this.bsDo;
  F.forEach((x, i) => { v['sf' + i] = this['sf' + i]; v['fTB' + i] = s.fSel === i ? '#FF5500' : 'rgba(255,255,255,0.07)'; v['fTP' + i] = s.fEq === i ? 'НАДЕТО' : (s.fOwn[i] ? 'КУПЛЕНО' : f(x[3])); v['fTC' + i] = s.fEq === i ? '#FF7A33' : (s.fOwn[i] ? '#2BD46A' : 'rgba(255,255,255,0.8)'); });
  B.forEach((x, i) => { v['sb' + i] = this['sb' + i]; v['bTB' + i] = s.bSel === i ? '#FF5500' : 'rgba(255,255,255,0.07)'; v['bTP' + i] = s.bEq === i ? 'НАДЕТО' : (s.bOwn[i] ? 'КУПЛЕНО' : f(x[3])); v['bTC' + i] = s.bEq === i ? '#FF7A33' : (s.bOwn[i] ? '#2BD46A' : '#FFFFFF'); });
  for (let i = 0; i < this.CASES.length; i++) { v['oc' + i] = this['oc' + i]; v['ca' + i] = s.coIdx === i ? 1 : 0; }
  for (let i = 0; i < 4; i++) v['buyPack' + i] = this['buyPack' + i];
  const C = this.CASES[s.coIdx]; v.coName = 'Кейс ' + C[1]; v.coSub = s.coIdx === this.WKC ? 'Награда 7-го дня, купить нельзя' : this.NAMEDK[C[0]] ? 'Именной · скины · баннеры · монеты' : 'Рамки · баннеры · монеты';
  { const D = this.caseDrops_(s.coIdx); v.dpCnt = D.length + ' предметов'; for (let j = 0; j < 32; j++) { const it = D[j], p = 'dp' + j; v[p + 'D'] = it ? 'flex' : 'none'; const rr2 = R[it ? it[2] : 'common']; v[p + 'C'] = rr2[1]; v[p + 'T'] = rr2[0]; v[p + 'P'] = '50%'; v[p + 'IO'] = 1; v[p + 'CD'] = 'none';
    if (!it) { v[p + 'I'] = F[0][0]; v[p + 'W'] = '1px'; v[p + 'H'] = '1px'; v[p + 'R'] = '0px'; v[p + 'N'] = ''; continue; }
    if (it[0] === 'frame') { v[p + 'I'] = F[it[1]][0]; v[p + 'W'] = '56px'; v[p + 'H'] = '56px'; v[p + 'R'] = '0px'; v[p + 'N'] = F[it[1]][1]; }
    else if (it[0] === 'banner') { v[p + 'I'] = B[it[1]][0]; v[p + 'W'] = '92px'; v[p + 'H'] = '50px'; v[p + 'R'] = '8px'; v[p + 'P'] = this.BFOC[it[1]] + '%'; v[p + 'N'] = B[it[1]][1]; }
    else if (it[0] === 'skin') { v[p + 'I'] = this.SK[it[1]][2]; v[p + 'W'] = '104px'; v[p + 'H'] = '52px'; v[p + 'R'] = '0px'; v[p + 'N'] = this.SK[it[1]][0]; }
    else if (this.WKI[it[0]]) { v[p + 'I'] = this.WKI[it[0]]; v[p + 'W'] = it[0] === 'case' ? '62px' : '84px'; v[p + 'H'] = it[0] === 'case' ? '62px' : '52px'; v[p + 'R'] = '0px'; v[p + 'N'] = { prem: 'Premium, ' + it[1] + ' дн.', nc: 'Цветной ник', case: 'Ещё прокрут' }[it[0]]; }
    else { v[p + 'I'] = F[0][0]; v[p + 'W'] = '1px'; v[p + 'H'] = '1px'; v[p + 'R'] = '0px'; v[p + 'IO'] = 0; v[p + 'CD'] = 'flex'; v[p + 'N'] = f(it[1]) + ' монет'; } } }
  if (s.coIdx === this.WKC) { v.dpCnt = this.WKP.length + ' призов'; this.WKP.forEach((it, j) => { v['dp' + j + 'T'] = this.RAR[it[2]][0] + ' · ' + this.WKW[j] + '%'; }); }
  v.coArtOp = s.coWin ? 0.12 : (s.opening ? 0.35 : 1);
  const free = s.freeOpen > 0 && s.coIdx === 0;
  v.oiLbl = s.opening ? 'ОТКРЫВАЕТСЯ…' : (free ? 'ОТКРЫТЬ БЕСПЛАТНО' : 'ОТКРЫТЬ · ' + f(C[2])); v.oiCoinD = s.opening || free ? 'none' : 'inline-block';
  v.oiBg = s.opening ? '#1C1C20' : 'linear-gradient(180deg, #FF7A33, #FF5500)'; v.oiFg = s.opening ? '#6E6E75' : '#0B0B0C'; v.oiSh = s.opening ? 'none' : '0 8px 24px rgba(255,85,0,0.3)';
  v.reelX = s.reelX + 'px'; v.reelDur = s.reelDur;
  for (let j = 0; j < 40; j++) { const it = s.slots[j] || ['coin', 0, 'common']; const col = R[it[2]][1]; v['rd' + j] = s.coWin && j !== 33 ? 0.2 : 1; v['rbd' + j] = s.coWin && j === 33 ? col : 'rgba(255,255,255,0.07)';
    v['rg' + j] = col + '55'; v['rb' + j] = col; v['rp' + j] = it[0] === 'banner' ? this.BFOC[it[1]] + '%' : '50%';
    if (it[0] === 'frame') { v['ri' + j] = F[it[1]][0]; v['rw' + j] = '86px'; v['rh' + j] = '86px'; v['rr' + j] = '0px'; v['ro' + j] = 1; v['rc' + j] = 0; v['rl' + j] = ''; }
    else if (it[0] === 'banner') { v['ri' + j] = B[it[1]][0]; v['rw' + j] = '84px'; v['rh' + j] = '52px'; v['rr' + j] = '8px'; v['ro' + j] = 1; v['rc' + j] = 0; v['rl' + j] = ''; }
    else if (it[0] === 'skin') { v['ri' + j] = this.SK[it[1]][2]; v['rw' + j] = '88px'; v['rh' + j] = '44px'; v['rr' + j] = '0px'; v['ro' + j] = 1; v['rc' + j] = 0; v['rl' + j] = ''; }
    else if (this.WKI[it[0]]) { const cs = it[0] === 'case'; v['ri' + j] = this.WKI[it[0]]; v['rw' + j] = cs ? '66px' : '82px'; v['rh' + j] = cs ? '66px' : '50px'; v['rr' + j] = '0px'; v['ro' + j] = 1; v['rc' + j] = 0; v['rl' + j] = cs ? 'ЕЩЁ РАЗ' : it[1] + ' ДНЕЙ'; }
    else { v['ri' + j] = F[0][0]; v['rw' + j] = '10px'; v['rh' + j] = '10px'; v['rr' + j] = '0px'; v['ro' + j] = 0; v['rc' + j] = 1; v['rl' + j] = f(it[1]); } }
  // reveal
  const rr = R[s.rvRar] || R.common; v.rvOp = s.rv ? 1 : 0; v.rvPe = s.rv ? 'auto' : 'none';
  v.rvRar = rr[0]; v.rvRarC = rr[1]; v.rvGlow = rr[1] + '40'; v.rvBeam = rr[1] + '33'; v.rvLine = s.rvShow ? 1 : 0;
  v.rvItOp = s.rvShow ? 1 : 0; v.rvItY0 = s.rvShow ? '0px' : '24px'; v.rvItS = s.rvShow ? 1 : 0.92; v.rvItB = s.rvShow ? '0px' : '8px';
  v.rvCaW = s.rvIdx === this.WKC ? 'block' : 'none'; v.rvCaA = s.rvIdx === this.WKC ? 'none' : 'block'; ['coin', 'frame', 'banner', 'case', 'spins', 'skin', 'prem', 'nc'].forEach(k => { const a = s.rvKind === k; v['rk_' + k] = a ? 1 : 0; v['rkd_' + k] = a ? 'block' : 'none'; v['rkf_' + k] = a ? 'flex' : 'none'; }); v.rvSkin = this.SK[s.rvKind === 'skin' ? s.rvIdx : 0][2];
  v.rvFrame = F[s.rvKind === 'frame' ? s.rvIdx : 0][0]; const rg = this.fg(s.rvKind === 'frame' ? s.rvIdx : 0, 132); v.rvFR = this.fr_(s.rvKind === 'frame' ? s.rvIdx : 0, 132, 18); v.rvFL = rg[0]; v.rvFT = rg[1]; v.rvFW = rg[2]; v.rvBPos = this.BFOC[s.rvKind === 'banner' ? s.rvIdx : 0] + '%'; v.rvBanner = B[s.rvKind === 'banner' ? s.rvIdx : 0][0];
  v.rvHead = s.rvFrom || ''; v.rvRarT = rr[0];
  const O = { case: [0, -14], wheel: [0, -60], daily: [45, -128], pay: [0, 300] }[s.rvWhere] || [0, 0];
  v.rvFx = (s.rvShow ? 0 : O[0]) + 'px'; v.rvFy = (s.rvShow ? 0 : O[1]) + 'px'; v.rvSc = s.rvShow ? 1 : 0.12;
  v.rvTr = s.rvShow ? 'transform 0.6s cubic-bezier(.16,1.35,.4,1), opacity 0.15s ease' : 'opacity 0.15s ease';
  v.rvTxOp = s.rvShow ? 1 : 0; v.rvTxY = s.rvShow ? '0px' : '10px';
  v.rvTitle = (s.rvWhere === 'case' || s.rvWhere === 'wheel') ? 'ВЫ ВЫБИЛИ' : 'ВЫ ПОЛУЧИЛИ';
  v.wDim = 1;
  v.rvNameFs = '34px';
  if (s.rvKind === 'coin') { v.rvName = '+' + f(s.rvAmt); v.rvNameFs = '60px'; v.rvSub = 'CLUTCH COINS'; v.rvRarC = 'rgba(255,255,255,0.55)'; v.rvB1 = 'ЗАБРАТЬ'; v.rvB2 = ''; }
  else if (s.rvKind === 'frame') { v.rvName = F[s.rvIdx][1]; v.rvSub = s.rvDup ? 'УЖЕ ЕСТЬ · +2 000 МОНЕТ' : 'РАМКА · ' + (s.rvIdx === this.WKF ? 'ЭКСКЛЮЗИВ КЕЙСА НЕДЕЛИ' : rr[0]); v.rvB1 = s.rvDup ? 'ЗАБРАТЬ 2 000' : 'НАДЕТЬ'; v.rvB2 = s.rvDup ? '' : 'В ИНВЕНТАРЬ'; }
  else if (s.rvKind === 'banner') { v.rvName = B[s.rvIdx][1]; v.rvSub = s.rvDup ? 'УЖЕ ЕСТЬ · +2 000 МОНЕТ' : 'БАННЕР · ' + (s.rvIdx === this.WKB_ ? 'ЭКСКЛЮЗИВ КЕЙСА НЕДЕЛИ' : this.PRZ.some((p) => p[0] === 'banner' && p[1] === s.rvIdx) ? 'ЭКСКЛЮЗИВ РУЛЕТКИ' : rr[0]); v.rvB1 = s.rvDup ? 'ЗАБРАТЬ 2 000' : 'НАДЕТЬ'; v.rvB2 = s.rvDup ? '' : 'В ИНВЕНТАРЬ'; }
  else if (s.rvKind === 'skin') { v.rvName = this.SK[s.rvIdx][0]; v.rvNameFs = '28px'; v.rvSub = 'СКИН · ' + rr[0]; v.rvB1 = 'ЗАБРАТЬ'; v.rvB2 = ''; }
  else if (s.rvKind === 'prem') { v.rvName = 'Premium на ' + s.rvAmt + ' дней'; v.rvNameFs = '28px'; v.rvSub = 'УЖЕ РАБОТАЕТ'; v.rvB1 = 'ВЫБРАТЬ ЦВЕТ НИКА'; v.rvB2 = 'ПОЗЖЕ'; }
  else if (s.rvKind === 'nc') { v.rvName = 'Цветной ник на ' + s.rvAmt + ' дней'; v.rvNameFs = '26px'; v.rvSub = 'УЖЕ РАБОТАЕТ'; v.rvB1 = 'ВЫБРАТЬ ЦВЕТ'; v.rvB2 = 'ПОЗЖЕ'; }
  else if (s.rvKind === 'case' && s.rvIdx === this.WKC) { const ag = s.rvWhere === 'case'; v.rvName = ag ? 'Ещё один прокрут' : 'Кейс недели'; v.rvNameFs = ag ? '28px' : '34px'; v.rvSub = ag ? 'КЕЙС НЕДЕЛИ · БЕСПЛАТНО' : 'ОТКРЫВАЙ БЕСПЛАТНО'; v.rvB1 = ag ? 'ОТКРЫТЬ ЕЩЁ РАЗ' : 'ОТКРЫТЬ СЕЙЧАС'; v.rvB2 = 'ПОЗЖЕ'; }
  else if (s.rvKind === 'case') { v.rvName = 'Кейс Crimson'; v.rvSub = 'БЕСПЛАТНОЕ ОТКРЫТИЕ'; v.rvB1 = 'ОТКРЫТЬ СЕЙЧАС'; v.rvB2 = 'ПОЗЖЕ'; }
  else { v.rvName = '+2 прокрутки'; v.rvSub = 'РУЛЕТКА · КРУТИ СРАЗУ'; v.rvB1 = 'ЗАБРАТЬ'; v.rvB2 = ''; }
  v.rvB2D = v.rvB2 ? 'block' : 'none'; v.rvB2Op = v.rvB2 ? 1 : 0; v.rvB2Pe = v.rvB2 ? 'auto' : 'none'; v.rvMain = this.rvMain; v.rvAlt = this.rvAlt;
  // pay
  const P = this.PACKS[s.paIdx]; v.paOp = s.pa ? 1 : 0; v.paPe = s.pa ? 'auto' : 'none'; v.paY = s.pa ? '0%' : '100%'; v.paAmt = f(P[0]) + ' монет'; v.paSt = f(P[1]); v.payOk = this.payOk; v.payNo = this.payNo;
  return v; }
"""
RENDER_ADD=r"""
    balS: this.fmt(s.bal), openFree: this.openFree, closeFree: this.closeFree, claim: this.claim, spin: this.spin, pt0: this.pt0, pt1: this.pt1,
    openFrames: this.openFrames, openBanners: this.openBanners, openCases: this.openCases, closeFS: this.closeFS, closeBS: this.closeBS, closeCS: this.closeCS, closeCO: this.closeCO, openIt: this.openIt,
    freeX: s.free ? '0%' : '105%', freePe: s.free ? 'auto' : 'none', fsX: s.fs ? '0%' : '105%', fsPe: s.fs ? 'auto' : 'none', bsX: s.bs ? '0%' : '105%', bsPe: s.bs ? 'auto' : 'none', csX: s.cs ? '0%' : '105%', csPe: s.cs ? 'auto' : 'none', coX: s.co ? '0%' : '105%', coPe: s.co ? 'auto' : 'none',
    freeSub: ['Всё забрано · приходи завтра', '1 приз доступен', '2 приза доступно'][(s.claimed ? 0 : 1) + (s.spins > 0 ? 1 : 0)],
    ptX: s.ptab === 1 ? '-390px' : '0px', ptBg0: s.ptab === 0 ? 'linear-gradient(180deg, #2A2A30, #18181C)' : 'transparent', ptBg1: s.ptab === 1 ? 'linear-gradient(180deg, #2A2A30, #18181C)' : 'transparent', ptSh0: s.ptab === 0 ? 'inset 0 -2px 0 #FF5500' : 'none', ptSh1: s.ptab === 1 ? 'inset 0 -2px 0 #FF5500' : 'none', ptC0: s.ptab === 0 ? '#FFFFFF' : 'rgba(255,255,255,0.45)', ptC1: s.ptab === 1 ? '#FFFFFF' : 'rgba(255,255,255,0.45)',
    dotD: s.claimed ? 0 : 1, dotS: s.spins > 0 ? 1 : 0,
    d3Bg: s.claimed ? 'rgba(255,255,255,0.03)' : 'radial-gradient(circle at 50% 30%, rgba(255,85,0,0.35), rgba(255,85,0,0.05) 70%)', d3Bd: s.claimed ? '1px solid rgba(255,255,255,0.07)' : '1.5px solid #FF5500', d3Sh: s.claimed ? 'none' : '0 0 22px rgba(255,85,0,0.35)',
    d3Lab: s.claimed ? 'ДЕНЬ 3' : 'СЕГОДНЯ', d3LabC: s.claimed ? 'rgba(255,255,255,0.45)' : '#FF9A5C', d3CoinOp: s.claimed ? 0.45 : 1, d3AmtC: s.claimed ? 'rgba(255,255,255,0.4)' : '#FFFFFF',
    d3Bot: s.claimed ? '✓ ЗАБРАНО' : 'ЗАБРАТЬ', d3BotC: s.claimed ? '#2BD46A' : '#0B0B0C', d3BotBg: s.claimed ? 'transparent' : '#FF5500',
    clLbl: s.claimed ? 'ЗАБРАНО · ПРИХОДИ ЗАВТРА' : 'ЗАБРАТЬ +75', clBg: s.claimed ? '#1C1C20' : 'linear-gradient(180deg, #FF7A33, #FF5500)', clFg: s.claimed ? '#6E6E75' : '#0B0B0C', clSh: s.claimed ? 'none' : '0 8px 24px rgba(255,85,0,0.35)',
    wRot: s.wRot, wRotN: -s.wRot, wDur: s.wDur,
    spLbl: s.spinning ? 'КРУТИТСЯ…' : 'КРУТИТЬ', spTry: this.spTry_(s),
    spBg: s.spins > 0 || s.spinning ? 'linear-gradient(180deg, #FF7A33, #FF5500 45%, #D94800)' : '#17171A', spFg: s.spins > 0 || s.spinning ? '#FFFFFF' : '#6E6E75', spBd: s.spins > 0 || s.spinning ? '#FFA266' : 'rgba(255,255,255,0.10)', spSh: s.spins > 0 && !s.spinning ? '0 0 26px rgba(255,85,0,0.55)' : 'none',
    frUrl: s.fEq >= 0 ? this.FR[s.fEq][0] : this.FR[0][0], avGap: s.fEq >= 0 ? '28px' : '12px', avPL: s.fEq >= 0 ? '34px' : '16px', frL: this.fg(s.fEq >= 0 ? s.fEq : 0, 88)[0], frT: this.fg(s.fEq >= 0 ? s.fEq : 0, 88)[1], frW: this.fg(s.fEq >= 0 ? s.fEq : 0, 88)[2], banPos: this.BFOC[s.bEq >= 0 ? s.bEq : 0] + '%', frOp: s.fEq >= 0 ? 1 : 0, avBd: s.fEq >= 0 ? 'transparent' : '#FF5500',
    banUrl: s.bEq >= 0 ? this.BN[s.bEq][0] : this.BN[0][0], banOp: s.bEq >= 0 ? 1 : 0,
    ...this.cosmVals(s),"""
exec(open('/home/claude/gen/play_ui.py').read())
