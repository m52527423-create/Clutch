# Live parties and lobbies (server: src/live.ts + Hub WebSocket). Exec'd last in friends_ui.py.
# In the app (window.__clutchLive from app.js) the server snapshot drives the existing play screens:
# party, lobby list, lobby, accept, captains, draft, teams, veto, match room. In the design canvas
# there is no server, so the demo simulation stays as it was.

LV_ERR = {"too_early": "Выйти без скрина можно через 5 минут после начала", "use_skip": "Выйти из матча можно, отправив скрин или кнопкой «Без скрина»", "in_match": "Матч уже идёт", "not_lead": "Это решает лидер пати", "party_full": "В пати максимум 3 игрока",
          "lobby_full": "В лобби нет мест", "started": "Матч в этом лобби уже начался", "no_invite": "Приглашение устарело",
          "bots_off": "Боты выключены: включи тест-режим в админ-панели", "not_turn": "Сейчас не твой ход", "taken": "Уже выбран",
          "no_room": "Не помещается в команду", "in_party": "Уже в пати", "self": "", "mm_ban": "У тебя мут: поиск матчей закрыт",
          "no_player": "Игрок не найден", "network": "Нет связи с сервером", "offline": "Нет связи с сервером", "no_lobby": "Сначала зайди в лобби",
          "no_match": "", "no_draft": "", "no_ban": "", "empty": ""}

_BOT_ICO = '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#FF9A5C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="8" width="14" height="11" rx="3"></rect><path d="M12 4v4M9 13h.01M15 13h.01M9.5 16.5h5M3 12v3M21 12v3"></path></svg>'

# the incoming party invite: a card at the top of the screen
LV_INV = f'''<div role="dialog" aria-label="Приглашение в пати" style="position: absolute; left: 12px; right: 12px; top: 10px; z-index: 75; display: {H("lvInD")}; align-items: center; gap: 12px; padding: 12px 12px 12px 14px; border-radius: 20px; background: #16161A; border: 1px solid rgba(255,122,51,0.55); box-shadow: 0 14px 40px rgba(0,0,0,0.6), 0 0 24px rgba(255,85,0,0.18); transform: translateY({H("lvInY")}); transition: transform 0.35s cubic-bezier(.2,1.2,.4,1)">
<span style="width: 40px; height: 40px; border-radius: 12px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; background: rgba(255,85,0,0.16)"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#FF9A5C" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="3.2"></circle><path d="M3 19c0-3.3 2.7-6 6-6s6 2.7 6 6"></path><path d="M17 8v6M14 11h6"></path></svg></span>
<span style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"><span style="font-family: 'Chakra Petch', sans-serif; font-size: 14.5px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("lvInT")}</span><span style="font-size: 12px; color: rgba(255,255,255,0.55)">Приглашение в пати</span></span>
<button type="button" onClick="{H("lvInNo")}" aria-label="Отклонить" style="width: 40px; height: 40px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.14); background: rgba(255,255,255,0.04); color: rgba(255,255,255,0.75); font-size: 18px; flex-shrink: 0; padding: 0">✕</button>
<button type="button" onClick="{H("lvInOk")}" style="height: 40px; padding: 0 14px; border-radius: 12px; border: 0; background: linear-gradient(180deg, #FF7A33, #FF5500); color: #0B0B0C; font-family: 'Chakra Petch', sans-serif; font-size: 13px; font-weight: 700; letter-spacing: 1px; flex-shrink: 0">ПРИНЯТЬ</button></div>'''
TOPLAYER = LV_INV + "\n" + TOPLAYER

STATE_ADD = STATE_ADD + " lvIn: [], lvBots: false, lvBotsOn: false, lvLead: true, lvInvK: [], lvMemK: [], lvSt: '',"
import json as _lj
JS_ADD = JS_ADD + "\nLVE = " + _lj.dumps(LV_ERR, ensure_ascii=False) + ";\n" + r"""
/* ---------- live lobbies: the server decides, the screens show ---------- */
lv_() { return !!(this.LS || (typeof window !== 'undefined' && window.__clutchLive)); }
/* other players' paid gradient nicks, by nick: lobby pool [13] and server players (RU) */
ncMap_(s) { if (this.ncmV_ && this.ncmK_[0] === this.PLP && this.ncmK_[1] === this.RU && this.ncmK_[2] === this.PLF) return this.ncmV_; const M = {};
  Object.keys(this.RU || {}).forEach(k => { const u = this.RU[k]; if (u && u.nick && u.nc) M[u.nick] = u.nc; });
  (this.PLP || []).forEach(p => { if (p && p[13]) M[p[0]] = p[13]; });
  (this.PLF || []).forEach(p => { if (p && p[10]) M[p[0]] = p[10]; });
  this.ncmK_ = [this.PLP, this.RU, this.PLF]; this.ncmV_ = M; return M; }
lvSend_(o) { return window.__clutchLive ? window.__clutchLive(o) : Promise.resolve({ ok: false, e: 'offline' }); }
lvDo_(o, okMsg) { return this.lvSend_(o).then(r => { if (!r || !r.ok) this.lvErr_(r && r.e); else if (okMsg) this.showToast(okMsg); return r || {}; }); }
lvErr_(e) { const t = this.LVE[e]; if (t === '') return; this.showToast(t || 'Не получилось, попробуй ещё раз'); }
lvNow_() { return Date.now() + (this.lvOff_ || 0); }
lvLeft_(due) { return Math.max(0, Math.ceil((due - this.lvNow_()) / 1000)); }
lvOpen_() { if (this.state.phase !== 5 || this.state.hstep < 5) return; this.click(); this.swipe(); this.setState(Object.assign(this.closeAll(), { pl: true })); }
lvKick_(k) { const i = this.state.party[k - 1], f = this.PLF[i]; if (!f) return; if (!this.state.lvLead) { this.click(); this.showToast(this.LVE.not_lead); return; } this.click(); this.lvDo_({ a: 'p_kick', k: f[7] }); }
lvJoin_(l) { if (this.mmBlock_ && this.mmBlock_()) return; const o = this.state.lobs[l]; if (!o) return; this.click(); this.whoosh(); this.lvDo_({ a: 'l_join', id: o.id }); }
lvLeave_() { this.click(); this.swipe(); this.lvDo_({ a: 'l_leave' }); }
lvAccept_() { if (this.state.iAcc) return; this.click(); this.plSnd_(880, 0.25, 0.05, 'triangle', 0, 3000); this.setState({ iAcc: true }); this.lvDo_({ a: 'm_acc' }); }
lvBan_(m) { this.plSnd_(180, 0.18, 0.16, 'sine', 0, 600); this.plTk_(); this.setState({ mSel: -1 }); this.lvDo_({ a: 'm_ban', m }); }
lvPick_(k) { this.click(); this.plTk_(); this.lvDo_({ a: 'm_pick', k }); }
lvChat_() { const t = (this.state.chIn || '').trim(); if (!t) return; this.click(); this.setState({ chIn: '' }); this.lvDo_({ a: 'm_chat', t }); }
lvCan_(i, on) { this.click(); if (on) this.beep(440, 330, 0.15, 0.05, 'triangle'); this.setState({ cn: false }); this.lvDo_({ a: 'm_cancel', on }, on ? 'Голос за отмену учтён' : 'Голос за отмену забран'); }
lvEnd_() { this.click(); this.lvSend_({ a: 'm_leave' }); this.plStop_('mt'); this.setState({ mLive: false, plv: 'home', voice: false }); this.showToast('Матч закрыт'); }
lvAddBot = () => { this.click(); this.lvDo_({ a: 'p_bot' }, 'Бот в пати'); };
lvFill = () => { this.click(); this.lvDo_({ a: 'l_bots' }); };
lvInOk = () => { const i = this.state.lvIn[0]; if (!i) return; this.click(); this.lvDo_({ a: 'p_acc', id: i.id }, 'Ты в пати ' + i.nick).then(r => { if (r.ok && !this.state.pl) this.lvOpen_(); }); };
lvInNo = () => { const i = this.state.lvIn[0]; if (!i) return; this.click(); this.setState({ lvIn: this.state.lvIn.slice(1) }); this.lvSend_({ a: 'p_dec', id: i.id }); };
lvBotsTg = () => { const on = !this.state.lvBotsOn; this.click(); this.setState({ lvBotsOn: on }); this.srv_('admin/livebots', { on }).then(r => { if (!r || !r.ok) { this.setState({ lvBotsOn: !on }); this.showToast(r && r.error === 'forbidden' ? 'Это может владелец или админ' : 'Не получилось'); return; } this.showToast(on ? 'Тест-режим включён: боты в пати и лобби' : 'Боты выключены'); }); };
/* the 5 minutes to gather in the game count from the room's start on the server (room due = start + 3 h) */
lvRoomT_(L) { return Math.max(0, 300 - Math.floor((this.lvNow_() - (L.due - 3 * 3600000)) / 1000)); }
lvTimers_() { const L = this.LS && this.LS.lobby, s = this.state; if (!L) { this.plStop_('lvt'); return; } const up = {};
  if (L.st === 'acc') up.accT = this.lvLeft_(L.due); if (L.st === 'draft') up.dT = this.lvLeft_(L.due); if (L.st === 'ban') up.bT = this.lvLeft_(L.due);
  if (L.st === 'room') up.mT = this.lvRoomT_(L);
  if (L.st === 'wait') up.lbSec = Math.max(0, Math.floor((Date.now() - (this.lvJoinAt_ || Date.now())) / 1000));
  if (Object.keys(up).some(k => up[k] !== s[k])) this.setState(up); }
lvCapAnim_(caps) { this.lvCapA_ = true; this.setState({ caps: [-1, -1], caPh: 0, caRot: 0, caDur: 0 });
  const spin = (k, ph, at) => { this.later_(() => { const cur = this.state.caRot; const target = cur - (cur % 360) + 1080 + k * 36; this.plSpinTicks_(cur, target, 2.8); this.setState({ caDur: 2.8, caRot: target, caPh: ph }); }, at); };
  spin(caps[0], 0, 700); this.later_(() => { this.plLock_(); this.setState({ caps: [caps[0], -1], caPh: 1 }); }, 3550);
  spin(caps[1], 1, 4500); this.later_(() => { this.plLock_(); this.setState({ caps: [caps[0], caps[1]], caPh: 2 }); this.lvCapA_ = false; }, 7350); }
/* one server snapshot → the state the play screens already know */
liveApply_(S) {
  if (!S || !S.me) return;
  this.LS = S; this.lvOff_ = S.now - Date.now();
  const s = this.state, me = S.me, P = S.people || {}, nick = k => (P[k] || {}).nick || '—';
  const pk = S.party ? S.party.mem.filter(k => k !== me) : [];
  const pool = [], ix = {}, put = k => { if (ix[k] !== undefined) return ix[k]; const p = P[k] || {}; ix[k] = pool.length;
    pool.push([p.nick || '—', p.ct || '', '#FFFFFF', p.elo || 1000, p.kd || '—', p.avg || '—', p.wr || 0, k, p.av ? '/api/av/' + k : '', p.played || 0, !!p.bot, p.fEq == null ? -1 : p.fEq, p.bEq == null ? -1 : p.bEq, p.nc || '', p.cc || '']); return ix[k]; };
  const lobs = (S.lobbies || []).map(l => ({ id: l.id, p: l.pl.map(put), st: l.st === 'wait' ? 0 : 1 }));
  const F = pk.map(k => { const p = P[k] || {}; return [p.nick || '—', p.ct || '', '#FFFFFF', p.elo || 1000, p.on || p.bot ? 'online' : 'offline', p.fEq == null ? -1 : p.fEq, p.bEq == null ? -1 : p.bEq, k, !!p.bot, p.cc || '', p.nc || '', p.av ? '/api/av/' + k : '']; });
  const up = { lvIn: (S.invites || []).map(i => ({ id: i.id, nick: nick(i.from) })), lvBots: !!S.bots, lvBotsOn: !!S.bots, lvLead: !S.party || S.party.lead === me,
    lvInvK: S.party ? S.party.inv : [], lvMemK: pk, party: F.map((_, i) => i), invd: [], lobs, plOn: Math.max(1, Object.values(P).filter(p => p.on && !p.bot).length) };
  const L = S.lobby, prev = this.lvSt_ || '';
  if (!L) {
    if (['lobby', 'cap', 'draft', 'teams', 'ban', 'load'].includes(s.plv)) up.plv = 'home';
    if (s.acc) up.acc = false;
    up.myLob = -1; up.lobP = [];
    if (prev && prev !== 'wait' && prev !== 'room') this.showToast('Матч отменён — не все приняли');
    if (prev === 'room' && s.mLive) { up.mLive = false; up.plv = 'home'; }
    this.lvSt_ = ''; this.lvMid_ = 0; this.plStop_('lvt');
  } else {
    // stable order: me, my party, the others (the screens address players by this index)
    let K = this.lvMK_;
    if (this.lvMid_ !== L.id || !K || K.length !== L.pl.length || !L.pl.every(k => K.includes(k)))
      K = this.lvMK_ = [me].concat(pk.filter(k => L.pl.includes(k))).concat(L.pl.filter(k => k !== me && !pk.includes(k)));
    if (this.lvMid_ !== L.id) this.lvJoinAt_ = Date.now();
    this.lvMid_ = L.id;
    const gNo = {}; let gn = 1; const myG = L.grp[me]; if (myG) gNo[myG] = gn++;
    K.forEach(k => { const g = L.grp[k]; if (g && !gNo[g]) gNo[g] = gn++; });
    const M = K.map((k, i) => { const p = P[k] || {}; return [p.nick || '—', p.ct || '', '#FFFFFF', p.elo || 1000, p.kd || '—', p.avg || '—', p.wr || 0, i === 0 ? 0 : (pk.includes(k) ? 1 : 2), L.grp[k] ? gNo[L.grp[k]] : 0, i % 8, p.bEq == null ? -1 : p.bEq, p.played || 0, p.fEq == null ? -1 : p.fEq, k, p.av ? '/api/av/' + k : '', !!p.bot]; });
    const idx = k => K.indexOf(k);
    const others = K.slice(1).filter(k => !pk.includes(k));
    Object.assign(up, { M, lobP: others.map(put), lbId: L.id, myLob: lobs.findIndex(o => o.id === L.id) });
    if (L.st !== 'cap' || !this.lvCapA_) up.caps = L.caps.length ? L.caps.map(idx) : [-1, -1];
    up.tA = L.tA.map(idx); up.tB = L.tB.map(idx); up.picks = L.picks.map(x => [idx(x[0]), x[1]]); up.dI = L.picks.length; up.bans = L.bans; if (L.map >= 0) up.mMap = L.map;
    const LVk = [me].concat(pk.filter(k => L.pl.includes(k))).concat(others), O = LVk.map((k, j) => j).filter(j => j > 0).sort((a, b) => (L.acc.includes(LVk[b]) ? 1 : 0) - (L.acc.includes(LVk[a]) ? 1 : 0));
    up.accO = O; up.accN = O.filter(j => L.acc.includes(LVk[j])).length; up.iAcc = L.acc.includes(me);
    if (L.picks.length > (s.picks || []).length && L.st === 'draft') { const lp = L.picks[L.picks.length - 1]; up.dLast = nick(lp[0]); up.dLastOn = true; this.later_(() => this.setState({ dLastOn: false }), 1100); if (lp[0] === me) this.plSnd_(659.3, 0.5, 0.05, 'triangle', 0, 2600); }
    const st = L.st;
    if (st === 'wait') { up.plv = s.plv === 'match' ? 'home' : 'lobby'; up.acc = false; }
    if (st === 'wait' && s.plv !== 'lobby') this.later_(() => { try { document.querySelectorAll('.scr').forEach(e => { if (e.scrollTop && e.textContent.indexOf('В ЛОББИ') >= 0) e.scrollTop = 0; }); } catch (e) {} }, 60);
    else if (st === 'acc') { up.plv = 'lobby'; up.acc = true; up.accT = this.lvLeft_(L.due); }
    else if (st === 'room') {
      up.mId = L.match; up.mHost = idx(L.host); up.mSid = L.sid; up.chat = L.chat.slice(-6).map(c => [nick(c[0]), c[1], c[0] === me ? 1 : 0]);
      up.cnV = L.cv.length; up.cnMy = L.cv.includes(me) ? 0 : -1; up.mCan = L.done === 'cancel'; up.acc = false;
      if (!s.mLive && !L.done) Object.assign(up, { plv: 'match', mLive: true, mT: this.lvRoomT_(L), rs: false, rsImg: '', rsBusy: false, mRes: '', mResImg: '', cn: false, voice: false });
    } else { up.plv = st; up.acc = false; }
    if (st !== prev) {
      if (st === 'acc') this.plFound_();
      if (st === 'wait' && prev === 'acc') this.showToast('Не все приняли — ищем дальше');
      if (['cap', 'draft', 'teams', 'ban', 'load', 'room'].includes(st)) { this.swipe(); if (!s.pl) Object.assign(up, this.closeAll(), { pl: true }); }
      if (st === 'cap') { if (prev === 'acc' || prev === 'wait') { this.lvCapAnim_(up.caps && up.caps[0] >= 0 ? up.caps : L.caps.map(idx)); Object.assign(up, { caps: [-1, -1], caPh: 0, caRot: 0, caDur: 0 }); } else up.caPh = 2; }
      if (st === 'teams') this.plSnd_(392, 0.6, 0.05, 'triangle', 0, 2200);
      if (st === 'ban') { const now = new Date(), mo = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'][now.getMonth()]; up.mSel = -1; up.bnDate = now.getDate() + ' ' + mo + ' ' + now.getFullYear() + ' · ' + String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0'); }
      if (st === 'load') { this.plSnd_(523.3, 0.8, 0.05, 'triangle', 0, 2400); this.plSnd_(784, 0.8, 0.04, 'triangle', 0.1, 2400); }
      this.lvSt_ = st;
    }
    if (st === 'cap' && this.lvCapA_) { delete up.caPh; }
    if (L.done && (this.lvDone_ || 0) !== L.id) {
      this.lvDone_ = L.id;
      const msg = L.done === 'sent' ? 'Результат отправлен модераторам — матч закрыт' : L.done === 'cancel' ? 'Игра отменена · ELO не меняется' : 'Время матча вышло — матч закрыт';
      this.later_(() => { if (this.state.mLive) this.plClose_(msg); else this.lvSend_({ a: 'm_leave' }); }, L.done === 'cancel' ? 2200 : 300);
    }
    this.plIv_('lvt', () => this.lvTimers_(), 500);
  }
  this.PLP = pool; this.PLF = F; this.tmV_ = null;
  this.setState(up);
}
"""
# guards: in the app the server drives these; in the canvas the demo runs as before
def _guard(head, body):
    global JS_ADD
    i = JS_ADD.rfind(head)
    assert i >= 0, head
    JS_ADD = JS_ADD[:i + len(head)] + body + JS_ADD[i + len(head):]
for _h, _b in [("plOpen() { ", "if (this.lv_()) return this.lvOpen_(); "), ("plTick_() { ", "if (this.lv_()) return; "),
               ("plKick(k) { ", "if (this.lv_()) return this.lvKick_(k); "), ("plJoin(l) { ", "if (this.lv_()) return this.lvJoin_(l); "),
               ("plLeave = () => { ", "if (this.lv_()) return this.lvLeave_(); "), ("plAccept = () => { ", "if (this.lv_()) return this.lvAccept_(); "),
               ("plDoBan_(m) { ", "if (this.lv_()) return this.lvBan_(m); "), ("plSend = () => { ", "if (this.lv_()) return this.lvChat_(); "),
               ("plCanVote(i) { ", "if (this.lv_()) return this.lvCan_(i, true); "), ("plCanUn = () => { ", "if (this.lv_()) return this.lvCan_(-1, false); "),
               ("plEnd = () => { ", "if (this.lv_()) return this.lvEnd_(); "), ("plClose_(msg) { ", "if (this.lv_()) this.lvSend_({ a: 'm_leave' }); "),
               ("plAccStart_() { ", "if (this.lv_()) return; "), ("plCapStart_() { ", "if (this.lv_()) return; "), ("plDraftStart_() { ", "if (this.lv_()) return; "),
               ("plBanStart_() { ", "if (this.lv_()) return; "), ("plTeamsFirst_() { ", "if (this.lv_()) return; "), ("plMatch_() { ", "if (this.lv_()) return; "),
               ("plFill_() { ", "if (this.lv_()) return; ")]:
    _guard(_h, _b)
_d = "srv_(path, body) {\n"
assert JS_ADD.count(_d) == 1
JS_ADD = JS_ADD.replace(_d, _d + "  if (path === 'admin/livebots') return new Promise(r => setTimeout(() => r({ ok: true, on: !!(body && body.on) }), 200));\n", 1)
# tags of lobby players come from the live pool (gradient colour in [14]); the cache follows the pool
_t = "tagMap_(s) { const RU = this.RU || {}, n = Object.keys(RU).length; if (this.tmV_ && this.tmK_[0] === n && this.tmK_[1] === s.clV && this.tmK_[2] === this.RU) return this.tmV_;"
assert JS_ADD.count(_t) == 1
JS_ADD = JS_ADD.replace(_t, "tagMap_(s) { const RU = this.RU || {}, n = Object.keys(RU).length; if (this.tmV_ && this.tmK_[0] === n && this.tmK_[1] === s.clV && this.tmK_[2] === this.RU && this.tmK_[3] === this.PLP) return this.tmV_;", 1)
_t = "(this.PLP || []).concat(this.PLF || []).forEach(p => { if (p && p[1]) M[p[0]] = [p[1], '', TC[p[1]] || '#FFFFFF']; });"
assert JS_ADD.count(_t) == 1
JS_ADD = JS_ADD.replace(_t, "(this.PLP || []).concat(this.PLF || []).forEach(p => { if (p && p[1]) M[p[0]] = [p[1], (p.length > 14 ? p[14] : p.length > 9 ? p[9] : '') || '', TC[p[1]] || '#FFFFFF']; });", 1)
_t = "this.tmK_ = [n, s.clV, this.RU]; this.tmV_ = M; return M; }"
assert JS_ADD.count(_t) == 1
JS_ADD = JS_ADD.replace(_t, "this.tmK_ = [n, s.clV, this.RU, this.PLP]; this.tmV_ = M; return M; }", 1)

RENDER_FN = RENDER_FN + r"""
liveVals(s) {
  const v = {}, LS = this.LS, L = LS && LS.lobby;
  /* avatars: lobby list chips and the ten lobby tiles */
  const avOf = (x) => typeof x === 'string' && /^(\/|https?:|data:)/.test(x) ? x : '', PP = this.PLP || [], FF = this.PLF || [];
  const LVL = [['me']].concat((s.party || []).map(i => ['f', i])).concat((s.lobP || []).map(i => ['p', i]));
  for (let j = 0; j < 10; j++) { const e = LVL[j], u = !e ? '' : e[0] === 'me' ? (s.avUrl || '') : e[0] === 'f' ? avOf((FF[e[1]] || [])[11]) : avOf((PP[e[1]] || [])[8]); v['lv' + j + 'Av'] = u; v['lv' + j + 'Img'] = u ? 1 : 0; }
  for (let l = 0; l < 5; l++) { const o = (s.lobs || [])[l] || { p: [] }; for (let j = 0; j < 10; j++) { const i = o.p[j], u = i === undefined ? '' : avOf((PP[i] || [])[8]); v['lc' + l + '_' + j + 'Av'] = u; v['lc' + l + '_' + j + 'AvD'] = u ? 'block' : 'none'; } }
  v.lvInD = s.lvIn.length && s.phase === 5 ? 'flex' : 'none'; v.lvInY = s.lvIn.length ? '0px' : '-140%'; v.lvInT = s.lvIn.length ? s.lvIn[0].nick + ' зовёт тебя в пати' : ''; v.lvInOk = this.lvInOk; v.lvInNo = this.lvInNo;
  v.plEndD = this.lv_() ? 'none' : 'block';
  v.lvBotD = LS && s.lvBots && s.lvLead ? 'flex' : 'none'; v.lvAddBot = this.lvAddBot;
  v.lvFillD = LS && s.lvBots && L && L.st === 'wait' ? 'flex' : 'none'; v.lvFill = this.lvFill;
  v.lvTbB = s.lvBotsOn ? '#2BD46A' : 'rgba(255,255,255,0.14)'; v.lvTbX = s.lvBotsOn ? '20px' : '0px'; v.lvTbA = s.lvBotsOn ? 'true' : 'false'; v.lvBotsTg = this.lvBotsTg; v.lvTbD = (s.perms || []).some(p => p === 'settings' || p === 'economy') ? 'flex' : 'none'; v.lvTbS = s.lvBotsOn ? 'Включён: в пати и лобби можно добавлять ботов' : 'Выключен: ботов добавить нельзя';
  { const M = s.M || [], h = M[s.mHost], u = h ? (h[14] || (s.mHost === 0 ? s.avUrl : '')) : ''; v.mHAv = u || 'data:image/gif;base64,R0lGODlhAQABAAAAACw='; v.mHAvD = u ? 'block' : 'none'; }
  { const M = s.M || [], h = M[s.mHost], nk = h ? h[0] : ''; let tg = null, nc = '';
    if (h && s.mHost === 0) { if (s.myClan) tg = [s.myClan.tag, s.myClan.color || '', '']; nc = s.myNc && this.ncOn_ && this.ncOn_() ? s.myNc : ''; }
    else if (h) { const T = this.tagMap_ ? this.tagMap_(s) : {}; tg = T[nk] || null; nc = (this.ncMap_ ? this.ncMap_(s) : {})[nk] || ''; }
    v.mHTg = tg ? '[' + tg[0] + ']' : ''; v.mHTgD = tg ? 'inline' : 'none'; v.mHTgNc = tg && tg[1] ? 'nc nc-' + tg[1] : ''; v.mHTgC = tg && !tg[1] && tg[2] ? tg[2] : '#FFFFFF'; v.mHNc = nc ? 'nc nc-' + nc : ''; }
  for (let l = 0; l < 5; l++) v['lD' + l] = !this.lv_() || s.lobs[l] ? 'block' : 'none';
  if (!this.lv_()) return v;
  for (let i = 0; i < 5; i++) v['fi' + i + 'D'] = 'none';
  if (!LS) return v;
  // party: who leads, kick only for the leader
  if (!s.lvLead) { v.pcRole0 = 'В ПАТИ'; v.pcRoleC0 = '#2BD46A'; const ld = LS.party && LS.party.lead; for (let k = 1; k < 3; k++) { const f = this.PLF[s.party[k - 1]]; if (f && f[7] === ld) { v['pcRole' + k] = 'ЛИДЕР'; v['pcRoleC' + k] = '#FF9A5C'; } } }
  for (let k = 1; k < 3; k++) { if (!s.lvLead) v['pcKickD' + k] = 'none'; const f = this.PLF[s.party[k - 1]]; if (f) { v['pcTag' + k] = f[1] ? '[' + f[1] + '] ' : ''; v['pcTagC' + k] = '#FFFFFF'; v['pcTagNc' + k] = f[9] ? 'nc nc-' + f[9] : ''; } if (f && f[8]) { v['pcRole' + k] = 'БОТ'; v['pcRoleC' + k] = '#FFC53D'; } }
  // invite sheet: real friends
  const U = s.frL.filter(r => String(r)[0] === 'u');
  for (let j = 0; j < 12; j++) { const r = U[j]; if (!r) continue; const p = 'iu' + j, inP = s.lvMemK.includes(r), pend = s.lvInvK.includes(r), full = 1 + s.lvMemK.length + s.lvInvK.length >= 3;
    const P = this.frP_(r), on = P.st === 'online';
    let Lb = 'ПОЗВАТЬ', B = 'linear-gradient(180deg, #FF7A33, #FF5500)', Fg = '#0B0B0C', Bd = '0';
    if (inP) { Lb = 'В ПАТИ ✓'; B = 'transparent'; Fg = '#2BD46A'; Bd = '1px solid rgba(43,212,106,0.5)'; } else if (pend) { Lb = 'ЖДЁМ…'; B = 'rgba(255,255,255,0.06)'; Fg = '#FFFFFF'; Bd = '1px solid rgba(255,255,255,0.15)'; }
    else if (full || !s.lvLead) { Lb = full ? 'ПАТИ ПОЛНАЯ' : 'ЗОВЁТ ЛИДЕР'; B = 'rgba(255,255,255,0.04)'; Fg = 'rgba(255,255,255,0.35)'; Bd = '1px solid rgba(255,255,255,0.08)'; }
    v[p + 'L'] = Lb; v[p + 'B'] = B; v[p + 'F'] = Fg; v[p + 'Bd'] = Bd;
    v['plInvU' + j] = () => { this.click(); if (inP || pend) return; if (!s.lvLead) { this.showToast(this.LVE.not_lead); return; } this.lvDo_({ a: 'p_inv', k: r }, on ? 'Приглашение отправлено' : P.nick + ' не в сети — бот пришлёт ему приглашение'); }; }
  // draft: my turn as a captain — tap a player or a party
  if (L && L.st === 'draft' && s.M && s.M.length) {
    const M = s.M, caps = s.caps || [-1, -1], due = L.due2 || 'A', capDue = caps[due === 'A' ? 0 : 1], mine = capDue === 0;
    const picked = new Set(s.tA.concat(s.tB)), leftK = M.map((m, k) => k).filter(k => !picked.has(k));
    const groups = []; leftK.forEach(k => { const g = M[k][8]; if (g && !groups.includes(g)) groups.push(g); }); groups.sort((a, b) => a - b);
    const pool = leftK.filter(k => !M[k][8]).sort((a, b) => M[b][3] - M[a][3]);
    for (let c = 0; c < 8; c++) { const k = pool[c]; v['pc2' + c + 'Go'] = mine && k !== undefined ? () => this.lvPick_(M[k][13]) : () => {}; v['pc2' + c + 'PBd'] = mine && k !== undefined ? 'rgba(255,122,51,0.75)' : 'rgba(255,255,255,0.06)'; }
    for (let b = 0; b < 3; b++) { const g = groups[b], mem = g ? leftK.filter(k => M[k][8] === g) : []; v['pb' + b + 'Go'] = mine && mem.length ? () => this.lvPick_(M[mem[0]][13]) : () => {}; }
    if (mine) { const sec = this.lvLeft_(L.due); v.drT = sec; v.drTFs = '50px'; v.drTC = sec <= 5 ? '#FF4D5E' : '#FF9A5C'; v.drSecD = 'block'; v.drQ = 'ТВОЙ ВЫБОР'; v.drQs = 'Нажми на игрока или пати · не успеешь — выберем за тебя'; v.drSt = 'Ты капитан — выбирай'; v.drStI = '👑'; v.drStC = '#FFC53D'; }
  } else { for (let c = 0; c < 8; c++) { v['pc2' + c + 'Go'] = () => {}; v['pc2' + c + 'PBd'] = 'rgba(255,255,255,0.06)'; } for (let b = 0; b < 3; b++) v['pb' + b + 'Go'] = () => {}; }
  return v;
}
"""
RENDER_ADD = RENDER_ADD + " ...this.liveVals(s),"
_a = "src = k => s.avUrl || LG, im = k => (M[k] && M[k][7] === 0 && s.avUrl) ? 1 : 0;"
assert RENDER_FN.count(_a) == 1, 'plVals3 avatars'
RENDER_FN = RENDER_FN.replace(_a, "src = k => (M[k] && M[k][14]) || s.avUrl || LG, im = k => (M[k] && (M[k][14] || (M[k][7] === 0 && s.avUrl))) ? 1 : 0;", 1)

def LIVE_PATCH(s):
    # room: host nick with clan tag and paid nick gradient
    a = 'text-overflow: ellipsis">{{mHost}}</span>'
    assert s.count(a) == 1, 'host nick'
    s = s.replace(a, 'text-overflow: ellipsis"><span class="{{mHTgNc}}" style="display: {{mHTgD}}; color: {{mHTgC}}; margin-right: 0.28em">{{mHTg}}</span><span class="{{mHNc}}">{{mHost}}</span></span>', 1)
    # room: the host's own avatar over the star
    a = '<span style="width: 46px; height: 46px; border-radius: 12px; border: 1.5px solid #FFC53D; background: #121215; display: flex; align-items: center; justify-content: center; flex-shrink: 0">'
    assert s.count(a) == 1, 'host box'
    i = s.index(a) + len(a); j = s.index('</svg>', i) + 6
    s = s[:i] + s[i:j] + '<img src="{{mHAv}}" alt="" style="display: {{mHAvD}}; position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover">' + s[j:]
    s = s.replace(a, a.replace('display: flex; align-items', 'position: relative; overflow: hidden; display: flex; align-items'), 1)
    for l in range(5):
        a = '<div style="position: relative; overflow: hidden; border-radius: 22px; background: linear-gradient(160deg, #141417, #0D0D0F 70%%); border: 1px solid {{lBd%d}};' % l
        assert s.count(a) == 1, ('lobby card', l)
        s = s.replace(a, '<div style="display: {{lD%d}}; position: relative; overflow: hidden; border-radius: 22px; background: linear-gradient(160deg, #141417, #0D0D0F 70%%); border: 1px solid {{lBd%d}};' % (l, l), 1)
    # «+ бот» at the top of the invite sheet
    a = '<div style="display: {{iu0D}}; align-items: center; gap: 12px; padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.06)">'
    assert s.count(a) == 1, 'invite rows'
    bot = ('<button type="button" onClick="{{lvAddBot}}" style="display: {{lvBotD}}; align-items: center; gap: 12px; width: 100%; padding: 10px 0; border: 0; border-bottom: 1px solid rgba(255,255,255,0.06); background: transparent; text-align: left; font-family: inherit">'
           '<span style="width: 42px; height: 42px; border-radius: 10px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; background: rgba(255,85,0,0.12); border: 1px dashed rgba(255,122,51,0.5)">' + _BOT_ICO + '</span>'
           '<span style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 3px"><span style="font-family: \'Chakra Petch\', sans-serif; font-size: 15px; font-weight: 700; color: #FFFFFF">Добавить бота</span><span style="font-size: 12px; color: rgba(255,255,255,0.55)">Тест-режим · бот играет вместо живого игрока</span></span>'
           '<span style="height: 36px; padding: 0 14px; border-radius: 11px; background: linear-gradient(180deg, #FF7A33, #FF5500); color: #0B0B0C; font-family: \'Chakra Petch\', sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 1px; display: flex; align-items: center; flex-shrink: 0">+ БОТ</span></button>')
    s = s.replace(a, bot + a, 1)
    # «Добить ботами» in the lobby
    a = '<div style="display: flex; gap: 10px; margin-top: 4px"><button type="button" onClick="{{plLbInv}}"'
    assert s.count(a) == 1, 'lobby buttons'
    fill = ('<button type="button" onClick="{{lvFill}}" style="display: {{lvFillD}}; align-items: center; justify-content: center; gap: 10px; width: 100%; height: 54px; margin-top: 4px; border-radius: 16px; border: 1px dashed rgba(255,122,51,0.6); background: rgba(255,85,0,0.08); color: #FF9A5C; font-family: \'Chakra Petch\', sans-serif; font-size: 14px; font-weight: 700; letter-spacing: 1.5px">'
            + _BOT_ICO + 'ДОБИТЬ БОТАМИ</button>')
    s = s.replace(a, fill + a, 1)
    # draft: cards and parties can be tapped by the captain whose turn it is
    for c in range(8):
        a = '<div style="position: relative; display: {{pc2%dD}}; flex-direction: column; gap: 10px; padding: 10px; border-radius: 14px; overflow: hidden; background: #141418; border: 1px solid rgba(255,255,255,0.06)">' % c
        assert s.count(a) == 1, ('pc2', c)
        s = s.replace(a, '<div onClick="{{pc2%dGo}}" style="position: relative; display: {{pc2%dD}}; flex-direction: column; gap: 10px; padding: 10px; border-radius: 14px; overflow: hidden; background: #141418; border: 1px solid {{pc2%dPBd}}; cursor: pointer">' % (c, c, c), 1)
    for b in range(3):
        a = '<div style="display: {{pb%dD}}; flex-direction: column; gap: 6px; padding: 10px; border-radius: 16px; border: 1px solid {{pb%dBd}}; background: {{pb%dBg}}">' % (b, b, b)
        assert s.count(a) == 1, ('pb', b)
        s = s.replace(a, '<div onClick="{{pb%dGo}}" style="display: {{pb%dD}}; flex-direction: column; gap: 6px; padding: 10px; border-radius: 16px; border: 1px solid {{pb%dBd}}; background: {{pb%dBg}}; cursor: pointer">' % (b, b, b, b), 1)
    # admin panel: test mode switch
    a = '<div class="scr" style="display: flex; gap: 8px; overflow-x: auto; margin: 0 -16px; padding: 2px 16px">'
    assert s.count(a) == 1, 'admin tabs'
    tog = ('<button type="button" onClick="{{lvBotsTg}}" role="switch" aria-checked="{{lvTbA}}" style="display: {{lvTbD}}; align-items: center; gap: 12px; width: 100%; padding: 12px 14px; border-radius: 18px; border: 1px solid rgba(255,122,51,0.35); background: rgba(255,85,0,0.06); text-align: left; font-family: inherit">'
           + _BOT_ICO + '<span style="flex-grow: 1; display: flex; flex-direction: column; gap: 2px"><span style="font-family: \'Chakra Petch\', sans-serif; font-size: 14.5px; font-weight: 700; color: #FFFFFF">Тест-режим: боты</span><span style="font-size: 12px; color: rgba(255,255,255,0.55)">{{lvTbS}}</span></span>'
           '<span style="position: relative; width: 46px; height: 26px; border-radius: 13px; flex-shrink: 0; background: {{lvTbB}}; transition: background 0.25s ease"><span style="position: absolute; top: 3px; left: 3px; width: 20px; height: 20px; border-radius: 50%; background: #FFFFFF; transform: translateX({{lvTbX}}); transition: transform 0.25s cubic-bezier(.2,1.2,.4,1)"></span></span></button>')
    s = s.replace(a, tog + a, 1)
    return s
