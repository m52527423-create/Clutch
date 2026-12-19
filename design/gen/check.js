class DCLogic{};
class Component extends DCLogic {
setCv = (el) => { this.cv = el; };
startEmbers() {
  const cv = this.cv; if (!cv) return;
  const W = 390, H = 844, dpr = window.devicePixelRatio || 1;
  cv.width = W * dpr; cv.height = H * dpr;
  const ctx = cv.getContext('2d'); ctx.scale(dpr, dpr);
  const mk = (y) => ({ x: Math.random() * W, y: y ?? Math.random() * H, r: 0.6 + Math.random() * 1.1, v: 0.25 + Math.random() * 0.55, d: Math.random() * 6.28, a: 0.35 + Math.random() * 0.5 });
  this.ps = Array.from({ length: 34 }, () => mk());
  const draw = (t) => {
    ctx.clearRect(0, 0, W, H);
    for (const p of this.ps) {
      const fl = p.a * (0.7 + 0.3 * Math.sin(t / 300 + p.d));
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283);
      ctx.fillStyle = 'rgba(255,' + (90 + Math.round(p.r * 30)) + ',20,' + fl + ')';
      ctx.shadowColor = 'rgba(255,85,0,0.9)'; ctx.shadowBlur = 6; ctx.fill();
    }
  };
  const step = (t) => {
    for (const p of this.ps) {
      p.y -= p.v; p.x += Math.sin(t / 1400 + p.d) * 0.25;
      if (p.y < -10) Object.assign(p, mk(H + 10));
    }
    draw(t); this.raf = requestAnimationFrame(step);
  };
  this.mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  this.apply = () => { cancelAnimationFrame(this.raf); if (this.mq.matches) draw(0); else this.raf = requestAnimationFrame(step); };
  this.mq.addEventListener('change', this.apply); this.apply();
}
stopEmbers() { cancelAnimationFrame(this.raf); if (this.mq) this.mq.removeEventListener('change', this.apply); }

data = [{"n": "1", "title": "Аккаунты", "icon": "user", "items": [{"n": "1.1", "text": "Администрация вправе менять правила и подбирать наказание по тяжести нарушения. Средства за донат-услуги при блокировке не возвращаются.", "pen": "", "hasPen": false, "color": "#A8A8AE", "bg": "rgba(255,255,255,0.06)", "tag": "ИНФО"}, {"n": "1.2", "text": "Игровой ID и ник в боте должны совпадать с данными в игре. Нельзя копировать ники администрации и верифицированных игроков.", "pen": "Смена ника, мут до 24 ч, warn", "hasPen": true, "color": "#FF8A3D", "bg": "rgba(255,122,51,0.14)", "tag": "WARN"}, {"n": "1.3", "text": "Запрещено передавать или продавать Telegram-аккаунт, играть с чужого профиля и обходить блокировку с других аккаунтов.", "pen": "Бан", "hasPen": true, "color": "#FF4D4D", "bg": "rgba(255,77,77,0.14)", "tag": "БАН"}, {"n": "1.4", "text": "В нике и аватарке не должно быть оскорблений, рекламы, 18+ и запрещённой символики.", "pen": "Мут 24 ч + warn", "hasPen": true, "color": "#FF8A3D", "bg": "rgba(255,122,51,0.14)", "tag": "WARN"}, {"n": "1.5", "text": "Перенос данных с одного аккаунта на другой не делается.", "pen": "", "hasPen": false, "color": "#A8A8AE", "bg": "rgba(255,255,255,0.06)", "tag": "ИНФО"}]}, {"n": "2", "title": "Устройства и ПО", "icon": "device", "items": [{"n": "2.1", "text": "Игроки с ПК играют только с официального PC-билда игры.", "pen": "", "hasPen": false, "color": "#A8A8AE", "bg": "rgba(255,255,255,0.06)", "tag": "ИНФО"}, {"n": "2.2", "text": "Запрещены любые эмуляторы — это грубое нарушение.", "pen": "Перманентный бан на проекте и в игре", "hasPen": true, "color": "#FF4D4D", "bg": "rgba(255,77,77,0.14)", "tag": "БАН"}, {"n": "2.3", "text": "Запрещено использовать, хранить и распространять читы, макросы, Jitter, NetWing (Clumsy), любое ПО для нечестного преимущества и багоюз.", "pen": "Бан", "hasPen": true, "color": "#FF4D4D", "bg": "rgba(255,77,77,0.14)", "tag": "БАН"}, {"n": "2.4", "text": "Запрещено играть в пати с читером и покрывать нарушителей.", "pen": "Бан", "hasPen": true, "color": "#FF4D4D", "bg": "rgba(255,77,77,0.14)", "tag": "БАН"}, {"n": "2.5", "text": "Запрещено отказываться или уходить от проверки устройства администрацией: игнор, отказ показать соцсети или ЛС по требованию.", "pen": "Бан", "hasPen": true, "color": "#FF4D4D", "bg": "rgba(255,77,77,0.14)", "tag": "БАН"}, {"n": "2.6", "text": "Запрещены рут-права на устройстве.", "pen": "Бан", "hasPen": true, "color": "#FF4D4D", "bg": "rgba(255,77,77,0.14)", "tag": "БАН"}]}, {"n": "3", "title": "Лобби и матч", "icon": "match", "items": [{"n": "3.1", "text": "Хост создаёт лобби с соревновательными настройками и приглашает всех за 5 минут. Игроки заходят вовремя.", "pen": "Мут 24 ч хосту или не зашедшему", "hasPen": true, "color": "#FFC53D", "bg": "rgba(255,197,61,0.12)", "tag": "МУТ"}, {"n": "3.2", "text": "Запрещены додж матча, подмена игроков и игра не за свою сторону.", "pen": "Мут 24 ч + warn", "hasPen": true, "color": "#FF8A3D", "bg": "rgba(255,122,51,0.14)", "tag": "WARN"}, {"n": "3.3", "text": "Запрещено руинить: урон по своим, АФК 3+ раунда, слив инфы в общий чат.", "pen": "Мут 24 ч + warn", "hasPen": true, "color": "#FF8A3D", "bg": "rgba(255,122,51,0.14)", "tag": "WARN"}, {"n": "3.4", "text": "Пинг выше 150 три раунда подряд или вылет на 3+ раунда без доказательств — нарушение. Присутствие на финальном скриншоте обязательно.", "pen": "Счёт аннулируется (0:13), мут", "hasPen": true, "color": "#FFC53D", "bg": "rgba(255,197,61,0.12)", "tag": "МУТ"}, {"n": "3.5", "text": "Рехост можно запросить до 3-го раунда, не больше 2 раз за матч.", "pen": "Отказ в рехосте — отмена матча", "hasPen": true, "color": "#A8A8AE", "bg": "rgba(255,255,255,0.06)", "tag": "ИНФО"}, {"n": "3.6", "text": "Формат матча — только MR12: до 13 побед, максимум 25 раундов. Иначе результат не засчитывается.", "pen": "Мут 24 ч + warn", "hasPen": true, "color": "#FF8A3D", "bg": "rgba(255,122,51,0.14)", "tag": "WARN"}]}, {"n": "4", "title": "Проверки", "icon": "check", "items": [{"n": "4.1", "text": "ССМС: по запросу («игрок ссмс 1:0») игрок с телефона присылает скриншот игры и вкладок строго на красном таймере. 1 раз за игру и ещё 1 раз после перезахода.", "pen": "От мута до бана", "hasPen": true, "color": "#FF4D4D", "bg": "rgba(255,77,77,0.14)", "tag": "БАН"}, {"n": "4.2", "text": "Рек: по запросу («игрок рек 1:0») игрок с ПК записывает 1 раунд через Nvidia ShadowPlay.", "pen": "От мута до бана", "hasPen": true, "color": "#FF4D4D", "bg": "rgba(255,77,77,0.14)", "tag": "БАН"}, {"n": "4.3", "text": "Отказ от ССМС или река приравнивается к нарушению.", "pen": "От мута до бана", "hasPen": true, "color": "#FF4D4D", "bg": "rgba(255,77,77,0.14)", "tag": "БАН"}]}, {"n": "5", "title": "Поведение", "icon": "chat", "items": [{"n": "5.1", "text": "Запрещены оскорбления (в том числе завуалированные про родных), расизм, сексизм, угрозы и травля игроков и администрации.", "pen": "От мута 24 ч + warn до перманентного бана", "hasPen": true, "color": "#FF4D4D", "bg": "rgba(255,77,77,0.14)", "tag": "БАН"}, {"n": "5.2", "text": "Запрещено вводить администрацию в заблуждение и загружать поддельные фото и материалы в результаты.", "pen": "Мут 24 ч, за подделку результатов — бан", "hasPen": true, "color": "#FF4D4D", "bg": "rgba(255,77,77,0.14)", "tag": "БАН"}, {"n": "5.3", "text": "Запрещён деанон: фото, телефон, адрес любого человека без его согласия.", "pen": "Бан", "hasPen": true, "color": "#FF4D4D", "bg": "rgba(255,77,77,0.14)", "tag": "БАН"}, {"n": "5.4", "text": "Запрещены реклама, продажа услуг, скам и «взятки» за снятие жалоб.", "pen": "Мут 24 ч / бан", "hasPen": true, "color": "#FF4D4D", "bg": "rgba(255,77,77,0.14)", "tag": "БАН"}, {"n": "5.5", "text": "Запрещена покупка, продажа и обмен Clutch Coins на игровую голду.", "pen": "Бан обоих участников и обнуление Clutch Coins", "hasPen": true, "color": "#FF4D4D", "bg": "rgba(255,77,77,0.14)", "tag": "БАН"}, {"n": "5.6", "text": "Запрещено оскорблять администрацию проекта.", "pen": "На усмотрение администрации", "hasPen": true, "color": "#FFC53D", "bg": "rgba(255,197,61,0.12)", "tag": "МУТ"}]}, {"n": "6", "title": "Qualification League", "icon": "trophy", "items": [{"n": "6.1", "text": "Игроки лиги ведут запись экрана или дают чёткие скриншоты по регламенту (счёт до вылета, скрин переподключения) в любой спорной ситуации.", "pen": "", "hasPen": false, "color": "#A8A8AE", "bg": "rgba(255,255,255,0.06)", "tag": "ИНФО"}, {"n": "6.2", "text": "Нельзя менять ник до подтверждения результатов (48 часов).", "pen": "", "hasPen": false, "color": "#A8A8AE", "bg": "rgba(255,255,255,0.06)", "tag": "ИНФО"}, {"n": "6.3", "text": "Заряд устройства — ответственность игрока. Выключившийся телефон не оправдание.", "pen": "", "hasPen": false, "color": "#A8A8AE", "bg": "rgba(255,255,255,0.06)", "tag": "ИНФО"}, {"n": "6.4", "text": "После бана карт все игроки лобби заходят в голосовой канал Discord по ссылке от бота.", "pen": "", "hasPen": false, "color": "#A8A8AE", "bg": "rgba(255,255,255,0.06)", "tag": "ИНФО"}, {"n": "6.5", "text": "За нарушения в лиге выдаётся qualification warn. На 3/3 роль квалификации снимается.", "pen": "3/3 warn — снятие роли", "hasPen": true, "color": "#FF8A3D", "bg": "rgba(255,122,51,0.14)", "tag": "WARN"}]}];
INTRO = 'Перед игрой — ознакомься с правилами проекта';
FORMSUB = 'Последний шаг — привяжи игровой аккаунт';
FLY = [[-170,-150,-45],[-70,-230,30],[30,-200,-35],[80,190,40],[170,-110,50],[150,210,-30]];
state = { phase: 0, step: 0, fstep: 0, pstep: 0, idx: 0, accepted: false, introT: '', introDone: false, formT: '', nick: '', gid: '', device: '', nickT: '', hstep: 0, toastText: '', avUrl: '', pop: false, copied: false, toast: false };
timers = [];
ivs = {};
calm() { return !!(this.mq && this.mq.matches); }
later_(fn, ms) { this.timers.push(setTimeout(fn, this.calm() ? 0 : ms)); }
componentDidMount() { this.startEmbers(); }
componentWillUnmount() { this.stopEmbers(); this.timers.forEach(clearTimeout); Object.values(this.ivs).forEach(clearInterval); if (this.ac) this.ac.close(); }
audio() { try { if (!this.ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; this.ac = new A(); } if (this.ac.state === 'suspended') this.ac.resume(); return this.ac; } catch (e) { return null; } }
beep(f1, f2, dur, vol, type) { const ac = this.audio(); if (!ac) return; try { const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + dur + 0.02); } catch (e) {} }
click() { this.beep(1500, 600, 0.06, 0.09, 'triangle'); this.beep(190, 80, 0.09, 0.14, 'sine'); }
tick() { const ac = this.audio(); if (!ac) return; try { const t = ac.currentTime, len = Math.floor(ac.sampleRate * 0.014), buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); src.buffer = buf; f.type = 'bandpass'; f.frequency.value = 1500 + Math.random() * 400; f.Q.value = 0.8; g.gain.value = 0.28; src.connect(f); f.connect(g); g.connect(ac.destination); src.start(t); } catch (e) {} this.beep(150, 70, 0.03, 0.06, 'sine'); }
whoosh() { const ac = this.audio(); if (!ac) return; try { const t = ac.currentTime, len = Math.floor(ac.sampleRate * 0.5), buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1; const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = buf; f.type = 'bandpass'; f.Q.value = 1.2; f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(2600, t + 0.45); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.12, t + 0.12); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5); s.connect(f); f.connect(g); g.connect(ac.destination); s.start(t); s.stop(t + 0.52); } catch (e) {} }
typeInto(key, text, speed, done) {
  clearInterval(this.ivs[key]);
  if (this.calm()) { this.setState({ [key]: text }); if (done) done(); return; }
  let n = 0; this.setState({ [key]: '' });
  this.ivs[key] = setInterval(() => { n++; this.setState({ [key]: text.slice(0, n) }); if (text[n - 1] !== ' ') this.tick(); if (n >= text.length) { clearInterval(this.ivs[key]); if (done) done(); } }, speed);
}
clickSnd = () => this.click();
start = () => { this.click(); this.setState({ phase: 1 }); this.later_(() => this.typeInto('introT', this.INTRO, 40, () => this.setState({ introDone: true })), 500); };
open = () => { this.click(); this.whoosh(); this.setState({ phase: 2, step: 0 }); [[1, 700], [2, 900], [3, 1080], [4, 1250], [5, 1450], [6, 2150]].forEach(([s, ms]) => this.later_(() => { this.setState({ step: s }); if (s === 5) this.whoosh(); }, ms)); };
go = (d) => { const i = Math.max(0, Math.min(this.data.length - 1, this.state.idx + d)); if (i !== this.state.idx) { this.click(); this.whoosh(); } this.setState({ idx: i }); };
prev = () => this.go(-1);
next = () => this.go(1);
ts = (e) => { this.tx = e.touches[0].clientX; };
te = (e) => { const dx = e.changedTouches[0].clientX - (this.tx ?? 0); if (dx < -50) this.go(1); if (dx > 50) this.go(-1); };
toggleAccept = () => { this.click(); this.setState({ accepted: !this.state.accepted }); };
toForm = () => { if (!this.state.accepted) return; this.click(); this.whoosh(); this.setState({ phase: 3, fstep: 0 }); [[1, 450], [2, 700], [3, 820], [4, 940], [5, 1060], [6, 1200]].forEach(([s, ms]) => this.later_(() => this.setState({ fstep: s }), ms)); this.later_(() => this.typeInto('formT', this.FORMSUB, 32), 600); };
pickMob = () => { this.click(); this.setState({ device: 'mobile' }); };
pickPc = () => { this.click(); this.setState({ device: 'pc' }); };
onNick = (e) => { this.setState({ nick: e.target.value.slice(0, 20) }); this.tick(); };
onGid = (e) => { this.setState({ gid: e.target.value.replace(/\D/g, '').slice(0, 12) }); this.tick(); };
toProfile = () => { const s = this.state; if (!s.nick.trim() || s.gid.length < 4 || !s.device) return; this.click(); this.whoosh(); this.setState({ phase: 4, pstep: 0, nickT: '', toast: false }); [[1, 300], [2, 450], [3, 700]].forEach(([k, ms]) => this.later_(() => this.setState({ pstep: k }), ms)); this.later_(() => { this.setState({ pop: true }); this.later_(() => this.setState({ pop: false }), 260); }, 750); this.later_(() => this.typeInto('nickT', s.nick.trim(), 70, () => { this.setState({ pstep: 4 }); this.later_(() => this.setState({ pstep: 5 }), 250); this.later_(() => this.setState({ pstep: 6 }), 420); }), 850); };
editAcc = () => { this.click(); this.whoosh(); this.setState({ phase: 3, fstep: 6, toast: false }); };
copyId = () => { this.click(); try { navigator.clipboard.writeText(this.state.gid); } catch (e) {} this.setState({ copied: true }); this.later_(() => this.setState({ copied: false }), 1500); };
onFile = (e) => { const f = e.target.files && e.target.files[0]; if (!f) return; const url = URL.createObjectURL(f); this.click(); this.setState({ avUrl: url, pop: true }); this.later_(() => this.setState({ pop: false }), 280); };
showToast(t) { this.setState({ toast: true, toastText: t }); clearTimeout(this.tt); this.tt = setTimeout(() => this.setState({ toast: false }), 2200); }
later = () => { this.click(); this.whoosh(); this.setState({ phase: 5, hstep: 0 }); [[1, 150], [2, 380], [3, 500], [4, 620], [5, 280]].forEach(([k, ms]) => this.later_(() => this.setState({ hstep: Math.max(this.state.hstep, k) }), ms)); };
tabClick = () => { this.click(); this.showToast('Этот раздел скоро будет'); };
playClick = () => { this.click(); this.whoosh(); this.showToast('Дальше — поиск матча'); };
renderVals() {
  const s = this.state, { phase, step, fstep, pstep, idx, accepted } = s;
  const built = phase >= 2, dealt = phase === 2 && step >= 5, gone = phase >= 3, last = idx === this.data.length - 1;
  const on = (v) => v ? 1 : 0;
  const slide = (show, past) => show ? 'translateY(0px)' : (past ? 'translateY(-18px)' : 'translateY(22px)');
  const letters = 'CLUTCH'.split('').map((ch, i) => { const f = this.FLY[i]; return { ch, tf: built ? `translate(${f[0]}px, ${f[1]}px) rotate(${f[2]}deg) scale(0.4)` : 'none', op: built ? 0 : 1, blur: built ? '6px' : '0px', delay: built ? (i * 0.04) + 's' : '0s' }; });
  const cards = this.data.map((c, k) => {
    const d = k - idx; let tf, op, z, blur = '0px', delay = '0s';
    if (gone) { tf = `translateY(-130%) rotate(${k * 5 - 12}deg) scale(0.85)`; op = 0; z = 10 - k; delay = (k * 0.04) + 's'; }
    else if (!dealt) { tf = `translateY(110%) rotate(${8 - k * 3}deg) scale(0.9)`; op = 0; z = 10 - k; }
    else if (d < 0) { tf = 'translateX(-125%) rotate(-16deg) rotateY(25deg)'; op = 0; z = 20; blur = '4px'; }
    else if (d === 0) { tf = 'none'; op = 1; z = 15; }
    else { const m = Math.min(d, 2); tf = `translateY(${m * 14}px) scale(${1 - m * 0.05})`; op = d > 2 ? 0 : 1 - m * 0.35; z = 15 - d; blur = '1px'; }
    if (dealt && step === 5 && idx === 0) delay = ((this.data.length - k) * 0.06) + 's';
    const cur = dealt && d === 0;
    const items = c.items.map((r, i) => ({ ...r, op: cur ? 1 : 0, y: cur ? '0px' : '14px', delay: cur ? (0.28 + i * 0.07) + 's' : '0s' }));
    return { ...c, items, tf, op, z, blur, delay, pe: cur ? 'auto' : 'none', hidden: !cur, border: d === 0 ? 'rgba(255,85,0,0.45)' : 'rgba(255,255,255,0.08)' };
  });
  const tState = (show, past) => ({ op: on(show), x: show ? '0px' : (past ? '-40px' : '40px') });
  const titles = [
    { title: 'Правила', sub: 'Действуют с 19.12.2026 · прочитай перед стартом', caret: 'none', ...tState(phase === 2 && step >= 3, phase > 2) },
    { title: 'Игровой аккаунт', sub: s.formT, caret: phase === 3 && s.formT.length < this.FORMSUB.length ? 'inline' : 'none', ...tState(phase === 3 && fstep >= 1, phase > 3) },
    { title: 'Твой профиль', sub: 'Аккаунт создан — добро пожаловать в Clutch Faceit', caret: 'none', ...tState(phase === 4 && pstep >= 1, phase > 4) }
  ];
  const fShow = (n) => phase === 3 && fstep >= n;
  const formOk = s.nick.trim().length > 0 && s.gid.length >= 4 && !!s.device;
  const pShow = (n) => phase === 4 && pstep >= n;
  const pS = (n) => pShow(n) || phase === 5;
  const hShow = (n) => phase === 5 && s.hstep >= n;
  const hasAv = !!s.avUrl;
  return {
    setCv: this.setCv,
    glowOp: built ? 0 : 1, glowSc: built ? 0.2 : 1,
    lgX: built ? '24px' : '120px', lgY: built ? '28px' : '150px', lgS: built ? '34px' : '150px',
    plateSc: built && step >= 1 || phase > 2 ? 1 : 0, plateRot: built && step >= 1 || phase > 2 ? '0deg' : '-90deg', plateOp: built && step >= 1 || phase > 2 ? 1 : 0,
    letters, faceSc: built ? 0 : 1, faceOp: built ? 0 : 1,
    tagOp: on(phase === 0), tagY: phase === 0 ? '0px' : '-14px', tagBlur: phase === 0 ? '0px' : '6px',
    introT: s.introT, caretShow: phase === 1 ? 'inline' : 'none', typeOp: on(phase === 1), typeY: phase >= 2 ? '-30px' : '0px',
    btnLabel: phase === 0 ? 'НАЧАТЬ' : 'ОЗНАКОМИТЬСЯ', mainAct: phase === 0 ? this.start : this.open, mainOff: phase >= 2 || (phase === 1 && !s.introDone),
    btnOp: on(phase === 0 || (phase === 1 && s.introDone)), btnY: phase === 0 || (phase === 1 && s.introDone) ? '0px' : '24px', btnSc: phase >= 2 ? 0.9 : 1, btnPe: phase === 0 || (phase === 1 && s.introDone) ? 'auto' : 'none',
    hdOp: on(built && (step >= 2 || phase > 2)), hdX: built && (step >= 2 || phase > 2) ? '0px' : '-16px',
    titles,
    barsOp: on(phase === 2), bars: this.data.map((_, k) => ({ c: k <= idx ? '#FF5500' : 'rgba(255,255,255,0.14)', sc: phase === 2 && step >= 4 ? 1 : 0, delay: step === 4 ? (k * 0.06) + 's' : '0s' })),
    cards, deckPe: phase === 2 ? 'auto' : 'none',
    ctlOp: on(phase === 2 && step >= 6), ctlTf: slide(phase === 2 && step >= 6, false), ctlPe: phase === 2 && step >= 6 ? 'auto' : 'none',
    notLast: !last, isLast: last, prev: this.prev, next: this.next, ts: this.ts, te: this.te,
    accepted, locked: !accepted, toggleAccept: this.toggleAccept, toForm: this.toForm, acBg: accepted ? '#FF5500' : '#2A2A2E', acColor: accepted ? '#0B0B0C' : '#6E6E75',
    formPe: phase === 3 ? 'auto' : 'none',
    f1Op: on(fShow(2)), f1Tf: slide(fShow(2), phase > 3), f2Op: on(fShow(3)), f2Tf: slide(fShow(3), phase > 3), fdOp: on(fShow(4)), fdTf: slide(fShow(4), phase > 3), f3Op: on(fShow(5)), f3Tf: slide(fShow(5), phase > 3),
    f4Op: on(fShow(6)), f4Tf: slide(fShow(6), phase > 3), f4Pe: fShow(6) ? 'auto' : 'none',
    mobOn: s.device === 'mobile', mobBd: s.device === 'mobile' ? '#FF5500' : 'rgba(255,255,255,0.12)', mobBg: s.device === 'mobile' ? 'rgba(255,85,0,0.14)' : '#141416', mobFg: s.device === 'mobile' ? '#FFFFFF' : '#A8A8AE', pcOn: s.device === 'pc', pcBd: s.device === 'pc' ? '#FF5500' : 'rgba(255,255,255,0.12)', pcBg: s.device === 'pc' ? 'rgba(255,85,0,0.14)' : '#141416', pcFg: s.device === 'pc' ? '#FFFFFF' : '#A8A8AE', pickMob: this.pickMob, pickPc: this.pickPc, isPc: s.device === 'pc', isMob: s.device !== 'pc',
    nick: s.nick, gid: s.gid, onNick: this.onNick, onGid: this.onGid, toProfile: this.toProfile, formLocked: !formOk, fBg: formOk ? '#FF5500' : '#2A2A2E', fColor: formOk ? '#0B0B0C' : '#6E6E75',
    p1Op: on(pS(2)), p1Tf: phase === 5 ? 'translateY(-96px) scale(1)' : (pShow(2) ? 'translateY(0px) scale(1)' : 'translateY(30px) scale(0.85)'), cardGlow: pShow(3) ? 0.22 : 0, profPe: phase >= 4 ? 'auto' : 'none', p3Pe: pShow(6) ? 'auto' : 'none',
    avSc: s.pop ? 1.1 : (pS(3) ? 1 : 0.4), badgeSc: pS(4) ? 1 : 0.3, hasAv, noAv: !hasAv, avUrl: s.avUrl,
    nickT: s.nickT, nickCaret: phase === 4 && pstep < 4 ? 'inline' : 'none', metaOp: on(pS(4)), copyId: this.copyId, copiedOp: on(s.copied), editAcc: this.editAcc,
    p2Op: on(pShow(5)), p2Tf: slide(pShow(5), false), p3Op: on(pShow(6)), p3Tf: slide(pShow(6), false),
    avTitle: hasAv ? 'Отличная аватарка!' : 'Добавь аватарку', avText: hasAv ? 'Так тебя сразу узнают в лобби и в рейтинге' : 'С фото тебя узнают в лобби и в рейтинге. Можно сделать позже в профиле',
    upLabel: hasAv ? 'СМЕНИТЬ ФОТО' : 'ЗАГРУЗИТЬ АВАТАРКУ', laterLabel: hasAv ? 'ПРОДОЛЖИТЬ' : 'ПОЗЖЕ', onFile: this.onFile, later: this.later, clickSnd: this.clickSnd,
    toastOp: on(s.toast), toastY: s.toast ? '0px' : '20px', toastText: s.toastText || 'Готово',
    homePe: phase === 5 ? 'auto' : 'none', tabClick: this.tabClick, playClick: this.playClick,
    hIcOp: on(hShow(1)), hIcTf: slide(hShow(1), false), h1Op: on(hShow(2)), h1Tf: slide(hShow(2), false), h2Op: on(hShow(3)), h2Tf: slide(hShow(3), false), h3Op: on(hShow(4)), h3Tf: slide(hShow(4), false),
    navTf: hShow(5) ? 'translateY(0%)' : 'translateY(115%)'
  };
}
}
;const c=new Component();console.log(Object.keys(c.renderVals()).length)