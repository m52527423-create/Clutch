# Patches («нашивки», 24.12): five small pictures of the owner (design/assets/patch_<k h t l w>.webp, cut by tools/patches/cut.py)
# given for the achievements with `pt`. The strip «НАШИВКИ» under the profile card always shows all five: earned ones in colour, the rest grey. Exec'd after premium_ui.py; NSH_PATCH runs before BG_PATCH.
_NB = _pj.load(open('/home/claude/clutch/design/assets/blobs.json')); _NF = {v: k for k, v in _NB.items()}
PTI = {c: '/_blob/' + _NF['patch_' + c + '.webp'] for c in 'khtlw'}
def _pt_imgs(p, z, g):
    return f'<sc-for list="{H(p + "PtL")}" as="q"><button type="button" onClick="{H("q.go")}" aria-label="{H("q.t")}" style="width: {z}px; height: {z}px; padding: 0; border: 0; background: transparent; flex-shrink: 0; margin-right: {g}px"><img src="{H("q.src")}" alt="" style="display: block; width: 100%; height: 100%; filter: {H("q.f")}; opacity: {H("q.o")}"></button></sc-for>'
def _pt_strip(p, extra=''):
    return f'<div style="display: {H(p + "PtD")}; width: 100%; height: 50px; box-sizing: border-box; flex-shrink: 0; align-items: center; justify-content: space-between; padding: 0 11px 0 16px; border-radius: 18px; {MGL}{extra}"><span style="{MF}; font-size: 10.5px; font-weight: 700; letter-spacing: 2px; color: rgba(255,255,255,0.45)">НАШИВКИ</span><span style="display: flex">{_pt_imgs(p, 36, 3)}</span></div>'

STATE_ADD = STATE_ADD + " myPt: 'khtl',"
JS_ADD = JS_ADD + "\nPTI = " + _pj.dumps(PTI) + ";\nPTN = " + _pj.dumps({d['pt']: [d['t'], d['c']] for d in ACJ['list'] if d.get('pt')}, ensure_ascii=False) + ";\n" + r"""
ptOf_(A) { return Object.keys(this.PTI).filter(k => A.list.some(a => a.pt === k && a.st === 'got')).join(''); }
/* the page «Нашивки»: mine or another player's, opened on the tapped patch */
ptOpen_(who, k) { this.click(); this.swipe(); this.setState({ pts: who, ptF: k }); if (who === 'me') this.achLoad_(); const go = () => { try { const c = document.getElementById('ptCard_' + k), r = document.getElementById('ptRow'); if (c && r) r.scrollLeft = c.offsetLeft - (r.clientWidth - c.offsetWidth) / 2; } catch (e) {} }; this.later_(go, 40); this.later_(go, 500); }
ptClose = () => { this.click(); this.swipe(); this.setState({ pts: '' }); };
"""
_psw("const up = { achD: r, achSum:", "const up = { achD: r, myPt: this.ptOf_(r), achSum:")
_psw("const A = r.ach; this.setState({ achD: A,", "const A = r.ach; this.setState({ achD: A, myPt: this.ptOf_(A),")
_psw("(g && g.bn != null ? ' и баннер' : '')", "(g && g.bn != null ? ' и баннер' : g && this.ACH.pt[g.id] ? ' и нашивка' : '')")
_psw("clan: 1, party: 0, cap: 2,", "clan: 1, party: 0, pt_k: 268, pt_h: 250, pt_t: 9, pt_l: 2, pt_w: 6, cap: 2,")
_psw("goal] = d, have =", "goal] = d, pt = this.ACH.pt[id], have =")
_psw("coins: T[tier].coins, bn, rw, note: '', at: got ? 1 : 0 };", "coins: T[tier].coins, bn, rw, pt, note: '', at: got ? 1 : 0 };")
_a = '\nACH = {'; assert JS_ADD.count(_a) == 1
JS_ADD = JS_ADD.replace(_a, _a + '"pt": ' + _pj.dumps({d['id']: d['pt'] for d in ACJ['list'] if d.get('pt')}) + ', ', 1)
# the task's picture is the patch itself instead of the trophy
_psw("cup: A.cups[a.tier], cupF:", "cup: a.pt ? this.PTI[a.pt] : A.cups[a.tier], cupF:")
_psw("a.rw === 'lvl' ? '+ баннер уровня' : '', rw2D: a.rw ? 'block' : 'none',", "a.rw === 'lvl' ? '+ баннер уровня' : a.pt ? '+ нашивка' : '', rw2D: a.rw || a.pt ? 'block' : 'none',")
_psw("v.achSCup = A.cups[a.tier]; v.achSCupF", "v.achSCup = a.pt ? this.PTI[a.pt] : A.cups[a.tier]; v.achSCupF")
_psw("a.rw === 'lvl' ? 'и баннер уровня' : '';", "a.rw === 'lvl' ? 'и баннер уровня' : a.pt ? 'и нашивка в профиль' : '';")
_psw("v.achUCup = A.cups[tier];", "v.achUCup = ua && ua.pt ? this.PTI[ua.pt] : A.cups[tier];")
_psw("ua.rw === 'lvl' ? 'Баннер уровня уже у тебя в редакторе профиля' : '';", "ua.rw === 'lvl' ? 'Баннер уровня уже у тебя в редакторе профиля' : ua.pt ? 'Нашивка сразу появится в профиле' : '';")
_psw("v.achSub = 'Задания за баннеры и коины';", "v.achSub = 'Баннеры, нашивки и коины';")

RENDER_FN = RENDER_FN + r"""
ptVals(s) { const v = {}, L = (str, who) => Object.keys(this.PTI).map(k => { const has = String(str || '').includes(k); return { src: this.PTI[k], t: 'Нашивка ' + this.PTN[k][0] + (has ? '' : ', ещё не получена'), f: has ? 'none' : 'grayscale(1) brightness(0.8)', o: has ? 1 : 0.55, go: () => this.ptOpen_(who, k) }; });
  const r = String(s.pf || ''), P = r && (this.RU || {})[r];
  v.myPtL = L(s.myPt, 'me'); v.myPtD = s.phase === 5 ? 'flex' : 'none';
  v.pfPtL = L(r ? (P ? P.pt : typeof window !== 'undefined' && window.__clutchLive ? '' : 'kt') : '', r); v.pfPtD = 'flex';
  /* the page */
  const who = s.pts || this.ptW_ || 'me', me = who === 'me', T = this.PTI, ids = this.ACH.pt, byL = {}; if (s.pts) this.ptW_ = s.pts; Object.keys(ids).forEach(id => { byL[ids[id]] = id; });
  const W = me ? null : this.frP_(who), G2 = !me && s.ppg && s.ppg.key === who ? s.ppg : null, got = me ? s.myPt : P && (P.pt != null) ? P.pt : (typeof window !== 'undefined' && window.__clutchLive ? '' : 'kt'), A = me && s.achD ? s.achD.list : [];
  let n = 0, last = ''; v.ptC = Object.keys(T).map(k => { const id = byL[k], a = A.find(x => x.id === id), has = String(got || '').includes(k), rdy = !!(a && a.st === 'ready'), goal = a ? a.goal : this.PTG[k], have = has ? goal : a ? a.have : G2 && G2.pts && G2.pts[k] ? G2.pts[k][0] : 0, p = Math.min(1, have / goal), lit = has || rdy ? 5 : Math.floor(p * 5); if (has) { n++; last = k; }
    const o = { id: 'ptCard_' + k, src: T[k], f: has || rdy ? 'none' : 'grayscale(1)', t: this.PTN[k][0], c: this.PTN[k][1], have: this.fmt(have), goal: this.fmt(goal), w: Math.round(p * 100) + '%', rdy: rdy ? 'block' : 'none', nr: rdy ? 'none' : 'flex', go: () => { if (a) this.achTap_(a.id); },
      bg: has || rdy ? 'radial-gradient(90% 60% at 50% 38%, rgb(158 30 36 / 0.85), rgb(74 14 18 / 0.45) 55%, rgb(12 10 13 / 0) 100%), rgb(12 10 13)' : 'radial-gradient(90% 60% at 50% 38%, rgb(78 88 112 / 0.75), rgb(38 43 58 / 0.4) 55%, rgb(11 12 16 / 0) 100%), rgb(11 12 16)', nc: has ? 'rgb(226 74 76)' : 'rgb(220 226 238)', bc: has ? 'rgb(232 72 74)' : 'rgb(205 214 232)', tr: has ? 'rgb(74 20 24)' : 'rgb(72 78 98)', im: a && !rdy && !has && a.st === 'fail' ? 0.5 : 1 };
    for (let i = 0; i < 5; i++) o['d' + i] = i < lit ? (has || rdy ? 'rgb(226 64 68)' : 'rgb(212 220 236)') : 'rgb(72 78 96)'; return o; });
  v.ptsX = s.pts ? '0%' : '105%'; v.ptsPe = s.pts ? 'auto' : 'none'; v.ptClose = this.ptClose; v.ptT = me ? 'Нашивки' : 'Нашивки игрока'; v.ptN = String(n);
  v.ptNk = me ? s.nick || 'player' : W.nick; const MC = s.myClan; v.ptTg = me ? (MC ? '[' + MC.tag + ']' : '') : W.tag ? '[' + W.tag + ']' : ''; v.ptTgD = v.ptTg ? 'inline' : 'none'; v.ptTgN = me ? (MC && MC.color ? 'nc nc-' + MC.color : '') : W.tagNc || ''; v.ptNkC = me ? (this.ncShow_() ? 'nc nc-' + s.myNc : '') : P && P.nc ? 'nc nc-' + P.nc : '';
  v.ptId = me ? s.gid || '—' : W.id; const av = me ? s.avUrl || '' : W.av || ''; v.ptAv = av; v.ptAvD = av ? 'block' : 'none'; v.ptLast = last ? T[last] : ''; v.ptLastD = last ? 'block' : 'none';
  const R = s.meR || {}, cal = me ? (R.played || 0) < 10 : W.cal, el = me ? R.elo || 1000 : W.elo; v.ptLv = cal ? this.LVCAL : (this.LVURL || [])[this.lvOf_(el) - 1] || '';
  return v; }
"""
RENDER_ADD = RENDER_ADD + " ...this.ptVals(s),"

# ---------- the page «Нашивки» (24.12): the owner's photo (tools/patches/rebrand.py: only the emblems and the logo are ours), the texts and numbers are live ----------
_PTOP = '/_blob/' + _NF['patchtop.webp']
_PTG = {d['pt']: d['goal'] for d in ACJ['list'] if d.get('pt')}
JS_ADD = JS_ADD.replace("\nPTI = ", "\nPTG = " + _pj.dumps(_PTG) + ";\nPTI = ", 1)
_PCARD = (f'<div id="{H("c.id")}" style="scroll-snap-align: center; position: relative; flex-shrink: 0; width: 252px; height: 364px; box-sizing: border-box; border-radius: 13px; background: {H("c.bg")}; box-shadow: 0 10px 28px rgba(0,0,0,0.55); padding: 21px 16px 16px; display: flex; flex-direction: column; align-items: center">'
          f'<span style="display: flex; gap: 6px">' + ''.join(f'<span style="width: 21px; height: 4px; border-radius: 2px; background: {H("c.d" + str(i))}"></span>' for i in range(5)) + '</span>'
          f'<img src="{H("c.src")}" alt="" style="width: 136px; height: 136px; margin-top: 20px; filter: {H("c.f")}">'
          f'<span style="{MF}; font-size: 18px; font-weight: 600; color: #FFFFFF; margin-top: 17px">{H("c.t")}</span><span style="font-size: 13.5px; line-height: 1.35; color: rgba(255,255,255,0.72); margin-top: 5px; text-align: center; max-width: 180px">{H("c.c")}</span>'
          f'<div style="margin-top: auto; width: 100%; display: {H("c.nr")}; flex-direction: column; gap: 4px"><span style="display: flex; justify-content: space-between; font-size: 12.5px; color: rgba(255,255,255,0.5)"><span style="color: {H("c.nc")}">{H("c.have")}</span><span>{H("c.goal")}</span></span>'
          f'<span style="display: block; height: 10px; border-radius: 4px; background: {H("c.tr")}; overflow: hidden"><span style="display: block; height: 100%; width: {H("c.w")}; border-radius: 4px; background: {H("c.bc")}"></span></span></div>'
          f'<button type="button" onClick="{H("c.go")}" style="margin-top: auto; display: {H("c.rdy")}; width: 100%; height: 44px; border-radius: 11px; border: 0; background: linear-gradient(180deg, rgb(244 92 92), rgb(206 44 50)); color: #FFFFFF; {MF}; font-size: 14px; font-weight: 700; letter-spacing: 1.2px">ЗАБРАТЬ</button></div>')
_PNAME = (f'<div style="position: absolute; left: 16px; right: 16px; bottom: 12px; display: flex; align-items: center; gap: 7px"><div style="position: relative; display: flex; align-items: center; height: 50px; min-width: 0; flex: 0 1 218px; border-radius: 7px; background: rgb(20 20 28 / 0.96)"><span style="position: relative; width: 50px; height: 50px; flex-shrink: 0; border-radius: 7px; overflow: hidden; background: #0B0B0C; display: flex; align-items: center; justify-content: center">{qinner(50)}<img src="{H("ptAv")}" alt="" style="display: {H("ptAvD")}; position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover"></span>'
          f'<span style="min-width: 0; display: flex; flex-direction: column; gap: 1px; padding: 0 22px 0 11px"><span style="font-size: 11px; color: rgba(255,255,255,0.6); white-space: nowrap">ID {H("ptId")}</span><span style="{MF}; font-size: 16px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis"><span class="{H("ptTgN")}" style="display: {H("ptTgD")}; margin-right: 0.28em">{H("ptTg")}</span><span class="{H("ptNkC")}">{H("ptNk")}</span></span></span><img src="{H("ptLast")}" alt="" style="display: {H("ptLastD")}; position: absolute; right: 5px; top: -5px; width: 20px; height: 20px"></div>'
          f'<span style="width: 50px; height: 50px; border-radius: 7px; background: rgb(20 20 28 / 0.96); display: flex; align-items: center; justify-content: center; flex-shrink: 0"><img src="{H("ptLv")}" alt="Уровень" style="width: 40px; height: 40px; object-fit: contain"></span>'
          f'<span style="margin-left: auto; display: flex; align-items: center; gap: 6px; flex-shrink: 0"><img src="{LOGO}" alt="" style="width: 27px; height: 27px; mix-blend-mode: screen; filter: grayscale(1) brightness(2.6) contrast(1.35)"><span style="{MF}; font-size: 11px; line-height: 1.08; font-weight: 700; letter-spacing: 0.6px; color: #FFFFFF">CLUTCH<br>FACEIT</span></span></div>')
PT_PAGE = overlay("ptsX", "ptsPe", 59, f"""<div style="display: flex; align-items: center; gap: 12px"><button type="button" onClick="{H("ptClose")}" aria-label="Назад" style="width: 42px; height: 42px; border-radius: 12px; {GL}; display: flex; align-items: center; justify-content: center; padding: 0; flex-shrink: 0">{BACK}</button><span style="flex-grow: 1; min-width: 0; {RU}; font-size: 20px; line-height: 1.1; color: #FFFFFF">{H("ptT")}</span><span style="{MF}; height: 32px; padding: 0 12px; border-radius: 10px; display: flex; align-items: center; {MGL}; font-size: 13px; font-weight: 700; color: #FFFFFF; flex-shrink: 0">{H("ptN")} / 5</span></div>
<div style="position: relative; margin: 0 -16px"><img src="{_PTOP}" alt="Нашивки Clutch Faceit на столе" style="display: block; width: 100%; height: auto; -webkit-mask-image: linear-gradient(180deg, transparent, #000 9%, #000 66%, transparent); mask-image: linear-gradient(180deg, transparent, #000 9%, #000 66%, transparent)">{_PNAME}</div>
<div id="ptRow" class="scr" style="position: relative; display: flex; gap: 7px; overflow-x: auto; overflow-y: hidden; scroll-snap-type: x proximity; overscroll-behavior-x: contain; margin: -4px -16px 0; padding: 0 16px 24px"><sc-for list="{H("ptC")}" as="c">{_PCARD}</sc-for></div>""")
OVERLAYS = OVERLAYS + "\n" + PT_PAGE

def NSH_PATCH(s):
    x0, x1 = s.index('<x-dc>'), s.index('</x-dc>'); h = s[x0:x1]
    def opn(i):
        """Start of the element that holds position i."""
        d = 0
        for m in reversed(list(_PTAG.finditer(h, max(0, h.index('<', max(0, i - 9000))), i))):
            if m[2] in _PVOID or m[3].endswith('/'): continue
            if m[1]: d += 1
            elif d: d -= 1
            else: return m
    def end(m):
        d = 0
        for t in _PTAG.finditer(h, m.start()):
            if t[2] in _PVOID or t[3].endswith('/'): continue
            d += -1 if t[1] else 1
            if d == 0: return t.end()
    # the strips
    a = '<button type="button" onClick="{{clRowGo}}"'; assert h.count(a) == 1
    m = opn(h.index(a)); h = h[:m.start()] + _pt_strip('my', f'; opacity: {H("h1Op")}') + '\n' + h[m.start():]
    i = h.index('{{pfBan}}'); m = opn(opn(i).start()); assert 'border-radius: 26px' in m[3], m[3][:160]
    e = end(m); h = h[:e] + '\n' + _pt_strip('pf') + h[e:]
    return s[:x0] + h + s[x1:]
