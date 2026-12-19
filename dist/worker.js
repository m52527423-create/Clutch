var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// src/hub.ts
import { DurableObject } from "cloudflare:workers";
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
      createdAt: Number(r.created_at)
    };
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
    return { ok: true, profile: this.profileOf(r), progress };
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
    const json2 = JSON.stringify(p);
    if (json2.length > MAX_PROGRESS) return { ok: false, error: "bad_progress" };
    if (!this.row(user.id)) return { ok: false, error: "not_registered" };
    this.sql.exec("UPDATE players SET progress = ?, updated_at = ? WHERE tg_id = ?", json2, Date.now(), user.id);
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
      seen
    };
  }
  players(ids) {
    if (!ids.length) return [];
    const rows = this.sql.exec(`SELECT tg_id, nick, gid, device, avatar IS NOT NULL AS avatar, progress, seen_at FROM players WHERE tg_id IN (${ids.map(() => "?").join(",")})`, ...ids).toArray();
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
      `SELECT tg_id, nick, gid, device, avatar IS NOT NULL AS avatar, progress, seen_at FROM players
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
  async stats() {
    const one = /* @__PURE__ */ __name((q) => Number(this.sql.exec(q).one().n), "one");
    return {
      players: one("SELECT COUNT(*) AS n FROM players"),
      botUsers: one("SELECT COUNT(*) AS n FROM bot_users"),
      errors: one("SELECT COUNT(*) AS n FROM client_errors")
    };
  }
};
function tgName(u) {
  return [u.first_name, u.last_name].filter(Boolean).join(" ").slice(0, 64);
}
__name(tgName, "tgName");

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
function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
  });
}
__name(json, "json");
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
  if (route === "health") return json({ ok: true, token: !!env.BOT_TOKEN });
  if (route.startsWith("av/") && req.method === "GET") {
    const data = await hub(env).avatarOf(route.slice(3));
    const m = data && /^data:(image\/[a-z]+);base64,(.+)$/.exec(data);
    if (!m) return new Response("no avatar", { status: 404 });
    const bin = Uint8Array.from(atob(m[2]), (c) => c.charCodeAt(0));
    return new Response(bin, { headers: { "Content-Type": m[1], "Cache-Control": "public, max-age=300" } });
  }
  if (!env.BOT_TOKEN) return json({ ok: false, error: "no_token" }, 503);
  const user = await checkInitData(req.headers.get("X-Init-Data") || "", env.BOT_TOKEN);
  if (route === "log" && req.method === "POST") {
    const b = await readJson(req);
    if (b) await hub(env).logError(user?.id ?? null, String(b.msg ?? ""), String(b.build ?? ""), String(b.ua ?? ""));
    return json({ ok: true });
  }
  if (!user) return json({ ok: false, error: "auth" }, 401);
  const h = hub(env);
  if (route === "me" && req.method === "GET") {
    const [me, subs] = await Promise.all([h.me(user), subsOf(env, user.id)]);
    return json({ ...me, subs });
  }
  if (route === "subs" && req.method === "GET") return json({ ok: true, subs: await subsOf(env, user.id) });
  if (route === "friends" && req.method === "GET") return json(await h.friends(user));
  if (route === "search" && req.method === "GET") return json(await h.search(user, url.searchParams.get("q") || ""));
  if (req.method !== "POST") return json({ ok: false, error: "not_found" }, 404);
  if (route === "match/result") {
    const b = await readJson(req, 4e6);
    if (!b) return json({ ok: false, error: "bad_body" }, 400);
    return json(await sendMatchResult(env, url, user, b));
  }
  const body = await readJson(req);
  if (!body) return json({ ok: false, error: "bad_body" }, 400);
  switch (route) {
    case "register": {
      const subs = await subsOf(env, user.id);
      if (!subs[0] || !subs[1]) return json({ ok: false, error: "not_subscribed", subs });
      return json(await h.register(user, body));
    }
    case "avatar":
      return json(await h.setAvatar(user, body.av));
    case "ping":
      await h.ping(user);
      return json({ ok: true });
    case "friends/add": {
      const r = await h.friendAdd(user, body.key);
      if (r.ok && r.notify) ctx.waitUntil(notifyFriend(env, url, r.notify.tgId, `\u{1F44B} <b>${esc(r.notify.nick)}</b> \u0445\u043E\u0447\u0435\u0442 \u0434\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0442\u0435\u0431\u044F \u0432 \u0434\u0440\u0443\u0437\u044C\u044F`, "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0437\u0430\u044F\u0432\u043A\u0438"));
      return json(r);
    }
    case "friends/accept": {
      const r = await h.friendAccept(user, body.key);
      if (r.ok && r.notify) ctx.waitUntil(notifyFriend(env, url, r.notify.tgId, `\u{1F91D} <b>${esc(r.notify.nick)}</b> \u043F\u0440\u0438\u043D\u044F\u043B \u0442\u0432\u043E\u044E \u0437\u0430\u044F\u0432\u043A\u0443 \u0432 \u0434\u0440\u0443\u0437\u044C\u044F`, "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch"));
      return json(r);
    }
    case "friends/decline":
      return json(await h.friendDecline(user, body.key));
    case "friends/cancel":
      return json(await h.friendCancel(user, body.key));
    case "friends/remove":
      return json(await h.friendRemove(user, body.key));
    case "progress":
      return json(await h.setProgress(user, body.progress));
  }
  return json({ ok: false, error: "not_found" }, 404);
}
__name(handleApi, "handleApi");
async function sendMatchResult(env, url, user, b) {
  const h = hub(env), token = env.BOT_TOKEN;
  const chat = await h.getSetting("games_chat");
  if (!chat) return { ok: false, error: "no_group", text: "\u0411\u0435\u0441\u0435\u0434\u0430 \u043C\u043E\u0434\u0435\u0440\u0430\u0442\u043E\u0440\u043E\u0432 \u0435\u0449\u0451 \u043D\u0435 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D\u0430" };
  const me = await h.reporter(user);
  if (!me) return { ok: false, error: "not_registered" };
  const id = Math.floor(Number(b.id));
  if (!Number.isSafeInteger(id) || id <= 0) return { ok: false, error: "bad_match" };
  const m = /^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/.exec(String(b.img || ""));
  if (!m || m[2].length > 35e5) return { ok: false, error: "bad_image", text: "\u0421\u043A\u0440\u0438\u043D\u0448\u043E\u0442 \u043D\u0435 \u043F\u043E\u0434\u043E\u0448\u0451\u043B, \u0432\u044B\u0431\u0435\u0440\u0438 \u0434\u0440\u0443\u0433\u043E\u0439" };
  if (!await h.reportOnce(id, user.id)) return { ok: false, error: "already", text: "\u0422\u044B \u0443\u0436\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u043B \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u044D\u0442\u043E\u0433\u043E \u043C\u0430\u0442\u0447\u0430" };
  const line = /* @__PURE__ */ __name((p) => {
    const nick = esc(String(p.nick ?? "\u2014").slice(0, 24));
    return p.me ? `${p.cap ? "\u{1F451} " : ""}<b>${nick}</b> \u2014 [<code>${user.id}</code>]` : `${p.cap ? "\u{1F451} " : ""}${nick} \u2014 [\u0434\u0435\u043C\u043E-\u0438\u0433\u0440\u043E\u043A]`;
  }, "line");
  const side = /* @__PURE__ */ __name((v) => Array.isArray(v) ? v.slice(0, 5) : [], "side");
  const map = esc(String(b.map ?? "\u2014").slice(0, 20));
  const title = `[\u0422\u0415\u0421\u0422] \u041C\u0430\u0442\u0447 #${id} \xB7 Default`;
  const caption = `<b>${esc(title)}</b>
\u041A\u0430\u0440\u0442\u0430: <b>${map}</b>

\u{1F535} <b>CT</b> (\u043D\u0430\u0447\u0438\u043D\u0430\u043B\u0438 \u0437\u0430 \u0441\u043F\u0435\u0446\u043D\u0430\u0437)
${side(b.ct).map(line).join("\n")}

\u{1F534} <b>T</b> (\u043D\u0430\u0447\u0438\u043D\u0430\u043B\u0438 \u0437\u0430 \u0430\u0442\u0430\u043A\u0443)
${side(b.t).map(line).join("\n")}

\u{1F4F8} \u041E\u0442\u043F\u0440\u0430\u0432\u0438\u043B: <b>${esc(me.nick)}</b> \xB7 WalkerX ID <code>${esc(me.gid)}</code> \xB7 [<code>${user.id}</code>]`;
  const topic = await botApi(token, "createForumTopic", { chat_id: chat, name: title.slice(0, 128), icon_color: 16478047 });
  if (!topic.ok) {
    await h.reportUndo(id, user.id);
    console.error("createForumTopic", topic.description);
    return { ok: false, error: "tg", text: "\u0411\u043E\u0442 \u043D\u0435 \u0441\u043C\u043E\u0433 \u0441\u043E\u0437\u0434\u0430\u0442\u044C \u0432\u0435\u0442\u043A\u0443: \u043F\u0440\u043E\u0432\u0435\u0440\u044C, \u0447\u0442\u043E \u043E\u043D \u0430\u0434\u043C\u0438\u043D \u0441 \u043F\u0440\u0430\u0432\u043E\u043C \xAB\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0442\u0435\u043C\u0430\u043C\u0438\xBB" };
  }
  const bin = Uint8Array.from(atob(m[2]), (c) => c.charCodeAt(0));
  const sent = await botApiForm(token, "sendPhoto", {
    chat_id: chat,
    message_thread_id: String(topic.result.message_thread_id),
    caption: caption.slice(0, 1024),
    parse_mode: "HTML",
    reply_markup: JSON.stringify({ inline_keyboard: [[{ text: "\u{1F4DD} \u0417\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u0442\u044C", callback_data: "reg:" + id }]] })
  }, { field: "photo", name: "result." + (m[1] === "jpeg" ? "jpg" : m[1]), type: "image/" + m[1], data: bin });
  if (!sent.ok) {
    await h.reportUndo(id, user.id);
    console.error("sendPhoto", sent.description);
    return { ok: false, error: "tg", text: "\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0441\u043A\u0440\u0438\u043D \u043C\u043E\u0434\u0435\u0440\u0430\u0442\u043E\u0440\u0430\u043C" };
  }
  return { ok: true };
}
__name(sendMatchResult, "sendMatchResult");
async function notifyFriend(env, url, tgId, text, button) {
  await botApi(env.BOT_TOKEN, "sendMessage", {
    chat_id: tgId,
    text,
    parse_mode: "HTML",
    reply_markup: { inline_keyboard: [[{ text: button, web_app: { url: appUrl(url) } }]] }
  });
}
__name(notifyFriend, "notifyFriend");
function appUrl(url) {
  return "https://" + url.host + "/";
}
__name(appUrl, "appUrl");
var E = {
  logo: ["5251232538864668189", "\u26A1"],
  wave: ["5472055112702629499", "\u{1F44B}"],
  down: ["5470177992950946662", "\u{1F447}"],
  target: ["5310278924616356636", "\u{1F3AF}"],
  game: ["5309950797704865693", "\u{1F3AE}"],
  shield: ["5017108172138087141", "\u{1F6E1}"],
  rocket: ["5837194806798848080", "\u{1F680}"],
  trophy: ["5312315739842026755", "\u{1F3C6}"]
};
var em = /* @__PURE__ */ __name((k) => `<tg-emoji emoji-id="${E[k][0]}">${E[k][1]}</tg-emoji>`, "em");
function welcomeText(name, profile) {
  const head = `<blockquote><b>CLUTCH FACEIT</b></blockquote>
`;
  if (!profile) {
    return {
      text: head + `${em("wave")} \u041F\u0440\u0438\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u044E \u0442\u0435\u0431\u044F, <b>${esc(name)}</b>!

\u0414\u043B\u044F \u043D\u0430\u0447\u0430\u043B\u0430 \u0442\u0435\u0431\u0435 \u043D\u0443\u0436\u043D\u043E \u043F\u0440\u043E\u0439\u0442\u0438 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044E: \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u043F\u0440\u0430\u0432\u0438\u043B\u0430 \u0438 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u0442\u044C \u0441\u0432\u043E\u0439 WalkerX ID.

\u0416\u043C\u0438 \u043A\u043D\u043E\u043F\u043A\u0443 \u043D\u0438\u0436\u0435 ${em("down")}`,
      button: "\u041F\u0440\u043E\u0439\u0442\u0438 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044E"
    };
  }
  return {
    text: head + `${em("wave")} \u0421 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0435\u043D\u0438\u0435\u043C, <b>${esc(profile.nick)}</b>!

${em("target")} \u041A\u0430\u043B\u0438\u0431\u0440\u043E\u0432\u043A\u0430 <b>0/10</b> \u2014 \u0441\u044B\u0433\u0440\u0430\u0439 10 \u043C\u0430\u0442\u0447\u0435\u0439, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u0438 ELO.

\u0416\u043C\u0438 \xAB\u0418\u0433\u0440\u0430\u0442\u044C\xBB, \u0447\u0442\u043E\u0431\u044B \u043D\u0430\u0439\u0442\u0438 \u043C\u0430\u0442\u0447 ${em("down")}`,
    button: "\u0418\u0433\u0440\u0430\u0442\u044C"
  };
}
__name(welcomeText, "welcomeText");
async function sendWelcome(env, url, chatId, from) {
  const token = env.BOT_TOKEN;
  const me = await hub(env).me(from);
  const profile = me.ok && "profile" in me ? me.profile : null;
  const name = from.first_name || from.username || "\u0438\u0433\u0440\u043E\u043A";
  const { text, button } = welcomeText(name, profile);
  const reply_markup = { inline_keyboard: [[{ text: button, web_app: { url: appUrl(url) } }]] };
  const body = { chat_id: chatId, text, parse_mode: "HTML", reply_markup, link_preview_options: { is_disabled: true } };
  const r = await botApi(token, "sendMessage", body);
  if (!r.ok) {
    const plain = text.replace(/<tg-emoji emoji-id="\d+">([^<]*)<\/tg-emoji>/g, "$1");
    await botApi(token, "sendMessage", { ...body, text: plain });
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
    ctx.waitUntil(botApi(env.BOT_TOKEN, "answerCallbackQuery", { callback_query_id: cb.id, text: "\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F \u043C\u0430\u0442\u0447\u0430 \u0447\u0435\u0440\u0435\u0437 \u0431\u043E\u0442\u0430 \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F \u0432 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u043C \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0438", show_alert: true }));
    return new Response("ok");
  }
  const gm = upd?.message;
  if (gm && (gm.chat.type === "supergroup" || gm.chat.type === "group") && gm.from && /^\/(bind|unbind)(@\w+)?\b/.test(gm.text || "")) {
    ctx.waitUntil(groupCommand(env, gm));
    return new Response("ok");
  }
  const msg = upd?.message;
  if (msg && msg.chat.type === "private" && msg.from) {
    const from = msg.from;
    ctx.waitUntil((async () => {
      await hub(env).botSeen(from);
      const text = (msg.text || "").trim();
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
var esc = /* @__PURE__ */ __name((s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]), "esc");
async function handleSetup(env, url) {
  if (!env.BOT_TOKEN)
    return page("\u0422\u043E\u043A\u0435\u043D \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D", "<p>\u0414\u043E\u0431\u0430\u0432\u044C \u0441\u0435\u043A\u0440\u0435\u0442 <b>BOT_TOKEN</b> \u0432 Cloudflare: Worker \u2192 Settings \u2192 Variables and Secrets \u2192 Add \u2192 \u0442\u0438\u043F Secret. \u041F\u043E\u0442\u043E\u043C \u043E\u0442\u043A\u0440\u043E\u0439 \u044D\u0442\u0443 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0441\u043D\u043E\u0432\u0430.</p>");
  const token = env.BOT_TOKEN;
  const app = appUrl(url);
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
      return json({ ok: false, error: "server" }, 500);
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
