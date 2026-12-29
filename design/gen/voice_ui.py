# Team voice in Discord (29.12): the strip «Войс команды» in the room of a Qual match and the owner's section in the settings.
# Server: src/voice.ts + Hub voice*. The snapshot's lobby.vc = { s: 'make' | 'on' | 'fail', u: link of MY team } or null.
# Exec'd after party_ui.py; VOICE_PATCH stands next to PARTY_PATCH in build_app.py.
VC_ICO = '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15v-3a8 8 0 0 1 16 0v3"></path><rect x="3" y="14" width="4.500" height="6.500" rx="2"></rect><rect x="16.500" y="14" width="4.500" height="6.500" rx="2"></rect></svg>'
VC_STRIP = ('<button type="button" onClick="{{vcGo}}" style="display: {{vcD}}; align-items: center; gap: 12px; width: 100%; box-sizing: border-box; padding: 12px 12px 12px 14px; border-radius: 18px; border: 1px solid {{vcBd}}; background: {{vcBg}}; color: #FFFFFF; text-align: left; font-family: inherit; transition: background .3s ease, border-color .3s ease">'
  + '<span style="display: flex; flex-shrink: 0; color: {{vcIc}}">' + VC_ICO + '</span>'
  + f'<span style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px"><span style="{FC}; font-size: 15.5px; font-weight: 700; color: #FFFFFF">' + '{{vcT}}</span><span style="font-size: 12px; line-height: 1.4; color: rgba(255,255,255,0.78)">{{vcS}}</span></span>'
  + '<span style="display: {{vcSpD}}; width: 18px; height: 18px; border-radius: 50%; border: 2px solid rgba(255,255,255,0.75); border-right-color: transparent; animation: sbSpin .7s linear infinite; flex-shrink: 0; margin-right: 6px; box-sizing: border-box"></span>'
  + '<span style="display: {{vcBD}}; align-items: center; height: 38px; padding: 0 16px; border-radius: 12px; background: #FFFFFF; color: #23265A; ' + FC + '; font-size: 13px; font-weight: 700; letter-spacing: 1px; flex-shrink: 0">{{vcB}}</span><span style="display: {{vcAr}}; width: 38px; height: 38px; border-radius: 12px; background: #FFFFFF; color: #3A43A8; align-items: center; justify-content: center; flex-shrink: 0"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13M12.500 6l6 6-6 6"></path></svg></span></button>\n')

_vm = lambda i: '<button type="button" onClick="{{vsM%d}}" aria-pressed="{{vsMA%d}}" style="flex: 1 1 0; min-width: 0; height: 40px; border-radius: 11px; border: 0; background: {{vsMB%d}}; color: {{vsMC%d}}; %s; font-size: 12px; font-weight: 700; padding: 0">%s</button>' % (i, i, i, i, MF, ['Закрытые', 'Открытые', 'Выключены'][i])
VS_CARD = acard(f'''<button type="button" onClick="{H("vsO")}" style="display: flex; align-items: center; gap: 10px; padding: 0; border: 0; background: transparent; text-align: left; font-family: inherit"><span style="flex-grow: 1; display: flex; flex-direction: column; gap: 3px">{albl("ВОЙСЫ В DISCORD")}<span style="font-size: 12px; color: rgba(255,255,255,0.45)">Категория матча с войсами CT и T, лига QUAL</span></span><span style="transform: rotate({H("vsR")}); transition: transform 0.25s ease; line-height: 0">{CHEV}</span></button>
<div style="display: {H("vsV")}; flex-direction: column; gap: 10px">
<div style="display: flex; align-items: center; gap: 10px; padding: 11px 12px; border-radius: 12px; background: rgba(255,255,255,0.03)"><span style="width: 9px; height: 9px; border-radius: 50%; flex-shrink: 0; background: {H("vsDot")}"></span><span style="font-size: 13px; line-height: 1.45; color: rgba(255,255,255,0.85)">{H("vsSt")}</span></div>
<sc-for list="{H("vsG")}" as="g"><button type="button" onClick="{H("g.go")}" style="{BTN2}; height: 44px; text-align: left; padding: 0 14px; letter-spacing: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap">{H("g.n")}</button></sc-for>
<div style="display: flex; gap: 4px; padding: 4px; border-radius: 14px; background: rgba(255,255,255,0.05)">{_vm(0)}{_vm(1)}{_vm(2)}</div>
<span style="font-size: 12px; line-height: 1.45; color: rgba(255,255,255,0.5)">{H("vsMh")}</span>
<button type="button" onClick="{H("vsTest")}" style="{BTN2}">{H("vsTestL")}</button>
<span style="font-size: 12px; line-height: 1.45; color: rgba(255,255,255,0.5)">{H("vsTh")}</span></div>''')

HE_CARD = acard(f'''<button type="button" onClick="{H("heO")}" style="display: flex; align-items: center; gap: 10px; padding: 0; border: 0; background: transparent; text-align: left; font-family: inherit"><span style="flex-grow: 1; display: flex; flex-direction: column; gap: 3px">{albl("НОВИЧКИ В DISCORD")}<span style="font-size: 12px; color: rgba(255,255,255,0.45)">Роль и приветствие с картинкой</span></span><span style="transform: rotate({H("heR")}); transition: transform 0.25s ease; line-height: 0">{CHEV}</span></button>
<div style="display: {H("heV")}; flex-direction: column; gap: 10px">
<button type="button" onClick="{H("heTg")}" role="switch" aria-checked="{H("heA")}" style="display: flex; align-items: center; gap: 12px; width: 100%; padding: 11px 12px; border: 0; border-radius: 12px; background: rgba(255,255,255,0.03); text-align: left; font-family: inherit"><span style="flex-grow: 1; font-size: 13.5px; line-height: 1.4; color: #FFFFFF">{H("heT")}</span><span style="position: relative; width: 46px; height: 26px; border-radius: 13px; flex-shrink: 0; background: {H("heB")}; transition: background 0.25s ease"><span style="position: absolute; top: 3px; left: 3px; width: 20px; height: 20px; border-radius: 50%; background: #FFFFFF; transform: translateX({H("heX")}); transition: transform 0.25s ease"></span></span></button>
<sc-for list="{H("heL")}" as="q"><div style="display: flex; align-items: flex-start; gap: 10px; padding: 0 12px"><span style="width: 9px; height: 9px; border-radius: 50%; flex-shrink: 0; margin-top: 5px; background: {H("q.c")}"></span><span style="font-size: 13px; line-height: 1.45; color: rgba(255,255,255,0.85)">{H("q.t")}</span></div></sc-for>
<button type="button" onClick="{H("heAdd")}" style="display: {H("heAddD")}; height: 46px; border: 0; border-radius: 14px; background: #4752C4; color: #FFFFFF; {MF}; font-size: 13px; font-weight: 700; letter-spacing: 1px; align-items: center; justify-content: center">ДАТЬ БОТУ ПРАВА</button>
<button type="button" onClick="{H("heAgain")}" style="{BTN2}; display: {H("heAgD")}; align-items: center; justify-content: center">ПРОВЕРИТЬ СНОВА</button>
<button type="button" onClick="{H("heTest")}" style="{BTN2}; display: {H("heTsD")}; align-items: center; justify-content: center">{H("heTestL")}</button></div>''')

STATE_ADD = STATE_ADD + " heI: null, heE: '', heOpen: false, heBz: false, vc: null, vsI: null, vsE: '', vsOpen: false, vsB: false, vsU: '',"
JS_ADD = JS_ADD + r"""
/* ---------- team voice in Discord ---------- */
dcGo_(u) { if (this.openLink_) this.openLink_(u); else window.open(u, '_blank'); }
vcGo = () => { const c = this.state.vc; if (!c) return; this.click();
  if (c.s === 'on') { this.dcGo_(c.u); return; }
  if (c.s === 'make') { this.showToast('Войс уже создаётся, подожди пару секунд'); return; }
  if (!this.vcB_) { this.vcB_ = true; this.lvDo_({ a: 'm_voice' }).then(() => { this.vcB_ = false; }); } };
vsLoad_(b) { return this.srv_('admin/voice', b).then(r => { if (r && r.ok) this.setState({ vsI: r, vsE: '' }); else this.setState({ vsE: 'Не получилось проверить Discord. Закрой раздел и открой ещё раз.' }); return r; }); }
vsO = () => { const o = !this.state.vsOpen; this.click(); this.setState({ vsOpen: o, vsU: '' }); if (o) this.vsLoad_(); };
vsMode_(m) { const I = this.state.vsI; if (!I || this.state.vsB || I.mode === m) return; this.click(); this.setState({ vsB: true, vsI: Object.assign({}, I, { mode: m }) }); this.vsLoad_({ mode: m }).then(r => { this.setState({ vsB: false }); this.showToast(r && r.ok ? (m === 'off' ? 'Войсы выключены' : 'Сохранено, сработает со следующего матча') : 'Не сохранилось'); }); }
vsTest = () => { const s = this.state; if (s.vsB) return; this.click(); if (s.vsU) { this.dcGo_(s.vsU); return; }
  this.setState({ vsB: true }); this.srv_('admin/voice/test', { go: 1 }).then(r => { this.setState({ vsB: false }); if (r && r.ok) { this.setState({ vsU: r.url }); this.beep(660, 990, 0.15, 0.05, 'triangle'); } else this.showToast((r && r.text) || 'Discord не ответил, попробуй ещё раз'); }); };
heLoad_(b) { return this.srv_('admin/hello', b).then(r => { if (r && r.ok) this.setState({ heI: r, heE: '' }); else this.setState({ heE: 'Не получилось спросить Discord. Попробуй ещё раз.' }); return r; }); }
heO = () => { const o = !this.state.heOpen; this.click(); this.setState({ heOpen: o }); if (o) this.heLoad_(); };
heRun_(b, msg) { if (this.state.heBz) return; this.click(); this.setState({ heBz: true }); this.heLoad_(b).then(r => { this.setState({ heBz: false }); if (r && r.ok && msg) this.showToast(msg); }); }
heTg = () => { const I = this.state.heI; if (I) this.heRun_({ on: !I.on }, I.on ? 'Приветствие выключено' : 'Приветствие включено'); };
heAgain = () => { this.setState({ heI: Object.assign({}, this.state.heI || { on: true }, { list: [] }) }); this.heRun_(); };
heAdd = () => { const I = this.state.heI; if (I && I.add) { this.click(); this.dcGo_(I.add); } };
heTest = () => { const s = this.state; if (s.heBz) return; this.click(); this.setState({ heBz: true }); this.srv_('admin/hello/test', { go: 1 }).then(r => { this.setState({ heBz: false }); this.showToast(r && r.ok ? 'Пример придёт в «прив» в течение минуты' : r && r.error === 'busy' ? 'Прошлый пример ещё рисуется' : 'Не получилось, нажми «Проверить снова»'); }); };
vcVals_(v, s) { const c = s.mLive && !s.mCan ? s.vc : null, on = c && c.s === 'on', mk = c && c.s === 'make';
  v.vcGo = this.vcGo; v.vcD = c ? 'flex' : 'none'; v.vcSpD = mk ? 'block' : 'none'; v.vcBD = c && !on && !mk ? 'flex' : 'none'; v.vcB = 'ЕЩЁ РАЗ'; v.vcAr = on ? 'flex' : 'none';
  v.vcT = on ? 'Присоединиться в войс' : mk ? 'Создаём войс команды' : 'Войс не создался'; v.vcS = on ? 'Discord, пустит только твою команду' : mk ? 'Пара секунд, и появится ссылка' : 'Discord не ответил, можно играть и без него';
  v.vcBg = on ? '#4752C4' : 'rgba(255,255,255,0.05)'; v.vcBd = on ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.12)'; v.vcIc = on ? '#FFFFFF' : c && !mk ? '#FFB020' : 'rgba(255,255,255,0.75)';
  const Q = s.heI, qo = s.heOpen; v.heO = this.heO; v.heV = qo ? 'flex' : 'none'; v.heR = qo ? '90deg' : '0deg'; v.heTg = this.heTg; v.heA = Q && Q.on ? 'true' : 'false'; v.heB = Q && Q.on ? '#2BD46A' : 'rgba(255,255,255,0.14)'; v.heX = Q && Q.on ? '20px' : '0px';
  v.heT = !Q ? 'Спрашиваю Discord…' : !Q.on ? 'Выключено: новичков никто не встречает' : Q.good ? 'Работает' + (Q.n ? '. За сутки зашло: ' + Q.n : ': жду новичков') : 'Включено, но сначала поправь красное';
  v.heL = s.heE ? [{ c: '#FF5A5A', t: s.heE }] : ((Q && Q.list) || []).map(x => ({ c: x.ok ? '#2BD46A' : '#FF5A5A', t: x.t })); v.heAdd = this.heAdd; v.heAddD = Q && Q.add ? 'flex' : 'none'; v.heAgain = this.heAgain; v.heAgD = Q && (!Q.good || s.heE) ? 'flex' : 'none'; v.heTest = this.heTest; v.heTsD = Q && Q.good && Q.on ? 'flex' : 'none'; v.heTestL = s.heBz ? 'СЕКУНДУ…' : 'ПРИСЛАТЬ ПРИМЕР В «ПРИВ»';
  const I = s.vsI, o = s.vsOpen; v.vsO = this.vsO; v.vsV = o ? 'flex' : 'none'; v.vsR = o ? '90deg' : '0deg'; v.vsTest = this.vsTest;
  v.vsDot = s.vsE || (I && I.err) ? '#FF5A5A' : I ? '#2BD46A' : 'rgba(255,255,255,0.3)'; v.vsSt = s.vsE || (I ? I.err || ('Бот на сервере «' + (I.srv ? I.srv.name : '') + '»' + (I.now ? '. Сейчас войсов открыто: ' + I.now : '')) : 'Спрашиваю Discord…');
  v.vsG = I && !I.srv && I.all && I.all.length > 1 ? I.all.map(g => ({ n: g.name, go: () => { this.click(); this.vsLoad_({ guild: g.id }); } })) : [];
  ['hid', 'open', 'off'].forEach((m, i) => { const a = I && I.mode === m; v['vsM' + i] = () => this.vsMode_(m); v['vsMA' + i] = a ? 'true' : 'false'; v['vsMB' + i] = a ? 'rgba(255,85,0,0.9)' : 'transparent'; v['vsMC' + i] = a ? '#0B0B0C' : 'rgba(255,255,255,0.7)'; });
  const m = I ? I.mode : 'hid'; v.vsMh = m === 'hid' ? 'Канал видит и слышит только своя команда. Ссылка сама выдаёт доступ.' : m === 'open' ? 'Каналы видны всем на сервере, мест по пять. Запасной вариант, если закрытые не пускают.' : 'В матчах QUAL кнопки войса не будет.';
  v.vsTestL = s.vsB ? 'СЕКУНДУ…' : s.vsU ? 'ЗАЙТИ В ПРОВЕРОЧНЫЙ ВОЙС' : 'СОЗДАТЬ ПРОВЕРОЧНЫЙ ВОЙС'; v.vsTh = s.vsU ? 'Канал готов. Зайди в него и проверь, что слышно. Через 10 минут он удалится сам.' : 'Создаст один канал, такой же как в матче, только для тебя.';
  return v; }
"""
def _vone(a, b):
    global JS_ADD
    assert JS_ADD.count(a) == 1, (JS_ADD.count(a), a[:90]); JS_ADD = JS_ADD.replace(a, b, 1)
_vone("up.cnV = L.cv.length; up.cnMy", "up.vc = L.vc || null; up.cnV = L.cv.length; up.cnMy")
_vone("  if (k === 'admin/cfg') {", "  if (k === 'admin/voice') { this.vsDemo_ = (b && b.mode) || this.vsDemo_ || 'hid'; return ok({ mode: this.vsDemo_, token: true, now: 0, srv: { id: '1', name: 'Clutch Faceit' }, all: [], err: '' }); }\n  if (k === 'admin/voice/test') return ok({ url: 'https://discord.gg/' });\n  if (k === 'admin/hello') { if (b) this.heDemo_ = !!b.on; return ok({ on: this.heDemo_ !== false, good: true, list: [{ ok: true, t: 'Права у бота есть' }, { ok: true, t: 'Канал #прив' }, { ok: true, t: 'Роль «player clutch Faceit»' }], add: '', n: 3 }); }\n  if (k === 'admin/hello/test') return ok({});\n  if (k === 'admin/cfg') {")

def VOICE_PATCH(s):
    a = '<div style="display: {{maLockD}}; align-items: center; gap: 12px; padding: 14px 16px;'; assert s.count(a) == 1, ('room', s.count(a)); s = s.replace(a, VC_STRIP + a, 1)
    a = 'Каждое сохранение уходит в стафф-группу, тема logs.</div>\n'; assert s.count(a) == 1, ('settings', s.count(a)); s = s.replace(a, a + HE_CARD + VS_CARD + '\n', 1)
    a = '\n  this.ptSeat_(v, s);\n  return v; }\n\nAMTD = '; assert s.count(a) == 1, 'renderVals'; return s.replace(a, '\n  this.vcVals_(v, s);' + a, 1)
