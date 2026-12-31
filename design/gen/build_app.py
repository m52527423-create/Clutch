import json
import re
exec(open('/home/claude/gen/card.py').read()); exec(open('/home/claude/gen/home.py').read())
P="/home/claude/clutch-bg/project"
exec(open('/home/claude/gen/shop.py').read().split('H=1200')[0].split('def free_banner')[0].split('FLOATCSS=')[1].join(['FLOATCSS=',''])) if False else None
FLOATCSS=open('/home/claude/gen/shop.py').read().split('FLOATCSS="')[1].split('"\n')[0]
s=open('/home/claude/gen/Welcome.before-tabs.html').read()
# 1 helmet
s=s.replace('<link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;700&display=swap" rel="stylesheet">',
 '<link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=JetBrains+Mono:wght@500;700&family=Saira+Condensed:wght@600;700;800&family=Russo+One&display=swap" rel="stylesheet">',1)
FXCSS=open('/home/claude/gen/fx.py').read().split('FXCSS="')[1].split('"\n')[0]
PODCSS=open('/home/claude/gen/rating2.py').read().split('PODCSS="')[1].split('"\n')[0]
s=s.replace('.deck{scrollbar-width:thin;','.scr{scrollbar-width:none}.scr::-webkit-scrollbar{display:none}\n'+FLOATCSS+'\n'+PODCSS+'\n'+FXCSS+'\nbutton,label{-webkit-tap-highlight-color:transparent;touch-action:manipulation}button:not(:disabled):active,label:active{scale:0.95;filter:brightness(0.72)}@media (prefers-reduced-motion: reduce){button:not(:disabled):active,label:active{scale:1}}\n@keyframes pcFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}@media (prefers-reduced-motion: reduce){[style*="pcFloat"]{animation:none !important}}\n.deck{scrollbar-width:thin;',1)
if 'img[src*="dadc7e09f421"]' not in s:
    s=s.replace('<style>','<style>\nimg[src*="dadc7e09f421"]{filter: grayscale(1) brightness(2.6) contrast(1.35) !important}',1)
# 2 layers
def layer(fname,left,k):
    t=open(f"{P}/{fname}").read()
    a=t.index('<div style="width: 390px; height: ')
    b=t.index('<nav aria-label="Главное меню"')
    inner=t[a:b]+'</div>'
    inner=re.sub(r'(id="|url\(#)(hb)', lambda m: m.group(1)+k+'hb', inner)
    assert '{{' not in inner
    inner=inner.replace('data-open="frames"','onClick="{{openFrames}}"').replace('data-open="banners"','onClick="{{openBanners}}"').replace('data-open="cases"','onClick="{{openCases}}"')
    for _i in range(4): inner=inner.replace(f'data-pack="{_i}"','onClick="{{buyPack'+str(_i)+'}}"')
    inner=inner.replace('5 853','{{balS}}').replace('<button type="button" aria-label="Бесплатные призы, 2 доступно"','<button type="button" onClick="{{openFree}}" aria-label="Бесплатные призы, 2 доступно"')
    return f'<div class="scr" style="position: absolute; top: 0; left: {left}px; width: 390px; height: 844px; overflow-y: auto; overflow-x: hidden; background: #070708; opacity: {{{{{k}Op}}}}; transform: scale({{{{{k}Sc}}}}); transform-origin: 50% 40%; transition: opacity 0.5s ease, transform 0.6s cubic-bezier(.77,0,.18,1); pointer-events: {{{{{k}Pe}}}}">{inner}</div>'
PZ={}; exec(open('/home/claude/gen/prizes_ui2.py').read(), PZ)
RATE=layer("RatingFinal.dc.html",390,"r"); SHOP=PZ["SHOP_PATCH"](layer("ShopMain.dc.html",780,"m"))
s=s.replace(".deck{scrollbar-width:thin;", PZ["NCCSS"]+"\n.deck{scrollbar-width:thin;",1)
canv='<canvas ref="{{setCv}}" aria-hidden="true" style="position: absolute; inset: 0; width: 390px; height: 844px"></canvas>'
s=s.replace(canv, canv+'\n<div style="position: absolute; inset: 0; transform: translateX({{stripX}}); transition: transform 0.6s cubic-bezier(.77,0,.18,1)" onTouchStart="{{sts}}" onTouchEnd="{{ste}}">',1)
# 3 nav
na=s.index('<nav aria-label="Главное меню"'); nb=s.index('</nav>',na)+6
def tb(i,key,label):
    return f'''<button type="button" onClick="{{{{goT{i}}}}}" aria-current="{{{{ac{i}}}}}" style="position: relative; flex: 1; height: 72px; border: 0; background: transparent; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px; color: {{{{tc{i}}}}}; padding: 0; transition: color 0.35s ease"><svg width="25" height="25" viewBox="0 0 24 24" aria-hidden="true" style="transform: translateY({{{{ty{i}}}}}) scale({{{{tsc{i}}}}}); filter: {{{{tf{i}}}}}; transition: transform 0.45s cubic-bezier(.2,1.6,.4,1), filter 0.35s ease">{ICON[key]}</svg><span style="font-family: 'Chakra Petch', sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 1px; text-shadow: {{{{tsh{i}}}}}; transition: text-shadow 0.35s ease">{label}</span></button>'''
NAV=f'''<nav aria-label="Главное меню" style="position: absolute; left: 0; right: 0; bottom: 0; height: 84px; padding-bottom: 6px; box-sizing: border-box; background: linear-gradient(180deg, rgba(11,11,12,0.70), #0B0B0C 45%); border-top: 1px solid rgba(255,255,255,0.07); display: flex; align-items: flex-end; z-index: 60; transform: {{{{navTf}}}}; transition: transform 0.6s cubic-bezier(.2,1.1,.3,1)">
<span aria-hidden="true" style="position: absolute; top: 0; left: {{{{indL}}}}; width: 26px; height: 3px; border-radius: 0 0 3px 3px; background: #FF5500; box-shadow: 0 0 12px #FF5500; opacity: {{{{indOp}}}}; transition: left 0.55s cubic-bezier(.77,0,.18,1), opacity 0.3s ease"></span>
{tb(0,"user","ПРОФИЛЬ")}
{tb(1,"trophy","РЕЙТИНГ")}
<div style="flex: 1; height: 78px; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 5px; position: relative">
<button type="button" onClick="{{{{playClick}}}}" aria-label="Играть" style="position: absolute; top: -34px; width: 70px; height: 70px; box-sizing: border-box; border-radius: 50%; border: 6px solid #0B0B0C; background: radial-gradient(circle at 35% 30%, #FF9A5C, #FF5500 55%, #B83600); box-shadow: {{{{plBs}}}}; transform: scale({{{{plBsc}}}}); transition: box-shadow 0.35s ease, transform 0.35s cubic-bezier(.2,1.4,.4,1); display: flex; align-items: center; justify-content: center; padding: 0"><svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true" style="margin-left: 3px"><path d="M7 4.5v15l12.5-7.5z" fill="#FFFFFF"></path></svg></button>
<span style="font-family: 'Chakra Petch', sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 1px; color: {{{{plLc}}}}; text-shadow: {{{{plLsh}}}}; margin-bottom: 9px; transition: color 0.35s ease">ИГРАТЬ</span></div>
{tb(2,"shop","МАГАЗИН")}
<button type="button" onClick="{{{{tabClick}}}}" style="position: relative; flex: 1; height: 72px; border: 0; background: transparent; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px; color: #6E6E78; padding: 0"><svg width="25" height="25" viewBox="0 0 24 24" aria-hidden="true">{ICON["more"]}</svg><span style="font-family: 'Chakra Petch', sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 1px">ЕЩЁ</span></button>
</nav>'''
s=s[:na]+RATE+'\n'+SHOP+'\n</div>\n'+PZ['OVERLAYS']+'\n'+NAV+'\n'+PZ['TOPLAYER']+s[nb:]
s=PZ['ME_PATCH'](s)
s=PZ['RATE_PATCH'](s)
s=PZ['MORE_PATCH'](s)
# profile banner & frame
_logo_img='<img src="/_blob/dadc7e09f421ca78c354b6ee3d7a2775" alt="" style="position: absolute; right: -24px; top: -30px; width: 170px; height: 170px; mix-blend-mode: screen; opacity: 0.13">'
assert _logo_img in s
s=s.replace(_logo_img,_logo_img+'<img src="{{banUrl}}" alt="" style="position: absolute; left: 0; top: 0; width: 100%; height: 132px; object-fit: cover; object-position: {{banPos}} center; transform: scale(1.04); transform-origin: {{banPos}} center; -webkit-mask-image: linear-gradient(180deg, #000 55%, transparent); mask-image: linear-gradient(180deg, #000 55%, transparent); opacity: {{banOp}}; transition: opacity 0.4s ease">',1)
_avb='border-radius: 20px; border: 3px solid #FF5500; overflow: hidden; box-shadow: 0 0 0 4px #141416'
assert _avb in s
s=s.replace(_avb,'border-radius: 20px; border: 3px solid {{avBd}}; overflow: hidden; box-shadow: 0 0 0 4px #141416',1)
_dot='<div style="position: absolute; right: -5px; bottom: -5px; width: 18px; height: 18px; border-radius: 50%; background: #2BD46A; border: 3px solid #141416"></div>'
assert _dot in s
s=s.replace(_dot,'<img src="{{frUrl}}" alt="" style="position: absolute; left: {{frL}}; top: {{frT}}; width: {{frW}}; height: {{frW}}; pointer-events: none; opacity: {{frOp}}; transition: opacity 0.4s ease; z-index: 2">'+_dot.replace('border: 3px solid #141416"','border: 3px solid #141416; z-index: 3"'),1)
_row='<div style="position: relative; display: flex; align-items: flex-end; gap: 12px; padding: 0 12px 16px 16px; margin-top: -48px">'
assert _row in s
s=s.replace(_row,'<div style="position: relative; display: flex; align-items: flex-end; gap: {{avGap}}; padding: 0 12px 16px {{avPL}}; margin-top: -48px; transition: padding 0.3s ease, gap 0.3s ease">',1)
# sounds: crisper tap for buttons
_c="click() { this.beep(1500, 600, 0.06, 0.09, 'triangle'); this.beep(190, 80, 0.09, 0.14, 'sine'); }"
assert _c in s
s=s.replace(_c,"click() { this.beep(2400, 1800, 0.018, 0.05, 'square'); this.beep(320, 140, 0.05, 0.12, 'sine'); }",1)
# 4 deal blocks
for k in ("hIc","h1","h2","h3"):
    s=s.replace(f'opacity: {{{{{k}Op}}}}; transform: {{{{{k}Tf}}}}; transition: opacity 0.45s ease, transform 0.6s cubic-bezier(.77,0,.18,1)',
                f'opacity: {{{{{k}Op}}}}; transform: {{{{{k}Tf}}}}; transition: opacity 0.35s ease, transform 0.85s cubic-bezier(.2,1.15,.3,1)')
# 5 JS
s=s.replace("state = { phase: 0,","state = { tab: 0, "+PZ["STATE_ADD"]+"phase: 0,",1)
old_later=s[s.index("later = () =>"):s.index("\n",s.index("later = () =>"))]
new_later="""later = () => { this.click(); this.whoosh(); this.setState({ phase: 5, hstep: 0, tab: 0 }); [[1, 380], [2, 820], [3, 1220], [4, 1620], [5, 2100]].forEach(([k, ms]) => this.later_(() => { this.whoosh(); if (k > 1) this.tick(); this.setState({ hstep: Math.max(this.state.hstep, k) }); }, ms)); };
setTab = (i) => { if (this.state.phase !== 5 || this.state.hstep < 5) return; const ov = this.state.free || this.state.fs || this.state.bs || this.state.cs || this.state.co || this.state.pl; if (i === this.state.tab && !ov) return; this.swipe(); this.setState(Object.assign(this.closeAll(), { tab: i, bump: i })); this.later_(() => this.setState({ bump: -1 }), 320); };
"""+PZ["JS_ADD"]+PZ["RENDER_FN"]+"""
goT0 = () => this.setTab(0);
goT1 = () => this.setTab(1);
goT2 = () => this.setTab(2);
sts = (e) => { const t = e.touches && e.touches[0]; if (!t) return; this.sx = t.clientX; this.sy = t.clientY; };
ste = (e) => { const t = e.changedTouches && e.changedTouches[0]; if (!t || this.sx == null || this.state.phase !== 5) return; const dx = t.clientX - this.sx, dy = t.clientY - this.sy; this.sx = null; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) this.setTab(Math.max(0, Math.min(2, this.state.tab + (dx < 0 ? 1 : -1)))); };"""
s=s.replace(old_later,new_later,1)
s=s.replace("tabClick = () => { this.click(); this.showToast('Этот раздел скоро будет'); };","tabClick = () => { this.click(); this.showToast('Раздел «Ещё» скоро будет'); };",1)
s=s.replace("  const hShow = (n) => phase === 5 && s.hstep >= n;",
"""  const hShow = (n) => phase === 5 && s.hstep >= n;
  const ROT = [-14, 11, -9, 13];
  const deal = (show, k) => show ? 'translateY(0px) rotate(0deg) scale(1)' : `translateY(${420 + k * 50}px) rotate(${ROT[k]}deg) scale(0.84)`;
  const T = s.tab, live = phase === 5;
  const COL = [0, 1, 3];
  const navv = {};
  const plOn = !!s.pl; navv.indOp = plOn || s.more ? 0 : 1; navv.plLc = plOn ? '#FF5500' : '#A8A8AE'; navv.plLsh = plOn ? '0 0 12px rgba(255,85,0,0.7)' : 'none'; navv.plBs = plOn ? '0 0 0 2px rgba(255,122,51,0.9), 0 0 34px rgba(255,85,0,0.85)' : '0 0 26px rgba(255,85,0,0.55)'; navv.plBsc = plOn ? 1.06 : 1;
  [0, 1, 2].forEach(i => { const a = T === i && !plOn && !s.more; navv['goT' + i] = this['goT' + i]; navv['ac' + i] = a ? 'page' : 'false'; navv['tc' + i] = a ? '#FF5500' : '#6E6E78'; navv['tsc' + i] = s.bump === i ? 1.28 : (a ? 1.08 : 1); navv['ty' + i] = s.bump === i ? '-5px' : '0px'; navv['tf' + i] = a ? 'drop-shadow(0 0 6px rgba(255,85,0,0.6))' : 'none'; navv['tsh' + i] = a ? '0 0 12px rgba(255,85,0,0.7)' : 'none'; });""",1)
s=s.replace("hIcOp: on(hShow(1)), hIcTf: slide(hShow(1), false), h1Op: on(hShow(2)), h1Tf: slide(hShow(2), false), h2Op: on(hShow(3)), h2Tf: slide(hShow(3), false), h3Op: on(hShow(4)), h3Tf: slide(hShow(4), false),",
"""hIcOp: on(hShow(1)), hIcTf: hShow(1) ? 'translateY(0px)' : 'translateY(-60px)', h1Op: on(hShow(2)), h1Tf: deal(hShow(2), 0), h2Op: on(hShow(3)), h2Tf: deal(hShow(3), 1), h3Op: on(hShow(4)), h3Tf: deal(hShow(4), 2),
    """+PZ["RENDER_ADD"]+"""
    ...navv, stripX: live ? (-T * 390) + 'px' : '0px', sts: this.sts, ste: this.ste,
    indL: (COL[live ? T : 0] * 78 + 26) + 'px',
    rOp: live && T === 1 ? 1 : 0.35, rSc: live && T === 1 ? 1 : 0.92, rPe: live && T === 1 ? 'auto' : 'none',
    mOp: live && T === 2 ? 1 : 0.35, mSc: live && T === 2 ? 1 : 0.92, mPe: live && T === 2 ? 'auto' : 'none',""",1)
assert "stripX" in s and "goT2 = () =>" in s and "...navv" in s
_pc="playClick = () => { this.click(); this.whoosh(); this.showToast('Дальше — поиск матча'); };"
assert _pc in s
s=s.replace(_pc,"playClick = () => this.plOpen();",1)
# ---- remember registration; profile assembles on every re-open ----
_lt="later = () => { this.click(); this.whoosh(); this.setState({ phase: 5, hstep: 0, tab: 0 }); [[1, 380], [2, 820], [3, 1220], [4, 1620], [5, 2100]].forEach(([k, ms]) => this.later_(() => { this.whoosh(); if (k > 1) this.tick(); this.setState({ hstep: Math.max(this.state.hstep, k) }); }, ms)); };"
assert _lt in s
s=s.replace(_lt,"""later = () => { this.click(); const s = this.state; this.saveReg_({ done: true, nick: s.nick, gid: s.gid, device: s.device }); this.dealIn(); };
dealIn() { this.whoosh(); this.setState({ phase: 5, hstep: 0, tab: 0 }); [[1, 380], [2, 820], [3, 1220], [4, 1620], [5, 2100]].forEach(([k, ms]) => this.later_(() => { this.whoosh(); if (k > 1) this.tick(); this.setState({ hstep: Math.max(this.state.hstep, k) }); }, ms)); }
saveReg_(o) { try { const cur = JSON.parse(localStorage.getItem('clutch_reg') || '{}'); localStorage.setItem('clutch_reg', JSON.stringify(Object.assign(cur, o))); } catch (e) {} }
loadReg_() { try { return JSON.parse(localStorage.getItem('clutch_reg') || 'null'); } catch (e) { return null; } }
saveAv_(url) { try { const im = new Image(); im.onload = () => { try { const c = document.createElement('canvas'); c.width = 256; c.height = 256; const k = Math.max(256 / im.width, 256 / im.height), w = im.width * k, h = im.height * k; c.getContext('2d').drawImage(im, (256 - w) / 2, (256 - h) / 2, w, h); this.saveReg_({ av: c.toDataURL('image/jpeg', 0.85) }); } catch (e) {} }; im.src = url; } catch (e) {} }""",1)
_of="this.setState({ avUrl: url, pop: true });"
assert s.count(_of)==1
s=s.replace(_of,"this.setState({ avUrl: url, pop: true }); this.saveAv_(url);",1)
_cdm="componentDidMount() { this.startEmbers(); }"
assert _cdm in s
# --- perf: cheaper embers, pause heavy effects while the case reel spins ---
_old_draw = s[s.index("  const draw = (t) => {\n    ctx.clearRect(0, 0, W, H);"):s.index("    draw(t); this.raf = requestAnimationFrame(step);\n  };")+len("    draw(t); this.raf = requestAnimationFrame(step);\n  };")]
_new_draw = """  const spr = document.createElement('canvas'); spr.width = spr.height = 32;
  { const g = spr.getContext('2d'), gr = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    gr.addColorStop(0, 'rgba(255,190,120,1)'); gr.addColorStop(0.18, 'rgba(255,120,30,0.95)'); gr.addColorStop(0.45, 'rgba(255,85,0,0.35)'); gr.addColorStop(1, 'rgba(255,85,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 32, 32); }
  const draw = (t) => {
    ctx.clearRect(0, 0, W, H);
    for (const p of this.ps) {
      ctx.globalAlpha = p.a * (0.7 + 0.3 * Math.sin(t / 300 + p.d));
      const z = p.r * 9; ctx.drawImage(spr, p.x - z / 2, p.y - z / 2, z, z);
    }
    ctx.globalAlpha = 1;
  };
  let last = 0;
  const step = (t) => {
    this.raf = requestAnimationFrame(step);
    if (this.state.opening || this.state.spinning || document.hidden) { last = t; return; }
    const dt = last ? Math.min(t - last, 100) : 16.7;
    if (dt < 32) return;
    last = t; const k = dt / 16.7;
    for (const p of this.ps) {
      p.y -= p.v * k; p.x += Math.sin(t / 1400 + p.d) * 0.25 * k;
      if (p.y < -10) Object.assign(p, mk(H + 10));
    }
    draw(t);
  };"""
assert s.count(_old_draw)==1
s=s.replace(_old_draw,_new_draw,1)
_dpr="dpr = window.devicePixelRatio || 1;"
assert s.count(_dpr)==1
s=s.replace(_dpr,"dpr = Math.min(window.devicePixelRatio || 1, 1.5);",1)
_reel='transform: translateX({{reelX}}); transition: transform {{reelDur}}s cubic-bezier(.08,.6,.1,1)'
assert s.count(_reel)==1
s=s.replace(_reel,_reel+'; will-change: transform',1)
# openIt asks the server now and pauses the effects itself (econ_ui.py)
assert 'this.fxPause_(true); this.setState({ opening: true' in s
_done="this.setState({ opening: false, coWin: true });"
assert s.count(_done)==1
# effects stay paused through the prize reveal; renderVals releases them (shop_srv.py)
_cls="stopEmbers() {"
assert s.count(_cls)==1
s=s.replace(_cls,"""fxPause_(on) { try { document.querySelectorAll('svg').forEach(e => { if (e.pauseAnimations) on ? e.pauseAnimations() : e.unpauseAnimations(); }); document.documentElement.classList.toggle('fxpause', !!on); } catch (e) {} }
stopEmbers() {""",1)
_st="</style>"
s=s.replace(_st,".fxpause .floatcase, .fxpause .podf, .fxpause .pods, .fxpause .podg { animation-play-state: paused !important; }\n</style>",1)
_tf="toForm = () => { if (!this.state.accepted) return; this.click();"
assert s.count(_tf)==1
s=s.replace(_tf,"toForm = () => { if (!this.state.accepted) return; if (!this.state.sbOk) { this.click(); this.sbOpen('form'); return; } this.click();",1)
_dk="top: 178px; bottom: 104px; perspective: 1200px;"
assert s.count(_dk)==1
s=s.replace(_dk,"top: 178px; bottom: {{deckB}}; transition: bottom .35s ease; perspective: 1200px;",1)
_dv="toForm: this.toForm,"
assert s.count(_dv)==1
s=s.replace(_dv,"toForm: this.toForm, deckB: last ? '156px' : '104px',",1)
_sx="transform: translateX({{stripX}}); transition: transform 0.6s cubic-bezier(.77,0,.18,1)\""
assert s.count(_sx)==1
s=s.replace(_sx,"transform: translateX({{stripX}}); transition: transform 0.6s cubic-bezier(.77,0,.18,1); will-change: transform\"",1)
_ec="if (this.state.opening || this.state.spinning || document.hidden)"
assert s.count(_ec)==1
s=s.replace(_ec,"if (this.state.opening || this.state.spinning || document.hidden || document.documentElement.classList.contains('fxpause'))",1)
_toast='role="status" style="position: absolute; left: 40px; right: 40px; top: 690px;'
assert s.count(_toast)==1
s=s.replace(_toast,'role="status" style="position: absolute; left: 40px; right: 40px; bottom: 108px;',1)  # toast stays above the nav on short phones
# --- nav order swipes + directional Play slide (20.12) ---
def _rep(a, b):
    global s
    assert s.count(a) == 1, a[:80]
    s = s.replace(a, b, 1)
_rep('<div class="t" style="width: 390px; height: 844px; position: relative; overflow: hidden; background: #0B0B0C; font-family: system-ui, sans-serif">',
     '<div class="t" style="width: 390px; height: 844px; position: relative; overflow: hidden; background: #0B0B0C; font-family: system-ui, sans-serif" onTouchStart="{{sts}}" onTouchEnd="{{ste}}">')
_rep('will-change: transform" onTouchStart="{{sts}}" onTouchEnd="{{ste}}">', 'will-change: transform; transition: {{stripTr}}">')
_rep('transform: translateX({{plX}}); transition: transform 0.55s cubic-bezier(.77,0,.18,1); pointer-events: {{plPe}}',
     'transform: translateX({{plX}}); transition: {{plTr}}; visibility: {{plVis}}; pointer-events: {{plPe}}')
_rep("v.plX = s.pl ? '0%' : '105%';",
     "v.plX = s.pl ? '0%' : (s.more || s.tab === 2 ? '-105%' : '105%'); v.plVis = s.pl ? 'visible' : 'hidden'; v.plTr = 'transform 0.55s cubic-bezier(.77,0,.18,1), visibility 0s linear ' + (s.pl ? '0s' : '0.55s');")
_rep("stripX: live ? (-T * 390) + 'px' : '0px',", "stripX: live ? (-T * 390) + 'px' : '0px', stripTr: s.stripJ ? 'none' : 'transform 0.6s cubic-bezier(.77,0,.18,1)',")
_rep("const ov = this.state.free || this.state.fs || this.state.bs || this.state.cs || this.state.co || this.state.pl; if (i === this.state.tab && !ov) return; this.swipe(); this.setState(Object.assign(this.closeAll(), { tab: i, bump: i }));",
     "const st = this.state, ov = st.free || st.fs || st.bs || st.cs || st.co || st.pl || st.more || st.fr || st.nt || st.ap || st.pf || st.nk || st.sv || st.bag || st.pe || st.thm || st.cln || st.clc || st.clf; if (i === st.tab && !ov) return; this.swipe(); const jump = !!(st.pl || st.more); this.setState(Object.assign(this.closeAll(), { tab: i, bump: i, stripJ: jump })); if (jump) this.later_(() => this.setState({ stripJ: false }), 650);")
a = s.index("sts = (e) =>"); b = s.index("\n", s.index("ste = (e) =>"))
s = s[:a] + """sts = (e) => { const t = e.touches && e.touches[0]; if (!t) return; this.sx = t.clientX; this.sy = t.clientY; this.sxT = e.target; };
pos_() { const s = this.state; if (s.more) return 4; if (s.pl) return 2; return s.tab === 2 ? 3 : s.tab; }
goPos_(p) { if (p === 2) this.plOpen(); else if (p === 4) this.moreOpen(); else this.setTab(p === 3 ? 2 : p); }
ste = (e) => { const t = e.changedTouches && e.changedTouches[0]; if (!t || this.sx == null) return; const dx = t.clientX - this.sx, dy = t.clientY - this.sy, from = this.sxT; this.sx = null; this.sxT = null; const s = this.state;
  if (s.phase !== 5 || s.hstep < 5 || Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
  if (s.free || s.fs || s.bs || s.cs || s.co || s.nk || s.sv || s.bag || s.pe || s.thm || s.cln || s.clc || s.clf || s.clA || s.fr || s.pf || s.nt || s.ap || s.inv || s.pa || s.rv || s.acc || s.ban || (s.more && s.mv) || (s.pl && (s.plv !== 'home' || s.mLive))) return;
  for (let el = from; el && el.id !== 'app'; el = el.parentElement) { if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') return; if (el.scrollWidth > el.clientWidth + 2) { const ox = getComputedStyle(el).overflowX; if (ox === 'auto' || ox === 'scroll') return; } }
  const cur = this.pos_(), p = Math.max(0, Math.min(4, cur + (dx < 0 ? 1 : -1))); if (p !== cur) this.goPos_(p); };""" + s[b:]
# --- screens slide in fast from the first frame (ease-out) instead of starting slowly ---
_n1 = s.count('transition: transform 0.55s cubic-bezier(.77,0,.18,1)'); _n2 = s.count('transition: transform 0.6s cubic-bezier(.77,0,.18,1)')
assert _n1 >= 20 and _n2 == 2, (_n1, _n2)
s = s.replace('transition: transform 0.55s cubic-bezier(.77,0,.18,1)', 'transition: transform 0.4s cubic-bezier(.25,.9,.3,1)')
s = s.replace('transition: transform 0.6s cubic-bezier(.77,0,.18,1)', 'transition: transform 0.45s cubic-bezier(.25,.9,.3,1)')
# --- one row of main screens (nav_ui.py): each screen moves on its own, the strip stays put ---
import re as _re
_so = 'transform: translateX({{stripX}}); transition: transform 0.45s cubic-bezier(.25,.9,.3,1); will-change: transform; transition: {{stripTr}}">'
assert s.count(_so) == 1
_rs = '<div class="scr" style="position: absolute; top: 0; left: 390px; width: 390px; height: 844px; overflow-y: auto; overflow-x: hidden; background: #070708; opacity: {{rOp}}; transform: scale({{rSc}}); transform-origin: 50% 40%; transition: opacity 0.5s ease, transform 0.6s cubic-bezier(.77,0,.18,1); pointer-events: {{rPe}}"'
_ss = '<div class="scr" style="position: absolute; top: 0; left: 780px; width: 390px; height: 844px; overflow-y: auto; overflow-x: hidden; background: #070708; opacity: {{mOp}}; transform: scale({{mSc}}); transform-origin: 50% 40%; transition: opacity 0.5s ease, transform 0.6s cubic-bezier(.77,0,.18,1); pointer-events: {{mPe}}"'
assert s.count(_rs) == 1 and s.count(_ss) == 1
s = s.replace(_so, _so + '\n<div class="scr" style="position: absolute; inset: 0; overflow-x: hidden; overflow-y: {{nvPO}}; transform: translateX({{nvP}}); transition: {{nvPT}}">', 1)
s = s.replace(_rs, '</div>\n<div class="scr" style="position: absolute; top: 0; left: 0; width: 390px; height: 844px; overflow-y: auto; overflow-x: hidden; background: #070708; transform: translateX({{nvR}}); transition: {{nvRT}}; pointer-events: {{rPe}}"', 1)
s = s.replace(_ss, '<div class="scr" style="position: absolute; top: 0; left: 0; width: 390px; height: 844px; overflow-y: auto; overflow-x: hidden; background: #070708; transform: translateX({{nvS}}); transition: {{nvST}}; pointer-events: {{mPe}}"', 1)
# every page gets its own transition hole, so it can leave with its screen and come back unseen
_nv = []
def _trh(m):
    _nv.append(m.group(1)); return 'translateX({{%sX}}); transition: {{%sTr}}' % (m.group(1), m.group(1))
s = _re.sub(r'translateX\(\{\{(\w+)X\}\}\); transition: transform 0\.4s cubic-bezier\(\.25,\.9,\.3,1\)', _trh, s)
assert 'mo' in _nv and len(_nv) >= 20, _nv
s = s.replace('NVSUB = [/*NVSUB*/];', 'NVSUB = ' + json.dumps([n for n in _nv if n != 'mo']) + ';', 1)
_r1 = "  const hasAv = !!s.avUrl;\n  return {\n    setCv: this.setCv,"
_r2 = "navTf: hShow(5) ? 'translateY(0px)' : 'translateY(150px)'\n  };\n}\n}\n</script>"
assert s.count(_r1) == 1 and s.count(_r2) == 1
s = s.replace(_r1, "  const hasAv = !!s.avUrl;\n  const __v = {\n    setCv: this.setCv,", 1)
s = s.replace(_r2, "navTf: hShow(5) ? 'translateY(0px)' : 'translateY(150px)'\n  };\n  return this.navFix_(__v, s, live);\n}\n}\n</script>", 1)
# --- pages scroll to their end: the whole profile page scrolls (header and card too), shop and rating grow with their content ---
_hs = '<div style="position: absolute; left: 20px; right: 20px; top: 256px; display: flex; flex-direction: column; gap: 12px; pointer-events: {{homePe}}"'
assert s.count(_hs) == 1
s = s.replace(_hs, '<div style="position: absolute; left: 0; right: 0; top: 256px; padding: 0 20px 130px; box-sizing: border-box; display: flex; flex-direction: column; gap: 12px; pointer-events: {{homePe}}"', 1)
for _h in ('height: 1820px', 'height: 1860px'):
    _a = '<div style="width: 390px; %s; position: relative; overflow: hidden;' % _h
    assert s.count(_a) == 1, _h
    s = s.replace(_a, '<div style="width: 390px; min-height: 100%; position: relative; overflow: hidden;', 1)
# --- level badges: the owner's pictures (design/assets/lv1..10.webp, blob ids in lvids.json) instead of drawn hexagons ---
LVIDS = json.load(open('/home/claude/gen/lvids.json'))
LVURL = ['/_blob/' + i for i in LVIDS]
_lvk = []
_LVRE = re.compile(r'<svg width="(\d+)" height="\1" viewBox="0 0 32 32" aria-hidden="true" style="flex-shrink: 0">(<path d="M16 1\.5l12\.6[^"]*"[^>]*></path><path d="M16 5\.6l9[^"]*"[^>]*></path><text [^>]*>\{\{(\w+)LN\}\}</text>)</svg>')
def _lvrep(m):
    sz = int(m.group(1)); k = m.group(3); _lvk.append(k)
    return ('<img src="{{%sLI}}" alt="" aria-hidden="true" style="display: {{%sLID}}; width: %dpx; height: %dpx; flex-shrink: 0; object-fit: contain">' % (k, k, sz + 2, sz + 2)
            + '<svg width="%d" height="%d" viewBox="0 0 32 32" aria-hidden="true" style="flex-shrink: 0; display: {{%sLSD}}">%s</svg>' % (sz, sz, k, m.group(2)))
s, _n = _LVRE.subn(_lvrep, s)
assert _n >= 60, _n
# big badges: profile (meh), player card (pfh), «Твоё место» (mrh)
for _p in ('meh', 'pfh', 'mrh'):
    _a = 'style="filter: drop-shadow(0 0 8px {{%sGl}})">' % _p
    assert s.count(_a) == 1, _p
    _i = s.index(_a); _sv = s.rindex('<svg', 0, _i)
    s = s[:_sv] + '<img src="{{%sI}}" alt="" aria-hidden="true" style="display: {{%sID}}; position: absolute; left: -9%%; top: -9%%; width: 118%%; height: 118%%; object-fit: contain">' % (_p, _p) + s[_sv:]
    s = s.replace(_a, 'style="display: {{%sSD}}; filter: drop-shadow(0 0 8px {{%sGl}})">' % (_p, _p), 1)
    _b = '">{{%sN}}</span>' % _p
    assert s.count(_b) == 1, _p
    _j = s.index(_b); _sp = s.rindex('<span style="position: absolute; inset: 0; display: flex;', 0, _j)
    s = s[:_sp] + '<span style="position: absolute; inset: 0; display: {{%sSpD}};' % _p + s[_sp + len('<span style="position: absolute; inset: 0; display: flex;'):]
# fixed demo badges «Уровень N» (rating podium and rows)
def _lvstatic(m):
    n = int(m.group(1)); i = m.end(); w = re.compile(r'<div style="position: relative; width: (\d+)px; height: \1px">').search(s, i)
    return n, w
_out = []; _pos = 0
for m in re.finditer(r'<div role="img" aria-label="Уровень (\d+)"', s):
    n = int(m.group(1)); w = re.compile(r'<div style="position: relative; width: (\d+)px; height: \1px">').search(s, m.end())
    assert w and w.start() - m.end() < 400
    # balanced end of the inner box
    d = 0; e = None
    for t in re.finditer(r'<(/?)div\b[^>]*>', s[w.start():]):
        d += -1 if t.group(1) else 1
        if d == 0: e = w.start() + t.end(); break
    _out.append(s[_pos:w.end()]); _out.append('<img src="%s" alt="" style="position: absolute; left: -9%%; top: -9%%; width: 118%%; height: 118%%; object-fit: contain"></div>' % LVURL[n - 1]); _pos = e
_out.append(s[_pos:]); s = ''.join(_out)
_rep('\nrenderVals() {\n', '\nLVK = ' + json.dumps(sorted(set(_lvk))) + ';\nLVURL = ' + json.dumps(LVURL) + ';\nrenderVals() {\n')
# --- calibration badge (design/assets/lvcal.webp): every lock hexagon becomes the picture, sized like the level pictures ---
LVCAL = '/_blob/205e46cea6cb26c86caf870f0352c190'
def _calimg(w, sc=None):
    w = int(w); sc = sc or (1.18 if w >= 56 else 1)
    return '<img src="%s" alt="" aria-hidden="true" style="display: block; width: %dpx; height: %dpx; object-fit: contain; transform: scale(%s)">' % (LVCAL, w, w, sc)
# profile: hexagon + lock drawn on top of it
s, _n0 = re.subn(r'<svg width="(\d+)" height="\1" viewBox="0 0 64 64"(?:(?!</svg>).)*</svg><div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10\.5V8a5 5 0 0 1 10 0v2\.5"(?:(?!</svg>).)*</svg></div>', lambda m: _calimg(m.group(1), 0.94), s, flags=re.S)  # profile badge: a little smaller than the level picture
s, _n1 = re.subn(r'<svg width="(\d+)" height="\1" viewBox="0 0 64 64"(?:(?!</svg>).)*?M7 10\.5V8a5 5 0 0 1 10 0v2\.5(?:(?!</svg>).)*</svg>', lambda m: _calimg(m.group(1)), s, flags=re.S)
assert _n0 >= 1 and _n1 >= 14, (_n0, _n1)
_rep('\nrenderVals() {\n', '\nLVCAL = ' + json.dumps(LVCAL) + ';\nrenderVals() {\n')
# --- clans (clan_ui.py): row under the profile card, tag before the nick, rating tabs Default · Qual · Кланы ---
s = PZ['CLAN_PATCH'](s)
# --- live lobbies (live_ui.py): bot button, «Добить ботами», draft taps, admin test-mode switch ---
s = PZ['LIVE_PATCH'](s)
# --- achievements (ach_ui.py): the clan row splits into clan | achievements ---
s = PZ['ACH_PATCH'](s)
# --- 22.12 fixes (fix_ui.py): real rating, complaints, chat pictures, shop search, player pages ---
s = PZ['FIX_PATCH'](s)
# --- fixes of 27.12 (audit_ui.py): history and match pages, whole lists, the chat, taps ---
s = PZ['AUD_PATCH1'](s)
s = PZ['AUD_PATCH3'](s)

# --- profile card: «[TAG] nick», ID and device under the banner, not on it (banner 110 → 98, same card height) ---
_r0 = s.index('padding: 0 12px 16px {{avPL}}; margin-top: -48px;')
_b0 = s.rindex('<div style="height: 110px; position: relative; overflow: hidden; background: radial-gradient(circle at 85% 15%, rgba(255,85,0,0.55)', 0, _r0)
s = s[:_b0] + s[_b0:_r0].replace('<div style="height: 110px;', '<div style="height: 98px;', 1).replace('width: 100%; height: 132px; object-fit: cover;', 'width: 100%; height: 120px; object-fit: cover;', 1).replace('-webkit-mask-image: linear-gradient(180deg, #000 55%, transparent); mask-image: linear-gradient(180deg, #000 55%, transparent);', '-webkit-mask-image: linear-gradient(180deg, #000 48px, transparent 97px); mask-image: linear-gradient(180deg, #000 48px, transparent 97px);', 1).replace('<div style="position: absolute; left: 0; right: 0; bottom: 0; height: 44px; background: linear-gradient(180deg, rgba(20,20,22,0), #141416)"></div>', '<div style="position: absolute; left: 0; right: 0; bottom: -1px; height: 50px; background: linear-gradient(180deg, rgba(20,20,22,0), #141416 88%)"></div>', 1) + s[_r0:]
for _a, _b in [
    ('padding: 0 12px 16px {{avPL}}; margin-top: -48px;', 'padding: 0 12px 12px {{avPL}}; margin-top: -48px;'),
    ('<div style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; padding-bottom: 2px">\n<div data-mq="1" style="font-family: \'Chakra Petch\', sans-serif; font-size: 22px; font-weight: 700;',
     '<div style="flex-grow: 1; min-width: 0; align-self: flex-start; display: flex; flex-direction: column; gap: 2px; padding-top: 53px">\n<div data-mq="1" style="font-family: \'Chakra Petch\', sans-serif; font-size: 22px; line-height: 1.15; font-weight: 700;'),
    ('\n<div style="font-size: 12px; color: #2BD46A; min-height: 15px; opacity: {{copiedOp}}; transition: opacity 0.3s ease">ID скопирован</div>', ''),
]:
    assert s.count(_a) == 1, _a[:70]
    s = s.replace(_a, _b, 1)
# the ID row: 24px tall, «скопирован» appears in it after the copy button
_i0 = s.index('padding: 0 12px 12px {{avPL}}; margin-top: -48px;')
_c0 = s.index('aria-label="Скопировать ID" style="width: 32px; height: 28px;', _i0)
s = s[:_c0] + s[_c0:].replace('aria-label="Скопировать ID" style="width: 32px; height: 28px;', 'aria-label="Скопировать ID" style="width: 30px; height: 24px;', 1)
_c1 = s.index('</button></div>', _c0) + len('</button>')
s = s[:_c1] + '<span style="margin-left: 2px; color: #2BD46A; opacity: {{copiedOp}}; transition: opacity 0.3s ease">скопирован</span>' + s[_c1:]
# --- a closed sound context (old screen after a theme switch) is made again ---
_acx="if (!this.ac) { const A"
assert s.count(_acx)==1
s=s.replace(_acx,"if (!this.ac || this.ac.state === 'closed') { const A",1)
# --- the profile pencil opens the profile editor once registered (profile_ui.py) ---
_ea="editAcc = () => { this.click();"
assert s.count(_ea)==1
s=s.replace(_ea,"editAcc = () => { if (this.state.phase === 5) { this.peOpen(); return; } this.click();",1)
# --- gradient nicks (paid): wrap nick holes in a span whose class the renderer fills (21.12) ---
_NCRE = re.compile(r'\{\{((?:fq[abr]|iu|mr[AB]|tm[AB]|cn|lv|dp|ch|pc|lc\d+_|pb\d+r)\d+N|pfN|nickT|nickShow|pcNick[012]|plPartyN|dc[AB]N|cc[AB]N)\}\}')
_nck = []; _tgk = []; _tgb = []
_TGBLK = re.compile(r'^(lv\d+N|lc\d+_\d+N|dp\d+N|cn\d+N|tm[AB]\d+N)$')
# these show their tag in a hole of their own (friends, profile popup, my card, party, podium) or are not nicks
_TGSKIP = re.compile(r'^(fq[abr]\d+N|pfN|nickT|pcNick[012]|pb\d+r\d+N|pc\d+N|plPartyN|dc[AB]N|cc[AB]N)$')
def _wrap(m):
    st = m.string; i = m.start()
    if st.rfind('>', 0, i) < st.rfind('<', 0, i): return m.group(0)  # inside a tag: leave it
    _nck.append(m.group(1))
    k = m.group(1); tg = ''
    if not _TGSKIP.match(k):  # clan tag before the nick (clan_ui.py fills kTg / kTgD / kTgNc / kTgC)
        _tgk.append(k)
        if _TGBLK.match(k):  # narrow cards (lobby slots, lobby chips, picks, captains): the tag is a small line above the nick
            _tgb.append(k); tg = '<span class="{{%sTgNc}}" style="display: {{%sTgD}}; color: {{%sTgC}}; font-size: 0.8em; line-height: 1.15; overflow: hidden; text-overflow: ellipsis">{{%sTg}}</span>' % (k, k, k, k)
        else:
            tg = '<span class="{{%sTgNc}}" style="display: {{%sTgD}}; color: {{%sTgC}}; margin-right: 0.28em">{{%sTg}}</span>' % (k, k, k, k)
    return tg + '<span class="{{' + k + 'Nc}}">' + m.group(0) + '</span>'
_x0 = s.index('<x-dc>'); _x1 = s.index('</x-dc>')
s = s[:_x0] + _NCRE.sub(_wrap, s[_x0:_x1]) + s[_x1:]
_rep('\nrenderVals() {\n', '\nNCK = ' + json.dumps(sorted(set(_nck))) + ';\nTGK = ' + json.dumps(sorted(set(_tgk))) + ';\nTGB = ' + json.dumps(sorted(set(_tgb))) + ';\nrenderVals0() {\n')
print('nick holes wrapped:', len(_nck))
# --- player statuses FPL / QUAL / Premium (status_ui.py): chips by the nicks, rows on the profiles, admin block ---
s = PZ['STATUS_PATCH'](s)
# --- Premium for Stars and the badges by the nicks (premium_ui.py) ---
s = PZ['PREMIUM_PATCH'](s)
# --- patches on the profile (patch_ui.py) ---
s = PZ['NSH_PATCH'](s)
# --- the Qual League (qual_ui.py): the switch and the standard, leagues in Play, the shop card ---
s = PZ['QUAL_PATCH'](s)
s = PZ['AUD_PATCH4'](s)
# --- the tiles «Карты» on another player's page (maps_ui.py) ---
s = PZ['MAPS_PATCH'](s)
# --- animated banners: the strip in the shop (abn_ui.py) ---
s = PZ['ABN_PATCH'](s)
# --- clans: the banner behind the rows of the rating (clan2_ui.py) ---
s = PZ['CLN2_PATCH'](s)
# --- the profile card like the try-on card (card_ui.py) ---
s = PZ['CARD_PATCH'](s)
s = PZ['MATCH_ROWS'](s)
s = PZ['ACCEPT_BTN'](s)
s = PZ['AUD_PATCH2'](s)
# --- anti-cheat (anti_ui.py) ---
s = PZ['ANTI_PATCH'](s)
# --- pauses against spam (cool_ui.py): the chat's button counts down ---
s = PZ['COOL_PATCH'](s)
# --- the party's places: the leader in the middle (party_ui.py) ---
s = PZ['PARTY_PATCH'](s)
# --- team voice in Discord: the strip in the room, the owner's settings (voice_ui.py) ---
s = PZ['VOICE_PATCH'](s)
# --- the menu: a fan round the logo (fan_ui.py) ---
s = PZ['FAN_PATCH'](s)
# --- tournaments: the card on «Играть», the row in «Ещё» (tour_ui.py) ---
s = PZ['TOUR_PATCH'](s)
# --- one background on every page: flat, with the sparks (bg_ui.py) ---
s = PZ['BG_PATCH'](s)
# --- and the background itself: big soft lights that wander (glow_ui.py) ---
s = PZ['GLOW_PATCH'](s)
# --- marks for the site on a computer, «Вход на сайт» in the settings (pc_ui.py) ---
s = PZ['PC_PATCH'](s)
s_new=s.replace(_cdm,"componentDidMount() { try { document.addEventListener('touchstart', () => {}, { passive: true }); } catch (e) {} this.startEmbers(); try { localStorage.removeItem('clutch_reg'); } catch (e) {} }",1)
s=s.replace(_cdm,"componentDidMount() { try { document.addEventListener('touchstart', () => {}, { passive: true }); } catch (e) {} this.startEmbers(); const r = this.loadReg_(); if (r && r.done) { this.setState({ nick: r.nick || '', nickT: r.nick || '', gid: r.gid || '', device: r.device || 'mobile', avUrl: r.av || '' }); this.later_(() => this.dealIn(), 250); } }",1)
open(f"{P}/WelcomeNew.dc.html",'w').write(s_new)
open('/home/claude/gen/Welcome.final.html','w').write(s)
open(f"{P}/Welcome.dc.html",'w').write(s)
ids=re.findall(r'id="([^"]+)"',s); import collections
print(len(s),[k for k,v in collections.Counter(ids).items() if v>1][:10])
exec(open('/home/claude/gen/export_catalog.py').read(), PZ)
