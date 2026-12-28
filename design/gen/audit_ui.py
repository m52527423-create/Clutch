# Fixes of 27.12 (the project check of 26.12). Part one: match, lobby, history, lists, back button.
# Exec'd after bg_ui.py; AUD_PATCH1 runs right after FIX_PATCH (before the nick passes, so the rows made here get tags and badges),
# AUD_PATCH2 right before BG_PATCH. Part two (admin, support, registration, rules) is audit2_ui.py.
import re as _are, json as _aj

def _aw(a, b, n=1):
    """n replacements in the methods or in the render code, wherever the text is."""
    global JS_ADD, RENDER_FN
    c = (JS_ADD + RENDER_FN).count(a); assert c == n, (a[:110], c)
    JS_ADD = JS_ADD.replace(a, b); RENDER_FN = RENDER_FN.replace(a, b)

A_CHEV = '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" style="flex-shrink: 0"><path d="M9 5l7 7-7 7" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"></path></svg>'
A_CLOCK = '<circle cx="12" cy="12" r="8.5"></circle><path d="M12 7.5V12l3 2"></path>'
A_CROSS = '<path d="M7 7l10 10M17 7L7 17"></path>'
A_PLAY = '<path d="M8 5.5v13l10-6.5z"></path>'
A_CAM = '<path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.6l1.2-1.8c.3-.4.7-.7 1.2-.7h3c.5 0 .9.3 1.2.7L15.9 6h1.6A2.5 2.5 0 0 1 20 8.5v8a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5z"></path><circle cx="12" cy="12.5" r="3.5"></circle>'
A_CROWN = '<svg width="13" height="13" viewBox="0 0 24 24" aria-label="Капитан" style="flex-shrink: 0"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z" fill="rgb(255 197 61)"></path></svg>'

# ================= match rows (history page) =================
MH_ROW = f'''<button type="button" onClick="{H("m.go")}" style="position: relative; isolation: isolate; overflow: hidden; display: flex; align-items: center; gap: 12px; width: 100%; min-height: 62px; padding: 11px 14px; border-radius: 20px; background: linear-gradient(180deg, #1D1D20, #151517); border: 1px solid {H("m.bd")}; box-sizing: border-box; text-align: left; font-family: inherit; color: inherit"><img src="{H("m.mi")}" alt="" aria-hidden="true" style="position: absolute; z-index: -1; left: 0; top: 0; width: 72%; height: 100%; object-fit: cover; opacity: 0.26; pointer-events: none; -webkit-mask-image: linear-gradient(90deg, #000 15%, transparent); mask-image: linear-gradient(90deg, #000 15%, transparent)">
<span style="width: 34px; height: 34px; border-radius: 10px; background: {H("m.rb")}; display: flex; align-items: center; justify-content: center; {MF}; font-size: 15px; font-weight: 700; color: {H("m.rc")}; flex-shrink: 0">{H("m.r")}<span style="display: {H("m.i1")}; line-height: 0">{ico(A_CLOCK, 19, "rgb(255 197 61)", 2.2)}</span><span style="display: {H("m.i2")}; line-height: 0">{ico(A_CROSS, 19, "#8E8E95", 2.4)}</span><span style="display: {H("m.i3")}; line-height: 0">{ico(A_PLAY, 19, "#2BD46A", 2.2)}</span><span style="display: {H("m.i4")}; line-height: 0">{ico(A_CAM, 19, "#FF7A33", 2)}</span></span>
<span style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 2px"><span style="{MF}; font-size: 15px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("m.t")}</span><span style="font-size: 12px; color: rgba(255,255,255,0.6); white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("m.s")}</span></span>
<span style="display: flex; flex-direction: column; align-items: flex-end; gap: 2px; flex-shrink: 0"><span style="{MF}; font-size: 15px; font-weight: 700; color: #FFFFFF">{H("m.a")}</span><span style="{MF}; font-size: 12px; font-weight: 700; color: {H("m.bc")}">{H("m.b")}</span></span></button>'''

def _seg(hole, label):
    return f'<button type="button" onClick="{H(hole + "G")}" style="flex: 1 1 0; height: 40px; border-radius: 12px; border: 1px solid {H(hole + "Bd")}; background: {H(hole + "Bg")}; color: {H(hole + "C")}; {MF}; font-size: 13px; font-weight: 700; letter-spacing: 0.8px">{label}</button>'

MH = overlay("mhX", "mhPe", 59, hdr2("История матчей", "mhSub", "mhClose") + f'''
<div style="display: {H("mhLgD")}; gap: 8px">{_seg("mhL0", "DEFAULT")}{_seg("mhL1", "QUAL")}</div>
<div style="display: flex; flex-direction: column; gap: 8px"><sc-for list="{H("mhL")}" as="m">{MH_ROW}</sc-for></div>
<div style="display: {H("mhED")}; flex-direction: column; align-items: center; gap: 8px; padding: 60px 20px; text-align: center">{ico(A_CLOCK, 44, "rgba(255,255,255,0.25)", 1.6)}<span style="{MF}; font-size: 17px; font-weight: 700; color: rgba(255,255,255,0.65)">{H("mhET")}</span><span style="font-size: 13px; line-height: 1.5; color: rgba(255,255,255,0.45)">{H("mhES")}</span></div>
<button type="button" onClick="{H("mhMoreGo")}" style="display: {H("mhMoreD")}; {BTN2}; height: 50px; width: 100%">{H("mhMoreT")}</button>''')

# ================= one match =================
# The top card after the owner's picture of 27.12: the map behind, both captains, the score at the left, W and L at the right.
# Below, every player is a plate of his own with his banner and frame; the flag at the right sends a complaint.
A_CUP = '<svg width="{0}" height="{0}" viewBox="0 0 24 24" aria-label="Капитан" style="flex-shrink: 0"><path d="M19 5h-2V3H7v2H5a2 2 0 0 0-2 2v1c0 2.6 1.9 4.6 4.4 4.9A5 5 0 0 0 11 15.9V19H7v2h10v-2h-4v-3.1a5 5 0 0 0 3.6-3C19.1 12.6 21 10.6 21 8V7a2 2 0 0 0-2-2zM5 8V7h2v3.8A3 3 0 0 1 5 8zm14 0a3 3 0 0 1-2 2.8V7h2z" fill="rgb(255 197 61)"></path></svg>'
A_CAL = '<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" style="flex-shrink: 0"><path d="M7 2v3M17 2v3M4 9h16M5.5 4.5h13A1.5 1.5 0 0 1 20 6v13a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19V6a1.5 1.5 0 0 1 1.5-1.5z" fill="none" stroke="rgba(255,255,255,0.7)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><path d="M8 13h2M14 13h2M8 17h2M14 17h2" stroke="rgba(255,255,255,0.7)" stroke-width="2.2"></path></svg>'
A_FLAG = '<svg width="{0}" height="{0}" viewBox="0 0 24 24" aria-hidden="true" style="flex-shrink: 0"><path d="M6 21V4.5c2-1.3 4-1.3 6.2-.2 2.1 1 3.9 1 5.8 0v9.3c-1.9 1-3.7 1-5.8 0-2.2-1.1-4.2-1.1-6.2.2" fill="{1}" stroke="{2}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>'

def _mp_av(sz, r):
    """Avatar in the colour of the team; a worn frame takes the place of the coloured edge."""
    return _tp_av(sz, r, "c.")[:-len("</div>")] + f'<span aria-hidden="true" style="display: {H("c.tbD")}; position: absolute; inset: -1px; border-radius: {r + 1}px; border: 2px solid {H("c.tb")}; box-sizing: border-box; pointer-events: none"></span></div>'

def _mp_cap():
    return f"""<div style="display: {H("c.vsD")}; align-items: center; gap: 14px; height: 14px"><span style="width: 46px; flex-shrink: 0; {MF}; font-size: 12px; font-weight: 700; letter-spacing: 1.5px; color: rgba(255,255,255,0.5)">VS</span><span style="flex: 1 1 0; height: 1px; background: rgba(255,255,255,0.18)"></span></div>
<div role="button" onClick="{H("c.go")}" style="display: flex; align-items: center; gap: 14px; min-height: 66px; cursor: pointer"><span style="width: 46px; flex-shrink: 0; {MR}; font-size: 38px; line-height: 1; color: {H("c.scC")}">{H("c.sc")}</span>
<span style="display: block; flex-shrink: 0; margin: 0 4px 0 2px">{_mp_av(46, 11)}</span>
<span style="flex: 1 1 0; min-width: 0; display: flex; align-items: center; gap: 7px">{A_CUP.format(17)}{_tp_nick("c.", 17)}</span>
<span style="display: {H("c.wlD")}; align-items: center; justify-content: center; width: 40px; height: 27px; border-radius: 14px; box-sizing: border-box; background: {H("c.wlB")}; border: 1.5px solid {H("c.wlE")}; {MF}; font-size: 14px; font-weight: 700; color: {H("c.wlC")}; flex-shrink: 0">{H("c.wl")}</span></div>"""

def _mp_seat():
    num = lambda k, h: f'<span style="display: inline-flex; align-items: baseline; gap: 3px"><span style="{MF}; font-size: 11px; font-weight: 700; color: rgba(255,255,255,0.62)">{k}</span><span style="{MS}; font-size: 17px; line-height: 1; color: #FFFFFF">{H(h)}</span></span>'
    return f"""<div role="button" onClick="{H("c.go")}" style="position: relative; isolation: isolate; overflow: hidden; display: flex; align-items: center; gap: 10px; min-height: 74px; padding: 0 8px 0 15px; border-radius: 18px; background: linear-gradient(120deg, #1B1B1E, #111113); border: 1px solid {H("c.bd")}; box-sizing: border-box; cursor: pointer">
<img loading="lazy" src="{H("c.Bn")}" alt="" aria-hidden="true" style="display: {H("c.BnD")}; position: absolute; z-index: -2; right: 0; top: 0; width: 88%; height: 100%; object-fit: cover; object-position: {H("c.BnP")} center; opacity: 0.88; -webkit-mask-image: linear-gradient(270deg, #000 55%, transparent); mask-image: linear-gradient(270deg, #000 55%, transparent)"><span aria-hidden="true" style="position: absolute; z-index: -1; inset: 0; background: {H("c.sh")}"></span>
<span style="display: block; flex-shrink: 0; margin-right: 7px">{_mp_av(44, 10)}</span>
<span style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 6px"><span style="display: flex; align-items: center; gap: 5px; min-width: 0; text-shadow: 0 1px 3px rgba(0,0,0,0.8)"><span style="display: {H("c.capD")}; line-height: 0">{A_CUP.format(14)}</span>{_tp_nick("c.", 15.5)}<span style="display: {H("c.meD")}; flex-shrink: 0; padding: 1px 6px; border-radius: 6px; background: #FF5500; color: #0B0B0C; {MF}; font-size: 10px; font-weight: 700">ТЫ</span></span>
<span style="display: flex; align-items: center; gap: 8px; min-width: 0; height: 20px; text-shadow: 0 1px 3px rgba(0,0,0,0.8)"><img src="{H("c.L")}" alt="" style="display: {H("c.LD")}; width: 20px; height: 20px; object-fit: contain; flex-shrink: 0"><span style="display: {H("c.stD")}; align-items: baseline; gap: 8px">{num("K", "c.k")}{num("A", "c.a")}{num("D", "c.d")}</span><span style="display: {H("c.mvpD")}; padding: 1px 6px; border-radius: 5px; background: rgb(255 197 61); color: #1A1205; {MF}; font-size: 10px; font-weight: 700; letter-spacing: 0.6px; text-shadow: none">MVP</span><span style="display: {H("c.sbD")}; font-size: 12px; color: {H("c.sbC")}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("c.sub")}</span></span></span>
<span style="display: {H("c.stD")}; flex-direction: column; align-items: flex-end; gap: 4px; flex-shrink: 0; text-shadow: 0 1px 3px rgba(0,0,0,0.85)"><span style="{MS}; font-size: 24px; line-height: 1; color: {H("c.rtC")}">{H("c.rt")}</span><span style="{MF}; font-size: 12px; font-weight: 700; line-height: 1; color: {H("c.eC")}; white-space: nowrap">{H("c.e")}</span></span>
<button type="button" onClick="{H("c.rep")}" aria-label="Пожаловаться" style="display: {H("c.rpD")}; align-items: center; justify-content: center; width: 40px; height: 44px; margin-left: 2px; padding: 0; border-radius: 13px; border: 1px solid {H("c.rpE")}; background: {H("c.rpB")}; flex-shrink: 0"><span style="display: {H("c.rp1")}; line-height: 0">{A_FLAG.format(19, "none", "#FFFFFF")}</span><span style="display: {H("c.rp2")}; line-height: 0">{A_FLAG.format(19, "#FF7A33", "#FF7A33")}</span></button></div>"""

def _mp_team(t, name, sub, col):
    return f"""<div style="display: {H("mpTmD")}; flex-direction: column; gap: 7px"><div style="display: flex; align-items: center; gap: 10px; margin: 4px 4px 2px"><span style="width: 4px; height: 32px; border-radius: 2px; background: {col}; flex-shrink: 0"></span><span style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 1px"><span style="{MF}; font-size: 16px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("mp" + t + "T")}</span><span style="font-size: 12px; color: rgba(255,255,255,0.5)">{name} · {sub}</span></span>
<span style="display: {H("mpScD")}; {MR}; font-size: 24px; line-height: 1; color: {H("mp" + t + "C")}">{H("mp" + t + "S")}</span></div>
<sc-for list="{H("mp" + t)}" as="c">{_mp_seat()}</sc-for></div>"""

MP = overlay("mpX", "mpPe", 59, hdr2(f'Матч #{H("mpId")}', "mpSub", "mpClose") + f"""
<div style="position: relative; isolation: isolate; overflow: hidden; flex-shrink: 0; border-radius: 26px; border: 1px solid rgba(255,255,255,0.16); background: #121214; padding: 16px 16px 12px; box-sizing: border-box; display: flex; flex-direction: column; gap: 12px"><img src="{H("mpImg")}" alt="" aria-hidden="true" style="position: absolute; z-index: -2; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0.62"><span aria-hidden="true" style="position: absolute; z-index: -1; inset: 0; background: linear-gradient(180deg, rgba(14,15,19,0.42), rgba(14,15,19,0.72) 45%, rgba(12,12,15,0.86))"></span>
<div style="display: {H("mpOkD")}; align-items: center; gap: 9px; {MF}; font-size: 11.5px; font-weight: 700; letter-spacing: 2.2px; color: rgba(255,255,255,0.62); white-space: nowrap"><span style="position: relative; width: 20px; height: 20px; border-radius: 6px; overflow: hidden; background: #000; flex-shrink: 0"><img src="{LOGO}" alt="" style="position: absolute; inset: -1px; width: 22px; height: 22px"></span>{H("mpLine")}</div>
<div style="display: {H("mpOkD")}; align-items: center; gap: 12px; min-width: 0"><span style="width: 38px; height: 38px; border-radius: 11px; padding: 4px; background: #0B0B0C; box-sizing: border-box; flex-shrink: 0"><img src="{H("mpImg")}" alt="" style="display: block; width: 100%; height: 100%; border-radius: 7px; object-fit: cover"></span><span style="flex: 1 1 0; min-width: 0; {MR}; font-size: 21px; letter-spacing: 0.6px; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{H("mpMap")}</span><span style="display: {H("mpDtD")}; align-items: center; gap: 6px; font-size: 12.5px; color: rgba(255,255,255,0.72); white-space: nowrap; flex-shrink: 0">{A_CAL}{H("mpDt")}</span></div>
<div style="display: {H("mpTmD")}; flex-direction: column; gap: 4px"><sc-for list="{H("mpCp")}" as="c">{_mp_cap()}</sc-for></div>
<div style="display: {H("mpTD")}; flex-direction: column; gap: 4px; padding: 12px 0 6px; border-top: {H("mpTL")}"><span style="{MR}; font-size: 18px; line-height: 1.2; color: {H("mpTC")}">{H("mpT")}</span><span style="font-size: 13px; line-height: 1.45; color: rgba(255,255,255,0.75)">{H("mpD")}</span><button type="button" onClick="{H("mpTry")}" style="display: {H("mpTryD")}; {BTN2}; width: 100%; margin-top: 10px">ПОВТОРИТЬ</button></div></div>
<div style="display: {H("mpSnD")}; flex-direction: column; gap: 12px; padding: 16px; border-radius: 20px; background: linear-gradient(135deg, rgba(255,85,0,0.16), rgba(255,85,0,0.04)); border: 1px solid rgba(255,122,51,0.45)">
<span style="font-size: 13.5px; line-height: 1.5; color: rgba(255,255,255,0.85)">{H("mpSnT")}</span>
<img src="{H("mpPic")}" alt="Скрин" style="display: {H("mpPicD")}; width: 100%; max-height: 260px; object-fit: contain; border-radius: 12px; background: #0B0B0C">
<label style="display: flex; align-items: center; justify-content: center; gap: 9px; height: 48px; border-radius: 14px; border: 1px solid rgba(255,255,255,0.18); background: rgba(255,255,255,0.05); color: #FFFFFF; {MF}; font-size: 13.5px; font-weight: 700; letter-spacing: 1px; cursor: pointer; position: relative">{ico(A_CAM, 20, "#FFFFFF", 2)}{H("mpPkT")}<input type="file" accept="image/*" onChange="{H("mpFile")}" aria-label="Выбрать скрин" style="position: absolute; width: 1px; height: 1px; opacity: 0; pointer-events: none"></label>
<button type="button" onClick="{H("mpSend")}" style="display: {H("mpGoD")}; {BTN}">{H("mpGoT")}</button></div>
{_mp_team("A", "CT", "начинали за спецназ", "rgb(79 163 255)")}
{_mp_team("B", "T", "начинали за атаку", "rgb(255 146 60)")}
<div style="display: {H("mpRpD")}; align-items: center; gap: 12px; padding: 13px 15px; border-radius: 18px; {MGL}">{A_FLAG.format(20, "none", "#FF7A33")}<span style="flex: 1 1 0; font-size: 13px; line-height: 1.45; color: rgba(255,255,255,0.72)">{H("mpRpT")}</span></div>""")
OVERLAYS = OVERLAYS + "\n" + MH + "\n" + MP

STATE_ADD = STATE_ADD + " rpM: 0, mh: '', mhLg: '', mhL: null, mhM: false, mhN: '', mp: 0, mpR: null, mpPic: '', mpBusy: false, pend: [], blk: [], frAll: false, reqAll: false, lbEt: 0, lbLg: '', bnMs: null, pun: null, pfBl: false, inN: 0,"
_aw("ach: false, achS: '', achU: null, pts: '' }; }", "ach: false, achS: '', achU: null, pts: '', ptF: '', mh: '', mp: 0, prO: false, qlO: false, rpK: '', ivw: '', frAll: false, reqAll: false }; }")

JS_ADD = JS_ADD + r"""
/* ================= fixes of 27.12 ================= */
/* Copies a text and says the truth: a phone may refuse the clipboard, then the old way is tried. */
copy_(t, ok) { t = String(t == null ? '' : t); if (!t || t === '—') return Promise.resolve(false);
  const old = () => { try { const a = document.createElement('textarea'); a.value = t; a.setAttribute('readonly', ''); a.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;font-size:16px'; document.body.appendChild(a); a.select(); a.setSelectionRange(0, t.length); const r = document.execCommand('copy'); a.remove(); return !!r; } catch (e) { return false; } };
  const end = (x) => { if (ok !== null) this.showToast(x ? ok || 'Скопировано' : 'Телефон не дал скопировать: ' + t.slice(0, 60)); return x; };
  try { if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(t).then(() => end(true), () => end(old())); } catch (e) {}
  return Promise.resolve(end(old())); }
plCopyId = () => { this.click(); this.copy_(this.state.mSid, 'WalkerX ID скопирован'); };
plCopyM = () => { this.click(); this.copy_(String(this.state.mId), 'Номер матча скопирован'); };
copyId = () => { this.click(); this.copy_(this.state.gid, null).then(x => { if (!x) { this.showToast('Телефон не дал скопировать ID'); return; } this.setState({ copied: true }); this.later_(() => this.setState({ copied: false }), 1500); }); };
plPfCopy = () => { const id = this.frP_(this.state.pf || 'f0').id; this.click(); this.copy_(id, 'ID ' + id + ' скопирован'); };
ivCopy = () => { const l = this.state.refLink; if (!l) return; this.click(); this.copy_(l, 'Ссылка скопирована'); };
prCopy_(t, what) { this.click(); this.copy_(t, what + ' скопирован' + (what === 'Код' ? '' : 'а')); }
/* «Найти игрока»: the field takes the focus only while its page is still open (else the browser scrolled to a hidden page) */
moFind = () => { this.moFriends(); this.later_(() => { const s = this.state; if (!s.fr || s.pf || s.nt) return; const el = document.querySelector('input[aria-label="Поиск по нику или ID игрока"]'); if (el) el.focus({ preventScroll: true }); }, 600); };
/* The avatar: «обновлена» only once the server has it; else the old one comes back. */
saveAv_(url) { return new Promise(res => { const im = new Image(); im.onerror = () => res('Картинка не открылась, выбери другую');
  im.onload = () => { try { const c = document.createElement('canvas'); c.width = 256; c.height = 256; const k = Math.max(256 / im.width, 256 / im.height), w = im.width * k, h = im.height * k; c.getContext('2d').drawImage(im, (256 - w) / 2, (256 - h) / 2, w, h);
    Promise.resolve(this.saveReg_({ av: c.toDataURL('image/jpeg', 0.85) })).then(r => res(r && r.ok === false ? (r.error === 'network' ? 'Нет связи с сервером, аватарка не сохранилась' : 'Аватарка не сохранилась, попробуй ещё раз') : '')); } catch (e) { res('Картинка не подошла, выбери другую'); } }; im.src = url; }); }
avTry_(url, old, ok) { this.saveAv_(url).then(err => { if (err) { this.setState({ avUrl: old }); this.showToast(err); } else if (ok) this.showToast(ok); }); }
onFile = (e) => { const f = e.target.files && e.target.files[0]; if (!f) return; if (f.size > 15e6) { this.showToast('Файл слишком большой'); return; } const url = URL.createObjectURL(f), old = this.state.avUrl; this.click(); this.setState({ pop: true, avUrl: url }); this.avTry_(url, old, ''); this.later_(() => this.setState({ pop: false }), 280); try { e.target.value = ''; } catch (x) {} };
peFile = (e) => { const f = e.target.files && e.target.files[0]; if (!f) return; if (f.size > 15e6) { this.showToast('Файл слишком большой'); return; } const url = URL.createObjectURL(f), old = this.state.avUrl; this.click(); this.setState({ avUrl: url }); this.avTry_(url, old, 'Аватарка обновлена'); try { e.target.value = ''; } catch (x) {} };
/* The topmost page or sheet that «назад» closes (null = a main screen). Swipes between the main screens wait while there is one. */
topX_() { const s = this.state, L = [['ivw', this.ivwX], ['rv', this.rvAlt], ['pa', this.payNo], ['inv', this.plInvClose], ['achU', () => this.setState({ achU: null })], ['clA', this.claX], ['achS', this.achSX], ['ptF', this.ptFX_], ['bgCf', this.bgCfNo], ['rpK', this.rpX], ['prO', this.prX], ['qlO', this.qlX], ['cn', this.plCanClose], ['rs', this.plResClose], ['ns', this.plSkipClose],
    ['mp', this.mpClose], ['mh', this.mhClose], ['pb', this.pbClose], ['pts', this.ptClose], ['thm', this.thmClose], ['ap', this.apClose], ['nt', this.ntClose], ['pf', this.plPfClose], ['fr', this.plFrClose], ['co', this.closeCO],
    ['clc', this.clcClose], ['bag', this.closeBag], ['nk', this.closeNk], ['sv', this.closeSv], ['cln', this.clnClose], ['ach', this.achClose], ['clf', this.clfClose], ['cs', this.closeCS], ['fs', this.closeFS], ['bs', this.closeBS], ['pe', this.peClose], ['free', this.closeFree]];
  if (s.thmPrev >= 0 && (s.thm || s.pe)) return () => { this.click(); this.thmRevert_(); };
  for (const [k, f] of L) if (s[k] && f) return f;
  return s.more && s.mv ? this.mvBack : null; }
back_(ask) { const s = this.state; if (s.phase !== 5 || s.hstep < 5 || s.sb || s.acc || s.ban || s.opening || s.spinning) return false; let f = this.topX_(); if (!f && !(s.pl && (s.plv !== 'home' || s.mLive)) && this.pos_() !== 0) f = () => this.goPos_(0); if (!ask && f) f(); return !!f; }
/* A player's page opened from a page that stands above it: that page steps aside and comes back after «назад». */
plPfOpen(r) { const s = this.state; this.click(); this.swipe(); const back = {}; ['mh', 'mhLg', 'mhL', 'mhM', 'mhN', 'mp', 'mpR', 'nt'].forEach(k => { back[k] = s[k]; }); back.pf = s.pf; back.ppg = s.ppg; back.pfq = s.pfq; back.pfBl = s.pfBl;
  if (s.mp || s.mh || s.nt || s.pf) (this.pfS_ = this.pfS_ || []).push(back); else this.pfS_ = [];
  this.setState({ pf: r, ppg: null, pfBl: false, mp: 0, mh: '', nt: false }); if (/^u/.test(String(r)) && this.ppLoad_) this.ppLoad_(r); }
plPfClose = () => { this.click(); this.swipe(); const b = (this.pfS_ || []).pop(); this.setState(b || { pf: '' }); };
/* ---------- match history ---------- */
mhOpen_(k, lg) { this.click(); this.swipe(); const me = k === 'me'; if (lg === undefined) lg = me ? (this.state.qp && this.qOf_(this.state) ? 'q' : '') : this.state.pfq === k ? 'q' : ''; this.setState({ mh: k, mhLg: lg, mhL: null, mhM: false, mhN: me ? this.state.nick : this.frP_(k).nick }); this.mhLoad_(k, lg, 0); }
mhLoad_(k, lg, before) { const t = this.mhT_ = (this.mhT_ || 0) + 1; this.srv_('matches?key=' + (k === 'me' ? '' : k) + '&lg=' + lg + '&before=' + before).then(r => { if (t !== this.mhT_) return; if (!r || !r.ok) { this.setState({ mhL: before ? this.state.mhL : false }); if (before) this.showToast('Не получилось загрузить'); return; } this.setState({ mhL: (before ? this.state.mhL || [] : []).concat(r.list || []), mhM: !!r.more }); }); }
mhMoreGo = () => { const s = this.state, L = s.mhL; if (!L || !L.length) { if (s.mhL === false) { this.setState({ mhL: null }); this.mhLoad_(s.mh, s.mhLg, 0); } return; } this.click(); this.mhLoad_(s.mh, s.mhLg, L[L.length - 1].id); };
mhLgGo_(lg) { const s = this.state; if (s.mhLg === lg) return; this.click(); this.setState({ mhLg: lg, mhL: null, mhM: false }); this.mhLoad_(s.mh, lg, 0); }
mhClose = () => { this.click(); this.swipe(); this.setState({ mh: '' }); };
MST = { wait: ['Ждёт регистрации', 'rgb(255 197 61)'], rej: ['Нужен новый скрин', '#FF7A33'], live: ['Идёт сейчас', '#2BD46A'], cancel: ['Отменён игроками', '#8E8E95'], void: ['Закрыт без ELO', '#8E8E95'], noshot: ['Закрыт без скрина', '#8E8E95'] };
mhItem_(m) { const d = m.st === 'done', S = this.MST[m.st] || ['', '#8E8E95'], e = m.delta, i = { wait: 1, cancel: 2, void: 2, noshot: 2, live: 3, rej: 4 }[m.st] || 0, o = { go: () => this.mpOpen_(m.id), mi: this.mMap_(m.map), t: (m.map || 'Матч') + (m.score ? ' · ' + m.score[0] + ':' + m.score[1] : ''), a: '#' + m.id,
    s: (d ? 'K/A/D ' + m.k + '/' + m.a + '/' + m.d : S[0]) + ' · ' + this.ago_(m.at), r: d ? (m.win ? 'W' : 'L') : '', rc: m.win ? '#2BD46A' : '#FF3B45', rb: d ? (m.win ? 'rgba(43,212,106,0.12)' : 'rgba(255,59,69,0.12)') : 'rgba(255,255,255,0.06)', bd: m.st === 'rej' ? 'rgba(255,122,51,0.6)' : 'rgba(255,255,255,0.11)',
    b: d ? (m.cal || e == null ? (m.win ? '+?' : '−?') : (e > 0 ? '+' : e < 0 ? '−' : '') + Math.abs(e)) + ' ELO' : m.st === 'rej' ? 'ОТПРАВИТЬ' : '', bc: d ? (m.win ? '#2BD46A' : '#FF3B45') : S[1] };
  for (let j = 1; j < 5; j++) o['i' + j] = i === j ? 'block' : 'none'; return o; }
/* ---------- one match ---------- */
mpOpen_(id) { id = Number(id); if (!id) return; this.click(); this.swipe(); this.setState({ mp: id, mpR: null, mpPic: '', mpBusy: false }); this.mpLoad_(id); }
mpLoad_(id) { this.srv_('match?id=' + id).then(r => { if (this.state.mp !== id) return; this.setState({ mpR: r && r.ok ? r.m : { err: r && r.error || 'network' } }); }); }
/* A complaint from the page of a match: the same sheet as in the room, with this match's number. */
mpRep_(x) { this.click(); const R = this.state.mpR; if (!R || R.err || !x.rep) return; if (x.rep === 2) { this.showToast('Ты уже жаловался на этого игрока в этом матче'); return; } this.setState({ rpK: x.k, rpNk: x.nick, rpM: R.id, rpR: '', rpT: '', rpB: false }); }
mpRepOk_(id, k) { const R = this.state.mpR; if (!R || R.err || R.id !== id) return; const up = (L) => (L || []).map(x => x.k === k ? Object.assign({}, x, { rep: 2 }) : x); this.setState({ mpR: Object.assign({}, R, { ct: up(R.ct), t: up(R.t) }) }); }
mpClose = () => { if (this.state.mpBusy) return; this.click(); this.swipe(); this.setState({ mp: 0 }); };
mpFile = (e) => { const f = e.target.files && e.target.files[0]; if (!f) return; const url = URL.createObjectURL(f), img = new Image(); try { e.target.value = ''; } catch (x) {}
  img.onload = () => { const k = Math.min(1, 1600 / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url); this.beep(660, 880, 0.1, 0.04, 'triangle'); this.setState({ mpPic: c.toDataURL('image/jpeg', 0.82) }); };
  img.onerror = () => { URL.revokeObjectURL(url); this.showToast('Картинка не открылась, выбери другую'); }; img.src = url; };
mpSend = () => { const s = this.state, id = s.mp; if (s.mpBusy || !s.mpPic) return; this.click(); this.setState({ mpBusy: true });
  this.srv_('match/result', { id, img: s.mpPic }).then(r => { this.setState({ mpBusy: false }); if (!r || !r.ok) { this.showToast((r && r.text) || (r && r.error === 'network' ? 'Нет связи с сервером' : 'Не отправилось, попробуй ещё раз')); return; }
    this.beep(523, 1046, 0.3, 0.06, 'triangle'); this.showToast('Скрин у модераторов'); this.setState({ mpPic: '', pend: (this.state.pend || []).map(p => p.id === id ? Object.assign({}, p, { why: '' }) : p) }); this.mpLoad_(id); if (this.state.mh) this.mhLoad_(this.state.mh, this.state.mhLg, 0); }); };
/* ---------- players blocked by me ---------- */
blkSet_(k, on) { if (this.blB_) return; this.blB_ = true; this.srv_('block', { key: k, on }).then(r => { this.blB_ = false; if (!r || !r.ok) { this.showToast(r && r.error === 'network' ? 'Нет связи с сервером' : 'Не получилось, попробуй ещё раз'); return; }
  const s = this.state, no = (L) => (L || []).filter(x => x !== k), n = this.frP_(k).nick; this.setState({ blk: on ? no(s.blk).concat([k]) : no(s.blk), pfBl: s.pf === k ? on : s.pfBl, ...(on ? { frL: no(s.frL), rin: no(s.rin), rout: no(s.rout) } : {}) }); this.showToast(on ? n + ' заблокирован' : n + ' разблокирован'); }); }
pfBlk = () => { const s = this.state, k = s.pf; if (!/^u/.test(String(k))) return; this.click(); if (s.pfBl) { this.blkSet_(k, false); return; }
  if (s.blCf !== k) { this.setState({ blCf: k }); this.later_(() => { if (this.state.blCf === k) this.setState({ blCf: '' }); }, 4000); return; } this.setState({ blCf: '' }); this.blkSet_(k, true); };
"""
# the pages that were alone in fix_ui and friends_ui
_aw("ppg: { key: k, hist: r.hist || [], avg: r.avg, q: r.q", "pfBl: !!r.blocked, ppg: { key: k, hist: r.hist || [], avg: r.avg, q: r.q")
# party invitations from a lobby: «Найти друзей» opens there too
_aw("plFrOpen = () => { if (this.state.plv !== 'home') return;", "plFrOpen = () => { if (this.state.plv !== 'home' && this.state.plv !== 'lobby') return;")
# the clipboard in the promo code form
_i = JS_ADD.index("pbCreate = () => {"); _j = JS_ADD.index("\n", _i + 1200)
_m = _are.search(r"try \{ navigator\.clipboard\.writeText\(([^;]+)\); \} catch \(e\) \{\}", JS_ADD[_i:_i + 3000]); assert _m, 'promo clipboard'
JS_ADD = JS_ADD[:_i] + JS_ADD[_i:_i + 3000].replace(_m[0], f"this.copy_({_m[1]}, null);", 1) + JS_ADD[_i + 3000:]
# the patch page keeps its sheet in ptF
JS_ADD = JS_ADD + "\nptFX_ = () => this.setState({ ptF: '' });\n"

# ================= live lobby =================
LV_ERR3 = {"chat_fast": "Не так быстро", "inv_closed": "Игрок не принимает приглашения", "you_blocked": "Ты заблокировал этого игрока"}
_i = JS_ADD.index("\nLVE = {") + len("\nLVE = {"); JS_ADD = JS_ADD[:_i] + _aj.dumps(LV_ERR3, ensure_ascii=False)[1:-1] + ", " + JS_ADD[_i:]
_aw("k, !!p.bot, p.cc || '', p.nc || '', p.av ? '/api/av/' + k : '']; });", "k, !!p.bot, p.cc || '', p.nc || '', p.av ? '/api/av/' + k : '', p.played == null ? 99 : p.played, p.kd || '—', p.avg || '—']; });")
_aw("lvIn: (S.invites || []).map(i => ({ id: i.id, nick: nick(i.from) }))", "lvIn: (S.invites || []).map(i => ({ id: i.id, nick: nick(i.from), till: i.till || 0 }))")
_aw("  const L = S.lobby, prev = this.lvSt_ || '';\n", "  clearTimeout(this.lvInT_); if (up.lvIn.length) this.lvInT_ = setTimeout(() => { const n = this.lvNow_(); this.setState({ lvIn: this.state.lvIn.filter(i => !i.till || i.till > n) }); }, Math.max(300, Math.min(...up.lvIn.map(i => i.till || Infinity)) - S.now + 300) || 125000);\n  const L = S.lobby, prev = this.lvSt_ || '';\n  up.lbEt = L ? L.eta || 0 : 0; up.lbLg = L ? L.lg || '' : ''; up.bnMs = L && L.ms || null;\n")
_aw("L.chat.slice(-6).map(c => [nick(c[0]), c[1], c[0] === me ? 1 : 0, c[3] ? '/api/cimg/' + c[3] : '']);", "L.chat.map(c => [nick(c[0]), c[1], c[0] === me ? 1 : 0, c[3] ? '/api/cimg/' + c[3] : '', c[0], c[2]]);")
_aw("up.cnMy = L.cv.includes(me) ? 0 : -1;", "up.cnMy = L.cv.includes(me) ? (L.cr && L.cr[me] != null ? L.cr[me] : 3) : -1; up.cnR = L.cv.map(k => (L.cr || {})[k]).filter(x => x != null);")
_aw("this.lvDo_({ a: 'm_cancel', on }, on ?", "this.lvDo_({ a: 'm_cancel', on, r: i }, on ?")
_aw("L.done === 'cancel' ? 'Игра отменена · ELO не меняется' :", "L.done === 'cancel' ? 'Игра отменена · ELO не меняется' : L.done === 'reg' ? 'Матч зарегистрирован, результат в истории' : L.done === 'void' ? 'Матч закрыт без ELO' :")
_aw("this.lvDo_({ a: 'p_acc', id: i.id }, 'Ты в пати ' + i.nick).then(r => { if (r.ok && !this.state.pl) this.lvOpen_(); }); };", "this.lvDo_({ a: 'p_acc', id: i.id }, 'Ты в пати ' + i.nick).then(r => { if (!r.ok && r.e !== 'network') this.setState({ lvIn: this.state.lvIn.filter(x => x.id !== i.id) }); if (r.ok && !this.state.pl) this.lvOpen_(); }); };")
STATE_ADD = STATE_ADD + " cnR: [], blCf: '',"
# numbers a player in calibration must not show: «N/10» instead of the ELO in the captains', draft and team cards
_eO = "(typeof m[11] === 'number' && m[11] < 10 ? m[11] + '/10' : m[3])"
RENDER_FN, _n = _are.subn(r"= m \? m\[3\] : ('—'|'')", lambda x: "= m ? " + _eO + " : " + x[1], RENDER_FN); assert _n >= 4, _n
_aw("v[p + 'E'] = k !== undefined ? M[k][3] : '';", "{ const m = k !== undefined ? M[k] : null; v[p + 'E'] = m ? " + _eO + " : ''; }", (JS_ADD + RENDER_FN).count("v[p + 'E'] = k !== undefined ? M[k][3] : '';"))

RENDER_FN = RENDER_FN + r"""
audVals(s) {
  const v = {}, live = this.lv_(), P = this.PLP || [], F = this.PLF || [], f = this.fmt.bind(this), cal = (n) => typeof n === 'number' && n < 10;
  /* ---------- lobby: players in calibration, real party numbers, the time to the match ---------- */
  if (live) {
    const LV = [['me']].concat((s.party || []).map(i => ['f', i])).concat((s.lobP || []).map(i => ['p', i]));
    for (let j = 1; j < 10; j++) { const e = LV[j], n = !e ? 99 : e[0] === 'f' ? (F[e[1]] || [])[12] : (P[e[1]] || [])[9], k = 'lv' + j; if (!cal(n)) continue; v[k + 'E'] = n + '/10'; v[k + 'CalD'] = 'block'; v[k + 'ENd'] = 'none'; v[k + 'LvD'] = 'none'; }
    for (let l = 0; l < 5; l++) { const o = (s.lobs || [])[l] || { p: [] }; o.p.forEach((i, j) => { if (j < 10 && cal((P[i] || [])[9])) { v['lc' + l + '_' + j + 'LN'] = '?'; v['lc' + l + '_' + j + 'LC'] = '#B4B4BC'; } }); }
    for (let k = 1; k < 3; k++) { const m = F[(s.party || [])[k - 1]]; if (!m) continue; v['pcKD' + k] = m[13]; v['pcAV' + k] = m[14]; if (cal(m[12])) { v['pcElo' + k] = m[12] + '/10'; v['pcCalD' + k] = 'flex'; v['pcPillD' + k] = 'none'; } }
    const need = 10 - Math.min(10, LV.length); if (need > 0) v.lbEta = s.lbEt ? '≈ ' + s.lbEt + ' мин до матча' : 'Ждём ещё ' + need + ' ' + this.plural_(need, 'игрока', 'игроков', 'игроков');
  }
  /* ---------- ban screen: the teams' real numbers on every map ---------- */
  const MS = live ? s.bnMs : null; for (let i = 0; i < 7; i++) { const m = MS && MS[i], a = m && m.a, b = m && m.b, k = 'mp' + i; if (!live) { v[k + 'Aa'] = (11 + (i * 5) % 12) + '.4'; v[k + 'Ab'] = (12 + (i * 3) % 9) + '.1'; v[k + 'Wa'] = (40 + (i * 9) % 25) + '%'; v[k + 'Wb'] = (46 + (i * 7) % 20) + '%'; } else { v[k + 'Aa'] = a ? a[0].toFixed(1) : '—'; v[k + 'Ab'] = b ? b[0].toFixed(1) : '—'; v[k + 'Wa'] = a ? a[1] + '%' : '—'; v[k + 'Wb'] = b ? b[1] + '%' : '—'; } }
  v.bnLb = String(s.lbId || '');
  /* ---------- the vote to cancel: who named what ---------- */
  { const n = [0, 0, 0, 0]; (s.cnR || []).forEach(i => { n[i]++; }); for (let i = 0; i < 4; i++) { v['cnC' + i] = n[i] ? String(n[i]) : ''; v['cnCD' + i] = live && n[i] ? 'inline-flex' : 'none'; } }
  /* ---------- match chat: every message, newest at the bottom ---------- */
  const lazy = (f) => { let x; return () => x || (x = f() || {}); }, TM = lazy(() => this.tagMap_ && this.tagMap_(s)), NM = lazy(() => this.ncMap_ && this.ncMap_(s)), SM = lazy(() => this.stMap_ && this.stMap_(s)), M = s.M || [], hostN = M[s.mHost] ? M[s.mHost][0] : '', me = s.nick || '';
  const nickP = (n, mine) => { const t = mine && s.myClan ? [s.myClan.tag, s.myClan.color || ''] : TM()[n], o = { N: n, Nc: (mine ? (this.ncOn_ && this.ncOn_() ? s.myNc : '') : NM()[n]) ? 'nc nc-' + (mine ? s.myNc : NM()[n]) : '', T: t ? '[' + t[0] + ']' : '', TD: t ? 'inline' : 'none', TNc: t && t[1] ? 'nc nc-' + t[1] : '' }; this.bdPut_(o, '', mine ? s.mySt : SM()[n] || '', 4); return o; };
  const ch = s.chat || []; v.chL = ch.map(c => Object.assign(nickP(c[0], !!c[2]), { x: c[1], al: c[2] ? 'flex-end' : 'flex-start', bg: c[2] ? 'rgba(255,85,0,0.16)' : 'rgba(255,255,255,0.05)', nc: c[2] ? '#FF9A5C' : c[0] === hostN ? 'rgb(255 197 61)' : 'rgba(255,255,255,0.6)', im: c[3] || '', imD: c[3] ? 'block' : 'none', xD: c[1] ? 'inline' : 'none', go: () => { if (c[3]) { this.click(); this.setState({ ivw: c[3] }); } }, who: () => { if (!c[2] && /^u/.test(String(c[4]))) this.plPfOpen(c[4]); } }));
  v.chE = ch.length ? 'none' : 'flex'; v.chLD = ch.length ? 'flex' : 'none';
  if (ch.length !== this.chN_) { const more = ch.length > (this.chN_ || 0); this.chN_ = ch.length; if (more) setTimeout(() => { const el = document.getElementById('mchat'); if (el && (el.scrollHeight - el.scrollTop - el.clientHeight < 260 || !this.chOp_)) { el.scrollTop = el.scrollHeight; this.chOp_ = true; } }, 40); if (!ch.length) this.chOp_ = false; }
  /* a tap on a player of the room opens the page */
  ['A', 'B'].forEach((t, q) => { const T = (q ? s.tB : s.tA) || []; for (let j = 0; j < 5; j++) { const m = M[T[j]], k = m && String(m[13] || ''); v['mr' + t + j + 'Go'] = () => { if (!m) return; if (m[7] === 0) { this.click(); this.showToast('Это ты'); return; } if (/^u/.test(k)) this.plPfOpen(k); else { this.click(); this.showToast('Это тестовый бот'); } }; v['mr' + t + j + 'ChD'] = m && /^u/.test(k) && m[7] !== 0 ? 'inline-flex' : 'none'; } });
  /* ---------- history ---------- */
  const mh = s.mh, L = s.mhL; v.mhX = mh ? '0%' : '100%'; v.mhPe = mh ? 'auto' : 'none'; v.mhClose = this.mhClose; v.mhSub = s.mhN || ''; v.mhL = (L || []).map(m => this.mhItem_(m));
  const hq = mh === 'me' ? !!this.qOf_(s) : !!(s.ppg && s.ppg.key === mh && s.ppg.q) || s.mhLg === 'q'; v.mhLgD = hq ? 'flex' : 'none'; ['', 'q'].forEach((g, i) => { const a = s.mhLg === g; v['mhL' + i + 'G'] = () => this.mhLgGo_(g); v['mhL' + i + 'Bg'] = a ? 'rgba(255,85,0,0.16)' : 'rgba(255,255,255,0.04)'; v['mhL' + i + 'Bd'] = a ? 'rgba(255,122,51,0.7)' : 'rgba(255,255,255,0.10)'; v['mhL' + i + 'C'] = a ? '#FF9A5C' : 'rgba(255,255,255,0.7)'; });
  v.mhED = L && L.length ? 'none' : 'flex'; v.mhET = L === null ? 'Загружаем матчи…' : L === false ? 'Не получилось загрузить' : 'Матчей пока нет'; v.mhES = L === null ? '' : L === false ? 'Проверь интернет и попробуй ещё раз' : 'Здесь появится каждый сыгранный матч';
  v.mhMoreGo = this.mhMoreGo; v.mhMoreD = s.mhM || L === false ? 'block' : 'none'; v.mhMoreT = L === false ? 'ПОВТОРИТЬ' : 'ПОКАЗАТЬ ЕЩЁ';
  /* ---------- one match ---------- */
  const R = s.mpR, ok = R && !R.err, don = ok && R.st === 'done', won = don && R.mine ? R.mine === R.winner : null;
  v.mpX = s.mp ? '0%' : '100%'; v.mpPe = s.mp ? 'auto' : 'none'; v.mpClose = this.mpClose; v.mpId = s.mp || (R && R.id) || ''; const dt = ok && R.at ? new Date(R.at) : null, p2 = (x) => String(x).padStart(2, '0');
  const MON = ['янв.', 'фев.', 'мар.', 'апр.', 'мая', 'июн.', 'июл.', 'авг.', 'сен.', 'окт.', 'нояб.', 'дек.'], mpAl = ok ? (R.ct || []).concat(R.t || []) : [], meK = this.LS ? this.LS.me : '', mineP = (x) => !!x.k && (x.k === meK || (!live && x.nick === me)), my1 = mpAl.find(mineP), hm = dt ? p2(dt.getHours()) + ':' + p2(dt.getMinutes()) : '';
  const eT = (x) => x.delta != null ? (x.delta > 0 ? '+' : x.delta < 0 ? '−' : '') + Math.abs(x.delta) : '+?';
  v.mpSub = !ok ? '' : don && won !== null ? (won ? 'Победа' : 'Поражение') + (my1 && my1.delta != null ? ' · ' + eT(my1) + ' ELO' : my1 && my1.cal ? ' · калибровка' : '') + (hm ? ' · ' + hm : '') : ({ done: 'Сыгран', wait: 'Ждёт регистрации', rej: 'Ждёт новый скрин', live: 'Идёт сейчас', cancel: 'Отменён', void: 'Закрыт без ELO', noshot: 'Закрыт без скрина' }[R.st] || '') + (hm ? ' · ' + hm : '');
  v.mpImg = ok ? this.mMap_(R.map) : ''; v.mpMap = ok ? (R.map || 'Матч').toUpperCase() : 'МАТЧ'; v.mpLine = '5V5 · ' + (ok && R.lg === 'q' ? 'QUAL' : 'DEFAULT') + ' · СЕЗОН 1'; v.mpDtD = dt ? 'inline-flex' : 'none'; v.mpDt = dt ? dt.getDate() + ' ' + MON[dt.getMonth()] + ' ' + dt.getFullYear() : '';
  v.mpOkD = ok ? 'flex' : 'none'; v.mpTryD = R && R.err && R.err !== 'no_match' ? 'block' : 'none'; v.mpTry = () => { this.click(); this.setState({ mpR: null }); this.mpLoad_(s.mp); };
  v.mpScD = don && R.score ? 'inline' : 'none'; v.mpTmD = mpAl.length ? 'flex' : 'none';
  const TT = { wait: ['ЖДЁТ РЕГИСТРАЦИИ', 'Скрин у модераторов. Результат и ELO придут, когда его проверят.', 'rgb(255 197 61)'], rej: ['НУЖЕН НОВЫЙ СКРИН', ok && R.why ? 'Прошлый не подошёл: ' + R.why + '.' : '', '#FF7A33'], live: ['МАТЧ ИДЁТ', 'Счёт появится после регистрации.', '#2BD46A'], cancel: ['МАТЧ ОТМЕНЁН', 'Игроки проголосовали за отмену' + (ok && R.why ? ': ' + R.why : '') + '. ELO не менялся.', '#FFFFFF'], void: ['ЗАКРЫТ БЕЗ ELO', 'Нет подходящего скрина результата. ELO и статистика не изменились.', '#FFFFFF'], noshot: ['ЗАКРЫТ БЕЗ СКРИНА', 'Никто не отправил скрин, ELO не менялся.', '#FFFFFF'] };
  const tt = !R ? ['Загружаем…', '', 'rgba(255,255,255,0.7)'] : R.err ? [R.err === 'no_match' ? 'Матч не найден' : 'Не загрузилось', R.err === 'no_match' ? '' : 'Проверь интернет и попробуй ещё раз.', '#FFFFFF'] : don ? ['', '', '#FFF'] : TT[R.st] || ['', '', '#FFF'];
  v.mpT = tt[0]; v.mpD = tt[1]; v.mpTC = tt[2]; v.mpTD = tt[0] ? 'flex' : 'none'; v.mpTL = mpAl.length ? '1px solid rgba(255,255,255,0.14)' : '0';
  v.mpSnD = ok && R.send ? 'flex' : 'none'; v.mpSnT = ok && R.st === 'rej' ? 'Выбери чёткий скрин итоговой таблицы, где видно всех 10 игроков и счёт.' : ok && R.st === 'noshot' ? 'Есть скрин итоговой таблицы? Отправь его в течение суток, и матч засчитают.' : 'Можешь тоже отправить свой скрин, так модераторам проще проверить результат.';
  v.mpPic = s.mpPic || ''; v.mpPicD = s.mpPic ? 'block' : 'none'; v.mpPkT = s.mpPic ? 'ВЫБРАТЬ ДРУГОЙ' : 'ВЫБРАТЬ СКРИН'; v.mpFile = this.mpFile; v.mpSend = this.mpSend; v.mpGoD = s.mpPic ? 'block' : 'none'; v.mpGoT = s.mpBusy ? 'ОТПРАВЛЯЕМ…' : 'ОТПРАВИТЬ МОДЕРАТОРАМ';
  const LVU = ok && R.lg === 'q' ? this.QLVURL : this.LVURL, open1 = (x) => { if (mineP(x)) { this.click(); this.showToast('Это ты'); } else if (/^u/.test(x.k)) this.plPfOpen(x.k); else { this.click(); this.showToast(x.bot ? 'Это тестовый бот' : 'Аккаунта больше нет'); } };
  /* the player himself: avatar, frame, banner, nick with the tag and the badges */
  /* the nick is never cut for the rest: first the tag goes, then all the badges but one (the crown, if there is one) */
  const face = (x, sz, side, room) => { const cw = sz === 46 ? 10.4 : 9.2, vs = String(x.vs || ''), pr = vs.indexOf('p') >= 0, bn = ['s', 'v', 'y', 't', 'w', 'u'].filter(c => vs.indexOf(c) >= 0).length, bw = (mx) => Math.min(bn, pr ? mx - 1 : mx) * 18 + (pr ? 27 : 0) + (bn || pr ? 5 : 0), mx = x.nick.length * cw > room - bw(3) ? 1 : 3, tg = !!x.tag && (x.tag.length + 2 + x.nick.length) * cw <= room - bw(mx) + 6; const fi = x.fEq >= 0 && x.fEq < this.FR.length ? x.fEq : -1, bi = x.bEq >= 0 && x.bEq < this.BN.length ? x.bEq : -1, g = fi >= 0 ? this.fg(fi, sz) : ['0', '0', '0px'], o = { Av: x.av ? '/api/av/' + x.k : '', AvD: x.av ? 'block' : 'none', AvR: this.fr_(fi, sz, sz === 46 ? 11 : 10), N: x.nick, Nc: x.nc ? 'nc nc-' + x.nc : '', T: tg ? '[' + x.tag + ']' : '', TD: tg ? 'inline' : 'none', TNc: x.tc ? 'nc nc-' + x.tc : '',
    Fr: fi >= 0 ? this.FR[fi][0] : '', FrD: fi >= 0 ? 'block' : 'none', FrL: g[0], FrT: g[1], FrW: g[2], Bn: bi >= 0 ? this.BN[bi][0] : '', BnD: bi >= 0 ? 'block' : 'none', BnP: (bi >= 0 ? this.BFOC[bi] : 50) + '%', tbD: fi >= 0 ? 'none' : 'block', tb: side ? 'rgb(255 146 60)' : 'rgb(79 163 255)' }; this.bdPut_(o, '', vs, mx); return o; };
  const flags = ok && R.rep && mpAl.some(x => x.rep);
  /* px of a plate left for the nick, its tag and the badges */
  const roomOf = (x) => (don ? 172 : 222) + (flags ? 0 : 52) - (mineP(x) ? 33 : 0) - (x.cap ? 19 : 0);
  const seat = (side) => (x) => { const my = mineP(x), rp = x.rep || 0, sub = x.bn ? 'аккаунт заблокирован' : don && x.kad ? '' : [x.cal ? 'калибровка' : x.elo != null ? f(x.elo) + ' ELO' : '', x.bot ? 'бот' : '', x.host ? 'хост' : ''].filter(Boolean).join(' · ') || (x.cap ? 'капитан' : 'игрок'), lv = x.cal ? this.LVCAL : x.elo != null ? LVU[this.lvOf_(x.elo) - 1] : '';
    return Object.assign(face(x, 44, side, roomOf(x)), { go: (e) => { if (!this.inBtn_(e)) open1(x); }, capD: x.cap ? 'inline-flex' : 'none', meD: my ? 'inline' : 'none', mvpD: x.mvp ? 'inline' : 'none', bd: my ? 'rgba(255,122,51,0.65)' : 'rgba(255,255,255,0.10)', sh: 'linear-gradient(90deg, rgba(14,14,16,0.45), rgba(14,14,16,0.22) 45%, rgba(14,14,16,0.3) 58%, rgba(14,14,16,0.64) 76%, rgba(14,14,16,0.55))',
      L: lv || '', LD: lv ? 'block' : 'none', stD: don && x.kad ? 'flex' : 'none', k: x.kad ? String(x.kad[0]) : '', a: x.kad ? String(x.kad[1]) : '', d: x.kad ? String(x.kad[2]) : '', sub, sbD: sub ? 'inline' : 'none', sbC: x.bn ? '#FF6B72' : 'rgba(255,255,255,0.7)',
      rt: x.rt != null ? x.rt.toFixed(2) : '—', rtC: x.rt == null ? '#8E8E95' : x.rt >= 1 ? '#2BD46A' : x.rt >= 0.8 ? '#FFFFFF' : '#FF6B72', e: x.delta != null ? eT(x) + ' ELO' : x.cal ? 'калибр.' : '', eC: x.delta == null ? 'rgba(255,255,255,0.6)' : x.delta > 0 ? '#2BD46A' : '#FF6B72',
      rpD: flags ? 'flex' : 'none', rpE: rp ? 'rgba(255,255,255,0.18)' : 'transparent', rpB: rp ? 'rgba(10,10,12,0.55)' : 'transparent', rp1: rp === 1 ? 'inline' : 'none', rp2: rp === 2 ? 'inline' : 'none', rep: () => this.mpRep_(x) }); };
  const cap = (L) => L.find(x => x.cap) || L[0], capV = (L, side, i) => { const x = cap(L); if (!x) return null; const w = don && R.winner ? (R.winner === 'ct') === !side : null;
    return Object.assign(face(x, 46, side, don ? 122 : 176), { go: () => open1(x), vsD: i ? 'flex' : 'none', sc: don && R.score ? String(R.score[i]) : '–', scC: w ? '#2BD46A' : w === false ? 'rgba(255,255,255,0.42)' : 'rgba(255,255,255,0.35)', wlD: w === null ? 'none' : 'inline-flex', wl: w ? 'W' : 'L', wlC: w ? '#2BD46A' : 'rgba(255,255,255,0.5)', wlB: w ? 'rgba(43,212,106,0.18)' : 'rgba(255,255,255,0.06)', wlE: w ? 'rgba(43,212,106,0.6)' : 'rgba(255,255,255,0.22)' }); };
  v.mpCp = ok ? [capV(R.ct || [], 0, 0), capV(R.t || [], 1, 1)].filter(Boolean) : []; v.mpA = ok ? (R.ct || []).map(seat(0)) : []; v.mpB = ok ? (R.t || []).map(seat(1)) : [];
  [['A', R && R.ct, 'ct', 0], ['B', R && R.t, 't', 1]].forEach(([k, L, w, i]) => { const x = ok && L ? cap(L) : null; v['mp' + k + 'T'] = x ? 'Команда ' + x.nick : ''; v['mp' + k + 'S'] = don && R.score ? String(R.score[i]) : ''; v['mp' + k + 'C'] = don && R.winner === w ? '#2BD46A' : 'rgba(255,255,255,0.42)'; });
  v.mpRpD = ok && R.rep ? 'flex' : 'none'; v.mpRpT = 'Играл нечестно, руинил или оскорблял? Нажми на флажок у игрока. Жалобу можно отправить в течение 7 дней после матча.';
  /* ---------- profile: my matches that wait, «Вся история» ---------- */
  { const mk = (m) => { const o = this.mhItem_({ id: m.id, map: m.map, st: m.why ? 'rej' : 'wait', at: 0 }); o.s = m.why ? 'Нужен новый скрин: ' + m.why : 'Ждёт регистрации'; return o; }, P2 = s.pend || []; v.rejL = P2.filter(m => m.why).map(mk); v.rejD = v.rejL.length && s.phase === 5 ? 'flex' : 'none'; v.pendL = P2.filter(m => !m.why).slice(0, 3).map(mk); v.pendD = v.pendL.length ? 'flex' : 'none'; }
  v.meHisGo = () => this.mhOpen_('me'); v.meHisD = (s.pend || []).length || ((s.meR && s.meR.hist) || []).length || ((s.meR && s.meR.q && s.meR.q.hist) || []).length ? 'flex' : 'none'; const pf = String(s.pf || ''); v.pfHisGo = () => this.mhOpen_(pf); v.pfHisD = /^u/.test(pf) ? 'flex' : 'none';
  for (let j = 0; j < 5; j++) { const own = this.qOf_(s) && s.qp ? (this.qOf_(s).hist || []) : (s.meR && s.meR.hist) || [], a = own[j], G = s.ppg && s.ppg.key === pf ? (s.pfq === pf && s.ppg.q ? s.ppg.q.hist || [] : s.ppg.hist) : [], b = G[j]; v['mm' + j + 'Go'] = () => { if (a) this.mpOpen_(a.id); }; v['pm' + j + 'Go'] = () => { if (b) this.mpOpen_(b.id); }; }
  /* ---------- another player's page: blocked account, blocking ---------- */
  const U = (this.RU || {})[pf] || {}; v.pfBnD = U.bn ? 'flex' : 'none'; v.pfBlD = /^u/.test(pf) && pf !== (this.LS && this.LS.me) ? 'block' : 'none'; v.pfBlk = this.pfBlk; v.pfBlL = s.pfBl ? 'РАЗБЛОКИРОВАТЬ' : s.blCf === pf && pf ? 'ТОЧНО ЗАБЛОКИРОВАТЬ?' : 'Заблокировать игрока'; v.pfBlC = s.blCf === pf && pf ? '#FF5A5A' : 'rgba(255,255,255,0.45)';
  if (s.pfBl) { v.pfA1L = 'ИГРОК ЗАБЛОКИРОВАН'; v.pfA1B = 'rgba(255,255,255,0.05)'; v.pfA1F = 'rgba(255,255,255,0.5)'; v.pfA1Bd = '1px solid rgba(255,255,255,0.10)'; v.plPfA1 = () => { this.click(); this.showToast('Сначала разблокируй игрока'); }; }
  v.blkL = (s.blk || []).map(k => { const x = this.frP_(k); return { N: x.nick, id: 'ID ' + x.id, go: () => { this.click(); this.blkSet_(k, false); } }; }); v.blkD = (s.blk || []).length ? 'flex' : 'none';
  /* ---------- friends, requests, search, invitations, skins: whole lists ---------- */
  const q = (s.frQ || '').trim().toLowerCase().replace(/^#/, ''), open = s.fr || Date.now() - (this.frAt_ || 0) < 900; if (s.fr) this.frAt_ = Date.now();
  const row = (X, o) => { const t = this.frSt_(X), y = { N: X.nick, Nc: X.nc ? 'nc nc-' + X.nc : '', T: X.tag ? '[' + X.tag + ']' : '', TD: X.tag ? 'inline' : 'none', TNc: X.tagNc || '', S: t[0], STC: t[2] ? t[1] : 'rgba(255,255,255,0.42)', SC: t[1], SD: t[2] ? 'inline-block' : 'none', Id: X.id, Av: X.av || '', AvD: X.av ? 'block' : 'none', Op: () => this.plPfOpen(X.r) }; const U2 = (this.RU || {})[X.r]; this.bdPut_(y, '', (U2 && U2.vs) || SM()[X.nick] || '', 4); return Object.assign(y, o); };
  const all = open ? s.frL.map(r => this.frP_(r)) : [], rk = (X) => this.frSt_(X)[2] ? 0 : 1, A = all.filter(X => !q || X.nick.toLowerCase().indexOf(q) >= 0 || String(X.id).toLowerCase().indexOf(q) >= 0).sort((a, b) => rk(a) - rk(b)), aN = s.frAll || q ? A.length : 15;
  v.fqaL = A.slice(0, aN).map(X => row(X, { IvD: 'none', IvL: '', IvB: 'transparent', IvF: '#FFF', IvBd: '0', Iv: () => {} })); v.fqaMD = A.length > aN ? 'block' : 'none'; v.fqaMT = 'ПОКАЗАТЬ ВСЕХ · ' + A.length; v.fqaMG = () => { this.click(); this.setState({ frAll: true }); };
  const RQ = open && !q ? (s.rin || []).map(r => this.frP_(r)) : [], rN = s.reqAll ? RQ.length : 6; v.fqrL = RQ.slice(0, rN).map(X => row(X, { Ac: () => this.plFrAcc(X.r), Dc: () => this.plFrDec(X.r) })); v.fqrMD = RQ.length > rN ? 'block' : 'none'; v.fqrMT = 'ПОКАЗАТЬ ВСЕ ЗАЯВКИ · ' + (s.inN > RQ.length ? s.inN : RQ.length); v.fqrMG = () => { this.click(); this.setState({ reqAll: true }); };
  if (s.inN > (s.rin || []).length) { v.fqCR = String(s.inN); }
  const iv = s.inv || Date.now() - (this.ivAt_ || 0) < 900; if (s.inv) this.ivAt_ = Date.now(); const Lf = iv && live ? s.frL.filter(r => String(r)[0] === 'u').map(r => this.frP_(r)).sort((a, b) => rk(a) - rk(b)) : [];
  v.iuL = Lf.map(X => { const r = X.r, inP = s.lvMemK.includes(r), pend = s.lvInvK.includes(r), full = 1 + s.lvMemK.length + s.lvInvK.length >= 3, on = X.st === 'online'; let l = 'ПОЗВАТЬ', B = 'linear-gradient(180deg, #FF7A33, #FF5500)', Fg = '#0B0B0C', Bd = '0';
    if (inP) { l = 'В ПАТИ ✓'; B = 'transparent'; Fg = '#2BD46A'; Bd = '1px solid rgba(43,212,106,0.5)'; } else if (pend) { l = 'ЖДЁМ…'; B = 'rgba(255,255,255,0.06)'; Fg = '#FFFFFF'; Bd = '1px solid rgba(255,255,255,0.15)'; } else if (full || !s.lvLead) { l = full ? 'ПАТИ ПОЛНАЯ' : 'ЗОВЁТ ЛИДЕР'; B = 'rgba(255,255,255,0.04)'; Fg = 'rgba(255,255,255,0.35)'; Bd = '1px solid rgba(255,255,255,0.08)'; }
    return row(X, { L: l, B, F: Fg, Bd, go: () => { this.click(); if (inP || pend) return; if (!s.lvLead) { this.showToast(this.LVE.not_lead); return; } if (full) { this.showToast(this.LVE.party_full); return; } this.lvDo_({ a: 'p_inv', k: r }, on ? 'Приглашение отправлено' : X.nick + ' не в сети — бот пришлёт ему приглашение'); } }); });
  const bg = s.bag || Date.now() - (this.bgAt_ || 0) < 900; if (s.bag) this.bgAt_ = Date.now(); v.bgsL = bg ? (s.bagL || []).slice(12).map((it, i) => { const sk = this.SK[it.idx] || this.SK[0], rr = this.RAR[sk[1]], d = new Date(it.at), st = it.status === 'pending' ? ['НА ВЫВОДЕ', 'rgba(255,197,61,0.10)', 'rgb(255 214 107)', '1px solid rgba(255,197,61,0.4)'] : it.status === 'paid' ? ['✓ ВЫДАН', 'transparent', '#2BD46A', '1px solid rgba(43,212,106,0.4)'] : ['ВЫВЕСТИ', '#FF5500', '#0B0B0C', '0']; return { I: sk[2], N: sk[0], R: rr[0], C: rr[1], S: (it.src || '—') + ' · ' + p2(d.getDate()) + '.' + p2(d.getMonth() + 1), L: st[0], Bg: st[1], Fg: st[2], Bd: st[3], Do: () => this.bgDo_(i + 12) }; }) : [];
  /* ---------- notices open what they are about ---------- */
  v.ntL = (s.ntL || []).map((n, i) => { const go = this.ntGo_(n), base = this.ntV_ && this.ntV_[i]; return { go: go || (() => {}), chD: go ? 'block' : 'none' }; });
  return v;
}
"""
RENDER_ADD = RENDER_ADD + " ...this.audVals(s),"
# the notices' looks stay in moreVals: the list there gets the handler
_aw("dotD: n.read ? 'none' : 'block', bg: n.read", "go: () => { const g = this.ntGo_(n); if (g) g(); }, chD: this.ntGo_(n) ? 'block' : 'none', dotD: n.read ? 'none' : 'block', bg: n.read")
RENDER_FN = RENDER_FN.replace("  /* ---------- notices open what they are about ---------- */\n  v.ntL = (s.ntL || []).map((n, i) => { const go = this.ntGo_(n), base = this.ntV_ && this.ntV_[i]; return { go: go || (() => {}), chD: go ? 'block' : 'none' }; });\n", "", 1)
_aw("const NK = { punish: 'dW',", "const NK = { shop: 'dB', news: 'dB', clan: 'dU', punish: 'dW',")
JS_ADD = JS_ADD + r"""
/* What a notice is about: the match, the requests, the ticket, the clan… (null = nothing to open) */
ntGo_(n) { const t = String(n.title || '') + ' ' + String(n.body || ''), m = /матч[а-я]* #(\d+)/i.exec(t), out = (f) => () => { this.setState({ nt: false, ntL: (this.state.ntL || []).map(x => Object.assign({}, x, { read: true })) }); f(); };
  if (n.kind === 'match' && m) return () => this.mpOpen_(+m[1]);
  if (n.kind === 'match' && /QUAL/.test(t)) return out(() => { this.click(); this.setState(Object.assign(this.closeAll(), { tab: 0, bump: 0 })); });
  if (n.kind === 'friend') return /пати/.test(t) ? null : out(() => this.moFriends());
  if (n.kind === 'ticket') return /Новое обращение|Обращение от/.test(t) && this.has_('tickets') ? out(() => { this.setState({ more: true, adT: 'tk' }); this.moAdm(); }) : out(() => { this.setState({ more: true }); this.moHelp(); });
  if (n.kind === 'clan') return out(() => { this.click(); if (this.state.myClan) this.clOpen_(this.state.myClan.id); else if (this.clfOpen) this.clfOpen(); });
  if (n.kind === 'shop') return out(() => this.openBag());
  if (n.kind === 'elo') return out(() => this.mhOpen_('me', ''));
  if (n.kind === 'role' && /роль/i.test(t) && (this.state.perms || []).length) return out(() => { this.setState({ more: true }); this.moAdm(); });
  return null; }
"""
# demo answers for the canvas
_d = "srv_(path, body) {\n"; assert JS_ADD.count(_d) == 1
JS_ADD = JS_ADD.replace(_d, _d + r"""  if (/^match(es)?\?/.test(path)) { const now = Date.now(), H = 3600e3, MP = ['Sandstone', 'Rust', 'Province', 'Zone 7', 'Dune', 'Breeze', 'Sakura'], L = [['rej', 0], ['wait', 0], ['done', 1], ['done', 0], ['cancel', 0], ['done', 1], ['done', 1], ['noshot', 0], ['done', 0], ['done', 1]].map((x, i) => ({ id: 42 - i, map: MP[i % 7], lg: '', st: x[0], win: !!x[1], k: 14 + (i * 3) % 11, a: 2 + i % 4, d: 9 + (i * 5) % 9, delta: x[0] === 'done' ? (x[1] ? 24 - i : -18 + i) : null, cal: false, score: x[0] === 'done' ? (x[1] ? [13, 4 + i % 7] : [5 + i % 6, 13]) : null, rt: 1.1, at: now - (i + 1) * 5 * H }));
    if (path.indexOf('matches') === 0) return new Promise(r => setTimeout(() => r({ ok: true, list: L, more: true, nick: this.state.nick || 'ke1ze_new' }), 250));
    const id = Number((/id=(\d+)/.exec(path) || [])[1]) || 40, m = L.find(x => x.id === id) || L[2], don = m.st === 'done', N = ['ke1ze_new', 'Volt', 'Myth', 'Hex', 'Raze', 'ZeVS', 'Shadow', 'lucid', 'Amae', 'alone'], FQ = [3, -1, 10, 7, -1, 1, 11, -1, 5, -1], BQ = [4, 13, 7, -1, 58, 9, 2, 20, -1, 11], st = (i, w) => ({ fEq: FQ[i], bEq: BQ[i], vs: ['p', '', 'v', '', '', 's', 'p', '', 'y', ''][i], bn: false, rep: i ? 1 : 0, k: 'p' + i, nick: N[i], tag: i % 4 === 1 ? 'RAGE' : '', tc: '', nc: '', av: false, cap: i % 5 === 0, host: i === 0, bot: false, kad: don ? [22 - (i % 5) * 3, 3 + i % 3, 10 + (i % 5) * 2] : null, rt: don ? 1.42 - (i % 5) * 0.17 : null, elo: don ? 1840 - i * 63 : null, delta: don ? (w ? 26 - i : -16 - i % 5) : null, cal: i === 7, mvp: don && i === 0 });
    return new Promise(r => setTimeout(() => r({ ok: true, m: { id: m.id, map: m.map, lg: '', st: m.st, why: m.st === 'rej' ? 'цифры не видно, скрин размыт' : m.st === 'cancel' ? 'Игрок не зашёл в лобби ×5 · Другое ×2' : '', at: m.at, score: don ? (m.win ? [13, 7] : [7, 13]) : null, winner: don ? (m.win ? 'ct' : 't') : '', mine: 'ct', ct: [0, 1, 2, 3, 4].map(i => st(i, m.win)), t: [5, 6, 7, 8, 9].map(i => st(i, !m.win)), send: m.st === 'rej' || m.st === 'noshot', rep: true } }), 250)); }
  if (path === 'block') return new Promise(r => setTimeout(() => r({ ok: true }), 200));
""", 1)

# ---------- fake numbers of the party cards stay in the canvas only ----------
A_MORE = lambda hole: f'<button type="button" onClick="{H(hole + "G")}" style="display: {H(hole + "D")}; {BTN2}; height: 44px; width: 100%; font-size: 12px">{H(hole + "T")}</button>'

def _row_c(src, p):
    """The fixed row with the prefix p («fqa0») as a repeated one: its holes become c.X, its nick gets the span the badge pass looks for."""
    t = _are.sub(r'\{\{' + p + r'(\w+)\}\}', r'{{c.\1}}', src)
    t = _are.sub(r'<span class="\{\{c\.TNc\}\}" style="display: \{\{c\.TD\}\}; color: \{\{c\.TC\}\}">\[\{\{c\.T\}\}\] </span>\{\{c\.N\}\}', '<span class="{{c.TNc}}" style="display: {{c.TD}}; color: #FFFFFF; margin-right: 0.28em">{{c.T}}</span><span class="{{c.Nc}}">{{c.N}}</span>', t)
    return t.replace('display: {{c.D}};', 'display: flex;', 1)

def _abal(s, i):
    """End of the element that opens at i."""
    m = _are.match(r'<(\w+)', s[i:]); tag = m[1]; d = 0
    for t in _are.finditer(r'<(/?)%s\b[^>]*?(/?)>' % tag, s[i:]):
        d += -1 if t[1] else 1
        if d == 0: return i + t.end()
    raise AssertionError('open element')

def _rules(s):
    """The registration cards carry the rules as JSON: the same text as the page «Правила» (rules.py writes both)."""
    i = s.index('data = [{"n": "1", "title"') + len('data = '); _, e = _aj.JSONDecoder().raw_decode(s[i:])
    s = s[:i] + open('/home/claude/gen/rules.json').read() + s[i + e:]; assert 'Действуют с 19.12.2026' in s
    return s.replace('Действуют с 19.12.2026', 'Действуют с 27.12.2026')

def AUD_PATCH1(s):
    s = _rules(s)
    def one(a, b, n=1):
        nonlocal s
        assert s.count(a) == n, (a[:120], s.count(a)); s = s.replace(a, b)
    def fold(p, n, lst, tail=''):
        """n fixed rows p0…p<n-1> become one repeated row."""
        nonlocal s
        a0 = s.index('<div style="display: {{%s0D}};' % p); row = s[a0:_abal(s, a0)]
        z = s.index('<div style="display: {{%s%dD}};' % (p, n - 1), a0); e = _abal(s, z)
        s = s[:a0] + '<sc-for list="{{%s}}" as="c">' % lst + _row_c(row, p + '0') + '</sc-for>' + tail + s[e:]
    fold('fqr', 6, 'fqrL', A_MORE('fqrM')); fold('fqa', 12, 'fqaL', A_MORE('fqaM')); fold('iu', 12, 'iuL')
    # skins past the twelfth
    i = s.index('{{bgs11Do}}'); b = max(s.rfind('<div style="display: {{bgs11D}}', 0, i), 0); assert b, 'skin row'; row = s[b:_abal(s, b)]; e = b + len(row)
    s = s[:e] + '<sc-for list="{{bgsL}}" as="k">' + _are.sub(r'\{\{bgs11(\w+)\}\}', r'{{k.\1}}', row).replace('display: {{k.D}}', 'display: flex', 1) + '</sc-for>' + s[e:]
    # match chat: all messages in a box that scrolls
    a0 = s.index('<div style="display: {{ch0D}};'); z = s.index('<div style="display: {{ch5D}};', a0); e = _abal(s, z)
    msg = f'''<div style="display: flex; flex-direction: column; gap: 2px; align-self: {{{{c.al}}}}; max-width: 82%; padding: 8px 11px; border-radius: 12px; background: {{{{c.bg}}}}; flex-shrink: 0"><span onClick="{{{{c.who}}}}" style="display: block; min-width: 0"><span style="{MF}; font-size: 10.5px; font-weight: 700; color: {{{{c.nc}}}}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis"><span class="{{{{c.TNc}}}}" style="display: {{{{c.TD}}}}; margin-right: 0.28em">{{{{c.T}}}}</span><span class="{{{{c.Nc}}}}">{{{{c.N}}}}</span></span></span><img src="{{{{c.im}}}}" alt="Картинка" onClick="{{{{c.go}}}}" style="display: {{{{c.imD}}}}; width: 190px; max-width: 100%; height: 130px; object-fit: cover; border-radius: 9px; margin-top: 2px"><span style="display: {{{{c.xD}}}}; font-size: 13px; line-height: 1.35; color: #FFFFFF; word-break: break-word">{{{{c.x}}}}</span></div>'''
    s = s[:a0] + '<div id="mchat" style="display: {{chLD}}; flex-direction: column; gap: 8px; max-height: 360px; overflow-y: auto; overscroll-behavior: contain; margin-top: auto; padding-right: 2px"><sc-for list="{{chL}}" as="c">' + msg + '</sc-for></div>' + s[e:]
    # the room: a player's row opens the page (the flag stays a button of its own)
    for t in 'AB':
        for j in range(5):
            p = f'mr{t}{j}'; i = s.index('{{%sBg}}' % p); a = s.rindex('<div style="', 0, i); s = s[:a] + '<div role="button" onClick="{{%sGo}}" style="cursor: pointer; ' % p + s[a + len('<div style="'):]
            k = s.index('{{%sRp}}' % p); c = s.rindex('<span style="color: rgba(255,255,255,0.35); line-height: 0; flex-shrink: 0; width: 10px; overflow: hidden">', a, k); s = s[:c] + '<span style="display: {{%sChD}}; ' % p + s[c + len('<span style="'):]
    # ban screen: real numbers, the lobby's number (a match gets its number only when the room opens)
    for i in range(7):
        m = _are.search(r'<span style="font-size: 9\.5px; color: rgba\(255,255,255,0\.6\); display: \{\{mp%dStD\}\}">AVG Team \d+</span>' % i, s); assert m, i
        s = s[:m.start()] + f'<span style="font-size: 10px; color: rgba(255,255,255,0.6); display: {{{{mp{i}StD}}}}">AVG <b style="{FC}; font-size: 12px; color: rgb(79 163 255)">{{{{mp{i}Aa}}}}</b> <b style="{FC}; font-size: 12px; color: rgb(255 176 32)">{{{{mp{i}Ab}}}}</b></span>' + s[m.end():]
        a = s.index('W/R <b', m.start()); b = s.index('</span>', a); t = s[a:b]; t2, n = _are.subn(r'>\d+%<', lambda x, c=iter(('Wa', 'Wb')): '>{{mp%d%s}}<' % (i, next(c)), t); assert n == 2, t; s = s[:a] + t2 + s[b:]
    i = s.index('Матч #{{mId}}<svg width="15" height="15"'); e = s.index('</svg>', i) + 6; s = s[:i] + 'Лобби #{{bnLb}}' + s[e:]
    # my profile: matches that wait above the last ones, the whole history under them
    i = s.index('{{meEmD}}'); a = s.rindex('<div style="', 0, i)
    s = s[:a] + '<div style="display: {{pendD}}; flex-direction: column; gap: 8px"><sc-for list="{{pendL}}" as="m">' + MH_ROW + '</sc-for></div>' + s[a:]
    his = lambda go, d: f'<button type="button" onClick="{{{{{go}}}}}" style="display: {d}; align-items: center; justify-content: center; gap: 8px; {BTN2}; height: 48px; width: 100%">ВСЯ ИСТОРИЯ{A_CHEV}</button>'
    i = s.index('display: {{meMD}};'); a = s.rindex('<div style="', 0, i); e = _abal(s, a); s = s[:e] + his('meHisGo', '{{meHisD}}') + s[e:]
    i = s.index('display: {{pfNoMD}};'); a = s.rindex('<div style="', 0, i); e = _abal(s, a)
    ban = f'<div style="display: {{{{pfBnD}}}}; align-items: center; gap: 12px; padding: 14px; border-radius: 18px; background: rgba(255,59,69,0.10); border: 1px solid rgba(255,59,69,0.4)">{ico(I_LOCK, 24, "#FF5A5A", 2)}<span style="display: flex; flex-direction: column; gap: 2px"><span style="{MF}; font-size: 14.5px; font-weight: 700; color: #FF7A7A">Аккаунт заблокирован</span><span style="font-size: 12.5px; color: rgba(255,255,255,0.6)">Пока действует блокировка, игрока нет в рейтинге</span></span></div>'
    s = s[:e] + his('pfHisGo', '{{pfHisD}}') + f'<button type="button" onClick="{{{{pfBlk}}}}" style="display: {{{{pfBlD}}}}; height: 44px; border: 0; background: transparent; color: {{{{pfBlC}}}}; {MF}; font-size: 13px; font-weight: 700; letter-spacing: 0.5px">{{{{pfBlL}}}}</button>' + s[e:]
    i = s.index('{{pfMt}}'); a = s.rindex('<div style="display: grid;', 0, i); s = s[:a] + ban + s[a:]
    # notices can be tapped
    a = '<div style="position: relative; display: flex; gap: 12px; padding: 14px; border-radius: 18px; background: {{n.bg}}; border: 1px solid {{n.bd}}">'; one(a, '<div role="button" onClick="{{n.go}}" ' + a[5:])
    one('<span style="font-size: 11.5px; color: rgba(255,255,255,0.35)">{{n.ago}}</span></div>', '<span style="font-size: 11.5px; color: rgba(255,255,255,0.35)">{{n.ago}}</span></div><span style="display: {{n.chD}}; align-self: center; line-height: 0">' + A_CHEV + '</span>')
    # how many named each reason
    for i in range(4):
        k = s.index('{{cnR%dOk}}' % i); a = s.rindex('<', 0, s.rindex('cnR%dOk' % i, 0, k + 12)); s = s[:a] + '<span style="display: {{cnCD%d}}; align-items: center; justify-content: center; min-width: 22px; height: 22px; padding: 0 6px; box-sizing: border-box; border-radius: 11px; background: rgba(255,255,255,0.10); color: #FFFFFF; %s; font-size: 12px; font-weight: 700; flex-shrink: 0">{{cnC%d}}</span>' % (i, MF, i) + s[a:]
    # settings: players I blocked
    i = s.index('letter-spacing: 2.5px; color: rgba(255,255,255,0.45)">АККАУНТ</span>'); a = s.rindex('<div style="', 0, i)
    s = s[:a] + f'<div style="display: {{{{blkD}}}}; flex-direction: column; gap: 4px; border-radius: 20px; {MGL}; padding: 14px 16px"><span style="{MF}; font-size: 12px; font-weight: 700; letter-spacing: 2.5px; color: rgba(255,255,255,0.45)">ЗАБЛОКИРОВАННЫЕ ИГРОКИ</span><sc-for list="{{{{blkL}}}}" as="b"><div style="display: flex; align-items: center; gap: 10px; min-height: 50px"><span style="flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 2px"><span style="{MF}; font-size: 15px; font-weight: 700; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{{{b.N}}}}</span><span style="font-size: 12px; color: rgba(255,255,255,0.5)">{{{{b.id}}}}</span></span><button type="button" onClick="{{{{b.go}}}}" style="{BTN2}; height: 36px; padding: 0 12px; font-size: 11px">РАЗБЛОКИРОВАТЬ</button></div></sc-for></div>' + s[a:]
    return s

def AUD_PATCH2(s):
    def one(a, b, n=1):
        nonlocal s
        assert s.count(a) == n, (a[:120], s.count(a)); s = s.replace(a, b)
    # match rows on the profiles open the match
    for p in ('mm', 'pm'):
        for j in range(5):
            a = '<div style="display: {{%s%dD}}; position: relative; isolation: isolate;' % (p, j); one(a, '<div role="button" onClick="{{%s%dGo}}" style="cursor: pointer; ' % (p, j) + a[len('<div style="'):])
    # the menu's own tab closes whatever page stands over it
    one('|| st.clc || st.clf;', '|| st.clc || st.clf || !!this.topX_();')
    # a match whose screenshot was refused: right under the profile card
    i = s.index('{{myStdD}}'); a = s.rindex('<div', 0, i); s = s[:a] + '<div style="display: {{rejD}}; flex-direction: column; gap: 8px"><sc-for list="{{rejL}}" as="m">' + MH_ROW + '</sc-for></div>\n' + s[a:]
    # swipes between the main screens wait while any page or sheet is open
    i = s.index("      if (s.free || s.fs || s.bs || s.cs || s.co || s.nk") if "      if (s.free || s.fs || s.bs || s.cs || s.co || s.nk" in s else s.index("if (s.free || s.fs || s.bs || s.cs || s.co || s.nk")
    j = s.index('return;', i); s = s[:i] + "if (this.topX_() || s.acc || s.ban || s.sb || s.rv || (s.pl && (s.plv !== 'home' || s.mLive))) " + s[j:]
    return s
