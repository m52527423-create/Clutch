LOGO="/_blob/dadc7e09f421ca78c354b6ee3d7a2775"
F="font-family: 'Chakra Petch', sans-serif"
BANNER_BG="background: radial-gradient(circle at 85% 15%, rgba(255,85,0,0.55), rgba(255,85,0,0) 55%), linear-gradient(135deg, #2A1206, #0F0F11 70%)"
DEFAULT_AVA=f'''<div style="width: 100%; height: 100%; background: #0B0B0C; position: relative; display: flex; align-items: center; justify-content: center"><img src="{LOGO}" alt="" style="position: absolute; width: 74px; height: 74px; mix-blend-mode: screen; opacity: 0.45"><span style="position: relative; {F}; font-size: 50px; font-weight: 700; line-height: 1; color: #8E8E95; text-shadow: 0 2px 10px #0B0B0C">?</span></div>'''
CALIB=f'''<div style="display: flex; flex-direction: column; align-items: center; gap: 4px; flex-shrink: 0; width: 84px"><div style="width: 46px; height: 46px; box-sizing: border-box; border-radius: 50%; border: 3px dashed rgba(255,255,255,0.28); display: flex; align-items: center; justify-content: center"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6" fill="none" stroke="#FF7A33" stroke-width="2"></circle><path d="M12 2v5M12 17v5M2 12h5M17 12h5" stroke="#FF7A33" stroke-width="2" stroke-linecap="round"></path></svg></div><span style="font-size: 10px; font-weight: 800; letter-spacing: 1px; color: #A8A8AE">КАЛИБРОВКА</span></div>'''
def level(n,color):
    return f'''<div style="display: flex; flex-direction: column; align-items: center; gap: 4px; flex-shrink: 0; width: 84px"><div role="img" aria-label="Уровень {n}" style="width: 46px; height: 46px; border-radius: 50%; background: conic-gradient({color} {n*36}deg, rgba(255,255,255,0.10) 0); display: flex; align-items: center; justify-content: center"><div style="width: 38px; height: 38px; border-radius: 50%; background: #141416; display: flex; align-items: center; justify-content: center; {F}; font-size: 19px; font-weight: 700; color: {color}">{n}</div></div><span style="font-size: 10px; font-weight: 800; letter-spacing: 1px; color: #A8A8AE">LVL</span></div>'''
def card(nick, gid, ava, badge, extra_style="", edit_btn="", copy_btn="", copied=""):
    return f'''<div style="border-radius: 24px; overflow: hidden; background: #141416; border: 1px solid rgba(255,255,255,0.10); box-shadow: 0 10px 40px rgba(0,0,0,0.45){extra_style}">
<div style="height: 110px; position: relative; overflow: hidden; {BANNER_BG}">
<img src="{LOGO}" alt="" style="position: absolute; right: -24px; top: -30px; width: 170px; height: 170px; mix-blend-mode: screen; opacity: 0.13">
<div style="position: absolute; left: 0; right: 0; bottom: 0; height: 44px; background: linear-gradient(180deg, rgba(20,20,22,0), #141416)"></div>
{edit_btn}
</div>
<div style="position: relative; display: flex; align-items: flex-end; gap: 14px; padding: 0 16px 16px; margin-top: -48px">
<div style="position: relative; width: 88px; height: 88px; flex-shrink: 0">
<div style="width: 88px; height: 88px; box-sizing: border-box; border-radius: 20px; border: 3px solid #FF5500; overflow: hidden; box-shadow: 0 0 0 4px #141416">{ava}</div>
<div style="position: absolute; right: -5px; bottom: -5px; width: 18px; height: 18px; border-radius: 50%; background: #2BD46A; border: 3px solid #141416"></div>
</div>
<div style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; padding-bottom: 2px">
<div style="{F}; font-size: 22px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{nick}</div>
<div style="display: flex; align-items: center; gap: 2px; font-size: 13px; color: #8E8E95; white-space: nowrap">ID {gid}{copy_btn}</div>
{copied}
</div>
{badge}
</div>
</div>'''
