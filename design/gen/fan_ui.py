# The menu is a fan (30.12, the owner's pick of ten, «9 · Веер»): one round button with our logo at the bottom, a tap opens the five sections in an arc. FAN_PATCH runs before BG_PATCH.
# One movement is enough too: press the logo, slide the finger to a section, let go. Sections go through goT0 / goT1 / plOpen / goT2 / moreOpen, as the old bar did; swipes between the screens stay.
# The <nav> covers the whole screen but lets every touch through; only the shade, the sections (while open) and the logo take touches. «Назад» closes the fan (topX_).
import json as _fj, math as _fm
_FN = ['Профиль', 'Рейтинг', 'Играть', 'Магазин', 'Ещё']
_FI = ['<circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="2"></circle><path d="M4 21a8 8 0 0 1 16 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path>',
    '<path d="M7 4h10v5a5 5 0 0 1-10 0z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"></path><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 20h8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path>',
    '<path d="M7 4.5v15l12.5-7.5z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"></path>',
    '<path d="M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"></path><path d="M9 8V7a3 3 0 0 1 6 0v1" fill="none" stroke="currentColor" stroke-width="2"></path>',
    '<path d="M4 7h16M4 12h16M4 17h10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path>']
FAN_R, FAN_Y = 138, 60   # the arc's radius; the logo's centre above the lower edge
_FXY = [(round(FAN_R * _fm.cos(_fm.radians(a))), round(-FAN_R * _fm.sin(_fm.radians(a)))) for a in (168, 129, 90, 51, 12)]
def _mark():
    p = ''
    for c in _fj.load(open('/home/claude/clutch/design/emoji/mark.json')):
        V, I, O = c['v'], c['i'], c['o']; p += f'M{V[0][0]} {V[0][1]}'
        for k in range(len(V)): b, i = V[(k + 1) % len(V)], I[(k + 1) % len(V)]; p += f'C{V[k][0] + O[k][0]} {V[k][1] + O[k][1]} {b[0] + i[0]} {b[1] + i[1]} {b[0]} {b[1]}'
        p += 'Z'
    return p
_FT = "font-family: 'Exo 2', sans-serif; font-weight: 600"
def _fitem(i):
    r = 38 if i == 2 else 32
    return (f'<button type="button" data-fan="{i}" onClick="{{{{fan{i}}}}}" aria-label="{_FN[i]}" aria-current="{{{{fanA{i}}}}}" tabindex="{{{{fanTi}}}}" style="position: absolute; left: 50%; bottom: {FAN_Y - r}px; width: {2 * r}px; height: {2 * r}px; margin-left: {-r}px; box-sizing: border-box; border: {{{{fanBd{i}}}}}; padding: 0; border-radius: 50%; '
        f'background: {{{{fanBg{i}}}}}; color: {{{{fanC{i}}}}}; display: flex; align-items: center; justify-content: center; transform: {{{{fanP{i}}}}}; opacity: {{{{fanOp}}}}; transition: {{{{fanT{i}}}}}; pointer-events: {{{{fanPe}}}}"><svg width="{32 if i == 2 else 26}" height="{32 if i == 2 else 26}" viewBox="0 0 24 24" aria-hidden="true" style="flex: none; pointer-events: none">{_FI[i]}</svg>'
        f'<span aria-hidden="true" style="position: absolute; left: 50%; top: 100%; width: 90px; margin: 6px 0 0 -45px; text-align: center; color: #FFFFFF; {_FT}; font-size: 13px; line-height: 16px; pointer-events: none">{_FN[i]}</span></button>')
FAN_NAV = f'''<nav aria-label="Главное меню" style="position: absolute; left: 0; right: 0; top: 0; bottom: 0; z-index: 60; pointer-events: none; transform: {{{{navTf}}}}; transition: transform 0.6s cubic-bezier(.2,1.1,.3,1)">
<div aria-hidden="true" onClick="{{{{fanX}}}}" style="position: absolute; left: 0; right: 0; top: 0; bottom: 0; background: linear-gradient(180deg, rgba(5,5,6,0.35), rgba(5,5,6,0.96) 78%); opacity: {{{{fanOp}}}}; pointer-events: {{{{fanPe}}}}; transition: opacity 0.28s ease"></div>
<div aria-hidden="true" style="position: absolute; left: 50%; bottom: 0; width: 260px; height: 130px; margin-left: -130px; background: radial-gradient(50% 100% at 50% 100%, rgba(11,11,12,0.92), rgba(11,11,12,0))"></div>
<svg width="280" height="{FAN_R + 2 + FAN_Y}" viewBox="0 0 280 {FAN_R + 2 + FAN_Y}" aria-hidden="true" style="position: absolute; left: 50%; bottom: 0; margin-left: -140px; transform-origin: 140px {FAN_R + 2}px; transform: {{{{fanArc}}}}; opacity: {{{{fanOp}}}}; transition: transform 0.4s cubic-bezier(.3,1.2,.4,1), opacity 0.25s ease"><circle cx="140" cy="{FAN_R + 2}" r="{FAN_R}" fill="none" stroke="#4A4A52" stroke-width="1.5"></circle></svg>
{chr(10).join(_fitem(i) for i in range(5))}
<div aria-hidden="true" style="position: absolute; left: 0; right: 0; bottom: 112px; display: flex; justify-content: center; opacity: {{{{fanTip}}}}; transform: {{{{fanTipY}}}}; transition: opacity 0.35s ease, transform 0.5s cubic-bezier(.3,1.4,.4,1)"><span style="position: relative; padding: 10px 16px; border-radius: 12px; background: #F2F2F5; color: #0B0B0C; {_FT}; font-size: 14px; line-height: 18px">Все разделы здесь<span style="position: absolute; left: 50%; bottom: -5px; width: 12px; height: 12px; margin-left: -6px; background: #F2F2F5; transform: rotate(45deg)"></span></span></div>
<button type="button" id="fanhub" onClick="{{{{fanTap}}}}" onTouchStart="{{{{fanTs}}}}" onTouchMove="{{{{fanTm}}}}" onTouchEnd="{{{{fanTe}}}}" onTouchCancel="{{{{fanTe}}}}" aria-label="Меню" aria-expanded="{{{{fanEx}}}}" style="position: absolute; left: 50%; bottom: {FAN_Y - 36}px; width: 72px; height: 72px; margin-left: -36px; box-sizing: border-box; border: 5px solid #0B0B0C; padding: 0; border-radius: 50%; background: {{{{fanHub}}}}; color: #FFFFFF; display: flex; align-items: center; justify-content: center; box-shadow: 0 8px 26px rgba(0,0,0,0.7); transition: background-color 0.3s ease; pointer-events: auto; touch-action: none"><svg width="54" height="44" viewBox="-206 -166 412 332" aria-hidden="true" style="flex: none; pointer-events: none; transform: {{{{fanSpin}}}}; transition: transform 0.45s cubic-bezier(.3,1.4,.4,1)"><path d="{_mark()}" fill="{{{{fanInk}}}}"></path></svg></button>
</nav>'''
FAN_JS = r"""
/* ---------- the menu: a fan round the logo ---------- */
fanOpen_() { const s = this.state; if (s.phase !== 5 || s.hstep < 5 || s.fan) return; this.click(); this.setState({ fan: true, fanH: -1, fanNew: false }); try { localStorage.setItem('clutch_fan', '1'); } catch (e) {} }
fanX = () => { if (!this.state.fan) return; this.click(); this.setState({ fan: false, fanH: -1 }); };
fanGo_(i) { this.click(); this.setState({ fan: false, fanH: -1 }); [this.goT0, this.goT1, () => this.plOpen(), this.goT2, this.moreOpen][i](); }
fan0 = () => this.fanGo_(0);
fan1 = () => this.fanGo_(1);
fan2 = () => this.fanGo_(2);
fan3 = () => this.fanGo_(3);
fan4 = () => this.fanGo_(4);
/* a finger: the press opens, letting go over a section chooses it; a plain tap leaves the fan open */
fanAt_(e) { const t = e.touches && e.touches[0] || e.changedTouches && e.changedTouches[0]; if (!t || typeof document === 'undefined') return -1; const n = document.elementFromPoint(t.clientX, t.clientY), b = n && n.closest && n.closest('[data-fan]'); return b ? Number(b.getAttribute('data-fan')) : -1; }
fanTs = (e) => { this.fanT_ = Date.now(); this.fanWas_ = this.state.fan; this.fanMv_ = false; const t = e.touches[0]; this.fanXY_ = [t.clientX, t.clientY]; if (!this.state.fan) this.fanOpen_(); };
fanTm = (e) => { const t = e.touches[0]; if (!this.fanXY_ || !t) return; if (Math.hypot(t.clientX - this.fanXY_[0], t.clientY - this.fanXY_[1]) > 18) this.fanMv_ = true; if (!this.fanMv_ || !this.state.fan) return; const h = this.fanAt_(e); if (h !== this.state.fanH) { this.setState({ fanH: h }); if (h >= 0) this.click(); } };
fanTe = (e) => { this.fanT_ = Date.now(); this.fanXY_ = null; this.sx = null; /* not a swipe between the screens */ if (!this.state.fan) return; const h = this.fanMv_ && e.type !== 'touchcancel' ? this.fanAt_(e) : -1; if (h >= 0) this.fanGo_(h); else if (this.fanWas_ && !this.fanMv_) this.fanX(); else if (this.state.fanH >= 0) this.setState({ fanH: -1 }); };
fanTap = () => { if (Date.now() - (this.fanT_ || 0) < 900) return; this.state.fan ? this.fanX() : this.fanOpen_(); };
fanVals_(v, s, live) {
  const o = !!s.fan && live, cur = this.pos_(), ink = [4, 8, 9].includes(s.thmPrev >= 0 ? s.thmPrev : s.tEq) ? '#0B0B0C' : '#FFFFFF', /* yellow, lime and white: a dark sign */ XY = /*XY*/;
  v.fanOp = o ? 1 : 0; v.fanPe = o ? 'auto' : 'none'; v.fanTi = o ? 0 : -1; v.fanEx = o ? 'true' : 'false'; v.fanX = this.fanX; v.fanTap = this.fanTap; v.fanTs = this.fanTs; v.fanTm = this.fanTm; v.fanTe = this.fanTe;
  v.fanInk = o ? '#FFFFFF' : ink; v.fanHub = o ? '#26262B' : '#FF5500'; v.fanSpin = o ? 'rotate(-90deg) scale(0.86)' : 'rotate(0deg) scale(1)'; v.fanArc = o ? 'scale(1)' : 'scale(0.3)';
  const tip = live && s.fanNew && !s.fan && s.hstep >= 5; v.fanTip = tip ? 1 : 0; v.fanTipY = tip ? 'translateY(0px)' : 'translateY(14px)';
  for (let i = 0; i < 5; i++) {
    const on = i === cur, h = s.fanH === i, pl = i === 2;
    v['fan' + i] = this['fan' + i]; v['fanA' + i] = on ? 'page' : 'false'; v['fanP' + i] = o ? `translate(${XY[i][0]}px, ${XY[i][1]}px) scale(${h ? 1.16 : 1})` : 'translate(0px, 0px) scale(0.3)';
    v['fanT' + i] = o ? (s.fanH >= 0 || h ? 'transform 0.16s ease-out, opacity 0.2s ease' : `transform 0.4s cubic-bezier(.3,1.45,.45,1) ${i * 0.035}s, opacity 0.2s ease ${i * 0.035}s`) : 'transform 0.24s cubic-bezier(.5,0,.8,.4), opacity 0.2s ease 0.03s';
    v['fanBg' + i] = pl ? '#FF5500' : on ? '#F2F2F5' : '#26262B'; v['fanC' + i] = pl ? ink : on ? '#0B0B0C' : '#FFFFFF'; v['fanBd' + i] = pl ? (on ? '3px solid #FFFFFF' : '0px solid #FFFFFF') : h ? '2px solid #FFFFFF' : '1.5px solid #4A4A52';
  }
}
""".replace('/*XY*/', _fj.dumps(_FXY))
def FAN_PATCH(s):
    def one(a, b):
        nonlocal s
        assert s.count(a) == 1, (a[:90], s.count(a)); s = s.replace(a, b, 1)
    i = s.index('<nav aria-label="Главное меню"'); j = s.index('</nav>', i) + 6; s = s[:i] + FAN_NAV + s[j:]
    one('state = { tab: 0,', "state = { fan: false, fanH: -1, fanNew: (() => { try { return !localStorage.getItem('clutch_fan'); } catch (e) { return false; } })(), tab: 0,")
    one('navFix_(v, s, live) {', FAN_JS.strip() + '\nnavFix_(v, s, live) {\n  this.fanVals_(v, s, live);')
    one('topX_() { const s = this.state,', 'topX_() { if (this.state.fan) return this.fanX; const s = this.state,')
    one('&family=Russo+One&display=swap', '&family=Russo+One&family=Exo+2:wght@600&display=swap')
    k = 'Матчей пока нет. Жми <span style="color: #FF7A33; font-weight: 700">ИГРАТЬ</span> внизу, чтобы найти первую игру'
    assert s.count(k) >= 1, s.count(k); s = s.replace(k, 'Матчей пока нет. Нажми на логотип внизу и выбери <span style="color: #FF7A33; font-weight: 700">Играть</span>')
    return s
