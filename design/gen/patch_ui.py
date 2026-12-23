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
ptTap_(k, has) { this.click(); const n = this.PTN[k], c = n[1].charAt(0).toLowerCase() + n[1].slice(1); this.showToast(has ? 'Нашивка «' + n[0] + '»: ' + c : 'Нашивки «' + n[0] + '» ещё нет. Нужно: ' + c); }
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
ptVals(s) { const v = {}, L = (str) => Object.keys(this.PTI).map(k => { const has = String(str || '').includes(k); return { src: this.PTI[k], t: 'Нашивка ' + this.PTN[k][0] + (has ? '' : ', ещё не получена'), f: has ? 'none' : 'grayscale(1) brightness(0.8)', o: has ? 1 : 0.55, go: () => this.ptTap_(k, has) }; });
  const r = String(s.pf || ''), P = r && (this.RU || {})[r];
  v.myPtL = L(s.myPt); v.myPtD = s.phase === 5 ? 'flex' : 'none';
  v.pfPtL = L(r ? (P ? P.pt : typeof window !== 'undefined' && window.__clutchLive ? '' : 'kt') : ''); v.pfPtD = 'flex';
  return v; }
"""
RENDER_ADD = RENDER_ADD + " ...this.ptVals(s),"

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
