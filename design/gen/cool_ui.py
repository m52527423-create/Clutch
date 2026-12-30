# Pauses against spam in the app (30.12; server: src/guard.ts). A refusal with «wait» is told by app.js; here are the chat of a match
# (the button «send» counts the seconds down, a message that did not go comes back into the field) and the avatars' own texts.
# Exec'd after anti_ui.py; COOL_PATCH after ANTI_PATCH in build_app.py.
CHAT_GAP, CHAT_MAX, CHAT_WIN = 3000, 5, 25000  # the same as LV.chatGap / chatMax / chatWin in src/live.ts
JS_ADD = JS_ADD + r"""
/* ---------- the pause between messages ---------- */
secT_(n) { n = Math.max(1, Math.ceil(n)); return n < 90 ? n + ' ' + this.plural_(n, 'секунду', 'секунды', 'секунд') : Math.ceil(n / 60) + ' ' + this.plural_(Math.ceil(n / 60), 'минуту', 'минуты', 'минут'); }
chLeft_() { return Math.max(0, Math.ceil(((this.chTo_ || 0) - Date.now()) / 1000)); }
/* until = when the next message may go; the button shows the seconds */
chWait_(until) { this.chTo_ = Math.max(this.chTo_ || 0, until); clearInterval(this.chIv_); const f = () => { const n = this.chLeft_(); if (n !== this.state.chCd) this.setState({ chCd: n }); if (!n) clearInterval(this.chIv_); }; this.chIv_ = setInterval(f, 250); f(); }
chSent_() { const n = Date.now(), L = this.chMy_ = (this.chMy_ || []).filter(t => n - t < %WIN%).concat([n]); this.chWait_(L.length >= %MAX% ? Math.max(n + %GAP%, L[L.length - %MAX%] + %WIN%) : n + %GAP%); }
lvChat_() { const t = (this.state.chIn || '').trim(); if (!t || this.chB_) return; const w = this.chLeft_(); this.click(); if (w) { this.showToast('Следующее сообщение через ' + this.secT_(w)); return; }
  this.chB_ = true; this.setState({ chIn: '' });
  this.lvSend_({ a: 'm_chat', t }).then(r => { this.chB_ = false; if (r && r.ok) { this.chSent_(); return; } if (!this.state.chIn) this.setState({ chIn: t }); if (r && r.w) this.chWait_(Date.now() + r.w * 1000); this.lvErr_(r && r.e, r && r.w); }); }
""".replace('%GAP%', str(CHAT_GAP)).replace('%MAX%', str(CHAT_MAX)).replace('%WIN%', str(CHAT_WIN))
def _cone(a, b, n=1):
    global JS_ADD
    assert JS_ADD.count(a) == n, (JS_ADD.count(a), a[:110]); JS_ADD = JS_ADD.replace(a, b)
_cone("lvChat_() { const t = (this.state.chIn || '').trim(); if (!t) return; this.click(); this.setState({ chIn: '' }); this.lvDo_({ a: 'm_chat', t }); }\n", "")
_cone("if (!r || !r.ok) this.lvErr_(r && r.e); else", "if (!r || !r.ok) this.lvErr_(r && r.e, r && r.w); else")
_cone("lvErr_(e) { const t = this.LVE[e];", "lvErr_(e, w) { if (w) { this.showToast('Не так быстро, подожди ' + this.secT_(w)); return; } const t = this.LVE[e];")
# a picture is a message too: the same pause; a refusal with «wait» also starts the count
_cone("if (!f || this.imgB_) return; if (f.size > 20e6)", "if (!f || this.imgB_) return; if (this.lv_() && this.chLeft_()) { this.showToast('Следующее сообщение через ' + this.secT_(this.chLeft_())); try { e.target.value = ''; } catch (x) {} return; } if (f.size > 20e6)")
_cone("this.imgB_ = false; if (!r || !r.ok) this.showToast(", "this.imgB_ = false; if (r && r.ok) this.chSent_(); else if (r && r.wait) this.chWait_(Date.now() + r.wait * 1000); if (!r || !r.ok) this.showToast(")
# avatars: a refusal by the pause is no «try again»
_cone("(r.error === 'network' ? 'Нет связи с сервером, аватарка не сохранилась' :", "(r.error === 'network' ? 'Нет связи с сервером, аватарка не сохранилась' : r.error === 'cool' ? 'Аватарку можно менять раз в минуту. Подожди ' + this.secT_(r.wait || 60) : r.error === 'av_day' ? 'Сегодня аватарку уже меняли 10 раз, попробуй завтра' :")
_cone("\nCLE = { ", "\nCLE = { av_day: 'Сегодня аватарку клана уже меняли 6 раз, попробуй завтра', ")
STATE_ADD = STATE_ADD + ", chCd: 0" if not STATE_ADD.rstrip().endswith(',') else STATE_ADD + " chCd: 0,"
RENDER_FN = RENDER_FN + r"""
coolVals(s) { const n = s.chCd || 0; return { chCd: n, chCdD: n ? 'block' : 'none', chGoD: n ? 'none' : 'block', chGoB: n ? 'rgb(38 38 43)' : 'linear-gradient(135deg, #FF7A33, #FF5500)' }; }
"""
RENDER_ADD = RENDER_ADD + " ...this.coolVals(s),"

def COOL_PATCH(s):
    a = '<button type="button" onClick="{{plSend}}" aria-label="Отправить" style="'; assert s.count(a) == 1; i = s.index(a); e = s.index('</button>', i); b = s[i:e]
    bg = 'background: linear-gradient(135deg, #FF7A33, #FF5500)'; assert b.count(bg) == 1; b = b.replace(bg, 'background: {{chGoB}}')
    g = b.index('<svg'); b = b[:g] + '<span style="display: {{chGoD}}; line-height: 0">' + b[g:] + '</span><span style="display: {{chCdD}}; font-size: 17px; font-weight: 700; color: rgba(255,255,255,0.75); font-variant-numeric: tabular-nums; font-family: \'Chakra Petch\', sans-serif">{{chCd}}</span>'
    return s[:i] + b + s[e:]
