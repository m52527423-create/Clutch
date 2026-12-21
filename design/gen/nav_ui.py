# Main navigation as one row of screens: Профиль · Рейтинг · Играть · Магазин · Ещё.
# Going right, the new screen comes in from the right and the old one leaves to the left (and back the
# other way); only those two move, so nothing slides through on the way. Pages opened over the old
# screen (frames, nick, prizes…) leave together with it. build_app.py puts the screens on their own
# transforms (nvP, nvR, nvS, plX, moX) and gives every page a transition hole (<name>Tr).
JS_ADD = JS_ADD + r"""
NVSUB = [/*NVSUB*/];
navFix_(v, s, live) {
  const D = 'transform 0.42s cubic-bezier(.22,.8,.26,1)', SUBD = 'transform 0.4s cubic-bezier(.25,.9,.3,1)';
  const cur = live ? this.pos_() : 0;
  if (this.nvCur_ === undefined) { this.nvCur_ = cur; this.nvPrev_ = cur; }
  if (cur !== this.nvCur_) {
    const back = cur < this.nvCur_;
    this.nvPrev_ = this.nvCur_; this.nvCur_ = cur;
    this.nvRide_ = back ? [] : (this.nvOpen_ || []).filter(n => v[n + 'X'] !== '0%');
    clearTimeout(this.nvRT_);
    if (this.nvRide_.length) this.nvRT_ = setTimeout(() => { this.nvReset_ = this.nvRide_; this.nvRide_ = []; this.setState({}); }, 470);
  }
  const X = (p) => p === cur ? '0%' : (p < cur ? '-100%' : '100%');
  const T = (p) => (p === cur || p === this.nvPrev_) ? D : 'none';
  v.stripX = '0px'; v.stripTr = 'none';
  v.nvP = X(0); v.nvPT = T(0); v.nvPO = live ? 'auto' : 'hidden'; v.nvR = X(1); v.nvRT = T(1); v.nvS = X(3); v.nvST = T(3);
  v.plX = X(2); v.plTr = T(2) === 'none' ? 'none' : D + ', visibility 0s linear ' + (s.pl ? '0s' : '0.42s');
  v.moX = X(4); v.moTr = T(4);
  const open = [];
  this.NVSUB.forEach(n => { v[n + 'Tr'] = SUBD; if (v[n + 'X'] === '0%') open.push(n); });
  (this.nvRide_ || []).forEach(n => { v[n + 'X'] = '-100%'; v[n + 'Tr'] = D; });
  if (this.nvReset_) { this.nvReset_.forEach(n => { v[n + 'Tr'] = 'none'; }); this.nvReset_ = null; }
  this.nvOpen_ = open;
  return v;
}
"""
