# The weekly case (30.12, owner): the prize of the 7th day of the daily reward has contents and chances of its own (catalog.py WK_*),
# a tap on it in the calendar shows what is inside. Case 9 of CASES: never sold, opens only with a key (the 7th day, a promo code, «ещё прокрут»).
# Exec'd last, after cool_ui.py. The calendar's card is DAY7 in econ_ui.py; art: design/blender/chains.
def _wone(a, b, n=1):
    global JS_ADD
    assert JS_ADD.count(a) == n, (JS_ADD.count(a), a[:140]); JS_ADD = JS_ADD.replace(a, b)
JS_ADD = JS_ADD + r"""
/* ---------- the weekly case ---------- */
openWeek = () => this.openCase(this.WKC);
wkKey_(s) { return ((s.ckeys || [])[this.WKC] || 0) > 0; }
/* days to the case: 0 = today it waits in the calendar */
wkLeft_(s) { const n = s.dayN || 1; return s.claimed ? (n >= 7 ? 7 : 7 - n) : Math.max(0, 7 - n); }
wkName_(i) { const [k, x] = this.WKP[i]; return k === 'prem' ? 'Premium, ' + x + ' дней' : k === 'nc' ? 'Цветной ник, ' + x + ' дней' : k === 'case' ? 'Ещё один прокрут' : k === 'frame' ? 'Рамка «' + this.FR[x][1] + '»' : k === 'banner' ? 'Баннер «' + this.BN[x][1] + '»' : this.fmt(x) + ' монет'; }
"""
# opening: no key = the calendar's button or a word how to get it
_a = "const free = ((s.ckeys || [])[ci] || 0) > 0;\n"
_wone(_a, _a + "  if (ci === this.WKC && !free) { if (!this.wkLeft_(s)) { this.claim(); return; } this.click(); this.showToast('Забирай награду дня 7 дней подряд, и кейс твой'); return; }\n")
# the frame «Оковы» in the shop leads to the case
_a = "const s = this.state, isF = kind === 'f', sel = isF ? s.fSel : s.bSel, own = isF ? s.fOwn : s.bOwn, eq = isF ? s.fEq : s.bEq, item = (isF ? this.FR : this.BN)[sel];\n"
_wone(_a, _a + "  if (isF && sel === this.WKF && !own[sel]) { this.openWeek(); return; }\n")
# settings: chances
_wone("  if (c.weights) this.RWW = Object.assign({}, c.weights);\n", "  if (c.weights) this.RWW = Object.assign({}, c.weights);\n  if (c.week && c.week.length === this.WKP.length) this.WKW = c.week.slice();\n")
_wone("P.cs = c.cases.map((x, i) => ['cases', i]);", "P.cs = c.cases.map((x, i) => ['cases', i]).slice(0, this.WKC); P.wc = (c.week || []).map((x, i) => ['week', i]);")
_wone("  const n = all.filter(p => String(this.cfGet_(s.cfE, p)) !== String(this.cfGet_(s.cfS, p))).length; if (!n)", "  const ws = (s.cfE.week || []).reduce((a, x) => a + Number(x || 0), 0); if (s.cfE.week && ws !== 100) { this.showToast('Шансы кейса недели в сумме должны давать 100% (сейчас ' + ws + '%)'); return; }\n  const n = all.filter(p => String(this.cfGet_(s.cfE, p)) !== String(this.cfGet_(s.cfS, p))).length; if (!n)")
_wone("weights: Object.assign({}, this.RWW), daily:", "weights: Object.assign({}, this.RWW), week: this.WKW.slice(), daily:")
# search in the shop
_wone("'Рамка · ' + (s.fOwn && s.fOwn[i] ? 'куплено' :", "'Рамка · ' + (i === this.WKF && !(s.fOwn && s.fOwn[i]) ? 'из кейса недели' : s.fOwn && s.fOwn[i] ? 'куплено' :") if "'Рамка · ' + (s.fOwn && s.fOwn[i] ? 'куплено' :" in JS_ADD else _wone("'Рамка · ' + (i === this.FRPM ?", "'Рамка · ' + (i === this.WKF && !(s.fOwn && s.fOwn[i]) ? 'из кейса недели' : i === this.FRPM ?")
_wone("this.CASES.forEach(x => add('кейс кейсы', x[1], 'Кейс · ' + f(x[2]) + ' монет', '', '▣', this.openCases));", "this.CASES.forEach((x, i) => { if (i === this.WKC) add('кейс кейсы награда дня календарь бесплатный', 'Кейс недели', 'Награда 7-го дня', this.WKI.case, '', () => { this.openFree(); this.later_(this.openWeek, 420); }); else add('кейс кейсы', x[1], 'Кейс · ' + f(x[2]) + ' монет', '', '▣', this.openCases); });")
RENDER_FN = RENDER_FN + r"""
weekVals(s) { const v = { openWeek: this.openWeek }, i = this.WKF;
  if (!s.fOwn[i]) { v['fTP' + i] = 'ИЗ КЕЙСА'; v['fTC' + i] = '#C9C9D0'; if (s.fSel === i) { v.fsAct = 'КЕЙС НЕДЕЛИ'; v.fsCoinD = 'none'; } }
  if (s.coIdx !== this.WKC) return v;
  const sum = { common: 0, rare: 0, epic: 0, legend: 0 }; this.WKP.forEach((p, j) => { sum[p[2]] += Number(this.WKW[j]) || 0; }); Object.keys(sum).forEach(r => { v['rwP_' + r] = String(sum[r]); });
  if (s.opening) return v; const left = this.wkLeft_(s), ok = this.wkKey_(s); v.oiCoinD = 'none';
  if (ok || !left) { v.oiLbl = ok ? 'ОТКРЫТЬ БЕСПЛАТНО' : 'ЗАБРАТЬ КЕЙС'; return v; }
  v.oiLbl = 'ОТКРОЕТСЯ ЧЕРЕЗ ' + left + ' ' + this.plural_(left, 'ДЕНЬ', 'ДНЯ', 'ДНЕЙ'); v.oiBg = '#1C1C20'; v.oiFg = '#9A9AA2'; v.oiSh = 'none';
  return v; }
"""
RENDER_ADD = RENDER_ADD + " ...this.weekVals(s),"
def _rone(a, b, n=1):
    global RENDER_FN
    assert RENDER_FN.count(a) == n, (RENDER_FN.count(a), a[:140]); RENDER_FN = RENDER_FN.replace(a, b)
_rone("v.cf_cs = S ? this.CASES.map((c, i) => row(['cases', i], 'Кейс ' + c[1])) : [];", "v.cf_cs = S ? this.CASES.slice(0, this.WKC).map((c, i) => row(['cases', i], 'Кейс ' + c[1])) : [];\n  v.cf_wc = S && S.week ? this.WKP.map((p, i) => row(['week', i], this.wkName_(i), { uC: 'none', uP: 'block', sc: RW[p[2]][1] })) : [];\n  const ksum = Ed && Ed.week ? Ed.week.reduce((a, x) => a + Number(x || 0), 0) : 100; v.cfKT = 'СУММА ' + ksum + '%'; v.cfKBg = ksum === 100 ? 'rgba(43,212,106,0.14)' : 'rgba(255,90,90,0.16)'; v.cfKC = ksum === 100 ? '#2BD46A' : '#FF7A7A';")
_rone("['cs', 'w', 'fr',", "['cs', 'w', 'wc', 'fr',")
_rone("i !== this.FRPM && !this.FRG.includes(i)) : [];", "i !== this.FRPM && i !== this.WKF && !this.FRG.includes(i)) : [];")
_rone("this.FR.filter((x, i) => i !== pm && !this.FRG.includes(i)).length", "this.FR.filter((x, i) => i !== pm && i !== this.WKF && !this.FRG.includes(i)).length")
# the settings card: a copy of the one for the rarities
_i = OVERLAYS.index('onClick="{{cfO_w}}"'); _i = OVERLAYS.rindex('<div', 0, _i); _d = 0; _j = _i
import re as _wre
for _m in _wre.finditer(r'<(/?)div\b', OVERLAYS[_i:]):
    _d += -1 if _m.group(1) else 1
    if _d == 0: _j = OVERLAYS.index('>', _i + _m.start()) + 1; break
_card = OVERLAYS[_i:_j]; assert _card.count('ШАНСЫ РЕДКОСТЕЙ') == 1 and _card.count('cf_w}}') == 1
_card = _card.replace('ШАНСЫ РЕДКОСТЕЙ', 'КЕЙС НЕДЕЛИ, ШАНСЫ').replace('cfO_w}}', 'cfO_wc}}').replace('cfV_w}}', 'cfV_wc}}').replace('cfR_w}}', 'cfR_wc}}').replace('cf_w}}', 'cf_wc}}').replace('{{cfWBg}}', '{{cfKBg}}').replace('{{cfWC}}', '{{cfKC}}').replace('{{cfWT}}', '{{cfKT}}')
OVERLAYS = OVERLAYS[:_j] + '\n' + _card + OVERLAYS[_j:]
