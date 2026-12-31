/*
 * Clutch mini app: boots the main screen inside Telegram.
 * - Telegram WebApp setup (colours, expand, no swipe-to-close, haptics)
 * - scales the 390px design to the phone
 * - account: registration, avatar and progress are kept on the server
 */
(function () {
  'use strict';

  var tg = window.Telegram && window.Telegram.WebApp;
  var BUILD = window.CLUTCH_BUILD || 'dev';

  /* ---------- errors are shown on screen, so a screenshot tells what broke ---------- */
  var errBox = document.getElementById('err');
  function showError(err) {
    var msg = (err && (err.stack || err.message)) || String(err);
    msg = String(msg).split('\n').slice(0, 3).join(' · ');
    document.getElementById('errMsg').textContent = ' ' + msg.slice(0, 300) + ' [' + BUILD + ']';
    errBox.hidden = false;
    try { console.error(err); } catch (e) {}
    try {
      var body = JSON.stringify({ msg: msg.slice(0, 500), build: BUILD, ua: navigator.userAgent.slice(0, 160) });
      fetch('/api/log', { method: 'POST', headers: (typeof auth === 'function' ? auth : Object)({ 'Content-Type': 'application/json' }), body: body, keepalive: true }).catch(function () {});
    } catch (e) {}
  }
  document.getElementById('errClose').onclick = function () { errBox.hidden = true; };
  window.addEventListener('error', function (e) {
    // "Script error." with no details comes from Telegram's own script (other origin): not ours, not shown.
    if (!e.error && /^Script error\.?$/.test(e.message || '')) return;
    if (e.error || e.message) showError(e.error || e.message);
  });
  window.addEventListener('unhandledrejection', function (e) { showError(e.reason || 'promise rejected'); });

  /* ---------- Telegram ---------- */
  function hashParam(name) {
    try {
      var h = new URLSearchParams(location.hash.slice(1));
      return h.get(name) || '';
    } catch (e) { return ''; }
  }
  var initData = (tg && tg.initData) || hashParam('tgWebAppData') || '';
  // An ordinary browser: the same app, but the player comes in through site.js and the server knows him by a cookie (src/site.ts).
  var SITE = !initData, online = true;
  if (SITE) tg = null;
  function auth(h) { h = h || {}; if (SITE) h['X-Site'] = '1'; else h['X-Init-Data'] = initData; return h; }

  function tgCall(fn) { try { fn(); } catch (e) {} }
  if (tg) {
    tgCall(function () { tg.ready(); });
    tgCall(function () { tg.expand(); });
    tgCall(function () { if (tg.isVersionAtLeast('6.1')) { tg.setHeaderColor('#0B0B0C'); tg.setBackgroundColor('#0B0B0C'); } });
    tgCall(function () { if (tg.isVersionAtLeast('7.10')) tg.setBottomBarColor('#0B0B0C'); });
    tgCall(function () { if (tg.isVersionAtLeast('7.7')) tg.disableVerticalSwipes(); });
  }
  function haptic(kind) {
    if (!tg || !tg.HapticFeedback) return;
    var c = window.__clutch && window.__clutch.comp;
    if (c && c.state.prefs && c.state.prefs.vibro === false) return;
    tgCall(function () {
      if (kind === 'ok' || kind === 'error' || kind === 'warning') tg.HapticFeedback.notificationOccurred(kind === 'ok' ? 'success' : kind);
      else tg.HapticFeedback.impactOccurred(kind || 'light');
    });
  }

  /* ---------- the site on a computer: the big screens are drawn by web/src/pc, the phone's pages open in a window over them ---------- */
  var PC = { on: false, api: null, w: 0 };
  function wantPc(w, h) { return SITE && !!window.CLUTCH_PC && w >= 1000 && h >= 560; }
  function pcLayout(w, h) {
    var on = wantPc(w, h);
    if (on !== PC.on) { PC.on = on; document.documentElement.classList.toggle('pc', on); if (on && window.__clutch) pcStart(); if (!on) { fit.w = 0; if (window.__clutch) window.__clutch.comp.forceUpdate(); } }
    if (!on) return false;
    // the window: as tall as the screen lets, the width is the page's own wish (PC.w, set by the desktop part)
    var W = PC.w || 640, H = Math.min(h - 72, 860), k = H < 700 ? Math.max(0.78, H / 700) : 1;
    window.__H = Math.round(H / k); window.__W = W;
    document.documentElement.classList.remove('wide');
    document.documentElement.style.setProperty('--H', window.__H + 'px');
    document.documentElement.style.setProperty('--W', W + 'px');
    appEl.style.transform = 'translate(' + Math.round((w - W * k) / 2) + 'px,' + Math.round((h - H) / 2) + 'px) scale(' + k + ')';
    fit.w = w; fit.h = h;
    return true;
  }
  function addJs(src) { return new Promise(function (res, rej) { var el = document.createElement('script'); el.src = src; el.onload = res; el.onerror = function () { el.remove(); rej(new Error('network')); }; document.head.appendChild(el); }); }
  var siteP = null, pcP = null, LASTORD = 0;
  function siteJs() { return siteP || (siteP = addJs(window.CLUTCH_SITE).then(function () { return window.ClutchSite; }, function (e) { siteP = null; throw e; })); }
  /** «Вход на сайт»: the password and the open sessions, from the settings of the mini app and of the site. */
  window.__clutchSite = function () { siteJs().then(function (S) { S.account(api, { site: SITE }); }, function () { var c = window.__clutch && window.__clutch.comp; if (c) c.showToast('Нет связи с сервером'); }); };
  /* ---------- tournaments (web/src/tour): one page for the mini app, the site and the open link /t/<id>; loaded when needed ---------- */
  var TR = { p: null, el: null, on: false };
  function trAt() { var m = /^\/t\/(\d{1,9})/.exec(location.pathname); return m ? [Number(m[1]), Number((/[?&]m=(\d{1,4})/.exec(location.search) || [])[1]) || 0] : null; }
  function trJs() {
    if (!TR.p) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = window.CLUTCH_TOUR.css; document.head.appendChild(l); TR.p = addJs(window.CLUTCH_TOUR.js).then(function () { return window.ClutchTour; }, function (e) { TR.p = null; throw e; }); }
    return TR.p;
  }
  function trEl(cls) { if (!TR.el) { TR.el = document.createElement('div'); TR.el.id = 'tour'; document.body.appendChild(TR.el); } TR.el.className = cls || ''; TR.el.hidden = false; return TR.el; }
  /** The address of the site follows the page; in Telegram there is none. */
  function trAddr(id, n) { if (!SITE) return; try { history.replaceState(null, '', id === null ? '/' : '/t/' + id + (n ? '?m=' + n : '')); } catch (e) {} }
  /** The page over the app (a phone, a tablet, the mini app). */
  function trOpen(id, n) {
    var c = window.__clutch.comp;
    if (PC.on && PC.api) { PC.api.tour(id || 0, n || 0); return; }
    if (TR.on) { window.ClutchTour.show(id || 0, n || 0); return; }
    TR.on = true;
    trJs().then(function (S) {
      var el = trEl('off');
      S.mount(el, { host: 'app', guest: false, api: api, level: function (e) { return c.lvOf_(e); }, main: function () { return THEME_MAIN[curTheme] || THEME_MAIN[0]; }, login: function () {}, player: function (k) { window.__clutch.comp.plPfOpen(k); }, leave: trClose, at: trAddr }, [id || 0, n || 0]);
      c.setState({ tr: true }); void el.offsetWidth; el.className = ''; trAddr(id || 0, n || 0); setTimeout(function () { if (TR.on && !TR.el.hidden) trRest(true); }, 380);
    }, function () { TR.on = false; c.showToast('Нет связи с сервером'); });
  }
  /** Nobody sees the app under the page: its light and sparks rest. */
  function trRest(on) { document.documentElement.classList.toggle('fxpause', on); }
  function trClose() {
    if (!TR.on) return; TR.on = false; trRest(false); TR.el.hidden = false; TR.el.className = 'off'; trAddr(null);
    window.__clutch.comp.setState({ tr: false }); setTimeout(function () { if (!TR.on) { window.ClutchTour.unmount(); TR.el.hidden = true; } }, 360);
  }
  /** What must be seen stands above it: a player's page opened from it, «Матч найден», a ban, the check. */
  function trUnder() {
    if (!TR.on || !TR.el) return; var c = window.__clutch.comp, s = c.state;
    if (s.acc || s.ban || (c.ckOn_ && c.ckOn_(s)) || (s.pl && s.plv !== 'home')) { trClose(); return; }
    var h = !!(s.pf || s.sb); if (TR.el.hidden !== h) { TR.el.hidden = h; trRest(!h); if (!h) window.ClutchTour.redraw(); }
  }
  window.__clutchTour = { open: trOpen, back: function () { if (window.ClutchTour) window.ClutchTour.back(); } };
  /** The open link without an account: the page itself, the login only for an application. */
  function trGuest(at) {
    trJs().then(function (S) {
      bootBusy = false; bootEl.style.display = 'none';
      S.mount(trEl(''), { host: 'guest', guest: true, api: api, level: function () { return 0; }, main: function () { return THEME_MAIN[0]; }, player: function () {}, at: trAddr, login: function () { S.unmount(); TR.el.hidden = true; siteLogin(); } }, at);
    }, function () { bootFail('Не удалось загрузить страницу турнира. Проверь интернет.'); });
  }
  /** The app is ready: the address (or the bot's button) may name a tournament. */
  function trStart() { var at = trAt(); if (at && !PC.on) trOpen(at[0], at[1]); } // a computer reads the address by itself (pc/main.jsx)

  /** Loads the desktop part (once) and hangs it over the running app. */
  function pcStart() {
    var P = window.CLUTCH_PC;
    if (!pcP) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = P.css; document.head.appendChild(l); pcP = addJs(P.js); }
    pcP.then(function () {
      if (PC.api) { PC.api.render(); return; }
      PC.api = window.ClutchPC.start({ comp: function () { return window.__clutch.comp; }, api: api, site: siteJs, tour: trJs, width: function (w) { if (PC.w !== w) { PC.w = w; layout(true); window.__clutch.comp.forceUpdate(); } }, main: function () { return THEME_MAIN[curTheme] || THEME_MAIN[0]; }, hard: function (c) { return tcHard(c); } });
    }, function () { pcP = null; setTimeout(pcStart, 4000); });
  }

  /* ---------- fit the 390px design to the screen ---------- */
  var stage = document.getElementById('stage');
  var appEl = document.getElementById('app');
  var fit = { w: 0, h: 0 };
  var WMAXQ = Number((location.search.match(/[?&]wmax=(\d+)/) || [])[1]) || 0;
  function layout(force) {
    var w = window.innerWidth, h = window.innerHeight;
    if (!w || !h) return;
    if (pcLayout(w, h)) return;
    var typing = document.activeElement && /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName);
    // The keyboard makes the screen shorter: keep the old height while typing.
    if (!force && w === fit.w && (h < fit.h && typing)) return;
    fit.w = w; fit.h = h;
    // Phones: the 390px design fills the width. Tablets and computers: at most 1.3× (no giant buttons),
    // never shorter than 640 design px (844 on wide screens), and the column grows wider (up to WMAX design px) instead of
    // leaving empty sides.
    // Wide screens (tablets lying down) show at least the phone's full height (844 design px), smaller.
    // Lying down (landscape) the column takes up to 860 design px (about half the screen), standing up 640.
    var WMAX = WMAXQ || (w > h * 1.15 ? 860 : 640);
    var s = Math.min(w / 390, 1.3, h / (w >= 560 ? 844 : 640)), W = Math.max(390, Math.min(WMAX, Math.floor(w / s)));
    var H = Math.round(h / s), x = Math.max(0, (w - W * s) / 2);
    document.documentElement.classList.toggle('wide', x > 4);
    var wasW = window.__W;
    window.__H = H; window.__W = W;
    document.documentElement.style.setProperty('--H', H + 'px');
    document.documentElement.style.setProperty('--W', W + 'px');
    // Turning the tablet changes the column width: the tab strip offset is worked out in the render.
    if (wasW && wasW !== W && window.__clutch && window.__clutch.comp) { try { window.__clutch.comp.setState({}); } catch (e) {} }
    appEl.style.transform = 'translate(' + x + 'px,0) scale(' + s + ')';
  }
  layout(true);
  window.addEventListener('resize', function () { layout(false); });
  // A focus that lands on a page standing off the screen (the Tab key of a computer) scrolls the frame around the pages: put it back.
  document.addEventListener('scroll', function (e) { var t = e.target; if (!t || !t.style || (!t.scrollLeft && !t.scrollTop)) return; if (t === appEl || t.parentElement === appEl || (t.parentElement && t.parentElement.parentElement === appEl && !t.classList.contains('scr') && getComputedStyle(t).overflowY === 'hidden')) { t.scrollLeft = 0; t.scrollTop = 0; } }, true);

  /* ---------- «[TAG] nick» lines that don't fit: they run like a ticker (tag first, slides left to the end of the nick, loops) ---------- */
  (function () {
    var st = document.createElement('style');
    st.textContent = '.mqOn{text-overflow:clip!important;animation:mqRun var(--mqT,8s) linear infinite;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 6px,#000 calc(100% - 16px),transparent);mask-image:linear-gradient(90deg,transparent 0,#000 6px,#000 calc(100% - 16px),transparent)}' +
      '@keyframes mqRun{0%,16%{text-indent:0;opacity:1}72%,86%{text-indent:var(--mqX);opacity:1}92%{text-indent:var(--mqX);opacity:0}93%{text-indent:0;opacity:0}100%{text-indent:0;opacity:1}}' +
      '@media (prefers-reduced-motion: reduce){.mqOn{animation:none;text-overflow:ellipsis!important}}';
    document.head.appendChild(st);
  })();
  var mqRaf = 0;
  function mqScan() {
    mqRaf = 0;
    var L = appEl.querySelectorAll('[data-mq]');
    for (var i = 0; i < L.length; i++) {
      var el = L[i], cw = el.clientWidth;
      if (!cw) continue;
      var key = el.textContent + '|' + cw;
      if (el.__mk === key) continue;
      el.__mk = key;
      el.classList.remove('mqOn');
      var sw = el.scrollWidth;
      if (sw > cw + 2) {
        var d = sw - cw + 18;
        el.style.setProperty('--mqX', -d + 'px');
        el.style.setProperty('--mqT', Math.max(6, d / 24 / 0.56 + 3).toFixed(1) + 's');
        void el.offsetWidth;
        el.classList.add('mqOn');
      }
    }
  }
  function mqSoon() { if (!mqRaf) mqRaf = requestAnimationFrame(mqScan); }
  try { new MutationObserver(mqSoon).observe(appEl, { subtree: true, childList: true, characterData: true }); } catch (e) {}
  window.addEventListener('resize', function () { setTimeout(mqSoon, 60); });
  setInterval(mqSoon, 1200); // widths that change without a DOM change (frame on, padding transitions)
  function mqReset() { var L = appEl.querySelectorAll('[data-mq]'); for (var i = 0; i < L.length; i++) L[i].__mk = ''; mqSoon(); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(mqReset);
  if (tg) tgCall(function () { tg.onEvent('viewportChanged', function (e) { if (!e || e.isStateStable) layout(false); }); });

  /* ---------- colour themes ---------- */
  // The design is drawn in orange. A theme swaps every accent colour (orange hues) in the screen's text
  // for the same shade of the theme colour before the screen is built. Gold, red, nick gradients stay.
  var THEME_MAIN = ['#FF5500', '#F03246', '#22C55E', '#3B82F6', '#F5B70A', '#8B5CF6', '#EC4899', '#14B8A6', '#84CC16', '#E8E8E8'];
  var PROTECT = { '#FF8A5B': 1 };
  function rgbHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, h = 0, s = 0, d = mx - mn;
    if (d) {
      s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
      h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
      h *= 60;
    }
    return [h, s, l];
  }
  function hslRgb(h, s, l) {
    h /= 360;
    if (!s) { var v = Math.round(l * 255); return [v, v, v]; }
    var q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
    var f = function (t) { if (t < 0) t += 1; if (t > 1) t -= 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
    return [Math.round(f(h + 1 / 3) * 255), Math.round(f(h) * 255), Math.round(f(h - 1 / 3) * 255)];
  }
  function hex2(n) { return ('0' + n.toString(16)).slice(-2).toUpperCase(); }
  function themeMapper(idx) {
    var main = THEME_MAIN[idx];
    if (!idx || !main) return null;
    var M = rgbHsl(parseInt(main.slice(1, 3), 16), parseInt(main.slice(3, 5), 16), parseInt(main.slice(5, 7), 16)), cache = {};
    return function (r, g, b) {
      var k = r + ',' + g + ',' + b;
      if (k in cache) return cache[k];
      var c = rgbHsl(r, g, b), out = null;
      if (c[0] >= 14 && c[0] <= 30 && c[1] >= 0.5 && c[2] >= 0.08) {
        var l = c[2] + (M[2] - 0.5) * (1 - Math.abs(2 * c[2] - 1));
        out = hslRgb(M[0], c[1] * M[1], Math.max(0, Math.min(1, l)));
      }
      return (cache[k] = out);
    };
  }
  // Colour themes. build_web.py turned every orange accent colour of the screen into a CSS variable
  // (rgb(var(--tN)), the original colours are TC_BASE[N]); values the component hands to the page pass
  // through tc() in runtime.js. Switching the theme only rewrites the variables: nothing is rebuilt,
  // open pages and scroll stay where they are.
  var TC_BASE = [[255,85,0],[255,122,51],[255,154,92],[42,18,6],[255,138,61],[255,74,0],[110,36,8],[255,160,107],[255,90,10],[58,20,4],[255,106,26],[255,140,40],[240,150,90],[224,137,74],[247,196,154],[208,122,58],[154,82,34],[255,162,102],[224,74,0],[184,61,0],[255,201,166],[255,138,58],[176,74,14],[90,30,4],[255,178,122],[255,210,184],[181,86,46],[62,26,13],[201,138,85],[79,46,23],[31,18,10],[184,54,0],[255,154,77],[199,62,0]], TC_PROT = {}, TC_IDX = {}, tcMap = null, rootStyle = document.documentElement.style;
  (["0,240,255", "122,92,255", "124,255,79", "127,219,255", "143,107,255", "155,92,255", "192,0,42", "200,107,255", "224,138,0", "23,214,134", "230,251,255", "232,255,90", "255,107,213", "255,138,0", "255,138,91", "255,154,154", "255,156,198", "255,195,113", "255,197,61", "255,210,63", "255,225,238", "255,244,194", "255,43,214", "255,46,69", "255,59,69", "255,61,31", "255,78,122", "255,92,154", "43,168,255", "43,200,200", "43,212,106", "45,226,200", "60,140,255", "91,108,255"]).forEach(function (k) { TC_PROT[k] = 1; });
  function tcVar(i) {
    var o = TC_BASE[i], c = (tcMap && tcMap(o[0], o[1], o[2])) || o;
    rootStyle.setProperty('--t' + i, c[0] + ', ' + c[1] + ', ' + c[2]);
  }
  function tcAccent(r, g, b) {
    if (TC_PROT[r + ',' + g + ',' + b]) return false;
    var c = rgbHsl(r, g, b);
    return c[0] >= 14 && c[0] <= 30 && c[1] >= 0.5 && c[2] >= 0.08;
  }
  function tcIndex(r, g, b) {
    var k = r + ',' + g + ',' + b, i = TC_IDX[k];
    if (i === undefined) { i = TC_IDX[k] = TC_BASE.length; TC_BASE.push([r, g, b]); tcVar(i); }
    return i;
  }
  TC_BASE.forEach(function (c, i) { TC_IDX[c.join(',')] = i; });
  var TC_RX = /#([0-9a-fA-F]{6})([0-9a-fA-F]{2})?(?![0-9a-zA-Z])|(rgba?)\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*([,)])/g;
  function tcRgb(m, hex, r, g, b) {
    if (hex) return [parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16)];
    return [+r, +g, +b];
  }
  function tc(str) {
    if (typeof str !== 'string' || (str.indexOf('#') < 0 && str.indexOf('rgb') < 0)) return str;
    return str.replace(TC_RX, function (all, hex, al, fn, r, g, b, end, off, whole) {
      if (hex && off && whole.charAt(off - 1) === '&') return all;
      var c = tcRgb(all, hex, r, g, b);
      if (!tcAccent(c[0], c[1], c[2])) return all;
      var i = tcIndex(c[0], c[1], c[2]);
      if (hex) return al ? 'rgba(var(--t' + i + '), ' + (parseInt(al, 16) / 255).toFixed(3) + ')' : 'rgb(var(--t' + i + '))';
      return end === ')' ? 'rgb(var(--t' + i + '))' : 'rgba(var(--t' + i + '),';
    });
  }
  // Real colour values for the theme, for the canvas sparks (a canvas cannot read CSS variables).
  function tcHard(str) {
    if (!tcMap) return str;
    return str.replace(TC_RX, function (all, hex, al, fn, r, g, b, end) {
      var c = tcRgb(all, hex, r, g, b);
      if (!tcAccent(c[0], c[1], c[2])) return all;
      var m = tcMap(c[0], c[1], c[2]);
      if (!m) return all;
      if (hex) return '#' + hex2(m[0]) + hex2(m[1]) + hex2(m[2]) + (al || '');
      return fn + '(' + m.join(', ') + end;
    });
  }
  window.__clutchTc = tc;
  window.__clutchTcHard = tcHard;
  function tcApply(idx) {
    tcMap = themeMapper(idx);
    for (var i = 0; i < TC_BASE.length; i++) tcVar(i);
  }
  // The page around the column (tablets, computers) glows in the theme colour too.
  function paintStage(idx) {
    var m = THEME_MAIN[idx] || THEME_MAIN[0];
    var r = parseInt(m.slice(1, 3), 16), g = parseInt(m.slice(3, 5), 16), b = parseInt(m.slice(5, 7), 16);
    stage.style.background = 'radial-gradient(ellipse 70% 45% at 50% 0%, rgba(' + r + ',' + g + ',' + b + ',0.16), rgba(0,0,0,0) 70%), #0B0B0C';
  }
  var RAW = null, curTheme = 0;
  function themeOf(m) {
    var p = (m && m.progress) || {}, own = m && m.econ && m.econ.tOwn;
    var t = Math.floor(Number(p.tEq) || 0);
    if (!own) { try { t = Math.floor(Number(localStorage.getItem('clutch_theme')) || 0); } catch (e) { t = 0; } }
    return t > 0 && t < THEME_MAIN.length && (!own || own[t]) ? t : 0;
  }
  // Switches the colour theme in place: the variables change, the sparks are drawn again.
  function retheme(idx) {
    idx = Math.floor(Number(idx) || 0);
    if (idx < 0 || idx >= THEME_MAIN.length) idx = 0;
    if (idx === curTheme) return;
    curTheme = idx;
    tcApply(idx);
    paintStage(idx);
    var c = window.__clutch && window.__clutch.comp;
    if (c && typeof c.stopEmbers === 'function' && c.cv) { try { c.stopEmbers(); c.startEmbers(); } catch (e) {} }
    try { localStorage.setItem('clutch_theme', String(idx)); } catch (e) {}
  }
  window.__clutchTheme = retheme;
  window.__clutchThemeNow = function () { return curTheme; };

  /* ---------- server ---------- */
  function api(path, body) {
    var opt = { method: body ? 'POST' : 'GET', headers: auth() };
    if (body) { opt.headers['Content-Type'] = 'application/json'; opt.body = JSON.stringify(body); }
    return fetch('/api/' + path, opt).then(function (r) {
      return r.json().catch(function () { return { ok: false, error: r.status === 429 ? 'cool' : 'http_' + r.status, wait: r.status === 429 ? 10 : undefined }; });
    }).catch(function () { return { ok: false, error: 'network' }; }).then(function (r) {
      if (path === 'shop/buy' && r && r.order) LASTORD = r.order;
      if (body) coolSay(r, path);
      if (SITE && r && r.error === 'auth' && window.__clutch) location.reload(); // the session was closed on another device
      return r;
    });
  }
  // «Too often» (src/guard.ts) is said here for every screen: a moment later, so it stands over the screen's own «не получилось».
  // Avatars and the match chat have texts of their own.
  function coolSay(r, path) {
    if (!r || r.ok || r.error !== 'cool' || path === 'avatar' || path === 'match/img') return;
    setTimeout(function () { var c = window.__clutch && window.__clutch.comp; if (c && c.secT_) c.showToast('Не так быстро, подожди ' + c.secT_(r.wait || 10)); }, 30);
  }

  var ERR_TEXT = {
    nick_taken: 'Этот ник уже занят, выбери другой',
    nick_tag: 'Тег в нике не нужен: он появится сам, когда вступишь в клан',
    nick_reserved: 'Такой ник занят для администрации',
    nick_rude: 'Такой ник не подойдёт, выбери другой',
    gid_taken: 'Этот WalkerX ID уже привязан к другому аккаунту',
    bad_nick: 'Ник: от 2 до 20 символов',
    bad_gid: 'ID: от 4 до 16 букв или цифр',
    bad_device: 'Выбери устройство',
    auth: 'Открой приложение заново через бота',
    not_subscribed: 'Сначала подпишись на канал и чат Clutch',
    network: 'Нет связи с сервером, попробуй ещё раз',
    cool: 'Слишком часто, подожди немного',
    banned: 'Аккаунт заблокирован'
  };

  // Kept between visits by the app: only what is worn. Coins, items, spins and the daily reward live on the server (econ).
  var PERSIST = ['fEq', 'bEq', 'tEq'];
  function pick(o) {
    var r = {};
    PERSIST.forEach(function (k) { if (o && o[k] !== undefined) r[k] = o[k]; });
    return r;
  }

  // Saved progress must fit the current shop: same list lengths, equipped item inside the list.
  function fitProgress(saved, init) {
    var out = {};
    PERSIST.forEach(function (k) {
      var v = saved[k], d = init[k];
      if (v === undefined || d === undefined) return;
      if (Array.isArray(d)) {
        if (!Array.isArray(v)) return;
        out[k] = d.map(function (x, i) {
          var y = v[i];
          if (y === undefined) return x;
          return typeof x === 'boolean' ? !!y : (typeof y === 'number' && isFinite(y) ? y : x);
        });
      } else if (typeof d === 'number' && typeof v === 'number' && isFinite(v)) out[k] = v;
    });
    if (out.tEq !== undefined) { var to = init.tOwn || []; if (!(out.tEq > 0 && to[out.tEq])) out.tEq = 0; }
    [['fEq', 'fOwn'], ['bEq', 'bOwn']].forEach(function (p) {
      var eq = out[p[0]], own = out[p[1]] || init[p[1]];
      if (eq === undefined || (p[0] === 'bEq' && eq >= 1000)) return; // 1000 + number = my animated banner, the server checks it
      if (eq < -1 || !own || eq >= own.length || (eq >= 0 && !own[eq])) out[p[0]] = -1;
    });
    if (out.bal !== undefined && out.bal < 0) out.bal = 0;
    return out;
  }

  var BOOT = { profile: null, progress: null, subs: null, me: null };

  /* ---------- live parties and lobbies: WebSocket to the Hub (src/live.ts) ---------- */
  // The server decides everything (party, lobby, accept, captains, draft, veto, room); every change comes as a
  // snapshot {t:'s', v} that the screen turns into its state (liveApply_). Actions go as {a, q, ...}: q numbers the
  // request (the reply {t:'r', q, ok, e} carries it back), id is a party or lobby id.
  var LIVE = { ws: null, seq: 0, wait: {}, tries: 0, timer: 0, ping: 0 };
  function liveUrl() { return (location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/api/live' + (SITE ? '' : '?init=' + encodeURIComponent(initData)); }
  function liveConnect() {
    if (!online || (LIVE.ws && LIVE.ws.readyState <= 1)) return;
    var ws;
    try { ws = new WebSocket(liveUrl()); } catch (e) { liveRetry(); return; }
    LIVE.ws = ws;
    ws.onopen = function () {
      LIVE.tries = 0;
      clearInterval(LIVE.ping);
      LIVE.ping = setInterval(function () { if (ws.readyState === 1) ws.send('{"a":"ping"}'); }, 25000);
    };
    ws.onmessage = function (ev) {
      var m;
      try { m = JSON.parse(ev.data); } catch (e) { return; }
      if (m.t === 'bye') { var bc = window.__clutch && window.__clutch.comp; if (bc) bc.loadMe_(); LIVE.tries = 5; ws.close(); return; } // banned: the ban screen comes at once
      if (m.t === 're') { var rc = window.__clutch && window.__clutch.comp; if (rc) rc.loadMe_(); return; } // something about me changed (a check, ELO back)
      if (m.t === 'tr') { if (window.ClutchTour) window.ClutchTour.poke(m.id, m.v); return; } // a tournament has changed
      if (m.t === 'say') { var sc = window.__clutch && window.__clutch.comp; if (sc && sc.state.phase === 5) sc.showToast(String(m.m || '')); return; } // party news: somebody left, a new leader
      if (m.t === 's') { var c = window.__clutch && window.__clutch.comp; if (c && c.liveApply_) c.liveApply_(m.v); return; }
      if ((m.t === 'r' || m.t === 'err') && m.q != null && LIVE.wait[m.q]) {
        var f = LIVE.wait[m.q]; delete LIVE.wait[m.q];
        f({ ok: m.t === 'r' && !!m.ok, e: m.e || null, w: m.w || 0, joined: m.joined || null });
      }
    };
    ws.onclose = function () {
      clearInterval(LIVE.ping);
      if (LIVE.ws === ws) LIVE.ws = null;
      Object.keys(LIVE.wait).forEach(function (id) { var f = LIVE.wait[id]; delete LIVE.wait[id]; f({ ok: false, e: 'network' }); });
      liveRetry();
    };
    ws.onerror = function () {};
  }
  function liveRetry() {
    clearTimeout(LIVE.timer);
    var d = Math.min(20000, 800 * Math.pow(2, LIVE.tries++));
    LIVE.timer = setTimeout(liveConnect, d);
  }
  function liveSend(o) {
    return new Promise(function (res) {
      var go = function () {
        var ws = LIVE.ws;
        if (!ws || ws.readyState !== 1) { res({ ok: false, e: 'network' }); return; }
        var id = ++LIVE.seq; o.q = id; LIVE.wait[id] = res;
        try { ws.send(JSON.stringify(o)); } catch (e) { delete LIVE.wait[id]; res({ ok: false, e: 'network' }); return; }
        setTimeout(function () { if (LIVE.wait[id]) { delete LIVE.wait[id]; res({ ok: false, e: 'network' }); } }, 10000);
      };
      if (LIVE.ws && LIVE.ws.readyState === 1) { go(); return; }
      liveConnect();
      var n = 0, iv = setInterval(function () { if ((LIVE.ws && LIVE.ws.readyState === 1) || ++n > 50) { clearInterval(iv); go(); } }, 100);
    });
  }
  // In Telegram every party and lobby is real (the canvas demo simulation stays for the design canvas only).
  if (online) window.__clutchLive = liveSend;
  // Connect once the player is on the main screen (also right after registration).
  if (online) setInterval(function () { var c = window.__clutch && window.__clutch.comp; if (!LIVE.ws && !LIVE.tries && c && c.state && c.state.phase === 5 && c.state.hstep >= 5) liveConnect(); }, 3000);
  // Role, notices, settings and punishments from /api/me, in the screen's state names.
  function meState(m) {
    if (!m) return {};
    var o = { role: m.role || null, perms: m.perms || [], unread: m.unread || 0 };
    if (m.prefs) o.prefs = m.prefs;
    var p = m.punish || {};
    o.ban = p.ban || null;
    o.mm = p.mm || null;
    o.warns = p.warns || 0;
    o.qw = p.qw || 0; // QUAL warnings
    o.ck = m.check ? Object.assign({}, m.check, { end: m.check.left ? Date.now() + m.check.left : 0 }) : null; // called for an anti-cheat check
    o.pend = m.pend || []; // my matches that wait for the registrars or for another screenshot
    // Paid gradient nick (always set, so the canvas demo values never leak into a real account).
    var pr = m.profile || {};
    o.myNc = pr.nc || ''; o.myNcSel = pr.ncSel || pr.nc || ''; o.myNcUntil = pr.ncUntil || 0;
    o.mySt = (pr.st && pr.st.vs) || '';
    o.myPt = m.pt || '';
    o.myPr = (pr.st && pr.st.pr) || 0; o.myPrNc = (pr.st && pr.st.nc) || ''; o.myYt = (pr.st && pr.st.y) || ''; o.myTt = (pr.st && pr.st.t) || '';
    // Clan: always set, so the canvas demo clans never show in a real account.
    var cl = m.clan || {};
    o.myClan = cl.clan || null; o.myClR = cl.role || ''; o.myClReq = cl.reqs || 0; o.clAsked = cl.asked || []; o.clInv = cl.invs || [];
    if (m.clanCfg) o.clCfg = m.clanCfg;
    o.lvBotsOn = !!m.liveBots;
    o.abI = m.ab ? m.ab.id : 0; o.abOff = m.ab ? m.ab.off : 0; // my animated banner; no uploads until
    // Achievements: done / total / ready to claim (the page loads the rest).
    o.achSum = m.ach || null;
    o.tour = m.tour || null; // the tournament that concerns me: the card on «Играть», the row in «Ещё»
    var e = m.econ;
    if (e) {
      o.bal = e.bal; o.spins = e.spins; o.spNx = e.spinIn ? Date.now() + e.spinIn : 0; o.freeOpen = e.freeOpen; o.fOwn = e.fOwn; o.bOwn = e.bOwn; o.sOwn = e.sOwn; o.bagL = e.inv || []; o.ckeys = e.keys || [e.freeOpen]; o.vch = e.vouch || {}; if (e.tOwn) o.tOwn = e.tOwn;
      if (e.daily) { o.claimed = !!e.daily.claimed; o.dayN = e.daily.n; }
    } else if (m.daily && m.daily === mskDay()) o.claimed = true;
    return o;
  }
  function mskDay() { return new Date(Date.now() + 3 * 3600000).toISOString().slice(0, 10); }
  var MATCH_KEY = 'clutch.match.v1';
  var MATCH_KEYS = ['mLive', 'M', 'tA', 'tB', 'caps', 'mMap', 'mId', 'mHost', 'mSid', 'cnV', 'cnMy', 'mCan', 'chat'];

  // State keys whose change slides a whole screen (tabs, Play, shop pages, friends, profile).
  var SLIDE_KEYS = ['tab', 'pl', 'plv', 'cs', 'fs', 'bs', 'fr', 'pf', 'co', 'free', 'pa', 'nk', 'sv', 'bag', 'pb', 'mv', 'ap', 'pe', 'thm', 'cln', 'cle', 'clc', 'clf', 'cli', 'ach', 'pts', 'mh', 'mz', 'mp', 'abO', 'tr'];
  // Telegram's own «Назад»: shown while there is a page to close or a main screen to go back from.
  var backOn = false, BB = tg && tg.BackButton;
  function backSync() {
    if (!BB) return;
    var c = window.__clutch && window.__clutch.comp;
    if (!c || !c.back_) return;
    var on = false;
    try { on = c.back_(true); } catch (e) {}
    if (on === backOn) return;
    backOn = on;
    tgCall(function () { if (on) BB.show(); else BB.hide(); });
  }
  if (BB) tgCall(function () { BB.onClick(function () { var c = window.__clutch && window.__clutch.comp; if (c && c.back_) c.back_(); }); });
  var fxTimer = 0, fxOn = false;
  // Pause the sparks, gradient nicks and SVG animations for the length of a slide, so the phone only moves the screen.
  function pauseFx(ms) {
    var root = document.documentElement;
    if (!fxOn) {
      fxOn = true;
      if (!root.classList.contains('fxpause')) { root.classList.add('fxpause'); root.dataset.fxmine = '1'; }
      try { appEl.querySelectorAll('svg').forEach(function (e) { if (e.pauseAnimations) e.pauseAnimations(); }); } catch (e) {}
    }
    clearTimeout(fxTimer);
    fxTimer = setTimeout(function () {
      fxOn = false;
      if (root.dataset.fxmine) { delete root.dataset.fxmine; root.classList.remove('fxpause'); }
      if (window.__clutch && window.__clutch.comp && window.__clutch.comp.state.opening) return;
      fxGuard();
    }, ms);
  }
  // Looping animations nobody can see (pages off the screen, hidden steps of the welcome screen,
  // closed dialogs) wait. Checked after every slide and every 1.5 s.
  var FX_SVG = null;
  function fxSeen(el) {
    for (var p = el; p && p !== appEl; p = p.parentElement) {
      if (p.__off) return false;
      var cs = getComputedStyle(p);
      if (cs.opacity === '0' || cs.visibility === 'hidden' || cs.display === 'none') return false;
    }
    return !!p;
  }
  function fxGuard() {
    if (document.hidden || fxOn) return;
    try {
      document.getAnimations().forEach(function (a) {
        var t = a.effect && a.effect.target;
        if (!t || !a.animationName || a.effect.getTiming().iterations !== Infinity) return;
        var seen = fxSeen(t);
        if (!seen && a.playState === 'running') { a.pause(); a.__fxg = 1; }
        else if (seen && a.__fxg && a.playState === 'paused') {
          a.__fxg = 0;
          if (getComputedStyle(t).animationPlayState.indexOf('paused') < 0) a.play(); // the page itself may keep it paused
        }
      });
      if (!FX_SVG) FX_SVG = Array.prototype.filter.call(appEl.querySelectorAll('svg'), function (e) { return e.querySelector('animate, animateTransform') && e.pauseAnimations; });
      var vh = window.innerHeight, vw = window.innerWidth;
      FX_SVG.forEach(function (e) {
        var r = e.getBoundingClientRect(), seen = r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw && fxSeen(e);
        if (seen) e.unpauseAnimations(); else e.pauseAnimations();
      });
    } catch (e) {}
  }
  setInterval(fxGuard, 1500);
  // Pages nobody can see must not keep their pictures in the phone's video memory: with 40+ pages alive the
  // Telegram WebView ran out of it (~350 MB) and left whole blocks of the open page undrawn (24.12).
  // Closed pages and dialogs, pages covered by an open one and the finished welcome steps get `data-pk`
  // (visibility: hidden, style.css). The mark goes on after the slide and comes off in the same frame
  // the page's style changes (MutationObserver runs before paint).
  var PK = null, pkT = 0, pkAt = 0;
  function pkPanels() {
    var top = [], main = window.__clutch.comp.cv.nextElementSibling;
    Array.prototype.forEach.call(main.children, function (e) { top.push(e); });
    Array.prototype.forEach.call(main.parentElement.children, function (e) { if (e !== main && e.tagName === 'DIV') top.push(e); });
    var steps = Array.prototype.slice.call(main.children[0].children).concat(Array.prototype.slice.call(main.children[0].querySelectorAll('.deck')));
    return { top: top, steps: steps };
  }
  function pkZ(e) { return Number(e.style.zIndex) || 0; }
  function pkOpen(e) { // a page that stands on the screen and hides what is under it
    if (!e.classList.contains('scr') || e.style.pointerEvents === 'none' || e.style.display === 'none') return false;
    if (PC.on && e.hasAttribute('data-m') && !document.documentElement.classList.contains('pcreg')) return false; // the desktop part draws these itself
    var m = /translateX\(\s*(-?[\d.]+)/.exec(e.style.transform);
    return !(m && Number(m[1])) && e.style.opacity !== '0';
  }
  function pkClosed(e) {
    if (e.style.pointerEvents !== 'none') return false;
    if (getComputedStyle(e).opacity === '0') return true;
    var W = window.innerWidth, H = window.innerHeight, out = function (x) { var r = x.getBoundingClientRect(); return r.right <= 1 || r.left >= W - 1 || r.bottom <= 1 || r.top >= H - 1 || !r.width || !r.height; };
    if (out(e)) return true;
    if (e.classList.contains('scr') || !e.children.length) return false;
    for (var i = 0; i < e.children.length; i++) if (getComputedStyle(e.children[i]).opacity !== '0' && !out(e.children[i])) return false; // a sheet: the shade and the box
    return true;
  }
  function pkSet(e, on) { if (on !== e.hasAttribute('data-pk')) { if (on) e.setAttribute('data-pk', ''); else e.removeAttribute('data-pk'); return true; } return false; }
  function pkCover() { var z = -1; PK.top.forEach(function (e) { if (pkOpen(e)) z = Math.max(z, pkZ(e)); }); return z; }
  function pkWake(list) { // synchronous: whatever may become visible comes back at once
    var woke = false, z = pkCover();
    list.forEach(function (m) { if (m.target.hasAttribute('data-pk')) woke = pkSet(m.target, false) || woke; });
    PK.top.forEach(function (e) { if (e.hasAttribute('data-pk') && e.style.pointerEvents !== 'none' && pkZ(e) >= z) woke = pkSet(e, false) || woke; });
    if (woke) fxGuardSoon();
    pkAt = performance.now(); clearTimeout(pkT); pkT = setTimeout(pkSweep, 900);
  }
  function pkSweep() {
    var c = window.__clutch && window.__clutch.comp;
    if (!PK || !c || performance.now() - pkAt < 850) return; // a slide may be running
    if (!PK.top[0].isConnected) { PK = null; pkStart(); return; } // the screen was mounted again
    var z = pkCover();
    PK.top.forEach(function (e) { pkSet(e, pkClosed(e) || (e.classList.contains('scr') && pkZ(e) < z)); });
    var done = c.state.phase === 5 && !c.state.opening;
    PK.steps.forEach(function (e) { pkSet(e, done && e.style.opacity === '0' && getComputedStyle(e).opacity === '0'); });
  }
  function pkStart() {
    if (PK || !window.MutationObserver) return;
    try {
      PK = pkPanels();
      var mo = new MutationObserver(pkWake);
      PK.top.concat(PK.steps).forEach(function (e) { mo.observe(e, { attributes: true, attributeFilter: ['style'] }); });
      setInterval(pkSweep, 3000); pkSweep();
    } catch (e) { PK = null; }
  }
  setTimeout(function w() { if (window.__clutch && window.__clutch.comp && window.__clutch.comp.cv) pkStart(); else setTimeout(w, 500); }, 3000);
  var fxSoon = 0;
  function fxGuardSoon() { clearTimeout(fxSoon); fxSoon = setTimeout(fxGuard, 120); }

  function extend(Base) {
    return class App extends Base {
      constructor(props) {
        super(props);
        // Real accounts: friends and the economy come from the server, not from the demo values.
        this.RU = {};
        if (online) this.state = Object.assign({}, this.state, { frL: [], rin: [], rout: [], rq: [], bagL: [], pend: [], blk: [], meR: BOOT.profile || null }, meState(BOOT.me));
        if (online && BOOT.progress) this.state = Object.assign({}, this.state, fitProgress(BOOT.progress, this.state));
        // Prices, chances and rewards set in the admin panel.
        if (online && BOOT.me && BOOT.me.cfg && this.cfgSet_) this.state = Object.assign({}, this.state, this.cfgSet_(BOOT.me.cfg));
        this.savedProg_ = JSON.stringify(pick(this.state));
        var origToProfile = this.toProfile;
        var self = this;
        if (online && typeof origToProfile === 'function') {
          this.toProfile = function () {
            var s = self.state;
            if (!s.nick || !s.nick.trim() || !s.gid || s.gid.length < 4 || !s.device) return origToProfile();
            if (self.regBusy_) return;
            self.regBusy_ = true;
            api('register', { nick: s.nick.trim(), gid: s.gid, device: s.device }).then(function (r) {
              self.regBusy_ = false;
              if (r && r.ok) { BOOT.profile = r.profile; self.setState({ meR: r.profile }); haptic('ok'); origToProfile(); return; }
              haptic('error');
              var er = r && r.error, t = ERR_TEXT[er] || 'Не получилось сохранить';
              // A bad nick or ID: the reason stays under its field until the player changes it.
              if (/^nick_|^bad_nick$/.test(er)) { self.setState({ rgE: { f: 'nick', v: s.nick.trim(), t: t } }); return; }
              if (er === 'gid_taken' || er === 'bad_gid') { self.setState({ rgE: { f: 'gid', v: s.gid, t: er === 'gid_taken' ? 'Этот ID уже у другого аккаунта' : t, own: er === 'gid_taken' } }); return; }
              self.showToast(t);
            });
          };
        }
      }
      loadReg_() {
        if (!online) return super.loadReg_();
        var p = BOOT.profile;
        return p ? { done: true, nick: p.nick, gid: p.gid, device: p.device, av: p.avatar || '' } : null;
      }
      saveReg_(o) {
        if (!online) return super.saveReg_(o);
        if (o && o.av) return api('avatar', { av: o.av });
      }
      setState(u, cb) {
        var prev = this.state;
        super.setState(u, cb);
        if (prev && SLIDE_KEYS.some(function (k) { return prev[k] !== this.state[k]; }, this)) pauseFx(700);
        if (this.state.claimed && !(prev && prev.claimed)) this.clDay_ = mskDay();
        backSync();
        // Live matches: the server sends «матч найден» / «матч готов» and posts the Ranked card itself.
        if (online && !window.__clutchLive && prev && !prev.acc && this.state.acc) api('notify/match', { phase: 'found' });
        if (online && !window.__clutchLive && prev && prev.plv !== 'match' && this.state.plv === 'match' && this.state.mLive && !this.restoring_) {
          var t = this.state, host = t.M && t.M[t.mHost], mp = this.PLM && this.PLM[t.mMap];
          // Ranked card for the public group and the «match ready» message with the same picture.
          var row = function (k, q) { var p = t.M[k] || []; return { nick: p[0], me: k === 0, cap: t.caps[q] === k, elo: p[3], kd: p[4], avg: p[5], wr: p[6] }; };
          api('match/start', { id: t.mId, map: mp ? mp[0] : '', host: host ? host[0] : '', sid: t.mSid,
            ct: (t.tA || []).map(function (k) { return row(k, 0); }), t: (t.tB || []).map(function (k) { return row(k, 1); }) });
        }
        if (prev && (prev.mLive !== this.state.mLive || prev.mCan !== this.state.mCan || prev.cnV !== this.state.cnV || prev.plv !== this.state.plv)) {
          this.saveMatch_();
          var locked = !!this.state.mLive && !this.state.mCan;
          if (tg && locked !== this.closeLock_) { this.closeLock_ = locked; tgCall(function () { if (locked) tg.enableClosingConfirmation(); else tg.disableClosingConfirmation(); }); }
          if (prev.mLive && !this.state.mLive) { var me = this; setTimeout(function () { me.loadMe_(); }, 1500); }
        }
        if (!online) return;
        var cur = JSON.stringify(pick(this.state));
        if (cur === this.savedProg_) return;
        var self = this;
        clearTimeout(this.progT_);
        this.progT_ = setTimeout(function () { self.flushProg_(); }, 1200);
      }
      flushProg_(keep) {
        var cur = JSON.stringify(pick(this.state));
        if (cur === this.savedProg_) return;
        this.savedProg_ = cur;
        var self = this, body = JSON.stringify({ progress: pick(this.state) });
        fetch('/api/progress', { method: 'POST', keepalive: !!keep, headers: auth({ 'Content-Type': 'application/json' }), body: body }).then(function (r) {
          if (r.status !== 429 || keep) return;
          // too often: what is worn now goes again when the server lets it
          self.savedProg_ = null; clearTimeout(self.progT_); self.progT_ = setTimeout(function () { self.flushProg_(); }, 12000);
        }).catch(function () {});
      }
      click() { haptic('light'); return super.click(); }

      srv_(path, body) {
        if (!online) return super.srv_(path, body);
        return api(path, body).then(function (r) {
          if (!r.ok && r.error === 'banned') { var c = window.__clutch && window.__clutch.comp; if (c) c.loadMe_(); }
          return r;
        });
      }
      /* ---------- animated banners: the converter is loaded when it is needed (web/src/anim.js) ---------- */
      abLib_() {
        if (!online) return null;
        if (window.__clutchAnim) return Promise.resolve(window.__clutchAnim);
        if (!this.abLibP_) {
          var self = this;
          this.abLibP_ = new Promise(function (res, rej) {
            var el = document.createElement('script'); el.src = window.CLUTCH_ANIM; el.async = true;
            el.onload = function () { if (window.__clutchAnim) res(window.__clutchAnim); else rej({ code: 'network' }); };
            el.onerror = function () { self.abLibP_ = null; el.remove(); rej({ code: 'network' }); };
            document.head.appendChild(el);
          });
        }
        return this.abLibP_;
      }
      abSend_(bytes, clan) {
        return fetch(clan ? '/api/clan/banner' : '/api/banner', { method: 'POST', headers: auth({ 'Content-Type': 'image/webp' }), body: bytes }).then(function (r) {
          return r.json().catch(function () { return { ok: false, error: 'http_' + r.status }; });
        }).catch(function () { return { ok: false, error: 'network' }; }).then(function (r) { coolSay(r, 'banner'); return r; });
      }
      openLink_(u) {
        if (tg && tg.openTelegramLink && /^https:\/\/t\.me\//.test(u)) tgCall(function () { tg.openTelegramLink(u); });
        else if (tg && tg.openLink && /^https:/.test(u)) tgCall(function () { tg.openLink(u); });
        else window.open(u, '_blank');
      }
      plCapStart_() {
        super.plCapStart_();
        if (!online || window.__clutchLive) return;
        var self = this;
        // Match numbers come from the server: 1, 2, 3… for everyone.
        api('match/new', {}).then(function (r) { if (r.ok && r.id) self.setState({ mId: r.id }); });
      }
      resSend_(p) {
        if (!online) return super.resSend_(p);
        return api('match/result', p).then(function (r) {
          if (!r.ok && r.error === 'already') return { ok: true }; // already with the registrars: just close the match
          if (!r.ok && !r.text) r.text = { network: 'Нет связи с сервером', not_registered: 'Сначала пройди регистрацию' }[r.error] || 'Не отправилось, попробуй ещё раз';
          return r;
        });
      }

      /* ---------- friends ---------- */
      takePlayers_(list) {
        var self = this;
        (list || []).forEach(function (p) { self.RU[p.key] = p; });
        return (list || []).map(function (p) { return p.key; });
      }
      loadFriends_() {
        if (!online || !BOOT.profile || this.frLoading_) return;
        var self = this;
        this.frLoading_ = true;
        api('friends').then(function (r) {
          self.frLoading_ = false;
          if (!r.ok) return;
          var before = self.state.rin.length;
          var ch = { frL: self.takePlayers_(r.friends), rin: self.takePlayers_(r.incoming), rout: self.takePlayers_(r.outgoing), blk: self.takePlayers_(r.blocked), inN: r.inAll || 0 };
          self.setState(ch);
          if (ch.rin.length > before && self.mountedOnce_) { haptic('ok'); self.beep(660, 990, 0.15, 0.05, 'triangle'); }
          self.mountedOnce_ = true;
        });
      }
      /* ---------- shop: Telegram Stars invoice ---------- */
      payStars_(link) {
        if (!online) return super.payStars_(link);
        if (SITE) return siteJs().then(function (S) { return S.pay(link, LASTORD, api); }, function () { return 'failed'; });
        return new Promise(function (res) {
          if (!tg || typeof tg.openInvoice !== 'function') { res('failed'); return; }
          try { tg.openInvoice(link, function (st) { if (st === 'paid') haptic('ok'); res(st); }); } catch (e) { res('failed'); }
        });
      }
      shRefresh_() { if (online) this.loadMe_(); }
      loadMe_() {
        if (!online || !BOOT.profile) return;
        var self = this;
        api('me?lite=1').then(function (r) {
          if (!r.ok || !r.profile) return;
          BOOT.profile = r.profile;
          var st = meState(r);
          // An answer asked for before «Забрать» must not bring the button back; after midnight the new day comes from the server.
          if (self.state.claimed && self.clDay_ === mskDay()) delete st.claimed;
          // A case, the wheel or a reveal is running: its own numbers finish first.
          var t = self.state;
          if (t.opening || t.spinning || t.rv) ['bal', 'spins', 'spNx', 'freeOpen', 'ckeys', 'vch', 'fOwn', 'bOwn', 'sOwn', 'bagL'].forEach(function (k) { delete st[k]; });
          if (r.cfg && self.cfgApply_) self.cfgApply_(r.cfg);
          // The staff took the animated banner off, or Premium ended: what was worn before it is back.
          if (t.bEq >= 1000 && !t.abO && r.progress && r.progress.bEq !== t.bEq) st.bEq = r.progress.bEq;
          if (r.profile.nick && r.profile.nick !== self.state.nick) { st.nick = r.profile.nick; st.nickT = r.profile.nick; }
          self.setState(Object.assign({ meR: r.profile }, st));
          if (self.ckSync_) self.ckSync_();
        });
      }
      /* ---------- the current match survives closing the app ---------- */
      saveMatch_() {
        var s = this.state;
        if (window.__clutchLive) return; // the server keeps live matches
        try {
          if (!s.mLive) { localStorage.removeItem(MATCH_KEY); return; }
          var o = {};
          MATCH_KEYS.forEach(function (k) { o[k] = s[k]; });
          o.mEnd = Date.now() + (s.mT || 0) * 1000;
          o.savedAt = Date.now();
          localStorage.setItem(MATCH_KEY, JSON.stringify(o));
        } catch (e) {}
      }
      restoreMatch_() {
        if (window.__clutchLive) return false; // the live snapshot reopens the match room
        var o = null;
        try { o = JSON.parse(localStorage.getItem(MATCH_KEY) || 'null'); } catch (e) { o = null; }
        if (!o || !o.mLive || Date.now() - o.savedAt > 6 * 3600 * 1000) return false;
        var up = Object.assign(this.closeAll(), { pl: true, plv: 'match' });
        MATCH_KEYS.forEach(function (k) { if (o[k] !== undefined) up[k] = o[k]; });
        up.mT = Math.max(0, Math.round((o.mEnd - Date.now()) / 1000));
        if (!this.state.lobs || !this.state.lobs.length) up.lobs = this.plMkLobs_();
        this.restoring_ = true;
        this.setState(up);
        this.restoring_ = false;
        var self = this;
        this.plIv_('mt', function () { var t = self.state; if (!t.mLive) { self.plStop_('mt'); return; } self.setState({ mT: Math.max(0, t.mT - 1) }); }, 1000);
        if (o.mCan) setTimeout(function () { if (self.state.mCan) self.plClose_('Матч закрыт · ELO не меняется'); }, 1500);
        return true;
      }
      frSearch_(q, s) {
        if (!online) return super.frSearch_(q, s);
        var self = this;
        return (s.rq || []).filter(function (r) { return s.frL.indexOf(r) < 0; }).map(function (r) { return self.frP_(r); });
      }
      frAct_(path, r, okText, apply) {
        var self = this;
        this.click();
        return api('friends/' + path, { key: r }).then(function (res) {
          if (!res.ok) {
            haptic('error');
            self.showToast({ friends_full: 'Список друзей полон', no_player: 'Игрок не найден', no_request: 'Заявка уже неактуальна', you_blocked: 'Ты заблокировал этого игрока, сначала разблокируй', closed_reqs: 'Игрок не принимает заявки', req_many: 'Много заявок за раз, попробуй позже', network: 'Нет связи с сервером' }[res.error] || 'Не получилось, попробуй ещё раз');
            self.loadFriends_();
            return;
          }
          apply(res);
          if (okText) self.showToast(typeof okText === 'function' ? okText(res) : okText);
        });
      }
      plFrAdd(r) {
        if (!online || String(r)[0] !== 'u') return super.plFrAdd(r);
        var s = this.state, self = this, nick = this.frP_(r).nick;
        if (s.frL.indexOf(r) >= 0 || s.rout.indexOf(r) >= 0) return;
        this.frAct_('add', r, function (res) { return res.state === 'friends' ? nick + ' теперь в друзьях' : 'Заявка отправлена ' + nick; }, function (res) {
          var t = self.state;
          if (res.state === 'friends') self.setState({ frL: t.frL.concat([r]), rin: t.rin.filter(function (x) { return x !== r; }) });
          else { self.setState({ rout: t.rout.concat([r]) }); self.beep(660, 990, 0.15, 0.05, 'triangle'); haptic('ok'); }
        });
      }
      plFrAcc(r) {
        if (!online || String(r)[0] !== 'u') return super.plFrAcc(r);
        var self = this, nick = this.frP_(r).nick;
        this.frAct_('accept', r, nick + ' теперь в друзьях', function () {
          var t = self.state; haptic('ok'); self.beep(660, 990, 0.15, 0.05, 'triangle');
          self.setState({ rin: t.rin.filter(function (x) { return x !== r; }), frL: t.frL.indexOf(r) >= 0 ? t.frL : t.frL.concat([r]) });
        });
      }
      plFrDec(r) {
        if (!online || String(r)[0] !== 'u') return super.plFrDec(r);
        var self = this;
        this.frAct_('decline', r, 'Заявка отклонена', function () { self.setState({ rin: self.state.rin.filter(function (x) { return x !== r; }) }); });
      }
      plFrCancel(r) {
        if (!online || String(r)[0] !== 'u') return super.plFrCancel(r);
        var self = this;
        this.frAct_('cancel', r, 'Заявка отменена', function () { self.setState({ rout: self.state.rout.filter(function (x) { return x !== r; }) }); });
      }
      plFrDel(r) {
        if (!online || String(r)[0] !== 'u') return super.plFrDel(r);
        var self = this, nick = this.frP_(r).nick;
        this.frAct_('remove', r, nick + ' удалён из друзей', function () { self.setState({ frL: self.state.frL.filter(function (x) { return x !== r; }) }); });
      }
      sbFetch_() {
        if (!online) return super.sbFetch_();
        return api('subs').then(function (r) { if (!r.ok) throw new Error(r.error); return r.subs; });
      }
      sbLink_(i) {
        if (!online) return super.sbLink_(i);
        var url = this.SBL[i];
        if (tg && tg.openTelegramLink) tgCall(function () { tg.openTelegramLink(url); });
        else window.open(url, '_blank');
      }
      sbApply_(r, silent) {
        var before = this.state.sbS;
        super.sbApply_(r, silent);
        if (r[0] && r[1] && !(before[0] && before[1])) haptic('ok');
        else if (!silent && !(r[0] && r[1])) haptic('error');
      }
      componentDidMount() {
        var self = this, again = !!window.__clutchMounted;
        // A theme switch mounts the screen again with the old state: keep the tab and skip the intro.
        if (again) this.startEmbers(); else super.componentDidMount();
        window.__clutchMounted = true;
        var cur = function () { return (window.__clutch && window.__clutch.comp) || self; };
        // Pages and lists off the screen (other tabs, closed pages) keep their looping animations paused.
        if (!again && 'IntersectionObserver' in window) {
          try {
            // A flag, not a class: toggling a class on a page would restyle every element in it.
            var io = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.__off = !e.isIntersecting; }); fxGuardSoon(); });
            appEl.querySelectorAll('.scr').forEach(function (el) { io.observe(el); });
          } catch (e) {}
        }
        if (online) {
          // Search runs on the server as the player types.
          var origQ = this.plFrQ;
          this.plFrQ = function (e) {
            origQ(e);
            var q = String((e && e.target && e.target.value) || '').trim();
            clearTimeout(self.frQT_);
            if (q.replace(/^#/, '').length < 2) { self.setState({ rq: [] }); return; }
            self.frQT_ = setTimeout(function () {
              api('search?q=' + encodeURIComponent(q)).then(function (r) {
                if (r.ok && String(self.state.frQ || '').trim() === q) self.setState({ rq: self.takePlayers_(r.players) });
              });
            }, 280);
          };
          var origOpen = this.plFrOpen;
          this.plFrOpen = function () { origOpen(); self.loadFriends_(); };
          if (again) { this.forceUpdate(); return; } // a colour change: everything below is already running
          this.loadFriends_();
          // Friends list, requests and "online" status refresh every 25 s while the app is open.
          setInterval(function () { if (!document.hidden) cur().loadFriends_(); }, 25000);
          setInterval(function () { if (!document.hidden) cur().loadMe_(); }, 30000);
          this.forceUpdate();
        }
        if (again) return;
        document.addEventListener('visibilitychange', function () {
          var c = cur();
          if (document.hidden) c.flushProg_(true);
          else { if (c.state.sb) c.sbCheck(true); c.loadFriends_(); c.loadMe_(); if (online) liveConnect(); }
        });
        if (tg) tgCall(function () { tg.onEvent('activated', function () { var c = cur(); if (c.state.sb) c.sbCheck(true); }); });
        if (online && BOOT.subs) {
          var both = BOOT.subs[0] && BOOT.subs[1];
          if (both) this.setState({ sbS: BOOT.subs.slice(), sbOk: true });
          else if (BOOT.profile) setTimeout(function () { self.sbOpen(''); }, 2600); // left the channel or chat: ask again
        }
        // Unfinished match: open it again as soon as the main screen is ready.
        var tries = 0;
        var waitMain = setInterval(function () {
          self = cur();
          var st = self.state;
          if (++tries > 40) { clearInterval(waitMain); return; }
          if (st.phase !== 5 || st.hstep < 5) return;
          clearInterval(waitMain);
          if (self.ckSync_) self.ckSync_();
          if (!st.mLive && self.restoreMatch_()) self.showToast('Матч ещё идёт — отправь скрин или отмените игру');
          if (online) liveConnect();
          trStart();
        }, 500);
      }
    };
  }

  /* ---------- boot ---------- */
  // No connection or a server that does not answer: the message, «ПОВТОРИТЬ» and tries of its own (3, 6, 12, 20… s).
  var bootEl = document.getElementById('boot'), bootBtn = null, bootT = 0, bootN = 0, bootBusy = false;
  function bootMsg(t, retry) {
    document.getElementById('bootMsg').textContent = t || '';
    if (retry && !bootBtn) {
      bootBtn = document.createElement('button');
      bootBtn.type = 'button'; bootBtn.id = 'bootGo'; bootBtn.textContent = 'ПОВТОРИТЬ';
      bootBtn.onclick = function () { haptic('light'); bootN = 0; boot(); };
      bootEl.appendChild(bootBtn);
    }
    if (bootBtn) bootBtn.hidden = !retry;
  }
  function bootFail(t) {
    bootBusy = false;
    bootMsg(t, true);
    clearTimeout(bootT);
    if (bootN < 8) bootT = setTimeout(boot, [3000, 6000, 12000, 20000][Math.min(3, bootN++)]);
  }
  window.addEventListener('online', function () { if (bootEl.isConnected && bootBtn && !bootBtn.hidden) boot(); });
  // On a bad connection a request can hang for minutes: 20 s is enough to say so.
  function within(p, ms) { return new Promise(function (res, rej) { var t = setTimeout(function () { rej(new Error('timeout')); }, ms); p.then(function (v) { clearTimeout(t); res(v); }, function (e) { clearTimeout(t); rej(e); }); }); }
  function loadScreen() {
    if (RAW) return Promise.resolve(RAW);
    return fetch(window.CLUTCH_SCREEN || 'screen.html').then(function (r) {
      if (!r.ok) throw new Error('screen ' + r.status);
      return r.text();
    }).then(function (t) { RAW = t; return t; });
  }

  /** Nobody is logged in: the login page (site.js), then the start again. */
  function siteLogin() {
    siteJs().then(function (S) { bootBusy = false; bootEl.style.display = 'none'; S.login(function () { bootEl.style.display = ''; boot(); }); }, function () { bootFail('Не удалось загрузить страницу входа. Проверь интернет.'); });
  }

  function boot() {
    if (bootBusy) return;
    bootBusy = true;
    clearTimeout(bootT);
    bootMsg(bootBtn ? 'Подключаемся…' : '');
    var meP = online ? api('me') : Promise.resolve({ ok: true, offline: true });
    within(Promise.all([loadScreen(), meP]), 20000).then(function (res) {
      var me = res[1] || {};
      if (online && !me.ok) {
        if (me.error === 'auth' && SITE) { var tat = trAt(); if (tat && !TR.p) trGuest(tat); else siteLogin(); return; }
        if (me.error === 'auth') { bootMsg('Сессия устарела. Закрой приложение и открой его снова через бота.'); return; }
        if (me.error === 'no_token') { bootMsg('Сервер ещё не настроен: добавь секрет BOT_TOKEN в Cloudflare.'); return; }
        bootFail(me.error === 'network' ? 'Нет связи с сервером. Проверь интернет.' : me.error === 'cool' ? 'Слишком много запросов. Подключимся сами через пару секунд.' : 'Сервер не отвечает (' + (me.error || '?') + ').');
        return;
      }
      if (window.__clutch) return;
      BOOT.profile = me.profile || null;
      BOOT.progress = me.progress || null;
      BOOT.subs = me.subs || null;
      BOOT.me = me;
      bootMsg('');
      try {
        curTheme = online ? themeOf(me) : 0;
        tcApply(curTheme);
        paintStage(curTheme);
        var screen = window.DCRuntime.load(RAW);
        window.__clutch = window.DCRuntime.mount(appEl, screen, { extend: extend, onError: showError, after: function () { if (PC.on && PC.api) PC.api.render(); trUnder(); } });
        if (PC.on) pcStart();
      } catch (e) {
        bootMsg('Приложение не открылось. Закрой его и открой снова.');
        showError(e);
        return;
      }
      bootEl.classList.add('gone');
      setTimeout(function () { bootEl.remove(); }, 400);
    }, function () { bootFail('Не удалось загрузить приложение. Проверь интернет.'); });
  }
  boot();
})();
