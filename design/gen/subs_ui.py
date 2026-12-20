# Subscription gate: channel @clutchfaceit + community group @clutchhubwx (match cards, results, wins).
# Shown after the rules (step 2 of registration) and again on app open if the player left.
# Canvas: tapping "Подписаться" marks it done after a moment (demo).
# Mini app: web/src/app.js overrides sbFetch_ / sbLink_ to ask the server (getChatMember).

SB_ITEMS = [
    ("Канал Clutch", "@clutchfaceit", "Новости и турниры", "https://t.me/clutchfaceit", "plane"),
    ("Clutch Hub", "@clutchhubwx", "Матчи, результаты и выигрыши", "https://t.me/clutchhubwx", "chat"),
]

_ICON = {
    "plane": '<path d="M3.5 11.4 20.2 4.6c.8-.3 1.5.4 1.3 1.2l-2.9 13.6c-.2.9-1.2 1.2-1.9.7l-4.3-3.2-2.2 2.1c-.3.3-.8.1-.8-.3l.2-3.4 7.4-6.8-9.3 5.6-3.6-1.2c-.9-.3-.9-1.5-.1-1.9Z" fill="#0B0B0C"/>',
    "chat": '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h8A2.5 2.5 0 0 1 17 5.5v5a2.5 2.5 0 0 1-2.5 2.5H9.2L6 15.6V13h.5h0A2.5 2.5 0 0 1 4 10.5Z" fill="#0B0B0C"/><path d="M19 8.2a2.3 2.3 0 0 1 1.5 2.2v4.4a2.3 2.3 0 0 1-2.3 2.3H18v2.3l-2.8-2.3h-3.4a2.3 2.3 0 0 1-2-1.1h4.7a3.5 3.5 0 0 0 3.5-3.5Z" fill="#0B0B0C" opacity=".75"/>',
}


def _sb_card(i):
    t, h, d, _, ic = SB_ITEMS[i]
    return f'''<div style="position: relative; display: flex; align-items: center; gap: 14px; padding: 14px 14px 14px 16px; border-radius: 18px; background: linear-gradient(135deg, rgba(255,255,255,0.07), rgba(255,255,255,0.02)); border: 1px solid {{{{sb{i}Bd}}}}; box-shadow: {{{{sb{i}Sh}}}}; opacity: {{{{sb{i}Op}}}}; transform: {{{{sb{i}Tf}}}}; transition: opacity .5s ease {0.15 + i * 0.12:.2f}s, transform .6s cubic-bezier(.2,.9,.25,1.15) {0.15 + i * 0.12:.2f}s, border-color .4s ease, box-shadow .4s ease; animation: {{{{sb{i}Anim}}}}; overflow: hidden">
<div style="position: absolute; inset: 0; background: radial-gradient(120% 90% at 0% 50%, {{{{sb{i}Glow}}}}, transparent 60%); transition: background .5s ease; pointer-events: none"></div>
<div style="position: relative; width: 54px; height: 54px; flex-shrink: 0">
<div style="position: absolute; inset: 0; border-radius: 16px; border: 2px solid #FF7A33; animation: sbRing 2.2s ease-out infinite {i * 0.6:.1f}s; opacity: {{{{sb{i}RingOp}}}}"></div>
<div style="position: absolute; inset: 0; border-radius: 16px; background: linear-gradient(145deg, #FF9A4D, #FF5500 60%, #C73E00); box-shadow: 0 8px 22px rgba(255,85,0,0.35), inset 0 1px 0 rgba(255,255,255,0.35); display: flex; align-items: center; justify-content: center"><svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true">{_ICON[ic]}</svg></div>
</div>
<div style="position: relative; flex: 1; min-width: 0">
<div style="font-family: 'Chakra Petch', sans-serif; font-size: 16px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{t}</div>
<div style="font-size: 12px; color: #FF7A33; margin-top: 2px; font-weight: 600">{h}</div>
<div style="font-size: 12px; color: rgba(255,255,255,0.5); margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{d}</div>
</div>
<sc-if value="{{{{sb{i}No}}}}" hint-placeholder-val="{{{{ true }}}}"><button type="button" onClick="{{{{sbGo{i}}}}}" style="position: relative; flex-shrink: 0; height: 38px; padding: 0 14px; border: 0; border-radius: 12px; background: linear-gradient(180deg, #FF7A33, #FF5500); color: #0B0B0C; font-family: 'Chakra Petch', sans-serif; font-size: 12px; font-weight: 700; letter-spacing: 0.6px; box-shadow: 0 6px 16px rgba(255,85,0,0.3)">{{{{sb{i}Lbl}}}}</button></sc-if>
<sc-if value="{{{{sb{i}Yes}}}}" hint-placeholder-val="{{{{ false }}}}"><div aria-label="Подписан" style="position: relative; flex-shrink: 0; width: 40px; height: 40px; animation: sbPop .5s cubic-bezier(.2,.9,.3,1.4) both"><svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="rgba(43,212,106,0.15)" stroke="#2BD46A" stroke-width="2"/><path d="M12 20.5l5.5 5.5L28.5 14.5" fill="none" stroke="#2BD46A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" style="stroke-dasharray: 30; stroke-dashoffset: 30; animation: sbDraw .45s ease .15s forwards"/></svg></div></sc-if>
</div>'''


SUBS = f'''<div aria-hidden="{{{{sbHid}}}}" style="position: absolute; inset: 0; z-index: 65; display: flex; flex-direction: column; padding: 58px 20px 26px; background: radial-gradient(130% 60% at 50% 0%, rgba(255,85,0,0.16), transparent 60%), rgba(9,9,10,0.94); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); opacity: {{{{sbOp}}}}; pointer-events: {{{{sbPe}}}}; transition: opacity .45s ease">
<style>
@keyframes sbRing {{ 0% {{ transform: scale(1); opacity: .7; }} 100% {{ transform: scale(1.45); opacity: 0; }} }}
@keyframes sbPop {{ 0% {{ transform: scale(.3) rotate(-25deg); opacity: 0; }} 100% {{ transform: scale(1) rotate(0); opacity: 1; }} }}
@keyframes sbDraw {{ to {{ stroke-dashoffset: 0; }} }}
@keyframes sbShakeA {{ 0%,100% {{ transform: translateX(0); }} 20% {{ transform: translateX(-8px); }} 40% {{ transform: translateX(7px); }} 60% {{ transform: translateX(-5px); }} 80% {{ transform: translateX(3px); }} }}
@keyframes sbShakeB {{ 0%,100% {{ transform: translateX(0); }} 20% {{ transform: translateX(-8px); }} 40% {{ transform: translateX(7px); }} 60% {{ transform: translateX(-5px); }} 80% {{ transform: translateX(3px); }} }}
@keyframes sbSpin {{ to {{ transform: rotate(360deg); }} }}
@keyframes sbShine {{ 0% {{ transform: translateX(-120%); }} 60%,100% {{ transform: translateX(220%); }} }}
</style>
<div style="opacity: {{{{sbHOp}}}}; transform: {{{{sbHTf}}}}; transition: opacity .5s ease, transform .6s cubic-bezier(.2,.9,.25,1)">
<div style="font-family: 'Chakra Petch', sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 2.4px; color: #FF7A33">{{{{sbStep}}}}</div>
<div style="font-family: 'Chakra Petch', sans-serif; font-size: 34px; line-height: 1.05; font-weight: 700; color: #FFFFFF; margin-top: 10px">Будь с нами<span style="color: #FF5500">.</span></div>
<div style="font-size: 14px; line-height: 1.45; color: rgba(255,255,255,0.6); margin-top: 10px">Новости, турниры и поиск тиммейтов — в канале и чате Clutch. Подпишись на оба, чтобы играть.</div>
<div style="display: flex; align-items: center; gap: 10px; margin-top: 18px">
<div style="flex: 1; height: 6px; border-radius: 3px; background: rgba(255,255,255,0.08); overflow: hidden"><div style="height: 100%; width: {{{{sbW0}}}}; background: linear-gradient(90deg, #2BD46A, #7CF0A4); border-radius: 3px; transition: width .6s cubic-bezier(.2,.9,.25,1)"></div></div>
<div style="flex: 1; height: 6px; border-radius: 3px; background: rgba(255,255,255,0.08); overflow: hidden"><div style="height: 100%; width: {{{{sbW1}}}}; background: linear-gradient(90deg, #2BD46A, #7CF0A4); border-radius: 3px; transition: width .6s cubic-bezier(.2,.9,.25,1)"></div></div>
<div style="font-family: 'Chakra Petch', sans-serif; font-size: 14px; font-weight: 700; color: {{{{sbCntC}}}}; min-width: 28px; text-align: right; transition: color .3s ease">{{{{sbCnt}}}}/2</div>
</div>
</div>
<div style="display: flex; flex-direction: column; gap: 12px; margin-top: 22px">
{_sb_card(0)}
{_sb_card(1)}
</div>
<div style="flex: 1"></div>
<button type="button" onClick="{{{{sbMain}}}}" style="position: relative; overflow: hidden; height: 56px; border: 0; border-radius: 16px; background: {{{{sbBtnBg}}}}; color: {{{{sbBtnFg}}}}; box-shadow: {{{{sbBtnSh}}}}; font-family: 'Chakra Petch', sans-serif; font-size: 17px; font-weight: 700; letter-spacing: 1px; display: flex; align-items: center; justify-content: center; gap: 10px; transition: background .35s ease, color .35s ease, box-shadow .35s ease; opacity: {{{{sbHOp}}}}">
<span style="position: absolute; top: 0; bottom: 0; left: 0; width: 40%; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent); animation: sbShine 2.4s ease-in-out infinite; display: {{{{sbShineD}}}}"></span>
<span style="width: 16px; height: 16px; border-radius: 50%; border: 2px solid currentColor; border-right-color: transparent; animation: sbSpin .7s linear infinite; display: {{{{sbSpinD}}}}"></span>
<span style="position: relative">{{{{sbBtn}}}}</span></button>
<div style="font-size: 12px; color: rgba(255,255,255,0.4); text-align: center; margin-top: 12px">Подписка проверится сама, когда вернёшься в приложение</div>
</div>'''

TOPLAYER = SUBS + "\n" + TOPLAYER
STATE_ADD = STATE_ADD + " sb: false, sbIn: false, sbS: [false, false], sbChk: false, sbShk: [0, 0], sbOk: false, sbAfter: '',"
JS_ADD = JS_ADD + "\nSBL = " + _fj.dumps([x[3] for x in SB_ITEMS]) + ";\nSBN = ['канал', 'чат'];\n" + r"""
sbOpen(after) { this.whoosh(); this.setState({ sb: true, sbIn: false, sbAfter: after || '' }); this.later_(() => this.setState({ sbIn: true }), 60); this.later_(() => this.sbCheck(true), 500); }
sbLink_(i) { try { window.open(this.SBL[i], '_blank'); } catch (e) {} this.later_(() => { const r = this.state.sbS.slice(); r[i] = true; this.sbApply_(r, true); }, 1400); }
sbFetch_() { return Promise.resolve(this.state.sbS.slice()); }
sbGo(i) { this.click(); this.sbLink_(i); }
sbApply_(r, silent) {
  const s = this.state, was = s.sbS, sh = s.sbShk.slice(); let gained = false;
  r.forEach((v, i) => { if (v && !was[i]) gained = true; if (!v && !silent) sh[i] = sh[i] + 1; });
  if (gained) this.beep(880, 1320, 0.16, 0.06, 'triangle');
  if (!silent && !(r[0] && r[1])) { this.beep(220, 160, 0.18, 0.05, 'square'); const miss = r.map((v, i) => v ? '' : this.SBN[i]).filter(Boolean); this.showToast('Ты ещё не подписан на ' + miss.join(' и ')); }
  this.setState({ sbS: r, sbShk: sh, sbChk: false });
}
sbCheck(silent) { if (this.state.sbChk) return; this.setState({ sbChk: true }); this.sbFetch_().then(r => this.sbApply_(r, silent)).catch(() => this.setState({ sbChk: false })); }
sbMain = () => {
  const s = this.state; this.click();
  if (!(s.sbS[0] && s.sbS[1])) { this.sbCheck(false); return; }
  this.whoosh(); this.setState({ sb: false, sbOk: true });
  if (s.sbAfter === 'form') this.later_(() => this.toForm(), 380);
};
"""
RENDER_FN = RENDER_FN + r"""
sbVals(s) {
  const v = {}, S = s.sbS, both = S[0] && S[1], n = (S[0] ? 1 : 0) + (S[1] ? 1 : 0);
  v.sbOp = s.sb ? 1 : 0; v.sbPe = s.sb ? 'auto' : 'none'; v.sbHid = s.sb ? 'false' : 'true';
  v.sbHOp = s.sb && s.sbIn ? 1 : 0; v.sbHTf = s.sb && s.sbIn ? 'translateY(0)' : 'translateY(18px)';
  v.sbStep = s.phase >= 5 ? 'ПРОВЕРКА ПОДПИСКИ' : 'ШАГ 2 ИЗ 3 · ПОДПИСКА';
  v.sbCnt = n; v.sbCntC = both ? '#2BD46A' : '#FFFFFF'; v.sbW0 = S[0] ? '100%' : '0%'; v.sbW1 = S[1] ? '100%' : '0%';
  for (let i = 0; i < 2; i++) {
    const ok = S[i];
    v['sb' + i + 'Op'] = s.sb && s.sbIn ? 1 : 0; v['sb' + i + 'Tf'] = s.sb && s.sbIn ? 'translateY(0) scale(1)' : 'translateY(34px) scale(.96)';
    v['sb' + i + 'Bd'] = ok ? 'rgba(43,212,106,0.55)' : 'rgba(255,255,255,0.09)';
    v['sb' + i + 'Sh'] = ok ? '0 10px 30px rgba(43,212,106,0.14)' : '0 10px 30px rgba(0,0,0,0.25)';
    v['sb' + i + 'Glow'] = ok ? 'rgba(43,212,106,0.16)' : 'rgba(255,85,0,0.12)';
    v['sb' + i + 'RingOp'] = ok ? 0 : 1;
    v['sb' + i + 'Anim'] = s.sbShk[i] ? ((s.sbShk[i] % 2 ? 'sbShakeA' : 'sbShakeB') + ' .45s ease') : 'none';
    v['sb' + i + 'No'] = !ok; v['sb' + i + 'Yes'] = ok; v['sb' + i + 'Lbl'] = i === 0 ? 'ПОДПИСАТЬСЯ' : 'ВСТУПИТЬ';
    v['sbGo' + i] = () => this.sbGo(i);
  }
  v.sbMain = this.sbMain;
  v.sbBtn = s.sbChk ? 'ПРОВЕРЯЕМ…' : both ? 'ПРОДОЛЖИТЬ' : 'ПРОВЕРИТЬ ПОДПИСКУ';
  v.sbBtnBg = both ? 'linear-gradient(180deg, #FF7A33, #FF5500)' : 'rgba(255,255,255,0.08)';
  v.sbBtnFg = both ? '#0B0B0C' : '#FFFFFF'; v.sbBtnSh = both ? '0 10px 28px rgba(255,85,0,0.35)' : 'none';
  v.sbShineD = both && !s.sbChk ? 'block' : 'none'; v.sbSpinD = s.sbChk ? 'block' : 'none';
  return v;
}
"""
RENDER_ADD = RENDER_ADD + " ...this.sbVals(s),"
