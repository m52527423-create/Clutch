# «Все матчи на карте» (28.12, the owner's reference: a map tile on the profile opens the page with every match played on it).
# The picture of the map with the nick, the strip of totals, a plate per match: result, side, number, date, K/A/D, K/D, ELO; the match's MVP
# has a bright left edge and a badge. Mine and other players', both leagues. Exec'd after audit2_ui.py; the tiles are in me_profile.py;
# MAPS_PATCH (after QUAL_PATCH) puts them on another player's page.
MZ_CT = '<svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l8 3v6c0 5.2-3.3 9.2-8 11-4.7-1.8-8-5.8-8-11V5z" fill="#FFFFFF"></path><path d="M12 7.2l1.4 2.9 3.2.4-2.3 2.2.6 3.2L12 14.4l-2.9 1.5.6-3.2-2.3-2.2 3.2-.4z" fill="#17171A"></path></svg>'
MZ_T = '<svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="14.5" r="7.5" fill="#FFFFFF"></circle><path d="M14.6 6.6l2.8 2.8" stroke="#FFFFFF" stroke-width="4.4" stroke-linecap="round"></path><path d="M17.6 6.2c.8-1.8 2-2.6 4-2.6" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"></path></svg>'
MZ_CR = '<svg width="11" height="11" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z" fill="#0B0B0C"></path></svg>'
MZ_ROW = f'''<button type="button" onClick="{H("m.go")}" style="position: relative; isolation: isolate; overflow: hidden; display: flex; align-items: center; gap: 11px; width: 100%; min-height: 66px; padding: 10px 14px 10px {H("m.pl")}; border-radius: 22px; background: linear-gradient(180deg, #1D1D20, #151517); border: 1px solid {H("m.bd")}; border-left: {H("m.bl")}; box-shadow: {H("m.sh")}; box-sizing: border-box; text-align: left; font-family: inherit; color: inherit"><img src="{H("mzI")}" alt="" aria-hidden="true" style="position: absolute; z-index: -1; left: 0; top: 0; width: 62%; height: 100%; object-fit: cover; opacity: 0.2; pointer-events: none; -webkit-mask-image: linear-gradient(90deg, #000 15%, transparent); mask-image: linear-gradient(90deg, #000 15%, transparent)">
<span style="width: 38px; height: 38px; border-radius: 12px; border: 2px solid {H("m.rb")}; background: {H("m.rg")}; box-sizing: border-box; display: flex; align-items: center; justify-content: center; {MF}; font-size: 17px; font-weight: 700; color: {H("m.rc")}; flex-shrink: 0">{H("m.r")}</span>
<span style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 4px"><span style="display: flex; align-items: center; gap: 8px; min-width: 0"><span style="{MF}; font-size: 15.5px; line-height: 1.2; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("mzT")}</span><span style="display: {H("m.mvp")}; align-items: center; gap: 4px; height: 18px; padding: 0 8px; border-radius: 9px; background: linear-gradient(180deg, #FF7A33, #FF5500); {MF}; font-size: 10.5px; font-weight: 700; letter-spacing: 0.8px; color: #0B0B0C; flex-shrink: 0">{MZ_CR}MVP</span></span>
<span style="display: flex; align-items: center; gap: 5px; min-width: 0; font-size: 11.5px; line-height: 1.2; color: rgba(255,255,255,0.6); white-space: nowrap"><span style="display: {H("m.ct")}; line-height: 0; flex-shrink: 0">{MZ_CT}</span><span style="display: {H("m.tt")}; line-height: 0; flex-shrink: 0">{MZ_T}</span><span style="min-width: 0; overflow: hidden; text-overflow: ellipsis">{H("m.s")}</span></span></span>
<span style="display: flex; flex-direction: column; align-items: flex-end; gap: 4px; flex-shrink: 0"><span style="{MF}; font-size: 15.5px; line-height: 1.2; font-weight: 700; color: #FFFFFF">{H("m.a")}</span><span style="font-size: 11.5px; line-height: 1.2; color: rgba(255,255,255,0.6)">{H("m.b")}</span></span>
<span style="min-width: 38px; {MF}; font-size: 16px; font-weight: 700; text-align: right; color: {H("m.ec")}; flex-shrink: 0">{H("m.e")}</span></button>'''

def _mz_sum(lab, val, col="mzWc"):
    c = H(col) if col else "#FFFFFF"
    return f'<span style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 6px"><span style="{MF}; font-size: 10.5px; font-weight: 700; letter-spacing: 0.6px; color: rgba(255,255,255,0.55); white-space: nowrap">{lab}</span><span style="{MF}; font-size: 17.5px; line-height: 1; font-weight: 700; color: {c}; white-space: nowrap">{val}</span></span>'

MZ = overlay("mzX", "mzPe", 59, hdr2("Матчи на карте", "mzSub", "mzClose") + f'''
<div style="position: relative; isolation: isolate; overflow: hidden; flex-shrink: 0; height: 156px; border-radius: 24px; border: 1px solid rgba(255,255,255,0.12); background: #121214; box-sizing: border-box; display: flex; flex-direction: column; justify-content: flex-end; gap: 4px; padding: 16px 18px"><img src="{H("mzI")}" alt="" aria-hidden="true" style="position: absolute; z-index: -2; inset: 0; width: 100%; height: 100%; object-fit: cover"><span aria-hidden="true" style="position: absolute; z-index: -1; inset: 0; background: linear-gradient(180deg, rgba(11,11,12,0.10) 20%, rgba(11,11,12,0.86))"></span>
<span style="{MF}; font-size: 12.5px; font-weight: 700; letter-spacing: 1px; color: rgba(255,255,255,0.78); white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("mzH")}</span><span style="{MR}; font-size: 34px; line-height: 1.05; letter-spacing: 0.5px; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("mzU")}</span></div>
<div style="display: {H("mzSD")}; gap: 4px; padding: 14px 8px; border-radius: 20px; {MGL}">{_mz_sum("МАТЧЕЙ", H("mzS0"), "")}{_mz_sum("W / L", f'<span style="color: #2BD46A">{H("mzS1")}</span><span style="color: rgba(255,255,255,0.45)">/</span><span style="color: #FF6B72">{H("mzS2")}</span>', "")}{_mz_sum("ВИНРЕЙТ", H("mzS3"))}{_mz_sum("K/D", H("mzS4"), "")}{_mz_sum("ELO", H("mzS5"), "mzEc")}</div>
<div style="display: flex; flex-direction: column; gap: 8px"><sc-for list="{H("mzL")}" as="m">{MZ_ROW}</sc-for></div>
<div style="display: {H("mzED")}; flex-direction: column; align-items: center; gap: 8px; padding: 50px 20px; text-align: center">{ico(A_CLOCK, 44, "rgba(255,255,255,0.25)", 1.6)}<span style="{MF}; font-size: 17px; font-weight: 700; color: rgba(255,255,255,0.65)">{H("mzET")}</span><span style="font-size: 13px; line-height: 1.5; color: rgba(255,255,255,0.45)">{H("mzES")}</span></div>
<button type="button" onClick="{H("mzMoreGo")}" style="display: {H("mzMoreD")}; {BTN2}; height: 50px; width: 100%">{H("mzMoreT")}</button>''')
assert OVERLAYS.count("\n" + MP) == 1
OVERLAYS = OVERLAYS.replace("\n" + MP, "\n" + MZ + "\n" + MP, 1)  # under the page of one match: a tap on a row opens that one over it

STATE_ADD = STATE_ADD + " mz: '', mzK: '', mzLg: '', mzL: null, mzR: null, mzM: false,"
_aw("ptF: '', mh: '', mp: 0,", "ptF: '', mh: '', mz: '', mp: 0,")
_aw("['mp', this.mpClose], ['mh', this.mhClose],", "['mp', this.mpClose], ['mz', this.mzClose], ['mh', this.mhClose],")
_aw("['mh', 'mhLg', 'mhL', 'mhM', 'mhN', 'mp', 'mpR', 'nt'].forEach", "['mh', 'mhLg', 'mhL', 'mhM', 'mhN', 'mz', 'mzK', 'mzLg', 'mzL', 'mzR', 'mzM', 'mp', 'mpR', 'nt'].forEach")
_aw("if (s.mp || s.mh || s.nt || s.pf || s.ap || s.pts) (this.pfS_", "if (s.mp || s.mh || s.mz || s.nt || s.pf || s.ap || s.pts) (this.pfS_")
_aw("pfBl: false, mp: 0, mh: '', nt: false, ap: false, pts: '' });", "pfBl: false, mp: 0, mh: '', mz: '', nt: false, ap: false, pts: '' });")
_aw("ppg: { key: k, hist: r.hist || [], avg: r.avg, q: r.q", "ppg: { key: k, hist: r.hist || [], avg: r.avg, maps: r.maps || [], q: r.q")

JS_ADD = JS_ADD + r"""
/* ---------- every match on one map ---------- */
mzOpen_(k, lg, map) { this.click(); this.swipe(); this.setState({ mz: map, mzK: k, mzLg: lg, mzL: null, mzR: null, mzM: false }); this.mzLoad_(k, lg, map, 0); }
mzLoad_(k, lg, map, before) { const t = this.mzT_ = (this.mzT_ || 0) + 1; this.srv_('mapmatches?key=' + (k === 'me' ? '' : k) + '&lg=' + lg + '&map=' + encodeURIComponent(map) + '&before=' + before).then(r => { if (t !== this.mzT_) return; if (!r || !r.ok) { this.setState({ mzL: before ? this.state.mzL : false }); if (before) this.showToast('Не получилось загрузить'); return; }
  this.setState({ mzL: (before ? this.state.mzL || [] : []).concat(r.list || []), mzR: { nick: r.nick, sum: r.sum }, mzM: !!r.more }); }); }
mzMoreGo = () => { const s = this.state, L = s.mzL; if (L === false) { this.setState({ mzL: null }); this.mzLoad_(s.mzK, s.mzLg, s.mz, 0); return; } if (!L || !L.length) return; this.click(); this.mzLoad_(s.mzK, s.mzLg, s.mz, L[L.length - 1].id); };
mzClose = () => { this.click(); this.swipe(); this.setState({ mz: '' }); };
"""
RENDER_FN = RENDER_FN + r"""
mapVals(s) { const v = {}, open = !!s.mz, R = s.mzR, S = R && R.sum, L = s.mzL, mine = s.mzK === 'me', q = s.mzLg === 'q'; if (open) this.mzLast_ = s.mz; const map = this.mzLast_ || '';
  const r = String(s.pf || ''), G = r && s.ppg && s.ppg.key === r ? s.ppg : null, pq = !!(G && G.q && s.pfq === r); Object.assign(v, this.mapTiles_(G ? (pq ? G.q.maps : G.maps) || [] : [], 'pmp', 'pfMpD', 'pfMpN', r, pq ? 'q' : ''));
  v.mzX = open ? '0%' : '100%'; v.mzPe = open ? 'auto' : 'none'; v.mzClose = this.mzClose; const nick = R ? R.nick : !s.mzK ? '' : mine ? s.nick || '' : this.frP_(s.mzK).nick;
  v.mzSub = nick + (q ? ' · лига QUAL' : ''); v.mzT = map; v.mzU = map.toUpperCase(); v.mzI = this.mMap_(map); v.mzH = nick + ' · ВСЕ МАТЧИ НА КАРТЕ';
  const G2 = '#2BD46A', R2 = '#FF6B72', sg = (e) => (e > 0 ? '+' : e < 0 ? '−' : '') + Math.abs(e), wr = S && S.n ? Math.round(S.w / S.n * 100) : 0; v.mzSD = S && S.n ? 'flex' : 'none';
  v.mzS0 = S ? String(S.n) : ''; v.mzS1 = S ? String(S.w) : ''; v.mzS2 = S ? String(S.n - S.w) : ''; v.mzS3 = wr + '%'; v.mzWc = wr >= 50 ? G2 : R2; v.mzS4 = S ? (S.k / Math.max(1, S.d)).toFixed(2) : ''; const e = S ? S.elo : null; v.mzS5 = e == null ? '—' : sg(e); v.mzEc = e == null || !e ? '#FFFFFF' : e > 0 ? G2 : R2;
  const p2 = (x) => String(x).padStart(2, '0'), Y = new Date().getFullYear();
  v.mzL = (L || []).map(m => { const d = new Date(m.at), side = m.side === 'ct' ? 'CT' : m.side === 't' ? 'T' : '', D = m.delta;
    return { go: () => this.mpOpen_(m.id), r: m.win ? 'W' : 'L', rc: m.win ? G2 : R2, rb: m.win ? 'rgba(43,212,106,0.55)' : 'rgba(255,107,114,0.45)', rg: m.win ? 'rgba(43,212,106,0.10)' : 'rgba(255,107,114,0.10)', bd: m.mvp ? 'rgba(255,122,51,0.34)' : 'rgba(255,255,255,0.11)', bl: m.mvp ? '4px solid #FF5500' : '1px solid rgba(255,255,255,0.11)', pl: m.mvp ? '9px' : '12px', sh: m.mvp ? '0 0 18px rgba(255,85,0,0.16)' : 'none',
      mvp: m.mvp ? 'inline-flex' : 'none', ct: side === 'CT' ? 'block' : 'none', tt: side === 'T' ? 'block' : 'none', s: (side ? side + ' · ' : '') + '#' + m.id + ' · ' + p2(d.getDate()) + '.' + p2(d.getMonth() + 1) + (d.getFullYear() === Y ? '' : '.' + String(d.getFullYear()).slice(2)) + ' ' + p2(d.getHours()) + ':' + p2(d.getMinutes()),
      a: m.k + '/' + m.a + '/' + m.d, b: 'K/D ' + (m.k / Math.max(1, m.d)).toFixed(2), e: D == null ? (m.win ? '+?' : '−?') : sg(D), ec: D == null ? (m.win ? G2 : R2) : D > 0 ? G2 : D < 0 ? R2 : '#FFFFFF' }; });
  v.mzED = L && L.length ? 'none' : 'flex'; v.mzET = L === false ? 'Не получилось загрузить' : L === null ? 'Загружаем матчи…' : 'Матчей на этой карте нет'; v.mzES = L === false ? 'Проверь интернет и попробуй ещё раз' : '';
  v.mzMoreGo = this.mzMoreGo; v.mzMoreD = s.mzM || L === false ? 'block' : 'none'; v.mzMoreT = L === false ? 'ПОВТОРИТЬ' : 'ПОКАЗАТЬ ЕЩЁ';
  return v; }
"""
RENDER_ADD = RENDER_ADD + " ...this.mapVals(s),"

# demo answers for the canvas
_d = "srv_(path, body) {\n"; assert JS_ADD.count(_d) == 1
JS_ADD = JS_ADD.replace(_d, _d + r"""  if (path.indexOf('mapmatches') === 0) { const now = Date.now(), L = [[1, 'ct', 20, 2, 6, 23, 1], [0, 't', 15, 2, 16, -25, 0], [1, 'ct', 23, 6, 11, 23, 1], [1, 'ct', 16, 1, 16, 20, 0], [1, 't', 23, 2, 14, 38, 1], [1, 't', 23, 6, 15, 0, 0], [1, 'ct', 22, 2, 15, 35, 0]].map((x, i) => ({ id: 5207 - i * 129, side: x[1], win: !!x[0], k: x[2], a: x[3], d: x[4], delta: x[5], mvp: !!x[6], at: now - (i * 2.6 + 0.4) * 864e5 })), S = (f) => L.reduce((a, m) => a + f(m), 0);
    return new Promise(r => setTimeout(() => r({ ok: true, nick: this.state.nick || 'ke1ze_new', sum: { n: L.length, w: S(m => m.win ? 1 : 0), k: S(m => m.k), a: S(m => m.a), d: S(m => m.d), elo: S(m => m.delta) }, list: L, more: false }), 250)); }
""", 1)

def MAPS_PATCH(s):
    assert s.count('display: {{pfMD}};') == 1
    i = s.rindex('<div style="display: flex; align-items: center; justify-content: space-between">', 0, s.rindex('>Последние матчи</span>', 0, s.index('display: {{pfMD}};')))
    return s[:i] + _me_maps("pfMpD", "pfMpN", "pmp") + '\n' + s[i:]
