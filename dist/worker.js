var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// src/hub.ts
import { DurableObject } from "cloudflare:workers";

// src/telegram.ts
var enc = new TextEncoder();
async function hmac(key, data) {
  const k = await crypto.subtle.importKey("raw", key, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return crypto.subtle.sign("HMAC", k, enc.encode(data));
}
__name(hmac, "hmac");
function hex(buf) {
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
__name(hex, "hex");
async function sha256Hex(s) {
  return hex(await crypto.subtle.digest("SHA-256", enc.encode(s)));
}
__name(sha256Hex, "sha256Hex");
function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
__name(safeEqual, "safeEqual");
async function checkInitData(initData, botToken, maxAgeSec = 7 * 24 * 3600) {
  if (!initData || !botToken) return null;
  const params = new URLSearchParams(initData);
  const hash = params.get("hash");
  if (!hash) return null;
  const pairs = [];
  params.forEach((v, k) => {
    if (k !== "hash") pairs.push(k + "=" + v);
  });
  pairs.sort();
  const secret = await hmac(enc.encode("WebAppData"), botToken);
  const calc = hex(await hmac(secret, pairs.join("\n")));
  if (!safeEqual(calc, hash)) return null;
  const authDate = Number(params.get("auth_date") || 0);
  if (!authDate || Date.now() / 1e3 - authDate > maxAgeSec) return null;
  try {
    const user = JSON.parse(params.get("user") || "null");
    if (!user || typeof user.id !== "number") return null;
    return user;
  } catch {
    return null;
  }
}
__name(checkInitData, "checkInitData");
async function webhookSecret(botToken) {
  return (await sha256Hex("clutch-webhook:" + botToken)).slice(0, 48);
}
__name(webhookSecret, "webhookSecret");
async function botApi(token, method, body) {
  let r;
  try {
    r = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
  } catch (e) {
    return { ok: false, description: "network: " + String(e) };
  }
  try {
    return await r.json();
  } catch {
    return { ok: false, description: "HTTP " + r.status };
  }
}
__name(botApi, "botApi");
async function botApiForm(token, method, fields, file) {
  const form = new FormData();
  for (const [k, v] of Object.entries(fields)) form.append(k, v);
  if (file) form.append(file.field, new Blob([file.data], { type: file.type }), file.name);
  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/${method}`, { method: "POST", body: form });
    return await r.json();
  } catch (e) {
    return { ok: false, description: "network: " + String(e) };
  }
}
__name(botApiForm, "botApiForm");

// src/botui.ts
var esc = /* @__PURE__ */ __name((s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]), "esc");
var E = {
  logo: ["5251232538864668189", "\u26A1"],
  wave: ["5472055112702629499", "\u{1F44B}"],
  down: ["5470177992950946662", "\u{1F447}"],
  right: ["5471978009449731768", "\u{1F449}"],
  target: ["5310278924616356636", "\u{1F3AF}"],
  game: ["5309950797704865693", "\u{1F3AE}"],
  shield: ["5017108172138087141", "\u{1F6E1}"],
  rocket: ["5837194806798848080", "\u{1F680}"],
  trophy: ["5312315739842026755", "\u{1F3C6}"],
  swords: ["5408935401442267103", "\u2694\uFE0F"],
  timer: ["5458640241915084025", "\u23F1\uFE0F"],
  hourglass: ["5451732530048802485", "\u23F3"],
  warn: ["5447644880824181073", "\u26A0\uFE0F"],
  no: ["5467587238613252216", "\u274C"],
  yes: ["5206607081334906820", "\u2705"],
  user: ["5373012449597335010", "\u{1F464}"],
  support: ["5201662526005195587", "\u{1F3A7}"],
  chart: ["5231200819986047254", "\u{1F4CA}"],
  calendar: ["5274055917766202507", "\u{1F5D3}"],
  link: ["5271604874419647061", "\u{1F517}"],
  vote: ["5350387571199319521", "\u{1F5F3}"]
};
var em = /* @__PURE__ */ __name((k) => `<tg-emoji emoji-id="${E[k][0]}">${E[k][1]}</tg-emoji>`, "em");
var plain = /* @__PURE__ */ __name((html) => html.replace(/<tg-emoji emoji-id="\d+">([^<]*)<\/tg-emoji>/g, "$1"), "plain");
function appUrl(host) {
  return "https://" + host + "/";
}
__name(appUrl, "appUrl");
function msk(ts) {
  const d = new Date(ts + 3 * 36e5);
  const p = /* @__PURE__ */ __name((n) => String(n).padStart(2, "0"), "p");
  return `${p(d.getUTCDate())}.${p(d.getUTCMonth() + 1)} ${p(d.getUTCHours())}:${p(d.getUTCMinutes())} \u041C\u0421\u041A`;
}
__name(msk, "msk");
async function dm(token, host, chatId, html, button) {
  const kb = /* @__PURE__ */ __name((withIcon) => button ? { inline_keyboard: [[{ text: button.text, web_app: { url: appUrl(host) }, ...withIcon && button.icon ? { icon_custom_emoji_id: E[button.icon][0] } : {} }]] } : void 0, "kb");
  const body = { chat_id: chatId, text: html, parse_mode: "HTML", link_preview_options: { is_disabled: true }, reply_markup: kb(true) };
  const r = await botApi(token, "sendMessage", body);
  if (r.ok) return true;
  if (/blocked|deactivated|chat not found/i.test(r.description || "")) return false;
  const r2 = await botApi(token, "sendMessage", { ...body, text: plain(html), reply_markup: kb(false) });
  return !!r2.ok;
}
__name(dm, "dm");
var PUNISH_NAME = {
  warn: "\u041F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435",
  mm: "\u0411\u0430\u043D \u043F\u043E\u0438\u0441\u043A\u0430 \u043C\u0430\u0442\u0447\u0435\u0439",
  ban: "\u0411\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0430 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430"
};
function termText(until, type) {
  if (type === "warn") return "\u0431\u0435\u0441\u0441\u0440\u043E\u0447\u043D\u043E (\u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u0432 \u0438\u0441\u0442\u043E\u0440\u0438\u0438)";
  if (!until) return "\u043D\u0430\u0432\u0441\u0435\u0433\u0434\u0430";
  const left = until - Date.now();
  const h = Math.round(left / 36e5);
  const span = h < 24 ? `${Math.max(1, h)} \u0447` : `${Math.round(h / 24)} \u0434`;
  return `\u0434\u043E ${msk(until)} (${span})`;
}
__name(termText, "termText");

// src/hub.ts
var MAX_AVATAR = 22e4;
var MAX_PROGRESS = 4e3;
var ONLINE_MS = 3 * 6e4;
var MAX_FRIENDS = 100;
function nickKey(n) {
  return n.normalize("NFKC").toLowerCase();
}
__name(nickKey, "nickKey");
function cleanNick(raw) {
  if (typeof raw !== "string") return null;
  const n = raw.normalize("NFKC").replace(/\s+/g, " ").trim();
  const len = [...n].length;
  if (len < 2 || len > 20) return null;
  if (/[\u0000-\u001f\u007f<>]/.test(n)) return null;
  return n;
}
__name(cleanNick, "cleanNick");
function cleanGid(raw) {
  if (typeof raw !== "string") return null;
  const g = raw.normalize("NFKC").trim();
  return /^[\p{L}\p{N}]{4,16}$/u.test(g) ? g : null;
}
__name(cleanGid, "cleanGid");
function cleanProgress(raw) {
  if (!raw || typeof raw !== "object") return null;
  const p = raw;
  const out = {};
  const int = /* @__PURE__ */ __name((v, lo, hi) => typeof v === "number" && Number.isFinite(v) ? Math.max(lo, Math.min(hi, Math.round(v))) : void 0, "int");
  const arr = /* @__PURE__ */ __name((v, max, bool) => Array.isArray(v) && v.length <= max ? v.map((x) => bool ? !!x : int(x, 0, 1e6) ?? 0) : void 0, "arr");
  const set = /* @__PURE__ */ __name((k, v) => {
    if (v !== void 0) out[k] = v;
  }, "set");
  set("bal", int(p.bal, 0, 1e9));
  set("sOwn", arr(p.sOwn, 32, false));
  set("fOwn", arr(p.fOwn, 64, true));
  set("bOwn", arr(p.bOwn, 64, true));
  set("fEq", int(p.fEq, -1, 63));
  set("bEq", int(p.bEq, -1, 63));
  set("freeOpen", int(p.freeOpen, 0, 1e3));
  set("spins", int(p.spins, 0, 1e3));
  return out;
}
__name(cleanProgress, "cleanProgress");
var Hub = class extends DurableObject {
  static {
    __name(this, "Hub");
  }
  sql;
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    ctx.blockConcurrencyWhile(async () => this.migrate());
  }
  migrate() {
    this.sql.exec(`CREATE TABLE IF NOT EXISTS players (
      tg_id INTEGER PRIMARY KEY,
      nick TEXT NOT NULL,
      nick_key TEXT NOT NULL UNIQUE,
      gid TEXT NOT NULL,
      gid_key TEXT NOT NULL UNIQUE,
      device TEXT NOT NULL,
      avatar TEXT,
      progress TEXT,
      tg_username TEXT,
      tg_name TEXT,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL,
      seen_at INTEGER NOT NULL
    )`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS bot_users (
      tg_id INTEGER PRIMARY KEY,
      username TEXT,
      name TEXT,
      started_at INTEGER NOT NULL,
      last_at INTEGER NOT NULL
    )`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS friends (
      a INTEGER NOT NULL,
      b INTEGER NOT NULL,
      created_at INTEGER NOT NULL,
      PRIMARY KEY (a, b)
    )`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS friend_reqs (
      from_id INTEGER NOT NULL,
      to_id INTEGER NOT NULL,
      created_at INTEGER NOT NULL,
      PRIMARY KEY (from_id, to_id)
    )`);
    this.sql.exec("CREATE INDEX IF NOT EXISTS friend_reqs_to ON friend_reqs (to_id)");
    this.sql.exec(`CREATE TABLE IF NOT EXISTS settings (
      k TEXT PRIMARY KEY,
      v TEXT NOT NULL
    )`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS match_reports (
      match_id INTEGER NOT NULL,
      tg_id INTEGER NOT NULL,
      topic_id INTEGER,
      created_at INTEGER NOT NULL,
      PRIMARY KEY (match_id, tg_id)
    )`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS client_errors (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      tg_id INTEGER,
      msg TEXT,
      build TEXT,
      ua TEXT,
      at INTEGER NOT NULL
    )`);
    const cols = new Set(this.sql.exec("PRAGMA table_info(players)").toArray().map((c) => String(c.name)));
    for (const [c, def] of [["elo", "1000"], ["played", "0"], ["wins", "0"], ["kills", "0"], ["assists", "0"], ["deaths", "0"]])
      if (!cols.has(c)) this.sql.exec(`ALTER TABLE players ADD COLUMN ${c} INTEGER NOT NULL DEFAULT ${def}`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS matches (
      id INTEGER PRIMARY KEY,
      chat TEXT NOT NULL,
      topic INTEGER NOT NULL,
      msg INTEGER NOT NULL,
      caption TEXT NOT NULL,
      roster TEXT NOT NULL,
      map TEXT,
      file_id TEXT,
      status TEXT NOT NULL,
      taker INTEGER,
      taker_name TEXT,
      tmpl_msg INTEGER,
      stats TEXT,
      winner TEXT,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    )`);
    this.sql.exec("CREATE INDEX IF NOT EXISTS matches_topic ON matches (chat, topic)");
    for (const [c, def] of [["prefs", "TEXT"], ["ref_by", "INTEGER"], ["daily_at", "TEXT"]])
      if (!cols.has(c)) this.sql.exec(`ALTER TABLE players ADD COLUMN ${c} ${def}`);
    const bcols = new Set(this.sql.exec("PRAGMA table_info(bot_users)").toArray().map((c) => String(c.name)));
    if (!bcols.has("ref")) this.sql.exec("ALTER TABLE bot_users ADD COLUMN ref INTEGER");
    this.sql.exec(`CREATE TABLE IF NOT EXISTS roles (tg_id INTEGER PRIMARY KEY, role TEXT NOT NULL, by INTEGER, at INTEGER NOT NULL)`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS punishments (
      id INTEGER PRIMARY KEY AUTOINCREMENT, tg_id INTEGER NOT NULL, type TEXT NOT NULL, reason TEXT NOT NULL,
      until INTEGER, by INTEGER, by_nick TEXT, at INTEGER NOT NULL, lifted_at INTEGER, lifted_by TEXT)`);
    this.sql.exec("CREATE INDEX IF NOT EXISTS punish_tg ON punishments (tg_id)");
    this.sql.exec(`CREATE TABLE IF NOT EXISTS notifs (
      id INTEGER PRIMARY KEY AUTOINCREMENT, tg_id INTEGER NOT NULL, kind TEXT NOT NULL, title TEXT NOT NULL, body TEXT, at INTEGER NOT NULL, read INTEGER NOT NULL DEFAULT 0)`);
    this.sql.exec("CREATE INDEX IF NOT EXISTS notifs_tg ON notifs (tg_id, id)");
    this.sql.exec(`CREATE TABLE IF NOT EXISTS tickets (
      id INTEGER PRIMARY KEY AUTOINCREMENT, tg_id INTEGER NOT NULL, topic TEXT NOT NULL, match_id INTEGER, status TEXT NOT NULL, at INTEGER NOT NULL, updated INTEGER NOT NULL)`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS ticket_msgs (
      id INTEGER PRIMARY KEY AUTOINCREMENT, ticket_id INTEGER NOT NULL, tg_id INTEGER NOT NULL, staff INTEGER NOT NULL, text TEXT NOT NULL, at INTEGER NOT NULL)`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS admin_log (
      id INTEGER PRIMARY KEY AUTOINCREMENT, by INTEGER NOT NULL, by_nick TEXT, action TEXT NOT NULL, target INTEGER, details TEXT, at INTEGER NOT NULL)`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS elo_log (
      match_id INTEGER NOT NULL,
      tg_id INTEGER NOT NULL,
      win INTEGER NOT NULL,
      k INTEGER NOT NULL,
      a INTEGER NOT NULL,
      d INTEGER NOT NULL,
      before INTEGER NOT NULL,
      after INTEGER NOT NULL,
      created_at INTEGER NOT NULL,
      PRIMARY KEY (match_id, tg_id)
    )`);
  }
  row(tgId) {
    const rows = this.sql.exec("SELECT * FROM players WHERE tg_id = ?", tgId).toArray();
    return rows[0] ?? null;
  }
  profileOf(r) {
    return {
      nick: String(r.nick),
      gid: String(r.gid),
      device: r.device === "pc" ? "pc" : "mobile",
      avatar: r.avatar ?? null,
      createdAt: Number(r.created_at),
      elo: Number(r.elo ?? 1e3),
      played: Number(r.played ?? 0),
      wins: Number(r.wins ?? 0),
      kills: Number(r.kills ?? 0),
      deaths: Number(r.deaths ?? 0),
      assists: Number(r.assists ?? 0),
      hist: this.hist(Number(r.tg_id)),
      ...this.rankOf(Number(r.elo ?? 1e3), Number(r.played ?? 0))
    };
  }
  rankOf(elo, played) {
    const ranked = Number(this.sql.exec("SELECT COUNT(*) AS n FROM players WHERE played >= 10").one().n);
    if (played < 10) return { rank: null, ranked, toNext: null };
    const above = this.sql.exec("SELECT COUNT(*) AS n, MIN(elo) AS next FROM players WHERE played >= 10 AND elo > ?", elo).one();
    return { rank: Number(above.n) + 1, ranked, toNext: above.next == null ? null : Number(above.next) - elo };
  }
  hist(tgId) {
    return this.sql.exec(`SELECT l.match_id, l.win, l.k, l.a, l.d, l.before, l.after, l.created_at, m.map
      FROM elo_log l LEFT JOIN matches m ON m.id = l.match_id WHERE l.tg_id = ? ORDER BY l.created_at DESC LIMIT 10`, tgId).toArray().map((x) => ({ id: Number(x.match_id), map: String(x.map ?? ""), win: !!Number(x.win), k: Number(x.k), a: Number(x.a), d: Number(x.d), before: Number(x.before), after: Number(x.after), at: Number(x.created_at) }));
  }
  async me(user) {
    const r = this.row(user.id);
    if (!r) return { ok: true, profile: null, progress: null };
    this.sql.exec(
      "UPDATE players SET seen_at = ?, tg_username = ?, tg_name = ? WHERE tg_id = ?",
      Date.now(),
      user.username ?? null,
      tgName(user),
      user.id
    );
    let progress = null;
    try {
      progress = r.progress ? JSON.parse(String(r.progress)) : null;
    } catch {
      progress = null;
    }
    return { ok: true, profile: this.profileOf(r), progress, unread: this.unread(user.id), prefs: await this.prefsOf(user.id), daily: String(r.daily_at ?? ""), punish: await this.activePunish(user.id), role: await this.roleOf(user.id) };
  }
  async register(user, body) {
    const nick = cleanNick(body.nick);
    if (!nick) return { ok: false, error: "bad_nick" };
    const gid = cleanGid(body.gid);
    if (!gid) return { ok: false, error: "bad_gid" };
    const device = body.device === "pc" ? "pc" : body.device === "mobile" ? "mobile" : null;
    if (!device) return { ok: false, error: "bad_device" };
    const nk = nickKey(nick), gk = gid.toLowerCase();
    if (this.sql.exec("SELECT 1 FROM players WHERE nick_key = ? AND tg_id != ?", nk, user.id).toArray().length)
      return { ok: false, error: "nick_taken" };
    if (this.sql.exec("SELECT 1 FROM players WHERE gid_key = ? AND tg_id != ?", gk, user.id).toArray().length)
      return { ok: false, error: "gid_taken" };
    const now = Date.now();
    this.sql.exec(
      `INSERT INTO players (tg_id, nick, nick_key, gid, gid_key, device, tg_username, tg_name, created_at, updated_at, seen_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(tg_id) DO UPDATE SET nick = excluded.nick, nick_key = excluded.nick_key, gid = excluded.gid,
         gid_key = excluded.gid_key, device = excluded.device, tg_username = excluded.tg_username,
         tg_name = excluded.tg_name, updated_at = excluded.updated_at, seen_at = excluded.seen_at`,
      user.id,
      nick,
      nk,
      gid,
      gk,
      device,
      user.username ?? null,
      tgName(user),
      now,
      now,
      now
    );
    const ref = this.sql.exec("SELECT ref FROM bot_users WHERE tg_id = ?", user.id).toArray()[0];
    if (ref && ref.ref != null && Number(ref.ref) !== user.id && this.row(Number(ref.ref)))
      this.sql.exec("UPDATE players SET ref_by = COALESCE(ref_by, ?) WHERE tg_id = ?", Number(ref.ref), user.id);
    return { ok: true, profile: this.profileOf(this.row(user.id)) };
  }
  async setAvatar(user, av) {
    if (typeof av !== "string" || !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(av) || av.length > MAX_AVATAR)
      return { ok: false, error: "bad_avatar" };
    if (!this.row(user.id)) return { ok: false, error: "not_registered" };
    this.sql.exec("UPDATE players SET avatar = ?, updated_at = ? WHERE tg_id = ?", av, Date.now(), user.id);
    return { ok: true };
  }
  async setProgress(user, raw) {
    const p = cleanProgress(raw);
    if (!p) return { ok: false, error: "bad_progress" };
    const json3 = JSON.stringify(p);
    if (json3.length > MAX_PROGRESS) return { ok: false, error: "bad_progress" };
    if (!this.row(user.id)) return { ok: false, error: "not_registered" };
    this.sql.exec("UPDATE players SET progress = ?, updated_at = ? WHERE tg_id = ?", json3, Date.now(), user.id);
    return { ok: true };
  }
  async botSeen(user) {
    const now = Date.now();
    this.sql.exec(
      `INSERT INTO bot_users (tg_id, username, name, started_at, last_at) VALUES (?, ?, ?, ?, ?)
       ON CONFLICT(tg_id) DO UPDATE SET username = excluded.username, name = excluded.name, last_at = excluded.last_at`,
      user.id,
      user.username ?? null,
      tgName(user),
      now,
      now
    );
  }
  async logError(tgId, msg, build, ua) {
    this.sql.exec(
      "INSERT INTO client_errors (tg_id, msg, build, ua, at) VALUES (?, ?, ?, ?, ?)",
      tgId,
      msg.slice(0, 600),
      build.slice(0, 40),
      ua.slice(0, 200),
      Date.now()
    );
    this.sql.exec("DELETE FROM client_errors WHERE id <= (SELECT MAX(id) - 300 FROM client_errors)");
  }
  /* ---------- friends ---------- */
  pub(r) {
    let prog = {};
    try {
      prog = r.progress ? JSON.parse(String(r.progress)) : {};
    } catch {
      prog = {};
    }
    const seen = Number(r.seen_at);
    return {
      key: "u" + r.tg_id,
      nick: String(r.nick),
      gid: String(r.gid),
      device: r.device === "pc" ? "pc" : "mobile",
      av: !!r.avatar,
      fEq: typeof prog.fEq === "number" ? prog.fEq : -1,
      bEq: typeof prog.bEq === "number" ? prog.bEq : -1,
      online: Date.now() - seen < ONLINE_MS,
      seen,
      elo: Number(r.elo ?? 1e3),
      played: Number(r.played ?? 0),
      wins: Number(r.wins ?? 0),
      kd: kdOf(Number(r.kills ?? 0), Number(r.deaths ?? 0))
    };
  }
  players(ids) {
    if (!ids.length) return [];
    const rows = this.sql.exec(`SELECT tg_id, nick, gid, device, avatar IS NOT NULL AS avatar, progress, seen_at, elo, played, wins, kills, deaths FROM players WHERE tg_id IN (${ids.map(() => "?").join(",")})`, ...ids).toArray();
    return rows.map((r) => this.pub(r));
  }
  async ping(user) {
    this.sql.exec("UPDATE players SET seen_at = ? WHERE tg_id = ?", Date.now(), user.id);
  }
  async friends(user) {
    if (!this.row(user.id)) return { ok: false, error: "not_registered" };
    this.sql.exec("UPDATE players SET seen_at = ? WHERE tg_id = ?", Date.now(), user.id);
    const col = /* @__PURE__ */ __name((q) => this.sql.exec(q, user.id).toArray().map((r) => Number(r.id)), "col");
    return {
      ok: true,
      friends: this.players(col("SELECT b AS id FROM friends WHERE a = ?")),
      incoming: this.players(col("SELECT from_id AS id FROM friend_reqs WHERE to_id = ? ORDER BY created_at DESC")),
      outgoing: this.players(col("SELECT to_id AS id FROM friend_reqs WHERE from_id = ?"))
    };
  }
  async search(user, raw) {
    const q = String(raw || "").normalize("NFKC").trim().replace(/^#/, "").toLowerCase().slice(0, 24);
    if (q.length < 2) return { ok: true, players: [] };
    const like = q.replace(/[\\%_]/g, (c) => "\\" + c);
    const rows = this.sql.exec(
      `SELECT tg_id, nick, gid, device, avatar IS NOT NULL AS avatar, progress, seen_at, elo, played, wins, kills, deaths FROM players
       WHERE tg_id != ? AND (gid_key = ? OR gid_key LIKE ? ESCAPE '\\' OR nick_key LIKE ? ESCAPE '\\')
       ORDER BY (gid_key = ?) DESC, (nick_key = ?) DESC, (nick_key LIKE ? ESCAPE '\\') DESC, seen_at DESC LIMIT 8`,
      user.id,
      q,
      like + "%",
      "%" + like + "%",
      q,
      q,
      like + "%"
    ).toArray();
    return { ok: true, players: rows.map((r) => this.pub(r)) };
  }
  targetOf(key) {
    const id = Number(String(key || "").replace(/^u/, ""));
    return Number.isSafeInteger(id) && id > 0 ? id : null;
  }
  /** Sends a request, or makes friends at once if the other side already asked. */
  async friendAdd(user, key) {
    const me = this.row(user.id), to = this.targetOf(key);
    if (!me) return { ok: false, error: "not_registered" };
    if (!to || to === user.id || !this.row(to)) return { ok: false, error: "no_player" };
    if (this.sql.exec("SELECT 1 FROM friends WHERE a = ? AND b = ?", user.id, to).toArray().length) return { ok: true, state: "friends" };
    if (this.sql.exec("SELECT 1 FROM friend_reqs WHERE from_id = ? AND to_id = ?", to, user.id).toArray().length) {
      this.makeFriends(user.id, to);
      return { ok: true, state: "friends" };
    }
    if (Number(this.sql.exec("SELECT COUNT(*) AS n FROM friends WHERE a = ?", user.id).one().n) >= MAX_FRIENDS) return { ok: false, error: "friends_full" };
    const fresh = !this.sql.exec("SELECT 1 FROM friend_reqs WHERE from_id = ? AND to_id = ?", user.id, to).toArray().length;
    this.sql.exec("INSERT OR IGNORE INTO friend_reqs (from_id, to_id, created_at) VALUES (?, ?, ?)", user.id, to, Date.now());
    return { ok: true, state: "sent", notify: fresh ? { tgId: to, nick: String(me.nick) } : void 0 };
  }
  makeFriends(a, b) {
    const now = Date.now();
    this.sql.exec("DELETE FROM friend_reqs WHERE (from_id = ? AND to_id = ?) OR (from_id = ? AND to_id = ?)", a, b, b, a);
    this.sql.exec("INSERT OR IGNORE INTO friends (a, b, created_at) VALUES (?, ?, ?)", a, b, now);
    this.sql.exec("INSERT OR IGNORE INTO friends (a, b, created_at) VALUES (?, ?, ?)", b, a, now);
  }
  async friendAccept(user, key) {
    const from = this.targetOf(key), me = this.row(user.id);
    if (!from || !me) return { ok: false, error: "no_player" };
    if (!this.sql.exec("SELECT 1 FROM friend_reqs WHERE from_id = ? AND to_id = ?", from, user.id).toArray().length) return { ok: false, error: "no_request" };
    this.makeFriends(user.id, from);
    return { ok: true, notify: { tgId: from, nick: String(me.nick) } };
  }
  async friendDecline(user, key) {
    const from = this.targetOf(key);
    if (!from) return { ok: false, error: "no_player" };
    this.sql.exec("DELETE FROM friend_reqs WHERE from_id = ? AND to_id = ?", from, user.id);
    return { ok: true };
  }
  async friendCancel(user, key) {
    const to = this.targetOf(key);
    if (!to) return { ok: false, error: "no_player" };
    this.sql.exec("DELETE FROM friend_reqs WHERE from_id = ? AND to_id = ?", user.id, to);
    return { ok: true };
  }
  async friendRemove(user, key) {
    const o = this.targetOf(key);
    if (!o) return { ok: false, error: "no_player" };
    this.sql.exec("DELETE FROM friends WHERE (a = ? AND b = ?) OR (a = ? AND b = ?)", user.id, o, o, user.id);
    return { ok: true };
  }
  async avatarOf(key) {
    const id = this.targetOf(key);
    if (!id) return null;
    const r = this.sql.exec("SELECT avatar FROM players WHERE tg_id = ?", id).toArray()[0];
    return r && r.avatar ? String(r.avatar) : null;
  }
  /* ---------- settings / match reports ---------- */
  async getSetting(k) {
    const r = this.sql.exec("SELECT v FROM settings WHERE k = ?", k).toArray()[0];
    return r ? String(r.v) : null;
  }
  async setSetting(k, v) {
    if (v === null) this.sql.exec("DELETE FROM settings WHERE k = ?", k);
    else this.sql.exec("INSERT INTO settings (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v", k, v);
  }
  async reporter(user) {
    const r = this.row(user.id);
    return r ? { nick: String(r.nick), gid: String(r.gid) } : null;
  }
  /** One report per player per match; returns false if this player already sent one. */
  async reportOnce(matchId, tgId) {
    if (this.sql.exec("SELECT 1 FROM match_reports WHERE match_id = ? AND tg_id = ?", matchId, tgId).toArray().length) return false;
    this.sql.exec("INSERT INTO match_reports (match_id, tg_id, created_at) VALUES (?, ?, ?)", matchId, tgId, Date.now());
    return true;
  }
  async reportUndo(matchId, tgId) {
    this.sql.exec("DELETE FROM match_reports WHERE match_id = ? AND tg_id = ?", matchId, tgId);
  }
  /* ---------- matches and rating ---------- */
  async matchGet(id) {
    const r = this.sql.exec("SELECT * FROM matches WHERE id = ?", id).toArray()[0];
    return r ? toMatch(r) : null;
  }
  /** Next match number: 1, 2, 3… for the whole project. */
  async nextMatchNo() {
    let n = Number(await this.getSetting("match_seq") || 0);
    do
      n++;
    while (this.sql.exec("SELECT 1 FROM matches WHERE id = ?", n).toArray().length || this.sql.exec("SELECT 1 FROM match_reports WHERE match_id = ?", n).toArray().length);
    await this.setSetting("match_seq", String(n));
    return n;
  }
  /** A free match number (test matches are numbered by each player's own app, so they collide). */
  async matchFreeId(want) {
    const max = Number(this.sql.exec("SELECT COALESCE(MAX(id), 0) AS n FROM matches").one().n);
    return Math.max(want, max + 1);
  }
  async matchByTopic(chat, topic) {
    const r = this.sql.exec("SELECT * FROM matches WHERE chat = ? AND topic = ?", chat, topic).toArray()[0];
    return r ? toMatch(r) : null;
  }
  async matchCreate(m) {
    if (this.sql.exec("SELECT 1 FROM matches WHERE id = ?", m.id).toArray().length) return false;
    const now = Date.now();
    this.sql.exec(
      "INSERT INTO matches (id, chat, topic, msg, caption, roster, map, file_id, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      m.id,
      m.chat,
      m.topic,
      m.msg,
      m.caption,
      JSON.stringify(m.roster),
      m.map,
      m.fileId,
      "new",
      now,
      now
    );
    return true;
  }
  /** Changes a match only if it is still in one of the given states (so two registrars can't race). */
  async matchUpdate(id, from, set) {
    const cur = await this.matchGet(id);
    if (!cur || !from.includes(cur.status)) return null;
    const cols = { status: "status", taker: "taker", takerName: "taker_name", tmplMsg: "tmpl_msg", stats: "stats", winner: "winner" };
    const parts = [], vals = [];
    for (const [k, v] of Object.entries(set)) {
      parts.push(cols[k] + " = ?");
      vals.push(k === "stats" ? v === null ? null : JSON.stringify(v) : v);
    }
    this.sql.exec(`UPDATE matches SET ${parts.join(", ")}, updated_at = ? WHERE id = ?`, ...vals, Date.now(), id);
    return this.matchGet(id);
  }
  async ratingOf(ids) {
    const out = {};
    for (const id of ids) {
      const r = this.row(id);
      if (r) out[id] = { elo: Number(r.elo), played: Number(r.played), nick: String(r.nick) };
    }
    return out;
  }
  /** Writes a registered match: ELO, counters and the log used to undo it. */
  async matchApply(id, changes) {
    const cur = await this.matchGet(id);
    if (!cur || cur.status !== "confirm") return false;
    const now = Date.now();
    this.ctx.storage.transactionSync(() => {
      for (const c of changes) {
        if (!this.row(c.tg)) continue;
        this.sql.exec(
          "UPDATE players SET elo = ?, played = played + 1, wins = wins + ?, kills = kills + ?, assists = assists + ?, deaths = deaths + ? WHERE tg_id = ?",
          c.after,
          c.win ? 1 : 0,
          c.k,
          c.a,
          c.d,
          c.tg
        );
        this.sql.exec(
          "INSERT OR REPLACE INTO elo_log (match_id, tg_id, win, k, a, d, before, after, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
          id,
          c.tg,
          c.win ? 1 : 0,
          c.k,
          c.a,
          c.d,
          c.before,
          c.after,
          now
        );
      }
      this.sql.exec("UPDATE matches SET status = 'done', updated_at = ? WHERE id = ?", now, id);
    });
    return true;
  }
  /** Takes a registered match back: every player gets the ELO change reversed. */
  async matchUndo(id) {
    const cur = await this.matchGet(id);
    if (!cur || cur.status !== "done") return null;
    const logs = this.sql.exec("SELECT * FROM elo_log WHERE match_id = ?", id).toArray();
    const out = [];
    this.ctx.storage.transactionSync(() => {
      for (const l of logs) {
        const delta = Number(l.after) - Number(l.before);
        this.sql.exec(
          "UPDATE players SET elo = MAX(100, elo - ?), played = MAX(0, played - 1), wins = MAX(0, wins - ?), kills = MAX(0, kills - ?), assists = MAX(0, assists - ?), deaths = MAX(0, deaths - ?) WHERE tg_id = ?",
          delta,
          Number(l.win),
          Number(l.k),
          Number(l.a),
          Number(l.d),
          Number(l.tg_id)
        );
        out.push({ tg: Number(l.tg_id), delta });
      }
      this.sql.exec("DELETE FROM elo_log WHERE match_id = ?", id);
      this.sql.exec("UPDATE matches SET status = 'taken', stats = NULL, winner = NULL, tmpl_msg = NULL, updated_at = ? WHERE id = ?", Date.now(), id);
    });
    return out;
  }
  /* ---------- roles, punishments, notifications, tickets ---------- */
  async roleOf(tgId) {
    const r = this.sql.exec("SELECT role FROM roles WHERE tg_id = ?", tgId).toArray()[0];
    return r ? String(r.role) : null;
  }
  async setRole(by, byNick, target, role) {
    if (!this.row(target)) return { ok: false, error: "no_player" };
    if (role === null) this.sql.exec("DELETE FROM roles WHERE tg_id = ?", target);
    else this.sql.exec("INSERT INTO roles (tg_id, role, by, at) VALUES (?, ?, ?, ?) ON CONFLICT(tg_id) DO UPDATE SET role = excluded.role, by = excluded.by, at = excluded.at", target, role, by, Date.now());
    this.logAction(by, byNick, role ? "role" : "unrole", target, role ?? "");
    return { ok: true };
  }
  async staff() {
    return this.sql.exec("SELECT r.tg_id, r.role, r.at, p.nick FROM roles r LEFT JOIN players p ON p.tg_id = r.tg_id ORDER BY r.at DESC").toArray().map((r) => ({ id: Number(r.tg_id), nick: String(r.nick ?? r.tg_id), role: String(r.role), at: Number(r.at) }));
  }
  punRow(r) {
    return {
      id: Number(r.id),
      tg: Number(r.tg_id),
      type: String(r.type),
      reason: String(r.reason),
      until: r.until == null ? null : Number(r.until),
      by: String(r.by_nick ?? ""),
      at: Number(r.at),
      lifted: r.lifted_at != null,
      liftedBy: String(r.lifted_by ?? "")
    };
  }
  async punish(by, byNick, target, type, until, reason) {
    const t = this.row(target);
    if (!t) return { ok: false, error: "no_player" };
    const now = Date.now();
    this.sql.exec("INSERT INTO punishments (tg_id, type, reason, until, by, by_nick, at) VALUES (?, ?, ?, ?, ?, ?, ?)", target, type, reason, until, by, byNick, now);
    const id = Number(this.sql.exec("SELECT last_insert_rowid() AS id").one().id);
    this.logAction(by, byNick, "punish", target, `${PUNISH_NAME[type] || type} \xB7 ${until ? "\u0434\u043E " + msk(until) : type === "warn" ? "warn" : "\u043D\u0430\u0432\u0441\u0435\u0433\u0434\u0430"} \xB7 ${reason}`);
    return { ok: true, p: this.punRow(this.sql.exec("SELECT * FROM punishments WHERE id = ?", id).one()), nick: String(t.nick) };
  }
  async unpunish(by, byNick, id) {
    const r = this.sql.exec("SELECT * FROM punishments WHERE id = ?", id).toArray()[0];
    if (!r || r.lifted_at != null) return { ok: false, error: "no_punishment" };
    this.sql.exec("UPDATE punishments SET lifted_at = ?, lifted_by = ? WHERE id = ?", Date.now(), byNick, id);
    this.logAction(by, byNick, "unpunish", Number(r.tg_id), `${r.type} #${id}`);
    return { ok: true, p: this.punRow(this.sql.exec("SELECT * FROM punishments WHERE id = ?", id).one()) };
  }
  /** Punishments that still act now (warns always count, they have no end). */
  async activePunish(tgId) {
    const now = Date.now();
    const act = this.sql.exec("SELECT * FROM punishments WHERE tg_id = ? AND lifted_at IS NULL AND (until IS NULL OR until > ?) ORDER BY id DESC", tgId, now).toArray().map((r) => this.punRow(r));
    return { ban: act.find((p) => p.type === "ban") ?? null, mm: act.find((p) => p.type === "mm") ?? null, warns: act.filter((p) => p.type === "warn").length };
  }
  async punishList(tgId) {
    return this.sql.exec("SELECT * FROM punishments WHERE tg_id = ? ORDER BY id DESC LIMIT 30", tgId).toArray().map((r) => this.punRow(r));
  }
  async activeBans() {
    return this.sql.exec(`SELECT p.*, pl.nick FROM punishments p LEFT JOIN players pl ON pl.tg_id = p.tg_id
      WHERE p.lifted_at IS NULL AND p.type != 'warn' AND (p.until IS NULL OR p.until > ?) ORDER BY p.id DESC LIMIT 50`, Date.now()).toArray().map((r) => ({ ...this.punRow(r), nick: String(r.nick ?? r.tg_id) }));
  }
  async notify(tgId, kind, title, body) {
    this.sql.exec("INSERT INTO notifs (tg_id, kind, title, body, at) VALUES (?, ?, ?, ?, ?)", tgId, kind, title.slice(0, 120), body.slice(0, 600), Date.now());
    this.sql.exec("DELETE FROM notifs WHERE tg_id = ? AND id <= (SELECT MAX(id) - 60 FROM notifs WHERE tg_id = ?)", tgId, tgId);
  }
  async notifs(tgId) {
    return this.sql.exec("SELECT * FROM notifs WHERE tg_id = ? ORDER BY id DESC LIMIT 40", tgId).toArray().map((r) => ({ id: Number(r.id), kind: String(r.kind), title: String(r.title), body: String(r.body ?? ""), at: Number(r.at), read: !!Number(r.read) }));
  }
  async notifsRead(tgId) {
    this.sql.exec("UPDATE notifs SET read = 1 WHERE tg_id = ? AND read = 0", tgId);
  }
  unread(tgId) {
    return Number(this.sql.exec("SELECT COUNT(*) AS n FROM notifs WHERE tg_id = ? AND read = 0", tgId).one().n);
  }
  async ticketCreate(tgId, topic, matchId, text) {
    if (!this.row(tgId)) return { ok: false, error: "not_registered" };
    const open = Number(this.sql.exec("SELECT COUNT(*) AS n FROM tickets WHERE tg_id = ? AND status != 'closed'", tgId).one().n);
    if (open >= 3) return { ok: false, error: "too_many_tickets" };
    const now = Date.now();
    this.sql.exec("INSERT INTO tickets (tg_id, topic, match_id, status, at, updated) VALUES (?, ?, ?, 'open', ?, ?)", tgId, topic, matchId, now, now);
    const id = Number(this.sql.exec("SELECT last_insert_rowid() AS id").one().id);
    this.sql.exec("INSERT INTO ticket_msgs (ticket_id, tg_id, staff, text, at) VALUES (?, ?, 0, ?, ?)", id, tgId, text, now);
    return { ok: true, id };
  }
  ticketOut(r) {
    const msgs = this.sql.exec("SELECT m.*, p.nick FROM ticket_msgs m LEFT JOIN players p ON p.tg_id = m.tg_id WHERE ticket_id = ? ORDER BY m.id", Number(r.id)).toArray().map((m) => ({ staff: !!Number(m.staff), nick: String(m.nick ?? ""), text: String(m.text), at: Number(m.at) }));
    return { id: Number(r.id), tg: Number(r.tg_id), nick: String(r.nick ?? ""), topic: String(r.topic), match: r.match_id == null ? null : Number(r.match_id), status: String(r.status), at: Number(r.at), updated: Number(r.updated), msgs };
  }
  async myTickets(tgId) {
    return this.sql.exec("SELECT t.*, p.nick FROM tickets t LEFT JOIN players p ON p.tg_id = t.tg_id WHERE t.tg_id = ? ORDER BY t.updated DESC LIMIT 20", tgId).toArray().map((r) => this.ticketOut(r));
  }
  async staffTickets(status) {
    const q = status === "all" ? "" : status === "closed" ? "WHERE t.status = 'closed'" : "WHERE t.status != 'closed'";
    return this.sql.exec(`SELECT t.*, p.nick FROM tickets t LEFT JOIN players p ON p.tg_id = t.tg_id ${q} ORDER BY t.updated DESC LIMIT 40`).toArray().map((r) => this.ticketOut(r));
  }
  async ticketReply(staffId, staffNick, id, text, close) {
    const t = this.sql.exec("SELECT * FROM tickets WHERE id = ?", id).toArray()[0];
    if (!t) return { ok: false, error: "no_ticket" };
    const now = Date.now();
    if (text) this.sql.exec("INSERT INTO ticket_msgs (ticket_id, tg_id, staff, text, at) VALUES (?, ?, 1, ?, ?)", id, staffId, text, now);
    this.sql.exec("UPDATE tickets SET status = ?, updated = ? WHERE id = ?", close ? "closed" : text ? "answered" : String(t.status), now, id);
    this.logAction(staffId, staffNick, close ? "ticket_close" : "ticket_reply", Number(t.tg_id), `#${id}`);
    return { ok: true, owner: Number(t.tg_id) };
  }
  logAction(by, byNick, action, target, details) {
    this.sql.exec("INSERT INTO admin_log (by, by_nick, action, target, details, at) VALUES (?, ?, ?, ?, ?, ?)", by, byNick, action, target, details.slice(0, 300), Date.now());
  }
  async logs() {
    return this.sql.exec("SELECT l.*, p.nick FROM admin_log l LEFT JOIN players p ON p.tg_id = l.target ORDER BY l.id DESC LIMIT 60").toArray().map((r) => ({ by: String(r.by_nick ?? r.by), action: String(r.action), target: r.target == null ? "" : String(r.nick ?? r.target), details: String(r.details ?? ""), at: Number(r.at) }));
  }
  async adminFind(raw) {
    const q = String(raw || "").normalize("NFKC").trim().replace(/^[#@]/, "").toLowerCase().slice(0, 32);
    const like = q.replace(/[\\%_]/g, (c) => "\\" + c);
    const rows = q ? this.sql.exec(`SELECT p.*, r.role FROM players p LEFT JOIN roles r ON r.tg_id = p.tg_id
          WHERE CAST(p.tg_id AS TEXT) = ? OR p.gid_key LIKE ? ESCAPE '\\' OR p.nick_key LIKE ? ESCAPE '\\' OR LOWER(COALESCE(p.tg_username, '')) LIKE ? ESCAPE '\\'
          ORDER BY p.seen_at DESC LIMIT 30`, q, like + "%", "%" + like + "%", like + "%").toArray() : this.sql.exec("SELECT p.*, r.role FROM players p LEFT JOIN roles r ON r.tg_id = p.tg_id ORDER BY p.seen_at DESC LIMIT 30").toArray();
    const now = Date.now();
    return rows.map((r) => {
      const act = this.sql.exec("SELECT type FROM punishments WHERE tg_id = ? AND lifted_at IS NULL AND type != 'warn' AND (until IS NULL OR until > ?)", Number(r.tg_id), now).toArray().map((x) => String(x.type));
      return {
        id: Number(r.tg_id),
        nick: String(r.nick),
        gid: String(r.gid),
        user: String(r.tg_username ?? ""),
        elo: Number(r.elo),
        played: Number(r.played),
        role: r.role == null ? "" : String(r.role),
        banned: act.includes("ban"),
        mmBan: act.includes("mm"),
        online: now - Number(r.seen_at) < ONLINE_MS,
        av: !!r.avatar
      };
    });
  }
  async adminPlayer(id) {
    const r = this.row(id);
    if (!r) return { ok: false, error: "no_player" };
    const [row] = await this.adminFind(String(id));
    return {
      ok: true,
      player: {
        ...row,
        name: String(r.tg_name ?? ""),
        device: String(r.device),
        created: Number(r.created_at),
        seen: Number(r.seen_at),
        wins: Number(r.wins),
        kills: Number(r.kills),
        deaths: Number(r.deaths),
        refBy: r.ref_by == null ? null : Number(r.ref_by),
        invited: Number(this.sql.exec("SELECT COUNT(*) AS n FROM players WHERE ref_by = ?", id).one().n)
      },
      punishments: await this.punishList(id),
      hist: this.hist(id)
    };
  }
  async setElo(by, byNick, id, elo, reason) {
    const r = this.row(id);
    if (!r) return { ok: false, error: "no_player" };
    this.sql.exec("UPDATE players SET elo = ? WHERE tg_id = ?", elo, id);
    this.logAction(by, byNick, "elo", id, `${r.elo} \u2192 ${elo} \xB7 ${reason}`);
    return { ok: true, before: Number(r.elo) };
  }
  async recentMatches() {
    return this.sql.exec("SELECT * FROM matches ORDER BY created_at DESC LIMIT 40").toArray().map((r) => {
      const roster = JSON.parse(String(r.roster));
      return { id: Number(r.id), status: String(r.status), taker: String(r.taker_name ?? ""), map: String(r.map ?? ""), at: Number(r.created_at), players: roster.length, real: roster.filter((p) => p.tg).length };
    });
  }
  async overview() {
    const one = /* @__PURE__ */ __name((q, ...a) => Number(this.sql.exec(q, ...a).one().n), "one");
    const day = Date.now() - 864e5;
    return {
      players: one("SELECT COUNT(*) AS n FROM players"),
      online: one("SELECT COUNT(*) AS n FROM players WHERE seen_at > ?", Date.now() - ONLINE_MS),
      newDay: one("SELECT COUNT(*) AS n FROM players WHERE created_at > ?", day),
      botUsers: one("SELECT COUNT(*) AS n FROM bot_users"),
      matches: one("SELECT COUNT(*) AS n FROM matches"),
      matchesWait: one("SELECT COUNT(*) AS n FROM matches WHERE status != 'done'"),
      tickets: one("SELECT COUNT(*) AS n FROM tickets WHERE status = 'open'"),
      bans: one("SELECT COUNT(*) AS n FROM punishments WHERE lifted_at IS NULL AND type != 'warn' AND (until IS NULL OR until > ?)", Date.now())
    };
  }
  /** Everyone who wrote to the bot, except players who switched off «Новости проекта». */
  async botUserIds() {
    return this.sql.exec(`SELECT b.tg_id, p.prefs FROM bot_users b LEFT JOIN players p ON p.tg_id = b.tg_id`).toArray().filter((r) => {
      try {
        return !r.prefs || JSON.parse(String(r.prefs)).ntfNews !== false;
      } catch {
        return true;
      }
    }).map((r) => Number(r.tg_id));
  }
  /* ---------- settings, referrals, daily reward ---------- */
  async setPrefs(tgId, raw) {
    if (!this.row(tgId)) return { ok: false, error: "not_registered" };
    const p = raw && typeof raw === "object" ? raw : {};
    const prefs = { ...DEFAULT_PREFS };
    for (const k of Object.keys(DEFAULT_PREFS)) if (typeof p[k] === "boolean") prefs[k] = p[k];
    this.sql.exec("UPDATE players SET prefs = ? WHERE tg_id = ?", JSON.stringify(prefs), tgId);
    return { ok: true, prefs };
  }
  async prefsOf(tgId) {
    const r = this.row(tgId);
    let p = {};
    try {
      p = r && r.prefs ? JSON.parse(String(r.prefs)) : {};
    } catch {
      p = {};
    }
    return { ...DEFAULT_PREFS, ...p };
  }
  /** /start ref_<id>: remember who invited this Telegram user (only before registration). */
  async botRef(tgId, ref) {
    if (ref === tgId || this.row(tgId)) return;
    this.sql.exec("UPDATE bot_users SET ref = COALESCE(ref, ?) WHERE tg_id = ?", ref, tgId);
  }
  async refInfo(tgId) {
    return { invited: this.sql.exec("SELECT nick, played, created_at FROM players WHERE ref_by = ? ORDER BY created_at DESC LIMIT 50", tgId).toArray().map((r) => ({ nick: String(r.nick), played: Number(r.played), at: Number(r.created_at) })) };
  }
  /** One daily reward per calendar day (Moscow time). */
  async dailyClaim(tgId, today) {
    const r = this.row(tgId);
    if (!r) return { ok: false, error: "not_registered" };
    if (String(r.daily_at ?? "") === today) return { ok: false, error: "already" };
    this.sql.exec("UPDATE players SET daily_at = ? WHERE tg_id = ?", today, tgId);
    return { ok: true };
  }
  async stats() {
    const one = /* @__PURE__ */ __name((q) => Number(this.sql.exec(q).one().n), "one");
    return {
      players: one("SELECT COUNT(*) AS n FROM players"),
      botUsers: one("SELECT COUNT(*) AS n FROM bot_users"),
      errors: one("SELECT COUNT(*) AS n FROM client_errors")
    };
  }
};
var DEFAULT_PREFS = { ntfMatch: true, ntfResult: true, ntfFriends: true, ntfNews: true, sound: true, vibro: true };
function toMatch(r) {
  return {
    id: Number(r.id),
    chat: String(r.chat),
    topic: Number(r.topic),
    msg: Number(r.msg),
    caption: String(r.caption),
    roster: JSON.parse(String(r.roster)),
    map: String(r.map ?? ""),
    fileId: r.file_id ?? null,
    status: String(r.status),
    taker: r.taker == null ? null : Number(r.taker),
    takerName: String(r.taker_name ?? ""),
    tmplMsg: r.tmpl_msg == null ? null : Number(r.tmpl_msg),
    stats: r.stats ? JSON.parse(String(r.stats)) : null,
    winner: r.winner ?? null
  };
}
__name(toMatch, "toMatch");
function kdOf(k, d) {
  if (!k && !d) return "\u2014";
  return (k / Math.max(1, d)).toFixed(2);
}
__name(kdOf, "kdOf");
function tgName(u) {
  return [u.first_name, u.last_name].filter(Boolean).join(" ").slice(0, 64);
}
__name(tgName, "tgName");

// src/elo.ts
var START_ELO = 1e3;
var CALIB_MATCHES = 10;
var CALIB_CAP = 1530;
var MIN_ELO = 100;
var MAX_GAIN = 30;
var MAX_LOSS = 25;
var LEVEL_FROM = [0, 501, 751, 901, 1051, 1201, 1351, 1531, 1751, 2001];
function levelOf(elo) {
  let lv = 1;
  for (let i = 0; i < LEVEL_FROM.length; i++) if (elo >= LEVEL_FROM[i]) lv = i + 1;
  return lv;
}
__name(levelOf, "levelOf");
function nextLevelAt(elo) {
  const lv = levelOf(elo);
  return lv >= 10 ? null : LEVEL_FROM[lv];
}
__name(nextLevelAt, "nextLevelAt");
var clamp = /* @__PURE__ */ __name((v, lo, hi) => Math.max(lo, Math.min(hi, v)), "clamp");
function matchChanges(players, winner) {
  const avg = /* @__PURE__ */ __name((s) => {
    const p = players.filter((x) => x.side === s);
    return p.length ? p.reduce((n, x) => n + x.elo, 0) / p.length : START_ELO;
  }, "avg");
  const avgCt = avg("ct"), avgT = avg("t");
  return players.filter((p) => p.real).map((p) => {
    const calib = p.played < CALIB_MATCHES;
    const win = p.side === winner;
    const mine = p.side === "ct" ? avgCt : avgT;
    const theirs = p.side === "ct" ? avgT : avgCt;
    const expected = 1 / (1 + Math.pow(10, (theirs - mine) / 400));
    const K = calib ? 100 : 50;
    const base = K * ((win ? 1 : 0) - expected);
    const bonus = calib ? clamp(Math.round((p.k - p.d) / 2), -10, 10) : clamp(Math.round((p.k - p.d) / 3), -5, 5);
    let delta = Math.round(base + bonus);
    if (win) delta = Math.max(delta, 5);
    else delta = Math.min(delta, -5);
    if (!calib) delta = clamp(delta, -MAX_LOSS, MAX_GAIN);
    let after = Math.max(MIN_ELO, p.elo + delta);
    if (calib) after = Math.min(after, CALIB_CAP);
    return { key: p.key, win, calib, before: p.elo, after, delta: after - p.elo, bonus };
  });
}
__name(matchChanges, "matchChanges");

// src/admin.ts
var ROLE_NAME = {
  owner: "\u0412\u043B\u0430\u0434\u0435\u043B\u0435\u0446",
  admin: "Admin",
  game_reg: "Game Reg",
  anticheat: "Anti-Cheat",
  support: "Game Support"
};
var ROLES = ["admin", "game_reg", "anticheat", "support"];
var CAN = {
  view: ["owner", "admin", "anticheat", "support", "game_reg"],
  punish: ["owner", "admin", "anticheat"],
  roles: ["owner", "admin"],
  elo: ["owner", "admin"],
  tickets: ["owner", "admin", "support"],
  matches: ["owner", "admin", "game_reg"],
  log: ["owner", "admin"],
  broadcast: ["owner"]
};
function can(role, what) {
  return !!role && (CAN[what] || []).includes(role);
}
__name(can, "can");
async function roleFor(env, h, userId) {
  if (env.DEV_OWNER && Number(env.DEV_OWNER) === userId) return "owner";
  const owner = await h.getSetting("owner_id");
  if (owner && Number(owner) === userId) return "owner";
  if (!owner) {
    const chat = await h.getSetting("games_chat");
    if (chat && env.BOT_TOKEN) {
      const r = await botApi(env.BOT_TOKEN, "getChatMember", { chat_id: chat, user_id: userId });
      if (r.ok && r.result.status === "creator") {
        await h.setSetting("owner_id", String(userId));
        return "owner";
      }
    }
  }
  return h.roleOf(userId);
}
__name(roleFor, "roleFor");
function perms(role) {
  return Object.keys(CAN).filter((k) => can(role, k));
}
__name(perms, "perms");
function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
}
__name(json, "json");
var DUR = { "1h": 36e5, "1d": 864e5, "3d": 3 * 864e5, "7d": 7 * 864e5, "30d": 30 * 864e5, "forever": null };
async function punishNotice(env, h, host, tg, type, until, reason) {
  const name = PUNISH_NAME[type] || type;
  const term = termText(until, type);
  await h.notify(tg, "punish", name, `\u041F\u0440\u0438\u0447\u0438\u043D\u0430: ${reason}
\u0421\u0440\u043E\u043A: ${term}`);
  const extra = type === "mm" ? "\u041F\u043E\u043A\u0430 \u0431\u0430\u043D \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442, \u0438\u0441\u043A\u0430\u0442\u044C \u043C\u0430\u0442\u0447\u0438 \u043D\u0435\u043B\u044C\u0437\u044F." : type === "ban" ? "\u041F\u043E\u043A\u0430 \u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0430 \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442, \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0437\u0430\u043A\u0440\u044B\u0442\u043E." : "\u041F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F \u043A\u043E\u043F\u044F\u0442\u0441\u044F \u2014 \u0437\u0430 \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u044B\u0435 \u043D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u044F \u0431\u0443\u0434\u0435\u0442 \u0431\u0430\u043D.";
  await dm(
    env.BOT_TOKEN,
    host,
    tg,
    `<blockquote>${em("warn")} <b>${esc(name.toUpperCase())}</b></blockquote>
${em("no")} \u041F\u0440\u0438\u0447\u0438\u043D\u0430: <b>${esc(reason)}</b>
${em("hourglass")} \u0421\u0440\u043E\u043A: <b>${esc(term)}</b>

${extra}
\u041D\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u0435\u043D \u2014 \u043D\u0430\u043F\u0438\u0448\u0438 \u0432 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0443: \xAB\u0415\u0449\u0451\xBB \u2192 \xAB\u041F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430\xBB.`,
    { text: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch", icon: "game" }
  );
}
__name(punishNotice, "punishNotice");
async function handleAdmin(req, env, url, ctx, h, user, route, body) {
  const role = await roleFor(env, h, user.id);
  if (!can(role, "view")) return json({ ok: false, error: "forbidden" }, 403);
  const me = await h.reporter(user);
  const myNick = me ? me.nick : String(user.id);
  const deny = /* @__PURE__ */ __name(() => json({ ok: false, error: "forbidden" }, 403), "deny");
  const id = /* @__PURE__ */ __name((v) => {
    const n = Number(v);
    return Number.isSafeInteger(n) && n > 0 ? n : 0;
  }, "id");
  switch (route) {
    case "admin/overview":
      return json({ ok: true, role, perms: perms(role), stats: await h.overview() });
    case "admin/find":
      return json({ ok: true, players: await h.adminFind(url.searchParams.get("q") || "") });
    case "admin/player": {
      const r = await h.adminPlayer(id(url.searchParams.get("id")));
      if (!r.ok) return json(r);
      const ownerId = Number(await h.getSetting("owner_id") || 0);
      return json({ ...r, isOwner: r.player.id === ownerId });
    }
    case "admin/staff": {
      const ownerId = Number(await h.getSetting("owner_id") || 0);
      return json({ ok: true, ownerId, staff: await h.staff() });
    }
    case "admin/bans":
      return json({ ok: true, bans: await h.activeBans() });
    case "admin/role": {
      if (!can(role, "roles") || !body) return deny();
      const target = id(body.id), newRole = body.role === null || body.role === "" ? null : String(body.role);
      if (!target || newRole && !ROLES.includes(newRole)) return json({ ok: false, error: "bad_role" });
      if (target === Number(await h.getSetting("owner_id") || 0)) return json({ ok: false, error: "owner" });
      const cur = await h.roleOf(target);
      if ((newRole === "admin" || cur === "admin") && role !== "owner") return deny();
      const r = await h.setRole(user.id, myNick, target, newRole);
      if (r.ok) {
        const text = newRole ? `\u0422\u0435\u0431\u0435 \u0432\u044B\u0434\u0430\u043D\u0430 \u0440\u043E\u043B\u044C ${ROLE_NAME[newRole]}` : "\u0422\u0432\u043E\u044F \u0440\u043E\u043B\u044C \u0432 \u043A\u043E\u043C\u0430\u043D\u0434\u0435 \u043F\u0440\u043E\u0435\u043A\u0442\u0430 \u0441\u043D\u044F\u0442\u0430";
        await h.notify(target, "role", text, newRole ? "\u0410\u0434\u043C\u0438\u043D-\u043F\u0430\u043D\u0435\u043B\u044C \u2014 \u0432 \u0440\u0430\u0437\u0434\u0435\u043B\u0435 \xAB\u0415\u0449\u0451\xBB." : "");
        ctx.waitUntil(dm(env.BOT_TOKEN, url.host, target, newRole ? `<blockquote>${em("shield")} <b>\u041D\u041E\u0412\u0410\u042F \u0420\u041E\u041B\u042C</b></blockquote>
\u0422\u0435\u0431\u0435 \u0432\u044B\u0434\u0430\u043D\u0430 \u0440\u043E\u043B\u044C <b>${esc(ROLE_NAME[newRole])}</b> \u0432 Clutch Faceit.

${em("right")} \u0410\u0434\u043C\u0438\u043D-\u043F\u0430\u043D\u0435\u043B\u044C \u2014 \u0432 \u0440\u0430\u0437\u0434\u0435\u043B\u0435 \xAB\u0415\u0449\u0451\xBB.` : `<blockquote>${em("shield")} <b>\u0420\u041E\u041B\u042C \u0421\u041D\u042F\u0422\u0410</b></blockquote>
\u0422\u0432\u043E\u044F \u0440\u043E\u043B\u044C \u0432 \u043A\u043E\u043C\u0430\u043D\u0434\u0435 Clutch Faceit \u0441\u043D\u044F\u0442\u0430.`, { text: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch", icon: "game" }));
      }
      return json(r);
    }
    case "admin/punish": {
      if (!can(role, "punish") || !body) return deny();
      const target = id(body.id), type = String(body.type || ""), reason = String(body.reason || "").trim().slice(0, 200);
      if (!target || !PUNISH_NAME[type]) return json({ ok: false, error: "bad_type" });
      if (reason.length < 3) return json({ ok: false, error: "bad_reason" });
      const dur = type === "warn" ? null : DUR[String(body.dur || "")];
      if (type !== "warn" && dur === void 0) return json({ ok: false, error: "bad_dur" });
      if (target === user.id) return json({ ok: false, error: "self" });
      const ownerId = Number(await h.getSetting("owner_id") || 0);
      const targetRole = await h.roleOf(target);
      if (target === ownerId || targetRole === "admin" && role !== "owner") return deny();
      const until = type === "warn" || dur === null ? null : Date.now() + dur;
      const r = await h.punish(user.id, myNick, target, type, until, reason);
      if (r.ok) ctx.waitUntil(punishNotice(env, h, url.host, target, type, until, reason));
      return json(r);
    }
    case "admin/unpunish": {
      if (!can(role, "punish") || !body) return deny();
      const r = await h.unpunish(user.id, myNick, id(body.pid));
      if (r.ok && r.p.type !== "warn") {
        await h.notify(r.p.tg, "punish", `${PUNISH_NAME[r.p.type]} \u0441\u043D\u044F\u0442`, "\u041D\u0430\u043A\u0430\u0437\u0430\u043D\u0438\u0435 \u0441\u043D\u044F\u0442\u043E \u0434\u043E\u0441\u0440\u043E\u0447\u043D\u043E.");
        ctx.waitUntil(dm(env.BOT_TOKEN, url.host, r.p.tg, `<blockquote>${em("yes")} <b>\u041D\u0410\u041A\u0410\u0417\u0410\u041D\u0418\u0415 \u0421\u041D\u042F\u0422\u041E</b></blockquote>
${esc(PUNISH_NAME[r.p.type])} \u0441\u043D\u044F\u0442 \u0434\u043E\u0441\u0440\u043E\u0447\u043D\u043E. \u0423\u0434\u0430\u0447\u043D\u043E\u0439 \u0438\u0433\u0440\u044B!`, { text: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch", icon: "game" }));
      }
      return json(r);
    }
    case "admin/elo": {
      if (!can(role, "elo") || !body) return deny();
      const target = id(body.id), elo = Math.round(Number(body.elo)), reason = String(body.reason || "").trim().slice(0, 200);
      if (!target || !Number.isFinite(elo) || elo < 100 || elo > 5e3) return json({ ok: false, error: "bad_elo" });
      if (reason.length < 3) return json({ ok: false, error: "bad_reason" });
      const r = await h.setElo(user.id, myNick, target, elo, reason);
      if (r.ok) await h.notify(target, "elo", `ELO \u0438\u0437\u043C\u0435\u043D\u0451\u043D: ${r.before} \u2192 ${elo}`, `\u041F\u0440\u0438\u0447\u0438\u043D\u0430: ${reason}`);
      return json(r);
    }
    case "admin/tickets":
      if (!can(role, "tickets")) return deny();
      return json({ ok: true, tickets: await h.staffTickets(url.searchParams.get("status") || "open") });
    case "admin/ticket": {
      if (!can(role, "tickets") || !body) return deny();
      const text = String(body.text || "").trim().slice(0, 1e3), close = !!body.close;
      if (!text && !close) return json({ ok: false, error: "empty" });
      const r = await h.ticketReply(user.id, myNick, id(body.id), text, close);
      if (r.ok) {
        const t = `\u041E\u0431\u0440\u0430\u0449\u0435\u043D\u0438\u0435 #${id(body.id)}`;
        await h.notify(r.owner, "ticket", text ? `\u041E\u0442\u0432\u0435\u0442 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0438 \xB7 ${t}` : `${t} \u0437\u0430\u043A\u0440\u044B\u0442\u043E`, text || "\u0415\u0441\u043B\u0438 \u0432\u043E\u043F\u0440\u043E\u0441 \u043E\u0441\u0442\u0430\u043B\u0441\u044F \u2014 \u0441\u043E\u0437\u0434\u0430\u0439 \u043D\u043E\u0432\u043E\u0435 \u043E\u0431\u0440\u0430\u0449\u0435\u043D\u0438\u0435.");
        if (text) ctx.waitUntil(dm(
          env.BOT_TOKEN,
          url.host,
          r.owner,
          `<blockquote>${em("support")} <b>\u041E\u0422\u0412\u0415\u0422 \u041F\u041E\u0414\u0414\u0415\u0420\u0416\u041A\u0418</b></blockquote>
${esc(t)}

${esc(text)}`,
          { text: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043E\u0431\u0440\u0430\u0449\u0435\u043D\u0438\u044F", icon: "support" }
        ));
      }
      return json(r);
    }
    case "admin/matches":
      if (!can(role, "matches")) return deny();
      return json({ ok: true, matches: await h.recentMatches() });
    case "admin/log":
      if (!can(role, "log")) return deny();
      return json({ ok: true, log: await h.logs() });
    case "admin/broadcast": {
      if (!can(role, "broadcast") || !body) return deny();
      const text = String(body.text || "").trim().slice(0, 2e3);
      if (text.length < 5) return json({ ok: false, error: "empty" });
      const ids = await h.botUserIds();
      await h.logAction(user.id, myNick, "broadcast", null, `${ids.length} \u043F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u0435\u0439 \xB7 ${text.slice(0, 120)}`);
      ctx.waitUntil((async () => {
        for (let i = 0; i < ids.length; i++) {
          await dm(env.BOT_TOKEN, url.host, ids[i], `<blockquote>${em("rocket")} <b>CLUTCH FACEIT</b></blockquote>
${esc(text)}`, { text: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch", icon: "game" });
          if (i % 20 === 19) await new Promise((r) => setTimeout(r, 1100));
        }
      })());
      return json({ ok: true, count: ids.length });
    }
  }
  return json({ ok: false, error: "not_found" }, 404);
}
__name(handleAdmin, "handleAdmin");

// src/matchreg.ts
var esc2 = /* @__PURE__ */ __name((s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]), "esc");
var OCR_MODEL = "@cf/qwen/qwen3.8-27b";
function nameOf(u) {
  return u.username ? "@" + u.username : [u.first_name, u.last_name].filter(Boolean).join(" ") || String(u.id);
}
__name(nameOf, "nameOf");
function captionOf(m) {
  let tail = "";
  if (m.status === "done") tail = `

\u2705 \u0417\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043B: <b>${esc2(m.takerName)}</b>`;
  else if (m.status !== "new") tail = `

\u{1F64B} \u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u0443\u0435\u0442: <b>${esc2(m.takerName)}</b>`;
  return m.caption + tail;
}
__name(captionOf, "captionOf");
function buttonsOf(m) {
  if (m.status === "new") return { inline_keyboard: [[{ text: "\u{1F64B} \u0411\u0435\u0440\u0443", callback_data: "take:" + m.id }]] };
  if (m.status === "done") return { inline_keyboard: [[{ text: "\u21A9\uFE0F \u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044E", callback_data: "undo:" + m.id }]] };
  return { inline_keyboard: [[{ text: "\u{1F4DD} \u0417\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u0442\u044C", callback_data: "reg:" + m.id }], [{ text: "\u21A9\uFE0F \u041E\u0442\u043A\u0430\u0437\u0430\u0442\u044C\u0441\u044F", callback_data: "rel:" + m.id }]] };
}
__name(buttonsOf, "buttonsOf");
async function refreshPhoto(token, m) {
  await botApi(token, "editMessageCaption", { chat_id: m.chat, message_id: m.msg, caption: captionOf(m), parse_mode: "HTML", reply_markup: buttonsOf(m) });
}
__name(refreshPhoto, "refreshPhoto");
function firstButtons(id) {
  return { inline_keyboard: [[{ text: "\u{1F64B} \u0411\u0435\u0440\u0443", callback_data: "take:" + id }]] };
}
__name(firstButtons, "firstButtons");
async function say(token, m, text, extra = {}) {
  return botApi(token, "sendMessage", {
    chat_id: m.chat,
    message_thread_id: m.topic,
    text,
    parse_mode: "HTML",
    link_preview_options: { is_disabled: true },
    ...extra
  });
}
__name(say, "say");
async function isOwner(token, chat, userId) {
  const r = await botApi(token, "getChatMember", { chat_id: chat, user_id: userId });
  return !!r.ok && r.result.status === "creator";
}
__name(isOwner, "isOwner");
async function onCallback(env, h, cb) {
  const token = env.BOT_TOKEN;
  const answer = /* @__PURE__ */ __name((text, alert = false) => botApi(token, "answerCallbackQuery", { callback_query_id: cb.id, text, show_alert: alert }), "answer");
  const [act, idStr, arg] = String(cb.data || "").split(":");
  const id = Number(idStr);
  const m = Number.isSafeInteger(id) ? await h.matchGet(id) : null;
  if (!m) {
    await answer("\u042D\u0442\u043E \u0441\u0442\u0430\u0440\u044B\u0439 \u0442\u0435\u0441\u0442\u043E\u0432\u044B\u0439 \u043C\u0430\u0442\u0447 \u2014 \u043E\u0442\u043F\u0440\u0430\u0432\u044C \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0437\u0430\u043D\u043E\u0432\u043E \u0438\u0437 \u043C\u0438\u043D\u0438-\u0430\u043F\u043F\u0430.", true);
    return;
  }
  if (act === "take") {
    const role = await roleFor(env, h, cb.from.id);
    if (!role || !["game_reg", "admin", "owner"].includes(role)) {
      await answer("\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043C\u0430\u0442\u0447\u0438 \u043C\u043E\u0436\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E Game Reg. \u0420\u043E\u043B\u044C \u0432\u044B\u0434\u0430\u0451\u0442 \u0430\u0434\u043C\u0438\u043D \u0432 \u0430\u0434\u043C\u0438\u043D-\u043F\u0430\u043D\u0435\u043B\u0438.", true);
      return;
    }
    const t = await h.matchUpdate(id, ["new"], { status: "taken", taker: cb.from.id, takerName: nameOf(cb.from) });
    if (!t) {
      await answer(`\u0418\u0433\u0440\u0443 \u0443\u0436\u0435 \u0432\u0437\u044F\u043B ${m.takerName}`, true);
      return;
    }
    await answer("\u0418\u0433\u0440\u0430 \u0442\u0432\u043E\u044F. \u0416\u043C\u0438 \xAB\u0417\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u0442\u044C\xBB.");
    await refreshPhoto(token, t);
    return;
  }
  const allowed = m.taker === cb.from.id || await isOwner(token, m.chat, cb.from.id);
  if (!allowed) {
    await answer(m.taker ? `\u042D\u0442\u0443 \u0438\u0433\u0440\u0443 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u0443\u0435\u0442 ${m.takerName}` : "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043D\u0430\u0436\u043C\u0438 \xAB\u0411\u0435\u0440\u0443\xBB", true);
    return;
  }
  if (act === "rel") {
    const t = await h.matchUpdate(id, ["taken", "reg", "side", "confirm"], { status: "new", taker: null, takerName: null, tmplMsg: null, stats: null, winner: null });
    if (!t) {
      await answer("\u0423\u0436\u0435 \u043D\u0435\u043B\u044C\u0437\u044F", true);
      return;
    }
    await answer("\u0422\u044B \u043E\u0442\u043A\u0430\u0437\u0430\u043B\u0441\u044F \u043E\u0442 \u0438\u0433\u0440\u044B");
    await refreshPhoto(token, t);
    return;
  }
  if (act === "reg") {
    const t = await h.matchUpdate(id, ["taken"], { status: "reg" });
    if (!t) {
      await answer(m.status === "done" ? "\u041C\u0430\u0442\u0447 \u0443\u0436\u0435 \u0437\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D" : "\u0428\u0430\u0431\u043B\u043E\u043D \u0443\u0436\u0435 \u0432 \u0432\u0435\u0442\u043A\u0435 \u043D\u0438\u0436\u0435 \u2B07\uFE0F", true);
      return;
    }
    await answer("\u0427\u0438\u0442\u0430\u044E \u0441\u043A\u0440\u0438\u043D\u0448\u043E\u0442\u2026");
    await sendTemplate(env, h, t);
    return;
  }
  if (act === "win") {
    const side = arg === "ct" || arg === "t" ? arg : null;
    if (!side) {
      await answer("?");
      return;
    }
    const t = await h.matchUpdate(id, ["side", "confirm"], { status: "confirm", winner: side });
    if (!t) {
      await answer("\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043E\u0442\u043F\u0440\u0430\u0432\u044C \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0443", true);
      return;
    }
    await answer(side === "ct" ? "\u041F\u043E\u0431\u0435\u0434\u0438\u0442\u0435\u043B\u0438 \u043D\u0430\u0447\u0438\u043D\u0430\u043B\u0438 \u0437\u0430 CT" : "\u041F\u043E\u0431\u0435\u0434\u0438\u0442\u0435\u043B\u0438 \u043D\u0430\u0447\u0438\u043D\u0430\u043B\u0438 \u0437\u0430 T");
    const changes = await computeChanges(h, t);
    await botApi(token, "editMessageText", {
      chat_id: m.chat,
      message_id: cb.message?.message_id,
      parse_mode: "HTML",
      text: previewText(t, changes),
      reply_markup: { inline_keyboard: [
        [{ text: "\u2705 \u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C", callback_data: "ok:" + id }],
        [{ text: "\u{1F504} \u0421\u043C\u0435\u043D\u0438\u0442\u044C \u0441\u0442\u043E\u0440\u043E\u043D\u0443", callback_data: `win:${id}:${side === "ct" ? "t" : "ct"}` }, { text: "\u270F\uFE0F \u0418\u0441\u043F\u0440\u0430\u0432\u0438\u0442\u044C K A D", callback_data: "fix:" + id }]
      ] }
    });
    return;
  }
  if (act === "fix") {
    const t = await h.matchUpdate(id, ["side", "confirm"], { status: "reg", winner: null });
    if (!t) {
      await answer("\u0423\u0436\u0435 \u043D\u0435\u043B\u044C\u0437\u044F", true);
      return;
    }
    await answer("\u041E\u0442\u043F\u0440\u0430\u0432\u044C \u0438\u0441\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043D\u044B\u0439 \u0442\u0435\u043A\u0441\u0442");
    await botApi(token, "editMessageText", { chat_id: m.chat, message_id: cb.message?.message_id, text: "\u270F\uFE0F \u0418\u0441\u043F\u0440\u0430\u0432\u044C \u0446\u0438\u0444\u0440\u044B \u0432 \u0448\u0430\u0431\u043B\u043E\u043D\u0435 \u0432\u044B\u0448\u0435 \u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u044C \u0435\u0433\u043E \u0441\u043D\u043E\u0432\u0430." });
    return;
  }
  if (act === "ok") {
    if (m.status !== "confirm") {
      await answer(m.status === "done" ? "\u0423\u0436\u0435 \u0437\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D" : "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0432\u044B\u0431\u0435\u0440\u0438 \u0441\u0442\u043E\u0440\u043E\u043D\u0443", true);
      return;
    }
    const changes = await computeChanges(h, m);
    const stats = m.stats || {};
    const rows = changes.map((c) => {
      const s = stats[c.key] || [0, 0, 0];
      return { tg: Number(c.key), win: c.win, k: s[0], a: s[1], d: s[2], before: c.before, after: c.after };
    });
    if (!await h.matchApply(id, rows)) {
      await answer("\u0423\u0436\u0435 \u0437\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D", true);
      return;
    }
    await answer("\u041C\u0430\u0442\u0447 \u0437\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D \u2705");
    const done = await h.matchGet(id);
    await botApi(token, "editMessageText", { chat_id: m.chat, message_id: cb.message?.message_id, parse_mode: "HTML", text: doneText(done, changes) });
    await refreshPhoto(token, done);
    await botApi(token, "editForumTopic", { chat_id: m.chat, message_thread_id: m.topic, name: `\u2705 \u041C\u0430\u0442\u0447 #${id}` });
    await notifyPlayers(env, h, done, changes);
    return;
  }
  if (act === "undo") {
    const back = await h.matchUndo(id);
    if (!back) {
      await answer("\u041D\u0435\u0447\u0435\u0433\u043E \u043E\u0442\u043C\u0435\u043D\u044F\u0442\u044C", true);
      return;
    }
    await answer("\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F \u043E\u0442\u043C\u0435\u043D\u0435\u043D\u0430, ELO \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0451\u043D");
    const t = await h.matchGet(id);
    await refreshPhoto(token, t);
    await botApi(token, "editForumTopic", { chat_id: m.chat, message_thread_id: m.topic, name: `\u041C\u0430\u0442\u0447 #${id} \xB7 Default` });
    await say(token, t, `\u21A9\uFE0F <b>${esc2(nameOf(cb.from))}</b> \u043E\u0442\u043C\u0435\u043D\u0438\u043B \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044E. ELO \u0438\u0433\u0440\u043E\u043A\u0430\u043C \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0451\u043D, \u043C\u043E\u0436\u043D\u043E \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E.`);
    for (const b of back) {
      await botApi(token, "sendMessage", { chat_id: b.tg, parse_mode: "HTML", text: `\u21A9\uFE0F \u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F \u043C\u0430\u0442\u0447\u0430 <b>#${id}</b> \u043E\u0442\u043C\u0435\u043D\u0435\u043D\u0430 \u043C\u043E\u0434\u0435\u0440\u0430\u0442\u043E\u0440\u043E\u043C. ELO \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0451\u043D (${b.delta > 0 ? "\u2212" + b.delta : "+" + -b.delta}).` });
    }
    return;
  }
  await answer("?");
}
__name(onCallback, "onCallback");
var SIDE_HEAD = { ct: "\u{1F535} CT", t: "\u{1F534} T" };
async function sendTemplate(env, h, m) {
  const token = env.BOT_TOKEN;
  const wait = await say(token, m, "\u23F3 \u0427\u0438\u0442\u0430\u044E \u0441\u043A\u0440\u0438\u043D\u0448\u043E\u0442, \u044D\u0442\u043E \u0437\u0430\u0439\u043C\u0451\u0442 \u0434\u043E \u043C\u0438\u043D\u0443\u0442\u044B\u2026");
  let read = {};
  let note = "";
  try {
    const rows = await ocrScoreboard(env, m.fileId);
    read = matchRows(m.roster, rows);
    const n = Object.keys(read).length;
    note = n === m.roster.length ? `\u{1F916} \u041F\u0440\u043E\u0447\u0438\u0442\u0430\u043B \u0441\u043E \u0441\u043A\u0440\u0438\u043D\u0430 \u0432\u0441\u0435\u0445 ${n} \u0438\u0433\u0440\u043E\u043A\u043E\u0432 \u2014 <b>\u0441\u0432\u0435\u0440\u044C \u0446\u0438\u0444\u0440\u044B \u0441\u043E \u0441\u043A\u0440\u0438\u043D\u043E\u043C</b>.` : `\u{1F916} \u041F\u0440\u043E\u0447\u0438\u0442\u0430\u043B \u0441\u043E \u0441\u043A\u0440\u0438\u043D\u0430 ${n} \u0438\u0437 ${m.roster.length} \u0438\u0433\u0440\u043E\u043A\u043E\u0432. \u0413\u0434\u0435 <code>? ? ?</code> \u2014 \u0432\u043F\u0438\u0448\u0438 \u0441\u0430\u043C \u0438 \u0441\u0432\u0435\u0440\u044C \u043E\u0441\u0442\u0430\u043B\u044C\u043D\u043E\u0435.`;
  } catch (e) {
    console.warn("ocr failed", m.id, String(e));
    note = "\u{1F916} \u0421\u043A\u0440\u0438\u043D \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u043D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u2014 \u0432\u043F\u0438\u0448\u0438 \u0446\u0438\u0444\u0440\u044B \u0441\u0430\u043C.";
  }
  const lines = /* @__PURE__ */ __name((side) => m.roster.filter((p) => p.side === side).map((p) => `${p.nick} \u2014 [${p.key}] ${read[p.key] ? read[p.key].join(" ") : "? ? ?"}`).join("\n"), "lines");
  const tmpl = `${SIDE_HEAD.ct}
${lines("ct")}
${SIDE_HEAD.t}
${lines("t")}`;
  const text = `\u{1F4DD} <b>\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F \u043C\u0430\u0442\u0447\u0430 #${m.id}</b>${m.map ? " \xB7 " + esc2(m.map) : ""}
${note}

<pre>${esc2(tmpl)}</pre>

\u0421\u043A\u043E\u043F\u0438\u0440\u0443\u0439 \u0448\u0430\u0431\u043B\u043E\u043D (\u043D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043D\u0435\u0433\u043E), \u043F\u043E\u043F\u0440\u0430\u0432\u044C \u0446\u0438\u0444\u0440\u044B \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 <b>K A D</b> \u2014 \u0443\u0431\u0438\u0439\u0441\u0442\u0432\u0430, \u043F\u043E\u043C\u043E\u0449\u0438, \u0441\u043C\u0435\u0440\u0442\u0438 \u2014 \u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u044C \u0441\u044E\u0434\u0430 \u043E\u0442\u0432\u0435\u0442\u043E\u043C.`;
  const sent = wait.ok ? await botApi(token, "editMessageText", { chat_id: m.chat, message_id: wait.result.message_id, text, parse_mode: "HTML" }) : await say(token, m, text);
  const msgId = wait.ok ? wait.result.message_id : sent.result?.message_id ?? null;
  await h.matchUpdate(m.id, ["reg"], { tmplMsg: msgId });
}
__name(sendTemplate, "sendTemplate");
async function ocrScoreboard(env, fileId) {
  if (!env.AI) throw new Error("no AI binding");
  if (!fileId) throw new Error("no screenshot");
  const token = env.BOT_TOKEN;
  const f = await botApi(token, "getFile", { file_id: fileId });
  if (!f.ok) throw new Error("getFile " + f.description);
  const img = await fetch(`https://api.telegram.org/file/bot${token}/${f.result.file_path}`);
  if (!img.ok) throw new Error("download " + img.status);
  const bytes = new Uint8Array(await img.arrayBuffer());
  let bin = "";
  for (let i = 0; i < bytes.length; i += 32768) bin += String.fromCharCode(...bytes.subarray(i, i + 32768));
  const prompt = 'This is the end-of-match scoreboard of the mobile shooter Standoff 2 (two teams, up to 5 players each). For every player row, read the nickname exactly as written and the numbers of kills (K), assists (A) and deaths (D). Ignore score/points, ping and money columns. Answer with JSON only: {"players":[{"name":"...","k":0,"a":0,"d":0}]}.';
  const out = await env.AI.run(OCR_MODEL, {
    messages: [{ role: "user", content: [
      { type: "text", text: prompt },
      { type: "image_url", image_url: { url: "data:image/jpeg;base64," + btoa(bin) } }
    ] }],
    reasoning_effort: "low",
    max_completion_tokens: 2e3,
    response_format: { type: "json_object" }
  });
  let raw = out?.response ?? out?.choices?.[0]?.message?.content ?? out;
  if (typeof raw === "string") {
    const j = raw.match(/\{[\s\S]*\}/);
    raw = j ? JSON.parse(j[0]) : null;
  }
  const players = raw?.players;
  if (!Array.isArray(players)) throw new Error("no players in answer");
  const num = /* @__PURE__ */ __name((v) => {
    const n = Math.round(Number(v));
    return Number.isFinite(n) && n >= 0 && n < 200 ? n : -1;
  }, "num");
  return players.map((p) => p).map((p) => ({ name: String(p.name ?? ""), k: num(p.k), a: num(p.a), d: num(p.d) })).filter((p) => p.name && p.k >= 0 && p.a >= 0 && p.d >= 0);
}
__name(ocrScoreboard, "ocrScoreboard");
var norm = /* @__PURE__ */ __name((s) => s.toLowerCase().replace(/\[[^\]]*\]/g, "").replace(/[^\p{L}\p{N}]/gu, ""), "norm");
function similarity(a, b) {
  if (!a || !b) return 0;
  if (a === b) return 1;
  if (a.includes(b) || b.includes(a)) return 0.9;
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return 1 - dp[a.length][b.length] / Math.max(a.length, b.length);
}
__name(similarity, "similarity");
function matchRows(roster, rows) {
  const pairs = [];
  roster.forEach((p) => rows.forEach((r, i) => pairs.push({ key: p.key, row: i, s: similarity(norm(p.nick), norm(r.name)) })));
  pairs.sort((x, y) => y.s - x.s);
  const out = {}, used = /* @__PURE__ */ new Set();
  for (const q of pairs) {
    if (q.s < 0.6 || out[q.key] || used.has(q.row)) continue;
    out[q.key] = [rows[q.row].k, rows[q.row].a, rows[q.row].d];
    used.add(q.row);
  }
  return out;
}
__name(matchRows, "matchRows");
function parseStats(text, roster) {
  const stats = {};
  for (const line of text.split("\n")) {
    const r = /\[([^\]\s]+)\]\s*(\d{1,3})\s+(\d{1,3})\s+(\d{1,3})\s*$/.exec(line.trim());
    if (r) stats[r[1]] = [Number(r[2]), Number(r[3]), Number(r[4])];
  }
  const missing = roster.filter((p) => !stats[p.key]).map((p) => p.nick);
  for (const k of Object.keys(stats)) if (!roster.some((p) => p.key === k)) delete stats[k];
  return { stats, missing };
}
__name(parseStats, "parseStats");
async function onGroupText(env, h, msg) {
  if (!msg.message_thread_id || !msg.from || !(msg.text || "").includes("[")) return false;
  const m = await h.matchByTopic(String(msg.chat.id), msg.message_thread_id);
  if (!m || !["reg", "side", "confirm"].includes(m.status)) return false;
  const token = env.BOT_TOKEN;
  if (m.taker !== msg.from.id && !await isOwner(token, m.chat, msg.from.id)) return false;
  const reply = /* @__PURE__ */ __name((text, extra = {}) => botApi(token, "sendMessage", {
    chat_id: m.chat,
    message_thread_id: m.topic,
    text,
    parse_mode: "HTML",
    reply_parameters: { message_id: msg.message_id, allow_sending_without_reply: true },
    ...extra
  }), "reply");
  const { stats, missing } = parseStats(msg.text, m.roster);
  if (missing.length) {
    await reply(`\u26A0\uFE0F \u041D\u0435 \u0432\u0438\u0436\u0443 \u0446\u0438\u0444\u0440 \u0443: <b>${missing.map(esc2).join(", ")}</b>.
\u0423 \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0438\u0433\u0440\u043E\u043A\u0430 \u0432 \u043A\u043E\u043D\u0446\u0435 \u0441\u0442\u0440\u043E\u043A\u0438 \u0434\u043E\u043B\u0436\u043D\u043E \u0431\u044B\u0442\u044C \u0442\u0440\u0438 \u0447\u0438\u0441\u043B\u0430: <b>K A D</b>, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 <code>[123456] 12 3 8</code>.`);
    return true;
  }
  const t = await h.matchUpdate(m.id, ["reg", "side", "confirm"], { status: "side", stats, winner: null });
  if (!t) return true;
  await reply(
    "\u2705 \u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u043F\u0440\u0438\u043D\u044F\u0442\u0430.\n\n\u2753 <b>\u0417\u0430 \u043A\u0430\u043A\u0443\u044E \u0441\u0442\u043E\u0440\u043E\u043D\u0443 \u041D\u0410\u0427\u0418\u041D\u0410\u041B\u0410 \u0438\u0433\u0440\u0443 \u043A\u043E\u043C\u0430\u043D\u0434\u0430-\u043F\u043E\u0431\u0435\u0434\u0438\u0442\u0435\u043B\u044C?</b>\n\u0421\u043C\u043E\u0442\u0440\u0438 \u043F\u043E \u0441\u043F\u0438\u0441\u043A\u0443 \u0438\u0433\u0440\u043E\u043A\u043E\u0432 \u0432 \u043D\u0430\u0447\u0430\u043B\u0435 \u0432\u0435\u0442\u043A\u0438, \u0430 \u043D\u0435 \u043F\u043E \u0441\u043A\u0440\u0438\u043D\u0443: \u043D\u0430 \u0441\u043A\u0440\u0438\u043D\u0435 \u043F\u043E\u0431\u0435\u0434\u0438\u0442\u0435\u043B\u0438 \u043C\u043E\u0433\u0443\u0442 \u0431\u044B\u0442\u044C \u0443\u0436\u0435 \u0437\u0430 \u0434\u0440\u0443\u0433\u0443\u044E \u0441\u0442\u043E\u0440\u043E\u043D\u0443.",
    { reply_markup: { inline_keyboard: [[{ text: "\u{1F535} CT", callback_data: `win:${m.id}:ct` }, { text: "\u{1F534} T", callback_data: `win:${m.id}:t` }]] } }
  );
  return true;
}
__name(onGroupText, "onGroupText");
async function computeChanges(h, m) {
  const ids = m.roster.filter((p) => p.tg).map((p) => p.tg);
  const rating = await h.ratingOf(ids);
  const stats = m.stats || {};
  return matchChanges(m.roster.map((p) => {
    const r = p.tg ? rating[p.tg] : void 0;
    const s = stats[p.key] || [0, 0, 0];
    return { key: p.key, side: p.side, elo: r ? r.elo : START_ELO, played: r ? r.played : 0, k: s[0], a: s[1], d: s[2], real: !!r };
  }), m.winner || "ct");
}
__name(computeChanges, "computeChanges");
var sign = /* @__PURE__ */ __name((n) => n > 0 ? "+" + n : n < 0 ? "\u2212" + -n : "0", "sign");
function changeLines(m, changes) {
  const byKey = new Map(changes.map((c) => [c.key, c]));
  const stats = m.stats || {};
  const block = /* @__PURE__ */ __name((side) => m.roster.filter((p) => p.side === side).map((p) => {
    const c = byKey.get(p.key), s = stats[p.key] || [0, 0, 0];
    const tail = c ? `${c.before} \u2192 <b>${c.after}</b> (${sign(c.delta)})${c.calib ? " \xB7 \u043A\u0430\u043B\u0438\u0431\u0440." : ""}` : "\u0431\u0435\u0437 ELO (\u0434\u0435\u043C\u043E)";
    return `${esc2(p.nick)} \xB7 ${s.join("/")} \xB7 ${tail}`;
  }).join("\n"), "block");
  const won = m.winner;
  return `${SIDE_HEAD.ct} ${won === "ct" ? "\u{1F3C6} \u041F\u041E\u0411\u0415\u0414\u0410" : "\u043F\u043E\u0440\u0430\u0436\u0435\u043D\u0438\u0435"}
${block("ct")}

${SIDE_HEAD.t} ${won === "t" ? "\u{1F3C6} \u041F\u041E\u0411\u0415\u0414\u0410" : "\u043F\u043E\u0440\u0430\u0436\u0435\u043D\u0438\u0435"}
${block("t")}`;
}
__name(changeLines, "changeLines");
function previewText(m, changes) {
  return `\u{1F9EE} <b>\u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0438\u0442\u043E\u0433 \u043C\u0430\u0442\u0447\u0430 #${m.id}</b> (K/A/D \xB7 ELO)

${changeLines(m, changes)}

\u0412\u0441\u0451 \u0432\u0435\u0440\u043D\u043E \u2014 \u0436\u043C\u0438 \xAB\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C\xBB.`;
}
__name(previewText, "previewText");
function doneText(m, changes) {
  return `\u2705 <b>\u041C\u0430\u0442\u0447 #${m.id} \u0437\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D</b> \xB7 ${esc2(m.takerName)}

${changeLines(m, changes)}`;
}
__name(doneText, "doneText");
async function notifyPlayers(env, h, m, changes) {
  const token = env.BOT_TOKEN;
  const ids = changes.map((c) => Number(c.key));
  const rating = await h.ratingOf(ids);
  for (const c of changes) {
    const r = rating[c.key];
    const s = (m.stats || {})[c.key] || [0, 0, 0];
    let tail;
    if (r && r.played < CALIB_MATCHES) tail = `\u{1F3AF} \u041A\u0430\u043B\u0438\u0431\u0440\u043E\u0432\u043A\u0430 <b>${r.played}/${CALIB_MATCHES}</b>`;
    else if (r && r.played === CALIB_MATCHES) tail = `\u{1F389} \u041A\u0430\u043B\u0438\u0431\u0440\u043E\u0432\u043A\u0430 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0430! \u0422\u0432\u043E\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C: <b>${levelOf(c.after)}</b> \xB7 ${c.after} ELO`;
    else {
      const next = nextLevelAt(c.after);
      tail = `\u2B50 \u0423\u0440\u043E\u0432\u0435\u043D\u044C <b>${levelOf(c.after)}</b>` + (next ? ` \xB7 \u0434\u043E \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0433\u043E ${next - c.after} ELO` : "");
    }
    await h.notify(
      Number(c.key),
      "match",
      `${c.win ? "\u041F\u043E\u0431\u0435\u0434\u0430" : "\u041F\u043E\u0440\u0430\u0436\u0435\u043D\u0438\u0435"} \xB7 \u043C\u0430\u0442\u0447 #${m.id}${m.map ? " \xB7 " + m.map : ""}`,
      `K/A/D ${s.join("/")} \xB7 ELO ${c.delta > 0 ? "+" : ""}${c.delta}`
    );
    if (!(await h.prefsOf(Number(c.key))).ntfResult) continue;
    await botApi(token, "sendMessage", {
      chat_id: Number(c.key),
      parse_mode: "HTML",
      text: `${c.win ? "\u{1F3C6} <b>\u041F\u043E\u0431\u0435\u0434\u0430</b>" : "\u{1F480} <b>\u041F\u043E\u0440\u0430\u0436\u0435\u043D\u0438\u0435</b>"} \xB7 \u043C\u0430\u0442\u0447 #${m.id}${m.map ? " \xB7 " + esc2(m.map) : ""}
K/A/D: <b>${s.join("/")}</b>
` + (c.calib ? `ELO: ${sign(c.delta)} (\u0441\u043A\u0440\u044B\u0442 \u0434\u043E \u043A\u043E\u043D\u0446\u0430 \u043A\u0430\u043B\u0438\u0431\u0440\u043E\u0432\u043A\u0438)
` : `ELO: ${c.before} \u2192 <b>${c.after}</b> (${sign(c.delta)})
`) + tail
    });
  }
}
__name(notifyPlayers, "notifyPlayers");

// src/worker.ts
var MAX_BODY = 3e5;
var SUB_CHATS = ["@clutchfaceit", "@chatclutchfaceit"];
async function subsOf(env, userId) {
  return Promise.all(SUB_CHATS.map(async (chat) => {
    const r = await botApi(env.BOT_TOKEN, "getChatMember", { chat_id: chat, user_id: userId });
    if (!r.ok) {
      console.warn("getChatMember failed", chat, r.description);
      return true;
    }
    const st = r.result.status;
    return st === "creator" || st === "administrator" || st === "member" || st === "restricted" && !!r.result.is_member;
  }));
}
__name(subsOf, "subsOf");
function json2(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
  });
}
__name(json2, "json");
function hub(env) {
  return env.HUB.get(env.HUB.idFromName("main"));
}
__name(hub, "hub");
async function readJson(req, max = MAX_BODY) {
  const text = await req.text();
  if (text.length > max) return null;
  try {
    const v = JSON.parse(text);
    return v && typeof v === "object" ? v : null;
  } catch {
    return null;
  }
}
__name(readJson, "readJson");
async function handleApi(req, env, url, ctx) {
  const route = url.pathname.slice("/api/".length);
  if (route === "health") return json2({ ok: true, token: !!env.BOT_TOKEN });
  if (route.startsWith("av/") && req.method === "GET") {
    const data = await hub(env).avatarOf(route.slice(3));
    const m = data && /^data:(image\/[a-z]+);base64,(.+)$/.exec(data);
    if (!m) return new Response("no avatar", { status: 404 });
    const bin = Uint8Array.from(atob(m[2]), (c) => c.charCodeAt(0));
    return new Response(bin, { headers: { "Content-Type": m[1], "Cache-Control": "public, max-age=300" } });
  }
  if (!env.BOT_TOKEN) return json2({ ok: false, error: "no_token" }, 503);
  const user = await checkInitData(req.headers.get("X-Init-Data") || "", env.BOT_TOKEN);
  if (route === "log" && req.method === "POST") {
    const b = await readJson(req);
    if (b) await hub(env).logError(user?.id ?? null, String(b.msg ?? ""), String(b.build ?? ""), String(b.ua ?? ""));
    return json2({ ok: true });
  }
  if (!user) return json2({ ok: false, error: "auth" }, 401);
  const h = hub(env);
  if (route === "me" && req.method === "GET") {
    const role = await roleFor(env, h, user.id);
    const extra = { role, perms: perms(role) };
    if (url.searchParams.get("lite")) return json2({ ...await h.me(user), ...extra });
    const [me, subs] = await Promise.all([h.me(user), subsOf(env, user.id)]);
    return json2({ ...me, ...extra, subs });
  }
  if (route.startsWith("admin/")) {
    const b = req.method === "POST" ? await readJson(req) : null;
    return handleAdmin(req, env, url, ctx, h, user, route, b);
  }
  if (route === "notifs" && req.method === "GET") return json2({ ok: true, list: await h.notifs(user.id) });
  if (route === "tickets" && req.method === "GET") return json2({ ok: true, tickets: await h.myTickets(user.id) });
  if (route === "ref" && req.method === "GET") {
    const bot = await botName(env);
    return json2({ ok: true, link: bot ? `https://t.me/${bot}?start=ref_${user.id}` : "", ...await h.refInfo(user.id) });
  }
  if (route === "subs" && req.method === "GET") return json2({ ok: true, subs: await subsOf(env, user.id) });
  if (route === "friends" && req.method === "GET") return json2(await h.friends(user));
  if (route === "search" && req.method === "GET") return json2(await h.search(user, url.searchParams.get("q") || ""));
  if (req.method !== "POST") return json2({ ok: false, error: "not_found" }, 404);
  const pun = await h.activePunish(user.id);
  if (pun.ban && !["ticket", "notifs/read", "prefs"].includes(route)) return json2({ ok: false, error: "banned" }, 403);
  if (route === "match/result") {
    const b = await readJson(req, 4e6);
    if (!b) return json2({ ok: false, error: "bad_body" }, 400);
    return json2(await sendMatchResult(env, url, user, b));
  }
  const body = await readJson(req);
  if (!body) return json2({ ok: false, error: "bad_body" }, 400);
  switch (route) {
    case "register": {
      const subs = await subsOf(env, user.id);
      if (!subs[0] || !subs[1]) return json2({ ok: false, error: "not_subscribed", subs });
      return json2(await h.register(user, body));
    }
    case "avatar":
      return json2(await h.setAvatar(user, body.av));
    case "ping":
      await h.ping(user);
      return json2({ ok: true });
    case "friends/add": {
      const r = await h.friendAdd(user, body.key);
      if (r.ok && r.notify) ctx.waitUntil(friendNotice(env, url, h, r.notify.tgId, `${r.notify.nick} \u0445\u043E\u0447\u0435\u0442 \u0434\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0442\u0435\u0431\u044F \u0432 \u0434\u0440\u0443\u0437\u044C\u044F`, `${em("wave")} <b>${esc(r.notify.nick)}</b> \u0445\u043E\u0447\u0435\u0442 \u0434\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0442\u0435\u0431\u044F \u0432 \u0434\u0440\u0443\u0437\u044C\u044F`, "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0437\u0430\u044F\u0432\u043A\u0438"));
      return json2(r);
    }
    case "friends/accept": {
      const r = await h.friendAccept(user, body.key);
      if (r.ok && r.notify) ctx.waitUntil(friendNotice(env, url, h, r.notify.tgId, `${r.notify.nick} \u043F\u0440\u0438\u043D\u044F\u043B \u0442\u0432\u043E\u044E \u0437\u0430\u044F\u0432\u043A\u0443 \u0432 \u0434\u0440\u0443\u0437\u044C\u044F`, `${em("yes")} <b>${esc(r.notify.nick)}</b> \u043F\u0440\u0438\u043D\u044F\u043B \u0442\u0432\u043E\u044E \u0437\u0430\u044F\u0432\u043A\u0443 \u0432 \u0434\u0440\u0443\u0437\u044C\u044F`, "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch"));
      return json2(r);
    }
    case "friends/decline":
      return json2(await h.friendDecline(user, body.key));
    case "friends/cancel":
      return json2(await h.friendCancel(user, body.key));
    case "friends/remove":
      return json2(await h.friendRemove(user, body.key));
    case "match/new":
      if (pun.mm) return json2({ ok: false, error: "mm_ban", until: pun.mm.until, reason: pun.mm.reason });
      return json2({ ok: true, id: await h.nextMatchNo() });
    case "notifs/read":
      await h.notifsRead(user.id);
      return json2({ ok: true });
    case "prefs":
      return json2(await h.setPrefs(user.id, body.prefs));
    case "ticket": {
      const topic = ["player", "match", "bug", "other"].includes(String(body.topic)) ? String(body.topic) : "";
      const text = String(body.text || "").trim().slice(0, 1e3);
      const mid = Math.floor(Number(body.match)) || null;
      if (!topic) return json2({ ok: false, error: "bad_topic" });
      if (text.length < 10) return json2({ ok: false, error: "short_text" });
      const r = await h.ticketCreate(user.id, topic, mid && mid > 0 ? mid : null, text);
      if (r.ok) ctx.waitUntil(supportAlert(env, h, r.id, topic, text, user));
      return json2(r);
    }
    case "daily/claim": {
      const today = new Date(Date.now() + 3 * 36e5).toISOString().slice(0, 10);
      return json2(await h.dailyClaim(user.id, today));
    }
    case "notify/match":
      ctx.waitUntil(matchNotice(env, url, h, user, body));
      return json2({ ok: true });
    case "progress":
      return json2(await h.setProgress(user, body.progress));
  }
  return json2({ ok: false, error: "not_found" }, 404);
}
__name(handleApi, "handleApi");
async function sendMatchResult(env, url, user, b) {
  const h = hub(env), token = env.BOT_TOKEN;
  const chat = await h.getSetting("games_chat");
  if (!chat) return { ok: false, error: "no_group", text: "\u0411\u0435\u0441\u0435\u0434\u0430 \u043C\u043E\u0434\u0435\u0440\u0430\u0442\u043E\u0440\u043E\u0432 \u0435\u0449\u0451 \u043D\u0435 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D\u0430" };
  const me = await h.reporter(user);
  if (!me) return { ok: false, error: "not_registered" };
  let id = Math.floor(Number(b.id));
  if (!Number.isSafeInteger(id) || id <= 0) return { ok: false, error: "bad_match" };
  const m = /^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/.exec(String(b.img || ""));
  if (!m || m[2].length > 35e5) return { ok: false, error: "bad_image", text: "\u0421\u043A\u0440\u0438\u043D\u0448\u043E\u0442 \u043D\u0435 \u043F\u043E\u0434\u043E\u0448\u0451\u043B, \u0432\u044B\u0431\u0435\u0440\u0438 \u0434\u0440\u0443\u0433\u043E\u0439" };
  for (let i = 0; i < 5 && !await h.reportOnce(id, user.id); i++) id = await h.nextMatchNo();
  const clash = await h.matchGet(id);
  if (clash && !clash.roster.some((p) => p.tg === user.id)) {
    await h.reportUndo(id, user.id);
    id = await h.nextMatchNo();
    await h.reportOnce(id, user.id);
  }
  const side = /* @__PURE__ */ __name((v) => Array.isArray(v) ? v.slice(0, 5) : [], "side");
  const roster = [];
  let demo = 0;
  for (const [sd, list] of [["ct", side(b.ct)], ["t", side(b.t)]])
    for (const p of list) {
      const nick = String(p.nick ?? "\u2014").replace(/[\[\]\n]/g, "").slice(0, 24) || "\u2014";
      roster.push(p.me ? { key: String(user.id), tg: user.id, nick: me.nick, side: sd, cap: !!p.cap } : { key: "d" + ++demo, tg: null, nick, side: sd, cap: !!p.cap });
    }
  if (!roster.some((p) => p.tg)) {
    await h.reportUndo(id, user.id);
    return { ok: false, error: "bad_match" };
  }
  const line = /* @__PURE__ */ __name((p) => `${p.cap ? "\u{1F451} " : ""}${p.tg ? `<b>${esc(p.nick)}</b> \u2014 [<code>${p.tg}</code>]` : `${esc(p.nick)} \u2014 [\u0434\u0435\u043C\u043E-\u0438\u0433\u0440\u043E\u043A]`}`, "line");
  const map = String(b.map ?? "").slice(0, 20);
  const title = `\u041C\u0430\u0442\u0447 #${id} \xB7 Default`;
  const caption = `<b>[\u0422\u0415\u0421\u0422] ${esc(title)}</b>
\u041A\u0430\u0440\u0442\u0430: <b>${esc(map || "\u2014")}</b>

\u{1F535} <b>CT</b> (\u043D\u0430\u0447\u0438\u043D\u0430\u043B\u0438 \u0437\u0430 \u0441\u043F\u0435\u0446\u043D\u0430\u0437)
${roster.filter((p) => p.side === "ct").map(line).join("\n")}

\u{1F534} <b>T</b> (\u043D\u0430\u0447\u0438\u043D\u0430\u043B\u0438 \u0437\u0430 \u0430\u0442\u0430\u043A\u0443)
${roster.filter((p) => p.side === "t").map(line).join("\n")}

\u{1F4F8} \u041E\u0442\u043F\u0440\u0430\u0432\u0438\u043B: <b>${esc(me.nick)}</b> \xB7 WalkerX ID <code>${esc(me.gid)}</code>`;
  const bin = Uint8Array.from(atob(m[2]), (c) => c.charCodeAt(0));
  const file = { field: "photo", name: "result." + (m[1] === "jpeg" ? "jpg" : m[1]), type: "image/" + m[1], data: bin };
  const known = await h.matchGet(id);
  if (known) {
    const more = await botApiForm(token, "sendPhoto", {
      chat_id: known.chat,
      message_thread_id: String(known.topic),
      parse_mode: "HTML",
      caption: `\u{1F4F8} \u0415\u0449\u0451 \u0441\u043A\u0440\u0438\u043D \u043E\u0442 <b>${esc(me.nick)}</b> [<code>${user.id}</code>]`
    }, file);
    if (!more.ok) {
      await h.reportUndo(id, user.id);
      return { ok: false, error: "tg", text: "\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0441\u043A\u0440\u0438\u043D \u043C\u043E\u0434\u0435\u0440\u0430\u0442\u043E\u0440\u0430\u043C" };
    }
    return { ok: true };
  }
  const topic = await botApi(token, "createForumTopic", { chat_id: chat, name: title.slice(0, 128), icon_color: 16478047 });
  if (!topic.ok) {
    await h.reportUndo(id, user.id);
    console.error("createForumTopic", topic.description);
    return { ok: false, error: "tg", text: "\u0411\u043E\u0442 \u043D\u0435 \u0441\u043C\u043E\u0433 \u0441\u043E\u0437\u0434\u0430\u0442\u044C \u0432\u0435\u0442\u043A\u0443: \u043F\u0440\u043E\u0432\u0435\u0440\u044C, \u0447\u0442\u043E \u043E\u043D \u0430\u0434\u043C\u0438\u043D \u0441 \u043F\u0440\u0430\u0432\u043E\u043C \xAB\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0442\u0435\u043C\u0430\u043C\u0438\xBB" };
  }
  const thread = topic.result.message_thread_id;
  const sent = await botApiForm(token, "sendPhoto", {
    chat_id: chat,
    message_thread_id: String(thread),
    caption,
    parse_mode: "HTML",
    reply_markup: JSON.stringify(firstButtons(id))
  }, file);
  if (!sent.ok) {
    await h.reportUndo(id, user.id);
    console.error("sendPhoto", sent.description);
    return { ok: false, error: "tg", text: "\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0441\u043A\u0440\u0438\u043D \u043C\u043E\u0434\u0435\u0440\u0430\u0442\u043E\u0440\u0430\u043C" };
  }
  const photos = sent.result.photo || [];
  const big = photos.reduce((x, p) => !x || p.width > x.width ? p : x, null);
  await h.matchCreate({ id, chat, topic: thread, msg: sent.result.message_id, caption, roster, map, fileId: big ? big.file_id : null });
  return { ok: true };
}
__name(sendMatchResult, "sendMatchResult");
async function friendNotice(env, url, h, tgId, title, html, button) {
  await h.notify(tgId, "friend", title, "");
  if ((await h.prefsOf(tgId)).ntfFriends) await dm(env.BOT_TOKEN, url.host, tgId, html, { text: button, icon: "user" });
}
__name(friendNotice, "friendNotice");
var botUser = "";
async function botName(env) {
  if (!botUser && env.BOT_TOKEN) {
    const r = await botApi(env.BOT_TOKEN, "getMe", {});
    if (r.ok) botUser = r.result.username;
  }
  return botUser;
}
__name(botName, "botName");
var lastNotice = /* @__PURE__ */ new Map();
async function matchNotice(env, url, h, user, b) {
  const phase = String(b.phase || "");
  const key = user.id + ":" + phase;
  if (Date.now() - (lastNotice.get(key) || 0) < 2e4) return;
  lastNotice.set(key, Date.now());
  if (!(await h.prefsOf(user.id)).ntfMatch) return;
  const id = Math.floor(Number(b.id)) || 0;
  const t = /* @__PURE__ */ __name((v, n = 24) => esc(String(v ?? "").slice(0, n)), "t");
  if (phase === "found") {
    await dm(
      env.BOT_TOKEN,
      url.host,
      user.id,
      `<blockquote>${em("game")} <b>\u041C\u0410\u0422\u0427 \u041D\u0410\u0419\u0414\u0415\u041D</b></blockquote>
${em("timer")} \u0423 \u0442\u0435\u0431\u044F <b>15 \u0441\u0435\u043A\u0443\u043D\u0434</b>, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u0438\u043D\u044F\u0442\u044C \u043C\u0430\u0442\u0447 \u2014 \u0438\u043D\u0430\u0447\u0435 \u043C\u0435\u0441\u0442\u043E \u0443\u0439\u0434\u0451\u0442 \u0434\u0440\u0443\u0433\u043E\u043C\u0443.

${em("right")} \u0416\u043C\u0438 \xAB\u041F\u0440\u0438\u043D\u044F\u0442\u044C \u043C\u0430\u0442\u0447\xBB`,
      { text: "\u041F\u0440\u0438\u043D\u044F\u0442\u044C \u043C\u0430\u0442\u0447", icon: "yes" }
    );
  } else if (phase === "ready") {
    await dm(
      env.BOT_TOKEN,
      url.host,
      user.id,
      `<blockquote>${em("swords")} <b>\u041C\u0410\u0422\u0427${id ? " #" + id : ""} \xB7 \u0413\u041E\u0422\u041E\u0412 \u041A \u0418\u0413\u0420\u0415</b></blockquote>
\u{1F5FA} \u041A\u0430\u0440\u0442\u0430: <b>${t(b.map)}</b>
${em("user")} \u0425\u043E\u0441\u0442: <b>${t(b.host)}</b> \xB7 Standoff 2 ID <code>${t(b.sid, 16)}</code>
${em("hourglass")} \u0417\u0430\u0439\u0434\u0438 \u0432 \u043B\u043E\u0431\u0431\u0438 \u0437\u0430 <b>5 \u043C\u0438\u043D\u0443\u0442</b>

\u041F\u043E\u0441\u043B\u0435 \u0438\u0433\u0440\u044B \u043E\u0442\u043F\u0440\u0430\u0432\u044C \u0441\u043A\u0440\u0438\u043D \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u0430 \u0432 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0438 ${em("down")}`,
      { text: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043C\u0430\u0442\u0447", icon: "game" }
    );
  }
}
__name(matchNotice, "matchNotice");
async function supportAlert(env, h, id, topic, text, user) {
  const staff = (await h.staff()).filter((s) => ["admin", "support"].includes(s.role));
  const owner = Number(await h.getSetting("owner_id") || 0);
  const ids = new Set(staff.map((s) => s.id));
  if (owner) ids.add(owner);
  const me = await h.reporter(user);
  for (const sid of ids) await h.notify(sid, "ticket", `\u041D\u043E\u0432\u043E\u0435 \u043E\u0431\u0440\u0430\u0449\u0435\u043D\u0438\u0435 #${id}`, `${me ? me.nick : user.id}: ${text.slice(0, 140)}`);
}
__name(supportAlert, "supportAlert");
function appUrl2(url) {
  return "https://" + url.host + "/";
}
__name(appUrl2, "appUrl");
function welcomeText(name, profile) {
  const head = /* @__PURE__ */ __name((n) => `<blockquote>${em("wave")} \u041F\u0440\u0438\u0432\u0435\u0442, <b>${esc(n)}</b></blockquote>
`, "head");
  if (!profile) {
    return {
      text: head(name) + `\u0414\u043B\u044F \u043D\u0430\u0447\u0430\u043B\u0430 \u0442\u0435\u0431\u0435 \u043D\u0443\u0436\u043D\u043E \u043F\u0440\u043E\u0439\u0442\u0438 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044E: \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u043F\u0440\u0430\u0432\u0438\u043B\u0430 \u0438 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u0442\u044C \u0441\u0432\u043E\u0439 WalkerX ID.

\u0416\u043C\u0438 \u043A\u043D\u043E\u043F\u043A\u0443 \u043D\u0438\u0436\u0435 ${em("down")}`,
      button: "\u041F\u0440\u043E\u0439\u0442\u0438 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044E",
      icon: E.shield[0]
    };
  }
  return {
    text: head(profile.nick) + ((profile.played ?? 0) < CALIB_MATCHES ? `${em("target")} \u041A\u0430\u043B\u0438\u0431\u0440\u043E\u0432\u043A\u0430 <b>${profile.played ?? 0}/${CALIB_MATCHES}</b> \u2014 \u0441\u044B\u0433\u0440\u0430\u0439 ${CALIB_MATCHES} \u043C\u0430\u0442\u0447\u0435\u0439, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u0438 ELO.

` : `${em("trophy")} \u0423\u0440\u043E\u0432\u0435\u043D\u044C <b>${levelOf(profile.elo ?? 1e3)}</b> \xB7 <b>${profile.elo}</b> ELO

`) + `\u0416\u043C\u0438 \xAB\u0418\u0433\u0440\u0430\u0442\u044C\xBB, \u0447\u0442\u043E\u0431\u044B \u043D\u0430\u0439\u0442\u0438 \u043C\u0430\u0442\u0447 ${em("down")}`,
    button: "\u0418\u0433\u0440\u0430\u0442\u044C",
    icon: E.game[0]
  };
}
__name(welcomeText, "welcomeText");
async function sendWelcome(env, url, chatId, from) {
  const token = env.BOT_TOKEN;
  const me = await hub(env).me(from);
  const profile = me.ok && "profile" in me ? me.profile : null;
  const name = from.first_name || from.username || "\u0438\u0433\u0440\u043E\u043A";
  const { text, button, icon } = welcomeText(name, profile);
  const reply_markup = { inline_keyboard: [[{ text: button, web_app: { url: appUrl2(url) }, icon_custom_emoji_id: icon }]] };
  const body = { chat_id: chatId, text, parse_mode: "HTML", reply_markup, link_preview_options: { is_disabled: true } };
  const r = await botApi(token, "sendMessage", body);
  if (!r.ok) {
    console.warn("welcome with animated emoji refused", r.description);
    const plain2 = text.replace(/<tg-emoji emoji-id="\d+">([^<]*)<\/tg-emoji>/g, "$1");
    await botApi(token, "sendMessage", { ...body, text: plain2, reply_markup: { inline_keyboard: [[{ text: button, web_app: { url: appUrl2(url) } }]] } });
  }
}
__name(sendWelcome, "sendWelcome");
async function handleWebhook(req, env, url, ctx) {
  if (req.method !== "POST" || !env.BOT_TOKEN) return new Response("no", { status: 404 });
  if (req.headers.get("X-Telegram-Bot-Api-Secret-Token") !== await webhookSecret(env.BOT_TOKEN))
    return new Response("forbidden", { status: 403 });
  const upd = await readJson(req);
  const cb = upd?.callback_query;
  if (cb) {
    try {
      await onCallback(env, hub(env), cb);
    } catch (e) {
      console.error("callback failed", cb.data, e);
    }
    return new Response("ok");
  }
  const gm = upd?.message;
  if (gm && (gm.chat.type === "supergroup" || gm.chat.type === "group") && gm.from && /^\/(bind|unbind)(@\w+)?\b/.test(gm.text || "")) {
    ctx.waitUntil(groupCommand(env, gm));
    return new Response("ok");
  }
  if (gm && gm.chat.type === "supergroup" && gm.message_thread_id && gm.text) {
    try {
      await onGroupText(env, hub(env), gm);
    } catch (e) {
      console.error("group text failed", e);
    }
    return new Response("ok");
  }
  const msg = upd?.message;
  if (msg && msg.chat.type === "private" && msg.from) {
    const from = msg.from;
    ctx.waitUntil((async () => {
      await hub(env).botSeen(from);
      const text = (msg.text || "").trim();
      const ref = /^\/start\s+ref_(\d+)/.exec(text);
      if (ref) await hub(env).botRef(from.id, Number(ref[1]));
      if (text.startsWith("/start") || text.startsWith("/play") || text.startsWith("/help") || !text.startsWith("/"))
        await sendWelcome(env, url, msg.chat.id, from);
    })());
  }
  return new Response("ok");
}
__name(handleWebhook, "handleWebhook");
async function groupCommand(env, m) {
  const token = env.BOT_TOKEN, chat = m.chat.id;
  const reply = /* @__PURE__ */ __name((text) => botApi(token, "sendMessage", { chat_id: chat, text, parse_mode: "HTML", message_thread_id: m.message_thread_id, reply_parameters: { message_id: m.message_id, allow_sending_without_reply: true } }), "reply");
  const who = await botApi(token, "getChatMember", { chat_id: chat, user_id: m.from.id });
  if (!who.ok || !["creator", "administrator"].includes(who.result.status)) {
    await reply("\u041F\u0440\u0438\u0432\u044F\u0437\u0430\u0442\u044C \u0431\u0435\u0441\u0435\u0434\u0443 \u043C\u043E\u0436\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0430\u0434\u043C\u0438\u043D.");
    return;
  }
  if ((m.text || "").startsWith("/unbind")) {
    await hub(env).setSetting("games_chat", null);
    await reply("\u0411\u0435\u0441\u0435\u0434\u0430 \u043E\u0442\u0432\u044F\u0437\u0430\u043D\u0430: \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B \u043C\u0430\u0442\u0447\u0435\u0439 \u0441\u044E\u0434\u0430 \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435 \u043F\u0440\u0438\u0445\u043E\u0434\u044F\u0442.");
    return;
  }
  if (!m.chat.is_forum) {
    await reply("\u0412\u043A\u043B\u044E\u0447\u0438 \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445 \u0433\u0440\u0443\u043F\u043F\u044B \xAB\u0422\u0435\u043C\u044B\xBB (Topics) \u2014 \u0431\u043E\u0442 \u0441\u043E\u0437\u0434\u0430\u0451\u0442 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u0443\u044E \u0432\u0435\u0442\u043A\u0443 \u043D\u0430 \u043A\u0430\u0436\u0434\u044B\u0439 \u043C\u0430\u0442\u0447. \u041F\u043E\u0442\u043E\u043C \u0441\u043D\u043E\u0432\u0430 \u043D\u0430\u043F\u0438\u0448\u0438 /bind.");
    return;
  }
  const me = await botApi(token, "getMe", {});
  const rights = me.ok ? await botApi(token, "getChatMember", { chat_id: chat, user_id: me.result.id }) : null;
  if (!rights || !rights.ok || rights.result.status !== "administrator" || !rights.result.can_manage_topics) {
    await reply("\u0421\u0434\u0435\u043B\u0430\u0439 \u0431\u043E\u0442\u0430 \u0430\u0434\u043C\u0438\u043D\u043E\u043C \u0441 \u043F\u0440\u0430\u0432\u043E\u043C \xAB\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0442\u0435\u043C\u0430\u043C\u0438\xBB, \u043F\u043E\u0442\u043E\u043C \u0441\u043D\u043E\u0432\u0430 \u043D\u0430\u043F\u0438\u0448\u0438 /bind.");
    return;
  }
  await hub(env).setSetting("games_chat", String(chat));
  await reply(`\u2705 \u0411\u0435\u0441\u0435\u0434\u0430 <b>${esc(m.chat.title || "")}</b> \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D\u0430. \u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B \u043C\u0430\u0442\u0447\u0435\u0439 \u0431\u0443\u0434\u0443\u0442 \u043F\u0440\u0438\u0445\u043E\u0434\u0438\u0442\u044C \u0441\u044E\u0434\u0430 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u043C\u0438 \u0432\u0435\u0442\u043A\u0430\u043C\u0438.`);
}
__name(groupCommand, "groupCommand");
function page(title, body) {
  return new Response(
    `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><body style="margin:0;padding:24px;background:#0B0B0C;color:#fff;font:16px/1.5 system-ui,sans-serif"><h2 style="color:#FF5500;margin-top:0">${title}</h2>${body}</body>`,
    { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } }
  );
}
__name(page, "page");
async function handleSetup(env, url) {
  if (!env.BOT_TOKEN)
    return page("\u0422\u043E\u043A\u0435\u043D \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D", "<p>\u0414\u043E\u0431\u0430\u0432\u044C \u0441\u0435\u043A\u0440\u0435\u0442 <b>BOT_TOKEN</b> \u0432 Cloudflare: Worker \u2192 Settings \u2192 Variables and Secrets \u2192 Add \u2192 \u0442\u0438\u043F Secret. \u041F\u043E\u0442\u043E\u043C \u043E\u0442\u043A\u0440\u043E\u0439 \u044D\u0442\u0443 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0441\u043D\u043E\u0432\u0430.</p>");
  const token = env.BOT_TOKEN;
  const app = appUrl2(url);
  const me = await botApi(token, "getMe", {});
  if (!me.ok) {
    if ((me.description || "").startsWith("network"))
      return page("Telegram \u043D\u0435 \u043E\u0442\u0432\u0435\u0442\u0438\u043B", "<p>\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u0432\u044F\u0437\u0430\u0442\u044C\u0441\u044F \u0441 Telegram. \u041E\u0431\u043D\u043E\u0432\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0447\u0435\u0440\u0435\u0437 \u043C\u0438\u043D\u0443\u0442\u0443.</p>");
    return page("\u0422\u043E\u043A\u0435\u043D \u043D\u0435 \u043F\u043E\u0434\u043E\u0448\u0451\u043B", `<p>Telegram \u043E\u0442\u0432\u0435\u0442\u0438\u043B: ${esc(me.description || "?")}. \u041F\u0440\u043E\u0432\u0435\u0440\u044C BOT_TOKEN \u0432 Cloudflare.</p>`);
  }
  const steps = [];
  steps.push(["Webhook", await botApi(token, "setWebhook", {
    url: "https://" + url.host + "/tg/webhook",
    secret_token: await webhookSecret(token),
    allowed_updates: ["message", "callback_query"],
    max_connections: 40
  })]);
  steps.push(["\u041A\u043D\u043E\u043F\u043A\u0430 \u043C\u0435\u043D\u044E \xAB\u0418\u0433\u0440\u0430\u0442\u044C\xBB", await botApi(token, "setChatMenuButton", {
    menu_button: { type: "web_app", text: "\u0418\u0433\u0440\u0430\u0442\u044C", web_app: { url: app } }
  })]);
  steps.push(["\u041A\u043E\u043C\u0430\u043D\u0434\u044B", await botApi(token, "setMyCommands", {
    commands: [{ command: "start", description: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch Faceit" }]
  })]);
  const stats = await hub(env).stats();
  const rows = steps.map(([n, r]) => `<li>${r.ok ? "\u2705" : "\u274C"} ${n}${r.ok ? "" : " \u2014 " + esc(r.description || "?")}</li>`).join("");
  const bot = esc(me.result.username);
  return page("\u0411\u043E\u0442 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0451\u043D", `<p>\u0411\u043E\u0442 <b>@${bot}</b> \u0442\u0435\u043F\u0435\u0440\u044C \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u0447\u0435\u0440\u0435\u0437 <b>${esc(url.host)}</b>.</p><ul>${rows}</ul><p>\u041C\u0438\u043D\u0438\u0430\u043F\u043F: <a style="color:#FF7A33" href="${esc(app)}">${esc(app)}</a></p><p>\u0418\u0433\u0440\u043E\u043A\u043E\u0432: ${stats.players} \xB7 \u043F\u0438\u0441\u0430\u043B\u0438 \u0431\u043E\u0442\u0443: ${stats.botUsers}</p><p><a style="color:#FF7A33" href="https://t.me/${bot}">\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0431\u043E\u0442\u0430</a></p>`);
}
__name(handleSetup, "handleSetup");
var worker_default = {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    try {
      if (url.pathname.startsWith("/api/")) return await handleApi(req, env, url, ctx);
      if (url.pathname === "/tg/webhook") return await handleWebhook(req, env, url, ctx);
      if (url.pathname === "/tg/setup") return await handleSetup(env, url);
    } catch (e) {
      console.error("request failed", url.pathname, e);
      return json2({ ok: false, error: "server" }, 500);
    }
    return env.ASSETS.fetch(req);
  }
};
export {
  Hub,
  worker_default as default,
  welcomeText
};
//# sourceMappingURL=worker.js.map
