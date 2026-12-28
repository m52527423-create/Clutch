# The party on «Играть» (28.12): the leader stands in the middle card for everybody and is marked, my own card stands on the left
# when I am not the leader; every card shows its player's own avatar, badges and nick colour; «ВЫЙТИ» leaves the party.
# Exec'd right after live_ui.py; PARTY_PATCH is the last pass of build_app.py before the background.
import re as _pre2
JS_ADD = JS_ADD + r"""
/* ---------- leaving the party ---------- */
ptGo = () => { const s = this.state, LS = this.LS, P = LS && LS.party, me = LS && LS.me; if (!(s.party || []).length || this.ptB_) return;
  let t = 'Выйти из пати? Нажми ещё раз'; if (P && P.lead === me) { const n = P.mem.find(k => k !== me && k[0] !== 'b'), p = n && (LS.people || {})[n]; if (p) t = 'Лидером станет ' + p.nick + '. Нажми ещё раз, чтобы выйти'; }
  if (!this.sure_('ptl', t)) return; this.click();
  if (!this.lv_()) { this.setState({ party: [], invd: [] }); this.showToast('Ты вышел из пати'); return; }
  this.ptB_ = true; this.lvDo_({ a: 'p_leave' }, 'Ты вышел из пати').then(() => { this.ptB_ = false; }); };
/* The cards by place: 0 = the middle (the leader), 1 = left, 2 = right. The values are made for «me in the middle» first. */
ptSeat_(v, s) { const F = this.PLF || [], pt = s.party || [], LS = this.LS, me = LS && LS.me, lead = LS && LS.party && LS.party.lead, n = pt.length, other = !!(this.lv_() && lead && lead !== me && n);
  v.pcAv0 = v.avShow; for (let k = 1; k < 3; k++) { const f = F[pt[k - 1]], u = f && typeof f[11] === 'string' ? f[11] : ''; v['pcAv' + k] = u || v.avShow; v['pcImg' + k] = u ? 1 : 0; }
  for (let k = 0; k < 3; k++) v['pcET' + k] = this.lv_() && !s.lvLead ? 'ЗОВЁТ\nЛИДЕР' : 'ПОЗВАТЬ\nДРУГА';
  if (other) { const w = 1 + pt.findIndex(i => F[i] && F[i][7] === lead); if (w > 0) { const from = [w, 0, 3 - w];
    v.pcRole0 = 'ТЫ'; v.pcRoleC0 = '#FFFFFF';
    const K = this.PCK_ || (this.PCK_ = Object.keys(v).map(x => /^(pc[A-Z][A-Za-z]*)0((?:Nc|Vb|VbD|VpD|VwD|Vk|VkD)?)$/.exec(x)).filter(Boolean).map(m => [m[1], m[2]]).filter(m => m[0] !== 'pcKickD'));
    K.forEach(([a, b]) => { const o = from.map(i => v[a + i + b]); for (let i = 0; i < 3; i++) v[a + i + b] = o[i]; }); } }
  for (let k = 0; k < 3; k++) v['pcBd' + k] = v['pcED' + k] === 'flex' ? 'rgba(255,255,255,0.08)' : k === 0 ? 'rgba(255,85,0,0.55)' : 'rgba(43,212,106,0.45)';
  if (n && v.pcRole0 !== 'БОТ') v.pcRole0 = '★ ЛИДЕР';
  v.ptGo = this.ptGo; v.ptGoD = n && s.plv === 'home' && !s.mLive ? 'block' : 'none'; const q = s.cf2 === 'ptl'; v.ptGoL = q ? 'ТОЧНО?' : 'ВЫЙТИ'; v.ptGoB = q ? '#E0283A' : 'rgba(255,59,69,0.08)'; v.ptGoC = q ? '#FFFFFF' : '#FF7A7A'; v.ptGoE = q ? '#E0283A' : 'rgba(255,90,90,0.45)';
  return v; }
"""
def _pone(a, b):
    global JS_ADD
    assert JS_ADD.count(a) == 1, (JS_ADD.count(a), a[:90]); JS_ADD = JS_ADD.replace(a, b, 1)
# only the leader calls friends; a member who leaves the lobby leaves the party too, so he is asked
_pone("plInvOpen = () => { if (this.state.plv !== 'home') return; this.click();", "plInvOpen = () => { if (this.state.plv !== 'home') return; this.click(); if (this.lv_() && !this.state.lvLead) { this.showToast('Звать друзей может только лидер пати'); return; }")
_pone("lvLeave_() { this.click(); this.swipe();", "lvLeave_() { if (!this.state.lvLead && !this.sure_('lvl', 'Ты выйдешь и из пати. Нажми ещё раз')) return; this.click(); this.swipe();")

def PARTY_PATCH(s):
    a = '\n  return v; }\n\nAMTD = '; assert s.count(a) == 1; return s.replace(a, '\n  this.ptSeat_(v, s);' + a, 1)
