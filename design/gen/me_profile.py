# Own profile tab with real numbers: calibration N/10 or level + ELO, stats, last matches.
# Exec'd at the end of friends_ui.py (inside the PZ namespace). The markup of the profile tab lives in
# build_app.py's page `s`, so build_app calls ME_PATCH(s) after it is assembled.
import re as _mre

ME_LVF = [0, 501, 751, 901, 1051, 1201, 1351, 1531, 1751, 2001]  # same as src/elo.ts


def _me_level_badge():
    hexb = fu_level("meh", 64).replace("fuhb", "mehb")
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
    for val, lab, hole in (("0", "Матчи", "meMt"), ("0", "Победы", "meWn"), ("—", "Винрейт", "meWr"), ("—", "K/D", "meKd")):
        old = f'>{val}</span><span style="font-size: 11px; color: #8E8E95; letter-spacing: 0.5px">{lab}</span>'
        assert old in s, lab
        s = s.replace(old, f'>{H(hole)}</span><span style="font-size: 11px; color: #8E8E95; letter-spacing: 0.5px">{lab}</span>', 1)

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
  v.meLast = last ? (d > 0 ? '+' : d < 0 ? '−' : '') + (cal ? '?' : Math.abs(d)) + ' за последний' : ''; v.meLastC = d > 0 ? '#2BD46A' : d < 0 ? '#FF3B45' : '#8E8E95';
  v.meMt = String(pl); v.meWn = String(R.wins || 0); v.meWr = pl ? Math.round((R.wins || 0) / pl * 100) + '%' : '—';
  v.meKd = (R.kills || R.deaths) ? ((R.kills || 0) / Math.max(1, R.deaths || 0)).toFixed(2) : '—';
  // rating tab card
  v.mrCalD = cal ? 'flex' : 'none'; v.mrLvD = cal ? 'none' : 'block'; v.mrCalN = Math.min(pl, 10) + '/10';
  v.mrhLt = SH[0]; v.mrhMd = SH[1]; v.mrhDk = SH[2]; v.mrhGl = SH[1] + '66'; v.mrhN = String(L);
  if (cal) { v.mrPos = '—'; v.mrBg = ''; v.mrElo = '—'; v.mrBarW = Math.round(Math.min(pl, 10) * 10) + '%'; v.mrTa = 'Калибровка '; v.mrTb = Math.min(pl, 10) + '/10'; v.mrTc = ' — место после '; v.mrTd = '10 матчей'; }
  else { const rk = R.rank || 0; v.mrPos = rk ? '#' + rk : '—'; v.mrBg = rk ? String(rk) : ''; v.mrElo = String(e);
    if (rk > 1 && R.toNext != null) { v.mrTa = 'до '; v.mrTb = '#' + (rk - 1); v.mrTc = ' осталось '; v.mrTd = R.toNext + ' ELO'; v.mrBarW = Math.max(6, Math.min(96, 100 - R.toNext)) + '%'; }
    else { v.mrTa = ''; v.mrTb = rk === 1 ? 'Ты первый' : ''; v.mrTc = rk === 1 ? ' в рейтинге' : ''; v.mrTd = ''; v.mrBarW = '100%'; } }
  v.mrR = last ? (d > 0 ? '▲ ' : d < 0 ? '▼ ' : '') + (cal ? '?' : Math.abs(d)) + ' за матч' : ''; v.mrRC = d >= 0 ? '#2BD46A' : '#FF3B45';
  v.meEmD = H.length ? 'none' : 'flex'; v.meMD = H.length ? 'flex' : 'none';
  for (let j = 0; j < 5; j++) { const m = H[j], p = 'mm' + j; v[p + 'D'] = m ? 'flex' : 'none'; if (!m) continue; const dd = m.after - m.before;
    v[p + 'R'] = m.win ? 'W' : 'L'; v[p + 'RC'] = m.win ? '#2BD46A' : '#FF3B45'; v[p + 'RB'] = m.win ? 'rgba(43,212,106,0.12)' : 'rgba(255,59,69,0.12)';
    v[p + 'Map'] = m.map || 'Матч'; v[p + 'Kd'] = 'K/A/D ' + m.k + '/' + m.a + '/' + m.d; v[p + 'T'] = this.meAgo_(m.at); v[p + 'Sc'] = '#' + m.id;
    /* calibration: only the sign shows, the numbers stay hidden until the level opens */
    v[p + 'E'] = cal ? (dd > 0 ? '+?' : dd < 0 ? '−?' : '?') : (dd > 0 ? '+' : dd < 0 ? '−' : '') + Math.abs(dd); v[p + 'EC'] = dd >= 0 ? '#2BD46A' : '#FF3B45'; }
  return v;
}
"""
RENDER_ADD = RENDER_ADD + " ...this.meVals(s),"
