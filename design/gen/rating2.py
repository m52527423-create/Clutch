import json
exec(open('/home/claude/gen/icons.py').read())
exec(open('/home/claude/gen/rating.py').read().split("# ---------- R1")[0])
exec(open('/home/claude/gen/catalog.py').read())
FONTS2='<link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=JetBrains+Mono:wght@500;700&family=Saira+Condensed:wght@600;700;800&family=Russo+One&display=swap" rel="stylesheet">'
RU="font-family: 'Russo One', 'Chakra Petch', sans-serif"
TAGC={"CLT":"#FF7A33","NOVA":"#9B5CFF","RAGE":"#FF3B45","ICE":"#3FB3E0","WX":"#FFC53D","": ""}
def lvl_of(e): return 10 if e>2000 else 9 if e>1850 else 8 if e>1700 else 7 if e>1550 else 6
def rq_inner(sz):
    return f'<img src="{LOGO_URL}" alt="" style="position: absolute; left: 50%; top: 50%; width: {round(sz*0.84)}px; height: {round(sz*0.84)}px; transform: translate(-50%, -50%); mix-blend-mode: screen; opacity: 0.45"><span style="position: relative; font-family: \'Chakra Petch\', sans-serif; font-size: {round(sz*0.56)}px; font-weight: 700; line-height: 1; color: #8E8E95; text-shadow: 0 2px 10px #0B0B0C">?</span>'
RDEFBAN="radial-gradient(circle at 85% 15%, rgba(255,85,0,0.55), rgba(255,85,0,0) 55%), linear-gradient(135deg, #2A1206, #0F0F11 70%)"
def rdefban_logo(sz,right,top,op=0.13):
    return f'<img src="{LOGO_URL}" alt="" aria-hidden="true" style="position: absolute; right: {right}px; top: {top}px; width: {sz}px; height: {sz}px; mix-blend-mode: screen; opacity: {op}">'
def avatar(sz,init,b,ring=None,frame=False):
    c=AVC[b]; ring=ring or "rgba(255,255,255,0.16)"
    r=round(sz*0.24)
    glow=f"box-shadow: 0 0 0 1px rgba(0,0,0,0.6), 0 6px 18px rgba(0,0,0,0.5){', 0 0 22px '+ring+'55' if frame else ''};" 
    return f'''<div style="position: relative; width: {sz}px; height: {sz}px; flex-shrink: 0; border-radius: {r}px; padding: {3 if frame else 1.5}px; background: {('linear-gradient(150deg, '+ring+', rgba(0,0,0,0.4) 55%, '+ring+')') if frame else ring}; box-sizing: border-box; {glow}"><div style="width: 100%; height: 100%; border-radius: {r-2}px; background: #0B0B0C; position: relative; display: flex; align-items: center; justify-content: center; overflow: hidden">{rq_inner(sz)}</div></div>'''
def tagname(tag,name,fs=15,maxw=None):
    t=f'<span style="color: {TAGC[tag]}">[{tag}]</span> ' if tag else ""
    mw=f"max-width: {maxw}px; " if maxw else ""
    return f'<span style="{FC}; font-size: {fs}px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; {mw}">{t}{name}</span>'
VER='<span role="img" aria-label="Подтверждён" style="width: 17px; height: 17px; border-radius: 50%; background: #FFC53D; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; box-shadow: 0 0 8px rgba(255,197,61,0.5)">'+CHECK+'</span>'
def trend(t):
    if t>0: return f'<span style="{FM}; font-size: 10px; color: #2BD46A">▲{t}</span>'
    if t<0: return f'<span style="{FM}; font-size: 10px; color: #FF3B30">▼{-t}</span>'
    return f'<span style="{FM}; font-size: 10px; color: rgba(255,255,255,0.3)">—</span>'
# data: rank, tag, name, elo, kd, avg, wr, matches, banner, init, verified, trend
TOP=[(1,"CLT","ZeVS",2971,"1.62","27.4",71,214,"gold","Z",True,0),(2,"RAGE","Shadow",2771,"1.48","25.1",66,188,"red","S",True,1),(3,"","russianplug",2531,"1.41","24.8",64,143,"teal","R",False,-1)]
ROWS=[(4,"","quantix",2524,"1.37","23.9",69,109,"purple","Q",True,2),(5,"NOVA","lucid",2180,"1.33","23.1",84,19,"blue","L",True,0),(6,"CLT","Amae",2164,"1.30","22.6",73,45,"orange","A",True,-2),
(7,"","alone",2079,"1.28","22.0",71,107,"teal","A",True,1),(8,"ICE","mysa",2067,"1.25","21.4",81,16,"blue","M",False,3),(9,"RAGE","cr3yson",2062,"1.22","21.0",75,20,"red","C",False,-1),(10,"","lonelyPAPA",2051,"1.20","20.3",65,72,"purple","L",True,0)]
AROUND=[(127,"WX","Kenpachi",1656,"1.21","19.0",58,64,"gold","K",False,4),(128,"","ke1ze",1650,"1.24","18.6",56,248,"orange","K",True,3),(129,"","ave",1648,"1.12","17.9",57,42,"purple","A",False,-2)]

COS={"ZeVS":(6,1),"Shadow":(4,3),"russianplug":(8,0),"quantix":(0,4),"lucid":(9,5),"Amae":(5,2),"alone":(None,0),"mysa":(3,None),"cr3yson":(2,3),"lonelyPAPA":(1,None),"Kenpachi":(7,4),"ave":(None,None),"ke1ze":(None,None)}
def favatar(sz,ini,b,fi):
    if fi is None: return avatar(sz,ini,b)
    r=round(sz*0.2)
    return f'''<div style="position: relative; width: {sz}px; height: {sz}px; flex-shrink: 0"><div style="position: absolute; inset: 0; border-radius: {r}px; overflow: hidden; background: #0B0B0C; display: flex; align-items: center; justify-content: center">{rq_inner(sz)}</div>{frame_img(fi,sz)}</div>'''
def row_banner(bi):
    if bi is None: return ""
    return f'<img src="{CAT_BANNERS[bi][0]}" alt="" aria-hidden="true" style="position: absolute; right: 0; top: 0; width: 66%; height: 100%; {banner_style(bi)}; opacity: 0.6; -webkit-mask-image: linear-gradient(270deg, #000 35%, transparent); mask-image: linear-gradient(270deg, #000 35%, transparent)">'
def row(r,me=False):
    rk,tag,name,elo,kd,avg,wr,m,b,ini,ver,tr=r
    bord="border: 1px solid rgba(255,85,0,0.75); box-shadow: 0 0 22px rgba(255,85,0,0.25), inset 0 1px 0 rgba(255,255,255,0.10);" if me else "border: 1px solid rgba(255,255,255,0.07); box-shadow: inset 0 1px 0 rgba(255,255,255,0.05);"
    you='<span style="font-family: \'Chakra Petch\', sans-serif; font-size: 10px; font-weight: 700; letter-spacing: 1px; color: #0B0B0C; background: #FF7A33; border-radius: 5px; padding: 1px 5px; margin-left: 6px">ТЫ</span>' if me else ""
    return f'''<div style="position: relative; overflow: hidden; border-radius: 16px; background: {"linear-gradient(90deg, rgba(255,85,0,0.16), #121214 60%)" if me else "#0F0F11"}; {bord} display: flex; align-items: center; gap: 10px; padding: 14px 12px 14px 8px">
{row_banner(COS.get(name,(None,None))[1]) if COS.get(name,(None,None))[1] is not None else '<div aria-hidden="true" style="position: absolute; right: 0; top: 0; bottom: 0; width: 62%; overflow: hidden; background: '+RDEFBAN+'; opacity: 0.75; -webkit-mask-image: linear-gradient(270deg, #000 30%, transparent); mask-image: linear-gradient(270deg, #000 30%, transparent)">'+rdefban_logo(120,-20,-34)+'</div>'}
<div style="position: relative; width: 30px; display: flex; flex-direction: column; align-items: center; gap: 1px"><span style="{SA}; font-size: {16 if rk>99 else 20}px; color: {"#FF9A5C" if me else "rgba(255,255,255,0.6)"}">{rk}</span>{trend(tr)}</div>
<div style="position: relative; z-index: 1; margin: 0 4px">{favatar(40,ini,b,COS.get(name,(None,None))[0])}</div>
<div style="position: relative; flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px">
<div style="display: flex; align-items: center; gap: 6px; min-width: 0">{tagname(tag,name,15)}{VER if ver else ""}{you}</div>
<span style="font-size: 11px; color: rgba(255,255,255,0.5); white-space: nowrap; overflow: hidden; text-overflow: ellipsis">K/D <b style="color: #FFFFFF">{kd}</b> · AVG <b style="color: #FFFFFF">{avg}</b></span></div>
<div style="position: relative; flex-shrink: 0">{hx(lvl_of(elo),32)}</div>
<div style="position: relative; width: 50px; flex-shrink: 0; display: flex; flex-direction: column; align-items: flex-end; gap: 2px"><span style="{SA}; font-size: 21px; line-height: 1; color: #FFFFFF">{elo}</span><span style="{FM}; font-size: 10px; color: {"#2BD46A" if wr>=60 else "rgba(255,255,255,0.6)"}">{wr}% WR</span></div></div>'''
def pod_banner(bi):
    if bi is None: return rdefban_logo(130,-26,-30)
    return f'<img src="{CAT_BANNERS[bi][0]}" alt="" aria-hidden="true" style="position: absolute; left: 0; top: 0; width: 100%; height: 120px; {banner_style(bi)}; -webkit-mask-image: linear-gradient(180deg, #000 50%, transparent); mask-image: linear-gradient(180deg, #000 50%, transparent)">'
PODCSS="@keyframes podFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(var(--lift,-8px))}}@keyframes podShadow{0%,100%{transform:scaleX(1);opacity:.8}50%{transform:scaleX(.66);opacity:.3}}@keyframes podGlow{0%,100%{opacity:.7}50%{opacity:.28}}.podf{animation:podFloat 7s ease-in-out infinite;will-change:transform}.pods{animation:podShadow 7s ease-in-out infinite}.podg{animation:podGlow 7s ease-in-out infinite}@media (prefers-reduced-motion: reduce){.podf,.pods,.podg{animation:none}}"
def pod(r,place):
    rk,tag,name,elo,kd,avg,wr,m,b,ini,ver,tr=r
    col={1:GOLD,2:SILV,3:BRONZE}[place]; big=place==1
    h={1:268,2:236,3:222}[place]
    base_h={1:70,2:52,3:40}[place]
    dl={1:'0s',2:'-2.4s',3:'-4.7s'}[place]; lift={1:'-11px',2:'-8px',3:'-8px'}[place]; glc={1:'rgba(255,197,61,0.55)',2:'rgba(220,226,235,0.45)',3:'rgba(240,150,90,0.5)'}[place]
    rays='<div aria-hidden="true" style="position: absolute; left: 50%; top: -40px; width: 260px; height: 260px; margin-left: -130px; background: conic-gradient(from 180deg, rgba(255,197,61,0) 0deg, rgba(255,197,61,0.22) 10deg, rgba(255,197,61,0) 20deg, rgba(255,197,61,0) 40deg, rgba(255,197,61,0.18) 50deg, rgba(255,197,61,0) 60deg, rgba(255,197,61,0) 300deg, rgba(255,197,61,0.18) 310deg, rgba(255,197,61,0) 320deg, rgba(255,197,61,0) 340deg, rgba(255,197,61,0.22) 350deg, rgba(255,197,61,0) 360deg); -webkit-mask: radial-gradient(circle, #000 20%, transparent 70%); mask: radial-gradient(circle, #000 20%, transparent 70%)"></div>' if big else ""
    crown='<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true" style="position: absolute; top: 8px; left: 50%; margin-left: -13px; filter: drop-shadow(0 0 8px rgba(255,197,61,0.8))"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z" fill="#FFC53D"></path></svg>' if big else ""
    num_grad={1:"linear-gradient(180deg, #FFE08A, #E0A21A 60%, #A8740A)",2:"linear-gradient(180deg, #F4F6F8, #B9BEC6 60%, #8A9099)",3:"linear-gradient(180deg, #F7C49A, #D07A3A 60%, #9A5222)"}[place]
    return f'''<div style="flex: {1.15 if big else 1}; min-width: 0; display: flex; flex-direction: column; gap: 12px; position: relative">
<div class="podf" style="--lift: {lift}; animation-delay: {dl}; position: relative; height: {h}px; border-radius: 22px; overflow: hidden; background: {"linear-gradient(180deg, #17171B, #0E0E10)" if COS.get(name,(None,None))[1] is not None else RDEFBAN}; border: 1px solid {col}{"aa" if big else "66"}; box-shadow: {"0 0 26px rgba(255,197,61,0.18)," if big else ""} inset 0 1px 0 rgba(255,255,255,0.14); display: flex; flex-direction: column; align-items: center; justify-content: flex-end; padding: 0 8px 12px; box-sizing: border-box">
{pod_banner(COS.get(name,(None,None))[1])}<div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(10,10,12,0), rgba(10,10,12,0.35) 45%, rgba(10,10,12,0.95) 80%)"></div>
{crown}
<div style="position: absolute; top: {(42 if big else 22)+(8 if COS.get(name,(None,None))[0] is not None else 0)}px; left: 50%; transform: translateX(-50%)">{favatar(78 if big else 62,ini,b,COS.get(name,(None,None))[0]) if COS.get(name,(None,None))[0] is not None else avatar(92 if big else 72,ini,b,col,True)}</div>
<div style="position: relative; display: flex; align-items: center; gap: 4px; max-width: 100%">{tagname(tag,name,14 if big else 12.5, 104 if big else 88)}{VER if ver else ""}</div>
<div style="position: relative; display: flex; align-items: center; gap: 6px; margin-top: 6px">{hx(10,30)}<span style="{SA}; font-size: {28 if big else 22}px; color: #FFFFFF; line-height: 1">{elo}</span></div>
<span style="position: relative; font-size: 10.5px; color: rgba(255,255,255,0.6); margin-top: 4px; white-space: nowrap"><b style="color: #2BD46A">{kd}</b> · {avg} · {wr}%</span>
</div>
<div style="position: relative; height: {base_h}px; border-radius: 12px 12px 6px 6px; background: {num_grad}; box-shadow: inset 0 2px 0 rgba(255,255,255,0.55), inset 0 -6px 12px rgba(0,0,0,0.25), 0 10px 26px rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center"><span style="{RU}; font-size: {40 if big else 30}px; color: rgba(0,0,0,0.38); text-shadow: 0 1px 0 rgba(255,255,255,0.5)">{place}</span><span class="podg" aria-hidden="true" style="position: absolute; left: 4%; right: 4%; top: -16px; height: 22px; border-radius: 50%; background: radial-gradient(ellipse at center, {glc}, rgba(0,0,0,0) 70%); animation-delay: {dl}; pointer-events: none"></span><span class="pods" aria-hidden="true" style="position: absolute; left: 14%; right: 14%; top: -5px; height: 12px; border-radius: 50%; background: radial-gradient(ellipse at center, rgba(0,0,0,0.6), rgba(0,0,0,0) 72%); animation-delay: {dl}; pointer-events: none"></span></div>
</div>'''
seg=lambda items,act: '<div style="flex: 1; display: flex; gap: 3px">'+"".join(f'<span style="flex: 1; text-align: center; {FC}; font-size: 12px; font-weight: 700; letter-spacing: 1.5px; padding: 9px 0; border-radius: 10px; {"background: linear-gradient(180deg, #2A2A2E, #1A1A1D); color: #FFFFFF; box-shadow: inset 0 -2px 0 #FF5500, 0 4px 10px rgba(0,0,0,0.4)" if t==act else "color: rgba(255,255,255,0.45)"}">{t}</span>' for t in items)+'</div>'
TOPBAR=f'''<div style="display: flex; align-items: center; justify-content: space-between"><div style="display: flex; align-items: center; gap: 10px"><div style="width: 42px; height: 42px; border-radius: 12px; background: linear-gradient(145deg, #1E1E22, #111113); border: 1px solid rgba(255,85,0,0.55); box-shadow: 0 0 14px rgba(255,85,0,0.28); display: flex; align-items: center; justify-content: center"><img src="{LOGO}" alt="Логотип Clutch" style="width: 34px; height: 34px; mix-blend-mode: screen"></div><div style="display: flex; flex-direction: column; gap: 2px"><span style="{FC}; font-weight: 700; font-size: 19px; line-height: 1; letter-spacing: 2px; color: #FFFFFF">CLUTCH</span><span style="{FC}; font-weight: 500; font-size: 11px; letter-spacing: 6px; color: #FF7A33">FACEIT</span></div></div>
<div style="display: flex; align-items: center; gap: 7px; padding: 8px 13px; border-radius: 999px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.10); {SA}; font-size: 17px; color: #FFFFFF">{coin(18)}5 853</div></div>'''
TITLE=f'''<div style="position: relative; height: 100px; margin-top: 4px">
<svg width="168" height="150" viewBox="0 0 190 170" aria-hidden="true" style="position: absolute; right: -6px; top: -8px">
<path d="M52 18h86v34c0 30-19 52-43 56-24-4-43-26-43-56z" fill="none" stroke="rgba(255,85,0,0.36)" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"></path>
<path d="M60 26h70v26c0 25-15 43-35 47-20-4-35-22-35-47z" fill="none" stroke="rgba(255,85,0,0.36)" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"></path>
<path d="M52 30H26c-2 26 10 40 30 44" fill="none" stroke="rgba(255,85,0,0.36)" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"></path>
<path d="M52 40H36c0 16 8 24 20 27" fill="none" stroke="rgba(255,85,0,0.36)" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"></path>
<path d="M138 30h26c2 26-10 40-30 44" fill="none" stroke="rgba(255,85,0,0.36)" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"></path>
<path d="M138 40h16c0 16-8 24-20 27" fill="none" stroke="rgba(255,85,0,0.36)" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"></path>
<path d="M86 108h18v20H86z" fill="none" stroke="rgba(255,85,0,0.36)" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"></path>
<path d="M68 128h54l7 14H61z" fill="none" stroke="rgba(255,85,0,0.36)" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"></path>
<path d="M52 142h86v18H52z" fill="none" stroke="rgba(255,85,0,0.36)" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"></path>
<path d="M95 44l6 12.5 13.6 2-9.8 9.6 2.3 13.6L95 75.3l-12.1 6.4 2.3-13.6-9.8-9.6 13.6-2z" fill="none" stroke="rgba(255,85,0,0.36)" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"></path>
</svg>
<div style="position: absolute; left: 0; bottom: 8px; display: flex; flex-direction: column; gap: 4px"><span style="{FC}; font-size: 12px; font-weight: 700; letter-spacing: 3px; color: #FF7A33">СЕЗОН 1 · ДО КОНЦА 12 ДНЕЙ</span><h1 style="margin: 0; {RU}; font-size: 40px; line-height: 1; color: #FFFFFF; letter-spacing: 1px">РЕЙТИНГ</h1></div></div>
<div style="display: flex; gap: 6px">{"".join(f'<span style="flex: 1; display: flex; align-items: center; justify-content: center; gap: 7px; height: 46px; border-radius: 14px; {"background: linear-gradient(180deg, #24242A, #15151A); border: 1px solid "+c+"; box-shadow: 0 0 16px "+c+"33, inset 0 1px 0 rgba(255,255,255,0.08)" if k=="default" else "background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07)"}"><span style="{"" if k=="default" else "opacity: 0.6"}">{league(k,26,k=="default")}</span><span style="{FC}; font-size: 13px; font-weight: 700; letter-spacing: 1.5px; color: {"#FFFFFF" if k=="default" else "rgba(255,255,255,0.5)"}">{LEAGUE[k]["name"]}</span></span>' for k,c in (("default","#AEB7C8"),("qual","#FFC53D"),("fpl","#FF3B45")))}</div>
<div style="display: flex; justify-content: flex-end; margin-top: -4px">{seg(["СЕЗОН","ПРОШЛЫЙ"],"СЕЗОН").replace("flex: 1; display: flex; gap: 3px","width: 200px; display: flex; gap: 3px; padding: 3px; border-radius: 12px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08)")}</div>'''
MY=f'''<div style="position: relative; overflow: hidden; border-radius: 24px; padding: 18px; background: linear-gradient(120deg, rgba(255,85,0,0.22), rgba(255,255,255,0.03) 55%); border: 1px solid rgba(255,85,0,0.45); box-shadow: inset 0 1px 0 rgba(255,255,255,0.10)">
<span aria-hidden="true" style="position: absolute; right: -8px; bottom: -26px; {RU}; font-size: 110px; color: rgba(255,255,255,0.035); line-height: 1">128</span>
<div style="position: relative; display: flex; align-items: flex-end; gap: 22px">
<div style="display: flex; flex-direction: column; gap: 2px"><span style="font-size: 11px; font-weight: 600; letter-spacing: 2px; color: rgba(255,255,255,0.55)">ТВОЁ МЕСТО</span><span style="{SA}; font-size: 50px; line-height: 0.9; color: #FFFFFF">#128</span></div>
<div style="display: flex; flex-direction: column; gap: 2px"><span style="font-size: 11px; font-weight: 600; letter-spacing: 2px; color: rgba(255,255,255,0.55)">ELO</span><span style="{SA}; font-size: 36px; line-height: 1; color: #FFFFFF">1650</span></div>
<div style="margin-left: auto">{hx(7,56)}</div></div>
<div style="position: relative; height: 6px; border-radius: 3px; background: rgba(255,255,255,0.08); margin-top: 14px; overflow: hidden"><div style="width: 72%; height: 100%; border-radius: 3px; background: linear-gradient(90deg, #FF5500, #FFC53D); box-shadow: 0 0 10px rgba(255,140,40,0.7)"></div></div>
<div style="position: relative; display: flex; justify-content: space-between; margin-top: 10px; font-size: 13px; color: rgba(255,255,255,0.6)"><span>до <b style="color: #FFFFFF">#127</b> осталось <b style="color: #FF9A5C">6 ELO</b></span><span style="color: #2BD46A; font-weight: 700">▲ 3 за неделю</span></div></div>'''
PODIUM=f'<div style="display: flex; align-items: flex-end; gap: 8px; margin-top: 10px">{pod(TOP[1],2)}{pod(TOP[0],1)}{pod(TOP[2],3)}</div>'
DOTS='<div style="display: flex; align-items: center; justify-content: center; gap: 10px; padding: 6px 0"><span style="flex: 1; height: 1px; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.12))"></span><span style="font-family: \'JetBrains Mono\', monospace; font-size: 11px; color: rgba(255,255,255,0.4)">· · · ТВОЯ ПОЗИЦИЯ · · ·</span><span style="flex: 1; height: 1px; background: linear-gradient(90deg, rgba(255,255,255,0.12), transparent)"></span></div>'
MORE=f'<button type="button" style="height: 56px; border-radius: 18px; border: 1px solid rgba(255,255,255,0.10); background: linear-gradient(180deg, rgba(255,255,255,0.07), rgba(255,255,255,0.02)); box-shadow: inset 0 1px 0 rgba(255,255,255,0.10); color: #FFFFFF; {FC}; font-size: 15px; font-weight: 700; letter-spacing: 2px">ПОКАЗАТЬ ЕЩЁ · ДО 100 МЕСТА</button>'
LIST="".join(row(r) for r in ROWS)+DOTS+row(AROUND[0])+row(AROUND[1],True)+row(AROUND[2])
H=1860
html=f'''<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<title>Clutch — рейтинг</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
{FONTS2}
<style>
body{{margin:0}}
a{{color:#FF7A33}}a:hover{{color:#FF9A5C}}
{PODCSS}
</style>
</helmet>
<div style="width: 390px; height: {H}px; position: relative; overflow: hidden; background: #070708; font-family: system-ui, sans-serif">
<div aria-hidden="true" style="position: absolute; left: -100px; top: -140px; width: 600px; height: 600px; border-radius: 50%; background: radial-gradient(circle, rgba(255,85,0,0.18), rgba(255,85,0,0) 62%)"></div>
<div aria-hidden="true" style="position: absolute; left: -40px; top: 560px; width: 470px; height: 470px; border-radius: 50%; background: radial-gradient(circle, rgba(255,197,61,0.08), rgba(255,197,61,0) 62%)"></div>
<div style="position: relative; padding: 22px 16px 120px; display: flex; flex-direction: column; gap: 14px">
{TOPBAR}
{TITLE}
{MY}
{PODIUM}
<div style="display: flex; flex-direction: column; gap: 8px; margin-top: 6px">{LIST}</div>
{MORE}
</div>
{NAV}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":390,"height":{H}}}}}'>
class Component extends DCLogic {{
renderVals() {{ return {{}}; }}
}}
</script>
</body>
</html>
'''
open(f"{P}/RatingFinal.dc.html","w").write(html)
d=json.load(open(f"{P}/canvas.json"))
d['boards']['RatingFinal.dc.html']={"x":1410,"y":6520,"w":390,"h":H,"title":"Рейтинг · по твоему примеру, усиленный"}
if 'RatingFinal.dc.html' not in d['order']: d['order'].append('RatingFinal.dc.html')
d['notes']['ratingTitle']['maxW']=1800
json.dump(d,open(f"{P}/canvas.json","w"),ensure_ascii=False)
print(len(html))
