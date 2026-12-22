# Match room actions: send result (screenshot), report hint, vote to cancel (7 of 10).
# Markup of the action block lives in match_bottom.py (MA_ACTIONS); here: sheets, state, logic.
# Canvas: demo (other players vote, result "sent"). Mini app: resSend_ is overridden to post to the server.

MA_REASONS = ["Игрок не зашёл в лобби", "Хост не создал лобби", "Проблемы с игрой или сервером", "Другое"]
_MA_RICO = [
    '<path d="M8 8a3 3 0 1 0 0-.01M3 19c0-3 2.2-5 5-5s5 2 5 5M16 9l5 5M21 9l-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    '<path d="M12 3l1.9 5.6H20l-4.9 3.6 1.9 5.8L12 14.4 7 18l1.9-5.8L4 8.6h6.1z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M4 20L20 4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    '<path d="M4 6h16v10H4zM9 20h6M12 16v4" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M10 9l4 4M14 9l-4 4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    '<circle cx="6" cy="12" r="1.8" fill="currentColor"/><circle cx="12" cy="12" r="1.8" fill="currentColor"/><circle cx="18" cy="12" r="1.8" fill="currentColor"/>',
]


def _ma_sheet(pe, op, y, close, body):
    return f'''<div style="position: absolute; inset: 0; z-index: 66; pointer-events: {H(pe)}">
<div onClick="{H(close)}" style="position: absolute; inset: 0; background: rgba(0,0,0,0.62); opacity: {H(op)}; transition: opacity .35s ease"></div>
<div style="position: absolute; left: 0; right: 0; bottom: 0; transform: translateY({H(y)}); transition: transform .45s cubic-bezier(.2,.9,.25,1); background: linear-gradient(180deg, #19191C, #111113); border-radius: 28px 28px 0 0; border-top: 1px solid rgba(255,255,255,0.12); box-shadow: 0 -20px 60px rgba(0,0,0,0.5); padding: 10px 18px 28px; display: flex; flex-direction: column; gap: 14px">
<div style="align-self: center; width: 42px; height: 5px; border-radius: 3px; background: rgba(255,255,255,0.18)"></div>
{body}</div></div>'''


_RES_BODY = f'''<div style="display: flex; align-items: center; justify-content: space-between"><div style="display: flex; flex-direction: column; gap: 2px"><span style="{FC}; font-size: 22px; font-weight: 700; color: #FFFFFF">Результат матча</span><span style="font-size: 13px; color: rgba(255,255,255,0.5)">#{H("mId")} · {H("mMap")}</span></div>
<button type="button" onClick="{H("plResClose")}" aria-label="Закрыть" style="width: 40px; height: 40px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.04); display: flex; align-items: center; justify-content: center; padding: 0; color: #FFFFFF">{MA_ICO_X}</button></div>
<label style="position: relative; height: 196px; border-radius: 20px; border: 2px dashed {H("rsBd")}; background: rgba(255,255,255,0.03); display: flex; align-items: center; justify-content: center; overflow: hidden; transition: border-color .3s ease">
<input type="file" accept="image/*" onChange="{H("plResFile")}" aria-label="Выбрать скриншот" style="position: absolute; width: 1px; height: 1px; opacity: 0; pointer-events: none">
<img src="{H("rsImg")}" alt="" style="display: {H("rsImgD")}; position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover">
<span style="display: {H("rsImgD")}; position: absolute; right: 10px; bottom: 10px; padding: 6px 10px; border-radius: 10px; background: rgba(0,0,0,0.65); color: #FFFFFF; {FC}; font-size: 11px; font-weight: 700; letter-spacing: 1px">ЗАМЕНИТЬ</span>
<div style="display: {H("rsPhD")}; flex-direction: column; align-items: center; gap: 8px; text-align: center; padding: 0 20px"><span style="width: 56px; height: 56px; border-radius: 16px; background: rgba(255,85,0,0.14); color: #FF7A33; display: flex; align-items: center; justify-content: center">{MA_ICO_CAM}</span><span style="{FC}; font-size: 16px; font-weight: 700; color: #FFFFFF">Добавь скриншот итога</span><span style="font-size: 12.5px; line-height: 1.45; color: rgba(255,255,255,0.5)">Таблица после матча: счёт и все 10 игроков</span></div></label>
<div style="display: flex; flex-direction: column; gap: 7px; font-size: 12.5px; color: rgba(255,255,255,0.6)"><span>✓ Видно счёт и ники всех игроков</span><span>✓ Без обрезки и редактирования</span><span>✓ Скрин уйдёт модераторам — они внесут статистику</span></div>
<button type="button" onClick="{H("plResSend")}" style="height: 56px; border: 0; border-radius: 16px; background: {H("rsBtnBg")}; color: {H("rsBtnFg")}; {FC}; font-size: 16px; font-weight: 700; letter-spacing: 1.2px; display: flex; align-items: center; justify-content: center; gap: 10px; transition: background .3s ease"><span style="width: 16px; height: 16px; border-radius: 50%; border: 2px solid currentColor; border-right-color: transparent; animation: sbSpin .7s linear infinite; display: {H("rsSpD")}"></span>{H("rsBtnL")}</button>'''


def _reason(i):
    return f'''<button type="button" onClick="{H("plCanV" + str(i))}" style="display: flex; align-items: center; gap: 12px; height: 56px; padding: 0 14px; border-radius: 16px; border: 1px solid {H("cnR" + str(i) + "Bd")}; background: {H("cnR" + str(i) + "Bg")}; color: #FFFFFF; font-family: inherit; text-align: left; transition: border-color .25s ease, background .25s ease"><span style="width: 36px; height: 36px; border-radius: 11px; background: rgba(255,90,90,0.12); color: #FF7A7A; display: flex; align-items: center; justify-content: center; flex-shrink: 0"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">{_MA_RICO[i]}</svg></span><span style="flex: 1; font-size: 14.5px; font-weight: 600">{MA_REASONS[i]}</span><span style="display: {H("cnR" + str(i) + "Ok")}; color: #2BD46A; {FC}; font-size: 11px; font-weight: 700; letter-spacing: 1px">ТВОЙ ГОЛОС</span></button>'''


_CAN_BODY = f'''<div style="display: flex; align-items: center; justify-content: space-between"><div style="display: flex; flex-direction: column; gap: 2px"><span style="{FC}; font-size: 22px; font-weight: 700; color: #FFFFFF">Отменить игру</span><span style="font-size: 13px; color: rgba(255,255,255,0.5)">Нужно 7 голосов из 10 · сейчас {H("cnV")}</span></div>
<button type="button" onClick="{H("plCanClose")}" aria-label="Закрыть" style="width: 40px; height: 40px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.04); display: flex; align-items: center; justify-content: center; padding: 0; color: #FFFFFF">{MA_ICO_X}</button></div>
<div style="display: flex; gap: 4px">{MA_DOTS.replace('height: 4px', 'height: 6px')}</div>
<span style="font-size: 12.5px; color: rgba(255,255,255,0.5)">{H("cnHint")}</span>
<div style="display: flex; flex-direction: column; gap: 8px">{"".join(_reason(i) for i in range(4))}</div>
<button type="button" onClick="{H("plCanUn")}" style="display: {H("cnUnD")}; height: 46px; border-radius: 14px; border: 1px solid rgba(255,255,255,0.14); background: transparent; color: rgba(255,255,255,0.7); {FC}; font-size: 12px; font-weight: 700; letter-spacing: 1px">ЗАБРАТЬ ГОЛОС</button>'''

_SKIP_BODY = f'''<div style="display: flex; flex-direction: column; gap: 6px; padding: 4px 2px 0"><span style="{FC}; font-size: 22px; font-weight: 700; color: #FFFFFF">Выйти без скрина?</span><span style="font-size: 13.5px; line-height: 1.5; color: rgba(255,255,255,0.6)">Ты выйдешь из матча и ничего не отправишь. Результат пришлют другие игроки — ELO засчитают, когда модераторы зарегистрируют матч.</span></div>
<button type="button" onClick="{H("plSkipGo")}" style="height: 54px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.18); background: rgba(255,255,255,0.06); color: #FFFFFF; {FC}; font-size: 15px; font-weight: 700; letter-spacing: 1.5px">ВЫЙТИ БЕЗ СКРИНА</button>
<button type="button" onClick="{H("plSkipRes")}" style="height: 54px; border: 0; border-radius: 16px; background: linear-gradient(180deg, #FF7A33, #FF5500); color: #0B0B0C; {FC}; font-size: 15px; font-weight: 700; letter-spacing: 1.2px">ЛУЧШЕ ОТПРАВЛЮ СКРИН</button>
<button type="button" onClick="{H("plSkipClose")}" style="height: 40px; border: 0; background: transparent; color: rgba(255,255,255,0.5); {FC}; font-size: 12px; font-weight: 700; letter-spacing: 1px">ОТМЕНА</button>'''
TOPLAYER = _ma_sheet("nsPe", "nsOp", "nsY", "plSkipClose", _SKIP_BODY) + "\n" + _ma_sheet("rsPe", "rsOp", "rsY", "plResClose", _RES_BODY) + "\n" + _ma_sheet("cnPe", "cnOp", "cnY", "plCanClose", _CAN_BODY) + "\n" + TOPLAYER
STATE_ADD = STATE_ADD + " ns: false, rs: false, rsImg: '', rsBusy: false, mRes: '', mResImg: '', cn: false, cnV: 0, cnMy: -1, mCan: false,"
JS_ADD = JS_ADD + "\nMAR = " + _fj.dumps(MA_REASONS, ensure_ascii=False) + ";\n" + r"""
plResOpen = () => { const s = this.state; this.click(); if (s.mRes) { this.showToast('Результат уже отправлен'); return; } this.swipe(); this.setState({ rs: true }); };
plSkipOpen = () => { this.click(); if (this.state.mT > 0) { this.showToast('Выйти без скрина можно через 5 минут после начала'); return; } this.swipe(); this.setState({ ns: true }); };
plSkipClose = () => { this.click(); this.setState({ ns: false }); };
plSkipRes = () => { this.click(); this.setState({ ns: false, rs: true }); };
plSkipGo = () => { this.click(); this.setState({ ns: false }); this.skipSend_().then(r => { if (r && r.ok) this.plClose_('Ты вышел из матча без скрина'); }); };
skipSend_() { if (this.lv_ && this.lv_() && this.lvDo_) return this.lvDo_({ a: 'm_skip' }); return Promise.resolve({ ok: true }); }
plResClose = () => { if (this.state.rsBusy) return; this.click(); this.setState({ rs: false }); };
plResFile = (e) => { const f = e.target.files && e.target.files[0]; if (!f) return; const url = URL.createObjectURL(f), img = new Image();
  img.onload = () => { const k = Math.min(1, 1600 / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); this.beep(660, 880, 0.1, 0.04, 'triangle'); this.setState({ rsImg: c.toDataURL('image/jpeg', 0.82) }); };
  img.onerror = () => { URL.revokeObjectURL(url); this.showToast('Не получилось открыть картинку'); }; img.src = url; e.target.value = ''; };
resSend_(p) { return new Promise(r => this.later_(() => r({ ok: true }), 900)); }
plResSend = () => { const s = this.state; this.click(); if (s.rsBusy) return; if (!s.rsImg) { this.showToast('Сначала добавь скриншот'); return; }
  const M = s.M, side = (T, q) => T.map(k => ({ nick: M[k] ? M[k][0] : '—', me: k === 0, cap: s.caps[q] === k, elo: M[k] ? M[k][3] : 1000 }));
  this.setState({ rsBusy: true });
  this.resSend_({ id: s.mId, map: (this.PLM[s.mMap] || this.PLM[5])[0], ct: side(s.tA, 0), t: side(s.tB, 1), img: s.rsImg }).then(r => {
    if (!r || !r.ok) { this.setState({ rsBusy: false }); this.showToast((r && r.text) || 'Не отправилось, попробуй ещё раз'); return; }
    this.beep(523, 1046, 0.3, 0.06, 'triangle'); this.setState({ rsBusy: false, rs: false, rsImg: '' }); this.plClose_('Скрин отправлен модераторам — ты вышел из матча'); }); };
plClose_(msg) { this.plStop_('mt'); this.swipe(); this.setState({ mLive: false, plv: 'home', mId: this.state.mId + 1, mRes: '', mResImg: '', rs: false, cn: false, cnV: 0, cnMy: -1, mCan: false }); if (msg) this.showToast(msg); }
plRepHint = () => { this.click(); this.showToast('Нажми флажок рядом с игроком в составе ниже'); };
plCanOpen = () => { const s = this.state; this.click(); if (s.mCan) return; this.swipe(); this.setState({ cn: true }); };
plCanClose = () => { this.click(); this.setState({ cn: false }); };
plCanVote(i) { const s = this.state; if (s.cnMy >= 0) { this.click(); this.showToast('Твой голос уже учтён'); return; } this.click(); this.beep(440, 330, 0.15, 0.05, 'triangle');
  const n = s.cnV + 1; this.setState({ cnMy: i, cnV: n, cn: false }); this.showToast('Голос за отмену учтён · ' + n + '/7'); this.canSync_(i); }
plCanUn = () => { const s = this.state; if (s.cnMy < 0) return; this.click(); this.setState({ cnMy: -1, cnV: Math.max(0, s.cnV - 1) }); this.showToast('Голос за отмену забран'); };
canSync_(i) { // demo: other players join the vote one by one
  const step = () => { const t = this.state; if (!t.mLive || t.mCan || t.cnMy < 0) return; const n = t.cnV + 1; this.tick(); this.setState({ cnV: n });
    if (n >= 7) { this.beep(330, 165, 0.4, 0.06, 'sawtooth'); this.setState({ mCan: true, cn: false }); this.plStop_('mt'); this.showToast('Игра отменена'); this.later_(() => { if (this.state.mCan) this.plClose_('Матч закрыт · ELO не меняется'); }, 2600); } else this.later_(step, 900 + Math.random() * 1300); };
  this.later_(step, 1200); }
"""
RENDER_FN = RENDER_FN + r"""
maVals(s) {
  const v = {}, open = s.mT <= 0 && !s.mCan;
  v.maLockD = s.mT > 0 && !s.mCan ? 'flex' : 'none'; v.maActD = open ? 'flex' : 'none'; v.maCancD = s.mCan ? 'flex' : 'none';
  v.maResBtnD = s.mRes ? 'none' : 'flex'; v.maResStD = s.mRes ? 'flex' : 'none'; v.mResImg = s.mResImg || '';
  const RS = { sent: ['НА ПРОВЕРКЕ', 'Модераторы сверяют скрин и вносят статистику', '#FFB020', 'rgba(255,176,32,0.45)', 'rgba(255,176,32,0.07)'], ok: ['РЕЗУЛЬТАТ ПРИНЯТ', 'ELO и статистика обновлены', '#2BD46A', 'rgba(43,212,106,0.45)', 'rgba(43,212,106,0.07)'], rej: ['СКРИН ОТКЛОНЁН', 'Отправь другой скриншот итоговой таблицы', '#FF5A5A', 'rgba(255,90,90,0.45)', 'rgba(255,90,90,0.07)'] }[s.mRes] || ['', '', '#FFF', 'transparent', 'transparent'];
  v.maResT = RS[0]; v.maResS = RS[1]; v.maResC = RS[2]; v.maResBd = RS[3]; v.maResBg = RS[4];
  v.cnV = s.cnV; const mine = s.cnMy >= 0;
  for (let i = 0; i < 7; i++) v['maCd' + i] = i < s.cnV ? (s.cnV >= 7 ? '#FF3B45' : '#FF5A5A') : 'rgba(255,255,255,0.12)';
  v.maCanL = 'ОТМЕНА'; v.maCanNC = s.cnV ? '#FF7A7A' : 'rgba(255,255,255,0.55)'; v.maCanRc = mine ? '#FF5A5A' : '#FF7A7A'; v.maCanRp = Math.round(Math.min(7, s.cnV) / 7 * 100) + '%';
  v.maCanBd = mine ? 'rgba(255,90,90,0.55)' : 'rgba(255,255,255,0.12)'; v.maCanBg = mine ? 'rgba(255,59,69,0.10)' : '#121215'; v.maCanIn = mine ? '#1E1214' : '#121215';
  v.plSkipOpen = this.plSkipOpen; v.plSkipClose = this.plSkipClose; v.plSkipGo = this.plSkipGo; v.plSkipRes = this.plSkipRes; v.nsPe = s.ns ? 'auto' : 'none'; v.nsOp = s.ns ? 1 : 0; v.nsY = s.ns ? '0%' : '105%';
  v.plResOpen = this.plResOpen; v.plResClose = this.plResClose; v.plResFile = this.plResFile; v.plResSend = this.plResSend; v.plRepHint = this.plRepHint; v.plCanOpen = this.plCanOpen; v.plCanClose = this.plCanClose; v.plCanUn = this.plCanUn;
  v.rsPe = s.rs ? 'auto' : 'none'; v.rsOp = s.rs ? 1 : 0; v.rsY = s.rs ? '0%' : '105%'; v.rsImg = s.rsImg || ''; v.rsImgD = s.rsImg ? 'block' : 'none'; v.rsPhD = s.rsImg ? 'none' : 'flex'; v.rsBd = s.rsImg ? 'rgba(255,122,51,0.6)' : 'rgba(255,255,255,0.16)';
  v.rsBtnBg = s.rsImg ? 'linear-gradient(180deg, #FF7A33, #FF5500)' : 'rgba(255,255,255,0.08)'; v.rsBtnFg = s.rsImg ? '#0B0B0C' : 'rgba(255,255,255,0.45)'; v.rsBtnL = s.rsBusy ? 'ОТПРАВЛЯЕМ…' : 'ОТПРАВИТЬ МОДЕРАТОРАМ'; v.rsSpD = s.rsBusy ? 'block' : 'none';
  v.cnPe = s.cn ? 'auto' : 'none'; v.cnOp = s.cn ? 1 : 0; v.cnY = s.cn ? '0%' : '105%';
  v.cnHint = mine ? 'Ты проголосовал: ' + this.MAR[s.cnMy] + '. Можно забрать голос, пока игру не отменили.' : 'Выбери причину — голос засчитается сразу.';
  v.cnUnD = mine ? 'block' : 'none';
  for (let i = 0; i < 4; i++) { const me = s.cnMy === i; v['plCanV' + i] = () => this.plCanVote(i); v['cnR' + i + 'Bd'] = me ? 'rgba(43,212,106,0.55)' : 'rgba(255,255,255,0.10)'; v['cnR' + i + 'Bg'] = me ? 'rgba(43,212,106,0.08)' : 'rgba(255,255,255,0.03)'; v['cnR' + i + 'Ok'] = me ? 'inline' : 'none'; }
  return v;
}
"""
RENDER_ADD = RENDER_ADD + " ...this.maVals(s),"
