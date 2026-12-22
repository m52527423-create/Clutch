import json
exec(open('/home/claude/gen/catalog.py').read())
exec(open('/home/claude/gen/icons.py').read())
exec(open('/home/claude/gen/rating2.py').read().split("H=1860")[0])
def nav_shop():
    return f'''<nav aria-label="Главное меню" style="position: absolute; left: 0; right: 0; bottom: 0; height: 84px; padding-bottom: 6px; box-sizing: border-box; background: linear-gradient(180deg, rgba(11,11,12,0.70), #0B0B0C 45%); border-top: 1px solid rgba(255,255,255,0.07); display: flex; align-items: flex-end; z-index: 60">
{tab("user","ПРОФИЛЬ",False,"")}
{tab("trophy","РЕЙТИНГ",False,"")}
<div style="flex: 1; height: 78px; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 5px; position: relative">
<button type="button" aria-label="Играть" style="position: absolute; top: -34px; width: 70px; height: 70px; box-sizing: border-box; border-radius: 50%; border: 6px solid #0B0B0C; background: radial-gradient(circle at 35% 30%, #FF9A5C, #FF5500 55%, #B83600); box-shadow: 0 0 26px rgba(255,85,0,0.55); display: flex; align-items: center; justify-content: center; padding: 0"><svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true" style="margin-left: 3px"><path d="M7 4.5v15l12.5-7.5z" fill="#FFFFFF"></path></svg></button>
<span style="{F}; font-size: 11px; font-weight: 700; letter-spacing: 1px; color: #A8A8AE; margin-bottom: 9px">ИГРАТЬ</span></div>
{tab("shop","МАГАЗИН",True,"")}
{tab("more","ЕЩЁ",False,"")}
</nav>'''
STAR=lambda s=14: f'<svg width="{s}" height="{s}" viewBox="0 0 24 24" aria-hidden="true" style="flex-shrink: 0"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" fill="#FFC53D" stroke="#FFE08A" stroke-width="0.8" stroke-linejoin="round"></path></svg>'
COIN=lambda s=14: coin(s+2)
def price(stars=None,coins=None):
    out=""
    if stars: out+=f'<span style="display: inline-flex; align-items: center; gap: 5px; padding: 4px 9px; border-radius: 8px; background: rgba(255,197,61,0.10); border: 1px solid rgba(255,197,61,0.35); {SA}; font-size: 15px; color: #FFD66B">{STAR(13)}{stars}</span>'
    if coins: out+=f'<span style="display: inline-flex; align-items: center; gap: 5px; padding: 4px 9px; border-radius: 8px; background: rgba(255,122,51,0.10); border: 1px solid rgba(255,122,51,0.35); {SA}; font-size: 15px; color: #FF9A5C">{COIN(12)}{coins}</span>'
    return f'<div style="display: flex; gap: 6px; flex-wrap: wrap">{out}</div>'
ST='fill="none" stroke="rgba(255,85,0,0.36)" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"'
BAG=f'''<svg width="160" height="150" viewBox="0 0 190 170" aria-hidden="true" style="position: absolute; right: -4px; top: -10px">
<path d="M40 58h110l-10 98H50z" {ST}></path><path d="M49 66h92l-8 82H57z" {ST}></path>
<path d="M68 58V44c0-15 12-27 27-27s27 12 27 27v14" {ST}></path><path d="M76 58V44c0-11 8-19 19-19s19 8 19 19v14" {ST}></path>
<circle cx="72" cy="78" r="4" {ST}></circle><circle cx="118" cy="78" r="4" {ST}></circle>
<path d="M95 92l5 10.5 11.5 1.6-8.3 8.1 2 11.4L95 118.2l-10.2 5.4 2-11.4-8.3-8.1 11.5-1.6z" {ST}></path></svg>'''
TOP2=f'''<div style="display: flex; align-items: center; justify-content: space-between"><div style="display: flex; align-items: center; gap: 10px"><div style="width: 42px; height: 42px; border-radius: 12px; background: linear-gradient(145deg, #1E1E22, #111113); border: 1px solid rgba(255,85,0,0.55); box-shadow: 0 0 14px rgba(255,85,0,0.28); display: flex; align-items: center; justify-content: center"><img src="{LOGO}" alt="Логотип Clutch" style="width: 34px; height: 34px; mix-blend-mode: screen"></div><div style="display: flex; flex-direction: column; gap: 2px"><span style="{FC}; font-weight: 700; font-size: 19px; line-height: 1; letter-spacing: 2px; color: #FFFFFF">CLUTCH</span><span style="{FC}; font-weight: 500; font-size: 11px; letter-spacing: 6px; color: #FF7A33">FACEIT</span></div></div>
<div style="display: flex; align-items: center; gap: 8px"><div style="display: flex; align-items: center; gap: 7px; padding: 8px 13px; border-radius: 999px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.10); {SA}; font-size: 17px; color: #FFFFFF">{COIN(16)}5 853<span aria-label="Пополнить" style="width: 18px; height: 18px; border-radius: 6px; background: #FF5500; color: #FFFFFF; font-family: system-ui; font-size: 14px; line-height: 18px; text-align: center; margin-left: 2px">+</span></div>
<button type="button" aria-label="Уведомления, 3 новых" style="position: relative; width: 40px; height: 40px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.10); background: rgba(255,255,255,0.05); display: flex; align-items: center; justify-content: center; padding: 0">{BELL}<span style="position: absolute; top: -5px; right: -5px; min-width: 18px; height: 18px; border-radius: 9px; background: #FF5500; {FC}; font-size: 11px; font-weight: 700; color: #FFFFFF; line-height: 18px; text-align: center; box-shadow: 0 0 0 2px #070708">3</span></button></div></div>'''
TITLE2=f'''<div style="position: relative; height: 100px; margin-top: 4px">
<div aria-hidden="true" style="position: absolute; right: -30px; top: -40px; width: 200px; height: 200px; border-radius: 50%; background: radial-gradient(circle, rgba(255,140,30,0.20), rgba(255,140,30,0) 65%)"></div>
{BAG}
<div style="position: absolute; left: 0; bottom: 8px; display: flex; flex-direction: column; gap: 4px"><span style="{FC}; font-size: 12px; font-weight: 700; letter-spacing: 3px; color: #FF7A33">ВИТРИНА · ЛИГИ · КОСМЕТИКА</span><h1 style="margin: 0; {RU}; font-size: 40px; line-height: 1; color: #FFFFFF; letter-spacing: 1px">МАГАЗИН</h1></div></div>'''
SEARCH=f'''<div style="display: flex; align-items: center; gap: 10px; height: 50px; padding: 0 16px; border-radius: 16px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.09); box-shadow: inset 0 1px 0 rgba(255,255,255,0.05)"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="2"></circle><path d="M16 16l4.5 4.5" stroke="rgba(255,255,255,0.55)" stroke-width="2" stroke-linecap="round"></path></svg><span style="font-size: 14px; color: rgba(255,255,255,0.4)">Найти рамку, баннер, услугу…</span></div>'''
CROWN='<svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 10H5z" fill="url(#pg)" stroke="#FFE7A8" stroke-width="0.8" stroke-linejoin="round"></path><path d="M5 20h14" stroke="#FFC53D" stroke-width="2" stroke-linecap="round"></path><defs><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE7A8"></stop><stop offset="1" stop-color="#E0941A"></stop></linearGradient></defs></svg>'
QHEX='<svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2l15.6 9v18L20 38 4.4 29V11z" fill="#1A0D05" stroke="url(#qg)" stroke-width="2.4"></path><path d="M20 7.5l10.8 6.2v12.6L20 32.5 9.2 26.3V13.7z" fill="none" stroke="rgba(255,122,51,0.5)" stroke-width="1"></path><text x="20" y="25.5" text-anchor="middle" font-family="Saira Condensed, sans-serif" font-weight="800" font-size="15" fill="#FF9A5C">Q</text><defs><linearGradient id="qg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFB27A"></stop><stop offset="1" stop-color="#FF5500"></stop></linearGradient></defs></svg>'
def feat(kind):
    if kind=="prem":
        acc="#FFC53D"; bg="radial-gradient(circle at 80% 0%, rgba(255,197,61,0.30), rgba(255,197,61,0) 60%), linear-gradient(160deg, #1E1708, #0E0E10 70%)"
        icon=premium(46); t="PREMIUM"; sub=f'<span style="display: inline-flex; align-items: center; gap: 4px; font-size: 13px; color: rgba(255,255,255,0.6)"><b style="{SA}; font-size: 16px; color: #FFD66B">200</b>{STAR(13)} за 7 дней</span>'
        perks=["Рамка и значок Premium","Больше Clutch Coins за матч","Расширенная статистика"]
        btn=f'<button type="button" style="height: 42px; border-radius: 12px; border: 0; background: linear-gradient(180deg, #FFD66B, #E0A21A); box-shadow: inset 0 1px 0 rgba(255,255,255,0.6), 0 6px 18px rgba(255,180,40,0.3); color: #2A1A00; {FC}; font-size: 13px; font-weight: 700; letter-spacing: 1px; display: flex; align-items: center; justify-content: center; gap: 5px">КУПИТЬ · 200<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" fill="#2A1A00"></path></svg></button>'
    else:
        acc="#FF7A33"; bg="radial-gradient(circle at 80% 0%, rgba(255,85,0,0.30), rgba(255,85,0,0) 60%), linear-gradient(160deg, #1E0F06, #0E0E10 70%)"
        icon=league('qual',48); t="QUAL LEAGUE"; sub='<span style="font-size: 13px; color: #2BD46A; font-weight: 700">Открыт · ещё 23 дня</span>'
        perks=["Лига сильнейших игроков","Отдельный рейтинг","Турниры с призами"]
        btn=f'<div style="height: 42px; border-radius: 12px; border: 1px solid rgba(43,212,106,0.55); background: rgba(43,212,106,0.10); color: #2BD46A; {FC}; font-size: 13px; font-weight: 700; letter-spacing: 1px; display: flex; align-items: center; justify-content: center; gap: 6px"><svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#2BD46A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path></svg>КУПЛЕНО</div>'
    pl="".join(f'<li style="display: flex; align-items: flex-start; gap: 6px; font-size: 11.5px; line-height: 1.3; color: rgba(255,255,255,0.7)"><span aria-hidden="true" style="width: 4px; height: 4px; margin-top: 5px; border-radius: 1px; background: {acc}; flex-shrink: 0; transform: rotate(45deg)"></span>{p}</li>' for p in perks)
    return f'''<div style="flex: 1; min-width: 0; position: relative; overflow: hidden; border-radius: 24px; padding: 16px 14px 14px; background: {bg}; border: 1px solid {acc}55; box-shadow: inset 0 1px 0 rgba(255,255,255,0.10); display: flex; flex-direction: column; gap: 12px">
<div style="width: 56px; height: 56px; border-radius: 16px; background: rgba(0,0,0,0.35); border: 1px solid {acc}66; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 20px {acc}33">{icon}</div>
<div style="display: flex; flex-direction: column; gap: 3px"><span style="{RU}; font-size: {17 if kind=="prem" else 14.5}px; letter-spacing: 1px; color: #FFFFFF">{t}</span>{sub}</div>
<ul style="margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 5px; flex-grow: 1">{pl}</ul>
{btn}</div>'''
# category previews
def fr_av(style, inner_col, frame):
    return f'<div style="position: relative; width: 50px; height: 50px; flex-shrink: 0; {style}">{frame}<div style="position: absolute; inset: 6px; border-radius: 9px; background: linear-gradient(160deg, {inner_col}, #101012 80%)"></div></div>'
def frimg(u,ml,z): return f'<div style="position: relative; width: 58px; height: 58px; flex-shrink: 0; margin-left: {ml}px; z-index: {z}"><div style="position: absolute; inset: 12px; border-radius: 8px; background: linear-gradient(160deg, #2A2A30, #111113)"></div><img src="{u}" alt="" style="position: absolute; inset: 0; width: 58px; height: 58px"></div>'
FR1=frimg(CAT_FRAMES[0][0],0,0); FR2=frimg(CAT_FRAMES[2][0],-24,1); FR3=frimg(CAT_FRAMES[6][0],-24,2)
def bnimg(u,ml,z): return f'<div style="width: 70px; height: 42px; border-radius: 10px; overflow: hidden; border: 1.5px solid rgba(0,0,0,0.8); box-shadow: 0 4px 10px rgba(0,0,0,0.5); margin-left: {ml}px; z-index: {z}; flex-shrink: 0; background: #111"><img src="{u}" alt="" style="width: 100%; height: 100%; object-fit: cover; object-position: 85% center"></div>'
BNS=bnimg(CAT_BANNERS[0][0],0,0)+bnimg(CAT_BANNERS[1][0],-44,1)+bnimg(CAT_BANNERS[4][0],-44,2)
def tile(svg,ml=0,z=0,bg="linear-gradient(145deg, #222226, #121214)"): return f'<div style="width: 46px; height: 46px; border-radius: 13px; background: {bg}; border: 1px solid rgba(255,255,255,0.10); box-shadow: 0 4px 10px rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; margin-left: {ml}px; z-index: {z}; flex-shrink: 0">{svg}</div>'
PEN='<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1-4L16 5l3 3L8 19z" fill="none" stroke="#FF7A33" stroke-width="2" stroke-linejoin="round"></path></svg>'
WHEEL='<div style="width: 46px; height: 46px; border-radius: 50%; margin-left: -12px; z-index: 1; background: conic-gradient(#FF3B45, #FFC53D, #2BD46A, #2BC8C8, #3C8CFF, #9B5CFF, #FF3B45); border: 3px solid #0F0F11; box-shadow: 0 4px 10px rgba(0,0,0,0.5)"></div>'
I_TEAM='<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.2" fill="none" stroke="#FFFFFF" stroke-width="1.8"></circle><path d="M3 19c0-3.3 2.7-6 6-6s6 2.7 6 6" fill="none" stroke="#FFFFFF" stroke-width="1.8"></path><path d="M16 5.5a3 3 0 0 1 0 5.6M18 13.5c2 .8 3 2.8 3 5.5" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"></path></svg>'
I_RESET='<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12a7 7 0 1 1-2.1-5" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"></path><path d="M17.5 3.5v4h-4" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>'
I_HASH='<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4L7.5 20M16.5 4L15 20M4.5 9h16M3.5 15h16" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"></path></svg>'
SRV=tile(I_TEAM)+tile(I_RESET,-12,1)+tile(I_HASH,-12,2)
NICK=tile(PEN)+WHEEL
def cat(prev,title,count,frm,acc,extra="",okey=""):
    return f'''<div data-open="{okey}" style="position: relative; overflow: hidden; display: flex; align-items: center; gap: 14px; padding: 14px 14px 14px 16px; border-radius: 20px; background: linear-gradient(100deg, {acc}24, #0F0F11 55%); border: 1px solid rgba(255,255,255,0.08); box-shadow: inset 0 1px 0 rgba(255,255,255,0.06)">
<div aria-hidden="true" style="position: absolute; left: 0; top: 14px; bottom: 14px; width: 3px; border-radius: 0 3px 3px 0; background: {acc}"></div>
<div style="width: 128px; flex-shrink: 0; display: flex; align-items: center">{prev}</div>
<div style="position: relative; z-index: 3; flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 5px"><span style="{FC}; font-size: 18px; font-weight: 700; color: #FFFFFF">{title}</span>
<span style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: rgba(255,255,255,0.5); white-space: nowrap">{count}<span aria-hidden="true">·</span><span style="display: inline-flex; align-items: center; gap: 4px; color: #FFFFFF; font-weight: 700">от {frm} {COIN(11)}</span></span>{extra}</div>
<span aria-hidden="true" style="width: 34px; height: 34px; border-radius: 10px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08); display: flex; align-items: center; justify-content: center; flex-shrink: 0"><svg width="14" height="14" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="rgba(255,255,255,0.7)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></path></svg></span></div>'''
NEW='<span style="align-self: flex-start; font-family: \'Chakra Petch\', sans-serif; font-size: 10px; font-weight: 700; letter-spacing: 1.5px; color: #0B0B0C; background: #2BD46A; border-radius: 5px; padding: 1px 6px">+3 НОВЫХ</span>'
SEC=lambda t,r="": f'<div style="display: flex; align-items: center; justify-content: space-between; margin-top: 6px"><span style="{FC}; font-size: 13px; font-weight: 700; letter-spacing: 3px; color: rgba(255,255,255,0.55)">{t}</span>{r}</div>'
CATS=cat(FR1+FR2+FR3,"Рамки","10 шт","5 000","#3C8CFF",NEW,"frames")+cat(BNS,"Баннеры","6 шт","6 000","#9B5CFF","","banners")+cat(NICK,"Никнейм","2 шт","2 500","#FF3B45")+cat(SRV,"Услуги","3 шт","5 000","#2BD46A")
PAY=f'<div style="display: flex; align-items: center; justify-content: center; gap: 14px; font-size: 11.5px; color: rgba(255,255,255,0.45)"><span style="display: inline-flex; align-items: center; gap: 5px">{STAR(13)}Монеты и Premium — за Stars</span><span aria-hidden="true">·</span><span style="display: inline-flex; align-items: center; gap: 5px">{COIN(11)}Всё остальное — за монеты</span></div>'
FLOATCSS="@keyframes acSway{0%,100%{transform:rotate(-2.6deg) translateX(-3px)}50%{transform:rotate(-0.6deg) translateX(3px)}}@keyframes acTw{0%,100%{opacity:.25;transform:scale(.7)}50%{opacity:1;transform:scale(1)}}@keyframes acGlow{0%,100%{opacity:.55}50%{opacity:1}}@keyframes acOrbit{to{transform:rotate(360deg)}}@keyframes caseFloat{0%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-7px) rotate(2deg)}100%{transform:translateY(0) rotate(-3deg)}}@keyframes caseShadow{0%,100%{transform:scaleX(1);opacity:.55}50%{transform:scaleX(.78);opacity:.3}}@keyframes bannerShine{0%{transform:translateX(-120%) skewX(-20deg)}60%,100%{transform:translateX(420%) skewX(-20deg)}}.floatcase{animation:caseFloat 3.2s ease-in-out infinite}.floatshadow{animation:caseShadow 3.2s ease-in-out infinite}.bshine{animation:bannerShine 4.5s ease-in-out infinite}@media (prefers-reduced-motion: reduce){.floatcase,.floatshadow,.bshine{animation:none}}"
CHEVR='<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></path></svg>'
def free_banner():
    return f'''<button type="button" aria-label="Бесплатные призы, 2 доступно" style="position: relative; overflow: hidden; width: 100%; height: 118px; padding: 0 16px; border-radius: 24px; background: radial-gradient(circle at 16% 60%, rgba(255,85,0,0.30), rgba(255,85,0,0) 45%), linear-gradient(120deg, #1C1A1A, #0E0E10 60%); border: 1px solid rgba(255,122,51,0.45); box-shadow: inset 0 1px 0 rgba(255,255,255,0.08); display: flex; align-items: center; gap: 14px; text-align: left; font-family: inherit">
<span aria-hidden="true" class="bshine" style="position: absolute; top: 0; bottom: 0; left: 0; width: 60px; background: linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.07), rgba(255,255,255,0))"></span>
<span aria-hidden="true" style="position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: linear-gradient(90deg, rgba(255,85,0,0), #FF5500, rgba(255,85,0,0))"></span>
<span style="position: relative; width: 90px; height: 90px; flex-shrink: 0; display: flex; align-items: center; justify-content: center"><span aria-hidden="true" class="floatshadow" style="position: absolute; left: 14px; right: 14px; bottom: 4px; height: 10px; border-radius: 50%; background: radial-gradient(ellipse, rgba(255,85,0,0.55), rgba(255,85,0,0) 70%)"></span><span class="floatcase" style="display: block; line-height: 0">{case_art(86, False)}</span></span>
<span style="position: relative; flex-grow: 1; display: flex; flex-direction: column; gap: 6px"><span style="{RU}; font-size: 19px; line-height: 1.05; color: #FFFFFF; letter-spacing: 0.5px">БЕСПЛАТНЫЕ<br>ПРИЗЫ</span><span style="display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 600; color: rgba(255,255,255,0.65)"><span style="width: 8px; height: 8px; border-radius: 50%; background: #2BD46A; box-shadow: 0 0 8px #2BD46A"></span>Награда дня готова</span></span>
<span style="position: relative; width: 38px; height: 38px; border-radius: 12px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.10); color: #FFFFFF; display: flex; align-items: center; justify-content: center; flex-shrink: 0">{CHEVR}</span>
<span style="position: absolute; top: 10px; right: 12px; min-width: 20px; height: 20px; border-radius: 10px; background: #FF5500; color: #0B0B0C; {FC}; font-size: 12px; font-weight: 700; line-height: 20px; text-align: center">2</span></button>'''
def cases_teaser():
    return f'''<div style="position: relative; overflow: hidden; border-radius: 24px; padding: 14px 14px 14px; background: radial-gradient(circle at 50% 45%, rgba(242,194,74,0.20), rgba(242,194,74,0) 55%), linear-gradient(180deg, #141210, #0C0C0E); border: 1px solid rgba(255,255,255,0.09); display: flex; flex-direction: column; gap: 10px">
<div style="display: flex; align-items: flex-end; justify-content: center; height: 150px; gap: 0">
<span style="margin-right: -26px; margin-bottom: 6px; opacity: 0.9">{case3d(120,"crimson")}</span><span style="position: relative; z-index: 2" class="floatcase">{case3d(170,"gold")}</span><span style="margin-left: -26px; margin-bottom: 6px; opacity: 0.9">{case3d(120,"cobalt")}</span></div>
<div style="display: flex; align-items: center; justify-content: space-between"><div style="display: flex; flex-direction: column; gap: 3px"><span style="{RU}; font-size: 17px; color: #FFFFFF; letter-spacing: 1px">7 КЕЙСОВ</span><span style="font-size: 12px; color: rgba(255,255,255,0.5)">Рамки и баннеры · за монеты</span></div>
<button type="button" data-open="cases" style="height: 42px; padding: 0 16px; border-radius: 13px; border: 0; background: linear-gradient(180deg, #FF7A33, #FF5500); color: #0B0B0C; {FC}; font-size: 13px; font-weight: 700; letter-spacing: 1px">ОТКРЫТЬ ›</button></div></div>'''
CASES_TEASER=1
PACKS=[(1000,100,""),(5500,450,"+10%"),(12000,900,"+20%"),(32000,2200,"ВЫГОДНО")]
def pack(i,amt,st,tag):
    t=f'<span style="position: absolute; top: 8px; right: 8px; {FC}; font-size: 10px; font-weight: 700; letter-spacing: 1px; color: #0B0B0C; background: {"#FFB020" if tag=="ВЫГОДНО" else "#2BD46A"}; border-radius: 5px; padding: 1px 6px">{tag}</span>' if tag else ""
    st_svg='<svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" fill="#0B0B0C"></path></svg>'
    return f'''<div data-pack="{i}" role="button" style="position: relative; overflow: hidden; border-radius: 18px; padding: 12px 12px 12px; background: radial-gradient(circle at 50% 30%, rgba(236,74,94,{0.10+i*0.05:.2f}), rgba(236,74,94,0) 60%), #101012; border: 1px solid rgba(255,255,255,0.08); display: flex; flex-direction: column; align-items: center; gap: 6px">{t}
<div style="height: 70px; display: flex; align-items: center; justify-content: center">{coin_stack(76+i*8)}</div>
<span style="{SA}; font-size: 22px; line-height: 1; color: #FFFFFF">{str(amt) if amt<10000 and False else format(amt,",").replace(",", " ")}</span><span style="font-size: 11px; color: rgba(255,255,255,0.5); margin-top: -2px">монет</span>
<span style="width: 100%; height: 36px; border-radius: 11px; background: linear-gradient(180deg, #FFD66B, #E0A21A); color: #0B0B0C; {SA}; font-size: 16px; display: flex; align-items: center; justify-content: center; gap: 5px">{st}{st_svg}</span></div>'''
COINPACKS='<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px">'+"".join(pack(i,*p) for i,p in enumerate(PACKS))+'</div>'
H=1820
html=f'''<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<title>Clutch — магазин</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
{FONTS2}
<style>
body{{margin:0}}
{FLOATCSS}
</style>
</helmet>
<div style="width: 390px; height: {H}px; position: relative; overflow: hidden; background: #070708; font-family: system-ui, sans-serif">
<div aria-hidden="true" style="position: absolute; left: -100px; top: -140px; width: 600px; height: 600px; border-radius: 50%; background: radial-gradient(circle, rgba(255,85,0,0.18), rgba(255,85,0,0) 62%)"></div>
<div aria-hidden="true" style="position: absolute; left: -60px; top: 760px; width: 500px; height: 500px; border-radius: 50%; background: radial-gradient(circle, rgba(255,85,0,0.08), rgba(255,85,0,0) 62%)"></div>
<div style="position: relative; padding: 22px 16px 120px; display: flex; flex-direction: column; gap: 14px">
{TOP2}
{free_banner()}
{SEARCH}
<div style="display: flex; gap: 10px">{feat("prem")}{feat("qual")}</div>
{SEC("КАТЕГОРИИ")}
{CATS}
{SEC("КЕЙСЫ", '<span style="font-size: 12px; font-weight: 700; color: #FF9A5C">Все ›</span>')}
{cases_teaser()}
{SEC("МОНЕТЫ", '<span style="font-size: 12px; color: rgba(255,255,255,0.5)">за Telegram Stars</span>')}
{COINPACKS}
{PAY}
</div>
{nav_shop()}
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
open(f"{P}/ShopMain.dc.html","w").write(html)
d=json.load(open(f"{P}/canvas.json"))
d['boards']['ShopMain.dc.html']={"x":0,"y":8720,"w":390,"h":H,"title":"Магазин · главная"}
if 'ShopMain.dc.html' not in d['order']: d['order'].append('ShopMain.dc.html')
d['notes']['shopTitle']=dict(d['notes']['ratingTitle']); d['notes']['shopTitle']['y']=8460; d['notes']['shopTitle']['text']="Магазин"
json.dump(d,open(f"{P}/canvas.json","w"),ensure_ascii=False)
print(len(html), d['notes']['shopTitle'])
