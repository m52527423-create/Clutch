# New lobby list cards + "match search" lobby screen (by user's reference). Spliced into play_ui.py.
LB_CLOCK = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="#FF7A33" stroke-width="2.2"></circle><path d="M12 7.5V12l3 2" fill="none" stroke="#FF7A33" stroke-width="2.2" stroke-linecap="round"></path></svg>'
LB_PEOPLE = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.2" fill="none" stroke="#FFFFFF" stroke-width="2"></circle><path d="M3 19c0-3.3 2.7-6 6-6s6 2.7 6 6" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"></path><path d="M15.5 5.2a3 3 0 0 1 0 5.6M17.5 13.4c2 .8 3.5 2.9 3.5 5.6" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"></path></svg>'

def lvx(sz, p):
    # small level hexagon: number in level colour
    return f'<svg width="{sz}" height="{sz}" viewBox="0 0 32 32" aria-hidden="true" style="flex-shrink: 0"><path d="M16 1.5l12.6 7.25v14.5L16 30.5 3.4 23.25V8.75z" fill="#141418" stroke="{H(p+"LC")}" stroke-width="2" stroke-linejoin="round"></path><path d="M16 5.6l9 5.2v10.4l-9 5.2-9-5.2V10.8z" fill="none" stroke="{H(p+"LC")}" stroke-opacity="0.45" stroke-width="1.2" stroke-linejoin="round"></path><text x="16" y="20.8" text-anchor="middle" font-family="Chakra Petch, sans-serif" font-weight="700" font-size="12.5" fill="{H(p+"LC")}">{H(p+"LN")}</text></svg>'

def lchip(l, j):
    p = f"lc{l}_{j}"
    return f'''<div style="display: {H(p+"D")}; align-items: center; gap: 9px; min-width: 0; height: 44px; padding: 0 8px 0 7px; border-radius: 14px; background: rgba(255,255,255,0.035); border: 1px solid {H(p+"Bd")}; box-sizing: border-box">{qav(30,9)[:-6] + f'<img src="{H(p+"Av")}" alt="" style="display: {H(p+"AvD")}; position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover"></div>'}<span style="flex: 1 1 0; min-width: 0; {FC}; font-size: 13.5px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H(p+"N")}</span>{lvx(22,p)}</div>'''

def lrow(l):
    segs = "".join(f'<span style="flex: 1; height: 5px; border-radius: 3px; background: {H(f"lg{l}_{j}")}; box-shadow: {H(f"lgs{l}_{j}")}; transition: background 0.3s ease"></span>' for j in range(10))
    return f'''<div style="position: relative; overflow: hidden; border-radius: 22px; background: linear-gradient(160deg, #141417, #0D0D0F 70%); border: 1px solid {H(f"lBd{l}")}; transition: border-color 0.3s ease">
<div aria-hidden="true" style="position: absolute; right: -60px; top: -70px; width: 260px; height: 220px; background: radial-gradient(ellipse at center, rgba(255,85,0,0.22), rgba(255,85,0,0) 65%)"></div><img src="{LOGO}" alt="" aria-hidden="true" style="position: absolute; right: -30px; top: 10px; width: 170px; height: 170px; mix-blend-mode: screen; opacity: 0.06">
<div style="position: relative; padding: 16px 16px 14px; display: flex; flex-direction: column; gap: 12px">
<div style="display: flex; align-items: center; gap: 10px"><div style="display: flex; flex-direction: column; gap: 1px; flex-grow: 1; min-width: 0"><span style="{FC}; font-size: 11px; font-weight: 700; letter-spacing: 3px; color: rgba(255,255,255,0.45)">ЛОББИ</span><span style="{RU}; font-size: 26px; line-height: 1.05; color: #FFFFFF">#{H(f"lId{l}")}</span></div>
<span style="{SA}; font-size: 34px; line-height: 1; color: #FFFFFF; white-space: nowrap">{H(f"lN{l}")}<span style="font-size: 20px; color: rgba(255,255,255,0.35)">/10</span></span>
<button type="button" onClick="{H(f"plJ{l}")}" style="height: 46px; min-width: 96px; padding: 0 16px; border-radius: 14px; border: 0; background: {H(f"lBtB{l}")}; color: {H(f"lBtF{l}")}; box-shadow: {H(f"lBtS{l}")}; {FC}; font-size: 14px; font-weight: 700; letter-spacing: 1.5px; white-space: nowrap">{H(f"lBt{l}")}</button></div>
<div style="display: flex; gap: 4px">{segs}</div>
<div style="display: {H(f"lPD{l}")}; flex-wrap: wrap; gap: 8px"><div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; width: 100%">{"".join(lchip(l, j) for j in range(10))}</div></div>
<div style="display: flex; align-items: center; gap: 8px; font-size: 13px; color: rgba(255,255,255,0.5)"><span style="flex-grow: 1">{H(f"lFt{l}")}</span><span style="display: {H(f"lStD{l}")}; {FC}; font-size: 10px; font-weight: 700; letter-spacing: 1px; padding: 3px 8px; border-radius: 6px; color: {H(f"lStC{l}")}; background: {H(f"lStB{l}")}">{H(f"lSt{l}")}</span></div></div></div>'''

def calhex(sz, uid):
    # Same silver hexagon with a lock as the calibration badge in the profile.
    return (f'<svg width="{sz}" height="{sz}" viewBox="0 0 64 64" aria-hidden="true" style="display: block; filter: drop-shadow(0 0 6px rgba(255,140,60,0.25))"><defs>'
        f'<linearGradient id="{uid}o" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E2E34"></stop><stop offset="1" stop-color="#09090A"></stop></linearGradient>'
        f'<linearGradient id="{uid}b" x1="0.15" y1="0" x2="0.85" y2="1"><stop offset="0" stop-color="#F4F4F7"></stop><stop offset="0.45" stop-color="#A6A6AE"></stop><stop offset="1" stop-color="#3C3C42"></stop></linearGradient>'
        f'<radialGradient id="{uid}f" cx="0.5" cy="0.4" r="0.6"><stop offset="0" stop-color="#24242A"></stop><stop offset="1" stop-color="#0A0A0C"></stop></radialGradient></defs>'
        f'<polygon points="32.00,1.00 58.85,16.50 58.85,47.50 32.00,63.00 5.15,47.50 5.15,16.50" fill="url(#{uid}o)"></polygon>'
        f'<polygon points="32.00,5.00 55.38,18.50 55.38,45.50 32.00,59.00 8.62,45.50 8.62,18.50" fill="url(#{uid}b)"></polygon>'
        f'<polygon points="32.00,9.00 51.92,20.50 51.92,43.50 32.00,55.00 12.08,43.50 12.08,20.50" fill="#0A0A0C"></polygon>'
        f'<polygon points="32.00,11.00 50.19,21.50 50.19,42.50 32.00,53.00 13.81,42.50 13.81,21.50" fill="url(#{uid}f)" stroke="rgba(255,255,255,0.10)" stroke-width="0.8"></polygon>'
        f'<g transform="translate(21 20) scale(0.92)"><path d="M7 10.5V8a5 5 0 0 1 10 0v2.5" fill="none" stroke="#B4B4BC" stroke-width="2.6" stroke-linecap="round"></path><rect x="4.5" y="10.5" width="15" height="11" rx="2.2" fill="#B4B4BC"></rect><circle cx="12" cy="15.2" r="1.7" fill="#0A0A0C"></circle><path d="M12 16v2.4" stroke="#0A0A0C" stroke-width="1.8" stroke-linecap="round"></path></g></svg>')

def lslot(j):
    p = f"lv{j}"
    return f'''<div style="position: relative; display: flex; flex-direction: column; align-items: center; gap: 5px; padding: 10px 4px 9px; border-radius: 18px; background: {H(p+"B")}; border: {H(p+"Bd")}; box-shadow: {H(p+"Sh")}; box-sizing: border-box; min-width: 0; transition: border-color 0.3s ease, box-shadow 0.3s ease">
<div style="position: relative; width: 50px; height: 50px; flex-shrink: 0">
<div style="position: absolute; inset: 0; display: {H(p+"FD")}; transform: scale({H(p+"K")}); transition: transform 0.4s cubic-bezier(.2,1.5,.4,1)"><div style="position: absolute; inset: 0; border-radius: 13px; overflow: hidden; background: #0B0B0C; display: flex; align-items: center; justify-content: center">{qinner(50)}<img src="{H(p+"Av")}" alt="" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: {H(p+"Img")}"></div>
<span style="position: absolute; right: -7px; bottom: -7px; line-height: 0; display: {H(p+"LvD")}; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.7))">{lvx(24,p)}</span><span style="position: absolute; right: -8px; bottom: -8px; line-height: 0; display: {H(p+"CalD")}">{calhex(26, "lch"+str(j))}</span></div>
<div style="position: absolute; inset: 0; display: {H(p+"ED")}; border-radius: 13px; border: 1.5px dashed rgba(255,255,255,0.18); align-items: center; justify-content: center; color: rgba(255,255,255,0.35); font-size: 26px; line-height: 1">+</div></div>
<span style="max-width: 100%; margin-top: 3px; {FC}; font-size: 12.5px; font-weight: 700; color: {H(p+"NC")}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H(p+"N")}</span>
<span style="display: {H(p+"ENd")}; {FC}; font-size: 12.5px; font-weight: 700; color: {H(p+"EC")}; white-space: nowrap">{H(p+"E")}</span><span style="display: {H(p+"CalD")}; font-size: 11px; padding: 1px 6px; border-radius: 6px; background: #141416; border: 1px solid rgba(255,85,0,0.55); {FC}; font-weight: 700; color: #FF7A33; white-space: nowrap">{H(p+"E")}</span></div>'''

LOBBY = stage("lbOp", "lbPe", f'''<div style="position: relative; overflow: hidden; border-radius: 26px; {GL}; padding: 24px 18px 22px; display: flex; flex-direction: column; align-items: center; gap: 10px; text-align: center">
<div aria-hidden="true" style="position: absolute; left: 50%; top: -120px; width: 420px; height: 300px; margin-left: -210px; background: radial-gradient(ellipse at center, rgba(255,85,0,0.20), rgba(255,85,0,0) 65%)"></div>
<span style="position: relative; {FC}; font-size: 12px; font-weight: 700; letter-spacing: 3px; color: #FF7A33">ПОДБОР ИГРОКОВ · ЛОББИ #{H("lbId")}</span>
<span style="position: relative; {RU}; font-size: 40px; line-height: 1.05; color: #FFFFFF">ПОИСК <span style="background: linear-gradient(180deg, #FFB27A, #FF5500); -webkit-background-clip: text; background-clip: text; color: transparent">МАТЧА</span></span>
<span style="position: relative; {SA}; font-size: 76px; line-height: 0.95; letter-spacing: 1px; color: #FFFFFF">{H("lbMM")}:<span style="background: linear-gradient(180deg, #FFD2B8, #FF5500); -webkit-background-clip: text; background-clip: text; color: transparent">{H("lbSS")}</span></span>
<span style="position: relative; font-size: 15px; color: rgba(255,255,255,0.6)">{H("lbN")} из 10 игроков · ср. ELO {H("lbAvg")}</span>
<div style="position: relative; width: 100%; height: 6px; margin-top: 6px; border-radius: 3px; background: rgba(255,255,255,0.08); overflow: hidden"><div style="width: {H("lbPct")}; height: 100%; border-radius: 3px; background: linear-gradient(90deg, #FF5500, #FF9A5C); box-shadow: 0 0 10px rgba(255,85,0,0.6); transition: width 0.5s ease"></div></div>
<span style="position: relative; display: inline-flex; align-items: center; gap: 8px; margin-top: 10px; height: 40px; padding: 0 16px; border-radius: 999px; border: 1px solid rgba(255,122,51,0.45); background: rgba(255,85,0,0.08); {FC}; font-size: 15px; font-weight: 700; color: #FFFFFF; white-space: nowrap">{LB_CLOCK}{H("lbEta")}</span>
<span style="position: relative; font-size: 13.5px; line-height: 1.45; color: rgba(255,255,255,0.5)">{H("lbHint")}</span></div>
<div style="display: flex; align-items: center; gap: 12px; margin-top: 6px"><span style="{FC}; font-size: 13px; font-weight: 700; padding: 3px 10px; border-radius: 999px; background: #FF5500; color: #0B0B0C">01</span><span style="{FC}; font-size: 15px; font-weight: 700; letter-spacing: 3px; color: #FFFFFF; flex-grow: 1">В ЛОББИ</span><span style="{FC}; font-size: 14px; font-weight: 700; color: rgba(255,255,255,0.45)">5×5</span></div>
<div style="height: 1px; background: linear-gradient(90deg, rgba(255,85,0,0.45), rgba(255,255,255,0.06)); margin-top: -4px"></div>
<div style="display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 7px">{"".join(lslot(j) for j in range(10))}</div>
<div style="display: flex; gap: 10px; margin-top: 4px"><button type="button" onClick="{H("plLbInv")}" style="flex: 1 1 0; min-width: 0; height: 54px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.12); background: #111114; color: #FFFFFF; display: flex; align-items: center; justify-content: center; gap: 10px; {FC}; font-size: 14px; font-weight: 700; letter-spacing: 1.5px; white-space: nowrap">{LB_PEOPLE}ПРИГЛАСИТЬ</button>
<button type="button" onClick="{H("plLeave")}" style="flex: 1 1 0; min-width: 0; height: 54px; border-radius: 16px; border: 1px solid rgba(255,85,0,0.45); background: rgba(255,85,0,0.08); color: #FF7A33; {FC}; font-size: 14px; font-weight: 700; letter-spacing: 1.5px; white-space: nowrap">ОТМЕНИТЬ ПОИСК</button></div>''')

LB_RENDER_LIST = r"""
  const LVC = e => { const L = this.lvl_(e); return [L, L >= 10 ? '#FF3B45' : L >= 8 ? '#FF7A33' : L >= 4 ? '#FFC53D' : L >= 2 ? '#2BD46A' : '#B4B4BC']; };
  for (let l = 0; l < 5; l++) { const o = s.lobs[l] || { id: 0, p: [], st: 0 }; const n = o.p.length, startF = o.st > 0;
    v['lId' + l] = o.id; v['lN' + l] = n; v['lBd' + l] = startF ? 'rgba(255,176,32,0.5)' : (n ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.06)');
    const ok = !startF && n + need <= 10 && !s.mLive; v['lBt' + l] = startF ? 'ЗАПУСК' : (s.mLive ? 'В МАТЧЕ' : (ok ? 'ВОЙТИ' : 'НЕТ МЕСТ'));
    v['lBtB' + l] = ok ? 'linear-gradient(180deg, #FF7A33, #FF5500)' : 'rgba(255,255,255,0.06)'; v['lBtF' + l] = ok ? '#0B0B0C' : 'rgba(255,255,255,0.4)'; v['lBtS' + l] = ok ? '0 6px 18px rgba(255,85,0,0.35)' : 'none'; v['plJ' + l] = () => this.plJoin(l);
    for (let j = 0; j < 10; j++) { v['lg' + l + '_' + j] = j < n ? 'linear-gradient(90deg, #FF5500, #FF7A33)' : 'rgba(255,255,255,0.08)'; v['lgs' + l + '_' + j] = j < n ? '0 0 8px rgba(255,85,0,0.45)' : 'none';
      const i = o.p[j], k = 'lc' + l + '_' + j; if (i !== undefined) { const p = P[i], c = LVC(p[3]); v[k + 'D'] = 'flex'; v[k + 'N'] = p[0]; v[k + 'LC'] = c[1]; v[k + 'LN'] = String(c[0]); v[k + 'Bd'] = 'rgba(255,255,255,0.10)'; }
      else { v[k + 'D'] = 'none'; v[k + 'N'] = ''; v[k + 'LC'] = '#B4B4BC'; v[k + 'LN'] = ''; v[k + 'Bd'] = 'transparent'; } }
    v['lPD' + l] = n ? 'flex' : 'none';
    v['lFt' + l] = n ? 'ср. ELO ' + f(Math.round(o.p.reduce((x, i) => x + P[i][3], 0) / n)) : 'пусто — зайди первым';
    v['lStD' + l] = startF || n >= 8 ? 'inline-block' : 'none'; v['lSt' + l] = startF ? 'МАТЧ НАЧИНАЕТСЯ' : 'ПОЧТИ ЗАПОЛНЕНО'; v['lStC' + l] = startF ? '#0B0B0C' : '#FFB020'; v['lStB' + l] = startF ? '#FFB020' : 'rgba(255,176,32,0.14)'; }
"""

LB_RENDER_STAGE = r"""
  const inLobby = s.plv === 'lobby'; v.lbOp = s.pl && inLobby ? 1 : 0; v.lbPe = s.pl && inLobby ? 'auto' : 'none'; v.plLeave = this.plLeave; v.plLbInv = this.plLbInv; v.lbId = s.lbId;
  const LV = [['me']].concat(s.party.map(i => ['f', i])).concat(s.lobP.map(i => ['p', i])); const cnt = Math.min(10, LV.length);
  const sec = s.lbSec || 0; v.lbMM = String(Math.floor(sec / 60)).padStart(2, '0'); v.lbSS = String(sec % 60).padStart(2, '0');
  const elos = LV.slice(0, 10).map(e => e[0] === 'me' ? this.meSt_().elo : e[0] === 'f' ? F[e[1]][3] : P[e[1]][3]); v.lbAvg = f(Math.round(elos.reduce((a, b) => a + b, 0) / elos.length));
  v.lbN = cnt; v.lbPct = cnt * 10 + '%'; const left = 10 - cnt;
  v.lbEta = left > 0 ? '≈ ' + Math.max(1, Math.round(left * 2.7)) + ' мин до матча' : 'Лобби заполнено'; v.lbHint = left > 0 ? 'ищем ещё ' + left + ' — матч стартует, как только лобби заполнится' : 'все на месте — сейчас начнётся подтверждение матча';
  for (let j = 0; j < 10; j++) { const e = LV[j], k = 'lv' + j;
    if (e) { let nk, el, mine = e[0] === 'me', pty = e[0] === 'f'; if (mine) { nk = meNick; el = this.meSt_().elo; } else if (pty) { nk = F[e[1]][0]; el = F[e[1]][3]; } else { nk = P[e[1]][0]; el = P[e[1]][3]; } const c = mine && this.meSt_().cal ? ['?', '#B4B4BC'] : LVC(el);
      v[k + 'FD'] = 'block'; v[k + 'ED'] = 'none'; v[k + 'K'] = 1; v[k + 'N'] = nk; v[k + 'E'] = mine && this.meSt_().cal ? Math.min(this.meSt_().played, 10) + '/10' : f(el); const lc_ = mine && this.meSt_().cal; v[k + 'CalD'] = lc_ ? 'block' : 'none'; v[k + 'ENd'] = lc_ ? 'none' : 'inline'; v[k + 'LvD'] = lc_ ? 'none' : 'block'; v[k + 'LC'] = c[1]; v[k + 'LN'] = String(c[0]); v[k + 'Img'] = mine && s.avUrl ? 1 : 0;
      v[k + 'B'] = mine ? 'linear-gradient(180deg, rgba(255,85,0,0.14), #121215)' : '#121215'; v[k + 'Bd'] = mine ? '2px solid #FF5500' : (pty ? '1px solid rgba(255,122,51,0.45)' : '1px solid rgba(255,255,255,0.08)'); v[k + 'Sh'] = mine ? '0 0 18px rgba(255,85,0,0.35)' : 'none';
      v[k + 'NC'] = '#FFFFFF'; v[k + 'EC'] = mine ? '#FF9A5C' : 'rgba(255,255,255,0.85)'; }
    else { v[k + 'CalD'] = 'none'; v[k + 'ENd'] = 'inline'; v[k + 'LvD'] = 'block'; v[k + 'FD'] = 'none'; v[k + 'ED'] = 'flex'; v[k + 'K'] = 0.6; v[k + 'N'] = 'ждём…'; v[k + 'E'] = ' '; v[k + 'LC'] = '#B4B4BC'; v[k + 'LN'] = ''; v[k + 'Img'] = 0; v[k + 'B'] = 'rgba(255,255,255,0.015)'; v[k + 'Bd'] = '1px solid rgba(255,255,255,0.06)'; v[k + 'Sh'] = 'none'; v[k + 'NC'] = 'rgba(255,255,255,0.3)'; v[k + 'EC'] = 'rgba(255,255,255,0.3)'; } }
"""
