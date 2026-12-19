F="font-family: 'Chakra Petch', sans-serif"
ICON={
"user":'<circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="2"></circle><path d="M4 21a8 8 0 0 1 16 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path>',
"trophy":'<path d="M7 4h10v5a5 5 0 0 1-10 0z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"></path><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 20h8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path>',
"shop":'<path d="M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"></path><path d="M9 8V7a3 3 0 0 1 6 0v1" fill="none" stroke="currentColor" stroke-width="2"></path>',
"more":'<rect x="4" y="4" width="6.5" height="6.5" rx="1.6" fill="none" stroke="currentColor" stroke-width="2"></rect><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6" fill="none" stroke="currentColor" stroke-width="2"></rect><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6" fill="none" stroke="currentColor" stroke-width="2"></rect><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6" fill="none" stroke="currentColor" stroke-width="2"></rect>',
}
def tab(key,label,active,onclick):
    col="#FF5500" if active else "#6E6E78"
    glow="text-shadow: 0 0 12px rgba(255,85,0,0.7); " if active else ""
    bar='<span style="position: absolute; top: 0; left: 50%; width: 26px; height: 3px; margin-left: -13px; border-radius: 0 0 3px 3px; background: #FF5500; box-shadow: 0 0 12px #FF5500"></span>' if active else ""
    oc=f' onClick="{onclick}"' if onclick else ""
    cur=' aria-current="page"' if active else ""
    return f'<button type="button"{oc}{cur} style="position: relative; flex: 1; height: 72px; border: 0; background: transparent; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px; color: {col}; padding: 0">{bar}<svg width="25" height="25" viewBox="0 0 24 24" aria-hidden="true" style="{"filter: drop-shadow(0 0 6px rgba(255,85,0,0.6))" if active else ""}">{ICON[key]}</svg><span style="{F}; font-size: 11px; font-weight: 700; letter-spacing: 1px; {glow}">{label}</span></button>'
def nav(extra_style="", tab_click="", play_click=""):
    play_oc=f' onClick="{play_click}"' if play_click else ""
    return f'''<nav aria-label="Главное меню" style="position: absolute; left: 0; right: 0; bottom: 0; height: 84px; padding-bottom: 6px; box-sizing: border-box; background: linear-gradient(180deg, rgba(11,11,12,0.70), #0B0B0C 45%); border-top: 1px solid rgba(255,255,255,0.07); display: flex; align-items: flex-end; z-index: 60; {extra_style}">
{tab("user","ПРОФИЛЬ",True,"")}
{tab("trophy","РЕЙТИНГ",False,tab_click)}
<div style="flex: 1; height: 78px; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 5px; position: relative">
<button type="button"{play_oc} aria-label="Играть" style="position: absolute; top: -34px; width: 70px; height: 70px; box-sizing: border-box; border-radius: 50%; border: 6px solid #0B0B0C; background: radial-gradient(circle at 35% 30%, #FF9A5C, #FF5500 55%, #B83600); box-shadow: 0 0 26px rgba(255,85,0,0.55); display: flex; align-items: center; justify-content: center; padding: 0"><svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true" style="margin-left: 3px"><path d="M7 4.5v15l12.5-7.5z" fill="#FFFFFF"></path></svg></button>
<span style="{F}; font-size: 11px; font-weight: 700; letter-spacing: 1px; color: #A8A8AE; margin-bottom: 9px">ИГРАТЬ</span>
</div>
{tab("shop","МАГАЗИН",False,tab_click)}
{tab("more","ЕЩЁ",False,tab_click)}
</nav>'''
BELL='<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 10a6 6 0 0 1 12 0v4l2 3H4l2-3z" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"></path><path d="M10 20a2 2 0 0 0 4 0" fill="none" stroke="#FFFFFF" stroke-width="2"></path></svg>'
GEAR='<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.2" fill="none" stroke="#FFFFFF" stroke-width="2"></circle><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"></path></svg>'
def iconbtn(svg,label,onclick="",dot=False):
    oc=f' onClick="{onclick}"' if onclick else ""
    d='<span style="position: absolute; right: 9px; top: 9px; width: 8px; height: 8px; border-radius: 50%; background: #FF5500; box-shadow: 0 0 8px #FF5500"></span>' if dot else ""
    return f'<button type="button"{oc} aria-label="{label}" style="position: relative; width: 44px; height: 44px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.10); background: rgba(20,20,22,0.8); display: flex; align-items: center; justify-content: center; padding: 0">{svg}{d}</button>'
BOX="background: #141416; border: 1px solid rgba(255,255,255,0.08); border-radius: 18px; box-sizing: border-box"
def calib_block(played):
    segs="".join(f'<span style="flex: 1; height: 6px; border-radius: 3px; background: {"#FF5500" if i<played else "rgba(255,255,255,0.10)"}"></span>' for i in range(10))
    return f'''<div style="{BOX}; padding: 14px 16px; display: flex; flex-direction: column; gap: 10px">
<div style="display: flex; align-items: center; justify-content: space-between"><span style="{F}; font-size: 15px; font-weight: 700; letter-spacing: 1px; color: #FFFFFF">КАЛИБРОВКА</span><span style="{F}; font-size: 15px; font-weight: 700; color: #FF7A33">{played} / 10</span></div>
<div style="display: flex; gap: 4px">{segs}</div>
<div style="font-size: 13px; line-height: 1.4; color: #A8A8AE">Сыграй 10 матчей — и получишь свой уровень и ELO</div>
</div>'''
def stat(v,l,c="#FFFFFF"):
    return f'<div style="{BOX}; padding: 12px 6px; display: flex; flex-direction: column; align-items: center; gap: 3px"><span style="{F}; font-size: 20px; font-weight: 700; color: {c}">{v}</span><span style="font-size: 11px; color: #8E8E95; letter-spacing: 0.5px">{l}</span></div>'
def stats(items,cols=4):
    return f'<div style="display: grid; grid-template-columns: repeat({cols}, minmax(0, 1fr)); gap: 8px">{"".join(stat(*i) for i in items)}</div>'
def section_title(t,right=""):
    return f'<div style="display: flex; align-items: center; justify-content: space-between"><span style="{F}; font-size: 16px; font-weight: 700; color: #FFFFFF">{t}</span>{right}</div>'
EMPTY=f'''<div style="{BOX}; padding: 18px 16px; display: flex; align-items: center; gap: 14px">
<div style="width: 44px; height: 44px; border-radius: 12px; background: rgba(255,85,0,0.12); display: flex; align-items: center; justify-content: center; flex-shrink: 0"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="#FF7A33" stroke-width="2"></circle><circle cx="12" cy="12" r="3" fill="none" stroke="#FF7A33" stroke-width="2"></circle><path d="M12 1.5v4M12 18.5v4M1.5 12h4M18.5 12h4" stroke="#FF7A33" stroke-width="2" stroke-linecap="round"></path></svg></div>
<div style="font-size: 13px; line-height: 1.45; color: #A8A8AE">Матчей пока нет. Жми <span style="color: #FF7A33; font-weight: 700">ИГРАТЬ</span> внизу, чтобы найти первую игру</div>
</div>'''
def match_row(mp,score,win,kda,elo,ago):
    c="#2BD46A" if win else "#FF3B30"; res="WIN" if win else "LOSS"
    return f'''<div style="{BOX}; padding: 12px 14px; display: flex; align-items: center; gap: 12px; border-left: 3px solid {c}">
<div style="display: flex; flex-direction: column; gap: 2px; min-width: 0; flex-grow: 1"><span style="{F}; font-size: 15px; font-weight: 700; color: #FFFFFF">{mp}</span><span style="font-size: 12px; color: #8E8E95">K/D/A {kda} · {ago}</span></div>
<div style="display: flex; flex-direction: column; align-items: flex-end; gap: 2px"><span style="{F}; font-size: 16px; font-weight: 700; color: {c}">{score}</span><span style="font-size: 11px; font-weight: 700; letter-spacing: 1px; color: {c}">{res} · {elo}</span></div>
</div>'''
