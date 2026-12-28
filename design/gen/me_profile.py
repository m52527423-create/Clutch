# Own profile tab with real numbers: calibration N/10 or level + ELO, stats, last matches.
# Exec'd at the end of friends_ui.py (inside the PZ namespace). The markup of the profile tab lives in
# build_app.py's page `s`, so build_app calls ME_PATCH(s) after it is assembled.
import re as _mre

ME_LVF = [0, 501, 751, 901, 1051, 1201, 1351, 1531, 1751, 2001]  # same as src/elo.ts


def _me_level_badge():
    hexb = fu_level("meh", 54).replace("fuhb", "mehb")
    return (f'<div role="img" aria-label="{H("meLvA")}" style="display: {H("meLvD")}; flex-direction: column; align-items: center; gap: 2px; flex-shrink: 0; width: 80px">'
            f'{hexb}<span style="{FC}; font-size: 11px; font-weight: 700; letter-spacing: 0.4px; color: {H("mehMd")}; margin-top: 4px">{H("meElo")} ELO</span></div>')


def _me_match(j):
    row = fu_match(j).replace("{{pm" + str(j), "{{mm" + str(j))
    return row.replace('<div style="display: flex; align-items: center; gap: 12px; padding: 12px 14px;',
                       f'<div style="display: {H("mm" + str(j) + "D")}; align-items: center; gap: 12px; padding: 12px 14px;', 1)


def ME_PATCH(s):
    # 1) badge in the header card
    a = s.index('aria-label="Калибровка: сыграно 0 из 10"')
    s = s[:a] + s[a:].replace('style="display: flex; flex-direction: column; align-items: center; gap: 2px; flex-shrink: 0; width: 80px">',
                               f'style="display: {H("meCalD")}; flex-direction: column; align-items: center; gap: 2px; flex-shrink: 0; width: 80px">', 1)
    a = s.index('aria-label="Калибровка: сыграно 0 из 10"')
    b = s.index('>0/10</span>', a)
    s = s[:b] + f'>{H("meCalN")}</span>' + s[b + len('>0/10</span>'):]
    end_tag = 'КАЛИБРОВКА</span></div>'
    e = s.index(end_tag, b) + len(end_tag)
    s = s[:e] + _me_level_badge() + s[e:]
    s = s.replace('aria-label="Калибровка: сыграно 0 из 10"', f'aria-label="Калибровка: сыграно {H("mePl")} из 10"', 1)

    # 2) calibration block -> shown while calibrating; ELO block otherwise
    k = s.index('letter-spacing: 1px; color: #FFFFFF">КАЛИБРОВКА</span>')
    st = s.rindex('<div style="', 0, k)          # header row
    box = s.rindex('<div style="', 0, st)        # glass box
    box_style = s[box:s.index('">', box)]
    glass = box_style[len('<div style="'):].split('padding:')[0].strip().rstrip(';')
    s = s[:box] + box_style.replace('display: flex', f'display: {H("meCalD")}', 1) + s[box + len(box_style):]
    k = s.index('>0 / 10</span>', box)
    s = s[:k] + f'>{H("meCalN2")}</span>' + s[k + len('>0 / 10</span>'):]
    seg = 'background: rgba(255,255,255,0.10)"></span>'
    pos = k
    for i in range(10):
        pos = s.index(seg, pos)
        rep = f'background: {H("meSg" + str(i))}"></span>'
        s = s[:pos] + rep + s[pos + len(seg):]
        pos += len(rep)
    tail = 'Сыграй 10 матчей — и получишь свой уровень и ELO</div>\n</div>'
    t = s.index(tail, pos) + len(tail)
    elo_box = f'''<div style="{glass}; padding: 14px 16px; display: {H("meLvD")}; flex-direction: column; gap: 10px">
<div style="display: flex; align-items: flex-end; justify-content: space-between"><div style="display: flex; align-items: baseline; gap: 8px"><span style="{FC}; font-size: 30px; font-weight: 700; line-height: 1; color: #FFFFFF">{H("meElo")}</span><span style="{FC}; font-size: 13px; font-weight: 700; letter-spacing: 1px; color: {H("mehMd")}">ELO</span></div><span style="{FC}; font-size: 14px; font-weight: 700; color: {H("mehMd")}">{H("meLvT")}</span></div>
<div style="position: relative; height: 8px; border-radius: 4px; background: rgba(255,255,255,0.08); overflow: hidden"><span style="position: absolute; left: 0; top: 0; bottom: 0; width: {H("meBarW")}; border-radius: 4px; background: linear-gradient(90deg, {H("mehDk")}, {H("mehMd")}); box-shadow: 0 0 12px {H("mehGl")}; transition: width .8s cubic-bezier(.2,.9,.3,1)"></span></div>
<div style="display: flex; justify-content: space-between; font-size: 12.5px; color: #A8A8AE"><span>{H("meBarT")}</span><span style="color: {H("meLastC")}">{H("meLast")}</span></div></div>'''
    s = s[:t] + elo_box + s[t:]

    # 3) stat tiles
    # matches, winrate, AVG, K/D (owner, 27.12): the second tile was «Победы», the third «Винрейт»
    for val, lab, hole, lab2 in (("0", "Матчи", "meMt", "Матчи"), ("0", "Победы", "meWr", "Винрейт"), ("—", "Винрейт", "meAvg", "AVG"), ("—", "K/D", "meKd", "K/D")):
        old = f'>{val}</span><span style="font-size: 11px; color: #8E8E95; letter-spacing: 0.5px">{lab}</span>'
        assert old in s, lab
        s = s.replace(old, f'>{H(hole)}</span><span style="font-size: 11px; color: #8E8E95; letter-spacing: 0.5px">{lab2}</span>', 1)

    # 4) last matches: empty state or the list
    k = s.index('Матчей пока нет. Жми')
    em = s.rindex('padding: 18px 16px; display: flex; align-items: center; gap: 14px', 0, k)
    s = s[:em] + f'padding: 18px 16px; display: {H("meEmD")}; align-items: center; gap: 14px' + s[em + len('padding: 18px 16px; display: flex; align-items: center; gap: 14px'):]
    k = s.index('чтобы найти первую игру</div>\n</div>', em) + len('чтобы найти первую игру</div>\n</div>')
    lst = f'<div style="{FU_GL}; display: {H("meMD")}; flex-direction: column; padding: 2px 0">' + "".join(_me_match(j) for j in range(5)) + '</div>'
    s = s[:k] + lst + s[k:]
    return s


def RATE_PATCH(s):
    # «Твоё место» card on the rating tab: real place, ELO and level (it was a fixed demo #128 / 1650).
    i = s.index('ТВОЁ МЕСТО')
    a = s.rindex('<div style="position: relative; overflow: hidden; border-radius: 24px', 0, i)
    card = s[a:s.index('за неделю</span></div></div>', i) + len('за неделю</span></div></div>')]
    c = card
    c = c.replace('line-height: 1">128</span>', f'line-height: 1">{H("mrBg")}</span>', 1)
    c = c.replace('line-height: 0.9; color: #FFFFFF">#128</span>', f'line-height: 0.9; color: #FFFFFF">{H("mrPos")}</span>', 1)
    c = c.replace('line-height: 1; color: #FFFFFF">1650</span>', f'line-height: 1; color: #FFFFFF">{H("mrElo")}</span>', 1)
    h0 = c.index('<div style="margin-left: auto">') + len('<div style="margin-left: auto">')
    h1 = c.index('</div></div></div>\n<div style="position: relative; height: 6px', h0) + len('</div>')  # keep the closings of the slot and the row
    lvl = fu_level("mrh", 56).replace("fuhb", "mrhb")
    c = c[:h0] + (f'<div style="display: {H("mrLvD")}">{lvl}</div>'
                  f'<div style="display: {H("mrCalD")}; flex-direction: column; align-items: center">{calhex(56, "mrc")}'
                  f'<span style="margin-top: -8px; position: relative; padding: 1px 7px; border-radius: 7px; background: #141416; border: 1px solid rgba(255,85,0,0.55); {FC}; font-size: 11px; font-weight: 700; color: #FF7A33">{H("mrCalN")}</span></div>') + c[h1:]
    c = c.replace('<div style="width: 72%; height: 100%;', f'<div style="width: {H("mrBarW")}; height: 100%;', 1)
    c = c.replace('<span>до <b style="color: #FFFFFF">#127</b> осталось <b style="color: #FF9A5C">6 ELO</b></span><span style="color: #2BD46A; font-weight: 700">▲ 3 за неделю</span>',
                  f'<span>{H("mrTa")}<b style="color: #FFFFFF">{H("mrTb")}</b>{H("mrTc")}<b style="color: #FF9A5C">{H("mrTd")}</b></span><span style="color: {H("mrRC")}; font-weight: 700">{H("mrR")}</span>', 1)
    assert c.count('{{mr') >= 10, c.count('{{mr')
    return s[:a] + c + s[a + len(card):]

STATE_ADD = STATE_ADD + " meR: null,"
JS_ADD = JS_ADD + "\nLVF = " + _fj.dumps(ME_LVF) + ";\n" + r"""
lvOf_(e) { let l = 1; for (let i = 0; i < this.LVF.length; i++) if (e >= this.LVF[i]) l = i + 1; return l; }
meAgo_(t) { return this.frAgo_(t); }
"""
RENDER_FN = RENDER_FN + r"""
meVals(s) {
  const v = {}, R = s.meR || { elo: 1000, played: 0, wins: 0, kills: 0, deaths: 0, hist: [] }, pl = R.played || 0, cal = pl < 10;
  v.mePl = String(Math.min(pl, 10)); v.meCalD = cal ? 'flex' : 'none'; v.meLvD = cal ? 'none' : 'flex'; v.meCalN = Math.min(pl, 10) + '/10'; v.meCalN2 = Math.min(pl, 10) + ' / 10';
  for (let i = 0; i < 10; i++) v['meSg' + i] = i < pl ? '#FF5500' : 'rgba(255,255,255,0.10)';
  const e = R.elo || 1000, L = this.lvOf_(e), SH = this.FUSH[String(L)];
  v.mehLt = SH[0]; v.mehMd = SH[1]; v.mehDk = SH[2]; v.mehGl = SH[1] + '66'; v.mehN = String(L); v.meLvA = 'Уровень ' + L + ', ' + e + ' ELO'; v.meElo = String(e); v.meLvT = 'УРОВЕНЬ ' + L;
  if (L < 10) { const lo = this.LVF[L - 1], hi = this.LVF[L]; v.meBarW = Math.max(4, Math.min(100, Math.round((e - lo) / (hi - lo) * 100))) + '%'; v.meBarT = 'До ' + (L + 1) + ' уровня — ' + (hi - e) + ' ELO'; } else { v.meBarW = '100%'; v.meBarT = 'Максимальный уровень'; }
  const H = R.hist || [], last = H[0], d = last ? last.after - last.before : 0;
  const lcal = cal || !!(last && last.cal); v.meLast = last ? (d > 0 ? '+' : d < 0 ? '−' : '') + (lcal ? '?' : Math.abs(d)) + ' за последний' : ''; v.meLastC = d > 0 ? '#2BD46A' : d < 0 ? '#FF3B45' : '#8E8E95';
  v.meMt = String(pl); v.meWr = pl ? Math.round((R.wins || 0) / pl * 100) + '%' : '—';
  v.meKd = (R.kills || R.deaths) ? ((R.kills || 0) / Math.max(1, R.deaths || 0)).toFixed(2) : '—';
  // rating tab card
  v.mrCalD = cal ? 'flex' : 'none'; v.mrLvD = cal ? 'none' : 'block'; v.mrCalN = Math.min(pl, 10) + '/10';
  v.mrhLt = SH[0]; v.mrhMd = SH[1]; v.mrhDk = SH[2]; v.mrhGl = SH[1] + '66'; v.mrhN = String(L);
  if (cal) { v.mrPos = '—'; v.mrBg = ''; v.mrElo = '—'; v.mrBarW = Math.round(Math.min(pl, 10) * 10) + '%'; v.mrTa = 'Калибровка '; v.mrTb = Math.min(pl, 10) + '/10'; v.mrTc = ' — место после '; v.mrTd = '10 матчей'; }
  else { const rk = R.rank || 0; v.mrPos = rk ? '#' + rk : '—'; v.mrBg = rk ? String(rk) : ''; v.mrElo = String(e);
    if (rk > 1 && R.toNext != null) { v.mrTa = 'до '; v.mrTb = '#' + (rk - 1); v.mrTc = ' осталось '; v.mrTd = R.toNext + ' ELO'; v.mrBarW = Math.max(6, Math.min(96, 100 - R.toNext)) + '%'; }
    else { v.mrTa = ''; v.mrTb = rk === 1 ? 'Ты первый' : ''; v.mrTc = rk === 1 ? ' в рейтинге' : ''; v.mrTd = ''; v.mrBarW = '100%'; } }
  v.mrR = last ? (d > 0 ? '▲ ' : d < 0 ? '▼ ' : '') + (lcal ? '?' : Math.abs(d)) + ' за матч' : ''; v.mrRC = d >= 0 ? '#2BD46A' : '#FF3B45';
  v.meEmD = H.length ? 'none' : 'flex'; v.meMD = H.length ? 'flex' : 'none';
  for (let j = 0; j < 5; j++) { const m = H[j], p = 'mm' + j; v[p + 'D'] = m ? 'flex' : 'none'; if (!m) continue; const dd = m.after - m.before;
    v[p + 'R'] = m.win ? 'W' : 'L'; v[p + 'RC'] = m.win ? '#2BD46A' : '#FF3B45'; v[p + 'RB'] = m.win ? 'rgba(43,212,106,0.12)' : 'rgba(255,59,69,0.12)';
    v[p + 'Map'] = m.map || 'Матч'; v[p + 'Kd'] = 'K/A/D ' + m.k + '/' + m.a + '/' + m.d; v[p + 'T'] = this.meAgo_(m.at); v[p + 'Sc'] = '#' + m.id;
    /* calibration: only the sign shows, the numbers stay hidden until the level opens */
    v[p + 'E'] = cal || m.cal ? (dd > 0 ? '+?' : dd < 0 ? '−?' : '?') : (dd > 0 ? '+' : dd < 0 ? '−' : '') + Math.abs(dd); v[p + 'EC'] = dd >= 0 ? '#2BD46A' : '#FF3B45'; }
  return v;
}
"""
RENDER_ADD = RENDER_ADD + " ...this.meVals(s),"

# --- after calibration: «История ELO» chart (7Д / 30Д / ВСЁ) and «Карты» (per-map matches, winrate, K/D) ---
# Server: profile.chart = [[at, elo], ...] oldest first, from the end of calibration; profile.maps = [{m, n, w, k, d}] by matches.
ME_MAPS = 8
_ME_MPIMG = {m[0]: PL_MAPI[i][0] for i, m in enumerate(PL_MAPS)}


def _me_tab(i, t):
    return (f'<button type="button" onClick="{H("meCt" + str(i))}" style="height: 26px; padding: 0 10px; border-radius: 8px; border: 0; '
            f'background: {H("meCt" + str(i) + "B")}; color: {H("meCt" + str(i) + "C")}; {FC}; font-size: 11.5px; font-weight: 700; letter-spacing: 0.6px">{t}</button>')


def _me_sum(lab, hole):
    return (f'<div style="flex: 1 1 0; display: flex; flex-direction: column; align-items: center; gap: 2px">'
            f'<span style="{FC}; font-size: 16px; font-weight: 700; color: #FFFFFF">{H(hole)}</span>'
            f'<span style="font-size: 11px; color: #8E8E95; letter-spacing: 0.5px">{lab}</span></div>')


def _me_chart():
    grid = ''.join(f'<span style="position: absolute; left: 0; right: 0; top: {t}%; border-top: 1px dashed rgba(255,255,255,0.07)"></span>' for t in (8, 50, 92))
    return f'''<div style="{FU_GL}; display: {H("meStD")}; flex-direction: column; gap: 12px; padding: 14px 16px 14px">
<div style="display: flex; align-items: center; justify-content: space-between"><span style="font-size: 11px; font-weight: 700; letter-spacing: 2px; color: rgba(255,255,255,0.5)">ИСТОРИЯ ELO</span>
<div style="display: flex; gap: 2px; padding: 2px; border-radius: 10px; background: rgba(255,255,255,0.05)">{_me_tab(0, "7Д")}{_me_tab(1, "30Д")}{_me_tab(2, "ВСЁ")}</div></div>
<div style="display: flex; align-items: baseline; gap: 8px"><span style="{FC}; font-size: 26px; font-weight: 700; line-height: 1; color: #FFFFFF">{H("meCe")}</span><span style="{FC}; font-size: 13px; font-weight: 700; color: {H("meCdC")}">{H("meCd")}</span><span style="margin-left: auto; font-size: 11.5px; color: #8E8E95">{H("meCp")}</span></div>
<div style="position: relative; height: 112px; display: {H("meCgD")}">{grid}
<svg width="100%" height="100%" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true" style="position: absolute; inset: 0; overflow: visible">
<defs><linearGradient id="meChF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF5500" stop-opacity="0.32"></stop><stop offset="1" stop-color="#FF5500" stop-opacity="0"></stop></linearGradient></defs>
<path d="{H("meCa")}" fill="url(#meChF)"></path>
<path d="{H("meCl")}" fill="none" stroke="#FF6A1A" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"></path></svg>
<span style="position: absolute; left: {H("meCkX")}; top: {H("meCkY")}; width: 10px; height: 10px; margin: -5px 0 0 -5px; border-radius: 50%; background: #0B0B0C; border: 2px solid #FF6A1A; box-sizing: border-box; box-shadow: 0 0 10px rgba(255,106,26,0.6)"></span>
<span style="position: absolute; left: {H("meCkX")}; top: {H("meCkY")}; transform: translate({H("meCkTx")}, {H("meCkTy")}); padding: 2px 6px; border-radius: 6px; background: rgba(255,106,26,0.16); {FC}; font-size: 10.5px; font-weight: 700; color: #FF9A5C; white-space: nowrap">ПИК {H("meCk")}</span></div>
<div style="display: {H("meCeD")}; align-items: center; justify-content: center; height: 112px; font-size: 13px; color: #8E8E95; text-align: center">{H("meCeT")}</div>
<div style="display: flex; justify-content: space-between; font-size: 11px; color: #6E6E75; margin-top: -4px"><span>{H("meCf")}</span><span>{H("meCt")}</span></div>
<div style="display: flex; padding-top: 10px; border-top: 1px solid rgba(255,255,255,0.07)">{_me_sum("Мин", "meCmn")}{_me_sum("Пик", "meCmx")}{_me_sum("Матчей", "meCn")}</div></div>'''


# A tile opens the page with every match on that map (maps_ui.py). p = the prefix of its holes: mmp0 (mine), pmp0 (another player's page).
_ME_CHEV = '<svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true" style="flex-shrink: 0"><path d="M8.5 4.5L16 12l-7.5 7.5" fill="none" stroke="#FF7A33" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path></svg>'


def _me_map(p):
    return f'''<button type="button" onClick="{H(p + "G")}" aria-label="{H(p + "A")}" style="display: {H(p + "D")}; position: relative; isolation: isolate; overflow: hidden; padding: 0; border-radius: 22px; border: 1px solid rgba(255,255,255,0.12); background: #141416; box-sizing: border-box; text-align: left; font-family: inherit; color: inherit">
<img src="{H(p + "I")}" alt="" style="position: absolute; z-index: -2; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0.62"><span aria-hidden="true" style="position: absolute; z-index: -1; inset: 0; background: linear-gradient(180deg, rgba(16,16,19,0.50), rgba(16,16,19,0.80))"></span>
<span style="display: flex; flex-direction: column; padding: 13px 13px 12px">
<span style="display: flex; align-items: baseline; justify-content: space-between; gap: 6px"><span style="{FC}; font-size: 17px; line-height: 1.2; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H(p + "N")}</span><span style="{FC}; font-size: 17px; line-height: 1.2; font-weight: 700; color: {H(p + "WC")}">{H(p + "W")}</span></span>
<span style="margin-top: 3px; font-size: 12px; color: rgba(255,255,255,0.66); white-space: nowrap">{H(p + "S")}</span>
<span aria-hidden="true" style="display: block; margin-top: 10px; width: 72%; height: 4px; border-radius: 2px; background: rgba(255,255,255,0.14); overflow: hidden"><span style="display: block; width: {H(p + "Bw")}; height: 100%; border-radius: 2px; background: linear-gradient(90deg, #FF5500, #FF7A33)"></span></span>
<span style="display: flex; align-items: center; gap: 5px; margin-top: 11px; {FC}; font-size: 12px; font-weight: 700; letter-spacing: 0.8px; color: #FF7A33">ВСЕ МАТЧИ{_ME_CHEV}</span></span></button>'''


def _me_maps(dh="meMpD", nh="meMpN", pre="mmp"):
    return (f'<div style="display: {H(dh)}; flex-direction: column; gap: 10px"><div style="display: flex; align-items: center; justify-content: space-between">'
            f'<span style="{FC}; font-size: 16px; font-weight: 700; color: #FFFFFF">Карты</span><span style="font-size: 12px; color: #8E8E95">{H(nh)}</span></div>'
            f'<div style="display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 10px">' + ''.join(_me_map(pre + str(j)) for j in range(ME_MAPS)) + '</div></div>')


_ME_PATCH0 = ME_PATCH


def ME_PATCH(s):
    s = _ME_PATCH0(s)
    a = '<div style="display: flex; flex-direction: column; gap: 10px; opacity: {{h3Op}}; transform: {{h3Tf}};'
    assert s.count(a) == 1, s.count(a)
    blk = (f'<div style="display: flex; flex-direction: column; gap: 12px; opacity: {{{{h3Op}}}}; transform: {{{{h3Tf}}}}; transition: opacity 0.35s ease, transform 0.85s cubic-bezier(.2,1.15,.3,1)">'
           + _me_chart() + _me_maps() + '</div>\n')
    return s.replace(a, blk + a, 1)


STATE_ADD = STATE_ADD + " meChR: 1,"
JS_ADD = JS_ADD + "\nMEMPIMG = " + _fj.dumps(_ME_MPIMG) + ";\n" + r"""
meDay_(t) { const d = new Date(t + 3 * 3600e3); return String(d.getUTCDate()).padStart(2, '0') + '.' + String(d.getUTCMonth() + 1).padStart(2, '0'); }
/* the tiles «Карты»: M = [{ m, n, w, k, d }], k = whose they are ('me' or 'u<id>') */
mapTiles_(M, pre, dh, nh, k, lg) { const v = {}, P = (n, a, b, c) => n % 10 === 1 && n % 100 !== 11 ? a : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? b : c;
  v[dh] = M.length ? 'flex' : 'none'; v[nh] = M.length ? M.length + ' ' + P(M.length, 'карта', 'карты', 'карт') : '';
  for (let j = 0; j < """ + str(ME_MAPS) + r"""; j++) { const m = M[j], p = pre + j; v[p + 'D'] = m ? 'block' : 'none'; if (!m) { ['I', 'N', 'W', 'WC', 'S', 'Bw', 'A'].forEach(x => { v[p + x] = ''; }); v[p + 'G'] = () => {}; continue; }
    const wr = Math.round(m.w / Math.max(1, m.n) * 100);
    v[p + 'N'] = m.m; v[p + 'I'] = this.MEMPIMG[m.m] || ''; v[p + 'W'] = wr + '%'; v[p + 'WC'] = wr >= 50 ? '#2BD46A' : '#FF6B72'; v[p + 'A'] = 'Все матчи на карте ' + m.m; v[p + 'G'] = () => this.mzOpen_(k, lg, m.m);
    v[p + 'S'] = m.n + ' ' + P(m.n, 'матч', 'матча', 'матчей') + ' · K/D ' + (m.k / Math.max(1, m.d)).toFixed(2);
    v[p + 'Bw'] = Math.max(4, wr) + '%'; }
  return v; }
meStats_(s, R, cal) {
  const v = {}, C = R.chart || [], M = R.maps || [], tab = s.meChR == null ? 1 : s.meChR;
  v.meStD = cal ? 'none' : 'flex';
  for (let i = 0; i < 3; i++) { v['meCt' + i] = () => this.setState({ meChR: i }); v['meCt' + i + 'B'] = i === tab ? 'rgba(255,106,26,0.18)' : 'transparent'; v['meCt' + i + 'C'] = i === tab ? '#FF9A5C' : '#8E8E95'; }
  Object.assign(v, this.mapTiles_(cal ? [] : M, 'mmp', 'meMpD', 'meMpN', 'me', R.q === true ? 'q' : ''));
  const from = tab === 2 ? 0 : Date.now() - (tab === 0 ? 7 : 30) * 864e5;
  let P = C.filter((p) => p[0] >= from); const before = C.filter((p) => p[0] < from);
  const nIn = P.length; if (before.length && P.length) P = [before[before.length - 1]].concat(P);
  const e = R.elo || 1000; v.meCe = String(e);
  if (P.length < 2) {
    v.meCgD = 'none'; v.meCeD = 'flex'; v.meCeT = C.length < 2 ? 'График появится после пары матчей' : 'За этот период матчей не было';
    v.meCd = ''; v.meCdC = '#8E8E95'; v.meCp = ''; v.meCf = ''; v.meCt = ''; v.meCl = ''; v.meCa = ''; v.meCkX = '-99px'; v.meCkY = '0'; v.meCk = ''; v.meCkTx = '0'; v.meCkTy = '0';
    v.meCmn = '—'; v.meCmx = '—'; v.meCn = String(nIn); return v;
  }
  v.meCgD = 'block'; v.meCeD = 'none';
  const el = P.map((p) => p[1]), mn = Math.min(...el), mx = Math.max(...el), sp = Math.max(1, mx - mn), n = P.length;
  const X = (i) => i / (n - 1) * 300, Y = (y) => 8 + (1 - (y - mn) / sp) * 84;
  const pts = P.map((p, i) => X(i).toFixed(1) + ' ' + Y(p[1]).toFixed(1));
  v.meCl = 'M' + pts.join(' L'); v.meCa = v.meCl + ' L300 100 L0 100 Z';
  const d = P[n - 1][1] - P[0][1]; v.meCd = (d > 0 ? '▲ ' : d < 0 ? '▼ ' : '') + Math.abs(d); v.meCdC = d > 0 ? '#2BD46A' : d < 0 ? '#FF3B45' : '#8E8E95';
  v.meCp = tab === 2 ? 'за всё время' : tab === 0 ? 'за 7 дней' : 'за 30 дней';
  let k = 0; for (let i = 0; i < n; i++) if (P[i][1] >= P[k][1]) k = i;
  v.meCkX = (X(k) / 3) + '%'; v.meCkY = Y(P[k][1]) + '%'; v.meCk = String(P[k][1]); v.meCkTx = k > n * 0.7 ? '-100%' : k < n * 0.3 ? '0' : '-50%'; v.meCkTy = Y(P[k][1]) < 34 ? '10px' : '-26px';
  v.meCf = this.meDay_(P[0][0]); v.meCt = this.meDay_(P[n - 1][0]);
  v.meCmn = String(mn); v.meCmx = String(mx); v.meCn = String(nIn);
  return v;
}
"""
RENDER_FN = RENDER_FN.replace("  for (let j = 0; j < 5; j++) { const m = H[j], p = 'mm' + j;", "  Object.assign(v, this.meStats_(s, R, cal));\n  for (let j = 0; j < 5; j++) { const m = H[j], p = 'mm' + j;", 1)
assert "this.meStats_(s, R, cal)" in RENDER_FN
