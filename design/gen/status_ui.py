# Player statuses FPL / QUAL / Premium (22.12, variant 1 «Плашки»): chips under the nick in the profile, on another player's page,
# in the lobby, draft, match room, friends and the rating; given in the admin panel's player sheet. Pictures: chips.mjs → chips.json.
# Exec'd after fix_ui.py; STATUS_PATCH runs on the finished screen (build_app.py). Server: players.st_fpl/st_ql/st_pr, `vs` = letters f, q, p.
import re as _sre, json as _sj
CHIPS = _sj.load(open('/home/claude/gen/chips.json'))

def _st_pair(k, h, extra=''):
    """Main status + small Premium star, holes <k>S1/S1D/S2/S2D."""
    return (f'<span style="display: {{{{{k}SD}}}}; align-items: center; gap: 3px; flex-shrink: 0; {extra}"><img src="{{{{{k}S1}}}}" alt="{{{{{k}SA}}}}" style="display: {{{{{k}S1D}}}}; height: {h}px; width: auto; flex-shrink: 0">'
            f'<img src="{{{{{k}S2}}}}" alt="Premium" style="display: {{{{{k}S2D}}}}; height: {h - 1}px; width: auto; flex-shrink: 0"></span>')

def _st_row(k, st=''):
    """All chips with their names: <k>Sf, <k>Sq, <k>Sp."""
    return (f'<div style="display: {{{{{k}RD}}}}; align-items: center; gap: 3px; {st}">'
            + ''.join(f'<img src="{CHIPS[c]["src"]}" alt="{n}" style="display: {{{{{k}R{c}}}}}; height: 18px; width: auto; flex-shrink: 0">' for c, n in (('f', 'FPL'), ('q', 'QUAL'), ('p', 'Premium'))) + '</div>')

_SB = f'height: 42px; padding: 0 13px; border-radius: 12px; {FC}; font-size: 12.5px; font-weight: 700; letter-spacing: 0.5px; white-space: nowrap'
def _st_adm(c, name, terms):
    btns = ''.join(f'<button type="button" onClick="{H("asG_" + c + str(d))}" style="{_SB}; border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.05); color: #FFFFFF">{t}</button>' for d, t in terms)
    return (f'<div style="display: flex; flex-direction: column; gap: 9px; padding: 12px; border-radius: 15px; background: rgba(0,0,0,0.22); border: 1px solid rgba(255,255,255,0.07)"><div style="display: flex; align-items: center; gap: 9px"><img src="{CHIPS[c]["src"]}" alt="{name}" style="height: 22px; width: auto"><span style="font-size: 13px; color: {H("asC_" + c)}">{H("asT_" + c)}</span></div>'
            f'<div style="display: flex; flex-wrap: wrap; gap: 8px"><span style="display: {H("asGD_" + c)}; flex-wrap: wrap; gap: 8px">{btns}</span><button type="button" onClick="{H("asG_" + c + "0")}" style="{_SB}; display: {H("asXD_" + c)}; border: 1px solid rgba(255,90,90,0.45); background: rgba(255,59,69,0.12); color: #FF7A7A">СНЯТЬ</button></div></div>')
ST_ADM = (f'<div style="display: {H("asD")}; flex-direction: column; gap: 10px; border-radius: 20px; {MGL}; padding: 14px"><span style="{MF}; font-size: 12px; font-weight: 700; letter-spacing: 2.5px; color: rgba(255,255,255,0.45)">СТАТУСЫ</span>'
          + _st_adm('f', 'FPL', [(1, 'ВЫДАТЬ НАВСЕГДА')]) + _st_adm('q', 'QUAL', [(7, '+7 ДНЕЙ'), (30, '+30 ДНЕЙ'), (90, '+90 ДНЕЙ')]) + _st_adm('p', 'Premium', [(7, '+7 ДНЕЙ'), (30, '+30 ДНЕЙ'), (90, '+90 ДНЕЙ')])
          + '<span style="font-size: 12px; line-height: 1.45; color: rgba(255,255,255,0.45)">FPL сам открывает QUAL. Игроку придёт сообщение от бота.</span></div>')

STATE_ADD = STATE_ADD + " mySt: 'fqp', asB: false,"
JS_ADD = JS_ADD + "\nSTC = " + _sj.dumps({k: v['src'] for k, v in CHIPS.items()}) + ";\n" + r"""
/* nick → status letters: my own, the live lobby, players the server told about; in the canvas a few demo players */
stMap_(s) { const M = {}, add = u => { if (u && u.nick && u.vs) M[u.nick] = u.vs; };
  if (!this.lv_() && !this.stDemoOff_()) (this.PLP || []).forEach((p, i) => { const v = ['fq', '', 'q', 'p', '', 'qp', ''][i % 7]; if (v) M[p[0]] = v; });
  const RU = this.RU || {}; for (const k in RU) add(RU[k]); const P = (this.LS && this.LS.people) || {}; for (const k in P) add(P[k]); if (s.nick) M[s.nick] = s.mySt || ''; return M; }
stDemoOff_() { return typeof window !== 'undefined' && !!window.__clutch; }
stPut_(v, k, vs, ic) { vs = vs || ''; const m = vs.indexOf('f') >= 0 ? 'f' : vs.indexOf('q') >= 0 ? 'q' : '', p = vs.indexOf('p') >= 0, NO = 'data:image/gif;base64,R0lGODlhAQABAAAAACw=';
  v[k + 'SD'] = m || p ? 'inline-flex' : 'none'; v[k + 'S1'] = m ? this.STC[ic ? m.toUpperCase() : m] : p ? this.STC[ic ? 's' : 'p'] : NO; v[k + 'S1D'] = m || p ? 'block' : 'none'; v[k + 'SA'] = m === 'f' ? 'FPL' : m ? 'QUAL' : 'Premium'; v[k + 'S2'] = this.STC.s; v[k + 'S2D'] = m && p ? 'block' : 'none'; }
stRow_(v, k, vs) { vs = vs || ''; v[k + 'RD'] = vs ? 'flex' : 'none'; ['f', 'q', 'p'].forEach(c => { v[k + 'R' + c] = vs.indexOf(c) >= 0 ? 'block' : 'none'; }); }
asSet_(st, days) { const s = this.state, P = s.apP; if (!P || s.asB) return; this.click(); this.setState({ asB: true });
  this.srv_('admin/status', { id: P.player.id, st, days }).then(r => { this.setState({ asB: false }); if (!r || !r.ok) { this.showToast({ forbidden: 'Нет прав на статусы', network: 'Нет связи с сервером' }[r && r.error] || 'Не получилось'); return; }
    const A = this.state.apP; if (A && A.player.id === P.player.id) this.setState({ apP: Object.assign({}, A, { player: Object.assign({}, A.player, { st: r.st }) }) }); this.showToast(({ f: 'FPL', q: 'QUAL', p: 'Premium' })[st] + (days ? ' выдан' : ' снят')); if (this.shRefresh_) this.shRefresh_(); }); }
"""
_d = "srv_(path, body) {\n"
assert JS_ADD.count(_d) == 1
JS_ADD = JS_ADD.replace(_d, _d + r"""  if (path === 'admin/status') { const A = this.state.apP, o = Object.assign({ vs: '', fpl: false, ql: 0, pr: 0 }, A && A.player.st), D = 864e5, n = Date.now(); if (body.st === 'f') o.fpl = !!body.days; else { const k = body.st === 'q' ? 'ql' : 'pr'; o[k] = body.days ? Math.max(n, o[k]) + body.days * D : 0; } return new Promise(r => setTimeout(() => r({ ok: true, st: o }), 250)); }
""", 1)
# the rating rows and the server players keep the letters
_a = "Kd: p.kd, avg: p.avg, wr: String(p.wr),"
assert JS_ADD.count(_a) == 1
JS_ADD = JS_ADD.replace(_a, "...(() => { const o = {}; this.stPut_(o, '', p.vs); return o; })(), " + _a, 1)

STV_KEYS = []   # filled by STATUS_PATCH: hole prefix → nick hole
RENDER_FN = RENDER_FN + r"""
stVals(s) { const v = {}, A = s.apP, P = A ? A.player : null, st = (P && P.st) || { fpl: false, ql: 0, pr: 0 }, d = t => 'до ' + new Date(t).toLocaleDateString('ru-RU');
  this.stRow_(v, 'my', s.phase === 5 ? s.mySt : ''); v.stTop = s.phase === 5 && s.mySt ? '280px' : '256px';
  const r = String(s.pf || ''), R = r ? this.frP_(r) : null; this.stRow_(v, 'pf', R ? this.stMap_(s)[R.nick] : '');
  v.pfCMt = v.pfRD === 'flex' ? '-32px' : '-48px'; v.pfCPb = v.pfRD === 'flex' ? '13px' : '16px';
  v.asD = P && this.has_('roles') ? 'flex' : 'none';
  v.asT_f = st.fpl ? 'навсегда' : 'нет'; v.asC_f = st.fpl ? '#2BD46A' : '#8E8E95'; v.asGD_f = st.fpl ? 'none' : 'flex'; v.asXD_f = st.fpl ? 'block' : 'none';
  v.asT_q = st.ql ? d(st.ql) : st.fpl ? 'вместе с FPL' : 'нет'; v.asC_q = st.ql || st.fpl ? '#2BD46A' : '#8E8E95'; v.asGD_q = 'flex'; v.asXD_q = st.ql ? 'block' : 'none';
  v.asT_p = st.pr ? d(st.pr) : 'нет'; v.asC_p = st.pr ? '#2BD46A' : '#8E8E95'; v.asGD_p = 'flex'; v.asXD_p = st.pr ? 'block' : 'none';
  v.asG_f1 = () => this.asSet_('f', 90); ['f', 'q', 'p'].forEach(c => [0, 7, 30, 90].forEach(n => { v['asG_' + c + n] = () => this.asSet_(c, n); }));
  return v; }
/* every nick on the play screens and in friends: its chips (keys collected by STATUS_PATCH) */
stNicks_(v, s) { const K = this.STK || [], M = this.stMap_(s), me = s.nick; for (let i = 0; i < K.length; i++) { const t = v[K[i][1]]; let e = ''; if (typeof t === 'string' && t) e = M[t] || (me && t.indexOf(me + ' ') === 0 ? s.mySt : '') || ''; this.stPut_(v, K[i][0], e, /^tm/.test(K[i][0])); } return v; }
"""
RENDER_ADD = RENDER_ADD + " ...this.stVals(s),"

def STATUS_PATCH(s):
    keys = []
    def one(a, b):
        nonlocal s
        assert s.count(a) == 1, (a[:110], s.count(a))
        s = s.replace(a, b, 1)
    # my profile card: a row under the ID; the blocks below move down by its height
    i = s.index('скопирован</span></div>') + len('скопирован</span></div>')
    s = s[:i] + _st_row('my', 'margin-top: 1px') + s[i:]
    one('left: 0; right: 0; top: 256px; padding: 0 20px 130px;', 'left: 0; right: 0; top: {{stTop}}; padding: 0 20px 130px;')
    # another player's page
    one('text-overflow: ellipsis">{{pfSt}}</div>', 'text-overflow: ellipsis">{{pfSt}}</div>' + _st_row('pf', 'margin-top: 3px'))
    one('padding: 0 12px 16px {{pfPL}}; margin-top: -48px', 'padding: 0 12px {{pfCPb}} {{pfPL}}; margin-top: {{pfCMt}}')
    # draft: cards and party cards — on the ELO line, always whole
    for m in sorted(set(_sre.findall(r'\{\{((?:pc\d+|pb\d+r\d+)E)\}\}</span></div>', s))):
        k = m[:-1]; one('{{' + m + '}}</span></div>', '{{' + m + '}}' + _st_pair(k, 16, 'margin-left: 3px') + '</span></div>'); keys.append([k, k + 'N'])
    # match room: a third line of the row
    for m in sorted(set(_sre.findall(r'\{\{(mr[AB]\d+)S\}\}</span></div>', s))):
        one('{{' + m + 'S}}</span></div>', '{{' + m + 'S}}</span>' + _st_pair(m, 14) + '</div>'); keys.append([m, m + 'N'])
    # teams after the draft: under the ELO
    for m in sorted(set(_sre.findall(r'\{\{(tm[AB]\d+)E\}\}', s))):
        i = s.index('{{' + m + 'E}}'); a = s.rindex('<span', 0, i); b = s.index('</span>', i) + 7
        s = s[:a] + '<span style="position: relative; display: flex; flex-direction: column; align-items: flex-end; gap: 3px; flex-shrink: 0">' + s[a:b] + _st_pair(m, 14) + '</span>' + s[b:]; keys.append([m, m + 'N'])
    # lobby slots: over the avatar's top edge
    for m in sorted(set(_sre.findall(r'\{\{(lv\d+)N\}\}', s))):
        a = '<div style="position: absolute; inset: 0; display: {{%sFD}}; transform: scale({{%sK}});' % (m, m); i = s.index(a); j = s.index('>', i) + 1
        s = s[:j] + _st_pair(m, 14, 'position: absolute; left: 50%; top: -9px; transform: translateX(-50%); z-index: 4') + s[j:]; keys.append([m, m + 'N'])
    # lobby list chips: on the top edge, so the nick keeps its room
    for m in sorted(set(_sre.findall(r'\{\{(lc\d+_\d+)LI\}\}', s))):
        a = '<div style="display: {{%sD}}; align-items: center; gap: 9px; min-width: 0; height: 44px;' % m
        i = s.index(a); assert s.count(a) == 1; j = s.index('>', i) + 1; s = s[:i] + s[i:j].replace('<div style="', '<div style="position: relative; ', 1) + _st_pair(m, 14, 'position: absolute; right: 12px; top: -8px') + s[j:]; keys.append([m, m + 'N'])
    a = 'display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; width: 100%"><div style="position: relative; display: {{lc'
    assert s.count(a) >= 1; s = s.replace(a, a.replace('gap: 8px', 'gap: 11px 8px'))
    # friends: at the end of the status line
    for m in sorted(set(_sre.findall(r'\{\{(fq[ab]\d+)Id\}\}</span></span>', s))):
        one('{{' + m + 'Id}}</span></span>', '{{' + m + 'Id}}</span>' + _st_pair(m, 15) + '</span>'); keys.append([m, m + 'N'])
    # party cards on the play screen: under the nick
    for m in sorted(set(_sre.findall(r'\{\{(pcNick\d)\}\}', s))):
        i = s.index('{{' + m + '}}'); j = s.index('margin-top: 6px; display: {{pcPillD', i); j = s.rindex('<span', i, j); s = s[:j] + _st_pair(m, 15, 'margin-top: 4px') + s[j:]; keys.append([m, m])
    # rating rows and podium
    for k in ('c.', 'tp0', 'tp1', 'tp2'):
        if k == 'c.':
            a = '<span style="display: {{c.meD}};'; assert s.count(a) == 2; s = s.replace(a, _st_pair('c.', 15) + a)
        else:
            i = s.index('<span style="position: relative; font-size: 10.5px; color: rgba(255,255,255,0.6); margin-top: 4px; white-space: nowrap"><b style="color: #2BD46A">{{%sKd}}' % k)
            j = s.index('</button>', i); s = s[:j] + _st_pair(k, 15, 'position: relative; margin-top: 5px') + s[j:]
    # admin: the player sheet, after the role
    i = s.index('<div style="display: {{apRoleD}};'); j = _bal_end(s, i); s = s[:j] + '\n' + ST_ADM + s[j:]
    print('status chips by nicks:', len(keys))
    a = '\nrenderVals0() {\n' if '\nrenderVals0() {\n' in s else '\nrenderVals() {\n'
    assert s.count(a) == 1
    s = s.replace(a, '\nSTK = ' + _sj.dumps(keys) + ';' + a, 1)
    return s
