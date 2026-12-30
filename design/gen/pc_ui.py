# The site on a computer (31.12, web/src/pc): what the desktop part draws by itself is marked data-m="1" here, style.css hides it there (html.pc). The phone version does not change.
# And the row «Вход на сайт» in the settings: the password and the open sessions (web/src/site.js).
import re as _pre
def PC_PATCH(s):
    def one(a, b, n=1):
        nonlocal s
        assert s.count(a) == n, (a[:90], s.count(a)); s = s.replace(a, b)
    one('<div style="position: absolute; inset: 0; transform: translateX({{stripX}})', '<div data-m="1" style="position: absolute; inset: 0; transform: translateX({{stripX}})')
    s, n = _pre.subn(r'<div class="scr"([^>]*style="[^"]*z-index: 56;[^"]*opacity: \{\{(?:lb|ca|dr|bn|tm|ma)Op\}\})', r'<div data-m="1" class="scr"\1', s); assert n == 6, n
    for k in ('plX', 'moX', 'pfX'):
        s, n = _pre.subn(r'<div class="scr"([^>]*translateX\(\{\{%s\}\}\))' % k, r'<div data-m="1" class="scr"\1', s); assert n == 1, (k, n)
    one('<div role="status" style="position: absolute; left: 40px; right: 40px; bottom: 108px;', '<div data-m="1" role="status" style="position: absolute; left: 40px; right: 40px; bottom: 108px;')
    one('<div role="dialog" aria-label="Приглашение в пати"', '<div data-m="1" role="dialog" aria-label="Приглашение в пати"')
    i = s.index('<div role="dialog" aria-label="Матч найден"'); j = max(m.start() for m in _pre.finditer(r'<div [^>]*(?:position: absolute; inset: 0;)[^>]*z-index: \d+', s[:i])); s = s[:j] + '<div data-m="1" ' + s[j + 5:]; print('found:', s[j:j + 170])
    # bottom sheets stand in the middle of a computer's screen (all but the try-on of a colour); their dim layers go when there is no page under them
    def sheet(m):
        t = m[0]
        return t if '{{thsY}}' in t else t.replace('<div ', '<div data-sheet="1" ', 1)
    s, n = _pre.subn(r'<div (?:role="dialog"[^>]*?)?style="position: absolute; left: 0; right: 0; bottom: 0;[^"]*transform: translateY\(\{\{[^>]*>', sheet, s); print('sheets:', n); assert n >= 12
    s, n = _pre.subn(r'<div (onClick="\{\{\w+\}\}" style="position: absolute; inset: 0; background: rgba\(0,0,0,0\.\d+\); opacity: \{\{)', r'<div data-dim="1" \1', s); print('dims:', n); assert n >= 8
    s, n = _pre.subn(r'<div (style="position: absolute; inset: 0; z-index: \d+; background: rgba\(0,0,0,0\.6\); opacity: \{\{(?:bgCf|pa)Op\}\})', r'<div data-dim="1" \1', s); assert n == 2, n
    a = '<span style="font-family: \'Chakra Petch\', sans-serif; font-size: 12px; font-weight: 700; letter-spacing: 2.5px; color: rgba(255,255,255,0.45)">АККАУНТ</span>'; i = s.index(a); k = s.rindex('<div style="border-radius: 20px;', 0, i)
    row = '''<button type="button" onClick="{{siteGo}}" style="display: flex; align-items: center; gap: 14px; width: 100%; padding: 15px 16px; border-radius: 20px; border: 1px solid rgba(255,255,255,0.09); background: linear-gradient(180deg, rgba(255,255,255,0.065), rgba(255,255,255,0.02)); text-align: left; font-family: inherit; color: #FFFFFF"><span style="flex: 1; display: flex; flex-direction: column; gap: 3px"><span style="font-family: 'Chakra Petch', sans-serif; font-size: 15px; font-weight: 700">Вход на сайт</span><span style="font-size: 12.5px; line-height: 1.35; color: rgba(255,255,255,0.55)">Играй с компьютера: пароль и открытые сеансы</span></span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 5l7 7-7 7"></path></svg></button>
'''
    s = s[:k] + row + s[k:]
    # the engine of the background looks past the pages that are hidden on a computer, and rests while no window is open there
    one("if (st.visibility === 'hidden') continue; const q =", "if (st.visibility === 'hidden' || (e.dataset.m && document.documentElement.classList.contains('pc') && !document.documentElement.classList.contains('pcreg'))) continue; const q =")
    one("document.documentElement.classList.contains('fxpause')) { last = t; return; }", "document.documentElement.classList.contains('fxpause') || (document.documentElement.classList.contains('pc') && !document.documentElement.classList.contains('pcw'))) { last = t; return; }")
    # the welcome logo: with the moving light behind it the black of the picture stood out as a square, so it has a transparent copy
    one('<img src="/_blob/dadc7e09f421ca78c354b6ee3d7a2775" alt="Логотип Clutch" style="position: absolute; z-index: 30; mix-blend-mode: screen;', '<img src="/_blob/5041be1c40fc9f1cac652307bc6dfd7c" alt="Логотип Clutch" style="position: absolute; z-index: 30;')
    one('fanOpen_() {', "siteGo = () => { this.click(); if (typeof window !== 'undefined' && window.__clutchSite) window.__clutchSite(); };\nfanOpen_() {")
    one('  this.fanVals_(v, s, live);', '  this.fanVals_(v, s, live); v.siteGo = this.siteGo;')
    return s
