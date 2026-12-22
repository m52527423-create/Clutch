# Match flow screens after 10/10: accept, captains, draft, map ban, teams, map, match room.
# exec'd from play_ui.py. Serious style: dark panels, thin lines, monochrome avatars, Chakra Petch / Saira.
LINE="rgba(255,255,255,0.08)"
PANEL=f"background: linear-gradient(180deg, #141418, #0F0F12); border: 1px solid {LINE}"
CTC="#4A8CFF"; TC="#FF8A3D"
def lbl(t,c="rgba(255,255,255,0.45)",fs=10.5,ls=2.5): return f'<span style="{FC}; font-size: {fs}px; font-weight: 700; letter-spacing: {ls}px; color: {c}; white-space: nowrap">{t}</span>'
def title(t,fs=24): return f'<span style="{FC}; font-size: {fs}px; font-weight: 700; line-height: 1.15; color: #FFFFFF">{t}</span>'
def mav(sz,p,r=None):
    r=r if r is not None else round(sz*0.22)
    return f'''<div style="position: relative; width: {sz}px; height: {sz}px; flex-shrink: 0; border-radius: {r}px; overflow: hidden; background: #18181C; border: {H(p+"Bd")}; box-sizing: border-box; display: flex; align-items: center; justify-content: center; transition: border-color 0.3s ease"><span style="{FC}; font-size: {round(sz*0.38)}px; font-weight: 700; color: rgba(255,255,255,0.7)">{H(p+"I")}</span><img src="{H("avShow")}" alt="" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: {H(p+"Img")}"></div>'''
def lvh(sz,p):
    return f'<svg width="{sz}" height="{sz}" viewBox="0 0 24 24" aria-hidden="true" style="flex-shrink: 0"><path d="M12 1.8l8.8 5.1v10.2L12 22.2l-8.8-5.1V6.9z" fill="rgba(0,0,0,0.4)" stroke="{H(p+"LC")}" stroke-width="1.5" stroke-linejoin="round"></path><text x="12" y="15.8" text-anchor="middle" font-family="Saira Condensed, sans-serif" font-weight="800" font-size="10.5" fill="{H(p+"LC")}">{H(p+"LN")}</text></svg>'
def stat(l,p): return f'<div style="display: flex; flex-direction: column; align-items: flex-end; gap: 1px; min-width: 30px"><span style="{FC}; font-size: 8.5px; font-weight: 700; letter-spacing: 1px; color: rgba(255,255,255,0.4)">{l}</span><span style="{SA}; font-size: 13px; color: #FFFFFF">{H(p)}</span></div>'
# ---------- accept ----------
ACC=f'''<div style="position: absolute; inset: 0; z-index: 90; display: flex; align-items: center; justify-content: center; padding: 20px; background: rgba(3,3,4,0.9); opacity: {H("acOp")}; pointer-events: {H("acPe")}; transition: opacity 0.3s ease">
<div role="dialog" aria-label="Матч найден" style="position: relative; width: 100%; max-width: 350px; overflow: hidden; padding: 22px 20px 20px; border-radius: 22px; {PANEL}; display: flex; flex-direction: column; gap: 16px; transform: translateY({H("acY")}); transition: transform 0.4s cubic-bezier(.2,.9,.25,1)">
<span aria-hidden="true" style="position: absolute; left: 0; right: 0; top: 0; height: 2px; background: #FF5500"></span>
<div style="display: flex; align-items: center; justify-content: space-between">{lbl("DEFAULT · 5×5 · ЛОББИ #"+H("lbId"))}<span style="{SA}; font-size: 22px; color: {H("acTC")}">00:{H("acT")}</span></div>
<div style="display: flex; flex-direction: column; gap: 4px">{title("Матч найден",28)}<span style="font-size: 13px; color: rgba(255,255,255,0.55)">Подтверди участие, пока не вышло время</span></div>
<div style="height: 3px; border-radius: 2px; background: rgba(255,255,255,0.08); overflow: hidden"><div style="width: {H("acW")}; height: 100%; background: #FF5500; transition: width 1s linear"></div></div>
<div style="display: flex; flex-direction: column; gap: 8px"><div style="display: flex; justify-content: space-between">{lbl("ПОДТВЕРДИЛИ")}<span style="{SA}; font-size: 14px; color: #FFFFFF">{H("acN")}<span style="color: rgba(255,255,255,0.4)"> / 10</span></span></div>
<div style="display: flex; gap: 4px">{"".join(f'<span style="flex: 1; height: 6px; border-radius: 2px; background: {H(f"ad{j}")}; transition: background 0.3s ease"></span>' for j in range(10))}</div></div>
<button type="button" onClick="{H("plAccept")}" style="height: 54px; border-radius: 14px; border: {H("acBBd")}; background: {H("acBB")}; color: {H("acBF")}; {FC}; font-size: 15px; font-weight: 700; letter-spacing: 3px">{H("acBL")}</button></div></div>'''
exec(open('/home/claude/gen/play_stages2.py').read())
# ---------- match room ----------
ICO_COPY='<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"></rect><path d="M5 15V6a2 2 0 0 1 2-2h8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path></svg>'
ICO_DOWN='<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>'
ICO_STAR='<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" fill="#D8D8DE"></path></svg>'
ICO_HOUR='<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><rect x="9.5" y="1.8" width="5" height="2.4" rx="1.1" fill="#FFC53D"></rect><path d="M12 4.2v2" stroke="#FFC53D" stroke-width="2" stroke-linecap="round"></path><path d="M18.3 6.6l1.5-1.5" stroke="#FFC53D" stroke-width="2" stroke-linecap="round"></path><circle cx="12" cy="13.6" r="7.6" fill="rgba(255,197,61,0.10)" stroke="#FFC53D" stroke-width="2"></circle><path d="M12 13.6V9.3" stroke="#FFC53D" stroke-width="2" stroke-linecap="round"></path><path d="M12 13.6l2.6 1.7" stroke="#FFC53D" stroke-width="2" stroke-linecap="round"></path><circle cx="12" cy="13.6" r="1.3" fill="#FFC53D"></circle></svg>'
ICO_WAVE='<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4" fill="none" stroke="#2BD46A" stroke-width="2" stroke-linecap="round"></path></svg>'
ICO_FLAG='<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4h11l-1.5 4L16 12H5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"></path></svg>'
ICO_SHIELD=f'<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6z" fill="{CTC}"></path></svg>'
ICO_FIRE='<svg width="30" height="24" viewBox="0 0 30 24" aria-hidden="true"><path fill="#FFC53D" d="M1 9.6l6.3-.9.6 3.6-6 2.3c-.8.3-1.4-.3-1.3-1zM7.2 8.4h11.6v4.2H7.2zM18.8 9.4h9.4v1.5h-9.4zM18.8 8.2h4.6v1.2h-4.6zM27.1 7.6h.9v1.8h-.9zM13.2 12.6h3.1l1.3 6.2c.1.6-.3 1-.9 1.1l-1.4.2c-.5.1-1-.2-1.1-.7zM9 12.6h2.3l-.9 4.2c-.1.5-.6.8-1.1.7l-.8-.2c-.5-.1-.8-.6-.6-1.1zM9.5 7.3h5.5v1.1H9.5z"></path></svg>'
ICO_CHAT='<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" fill="#FF5500"></path><path d="M8 9h8M8 12h5" stroke="#0B0B0C" stroke-width="1.6" stroke-linecap="round"></path></svg>'
ICO_SEND='<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l16-8-6 16-2-6z" fill="#0B0B0C"></path></svg>'
SQB=lambda inner,on,label: f'<button type="button" onClick="{H(on)}" aria-label="{label}" style="width: 44px; height: 44px; border-radius: 13px; border: 1px solid {LINE}; background: #121215; color: rgba(255,255,255,0.8); display: flex; align-items: center; justify-content: center; padding: 0; flex-shrink: 0">{inner}</button>'
exec(open('/home/claude/gen/match_bottom.py').read())
MATCH=stage("maOp","maPe",f'''<div style="display: flex; align-items: center; gap: 12px"><span style="width: 48px; height: 48px; border-radius: 14px; border: 1px solid {LINE}; background: #121215; display: flex; align-items: center; justify-content: center; flex-shrink: 0"><img src="{LOGO}" alt="Clutch" style="width: 36px; height: 36px; mix-blend-mode: screen; {WHITE}"></span>
<div style="flex-grow: 1; display: flex; flex-direction: column; gap: 1px; min-width: 0">{title("Матч",24)}<span style="{FM}; font-size: 12px; color: rgba(255,255,255,0.45)">#{H("mId")}</span></div>
<span style="{FC}; font-size: 10px; font-weight: 700; letter-spacing: 1.5px; padding: 5px 9px; border-radius: 999px; color: #FF7A33; border: 1px solid rgba(255,122,51,0.55); white-space: nowrap">ИДЁТ ИГРА</span>{SQB(ICO_COPY,"plCopyM","Скопировать номер матча")}</div>
<div style="position: relative; overflow: hidden; border-radius: 22px; border: 1px solid {LINE}; background: linear-gradient(160deg, {H("ldC1")}55, {H("ldC2")}88 50%, #0C0C0F 90%), #101013; padding: 16px; display: flex; flex-direction: column; gap: 12px; isolation: isolate"><img src="{H("ldImg")}" alt="" aria-hidden="true" style="position: absolute; z-index: -1; inset: 0; width: 100%; height: 100%; object-fit: cover; display: {H("ldImgD")}; opacity: 0.55"><div aria-hidden="true" style="position: absolute; z-index: -1; inset: 0; background: linear-gradient(160deg, rgba(12,12,15,0.25), rgba(12,12,15,0.85) 55%, #0C0C0F 95%)"></div>
<div aria-hidden="true" style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(8,8,10,0.1), rgba(8,8,10,0.75))"></div>
<div style="position: relative; display: flex; align-items: center; justify-content: space-between"><span style="display: flex; align-items: center; gap: 8px">{league("default",18,False)}{lbl("5×5 · DEFAULT · СЕЗОН 1","rgba(255,255,255,0.6)",9.5)}</span><span style="display: flex; align-items: center; gap: 6px"><span style="width: 7px; height: 7px; border-radius: 50%; background: #FF5500"></span>{lbl("ИДЁТ ИГРА","#FF7A33",9.5)}</span></div>
<div style="position: relative; display: flex; flex-direction: column; gap: 2px; margin-top: 4px">{lbl("ВЫБРАННАЯ КАРТА","#FF7A33",10)}<span style="{FC}; font-size: 40px; font-weight: 700; letter-spacing: 2px; line-height: 1.05; color: #FFFFFF">{H("mMapU")}</span></div>
<div style="position: relative; display: flex; align-items: center; gap: 12px; padding: 12px; border-radius: 16px; background: rgba(10,10,12,0.72); border: 1px solid {LINE}">
<span style="width: 46px; height: 46px; border-radius: 12px; border: 1.5px solid #FFC53D; background: #121215; display: flex; align-items: center; justify-content: center; flex-shrink: 0">{ICO_STAR}</span>
<div style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px">{lbl("ХОСТ ЛОББИ","rgba(255,255,255,0.45)",9,1.5)}<span style="{FC}; font-size: 16px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("mHost")}</span></div>
<div style="display: flex; flex-direction: column; align-items: flex-end; gap: 2px">{lbl("WALKERX ID","rgba(255,255,255,0.45)",9,1)}<span style="{FM}; font-size: 15px; font-weight: 700; color: #FFFFFF">{H("mSid")}</span></div>{SQB(ICO_COPY,"plCopyId","Скопировать WalkerX ID").replace("#121215","rgba(255,255,255,0.04)").replace("rgba(255,255,255,0.8)","#FF7A33")}</div>
<div style="position: relative; display: flex; align-items: flex-start; gap: 12px; padding: 12px; border-radius: 16px; background: rgba(10,10,12,0.72); border: 1px solid {LINE}">
<span style="width: 42px; height: 42px; border-radius: 12px; border: 1px solid {LINE}; background: #121215; display: flex; align-items: center; justify-content: center; flex-shrink: 0">{ICO_HOUR}</span>
<div style="display: flex; flex-direction: column; gap: 4px"><span style="display: flex; align-items: baseline; gap: 10px">{lbl("ЗАХОД В ЛОББИ","rgba(255,255,255,0.7)",11)}<span style="{SA}; font-size: 20px; color: #FFC53D">{H("mTm")}</span></span><span style="font-size: 12px; line-height: 1.45; color: rgba(255,255,255,0.5)">{H("mTmT")}</span></div></div></div>
{MATCH_BOTTOM}
<button type="button" onClick="{H("plEnd")}" style="display: {H("plEndD")}; height: 40px; border-radius: 12px; border: 1px solid {LINE}; background: transparent; color: rgba(255,255,255,0.5); {FC}; font-size: 11px; font-weight: 700; letter-spacing: 1.5px">ЗАВЕРШИТЬ МАТЧ (ТЕСТ)</button>''')
PS_JS=r"""
plCapStart_() { const s = this.state; const M = [this.plMe_()].concat(s.party.map(i => { const f = this.PLF[i]; return [f[0], f[1], f[2], f[3], '1.' + (10 + i * 7), (15 + i).toFixed(1), 52 + i, 1, 1]; }));
  M[0].push(s.party.length ? 1 : 0); s.lobP.slice(0, 10 - M.length).forEach(i => { const p = this.PLP[i]; M.push([p[0], p[1], p[2], p[3], p[4], p[5], p[6], 2, 0]); });
  const others = this.plShuf_(M.map((m, k) => k).filter(k => M[k][7] === 2)); if (others.length >= 4) { M[others[2]][8] = 2; M[others[3]][8] = 2; } const caps = [others[0], others[1]];
  this.swipe(); this.setState({ acc: false, plv: 'cap', M, caps: [-1, -1], caPh: 0, caRot: 0, caDur: 0, tA: [], tB: [], bans: [], chat: [], chIn: '', voice: false });
  const spin = (k, ph, at) => { this.later_(() => { const cur = this.state.caRot; const target = cur - (cur % 360) + 1080 + k * 36; this.whoosh(); this.setState({ caDur: 2.8, caRot: target, caPh: ph }); }, at); };
  spin(caps[0], 0, 700); this.later_(() => { this.beep(523, 784, 0.2, 0.05, 'sine'); this.setState({ caps: [caps[0], -1], caPh: 1 }); }, 3700);
  spin(caps[1], 1, 4600); this.later_(() => { this.beep(523, 784, 0.2, 0.05, 'sine'); this.setState({ caps: [caps[0], caps[1]], caPh: 2 }); }, 7600);
  this.later_(() => this.plDraftStart_(), 9000); }
plTeams_() { this.swipe(); this.beep(440, 660, 0.3, 0.05, 'sine'); this.setState({ plv: 'teams' }); this.later_(() => { this.whoosh(); this.setState({ plv: 'load' }); }, 3800); this.later_(() => this.plMatch_(), 6600); }
plMatch_() { const s = this.state, M = s.M; const host = s.caps[0]; const sid = String(10000000 + Math.floor(Math.random() * 89999999)); this.swipe(); this.setState({ plv: 'match', myLob: -1, mLive: true, mHost: host, mSid: sid, mT: 300, chat: [], rs: false, rsImg: '', rsBusy: false, mRes: '', mResImg: '', cn: false, cnV: 0, cnMy: -1, mCan: false });
  this.plIv_('mt', () => { const t = this.state; if (!t.mLive) { this.plStop_('mt'); return; } this.setState({ mT: Math.max(0, t.mT - 1) }); }, 1000);
  this.later_(() => { const t = this.state; if (!t.mLive) return; this.tick(); this.setState({ chat: t.chat.concat([[M[host][0], 'Создал лобби, ID ' + sid + ', заходите', 0]]).slice(-6) }); }, 3500);
  this.later_(() => { const t = this.state; if (!t.mLive) return; const k = t.tB[2] !== undefined ? t.tB[2] : 1; this.setState({ chat: t.chat.concat([[M[k][0], '+, захожу', 0]]).slice(-6) }); }, 6500); }
plResume = () => { this.click(); this.swipe(); this.setState({ plv: 'match' }); };
plLocked_() { const s = this.state; return s.mLive || ['cap', 'draft', 'ban', 'teams', 'load', 'match'].includes(s.plv); }
plMin = () => { this.click(); if (this.plLocked_()) { this.showToast('Выйти можно после отправки скрина или отмены игры'); return; } this.swipe(); this.setState({ plv: 'home' }); };
plEnd = () => { this.click(); this.plStop_('mt'); this.setState({ mLive: false, plv: 'home', mId: this.state.mId + 1, voice: false }); this.showToast('Матч завершён'); };
plImg = () => { this.click(); this.showToast('Картинки в чате — в рабочей версии'); };
plCopyM = () => { this.click(); this.showToast('Номер матча скопирован'); };
plCopyId = () => { this.click(); this.showToast('WalkerX ID скопирован'); };
plVoice = () => { this.click(); const on = !this.state.voice; this.setState({ voice: on }); this.showToast(on ? 'Ты в голосе команды' : 'Ты вышел из голоса'); };
plChIn = (e) => { this.setState({ chIn: e.target.value.slice(0, 120) }); };
plSend = () => { const s = this.state, t = (s.chIn || '').trim(); if (!t) return; this.click(); this.setState({ chIn: '', chat: s.chat.concat([[s.nick || 'player', t, 1]]).slice(-6) }); };
plReport(k) { this.click(); const t = this.state; this.showToast(t.mT > 0 ? 'Жалобы откроются после таймера' : 'Жалоба на ' + t.M[k][0] + ' отправлена'); }
"""
PS_RENDER=r"""
plVals2(s) {
  const v = {}, M = s.M, LC = n => n >= 10 ? '#FF3B45' : n >= 8 ? '#FF7A33' : n >= 4 ? '#FFC53D' : n >= 2 ? '#2BD46A' : '#B4B4BC';
  const lvl = e => this.lvOf_(e), meCal = this.meSt_().cal;
  const mN = k => { const m = M[k]; return m ? m[0] : '—'; }, mI = k => M[k] ? M[k][0][0].toUpperCase() : '';
  const av = (p, k, bd) => { const m = M[k]; v[p + 'I'] = m ? mI(k) : ''; v[p + 'Img'] = m && m[7] === 0 ? 1 : 0; v[p + 'Bd'] = bd || '1px solid rgba(255,255,255,0.10)'; };
  const lv = (p, k) => { const m = M[k], cal = k === 0 ? meCal : !!(m && typeof m[11] === 'number' && m[11] < 10), n = m ? (cal ? '?' : lvl(m[3])) : 1; v[p + 'LN'] = m ? n : ''; v[p + 'LC'] = m ? (cal ? '#B4B4BC' : LC(n)) : 'transparent'; };
  const on = x => s.pl && s.plv === x;
  // accept
  v.acOp = s.acc ? 1 : 0; v.acPe = s.acc ? 'auto' : 'none'; v.acY = s.acc ? '0px' : '20px'; v.acT = String(s.accT).padStart(2, '0'); v.acTC = s.accT <= 5 ? '#FF3B45' : '#FFFFFF'; v.acW = (s.accT / 15 * 100).toFixed(1) + '%';
  const acc = s.accN + (s.iAcc ? 1 : 0); v.acN = acc; for (let j = 0; j < 10; j++) v['ad' + j] = j < acc ? '#2BD46A' : 'rgba(255,255,255,0.10)';
  v.acBL = s.iAcc ? 'ПРИНЯТО' : 'ПРИНЯТЬ'; v.acBB = s.iAcc ? 'rgba(43,212,106,0.08)' : 'linear-gradient(160deg, #FF8A3D, #FF5500)'; v.acBF = s.iAcc ? '#2BD46A' : '#0B0B0C'; v.acBBd = s.iAcc ? '1px solid rgba(43,212,106,0.5)' : '0'; v.plAccept = this.plAccept;
  // captains
  v.caOp = on('cap') ? 1 : 0; v.caPe = on('cap') ? 'auto' : 'none'; v.caRot = s.caRot; v.caDur = s.caDur; v.caCol = s.caPh === 0 ? '#4A8CFF' : (s.caPh === 1 ? '#FF8A3D' : '#FFFFFF');
  v.caTitle = s.caPh === 0 ? 'Капитан спецназа' : (s.caPh === 1 ? 'Капитан атаки' : 'Капитаны выбраны'); v.caSub = s.caPh === 2 ? 'Переходим к выбору игроков' : 'Стрелка случайно выберет одного из десяти';
  ['A', 'B'].forEach((t, q) => { const k = s.caps[q]; v['cs' + t + 'N'] = k >= 0 ? mN(k) : 'Ждём выбора'; v['cs' + t + 'NC'] = k >= 0 ? '#FFFFFF' : 'rgba(255,255,255,0.4)'; av('cs' + t, k); });
  for (let k = 0; k < 10; k++) { const m = M[k], c = s.caps[0] === k ? '#4A8CFF' : (s.caps[1] === k ? '#FF8A3D' : ''); v['cn' + k + 'N'] = m ? m[0] : ''; v['cn' + k + 'E'] = m ? m[3] : ''; av('cn' + k, k, c ? '2px solid ' + c : (m && m[7] === 0 ? '1px solid rgba(255,85,0,0.6)' : '')); v['cn' + k + 'Op'] = s.caPh === 2 && !c ? 0.45 : 1; }
  // draft
  v.drOp = on('draft') ? 1 : 0; v.drPe = on('draft') ? 'auto' : 'none'; v.drSlot = Math.min(8, s.dI); v.drT = s.dT; v.drTC = s.dT <= 5 ? '#FF3B45' : '#2BD46A';
  ['A', 'B'].forEach((t, q) => { const k = s.caps[q]; v['dc' + t + 'N'] = k >= 0 ? mN(k) : ''; v['dc' + t + 'E'] = k >= 0 ? M[k][3] : ''; av('dc' + t, k, '0'); lv('dc' + t, k); const T = q ? s.tB : s.tA;
    for (let j = 0; j < 5; j++) { const kk = T[j], key = 'ts' + t + j; v[key + 'T'] = kk !== undefined ? mI(kk) : ''; v[key + 'B'] = kk !== undefined ? '#1C1C21' : 'transparent'; v[key + 'D'] = kk !== undefined ? (q ? 'rgba(255,138,61,0.7)' : 'rgba(74,140,255,0.7)') : 'rgba(255,255,255,0.12)'; } });
  const avg = t => t.length ? Math.round(t.reduce((x, k) => x + M[k][3], 0) / t.length) : 0; const aA = avg(s.tA), aB = avg(s.tB), pA = aA && aB ? Math.round(100 / (1 + Math.pow(10, (aB - aA) / 400))) : 50;
  v.drAvgA = aA || '—'; v.drAvgB = aB || '—'; v.drBal = pA + ' : ' + (100 - pA); v.drBalW = pA + '%';
  const myT = s.tA.includes(0) ? 'A' : (s.tB.includes(0) ? 'B' : ''); const due = 'ABBAABBA'[s.dI] || 'A';
  v.drQ = myT ? 'ТЕБЯ ВЫБРАЛ ' + (myT === 'A' ? 'СПЕЦНАЗ' : 'АТАКА') : 'КТО ТЕБЯ ВЫБЕРЕТ?'; v.drQs = s.tA.length + s.tB.length >= 10 ? 'Составы собраны' : 'Выбирает ' + mN(due === 'A' ? s.caps[0] : s.caps[1]);
  const picked = new Set(s.tA.concat(s.tB)); const rows = M.map((m, k) => k).filter(k => !s.caps.includes(k)).sort((a, b) => (M[a][7] < 2 ? 0 : 1) - (M[b][7] < 2 ? 0 : 1));
  for (let r = 0; r < 8; r++) { const k = rows[r], m = M[k], p = 'dr' + r; if (!m) { v[p + 'Op'] = 0; ['N', 'E', 'K', 'A', 'W', 'Tg'].forEach(x => v[p + x] = ''); v[p + 'TgD'] = 'none'; v[p + 'TgC'] = 'transparent'; v[p + 'Ac'] = 'transparent'; av(p, -1); lv(p, -1); continue; }
    const pk = picked.has(k), inA = s.tA.includes(k); v[p + 'N'] = mN(k); v[p + 'E'] = m[3]; v[p + 'K'] = m[4]; v[p + 'A'] = m[5]; v[p + 'W'] = m[6] + '%'; av(p, k); lv(p, k); v[p + 'Op'] = pk ? 0.4 : 1;
    v[p + 'Ac'] = m[7] < 2 ? '#FF5500' : 'rgba(255,255,255,0.08)'; v[p + 'Tg'] = pk ? (inA ? 'СПЕЦНАЗ' : 'АТАКА') : (m[7] === 0 ? 'ЭТО ТЫ' : (m[7] === 1 ? 'ПАТИ' : '')); v[p + 'TgC'] = pk ? (inA ? '#4A8CFF' : '#FF8A3D') : '#FF7A33'; v[p + 'TgD'] = v[p + 'Tg'] ? 'inline-block' : 'none'; }
  // ban
  v.bnOp = on('ban') ? 1 : 0; v.bnPe = on('ban') ? 'auto' : 'none'; v.bnT = String(s.bT).padStart(2, '0'); v.bnStep = Math.min(6, s.bans.length + 1);
  const turn = s.bans.length % 2, mine = myT === (turn ? 'B' : 'A'), done = s.bans.length >= 6; v.bnCol = done ? '#2BD46A' : (turn ? '#FF8A3D' : '#4A8CFF');
  v.bnTurn = done ? 'Карта выбрана' : (mine ? 'Ход твоего капитана' : 'Ход соперника'); v.bnSub = done ? 'Играем на ' + this.PLM[s.mMap][0] : 'Капитан ' + mN(s.caps[turn]) + ' · ' + (turn ? 'Атака' : 'Спецназ');
  const nb = t => s.bans.filter(b => b[1] === t).length; v.sdAS = nb(0) + ' из 3 банов'; v.sdBS = nb(1) + ' из 3 банов'; v.sdABd = !done && turn === 0 ? 'rgba(74,140,255,0.6)' : 'rgba(255,255,255,0.08)'; v.sdBBd = !done && turn === 1 ? 'rgba(255,138,61,0.6)' : 'rgba(255,255,255,0.08)';
  [['#2BD46A', '#2BD46A', 'rgba(255,255,255,0.75)'], ['#0B0B0C', '#FF5500', '#FFFFFF'], ['#0B0B0C', 'rgba(255,255,255,0.2)', 'rgba(255,255,255,0.4)'], ['#0B0B0C', 'rgba(255,255,255,0.2)', 'rgba(255,255,255,0.4)'], ['#0B0B0C', 'rgba(255,255,255,0.2)', 'rgba(255,255,255,0.4)']].forEach((c, i) => { v['st' + i + 'B'] = c[0]; v['st' + i + 'D'] = c[1]; v['st' + i + 'C'] = c[2]; });
  for (let i = 0; i < 7; i++) { const b = s.bans.find(x => x[0] === i), fin = done && !b; v['mp' + i + 'Op'] = b ? 0.35 : 1; v['mp' + i + 'G'] = b ? 1 : 0; v['mp' + i + 'D'] = fin ? '#FF5500' : 'rgba(255,255,255,0.08)'; v['mp' + i + 'Tg'] = b ? 'БАН · ' + (b[1] ? 'АТАКА' : 'СПЕЦНАЗ') : (fin ? 'КАРТА МАТЧА' : ''); v['mp' + i + 'TgC'] = b ? '#FF5A5A' : '#FF7A33'; v['mp' + i + 'TgD'] = b || fin ? 'inline-block' : 'none'; }
  // teams
  v.tmOp = on('teams') ? 1 : 0; v.tmPe = on('teams') ? 'auto' : 'none'; v.tmAvgA = aA || '—'; v.tmAvgB = aB || '—'; v.tmWA = pA + '%'; v.tmPA = pA + '%'; v.tmPB = (100 - pA) + '%'; v.tmBalT = Math.abs(pA - 50) <= 10 ? 'ХОРОШИЙ БАЛАНС' : 'ЕСТЬ ПЕРЕВЕС';
  ['A', 'B'].forEach((t, q) => { const T = q ? s.tB : s.tA; for (let j = 0; j < 5; j++) { const k = T[j], p = 'tm' + t + j; v[p + 'N'] = k !== undefined ? mN(k) : '—'; v[p + 'E'] = k !== undefined ? M[k][3] : ''; av(p, k); v[p + 'D'] = k === 0 ? 'rgba(255,85,0,0.6)' : 'rgba(255,255,255,0.08)'; } });
  // map
  const mp = this.PLM[s.mMap] || this.PLM[5]; v.mMap = mp[0]; v.mMapU = mp[0].toUpperCase(); v.ldC1 = mp[1]; v.ldC2 = mp[2]; { const mi = this.PLMI[this.PLM.indexOf(mp)] || ['', '']; v.ldImg = mi[0] || ''; v.ldImgS2 = mi[1] || ''; v.ldImgD = mi[0] ? 'block' : 'none'; v.ldImgS = on('load') ? 1.08 : 1; } v.ldOp = on('load') ? 1 : 0; v.ldPe = on('load') ? 'auto' : 'none';
  // match room
  v.maOp = on('match') ? 1 : 0; v.maPe = on('match') ? 'auto' : 'none'; v.mId = s.mId; v.mHost = M[s.mHost] ? mN(s.mHost) : '—'; v.mSid = s.mSid || '—';
  v.mTm = Math.floor(s.mT / 60) + ':' + String(s.mT % 60).padStart(2, '0'); v.mTmT = s.mT > 0 ? 'Хост собирает игровое лобби. Заявления и результат откроются после таймера.' : 'Время на заход вышло. Можно подать заявление или результат.';
  v.mcD = s.mLive && s.plv === 'home' ? 'flex' : 'none'; v.plResume = this.plResume; v.plMin = this.plMin; v.plEnd = this.plEnd; v.plCopyM = this.plCopyM; v.plCopyId = this.plCopyId; v.plVoice = this.plVoice; v.plChIn = this.plChIn; v.plSend = this.plSend; v.plImg = this.plImg; v.chIn = s.chIn || '';
  v.vcL = s.voice ? 'Ты в голосе команды' : 'Подключиться к голосу'; v.vcS = s.voice ? (myT === 'B' ? 'Террористы' : 'Спецназ') + ' · 3 из 5' : ''; v.vcSD = s.voice ? 'inline' : 'none'; v.vcBd = s.voice ? 'rgba(43,212,106,0.5)' : 'rgba(255,255,255,0.08)'; v.vcBg = s.voice ? 'rgba(43,212,106,0.08)' : '#111114';
  const PT = { 1: '#9B6BFF', 2: '#2BD46A', 3: '#3FB3E0', 4: '#FFC53D' };
  ['A', 'B'].forEach((t, q) => { const T = q ? s.tB : s.tA; for (let j = 0; j < 5; j++) { const k = T[j], m = M[k], p = 'mr' + t + j; lv(p, k);
    v[p + 'N'] = m ? mN(k) : '—'; v[p + 'NC'] = k === 0 ? '#FF7A33' : '#FFFFFF'; v[p + 'S'] = m ? 'K/D ' + m[4] + ' · AVG ' + m[5] : ''; v[p + 'Bg'] = k === 0 ? 'linear-gradient(90deg, rgba(255,85,0,0.16), rgba(255,85,0,0.06))' : 'transparent'; v[p + 'Ln'] = k === 0 || (j > 0 && T[j - 1] === 0) ? 'transparent' : 'rgba(255,255,255,0.06)';
    v[p + 'Cap'] = q ? '#FF8A3D' : '#4A8CFF'; v[p + 'CapD'] = m && s.caps[q] === k ? 'inline' : 'none'; v[p + 'Pt'] = m && m[8] ? PT[m[8]] : 'transparent'; v[p + 'PtD'] = m && m[8] ? 'inline-block' : 'none';
    v[p + 'RpD'] = m && k !== 0 ? 'flex' : 'none'; v[p + 'Rp'] = () => this.plReport(k); } });
  const ch = s.chat || []; v.chE = ch.length ? 'none' : 'flex';
  for (let i = 0; i < 6; i++) { const c = ch[i]; v['ch' + i + 'D'] = c ? 'flex' : 'none'; v['ch' + i + 'N'] = c ? c[0] : ''; v['ch' + i + 'T'] = c ? c[1] : ''; v['ch' + i + 'Al'] = c && c[2] ? 'flex-end' : 'flex-start'; v['ch' + i + 'B'] = c && c[2] ? 'rgba(255,85,0,0.16)' : 'rgba(255,255,255,0.05)'; v['ch' + i + 'NC'] = c && c[2] ? '#FF9A5C' : (c && M[s.mHost] && c[0] === M[s.mHost][0] ? '#FFC53D' : 'rgba(255,255,255,0.6)'); }
  return v;
}
"""
