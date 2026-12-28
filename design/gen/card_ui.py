# The profile card like the try-on card in the shop (owner, 24.12): banner in full, big framed avatar, «[TAG] nick» across the whole width.
# One constant height for every player (another player's card grows 10 px when it has every line): the level badge on the right (owner: it stays there) begins under the nick's row, so the crown never lies on it. FPL / QUAL chips stand under the ID (owner, 24.12), the level badge stands under the nick's row on the right.
# The nick shrinks 22 → 14 px before it runs like a ticker. Same card on my profile and on another player's page.
# Exec'd after qual_ui.py; CARD_PATCH runs after QUAL_PATCH, before BG_PATCH.
CD_BAN, CD_BODY, CD_AV = 98, 80, 80   # banner, the part under it, avatar

JS_ADD = JS_ADD + r"""
nkW_(t) { const F = "700 20px 'Chakra Petch'"; let ok = false; try { ok = !document.fonts || document.fonts.check(F, t); } catch (e) {} const M = this.nkM || (this.nkM = {}), k = (ok ? '1' : '0') + t; if (M[k] !== undefined) return M[k];
  let w = t.length * 12; try { const c = this.nkC || (this.nkC = document.createElement('canvas').getContext('2d')); c.font = F + ', sans-serif'; w = c.measureText(t).width; } catch (e) {} return (M[k] = w); }
cdFit_(v, p, bs, fr, t, cal) { const W = (typeof window !== 'undefined' && window.__W) || 390, C = fr ? 127 : 110, n = ['s', 'v', 'y', 't', 'w', 'u'].filter(c => bs.indexOf(c) >= 0).length, b = n * 22 + (bs.indexOf('p') >= 0 ? 32 : 0), av = W - 42 - C - 14, w = this.nkW_(t || ' ') / 20 + 0.2, inl = b > 0 && (av - b - 2) / w >= 17, fs = Math.max(14, Math.min(22, (av - (inl ? b + 2 : 0)) / w));
  v[p + 'Fs'] = (Math.floor(fs * 2) / 2) + 'px'; v[p + 'BiD'] = inl ? 'flex' : 'none'; v[p + 'BuD'] = b && !inl ? 'flex' : 'none'; v[p + 'CdC'] = C + 'px'; v[p + 'CdX'] = fr ? '27px' : '16px'; v[p + 'CdY'] = fr ? '-25px' : '-20px'; v[p + 'CdH'] = b && !inl && /[fqwu]/.test(bs) ? '90px' : '80px'; v[p + 'CdT'] = b && !inl ? '-28px' : '-25px'; }
"""
RENDER_FN = RENDER_FN + r"""
cardVals(s) { const v = {}, my = s.phase === 5 ? s.mySt || '' : '', MC = s.phase === 5 ? s.myClan : null, r = String(s.pf || ''), R = r ? this.frP_(r) : null, f0 = s.fEq >= 0, f1 = !!R && R.fr >= 0;
  this.cdFit_(v, 'my', my, f0, (MC ? '[' + MC.tag + '] ' : '') + (s.nick || s.nickT || ''));
  this.cdFit_(v, 'pf', R ? this.stMap_(s)[R.nick] || '' : '', f1, R ? (R.tag ? '[' + R.tag + '] ' : '') + R.nick : '');
  /* a frame lies on the avatar's edge (27.12): under it the avatar has no ring of its own and small corners */
  const box = (p, i) => { v[p + 'AvR'] = this.fr_(i, @AV@, 18); v[p + 'AvB'] = i >= 0 ? '0' : '3px solid #FF5500'; v[p + 'AvS'] = i >= 0 ? 'none' : '0 0 0 4px #141416'; }; box('my', f0 ? s.fEq : -1); box('pf', f1 ? R.fr : -1);
  let g = this.fg(f0 ? s.fEq : 0, @AV@); v.frL = g[0]; v.frT = g[1]; v.frW = g[2]; g = this.fg(f1 ? R.fr : 0, @AV@); v.pfFrL = g[0]; v.pfFrT = g[1]; v.pfFrW = g[2];
  v.stTop = '@TOP@px'; return v; }
""".replace('@AV@', str(CD_AV)).replace('@TOP@', str(76 + CD_BAN + CD_BODY + 2 + 12))
RENDER_ADD = RENDER_ADD + " ...this.cardVals(s),"

def CARD_PATCH(s):
    def cut(i):  # the <div> that starts at i, whole
        d = 0
        for t in _bre0.finditer(r'<(/?)div\b[^>]*>', s[i:]):
            d += -1 if t[1] else 1
            if d == 0: return s[i:i + t.end()]
    def card(s, p, ban, row0, row1, av_in, col0, nick_fs, lvl0):
        """one card: p = prefix of the holes"""
        def sub(x, a, b, n=1):
            assert x.count(a) == n, (p, a[:90], x.count(a)); return x.replace(a, b)
        r = s.index(row0); b0 = s.rindex(ban, 0, r); chips = s[s.index('<div style="display: {{%sRD}}; align-items: center; gap: 3px; margin-top:' % p, r):]; chips = chips[:chips.index('</div>') + 6]
        # banner: the picture in full, a short fade at the bottom
        B = s[b0:r]; B2 = _bre0.sub(r'^<div style="height: \d+px;', '<div style="height: %dpx;' % CD_BAN, B)
        B2, n = _bre0.subn(r'width: 100%; height: 1[23]\d?px; object-fit: cover;', 'width: 100%; height: 100%; object-fit: cover;', B2); assert n == 1, n
        B2, n = _bre0.subn(r' -webkit-mask-image: linear-gradient\([^;]*; mask-image: linear-gradient\([^;]*;', '', B2); assert n == 1, n
        B2, n = _bre0.subn(r'<div style="position: absolute; left: 0; right: 0; bottom: (?:0|-1px); height: \d+px; background: linear-gradient\(180deg, rgba\(20,20,22,0\), #141416(?: 88%)?\)"></div>', '<div style="position: absolute; left: 0; right: 0; bottom: -1px; height: 58px; background: linear-gradient(180deg, rgba(20,20,22,0), rgba(20,20,22,0.72) 55%, #141416 96%)"></div>', B2); assert n == 1, n
        s = s[:b0] + B2 + s[r:]; r = s.index(row0); i = s.index(chips, r); s = s[:i] + chips.replace('margin-top: %s' % _bre0.search(r'margin-top: (\w+)"', chips)[1], 'margin-top: 4px', 1) + s[i + len(chips):]
        e = s.index(lvl0, r); X = s[r:e]
        X = sub(X, row0, row1)
        X = sub(X, '<div style="position: relative; width: 88px; height: 88px; flex-shrink: 0">', '<div style="position: absolute; left: {{%sCdX}}; top: {{%sCdY}}; width: %dpx; height: %dpx; transition: left 0.3s ease, top 0.3s ease">' % (p, p, CD_AV, CD_AV))
        X = sub(X, 'width: 88px; height: 88px; box-sizing: border-box; border-radius: 20px;', 'width: %dpx; height: %dpx; box-sizing: border-box; border-radius: {{%sAvR}};' % (CD_AV, CD_AV, p))
        X = sub(X, 'border: 3px solid %s; overflow: hidden; box-shadow: 0 0 0 4px #141416' % ('{{avBd}}' if p == 'my' else '#FF5500'), 'border: {{%sAvB}}; overflow: hidden; box-shadow: {{%sAvS}}' % (p, p))
        for a, b in av_in: X = sub(X, a, b)
        X = sub(X, col0, '<div style="position: absolute; left: {{%sCdC}}; right: 14px; top: {{%sCdT}}; display: flex; flex-direction: column; gap: 2px; transition: left 0.3s ease">' % (p, p))
        X = sub(X, nick_fs, "font-family: 'Chakra Petch', sans-serif; font-size: {{%sFs}}; line-height: 26px; font-weight: 700; color: #FFFFFF;" % p)
        s = s[:r] + X + s[e:]
        return s, r
    # my card
    s, r = card(s, 'my', '<div style="height: 98px; position: relative; overflow: hidden; background: radial-gradient(circle at 85% 15%, rgba(255,85,0,0.55)',
        '<div style="position: relative; display: flex; align-items: flex-end; gap: {{avGap}}; padding: 0 12px 12px {{avPL}}; margin-top: -48px; transition: padding 0.3s ease, gap 0.3s ease">',
        '<div style="position: relative; height: %dpx"><div aria-hidden="true" style="position: absolute; left: 0; right: 0; top: -2px; height: 4px; background: #141416"></div>' % CD_BODY, [('width: 74px; height: 74px; mix-blend-mode', 'width: 68px; height: 68px; mix-blend-mode'), ('font-size: 50px; font-weight: 700; line-height: 1;', 'font-size: 45px; font-weight: 700; line-height: 1;')],
        '<div style="flex-grow: 1; min-width: 0; align-self: flex-start; display: flex; flex-direction: column; gap: 2px; padding-top: 53px">',
        "font-family: 'Chakra Petch', sans-serif; font-size: 22px; line-height: 1.15; font-weight: 700; color: #FFFFFF;", '<div style="opacity: {{metaOp}}; transform: scale({{badgeSc}});')
    def one(a, b, i=0):
        nonlocal s
        k = s.index(a, i); assert k - i < 40000 or i == 0, a[:60]; s = s[:k] + b + s[k + len(a):]
    _abs = 'position: absolute; right: 7px; bottom: 7px; '
    one('<div style="opacity: {{metaOp}}; transform: scale({{badgeSc}});', '<div style="' + _abs + 'opacity: {{metaOp}}; transform: scale({{badgeSc}});', r)
    # the ID row stops before the level badge; «скопирован» covers it for a moment
    one('<div style="display: flex; align-items: center; gap: 2px; font-size: 12px; letter-spacing: 0.5px; color: #8E8E95; white-space: nowrap; overflow: hidden; opacity: {{metaOp}};', '<div style="position: relative; align-self: flex-start; max-width: calc(100% - 62px); display: flex; align-items: center; gap: 2px; font-size: 12.5px; letter-spacing: 0.5px; color: #A8A8AE; white-space: nowrap; overflow: hidden; opacity: {{metaOp}};', r)
    one('<span style="margin-left: 2px; color: #2BD46A; opacity: {{copiedOp}}; transition: opacity 0.3s ease">скопирован</span>', '<span style="position: absolute; inset: 0; display: flex; align-items: center; background: #141416; color: #2BD46A; pointer-events: none; opacity: {{copiedOp}}; transition: opacity 0.3s ease">ID скопирован</span>', r)
    # calibration and level: 48 px
    for a, b in [('gap: 2px; flex-shrink: 0; width: 80px">\n<div style="position: relative; width: 64px; height: 64px">', 'gap: 1px; flex-shrink: 0; width: 70px">\n<div style="position: relative; width: 44px; height: 44px">'), ('style="display: block; width: 64px; height: 64px; object-fit: contain; transform: scale(0.94)"', 'style="display: block; width: 44px; height: 44px; object-fit: contain; transform: scale(1.04)"'),
                 ('font-size: 10px; font-weight: 800; letter-spacing: 0.2px; color: #A8A8AE; margin-top: 4px">КАЛИБРОВКА', 'font-size: 9px; font-weight: 800; letter-spacing: 0.1px; color: #A8A8AE; margin-top: 5px">КАЛИБРОВКА'),
                 ('gap: 2px; flex-shrink: 0; width: 80px"><div style="position: relative; width: 54px; height: 54px; flex-shrink: 0">', 'gap: 1px; flex-shrink: 0; width: 70px"><div style="position: relative; width: 45px; height: 45px; flex-shrink: 0">'), ('<svg width="54" height="54"', '<svg width="45" height="45"')]: one(a, b, r)
    # another player's page
    s, r = card(s, 'pf', '<div style="height: 110px; position: relative; overflow: hidden; background: radial-gradient(circle at 85% 15%, rgba(255,85,0,0.55)',
        '<div style="position: relative; display: flex; align-items: flex-end; gap: {{pfGap}}; padding: 0 12px {{pfCPb}} {{pfPL}}; margin-top: {{pfCMt}}">',
        '<div style="position: relative; height: {{pfCdH}}"><div aria-hidden="true" style="position: absolute; left: 0; right: 0; top: -2px; height: 4px; background: #141416"></div>', [('width: 69px; height: 69px;', 'width: 63px; height: 63px;'), ('font-size: 46px; font-weight: 700; line-height: 1;', 'font-size: 42px; font-weight: 700; line-height: 1;')],
        '<div style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; padding-bottom: 2px">',
        "font-family: 'Chakra Petch', sans-serif; font-size: 21px; font-weight: 700; color: #FFFFFF;", '<div role="img" aria-label="{{pfLvA}}" style="')
    one('<div role="img" aria-label="{{pfLvA}}" style="display: flex; flex-direction: column; align-items: center; gap: 2px; flex-shrink: 0; width: 72px"><div style="position: relative; width: 64px; height: 64px; flex-shrink: 0">', '<div role="img" aria-label="{{pfLvA}}" style="' + _abs + 'display: flex; flex-direction: column; align-items: center; gap: 1px; width: 70px"><div style="position: relative; width: 45px; height: 45px; flex-shrink: 0">', r)
    one('<svg width="64" height="64"', '<svg width="45" height="45"', r)
    one('letter-spacing: 0.5px; color: #8E8E95; white-space: nowrap">ID {{pfId}}', 'letter-spacing: 0.5px; color: #A8A8AE; white-space: nowrap; max-width: calc(100% - 62px); overflow: hidden">ID {{pfId}}', r)
    one('aria-label="Скопировать ID" style="width: 32px; height: 28px;', 'aria-label="Скопировать ID" style="width: 30px; height: 22px;', r)
    one('gap: 6px; font-size: 12px; color: {{pfStC}}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{pfSt}}</div>', 'gap: 6px; font-size: 11px; line-height: 14px; max-width: calc(100% - 58px); color: {{pfStC}}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{pfSt}}</div>', r)
    one('letter-spacing: 0.2px; color: #A8A8AE; margin-top: 2px">{{pfLvL}}', 'letter-spacing: 0; font-size: 9.5px; color: #A8A8AE; margin-top: 4px">{{pfLvL}}', r)
    # the try-on card: the banner no longer sticks out under its fade
    a = '<div style="position: relative; height: 92px; background: linear-gradient(135deg, #2A1206, #0F0F11 70%)">'; assert s.count(a) == 2, s.count(a)
    s = s.replace(a, a.replace('height: 92px;', 'height: 92px; overflow: hidden;'))
    # no hairline of the picture at the banner's lower edge (seen on phones with a fractional scale): a strip of the card's colour covers the seam
    a = '<div style="position: relative; z-index: 1; display: flex; align-items: flex-end; gap: 24px;'; assert s.count(a) == 2, s.count(a)
    s = s.replace(a, '<div aria-hidden="true" style="position: absolute; left: 0; right: 0; top: 90px; height: 4px; background: #121214"></div>' + a)
    a = '<div style="display: flex; align-items: flex-end; gap: {{peGp}}; padding: 0 16px {{pePb}} {{pePl}};'; assert s.count(a) == 1, s.count(a)
    return s.replace(a, '<div aria-hidden="true" style="position: absolute; left: 0; right: 0; top: 126px; height: 4px; background: #141416"></div>' + a)
import re as _bre0
# Match rows on my and another player's profile (owner's reference, 25.12): every match is its own plate, the map shows faintly on the left.
JS_ADD = JS_ADD + "\nmMap_(n) { return this.MEMPIMG[n] || ''; }\n"
_mr_n = 0
def _mr_sub(t):
    global _mr_n
    t, n = _bre0.subn(r"v\[(k|pre|p) \+ 'Map'\] = ([^;]+);", r"v[\1 + 'Map'] = \2; v[\1 + 'Mi'] = this.mMap_(v[\1 + 'Map']);", t); _mr_n += n; return t
RENDER_FN = _mr_sub(RENDER_FN); JS_ADD = _mr_sub(JS_ADD); assert _mr_n == 4, _mr_n
def MATCH_ROWS(s):
    s, n = _bre0.subn(r'<div style="display: \{\{((?:mm|pm)\d)D\}\}; align-items: center; gap: 12px; padding: 12px 14px; (?:border-top: [^"]*)?">', lambda m: '<div style="display: {{%sD}}; position: relative; isolation: isolate; overflow: hidden; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 20px; background: linear-gradient(180deg, #1D1D20, #151517); border: 1px solid rgba(255,255,255,0.11); box-sizing: border-box"><img src="{{%sMi}}" alt="" aria-hidden="true" style="position: absolute; z-index: -1; left: 0; top: 0; width: 72%%; height: 100%%; object-fit: cover; opacity: 0.26; pointer-events: none; -webkit-mask-image: linear-gradient(90deg, #000 15%%, transparent); mask-image: linear-gradient(90deg, #000 15%%, transparent)">' % (m[1], m[1]), s); assert n == 10, n
    s, n = _bre0.subn(r'color: rgba\(255,255,255,0\.45\)(">\{\{(?:mm|pm)\dKd\}\})', r'color: rgba(255,255,255,0.6)\1', s); assert n == 10, n
    for h in ('meMD', 'pfMD'):  # the common panel becomes a plain column
        s, n = _bre0.subn(r'<div style="(?=[^"]*display: \{\{%s\}\})[^"]*">' % h, '<div style="display: {{%s}}; flex-direction: column; gap: 8px">' % h, s); assert n == 1, (h, n)
    return s

# «Я прочитал и принимаю правила»: our own button instead of the phone's native checkbox (25.12: it did not react in Telegram on some phones)
RENDER_FN = RENDER_FN + r"""
accVals(s) { const a = !!s.accepted; return { acChk: a ? 'true' : 'false', acBx: a ? '#FF5500' : 'rgba(255,255,255,0.06)', acBd: a ? '#FF5500' : 'rgba(255,255,255,0.45)', acOk: a ? '1' : '0' }; }
"""
RENDER_ADD = RENDER_ADD + " ...this.accVals(s),"
def ACCEPT_BTN(s):
    s, n = _bre0.subn(r'<label style="[^"]*"><input type="checkbox" checked="\{\{accepted\}\}"[^>]*>Я прочитал и принимаю правила</label>', '<button type="button" role="checkbox" aria-checked="{{acChk}}" onClick="{{toggleAccept}}" style="display: flex; align-items: center; gap: 12px; width: 100%; min-height: 50px; padding: 0 4px; border: 0; background: transparent; font-family: inherit; font-size: 15px; color: #E6E6EA; text-align: left; touch-action: manipulation"><span style="width: 26px; height: 26px; box-sizing: border-box; border-radius: 8px; border: 2px solid {{acBd}}; background: {{acBx}}; flex-shrink: 0; display: flex; align-items: center; justify-content: center; pointer-events: none"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" style="opacity: {{acOk}}"><path d="M4.5 12.5l5 5L19.5 7" fill="none" stroke="#0B0B0C" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"></path></svg></span><span style="pointer-events: none">Я прочитал и принимаю правила</span></button>', s); assert n == 1, n
    # the real cause: on lower phones an invisible text block of a later step lay over the checkbox and took the taps; text blocks of the welcome steps never catch them
    for h in ('faceOp', 'tagOp', 'typeOp', 'barsOp', 'p2Op'):
        m = [x for x in _bre0.finditer(r'<div style="position: absolute;[^"]*opacity: \{\{%s\}\}[^"]*">' % h, s)]; assert len(m) == 1, (h, len(m)); i = m[0].start(); d = 0
        for t in _bre0.finditer(r'<(/?)div\b[^>]*>', s[i:]):
            d += -1 if t[1] else 1
            if d == 0: break
        assert 'onClick' not in s[i:i + t.end()] and '<input' not in s[i:i + t.end()], h
        s = s[:i] + '<div style="pointer-events: none; ' + s[i + len('<div style="'):]
    a = "toggleAccept = () => { this.click(); this.setState({ accepted: !this.state.accepted }); };"; assert s.count(a) == 1
    return s.replace(a, "toggleAccept = () => { this.setState({ accepted: !this.state.accepted }); try { this.click(); } catch (e) {} };")
