var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// src/qual.ts
var DAY = 864e5;
var QUAL = { days: 30, games: 20, rate: 0.9, grace: 2 * DAY, warn: 3 * DAY };
var leagueName = /* @__PURE__ */ __name((lg) => lg === "q" ? "Qual League" : "Default", "leagueName");
var stdFrom = /* @__PURE__ */ __name((from, end) => Math.max(from, end - QUAL.days * DAY), "stdFrom");
var stdOk = /* @__PURE__ */ __name((games, rate) => games >= QUAL.games && Math.round(rate * 100) >= Math.round(QUAL.rate * 100), "stdOk");

// src/hub.ts
import { DurableObject } from "cloudflare:workers";

// src/ownemoji.ts
var PACK = [
  ["logo", "01_logo", "\u26A1", , true],
  ["coin", "02_coin", "\u{1FA99}", ["\u{1F4B0}", "\u{1F4B5}"]],
  ["fire", "03_fire", "\u{1F525}"],
  ["game", "04_gamepad", "\u{1F3AE}"],
  ["swords", "05_swords", "\u2694\uFE0F"],
  ["target", "06_target", "\u{1F3AF}"],
  ["trophy", "07_trophy", "\u{1F3C6}"],
  ["shield", "08_shield", "\u{1F6E1}"],
  ["timer", "09_timer", "\u23F1", ["\u23F0", "\u{1F552}", "\u{1F550}"]],
  ["rocket", "10_rocket", "\u{1F680}"],
  ["warn", "11_warn", "\u26A0\uFE0F", ["\u203C\uFE0F", "\u2757"]],
  ["ban", "12_ban", "\u{1F528}"],
  ["mega", "13_megaphone", "\u{1F4E2}", ["\u{1F4E3}"]],
  ["gift", "14_gift", "\u{1F381}"],
  ["case", "15_case", "\u{1F4BC}", ["\u{1F4E6}"]],
  ["elo", "16_elo", "\u{1F4C8}"],
  ["support", "17_support", "\u{1F3A7}"],
  ["mvp", "18_mvp", "\u{1F947}"],
  ["down", "19_down", "\u{1F447}", ["\u2B07\uFE0F"]],
  ["live", "20_live", "\u{1F534}", , true],
  // 30.12: one for every kind of message (design/emoji/emoji63.py)
  ["win", "21_win", "\u{1F389}", , true],
  ["lose", "22_lose", "\u{1F494}", , true],
  ["party", "23_party", "\u{1F465}"],
  ["invite", "24_invite", "\u{1F4E8}"],
  ["bell", "25_bell", "\u{1F514}"],
  ["yes", "26_yes", "\u2705"],
  ["no", "27_no", "\u274C"],
  ["user", "28_user", "\u{1F464}", ["\u{1F3AD}"]],
  ["hourglass", "29_hourglass", "\u23F3"],
  ["wave", "30_wave", "\u{1F44B}", ["\u{1F64B}"]],
  ["right", "31_right", "\u{1F449}"],
  ["chart", "32_chart", "\u{1F4CA}", ["\u{1F9EE}"]],
  ["calendar", "33_calendar", "\u{1F5D3}", ["\u{1F4C5}"]],
  ["link", "34_link", "\u{1F517}", ["\u{1F4CE}"]],
  ["map", "35_map", "\u{1F5FA}"],
  ["star", "36_star", "\u2B50"],
  ["crown", "37_crown", "\u{1F451}"],
  ["lock", "38_lock", "\u{1F512}"],
  ["unlock", "39_unlock", "\u{1F513}"],
  ["stop", "40_stop", "\u26D4", ["\u{1F6AB}"]],
  ["drop", "41_drop", "\u{1FA82}"],
  ["wheel", "42_wheel", "\u{1F3A1}"],
  ["clan", "43_clan", "\u{1F3F0}"],
  ["camera", "44_camera", "\u{1F4F8}", ["\u{1F4F7}", "\u{1F3AC}"]],
  ["note", "45_note", "\u{1F4DD}", ["\u{1F4CB}", "\u270F\uFE0F", "\u{1F9FE}", "\u{1F4C4}", "\u{1F5C2}"]],
  ["id", "46_id", "\u{1F194}", ["\u{1F516}"]],
  ["cart", "47_cart", "\u{1F6D2}"],
  ["chat", "48_chat", "\u{1F4AC}"],
  ["bot", "49_bot", "\u{1F916}"],
  ["eyes", "50_eyes", "\u{1F440}", ["\u{1F441}", "\u{1F50E}"]],
  ["door", "51_door", "\u{1F6AA}"],
  ["back", "52_back", "\u21A9\uFE0F", ["\u{1F504}", "\u{1F501}"]],
  ["skull", "53_skull", "\u{1F480}"],
  ["medal", "54_medal", "\u{1F396}"],
  ["ticket", "55_ticket", "\u{1F39F}", ["\u{1F511}"]],
  ["gear", "56_gear", "\u2699\uFE0F", ["\u{1F527}"]],
  ["trash", "57_trash", "\u{1F5D1}"],
  ["phone", "58_phone", "\u{1F4F1}", ["\u{1F4DE}", "\u{1F4F2}"]],
  ["flag", "59_flag", "\u{1F6A9}"],
  ["ct", "60_ct", "\u{1F535}", ["\u{1F499}"]],
  ["t", "61_t", "\u{1F7E0}", ["\u{1F9E1}"]],
  ["new", "62_new", "\u{1F195}"],
  ["mute", "63_mute", "\u{1F910}"],
  ["fall", "64_fall", "\u{1F4C9}"],
  // the level badges, the project's own pictures with a light running round the rim (design/emoji/levels.py): calibration, Default 1–10, QUAL 1–10
  ["lv0", "lv00.webm", "\u{1F510}", , true],
  ...["1\uFE0F\u20E3", "2\uFE0F\u20E3", "3\uFE0F\u20E3", "4\uFE0F\u20E3", "5\uFE0F\u20E3", "6\uFE0F\u20E3", "7\uFE0F\u20E3", "8\uFE0F\u20E3", "9\uFE0F\u20E3", "\u{1F51F}"].map((c, i) => ["lv" + (i + 1), `lv${String(i + 1).padStart(2, "0")}.webm`, c]),
  ...["\u{1F55C}", "\u{1F55D}", "\u{1F55E}", "\u{1F55F}", "\u{1F560}", "\u{1F561}", "\u{1F562}", "\u{1F563}", "\u{1F564}", "\u{1F565}"].map((c, i) => ["ql" + (i + 1), `ql${String(i + 1).padStart(2, "0")}.webm`, c, void 0, true])
];
var bare = /* @__PURE__ */ __name((c) => c.replace(/\uFE0F/g, ""), "bare");
var packKey = /* @__PURE__ */ __name((c) => PACK.find((p) => bare(p[2]) === bare(c))?.[0] ?? null, "packKey");
var own = {};
var chars = {};
var re = null;
var lead = null;
var ownId = /* @__PURE__ */ __name((key) => own[key], "ownId");
function setOwn(json3) {
  own = {};
  chars = {};
  re = lead = null;
  try {
    for (const [k, v] of Object.entries(JSON.parse(json3 || "{}"))) if (/^\d{5,25}$/.test(String(v))) own[k] = String(v);
  } catch {
  }
  for (const [k, , c, also, quiet] of PACK) if (own[k] && !quiet) for (const x of [c, ...also || []]) chars[bare(x)] = own[k];
  const L = Object.keys(chars).map((c) => [...c].join("\uFE0F?")).join("|");
  if (L) {
    re = new RegExp(`(?:${L})\uFE0F?`, "gu");
    lead = new RegExp(`^(${L})\uFE0F?\\s+(?=\\S)`, "u");
  }
}
__name(setOwn, "setOwn");
function dress(html) {
  if (!re) return html;
  let shut = 0, n = (html.match(/<tg-emoji/g) || []).length;
  return html.split(/(<[^>]*>)/).map((s) => {
    if (s[0] === "<") {
      if (/^<(tg-emoji|code|pre)\b/i.test(s)) shut++;
      else if (/^<\/(tg-emoji|code|pre)>/i.test(s)) shut--;
      return s;
    }
    return shut > 0 ? s : s.replace(re, (c) => ++n > 90 ? c : `<tg-emoji emoji-id="${chars[bare(c)]}">${c}</tg-emoji>`);
  }).join("");
}
__name(dress, "dress");
function dressKb(markup) {
  const m = markup;
  if (!lead || !m?.inline_keyboard) return markup;
  let hit = false;
  const kb = m.inline_keyboard.map((row2) => row2.map((b) => {
    const x = b.icon_custom_emoji_id ? null : lead.exec(b.text);
    if (!x) return b;
    hit = true;
    return { ...b, text: b.text.slice(x[0].length), icon_custom_emoji_id: chars[bare(x[1])] };
  }));
  return hit ? { ...m, inline_keyboard: kb } : markup;
}
__name(dressKb, "dressKb");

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
var waitAsked = /* @__PURE__ */ __name((r) => r.ok ? 0 : r.error_code === 429 || /too many requests/i.test(r.description || "") ? Math.max(1, Number(r.parameters?.retry_after) || Number(/retry after (\d+)/i.exec(r.description || "")?.[1]) || 3) : 0, "waitAsked");
var pause = /* @__PURE__ */ __name((ms) => new Promise((r) => setTimeout(r, ms)), "pause");
var notEmoji = /* @__PURE__ */ __name((r) => r.ok || r.error_code !== 400 || /not modified|chat not found|thread not found|to be replied|to edit/i.test(r.description || ""), "notEmoji");
async function botApi(token, method, body) {
  const now = { ...body };
  if (body.parse_mode === "HTML") {
    for (const f of ["text", "caption"]) if (typeof body[f] === "string") now[f] = dress(body[f]);
  }
  if (body.reply_markup && typeof body.reply_markup === "object") now.reply_markup = dressKb(body.reply_markup);
  if (!Object.keys(now).some((k) => now[k] !== body[k])) return call(token, method, body);
  const r = await call(token, method, now);
  return notEmoji(r) ? r : call(token, method, body);
}
__name(botApi, "botApi");
async function call(token, method, body) {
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
__name(call, "call");
async function botApiForm(token, method, fields, file) {
  const now = { ...fields }, go = /* @__PURE__ */ __name((f) => botApiFiles(token, method, f, file ? { [file.field]: file } : {}), "go");
  if (fields.parse_mode === "HTML" && fields.caption) now.caption = dress(fields.caption);
  if (fields.reply_markup) {
    try {
      const m = JSON.parse(fields.reply_markup), d = dressKb(m);
      if (d !== m) now.reply_markup = JSON.stringify(d);
    } catch {
    }
  }
  const r = await go(now);
  return notEmoji(r) || !Object.keys(now).some((k) => now[k] !== fields[k]) ? r : go(fields);
}
__name(botApiForm, "botApiForm");
async function botApiFiles(token, method, fields, files) {
  const form = new FormData();
  for (const [k, v] of Object.entries(fields)) form.append(k, v);
  for (const [k, f] of Object.entries(files)) form.append(k, new Blob([f.data], { type: f.type }), f.name);
  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/${method}`, { method: "POST", body: form });
    return await r.json();
  } catch (e) {
    return { ok: false, description: "network: " + String(e) };
  }
}
__name(botApiFiles, "botApiFiles");

// src/elo.ts
var START_ELO = 1e3;
var CALIB_MATCHES = 10;
var CALIB_CAP = 1530;
var MIN_ELO = 100;
var MAX_GAIN = 30;
var MAX_LOSS = 25;
var LEVEL_FROM = [0, 501, 751, 901, 1051, 1201, 1351, 1531, 1751, 2001];
function levelOf(elo2) {
  let lv = 1;
  for (let i = 0; i < LEVEL_FROM.length; i++) if (elo2 >= LEVEL_FROM[i]) lv = i + 1;
  return lv;
}
__name(levelOf, "levelOf");
function nextLevelAt(elo2) {
  const lv = levelOf(elo2);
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
  vote: ["5350387571199319521", "\u{1F5F3}"],
  // only in our own pack: a plain emoji until the owner has made it with /emoji
  coin: ["", "\u{1FA99}"],
  fire: ["", "\u{1F525}"],
  ban: ["", "\u{1F528}"],
  mega: ["", "\u{1F4E2}"],
  gift: ["", "\u{1F381}"],
  case: ["", "\u{1F4BC}"],
  elo: ["", "\u{1F4C8}"],
  mvp: ["", "\u{1F947}"],
  live: ["", "\u{1F534}"],
  win: ["", "\u{1F3C6}"],
  lose: ["", "\u{1F480}"],
  party: ["", "\u{1F465}"],
  invite: ["", "\u{1F465}"],
  bell: ["", "\u{1F514}"],
  map: ["", "\u{1F5FA}"],
  star: ["", "\u2B50"],
  crown: ["", "\u{1F451}"],
  lock: ["", "\u{1F512}"],
  unlock: ["", "\u{1F513}"],
  stop: ["", "\u26D4"],
  drop: ["", "\u{1FA82}"],
  wheel: ["", "\u{1F3A1}"],
  clan: ["", "\u{1F3F0}"],
  camera: ["", "\u{1F4F8}"],
  note: ["", "\u{1F4DD}"],
  id: ["", "\u{1F194}"],
  cart: ["", "\u{1F6D2}"],
  chat: ["", "\u{1F4AC}"],
  bot: ["", "\u{1F916}"],
  eyes: ["", "\u{1F440}"],
  door: ["", "\u{1F6AA}"],
  back: ["", "\u21A9\uFE0F"],
  skull: ["", "\u{1F480}"],
  medal: ["", "\u{1F396}"],
  ticket: ["", "\u{1F39F}"],
  gear: ["", "\u2699\uFE0F"],
  trash: ["", "\u{1F5D1}"],
  phone: ["", "\u{1F4F1}"],
  flag: ["", "\u{1F6A9}"],
  ct: ["", "\u{1F535}"],
  t: ["", "\u{1F534}"],
  new: ["", "\u{1F195}"],
  mute: ["", "\u{1F910}"],
  fall: ["", "\u{1F4C9}"],
  // the level badges (use lvEm below)
  lv0: ["", "\u{1F512}"],
  lv1: ["", "1\uFE0F\u20E3"],
  lv2: ["", "2\uFE0F\u20E3"],
  lv3: ["", "3\uFE0F\u20E3"],
  lv4: ["", "4\uFE0F\u20E3"],
  lv5: ["", "5\uFE0F\u20E3"],
  lv6: ["", "6\uFE0F\u20E3"],
  lv7: ["", "7\uFE0F\u20E3"],
  lv8: ["", "8\uFE0F\u20E3"],
  lv9: ["", "9\uFE0F\u20E3"],
  lv10: ["", "\u{1F51F}"],
  ql1: ["", "1\uFE0F\u20E3"],
  ql2: ["", "2\uFE0F\u20E3"],
  ql3: ["", "3\uFE0F\u20E3"],
  ql4: ["", "4\uFE0F\u20E3"],
  ql5: ["", "5\uFE0F\u20E3"],
  ql6: ["", "6\uFE0F\u20E3"],
  ql7: ["", "7\uFE0F\u20E3"],
  ql8: ["", "8\uFE0F\u20E3"],
  ql9: ["", "9\uFE0F\u20E3"],
  ql10: ["", "\u{1F51F}"]
};
var emId = /* @__PURE__ */ __name((k) => ownId(k) || E[k][0], "emId");
var em = /* @__PURE__ */ __name((k) => {
  const id = emId(k);
  return id ? `<tg-emoji emoji-id="${id}">${E[k][1]}</tg-emoji>` : E[k][1];
}, "em");
var lvEm = /* @__PURE__ */ __name((elo2, played = null, lg = "") => em(played !== null && played < CALIB_MATCHES ? "lv0" : (lg === "q" ? "ql" : "lv") + levelOf(elo2)), "lvEm");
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
async function dm(token, host, chatId, html, button2) {
  const kb = /* @__PURE__ */ __name((withIcon) => button2 ? { inline_keyboard: [[{ text: button2.text, ...button2.url ? { url: button2.url } : { web_app: { url: appUrl(host) } }, ...withIcon && button2.icon && emId(button2.icon) ? { icon_custom_emoji_id: emId(button2.icon) } : {} }]] } : void 0, "kb");
  const body = { chat_id: chatId, text: html, parse_mode: "HTML", link_preview_options: { is_disabled: true }, reply_markup: kb(true) };
  let r = await botApi(token, "sendMessage", body);
  const wait = waitAsked(r);
  if (wait && wait <= 15) {
    await pause(wait * 1e3 + 300);
    r = await botApi(token, "sendMessage", body);
  }
  if (r.ok) return true;
  if (/blocked|deactivated|chat not found/i.test(r.description || "")) return false;
  const r2 = await botApi(token, "sendMessage", { ...body, text: plain(html), reply_markup: kb(false) });
  return !!r2.ok;
}
__name(dm, "dm");
async function dmPhoto(token, host, chatId, photo, html, button2) {
  const kb = /* @__PURE__ */ __name((withIcon) => button2 ? JSON.stringify({ inline_keyboard: [[{ text: button2.text, web_app: { url: appUrl(host) }, ...withIcon && button2.icon && emId(button2.icon) ? { icon_custom_emoji_id: emId(button2.icon) } : {} }]] }) : "", "kb");
  const send = /* @__PURE__ */ __name((caption, withIcon) => {
    const fields = { chat_id: String(chatId), caption, parse_mode: "HTML" };
    const k = kb(withIcon);
    if (k) fields.reply_markup = k;
    if (typeof photo === "string") return botApiForm(token, "sendPhoto", { ...fields, photo });
    return botApiForm(token, "sendPhoto", fields, { field: "photo", name: "card.jpg", type: "image/jpeg", data: photo });
  }, "send");
  let r = await send(html, true);
  const wait = waitAsked(r);
  if (wait && wait <= 15) {
    await pause(wait * 1e3 + 300);
    r = await send(html, true);
  }
  if (!r.ok && !/blocked|deactivated|chat not found/i.test(r.description || "")) r = await send(plain(html), false);
  if (!r.ok) return { ok: false };
  const big2 = (r.result?.photo || []).reduce((x, ph) => !x || ph.width > x.width ? ph : x, null);
  return { ok: true, fileId: big2?.file_id };
}
__name(dmPhoto, "dmPhoto");
var PUNISH_NAME = {
  warn: "\u041F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435",
  mm: "\u041C\u0443\u0442",
  ban: "\u0411\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0430 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430",
  qwarn: "\u0412\u0430\u0440\u043D QUAL"
};
function termText(until, type) {
  if (type === "warn" || type === "qwarn") return "\u0431\u0435\u0441\u0441\u0440\u043E\u0447\u043D\u043E (\u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u0432 \u0438\u0441\u0442\u043E\u0440\u0438\u0438)";
  if (!until) return "\u043D\u0430\u0432\u0441\u0435\u0433\u0434\u0430";
  const left2 = until - Date.now();
  const h = Math.round(left2 / 36e5);
  const span2 = h < 24 ? `${Math.max(1, h)} \u0447` : `${Math.round(h / 24)} \u0434`;
  return `\u0434\u043E ${msk(until)} (${span2})`;
}
__name(termText, "termText");

// src/site.ts
var SITE = {
  wait: 5 * 6e4,
  // a login waits so long for the answer in the bot
  days: 30,
  // a session lives so long after the last visit
  sess: 10,
  // so many devices at once: the oldest goes
  passMin: 8,
  passMax: 64,
  tries: 5,
  lock: 15 * 6e4,
  // wrong passwords in a row for one ID, and the pause
  ipTries: 20,
  ipWin: 60 * 6e4,
  // wrong passwords from one address
  perMin: 90,
  // password checks a minute for everybody together
  fresh: 15 * 6e4,
  // after a login through Telegram the old password is not asked
  iter: 1e5
  // PBKDF2, the most Workers allow
};
var enc2 = new TextEncoder();
var b64u = /* @__PURE__ */ __name((b) => btoa(String.fromCharCode(...b)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""), "b64u");
var rnd = /* @__PURE__ */ __name((n) => b64u(crypto.getRandomValues(new Uint8Array(n))), "rnd");
var same = /* @__PURE__ */ __name((a, b) => {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}, "same");
async function sign(token, data) {
  const k = await crypto.subtle.importKey("raw", enc2.encode("clutch-site:" + token), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64u(new Uint8Array(await crypto.subtle.sign("HMAC", k, enc2.encode(data))));
}
__name(sign, "sign");
async function passHash(token, salt, pass2) {
  const pep = await sign(token, "pw:" + pass2.normalize("NFC"));
  const k = await crypto.subtle.importKey("raw", enc2.encode(pep), "PBKDF2", false, ["deriveBits"]);
  return b64u(new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: enc2.encode(salt), iterations: SITE.iter }, k, 256)));
}
__name(passHash, "passHash");
var passSame = same;
var WEAK = ["12345678", "123456789", "1234567890", "qwertyui", "qwerty123", "qwertyuiop", "password", "password1", "11111111", "00000000", "\u0439\u0446\u0443\u043A\u0435\u043D\u0433\u0448", "87654321", "standoff2", "walkerx1"];
function passBad(pass2, gid, nick) {
  if (typeof pass2 !== "string" || pass2.length < SITE.passMin || pass2.length > SITE.passMax) return "pass_len";
  const p = pass2.toLowerCase();
  return WEAK.includes(p) || /^(.)\1+$/.test(p) || p === gid.toLowerCase() || p === nick.toLowerCase() ? "pass_weak" : "";
}
__name(passBad, "passBad");
var cookieName = /* @__PURE__ */ __name((url) => url.protocol === "https:" ? "__Host-cl" : "cl_dev", "cookieName");
async function cookieOf(token, url, sid) {
  return `${cookieName(url)}=${sid}.${await sign(token, "sid:" + sid)}; Path=/; Max-Age=${SITE.days * 86400}; HttpOnly; SameSite=Lax${url.protocol === "https:" ? "; Secure" : ""}`;
}
__name(cookieOf, "cookieOf");
var noCookie = /* @__PURE__ */ __name((url) => `${cookieName(url)}=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax${url.protocol === "https:" ? "; Secure" : ""}`, "noCookie");
async function sidOf(req, url, token) {
  const m = (req.headers.get("Cookie") || "").split(/;\s*/).find((x) => x.startsWith(cookieName(url) + "=")), v = m ? m.slice(m.indexOf("=") + 1) : "", i = v.lastIndexOf(".");
  if (i < 10) return "";
  const sid = v.slice(0, i);
  return same(v.slice(i + 1), await sign(token, "sid:" + sid)) ? sid : "";
}
__name(sidOf, "sidOf");
var seen = /* @__PURE__ */ new Map();
var forget = /* @__PURE__ */ __name((sid) => {
  if (sid) seen.delete(sid);
  else seen.clear();
}, "forget");
function own2(req, url, ws) {
  const o = req.headers.get("Origin");
  if (ws) return o === url.origin;
  if (req.method === "GET" || req.method === "HEAD") return true;
  return req.headers.get("X-Site") === "1" && (!o || o === url.origin);
}
__name(own2, "own");
async function whoIs(req, env, url, h, init, ws = false) {
  if (init) {
    const u2 = await checkInitData(init, env.BOT_TOKEN);
    return u2 ? { user: u2, site: null } : null;
  }
  if (!own2(req, url, ws)) return null;
  const sid = await sidOf(req, url, env.BOT_TOKEN);
  if (!sid) return null;
  const now = Date.now(), k = seen.get(sid);
  let u = k && now - k.at < 3e4 ? k.u : void 0;
  if (u === void 0) {
    u = await h().siteUser(sid);
    if (seen.size > 2e3) seen.clear();
    seen.set(sid, { at: now, u });
  }
  return u ? { user: u.user, site: u } : null;
}
__name(whoIs, "whoIs");
function metaOf(req) {
  const a = req.headers.get("User-Agent") || "", cf = req.cf;
  const b = /YaBrowser/.test(a) ? "\u042F\u043D\u0434\u0435\u043A\u0441 \u0411\u0440\u0430\u0443\u0437\u0435\u0440" : /Edg\//.test(a) ? "Edge" : /OPR\/|Opera/.test(a) ? "Opera" : /Firefox\//.test(a) ? "Firefox" : /Chrome\//.test(a) ? "Chrome" : /Safari\//.test(a) ? "Safari" : "\u0411\u0440\u0430\u0443\u0437\u0435\u0440";
  const o = /Windows/.test(a) ? "Windows" : /Android/.test(a) ? "Android" : /iPhone|iPad/.test(a) ? "iOS" : /Mac OS/.test(a) ? "macOS" : /Linux|CrOS/.test(a) ? "Linux" : "";
  return { ua: o ? `${b}, ${o}` : b, place: [cf?.city, cf?.country].filter(Boolean).join(", ").slice(0, 60) };
}
__name(metaOf, "metaOf");
var where = /* @__PURE__ */ __name((m) => `\u{1F4BB} ${esc(m.ua)}${m.place ? `
\u{1F4CD} ${esc(m.place)}` : ""}`, "where");
async function loginStart(env, h, host, from, id) {
  const r = await h.siteLook(id, from);
  if (!r) {
    await dm(env.BOT_TOKEN, host, from.id, `${em("hourglass")} \u042D\u0442\u0430 \u0441\u0441\u044B\u043B\u043A\u0430 \u0434\u043B\u044F \u0432\u0445\u043E\u0434\u0430 \u0443\u0436\u0435 \u043D\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442. \u041E\u0431\u043D\u043E\u0432\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0441\u0430\u0439\u0442\u0430 \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.`);
    return;
  }
  await botApi(env.BOT_TOKEN, "sendMessage", {
    chat_id: from.id,
    parse_mode: "HTML",
    text: `<blockquote>${em("shield")} <b>\u0412\u0425\u041E\u0414 \u041D\u0410 \u0421\u0410\u0419\u0422</b></blockquote>
${where(r)}

\u041D\u0430\u0436\u043C\u0438 \u0447\u0438\u0441\u043B\u043E, \u043A\u043E\u0442\u043E\u0440\u043E\u0435 \u0432\u0438\u0434\u0438\u0448\u044C \u043D\u0430 \u0441\u0430\u0439\u0442\u0435. \u0415\u0441\u043B\u0438 \u0441\u0430\u0439\u0442 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u043B \u043D\u0435 \u0442\u044B, \u0436\u043C\u0438 \xAB\u042D\u0442\u043E \u043D\u0435 \u044F\xBB.`,
    reply_markup: { inline_keyboard: [r.nums.map((n) => ({ text: String(n), callback_data: `sl:${n}:${id}` })), [{ text: "\u042D\u0442\u043E \u043D\u0435 \u044F", callback_data: `sl:0:${id}` }]] }
  });
}
__name(loginStart, "loginStart");
async function onLoginButton(env, h, cb) {
  const token = env.BOT_TOKEN, d = String(cb.data);
  const say3 = /* @__PURE__ */ __name((text, show_alert = false) => botApi(token, "answerCallbackQuery", { callback_query_id: cb.id, text, show_alert }), "say");
  const over = /* @__PURE__ */ __name((text, kb) => cb.message ? botApi(token, "editMessageText", { chat_id: cb.message.chat.id, message_id: cb.message.message_id, text, parse_mode: "HTML", reply_markup: { inline_keyboard: kb ? [kb] : [] } }) : null, "over");
  if (d === "so:all") {
    await h.siteOutAll(cb.from.id, "");
    forget();
    await say3("\u0413\u043E\u0442\u043E\u0432\u043E");
    await over(`${em("yes")} \u0412\u0441\u0435 \u0441\u0435\u0430\u043D\u0441\u044B \u043D\u0430 \u0441\u0430\u0439\u0442\u0435 \u0437\u0430\u043A\u0440\u044B\u0442\u044B. \u0415\u0441\u043B\u0438 \u043F\u0430\u0440\u043E\u043B\u044C \u043C\u043E\u0433 \u0443\u0437\u043D\u0430\u0442\u044C \u043A\u0442\u043E-\u0442\u043E \u0435\u0449\u0451, \u043F\u043E\u043C\u0435\u043D\u044F\u0439 \u0435\u0433\u043E: \u0441\u0430\u0439\u0442 \u0438\u043B\u0438 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435, \xAB\u0412\u0445\u043E\u0434 \u043D\u0430 \u0441\u0430\u0439\u0442\xBB.`);
    return;
  }
  const m = /^sl:(\d{1,2}):([A-Za-z0-9_-]{16,40})$/.exec(d);
  if (!m) {
    await say3("\u041A\u043D\u043E\u043F\u043A\u0430 \u0443\u0441\u0442\u0430\u0440\u0435\u043B\u0430");
    return;
  }
  const r = await h.siteAnswer(m[2], cb.from, Number(m[1]));
  if (r === "ok") {
    await say3("\u0412\u0445\u043E\u0434 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D");
    await over(`${em("yes")} <b>\u0422\u044B \u0432\u043E\u0448\u0451\u043B \u043D\u0430 \u0441\u0430\u0439\u0442.</b> \u0412\u0435\u0440\u043D\u0438\u0441\u044C \u0432 \u0431\u0440\u0430\u0443\u0437\u0435\u0440, \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u043E\u0442\u043A\u0440\u043E\u0435\u0442\u0441\u044F \u0441\u0430\u043C\u0430.

\u041D\u0435 \u0442\u044B? \u0417\u0430\u043A\u0440\u043E\u0439 \u0432\u0441\u0435 \u0441\u0435\u0430\u043D\u0441\u044B \u043A\u043D\u043E\u043F\u043A\u043E\u0439 \u043D\u0438\u0436\u0435.`, [{ text: "\u0412\u044B\u0439\u0442\u0438 \u0432\u0435\u0437\u0434\u0435", callback_data: "so:all" }]);
  } else if (r === "no") {
    await say3("\u0412\u0445\u043E\u0434 \u043E\u0442\u043A\u043B\u043E\u043D\u0451\u043D");
    await over(`${em("no")} \u0412\u0445\u043E\u0434 \u043E\u0442\u043A\u043B\u043E\u043D\u0451\u043D. \u041D\u0438\u043A\u0442\u043E \u043D\u0435 \u0432\u043E\u0448\u0451\u043B \u0432 \u0442\u0432\u043E\u0439 \u0430\u043A\u043A\u0430\u0443\u043D\u0442.`);
  } else if (r === "wrong") {
    await say3("\u041D\u0435 \u0442\u043E \u0447\u0438\u0441\u043B\u043E", true);
    await over(`${em("no")} \u041D\u0435 \u0442\u043E \u0447\u0438\u0441\u043B\u043E, \u0432\u0445\u043E\u0434 \u043E\u0442\u043A\u043B\u043E\u043D\u0451\u043D. \u041E\u0431\u043D\u043E\u0432\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0441\u0430\u0439\u0442\u0430 \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.`);
  } else {
    await say3("\u0421\u0441\u044B\u043B\u043A\u0430 \u0443\u0436\u0435 \u043D\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442", true);
    await over(`${em("hourglass")} \u042D\u0442\u0430 \u0441\u0441\u044B\u043B\u043A\u0430 \u0434\u043B\u044F \u0432\u0445\u043E\u0434\u0430 \u0443\u0436\u0435 \u043D\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442. \u041E\u0431\u043D\u043E\u0432\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0441\u0430\u0439\u0442\u0430.`);
  }
}
__name(onLoginButton, "onLoginButton");
async function siteNote(env, tg, what, m) {
  const T = {
    in: `<blockquote>${em("shield")} <b>\u0412\u0425\u041E\u0414 \u041D\u0410 \u0421\u0410\u0419\u0422 \u041F\u041E \u041F\u0410\u0420\u041E\u041B\u042E</b></blockquote>
${where(m)}

\u041D\u0435 \u0442\u044B? \u041D\u0430\u0436\u043C\u0438 \xAB\u0412\u044B\u0439\u0442\u0438 \u0432\u0435\u0437\u0434\u0435\xBB \u0438 \u043F\u043E\u043C\u0435\u043D\u044F\u0439 \u043F\u0430\u0440\u043E\u043B\u044C.`,
    pass: `<blockquote>${em("shield")} <b>\u041F\u0410\u0420\u041E\u041B\u042C \u0414\u041B\u042F \u0421\u0410\u0419\u0422\u0410 \u0418\u0417\u041C\u0415\u041D\u0401\u041D</b></blockquote>
${where(m)}

\u041D\u0430 \u0434\u0440\u0443\u0433\u0438\u0445 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430\u0445 \u0441\u0430\u0439\u0442 \u043F\u043E\u043F\u0440\u043E\u0441\u0438\u0442 \u0432\u043E\u0439\u0442\u0438 \u0437\u0430\u043D\u043E\u0432\u043E. \u041D\u0435 \u0442\u044B? \u041D\u0430\u0436\u043C\u0438 \xAB\u0412\u044B\u0439\u0442\u0438 \u0432\u0435\u0437\u0434\u0435\xBB \u0438 \u0437\u0430\u0434\u0430\u0439 \u043D\u043E\u0432\u044B\u0439 \u043F\u0430\u0440\u043E\u043B\u044C \u0432 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0438.`,
    guess: `<blockquote>${em("warn")} <b>\u041A\u0422\u041E-\u0422\u041E \u041F\u041E\u0414\u0411\u0418\u0420\u0410\u0415\u0422 \u041F\u0410\u0420\u041E\u041B\u042C</b></blockquote>
${where(m)}

\u041F\u044F\u0442\u044C \u0440\u0430\u0437 \u043F\u043E\u0434\u0440\u044F\u0434 \u0432\u0432\u0435\u043B\u0438 \u043D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u043F\u0430\u0440\u043E\u043B\u044C \u043E\u0442 \u0442\u0432\u043E\u0435\u0433\u043E \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430. \u0412\u0445\u043E\u0434 \u043F\u043E \u043F\u0430\u0440\u043E\u043B\u044E \u0437\u0430\u043A\u0440\u044B\u0442 \u043D\u0430 15 \u043C\u0438\u043D\u0443\u0442, \u0447\u0435\u0440\u0435\u0437 Telegram \u0432\u043E\u0439\u0442\u0438 \u043C\u043E\u0436\u043D\u043E.`
  };
  await botApi(env.BOT_TOKEN, "sendMessage", { chat_id: tg, text: T[what], parse_mode: "HTML", reply_markup: { inline_keyboard: [[{ text: "\u0412\u044B\u0439\u0442\u0438 \u0432\u0435\u0437\u0434\u0435", callback_data: "so:all" }]] } });
}
__name(siteNote, "siteNote");

// src/nickcolors.json
var nickcolors_default = [
  { id: "fire", name: "\u041F\u043B\u0430\u043C\u044F", c: ["#FF3D1F", "#FF8A00", "#FFD23F"] },
  { id: "ice", name: "\u041B\u0451\u0434", c: ["#E6FBFF", "#7FDBFF", "#3C8CFF"] },
  { id: "toxic", name: "\u0422\u043E\u043A\u0441\u0438\u043D", c: ["#E8FF5A", "#7CFF4F", "#17D686"] },
  { id: "gold", name: "\u0417\u043E\u043B\u043E\u0442\u043E", c: ["#FFF4C2", "#FFC53D", "#E08A00"] },
  { id: "royal", name: "\u0420\u043E\u044F\u043B", c: ["#8F6BFF", "#C86BFF", "#FF6BD5"] },
  { id: "neon", name: "\u041D\u0435\u043E\u043D", c: ["#00F0FF", "#7A5CFF", "#FF2BD6"] },
  { id: "sunset", name: "\u0417\u0430\u043A\u0430\u0442", c: ["#FF4E7A", "#FF8A5B", "#FFC371"] },
  { id: "ocean", name: "\u041E\u043A\u0435\u0430\u043D", c: ["#2DE2C8", "#2BA8FF", "#5B6CFF"] },
  { id: "sakura", name: "\u0421\u0430\u043A\u0443\u0440\u0430", c: ["#FFE1EE", "#FF9CC6", "#FF5C9A"] },
  { id: "blood", name: "\u041A\u0440\u043E\u0432\u044C", c: ["#FF9A9A", "#FF2E45", "#C0002A"] },
  { id: "clutch", name: "Clutch", c: ["#FFFFFF", "#FF9A5C", "#FF5500"] },
  { id: "rainbow", name: "\u0420\u0430\u0434\u0443\u0433\u0430", c: ["#FF3B45", "#FFC53D", "#2BD46A", "#2BC8C8", "#3C8CFF", "#9B5CFF"] }
];

// src/nickcolor.ts
var NICK_COLORS = nickcolors_default;
var ncById = /* @__PURE__ */ __name((id) => NICK_COLORS.find((x) => x.id === id), "ncById");
function ncGradient(id) {
  const n = ncById(id);
  return n ? `linear-gradient(90deg, ${[...n.c, n.c[0]].join(", ")})` : null;
}
__name(ncGradient, "ncGradient");

// src/achievements.json
var achievements_default = {
  _: "Achievements: the list, tiers and the banners they give. Banner indexes go on after the shop banners (catalog.json). levelSets: the level banners of each season, levels 1..10; the last set is the current one, a level 10 banner of any season stays forever. Banner 61 \xAB\u0427\u0451\u0440\u043D\u043E\u0435 \u043E\u0431\u043B\u0430\u043A\u043E\xBB belongs to no task: only the prize wheel gives it (catalog.json wheel), Banner 62 \xAB\u0412 \u0446\u0435\u043F\u044F\u0445\xBB is only in the weekly case (catalog.json week), so the next season's set starts at 63.",
  tiers: {
    c: {
      name: "\u041E\u0411\u042B\u0427\u041D\u041E\u0415",
      coins: 300
    },
    r: {
      name: "\u0420\u0415\u0414\u041A\u041E\u0415",
      coins: 600
    },
    e: {
      name: "\u042D\u041F\u0418\u0427\u0415\u0421\u041A\u041E\u0415",
      coins: 1200
    },
    l: {
      name: "\u041B\u0415\u0413\u0415\u041D\u0414\u0410\u0420\u041D\u041E\u0415",
      coins: 3e3
    }
  },
  cats: [
    [
      "rank",
      "\u0420\u0430\u043D\u0433"
    ],
    [
      "match",
      "\u041C\u0430\u0442\u0447\u0438"
    ],
    [
      "shoot",
      "\u0421\u0442\u0440\u0435\u043B\u044C\u0431\u0430"
    ],
    [
      "team",
      "\u041A\u043E\u043C\u0430\u043D\u0434\u0430"
    ],
    [
      "econ",
      "\u042D\u043A\u043E\u043D\u043E\u043C\u0438\u043A\u0430"
    ]
  ],
  first: 13,
  banners: [
    [
      "\u0421\u0442\u0430\u0440\u0430\u0442\u0435\u043B\u044C",
      "rare",
      90
    ],
    [
      "\u041A\u043E\u0440\u043E\u043D\u0430",
      "epic",
      69
    ],
    [
      "\u0411\u043E\u0435\u0432\u043E\u0439 \u0441\u0447\u0451\u0442",
      "common",
      90
    ],
    [
      "\u041E\u0445\u043E\u0442\u043D\u0438\u043A",
      "rare",
      82
    ],
    [
      "\u0420\u0435\u0437\u043D\u044F",
      "epic",
      79
    ],
    [
      "\u0420\u0430\u0437\u0433\u043E\u043D",
      "rare",
      84
    ],
    [
      "\u041C\u044F\u0441\u043D\u0438\u043A",
      "epic",
      76
    ],
    [
      "\u0416\u043D\u0435\u0446",
      "epic",
      77
    ],
    [
      "\u0417\u043E\u043B\u043E\u0442\u0430\u044F \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F",
      "legend",
      77
    ],
    [
      "\u0420\u0443\u043A\u0430 \u043E\u0431 \u0440\u0443\u043A\u0443",
      "rare",
      82
    ],
    [
      "\u0421\u0447\u0430\u0441\u0442\u043B\u0438\u0432\u0447\u0438\u043A",
      "legend",
      90
    ],
    [
      "\u041D\u0435\u0443\u0434\u0435\u0440\u0436\u0438\u043C\u044B\u0439",
      "legend",
      61
    ],
    [
      "\u041D\u043E\u0447\u043D\u0430\u044F \u0441\u043C\u0435\u043D\u0430",
      "epic",
      78
    ],
    [
      "\u0427\u0435\u043C\u043F\u0438\u043E\u043D",
      "epic",
      82
    ],
    [
      "\u0418\u0434\u0435\u0430\u043B\u044C\u043D\u0430\u044F \u043A\u0430\u043B\u0438\u0431\u0440\u043E\u0432\u043A\u0430",
      "legend",
      84
    ],
    [
      "\u0412\u043A\u0443\u0441 \u043F\u043E\u0431\u0435\u0434\u044B",
      "common",
      69
    ],
    [
      "\u0421\u0430\u043C\u0443\u0440\u0430\u0439",
      "epic",
      83
    ],
    [
      "\u041A\u0430\u0440\u0442\u043E\u0433\u0440\u0430\u0444",
      "epic",
      79
    ],
    [
      "\u0425\u043E\u0437\u044F\u0438\u043D \u043B\u043E\u0431\u0431\u0438",
      "rare",
      75
    ],
    [
      "\u0418\u0437\u0443\u043C\u0440\u0443\u0434\u043D\u0430\u044F \u0436\u0438\u043B\u0430",
      "epic",
      90
    ],
    [
      "\u0414\u0432\u0435 \u043D\u0435\u0434\u0435\u043B\u0438 \u0432 \u0441\u0442\u0440\u043E\u044E",
      "rare",
      82
    ],
    [
      "\u0412 \u0434\u0435\u043B\u0435",
      "rare",
      65
    ],
    [
      "\u041F\u0440\u0438\u0432\u044B\u0447\u043A\u0430",
      "rare",
      90
    ],
    [
      "\u0422\u0435\u0440\u043C\u0438\u043D\u0430\u0442\u043E\u0440",
      "rare",
      90
    ],
    [
      "\u041C\u0430\u0440\u0430\u0444\u043E\u043D",
      "rare",
      54
    ],
    [
      "\u0427\u0438\u0441\u0442\u0430\u044F \u0440\u0435\u043F\u0443\u0442\u0430\u0446\u0438\u044F",
      "rare",
      75
    ],
    [
      "\u0412\u0435\u0442\u0435\u0440\u0430\u043D",
      "epic",
      83
    ],
    [
      "\u041A\u043E\u0440\u043D\u0438",
      "common",
      90
    ],
    [
      "\u0421\u0432\u043E\u044F \u0441\u0435\u0442\u044C",
      "common",
      86
    ],
    [
      "\u0417\u0432\u0435\u0437\u0434\u0430 \u043C\u0430\u0442\u0447\u0430",
      "common",
      88
    ],
    [
      "\u041E\u0431\u0441\u0442\u0440\u0435\u043B\u044F\u043D\u043D\u044B\u0439",
      "common",
      75
    ],
    [
      "\u0413\u043E\u0440\u0430 \u0442\u0440\u0443\u043F\u043E\u0432",
      "legend",
      88
    ],
    [
      "\u0421\u043E\u0437\u0432\u0435\u0437\u0434\u0438\u0435",
      "rare",
      81
    ],
    [
      "\u0412\u0441\u0435\u0432\u0438\u0434\u044F\u0449\u0435\u0435 \u043E\u043A\u043E",
      "rare",
      75
    ],
    [
      "\u041D\u0430 \u043B\u0435\u0437\u0432\u0438\u0438",
      "rare",
      72
    ],
    [
      "\u0414\u0437\u0435\u043D",
      "legend",
      90
    ],
    [
      "\u041B\u0435\u0433\u0435\u043D\u0434\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0430",
      "legend",
      73
    ],
    [
      "\u0414\u0435\u043C\u043E\u043D",
      "epic",
      79
    ],
    [
      "\u0423\u0440\u043E\u0432\u0435\u043D\u044C 1",
      "common",
      76
    ],
    [
      "\u0423\u0440\u043E\u0432\u0435\u043D\u044C 2",
      "common",
      80
    ],
    [
      "\u0423\u0440\u043E\u0432\u0435\u043D\u044C 3",
      "common",
      81
    ],
    [
      "\u0423\u0440\u043E\u0432\u0435\u043D\u044C 4",
      "rare",
      80
    ],
    [
      "\u0423\u0440\u043E\u0432\u0435\u043D\u044C 5",
      "rare",
      80
    ],
    [
      "\u0423\u0440\u043E\u0432\u0435\u043D\u044C 6",
      "rare",
      81
    ],
    [
      "\u0423\u0440\u043E\u0432\u0435\u043D\u044C 7",
      "epic",
      80
    ],
    [
      "\u0423\u0440\u043E\u0432\u0435\u043D\u044C 8",
      "epic",
      80
    ],
    [
      "\u0423\u0440\u043E\u0432\u0435\u043D\u044C 9",
      "epic",
      80
    ],
    [
      "\u0423\u0440\u043E\u0432\u0435\u043D\u044C 10",
      "legend",
      82
    ],
    [
      "\u0427\u0451\u0440\u043D\u043E\u0435 \u043E\u0431\u043B\u0430\u043A\u043E",
      "legend",
      88
    ],
    [
      "\u0412 \u0446\u0435\u043F\u044F\u0445",
      "epic",
      80
    ]
  ],
  levelSets: [
    [
      51,
      52,
      53,
      54,
      55,
      56,
      57,
      58,
      59,
      60
    ]
  ],
  list: [
    {
      id: "cal",
      cat: "rank",
      tier: "c",
      bn: null,
      rw: "lvl",
      t: "\u041A\u0430\u043B\u0438\u0431\u0440\u043E\u0432\u043A\u0430",
      c: "\u0421\u044B\u0433\u0440\u0430\u0439 10 \u043C\u0430\u0442\u0447\u0435\u0439 \u043A\u0430\u043B\u0438\u0431\u0440\u043E\u0432\u043A\u0438",
      goal: 10
    },
    {
      id: "cal10",
      cat: "rank",
      tier: "l",
      bn: 27,
      rw: "",
      t: "\u0418\u0434\u0435\u0430\u043B\u044C\u043D\u0430\u044F \u043A\u0430\u043B\u0438\u0431\u0440\u043E\u0432\u043A\u0430",
      c: "\u0412\u044B\u0438\u0433\u0440\u0430\u0439 \u0432\u0441\u0435 10 \u043C\u0430\u0442\u0447\u0435\u0439 \u043A\u0430\u043B\u0438\u0431\u0440\u043E\u0432\u043A\u0438",
      goal: 10
    },
    {
      id: "lv5",
      cat: "rank",
      tier: "r",
      bn: null,
      rw: "",
      t: "\u0421\u0435\u0434\u044C\u043C\u043E\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C",
      c: "\u0414\u043E\u0441\u0442\u0438\u0433\u043D\u0438 7 \u0443\u0440\u043E\u0432\u043D\u044F",
      goal: 1351,
      lv: 7
    },
    {
      id: "lv8",
      cat: "rank",
      tier: "e",
      bn: null,
      rw: "",
      t: "\u0414\u0435\u0432\u044F\u0442\u044B\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C",
      c: "\u0414\u043E\u0441\u0442\u0438\u0433\u043D\u0438 9 \u0443\u0440\u043E\u0432\u043D\u044F",
      goal: 1751,
      lv: 9
    },
    {
      id: "lv10",
      cat: "rank",
      tier: "l",
      bn: null,
      rw: "lvl10",
      t: "\u042D\u043B\u0438\u0442\u0430",
      c: "\u0414\u043E\u0441\u0442\u0438\u0433\u043D\u0438 10 \u0443\u0440\u043E\u0432\u043D\u044F",
      goal: 2001
    },
    {
      id: "m1",
      cat: "match",
      tier: "c",
      bn: 43,
      rw: "",
      t: "\u041E\u0431\u0441\u0442\u0440\u0435\u043B\u044F\u043D\u043D\u044B\u0439",
      c: "\u0421\u044B\u0433\u0440\u0430\u0439 20 \u043C\u0430\u0442\u0447\u0435\u0439",
      goal: 20
    },
    {
      id: "w1",
      cat: "match",
      tier: "c",
      bn: 28,
      rw: "",
      t: "\u0412\u043A\u0443\u0441 \u043F\u043E\u0431\u0435\u0434\u044B",
      c: "\u0412\u044B\u0438\u0433\u0440\u0430\u0439 10 \u043C\u0430\u0442\u0447\u0435\u0439",
      goal: 10
    },
    {
      id: "m25",
      cat: "match",
      tier: "r",
      bn: 34,
      rw: "",
      t: "\u0412 \u0434\u0435\u043B\u0435",
      c: "\u0421\u044B\u0433\u0440\u0430\u0439 100 \u043C\u0430\u0442\u0447\u0435\u0439",
      goal: 100
    },
    {
      id: "m100",
      cat: "match",
      tier: "e",
      bn: 39,
      rw: "",
      t: "\u0412\u0435\u0442\u0435\u0440\u0430\u043D",
      c: "\u0421\u044B\u0433\u0440\u0430\u0439 300 \u043C\u0430\u0442\u0447\u0435\u0439",
      goal: 300
    },
    {
      id: "m500",
      cat: "match",
      tier: "l",
      bn: 49,
      rw: "",
      t: "\u041B\u0435\u0433\u0435\u043D\u0434\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0430",
      c: "\u0421\u044B\u0433\u0440\u0430\u0439 1 000 \u043C\u0430\u0442\u0447\u0435\u0439",
      goal: 1e3
    },
    {
      id: "w100",
      cat: "match",
      tier: "e",
      bn: 26,
      rw: "",
      t: "\u0427\u0435\u043C\u043F\u0438\u043E\u043D",
      c: "\u0412\u044B\u0438\u0433\u0440\u0430\u0439 200 \u043C\u0430\u0442\u0447\u0435\u0439",
      goal: 200
    },
    {
      id: "s5",
      cat: "match",
      tier: "r",
      bn: 18,
      rw: "",
      t: "\u0420\u0430\u0437\u0433\u043E\u043D",
      c: "\u0412\u044B\u0438\u0433\u0440\u0430\u0439 7 \u043C\u0430\u0442\u0447\u0435\u0439 \u043F\u043E\u0434\u0440\u044F\u0434",
      goal: 7
    },
    {
      id: "s10",
      cat: "match",
      tier: "l",
      bn: 24,
      rw: "",
      t: "\u041D\u0435\u0443\u0434\u0435\u0440\u0436\u0438\u043C\u044B\u0439",
      c: "\u0412\u044B\u0438\u0433\u0440\u0430\u0439 12 \u043C\u0430\u0442\u0447\u0435\u0439 \u043F\u043E\u0434\u0440\u044F\u0434",
      goal: 12
    },
    {
      id: "maps",
      cat: "match",
      tier: "e",
      bn: 30,
      rw: "",
      t: "\u041A\u0430\u0440\u0442\u043E\u0433\u0440\u0430\u0444",
      c: "\u0412\u044B\u0438\u0433\u0440\u0430\u0439 \u043F\u043E 5 \u043C\u0430\u0442\u0447\u0435\u0439 \u043D\u0430 \u043A\u0430\u0436\u0434\u043E\u0439 \u0438\u0437 7 \u043A\u0430\u0440\u0442",
      goal: 35
    },
    {
      id: "close",
      cat: "match",
      tier: "r",
      bn: 47,
      rw: "",
      t: "\u041D\u0430 \u043B\u0435\u0437\u0432\u0438\u0438",
      c: "\u0412\u044B\u0438\u0433\u0440\u0430\u0439 5 \u043C\u0430\u0442\u0447\u0435\u0439 \u0441\u043E \u0441\u0447\u0451\u0442\u043E\u043C 13:11 \u0438\u043B\u0438 13:12",
      goal: 5
    },
    {
      id: "clean",
      cat: "match",
      tier: "r",
      bn: 38,
      rw: "",
      t: "\u0427\u0438\u0441\u0442\u0430\u044F \u0440\u0435\u043F\u0443\u0442\u0430\u0446\u0438\u044F",
      c: "\u0421\u044B\u0433\u0440\u0430\u0439 150 \u043C\u0430\u0442\u0447\u0435\u0439 \u0431\u0435\u0437 \u043D\u0430\u043A\u0430\u0437\u0430\u043D\u0438\u0439",
      goal: 150
    },
    {
      id: "day5",
      cat: "match",
      tier: "r",
      bn: 37,
      rw: "",
      t: "\u041C\u0430\u0440\u0430\u0444\u043E\u043D",
      c: "\u0421\u044B\u0433\u0440\u0430\u0439 8 \u043C\u0430\u0442\u0447\u0435\u0439 \u0437\u0430 \u043E\u0434\u0438\u043D \u0434\u0435\u043D\u044C",
      goal: 8
    },
    {
      id: "week7",
      cat: "match",
      tier: "r",
      bn: 33,
      rw: "",
      t: "\u0414\u0432\u0435 \u043D\u0435\u0434\u0435\u043B\u0438 \u0432 \u0441\u0442\u0440\u043E\u044E",
      c: "\u0418\u0433\u0440\u0430\u0439 \u043A\u0430\u0436\u0434\u044B\u0439 \u0434\u0435\u043D\u044C 14 \u0434\u043D\u0435\u0439 \u043F\u043E\u0434\u0440\u044F\u0434",
      goal: 14
    },
    {
      id: "night",
      cat: "match",
      tier: "e",
      bn: 25,
      rw: "",
      t: "\u041D\u043E\u0447\u043D\u0430\u044F \u0441\u043C\u0435\u043D\u0430",
      c: "\u0412\u044B\u0438\u0433\u0440\u0430\u0439 30 \u043C\u0430\u0442\u0447\u0435\u0439 \u0441 00:00 \u0434\u043E 06:00 \u041C\u0421\u041A",
      goal: 30
    },
    {
      id: "k100",
      cat: "shoot",
      tier: "c",
      bn: 15,
      rw: "",
      t: "\u0411\u043E\u0435\u0432\u043E\u0439 \u0441\u0447\u0451\u0442",
      c: "\u041D\u0430\u0431\u0435\u0440\u0438 300 \u0443\u0431\u0438\u0439\u0441\u0442\u0432",
      goal: 300
    },
    {
      id: "k500",
      cat: "shoot",
      tier: "r",
      bn: 16,
      rw: "",
      t: "\u041E\u0445\u043E\u0442\u043D\u0438\u043A",
      c: "\u041D\u0430\u0431\u0435\u0440\u0438 1 500 \u0443\u0431\u0438\u0439\u0441\u0442\u0432",
      goal: 1500
    },
    {
      id: "k1000",
      cat: "shoot",
      tier: "e",
      bn: 19,
      rw: "",
      t: "\u041C\u044F\u0441\u043D\u0438\u043A",
      c: "\u041D\u0430\u0431\u0435\u0440\u0438 4 000 \u0443\u0431\u0438\u0439\u0441\u0442\u0432",
      goal: 4e3
    },
    {
      id: "k2500",
      cat: "shoot",
      tier: "e",
      bn: 20,
      rw: "",
      t: "\u0416\u043D\u0435\u0446",
      c: "\u041D\u0430\u0431\u0435\u0440\u0438 7 500 \u0443\u0431\u0438\u0439\u0441\u0442\u0432",
      goal: 7500
    },
    {
      id: "k5000",
      cat: "shoot",
      tier: "l",
      bn: 21,
      rw: "",
      t: "\u0417\u043E\u043B\u043E\u0442\u0430\u044F \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F",
      c: "\u041D\u0430\u0431\u0435\u0440\u0438 15 000 \u0443\u0431\u0438\u0439\u0441\u0442\u0432",
      goal: 15e3
    },
    {
      id: "k30",
      cat: "shoot",
      tier: "e",
      bn: 17,
      rw: "",
      t: "\u0420\u0435\u0437\u043D\u044F",
      c: "30+ \u0443\u0431\u0438\u0439\u0441\u0442\u0432 \u0437\u0430 \u043C\u0430\u0442\u0447, 5 \u0440\u0430\u0437",
      goal: 5
    },
    {
      id: "k40",
      cat: "shoot",
      tier: "l",
      bn: 44,
      rw: "",
      t: "\u0413\u043E\u0440\u0430 \u0442\u0440\u0443\u043F\u043E\u0432",
      c: "40+ \u0443\u0431\u0438\u0439\u0441\u0442\u0432 \u0437\u0430 \u043E\u0434\u0438\u043D \u043C\u0430\u0442\u0447",
      goal: 40
    },
    {
      id: "kd2",
      cat: "shoot",
      tier: "r",
      bn: 36,
      rw: "",
      t: "\u0422\u0435\u0440\u043C\u0438\u043D\u0430\u0442\u043E\u0440",
      c: "K/D 2.0+ \u0437\u0430 \u043C\u0430\u0442\u0447 (\u043E\u0442 15 \u0443\u0431\u0438\u0439\u0441\u0442\u0432), 10 \u0440\u0430\u0437",
      goal: 10
    },
    {
      id: "kd3",
      cat: "shoot",
      tier: "e",
      bn: 50,
      rw: "",
      t: "\u0414\u0435\u043C\u043E\u043D",
      c: "K/D 3.0+ \u0437\u0430 \u043C\u0430\u0442\u0447 (\u043E\u0442 20 \u0443\u0431\u0438\u0439\u0441\u0442\u0432), 5 \u0440\u0430\u0437",
      goal: 5
    },
    {
      id: "zen",
      cat: "shoot",
      tier: "l",
      bn: 48,
      rw: "",
      t: "\u0414\u0437\u0435\u043D",
      c: "\u0412\u044B\u0438\u0433\u0440\u0430\u0439 \u043C\u0430\u0442\u0447, \u043D\u0438 \u0440\u0430\u0437\u0443 \u043D\u0435 \u0443\u043C\u0435\u0440\u0435\u0432 (\u043E\u0442 10 \u0443\u0431\u0438\u0439\u0441\u0442\u0432)",
      goal: 1
    },
    {
      id: "mvp1",
      cat: "shoot",
      tier: "c",
      bn: 42,
      rw: "",
      t: "\u0417\u0432\u0435\u0437\u0434\u0430 \u043C\u0430\u0442\u0447\u0430",
      c: "\u0421\u0442\u0430\u043D\u044C MVP 5 \u0440\u0430\u0437",
      goal: 5
    },
    {
      id: "mvp10",
      cat: "shoot",
      tier: "r",
      bn: 45,
      rw: "",
      t: "\u0421\u043E\u0437\u0432\u0435\u0437\u0434\u0438\u0435",
      c: "\u0421\u0442\u0430\u043D\u044C MVP 30 \u0440\u0430\u0437",
      goal: 30
    },
    {
      id: "mvp50",
      cat: "shoot",
      tier: "e",
      bn: 29,
      rw: "",
      t: "\u0421\u0430\u043C\u0443\u0440\u0430\u0439",
      c: "\u0421\u0442\u0430\u043D\u044C MVP 100 \u0440\u0430\u0437",
      goal: 100
    },
    {
      id: "fr5",
      cat: "team",
      tier: "c",
      bn: 41,
      rw: "",
      t: "\u0421\u0432\u043E\u044F \u0441\u0435\u0442\u044C",
      c: "\u0414\u043E\u0431\u0430\u0432\u044C 15 \u0434\u0440\u0443\u0437\u0435\u0439",
      goal: 15
    },
    {
      id: "clan",
      cat: "team",
      tier: "c",
      bn: 40,
      rw: "",
      t: "\u041A\u043E\u0440\u043D\u0438",
      c: "\u041F\u0440\u043E\u0431\u0443\u0434\u044C \u0432 \u043E\u0434\u043D\u043E\u043C \u043A\u043B\u0430\u043D\u0435 14 \u0434\u043D\u0435\u0439",
      goal: 14
    },
    {
      id: "party",
      cat: "team",
      tier: "r",
      bn: 22,
      rw: "",
      t: "\u0420\u0443\u043A\u0430 \u043E\u0431 \u0440\u0443\u043A\u0443",
      c: "\u0412\u044B\u0438\u0433\u0440\u0430\u0439 30 \u043C\u0430\u0442\u0447\u0435\u0439 \u0432 \u043F\u0430\u0442\u0438 \u0441 \u0434\u0440\u0443\u0437\u044C\u044F\u043C\u0438",
      goal: 30
    },
    {
      id: "cap",
      cat: "team",
      tier: "e",
      bn: 14,
      rw: "",
      t: "\u041A\u043E\u0440\u043E\u043D\u0430",
      c: "\u0412\u044B\u0438\u0433\u0440\u0430\u0439 40 \u043C\u0430\u0442\u0447\u0435\u0439 \u043A\u0430\u043F\u0438\u0442\u0430\u043D\u043E\u043C",
      goal: 40
    },
    {
      id: "host",
      cat: "team",
      tier: "r",
      bn: 31,
      rw: "",
      t: "\u0425\u043E\u0437\u044F\u0438\u043D \u043B\u043E\u0431\u0431\u0438",
      c: "\u0411\u0443\u0434\u044C \u0445\u043E\u0441\u0442\u043E\u043C 40 \u043C\u0430\u0442\u0447\u0435\u0439",
      goal: 40
    },
    {
      id: "case10",
      cat: "econ",
      tier: "r",
      bn: 13,
      rw: "",
      t: "\u0421\u0442\u0430\u0440\u0430\u0442\u0435\u043B\u044C",
      c: "\u041E\u0442\u043A\u0440\u043E\u0439 10 \u043A\u0435\u0439\u0441\u043E\u0432",
      goal: 10
    },
    {
      id: "case50",
      cat: "econ",
      tier: "e",
      bn: 32,
      rw: "",
      t: "\u0418\u0437\u0443\u043C\u0440\u0443\u0434\u043D\u0430\u044F \u0436\u0438\u043B\u0430",
      c: "\u041E\u0442\u043A\u0440\u043E\u0439 50 \u043A\u0435\u0439\u0441\u043E\u0432",
      goal: 50
    },
    {
      id: "lucky",
      cat: "econ",
      tier: "l",
      bn: 23,
      rw: "",
      t: "\u0421\u0447\u0430\u0441\u0442\u043B\u0438\u0432\u0447\u0438\u043A",
      c: "\u0412\u044B\u0431\u0435\u0439 \u043B\u0435\u0433\u0435\u043D\u0434\u0430\u0440\u043D\u044B\u0439 \u043F\u0440\u0435\u0434\u043C\u0435\u0442 \u0438\u0437 \u043A\u0435\u0439\u0441\u0430",
      goal: 1
    },
    {
      id: "daily7",
      cat: "econ",
      tier: "r",
      bn: 35,
      rw: "",
      t: "\u041F\u0440\u0438\u0432\u044B\u0447\u043A\u0430",
      c: "\u0417\u0430\u0431\u0438\u0440\u0430\u0439 \u0435\u0436\u0435\u0434\u043D\u0435\u0432\u043D\u0443\u044E \u043D\u0430\u0433\u0440\u0430\u0434\u0443 30 \u0434\u043D\u0435\u0439 \u043F\u043E\u0434\u0440\u044F\u0434",
      goal: 30
    },
    {
      id: "spin25",
      cat: "econ",
      tier: "r",
      bn: 46,
      rw: "",
      t: "\u0412\u0441\u0435\u0432\u0438\u0434\u044F\u0449\u0435\u0435 \u043E\u043A\u043E",
      c: "\u041A\u0440\u0443\u0442\u0438 \u043A\u043E\u043B\u0435\u0441\u043E \u043F\u0440\u0438\u0437\u043E\u0432 50 \u0440\u0430\u0437",
      goal: 50
    },
    { id: "pt_k", cat: "shoot", tier: "e", bn: null, rw: "", pt: "k", t: "\u0427\u0435\u0440\u0435\u043F", c: "\u041D\u0430\u0431\u0435\u0440\u0438 3 000 \u0443\u0431\u0438\u0439\u0441\u0442\u0432", goal: 3e3 },
    { id: "pt_h", cat: "team", tier: "e", bn: null, rw: "", pt: "h", t: "\u0420\u0443\u043A\u0430 \u043F\u043E\u043C\u043E\u0449\u0438", c: "\u0421\u0434\u0435\u043B\u0430\u0439 750 \u0430\u0441\u0441\u0438\u0441\u0442\u043E\u0432", goal: 750 },
    { id: "pt_t", cat: "team", tier: "r", bn: null, rw: "", pt: "t", t: "\u041A\u043E\u043C\u0430\u043D\u0434\u0430", c: "\u0412\u044B\u0438\u0433\u0440\u0430\u0439 75 \u043C\u0430\u0442\u0447\u0435\u0439 \u0432 \u043F\u0430\u0442\u0438", goal: 75 },
    { id: "pt_l", cat: "team", tier: "r", bn: null, rw: "", pt: "l", t: "\u0421\u0435\u0440\u0434\u0446\u0430", c: "10 \u0440\u0430\u0437\u043D\u044B\u0445 \u043B\u044E\u0434\u0435\u0439 \u0432 \u043F\u0430\u0442\u0438", goal: 10 },
    { id: "pt_w", cat: "econ", tier: "r", bn: null, rw: "", pt: "w", t: "\u041A\u043E\u043B\u0435\u0441\u043E", c: "\u041A\u0440\u0443\u0442\u0438 \u043A\u043E\u043B\u0435\u0441\u043E \u043F\u0440\u0438\u0437\u043E\u0432 100 \u0440\u0430\u0437", goal: 100 }
  ]
};

// src/catalog.json
var catalog_default = {
  frames: [
    [
      "\u041B\u0435\u0434\u044F\u043D\u043E\u0439 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B",
      "epic",
      12e3
    ],
    [
      "\u0410\u043C\u0435\u0442\u0438\u0441\u0442",
      "rare",
      7500
    ],
    [
      "\u0420\u0443\u0431\u0438\u043D\u043E\u0432\u043E\u0435 \u0437\u043E\u043B\u043E\u0442\u043E",
      "legend",
      2e4
    ],
    [
      "\u0418\u043D\u0435\u0439",
      "rare",
      7500
    ],
    [
      "\u041D\u0435\u043A\u0440\u043E\u043C\u0430\u043D\u0442",
      "legend",
      2e4
    ],
    [
      "\u041F\u043B\u0430\u043C\u044F",
      "common",
      5e3
    ],
    [
      "\xD3\u043D\u0438",
      "legend",
      22e3
    ],
    [
      "\u0421\u0438\u043D\u0435\u0435 \u043F\u043B\u0430\u043C\u044F",
      "epic",
      12e3
    ],
    [
      "\u041B\u0430\u0437\u0443\u0440\u044C",
      "epic",
      14e3
    ],
    [
      "\u041D\u0435\u043E\u043D",
      "rare",
      9e3
    ],
    [
      "DOX",
      "legend",
      2e4
    ],
    [
      "Premium",
      "legend",
      0
    ],
    [
      "\u041E\u043A\u043E\u0432\u044B",
      "epic",
      0
    ]
  ],
  banners: [
    [
      "\u0413\u043B\u0443\u0431\u0438\u043D\u0430",
      "rare",
      9e3
    ],
    [
      "\u041A\u0438\u0446\u0443\u043D\u044D",
      "epic",
      14e3
    ],
    [
      "\u041F\u043E\u0437\u044B\u0432\u043D\u043E\u0439",
      "epic",
      12500
    ],
    [
      "\u0412\u0437\u0433\u043B\u044F\u0434",
      "rare",
      9e3
    ],
    [
      "\u0421\u0430\u043C\u043E\u0446\u0432\u0435\u0442",
      "legend",
      2e4
    ],
    [
      "\u0421\u043A\u0443\u043B\u044C\u043F\u0442\u043E\u0440",
      "common",
      6e3
    ],
    [
      "\u041F\u0440\u043E\u043A\u043B\u044F\u0442\u0438\u0435",
      "epic",
      14e3
    ],
    [
      "\u041F\u0440\u0438\u0433\u043E\u0432\u043E\u0440",
      "legend",
      2e4
    ],
    [
      "\u0422\u0435\u043D\u044C",
      "rare",
      9e3
    ],
    [
      "\u0420\u0430\u0441\u043A\u0430\u0442",
      "epic",
      14e3
    ],
    [
      "\u0411\u0435\u043D\u0437\u043E\u043F\u0438\u043B\u0430",
      "legend",
      22e3
    ],
    [
      "\u0421\u0442\u0440\u0430\u043D\u043D\u0438\u043A",
      "rare",
      9500
    ],
    [
      "\u0417\u043C\u0435\u0439",
      "epic",
      15e3
    ]
  ],
  skins: [
    [
      "Butterfly \xABLegacy\xBB",
      "legend",
      "jack"
    ],
    [
      "M4A1 \xABBubblegum\xBB",
      "epic",
      "jack"
    ],
    [
      "Karambit \xABScratch\xBB",
      "legend",
      "wtfbob"
    ],
    [
      "AKR \xABNecromancer\xBB",
      "epic",
      "wtfbob"
    ]
  ],
  cases: [
    [
      "crimson",
      "Crimson",
      5e3
    ],
    [
      "emerald",
      "Emerald",
      5e3
    ],
    [
      "cobalt",
      "Cobalt",
      7500
    ],
    [
      "violet",
      "Violet",
      9e3
    ],
    [
      "onyx",
      "Onyx",
      12e3
    ],
    [
      "ember",
      "Ember",
      15e3
    ],
    [
      "gold",
      "Gold",
      25e3
    ],
    [
      "jack",
      "Jack",
      25e3
    ],
    [
      "wtfbob",
      "WTFBOB",
      25e3
    ],
    [
      "week",
      "\u043D\u0435\u0434\u0435\u043B\u0438",
      0
    ]
  ],
  named: [
    "jack",
    "wtfbob"
  ],
  noCase: {
    frames: [
      5,
      10,
      11,
      12
    ]
  },
  gone: {
    frames: [
      5
    ]
  },
  premFrame: 11,
  week: {
    case: 9,
    frame: 12,
    banner: 62,
    prizes: [
      [
        "prem",
        30,
        "legend"
      ],
      [
        "banner",
        62,
        "epic"
      ],
      [
        "frame",
        12,
        "epic"
      ],
      [
        "nc",
        30,
        "epic"
      ],
      [
        "coin",
        1e3,
        "rare"
      ],
      [
        "coin",
        500,
        "rare"
      ],
      [
        "coin",
        300,
        "common"
      ],
      [
        "case",
        9,
        "common"
      ]
    ],
    weights: [
      5,
      8,
      7,
      10,
      10,
      18,
      27,
      15
    ]
  },
  bannerFocus: [
    75,
    75,
    55,
    70,
    65,
    45,
    65,
    85,
    60,
    88,
    70,
    85,
    80
  ],
  rarityWeights: {
    common: 55,
    rare: 28,
    epic: 13,
    legend: 4
  },
  coinMult: {
    common: 0.3,
    rare: 0.7,
    epic: 1.4,
    legend: 3
  },
  dupCoins: 2e3,
  wheel: {
    prizes: [
      [
        "coin",
        500,
        "rare"
      ],
      [
        "case",
        0,
        "epic"
      ],
      [
        "coin",
        100,
        "common"
      ],
      [
        "skin",
        3,
        "epic"
      ],
      [
        "coin",
        1e3,
        "epic"
      ],
      [
        "spins",
        2,
        "rare"
      ],
      [
        "coin",
        200,
        "common"
      ],
      [
        "frame",
        1,
        "rare"
      ],
      [
        "banner",
        61,
        "legend"
      ]
    ],
    weights: [
      15,
      2,
      30,
      0.1,
      5,
      5,
      37.4,
      4.5,
      1
    ]
  },
  daily: [
    25,
    50,
    75,
    100,
    150,
    200
  ],
  packs: [
    [
      1e3,
      100,
      ""
    ],
    [
      5500,
      450,
      "+10%"
    ],
    [
      12e3,
      900,
      "+20%"
    ],
    [
      32e3,
      2200,
      "\u0412\u042B\u0413\u041E\u0414\u041D\u041E"
    ]
  ],
  startBal: 1e3,
  startSpins: 0,
  importCap: 1e5
};

// src/ach.ts
var ACH = achievements_default;
if (ACH.first !== catalog_default.banners.length) throw new Error("achievements.json: first banner must follow the shop banners");
var BANNERS_TOTAL = ACH.first + ACH.banners.length;
var LEVEL_SET = ACH.levelSets[ACH.levelSets.length - 1];
var LEVEL_ALL = new Set(ACH.levelSets.flat());
var LEVEL_TEN = new Set(ACH.levelSets.map((s) => s[9]));
var isLevelBanner = /* @__PURE__ */ __name((i) => LEVEL_ALL.has(i), "isLevelBanner");
function levelBanner(elo2, played) {
  return played >= CALIB_MATCHES ? LEVEL_SET[levelOf(elo2) - 1] : null;
}
__name(levelBanner, "levelBanner");
function bannerInfo(idx) {
  if (idx >= 0 && idx < catalog_default.banners.length) return { name: catalog_default.banners[idx][0], rarity: catalog_default.banners[idx][1] };
  const b = ACH.banners[idx - ACH.first];
  return b ? { name: b[0], rarity: b[1] } : null;
}
__name(bannerInfo, "bannerInfo");
var bannerFocus = /* @__PURE__ */ __name((idx) => ACH.banners[idx - ACH.first]?.[2], "bannerFocus");
var PATCHES = ACH.list.filter((d) => d.pt).map((d) => [d.id, d.pt]);
function achHave(id, S) {
  const b = /* @__PURE__ */ __name((x) => x ? 1 : 0, "b");
  switch (id) {
    case "cal":
      return Math.min(S.played, CALIB_MATCHES);
    case "cal10":
      return S.calFail ? 0 : S.calWins;
    case "lv5":
    case "lv8":
    case "lv10":
      return S.calibrated ? S.maxElo : 0;
    case "m1":
    case "m25":
    case "m100":
    case "m500":
      return S.played;
    case "w1":
    case "w100":
      return S.wins;
    case "s5":
    case "s10":
      return S.streak;
    case "maps":
      return S.maps;
    case "close":
      return S.close;
    case "clean":
      return S.clean;
    case "day5":
      return S.day;
    case "week7":
      return S.week;
    case "night":
      return S.night;
    case "k100":
    case "k500":
    case "k1000":
    case "k2500":
    case "k5000":
      return S.kills;
    case "k30":
      return S.k30;
    case "k40":
      return S.maxK;
    case "kd2":
      return S.kd2;
    case "kd3":
      return S.kd3;
    case "zen":
      return b(S.zen);
    case "mvp1":
    case "mvp10":
    case "mvp50":
      return S.mvp;
    case "fr5":
      return S.friends;
    case "clan":
      return S.clan;
    case "party":
      return S.party;
    case "cap":
      return S.cap;
    case "host":
      return S.host;
    case "case10":
    case "case50":
      return S.cases;
    case "lucky":
      return b(S.lucky);
    case "daily7":
      return S.daily;
    case "spin25":
    case "pt_w":
      return S.spins;
    // the patches (pt): shown small on the profile once the task is claimed
    case "pt_k":
      return S.kills;
    case "pt_h":
      return S.assists;
    case "pt_t":
      return S.party;
    case "pt_l":
      return S.mates;
  }
  return 0;
}
__name(achHave, "achHave");
function achList(S, claimed) {
  return ACH.list.map((d) => {
    const have = achHave(d.id, S), at = claimed.get(d.id) ?? 0;
    let st = at ? "got" : have >= d.goal ? "ready" : have > 0 ? "prog" : "lock";
    let note = "";
    if (!at && d.id === "cal10" && S.calFail) {
      st = "fail";
      note = "\u0423\u0436\u0435 \u043D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C: \u0432 \u043A\u0430\u043B\u0438\u0431\u0440\u043E\u0432\u043A\u0435 \u0431\u044B\u043B\u043E \u043F\u043E\u0440\u0430\u0436\u0435\u043D\u0438\u0435";
    }
    if (!at && d.id.startsWith("lv") && !S.calibrated) note = "\u041F\u043E\u0441\u043B\u0435 \u043A\u0430\u043B\u0438\u0431\u0440\u043E\u0432\u043A\u0438";
    return { id: d.id, cat: d.cat, tier: d.tier, t: d.t, c: d.c, goal: d.goal, have: Math.min(have, d.goal), st, coins: ACH.tiers[d.tier].coins, bn: d.bn, rw: d.rw, note, at, ...d.pt ? { pt: d.pt } : {} };
  });
}
__name(achList, "achList");
function longestRun(days) {
  let best2 = 0, run = 0, prev = NaN;
  for (const d of days) {
    run = d === prev + 1 ? run + 1 : 1;
    prev = d;
    if (run > best2) best2 = run;
  }
  return best2;
}
__name(longestRun, "longestRun");
var MSK = 3 * 36e5;
var mskDayNo = /* @__PURE__ */ __name((t) => Math.floor((t + MSK) / 864e5), "mskDayNo");
var mskHour = /* @__PURE__ */ __name((t) => new Date(t + MSK).getUTCHours(), "mskHour");

// src/cards.ts
var bannerPic = /* @__PURE__ */ __name((base, i) => i >= 1e3 ? `${base}api/bn/${i - 1e3}s` : `${base}img/banner${i}.webp`, "bannerPic");
var esc2 = /* @__PURE__ */ __name((s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]), "esc");
var MAPS = { sandstone: "Sandstone", rust: "Rust", province: "Province", zone7: "Zone 7", dune: "Dune", breeze: "Breeze", sakura: "Sakura" };
var mapSlug = /* @__PURE__ */ __name((name2) => {
  const k = String(name2 || "").toLowerCase().replace(/\s+/g, "");
  return MAPS[k] ? k : "";
}, "mapSlug");
var LVL_FROM = [0, 501, 751, 901, 1051, 1201, 1351, 1531, 1751, 2001];
var levelOf2 = /* @__PURE__ */ __name((elo2) => LVL_FROM.reduce((lv, from, i) => elo2 >= from ? i + 1 : lv, 1), "levelOf");
function fonts(base) {
  const f = /* @__PURE__ */ __name((fam, file, w, style) => `@font-face{font-family:'${fam}';src:url(${base}card/fonts/${file}.woff2) format('woff2');font-weight:${w};font-style:${style};font-display:block}`, "f");
  const exo = ["500-normal", "600-normal", "700-normal", "700-italic", "800-italic", "900-italic"].map((x) => {
    const [w, st] = x.split("-");
    return f("ExoL", `exo-2-latin-${x}`, Number(w), st) + f("ExoC", `exo-2-cyrillic-${x}`, Number(w), st);
  }).join("");
  return exo + f("Chakra", "chakra-petch-latin-600-normal", 600, "normal") + f("Chakra", "chakra-petch-latin-700-normal", 700, "normal") + f("Chakra", "chakra-petch-latin-700-italic", 700, "italic");
}
__name(fonts, "fonts");
var ORANGE = "#FF7A33";
var ORANGE2 = "#FF5500";
var CT = "#6FA2FF";
var TT = "#FF9A4A";
function page(base, size, css, body) {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${fonts(base)}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:${size.width}px;height:${size.height}px;overflow:hidden;background:#09090B}
body{font-family:'ExoL','ExoC',sans-serif;color:#fff;-webkit-font-smoothing:antialiased;position:relative}
.bg{position:absolute;inset:0;background:radial-gradient(ellipse 55% 70% at 100% 0%,rgba(255,85,0,.30),rgba(255,85,0,0) 70%),radial-gradient(ellipse 40% 50% at 0% 100%,rgba(255,85,0,.08),rgba(255,85,0,0) 70%),linear-gradient(160deg,#121216 0%,#0A0A0C 55%,#08080A 100%)}
.bg:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(135deg,rgba(255,255,255,.012) 0 2px,rgba(255,255,255,0) 2px 9px)}
.wrap{position:absolute;inset:0;display:flex;flex-direction:column}
.lab{font-family:'Chakra','ExoL','ExoC',sans-serif;font-weight:600;text-transform:uppercase;letter-spacing:.22em}
.nick{font-weight:800;font-style:italic;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.panel{background:linear-gradient(180deg,rgba(255,255,255,.045),rgba(255,255,255,.02));border:1px solid rgba(255,255,255,.08);border-radius:14px}
.brand{text-align:right;line-height:1}
.brand b{display:block;font-family:'Chakra',sans-serif;font-weight:700;font-style:italic;font-size:22px;letter-spacing:.04em}
.brand i{display:block;font-family:'Chakra',sans-serif;font-style:normal;font-weight:700;font-size:10px;letter-spacing:.42em;color:${ORANGE};margin-top:5px}
.foot{display:flex;justify-content:space-between;align-items:center;font-size:10.5px;color:rgba(255,255,255,.38);letter-spacing:.04em}
.foot b{font-family:'Chakra',sans-serif;font-weight:700;font-style:italic;color:rgba(255,255,255,.75);letter-spacing:.06em}
${css}</style></head><body><div class="bg"></div><div class="wrap">${body}</div></body></html>`;
}
__name(page, "page");
var BRAND = `<div class="brand"><b>CLUTCH</b><i>FACEIT</i></div>`;
var FOOT_BRAND = `<b>PLAY FAIR / CLUTCH FACEIT</b>`;
function lvlImg(base, elo2, calib, size, league = "Default") {
  const f = calib ? "lvl-cal" : (league === "Default" ? "lvl" : "qlvl") + levelOf2(elo2);
  return `<img src="${base}card/${f}.png" style="width:${size}px;height:${size}px;flex-shrink:0;margin:-${Math.round(size * 0.12)}px" alt="">`;
}
__name(lvlImg, "lvlImg");
function avatar(base, url, size) {
  const r = Math.round(size * 0.22);
  if (url) return `<img src="${esc2(url)}" style="width:${size}px;height:${size}px;border-radius:${r}px;object-fit:cover;flex-shrink:0;border:1.5px solid rgba(255,122,51,.7)" alt="">`;
  return `<div style="position:relative;width:${size}px;height:${size}px;border-radius:${r}px;background:#0B0B0C;flex-shrink:0;display:flex;align-items:center;justify-content:center;overflow:hidden;border:1.5px solid rgba(255,122,51,.7)"><img src="${base}card/logo-w.png" style="position:absolute;width:84%;height:84%;opacity:.35" alt=""><span style="position:relative;font-family:'Chakra',sans-serif;font-weight:700;font-size:${Math.round(size * 0.5)}px;color:#8E8E95">?</span></div>`;
}
__name(avatar, "avatar");
var ICON = {
  swords: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.8" stroke-linecap="round"><path d="M4 4l11 11M15 19l4-4M17 17l3 3M20 4L9 15M5 15l4 4M7 17l-3 3"/></svg>',
  clock: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>'
};
function nickHtml(nick, nc, tag2, tc) {
  let pre = "";
  if (tag2) {
    const tg = tc ? ncGradient(tc) : null;
    pre = (tg ? `<span style="background-image:${tg};-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent;padding-right:.08em">[${esc2(tag2)}]</span>` : `<span style="color:#FFFFFF">[${esc2(tag2)}]</span>`) + " ";
  }
  return pre + nickOnly(nick, nc);
}
__name(nickHtml, "nickHtml");
function nickOnly(nick, nc) {
  const g = nc ? ncGradient(nc) : null;
  return g ? `<span style="background-image:${g};-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent;padding-right:.08em">${esc2(nick)}</span>` : esc2(nick);
}
__name(nickOnly, "nickOnly");
var RANKED_SIZE = { width: 1110, height: 844, scale: 1.8 };
function rankedCard(base, d) {
  const avg = /* @__PURE__ */ __name((l) => l.length ? Math.round(l.reduce((n, p) => n + p.elo, 0) / l.length) : 0, "avg");
  const aCt = avg(d.ct), aT = avg(d.t);
  const slug = mapSlug(d.map);
  const team = /* @__PURE__ */ __name((side, list, wr, av) => {
    const col = side === "ct" ? CT : TT;
    const rows = list.map((p) => `
      <div class="pc">
        ${p.banner ? `<div class="pban" style="background-image:url(${esc2(p.banner)});background-position:${Math.round(p.bpos ?? 70)}% center"></div>` : ""}
        <div class="pt">${lvlImg(base, p.elo, p.calib, 54, d.league)}<div class="pnw"><div class="nick pn">${nickHtml(p.nick, p.nc, p.tag, p.tc)}</div>${p.cap ? `<span class="cap" style="color:${col};border-color:${col}66">\u041A\u0410\u041F\u0418\u0422\u0410\u041D</span>` : ""}</div>
          <span class="pe"><small class="lab">ELO</small>${p.calib ? '<em class="cal">\u041A\u0430\u043B\u0438\u0431\u0440\u043E\u0432\u043A\u0430</em>' : `<em>${p.elo}</em>`}</span></div>
        <div class="ps"><div><small class="lab">\u041C\u0430\u0442\u0447\u0438</small><b>${p.played}</b></div><div><small class="lab">K/D</small><b>${esc2(p.kd)}</b></div><div><small class="lab">AVG</small><b>${esc2(p.avg)}</b></div></div>
      </div>`).join("");
    return `<div class="team panel">
      <div class="th"><div><div class="tn"><span class="chip" style="color:${col};border-color:${col}66">${side.toUpperCase()}</span><span style="color:${col}">${side === "ct" ? "Counter-Terrorists" : "Terrorists"}</span></div>
        <div class="tw">${wr}% \u043F\u043E\u0431\u0435\u0434 \u0432 \u043C\u0430\u0442\u0447\u0430\u0445</div></div>
        <div class="ta"><small class="lab">\u0421\u0440\u0435\u0434\u043D\u0438\u0439 ELO</small><em>${av}</em></div></div>
      ${rows}</div>`;
  }, "team");
  const sum = aCt + aT || 1;
  const css = `
.head{display:flex;justify-content:space-between;align-items:flex-start;padding:22px 24px 0}
.kick{font-size:12px;color:${ORANGE};letter-spacing:.3em}
.title{font-weight:900;font-style:italic;font-size:46px;line-height:1.05;margin-top:4px;letter-spacing:-.01em}
.title span{color:rgba(255,255,255,.35)}
.brand b{font-size:26px}.brand i{font-size:11px}
.grid{flex:1;display:grid;grid-template-columns:1fr 1.06fr 1fr;gap:12px;padding:14px 20px 0;min-height:0}
.team{padding:10px;display:flex;flex-direction:column;gap:7px;min-height:0}
.th{display:flex;justify-content:space-between;align-items:flex-start;padding:2px 4px 2px}
.tn{display:flex;align-items:center;gap:8px;font-size:15px;font-weight:700}
.chip{font-family:'Chakra',sans-serif;font-weight:700;font-size:11px;border:1px solid;border-radius:6px;padding:2px 6px;letter-spacing:.06em}
.tw{font-size:11.5px;color:rgba(255,255,255,.5);margin-top:4px}
.ta{text-align:right}.ta small{display:block;font-size:9.5px;color:rgba(255,255,255,.55);letter-spacing:.1em}
.ta em{font-weight:900;font-style:italic;font-size:30px;line-height:1.05}
.pc{position:relative;flex:1;min-height:0;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07);overflow:hidden;display:flex;flex-direction:column}
.pban{position:absolute;right:0;top:0;width:72%;height:56%;background-size:cover;background-position:center;opacity:.72;-webkit-mask-image:linear-gradient(90deg,transparent,#000 42%,#000 58%,rgba(0,0,0,.18) 82%);mask-image:linear-gradient(90deg,transparent,#000 42%,#000 58%,rgba(0,0,0,.18) 82%)}
.pt{position:relative;display:flex;align-items:center;gap:8px;padding:2px 12px 0 12px;flex:1.25;min-height:0}
.pnw{flex:1;min-width:0}
.pn{font-size:20px;line-height:1.1}
.cap{display:inline-block;font-family:'ExoL','ExoC',sans-serif;font-weight:700;font-size:9px;border:1px solid;border-radius:5px;padding:1px 5px;letter-spacing:.08em;margin-top:2px}
.pe{text-align:right;line-height:1}.pe small{display:block;font-size:9px;color:rgba(255,255,255,.5);letter-spacing:.1em;margin-bottom:3px}
.pe em{font-weight:900;font-style:italic;font-size:21px;color:${ORANGE}}.pe em.cal{font-size:12.5px}
.ps{position:relative;display:grid;grid-template-columns:1fr 1fr 1fr;flex:1;min-height:0;background:rgba(0,0,0,.3);border-top:1px solid rgba(255,255,255,.06)}
.ps div{display:flex;flex-direction:column;justify-content:center;gap:1px;padding:0 10px;border-left:1px solid rgba(255,255,255,.07);line-height:1.15}.ps div:first-child{border-left:0}
.ps small{display:block;font-size:9px;color:rgba(255,255,255,.45);letter-spacing:.1em}.ps b{font-weight:700;font-size:16px}
.mid{display:flex;flex-direction:column;gap:10px;min-height:0}
.chips{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.ch{display:flex;align-items:center;gap:10px;padding:10px 12px}
.ch small{display:block;font-size:10.5px;color:rgba(255,255,255,.5)}.ch b{font-weight:700;font-size:16px}
.ch svg{width:22px;height:22px}
.mthumb{width:28px;height:28px;border-radius:6px;object-fit:cover}
.host{display:flex;align-items:center;gap:12px;padding:10px 14px}
.host small{display:block;font-size:11px;color:rgba(255,255,255,.5)}.host .nick{font-size:22px}
.host .hn{flex:1;min-width:0}.host .hr{font-size:11px;color:rgba(255,255,255,.5);text-align:right;line-height:1.35}
.elo{padding:10px 14px 9px}
.er{display:flex;justify-content:space-between;align-items:baseline;font-size:18px;font-weight:800;font-style:italic}
.er span{font-size:13px;letter-spacing:.06em;color:rgba(255,255,255,.75)}
.eb{display:flex;height:8px;border-radius:4px;overflow:hidden;margin-top:8px;background:rgba(255,255,255,.06)}
.ec{font-size:10.5px;color:rgba(255,255,255,.45);text-align:center;margin-top:6px}
.map{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:12px;min-height:0;position:relative;overflow:hidden}
.map .lab{font-size:11px;color:rgba(255,255,255,.55);letter-spacing:.3em}
.mimg{width:88%;flex:1;min-height:0;margin:10px 0 8px;border-radius:12px;background-size:cover;background-position:center;border:1px solid rgba(255,255,255,.12);box-shadow:0 12px 30px rgba(0,0,0,.55)}
.mname{font-weight:900;font-style:italic;font-size:34px;line-height:1}
.msub{font-size:12.5px;color:rgba(255,255,255,.5);margin-top:6px}
.foot{padding:12px 24px 14px;font-size:11.5px}`;
  const body = `
<div class="head"><div><div class="lab kick">Ranked match</div><div class="title">${esc2(d.league)} <span>#${d.id}</span></div></div>${BRAND}</div>
<div class="grid">
  ${team("ct", d.ct, d.ctWr, aCt)}
  <div class="mid">
    <div class="chips">
      <div class="ch panel">${ICON.swords}<div><small>\u0424\u043E\u0440\u043C\u0430\u0442</small><b>5 \xD7 5 \xB7 BO1</b></div></div>
      <div class="ch panel">${slug ? `<img class="mthumb" src="${base}maps/${slug}-s.webp" alt="">` : ""}<div><small>\u041A\u0430\u0440\u0442\u0430</small><b>${esc2(d.map || "\u2014")}</b></div></div>
      <div class="ch panel"><img src="${base}card/league-${d.league === "Default" ? "default" : "qual"}.png" style="width:30px;height:30px;margin:-4px" alt=""><div><small>\u041B\u0438\u0433\u0430</small><b>${esc2(d.league)}</b></div></div>
      <div class="ch panel">${ICON.clock}<div><small>\u041D\u0430 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435</small><b>5 \u043C\u0438\u043D\u0443\u0442</b></div></div>
    </div>
    <div class="host panel">${avatar(base, d.host.avatar, 52)}<div class="hn"><small>\u0425\u043E\u0441\u0442 \u043C\u0430\u0442\u0447\u0430</small><div class="nick"${d.host.tag ? ' style="font-size:18px"' : ""}>${nickHtml(d.host.nick, d.host.nc, d.host.tag, d.host.tc)}</div></div><div class="hr">\u0425\u043E\u0441\u0442 \u0441\u043E\u0437\u0434\u0430\u0451\u0442<br>\u043B\u043E\u0431\u0431\u0438 \u0432 \u0438\u0433\u0440\u0435</div></div>
    <div class="elo panel"><div class="er"><b style="color:${CT}">${aCt}</b><span>TEAM ELO</span><b style="color:${TT}">${aT}</b></div>
      <div class="eb"><div style="width:${aCt / sum * 100}%;background:linear-gradient(90deg,#3F6FE0,${CT})"></div><div style="width:2px;background:#09090B"></div><div style="flex:1;background:linear-gradient(90deg,${TT},${ORANGE2})"></div></div>
      <div class="ec">\u0421\u0440\u0435\u0434\u043D\u0438\u0439 \u0440\u0435\u0439\u0442\u0438\u043D\u0433 \u043A\u043E\u043C\u0430\u043D\u0434</div></div>
    <div class="map panel"><div class="lab">Selected map</div>
      ${slug ? `<div class="mimg" style="background-image:url(${base}maps/${slug}.webp)"></div>` : '<div style="flex:1"></div>'}
      <div class="mname">${esc2(d.map || "\u2014")}</div><div class="msub">\u0418\u0433\u0440\u0430 \u0434\u043E 13 \u0440\u0430\u0443\u043D\u0434\u043E\u0432 \xB7 BO1</div></div>
  </div>
  ${team("t", d.t, d.tWr, aT)}
</div>
<div class="foot"><span>\u0421\u0442\u0430\u0440\u0442\u043E\u0432\u044B\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \xB7 \u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0430\u0439\u0442\u0435\u0441\u044C \u043A \u043B\u043E\u0431\u0431\u0438 \u0445\u043E\u0441\u0442\u0430</span>${FOOT_BRAND}</div>`;
  return page(base, RANKED_SIZE, css, body);
}
__name(rankedCard, "rankedCard");
var RESULT_SIZE = { width: 1110, height: 844, scale: 1.8 };
function ratingOf(k, a, d, rounds) {
  const r = Math.max(1, rounds);
  const v = k / r / 0.68 * 0.6 + a / r / 0.2 * 0.1 + Math.max(0, r - d) / r / 0.32 * 0.3;
  return Math.round(v * 100) / 100;
}
__name(ratingOf, "ratingOf");
function mvpOf(seats, rounds) {
  const kd = /* @__PURE__ */ __name((p) => p.k / Math.max(1, p.d), "kd"), rt = new Map(seats.map((p) => [p.key, ratingOf(p.k, p.a, p.d, rounds)]));
  return seats.slice().sort((x, y) => rt.get(y.key) - rt.get(x.key) || kd(y) - kd(x) || y.k - x.k)[0]?.key ?? null;
}
__name(mvpOf, "mvpOf");
function resultCard(base, d) {
  const half2 = /* @__PURE__ */ __name((p) => p.side === "ct" ? "t" : "ct", "half2");
  const winH2 = d.winner === "ct" ? "t" : "ct";
  const sc = d.score;
  const ctScore = sc ? winH2 === "ct" ? sc[0] : sc[1] : null;
  const tScore = sc ? winH2 === "t" ? sc[0] : sc[1] : null;
  const mvp = d.players.find((p) => p.mvp);
  const slug = mapSlug(d.map);
  const hidden = /* @__PURE__ */ __name((p) => p.calib, "hidden");
  const sub = /* @__PURE__ */ __name((p) => p.delta == null ? '<span class="dm">\u0414\u0435\u043C\u043E-\u0438\u0433\u0440\u043E\u043A</span>' : p.calib ? '<span class="dm">\u041A\u0430\u043B\u0438\u0431\u0440\u043E\u0432\u043A\u0430</span>' : `<span style="color:${p.delta >= 0 ? "#3BD27A" : "#FF5A6A"}">${p.delta >= 0 ? "+" : "\u2212"}${Math.abs(p.delta)} ELO</span>`, "sub");
  const table = /* @__PURE__ */ __name((h2) => {
    const list = d.players.filter((p) => half2(p) === h2).sort((x, y) => y.rating - x.rating || y.k - x.k || x.d - y.d);
    const tint = h2 === "ct" ? "rgba(111,162,255,.10)" : "rgba(255,154,74,.09)";
    return `<div class="tb"><div class="tr hd"><div class="pl">\u0418\u0433\u0440\u043E\u043A</div><div>K</div><div>A</div><div>D</div><div>K/D</div><div>RTG</div></div>
      ${list.map((p) => `<div class="tr row${p.mvp ? " mv" : ""}">${p.banner != null && p.banner >= 0 ? `<div class="rban" style="background-image:url(${bannerPic(base, p.banner)});background-position:${Math.round(p.bpos ?? 70)}% center"></div>` : ""}<div class="pl">${lvlImg(base, p.elo, hidden(p), 52, d.league)}<div class="pn"><div class="nick">${nickHtml(p.nick, p.nc, p.tag, p.tc)}${p.mvp ? ' <i class="st">\u2605</i>' : ""}</div><div class="ps">${sub(p)}</div></div></div>
        <div class="nums" style="background:${tint}"><div style="color:#9DBBFF${p.k > 99 ? ";font-size:15px" : ""}">${p.k}</div><div>${p.a}</div><div style="color:#FF7F8E">${p.d}</div><div${p.k / Math.max(1, p.d) >= 10 ? ' style="font-size:15px"' : ""}>${(p.k / Math.max(1, p.d)).toFixed(2)}</div><div class="rt"${p.rating >= 10 ? ' style="font-size:15px"' : ""}>${p.rating.toFixed(2)}</div></div></div>`).join("")}</div>`;
  }, "table");
  const css = `
.head{display:flex;justify-content:space-between;align-items:flex-start;padding:22px 24px 0;gap:14px}
.kick{font-size:12px;color:${ORANGE};letter-spacing:.3em}
.title{font-weight:900;font-style:italic;font-size:46px;line-height:1.05;margin-top:4px;white-space:nowrap}
.title span{color:rgba(255,255,255,.35)}
.brand b{font-size:26px}.brand i{font-size:11px}
.chips{display:flex;gap:8px;margin-top:6px}
.ch{display:flex;align-items:center;gap:8px;padding:8px 12px 8px 10px}
.ch small{display:block;font-size:10px;color:rgba(255,255,255,.5)}.ch b{font-weight:700;font-size:15px;white-space:nowrap}
.ch svg{width:20px;height:20px}
.mthumb{width:26px;height:26px;border-radius:6px;object-fit:cover}
.score{margin:16px 20px 0;height:84px;border-radius:14px;display:grid;grid-template-columns:1fr 190px 1fr;overflow:hidden;border:1px solid rgba(255,255,255,.09);background:linear-gradient(90deg,rgba(111,162,255,.24),rgba(111,162,255,.05) 46%,rgba(255,154,74,.05) 54%,rgba(255,154,74,.24))}
.sc{display:flex;align-items:center;gap:12px;padding:0 18px}
.sc.r{justify-content:flex-end;text-align:right}
.chip{font-family:'Chakra',sans-serif;font-weight:700;font-size:13px;border:1px solid rgba(255,255,255,.25);border-radius:7px;padding:4px 8px;letter-spacing:.06em;background:rgba(0,0,0,.25)}
.tn{font-weight:900;font-style:italic;font-size:23px;letter-spacing:.01em;white-space:nowrap}
.ts{font-family:'ExoL','ExoC',sans-serif;font-weight:700;font-size:12px;letter-spacing:.12em;margin-top:4px;white-space:nowrap}
.mid{display:flex;flex-direction:column;align-items:center;justify-content:center}
.mid small{font-size:10px;color:rgba(255,255,255,.55);letter-spacing:.24em}
.mid b{font-weight:900;font-style:italic;font-size:50px;line-height:1;margin-top:3px}
.mid b i{font-style:italic;color:rgba(255,255,255,.4);margin:0 2px}
.tabs{flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr;gap:14px;padding:12px 20px 0}
.tb{display:flex;flex-direction:column;gap:7px;min-height:0}
.tr{display:grid;grid-template-columns:1fr 225px;align-items:center}
.tr.hd{grid-template-columns:1fr repeat(5,45px);font-size:10.5px;font-weight:700;color:rgba(255,255,255,.55);padding:0 0 0 12px;text-transform:uppercase;letter-spacing:.06em}
.tr.hd>div:not(.pl){text-align:center}
.row{flex:1;min-height:0;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);overflow:hidden;position:relative}
.rban{position:absolute;left:0;top:0;bottom:0;width:calc(100% - 225px);background-size:cover;opacity:.6;-webkit-mask-image:linear-gradient(90deg,transparent 15%,#000 75%);mask-image:linear-gradient(90deg,transparent 15%,#000 75%)}
.row .pl,.row .nums{position:relative}
.row.mv{border-color:rgba(255,122,51,.6);box-shadow:inset 0 0 0 1px rgba(255,122,51,.18)}
.pl{display:flex;align-items:center;gap:9px;padding-left:12px;min-width:0}
.pn{min-width:0}.pn .nick{font-size:19px;line-height:1.1}.st{color:#FFC53D;font-style:normal;font-size:15px}
.ps{font-size:12px;margin-top:2px;font-weight:700}.dm{color:rgba(255,255,255,.5);font-weight:600}
.nums{display:grid;grid-template-columns:repeat(5,45px);height:100%;align-items:center;text-align:center;font-weight:700;font-size:18px}
.nums .rt{color:#FFD27A}
.bot{display:grid;grid-template-columns:1fr 1fr;gap:14px;padding:12px 20px 0}
.bp{height:104px;display:flex;align-items:center;padding:0 16px;gap:14px;position:relative;overflow:hidden}
.bp .mi{width:120px;height:70px;border-radius:10px;background-size:cover;background-position:center;border:1px solid rgba(255,255,255,.12);flex-shrink:0}
.bp small{font-size:10.5px;color:rgba(255,255,255,.55);letter-spacing:.2em}
.bp .big{font-weight:900;font-style:italic;font-size:30px;line-height:1.05}
.bp .rt2{margin-left:auto;text-align:right;font-size:13px;color:rgba(255,255,255,.6);line-height:1.5}
.mvs{margin-left:auto;display:flex}
.mvs div{padding:0 10px;border-left:1px solid rgba(255,255,255,.09);text-align:center}.mvs div:first-child{border-left:0}
.mvs small{display:block;font-size:9.5px;letter-spacing:.12em}.mvs b{font-weight:900;font-style:italic;font-size:24px}
.foot{padding:12px 24px 14px;font-size:11.5px}`;
  const sideLine = /* @__PURE__ */ __name((h2) => {
    const won = winH2 === h2;
    const start = h2 === "ct" ? "T" : "CT";
    return `<div class="ts" style="color:${h2 === "ct" ? CT : TT}">${won ? "\u041F\u041E\u0411\u0415\u0414\u0410" : "\u041F\u041E\u0420\u0410\u0416\u0415\u041D\u0418\u0415"} \xB7 \u0421\u0422\u0410\u0420\u0422 ${start}</div>`;
  }, "sideLine");
  const body = `
<div class="head"><div><div class="lab kick">Match results</div><div class="title">${esc2(d.league)} <span>#${d.id}</span></div></div>
  <div class="chips"><div class="ch panel">${ICON.swords}<div><small>\u0424\u043E\u0440\u043C\u0430\u0442</small><b>5 \xD7 5</b></div></div>
    <div class="ch panel">${slug ? `<img class="mthumb" src="${base}maps/${slug}-s.webp" alt="">` : ""}<div><small>\u041A\u0430\u0440\u0442\u0430</small><b>${esc2(d.map || "\u2014")}</b></div></div>
    <div class="ch panel"><img src="${base}card/league-${d.league === "Default" ? "default" : "qual"}.png" style="width:28px;height:28px;margin:-4px" alt=""><div><small>\u041B\u0438\u0433\u0430</small><b>${esc2(d.league)}</b></div></div></div>
  ${BRAND}</div>
<div class="score">
  <div class="sc l"><span class="chip">CT</span><div><div class="tn">COUNTER-TERRORISTS</div>${sideLine("ct")}</div></div>
  <div class="mid"><small>\u0421\u0427\u0401\u0422 \xB7 CT : T</small><b>${ctScore ?? "\u2014"}<i>:</i>${tScore ?? "\u2014"}</b></div>
  <div class="sc r"><div><div class="tn">TERRORISTS</div>${sideLine("t")}</div><span class="chip">T</span></div>
</div>
<div class="tabs">${table("ct")}${table("t")}</div>
<div class="bot">
  <div class="bp panel">${slug ? `<div class="mi" style="background-image:url(${base}maps/${slug}.webp)"></div>` : ""}<div><small class="lab">\u041A\u0430\u0440\u0442\u0430</small><div class="big">${esc2(d.map || "\u2014")}</div></div><div class="rt2">${esc2(d.league)}<br>5 \xD7 5 \xB7 BO1</div></div>
  <div class="bp panel">${mvp ? `${lvlImg(base, mvp.elo, hidden(mvp), 74, d.league)}<div style="min-width:0"><small class="lab" style="color:#FFC53D">\u2605 MVP \u043C\u0430\u0442\u0447\u0430${mvp.tag ? `<br>${nickHtml("", void 0, mvp.tag, mvp.tc).trim()}` : ""}</small><div class="big nick" style="max-width:215px;font-size:${mvp.nick.length > 14 ? 19 : mvp.nick.length > 10 ? 23 : 28}px">${nickOnly(mvp.nick, mvp.nc)}</div></div>
    <div class="mvs"><div><small class="lab">RTG</small><b>${mvp.rating.toFixed(2)}</b></div><div><small class="lab">K/D</small><b>${(mvp.k / Math.max(1, mvp.d)).toFixed(2)}</b></div><div><small class="lab">K/A/D</small><b>${mvp.k}/${mvp.a}/${mvp.d}</b></div></div>` : ""}</div>
</div>
<div class="foot"><span>\u0421\u0442\u043E\u0440\u043E\u043D\u044B \u0432\u0442\u043E\u0440\u043E\u0439 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u044B \xB7 K / A / D \xB7 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 ELO</span>${FOOT_BRAND}</div>`;
  return page(base, RESULT_SIZE, css, body);
}
__name(resultCard, "resultCard");
var WIN_SIZE = { width: 900, height: 750, scale: 4 / 3 };
var RARITY = {
  common: ["\u041E\u0411\u042B\u0427\u041D\u0410\u042F", "#A8B0C0"],
  rare: ["\u0420\u0415\u0414\u041A\u0410\u042F", "#4A8CFF"],
  epic: ["\u042D\u041F\u0418\u0427\u0415\u0421\u041A\u0410\u042F", "#A35CFF"],
  legend: ["\u041B\u0415\u0413\u0415\u041D\u0414\u0410\u0420\u041D\u0410\u042F", "#FFB020"]
};
function winCard(base, d) {
  const [rn, rc] = RARITY[d.rarity] || RARITY.common;
  const imgCss = d.kind === "banner" ? `width:400px;height:150px;border-radius:14px;object-fit:cover;object-position:${Math.round(d.pos ?? 70)}% center;border:1px solid rgba(255,255,255,.14);box-shadow:0 16px 40px rgba(0,0,0,.6)` : d.kind === "frame" ? "width:170px;height:170px;object-fit:contain" : d.kind === "skin" ? "width:330px;height:170px;object-fit:contain;filter:drop-shadow(0 14px 26px rgba(0,0,0,.6))" : "width:236px;height:196px;object-fit:contain";
  const css = `
.head{display:flex;justify-content:space-between;align-items:flex-start;padding:40px 42px 0}
.kick{font-size:11px;color:${ORANGE};letter-spacing:.32em;opacity:.85}
.title{font-weight:900;font-style:italic;font-size:46px;line-height:1.05;margin-top:10px}
.line{height:1px;background:rgba(255,255,255,.07);margin:22px 42px 0}
.card{margin:22px 42px 0;height:400px;border-radius:22px;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;overflow:hidden;
  background:radial-gradient(ellipse 60% 55% at 50% 38%,${rc}26,rgba(0,0,0,0) 70%),linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.015));border:1px solid rgba(255,255,255,.16)}
.card:before{content:'';position:absolute;left:0;right:0;top:0;height:3px;background:linear-gradient(90deg,transparent,${rc},transparent);opacity:.9}
.rar{font-size:11px;letter-spacing:.34em;color:${rc};font-family:'Chakra','ExoL','ExoC',sans-serif;font-weight:700}
.im{height:200px;display:flex;align-items:center;justify-content:center;margin:14px 0 10px}
.nm{font-weight:800;font-style:italic;font-size:32px;text-align:center;padding:0 30px}
.sb{font-size:14px;color:rgba(255,255,255,.55);margin-top:14px}
.fw{padding:0 42px 34px;margin-top:auto}.fw .foot{font-size:12px}
.fw .hr{height:1px;background:rgba(255,255,255,.07);margin-bottom:16px}`;
  const body = `
<div class="head"><div><div class="lab kick">Play \xB7 Earn \xB7 Collect</div><div class="title">\u0422\u0412\u041E\u042F \u041D\u0410\u0413\u0420\u0410\u0414\u0410</div></div>${BRAND}</div>
<div class="line"></div>
<div class="card"><div class="rar">${rn}</div><div class="im"><img src="${esc2(d.img)}" style="${imgCss}" alt=""></div><div class="nm">${esc2(d.title)}</div><div class="sb">${esc2(d.sub)}</div></div>
<div class="fw"><div class="hr"></div><div class="foot"><span>\u041D\u0430\u0433\u0440\u0430\u0434\u044B \u0430\u043A\u0442\u0438\u0432\u0438\u0440\u0443\u044E\u0442\u0441\u044F \u0447\u0435\u0440\u0435\u0437 \u0438\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u044C</span>${FOOT_BRAND}</div></div>`;
  return page(base, WIN_SIZE, css, body);
}
__name(winCard, "winCard");

// src/weekcard.ts
var WEEK_SIZE = { width: 1080, height: 1920, scale: 1 };
var WEEK_WIDE = { width: 1600, height: 1200, scale: 1 };
var GR = "#3BE07E";
var RD = "#FF6B72";
var OR = "#FF7A33";
var POS = { zone7: "46.5%", sakura: "46%", dune: "66%", province: "66%", breeze: "78%", rust: "42%", sandstone: "30%" };
var DAYS = ["\u041F\u041D", "\u0412\u0422", "\u0421\u0420", "\u0427\u0422", "\u041F\u0422", "\u0421\u0411", "\u0412\u0421"];
var signed = /* @__PURE__ */ __name((n) => (n > 0 ? "+" : n < 0 ? "\u2212" : "") + Math.abs(n), "signed");
function face(base, f, size, border = 5) {
  const r = Math.round(size * 0.18), st = `width:${size}px;height:${size}px;border-radius:${r}px;border:${border}px solid #fff;box-shadow:0 ${size / 12}px ${size / 5}px rgba(0,0,0,.6);flex-shrink:0;`;
  if (f.avatar) return `<img src="${esc2(f.avatar)}" style="${st}object-fit:cover;display:block" alt="">`;
  return `<div style="${st}position:relative;background:#0B0B0C;display:flex;align-items:center;justify-content:center;overflow:hidden"><img src="${base}card/logo-w.png" style="position:absolute;width:84%;height:84%;opacity:.35" alt=""><span class="c" style="position:relative;font-size:${Math.round(size * 0.5)}px;color:#8E8E95">?</span></div>`;
}
__name(face, "face");
var lvl = /* @__PURE__ */ __name((base, f, s) => `<img src="${base}card/${f.cal ? "lvl-cal" : "lvl" + levelOf2(f.elo)}.png" style="width:${s}px;height:${s}px;margin:${-Math.round(s * 0.12)}px;flex-shrink:0" alt="">`, "lvl");
var fit = /* @__PURE__ */ __name((f, max, size, tag2 = true) => Math.min(size, Math.floor(max / (0.6 * (f.nick.length + (tag2 && f.tag ? f.tag.length + 2.4 : 0))))), "fit");
var name = /* @__PURE__ */ __name((f, max, size, tag2 = true) => `<div class="i" style="font-size:${fit(f, max, size, tag2)}px;line-height:1.12;letter-spacing:-.015em;white-space:nowrap">${nickHtml(f.nick, f.nc, tag2 ? f.tag : "", f.tc)}</div>`, "name");
var WIDE_SHADE = "linear-gradient(180deg,rgba(9,9,11,.86) 0,rgba(9,9,11,.30) 210px,rgba(9,9,11,.34) 480px,rgba(9,9,11,.86) 830px,#09090B 1010px),linear-gradient(90deg,rgba(9,9,11,.62),rgba(9,9,11,.10) 48%,rgba(9,9,11,.55))";
function page2(base, map, title, dates, body, wide = false) {
  const [W2, H2, pad, top] = wide ? [1600, 1200, 64, 54] : [1080, 1920, 70, 112];
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${fonts(base)}
*{box-sizing:border-box;margin:0;padding:0}html,body{width:${W2}px;height:${H2}px;overflow:hidden;background:#09090B}body{font-family:'ExoL','ExoC',sans-serif;color:#fff;position:relative;-webkit-font-smoothing:antialiased}
.a{position:absolute}.c{font-family:'Chakra','ExoL','ExoC',sans-serif;font-weight:700}.i{font-weight:900;font-style:italic}
.num{white-space:nowrap;line-height:.8;padding:30px 60px 40px 20px;background:linear-gradient(180deg,#fff 8%,#FFD9C2 42%,#FF7A33 66%,#FF4A00 92%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 18px 40px rgba(0,0,0,.75))}
.tag{background:#FF5500;padding:6px 26px 8px;transform:skewX(-10deg);letter-spacing:.04em}.l{font-size:25px;letter-spacing:.1em;color:rgba(255,255,255,.62)}</style></head><body>
<div class="a" style="left:0;right:0;top:0;height:${wide ? 1010 : 1240}px;${map ? `background:url(${base}maps/${map}.webp) ${wide ? "50% 40%/cover" : (POS[map] ?? "50%") + " 50%/auto 1240px"};` : ""}filter:contrast(1.08)"></div>
<div class="a" style="inset:0;background:${wide ? WIDE_SHADE : "linear-gradient(180deg,rgba(9,9,11,.90) 0,rgba(9,9,11,.62) 170px,rgba(9,9,11,.20) 380px,rgba(9,9,11,.30) 620px,rgba(9,9,11,.80) 960px,#09090B 1220px)"}"></div>
<div class="a" style="inset:0;background:radial-gradient(ellipse ${wide ? "60% 46% at 30% 62%" : "90% 30% at 50% 53%"},rgba(255,85,0,.30),transparent 70%)"></div><div class="a" style="inset:0;background:repeating-linear-gradient(115deg,rgba(255,255,255,.018) 0 3px,transparent 3px 16px)"></div>
<div class="a" style="left:${pad}px;right:${pad}px;top:${top}px;display:flex;justify-content:space-between;align-items:center"><div style="display:flex;align-items:center;gap:16px"><img src="${base}card/logo-w.png" style="width:74px" alt=""><div><div class="c" style="font-style:italic;font-size:38px;line-height:1;letter-spacing:.04em">CLUTCH</div><div class="c" style="font-size:17px;line-height:1;letter-spacing:.42em;color:#FF8A4A;margin-top:8px;text-shadow:0 1px 8px rgba(0,0,0,.8)">FACEIT</div></div></div><div style="text-align:right"><div class="i" style="font-size:52px;line-height:1">${title}</div><div class="c" style="font-size:27px;color:rgba(255,255,255,.8);margin-top:10px;letter-spacing:.04em">${esc2(dates)}</div></div></div>
${body}</body></html>`;
}
__name(page2, "page");
function chart(days, y0, h, x0 = 70, step = 129.5, till = 6) {
  let e = 0;
  const end = till + 1, P2 = [0, ...days.slice(0, end).map((x) => e += x ?? 0)], mn = Math.min(...P2), mx = Math.max(...P2), X = /* @__PURE__ */ __name((i) => x0 + i * step, "X"), Y = /* @__PURE__ */ __name((v) => y0 + h - (v - mn) / (mx - mn || 1) * h, "Y");
  const L = P2.map((v, i) => `${i ? "L" : "M"}${X(i)} ${Y(v).toFixed(1)}`).join("");
  return `<svg class="a" style="left:0;top:0" width="1600" height="1920"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF5500" stop-opacity=".40"/><stop offset="1" stop-color="#FF5500" stop-opacity="0"/></linearGradient></defs><path d="${L}L${X(end)} ${y0 + h + 50}L${X(0)} ${y0 + h + 50}Z" fill="url(#g)"/><path d="${L}" fill="none" stroke="${OR}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>${P2.map((v, i) => i ? `<circle cx="${X(i)}" cy="${Y(v).toFixed(1)}" r="${i === end ? 15 : 9}" fill="${i === end ? "#fff" : "#09090B"}" stroke="${OR}" stroke-width="6"/>` : "").join("")}</svg>` + days.map((x, i) => `<div class="a c" style="left:${X(i + 1) - 60}px;width:120px;top:${y0 + h + 62}px;text-align:center;font-size:25px;color:rgba(255,255,255,.6)">${DAYS[i]}<div style="font-size:27px;margin-top:4px;color:${x == null ? "rgba(255,255,255,.3)" : x > 0 ? GR : x < 0 ? RD : "#fff"}">${x == null ? "\u2014" : signed(x)}</div></div>`).join("");
}
__name(chart, "chart");
var soon = /* @__PURE__ */ __name((t, y) => `<div class="a" style="left:70px;right:70px;top:${y}px;border-top:2px solid rgba(255,255,255,.14);padding-top:26px"><div class="c l">\u0421\u041B\u0415\u0414\u0423\u042E\u0429\u0418\u0415 \u0418\u0422\u041E\u0413\u0418</div><div class="i" style="font-size:52px;margin-top:14px">${esc2(t)}</div></div>`, "soon");
var GL = "+\u2212\u20130123456789";
var ADV = [520, 569, 532, 656, 469, 590, 571, 653, 559, 604, 548, 634, 605];
var KERN = [
  [-18, -38, -38, -28, -100, -33, -100, -3, -50, -28, -100, -26, -38],
  [-39, -59, -59, -52, -100, -49, -44, -24, -49, -49, -100, -47, -62],
  [-38, -58, -60, -55, -100, -48, -43, -23, -48, -53, -100, -45, -70],
  [-24, -44, -44, -39, -47, -37, -32, -9, -37, -37, -54, -32, -47],
  [-64, -84, -87, -72, -39, -69, -67, -49, -72, -74, -57, -72, -67],
  [-38, -58, -56, -50, -36, -28, -28, -21, -28, -53, -48, -38, -46],
  [-34, -54, -51, -54, -39, -29, -26, -16, -34, -49, -51, -34, -49],
  [-13, -33, -31, -33, -73, -16, -13, 4, -18, -28, -83, -18, -41],
  [-25, -45, -42, -45, -17, -25, -20, -7, -27, -40, -35, -25, -47],
  [-22, -42, -39, -39, -52, -27, -22, -4, -29, -37, -70, -27, -49],
  [-59, -84, -100, -24, 21, -19, -26, -96, -34, -36, 6, -26, -9],
  [-47, -67, -65, -57, -45, -37, -37, -29, -39, -62, -57, -47, -55],
  [-28, -48, -48, -38, -43, -43, -38, -13, -43, -38, -48, -38, -40]
];
function big(t, left2, foot, width, max) {
  const ch = [...t], at = ch.map((c) => GL.indexOf(c)), k = at.map((x, i) => i ? KERN[at[i - 1]][x] / 1e3 : 0);
  const w = at.reduce((n, x, i) => n + ADV[x] / 1e3 + k[i], 0), size = Math.min(max, Math.floor(width / w));
  return { size, right: left2 + 20 + Math.round(w * size), html: `<div class="a i num" style="left:${left2}px;top:${Math.round(foot - 30 - 0.8 * size)}px;font-size:${size}px">${ch.map((c, i) => `<span style="margin-left:${k[i].toFixed(3)}em">${c}</span>`).join("")}</div>` };
}
__name(big, "big");
var word = /* @__PURE__ */ __name((n, a, b, c) => n % 10 === 1 && n % 100 !== 11 ? a : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? b : c, "word");
function weekPlayerCard(base, d) {
  const N = big(signed(d.d), 34, 1042, 930, 510), st = /* @__PURE__ */ __name((v, l) => `<div><div class="i" style="font-size:92px;line-height:1;letter-spacing:-.03em">${v}</div><div class="c l" style="margin-top:10px">${l}</div></div>`, "st");
  return page2(base, d.map, "\u0418\u0413\u0420\u041E\u041A \u041D\u0415\u0414\u0415\u041B\u0418", d.dates, `
<div class="a" style="left:70px;right:60px;top:276px;display:flex;align-items:center;gap:36px">${face(base, d.p, 270, 6)}<div style="min-width:0;filter:drop-shadow(0 4px 14px rgba(0,0,0,.7))">${name(d.p, 610, 92)}<div style="display:flex;align-items:center;gap:22px;margin-top:18px">${lvl(base, d.p, 128)}<div><div class="i" style="font-size:60px;line-height:1">${d.p.elo}</div><div class="c l" style="color:rgba(255,255,255,.8);margin-top:6px">ELO \u0421\u0415\u0419\u0427\u0410\u0421</div></div></div></div></div>
${N.html}<div class="a c tag" style="right:70px;top:${Math.min(594, Math.round(1042 - 0.7 * N.size - 82))}px;font-size:58px">ELO</div>
${chart(d.days, 1096, 116, 70, 129.5, d.till)}
<div class="a" style="left:70px;right:70px;top:1372px;display:flex;justify-content:space-between;gap:18px;border-top:2px solid rgba(255,255,255,.14);padding-top:32px">${st(String(d.n), word(d.n, "\u041C\u0410\u0422\u0427", "\u041C\u0410\u0422\u0427\u0410", "\u041C\u0410\u0422\u0427\u0415\u0419"))}${st(Math.round(d.w / Math.max(1, d.n) * 100) + "%", "\u041F\u041E\u0411\u0415\u0414")}${st(d.kd, "K/D")}${st(d.avg, "AVG")}</div>
${d.next.length ? `<div class="a" style="left:70px;right:70px;top:1590px;border-top:2px solid rgba(255,255,255,.14);padding-top:26px"><div class="c l">\u0421\u041B\u0415\u0414\u041E\u041C \u0417\u0410 \u041D\u0418\u041C</div><div style="display:flex;gap:28px;margin-top:20px">${d.next.slice(0, 2).map((x, i) => `<div style="flex:1;min-width:0;display:flex;align-items:center;gap:20px"><div class="i" style="font-size:64px;line-height:1;color:rgba(255,255,255,.4)">${i + 2}</div>${face(base, x.p, 104, 3)}<div style="min-width:0">${name(x.p, 236, 42, false)}<div class="c" style="font-size:32px;line-height:1.1;color:${GR}">${signed(x.d)}</div></div></div>`).join("")}</div></div>` : soon(d.soon, 1600)}`);
}
__name(weekPlayerCard, "weekPlayerCard");
function weekPartyCard(base, d) {
  const n = d.m.length, t = `${d.w}\u2013${d.l}`, N = big(t, 44, 1052, 930, 490), w = n > 2 ? 300 : 400, s = n > 2 ? 250 : 280;
  const cell = /* @__PURE__ */ __name((v, l, c = "#fff") => `<div style="flex:1 1 auto;border-left:5px solid #FF5500;padding:2px 0 2px 22px"><div class="i" style="font-size:72px;line-height:1;letter-spacing:-.02em;white-space:nowrap;color:${c}">${v}</div><div class="c l" style="font-size:24px;letter-spacing:.07em;margin-top:10px">${l}</div></div>`, "cell");
  return page2(base, d.map, "\u041F\u0410\u0422\u0418 \u041D\u0415\u0414\u0415\u041B\u0418", d.dates, `
<div class="a" style="left:40px;right:40px;top:270px;display:flex;justify-content:center;gap:${n > 2 ? 24 : 50}px">${d.m.map((x) => `<div style="width:${w}px;display:flex;flex-direction:column;align-items:center;text-align:center;filter:drop-shadow(0 4px 14px rgba(0,0,0,.6))">${face(base, x.p, s, 6)}<div style="margin-top:20px">${name(x.p, w - 6, n > 2 ? 50 : 62, false)}</div></div>`).join("")}</div>
${N.html}<div class="a c tag" style="right:70px;top:640px;font-size:54px">\u0412\u041C\u0415\u0421\u0422\u0415</div>
<div class="a" style="left:70px;right:70px;top:1122px;display:flex;gap:26px">${cell(signed(d.each), "ELO \u041D\u0410 \u041A\u0410\u0416\u0414\u041E\u0413\u041E", GR)}${cell(Math.round(d.w / Math.max(1, d.w + d.l) * 100) + "%", "\u041F\u041E\u0411\u0415\u0414")}${cell(String(d.w + d.l), word(d.w + d.l, "\u041C\u0410\u0422\u0427", "\u041C\u0410\u0422\u0427\u0410", "\u041C\u0410\u0422\u0427\u0415\u0419"))}</div>
<div class="a" style="left:70px;right:70px;top:1290px;border-top:2px solid rgba(255,255,255,.14);padding-top:22px"><div class="c l" style="display:grid;grid-template-columns:1fr 150px 150px 170px;text-align:right"><span style="text-align:left">\u0421\u041E\u0421\u0422\u0410\u0412</span><span>K/D</span><span>AVG</span><span>ELO</span></div>${d.m.map((x) => `<div style="display:grid;grid-template-columns:1fr 150px 150px 170px;align-items:center;text-align:right;height:${n > 2 ? 78 : 104}px;font-weight:700;font-size:42px"><div style="display:flex;align-items:center;gap:18px;text-align:left;min-width:0">${lvl(base, x.p, n > 2 ? 82 : 100)}${name(x.p, 360, 46)}</div><span>${x.kd}</span><span>${x.avg}</span><span style="color:${x.d >= 0 ? GR : RD}">${signed(x.d)}</span></div>`).join("")}</div>
${d.next.length ? `<div class="a" style="left:70px;right:70px;top:1622px;border-top:2px solid rgba(255,255,255,.14);padding-top:24px"><div class="c l">\u0412\u0422\u041E\u0420\u042B\u0415</div><div style="display:flex;align-items:center;gap:24px;margin-top:18px"><div style="display:flex">${d.next[0].p.map((x, i) => `<div style="margin-left:${i ? -22 : 0}px">${face(base, x, 96, 3)}</div>`).join("")}</div><div style="flex:1;min-width:0"><div class="i" style="font-size:${Math.min(42, Math.floor(480 / (0.58 * d.next[0].p.map((x) => x.nick).join(" + ").length)))}px;white-space:nowrap">${d.next[0].p.map((x) => nickHtml(x.nick, x.nc)).join(" + ")}</div></div><div class="i" style="font-size:52px">${d.next[0].w}\u2013${d.next[0].l}</div><div class="c" style="font-size:36px;color:${GR}">${signed(d.next[0].each)}</div></div></div>` : soon(d.soon, 1640)}`);
}
__name(weekPartyCard, "weekPartyCard");
var stat = /* @__PURE__ */ __name((v, l, size = 84, c = "#fff") => `<div style="flex:1"><div class="i" style="font-size:${size}px;line-height:1;letter-spacing:-.03em;white-space:nowrap;color:${c}">${v}</div><div class="c l" style="font-size:24px;margin-top:8px">${l}</div></div>`, "stat");
var line = /* @__PURE__ */ __name((y, body) => `<div class="a" style="left:64px;right:64px;top:${y}px;border-top:2px solid rgba(255,255,255,.14);padding-top:26px;display:flex;align-items:center;gap:26px">${body}</div>`, "line");
var soonW = /* @__PURE__ */ __name((t) => line(1040, `<span class="c l">\u0421\u041B\u0415\u0414\u0423\u042E\u0429\u0418\u0415 \u0418\u0422\u041E\u0413\u0418</span><span class="i" style="font-size:46px;line-height:96px">${esc2(t)}</span>`), "soonW");
function weekPlayerWide(base, d) {
  const N = big(signed(d.d), 40, 846, 850, 440);
  return page2(base, d.map, "\u0418\u0413\u0420\u041E\u041A \u041D\u0415\u0414\u0415\u041B\u0418", d.dates, `
<div class="a" style="left:64px;top:190px;display:flex;align-items:center;gap:34px">${face(base, d.p, 236, 6)}<div style="filter:drop-shadow(0 4px 14px rgba(0,0,0,.7))">${name(d.p, 1e3, 104)}<div style="display:flex;align-items:center;gap:20px;margin-top:14px">${lvl(base, d.p, 116)}<div><div class="i" style="font-size:54px;line-height:1">${d.p.elo}</div><div class="c l" style="font-size:22px;color:rgba(255,255,255,.8);margin-top:6px">ELO \u0421\u0415\u0419\u0427\u0410\u0421</div></div></div></div></div>
${N.html}<div class="a c tag" style="left:${N.right - 130}px;top:${Math.round(846 - 0.7 * N.size - 88)}px;font-size:50px">ELO</div>
${chart(d.days, 560, 150, 930, 82, d.till)}
<div class="a" style="left:64px;right:64px;top:868px;display:flex;gap:18px;border-top:2px solid rgba(255,255,255,.14);padding-top:26px">${stat(String(d.n), word(d.n, "\u041C\u0410\u0422\u0427", "\u041C\u0410\u0422\u0427\u0410", "\u041C\u0410\u0422\u0427\u0415\u0419"))}${stat(Math.round(d.w / Math.max(1, d.n) * 100) + "%", "\u041F\u041E\u0411\u0415\u0414")}${stat(d.kd, "K/D")}${stat(d.avg, "AVG")}</div>
${d.next.length ? line(1040, `<span class="c l" style="width:200px">\u0421\u041B\u0415\u0414\u041E\u041C<br>\u0417\u0410 \u041D\u0418\u041C</span>` + d.next.slice(0, 2).map((x, i) => `<div style="flex:1;min-width:0;display:flex;align-items:center;gap:20px"><div class="i" style="font-size:60px;line-height:1;color:rgba(255,255,255,.4)">${i + 2}</div>${face(base, x.p, 96, 3)}<div style="min-width:0;flex:1">${name(x.p, 330, 46, false)}</div><div class="i" style="font-size:46px;color:${GR};margin-right:24px">${signed(x.d)}</div></div>`).join("")) : soonW(d.soon)}`, true);
}
__name(weekPlayerWide, "weekPlayerWide");
function weekPartyWide(base, d) {
  const n = d.m.length, t = `${d.w}\u2013${d.l}`, N = big(t, 40, 846, 765, 440), s = n > 2 ? 210 : 230, rowH = n > 2 ? 92 : 112;
  return page2(base, d.map, "\u041F\u0410\u0422\u0418 \u041D\u0415\u0414\u0415\u041B\u0418", d.dates, `
<div class="a" style="left:64px;right:64px;top:184px;display:flex;gap:${n > 2 ? 34 : 60}px">${d.m.map((x) => `<div style="flex:1;min-width:0;display:flex;align-items:center;gap:${n > 2 ? 20 : 28}px;filter:drop-shadow(0 4px 14px rgba(0,0,0,.6))">${face(base, x.p, s, 6)}<div style="min-width:0">${name(x.p, n > 2 ? 230 : 440, n > 2 ? 50 : 74, false)}<div style="display:flex;align-items:center;gap:12px;margin-top:10px">${lvl(base, x.p, 84)}<span class="i" style="font-size:42px">${x.p.elo}</span></div></div></div>`).join("")}</div>
${N.html}<div class="a c tag" style="left:${N.right - 232}px;top:${Math.round(846 - 0.7 * N.size - 82)}px;font-size:46px">\u0412\u041C\u0415\u0421\u0422\u0415</div>
<div class="a" style="left:880px;right:64px;top:${n > 2 ? 500 : 530}px"><div class="c l" style="display:grid;grid-template-columns:1fr 104px 104px 124px;text-align:right;font-size:22px;padding-bottom:10px;border-bottom:2px solid rgba(255,255,255,.16)"><span style="text-align:left">\u0421\u041E\u0421\u0422\u0410\u0412</span><span>K/D</span><span>AVG</span><span>ELO</span></div>${d.m.map((x) => `<div style="display:grid;grid-template-columns:1fr 104px 104px 124px;align-items:center;text-align:right;height:${rowH}px;font-weight:700;font-size:38px;border-bottom:2px solid rgba(255,255,255,.08)"><div style="text-align:left;min-width:0">${name(x.p, 310, 40)}</div><span>${x.kd}</span><span>${x.avg}</span><span style="color:${x.d >= 0 ? GR : RD}">${signed(x.d)}</span></div>`).join("")}</div>
<div class="a" style="left:64px;right:64px;top:868px;display:flex;gap:18px;border-top:2px solid rgba(255,255,255,.14);padding-top:26px">${stat(signed(d.each), "ELO \u041D\u0410 \u041A\u0410\u0416\u0414\u041E\u0413\u041E", 84, GR)}${stat(Math.round(d.w / Math.max(1, d.w + d.l) * 100) + "%", "\u041F\u041E\u0411\u0415\u0414")}${stat(String(d.w + d.l), word(d.w + d.l, "\u041C\u0410\u0422\u0427", "\u041C\u0410\u0422\u0427\u0410", "\u041C\u0410\u0422\u0427\u0415\u0419") + " \u0412\u041C\u0415\u0421\u0422\u0415")}</div>
${d.next.length ? line(1040, `<span class="c l" style="width:160px">\u0412\u0422\u041E\u0420\u042B\u0415</span><div style="display:flex">${d.next[0].p.map((x, i) => `<div style="margin-left:${i ? -22 : 0}px">${face(base, x, 96, 3)}</div>`).join("")}</div><div class="i" style="flex:1;font-size:${Math.min(48, Math.floor(760 / (0.58 * d.next[0].p.map((x) => x.nick).join(" + ").length)))}px;white-space:nowrap">${d.next[0].p.map((x) => nickHtml(x.nick, x.nc)).join(" + ")}</div><div class="i" style="font-size:52px">${d.next[0].w}\u2013${d.next[0].l}</div><div class="i" style="font-size:46px;color:${GR}">${signed(d.next[0].each)}</div>`) : soonW(d.soon)}`, true);
}
__name(weekPartyWide, "weekPartyWide");

// src/weekly.ts
var WEEK = { minMatches: 5, minParty: 3 };
var HOUR = 36e5;
var DAY2 = 24 * HOUR;
var MSK2 = 3 * HOUR;
var MONTHS = ["\u044F\u043D\u0432\u0430\u0440\u044F", "\u0444\u0435\u0432\u0440\u0430\u043B\u044F", "\u043C\u0430\u0440\u0442\u0430", "\u0430\u043F\u0440\u0435\u043B\u044F", "\u043C\u0430\u044F", "\u0438\u044E\u043D\u044F", "\u0438\u044E\u043B\u044F", "\u0430\u0432\u0433\u0443\u0441\u0442\u0430", "\u0441\u0435\u043D\u0442\u044F\u0431\u0440\u044F", "\u043E\u043A\u0442\u044F\u0431\u0440\u044F", "\u043D\u043E\u044F\u0431\u0440\u044F", "\u0434\u0435\u043A\u0430\u0431\u0440\u044F"];
var weekStart = /* @__PURE__ */ __name((ts) => Math.floor((ts + MSK2 - 4 * DAY2) / (7 * DAY2)) * 7 * DAY2 + 4 * DAY2 - MSK2, "weekStart");
var weekOut = /* @__PURE__ */ __name((from) => from + 7 * DAY2 + 18 * HOUR, "weekOut");
var weekKey = /* @__PURE__ */ __name((from) => new Date(from + MSK2).toISOString().slice(0, 10), "weekKey");
var dayOf = /* @__PURE__ */ __name((from, ts) => Math.min(6, Math.max(0, Math.floor((ts - from) / DAY2))), "dayOf");
var dm_ = /* @__PURE__ */ __name((ts) => {
  const d = new Date(ts + MSK2);
  return [d.getUTCDate(), MONTHS[d.getUTCMonth()]];
}, "dm_");
function weekDates(from) {
  const [a, am] = dm_(from), [b, bm] = dm_(from + 6 * DAY2);
  return am === bm ? `${a}\u2013${b} ${bm}` : `${a} ${am} \u2013 ${b} ${bm}`;
}
__name(weekDates, "weekDates");
function weekSoon(from) {
  const [d, m] = dm_(weekOut(from + 7 * DAY2));
  return `${d} ${m}, 18:00 \u041C\u0421\u041A`;
}
__name(weekSoon, "weekSoon");
var WEEK_STEPS = 5;
function weekPage(base, d, step) {
  if (step === 0) return d.player && { html: weekPlayerWide(base, d.player), size: WEEK_WIDE };
  if (step === 1) return d.party && { html: weekPartyWide(base, d.party), size: WEEK_WIDE };
  if (step === 3) return d.player && { html: weekPlayerCard(base, d.player), size: WEEK_SIZE };
  if (step === 4) return d.party && { html: weekPartyCard(base, d.party), size: WEEK_SIZE };
  return null;
}
__name(weekPage, "weekPage");
var person = /* @__PURE__ */ __name((tg, f) => `<a href="tg://user?id=${tg}">${esc(tagNick(f.nick, f.tag))}</a>`, "person");
var num = /* @__PURE__ */ __name((n) => String(n).replace(/\B(?=(\d{3})+$)/g, " "), "num");
var plain2 = /* @__PURE__ */ __name((html) => html.replace(/<tg-emoji emoji-id="\d+">([^<]*)<\/tg-emoji>/g, "$1"), "plain");
function weekCaption(d) {
  const P2 = d.player, T = d.party, L = [];
  if (P2) L.push(`${em("mvp")} <b>\u0418\u0433\u0440\u043E\u043A \u043D\u0435\u0434\u0435\u043B\u0438:</b> ${person(P2.tg, P2.p)}
${signed(P2.d)} ELO, \u043F\u043E\u0431\u0435\u0434 ${P2.w} \u0438\u0437 ${P2.n}`);
  if (T) L.push(`${em("party")} <b>\u041F\u0430\u0442\u0438 \u043D\u0435\u0434\u0435\u043B\u0438:</b> ${T.m.map((x, i) => person(T.tgs[i], x.p)).join(" + ")}
${T.w}\u2013${T.l} \u0432\u043C\u0435\u0441\u0442\u0435, ${signed(T.each)} ELO \u043D\u0430 \u043A\u0430\u0436\u0434\u043E\u0433\u043E`);
  const g = [];
  if (P2 && d.coins.p) g.push(`\u0438\u0433\u0440\u043E\u043A\u0443 ${num(d.coins.p)}`);
  if (T && d.coins.t) g.push(`\u043A\u0430\u0436\u0434\u043E\u043C\u0443 \u0438\u0437 \u043F\u0430\u0442\u0438 \u043F\u043E ${num(d.coins.t)}`);
  L.push(`${em("coin")} ${g.length ? `<b>\u041D\u0430\u0433\u0440\u0430\u0434\u0430:</b> ${g.join(", ")} Clutch Coins \u0438 \u0437\u043D\u0430\u0447\u043E\u043A` : "<b>\u041D\u0430\u0433\u0440\u0430\u0434\u0430:</b> \u0437\u043D\u0430\u0447\u043E\u043A"} \u0443 \u043D\u0438\u043A\u0430 \u0434\u043E \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0445 \u0438\u0442\u043E\u0433\u043E\u0432`);
  L.push(`${em("timer")} \u041D\u043E\u0432\u0430\u044F \u043D\u0435\u0434\u0435\u043B\u044F \u0443\u0436\u0435 \u0438\u0434\u0451\u0442, \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0435 \u0438\u0442\u043E\u0433\u0438 ${weekSoon(d.from)}`);
  return `<blockquote>${em("trophy")} <b>\u0418\u0422\u041E\u0413\u0418 \u041D\u0415\u0414\u0415\u041B\u0418</b> \xB7 ${weekDates(d.from)}</blockquote>
${L.join("\n\n")}`;
}
__name(weekCaption, "weekCaption");
async function postWeek(env, chat2, d, pics) {
  const token = env.BOT_TOKEN, cap = (d.to ? "\u{1F441} <b>\u041F\u0440\u0438\u043C\u0435\u0440.</b> \u0422\u0430\u043A \u043F\u043E\u0441\u0442 \u0432\u044B\u0433\u043B\u044F\u0434\u0435\u043B \u0431\u044B \u0441\u0435\u0439\u0447\u0430\u0441, \u043C\u043E\u043D\u0435\u0442\u044B \u043D\u0438\u043A\u043E\u043C\u0443 \u043D\u0435 \u043D\u0430\u0447\u0438\u0441\u043B\u0435\u043D\u044B.\n\n" : "") + weekCaption(d);
  const send = /* @__PURE__ */ __name(async (caption) => {
    if (!pics.length) return botApi(token, "sendMessage", { chat_id: chat2, text: caption, parse_mode: "HTML", link_preview_options: { is_disabled: true } });
    const files = Object.fromEntries(pics.map((data, i) => ["p" + i, { name: `week${i}.jpg`, type: "image/jpeg", data }]));
    if (pics.length === 1) return botApiFiles(token, "sendPhoto", { chat_id: String(chat2), photo: "attach://p0", caption, parse_mode: "HTML" }, files);
    return botApiFiles(token, "sendMediaGroup", { chat_id: String(chat2), media: JSON.stringify(pics.map((_, i) => ({ type: "photo", media: "attach://p" + i, ...i ? {} : { caption, parse_mode: "HTML" } }))) }, files);
  }, "send");
  let r = await send(cap);
  const wait = waitAsked(r);
  if (wait && wait <= 15) {
    await pause(wait * 1e3 + 300);
    r = await send(cap);
  }
  if (!r.ok && /emoji|entit/i.test(r.description || "")) r = await send(plain2(cap));
  if (!r.ok) throw new Error("week post: " + r.description);
  const m = Array.isArray(r.result) ? r.result[0] : r.result;
  return { chat: String(chat2), msg: m.message_id, text: !pics.length };
}
__name(postWeek, "postWeek");
async function weekDm(env, host, d, step, pic) {
  const P2 = d.player, T = d.party, token = env.BOT_TOKEN, btn = { text: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch", icon: "game" };
  const tail = /* @__PURE__ */ __name((n) => (n ? `

${em("coin")} <b>+${num(n)}</b> Clutch Coins \u0443\u0436\u0435 \u043D\u0430 \u0431\u0430\u043B\u0430\u043D\u0441\u0435, \u0430 \u0443 \u043D\u0438\u043A\u0430 \u043F\u043E\u044F\u0432\u0438\u043B\u0441\u044F \u0437\u043D\u0430\u0447\u043E\u043A \u0434\u043E \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0445 \u0438\u0442\u043E\u0433\u043E\u0432.` : `

\u0423 \u043D\u0438\u043A\u0430 \u043F\u043E\u044F\u0432\u0438\u043B\u0441\u044F \u0437\u043D\u0430\u0447\u043E\u043A \u0434\u043E \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0445 \u0438\u0442\u043E\u0433\u043E\u0432.`) + (pic ? "\n\u041A\u0430\u0440\u0442\u0438\u043D\u043A\u0443 \u043C\u043E\u0436\u043D\u043E \u0432\u044B\u043B\u043E\u0436\u0438\u0442\u044C \u0432 \u0441\u0442\u043E\u0440\u0438\u0441." : ""), "tail");
  const jobs = step === 3 && P2 ? [[P2.tg, `<blockquote>${em("mvp")} <b>\u0422\u042B \u0418\u0413\u0420\u041E\u041A \u041D\u0415\u0414\u0415\u041B\u0418</b></blockquote>
${signed(P2.d)} ELO \u0437\u0430 \u043D\u0435\u0434\u0435\u043B\u044E, \u0431\u043E\u043B\u044C\u0448\u0435 \u0432\u0441\u0435\u0445 \u043D\u0430 Clutch.${tail(d.coins.p)}`]] : step === 4 && T ? T.tgs.map((tg) => [tg, `<blockquote>${em("party")} <b>\u0412\u042B \u041F\u0410\u0422\u0418 \u041D\u0415\u0414\u0415\u041B\u0418</b></blockquote>
${T.w}\u2013${T.l} \u0432\u043C\u0435\u0441\u0442\u0435, ${signed(T.each)} ELO \u043D\u0430 \u043A\u0430\u0436\u0434\u043E\u0433\u043E.${tail(d.coins.t)}`]) : [];
  let file = "";
  for (const [tg, text] of d.to ? [] : jobs) {
    if (pic) {
      const r = await dmPhoto(token, host, tg, file || pic, text, btn);
      if (r.ok) {
        file = file || r.fileId || "";
        continue;
      }
    }
    await dm(token, host, tg, text, btn);
  }
  if (d.to && pic) await dmPhoto(token, host, d.to, pic, step === 3 ? "\u{1F441} \u041F\u0440\u0438\u043C\u0435\u0440: \u044D\u0442\u0443 \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443 \u043F\u043E\u043B\u0443\u0447\u0438\u0442 \u0438\u0433\u0440\u043E\u043A \u043D\u0435\u0434\u0435\u043B\u0438." : "\u{1F441} \u041F\u0440\u0438\u043C\u0435\u0440: \u044D\u0442\u0443 \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443 \u043F\u043E\u043B\u0443\u0447\u0438\u0442 \u043A\u0430\u0436\u0434\u044B\u0439 \u0438\u0437 \u043F\u0430\u0442\u0438 \u043D\u0435\u0434\u0435\u043B\u0438.");
}
__name(weekDm, "weekDm");

// src/econ.ts
var C = catalog_default;
var goneFrame = /* @__PURE__ */ __name((i) => (C.gone && C.gone.frames || []).includes(Number(i)), "goneFrame");
var WCASE = C.week;
var WHEEL_BANNER = C.wheel.prizes.find((p) => p[0] === "banner")?.[1] ?? -1;
var pickWeighted = /* @__PURE__ */ __name((weights, rnd3) => {
  let r = rnd3() * weights.reduce((a, b) => a + b, 0);
  for (let i = 0; i < weights.length; i++) {
    if (r < weights[i]) return i;
    r -= weights[i];
  }
  return weights.length - 1;
}, "pickWeighted");
var THEMES = [["orange", "\u041E\u0440\u0430\u043D\u0436\u0435\u0432\u044B\u0439"], ["red", "\u041A\u0440\u0430\u0441\u043D\u044B\u0439"], ["green", "\u0417\u0435\u043B\u0451\u043D\u044B\u0439"], ["blue", "\u0421\u0438\u043D\u0438\u0439"], ["yellow", "\u0416\u0451\u043B\u0442\u044B\u0439"], ["violet", "\u0424\u0438\u043E\u043B\u0435\u0442"], ["pink", "\u0420\u043E\u0437\u043E\u0432\u044B\u0439"], ["teal", "\u0411\u0438\u0440\u044E\u0437\u0430"], ["lime", "\u041B\u0430\u0439\u043C"], ["bw", "\u0427/\u0411"]];
var THEME_PRICES = [0, 1e3, 1e3, 1e3, 1e3, 1500, 1500, 1500, 1500, 2500];
var SERVICES = ["nick", "nc30", "nc90", "unwarn", "reset", "pr30", "pr90", "pr180", "ql30"];
var PREM = { mult: 2, off: 10 };
var premCfg = /* @__PURE__ */ __name((c) => {
  const cut = /* @__PURE__ */ __name((a) => a.map((n) => Math.round(n * (100 - PREM.off) / 100)), "cut");
  return { ...c, frames: cut(c.frames), banners: cut(c.banners), cases: cut(c.cases), themes: cut(c.themes), daily: c.daily.map((n) => n * PREM.mult) };
}, "premCfg");
function defaultCfg() {
  return {
    frames: C.frames.map((f) => f[2]),
    banners: C.banners.map((b) => b[2]),
    cases: C.cases.map((c) => c[2]),
    themes: THEME_PRICES.slice(),
    weights: { ...C.rarityWeights },
    week: C.week.weights.slice(),
    daily: C.daily.slice(),
    dupCoins: C.dupCoins,
    startBal: C.startBal,
    matchCoins: 20,
    killCoins: 1,
    weekP: 5e3,
    weekT: 3e3,
    stars: { nick: 29, nc30: 29, nc90: 69, unwarn: 35, reset: 99, pr30: 100, pr90: 250, pr180: 450, ql30: 300 },
    packs: C.packs.map((p) => [p[0], p[1]])
  };
}
__name(defaultCfg, "defaultCfg");
var int = /* @__PURE__ */ __name((v, lo, hi) => {
  const n = Number(v);
  return Number.isInteger(n) && n >= lo && n <= hi ? n : null;
}, "int");
function mergeCfg(stored) {
  const d = defaultCfg();
  const v = validateCfg(stored, true);
  return v.ok ? v.cfg : d;
}
__name(mergeCfg, "mergeCfg");
function validateCfg(raw, lenient = false) {
  const d = defaultCfg();
  const o = raw && typeof raw === "object" ? raw : {};
  const list = /* @__PURE__ */ __name((key, lo, hi) => {
    const a = Array.isArray(o[key]) ? o[key] : null;
    return d[key].map((def, i) => {
      const n = a ? i < a.length ? int(a[i], lo, hi) : def : null;
      if (n === null && !lenient && (a || key !== "themes")) throw key;
      return n ?? def;
    });
  }, "list");
  try {
    const frames = list("frames", 0, 1e7), banners = list("banners", 0, 1e7);
    const cases = list("cases", 0, 1e7), daily = list("daily", 0, 1e6);
    const themes = list("themes", 0, 1e7).map((n, i) => i === 0 ? 0 : n);
    const w = o.weights && typeof o.weights === "object" ? o.weights : {};
    const weights = {};
    for (const r of ["common", "rare", "epic", "legend"]) {
      const n = int(w[r], 0, 100);
      if (n === null && !lenient) throw "weights";
      weights[r] = n ?? d.weights[r];
    }
    if (weights.common + weights.rare + weights.epic + weights.legend !== 100) {
      if (!lenient) throw "weights_sum";
      Object.assign(weights, d.weights);
    }
    const wk = Array.isArray(o.week) ? o.week : null;
    let week = d.week.map((def, i) => {
      const n = wk ? int(wk[i], 0, 100) : def;
      if (n === null && !lenient) throw "week";
      return n ?? def;
    });
    if (week.reduce((a, b) => a + b, 0) !== 100) {
      if (!lenient) throw "week_sum";
      week = d.week.slice();
    }
    const one = /* @__PURE__ */ __name((key, lo, hi) => {
      const n = int(o[key], lo, hi);
      if (n === null && !lenient) throw key;
      return n ?? d[key];
    }, "one");
    const st = o.stars && typeof o.stars === "object" ? o.stars : {};
    const stars = {};
    for (const k of SERVICES) {
      const n = int(st[k], 1, 1e5);
      if (n === null && !lenient && k !== "ql30") throw "stars";
      stars[k] = n ?? d.stars[k];
    }
    const pk = Array.isArray(o.packs) ? o.packs : [];
    const packs = d.packs.map((def, i) => {
      const p = Array.isArray(pk[i]) ? pk[i] : [];
      const c = int(p[0], 1, 1e8), s = int(p[1], 1, 1e5);
      if ((c === null || s === null) && !lenient) throw "packs";
      return [c ?? def[0], s ?? def[1]];
    });
    return { ok: true, cfg: { frames, banners, cases, themes, weights, week, daily, dupCoins: one("dupCoins", 0, 1e6), startBal: one("startBal", 0, 1e6), matchCoins: one("matchCoins", 0, 1e5), killCoins: one("killCoins", 0, 1e4), weekP: one("weekP", 0, 1e6), weekT: one("weekT", 0, 1e6), stars, packs } };
  } catch (e) {
    return { ok: false, error: "bad_" + String(e) };
  }
}
__name(validateCfg, "validateCfg");
function rollCase(ci, cfg, rnd3 = Math.random) {
  if (ci === WCASE.case) return WCASE.prizes[pickWeighted(cfg.week, rnd3)].slice();
  const [key] = C.cases[ci], price = cfg.cases[ci];
  const named = C.named.includes(key);
  const rars = ["common", "rare", "epic", "legend"];
  const rar = rars[pickWeighted(rars.map((r) => cfg.weights[r]), rnd3)];
  const pool = [];
  const noCase = C.noCase && C.noCase.frames || [];
  if (!named) C.frames.forEach((f, i) => {
    if (f[1] === rar && !noCase.includes(i)) pool.push(["frame", i]);
  });
  C.banners.forEach((b, i) => {
    if (b[1] === rar) pool.push(["banner", i]);
  });
  C.skins.forEach((s, i) => {
    if (s[2] === key && s[1] === rar) {
      pool.push(["skin", i]);
      pool.push(["skin", i]);
    }
  });
  if (rar === "common" || !pool.length || rnd3() < 0.35) return ["coin", Math.round(price * C.coinMult[rar] / 100) * 100, rar];
  const p = pool[Math.floor(rnd3() * pool.length)];
  return [p[0], p[1], rar];
}
__name(rollCase, "rollCase");
function rollWheel(rnd3 = Math.random) {
  const k = pickWeighted(C.wheel.weights, rnd3);
  return { k, drop: C.wheel.prizes[k].slice() };
}
__name(rollWheel, "rollWheel");
var SPIN_FREE_MS = 864e5;
function dailyReward(n, cfg) {
  return n >= 7 ? ["case", WCASE.case, "epic"] : ["coin", cfg.daily[Math.max(1, n) - 1], "common"];
}
__name(dailyReward, "dailyReward");
function itemName(kind, idx) {
  if (kind === "frame") return `\u0420\u0430\u043C\u043A\u0430 \xAB${C.frames[idx]?.[0] ?? "?"}\xBB`;
  if (kind === "banner") return `\u0411\u0430\u043D\u043D\u0435\u0440 \xAB${bannerInfo(idx)?.name ?? "?"}\xBB`;
  if (kind === "skin") return C.skins[idx]?.[0] ?? "\u0421\u043A\u0438\u043D";
  if (kind === "theme") return `\u0426\u0432\u0435\u0442 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u044F \xAB${THEMES[idx]?.[1] ?? "?"}\xBB`;
  return kind;
}
__name(itemName, "itemName");
var RARITY_RU = { common: "\u043E\u0431\u044B\u0447\u043D\u044B\u0439", rare: "\u0440\u0435\u0434\u043A\u0438\u0439", epic: "\u044D\u043F\u0438\u0447\u0435\u0441\u043A\u0438\u0439", legend: "\u043B\u0435\u0433\u0435\u043D\u0434\u0430\u0440\u043D\u044B\u0439" };
var VOUCHERS = { v_nick: "nick", v_unwarn: "unwarn", v_reset: "reset" };
function cleanReward(raw, ncOk) {
  const o = raw && typeof raw === "object" ? raw : {};
  const t = String(o.t || "");
  if (t === "coins") {
    const n = int(o.n, 1, 1e8);
    return n === null ? null : { t, n };
  }
  if (t === "spins") {
    const n = int(o.n, 1, 1e3);
    return n === null ? null : { t, n };
  }
  if (t === "case") {
    const ci = int(o.ci, 0, C.cases.length - 1), n = int(o.n, 1, 100);
    return ci === null || n === null ? null : { t, ci, n };
  }
  if (t === "frame" || t === "banner" || t === "skin") {
    const max = (t === "frame" ? C.frames : t === "banner" ? C.banners : C.skins).length - 1;
    const i = int(o.i, 0, max);
    return i === null || t === "frame" && (i === C.premFrame || goneFrame(i)) ? null : { t, i };
  }
  if (t === "nc") {
    const days = int(o.days, 1, 3650), g = String(o.g || "");
    return days === null || g && !ncOk(g) ? null : { t, days, g };
  }
  if (t in VOUCHERS) {
    const n = int(o.n, 1, 100);
    return n === null ? null : { t, n };
  }
  return null;
}
__name(cleanReward, "cleanReward");
var fmtN = /* @__PURE__ */ __name((n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " "), "fmtN");
function rewardText(r, ncName2 = (x) => x) {
  switch (r.t) {
    case "coins":
      return `${fmtN(r.n)} Clutch Coins`;
    case "spins":
      return `${r.n} ${r.n === 1 ? "\u043F\u043E\u043F\u044B\u0442\u043A\u0430" : r.n < 5 ? "\u043F\u043E\u043F\u044B\u0442\u043A\u0438" : "\u043F\u043E\u043F\u044B\u0442\u043E\u043A"} \u0440\u0443\u043B\u0435\u0442\u043A\u0438`;
    case "case":
      return `\u041A\u0435\u0439\u0441 ${C.cases[r.ci]?.[1] ?? "?"}${r.n > 1 ? " \xD7" + r.n : ""}`;
    case "frame":
    case "banner":
    case "skin":
      return itemName(r.t, r.i);
    case "nc":
      return `\u0426\u0432\u0435\u0442\u043D\u043E\u0439 \u043D\u0438\u043A \u043D\u0430 ${r.days} \u0434\u043D.${r.g ? " (\xAB" + ncName2(r.g) + "\xBB)" : ""}`;
    case "v_nick":
      return `\u0421\u043C\u0435\u043D\u0430 \u043D\u0438\u043A\u0430${r.n > 1 ? " \xD7" + r.n : ""}`;
    case "v_unwarn":
      return `\u0421\u043D\u044F\u0442\u0438\u0435 \u0432\u0430\u0440\u043D\u0430${r.n > 1 ? " \xD7" + r.n : ""}`;
    case "v_reset":
      return `\u0421\u0431\u0440\u043E\u0441 \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0438${r.n > 1 ? " \xD7" + r.n : ""}`;
  }
  return r.t;
}
__name(rewardText, "rewardText");

// src/matchreg.ts
var esc3 = /* @__PURE__ */ __name((s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]), "esc");
var OCR_MODEL = "@cf/qwen/qwen3.8-27b";
function nameOf(u) {
  return u.username ? "@" + u.username : [u.first_name, u.last_name].filter(Boolean).join(" ") || String(u.id);
}
__name(nameOf, "nameOf");
function captionOf(m) {
  let tail = "";
  if (m.status === "done") tail = `

\u2705 \u0417\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043B: <b>${esc3(m.takerName)}</b>`;
  else if (m.closed) tail = "\n\n\u{1F6AB} \u0417\u0430\u043A\u0440\u044B\u0442 \u0431\u0435\u0437 ELO";
  else if (m.wait) tail = `${m.takerName ? `

\u{1F64B} \u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u0443\u0435\u0442: <b>${esc3(m.takerName)}</b>` : ""}
\u274C \u0421\u043A\u0440\u0438\u043D \u043D\u0435 \u043F\u043E\u0434\u043E\u0448\u0451\u043B, \u0436\u0434\u0451\u043C \u043D\u043E\u0432\u044B\u0439`;
  else if (m.status !== "new") tail = `

\u{1F64B} \u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u0443\u0435\u0442: <b>${esc3(m.takerName)}</b>`;
  return m.caption + tail;
}
__name(captionOf, "captionOf");
function buttonsOf(m) {
  if (m.closed) return { inline_keyboard: [] };
  if (m.status === "new") return { inline_keyboard: [[{ text: "\u{1F64B} \u0411\u0435\u0440\u0443", callback_data: "take:" + m.id }]] };
  if (m.status === "done") return { inline_keyboard: [[{ text: "\u21A9\uFE0F \u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044E", callback_data: "undo:" + m.id }]] };
  return { inline_keyboard: [
    [{ text: "\u{1F4DD} \u0417\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u0442\u044C", callback_data: "reg:" + m.id }],
    ...m.wait ? [] : [[{ text: "\u274C \u0421\u043A\u0440\u0438\u043D \u043D\u0435 \u043F\u043E\u0434\u043E\u0448\u0451\u043B", callback_data: `rej:${m.id}:0` }]],
    [{ text: "\u{1F6AB} \u0417\u0430\u043A\u0440\u044B\u0442\u044C \u0431\u0435\u0437 ELO", callback_data: "cls:" + m.id }, { text: "\u21A9\uFE0F \u041E\u0442\u043A\u0430\u0437\u0430\u0442\u044C\u0441\u044F", callback_data: "rel:" + m.id }]
  ] };
}
__name(buttonsOf, "buttonsOf");
var shotButtons = /* @__PURE__ */ __name((id, n) => ({ inline_keyboard: [[{ text: "\u{1F916} \u0427\u0438\u0442\u0430\u0442\u044C \u044D\u0442\u043E\u0442 \u0441\u043A\u0440\u0438\u043D", callback_data: `shot:${id}:${n}` }], [{ text: "\u274C \u0421\u043A\u0440\u0438\u043D \u043D\u0435 \u043F\u043E\u0434\u043E\u0448\u0451\u043B", callback_data: `rej:${id}:${n}` }]] }), "shotButtons");
var REJ = {
  blur: ["\u0420\u0430\u0437\u043C\u044B\u0442\u043E", "\u0446\u0438\u0444\u0440\u044B \u043D\u0435 \u0432\u0438\u0434\u043D\u043E, \u0441\u043A\u0440\u0438\u043D \u0440\u0430\u0437\u043C\u044B\u0442"],
  other: ["\u041D\u0435 \u0442\u043E\u0442 \u043C\u0430\u0442\u0447", "\u044D\u0442\u043E \u0441\u043A\u0440\u0438\u043D \u0434\u0440\u0443\u0433\u043E\u0433\u043E \u043C\u0430\u0442\u0447\u0430"],
  crop: ["\u041D\u0435 \u0432\u0441\u0435 \u0438\u0433\u0440\u043E\u043A\u0438", "\u043D\u0430 \u0441\u043A\u0440\u0438\u043D\u0435 \u0432\u0438\u0434\u043D\u043E \u043D\u0435 \u0432\u0441\u0435\u0445 \u0438\u0433\u0440\u043E\u043A\u043E\u0432"],
  end: ["\u041C\u0430\u0442\u0447 \u043D\u0435 \u0437\u0430\u043A\u043E\u043D\u0447\u0435\u043D", "\u043D\u0430 \u0441\u043A\u0440\u0438\u043D\u0435 \u043C\u0430\u0442\u0447 \u0435\u0449\u0451 \u043D\u0435 \u0437\u0430\u043A\u043E\u043D\u0447\u0435\u043D"]
};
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
async function mayWork(env, h, m, userId) {
  const role = await roleFor(env, h, userId);
  if (role === "owner" || role === "admin" || role === "game_reg" && m.taker === userId) return true;
  return isOwner(env.BOT_TOKEN, m.chat, userId);
}
__name(mayWork, "mayWork");
async function isOwner(token, chat2, userId) {
  const r = await botApi(token, "getChatMember", { chat_id: chat2, user_id: userId });
  return !!r.ok && r.result.status === "creator";
}
__name(isOwner, "isOwner");
async function onCallback(env, h, cb) {
  const token = env.BOT_TOKEN;
  const answer = /* @__PURE__ */ __name((text, alert = false) => botApi(token, "answerCallbackQuery", { callback_query_id: cb.id, text, show_alert: alert }), "answer");
  const [act, idStr, arg, arg2] = String(cb.data || "").split(":");
  if (act === "noop") {
    await answer("");
    return;
  }
  const id = Number(idStr);
  const m = Number.isSafeInteger(id) ? await h.matchGet(id) : null;
  if (!m) {
    await answer("\u042D\u0442\u043E \u0441\u0442\u0430\u0440\u044B\u0439 \u0442\u0435\u0441\u0442\u043E\u0432\u044B\u0439 \u043C\u0430\u0442\u0447 \u2014 \u043E\u0442\u043F\u0440\u0430\u0432\u044C \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0437\u0430\u043D\u043E\u0432\u043E \u0438\u0437 \u043C\u0438\u043D\u0438-\u0430\u043F\u043F\u0430.", true);
    return;
  }
  if (m.closed && !["su", "rr"].includes(act)) {
    await answer("\u041C\u0430\u0442\u0447 \u0437\u0430\u043A\u0440\u044B\u0442 \u0431\u0435\u0437 ELO. \u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0435\u0433\u043E \u043C\u043E\u0436\u043D\u043E \u043A\u043D\u043E\u043F\u043A\u043E\u0439 \xAB\u041F\u0435\u0440\u0435\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u0442\u044C\xBB \u0432 \u0441\u0442\u0430\u0444\u0444-\u0433\u0440\u0443\u043F\u043F\u0435.", true);
    return;
  }
  if (m.cancelled && ["take", "reg", "shot", "ocr", "win", "ok"].includes(act)) {
    const role = await roleFor(env, h, cb.from.id);
    if (!role || !["admin", "owner"].includes(role)) {
      await answer("\u0418\u0433\u0440\u043E\u043A\u0438 \u043E\u0442\u043C\u0435\u043D\u0438\u043B\u0438 \u044D\u0442\u043E\u0442 \u043C\u0430\u0442\u0447 \u0433\u043E\u043B\u043E\u0441\u043E\u0432\u0430\u043D\u0438\u0435\u043C (7 \u0438\u0437 10). \u0417\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0435\u0433\u043E \u043C\u043E\u0436\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0430\u0434\u043C\u0438\u043D \u0438\u043B\u0438 \u0432\u043B\u0430\u0434\u0435\u043B\u0435\u0446.", true);
      return;
    }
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
  if (act === "su" || act === "rr") {
    await staffAction(env, h, cb, act, m, answer);
    return;
  }
  const allowed = await mayWork(env, h, m, cb.from.id);
  if (!allowed) {
    await answer(m.taker ? `\u042D\u0442\u0443 \u0438\u0433\u0440\u0443 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u0443\u0435\u0442 ${m.takerName}` : "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043D\u0430\u0436\u043C\u0438 \xAB\u0411\u0435\u0440\u0443\xBB", true);
    return;
  }
  if (act === "rel") {
    const t = await h.matchUpdate(id, ["taken", "reg", "side", "confirm"], { status: "new", taker: null, takerName: null, tmplMsg: null, stats: null, score: null, winner: null });
    if (!t) {
      await answer("\u0423\u0436\u0435 \u043D\u0435\u043B\u044C\u0437\u044F", true);
      return;
    }
    await answer(m.taker === cb.from.id ? "\u0422\u044B \u043E\u0442\u043A\u0430\u0437\u0430\u043B\u0441\u044F \u043E\u0442 \u0438\u0433\u0440\u044B" : "\u041C\u0430\u0442\u0447 \u0441\u043D\u043E\u0432\u0430 \u0441\u0432\u043E\u0431\u043E\u0434\u0435\u043D");
    await refreshPhoto(token, t);
    if (m.taker !== cb.from.id) await say(token, t, `\u{1F513} <b>${esc3(nameOf(cb.from))}</b> \u043E\u0441\u0432\u043E\u0431\u043E\u0434\u0438\u043B \u043C\u0430\u0442\u0447, \u0435\u0433\u043E \u043C\u043E\u0436\u043D\u043E \u0432\u0437\u044F\u0442\u044C \u043A\u043D\u043E\u043F\u043A\u043E\u0439 \xAB\u0411\u0435\u0440\u0443\xBB.`);
    return;
  }
  if (act === "rej" || act === "rjb" || act === "rjx") {
    const n = Number(arg) || 0, mid = cb.message?.message_id;
    if (m.status === "done") {
      await answer("\u041C\u0430\u0442\u0447 \u0443\u0436\u0435 \u0437\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D", true);
      return;
    }
    const markup = /* @__PURE__ */ __name((kb) => botApi(token, "editMessageReplyMarkup", { chat_id: m.chat, message_id: mid, reply_markup: kb }), "markup");
    if (act === "rjb") {
      await answer("");
      await markup(n ? shotButtons(id, n) : buttonsOf(m));
      return;
    }
    if (act === "rej") {
      await answer("\u041F\u043E\u0447\u0435\u043C\u0443 \u043D\u0435 \u043F\u043E\u0434\u043E\u0448\u0451\u043B?");
      const b = Object.entries(REJ).map(([k, v]) => ({ text: v[0], callback_data: `rjx:${id}:${n}:${k}` }));
      await markup({ inline_keyboard: [b.slice(0, 2), b.slice(2), [{ text: "\u21A9\uFE0F \u041D\u0430\u0437\u0430\u0434", callback_data: `rjb:${id}:${n}` }]] });
      return;
    }
    const why = REJ[arg2];
    if (!why) {
      await answer("?");
      return;
    }
    const r = await h.shotReject(id, n, why[1]);
    if (!r) {
      await answer("\u041D\u0435 \u043D\u0430\u0448\u0451\u043B, \u043A\u0442\u043E \u043F\u0440\u0438\u0441\u043B\u0430\u043B \u044D\u0442\u043E\u0442 \u0441\u043A\u0440\u0438\u043D", true);
      return;
    }
    await answer("\u0418\u0433\u0440\u043E\u043A \u043F\u043E\u043B\u0443\u0447\u0438\u0442 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435 \u0438 \u043F\u0440\u0438\u0448\u043B\u0451\u0442 \u043D\u043E\u0432\u044B\u0439 \u0441\u043A\u0440\u0438\u043D");
    if (n) await markup({ inline_keyboard: [[{ text: `\u274C \u041D\u0435 \u043F\u043E\u0434\u043E\u0448\u0451\u043B: ${why[0].toLowerCase()}`, callback_data: "noop" }]] });
    if (!n || r.m.wait) await refreshPhoto(token, r.m);
    await say(token, r.m, `\u274C \u0421\u043A\u0440\u0438\u043D \u043E\u0442 <b>${esc3(r.nick)}</b> [<code>${r.tg}</code>] \u043D\u0435 \u043F\u043E\u0434\u043E\u0448\u0451\u043B: ${esc3(why[1])}.
\u0411\u043E\u0442 \u043F\u043E\u043F\u0440\u043E\u0441\u0438\u043B \u043F\u0440\u0438\u0441\u043B\u0430\u0442\u044C \u043D\u043E\u0432\u044B\u0439, \u043E\u043D \u043F\u0440\u0438\u0434\u0451\u0442 \u0432 \u044D\u0442\u0443 \u0432\u0435\u0442\u043A\u0443.`);
    await h.notify(r.tg, "match", `\u041C\u0430\u0442\u0447 #${id}: \u043F\u0440\u0438\u0448\u043B\u0438 \u043D\u043E\u0432\u044B\u0439 \u0441\u043A\u0440\u0438\u043D`, `\u0421\u043A\u0440\u0438\u043D \u043D\u0435 \u043F\u043E\u0434\u043E\u0448\u0451\u043B: ${why[1]}. \u041E\u0442\u043A\u0440\u043E\u0439 \u043C\u0430\u0442\u0447 \u0432 \u0438\u0441\u0442\u043E\u0440\u0438\u0438 \u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u044C \u0434\u0440\u0443\u0433\u043E\u0439.`);
    await dm(token, await appHost(h), r.tg, `\u{1F4F8} <b>\u041F\u0440\u0438\u0448\u043B\u0438 \u043D\u043E\u0432\u044B\u0439 \u0441\u043A\u0440\u0438\u043D \u043C\u0430\u0442\u0447\u0430 #${id}</b>
\u041F\u0440\u043E\u0448\u043B\u044B\u0439 \u043D\u0435 \u043F\u043E\u0434\u043E\u0448\u0451\u043B: <b>${esc3(why[1])}</b>.

\u0411\u0435\u0437 \u0441\u043A\u0440\u0438\u043D\u0430 \u043C\u0430\u0442\u0447 \u043D\u0435 \u0437\u0430\u0441\u0447\u0438\u0442\u0430\u044E\u0442. \u041E\u0442\u043A\u0440\u043E\u0439 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435, \u0442\u0430\u043C \u0443\u0436\u0435 \u0435\u0441\u0442\u044C \u043A\u043D\u043E\u043F\u043A\u0430 \u0434\u043B\u044F \u043D\u043E\u0432\u043E\u0433\u043E \u0441\u043A\u0440\u0438\u043D\u0430.`, { text: "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043D\u043E\u0432\u044B\u0439 \u0441\u043A\u0440\u0438\u043D", icon: "game" });
    return;
  }
  if (act === "cls" || act === "clsb" || act === "clsy") {
    if (m.status === "done") {
      await answer("\u041C\u0430\u0442\u0447 \u0443\u0436\u0435 \u0437\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D", true);
      return;
    }
    if (act === "clsy") {
      await answer(await closeMatch(env, h, id, { nick: nameOf(cb.from), tg: cb.from.id, user: cb.from.username }) ? "\u041C\u0430\u0442\u0447 \u0437\u0430\u043A\u0440\u044B\u0442 \u0431\u0435\u0437 ELO" : "\u0423\u0436\u0435 \u043D\u0435\u043B\u044C\u0437\u044F", true);
      return;
    }
    await answer(act === "cls" ? "\u0422\u043E\u0447\u043D\u043E? ELO \u043D\u0438\u043A\u0442\u043E \u043D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u0442." : "");
    await botApi(token, "editMessageReplyMarkup", { chat_id: m.chat, message_id: m.msg, reply_markup: act === "clsb" ? buttonsOf(m) : { inline_keyboard: [[{ text: "\u{1F6AB} \u0414\u0430, \u0437\u0430\u043A\u0440\u044B\u0442\u044C \u0431\u0435\u0437 ELO", callback_data: "clsy:" + id }], [{ text: "\u21A9\uFE0F \u041D\u0430\u0437\u0430\u0434", callback_data: "clsb:" + id }]] } });
    return;
  }
  if (act === "reg") {
    let t = await h.matchUpdate(id, ["taken"], { status: "reg" });
    if (!t && m.status === "reg" && !m.tmplMsg && await h.once(`ocrrun:${id}:${Math.floor(Date.now() / 6e4)}`)) t = m;
    if (!t) {
      await answer(m.status === "done" ? "\u041C\u0430\u0442\u0447 \u0443\u0436\u0435 \u0437\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D" : "\u0428\u0430\u0431\u043B\u043E\u043D \u0443\u0436\u0435 \u0432 \u0432\u0435\u0442\u043A\u0435 \u043D\u0438\u0436\u0435 \u2B07\uFE0F", true);
      return;
    }
    await answer("\u0427\u0438\u0442\u0430\u044E \u0441\u043A\u0440\u0438\u043D\u0448\u043E\u0442\u2026");
    await sendTemplate(env, h, t);
    return;
  }
  if (act === "shot") {
    const f = await h.shotGet(id, Number(arg));
    if (!f || !["taken", "reg"].includes(m.status)) {
      await answer(m.status === "new" ? "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043D\u0430\u0436\u043C\u0438 \xAB\u0411\u0435\u0440\u0443\xBB" : "\u0423\u0436\u0435 \u043D\u0435\u043B\u044C\u0437\u044F", true);
      return;
    }
    await h.matchUpdate(id, [m.status], { fileId: f });
    if (m.status === "reg" && m.tmplMsg) {
      if (!await h.once(`ocrrun:${id}:${Math.floor(Date.now() / 6e4)}`)) {
        await answer("\u0423\u0436\u0435 \u0447\u0438\u0442\u0430\u044E, \u043F\u043E\u0434\u043E\u0436\u0434\u0438 \u043D\u0435\u043C\u043D\u043E\u0433\u043E", true);
        return;
      }
      await answer("\u0427\u0438\u0442\u0430\u044E \u044D\u0442\u043E\u0442 \u0441\u043A\u0440\u0438\u043D\u2026");
      await sendTemplate(env, h, { ...m, fileId: f }, m.tmplMsg);
      return;
    }
    await answer("\u0411\u043E\u0442 \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0435\u0442 \u044D\u0442\u043E\u0442 \u0441\u043A\u0440\u0438\u043D, \u043A\u043E\u0433\u0434\u0430 \u043D\u0430\u0436\u043C\u0451\u0448\u044C \xAB\u0417\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u0442\u044C\xBB", true);
    return;
  }
  if (act === "ocr") {
    if (m.status !== "reg" || !m.tmplMsg) {
      await answer("\u0423\u0436\u0435 \u043D\u0435\u043B\u044C\u0437\u044F", true);
      return;
    }
    if (!await h.once(`ocrrun:${id}:${Math.floor(Date.now() / 6e4)}`)) {
      await answer("\u0423\u0436\u0435 \u0447\u0438\u0442\u0430\u044E, \u043F\u043E\u0434\u043E\u0436\u0434\u0438 \u043D\u0435\u043C\u043D\u043E\u0433\u043E", true);
      return;
    }
    await answer("\u0427\u0438\u0442\u0430\u044E \u0441\u043A\u0440\u0438\u043D\u0448\u043E\u0442 \u0435\u0449\u0451 \u0440\u0430\u0437\u2026");
    await sendTemplate(env, h, m, m.tmplMsg);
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
    const own3 = done.roster.some((p) => p.tg === cb.from.id);
    const posted = await staffTopic(h, "shots") ? await postShot(env, h, done, changes, own3) : false;
    if (own3) await logOwnMatch(env, h, id, { nick: nameOf(cb.from), tg: cb.from.id, user: cb.from.username }, changes.find((c) => Number(c.key) === cb.from.id)?.delta ?? 0);
    if (posted) {
      const del = await botApi(token, "deleteForumTopic", { chat_id: m.chat, message_thread_id: m.topic });
      if (!del.ok) {
        console.warn("deleteForumTopic", del.description);
        await botApi(token, "editMessageText", { chat_id: m.chat, message_id: cb.message?.message_id, parse_mode: "HTML", text: doneText(done, changes) + "\n\n\u{1F4F8} \u041C\u0430\u0442\u0447 \u0432 \u0441\u0442\u0430\u0444\u0444-\u0433\u0440\u0443\u043F\u043F\u0435 (\xAB\u0421\u043A\u0440\u0438\u043D\u044B \u043C\u0430\u0442\u0447\u0435\u0439\xBB). \u0412\u0435\u0442\u043A\u0443 \u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0443\u0434\u0430\u043B\u0438\u0442\u044C: \u0434\u0430\u0439 \u0431\u043E\u0442\u0443 \u043F\u0440\u0430\u0432\u043E \xAB\u0423\u0434\u0430\u043B\u044F\u0442\u044C \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F\xBB." });
        await botApi(token, "editMessageCaption", { chat_id: m.chat, message_id: m.msg, caption: captionOf(done), parse_mode: "HTML" });
        await botApi(token, "closeForumTopic", { chat_id: m.chat, message_thread_id: m.topic });
        await botApi(token, "editForumTopic", { chat_id: m.chat, message_thread_id: m.topic, name: `\u2705 \u041C\u0430\u0442\u0447 #${id}` });
      }
    } else {
      await botApi(token, "editMessageText", { chat_id: m.chat, message_id: cb.message?.message_id, parse_mode: "HTML", text: doneText(done, changes) });
      await refreshPhoto(token, done);
      await botApi(token, "editForumTopic", { chat_id: m.chat, message_thread_id: m.topic, name: `\u2705 \u041C\u0430\u0442\u0447 #${id}` });
    }
    const dms = await notifyPlayers(h, done, changes);
    const nc = await h.nickColors(done.roster.filter((p) => p.tg).map((p) => p.tg));
    const bn = await h.bannersOf(done.roster.filter((p) => p.tg).map((p) => p.tg));
    const tg = await h.clanTagMap(done.roster.filter((p) => p.tg).map((p) => p.tg));
    const queued = await h.postAdd("history", { card: buildResult(done, changes, nc, bn, tg), dms, host: await appHost(h) }, "history:" + id);
    if (!queued) for (const d of dms) await botApi(token, "sendMessage", { chat_id: d.tg, parse_mode: "HTML", text: d.text });
    return;
  }
  if (act === "undo") {
    const back = await h.matchUndo(id);
    if (!back) {
      await answer("\u041D\u0435\u0447\u0435\u0433\u043E \u043E\u0442\u043C\u0435\u043D\u044F\u0442\u044C", true);
      return;
    }
    await answer("\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F \u043E\u0442\u043C\u0435\u043D\u0435\u043D\u0430, ELO \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0451\u043D");
    const card = await h.postForget("history:" + id);
    if (card) await botApi(token, "deleteMessage", { chat_id: card.chat, message_id: card.msg });
    const t = await h.matchGet(id);
    await refreshPhoto(token, t);
    await botApi(token, "editForumTopic", { chat_id: m.chat, message_thread_id: m.topic, name: `\u041C\u0430\u0442\u0447 #${id} \xB7 ${leagueName(m.lg)}` });
    await say(token, t, `\u21A9\uFE0F <b>${esc3(nameOf(cb.from))}</b> \u043E\u0442\u043C\u0435\u043D\u0438\u043B \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044E. ELO \u0438\u0433\u0440\u043E\u043A\u0430\u043C \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0451\u043D, \u043C\u043E\u0436\u043D\u043E \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E.`);
    await tellUndo(h, token, id, back);
    return;
  }
  await answer("?");
}
__name(onCallback, "onCallback");
async function tellUndo(h, token, id, back) {
  for (const b of back) {
    const lines = [b.cal ? `\u041C\u0430\u0442\u0447 \u043A\u0430\u043B\u0438\u0431\u0440\u043E\u0432\u043A\u0438 \u043D\u0435 \u0437\u0430\u0441\u0447\u0438\u0442\u0430\u043D, \u0441\u0435\u0439\u0447\u0430\u0441 ${b.played}/${CALIB_MATCHES}.` : `ELO \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0451\u043D (${b.delta > 0 ? "\u2212" + b.delta : "+" + -b.delta}).`];
    if (b.coins) lines.push(`\u041C\u043E\u043D\u0435\u0442\u044B \u0437\u0430 \u043C\u0430\u0442\u0447 (${b.coins}) \u0441\u043F\u0438\u0441\u0430\u043D\u044B.`);
    if (b.took.length) lines.push(`\u0411\u043E\u043B\u044C\u0448\u0435 \u043D\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043E: ${b.took.map((t) => `\xAB${t}\xBB`).join(", ")}. \u041D\u0430\u0433\u0440\u0430\u0434\u0430 \u0441\u043F\u0438\u0441\u0430\u043D\u0430, \u0435\u0451 \u043C\u043E\u0436\u043D\u043E \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0441\u043D\u043E\u0432\u0430.`);
    await h.notify(b.tg, "match", `\u041C\u0430\u0442\u0447 #${id}: \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F \u043E\u0442\u043C\u0435\u043D\u0435\u043D\u0430`, lines.join("\n"));
    await botApi(token, "sendMessage", { chat_id: b.tg, parse_mode: "HTML", text: `\u21A9\uFE0F \u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F \u043C\u0430\u0442\u0447\u0430 <b>#${id}</b> \u043E\u0442\u043C\u0435\u043D\u0435\u043D\u0430 \u043C\u043E\u0434\u0435\u0440\u0430\u0442\u043E\u0440\u043E\u043C. ${esc3(lines.join("\n"))}` });
  }
}
__name(tellUndo, "tellUndo");
async function closeMatch(env, h, id, by) {
  const token = env.BOT_TOKEN, was = await h.matchGet(id), t = await h.matchVoid(id);
  if (!t) return false;
  await refreshPhoto(token, t);
  await say(token, t, `\u{1F6AB} <b>\u041C\u0430\u0442\u0447 \u0437\u0430\u043A\u0440\u044B\u0442 \u0431\u0435\u0437 ELO</b> \xB7 ${actor(by)}`);
  await botApi(token, "editForumTopic", { chat_id: t.chat, message_thread_id: t.topic, name: `\u{1F6AB} \u041C\u0430\u0442\u0447 #${id} \u0437\u0430\u043A\u0440\u044B\u0442` });
  await botApi(token, "closeForumTopic", { chat_id: t.chat, message_thread_id: t.topic });
  const people = t.roster.filter((p) => p.tg).map((p) => p.tg);
  await staffSend(env, h, "cancelled", cancelText(t, was?.score ?? null, "\u0417\u0430\u043A\u0440\u044B\u0442 \u0431\u0435\u0437 ELO: \u043D\u0435\u0442 \u043F\u043E\u0434\u0445\u043E\u0434\u044F\u0449\u0435\u0433\u043E \u0441\u043A\u0440\u0438\u043D\u0430", by, await h.ratingOf(people, t.lg)), { inline_keyboard: [[{ text: "\u{1F504} \u041F\u0435\u0440\u0435\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u0442\u044C", callback_data: "rr:" + id }]] });
  for (const tg of people) {
    await h.notify(tg, "match", `\u041C\u0430\u0442\u0447 #${id} \u0437\u0430\u043A\u0440\u044B\u0442 \u0431\u0435\u0437 ELO`, "\u041D\u0435\u0442 \u043F\u043E\u0434\u0445\u043E\u0434\u044F\u0449\u0435\u0433\u043E \u0441\u043A\u0440\u0438\u043D\u0430 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u0430. ELO \u0438 \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u043D\u0435 \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0438\u0441\u044C.");
    if ((await h.prefsOf(tg)).ntfResult) await botApi(token, "sendMessage", { chat_id: tg, parse_mode: "HTML", text: `\u{1F6AB} \u041C\u0430\u0442\u0447 <b>#${id}</b> \u0437\u0430\u043A\u0440\u044B\u0442 \u0431\u0435\u0437 ELO: \u043D\u0435\u0442 \u043F\u043E\u0434\u0445\u043E\u0434\u044F\u0449\u0435\u0433\u043E \u0441\u043A\u0440\u0438\u043D\u0430 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u0430.` });
  }
  return true;
}
__name(closeMatch, "closeMatch");
async function freeMatch(env, h, id, by) {
  const t = await h.matchUpdate(id, ["taken", "reg", "side", "confirm"], { status: "new", taker: null, takerName: null, tmplMsg: null, stats: null, score: null, winner: null });
  if (!t) return false;
  await refreshPhoto(env.BOT_TOKEN, t);
  await say(env.BOT_TOKEN, t, `\u{1F513} ${actor(by)} \u043E\u0441\u0432\u043E\u0431\u043E\u0434\u0438\u043B \u043C\u0430\u0442\u0447, \u0435\u0433\u043E \u043C\u043E\u0436\u043D\u043E \u0432\u0437\u044F\u0442\u044C \u043A\u043D\u043E\u043F\u043A\u043E\u0439 \xAB\u0411\u0435\u0440\u0443\xBB.`);
  return true;
}
__name(freeMatch, "freeMatch");
var minutes = /* @__PURE__ */ __name((n) => n < 90 ? `${n} \u043C\u0438\u043D` : n < 36 * 60 ? `${Math.round(n / 60)} \u0447` : `${Math.round(n / 1440)} \u0434`, "minutes");
async function regSweep(env, h) {
  const jobs = await h.regJobs(), token = env.BOT_TOKEN;
  if (!token) return;
  for (const { what, m, min } of jobs) {
    if (what === "nobody") {
      const call2 = (await h.regPeople()).map((p) => personLink(p.nick, p.tg)).join(", ");
      await say(token, m, `\u23F0 \u041C\u0430\u0442\u0447 \u0436\u0434\u0451\u0442 \u0433\u0435\u0439\u043C-\u0440\u0435\u0433\u0430 \u0443\u0436\u0435 <b>${minutes(min)}</b>.${call2 ? "\n" + call2 : ""}`);
    } else if (what === "warn") await say(token, m, `\u23F0 ${personLink(m.takerName, m.taker)}, \u043C\u0430\u0442\u0447 \u0436\u0434\u0451\u0442 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0438 \u0443\u0436\u0435 <b>${minutes(min)}</b>. \u0427\u0435\u0440\u0435\u0437 10 \u043C\u0438\u043D\u0443\u0442 \u0435\u0433\u043E \u0441\u043C\u043E\u0436\u0435\u0442 \u0432\u0437\u044F\u0442\u044C \u0434\u0440\u0443\u0433\u043E\u0439.`);
    else {
      const t = await h.matchGet(m.id);
      if (t) await refreshPhoto(token, t);
      await say(token, m, `\u{1F513} \u041C\u0430\u0442\u0447 \u0441\u043D\u043E\u0432\u0430 \u0441\u0432\u043E\u0431\u043E\u0434\u0435\u043D: ${personLink(m.takerName, m.taker)} \u043D\u0435 \u0437\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043B \u0435\u0433\u043E \u0437\u0430 30 \u043C\u0438\u043D\u0443\u0442. \u0412\u0437\u044F\u0442\u044C \u043C\u043E\u0436\u0435\u0442 \u043B\u044E\u0431\u043E\u0439 \u0433\u0435\u0439\u043C-\u0440\u0435\u0433, \u043A\u043D\u043E\u043F\u043A\u0430 \xAB\u0411\u0435\u0440\u0443\xBB \u043F\u043E\u0434 \u0441\u043A\u0440\u0438\u043D\u043E\u043C.`);
    }
  }
}
__name(regSweep, "regSweep");
var SIDE_HEAD = { ct: "\u{1F535} CT", t: "\u{1F534} T" };
var OCR_WAIT = 4e4;
async function sendTemplate(env, h, m, editId = null) {
  const token = env.BOT_TOKEN;
  const wait = editId ? await botApi(token, "editMessageText", { chat_id: m.chat, message_id: editId, text: "\u23F3 \u0427\u0438\u0442\u0430\u044E \u0441\u043A\u0440\u0438\u043D\u0448\u043E\u0442 \u0435\u0449\u0451 \u0440\u0430\u0437\u2026", parse_mode: "HTML" }).then((r) => ({ ...r, ok: true, result: { message_id: editId } })) : await say(token, m, "\u23F3 \u0427\u0438\u0442\u0430\u044E \u0441\u043A\u0440\u0438\u043D\u0448\u043E\u0442, \u044D\u0442\u043E \u0437\u0430\u0439\u043C\u0451\u0442 \u0434\u043E \u043C\u0438\u043D\u0443\u0442\u044B\u2026");
  let read = {};
  let score = null;
  let note = "";
  try {
    let timer;
    const { rows, score: sc } = await Promise.race([
      ocrScoreboard(env, m.fileId),
      new Promise((_, rej) => {
        timer = setTimeout(() => rej(new Error("timeout")), OCR_WAIT);
      })
    ]).finally(() => clearTimeout(timer ?? null));
    read = matchRows(m.roster, rows);
    score = sc;
    const n = Object.keys(read).length;
    note = n === m.roster.length ? `\u{1F916} \u041F\u0440\u043E\u0447\u0438\u0442\u0430\u043B \u0441\u043E \u0441\u043A\u0440\u0438\u043D\u0430 \u0432\u0441\u0435\u0445 ${n} \u0438\u0433\u0440\u043E\u043A\u043E\u0432 \u2014 <b>\u0441\u0432\u0435\u0440\u044C \u0446\u0438\u0444\u0440\u044B \u0441\u043E \u0441\u043A\u0440\u0438\u043D\u043E\u043C</b>.` : `\u{1F916} \u041F\u0440\u043E\u0447\u0438\u0442\u0430\u043B \u0441\u043E \u0441\u043A\u0440\u0438\u043D\u0430 ${n} \u0438\u0437 ${m.roster.length} \u0438\u0433\u0440\u043E\u043A\u043E\u0432. \u0413\u0434\u0435 <code>? ? ?</code> \u2014 \u0432\u043F\u0438\u0448\u0438 \u0441\u0430\u043C \u0438 \u0441\u0432\u0435\u0440\u044C \u043E\u0441\u0442\u0430\u043B\u044C\u043D\u043E\u0435.`;
  } catch (e) {
    console.warn("ocr failed", m.id, String(e));
    note = /timeout/.test(String(e)) ? "\u{1F916} \u0421\u043A\u0440\u0438\u043D \u0447\u0438\u0442\u0430\u043B\u0441\u044F \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0434\u043E\u043B\u0433\u043E \u2014 \u0432\u043F\u0438\u0448\u0438 \u0446\u0438\u0444\u0440\u044B \u0441\u0430\u043C \u0438\u043B\u0438 \u043D\u0430\u0436\u043C\u0438 \xAB\u041F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u0441\u043A\u0440\u0438\u043D \u0435\u0449\u0451 \u0440\u0430\u0437\xBB." : "\u{1F916} \u0421\u043A\u0440\u0438\u043D \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u043D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u2014 \u0432\u043F\u0438\u0448\u0438 \u0446\u0438\u0444\u0440\u044B \u0441\u0430\u043C \u0438\u043B\u0438 \u043D\u0430\u0436\u043C\u0438 \xAB\u041F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u0441\u043A\u0440\u0438\u043D \u0435\u0449\u0451 \u0440\u0430\u0437\xBB.";
  }
  const lines = /* @__PURE__ */ __name((side) => m.roster.filter((p) => p.side === side).map((p) => `${p.nick} \u2014 [${p.key}] ${read[p.key] ? read[p.key].join(" ") : "? ? ?"}`).join("\n"), "lines");
  const tmpl = `\u0421\u0447\u0451\u0442: ${score ? score.join(" ") : "? ?"}
${SIDE_HEAD.ct}
${lines("ct")}
${SIDE_HEAD.t}
${lines("t")}`;
  const text = `\u{1F4DD} <b>\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F \u043C\u0430\u0442\u0447\u0430 #${m.id}</b>${m.map ? " \xB7 " + esc3(m.map) : ""}
${note}

<pre>${esc3(tmpl)}</pre>

\u0421\u043A\u043E\u043F\u0438\u0440\u0443\u0439 \u0448\u0430\u0431\u043B\u043E\u043D (\u043D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043D\u0435\u0433\u043E), \u043F\u043E\u043F\u0440\u0430\u0432\u044C \u0446\u0438\u0444\u0440\u044B \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 <b>K A D</b> \u2014 \u0443\u0431\u0438\u0439\u0441\u0442\u0432\u0430, \u043F\u043E\u043C\u043E\u0449\u0438, \u0441\u043C\u0435\u0440\u0442\u0438 \u2014 \u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u044C \u0441\u044E\u0434\u0430 \u043E\u0442\u0432\u0435\u0442\u043E\u043C.
<b>\u0421\u0447\u0451\u0442</b> \u2014 \u0441\u043D\u0430\u0447\u0430\u043B\u0430 \u0440\u0430\u0443\u043D\u0434\u044B \u043F\u043E\u0431\u0435\u0434\u0438\u0442\u0435\u043B\u0435\u0439, \u043F\u043E\u0442\u043E\u043C \u043F\u0440\u043E\u0438\u0433\u0440\u0430\u0432\u0448\u0438\u0445 (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 <code>\u0421\u0447\u0451\u0442: 13 11</code>).`;
  const all = Object.keys(read).length === m.roster.length && !!score;
  const kb = all ? void 0 : { inline_keyboard: [[{ text: "\u{1F501} \u041F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u0441\u043A\u0440\u0438\u043D \u0435\u0449\u0451 \u0440\u0430\u0437", callback_data: "ocr:" + m.id }]] };
  const sent = wait.ok ? await botApi(token, "editMessageText", { chat_id: m.chat, message_id: wait.result.message_id, text, parse_mode: "HTML", ...kb ? { reply_markup: kb } : {} }) : await say(token, m, text, kb ? { reply_markup: kb } : {});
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
  const prompt = 'This is the end-of-match scoreboard of the mobile shooter Standoff 2 (two teams, up to 5 players each). For every player row, read the nickname exactly as written and the numbers of kills (K), assists (A) and deaths (D). Ignore score/points, ping and money columns. Also read the final match score: the two numbers of rounds won by the teams, shown big at the top. Answer with JSON only: {"score":[13,11],"players":[{"name":"...","k":0,"a":0,"d":0}]}.';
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
  const num3 = /* @__PURE__ */ __name((v) => {
    const n = Math.round(Number(v));
    return Number.isFinite(n) && n >= 0 && n < 200 ? n : -1;
  }, "num");
  const rows = players.map((p) => p).map((p) => ({ name: String(p.name ?? ""), k: num3(p.k), a: num3(p.a), d: num3(p.d) })).filter((p) => p.name && p.k >= 0 && p.a >= 0 && p.d >= 0);
  const sc = raw?.score;
  const score = Array.isArray(sc) && sc.length === 2 ? sc.map((v) => num3(v)) : null;
  return { rows, score: score && score.every((n) => n >= 0 && n <= 40) ? [Math.max(score[0], score[1]), Math.min(score[0], score[1])] : null };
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
  for (const q2 of pairs) {
    if (q2.s < 0.6 || out[q2.key] || used.has(q2.row)) continue;
    out[q2.key] = [rows[q2.row].k, rows[q2.row].a, rows[q2.row].d];
    used.add(q2.row);
  }
  return out;
}
__name(matchRows, "matchRows");
function parseStats(text, roster) {
  const stats = {};
  let score = null;
  for (const line2 of text.split("\n")) {
    const sc = /^\s*сч[её]т\D*?(\d{1,2})\D+(\d{1,2})\s*$/i.exec(line2);
    if (sc) {
      const a = Number(sc[1]), b = Number(sc[2]);
      score = [Math.max(a, b), Math.min(a, b)];
      continue;
    }
    const r = /\[([^\]\s]+)\]\s*(\d{1,3})\s+(\d{1,3})\s+(\d{1,3})\s*$/.exec(line2.trim());
    if (r) stats[r[1]] = [Number(r[2]), Number(r[3]), Number(r[4])];
  }
  const missing = roster.filter((p) => !stats[p.key]).map((p) => p.nick);
  for (const k of Object.keys(stats)) if (!roster.some((p) => p.key === k)) delete stats[k];
  return { stats, missing, score };
}
__name(parseStats, "parseStats");
function checkStats(roster, stats, score) {
  const bad = [], doubt = [];
  if (!score) return { bad: ["\u041D\u0435\u0442 \u0441\u0447\u0451\u0442\u0430. \u041F\u0435\u0440\u0432\u0430\u044F \u0441\u0442\u0440\u043E\u043A\u0430 \u0434\u043E\u043B\u0436\u043D\u0430 \u0431\u044B\u0442\u044C \u0442\u0430\u043A\u043E\u0439: <code>\u0421\u0447\u0451\u0442: 13 7</code>, \u0441\u043D\u0430\u0447\u0430\u043B\u0430 \u0440\u0430\u0443\u043D\u0434\u044B \u043F\u043E\u0431\u0435\u0434\u0438\u0442\u0435\u043B\u0435\u0439."], doubt };
  if (score[0] !== 13 || score[1] > 12) return { bad: [`\u0421\u0447\u0451\u0442 ${score.join(":")} \u043D\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442. \u041F\u043E \u043F\u0440\u0430\u0432\u0438\u043B\u0430\u043C \u0438\u0433\u0440\u0430 \u0438\u0434\u0451\u0442 \u0434\u043E 13 \u043F\u043E\u0431\u0435\u0434, \u044D\u0442\u043E \u043E\u0442 13:0 \u0434\u043E 13:12.`], doubt };
  const rounds = score[0] + score[1], sum = { ct: [0, 0], t: [0, 0] };
  for (const p of roster) {
    const [k, a, d] = stats[p.key] || [0, 0, 0];
    if (d > rounds) bad.push(`<b>${esc3(p.nick)}</b>: ${d} \u0441\u043C\u0435\u0440\u0442\u0435\u0439, \u0430 \u0440\u0430\u0443\u043D\u0434\u043E\u0432 \u0431\u044B\u043B\u043E ${rounds}.`);
    if (k > rounds * 5) bad.push(`<b>${esc3(p.nick)}</b>: ${k} \u0443\u0431\u0438\u0439\u0441\u0442\u0432 \u0437\u0430 ${rounds} \u0440\u0430\u0443\u043D\u0434\u043E\u0432 \u043D\u0435 \u0431\u044B\u0432\u0430\u0435\u0442.`);
    else if (k > 60) doubt.push(`${esc3(p.nick)}: ${k} \u0443\u0431\u0438\u0439\u0441\u0442\u0432`);
    if (a > rounds * 5) bad.push(`<b>${esc3(p.nick)}</b>: ${a} \u043F\u043E\u043C\u043E\u0449\u0435\u0439 \u0437\u0430 ${rounds} \u0440\u0430\u0443\u043D\u0434\u043E\u0432 \u043D\u0435 \u0431\u044B\u0432\u0430\u0435\u0442.`);
    sum[p.side][0] += k;
    sum[p.side][1] += d;
  }
  for (const [s, o] of [["ct", "t"], ["t", "ct"]]) if (sum[s][0] > sum[o][1]) doubt.push(`\u0443 ${s.toUpperCase()} \u0443\u0431\u0438\u0439\u0441\u0442\u0432 ${sum[s][0]}, \u0430 \u0441\u043C\u0435\u0440\u0442\u0435\u0439 \u0443 ${o.toUpperCase()} \u0442\u043E\u043B\u044C\u043A\u043E ${sum[o][1]}`);
  return { bad, doubt };
}
__name(checkStats, "checkStats");
async function onGroupText(env, h, msg) {
  if (!msg.message_thread_id || !msg.from || !(msg.text || "").includes("[")) return false;
  const m = await h.matchByTopic(String(msg.chat.id), msg.message_thread_id);
  if (!m || !["reg", "side", "confirm"].includes(m.status)) return false;
  const token = env.BOT_TOKEN;
  if (!await mayWork(env, h, m, msg.from.id)) return false;
  const reply = /* @__PURE__ */ __name((text, extra = {}) => botApi(token, "sendMessage", {
    chat_id: m.chat,
    message_thread_id: m.topic,
    text,
    parse_mode: "HTML",
    reply_parameters: { message_id: msg.message_id, allow_sending_without_reply: true },
    ...extra
  }), "reply");
  const { stats, missing, score } = parseStats(msg.text, m.roster);
  if (missing.length) {
    await reply(`\u26A0\uFE0F \u041D\u0435 \u0432\u0438\u0436\u0443 \u0446\u0438\u0444\u0440 \u0443: <b>${missing.map(esc3).join(", ")}</b>.
\u0423 \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0438\u0433\u0440\u043E\u043A\u0430 \u0432 \u043A\u043E\u043D\u0446\u0435 \u0441\u0442\u0440\u043E\u043A\u0438 \u0434\u043E\u043B\u0436\u043D\u043E \u0431\u044B\u0442\u044C \u0442\u0440\u0438 \u0447\u0438\u0441\u043B\u0430: <b>K A D</b>, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 <code>[123456] 12 3 8</code>.`);
    return true;
  }
  const { bad, doubt } = checkStats(m.roster, stats, score);
  if (bad.length) {
    await reply(`\u26A0\uFE0F <b>\u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0446\u0438\u0444\u0440\u044B:</b>
${bad.slice(0, 6).map((x) => "\u2022 " + x).join("\n")}

\u0418\u0441\u043F\u0440\u0430\u0432\u044C \u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u044C \u0435\u0449\u0451 \u0440\u0430\u0437.`);
    return true;
  }
  const t = await h.matchUpdate(m.id, ["reg", "side", "confirm"], { status: "side", stats, score, winner: null });
  if (!t) return true;
  await reply(
    `\u2705 \u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u043F\u0440\u0438\u043D\u044F\u0442\u0430, \u0441\u0447\u0451\u0442 ${score.join(":")}.${doubt.length ? `
\u26A0\uFE0F \u0421\u0432\u0435\u0440\u044C \u0441\u043E \u0441\u043A\u0440\u0438\u043D\u043E\u043C: ${doubt.join("; ")}.` : ""}

\u2753 <b>\u0417\u0430 \u043A\u0430\u043A\u0443\u044E \u0441\u0442\u043E\u0440\u043E\u043D\u0443 \u041D\u0410\u0427\u0418\u041D\u0410\u041B\u0410 \u0438\u0433\u0440\u0443 \u043A\u043E\u043C\u0430\u043D\u0434\u0430-\u043F\u043E\u0431\u0435\u0434\u0438\u0442\u0435\u043B\u044C?</b>
\u0421\u043C\u043E\u0442\u0440\u0438 \u043F\u043E \u0441\u043F\u0438\u0441\u043A\u0443 \u0438\u0433\u0440\u043E\u043A\u043E\u0432 \u0432 \u043D\u0430\u0447\u0430\u043B\u0435 \u0432\u0435\u0442\u043A\u0438, \u0430 \u043D\u0435 \u043F\u043E \u0441\u043A\u0440\u0438\u043D\u0443: \u043D\u0430 \u0441\u043A\u0440\u0438\u043D\u0435 \u043F\u043E\u0431\u0435\u0434\u0438\u0442\u0435\u043B\u0438 \u043C\u043E\u0433\u0443\u0442 \u0431\u044B\u0442\u044C \u0443\u0436\u0435 \u0437\u0430 \u0434\u0440\u0443\u0433\u0443\u044E \u0441\u0442\u043E\u0440\u043E\u043D\u0443.`,
    { reply_markup: { inline_keyboard: [[{ text: "\u{1F535} CT", callback_data: `win:${m.id}:ct` }, { text: "\u{1F534} T", callback_data: `win:${m.id}:t` }]] } }
  );
  return true;
}
__name(onGroupText, "onGroupText");
async function computeChanges(h, m) {
  const ids = m.roster.filter((p) => p.tg).map((p) => p.tg);
  const rating = await h.ratingOf(ids, m.lg);
  const stats = m.stats || {};
  return matchChanges(m.roster.map((p) => {
    const r = p.tg ? rating[p.tg] : void 0;
    const s = stats[p.key] || [0, 0, 0];
    return { key: p.key, side: p.side, elo: r ? r.elo : START_ELO, played: r ? r.played : 0, k: s[0], a: s[1], d: s[2], real: !!r };
  }), m.winner || "ct");
}
__name(computeChanges, "computeChanges");
var sign2 = /* @__PURE__ */ __name((n) => n > 0 ? "+" + n : n < 0 ? "\u2212" + -n : "0", "sign");
function changeLines(m, changes) {
  const byKey = new Map(changes.map((c) => [c.key, c]));
  const stats = m.stats || {};
  const block = /* @__PURE__ */ __name((side) => m.roster.filter((p) => p.side === side).map((p) => {
    const c = byKey.get(p.key), s = stats[p.key] || [0, 0, 0];
    const tail = c ? `${c.before} \u2192 <b>${c.after}</b> (${sign2(c.delta)})${c.calib ? " \xB7 \u043A\u0430\u043B\u0438\u0431\u0440." : ""}` : "\u0431\u0435\u0437 ELO (\u0434\u0435\u043C\u043E)";
    return `${c ? lvEm(c.after, c.calib ? 0 : null, m.lg) + " " : ""}${esc3(p.nick)} \xB7 ${s.join("/")} \xB7 ${tail}`;
  }).join("\n"), "block");
  const won = m.winner;
  return `${em("ct")} CT ${won === "ct" ? "\u{1F3C6} \u041F\u041E\u0411\u0415\u0414\u0410" : "\u043F\u043E\u0440\u0430\u0436\u0435\u043D\u0438\u0435"}
${block("ct")}

${em("t")} T ${won === "t" ? "\u{1F3C6} \u041F\u041E\u0411\u0415\u0414\u0410" : "\u043F\u043E\u0440\u0430\u0436\u0435\u043D\u0438\u0435"}
${block("t")}`;
}
__name(changeLines, "changeLines");
function previewText(m, changes) {
  return `\u{1F9EE} <b>\u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0438\u0442\u043E\u0433 \u043C\u0430\u0442\u0447\u0430 #${m.id}</b> (K/A/D \xB7 ELO)
\u0421\u0447\u0451\u0442: <b>${m.score ? m.score.join(":") : "\u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D"}</b>

${changeLines(m, changes)}

\u0412\u0441\u0451 \u0432\u0435\u0440\u043D\u043E \u2014 \u0436\u043C\u0438 \xAB\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C\xBB.`;
}
__name(previewText, "previewText");
function doneText(m, changes) {
  return `\u2705 <b>\u041C\u0430\u0442\u0447 #${m.id} \u0437\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D</b> \xB7 ${esc3(m.takerName)}

${changeLines(m, changes)}`;
}
__name(doneText, "doneText");
function resultText(m, r) {
  const L = [`<blockquote>${em(r.win ? "win" : "lose")} <b>${r.win ? "\u041F\u041E\u0411\u0415\u0414\u0410" : "\u041F\u041E\u0420\u0410\u0416\u0415\u041D\u0418\u0415"}</b>${m.score ? ` \xB7 <b>${(r.win ? m.score : [...m.score].reverse()).join(":")}</b>` : ""}</blockquote>`];
  L.push(`${em("game")} \u041C\u0430\u0442\u0447 <b>#${m.id}</b>${m.lg === "q" ? " \xB7 QUAL" : ""}`);
  if (m.map) L.push(`${mapEm(m.map)} \u041A\u0430\u0440\u0442\u0430: <b>${esc3(m.map)}</b>`);
  L.push(`${em("target")} K/A/D: <b>${r.kad.join("/")}</b>`);
  if (r.coins) L.push(`${em("coin")} +<b>${r.coins}</b> Clutch Coins${r.prem ? " (Premium \xD72)" : ""}`);
  if (!r.calib) L.push(`${em(r.delta < 0 ? "fall" : "elo")} ELO${m.lg === "q" ? " QUAL" : ""}: ${r.before} \u2192 <b>${r.after}</b> (${sign2(r.delta)})`);
  const lv = levelOf(r.after), was = levelOf(r.before), b = lvEm(r.after, null, m.lg);
  if (r.played < CALIB_MATCHES) L.push(`${em("lv0")} \u041A\u0430\u043B\u0438\u0431\u0440\u043E\u0432\u043A\u0430${m.lg === "q" ? " QUAL" : ""} <b>${r.played}/${CALIB_MATCHES}</b>`);
  else if (r.calib && r.played === CALIB_MATCHES) L.push(`
${b} <b>\u041A\u0430\u043B\u0438\u0431\u0440\u043E\u0432\u043A\u0430${m.lg === "q" ? " QUAL" : ""} \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u0430!</b> \u0422\u0432\u043E\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C: <b>${lv}</b> \xB7 ${r.after} ELO`);
  else {
    const next = nextLevelAt(r.after);
    L.push(lv > was ? `
${b} <b>\u041D\u043E\u0432\u044B\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C: ${lv}</b>${next ? ` \xB7 \u0434\u043E \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0433\u043E ${next - r.after} ELO` : ""}` : `${b} \u0423\u0440\u043E\u0432\u0435\u043D\u044C <b>${lv}</b>${lv < was ? ` (\u0431\u044B\u043B ${was})` : ""}${next ? ` \xB7 \u0434\u043E \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0433\u043E ${next - r.after} ELO` : ""}`);
  }
  if (r.std) L.push(`${em("medal")} \u0421\u0442\u0430\u043D\u0434\u0430\u0440\u0442 QUAL: <b>${r.std.games}/${r.std.need}</b> \u0438\u0433\u0440 \xB7 \u0440\u0435\u0439\u0442\u0438\u043D\u0433 <b>${r.std.rate.toFixed(2)}</b> (\u043D\u0443\u0436\u043D\u043E \u043E\u0442 ${r.std.min.toFixed(2)})`);
  return L.join("\n");
}
__name(resultText, "resultText");
async function notifyPlayers(h, m, changes) {
  const dms = [];
  const ids = changes.map((c) => Number(c.key));
  const rating = await h.ratingOf(ids, m.lg);
  const coins = await h.matchCoinsOf(m.id), std = m.lg === "q" ? await h.qualStds(ids) : {};
  for (const c of changes) {
    const r = rating[c.key];
    const s = (m.stats || {})[c.key] || [0, 0, 0];
    await h.notify(
      Number(c.key),
      "match",
      `${c.win ? "\u041F\u043E\u0431\u0435\u0434\u0430" : "\u041F\u043E\u0440\u0430\u0436\u0435\u043D\u0438\u0435"} \xB7 \u043C\u0430\u0442\u0447 #${m.id}${m.map ? " \xB7 " + m.map : ""}`,
      `K/A/D ${s.join("/")}` + (c.calib ? "" : ` \xB7 ELO ${c.delta > 0 ? "+" : ""}${c.delta}`)
    );
    if (!(await h.prefsOf(Number(c.key))).ntfResult) continue;
    const got = coins[Number(c.key)];
    dms.push({ tg: Number(c.key), text: resultText(m, { win: c.win, calib: c.calib, before: c.before, after: c.after, delta: c.delta, kad: s, played: r ? r.played : CALIB_MATCHES + 1, coins: got?.n || 0, prem: !!got?.prem, std: std[c.key] }) });
  }
  return dms;
}
__name(notifyPlayers, "notifyPlayers");
async function senderOf(h, m) {
  const all = await h.matchReporters(m.id), ids = m.sender ? [m.sender, ...all] : all;
  const b = ids.length ? (await h.brief([ids[0]]))[ids[0]] : null;
  return b ? who(b.nick, ids[0], b.user) : "\u2014";
}
__name(senderOf, "senderOf");
async function postShot(env, h, m, changes, own3 = false) {
  const elo2 = {};
  for (const c of changes) elo2[c.key] = { after: c.after, delta: c.delta, calib: c.calib };
  const caption = shotCaption(m, await senderOf(h, m), elo2) + (own3 ? "\n\n\u26A0\uFE0F <b>\u0413\u0435\u0439\u043C-\u0440\u0435\u0433 \u0441\u0430\u043C \u0438\u0433\u0440\u0430\u043B \u0432 \u044D\u0442\u043E\u043C \u043C\u0430\u0442\u0447\u0435</b>" : "");
  const markup = { inline_keyboard: [[{ text: "\u21A9\uFE0F \u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044E", callback_data: "su:" + m.id }]] };
  const r = m.fileId ? await staffPhoto(env, h, "shots", m.fileId, caption, markup, "shot:" + m.id) : await staffSend(env, h, "shots", caption, markup, "shot:" + m.id);
  if (r && r.msg) await h.setSetting("shot_msg:" + m.id, `${r.chat}:${r.msg}`);
  return !!r;
}
__name(postShot, "postShot");
async function staffAction(env, h, cb, act, m, answer) {
  const token = env.BOT_TOKEN;
  const role = await roleFor(env, h, cb.from.id);
  const by = nameOf(cb.from);
  const me = { nick: by, tg: cb.from.id, user: cb.from.username };
  if (act === "su") {
    if (!role || !["admin", "owner"].includes(role) && !(role === "game_reg" && m.taker === cb.from.id)) {
      await answer("\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044E \u043C\u043E\u0436\u0435\u0442 \u0430\u0434\u043C\u0438\u043D \u0438\u043B\u0438 \u0433\u0435\u0439\u043C-\u0440\u0435\u0433, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u0435\u0451 \u0441\u0434\u0435\u043B\u0430\u043B.", true);
      return;
    }
    const score = m.score;
    const back = await h.matchUndo(m.id);
    if (!back) {
      await answer("\u041D\u0435\u0447\u0435\u0433\u043E \u043E\u0442\u043C\u0435\u043D\u044F\u0442\u044C", true);
      return;
    }
    await answer("\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F \u043E\u0442\u043C\u0435\u043D\u0435\u043D\u0430, ELO \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0451\u043D");
    const card = await h.postForget("history:" + m.id);
    if (card) await botApi(token, "deleteMessage", { chat_id: card.chat, message_id: card.msg });
    if (cb.message) await botApi(token, "editMessageReplyMarkup", { chat_id: cb.message.chat.id, message_id: cb.message.message_id, reply_markup: { inline_keyboard: [[{ text: `\u21A9\uFE0F \u041E\u0442\u043C\u0435\u043D\u0435\u043D\u043E \xB7 ${by}`.slice(0, 60), callback_data: "noop" }]] } });
    const t2 = await h.matchGet(m.id);
    const players = await h.ratingOf(t2.roster.filter((p) => p.tg).map((p) => p.tg), t2.lg);
    await staffSend(
      env,
      h,
      "cancelled",
      cancelText(t2, score, "\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F \u043E\u0442\u043C\u0435\u043D\u0435\u043D\u0430 \u2014 ELO \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0451\u043D", me, players),
      { inline_keyboard: [[{ text: "\u{1F504} \u041F\u0435\u0440\u0435\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u0442\u044C", callback_data: "rr:" + m.id }]] }
    );
    await tellUndo(h, token, m.id, back);
    return;
  }
  if (!role || !["game_reg", "admin", "owner"].includes(role)) {
    await answer("\u041F\u0435\u0440\u0435\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043C\u043E\u0436\u0435\u0442 Game Reg \u0438\u043B\u0438 \u0430\u0434\u043C\u0438\u043D.", true);
    return;
  }
  if (m.status === "done") {
    await answer("\u041C\u0430\u0442\u0447 \u0443\u0436\u0435 \u0437\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D", true);
    return;
  }
  const chat2 = await h.getSetting("games_chat");
  if (!chat2) {
    await answer("\u0411\u0435\u0441\u0435\u0434\u0430 \u0433\u0435\u0439\u043C-\u0440\u0435\u0433\u043E\u0432 \u043D\u0435 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D\u0430", true);
    return;
  }
  const topic = await botApi(token, "createForumTopic", { chat_id: chat2, name: `\u{1F504} \u041C\u0430\u0442\u0447 #${m.id} \xB7 ${leagueName(m.lg)}`, icon_color: 16478047 });
  if (!topic.ok) {
    await answer("\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u0441\u043E\u0437\u0434\u0430\u0442\u044C \u0432\u0435\u0442\u043A\u0443: " + (topic.description || "?"), true);
    return;
  }
  const thread = topic.result.message_thread_id;
  const caption = m.caption + `

\u{1F504} <b>\u041F\u0435\u0440\u0435\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F</b> \xB7 ${actor(me)}`;
  const sent = m.fileId ? await botApi(token, "sendPhoto", { chat_id: chat2, message_thread_id: thread, photo: m.fileId, caption, parse_mode: "HTML", reply_markup: firstButtons(m.id) }) : await botApi(token, "sendMessage", { chat_id: chat2, message_thread_id: thread, text: caption, parse_mode: "HTML", reply_markup: firstButtons(m.id) });
  if (!sent.ok) {
    await answer("\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0432 \u0432\u0435\u0442\u043A\u0443", true);
    return;
  }
  const t = await h.matchReopen(m.id, chat2, thread, sent.result.message_id);
  if (!t) {
    await answer("\u0423\u0436\u0435 \u043D\u0435\u043B\u044C\u0437\u044F", true);
    return;
  }
  await answer("\u041C\u0430\u0442\u0447 \u0441\u043D\u043E\u0432\u0430 \u0443 \u0433\u0435\u0439\u043C-\u0440\u0435\u0433\u043E\u0432");
  if (cb.message) await botApi(token, "editMessageReplyMarkup", { chat_id: cb.message.chat.id, message_id: cb.message.message_id, reply_markup: { inline_keyboard: [[{ text: `\u{1F504} \u041E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D \u043D\u0430 \u043F\u0435\u0440\u0435\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044E \xB7 ${by}`.slice(0, 60), callback_data: "noop" }]] } });
}
__name(staffAction, "staffAction");

// src/shop.ts
var fmt = /* @__PURE__ */ __name((n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " "), "fmt");
var PREM_DESC = "\u041C\u043E\u043D\u0435\u0442\u044B \u0437\u0430 \u043C\u0430\u0442\u0447 \xD72, \u043D\u0430\u0433\u0440\u0430\u0434\u0430 \u0434\u043D\u044F \xD72, \u221210% \u0432 \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u0435 \u0437\u0430 \u043C\u043E\u043D\u0435\u0442\u044B, \u043F\u0440\u043E\u043A\u0440\u0443\u0442\u043A\u0430 \u0440\u0443\u043B\u0435\u0442\u043A\u0438 \u043A\u0430\u0436\u0434\u044B\u0439 \u0434\u0435\u043D\u044C, \u0446\u0432\u0435\u0442\u043D\u043E\u0439 \u043D\u0438\u043A, \u0437\u043D\u0430\u0447\u043E\u043A \u0438 \u043A\u0430\u043F\u0438\u0442\u0430\u043D \u043F\u0435\u0440\u0432\u044B\u043C.";
var ITEMS = {
  nick: { stars: 29, title: "\u0421\u043C\u0435\u043D\u0430 \u043D\u0438\u043A\u043D\u0435\u0439\u043C\u0430", desc: "\u041D\u043E\u0432\u044B\u0439 \u043D\u0438\u043A \u0432 Clutch Faceit." },
  nc30: { stars: 29, title: "\u0426\u0432\u0435\u0442\u043D\u043E\u0439 \u043D\u0438\u043A \xB7 30 \u0434\u043D\u0435\u0439", desc: "\u0413\u0440\u0430\u0434\u0438\u0435\u043D\u0442\u043D\u044B\u0439 \u043D\u0438\u043A \u043D\u0430 30 \u0434\u043D\u0435\u0439. \u0426\u0432\u0435\u0442 \u043C\u0435\u043D\u044F\u0435\u0448\u044C \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0443\u0433\u043E\u0434\u043D\u043E, \u043F\u043E\u043A\u0430 \u0438\u0434\u0451\u0442 \u0441\u0440\u043E\u043A.", days: 30 },
  nc90: { stars: 69, title: "\u0426\u0432\u0435\u0442\u043D\u043E\u0439 \u043D\u0438\u043A \xB7 90 \u0434\u043D\u0435\u0439", desc: "\u0413\u0440\u0430\u0434\u0438\u0435\u043D\u0442\u043D\u044B\u0439 \u043D\u0438\u043A \u043D\u0430 90 \u0434\u043D\u0435\u0439. \u0426\u0432\u0435\u0442 \u043C\u0435\u043D\u044F\u0435\u0448\u044C \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0443\u0433\u043E\u0434\u043D\u043E, \u043F\u043E\u043A\u0430 \u0438\u0434\u0451\u0442 \u0441\u0440\u043E\u043A.", days: 90 },
  unwarn: { stars: 35, title: "\u0421\u043D\u044F\u0442\u0438\u0435 \u043F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F", desc: "\u0421\u043D\u0438\u043C\u0430\u0435\u0442 \u043E\u0434\u043D\u043E \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0435 \u043F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435." },
  reset: { stars: 99, title: "\u0421\u0431\u0440\u043E\u0441 \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0438", desc: "K/D, AVG, \u043F\u043E\u0431\u0435\u0434\u044B \u0438 \u0432\u0438\u043D\u0440\u0435\u0439\u0442 \u2014 \u0432 \u043D\u043E\u043B\u044C. \u041C\u0430\u0442\u0447\u0438, \u0438\u0441\u0442\u043E\u0440\u0438\u044F, ELO \u0438 \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F." },
  pr30: { stars: 100, title: "Premium \xB7 30 \u0434\u043D\u0435\u0439", desc: PREM_DESC, days: 30 },
  pr90: { stars: 250, title: "Premium \xB7 90 \u0434\u043D\u0435\u0439", desc: PREM_DESC, days: 90 },
  pr180: { stars: 450, title: "Premium \xB7 180 \u0434\u043D\u0435\u0439", desc: PREM_DESC, days: 180 },
  ql30: { stars: 300, title: "QUAL \u041B\u0438\u0433\u0430 \xB7 30 \u0434\u043D\u0435\u0439", desc: `\u0414\u043E\u0441\u0442\u0443\u043F \u0432 \u0432\u044B\u0441\u0448\u0443\u044E \u043B\u0438\u0433\u0443: \u0441\u0432\u043E\u0438 \u043B\u043E\u0431\u0431\u0438, \u0441\u0432\u043E\u0439 ELO \u0438 \u0442\u043E\u043F. \u0412\u044B\u043F\u043E\u043B\u043D\u0438 \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442 (${QUAL.games} \u0438\u0433\u0440 \u0441\u043E \u0441\u0440\u0435\u0434\u043D\u0438\u043C \u0440\u0435\u0439\u0442\u0438\u043D\u0433\u043E\u043C \u043E\u0442 ${QUAL.rate.toFixed(2)}), \u0438 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u043C\u0435\u0441\u044F\u0446 \u0431\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u044B\u0439.`, days: QUAL.days },
  // Clutch Coins packs (catalog.json → packs: coins, stars, tag).
  ...Object.fromEntries(C.packs.map(([coins, stars], i) => [`pack${i}`, { stars, title: `${fmt(coins)} Clutch Coins`, desc: `${fmt(coins)} Clutch Coins \u043D\u0430 \u0431\u0430\u043B\u0430\u043D\u0441 \u0432 Clutch Faceit.`, coins }]))
};
var isItem = /* @__PURE__ */ __name((v) => typeof v === "string" && v in ITEMS, "isItem");
function itemsFor(cfg) {
  const out = {};
  for (const k of Object.keys(ITEMS)) {
    const base = ITEMS[k];
    if (k.startsWith("pack")) {
      const [coins, stars] = cfg.packs[Number(k.slice(4))];
      out[k] = { ...base, stars, coins, title: `${fmt(coins)} Clutch Coins`, desc: `${fmt(coins)} Clutch Coins \u043D\u0430 \u0431\u0430\u043B\u0430\u043D\u0441 \u0432 Clutch Faceit.` };
    } else out[k] = { ...base, stars: cfg.stars[k] };
  }
  return out;
}
__name(itemsFor, "itemsFor");
var prices = /* @__PURE__ */ __name((cfg) => Object.fromEntries(Object.entries(itemsFor(cfg)).map(([k, v]) => [k, v.stars])), "prices");
var VOUCHER_ITEMS = ["nick", "unwarn", "reset"];
var SHOP_ERR = {
  nick_taken: "\u042D\u0442\u043E\u0442 \u043D\u0438\u043A \u0443\u0436\u0435 \u0437\u0430\u043D\u044F\u0442",
  bad_nick: "\u041D\u0438\u043A: \u043E\u0442 2 \u0434\u043E 20 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432, \u043C\u0438\u043D\u0438\u043C\u0443\u043C \u0434\u0432\u0435 \u0431\u0443\u043A\u0432\u044B \u0438\u043B\u0438 \u0446\u0438\u0444\u0440\u044B",
  nick_tag: "\u0421\u043A\u043E\u0431\u043A\u0438 \u0432 \u043D\u0438\u043A\u0435 \u043D\u0435\u043B\u044C\u0437\u044F: \u0442\u0435\u0433 \u043A\u043B\u0430\u043D\u0430 \u0441\u0442\u0430\u0432\u0438\u0442\u0441\u044F \u0441\u0430\u043C",
  nick_reserved: "\u0422\u0430\u043A\u043E\u0439 \u043D\u0438\u043A \u0437\u0430\u043D\u044F\u0442: \u043E\u043D \u043F\u043E\u0445\u043E\u0436 \u043D\u0430 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044E",
  nick_rude: "\u041D\u0438\u043A \u0441 \u043C\u0430\u0442\u043E\u043C \u0438\u043B\u0438 \u043E\u0441\u043A\u043E\u0440\u0431\u043B\u0435\u043D\u0438\u0435\u043C \u043D\u0435 \u043F\u043E\u0434\u043E\u0439\u0434\u0451\u0442",
  nick_wait: "\u0414\u043E\u0436\u0434\u0438\u0441\u044C \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0438 \u043C\u0430\u0442\u0447\u0430 QUAL: \u0434\u043E \u043D\u0435\u0451 \u043D\u0438\u043A \u043C\u0435\u043D\u044F\u0442\u044C \u043D\u0435\u043B\u044C\u0437\u044F (\u043F\u0440\u0430\u0432\u0438\u043B\u043E 6.2)",
  same_nick: "\u042D\u0442\u043E \u0438 \u0442\u0430\u043A \u0442\u0432\u043E\u0439 \u043D\u0438\u043A",
  no_warns: "\u0423 \u0442\u0435\u0431\u044F \u043D\u0435\u0442 \u0430\u043A\u0442\u0438\u0432\u043D\u044B\u0445 \u043F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0439",
  nothing_to_reset: "\u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u0438 \u0442\u0430\u043A \u043F\u0443\u0441\u0442\u0430\u044F",
  bad_color: "\u0412\u044B\u0431\u0435\u0440\u0438 \u0446\u0432\u0435\u0442",
  has_qual: "QUAL \u0443 \u0442\u0435\u0431\u044F \u0443\u0436\u0435 \u043E\u0442\u043A\u0440\u044B\u0442\u0430",
  not_registered: "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u0440\u043E\u0439\u0434\u0438 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044E",
  banned: "\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D",
  paid_already: "\u042D\u0442\u043E\u0442 \u0437\u0430\u043A\u0430\u0437 \u0443\u0436\u0435 \u043E\u043F\u043B\u0430\u0447\u0435\u043D",
  no_order: "\u0417\u0430\u043A\u0430\u0437 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D, \u043E\u0442\u043A\u0440\u043E\u0439 \u043C\u0430\u0433\u0430\u0437\u0438\u043D \u0441\u043D\u043E\u0432\u0430"
};
async function ensurePayUpdates(env, h) {
  if (await h.getSetting("wh_pay") === "1") return;
  const token = env.BOT_TOKEN;
  const info = await botApi(token, "getWebhookInfo", {});
  if (!info.ok || !info.result.url) return;
  const want = ["message", "callback_query", "pre_checkout_query"];
  const have = info.result.allowed_updates || [];
  if (!want.every((u) => have.includes(u))) {
    const r = await botApi(token, "setWebhook", { url: info.result.url, secret_token: await webhookSecret(token), allowed_updates: want, max_connections: 40 });
    if (!r.ok) {
      console.warn("setWebhook for payments failed", r.description);
      return;
    }
  }
  await h.setSetting("wh_pay", "1");
}
__name(ensurePayUpdates, "ensurePayUpdates");
async function shopBuy(env, h, user, b) {
  if (!isItem(b.item)) return { ok: false, error: "bad_item" };
  const item = b.item, it = itemsFor((await h.getEconCfg()).cfg)[item];
  const arg = item === "nick" ? String(b.nick ?? "") : item === "nc30" || item === "nc90" || item.startsWith("pr") ? String(b.nc ?? "") : item.startsWith("pack") ? String(it.coins) : "";
  if (VOUCHER_ITEMS.includes(item)) {
    const v = await h.voucherUse(user.id, item, arg);
    if (v.ok) {
      await logPurchase(env, h, user.id, it.title + " \xB7 \u043A\u0443\u043F\u043E\u043D", 0, v.text.replace(/<[^>]+>/g, "").replace(/^✅ /, ""));
      return { ok: true, applied: true, text: v.text };
    }
    if (v.error !== "no_voucher") return { ok: false, error: v.error };
  }
  const made = await h.orderNew(user.id, item, arg, it.stars);
  if (!made.ok) return { ok: false, error: made.error };
  await ensurePayUpdates(env, h);
  const link = await botApi(env.BOT_TOKEN, "createInvoiceLink", {
    title: it.title,
    description: item === "nick" ? `\u041D\u043E\u0432\u044B\u0439 \u043D\u0438\u043A: ${made.arg}` : item.startsWith("nc") ? `${it.desc} \u0426\u0432\u0435\u0442: ${ncById(made.arg)?.name || ""}` : it.desc,
    payload: "o" + made.id,
    currency: "XTR",
    prices: [{ label: it.title, amount: it.stars }]
  });
  if (!link.ok && env.DEV_OWNER) return { ok: true, link: "dev", order: made.id };
  if (!link.ok) {
    console.error("createInvoiceLink failed", link.description);
    await h.orderMark(made.id, "failed", link.description || "");
    return { ok: false, error: "invoice" };
  }
  return { ok: true, link: link.result, order: made.id };
}
__name(shopBuy, "shopBuy");
var orderId = /* @__PURE__ */ __name((payload) => {
  const m = /^o(\d+)$/.exec(payload || "");
  return m ? Number(m[1]) : 0;
}, "orderId");
async function onPreCheckout(env, h, q2) {
  const r = q2.currency === "XTR" ? await h.orderCheck(orderId(q2.invoice_payload), q2.from.id, q2.total_amount) : { ok: false, error: "bad_currency" };
  await botApi(env.BOT_TOKEN, "answerPreCheckoutQuery", r.ok ? { pre_checkout_query_id: q2.id, ok: true } : { pre_checkout_query_id: q2.id, ok: false, error_message: SHOP_ERR[r.error] || "\u0417\u0430\u043A\u0430\u0437 \u0443\u0441\u0442\u0430\u0440\u0435\u043B, \u043E\u0442\u043A\u0440\u043E\u0439 \u043C\u0430\u0433\u0430\u0437\u0438\u043D \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0441\u043D\u043E\u0432\u0430" });
}
__name(onPreCheckout, "onPreCheckout");
async function refundStars(env, tg, charge) {
  const r = await botApi(env.BOT_TOKEN, "refundStarPayment", { user_id: tg, telegram_payment_charge_id: charge });
  return r.ok || /ALREADY_REFUNDED/i.test(r.description || "") ? { ok: true } : { ok: false, error: r.description };
}
__name(refundStars, "refundStars");
async function sweepOrders(env, h, host) {
  for (const o of await h.ordersStuck()) await onPaid(env, h, host, { id: o.tg }, { currency: "XTR", total_amount: o.stars, invoice_payload: "o" + o.id, telegram_payment_charge_id: o.charge });
}
__name(sweepOrders, "sweepOrders");
async function onPaid(env, h, host, from, p) {
  const token = env.BOT_TOKEN;
  const id = orderId(p.invoice_payload);
  const r = await h.orderPay(id, from.id, p.total_amount, p.telegram_payment_charge_id);
  if (r.ok) {
    if (!r.dup) {
      await dm(token, host, from.id, r.text, { text: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch", icon: "game" });
      await logPurchase(env, h, from.id, r.title, p.total_amount, r.text.replace(/<[^>]+>/g, "").replace(/^✅ /, ""));
    }
    return;
  }
  console.warn("paid order not applied, refunding", id, r.error);
  const back = await refundStars(env, from.id, p.telegram_payment_charge_id);
  await h.orderMark(id, back.ok ? "refunded" : "refund_failed", r.error);
  await dm(token, host, from.id, back.ok ? `\u26A0\uFE0F \u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u043E\u043A\u0443\u043F\u043A\u0443 (${SHOP_ERR[r.error] || r.error}). \u0417\u0432\u0451\u0437\u0434\u044B \u0432\u0435\u0440\u043D\u0443\u043B\u0438\u0441\u044C \u043D\u0430 \u0442\u0432\u043E\u0439 \u0441\u0447\u0451\u0442.` : `\u26A0\uFE0F \u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u043E\u043A\u0443\u043F\u043A\u0443 (${SHOP_ERR[r.error] || r.error}). \u041D\u0430\u043F\u0438\u0448\u0438 \u0432 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0443 \u2014 \u0432\u0435\u0440\u043D\u0451\u043C \u0437\u0432\u0451\u0437\u0434\u044B \u0432\u0440\u0443\u0447\u043D\u0443\u044E. \u0417\u0430\u043A\u0430\u0437 #${id}.`);
}
__name(onPaid, "onPaid");

// src/airdrop.ts
var PAINT_GAP = 4e3;
var FILM = "1";
var plain3 = /* @__PURE__ */ __name((html) => html.replace(/<tg-emoji emoji-id="\d+">([^<]*)<\/tg-emoji>/g, "$1"), "plain");
var took = /* @__PURE__ */ __name((n) => `\u041F\u0440\u0438\u0437 ${n % 10 === 1 && n % 100 !== 11 ? "\u043F\u043E\u043B\u0443\u0447\u0438\u043B" : "\u043F\u043E\u043B\u0443\u0447\u0438\u043B\u0438"} <b>${n}</b> ${ppl(n)}.`, "took");
var ppl = /* @__PURE__ */ __name((n) => n % 10 === 1 && n % 100 !== 11 ? "\u0438\u0433\u0440\u043E\u043A" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? "\u0438\u0433\u0440\u043E\u043A\u0430" : "\u0438\u0433\u0440\u043E\u043A\u043E\u0432", "ppl");
function dropCaption(d, names = []) {
  if (d.st === "new" || d.st === "live")
    return `<blockquote>\u{1FA82} <b>\u0410\u0418\u0420\u0414\u0420\u041E\u041F \u041F\u0420\u0418\u0411\u042B\u041B!</b></blockquote>
\u042F\u0449\u0438\u043A Clutch \u0443\u043F\u0430\u043B \u043D\u0430 Sandstone. \u0412\u043D\u0443\u0442\u0440\u0438 \u043F\u0440\u0438\u0437-\u0441\u044E\u0440\u043F\u0440\u0438\u0437, \u0438 \u043E\u043D \u0443\u0436\u0435 \u0436\u0434\u0451\u0442 \u0442\u0435\u0431\u044F.

${em("case")} \u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C: <b>${Math.max(0, d.max - d.used)} \u0438\u0437 ${d.max}</b>
${em("timer")} \u041A\u0442\u043E \u0443\u0441\u043F\u0435\u043B, \u0442\u043E\u0442 \u0438 \u0437\u0430\u0431\u0440\u0430\u043B. \u0416\u043C\u0438 \xAB\u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C\xBB ${em("down")}`;
  const more = d.used - names.length;
  const who2 = names.length ? `

${em("user")} \u0417\u0430\u0431\u0440\u0430\u043B\u0438: ${names.map((n) => `<b>${esc(n)}</b>`).join(", ")}${more > 0 ? ` \u0438 \u0435\u0449\u0451 ${more}` : ""}` : "";
  return (d.st === "done" ? `<blockquote>\u{1FA82} <b>\u0410\u0418\u0420\u0414\u0420\u041E\u041F \u0420\u0410\u0417\u041E\u0411\u0420\u0410\u041B\u0418</b></blockquote>
\u042F\u0449\u0438\u043A \u043F\u0443\u0441\u0442. ${took(d.used)}${who2}` : `<blockquote>\u{1FA82} <b>\u0410\u0418\u0420\u0414\u0420\u041E\u041F \u0417\u0410\u0412\u0415\u0420\u0428\u0401\u041D</b></blockquote>
${d.used ? took(d.used) : "\u042F\u0449\u0438\u043A \u043D\u0438\u043A\u0442\u043E \u043D\u0435 \u0437\u0430\u0431\u0440\u0430\u043B."}${who2}`) + `

\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u043C\u043E\u0436\u0435\u0442 \u0443\u043F\u0430\u0441\u0442\u044C \u0432 \u043B\u044E\u0431\u043E\u0439 \u043C\u043E\u043C\u0435\u043D\u0442, \u0441\u043B\u0435\u0434\u0438 \u0437\u0430 \u0447\u0430\u0442\u043E\u043C.`;
}
__name(dropCaption, "dropCaption");
var button = /* @__PURE__ */ __name((id, own3 = true) => ({ inline_keyboard: [[own3 && emId("gift") ? { text: "\u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C", callback_data: `ad:${id}`, icon_custom_emoji_id: emId("gift") } : { text: "\u{1F381} \u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C", callback_data: `ad:${id}` }]] }), "button");
async function postDrop(env, h, origin, d) {
  const token = env.BOT_TOKEN, chat2 = await h.getSetting("hub_chat");
  if (!token || !chat2) return { ok: false, error: "no_hub" };
  const key = "dropfilm:" + FILM, cap = dropCaption(d);
  const byId = /* @__PURE__ */ __name((fileId, caption, own3) => botApi(token, "sendAnimation", { chat_id: chat2, animation: fileId, caption, parse_mode: "HTML", reply_markup: button(d.id, own3) }), "byId");
  const upload = /* @__PURE__ */ __name(async (caption, own3) => {
    const get = /* @__PURE__ */ __name(async (f) => {
      const r2 = await env.ASSETS.fetch(new Request(`${origin}/card/drop/${f}`));
      if (!r2.ok) throw new Error("no file " + f);
      return new Uint8Array(await r2.arrayBuffer());
    }, "get");
    const [film, thumb] = await Promise.all([get("airdrop.mp4"), get("thumb.jpg")]);
    return botApiFiles(
      token,
      "sendAnimation",
      { chat_id: chat2, caption, parse_mode: "HTML", width: "1280", height: "720", duration: "7", reply_markup: JSON.stringify(button(d.id, own3)) },
      { animation: { name: "airdrop.mp4", type: "video/mp4", data: film }, thumbnail: { name: "thumb.jpg", type: "image/jpeg", data: thumb } }
    );
  }, "upload");
  const kept = await h.getSetting(key);
  const send = /* @__PURE__ */ __name(async (caption, own3) => {
    if (kept) {
      const r2 = await byId(kept, caption, own3);
      if (r2.ok || !/file|animation/i.test(r2.description || "")) return r2;
    }
    return upload(caption, own3);
  }, "send");
  let r = await send(dress(cap), true);
  const wait = waitAsked(r);
  if (wait && wait <= 15) {
    await pause(wait * 1e3 + 300);
    r = await send(dress(cap), true);
  }
  if (!r.ok && r.error_code === 400 && !/chat not found|not enough rights|topic/i.test(r.description || "")) r = await send(plain3(cap), false);
  if (!r.ok) return { ok: false, error: "send", info: String(r.description || "").slice(0, 160) };
  const file = r.result.animation || r.result.video || r.result.document;
  if (file && file.file_id !== kept) await h.setSetting(key, file.file_id);
  return { ok: true, chat: chat2, msg: r.result.message_id };
}
__name(postDrop, "postDrop");
async function paintDrop(env, d, names, bot) {
  const on = d.st === "new" || d.st === "live", cap = dropCaption(d, names);
  const body = /* @__PURE__ */ __name((caption, own3) => ({ chat_id: d.chat, message_id: d.msg, caption, parse_mode: "HTML", reply_markup: on ? button(d.id, own3) : { inline_keyboard: bot ? [[{ text: "\u26A1 \u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch", url: "https://t.me/" + bot }]] : [] } }), "body");
  let r = await botApi(env.BOT_TOKEN, "editMessageCaption", body(cap, true));
  if (r.ok || /not modified/i.test(r.description || "")) return 0;
  const wait = waitAsked(r);
  if (wait) return wait;
  if (r.error_code === 400 && !/not found|can't be edited/i.test(r.description || "")) r = await botApi(env.BOT_TOKEN, "editMessageCaption", body(plain3(cap), false));
  if (r.ok) return 0;
  console.warn("airdrop caption", d.id, r.description);
  return /^network|HTTP 5/.test(r.description || "") ? -1 : 0;
}
__name(paintDrop, "paintDrop");
var DROP_ERR = {
  not_registered: "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0437\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u0443\u0439\u0441\u044F: \u043E\u0442\u043A\u0440\u043E\u0439 \u0431\u043E\u0442\u0430 Clutch Faceit, \u043D\u0430\u0436\u043C\u0438 \xAB\u0421\u0442\u0430\u0440\u0442\xBB \u0438 \u043F\u0440\u043E\u0439\u0434\u0438 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044E. \u041F\u043E\u0442\u043E\u043C \u0432\u0435\u0440\u043D\u0438\u0441\u044C \u0438 \u0436\u043C\u0438 \xAB\u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C\xBB \u0435\u0449\u0451 \u0440\u0430\u0437.",
  banned: "\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D, \u0430\u0438\u0440\u0434\u0440\u043E\u043F \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u043D\u0435\u043B\u044C\u0437\u044F.",
  used: "\u0422\u044B \u0443\u0436\u0435 \u0437\u0430\u0431\u0440\u0430\u043B \u044D\u0442\u043E\u0442 \u0430\u0438\u0440\u0434\u0440\u043E\u043F. \u0416\u0434\u0438 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439!",
  spent: "\u041D\u0435 \u0443\u0441\u043F\u0435\u043B: \u044F\u0449\u0438\u043A \u0443\u0436\u0435 \u0440\u0430\u0437\u043E\u0431\u0440\u0430\u043B\u0438. \u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u043C\u043E\u0436\u0435\u0442 \u0443\u043F\u0430\u0441\u0442\u044C \u0432 \u043B\u044E\u0431\u043E\u0439 \u043C\u043E\u043C\u0435\u043D\u0442.",
  over: "\u042D\u0442\u043E\u0442 \u0430\u0438\u0440\u0434\u0440\u043E\u043F \u0443\u0436\u0435 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D."
};
async function onDropButton(env, h, host, cb) {
  const token = env.BOT_TOKEN, id = Math.floor(Number(String(cb.data).slice(3))), tg = cb.from.id;
  const say3 = /* @__PURE__ */ __name((text) => botApi(token, "answerCallbackQuery", { callback_query_id: cb.id, text: text.slice(0, 200), show_alert: true }), "say");
  if (!Number.isSafeInteger(id) || id < 1) {
    await say3(DROP_ERR.over);
    return;
  }
  const r = (await h.activePunish(tg)).ban ? { ok: false, error: "banned" } : await h.dropClaim(id, tg);
  if (!r.ok) {
    await say3(DROP_ERR[r.error] || "\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C, \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.");
    return;
  }
  const lines = r.text;
  let show = lines.length, win = "";
  do {
    win = "\u{1F381} \u0422\u044B \u0437\u0430\u0431\u0440\u0430\u043B \u0430\u0438\u0440\u0434\u0440\u043E\u043F!\n\n" + lines.slice(0, show).map((t) => "\u2022 " + t).join("\n") + (show < lines.length ? `
\u2026\u0438 \u0435\u0449\u0451 ${lines.length - show}` : "") + "\n\n\u0412\u0441\u0451 \u0443\u0436\u0435 \u043D\u0430 \u0442\u0432\u043E\u0451\u043C \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0435.";
  } while (win.length > 200 && --show > 0);
  await say3(win);
  await dm(token, host, tg, `<blockquote>\u{1FA82} <b>\u0410\u0418\u0420\u0414\u0420\u041E\u041F \u0422\u0412\u041E\u0419</b></blockquote>
\u0422\u044B \u0443\u0441\u043F\u0435\u043B \u0437\u0430\u0431\u0440\u0430\u0442\u044C \u044F\u0449\u0438\u043A. \u0412\u043D\u0443\u0442\u0440\u0438:

${lines.map((t) => em("gift") + " " + esc(t)).join("\n")}

${em("right")} \u0412\u0441\u0451 \u0443\u0436\u0435 \u043D\u0430 \u0442\u0432\u043E\u0451\u043C \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0435.`, { text: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch", icon: "game" });
  await logDropUse(env, h, tg, id, lines, r.used, r.max);
}
__name(onDropButton, "onDropButton");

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
  check: ["owner", "admin", "anticheat"],
  // calls for a check (anticheat.ts)
  roles: ["owner", "admin"],
  elo: ["owner", "admin"],
  tickets: ["owner", "admin", "support"],
  matches: ["owner", "admin", "game_reg"],
  log: ["owner", "admin"],
  broadcast: ["owner"],
  stats: ["owner", "admin"],
  promo: ["owner", "admin"],
  economy: ["owner", "admin"],
  settings: ["owner"],
  edit: ["owner", "admin"],
  // nick, WalkerX ID, avatar, clans
  danger: ["owner"]
  // Stars back, delete an account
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
    const chat2 = await h.getSetting("games_chat");
    if (chat2 && env.BOT_TOKEN) {
      const r = await botApi(env.BOT_TOKEN, "getChatMember", { chat_id: chat2, user_id: userId });
      if (r.ok && r.result.status === "creator") {
        await h.setSetting("owner_id", String(userId));
        return "owner";
      }
    }
  }
  return h.roleActive(userId);
}
__name(roleFor, "roleFor");
function perms(role) {
  return Object.keys(CAN).filter((k) => can(role, k));
}
__name(perms, "perms");
function json(data, status2 = 200) {
  return new Response(JSON.stringify(data), { status: status2, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
}
__name(json, "json");
function channelUrl(st, raw) {
  try {
    const u = new URL(/^https?:\/\//i.test(raw.trim()) ? raw.trim() : "https://" + raw.trim()), host = u.hostname.toLowerCase().replace(/^(www|m|vm|vt)\./, "");
    const good = st === "y" ? host === "youtube.com" || host === "youtu.be" : host === "tiktok.com";
    return good && u.pathname.length > 1 && u.href.length <= 200 ? "https://" + u.host + u.pathname + u.search : "";
  } catch {
    return "";
  }
}
__name(channelUrl, "channelUrl");
var DUR = { "2h": 2 * 36e5, "1h": 36e5, "1d": 864e5, "3d": 3 * 864e5, "7d": 7 * 864e5, "30d": 30 * 864e5, "forever": null };
async function punishNotice(env, h, host, tg, type, until, reason) {
  const name2 = PUNISH_NAME[type] || type;
  const term = termText(until, type);
  await h.notify(tg, "punish", name2, `\u041F\u0440\u0438\u0447\u0438\u043D\u0430: ${reason}
\u0421\u0440\u043E\u043A: ${term}`);
  const extra = type === "mm" ? "\u041F\u043E\u043A\u0430 \u043C\u0443\u0442 \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442, \u0438\u0433\u0440\u0430\u0442\u044C \u043C\u0430\u0442\u0447\u0438 \u043D\u0435\u043B\u044C\u0437\u044F. \u041E\u0441\u0442\u0430\u043B\u044C\u043D\u043E\u0435 \u0432 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0438 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442." : type === "ban" ? "\u041F\u043E\u043A\u0430 \u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0430 \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442, \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0437\u0430\u043A\u0440\u044B\u0442\u043E." : type === "qwarn" ? "\u042D\u0442\u043E \u043F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435 \u043B\u0438\u0433\u0438 QUAL. \u041D\u0430 3/3 \u043B\u0438\u0433\u0430 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F, \u0434\u0430\u0436\u0435 \u0435\u0441\u043B\u0438 \u043E\u043D\u0430 \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u0430." : "\u041F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F \u043A\u043E\u043F\u044F\u0442\u0441\u044F: \u043D\u0430 3/3 \u0431\u0443\u0434\u0435\u0442 \u043C\u0443\u0442 \u043D\u0430 2 \u0447\u0430\u0441\u0430, \u0437\u0430 \u0442\u044F\u0436\u0451\u043B\u044B\u0435 \u043D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u044F \u0431\u0430\u043D.";
  await dm(
    env.BOT_TOKEN,
    host,
    tg,
    `<blockquote>${em(type === "ban" ? "ban" : type === "mm" ? "mute" : "warn")} <b>${esc(name2.toUpperCase())}</b></blockquote>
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
  const meAct = { nick: myNick, tg: user.id, user: user.username };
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
      if (r.ok && !r.same) {
        const text = newRole ? `\u0422\u0435\u0431\u0435 \u0432\u044B\u0434\u0430\u043D\u0430 \u0440\u043E\u043B\u044C ${ROLE_NAME[newRole]}` : "\u0422\u0432\u043E\u044F \u0440\u043E\u043B\u044C \u0432 \u043A\u043E\u043C\u0430\u043D\u0434\u0435 \u043F\u0440\u043E\u0435\u043A\u0442\u0430 \u0441\u043D\u044F\u0442\u0430";
        await h.notify(target, "role", text, newRole ? "\u0410\u0434\u043C\u0438\u043D-\u043F\u0430\u043D\u0435\u043B\u044C \u2014 \u0432 \u0440\u0430\u0437\u0434\u0435\u043B\u0435 \xAB\u0415\u0449\u0451\xBB." : "");
        ctx.waitUntil(logRole(env, h, target, newRole ? ROLE_NAME[newRole] : null, meAct));
        ctx.waitUntil(dm(env.BOT_TOKEN, url.host, target, newRole ? `<blockquote>${em("medal")} <b>\u041D\u041E\u0412\u0410\u042F \u0420\u041E\u041B\u042C</b></blockquote>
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
      const warn = type === "warn" || type === "qwarn", dur = warn ? null : DUR[String(body.dur || "")];
      if (!warn && dur === void 0) return json({ ok: false, error: "bad_dur" });
      if (target === user.id) return json({ ok: false, error: "self" });
      const ownerId = Number(await h.getSetting("owner_id") || 0);
      const targetRole = await h.roleOf(target);
      if (target === ownerId || targetRole === "admin" && role !== "owner") return deny();
      const until = warn || dur === null ? null : Date.now() + dur;
      const r = await h.punish(user.id, myNick, target, type, until, reason);
      if (r.ok) ctx.waitUntil((async () => {
        await punishNotice(env, h, url.host, target, type, until, reason);
        await logPunish(env, h, r.p, meAct, r.warns, r.qual === "closed" ? "\u{1F512} 3/3: QUAL \u0437\u0430\u043A\u0440\u044B\u0442\u0430" : r.qual === "fpl" ? "\u26A0\uFE0F 3/3, \u043D\u043E QUAL \u043E\u0442\u043A\u0440\u044B\u0442\u0430 \u0441\u0442\u0430\u0442\u0443\u0441\u043E\u043C FPL. \u0421\u043D\u0438\u043C\u0438 FPL \u0432\u0440\u0443\u0447\u043D\u0443\u044E, \u0435\u0441\u043B\u0438 \u043D\u0443\u0436\u043D\u043E \u0437\u0430\u043A\u0440\u044B\u0442\u044C \u043B\u0438\u0433\u0443." : "");
        if (r.qual === "closed") {
          await h.notify(target, "punish", "QUAL \u0437\u0430\u043A\u0440\u044B\u0442\u0430", "3 \u0438\u0437 3 \u043F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0439 \u043B\u0438\u0433\u0438. \u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043C\u043E\u0436\u043D\u043E \u0447\u0435\u0440\u0435\u0437 \u043C\u0430\u0433\u0430\u0437\u0438\u043D.");
          await dm(env.BOT_TOKEN, url.host, target, `<blockquote>\u{1F512} <b>QUAL \u0417\u0410\u041A\u0420\u042B\u0422\u0410</b></blockquote>
\u041D\u0430\u0431\u0440\u0430\u043B\u043E\u0441\u044C 3 \u0438\u0437 3 \u043F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0439 \u043B\u0438\u0433\u0438. \u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043C\u043E\u0436\u043D\u043E \u0447\u0435\u0440\u0435\u0437 \u043C\u0430\u0433\u0430\u0437\u0438\u043D, ELO \u0438 \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u043B\u0438\u0433\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B.`, { text: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch", icon: "game" });
        }
        if (r.auto) {
          await punishNotice(env, h, url.host, target, "mm", r.auto.until, r.auto.reason);
          await logPunish(env, h, r.auto, SYSTEM_NICK);
        }
      })());
      return json(r);
    }
    /* ---------- anti-cheat ---------- */
    case "admin/checks":
      if (!can(role, "check")) return deny();
      return json({ ok: true, ...await h.checkList() });
    case "admin/check": {
      if (!can(role, "check") || !body) return deny();
      const target = id(body.id), why = String(body.why || "sus");
      if (!target || !CHECK_WHY[why]) return json({ ok: false, error: "bad_type" });
      const r = await startCheck(env, h, { by: user, byNick: myNick, byRole: role, tg: target, why, note: String(body.note || "").slice(0, 200) });
      return json(r.ok ? { ok: true, st: r.c.st, id: r.c.id } : { ok: false, error: r.error, text: CHECK_ERR[r.error] || "\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C" });
    }
    case "admin/check/cancel": {
      if (!can(role, "check") || !body) return deny();
      const err = await cancelCheck(env, h, id(body.id), user, myNick, role);
      return json(err ? { ok: false, error: err, text: CHECK_ERR[err] || "\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C" } : { ok: true });
    }
    case "admin/unpunish": {
      if (!can(role, "punish") || !body) return deny();
      const r = await h.unpunish(user.id, myNick, id(body.pid), role === "owner");
      if (r.ok) {
        const t = { warn: "\u041F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435 \u0441\u043D\u044F\u0442\u043E", qwarn: "\u041F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435 QUAL \u0441\u043D\u044F\u0442\u043E", mm: "\u041C\u0443\u0442 \u0441\u043D\u044F\u0442", ban: "\u0411\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0430 \u0441\u043D\u044F\u0442\u0430" }[r.p.type] || "\u041D\u0430\u043A\u0430\u0437\u0430\u043D\u0438\u0435 \u0441\u043D\u044F\u0442\u043E";
        ctx.waitUntil(logUnpunish(env, h, r.p, meAct));
        await h.notify(r.p.tg, "punish", t, `\u0411\u044B\u043B\u043E \u0437\u0430: ${r.p.reason}`);
        ctx.waitUntil(dm(env.BOT_TOKEN, url.host, r.p.tg, `<blockquote>${em("yes")} <b>${t.toUpperCase()}</b></blockquote>
\u0411\u044B\u043B\u043E \u0437\u0430: ${esc(r.p.reason)}

\u0423\u0434\u0430\u0447\u043D\u043E\u0439 \u0438\u0433\u0440\u044B!`, { text: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch", icon: "game" }));
      }
      return json(r);
    }
    // FPL (for good), QUAL and Premium (for a term): the owner and admins
    case "admin/status": {
      if (!can(role, "roles") || !body) return deny();
      const target = id(body.id), st = String(body.st ?? ""), days = Math.round(Number(body.days));
      if (!target || !STATUS_NAME[st] || ![0, 7, 30, 90].includes(days)) return json({ ok: false, error: "bad_status" });
      const badge = "vyt".includes(st), link = st === "y" || st === "t" ? channelUrl(st, String(body.url ?? "")) : "";
      if (days && (st === "y" || st === "t") && !link) return json({ ok: false, error: "bad_url" });
      const r = await h.setStatus(user.id, myNick, target, st, days, days ? link : "");
      if (r.ok && !r.same) {
        const name2 = STATUS_NAME[st], till = r.until ? "\u0434\u043E " + msk(r.until) : "\u043D\u0430\u0432\u0441\u0435\u0433\u0434\u0430";
        const title = days ? `\u0422\u0435\u0431\u0435 \u0432\u044B\u0434\u0430\u043D \u0441\u0442\u0430\u0442\u0443\u0441 ${name2}` : `\u0421\u0442\u0430\u0442\u0443\u0441 ${name2} \u0441\u043D\u044F\u0442`, more = days ? badge ? st === "v" ? "\u0421\u0438\u043D\u044F\u044F \u0433\u0430\u043B\u043E\u0447\u043A\u0430: \u0442\u0432\u043E\u0439 \u0430\u043A\u043A\u0430\u0443\u043D\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u0435\u043D." : "\u0417\u043D\u0430\u0447\u043E\u043A \u0432\u0435\u0434\u0451\u0442 \u043D\u0430 \u0442\u0432\u043E\u0439 \u043A\u0430\u043D\u0430\u043B." : st === "f" ? "\u041D\u0430\u0432\u0441\u0435\u0433\u0434\u0430. \u0412\u043C\u0435\u0441\u0442\u0435 \u0441 \u043D\u0438\u043C \u043E\u0442\u043A\u0440\u044B\u0442\u0430 QUAL." : "\u0414\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 " + till + "." : "";
        await h.notify(target, "role", title, more);
        ctx.waitUntil(logStatus(env, h, target, name2, !!days, till, meAct));
        if (env.BOT_TOKEN) ctx.waitUntil(dm(env.BOT_TOKEN, url.host, target, days ? `<blockquote>${em(st === "p" ? "crown" : badge ? "yes" : "medal")} <b>\u041D\u041E\u0412\u042B\u0419 \u0421\u0422\u0410\u0422\u0423\u0421: ${name2.toUpperCase()}</b></blockquote>
${esc(more)} ${badge ? "\u0417\u043D\u0430\u0447\u043E\u043A \u0443\u0436\u0435 \u0441\u0442\u043E\u0438\u0442 \u0440\u044F\u0434\u043E\u043C \u0441 \u0442\u0432\u043E\u0438\u043C \u043D\u0438\u043A\u043E\u043C." : st === "p" ? "\u041A\u043E\u0440\u043E\u043D\u0430 \u0443\u0436\u0435 \u0441\u0442\u043E\u0438\u0442 \u0440\u044F\u0434\u043E\u043C \u0441 \u0442\u0432\u043E\u0438\u043C \u043D\u0438\u043A\u043E\u043C." : "\u041F\u043B\u0430\u0448\u043A\u0430 \u0443\u0436\u0435 \u0441\u0442\u043E\u0438\u0442 \u0432 \u0442\u0432\u043E\u0451\u043C \u043F\u0440\u043E\u0444\u0438\u043B\u0435."}` : `${em("shield")} <b>${esc(title)}</b>`, { text: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u0440\u043E\u0444\u0438\u043B\u044C", icon: "game" }));
      }
      return json(r);
    }
    case "admin/elo": {
      if (!can(role, "elo") || !body) return deny();
      const target = id(body.id), elo2 = Math.round(Number(body.elo)), reason = String(body.reason || "").trim().slice(0, 200);
      if (!target || !Number.isFinite(elo2) || elo2 < 100 || elo2 > 5e3) return json({ ok: false, error: "bad_elo" });
      if (reason.length < 3) return json({ ok: false, error: "bad_reason" });
      const q2 = body.lg === "q", r = await h.setElo(user.id, myNick, target, elo2, reason, q2 ? "q" : "");
      if (r.ok) {
        await h.notify(target, "elo", `ELO${q2 ? " QUAL" : ""} \u0438\u0437\u043C\u0435\u043D\u0451\u043D: ${r.before} \u2192 ${elo2}`, `\u041F\u0440\u0438\u0447\u0438\u043D\u0430: ${reason}`);
        ctx.waitUntil(logElo(env, h, target, r.before, elo2, reason + (q2 ? " (\u043B\u0438\u0433\u0430 QUAL)" : ""), meAct));
      }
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
    case "admin/match": {
      if (!can(role, "edit") || !body) return deny();
      const act = String(body.act), mid = id(body.id);
      const ok = act === "free" ? await freeMatch(env, h, mid, meAct) : act === "close" ? await closeMatch(env, h, mid, meAct) : false;
      if (ok) await h.logAction(user.id, myNick, "match", null, `#${mid}: ${act === "free" ? "\u043E\u0441\u0432\u043E\u0431\u043E\u0436\u0434\u0451\u043D" : "\u0437\u0430\u043A\u0440\u044B\u0442 \u0431\u0435\u0437 ELO"}`);
      return json(ok ? { ok: true } : { ok: false, error: "match_state" });
    }
    /* ---------- an account: nick, WalkerX ID, avatar, purchases, delete ---------- */
    case "admin/edit": {
      if (!can(role, "edit") || !body) return deny();
      const target = id(body.id), f = String(body.f), reason = String(body.reason || "").trim().slice(0, 200);
      if (reason.length < 3) return json({ ok: false, error: "bad_reason" });
      if (role !== "owner" && target !== user.id && (target === Number(await h.getSetting("owner_id") || 0) || await h.roleOf(target) === "admin")) return deny();
      if (f === "banner") {
        const o = await h.abOff(await h.abIdOf(target), myNick, user.id, reason);
        if (o.ok) {
          ctx.waitUntil(logEdit(env, h, target, "\u0410\u043D\u0438\u043C\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0439 \u0431\u0430\u043D\u043D\u0435\u0440", "\u0441\u0432\u043E\u0439", "\u0441\u043D\u044F\u0442", reason, meAct));
          ctx.waitUntil(tellOff(env.BOT_TOKEN, url.host, target, reason));
        }
        return json(o);
      }
      const r = await h.adminEdit(user.id, myNick, target, f, body.v, reason);
      if (r.ok) {
        const t = f === "avatar" ? "\u0410\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F \u0443\u0431\u0440\u0430\u043B\u0430 \u0442\u0432\u043E\u044E \u0430\u0432\u0430\u0442\u0430\u0440\u043A\u0443" : `\u0410\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F \u0441\u043C\u0435\u043D\u0438\u043B\u0430 \u0442\u0432\u043E\u0439 ${f === "nick" ? "\u043D\u0438\u043A" : "WalkerX ID"}: ${r.before} \u2192 ${r.after}`;
        await h.notify(target, "role", t, `\u041F\u0440\u0438\u0447\u0438\u043D\u0430: ${reason}`);
        ctx.waitUntil(logEdit(env, h, target, EDIT_NAME[f], r.before, r.after, reason, meAct));
        ctx.waitUntil(dm(env.BOT_TOKEN, url.host, target, `${em("shield")} <b>${esc(t)}</b>
\u041F\u0440\u0438\u0447\u0438\u043D\u0430: ${esc(reason)}`, { text: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch", icon: "game" }));
      }
      return json(r);
    }
    case "admin/orders":
      if (!can(role, "economy")) return deny();
      return json({ ok: true, orders: await h.orderList(id(url.searchParams.get("id"))) });
    case "admin/refund": {
      if (!can(role, "danger") || !body) return deny();
      const reason = String(body.reason || "").trim().slice(0, 200), o = await h.orderGet(id(body.order));
      if (reason.length < 3) return json({ ok: false, error: "bad_reason" });
      if (!o || !o.charge) return json({ ok: false, error: "no_order" });
      if (o.status === "refunded") return json({ ok: false, error: "refunded" });
      const back = await refundStars(env, o.tg, o.charge);
      if (!back.ok) return json({ ok: false, error: "tg_refund", text: "Telegram \u043D\u0435 \u0432\u0435\u0440\u043D\u0443\u043B \u0437\u0432\u0451\u0437\u0434\u044B: " + (back.error || "?") });
      const took2 = await h.orderReturned(user.id, myNick, o.id);
      await h.notify(o.tg, "shop", `\u0412\u0435\u0440\u043D\u0443\u043B\u0438 ${o.stars} \u2B50`, `${o.title}
\u041F\u0440\u0438\u0447\u0438\u043D\u0430: ${reason}${took2 ? "\n\u0417\u0430\u0431\u0440\u0430\u043B\u0438: " + took2 : ""}`);
      ctx.waitUntil(logRefund(env, h, o.tg, o.title, o.stars, o.id, took2, reason, meAct));
      ctx.waitUntil(dm(env.BOT_TOKEN, url.host, o.tg, `\u21A9\uFE0F <b>\u0412\u0435\u0440\u043D\u0443\u043B\u0438 ${o.stars} \u2B50</b> \u0437\u0430 \xAB${esc(o.title)}\xBB
\u041F\u0440\u0438\u0447\u0438\u043D\u0430: ${esc(reason)}${took2 ? `
\u0417\u0430\u0431\u0440\u0430\u043B\u0438: ${esc(took2)}` : ""}`));
      return json({ ok: true, took: took2 });
    }
    case "admin/delete": {
      if (!can(role, "danger") || !body) return deny();
      const target = id(body.id), reason = String(body.reason || "").trim().slice(0, 200);
      if (reason.length < 3) return json({ ok: false, error: "bad_reason" });
      const r = await h.adminDelete(user.id, myNick, target, reason);
      if (r.ok) {
        ctx.waitUntil(logDelete(env, h, target, r.nick, reason, meAct));
        ctx.waitUntil(dm(env.BOT_TOKEN, url.host, target, `\u{1F5D1} <b>\u0422\u0432\u043E\u0439 \u0430\u043A\u043A\u0430\u0443\u043D\u0442 Clutch Faceit \u0443\u0434\u0430\u043B\u0451\u043D</b>
\u041F\u0440\u0438\u0447\u0438\u043D\u0430: ${esc(reason)}`));
      }
      return json(r);
    }
    case "admin/clan": {
      if (!can(role, "edit") || !body) return deny();
      const reason = String(body.reason || "").trim().slice(0, 200);
      if (reason.length < 3) return json({ ok: false, error: "bad_reason" });
      const r = await h.clanAdmin(user.id, myNick, id(body.id), String(body.act), body.v, reason);
      if (r.ok) ctx.waitUntil(logClan(env, h, r.clan, r.text, reason, meAct));
      return json(r);
    }
    case "admin/log":
      if (!can(role, "log")) return deny();
      return json({ ok: true, log: await h.logs() });
    /* ---------- statistics ---------- */
    case "admin/stats":
      if (!can(role, "stats")) return deny();
      return json({ ok: true, ...await h.adminStats(Number(url.searchParams.get("days") || 7)) });
    /* ---------- promo codes ---------- */
    case "admin/promos":
      if (!can(role, "promo")) return deny();
      return json({ ok: true, promos: await h.promoList() });
    case "admin/promo/uses":
      if (!can(role, "promo")) return deny();
      return json({ ok: true, uses: await h.promoUses(id(url.searchParams.get("id"))) });
    case "admin/promo/create": {
      if (!can(role, "promo") || !body) return deny();
      const r = await h.promoCreate(user.id, myNick, body);
      if (r.ok) {
        const p = r.promo;
        ctx.waitUntil(logPromo(env, h, "create", p.code, meAct, p.rewards.map((x) => rewardText(x, ncText)), p.max ? String(p.max) : "\u0431\u0435\u0437 \u043B\u0438\u043C\u0438\u0442\u0430", p.until ? "\u0434\u043E " + msk(p.until) : "\u0431\u0435\u0441\u0441\u0440\u043E\u0447\u043D\u043E"));
      }
      return json(r);
    }
    case "admin/promo/set": {
      if (!can(role, "promo") || !body) return deny();
      const action = String(body.action);
      if (!["on", "off", "delete"].includes(action)) return json({ ok: false, error: "bad_action" });
      const r = await h.promoSet(user.id, myNick, id(body.id), action);
      if (r.ok) ctx.waitUntil(logPromo(env, h, action, r.code, meAct));
      return json(r);
    }
    /* ---------- airdrops ---------- */
    case "admin/drops":
      if (!can(role, "promo")) return deny();
      return json({ ok: true, drops: await h.dropList(), hub: !!await h.getSetting("hub_chat") });
    case "admin/drop/uses":
      if (!can(role, "promo")) return deny();
      return json({ ok: true, uses: await h.dropUses(id(url.searchParams.get("id"))) });
    case "admin/drop/create": {
      if (!can(role, "promo") || !body) return deny();
      const r = await h.dropCreate(user.id, myNick, body);
      if (!r.ok) return json(r);
      const d = r.drop;
      let sent;
      try {
        sent = await postDrop(env, h, url.origin, d);
      } catch (e) {
        console.error("airdrop post failed", String(e));
        sent = { ok: false, error: "send", info: "\u0440\u043E\u043B\u0438\u043A \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0441\u044F" };
      }
      if (!sent.ok) {
        await h.dropFail(d.id);
        return json(sent);
      }
      await h.dropPosted(user.id, myNick, d.id, sent.chat, sent.msg);
      ctx.waitUntil(logDrop(env, h, "create", d, meAct, d.rewards.map((x) => rewardText(x, ncText)), tgLink(sent.chat, sent.msg)));
      return json({ ok: true, id: d.id });
    }
    case "admin/drop/stop": {
      if (!can(role, "promo") || !body) return deny();
      const r = await h.dropStop(user.id, myNick, id(body.id));
      if (r.ok) {
        const d = r.drop;
        ctx.waitUntil(logDrop(env, h, "stop", d, meAct, d.rewards.map((x) => rewardText(x, ncText)), d.msg ? tgLink(d.chat, d.msg) : ""));
      }
      return json(r);
    }
    /* ---------- player economy ---------- */
    case "admin/econ":
      if (!can(role, "economy")) return deny();
      return json(await h.adminEcon(id(url.searchParams.get("id"))));
    case "admin/econ/give": {
      if (!can(role, "economy") || !body) return deny();
      const target = id(body.id), reason = String(body.reason || "").trim().slice(0, 200);
      if (reason.length < 3) return json({ ok: false, error: "bad_reason" });
      const r = await h.adminGive(user.id, myNick, target, body.reward, reason);
      if (r.ok) {
        ctx.waitUntil(logEcon(env, h, target, true, r.text, reason, meAct));
        ctx.waitUntil(dm(env.BOT_TOKEN, url.host, target, `<blockquote>${em("gift")} <b>\u041F\u041E\u0414\u0410\u0420\u041E\u041A \u041E\u0422 \u0410\u0414\u041C\u0418\u041D\u0418\u0421\u0422\u0420\u0410\u0426\u0418\u0418</b></blockquote>
${esc(r.text)}

${em("right")} \u041F\u0440\u0438\u0447\u0438\u043D\u0430: ${esc(reason)}`, { text: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch", icon: "game" }));
      }
      return json(r);
    }
    case "admin/econ/take": {
      if (!can(role, "economy") || !body) return deny();
      const target = id(body.id), reason = String(body.reason || "").trim().slice(0, 200);
      if (reason.length < 3) return json({ ok: false, error: "bad_reason" });
      const r = await h.adminTake(user.id, myNick, target, { t: body.t, n: body.n, ci: body.ci, id: body.item }, reason);
      if (r.ok) ctx.waitUntil(logEcon(env, h, target, false, r.text, reason, meAct));
      return json(r);
    }
    /* ---------- test mode: bots in parties and lobbies ---------- */
    case "admin/livebots":
      if (!body) return json({ ok: true, on: await h.liveBotsOn() });
      if (!can(role, "settings") && !can(role, "economy")) return deny();
      await h.liveBotsSet(!!body.on);
      return json({ ok: true, on: await h.liveBotsOn() });
    /* ---------- project settings ---------- */
    case "admin/cfg":
      if (!can(role, "settings")) return deny();
      if (!body) return json({ ok: true, ...await h.getEconCfg() });
      {
        const reset = body.reset === true;
        const r = await h.setEconCfg(reset ? null : body.cfg, user.id, myNick);
        if (r.ok) ctx.waitUntil(logCfg(env, h, r.changes, meAct, reset));
        return json(r.ok ? { ok: true, cfg: r.cfg, changes: r.changes } : r);
      }
    case "admin/week/test":
      if (!can(role, "settings") || !body) return deny();
      return json(await h.weekTest(user.id));
    /* ---------- team voice in Discord ---------- */
    case "admin/voice":
      if (!can(role, "settings")) return deny();
      if (body) {
        const r = await h.voiceSet({ ...typeof body.mode === "string" ? { mode: body.mode } : {}, ...typeof body.guild === "string" ? { guild: body.guild } : {} });
        if (!r.ok) return json(r);
        if (typeof body.mode === "string") await h.logAction(user.id, myNick, "voice", null, body.mode);
      }
      return json({ ok: true, ...await h.voiceInfo() });
    /* ---------- newcomers in Discord ---------- */
    case "admin/hello":
      if (!can(role, "settings")) return deny();
      if (body) {
        await h.helloSet(!!body.on);
        await h.logAction(user.id, myNick, "hello", null, body.on ? "on" : "off");
      }
      return json({ ok: true, ...await h.helloInfo() });
    case "admin/hello/test":
      if (!can(role, "settings") || !body) return deny();
      return json(await h.helloTest(user.id));
    case "admin/voice/test":
      if (!can(role, "settings") || !body) return deny();
      return json(await h.voiceTest(user.id));
    case "admin/broadcast": {
      if (!can(role, "broadcast")) return deny();
      if (!body) return json({ ok: true, last: await h.bcastLast() });
      const text = String(body.text || "").trim().slice(0, 2e3);
      if (text.length < 5) return json({ ok: false, error: "empty" });
      const { count } = await h.bcastNew(text, url.host, myNick);
      await h.logAction(user.id, myNick, "broadcast", null, `${count} \u043F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u0435\u0439 \xB7 ${text.slice(0, 120)}`);
      ctx.waitUntil(logBroadcast(env, h, meAct, count, text));
      return json({ ok: true, count });
    }
  }
  return json({ ok: false, error: "not_found" }, 404);
}
__name(handleAdmin, "handleAdmin");
var ncText = /* @__PURE__ */ __name((id) => ncById(id)?.name ?? id, "ncText");

// src/anticheat.ts
var MIN = 6e4;
var CK = { answer: 15 * MIN, warn: 5 * MIN, link: 15 * MIN, ping: 5 * MIN, long: 40 * MIN, end: 120 * MIN, poll: 15e3, clean: 7 * 864e5 };
var CHECK_WHY = { rep: "\u0416\u0430\u043B\u043E\u0431\u044B \u043D\u0430 \u0447\u0438\u0442\u044B (\u043F. 2.3)", stat: "\u041F\u043E\u0434\u043E\u0437\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430", sus: "\u041F\u043E\u0434\u043E\u0437\u0440\u0435\u043D\u0438\u0435 \u0430\u043D\u0442\u0438\u0447\u0438\u0442\u0430", plan: "\u041F\u043B\u0430\u043D\u043E\u0432\u0430\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430" };
var checkBanText = /* @__PURE__ */ __name((id) => `\u041E\u0442\u043A\u0430\u0437 \u043E\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 #${id} (\u043F. 2.5)`, "checkBanText");
var isCheckBan = /* @__PURE__ */ __name((reason) => /^Отказ от проверки #\d+/.test(reason), "isCheckBan");
function checkStep(c) {
  switch (c.st) {
    case "hold":
      return { what: "start", at: c.due };
    case "seen":
      return c.warned ? { what: "miss", at: c.due } : { what: "warn", at: c.due - CK.warn };
    case "later":
      return { what: "time", at: c.due };
    case "ready":
      return c.warned ? { what: "nolink", at: c.due } : { what: "ping", at: c.ready + CK.ping };
    case "call":
      return c.warned ? { what: "end", at: c.callAt + CK.end } : { what: "long", at: c.callAt + CK.long };
    default:
      return null;
  }
}
__name(checkStep, "checkStep");
var hhmm = /* @__PURE__ */ __name((ts) => mskFull(ts).slice(11), "hhmm");
var day = /* @__PURE__ */ __name((ts) => mskFull(ts).slice(0, 5), "day");
var q = /* @__PURE__ */ __name((t) => `<blockquote>${t}</blockquote>
`, "q");
var VERDICT = { clean: "\u0447\u0438\u0441\u0442\u043E", cheat: "\u0447\u0438\u0442\u044B", ban: "\u0437\u0430\u0431\u0430\u043D\u0435\u043D \u0432\u0440\u0443\u0447\u043D\u0443\u044E", void: "\u043D\u0435 \u0441\u043E\u0441\u0442\u043E\u044F\u043B\u0430\u0441\u044C" };
async function acTopic(env, h, fresh = false) {
  if (fresh) await h.setSetting("staff_checks", null);
  const have = await staffTopic(h, "checks");
  if (have) return have;
  const chat2 = await h.getSetting("staff_chat"), token = env.BOT_TOKEN;
  if (!chat2 || !token) return null;
  const lock = "actopic:" + chat2 + ":" + Math.floor(Date.now() / 3e4);
  if (!await h.once(lock)) {
    for (let i = 0; i < 12; i++) {
      await new Promise((r) => setTimeout(r, 400));
      const t2 = await staffTopic(h, "checks");
      if (t2) return t2;
    }
    return null;
  }
  const T = STAFF_TOPICS.find((x) => x.kind === "checks");
  const icons = await botApi(token, "getForumTopicIconStickers", {}), bare2 = /* @__PURE__ */ __name((s) => (s || "").replace(/\uFE0F/g, ""), "bare");
  const icon = T.icons.map((w) => (icons.result || []).find((x) => bare2(x.emoji) === bare2(w))?.custom_emoji_id).find(Boolean);
  const made = await botApi(token, "createForumTopic", { chat_id: chat2, name: T.name, ...icon ? { icon_custom_emoji_id: icon } : {} });
  if (!made.ok) {
    console.warn("check topic", made.description);
    const own3 = Number(await h.getSetting("owner_id") || 0);
    if (own3 && await h.once("actopicfail:" + (/* @__PURE__ */ new Date()).toISOString().slice(0, 13))) await h.notify(own3, "ticket", "\u0411\u043E\u0442 \u043D\u0435 \u0441\u043C\u043E\u0433 \u0441\u043E\u0437\u0434\u0430\u0442\u044C \u0442\u0435\u043C\u0443 \xAB\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0438\xBB", `\u041F\u0440\u043E\u0432\u0435\u0440\u044C, \u0447\u0442\u043E \u0431\u043E\u0442 \u0430\u0434\u043C\u0438\u043D \u0441\u0442\u0430\u0444\u0444-\u0433\u0440\u0443\u043F\u043F\u044B \u0441 \u043F\u0440\u0430\u0432\u043E\u043C \xAB\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0442\u0435\u043C\u0430\u043C\u0438\xBB. Telegram \u043E\u0442\u0432\u0435\u0442\u0438\u043B: ${made.description || "?"}`);
    return null;
  }
  const t = { chat: chat2, topic: made.result.message_thread_id };
  await h.setSetting("staff_checks", String(t.topic));
  await botApi(token, "sendMessage", { chat_id: chat2, message_thread_id: t.topic, parse_mode: "HTML", text: helpText() });
  return t;
}
__name(acTopic, "acTopic");
var helpText = /* @__PURE__ */ __name(() => q("\u{1F6E1} <b>\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u0430\u043D\u0442\u0438\u0447\u0438\u0442\u0430</b>") + "\u0421\u044E\u0434\u0430 \u043F\u0440\u0438\u0445\u043E\u0434\u044F\u0442 \u0436\u0430\u043B\u043E\u0431\u044B \u043D\u0430 \u0447\u0438\u0442\u044B, \u043F\u043E\u0434\u043E\u0437\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u0438 \u0432\u0441\u0435 \u0432\u044B\u0437\u043E\u0432\u044B.\n\n<b>\u0412\u044B\u0437\u0432\u0430\u0442\u044C \u0438\u0433\u0440\u043E\u043A\u0430:</b> \u043A\u043D\u043E\u043F\u043A\u0430 \u043F\u043E\u0434 \u0436\u0430\u043B\u043E\u0431\u043E\u0439, \xAB\u0412\u044B\u0437\u0432\u0430\u0442\u044C \u043D\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443\xBB \u0432 \u0430\u0434\u043C\u0438\u043D\u043A\u0435 \u0438\u043B\u0438 <code>/check \u043D\u0438\u043A</code> \u043F\u0440\u044F\u043C\u043E \u0437\u0434\u0435\u0441\u044C.\n<b>\u041A\u043E\u0433\u0434\u0430 \u0438\u0433\u0440\u043E\u043A \u0433\u043E\u0442\u043E\u0432:</b> Telegram \u2192 \xAB\u0417\u0432\u043E\u043D\u043A\u0438\xBB \u2192 \xAB\u041D\u043E\u0432\u044B\u0439 \u0437\u0432\u043E\u043D\u043E\u043A\xBB \u2192 \u0441\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u0437\u0432\u043E\u043D\u043E\u043A. \u041E\u0442\u0432\u0435\u0442\u044C \u044D\u0442\u043E\u0439 \u0441\u0441\u044B\u043B\u043A\u043E\u0439 \u043D\u0430 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0443 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438, \u0438\u0433\u0440\u043E\u043A \u043F\u043E\u043B\u0443\u0447\u0438\u0442 \u043A\u043D\u043E\u043F\u043A\u0443 \xAB\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C\u0441\u044F\xBB.\n<b>\u041D\u0430\u043F\u0438\u0441\u0430\u0442\u044C \u0438\u0433\u0440\u043E\u043A\u0443:</b> \u043E\u0442\u0432\u0435\u0442\u044C \u043D\u0430 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0443 \u043E\u0431\u044B\u0447\u043D\u044B\u043C \u0442\u0435\u043A\u0441\u0442\u043E\u043C, \u0431\u043E\u0442 \u043F\u0435\u0440\u0435\u0434\u0430\u0441\u0442. \u0415\u0433\u043E \u043E\u0442\u0432\u0435\u0442\u044B \u043F\u0440\u0438\u0434\u0443\u0442 \u0441\u044E\u0434\u0430 \u0436\u0435.\n<b>\u0427\u0438\u0442\u044B:</b> \u043D\u0430\u0436\u043C\u0438 \xAB\u0427\u0438\u0442\u044B\xBB \u0438 \u043F\u0440\u0438\u0448\u043B\u0438 \u0434\u043E\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E \u043E\u0442\u0432\u0435\u0442\u043E\u043C, \u043F\u043E\u0442\u043E\u043C \u0432\u044B\u0431\u0435\u0440\u0438 \u043F\u0443\u043D\u043A\u0442 \u043F\u0440\u0430\u0432\u0438\u043B.\n\n\u041D\u0435 \u043F\u0440\u043E\u0441\u0438\u0442\u0435 \u043F\u0430\u0440\u043E\u043B\u0438, \u043A\u043E\u0434\u044B \u0438\u0437 \u0421\u041C\u0421 \u0438 \u0443\u0434\u0430\u043B\u0451\u043D\u043D\u044B\u0439 \u0434\u043E\u0441\u0442\u0443\u043F. \u041F\u0435\u0440\u0435\u043F\u0438\u0441\u043A\u0438 \u0438\u0433\u0440\u043E\u043A\u0430 \u043D\u0435 \u0447\u0438\u0442\u0430\u0435\u043C: \u0432 Telegram \u0441\u043C\u043E\u0442\u0440\u0438\u043C \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E\u0434\u043F\u0438\u0441\u043A\u0438 \u0438 \u043F\u043E\u0438\u0441\u043A \u043F\u043E \u0441\u043B\u043E\u0432\u0443 \xAB\u0447\u0438\u0442\xBB.", "helpText");
async function acSend(env, h, html, kb, opt = {}) {
  let t = await acTopic(env, h);
  for (let go = 0; t && go < 2; go++) {
    const re2 = opt.reply || (opt.c && opt.kind !== "card" && opt.c.chat === t.chat ? opt.c.msg : 0);
    const body = { chat_id: t.chat, message_thread_id: t.topic, text: html, parse_mode: "HTML", link_preview_options: { is_disabled: true }, ...kb ? { reply_markup: { inline_keyboard: kb } } : {}, ...re2 ? { reply_parameters: { message_id: re2, allow_sending_without_reply: true } } : {} };
    const after = opt.kind === "card" && opt.c ? "chk:" + opt.c.id : "";
    let r = await lineUp(env, h, t.chat, "sendMessage", body, after);
    if (!r.ok && /thread not found|TOPIC_DELETED|TOPIC_ID_INVALID/i.test(r.description || "")) {
      t = await acTopic(env, h, true);
      continue;
    }
    if (!r.ok) r = await lineUp(env, h, t.chat, "sendMessage", { ...body, text: plainHtml(html) }, after);
    if (!r.ok) {
      console.warn("check message refused", r.description);
      return null;
    }
    const id = r.result?.message_id ?? 0;
    if (id && opt.c) await h.checkMsg(t.chat, id, opt.c.id, opt.kind || "note");
    return id;
  }
  return null;
}
__name(acSend, "acSend");
async function react(env, chat2, msg) {
  await botApi(env.BOT_TOKEN, "setMessageReaction", { chat_id: chat2, message_id: msg, reaction: [{ type: "emoji", emoji: "\u{1F44D}" }] });
}
__name(react, "react");
function dossier(d) {
  const rows = [
    `\u{1F464} ${personLink(d.nick, d.tg, d.user)} \xB7 <code>${d.tg}</code>`,
    `\u{1F3AE} WalkerX ID <code>${esc(d.gid)}</code> \xB7 ${d.device === "pc" ? "\u{1F4BB} \u041F\u041A" : "\u{1F4F1} \u0442\u0435\u043B\u0435\u0444\u043E\u043D"}`,
    `${em("elo")} ${d.played < 10 ? `\u041A\u0430\u043B\u0438\u0431\u0440\u043E\u0432\u043A\u0430 ${d.played}/10` : `<b>${d.elo}</b> ELO \xB7 \u043C\u0430\u0442\u0447\u0435\u0439 ${d.played}`} \xB7 K/D <b>${d.kd}</b> \xB7 AVG <b>${d.avg}</b> \xB7 \u043F\u043E\u0431\u0435\u0434 ${d.wr}%`,
    `\u{1F6A9} \u0416\u0430\u043B\u043E\u0431 \u043D\u0430 \u0447\u0438\u0442\u044B \u0437\u0430 7 \u0434\u043D\u0435\u0439: <b>${d.total}</b>${d.total ? ` (\u043E\u0442 ${d.people} ${plural(d.people, "\u0438\u0433\u0440\u043E\u043A\u0430", "\u0438\u0433\u0440\u043E\u043A\u043E\u0432", "\u0438\u0433\u0440\u043E\u043A\u043E\u0432")})` : ""}`
  ];
  rows.push(d.past.length ? `\u{1F5C2} \u041F\u0440\u043E\u0448\u043B\u044B\u0435 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438: ${d.past.map((p) => `#${p.id} ${VERDICT[p.verdict] || "?"} (${day(p.at)})`).join(", ")}` : "\u{1F5C2} \u0420\u0430\u043D\u044C\u0448\u0435 \u043D\u0435 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u043B\u0438");
  if (d.mates.length) rows.push(`\u{1F465} \u0418\u0433\u0440\u0430\u043B \u0432 \u043F\u0430\u0442\u0438: ${d.mates.map((m) => `${personLink(m.nick, m.tg)} (${m.n})`).join(", ")}`);
  rows.push(`\u{1F4C5} \u0412 \u043F\u0440\u043E\u0435\u043A\u0442\u0435 \u0441 ${mskFull(d.created).slice(0, 10)}${d.warns || d.bans ? ` \xB7 \u0432\u0430\u0440\u043D\u043E\u0432 ${d.warns}, \u0431\u0430\u043D\u043E\u0432 ${d.bans}` : ""}`);
  return rows.join("\n");
}
__name(dossier, "dossier");
function plural(n, a, b, c) {
  const x = n % 10, y = n % 100;
  return x === 1 && y !== 11 ? a : x > 1 && x < 5 && (y < 10 || y > 20) ? b : c;
}
__name(plural, "plural");
function status(c) {
  const nodm = c.nodm ? "\n\u26A0\uFE0F \u0411\u043E\u0442 \u043D\u0435 \u0441\u043C\u043E\u0433 \u0435\u043C\u0443 \u043D\u0430\u043F\u0438\u0441\u0430\u0442\u044C, \u0432\u044B\u0437\u043E\u0432 \u0432\u0438\u0434\u0435\u043D \u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0438." : "";
  switch (c.st) {
    case "hold":
      return "\u23F8 <b>\u041E\u043D \u0441\u0435\u0439\u0447\u0430\u0441 \u0432 \u043C\u0430\u0442\u0447\u0435.</b> \u0412\u044B\u0437\u043E\u0432 \u0443\u0439\u0434\u0451\u0442 \u0441\u0440\u0430\u0437\u0443 \u043F\u043E\u0441\u043B\u0435 \u0438\u0433\u0440\u044B. \u041D\u0435 \u043F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0430\u0439 \u0435\u0433\u043E.";
    case "wait":
      return `\u{1F4E8} <b>\u0412\u044B\u0437\u043E\u0432 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D \u0432 ${hhmm(c.sent || c.at)}.</b> \u0418\u0433\u0440\u043E\u043A \u0435\u0433\u043E \u0435\u0449\u0451 \u043D\u0435 \u0432\u0438\u0434\u0435\u043B, 15 \u043C\u0438\u043D\u0443\u0442 \u043F\u043E\u0439\u0434\u0443\u0442, \u043A\u043E\u0433\u0434\u0430 \u0443\u0432\u0438\u0434\u0438\u0442.${nodm}`;
    case "seen":
      return `\u{1F440} <b>\u0423\u0432\u0438\u0434\u0435\u043B \u0432\u044B\u0437\u043E\u0432.</b> \u0414\u043E\u043B\u0436\u0435\u043D \u043E\u0442\u0432\u0435\u0442\u0438\u0442\u044C \u0434\u043E <b>${hhmm(c.due)}</b> \u041C\u0421\u041A.${c.later === 3 ? " \u041F\u0435\u0440\u0435\u043D\u043E\u0441 \u043D\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0451\u043D." : ""}`;
    case "later":
      return `\u{1F552} <b>\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043F\u0435\u0440\u0435\u043D\u0435\u0441\u0435\u043D\u0430 \u043D\u0430 ${hhmm(c.due)} \u041C\u0421\u041A.</b> \u041C\u0430\u0442\u0447\u0438 \u0435\u043C\u0443 \u0437\u0430\u043A\u0440\u044B\u0442\u044B.`;
    case "ready":
      return `\u2705 <b>\u0413\u043E\u0442\u043E\u0432 \u043A \u0437\u0432\u043E\u043D\u043A\u0443 \u0441 ${hhmm(c.ready)}.</b> \u041E\u0442\u0432\u0435\u0442\u044C \u043D\u0430 \u044D\u0442\u0443 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0443 \u0441\u0441\u044B\u043B\u043A\u043E\u0439 \u043D\u0430 \u0437\u0432\u043E\u043D\u043E\u043A \u0434\u043E <b>${hhmm(c.due)}</b> \u041C\u0421\u041A.${c.ban ? "\n\u0423\u0436\u0435 \u0443\u0445\u043E\u0434\u0438\u043B \u043E\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438, \u0441\u0435\u0439\u0447\u0430\u0441 \u0432 \u0431\u0430\u043D\u0435." : ""}`;
    case "call":
      return `\u{1F4DE} <b>\u0417\u0432\u043E\u043D\u043E\u043A \u0441 ${hhmm(c.callAt)}.</b> \u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u0442 ${personLink(c.takerNick, c.taker, c.takerUser)}.${c.joined ? ` \u0418\u0433\u0440\u043E\u043A \u043D\u0430\u0436\u0430\u043B \xAB\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C\u0441\u044F\xBB \u0432 ${hhmm(c.joined)}.` : ""}`;
    case "ref":
      return "\u{1F6AA} <b>\u041E\u0442\u043A\u0430\u0437 \u043E\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438.</b> \u0411\u0430\u043D \u0434\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438. \u041A\u043E\u0433\u0434\u0430 \u0438\u0433\u0440\u043E\u043A \u0437\u0430\u0445\u043E\u0447\u0435\u0442 \u0435\u0451 \u043F\u0440\u043E\u0439\u0442\u0438, \u0441\u044E\u0434\u0430 \u043F\u0440\u0438\u0434\u0451\u0442 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435.";
    default:
      return { clean: "\u2705 <b>\u0427\u0438\u0441\u0442\u043E.</b> \u041F\u043E\u0438\u0441\u043A \u043C\u0430\u0442\u0447\u0435\u0439 \u043E\u0442\u043A\u0440\u044B\u0442.", cheat: "\u26D4 <b>\u0427\u0438\u0442\u044B. \u0411\u0430\u043D \u043D\u0430\u0432\u0441\u0435\u0433\u0434\u0430.</b>", ban: "\u26D4 <b>\u0418\u0433\u0440\u043E\u043A\u0430 \u0437\u0430\u0431\u0430\u043D\u0438\u043B\u0438 \u0432\u0440\u0443\u0447\u043D\u0443\u044E.</b> \u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u0430.", void: "\u{1F6AB} <b>\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043D\u0435 \u0441\u043E\u0441\u0442\u043E\u044F\u043B\u0430\u0441\u044C.</b> \u041D\u0430\u043A\u0430\u0437\u0430\u043D\u0438\u044F \u043D\u0435\u0442." }[c.verdict || "void"] + (c.doneBy ? ` \xB7 ${esc(c.doneBy)}, ${hhmm(c.done)}` : "");
  }
}
__name(status, "status");
var cardHtml = /* @__PURE__ */ __name((c, d) => q(`\u{1F6E1} <b>\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 #${c.id} \xB7 ${esc(c.nick)}</b>`) + (d ? dossier({ ...d, past: d.past.filter((x) => x.id !== c.id) }) + "\n" : "") + `\u{1F4DD} \u041F\u0440\u0438\u0447\u0438\u043D\u0430: <b>${esc(CHECK_WHY[c.why] || CHECK_WHY.sus)}</b>${c.match ? ` \xB7 \u043C\u0430\u0442\u0447 #${c.match}` : ""}${c.note ? `
\u{1F4AC} ${esc(c.note)}` : ""}
\u{1F64B} \u0412\u044B\u0437\u0432\u0430\u043B: ${personLink(c.byNick, c.by, c.byUser)}

${status(c)}`, "cardHtml");
function cardKb(c) {
  const x = { text: "\u{1F6AB} \u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u0432\u044B\u0437\u043E\u0432", callback_data: `ck:q:x:${c.id}` };
  if (c.st === "call") return [[{ text: "\u2705 \u0427\u0438\u0441\u0442\u043E", callback_data: `ck:q:ok:${c.id}` }, { text: "\u26D4 \u0427\u0438\u0442\u044B", callback_data: `ck:bad:${c.id}` }], [{ text: "\u{1F6AA} \u0423\u0448\u0451\u043B \u0441 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438", callback_data: `ck:q:ref:${c.id}` }, x]];
  if (c.st === "ref") return [[{ text: "\u{1F6AB} \u0421\u043D\u044F\u0442\u044C \u0431\u0430\u043D \u0431\u0435\u0437 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438", callback_data: `ck:q:x:${c.id}` }]];
  return c.st === "done" ? [] : [[x]];
}
__name(cardKb, "cardKb");
async function sendCard(env, h, c) {
  return acSend(env, h, cardHtml(c, await h.checkCard(c.tg)), cardKb(c), { c, kind: "card" });
}
__name(sendCard, "sendCard");
async function refreshCard(env, h, c) {
  if (!c.msg || !c.chat) return;
  const body = { chat_id: c.chat, message_id: c.msg, text: cardHtml(c, await h.checkCard(c.tg)), parse_mode: "HTML", link_preview_options: { is_disabled: true }, reply_markup: { inline_keyboard: cardKb(c) } };
  const r = await botApi(env.BOT_TOKEN, "editMessageText", body), wait = waitAsked(r);
  if (wait) await h.tgPush(c.chat, "editMessageText", body, "", wait);
}
__name(refreshCard, "refreshCard");
async function tell(env, tg, html, kb) {
  const body = { chat_id: tg, text: html, parse_mode: "HTML", link_preview_options: { is_disabled: true }, ...kb ? { reply_markup: { inline_keyboard: kb } } : {} };
  let r = await botApi(env.BOT_TOKEN, "sendMessage", body);
  const wait = waitAsked(r);
  if (wait && wait <= 15) {
    await new Promise((x) => setTimeout(x, wait * 1e3 + 300));
    r = await botApi(env.BOT_TOKEN, "sendMessage", body);
  }
  if (!r.ok && !/blocked|deactivated|chat not found/i.test(r.description || "")) r = await botApi(env.BOT_TOKEN, "sendMessage", { ...body, text: plainHtml(html) });
  return !!r.ok;
}
__name(tell, "tell");
var openApp = /* @__PURE__ */ __name((host, text) => ({ text, web_app: { url: appUrl(host) } }), "openApp");
var SHOW = {
  mobile: ["\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430: \xAB\u041E \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435\xBB \u0438 \u0441\u043F\u0438\u0441\u043E\u043A \u0432\u0441\u0435\u0445 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0439", "\u0424\u0430\u0439\u043B\u044B: \xAB\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0438\xBB \u0438 \u043F\u0430\u043F\u043A\u0443 \u0438\u0433\u0440\u044B", "WalkerX: \u0432\u0435\u0440\u0441\u0438\u044E \u0438 \u0441\u0432\u043E\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C", "Telegram: \u043F\u043E\u0434\u043F\u0438\u0441\u043A\u0438 \u0438 \u043F\u043E\u0438\u0441\u043A \u043F\u043E \u0441\u043B\u043E\u0432\u0443 \xAB\u0447\u0438\u0442\xBB, \u043F\u0435\u0440\u0435\u043F\u0438\u0441\u043A\u0438 \u043D\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u043C"],
  pc: ["\u0414\u0438\u0441\u043F\u0435\u0442\u0447\u0435\u0440 \u0437\u0430\u0434\u0430\u0447: \u0447\u0442\u043E \u0437\u0430\u043F\u0443\u0449\u0435\u043D\u043E \u0438 \u0430\u0432\u0442\u043E\u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0443", "\u041F\u0440\u043E\u0432\u043E\u0434\u043D\u0438\u043A: \xAB\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0438\xBB, \u043A\u043E\u0440\u0437\u0438\u043D\u0443 \u0438 \u043F\u0430\u043F\u043A\u0443 \u0438\u0433\u0440\u044B", "WalkerX: \u0432\u0435\u0440\u0441\u0438\u044E \u0438 \u0441\u0432\u043E\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C", "Telegram: \u043F\u043E\u0434\u043F\u0438\u0441\u043A\u0438 \u0438 \u043F\u043E\u0438\u0441\u043A \u043F\u043E \u0441\u043B\u043E\u0432\u0443 \xAB\u0447\u0438\u0442\xBB, \u043F\u0435\u0440\u0435\u043F\u0438\u0441\u043A\u0438 \u043D\u0435 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u043C"]
};
var SAFE = "\u{1F512} \u0410\u043D\u0442\u0438\u0447\u0438\u0442 \u043D\u0438\u043A\u043E\u0433\u0434\u0430 \u043D\u0435 \u043F\u0440\u043E\u0441\u0438\u0442 \u043F\u0430\u0440\u043E\u043B\u044C, \u043A\u043E\u0434 \u0438\u0437 \u0421\u041C\u0421 \u0438 \u0443\u0434\u0430\u043B\u0451\u043D\u043D\u044B\u0439 \u0434\u043E\u0441\u0442\u0443\u043F. \u0415\u0441\u043B\u0438 \u043F\u0440\u043E\u0441\u044F\u0442, \u044D\u0442\u043E \u043C\u043E\u0448\u0435\u043D\u043D\u0438\u043A.";
async function callPlayer(env, h, c) {
  const host = await appHost(h);
  await h.notify(c.tg, "punish", "\u0422\u0435\u0431\u044F \u0432\u044B\u0437\u0432\u0430\u043B\u0438 \u043D\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443", `\u041F\u0440\u0438\u0447\u0438\u043D\u0430: ${CHECK_WHY[c.why] || CHECK_WHY.sus}. \u041E\u0442\u043A\u0440\u043E\u0439 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0438 \u043E\u0442\u0432\u0435\u0442\u044C \u0437\u0430 15 \u043C\u0438\u043D\u0443\u0442.`);
  const ok = await tell(
    env,
    c.tg,
    q(`${em("shield")} <b>\u0422\u0415\u0411\u042F \u0412\u042B\u0417\u0412\u0410\u041B\u0418 \u041D\u0410 \u041F\u0420\u041E\u0412\u0415\u0420\u041A\u0423</b>`) + `<b>\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 #${c.id}</b>${c.match ? ` \xB7 \u043C\u0430\u0442\u0447 #${c.match}` : ""}
${em("warn")} \u041F\u0440\u0438\u0447\u0438\u043D\u0430: <b>${esc(CHECK_WHY[c.why] || CHECK_WHY.sus)}</b>

\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0438\u0434\u0451\u0442 \u0432 \u0437\u0432\u043E\u043D\u043A\u0435 Telegram \u0441 \u043F\u043E\u043A\u0430\u0437\u043E\u043C \u044D\u043A\u0440\u0430\u043D\u0430, \u043C\u0438\u043D\u0443\u0442 \u0434\u0435\u0441\u044F\u0442\u044C. \u041F\u043E\u0438\u0441\u043A \u043C\u0430\u0442\u0447\u0435\u0439 \u0437\u0430\u043A\u0440\u044B\u0442, \u043F\u043E\u043A\u0430 \u043E\u043D\u0430 \u043D\u0435 \u0437\u0430\u043A\u043E\u043D\u0447\u0438\u0442\u0441\u044F.

${em("timer")} \u041E\u0442\u0432\u0435\u0442\u044C \u0437\u0430 <b>15 \u043C\u0438\u043D\u0443\u0442</b>. \u041E\u0442\u043A\u0430\u0437 \u0438\u043B\u0438 \u0438\u0433\u043D\u043E\u0440 = \u0431\u0430\u043D \u0434\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 (\u043F. 2.5).
\u0414\u043E \u043A\u043E\u043D\u0446\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u043D\u0435 \u0443\u0434\u0430\u043B\u044F\u0439 \u0444\u0430\u0439\u043B\u044B \u0438 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F.

${SAFE}`,
    [[{ text: "\u2705 \u042F \u0433\u043E\u0442\u043E\u0432", callback_data: `cp:ok:${c.id}` }], [{ text: "\u{1F552} \u041D\u0435 \u043C\u043E\u0433\u0443 \u0441\u0435\u0439\u0447\u0430\u0441", callback_data: `cp:late:${c.id}` }, openApp(host, "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch")]]
  );
  if (!ok) {
    const n = await h.checkSet(c.id, [c.st], { nodm: 1 });
    if (n) await refreshCard(env, h, n);
  }
}
__name(callPlayer, "callPlayer");
async function postCall(env, h, c) {
  await pubCheck(env, h, "\u{1F6E1} <b>\u0412\u044B\u0437\u043E\u0432 \u043D\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443</b>", c, { nick: c.byNick, tg: c.by, user: c.byUser }, `\u{1F4DD} <b>\u041F\u0440\u0438\u0447\u0438\u043D\u0430:</b> ${esc(CHECK_WHY[c.why] || CHECK_WHY.sus)}
\u23F3 <b>\u041F\u043E\u0438\u0441\u043A \u043C\u0430\u0442\u0447\u0435\u0439:</b> \u0437\u0430\u043A\u0440\u044B\u0442 \u0434\u043E \u043A\u043E\u043D\u0446\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438`);
}
__name(postCall, "postCall");
async function startCheck(env, h, p) {
  if (!await acTopic(env, h)) return { ok: false, error: "ck_group" };
  const r = await h.checkNew({ by: p.by.id, byNick: p.byNick, byUser: p.by.username || "", byRole: p.byRole, tg: p.tg, why: p.why, note: (p.note || "").trim(), match: p.match || null });
  if (!r.ok) return r;
  const c = r.c;
  await sendCard(env, h, c);
  const cur = await h.checkGet(c.id) || c;
  if (cur.st === "wait") {
    await callPlayer(env, h, cur);
    await postCall(env, h, cur);
  }
  const faced = await h.checkFaced(p.by.id, p.tg);
  await logCheck(env, h, "\u{1F6E1} <b>\u0412\u044B\u0437\u043E\u0432 \u043D\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443</b>", cur, { nick: p.byNick, tg: p.by.id, user: p.by.username }, `\u{1F4DD} <b>\u041F\u0440\u0438\u0447\u0438\u043D\u0430:</b> ${esc(CHECK_WHY[cur.why])}${cur.note ? " \xB7 " + esc(cur.note) : ""}${faced ? `
\u26A0\uFE0F \u041F\u0440\u043E\u0432\u0435\u0440\u044F\u044E\u0449\u0438\u0439 \u0438\u0433\u0440\u0430\u043B \u043F\u0440\u043E\u0442\u0438\u0432 \u043D\u0435\u0433\u043E \u0432 \u043C\u0430\u0442\u0447\u0435 #${faced}` : ""}`);
  return { ok: true, c: cur };
}
__name(startCheck, "startCheck");
var CHECK_ERR = {
  no_player: "\u0418\u0433\u0440\u043E\u043A \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D",
  self: "\u0421\u0435\u0431\u044F \u0432\u044B\u0437\u0432\u0430\u0442\u044C \u043D\u0435\u043B\u044C\u0437\u044F",
  ck_staff: "\u0421\u0442\u0430\u0444\u0444 \u0432\u044B\u0437\u044B\u0432\u0430\u0435\u0442 \u0430\u0434\u043C\u0438\u043D, \u0430\u0434\u043C\u0438\u043D\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u0432\u043B\u0430\u0434\u0435\u043B\u0435\u0446",
  ck_active: "\u042D\u0442\u043E\u0442 \u0438\u0433\u0440\u043E\u043A \u0443\u0436\u0435 \u0432\u044B\u0437\u0432\u0430\u043D",
  ck_banned: "\u0418\u0433\u0440\u043E\u043A \u0438 \u0442\u0430\u043A \u0432 \u0431\u0430\u043D\u0435",
  ck_clean: "\u0415\u0433\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u043B\u0438 \u043C\u0435\u043D\u044C\u0448\u0435 \u043D\u0435\u0434\u0435\u043B\u0438 \u043D\u0430\u0437\u0430\u0434, \u043D\u043E\u0432\u044B\u0445 \u0436\u0430\u043B\u043E\u0431 \u043D\u0435\u0442. \u0412\u044B\u0437\u0432\u0430\u0442\u044C \u043C\u043E\u0436\u0435\u0442 \u0430\u0434\u043C\u0438\u043D",
  ck_group: "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438 \u0441\u0442\u0430\u0444\u0444-\u0433\u0440\u0443\u043F\u043F\u0443: \u043D\u0430\u043F\u0438\u0448\u0438 \u0432 \u043D\u0435\u0439 /staff",
  ck_state: "\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0443\u0436\u0435 \u0432 \u0434\u0440\u0443\u0433\u043E\u043C \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0438",
  ck_admin: "\u042D\u0442\u043E \u043C\u043E\u0436\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0430\u0434\u043C\u0438\u043D"
};
async function seenCheck(env, h, tg) {
  const c = await h.checkOf(tg);
  if (!c || c.st !== "wait") return c;
  const n = await h.checkSet(c.id, ["wait"], { st: "seen", seen: Date.now(), due: Date.now() + CK.answer, warned: 0 });
  if (n) await refreshCard(env, h, n);
  return n ?? c;
}
__name(seenCheck, "seenCheck");
async function readyCheck(env, h, tg) {
  const c = await h.checkOf(tg), now = Date.now();
  if (!c) return null;
  const n = await h.checkSet(c.id, ["wait", "seen", "later", "ref"], { st: "ready", seen: c.seen || now, ready: now, due: now + CK.link, warned: 0 });
  if (!n) return c.st === "ready" || c.st === "call" ? c : null;
  await refreshCard(env, h, n);
  const list = c.st === "ref" || !n.by ? await h.checkPeople() : [{ tg: n.taker || n.by, nick: n.takerNick || n.byNick }];
  await acSend(env, h, `${list.map((p) => personLink(p.nick, p.tg)).join(", ")}${list.length ? ", " : ""}<b>${esc(n.nick)} \u0433\u043E\u0442\u043E\u0432 \u043A \u0437\u0432\u043E\u043D\u043A\u0443.</b>
\u0421\u043E\u0437\u0434\u0430\u0439 \u0441\u0441\u044B\u043B\u043A\u0443: Telegram \u2192 \xAB\u0417\u0432\u043E\u043D\u043A\u0438\xBB \u2192 \xAB\u041D\u043E\u0432\u044B\u0439 \u0437\u0432\u043E\u043D\u043E\u043A\xBB \u2192 \u0441\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u0437\u0432\u043E\u043D\u043E\u043A. \u041E\u0442\u0432\u0435\u0442\u044C \u0435\u044E \u043D\u0430 \u044D\u0442\u043E \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435 \u0434\u043E <b>${hhmm(n.due)}</b> \u041C\u0421\u041A.` + (c.st === "ref" ? `
\u{1F6AA} \u041E\u043D \u0443\u0448\u0451\u043B \u043E\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 ${mskFull(c.seen || c.at).slice(0, 16)}, \u043C\u043E\u0433 \u043F\u043E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u0442\u0435\u043B\u0435\u0444\u043E\u043D.` : ""), void 0, { c: n });
  for (const p of list) await h.notify(p.tg, "ticket", `${n.nick} \u0433\u043E\u0442\u043E\u0432 \u043A \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0435`, "\u041A\u0438\u043D\u044C \u0441\u0441\u044B\u043B\u043A\u0443 \u043D\u0430 \u0437\u0432\u043E\u043D\u043E\u043A \u0432 \u0442\u0435\u043C\u0443 \xAB\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0438\xBB.");
  await tell(env, tg, q(`${em("yes")} <b>\u0416\u0414\u0401\u041C \u0410\u041D\u0422\u0418\u0427\u0418\u0422</b>`) + `\u0421\u0435\u0439\u0447\u0430\u0441 \u043F\u0440\u0438\u0434\u0451\u0442 \u043A\u043D\u043E\u043F\u043A\u0430 \xAB\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C\u0441\u044F\xBB \u043A \u0437\u0432\u043E\u043D\u043A\u0443. \u041E\u0431\u044B\u0447\u043D\u043E \u044D\u0442\u043E \u043F\u0430\u0440\u0430 \u043C\u0438\u043D\u0443\u0442.

<b>\u0412 \u0437\u0432\u043E\u043D\u043A\u0435:</b> \u0432\u043A\u043B\u044E\u0447\u0438 \u043F\u043E\u043A\u0430\u0437 \u044D\u043A\u0440\u0430\u043D\u0430 (\u043A\u043D\u043E\u043F\u043A\u0430 \u043A\u0430\u043C\u0435\u0440\u044B \u2192 \xAB\u042D\u043A\u0440\u0430\u043D \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430\xBB) \u0438 \u043F\u043E\u043A\u0430\u0436\u0438:
${SHOW[n.device === "pc" ? "pc" : "mobile"].map((x, i) => `${i + 1}. ${x}`).join("\n")}

\u0415\u0441\u043B\u0438 \u043D\u0430\u0434\u043E \u0447\u0442\u043E-\u0442\u043E \u0441\u043A\u0430\u0437\u0430\u0442\u044C \u0430\u043D\u0442\u0438\u0447\u0438\u0442\u0443, \u043F\u0440\u043E\u0441\u0442\u043E \u043D\u0430\u043F\u0438\u0448\u0438 \u0441\u044E\u0434\u0430.`);
  return n;
}
__name(readyCheck, "readyCheck");
async function askLater(env, h, tg, min) {
  const c = await h.checkOf(tg);
  if (!c || !["wait", "seen"].includes(c.st)) return { ok: false, error: "ck_state" };
  if (c.later) return { ok: false, error: c.later === 1 ? "ck_asked" : "ck_once" };
  if (![30, 60, 120].includes(min)) return { ok: false, error: "bad_min" };
  const now = Date.now(), n = await h.checkSet(c.id, [c.st], { st: "seen", later: 1, ask: min, ...c.st === "wait" ? { seen: now, due: now + CK.answer, warned: 0 } : {} });
  if (!n) return { ok: false, error: "ck_state" };
  await refreshCard(env, h, n);
  await acSend(env, h, `\u{1F552} <b>${esc(n.nick)} \u043F\u0440\u043E\u0441\u0438\u0442 \u043F\u0435\u0440\u0435\u043D\u0435\u0441\u0442\u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443 \u043D\u0430 ${minText(min)}</b>, \u0434\u043E ${hhmm(now + min * MIN)} \u041C\u0421\u041A.
${n.by ? personLink(n.byNick, n.by, n.byUser) + ", \u0440" : "\u0420"}\u0435\u0448\u0430\u0439 \u0434\u043E ${hhmm(n.due)}: \u043F\u043E\u043A\u0430 \u043C\u043E\u043B\u0447\u0438\u0448\u044C, \u0435\u0433\u043E 15 \u043C\u0438\u043D\u0443\u0442 \u0438\u0434\u0443\u0442.`, [[{ text: "\u2705 \u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u044C", callback_data: `ck:lok:${n.id}` }, { text: "\u274C \u041D\u0435\u043B\u044C\u0437\u044F", callback_data: `ck:lno:${n.id}` }]], { c: n });
  return { ok: true };
}
__name(askLater, "askLater");
var minText = /* @__PURE__ */ __name((m) => m < 60 ? m + " \u043C\u0438\u043D\u0443\u0442" : m === 60 ? "1 \u0447\u0430\u0441" : m / 60 + " \u0447\u0430\u0441\u0430", "minText");
async function joinCheck(env, h, tg) {
  const c = await h.checkOf(tg);
  if (!c || c.st !== "call" || c.joined) return;
  const n = await h.checkSet(c.id, ["call"], { joined: Date.now() });
  if (n) await refreshCard(env, h, n);
}
__name(joinCheck, "joinCheck");
async function linkCheck(env, h, c, link, by, nick) {
  const now = Date.now(), n = await h.checkSet(c.id, ["ready", "call"], { st: "call", link, callAt: now, warned: 0, due: now + CK.end, joined: 0, taker: by.id, takerNick: nick, takerUser: by.username || "" });
  if (!n) return null;
  await refreshCard(env, h, n);
  await h.notify(n.tg, "punish", "\u0410\u043D\u0442\u0438\u0447\u0438\u0442 \u0436\u0434\u0451\u0442 \u0442\u0435\u0431\u044F \u0432 \u0437\u0432\u043E\u043D\u043A\u0435", "\u041E\u0442\u043A\u0440\u043E\u0439 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0438 \u043D\u0430\u0436\u043C\u0438 \xAB\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C\u0441\u044F\xBB.");
  await tell(env, n.tg, q(`\u{1F4DE} <b>\u0410\u041D\u0422\u0418\u0427\u0418\u0422 \u0416\u0414\u0401\u0422 \u0412 \u0417\u0412\u041E\u041D\u041A\u0415</b>`) + `\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0430\u0439\u0441\u044F \u0438 \u0441\u0440\u0430\u0437\u0443 \u0432\u043A\u043B\u044E\u0447\u0438 \u043F\u043E\u043A\u0430\u0437 \u044D\u043A\u0440\u0430\u043D\u0430: \u043A\u043D\u043E\u043F\u043A\u0430 \u043A\u0430\u043C\u0435\u0440\u044B \u2192 \xAB\u042D\u043A\u0440\u0430\u043D \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430\xBB.
\u0412\u044B\u0439\u0442\u0438 \u0434\u043E \u043A\u043E\u043D\u0446\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u043D\u0435\u043B\u044C\u0437\u044F, \u044D\u0442\u043E \u043E\u0442\u043A\u0430\u0437 (\u043F. 2.5).

${SAFE}`, [[{ text: "\u{1F4DE} \u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C\u0441\u044F", url: link }], [openApp(await appHost(h), "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch")]]);
  return n;
}
__name(linkCheck, "linkCheck");
async function refuse(env, h, c, by, byId, byNick, why) {
  const again = !!c.ban, r = await h.checkRefuse(c.id, byId, byNick);
  if (!r) return false;
  await refreshCard(env, h, r.c);
  if (!again) await logPunish(env, h, r.p, by, void 0, `\u{1F6E1} \u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 #${c.id}: ${why}`);
  await h.notify(c.tg, "punish", "\u0411\u0430\u043D \u0434\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438", `${why}. \u0427\u0442\u043E\u0431\u044B \u0441\u043D\u044F\u0442\u044C \u0431\u0430\u043D, \u043E\u0442\u043A\u0440\u043E\u0439 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0438 \u043F\u0440\u043E\u0439\u0434\u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443.`);
  await tell(env, c.tg, q(`${em("ban")} <b>\u0411\u0410\u041D \u0414\u041E \u041F\u0420\u041E\u0412\u0415\u0420\u041A\u0418</b>`) + `${esc(why)}: \u043F\u043E \u043F\u0440\u0430\u0432\u0438\u043B\u0443 2.5 \u044D\u0442\u043E \u043E\u0442\u043A\u0430\u0437.

\u0411\u0430\u043D \u0441\u043D\u0438\u043C\u0435\u0442\u0441\u044F, \u043A\u0430\u043A \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u0440\u043E\u0439\u0434\u0451\u0448\u044C \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443. \u041A\u043E\u0433\u0434\u0430 \u0431\u0443\u0434\u0435\u0448\u044C \u0433\u043E\u0442\u043E\u0432 \u043A \u0437\u0432\u043E\u043D\u043A\u0443, \u043D\u0430\u0436\u043C\u0438 \u043A\u043D\u043E\u043F\u043A\u0443.`, [[{ text: "\u2705 \u041F\u0440\u043E\u0439\u0442\u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443", callback_data: `cp:ok:${c.id}` }], [openApp(await appHost(h), "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch")]]);
  return true;
}
__name(refuse, "refuse");
async function clean(env, h, c, by, nick) {
  const n = await h.checkDone(c.id, ["call"], "clean", by.id, nick);
  if (!n) return false;
  await refreshCard(env, h, n);
  await logCheck(env, h, "\u2705 <b>\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u0430</b>", n, { nick, tg: by.id, user: by.username }, "\u{1F50E} <b>\u0418\u0442\u043E\u0433:</b> \u0447\u0438\u0441\u0442\u043E");
  await pubCheck(env, h, "\u2705 <b>\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u0430</b>", n, { nick, tg: by.id, user: by.username }, `\u{1F50E} <b>\u0418\u0442\u043E\u0433:</b> \u0447\u0438\u0441\u0442\u043E, \u043D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u0439 \u043D\u0435\u0442${c.ban ? "\n\u{1F513} \u0411\u0430\u043D \u0434\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u0441\u043D\u044F\u0442" : ""}`);
  await h.notify(n.tg, "role", "\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u0430", "\u041D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u0439 \u043D\u0435\u0442, \u043F\u043E\u0438\u0441\u043A \u043C\u0430\u0442\u0447\u0435\u0439 \u0441\u043D\u043E\u0432\u0430 \u043E\u0442\u043A\u0440\u044B\u0442.");
  await dm(env.BOT_TOKEN, await appHost(h), n.tg, q(`${em("yes")} <b>\u041F\u0420\u041E\u0412\u0415\u0420\u041A\u0410 \u041F\u0420\u041E\u0419\u0414\u0415\u041D\u0410</b>`) + `\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 #${n.id} \u0437\u0430\u043A\u0440\u044B\u0442\u0430, \u043D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u0439 \u043D\u0435\u0442. \u041F\u043E\u0438\u0441\u043A \u043C\u0430\u0442\u0447\u0435\u0439 \u0441\u043D\u043E\u0432\u0430 \u043E\u0442\u043A\u0440\u044B\u0442.
\u0421\u043F\u0430\u0441\u0438\u0431\u043E, \u0447\u0442\u043E \u0438\u0433\u0440\u0430\u0435\u0448\u044C \u0447\u0435\u0441\u0442\u043D\u043E.`, { text: "\u0418\u0433\u0440\u0430\u0442\u044C", icon: "game" });
  return true;
}
__name(clean, "clean");
async function cancel(env, h, c, by, nick, why) {
  const n = await h.checkDone(c.id, [c.st], "void", by?.id ?? 0, nick);
  if (!n) return false;
  await refreshCard(env, h, n);
  await logCheck(env, h, "\u{1F6AB} <b>\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043E\u0442\u043C\u0435\u043D\u0435\u043D\u0430</b>", n, by ? { nick, tg: by.id, user: by.username } : nick, `\u{1F4DD} ${esc(why)}`);
  if (c.st === "hold") return true;
  await pubCheck(env, h, "\u{1F6AB} <b>\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043E\u0442\u043C\u0435\u043D\u0435\u043D\u0430</b>", n, by ? { nick, tg: by.id, user: by.username } : nick, `${by ? "" : `\u{1F4DD} <b>\u041F\u0440\u0438\u0447\u0438\u043D\u0430:</b> ${esc(why)}
`}\u{1F50E} <b>\u0418\u0442\u043E\u0433:</b> \u0431\u0435\u0437 \u043D\u0430\u043A\u0430\u0437\u0430\u043D\u0438\u044F${c.ban ? ", \u0431\u0430\u043D \u0434\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u0441\u043D\u044F\u0442" : ""}`);
  await h.notify(n.tg, "role", "\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043E\u0442\u043C\u0435\u043D\u0435\u043D\u0430", "\u041F\u043E\u0438\u0441\u043A \u043C\u0430\u0442\u0447\u0435\u0439 \u0441\u043D\u043E\u0432\u0430 \u043E\u0442\u043A\u0440\u044B\u0442.");
  await dm(env.BOT_TOKEN, await appHost(h), n.tg, q(`${em("yes")} <b>\u041F\u0420\u041E\u0412\u0415\u0420\u041A\u0410 \u041E\u0422\u041C\u0415\u041D\u0415\u041D\u0410</b>`) + `${by ? "\u0410\u043D\u0442\u0438\u0447\u0438\u0442 \u043E\u0442\u043C\u0435\u043D\u0438\u043B" : "\u0410\u043D\u0442\u0438\u0447\u0438\u0442 \u043D\u0435 \u0432\u044B\u0448\u0435\u043B \u043D\u0430 \u0441\u0432\u044F\u0437\u044C, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u043E\u0442\u043C\u0435\u043D\u044F\u0435\u043C"} \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443 #${n.id}. \u041F\u043E\u0438\u0441\u043A \u043C\u0430\u0442\u0447\u0435\u0439 \u0441\u043D\u043E\u0432\u0430 \u043E\u0442\u043A\u0440\u044B\u0442.`, { text: "\u0418\u0433\u0440\u0430\u0442\u044C", icon: "game" });
  return true;
}
__name(cancel, "cancel");
async function cancelCheck(env, h, id, by, nick, role) {
  const c = await h.checkGet(id);
  if (!c || c.st === "done") return "ck_state";
  if (role === "anticheat" && (c.st === "ref" || c.st === "call" && c.taker !== by.id)) return "ck_admin";
  return await cancel(env, h, c, by, nick, c.st === "ref" ? "\u0411\u0430\u043D \u0441\u043D\u044F\u0442 \u0431\u0435\u0437 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438" : "\u0412\u044B\u0437\u043E\u0432 \u043E\u0442\u043C\u0435\u043D\u0451\u043D") ? "" : "ck_state";
}
__name(cancelCheck, "cancelCheck");
var CHEAT_RULE = { cheat: ["\u26D4 \u0427\u0438\u0442\u044B \xB7 2.3", "\u0427\u0438\u0442\u044B (\u043F. 2.3)"], emu: ["\u{1F5A5} \u042D\u043C\u0443\u043B\u044F\u0442\u043E\u0440 \xB7 2.2", "\u042D\u043C\u0443\u043B\u044F\u0442\u043E\u0440 (\u043F. 2.2)"], root: ["\u{1F513} \u0420\u0443\u0442-\u043F\u0440\u0430\u0432\u0430 \xB7 2.6", "\u0420\u0443\u0442-\u043F\u0440\u0430\u0432\u0430 (\u043F. 2.6)"] };
async function cheater(env, h, c, rule, by, nick) {
  const why = CHEAT_RULE[rule]?.[1];
  if (!why || !await h.checkDone(c.id, ["call"], "cheat", by.id, nick)) return false;
  const act = { nick, tg: by.id, user: by.username }, reason = `${why}, \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 #${c.id}`, host = await appHost(h);
  const p = await h.punish(by.id, nick, c.tg, "ban", null, reason, true);
  const n = await h.checkGet(c.id);
  await refreshCard(env, h, n);
  const back = await h.checkRefund(c.tg), card = await h.checkCard(c.tg), authors = await h.repAuthors(c.tg);
  const people = new Set(back.map((x) => x.tg)).size, sum = back.reduce((a, x) => a + x.sum, 0);
  const gave = people ? `
\u21A9\uFE0F \u0412\u0435\u0440\u043D\u0443\u043B\u0438 ELO \u0442\u0435\u043C, \u043A\u0442\u043E \u0435\u043C\u0443 \u043F\u0440\u043E\u0438\u0433\u0440\u0430\u043B: ${sum} (${people} ${plural(people, "\u0438\u0433\u0440\u043E\u043A\u0443", "\u0438\u0433\u0440\u043E\u043A\u0430\u043C", "\u0438\u0433\u0440\u043E\u043A\u0430\u043C")})` : "";
  if (p.ok) await logPunish(env, h, p.p, act, void 0, `\u{1F6E1} \u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 #${c.id}${c.proof ? ` \xB7 <a href="${esc(c.proof)}">\u0434\u043E\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E</a>` : ""}${gave}`, `\u{1F6E1} \u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 #${c.id}${gave}`);
  await tell(env, c.tg, q(`${em("ban")} <b>\u0410\u041A\u041A\u0410\u0423\u041D\u0422 \u0417\u0410\u0411\u041B\u041E\u041A\u0418\u0420\u041E\u0412\u0410\u041D</b>`) + `\u041F\u0440\u0438\u0447\u0438\u043D\u0430: <b>${esc(reason)}</b>
\u0421\u0440\u043E\u043A: <b>\u043D\u0430\u0432\u0441\u0435\u0433\u0434\u0430</b>

\u041D\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u0435\u043D? \u041D\u0430\u043F\u0438\u0448\u0438 \u0432 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0443: \xAB\u0415\u0449\u0451\xBB \u2192 \xAB\u041F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430\xBB.`, [[openApp(host, "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch")]]);
  await h.notify(c.tg, "punish", "\u0411\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0430", `\u041F\u0440\u0438\u0447\u0438\u043D\u0430: ${reason}
\u0421\u0440\u043E\u043A: \u043D\u0430\u0432\u0441\u0435\u0433\u0434\u0430`);
  await acSend(env, h, `\u26D4 <b>${esc(c.nick)} \u0437\u0430\u0431\u0430\u043D\u0435\u043D:</b> ${esc(why)}
${people ? `\u21A9\uFE0F \u0422\u0435\u043C, \u043A\u0442\u043E \u043F\u0440\u043E\u0438\u0433\u0440\u0430\u043B \u0435\u043C\u0443 \u0437\u0430 7 \u0434\u043D\u0435\u0439, \u0432\u0435\u0440\u043D\u0443\u043B\u043E\u0441\u044C ELO: ${sum} (${people} ${plural(people, "\u0438\u0433\u0440\u043E\u043A\u0443", "\u0438\u0433\u0440\u043E\u043A\u0430\u043C", "\u0438\u0433\u0440\u043E\u043A\u0430\u043C")}).` : "\u0417\u0430 7 \u0434\u043D\u0435\u0439 \u043D\u0438\u043A\u0442\u043E \u043D\u0435 \u0442\u0435\u0440\u044F\u043B \u0438\u0437-\u0437\u0430 \u043D\u0435\u0433\u043E ELO."}` + (card?.mates.length ? "\n\u{1F465} \u0421 \u043A\u0435\u043C \u043E\u043D \u0438\u0433\u0440\u0430\u043B \u0432 \u043F\u0430\u0442\u0438 (\u043F. 2.4), \u0438\u0445 \u0442\u043E\u0436\u0435 \u043C\u043E\u0436\u043D\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C:" : ""), card?.mates.length ? card.mates.map((m) => [{ text: `\u{1F6E1} ${m.nick} \xB7 \u0432\u043C\u0435\u0441\u0442\u0435 ${m.n}`, callback_data: `ck:new:${m.tg}:sus` }]) : void 0, { c: n });
  for (const x of back.slice(0, 60)) {
    const lg = x.lg ? " QUAL" : "", list = x.matches.slice(0, 3).map((m) => "#" + m).join(", ") + (x.matches.length > 3 ? " \u0438 \u0434\u0440\u0443\u0433\u0438\u0435" : "");
    await h.notify(x.tg, "elo", x.cal ? "\u0427\u0438\u0442\u0435\u0440 \u0437\u0430\u0431\u0430\u043D\u0435\u043D, \u0440\u0435\u0439\u0442\u0438\u043D\u0433 \u0432\u0435\u0440\u043D\u0443\u043B\u0441\u044F" : `+${x.sum} ELO${lg}: \u0447\u0438\u0442\u0435\u0440 \u0437\u0430\u0431\u0430\u043D\u0435\u043D`, `${c.nick} \u0438\u0433\u0440\u0430\u043B \u043F\u0440\u043E\u0442\u0438\u0432 \u0442\u0435\u0431\u044F \u0441 \u043D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u0435\u043C (\u043C\u0430\u0442\u0447 ${list}). \u041F\u043E\u0442\u0435\u0440\u044F\u043D\u043D\u044B\u0439 \u0440\u0435\u0439\u0442\u0438\u043D\u0433 \u0432\u0435\u0440\u043D\u0443\u043B\u0441\u044F.`);
    if (back.length <= 25) await dm(env.BOT_TOKEN, host, x.tg, q(`${em("shield")} <b>\u0427\u0418\u0422\u0415\u0420 \u0417\u0410\u0411\u0410\u041D\u0415\u041D</b>`) + `<b>${esc(c.nick)}</b> \u0438\u0433\u0440\u0430\u043B \u043F\u0440\u043E\u0442\u0438\u0432 \u0442\u0435\u0431\u044F \u0441 \u043D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u0435\u043C, \u043C\u0430\u0442\u0447 ${list}.
${x.cal ? "\u041F\u043E\u0442\u0435\u0440\u044F\u043D\u043D\u044B\u0439 \u0440\u0435\u0439\u0442\u0438\u043D\u0433 \u0432\u0435\u0440\u043D\u0443\u043B\u0441\u044F." : `\u0412\u0435\u0440\u043D\u0443\u043B\u0438 \u0442\u0435\u0431\u0435 <b>+${x.sum} ELO${lg}</b>.`}`, { text: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch", icon: "game" });
  }
  for (const a of authors.slice(0, 40)) if (!back.some((x) => x.tg === a)) await h.notify(a, "ticket", `\u0422\u0432\u043E\u044F \u0436\u0430\u043B\u043E\u0431\u0430 \u043F\u043E\u043C\u043E\u0433\u043B\u0430: ${c.nick} \u0437\u0430\u0431\u0430\u043D\u0435\u043D`, why + ". \u0421\u043F\u0430\u0441\u0438\u0431\u043E, \u0447\u0442\u043E \u0441\u043B\u0435\u0434\u0438\u0448\u044C \u0437\u0430 \u0447\u0435\u0441\u0442\u043D\u043E\u0439 \u0438\u0433\u0440\u043E\u0439.");
  return true;
}
__name(cheater, "cheater");
var repKb = /* @__PURE__ */ __name((tg, why, match) => [[{ text: "\u{1F6E1} \u0412\u044B\u0437\u0432\u0430\u0442\u044C \u043D\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443", callback_data: `ck:new:${tg}:${why}:${match || 0}` }], [{ text: "\u{1F44C} \u041D\u0435 \u043F\u043E\u0445\u043E\u0436\u0435 \u043D\u0430 \u0447\u0438\u0442\u044B", callback_data: `ck:rno:${tg}` }]], "repKb");
async function postComplaint(env, h, r, from) {
  const d = await h.checkCard(r.tg), c = await h.checkOf(r.tg);
  if (!d) return false;
  const hot = r.people >= 3;
  const id = await acSend(env, h, q(`${hot ? "\u203C\uFE0F" : "\u{1F6A9}"} <b>\u0416\u0430\u043B\u043E\u0431\u0430 \u043D\u0430 \u0447\u0438\u0442\u044B \xB7 ${esc(d.nick)}</b>`) + (hot ? `<b>\u0423\u0436\u0435 ${r.people} ${plural(r.people, "\u0438\u0433\u0440\u043E\u043A", "\u0438\u0433\u0440\u043E\u043A\u0430", "\u0438\u0433\u0440\u043E\u043A\u043E\u0432")} \u0437\u0430 7 \u0434\u043D\u0435\u0439.</b>
` : "") + `\u041E\u0442: ${personLink(from.nick, from.tg, from.user)} \xB7 \u043C\u0430\u0442\u0447 #${r.match}${r.note ? `
\u{1F4AC} ${esc(r.note)}` : ""}

${dossier(d)}` + (c ? `

\u{1F6E1} \u0423\u0436\u0435 \u0432\u044B\u0437\u0432\u0430\u043D, \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 #${c.id}.` : ""), c || d.banned ? void 0 : repKb(r.tg, "rep", r.match), c ? { c } : {});
  if (hot && !c) for (const p of await h.checkPeople()) await h.notify(p.tg, "ticket", `\u041D\u0430 ${d.nick} \u0436\u0430\u043B\u0443\u044E\u0442\u0441\u044F: ${r.people} \u0437\u0430 \u043D\u0435\u0434\u0435\u043B\u044E`, "\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0438 \u0442\u0435\u043C\u0443 \xAB\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0438\xBB \u0432 \u0441\u0442\u0430\u0444\u0444-\u0433\u0440\u0443\u043F\u043F\u0435.");
  return id !== null;
}
__name(postComplaint, "postComplaint");
async function postSignal(env, h, tg, text, match) {
  const d = await h.checkCard(tg);
  if (d && await h.getSetting("staff_chat")) await acSend(env, h, q(`\u{1F4C8} <b>\u041F\u043E\u0434\u043E\u0437\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \xB7 ${esc(d.nick)}</b>`) + `${esc(text)}

${dossier(d)}`, repKb(tg, "stat", match));
}
__name(postSignal, "postSignal");
var ASK = { ok: ["\u0422\u043E\u0447\u043D\u043E \u0447\u0438\u0441\u0442\u043E? \u0415\u043C\u0443 \u0441\u043D\u043E\u0432\u0430 \u043E\u0442\u043A\u0440\u043E\u0435\u0442\u0441\u044F \u043F\u043E\u0438\u0441\u043A", "\u2705 \u0414\u0430, \u0447\u0438\u0441\u0442\u043E"], ref: ["\u0422\u043E\u0447\u043D\u043E \u0443\u0448\u0451\u043B? \u0411\u0443\u0434\u0435\u0442 \u0431\u0430\u043D \u0434\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438", "\u{1F6AA} \u0414\u0430, \u0431\u0430\u043D \u0434\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438"], x: ["\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u0431\u0435\u0437 \u043D\u0430\u043A\u0430\u0437\u0430\u043D\u0438\u044F?", "\u{1F6AB} \u0414\u0430, \u043E\u0442\u043C\u0435\u043D\u0438\u0442\u044C"] };
async function onCheckButton(env, h, cb) {
  const token = env.BOT_TOKEN, answer = /* @__PURE__ */ __name((text = "", alert = false) => botApi(token, "answerCallbackQuery", { callback_query_id: cb.id, text, show_alert: alert }), "answer");
  const [, act, a1, a2, a3] = String(cb.data).split(":");
  const role = await roleFor(env, h, cb.from.id);
  if (!can(role, "check")) {
    await answer("\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u0432\u0435\u0434\u0451\u0442 Anti-Cheat. \u0420\u043E\u043B\u044C \u0432\u044B\u0434\u0430\u0451\u0442 \u0430\u0434\u043C\u0438\u043D \u0432 \u0430\u0434\u043C\u0438\u043D-\u043F\u0430\u043D\u0435\u043B\u0438.", true);
    return;
  }
  const me = await h.reporter(cb.from), nick = me ? me.nick : cb.from.username || cb.from.first_name || String(cb.from.id);
  const markup = /* @__PURE__ */ __name((kb) => cb.message ? botApi(token, "editMessageReplyMarkup", { chat_id: cb.message.chat.id, message_id: cb.message.message_id, reply_markup: { inline_keyboard: kb } }) : Promise.resolve(null), "markup");
  const stamp = /* @__PURE__ */ __name((t) => markup([[{ text: t.slice(0, 60), callback_data: "noop" }]]), "stamp");
  if (act === "new") {
    const r = await startCheck(env, h, { by: cb.from, byNick: nick, byRole: role, tg: Number(a1), why: a2, match: Number(a3) || null });
    if (!r.ok) {
      await answer(CHECK_ERR[r.error] || "\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C", true);
      return;
    }
    await answer(r.c.st === "hold" ? "\u041E\u043D \u0441\u0435\u0439\u0447\u0430\u0441 \u0432 \u043C\u0430\u0442\u0447\u0435. \u0412\u044B\u0437\u043E\u0432 \u0443\u0439\u0434\u0451\u0442 \u0441\u0440\u0430\u0437\u0443 \u043F\u043E\u0441\u043B\u0435 \u0438\u0433\u0440\u044B" : "\u0412\u044B\u0437\u043E\u0432 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D");
    await stamp(`\u{1F6E1} \u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 #${r.c.id} \xB7 ${nick}`);
    return;
  }
  if (act === "rno") {
    const n = await h.repClose(Number(a1));
    await answer(n ? "\u0416\u0430\u043B\u043E\u0431\u044B \u0437\u0430\u043A\u0440\u044B\u0442\u044B" : "\u0423\u0436\u0435 \u0437\u0430\u043A\u0440\u044B\u0442\u043E");
    await stamp(`\u{1F44C} \u041D\u0435 \u043F\u043E\u0445\u043E\u0436\u0435 \u043D\u0430 \u0447\u0438\u0442\u044B \xB7 ${nick}`);
    return;
  }
  const id = Number(act === "q" ? a2 : a1), c = Number.isSafeInteger(id) ? await h.checkGet(id) : null;
  if (!c) {
    await answer("\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430", true);
    return;
  }
  if (c.st === "done") {
    await answer("\u042D\u0442\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0443\u0436\u0435 \u0437\u0430\u043A\u0440\u044B\u0442\u0430", true);
    await refreshCard(env, h, c);
    return;
  }
  if (c.st === "call" && c.taker && c.taker !== cb.from.id && role === "anticheat") {
    await answer(`\u042D\u0442\u0443 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443 \u0432\u0435\u0434\u0451\u0442 ${c.takerNick}`, true);
    return;
  }
  if (c.st === "ref" && role === "anticheat") {
    await answer("\u0411\u0430\u043D \u0437\u0430 \u043E\u0442\u043A\u0430\u0437 \u0441\u043D\u0438\u043C\u0430\u0435\u0442 \u0430\u0434\u043C\u0438\u043D. \u0418\u043B\u0438 \u043F\u0443\u0441\u0442\u044C \u0438\u0433\u0440\u043E\u043A \u043F\u0440\u043E\u0439\u0434\u0451\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443.", true);
    return;
  }
  const old = /* @__PURE__ */ __name(() => answer("\u0423\u0436\u0435 \u0432 \u0434\u0440\u0443\u0433\u043E\u043C \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0438, \u0441\u043C\u043E\u0442\u0440\u0438 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0443", true), "old");
  switch (act) {
    case "q": {
      const w = ASK[a1];
      if (!w) return;
      await answer(w[0]);
      await markup([[{ text: w[1], callback_data: `ck:${a1}:${id}` }], [{ text: "\u21A9\uFE0F \u041D\u0430\u0437\u0430\u0434", callback_data: `ck:b:${id}` }]]);
      return;
    }
    case "b":
      await answer();
      await markup(cardKb(c));
      return;
    case "ok":
      if (await clean(env, h, c, cb.from, nick)) await answer("\u0427\u0438\u0441\u0442\u043E. \u0418\u0433\u0440\u043E\u043A\u0443 \u043E\u0442\u043A\u0440\u044B\u0442 \u043F\u043E\u0438\u0441\u043A");
      else await old();
      return;
    case "ref":
      if (c.st === "call" && await refuse(env, h, c, { nick, tg: cb.from.id, user: cb.from.username }, cb.from.id, nick, "\u0423\u0448\u0451\u043B \u0441 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438")) await answer("\u0411\u0430\u043D \u0434\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438");
      else await old();
      return;
    case "x":
      if (await cancel(env, h, c, cb.from, nick, c.st === "ref" ? "\u0411\u0430\u043D \u0441\u043D\u044F\u0442 \u0431\u0435\u0437 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438" : "\u0412\u044B\u0437\u043E\u0432 \u043E\u0442\u043C\u0435\u043D\u0451\u043D")) await answer("\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043E\u0442\u043C\u0435\u043D\u0435\u043D\u0430");
      else await old();
      return;
    case "lok":
    case "lno": {
      if (c.later !== 1 || c.st !== "seen") {
        await answer("\u0423\u0436\u0435 \u0440\u0435\u0448\u0435\u043D\u043E");
        await stamp("\u0423\u0436\u0435 \u0440\u0435\u0448\u0435\u043D\u043E");
        return;
      }
      const yes = act === "lok", n = await h.checkSet(id, ["seen"], yes ? { st: "later", later: 2, due: Date.now() + c.ask * MIN, warned: 0 } : { later: 3 });
      if (!n) {
        await old();
        return;
      }
      await answer(yes ? "\u041F\u0435\u0440\u0435\u043D\u0435\u0441\u0435\u043D\u043E" : "\u041D\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u043E");
      await stamp(yes ? `\u2705 \u041F\u0435\u0440\u0435\u043D\u0451\u0441 \u043D\u0430 ${hhmm(n.due)} \xB7 ${nick}` : `\u274C \u041D\u0435\u043B\u044C\u0437\u044F \xB7 ${nick}`);
      await refreshCard(env, h, n);
      await tell(env, c.tg, yes ? `${em("timer")} <b>\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0443 \u043F\u0435\u0440\u0435\u043D\u0435\u0441\u043B\u0438 \u043D\u0430 ${hhmm(n.due)} \u041C\u0421\u041A.</b>
\u041A \u044D\u0442\u043E\u043C\u0443 \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u0431\u0443\u0434\u044C \u043E\u043D\u043B\u0430\u0439\u043D. \u0414\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u043F\u043E\u0438\u0441\u043A \u043C\u0430\u0442\u0447\u0435\u0439 \u0437\u0430\u043A\u0440\u044B\u0442. \u041E\u0441\u0432\u043E\u0431\u043E\u0434\u0438\u0448\u044C\u0441\u044F \u0440\u0430\u043D\u044C\u0448\u0435, \u0436\u043C\u0438 \xAB\u042F \u0433\u043E\u0442\u043E\u0432\xBB.` : `${em("no")} <b>\u041F\u0435\u0440\u0435\u043D\u0435\u0441\u0442\u0438 \u043D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u0441\u044F.</b>
\u041E\u0442\u0432\u0435\u0442\u044C \u0434\u043E ${hhmm(n.due)} \u041C\u0421\u041A, \u0438\u043D\u0430\u0447\u0435 \u0431\u0443\u0434\u0435\u0442 \u0431\u0430\u043D \u0434\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438.`, [[{ text: "\u2705 \u042F \u0433\u043E\u0442\u043E\u0432", callback_data: `cp:ok:${id}` }]]);
      return;
    }
    case "bad":
      if (c.st !== "call") {
        await old();
        return;
      }
      await answer("\u041F\u0440\u0438\u0448\u043B\u0438 \u0434\u043E\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E");
      await acSend(env, h, `\u{1F4CE} <b>\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 #${id}: \u043D\u0443\u0436\u043D\u043E \u0434\u043E\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E.</b>
\u041E\u0442\u0432\u0435\u0442\u044C \u043D\u0430 \u044D\u0442\u043E \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435 \u0441\u043A\u0440\u0438\u043D\u043E\u043C, \u0444\u043E\u0442\u043E \u0438\u043B\u0438 \u0437\u0430\u043F\u0438\u0441\u044C\u044E. \u041F\u043E\u0441\u043B\u0435 \u044D\u0442\u043E\u0433\u043E \u0432\u044B\u0431\u0435\u0440\u0435\u0448\u044C \u043F\u0443\u043D\u043A\u0442 \u043F\u0440\u0430\u0432\u0438\u043B \u0438 \u0431\u0430\u043D \u0443\u0439\u0434\u0451\u0442.`, void 0, { c, kind: "proof" });
      return;
    case "ban":
      if (!c.proof) {
        await answer("\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u0440\u0438\u0448\u043B\u0438 \u0434\u043E\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E \u043E\u0442\u0432\u0435\u0442\u043E\u043C", true);
        return;
      }
      if (!CHEAT_RULE[a2]) return;
      await answer("\u0411\u0430\u043D\u0438\u043C\u2026");
      await stamp(`\u26D4 ${CHEAT_RULE[a2][1]} \xB7 ${nick}`);
      if (!await cheater(env, h, c, a2, cb.from, nick)) await acSend(env, h, "\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C: \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0443\u0436\u0435 \u0432 \u0434\u0440\u0443\u0433\u043E\u043C \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0438.", void 0, { c });
      return;
  }
}
__name(onCheckButton, "onCheckButton");
async function onPlayerButton(env, h, cb) {
  const token = env.BOT_TOKEN, answer = /* @__PURE__ */ __name((text = "", alert = false) => botApi(token, "answerCallbackQuery", { callback_query_id: cb.id, text, show_alert: alert }), "answer");
  const [, act, ids, arg] = String(cb.data).split(":"), c = await h.checkOf(cb.from.id);
  const drop = /* @__PURE__ */ __name(() => cb.message ? botApi(token, "editMessageReplyMarkup", { chat_id: cb.message.chat.id, message_id: cb.message.message_id, reply_markup: { inline_keyboard: [] } }) : Promise.resolve(null), "drop");
  if (!c || c.id !== Number(ids) || c.st === "hold") {
    await answer("\u042D\u0442\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0443\u0436\u0435 \u0437\u0430\u043A\u0440\u044B\u0442\u0430");
    await drop();
    return;
  }
  if (act === "ok") {
    if (c.st === "ready" || c.st === "call") {
      await answer(c.st === "call" ? "\u0410\u043D\u0442\u0438\u0447\u0438\u0442 \u0443\u0436\u0435 \u0436\u0434\u0451\u0442 \u0432 \u0437\u0432\u043E\u043D\u043A\u0435" : "\u0416\u0434\u0451\u043C \u0441\u0441\u044B\u043B\u043A\u0443 \u043E\u0442 \u0430\u043D\u0442\u0438\u0447\u0438\u0442\u0430");
      return;
    }
    await answer("\u041F\u0440\u0438\u043D\u044F\u0442\u043E, \u0436\u0434\u0451\u043C \u0430\u043D\u0442\u0438\u0447\u0438\u0442");
    await drop();
    await readyCheck(env, h, cb.from.id);
    return;
  }
  const cur = await seenCheck(env, h, cb.from.id) || c;
  if (act === "late") {
    if (cur.later || cur.st !== "seen") {
      await answer(cur.later === 1 ? "\u0422\u044B \u0443\u0436\u0435 \u043F\u043E\u043F\u0440\u043E\u0441\u0438\u043B, \u0436\u0434\u0438 \u043E\u0442\u0432\u0435\u0442\u0430" : "\u041F\u0435\u0440\u0435\u043D\u0435\u0441\u0442\u0438 \u043C\u043E\u0436\u043D\u043E \u0442\u043E\u043B\u044C\u043A\u043E \u043E\u0434\u0438\u043D \u0440\u0430\u0437", true);
      return;
    }
    await answer();
    await tell(env, cb.from.id, `\u{1F552} <b>\u041D\u0430 \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u043F\u0435\u0440\u0435\u043D\u0435\u0441\u0442\u0438?</b>
\u041F\u0440\u043E\u0441\u0438\u0442\u044C \u043C\u043E\u0436\u043D\u043E \u043E\u0434\u0438\u043D \u0440\u0430\u0437, \u0440\u0435\u0448\u0430\u0435\u0442 \u0430\u043D\u0442\u0438\u0447\u0438\u0442. \u0414\u043E \u043E\u0442\u0432\u0435\u0442\u0430 15 \u043C\u0438\u043D\u0443\u0442 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0430\u044E\u0442 \u0438\u0434\u0442\u0438.`, [[30, 60, 120].map((m) => ({ text: minText(m), callback_data: `cp:t:${c.id}:${m}` }))]);
    return;
  }
  if (act === "t") {
    const r = await askLater(env, h, cb.from.id, Number(arg));
    if (!r.ok) {
      await answer(r.error === "ck_asked" ? "\u0422\u044B \u0443\u0436\u0435 \u043F\u043E\u043F\u0440\u043E\u0441\u0438\u043B, \u0436\u0434\u0438 \u043E\u0442\u0432\u0435\u0442\u0430" : "\u041F\u0435\u0440\u0435\u043D\u0435\u0441\u0442\u0438 \u0443\u0436\u0435 \u043D\u0435\u043B\u044C\u0437\u044F", true);
      await drop();
      return;
    }
    await answer("\u041F\u0435\u0440\u0435\u0434\u0430\u043B\u0438 \u0430\u043D\u0442\u0438\u0447\u0438\u0442\u0443");
    await drop();
    await tell(env, cb.from.id, "\u041F\u0435\u0440\u0435\u0434\u0430\u043B\u0438 \u0430\u043D\u0442\u0438\u0447\u0438\u0442\u0443, \u043E\u0442\u0432\u0435\u0442 \u043F\u0440\u0438\u0434\u0451\u0442 \u0441\u044E\u0434\u0430. \u0415\u0441\u043B\u0438 \u043F\u0435\u0440\u0435\u0434\u0443\u043C\u0430\u0435\u0448\u044C, \u0436\u043C\u0438 \xAB\u042F \u0433\u043E\u0442\u043E\u0432\xBB.", [[{ text: "\u2705 \u042F \u0433\u043E\u0442\u043E\u0432", callback_data: `cp:ok:${c.id}` }]]);
  }
}
__name(onPlayerButton, "onPlayerButton");
var media = /* @__PURE__ */ __name((m) => !!(m.photo || m.video || m.document || m.animation || m.video_note), "media");
var CALL = /https?:\/\/t\.me\/(?:call\/[\w-]+|[\w+-]+\?(?:videochat|voicechat|livestream)(?:=[\w-]+)?)/i;
async function onCheckText(env, h, m) {
  if (!m.message_thread_id) return false;
  const t = await staffTopic(h, "checks");
  if (!t || t.chat !== String(m.chat.id) || t.topic !== m.message_thread_id) return false;
  const text = (m.text || m.caption || "").trim(), role = await roleFor(env, h, m.from.id);
  const say3 = /* @__PURE__ */ __name((html, kb, c2) => acSend(env, h, html, kb, { reply: m.message_id, ...c2 ? { c: c2 } : {} }), "say");
  if (!can(role, "check")) {
    if (/^\/check\b/i.test(text)) await say3("\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u0432\u0435\u0434\u0451\u0442 Anti-Cheat. \u0420\u043E\u043B\u044C \u0432\u044B\u0434\u0430\u0451\u0442 \u0430\u0434\u043C\u0438\u043D \u0432 \u0430\u0434\u043C\u0438\u043D-\u043F\u0430\u043D\u0435\u043B\u0438.");
    return true;
  }
  const cmd = /^\/check(?:@\w+)?(?:\s+([\s\S]+))?$/i.exec(text);
  if (cmd) {
    if (!cmd[1]) {
      await say3(helpText());
      return true;
    }
    const tg = await h.checkFind(cmd[1]), d = tg ? await h.checkCard(tg) : null;
    if (!d) {
      await say3(`\u0418\u0433\u0440\u043E\u043A \xAB${esc(cmd[1].slice(0, 40))}\xBB \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D. \u041D\u0430\u043F\u0438\u0448\u0438 \u043D\u0438\u043A \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E, WalkerX ID, Telegram ID \u0438\u043B\u0438 @username.`);
      return true;
    }
    const c2 = await h.checkOf(tg);
    await say3(
      dossier(d) + (d.banned ? "\n\n\u26D4 \u0418\u0433\u0440\u043E\u043A \u0432 \u0431\u0430\u043D\u0435." : c2 ? `

\u{1F6E1} \u0423\u0436\u0435 \u0432\u044B\u0437\u0432\u0430\u043D, \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 #${c2.id}.` : `

${d.busy ? "\u23F8 \u0421\u0435\u0439\u0447\u0430\u0441 \u0432 \u043C\u0430\u0442\u0447\u0435, \u0432\u044B\u0437\u043E\u0432 \u0443\u0439\u0434\u0451\u0442 \u043F\u043E\u0441\u043B\u0435 \u043D\u0435\u0433\u043E." : d.online ? "\u{1F7E2} \u0412 \u0441\u0435\u0442\u0438." : "\u26AA\uFE0F \u041D\u0435 \u0432 \u0441\u0435\u0442\u0438."} \u041F\u0440\u0438\u0447\u0438\u043D\u0430 \u0432\u044B\u0437\u043E\u0432\u0430?`),
      d.banned || c2 ? void 0 : [[{ text: "\u{1F6A9} \u0416\u0430\u043B\u043E\u0431\u044B", callback_data: `ck:new:${tg}:rep` }, { text: "\u{1F4C8} \u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430", callback_data: `ck:new:${tg}:stat` }], [{ text: "\u{1F575}\uFE0F \u041F\u043E\u0434\u043E\u0437\u0440\u0435\u043D\u0438\u0435", callback_data: `ck:new:${tg}:sus` }, { text: "\u{1F5D3} \u041F\u043B\u0430\u043D\u043E\u0432\u0430\u044F", callback_data: `ck:new:${tg}:plan` }]]
    );
    return true;
  }
  const link = CALL.exec(text)?.[0], hit = m.reply_to_message ? await h.checkByMsg(t.chat, m.reply_to_message.message_id) : null;
  const c = hit?.c ?? (link ? await h.checkWaiting() : null);
  if (!c) {
    if (link) await say3("\u041D\u0435\u043F\u043E\u043D\u044F\u0442\u043D\u043E, \u0434\u043B\u044F \u043A\u0430\u043A\u043E\u0439 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u0441\u0441\u044B\u043B\u043A\u0430. \u041E\u0442\u0432\u0435\u0442\u044C \u0435\u044E \u043D\u0430 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0443 \u043D\u0443\u0436\u043D\u043E\u0433\u043E \u0438\u0433\u0440\u043E\u043A\u0430.");
    return true;
  }
  const me = await h.reporter(m.from), nick = me ? me.nick : m.from.username || m.from.first_name || String(m.from.id);
  if (c.st === "done") {
    await say3(`\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 #${c.id} \u0443\u0436\u0435 \u0437\u0430\u043A\u0440\u044B\u0442\u0430.`);
    return true;
  }
  if (link) {
    if (c.st === "call" && c.taker !== m.from.id && role === "anticheat") {
      await say3(`\u042D\u0442\u0443 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443 \u0432\u0435\u0434\u0451\u0442 ${esc(c.takerNick)}.`);
      return true;
    }
    if (!["ready", "call"].includes(c.st)) {
      await say3(c.st === "ref" ? "\u0418\u0433\u0440\u043E\u043A \u0432 \u0431\u0430\u043D\u0435 \u0434\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438. \u041A\u0438\u043D\u044C \u0441\u0441\u044B\u043B\u043A\u0443, \u043A\u043E\u0433\u0434\u0430 \u043E\u043D \u043D\u0430\u0436\u043C\u0451\u0442 \xAB\u041F\u0440\u043E\u0439\u0442\u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443\xBB." : "\u0420\u0430\u043D\u043E: \u0438\u0433\u0440\u043E\u043A \u0435\u0449\u0451 \u043D\u0435 \u043D\u0430\u0436\u0430\u043B \xAB\u042F \u0433\u043E\u0442\u043E\u0432\xBB. \u041A\u0438\u043D\u044C \u0441\u0441\u044B\u043B\u043A\u0443, \u043A\u043E\u0433\u0434\u0430 \u043F\u0440\u0438\u0434\u0451\u0442 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435.");
      return true;
    }
    if (await linkCheck(env, h, c, link, m.from, nick)) await react(env, t.chat, m.message_id);
    return true;
  }
  if (media(m) && c.st === "call") {
    if (c.taker !== m.from.id && role === "anticheat") {
      await say3(`\u042D\u0442\u0443 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443 \u0432\u0435\u0434\u0451\u0442 ${esc(c.takerNick)}.`);
      return true;
    }
    const n = await h.checkSet(c.id, ["call"], { proof: `https://t.me/c/${t.chat.replace(/^-100/, "")}/${t.topic}/${m.message_id}` });
    if (n) await say3(`\u{1F4CE} <b>\u0414\u043E\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E.</b> \u0417\u0430 \u0447\u0442\u043E \u0431\u0430\u043D\u0438\u043C ${esc(c.nick)}?`, Object.entries(CHEAT_RULE).map(([k, v]) => [{ text: v[0], callback_data: `ck:ban:${c.id}:${k}` }]), n);
    return true;
  }
  if (c.st === "hold") {
    await say3("\u041E\u043D \u0432 \u043C\u0430\u0442\u0447\u0435 \u0438 \u043D\u0435 \u0437\u043D\u0430\u0435\u0442 \u043E \u0432\u044B\u0437\u043E\u0432\u0435, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435 \u043D\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u044E.");
    return true;
  }
  const body = text ? await tell(env, c.tg, `\u{1F4AC} <b>\u0410\u043D\u0442\u0438\u0447\u0438\u0442:</b> ${esc(text.slice(0, 1500))}`) : (await botApi(env.BOT_TOKEN, "copyMessage", { chat_id: c.tg, from_chat_id: t.chat, message_id: m.message_id })).ok;
  if (body) await react(env, t.chat, m.message_id);
  else await say3("\u041D\u0435 \u0434\u043E\u0448\u043B\u043E: \u0438\u0433\u0440\u043E\u043A \u0437\u0430\u043A\u0440\u044B\u043B \u0447\u0430\u0442 \u0441 \u0431\u043E\u0442\u043E\u043C.");
  return true;
}
__name(onCheckText, "onCheckText");
async function relayFromPlayer(env, h, m) {
  const c = await h.checkOf(m.from.id);
  if (!c || c.st === "hold") return false;
  const slot = `cksay:${c.id}:${Math.floor(Date.now() / 6e5)}:`;
  let free = false;
  for (let i = 0; i < 15 && !free; i++) free = await h.once(slot + i);
  if (!free) {
    await tell(env, m.from.id, "\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u043D\u043E\u0433\u043E \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439, \u043F\u043E\u0434\u043E\u0436\u0434\u0438 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u043C\u0438\u043D\u0443\u0442.");
    return true;
  }
  const cur = await seenCheck(env, h, m.from.id) || c, head2 = `\u{1F4AC} <b>${esc(cur.nick)}:</b> `;
  let ok = false;
  if (m.text) ok = await acSend(env, h, head2 + esc(m.text.slice(0, 1500)), void 0, { c: cur }) !== null;
  else {
    const t = await acTopic(env, h);
    if (t) {
      const r = await botApi(env.BOT_TOKEN, "copyMessage", { chat_id: t.chat, message_thread_id: t.topic, from_chat_id: m.chat.id, message_id: m.message_id, caption: `\u{1F4AC} ${cur.nick}${m.caption ? ": " + m.caption : ""}`.slice(0, 1e3), ...cur.msg ? { reply_parameters: { message_id: cur.msg, allow_sending_without_reply: true } } : {} });
      if (r.ok) {
        ok = true;
        await h.checkMsg(t.chat, r.result.message_id, cur.id, "note");
      }
    }
  }
  if (ok) await react(env, m.chat.id, m.message_id);
  else await tell(env, m.from.id, "\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u043F\u0435\u0440\u0435\u0434\u0430\u0442\u044C \u0430\u043D\u0442\u0438\u0447\u0438\u0442\u0443, \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.");
  return true;
}
__name(relayFromPlayer, "relayFromPlayer");
async function checkSweep(env, h) {
  if (!env.BOT_TOKEN) return;
  for (const { what, c } of await h.checkJobs()) {
    try {
      if (what === "start") {
        await refreshCard(env, h, c);
        await callPlayer(env, h, c);
        await postCall(env, h, c);
      } else if (what === "warn") await tell(env, c.tg, `${em("hourglass")} <b>\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C 5 \u043C\u0438\u043D\u0443\u0442, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u0432\u0435\u0442\u0438\u0442\u044C \u043D\u0430 \u0432\u044B\u0437\u043E\u0432.</b>
\u041D\u0435 \u043E\u0442\u0432\u0435\u0442\u0438\u0448\u044C \u0434\u043E ${hhmm(c.due)} \u041C\u0421\u041A, \u0431\u0443\u0434\u0435\u0442 \u0431\u0430\u043D \u0434\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438.`, [[{ text: "\u2705 \u042F \u0433\u043E\u0442\u043E\u0432", callback_data: `cp:ok:${c.id}` }]]);
      else if (what === "miss") await refuse(env, h, c, "System (Bot)", 0, "System (Bot)", "\u041D\u0435 \u043E\u0442\u0432\u0435\u0442\u0438\u043B \u043D\u0430 \u0432\u044B\u0437\u043E\u0432 \u0437\u0430 15 \u043C\u0438\u043D\u0443\u0442");
      else if (what === "time") {
        await refreshCard(env, h, c);
        await h.notify(c.tg, "punish", "\u0412\u0440\u0435\u043C\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438", "\u041E\u0442\u043A\u0440\u043E\u0439 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0438 \u043D\u0430\u0436\u043C\u0438 \xAB\u042F \u0433\u043E\u0442\u043E\u0432\xBB. \u041D\u0430 \u043E\u0442\u0432\u0435\u0442 15 \u043C\u0438\u043D\u0443\u0442.");
        await tell(env, c.tg, q(`${em("shield")} <b>\u0412\u0420\u0415\u041C\u042F \u041F\u0420\u041E\u0412\u0415\u0420\u041A\u0418</b>`) + `\u0422\u044B \u043F\u0440\u043E\u0441\u0438\u043B \u043F\u0435\u0440\u0435\u043D\u0435\u0441\u0442\u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443 #${c.id}, \u0432\u0440\u0435\u043C\u044F \u043F\u0440\u0438\u0448\u043B\u043E.
${em("timer")} \u041E\u0442\u0432\u0435\u0442\u044C \u0434\u043E <b>${hhmm(c.due)}</b> \u041C\u0421\u041A, \u0432\u0442\u043E\u0440\u043E\u0439 \u0440\u0430\u0437 \u043F\u0435\u0440\u0435\u043D\u0435\u0441\u0442\u0438 \u043D\u0435\u043B\u044C\u0437\u044F.`, [[{ text: "\u2705 \u042F \u0433\u043E\u0442\u043E\u0432", callback_data: `cp:ok:${c.id}` }]]);
      } else if (what === "ping") await acSend(env, h, `\u23F0 ${(await h.checkPeople()).map((p) => personLink(p.nick, p.tg)).join(", ")}
<b>${esc(c.nick)} \u0436\u0434\u0451\u0442 \u0437\u0432\u043E\u043D\u043A\u0430 \u0443\u0436\u0435 5 \u043C\u0438\u043D\u0443\u0442.</b> \u041A\u0438\u043D\u0443\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443 \u043C\u043E\u0436\u0435\u0442 \u043B\u044E\u0431\u043E\u0439 \u0430\u043D\u0442\u0438\u0447\u0438\u0442. \u0412 ${hhmm(c.due)} \u041C\u0421\u041A ${c.ban ? "\u0432\u044B\u0437\u043E\u0432 \u0437\u0430\u043A\u0440\u043E\u0435\u0442\u0441\u044F, \u0431\u0430\u043D \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F" : "\u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043E\u0442\u043C\u0435\u043D\u0438\u0442\u0441\u044F"}.`, void 0, { c });
      else if (what === "long") await acSend(env, h, `\u23F0 ${personLink(c.takerNick, c.taker, c.takerUser)}, \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 #${c.id} \u0438\u0434\u0451\u0442 \u0443\u0436\u0435 40 \u043C\u0438\u043D\u0443\u0442. \u041D\u0435 \u0437\u0430\u0431\u0443\u0434\u044C \u043D\u0430\u0436\u0430\u0442\u044C \u0438\u0442\u043E\u0433 \u043F\u043E\u0434 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u043E\u0439.`, void 0, { c });
      else if (what === "nolink" || what === "end") {
        const why = what === "nolink" ? "\u0410\u043D\u0442\u0438\u0447\u0438\u0442 \u043D\u0435 \u043F\u0440\u0438\u0441\u043B\u0430\u043B \u0441\u0441\u044B\u043B\u043A\u0443 \u043D\u0430 \u0437\u0432\u043E\u043D\u043E\u043A" : "\u0414\u0432\u0430 \u0447\u0430\u0441\u0430 \u0431\u0435\u0437 \u0438\u0442\u043E\u0433\u0430";
        if (!c.ban) {
          await cancel(env, h, c, null, "System (Bot)", why);
          await acSend(env, h, `\u{1F6AB} <b>\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 #${c.id} \u043E\u0442\u043C\u0435\u043D\u0435\u043D\u0430.</b> ${why}. \u0418\u0433\u0440\u043E\u043A \u043D\u0435 \u043D\u0430\u043A\u0430\u0437\u0430\u043D.`, void 0, { c });
        } else {
          const n = await h.checkSet(c.id, [c.st], { st: "ref", due: 0, warned: 0, link: "" });
          if (n) {
            await refreshCard(env, h, n);
            await tell(env, c.tg, `${em("hourglass")} <b>\u0421\u0435\u0439\u0447\u0430\u0441 \u043D\u0438\u043A\u0442\u043E \u0438\u0437 \u0430\u043D\u0442\u0438\u0447\u0438\u0442\u0430 \u043D\u0435 \u0441\u043C\u043E\u0433.</b>
\u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u043F\u043E\u0437\u0436\u0435, \u043B\u0443\u0447\u0448\u0435 \u0432\u0435\u0447\u0435\u0440\u043E\u043C \u043F\u043E \u041C\u043E\u0441\u043A\u0432\u0435.`, [[{ text: "\u2705 \u041F\u0440\u043E\u0439\u0442\u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0443", callback_data: `cp:ok:${c.id}` }]]);
          }
        }
      }
    } catch (e) {
      console.error("check step", what, c.id, String(e));
    }
  }
}
__name(checkSweep, "checkSweep");

// src/staff.ts
var STAFF_TOPICS = [
  { kind: "logs", name: "logs", icons: ["\u2699\uFE0F", "\u2699", "\u{1F6E0}", "\u{1F527}"] },
  { kind: "payouts", name: "\u0412\u044B\u043F\u043B\u0430\u0442\u0430 \u0433\u043E\u043B\u0434\u044B / \u0441\u043A\u0438\u043D\u043E\u0432", icons: ["\u{1F4B2}", "\u{1F4B5}", "\u{1F4B0}", "\u{1F4B8}"] },
  { kind: "regs", name: "\u0427\u0435\u043B\u044B \u0440\u0435\u0433\u0430\u044E\u0442\u0441\u044F", icons: ["\u{1F525}"] },
  { kind: "picks", name: "\u041F\u0438\u043A\u0438", icons: ["\u{1F440}", "\u{1F441}"] },
  { kind: "report", name: "\u041E\u0442\u0447\u0435\u0442", icons: ["\u{1F310}", "\u{1F4CA}", "\u{1F4C8}"] },
  { kind: "shots", name: "\u0421\u043A\u0440\u0438\u043D\u044B \u043C\u0430\u0442\u0447\u0435\u0439", icons: ["\u{1F4E5}", "\u{1F4F8}", "\u{1F4F7}"] },
  { kind: "cancelled", name: "\u041E\u0442\u043C\u0435\u043D\u0451\u043D\u043D\u044B\u0435 \u043C\u0430\u0442\u0447\u0438", icons: ["\u{1F6AB}", "\u26D4", "\u274C"] },
  { kind: "checks", name: "\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0438", icons: ["\u{1F46E}\u200D\u2642\uFE0F", "\u{1F50E}", "\u{1F6C3}"] }
];
var LINE = "\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501";
var plainHtml = /* @__PURE__ */ __name((html) => html.replace(/<tg-emoji emoji-id="\d+">([^<]*)<\/tg-emoji>/g, "$1"), "plainHtml");
var plain4 = plainHtml;
function personLink(name2, tg, user) {
  const n = esc(name2 || "\u2014");
  if (user) return `<a href="https://t.me/${esc(user)}">${n}</a>`;
  return tg ? `<a href="tg://user?id=${tg}">${n}</a>` : n;
}
__name(personLink, "personLink");
function who(nick, tg, user) {
  const name2 = personLink(nick, tg, user);
  return tg ? `${name2} (<code>${tg}</code>)` : `${name2} (\u0434\u0435\u043C\u043E)`;
}
__name(who, "who");
function actor(by) {
  return typeof by === "string" ? esc(by) : personLink(by.nick, by.tg, by.user);
}
__name(actor, "actor");
function mskFull(ts) {
  const d = new Date(ts + 3 * 36e5), p = /* @__PURE__ */ __name((n) => String(n).padStart(2, "0"), "p");
  return `${p(d.getUTCDate())}.${p(d.getUTCMonth() + 1)}.${d.getUTCFullYear()} ${p(d.getUTCHours())}:${p(d.getUTCMinutes())}`;
}
__name(mskFull, "mskFull");
var mskShort = /* @__PURE__ */ __name((ts) => mskFull(ts).replace(/\.\d{4}/, ""), "mskShort");
var head = /* @__PURE__ */ __name((title) => `<blockquote>${em("shield")} <b>Clutch Faceit</b></blockquote>
<blockquote>${title}</blockquote>
`, "head");
async function staffTopic(h, kind) {
  const chat2 = await h.getSetting("staff_chat");
  const topic = await h.getSetting("staff_" + kind);
  return chat2 && topic ? { chat: chat2, topic: Number(topic) } : null;
}
__name(staffTopic, "staffTopic");
async function lineUp(env, h, chat2, method, body, after = "") {
  if (await h.tgWaiting(chat2)) {
    await h.tgPush(chat2, method, body, after);
    return { ok: true, queued: true };
  }
  const r = await botApi(env.BOT_TOKEN, method, body);
  const wait = waitAsked(r) || (!r.ok && /^network|HTTP 5/.test(r.description || "") ? 5 : 0);
  if (wait) {
    await h.tgPush(chat2, method, body, after, wait);
    return { ok: true, queued: true };
  }
  return r;
}
__name(lineUp, "lineUp");
async function staffSend(env, h, kind, html, markup, after = "") {
  const t = await staffTopic(h, kind);
  if (!t || !env.BOT_TOKEN) return null;
  const body = { chat_id: t.chat, message_thread_id: t.topic, text: html, parse_mode: "HTML", link_preview_options: { is_disabled: true }, reply_markup: markup };
  let r = await lineUp(env, h, t.chat, "sendMessage", body, after);
  if (!r.ok) r = await lineUp(env, h, t.chat, "sendMessage", { ...body, text: plain4(html) }, after);
  if (!r.ok) {
    console.warn("staff send failed", kind, r.description);
    return null;
  }
  return { chat: t.chat, msg: r.result?.message_id ?? 0 };
}
__name(staffSend, "staffSend");
async function staffPhoto(env, h, kind, fileId, html, markup, after = "") {
  const t = await staffTopic(h, kind);
  if (!t || !env.BOT_TOKEN) return null;
  const body = { chat_id: t.chat, message_thread_id: t.topic, photo: fileId, caption: html, parse_mode: "HTML", reply_markup: markup };
  let r = await lineUp(env, h, t.chat, "sendPhoto", body, after);
  if (!r.ok) r = await lineUp(env, h, t.chat, "sendPhoto", { ...body, caption: plain4(html) }, after);
  if (!r.ok) {
    console.warn("staff photo failed", kind, r.description);
    return staffSend(env, h, kind, html, markup, after);
  }
  return { chat: t.chat, msg: r.result?.message_id ?? 0 };
}
__name(staffPhoto, "staffPhoto");
async function staffCommand(env, h, m, projectRole) {
  const token = env.BOT_TOKEN, chat2 = m.chat.id;
  const reply = /* @__PURE__ */ __name((text) => botApi(token, "sendMessage", { chat_id: chat2, text, parse_mode: "HTML", message_thread_id: m.message_thread_id, reply_parameters: { message_id: m.message_id, allow_sending_without_reply: true } }), "reply");
  if (!projectRole || !["owner", "admin"].includes(projectRole)) {
    await reply("\u041F\u0440\u0438\u0432\u044F\u0437\u0430\u0442\u044C \u0441\u0442\u0430\u0444\u0444-\u0433\u0440\u0443\u043F\u043F\u0443 \u043C\u043E\u0436\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0432\u043B\u0430\u0434\u0435\u043B\u0435\u0446 \u0438\u043B\u0438 \u0430\u0434\u043C\u0438\u043D \u043F\u0440\u043E\u0435\u043A\u0442\u0430.");
    return;
  }
  const arg = ((m.text || "").trim().split(/\s+/)[1] || "").toLowerCase();
  if (arg === "off") {
    for (const k of ["staff_chat", ...STAFF_TOPICS.map((t) => "staff_" + t.kind)]) await h.setSetting(k, null);
    await reply("\u0421\u0442\u0430\u0444\u0444-\u0433\u0440\u0443\u043F\u043F\u0430 \u043E\u0442\u0432\u044F\u0437\u0430\u043D\u0430: \u043B\u043E\u0433\u0438 \u0441\u044E\u0434\u0430 \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435 \u043F\u0440\u0438\u0445\u043E\u0434\u044F\u0442.");
    return;
  }
  if (arg === "status") {
    await reply(await staffStatus(h));
    return;
  }
  if (!m.chat.is_forum) {
    await reply("\u0412\u043A\u043B\u044E\u0447\u0438 \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445 \u0433\u0440\u0443\u043F\u043F\u044B \xAB\u0422\u0435\u043C\u044B\xBB (Topics), \u043F\u043E\u0442\u043E\u043C \u0441\u043D\u043E\u0432\u0430 \u043D\u0430\u043F\u0438\u0448\u0438 /staff.");
    return;
  }
  const me = await botApi(token, "getMe", {});
  const rights = me.ok ? await botApi(token, "getChatMember", { chat_id: chat2, user_id: me.result.id }) : null;
  if (!rights || !rights.ok || rights.result.status !== "administrator" || !rights.result.can_manage_topics) {
    await reply("\u0421\u0434\u0435\u043B\u0430\u0439 \u0431\u043E\u0442\u0430 \u0430\u0434\u043C\u0438\u043D\u043E\u043C \u0441 \u043F\u0440\u0430\u0432\u043E\u043C \xAB\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0442\u0435\u043C\u0430\u043C\u0438\xBB, \u043F\u043E\u0442\u043E\u043C \u0441\u043D\u043E\u0432\u0430 \u043D\u0430\u043F\u0438\u0448\u0438 /staff.");
    return;
  }
  const prev = await h.getSetting("staff_chat");
  if (prev !== String(chat2)) for (const t of STAFF_TOPICS) await h.setSetting("staff_" + t.kind, null);
  await h.setSetting("staff_chat", String(chat2));
  if (m.message_thread_id) {
    const t = STAFF_TOPICS.find((x) => x.kind === arg) || STAFF_TOPICS.find((x) => x.name.toLowerCase() === (m.reply_to_message?.forum_topic_created?.name || "").toLowerCase());
    if (!t) {
      await reply(`\u041D\u0430\u043F\u0438\u0448\u0438 \u0437\u0434\u0435\u0441\u044C <code>/staff</code> \u0438 \u0442\u0438\u043F \u0442\u0435\u043C\u044B: ${STAFF_TOPICS.map((x) => `<code>${x.kind}</code>`).join(", ")}.`);
      return;
    }
    await h.setSetting("staff_" + t.kind, String(m.message_thread_id));
    await reply(`\u2705 \u0421\u044E\u0434\u0430 \u0431\u0443\u0434\u0435\u0442 \u043F\u0440\u0438\u0445\u043E\u0434\u0438\u0442\u044C \xAB${esc(t.name)}\xBB.`);
    return;
  }
  const icons = await botApi(token, "getForumTopicIconStickers", {});
  const pick2 = /* @__PURE__ */ __name((want) => {
    for (const w of want) {
      const s = (icons.result || []).find((x) => x.emoji && x.emoji.replace(/\uFE0F/g, "") === w.replace(/\uFE0F/g, ""));
      if (s && s.custom_emoji_id) return s.custom_emoji_id;
    }
    return void 0;
  }, "pick");
  const lines = [];
  for (const t of STAFF_TOPICS) {
    if (await h.getSetting("staff_" + t.kind)) {
      lines.push(`\u2022 ${esc(t.name)} \u2014 \u0443\u0436\u0435 \u0435\u0441\u0442\u044C`);
      continue;
    }
    const made = await botApi(token, "createForumTopic", { chat_id: chat2, name: t.name, icon_custom_emoji_id: pick2(t.icons) });
    if (!made.ok) {
      lines.push(`\u2022 ${esc(t.name)} \u2014 \u043D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C: ${esc(made.description || "?")}`);
      continue;
    }
    await h.setSetting("staff_" + t.kind, String(made.result.message_thread_id));
    if (t.kind !== "checks") await botApi(token, "closeForumTopic", { chat_id: chat2, message_thread_id: made.result.message_thread_id });
    lines.push(`\u2022 ${esc(t.name)} \u2014 \u0441\u043E\u0437\u0434\u0430\u043D\u0430`);
  }
  await reply(`<b>\u0421\u0442\u0430\u0444\u0444-\u0433\u0440\u0443\u043F\u043F\u0430 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0430</b>
${lines.join("\n")}

\u0422\u0435\u043C\u044B \u0437\u0430\u043A\u0440\u044B\u0442\u044B: \u043F\u0438\u0448\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0431\u043E\u0442. \u041E\u0442\u043A\u0440\u044B\u0442\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \xAB\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0438\xBB, \u0442\u0430\u043C \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u0430\u043D\u0442\u0438\u0447\u0438\u0442. \u041E\u0442\u0447\u0451\u0442\u044B \u2014 \u043A\u0430\u0436\u0434\u044B\u0439 \u0434\u0435\u043D\u044C \u0432 00:00 \u041C\u0421\u041A.
<code>/staff status</code> \u2014 \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C, <code>/staff off</code> \u2014 \u043E\u0442\u0432\u044F\u0437\u0430\u0442\u044C.`);
}
__name(staffCommand, "staffCommand");
async function staffStatus(h) {
  const chat2 = await h.getSetting("staff_chat");
  if (!chat2) return "\u0421\u0442\u0430\u0444\u0444-\u0433\u0440\u0443\u043F\u043F\u0430 \u043D\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0430. \u041D\u0430\u043F\u0438\u0448\u0438 /staff.";
  const lines = [];
  for (const t of STAFF_TOPICS) {
    const id = await h.getSetting("staff_" + t.kind);
    lines.push(`\u2022 ${esc(t.name)}: ${id ? `<a href="https://t.me/c/${chat2.replace(/^-100/, "")}/${id}">\u0442\u0435\u043C\u0430 #${id}</a>` : "\u043D\u0435 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D\u0430"}`);
  }
  return `\u{1F4CB} <b>\u0421\u0442\u0430\u0444\u0444-\u0433\u0440\u0443\u043F\u043F\u0430</b>
${lines.join("\n")}`;
}
__name(staffStatus, "staffStatus");
async function briefOf(h, tg) {
  return (await h.brief([tg]))[tg] || { nick: String(tg), user: "", name: "", gid: "" };
}
__name(briefOf, "briefOf");
var PUNISH_TITLE = { warn: "\u26A0\uFE0F <b>\u0412\u044B\u0434\u0430\u0447\u0430 \u0432\u0430\u0440\u043D\u0430</b>", mm: "\u{1F910} <b>\u0412\u044B\u0434\u0430\u0447\u0430 \u043C\u0443\u0442\u0430</b>", ban: "\u26D4 <b>\u0412\u044B\u0434\u0430\u0447\u0430 \u0431\u0430\u043D\u0430</b>", qwarn: "\u26A0\uFE0F <b>\u0412\u044B\u0434\u0430\u0447\u0430 \u0432\u0430\u0440\u043D\u0430 QUAL</b>" };
function span(until, from) {
  if (!until) return "\u043D\u0430\u0432\u0441\u0435\u0433\u0434\u0430";
  const h = Math.round((until - from) / 36e5);
  return h < 24 ? `${Math.max(1, h)} \u0447.` : `${Math.round(h / 24)} \u0434.`;
}
__name(span, "span");
function punishHtml(p, b, by, warns) {
  const rows = [`\u{1F464} <b>\u0418\u0433\u0440\u043E\u043A:</b> ${who(b.nick, p.tg, b.user)}`];
  if (p.type === "warn" || p.type === "qwarn") rows.push(`\u26A0\uFE0F <b>\u0412\u0430\u0440\u043D\u044B${p.type === "qwarn" ? " QUAL" : ""}:</b> ${warns ?? "?"}/3`);
  else rows.push(`\u23F3 <b>\u0414\u043B\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C:</b> ${isCheckBan(p.reason) ? "\u0434\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438" : span(p.until, p.at)}`);
  if (p.type === "mm") rows.push("\u{1F3AE} <b>\u0417\u0430\u043F\u0440\u0435\u0442:</b> \u0438\u0433\u0440\u0430\u0442\u044C \u043C\u0430\u0442\u0447\u0438");
  rows.push(`\u{1F4DD} <b>\u041F\u0440\u0438\u0447\u0438\u043D\u0430:</b> ${esc(p.reason)}`, `\u{1F916} <b>\u0418\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C:</b> ${actor(by)}`);
  return head(PUNISH_TITLE[p.type] || esc(p.type)) + `<blockquote>${rows.join("\n")}</blockquote>`;
}
__name(punishHtml, "punishHtml");
async function hubPunish(env, h, html) {
  const chat2 = await h.getSetting("hub_chat"), topic = await h.getSetting("hub_punish");
  if (!chat2 || !topic || !env.BOT_TOKEN) return;
  const body = { chat_id: chat2, message_thread_id: Number(topic), text: html, parse_mode: "HTML", link_preview_options: { is_disabled: true } };
  const r = await lineUp(env, h, chat2, "sendMessage", body);
  if (!r.ok) await lineUp(env, h, chat2, "sendMessage", { ...body, text: plain4(html) });
}
__name(hubPunish, "hubPunish");
async function logPunish(env, h, p, by, warns, extra = "", pub = extra) {
  const base = punishHtml(p, await briefOf(h, p.tg), by, warns), more = /* @__PURE__ */ __name((t) => t ? `
<blockquote>${t}</blockquote>` : "", "more");
  await staffSend(env, h, "logs", base + more(extra));
  await hubPunish(env, h, base + more(pub));
}
__name(logPunish, "logPunish");
async function logCheck(env, h, title, c, by, more) {
  await staffSend(env, h, "logs", checkHtml(title, c, by, more));
}
__name(logCheck, "logCheck");
async function pubCheck(env, h, title, c, by, more) {
  await hubPunish(env, h, checkHtml(title, c, by, more));
}
__name(pubCheck, "pubCheck");
function checkHtml(title, c, by, more) {
  return head(title) + `<blockquote>\u{1F464} <b>\u0418\u0433\u0440\u043E\u043A:</b> ${who(c.nick, c.tg, c.user)}
\u{1F194} <b>\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430:</b> #${c.id}${c.match ? ` \xB7 \u043C\u0430\u0442\u0447 #${c.match}` : ""}
${more}
\u{1F916} <b>\u0418\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C:</b> ${actor(by)}</blockquote>`;
}
__name(checkHtml, "checkHtml");
async function logOwnMatch(env, h, match, by, delta) {
  await staffSend(env, h, "logs", head("\u26A0\uFE0F <b>\u0413\u0435\u0439\u043C-\u0440\u0435\u0433 \u0437\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043B \u0441\u0432\u043E\u0439 \u043C\u0430\u0442\u0447</b>") + `<blockquote>\u{1F194} <b>\u041C\u0430\u0442\u0447:</b> #${match}
${em("elo")} <b>\u0415\u0433\u043E ELO:</b> ${delta > 0 ? "+" : ""}${delta}
\u{1F916} <b>\u0418\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C:</b> ${actor(by)}
\u041E\u043D \u0441\u0430\u043C \u0438\u0433\u0440\u0430\u043B \u0432 \u044D\u0442\u043E\u043C \u043C\u0430\u0442\u0447\u0435, \u043F\u0440\u043E\u0432\u0435\u0440\u044C \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0432 \xAB\u0421\u043A\u0440\u0438\u043D\u044B \u043C\u0430\u0442\u0447\u0435\u0439\xBB.</blockquote>`);
}
__name(logOwnMatch, "logOwnMatch");
async function logOwnPay(env, h, what, id, by) {
  await staffSend(env, h, "logs", head("\u26A0\uFE0F <b>\u0412\u044B\u043F\u043B\u0430\u0442\u0430 \u0441\u0430\u043C\u043E\u043C\u0443 \u0441\u0435\u0431\u0435</b>") + `<blockquote>\u{1F3AE} <b>\u0421\u043A\u0438\u043D:</b> ${esc(what)}
\u{1F9FE} <b>\u0417\u0430\u044F\u0432\u043A\u0430:</b> #${id}
\u{1F916} <b>\u0418\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C:</b> ${actor(by)}
\u0417\u0430\u044F\u0432\u043A\u0443 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u043B \u0442\u043E\u0442 \u0436\u0435 \u0447\u0435\u043B\u043E\u0432\u0435\u043A, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u0435\u0451 \u043F\u043E\u0434\u0430\u043B.</blockquote>`);
}
__name(logOwnPay, "logOwnPay");
async function logEdit(env, h, target, field, before, after, reason, by) {
  const b = await briefOf(h, target);
  await staffSend(env, h, "logs", head("\u270F\uFE0F <b>\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430</b>") + `<blockquote>\u{1F464} <b>\u0418\u0433\u0440\u043E\u043A:</b> ${who(b.nick, target, b.user)}
\u{1F527} <b>${esc(field)}:</b> ${esc(before)} \u2192 <b>${esc(after)}</b>
\u{1F4DD} <b>\u041F\u0440\u0438\u0447\u0438\u043D\u0430:</b> ${esc(reason)}
\u{1F916} <b>\u0418\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C:</b> ${actor(by)}</blockquote>`);
}
__name(logEdit, "logEdit");
async function logDelete(env, h, target, nick, reason, by) {
  await staffSend(env, h, "logs", head("\u{1F5D1} <b>\u0423\u0434\u0430\u043B\u0435\u043D\u0438\u0435 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430</b>") + `<blockquote>\u{1F464} <b>\u0418\u0433\u0440\u043E\u043A:</b> ${who(nick, target)}
\u{1F4DD} <b>\u041F\u0440\u0438\u0447\u0438\u043D\u0430:</b> ${esc(reason)}
\u{1F916} <b>\u0418\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C:</b> ${actor(by)}</blockquote>`);
}
__name(logDelete, "logDelete");
async function logRefund(env, h, target, title, stars, order, took2, reason, by) {
  const b = await briefOf(h, target);
  await staffSend(env, h, "logs", head("\u21A9\uFE0F <b>\u0412\u043E\u0437\u0432\u0440\u0430\u0442 \u0437\u0432\u0451\u0437\u0434</b>") + `<blockquote>\u{1F464} <b>\u0418\u0433\u0440\u043E\u043A:</b> ${who(b.nick, target, b.user)}
\u{1F6D2} <b>\u0417\u0430\u043A\u0430\u0437 #${order}:</b> ${esc(title)}
\u{1F4B0} <b>\u0412\u0435\u0440\u043D\u0443\u043B\u0438:</b> ${stars} \u2B50${took2 ? `
\u2796 <b>\u0417\u0430\u0431\u0440\u0430\u043D\u043E:</b> ${esc(took2)}` : ""}
\u{1F4DD} <b>\u041F\u0440\u0438\u0447\u0438\u043D\u0430:</b> ${esc(reason)}
\u{1F916} <b>\u0418\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C:</b> ${actor(by)}</blockquote>`);
}
__name(logRefund, "logRefund");
async function logClan(env, h, clan, text, reason, by) {
  await staffSend(env, h, "logs", head("\u{1F3F0} <b>\u0420\u0435\u0448\u0435\u043D\u0438\u0435 \u043F\u043E \u043A\u043B\u0430\u043D\u0443</b>") + `<blockquote>\u{1F3F0} <b>\u041A\u043B\u0430\u043D:</b> ${esc(clan)}
\u{1F527} ${esc(text)}
\u{1F4DD} <b>\u041F\u0440\u0438\u0447\u0438\u043D\u0430:</b> ${esc(reason)}
\u{1F916} <b>\u0418\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C:</b> ${actor(by)}</blockquote>`);
}
__name(logClan, "logClan");
async function logGidClaim(env, h, user, gid, owner) {
  const b = await briefOf(h, owner), name2 = [user.first_name, user.last_name].filter(Boolean).join(" ") || String(user.id);
  return !!await staffSend(env, h, "logs", head("\u{1F194} <b>\u0421\u043F\u043E\u0440 \u0437\u0430 WalkerX ID</b>") + `<blockquote>\u{1F3AE} <b>WalkerX ID:</b> <code>${esc(gid)}</code>
\u{1F64B} <b>\u0413\u043E\u0432\u043E\u0440\u0438\u0442, \u0447\u0442\u043E \u0435\u0433\u043E:</b> ${who(name2, user.id, user.username)}
\u{1F464} <b>\u0421\u0435\u0439\u0447\u0430\u0441 \u0443:</b> ${who(b.nick, owner, b.user)}

\u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0441\u043A\u0440\u0438\u043D \u043F\u0440\u043E\u0444\u0438\u043B\u044F \u0432 \u0438\u0433\u0440\u0435. \u0415\u0441\u043B\u0438 \u043F\u0440\u0430\u0432 \u043D\u043E\u0432\u044B\u0439 \u0438\u0433\u0440\u043E\u043A, \u0441\u043C\u0435\u043D\u0438 ID \u0441\u0442\u0430\u0440\u043E\u043C\u0443 \u0432 \u0430\u0434\u043C\u0438\u043D\u043A\u0435: \u0438\u0433\u0440\u043E\u043A \u2192 \xAB\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C\xBB \u2192 WalkerX ID.</blockquote>`);
}
__name(logGidClaim, "logGidClaim");
async function logBroadcastDone(env, h, by, sent, failed, text) {
  await staffSend(env, h, "logs", head("\u{1F4E3} <b>\u0420\u0430\u0441\u0441\u044B\u043B\u043A\u0430 \u0437\u0430\u043A\u043E\u043D\u0447\u0435\u043D\u0430</b>") + `<blockquote>\u2705 <b>\u0414\u043E\u0448\u043B\u043E:</b> ${sent}
\u{1F6AB} <b>\u041D\u0435 \u0434\u043E\u0448\u043B\u043E:</b> ${failed}${failed ? " (\u0437\u0430\u043A\u0440\u044B\u043B\u0438 \u0431\u043E\u0442\u0430)" : ""}
\u{1F4AC} ${esc(text.slice(0, 200))}
\u{1F916} <b>\u0418\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C:</b> ${esc(by)}</blockquote>`);
}
__name(logBroadcastDone, "logBroadcastDone");
async function logUnpunish(env, h, p, by) {
  const b = await briefOf(h, p.tg);
  await staffSend(env, h, "logs", head("\u2705 <b>\u0421\u043D\u044F\u0442\u0438\u0435 \u043D\u0430\u043A\u0430\u0437\u0430\u043D\u0438\u044F</b>") + `<blockquote>\u{1F464} <b>\u0418\u0433\u0440\u043E\u043A:</b> ${who(b.nick, p.tg, b.user)}
\u{1F516} <b>\u041D\u0430\u043A\u0430\u0437\u0430\u043D\u0438\u0435:</b> ${esc(PUNISH_NAME[p.type] || p.type)}
\u{1F4DD} <b>\u0411\u044B\u043B\u043E \u0437\u0430:</b> ${esc(p.reason)}
\u{1F916} <b>\u0418\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C:</b> ${actor(by)}</blockquote>`);
}
__name(logUnpunish, "logUnpunish");
async function logRole(env, h, target, roleName, by) {
  const b = await briefOf(h, target);
  await staffSend(env, h, "logs", head(roleName ? "\u{1F6E1} <b>\u0412\u044B\u0434\u0430\u0447\u0430 \u0440\u043E\u043B\u0438</b>" : "\u{1F6E1} <b>\u0421\u043D\u044F\u0442\u0438\u0435 \u0440\u043E\u043B\u0438</b>") + `<blockquote>\u{1F464} <b>\u0418\u0433\u0440\u043E\u043A:</b> ${who(b.nick, target, b.user)}
\u{1F396} <b>\u0420\u043E\u043B\u044C:</b> ${esc(roleName || "\u0431\u0435\u0437 \u0440\u043E\u043B\u0438")}
\u{1F916} <b>\u0418\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C:</b> ${actor(by)}</blockquote>`);
}
__name(logRole, "logRole");
async function logStatus(env, h, target, name2, given, till, by) {
  const b = await briefOf(h, target);
  await staffSend(env, h, "logs", head(given ? "\u{1F396} <b>\u0412\u044B\u0434\u0430\u0447\u0430 \u0441\u0442\u0430\u0442\u0443\u0441\u0430</b>" : "\u{1F396} <b>\u0421\u043D\u044F\u0442\u0438\u0435 \u0441\u0442\u0430\u0442\u0443\u0441\u0430</b>") + `<blockquote>\u{1F464} <b>\u0418\u0433\u0440\u043E\u043A:</b> ${who(b.nick, target, b.user)}
\u{1F396} <b>\u0421\u0442\u0430\u0442\u0443\u0441:</b> ${esc(name2)}${given ? `
\u23F3 <b>\u0421\u0440\u043E\u043A:</b> ${esc(till)}` : ""}
\u{1F916} <b>\u0418\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C:</b> ${actor(by)}</blockquote>`);
}
__name(logStatus, "logStatus");
async function logElo(env, h, target, before, after, reason, by) {
  const b = await briefOf(h, target);
  await staffSend(env, h, "logs", head("\u{1F4C8} <b>\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 ELO</b>") + `<blockquote>\u{1F464} <b>\u0418\u0433\u0440\u043E\u043A:</b> ${who(b.nick, target, b.user)}
${em("elo")} <b>ELO:</b> ${before} \u2192 <b>${after}</b> (${after - before > 0 ? "+" : ""}${after - before})
\u{1F4DD} <b>\u041F\u0440\u0438\u0447\u0438\u043D\u0430:</b> ${esc(reason)}
\u{1F916} <b>\u0418\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C:</b> ${actor(by)}</blockquote>`);
}
__name(logElo, "logElo");
async function logPurchase(env, h, tg, title, stars, detail) {
  const b = await briefOf(h, tg);
  await staffSend(env, h, "logs", head("\u2B50 <b>\u041F\u043E\u043A\u0443\u043F\u043A\u0430 \u0437\u0430 Stars</b>") + `<blockquote>\u{1F464} <b>\u0418\u0433\u0440\u043E\u043A:</b> ${who(b.nick, tg, b.user)}
\u{1F6D2} <b>\u0422\u043E\u0432\u0430\u0440:</b> ${esc(title)}
\u{1F4B0} <b>\u0426\u0435\u043D\u0430:</b> ${stars ? stars + " \u2B50" : "\u043A\u0443\u043F\u043E\u043D \u0438\u0437 \u043F\u0440\u043E\u043C\u043E\u043A\u043E\u0434\u0430"}${detail ? `
\u{1F4DD} ${esc(detail)}` : ""}</blockquote>`);
}
__name(logPurchase, "logPurchase");
async function logPromo(env, h, action, code, by, lines = [], limit = "", until = "") {
  const title = { create: "\u{1F39F} <b>\u041D\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u043C\u043E\u043A\u043E\u0434</b>", on: "\u{1F39F} <b>\u041F\u0440\u043E\u043C\u043E\u043A\u043E\u0434 \u0432\u043A\u043B\u044E\u0447\u0451\u043D</b>", off: "\u{1F39F} <b>\u041F\u0440\u043E\u043C\u043E\u043A\u043E\u0434 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D</b>", delete: "\u{1F5D1} <b>\u041F\u0440\u043E\u043C\u043E\u043A\u043E\u0434 \u0443\u0434\u0430\u043B\u0451\u043D</b>" }[action];
  const body = [`\u{1F511} <b>\u041A\u043E\u0434:</b> <code>${esc(code)}</code>`];
  if (lines.length) body.push(`\u{1F381} <b>\u041D\u0430\u0433\u0440\u0430\u0434\u0430:</b>
${lines.map((l) => "\u2022 " + esc(l)).join("\n")}`);
  if (limit) body.push(`\u{1F465} <b>\u0410\u043A\u0442\u0438\u0432\u0430\u0446\u0438\u0439:</b> ${esc(limit)}`);
  if (until) body.push(`\u23F3 <b>\u0421\u0440\u043E\u043A:</b> ${esc(until)}`);
  body.push(`\u{1F916} <b>\u0418\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C:</b> ${actor(by)}`);
  await staffSend(env, h, "logs", head(title) + `<blockquote>${body.join("\n")}</blockquote>`);
}
__name(logPromo, "logPromo");
async function logPromoUse(env, h, tg, code, lines, used, max, via) {
  const b = await briefOf(h, tg);
  await staffSend(env, h, "logs", head("\u{1F39F} <b>\u0410\u043A\u0442\u0438\u0432\u0430\u0446\u0438\u044F \u043F\u0440\u043E\u043C\u043E\u043A\u043E\u0434\u0430</b>") + `<blockquote>\u{1F464} <b>\u0418\u0433\u0440\u043E\u043A:</b> ${who(b.nick, tg, b.user)}
\u{1F511} <b>\u041A\u043E\u0434:</b> <code>${esc(code)}</code>
\u{1F381} <b>\u041F\u043E\u043B\u0443\u0447\u0438\u043B:</b>
${lines.map((l) => "\u2022 " + esc(l)).join("\n")}
\u{1F465} <b>\u0410\u043A\u0442\u0438\u0432\u0430\u0446\u0438\u0439:</b> ${used}${max ? " \u0438\u0437 " + max : ""}
\u{1F4F2} <b>\u0427\u0435\u0440\u0435\u0437:</b> ${esc(via)}</blockquote>`);
}
__name(logPromoUse, "logPromoUse");
async function logDrop(env, h, action, d, by, lines, link) {
  const post = link ? `
\u{1F517} <a href="${link}">\u041F\u043E\u0441\u0442 \u0432 \u0447\u0430\u0442\u0435</a>` : "";
  await staffSend(env, h, "logs", head(action === "create" ? "\u{1FA82} <b>\u0410\u0438\u0440\u0434\u0440\u043E\u043F \u0432\u044B\u0437\u0432\u0430\u043D</b>" : "\u{1FA82} <b>\u0410\u0438\u0440\u0434\u0440\u043E\u043F \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D</b>") + `<blockquote>\u{1F4E6} <b>\u0410\u0438\u0440\u0434\u0440\u043E\u043F:</b> #${d.id}
\u{1F381} <b>\u041F\u0440\u0438\u0437:</b>
${lines.map((l) => "\u2022 " + esc(l)).join("\n")}
\u{1F465} <b>${action === "create" ? "\u0410\u043A\u0442\u0438\u0432\u0430\u0446\u0438\u0439" : "\u0417\u0430\u0431\u0440\u0430\u043B\u0438"}:</b> ${action === "create" ? d.max : `${d.used} \u0438\u0437 ${d.max}`}${post}
\u{1F916} <b>\u0418\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C:</b> ${actor(by)}</blockquote>`);
}
__name(logDrop, "logDrop");
async function logDropUse(env, h, tg, id, lines, used, max) {
  const b = await briefOf(h, tg);
  await staffSend(env, h, "logs", head("\u{1FA82} <b>\u0410\u0438\u0440\u0434\u0440\u043E\u043F \u0430\u043A\u0442\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D</b>") + `<blockquote>\u{1F464} <b>\u0418\u0433\u0440\u043E\u043A:</b> ${who(b.nick, tg, b.user)}
\u{1F4E6} <b>\u0410\u0438\u0440\u0434\u0440\u043E\u043F:</b> #${id}
\u{1F381} <b>\u041F\u043E\u043B\u0443\u0447\u0438\u043B:</b>
${lines.map((l) => "\u2022 " + esc(l)).join("\n")}
\u{1F465} <b>\u0410\u043A\u0442\u0438\u0432\u0430\u0446\u0438\u0439:</b> ${used} \u0438\u0437 ${max}${used >= max ? " \xB7 \u044F\u0449\u0438\u043A \u043F\u0443\u0441\u0442" : ""}</blockquote>`);
}
__name(logDropUse, "logDropUse");
async function logWeek(env, h, d) {
  const P2 = d.player, T = d.party;
  await staffSend(env, h, "logs", head("\u{1F3C6} <b>\u0418\u0442\u043E\u0433\u0438 \u043D\u0435\u0434\u0435\u043B\u0438</b>") + `<blockquote>\u{1F5D3} <b>\u041D\u0435\u0434\u0435\u043B\u044F:</b> ${weekDates(d.from)}
` + (P2 ? `\u{1F464} <b>\u0418\u0433\u0440\u043E\u043A:</b> ${who(P2.p.nick, P2.tg)}
\u{1F4C8} ${P2.d > 0 ? "+" : ""}${P2.d} ELO, \u043F\u043E\u0431\u0435\u0434 ${P2.w} \u0438\u0437 ${P2.n}, \u043C\u043E\u043D\u0435\u0442 ${d.coins.p}` : "\u{1F464} <b>\u0418\u0433\u0440\u043E\u043A:</b> \u043D\u0438\u043A\u0442\u043E \u043D\u0435 \u0441\u044B\u0433\u0440\u0430\u043B 5 \u043C\u0430\u0442\u0447\u0435\u0439 \u0432 \u043F\u043B\u044E\u0441") + "\n" + (T ? `\u{1F465} <b>\u041F\u0430\u0442\u0438:</b> ${T.m.map((x, i) => who(x.p.nick, T.tgs[i])).join(", ")}
\u2694\uFE0F ${T.w}\u2013${T.l} \u0432\u043C\u0435\u0441\u0442\u0435, \u043C\u043E\u043D\u0435\u0442 \u043F\u043E ${d.coins.t}` : "\u{1F465} <b>\u041F\u0430\u0442\u0438:</b> \u043D\u0438\u043A\u0442\u043E \u043D\u0435 \u0441\u044B\u0433\u0440\u0430\u043B \u0432\u043C\u0435\u0441\u0442\u0435 3 \u043C\u0430\u0442\u0447\u0430 \u0432 \u043F\u043B\u044E\u0441") + "</blockquote>");
}
__name(logWeek, "logWeek");
async function logEcon(env, h, target, give, what, reason, by) {
  const b = await briefOf(h, target);
  await staffSend(env, h, "logs", head(give ? "\u{1F381} <b>\u0412\u044B\u0434\u0430\u0447\u0430 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0435\u0439</b>" : "\u2796 <b>\u0421\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0435\u0439</b>") + `<blockquote>\u{1F464} <b>\u0418\u0433\u0440\u043E\u043A:</b> ${who(b.nick, target, b.user)}
${give ? "\u{1F381} <b>\u0412\u044B\u0434\u0430\u043D\u043E:</b>" : "\u2796 <b>\u0417\u0430\u0431\u0440\u0430\u043D\u043E:</b>"} ${esc(what)}
\u{1F4DD} <b>\u041F\u0440\u0438\u0447\u0438\u043D\u0430:</b> ${esc(reason)}
\u{1F916} <b>\u0418\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C:</b> ${actor(by)}</blockquote>`);
}
__name(logEcon, "logEcon");
async function logCfg(env, h, changes, by, reset) {
  if (!changes.length) return;
  const list = changes.slice(0, 25).map((c) => "\u2022 " + esc(c)).join("\n") + (changes.length > 25 ? `
\u2026 \u0438 \u0435\u0449\u0451 ${changes.length - 25}` : "");
  await staffSend(env, h, "logs", head(reset ? "\u2699\uFE0F <b>\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0441\u0431\u0440\u043E\u0448\u0435\u043D\u044B \u043A \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u043D\u044B\u043C</b>" : "\u2699\uFE0F <b>\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u044B \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u043F\u0440\u043E\u0435\u043A\u0442\u0430</b>") + `<blockquote>${list}
\u{1F916} <b>\u0418\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C:</b> ${actor(by)}</blockquote>`);
}
__name(logCfg, "logCfg");
async function logBroadcast(env, h, by, count, text) {
  await staffSend(env, h, "logs", head("\u{1F4E3} <b>\u0420\u0430\u0441\u0441\u044B\u043B\u043A\u0430 \u043D\u0430\u0447\u0430\u043B\u0430\u0441\u044C</b>") + `<blockquote>\u{1F465} <b>\u041F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u0435\u0439:</b> ${count}
\u{1F4AC} ${esc(text.slice(0, 300))}
\u{1F916} <b>\u0418\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C:</b> ${actor(by)}</blockquote>`);
}
__name(logBroadcast, "logBroadcast");
async function postRegistration(env, h, user, p) {
  const name2 = [user.first_name, user.last_name].filter(Boolean).join(" ") || "\u2014";
  await staffSend(
    env,
    h,
    "regs",
    `${em("yes")} <b>\u041D\u041E\u0412\u0410\u042F \u0420\u0415\u0413\u0418\u0421\u0422\u0420\u0410\u0426\u0418\u042F</b>
${LINE}
\u{1F464} <b>\u0418\u043C\u044F \u0432 TG:</b> ${esc(name2)}
\u{1F517} <b>Username:</b> ${user.username ? "@" + esc(user.username) : "\u2014"}
\u{1F194} <b>Telegram ID:</b> <code>${user.id}</code>
${LINE}
\u{1F3AD} <b>\u041D\u0438\u043A\u043D\u0435\u0439\u043C:</b> <code>${esc(p.nick)}</code>
\u{1F3AE} <b>WalkerX ID:</b> <code>${esc(p.gid)}</code>
${p.device === "pc" ? "\u{1F4BB} PC" : "\u{1F4F1} Mobile"}
${LINE}
\u{1F550} <b>\u0412\u0440\u0435\u043C\u044F:</b> ${mskFull(p.createdAt)}`
  );
}
__name(postRegistration, "postRegistration");
async function postPicks(env, h, id, map, ct, t, host, sid, lg = "") {
  const row2 = /* @__PURE__ */ __name((p) => `${lvEm(p.elo, p.played, lg)} ${p.cap ? "\u{1F451} " : ""}${esc(p.nick)} \u2014 ID: ${p.tg ? `<code>${p.tg}</code>` : "\u0434\u0435\u043C\u043E"} \u2014 <b>${p.played !== null && p.played < CALIB_MATCHES ? "\u043A\u0430\u043B\u0438\u0431\u0440\u043E\u0432\u043A\u0430" : p.elo + " ELO"}</b>`, "row");
  await staffSend(
    env,
    h,
    "picks",
    `\u{1F4CB} <b>\u041F\u0418\u041A\u0418 \u041C\u0410\u0422\u0427\u0410</b>
${em("shield")} <b>\u041B\u0438\u0433\u0430:</b> ${leagueName(lg)}
${mapEm(map)} <b>\u041A\u0430\u0440\u0442\u0430:</b> ${esc(map || "\u2014")}
\u{1F194} <b>Match ID:</b> #${id}
${LINE}
\u{1F499} <b>\u041A\u043E\u043C\u0430\u043D\u0434\u0430 1 \u2014 CT</b>
${ct.map(row2).join("\n")}
${LINE}
\u{1F9E1} <b>\u041A\u043E\u043C\u0430\u043D\u0434\u0430 2 \u2014 T</b>
${t.map(row2).join("\n")}
${LINE}
\u{1F464} <b>\u0425\u043E\u0441\u0442:</b> <code>${esc(host || "\u2014")}</code>
\u{1F194} <b>WalkerX ID \u0445\u043E\u0441\u0442\u0430:</b> <code>${esc(sid || "\u2014")}</code>`
  );
}
__name(postPicks, "postPicks");
function teamBlock(m, side, elo2) {
  const stats = m.stats || {};
  return m.roster.filter((p) => p.side === side).map((p) => {
    const s = stats[p.key] || [0, 0, 0], c = elo2[p.key];
    const tail = c ? c.calib ? "\u043A\u0430\u043B\u0438\u0431\u0440\u043E\u0432\u043A\u0430" : `${c.after} ELO (${c.delta > 0 ? "+" : ""}${c.delta})` : "\u0434\u0435\u043C\u043E";
    return `${c ? lvEm(c.after, c.calib ? 0 : null, m.lg) : "\u25AB\uFE0F"} ${p.cap ? "\u{1F451} " : ""}${esc(p.nick)} \xB7 <code>${s.join("/")}</code> \xB7 ${tail}`;
  }).join("\n");
}
__name(teamBlock, "teamBlock");
function shotCaption(m, from, elo2) {
  const won = m.winner || "ct";
  return `\u{1F4F8} <b>\u041C\u0410\u0422\u0427 \u0417\u0410\u0420\u0415\u0413\u0418\u0421\u0422\u0420\u0418\u0420\u041E\u0412\u0410\u041D</b>
${LINE}
\u{1F194} <b>Match:</b> #${m.id}
${em("shield")} <b>\u041B\u0438\u0433\u0430:</b> ${leagueName(m.lg)}
${mapEm(m.map)} <b>\u041A\u0430\u0440\u0442\u0430:</b> ${esc(m.map || "\u2014")}
\u{1F4CA} <b>\u0421\u0447\u0451\u0442:</b> ${m.score ? m.score.join(":") : "\u2014"}
\u{1F464} <b>\u041E\u0442:</b> ${from}
\u2705 <b>\u0417\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043B:</b> ${m.takerName ? personLink(m.takerName, m.taker) : "\u2014"}
${LINE}
\u{1F499} <b>CT</b> (\u0441\u0442\u0430\u0440\u0442) ${won === "ct" ? "\u{1F3C6}" : ""}
${teamBlock(m, "ct", elo2)}

\u{1F9E1} <b>T</b> (\u0441\u0442\u0430\u0440\u0442) ${won === "t" ? "\u{1F3C6}" : ""}
${teamBlock(m, "t", elo2)}`;
}
__name(shotCaption, "shotCaption");
function cancelText(m, score, reason, by, players) {
  const row2 = /* @__PURE__ */ __name((p) => {
    const r = p.tg ? players[p.tg] : void 0;
    return `${r ? lvEm(r.elo, r.played, m.lg) : "\u25AB\uFE0F"} ${esc(p.nick)} \u2014 ID: ${p.tg ? `<code>${p.tg}</code>` : "\u0434\u0435\u043C\u043E"} \u2014 <b>${r ? r.played < CALIB_MATCHES ? "\u043A\u0430\u043B\u0438\u0431\u0440\u043E\u0432\u043A\u0430" : r.elo + " ELO" : (p.elo ?? 1e3) + " ELO"}</b>`;
  }, "row");
  return `${em("no")} <b>\u041C\u0410\u0422\u0427 \u041E\u0422\u041C\u0415\u041D\u0401\u041D</b>

${em("shield")} <b>\u041B\u0438\u0433\u0430:</b> ${leagueName(m.lg)}
\u{1F194} <b>Match ID:</b> #${m.id}
${mapEm(m.map)} <b>\u041A\u0430\u0440\u0442\u0430:</b> ${esc(m.map || "\u2014")}
\u{1F4CA} <b>\u0421\u0447\u0451\u0442:</b> ${score ? score.join(":") : "\u2014"}
\u{1F4DD} <b>\u041F\u0440\u0438\u0447\u0438\u043D\u0430:</b> ${esc(reason)}
\u{1F464} <b>\u041E\u0442\u043C\u0435\u043D\u0438\u043B:</b> ${actor(by)}
${LINE}
\u{1F499} <b>\u041A\u043E\u043C\u0430\u043D\u0434\u0430 1 \u2014 CT</b>
${m.roster.filter((p) => p.side === "ct").map(row2).join("\n")}
${LINE}
\u{1F9E1} <b>\u041A\u043E\u043C\u0430\u043D\u0434\u0430 2 \u2014 T</b>
${m.roster.filter((p) => p.side === "t").map(row2).join("\n")}`;
}
__name(cancelText, "cancelText");
async function postReport(env, h, kind, now = Date.now()) {
  const span2 = kind === "day" ? 864e5 : 7 * 864e5;
  const d = await h.reportData(now - span2, now, kind === "day" ? 5 : 10);
  const recent = d.recent.length ? d.recent.map((r) => `  \u2022 <b>${esc(r.nick)}</b> \u2014 ${mskShort(r.at)}`).join("\n") : "  \u2022 \u043D\u0438\u043A\u043E\u0433\u043E";
  await staffSend(
    env,
    h,
    "report",
    `${em("calendar")} <b>${kind === "day" ? "\u0415\u0416\u0415\u0414\u041D\u0415\u0412\u041D\u042B\u0419" : "\u0415\u0416\u0415\u041D\u0415\u0414\u0415\u041B\u042C\u041D\u042B\u0419"} \u041E\u0422\u0427\u0401\u0422</b>
${em("calendar")} <i>\u0417\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 ${kind === "day" ? "24 \u0447\u0430\u0441\u0430" : "7 \u0434\u043D\u0435\u0439"}</i>
${LINE}

\u{1F465} <b>\u041D\u043E\u0432\u044B\u0435 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0438:</b> +${d.regs}
\u{1F3AE} <b>\u0421\u044B\u0433\u0440\u0430\u043D\u043D\u044B\u0445 \u043C\u0430\u0442\u0447\u0435\u0439:</b> ${d.matches}
\u2B50 <b>\u041F\u043E\u043A\u0443\u043F\u043E\u043A \u0437\u0430 Stars:</b> ${d.orders}${d.stars ? ` \xB7 ${d.stars} \u2B50` : ""}

${LINE}
${em("chart")} <b>\u0412\u0441\u0435\u0433\u043E \u0432 \u0431\u043E\u0442\u0435:</b>
   \u{1F464} \u0418\u0433\u0440\u043E\u043A\u043E\u0432: <b>${d.players}</b>
   ${em("trophy")} \u041C\u0430\u0442\u0447\u0435\u0439: <b>${d.total}</b>

${LINE}
\u{1F195} <b>\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0438:</b>
${recent}

${LINE}
\u{1F916} <i>\u0410\u0432\u0442\u043E-\u043E\u0442\u0447\u0451\u0442 | ${mskFull(now)}</i>`
  );
}
__name(postReport, "postReport");
async function onCron(env, h, at) {
  await postReport(env, h, "day", at);
  if (new Date(at + 3 * 36e5).getUTCDay() === 1) await postReport(env, h, "week", at);
}
__name(onCron, "onCron");

// src/abanner.ts
var AB = 1e3;
var AB_MAX = 14e5;
var AB_MINI = 32e4;
var AB_DAY = 6;
var AB_PAUSE = 24 * 36e5;
var N_MAX = 100;
var MS_MAX = 8e3;
var W_MIN = 320;
var W_MAX = 1e3;
var tag = /* @__PURE__ */ __name((b, i) => String.fromCharCode(b[i], b[i + 1], b[i + 2], b[i + 3]), "tag");
var u24 = /* @__PURE__ */ __name((b, i) => b[i] | b[i + 1] << 8 | b[i + 2] << 16, "u24");
var u32 = /* @__PURE__ */ __name((b, i) => (b[i] | b[i + 1] << 8 | b[i + 2] << 16) + b[i + 3] * 16777216, "u32");
function readUpload(b, min = 2) {
  const n = b.length > 60 ? u32(b, 4) + 8 : 0, big2 = n > 0 && n <= b.length ? readAnim(b.subarray(0, n), min) : null, rest = b.subarray(n);
  if (!big2) return null;
  if (!rest.length) return { big: big2, mini: null };
  const mini = rest.length <= AB_MINI ? readAnim(rest, min) : null;
  return mini && mini.w <= 480 && Math.abs(mini.ms - big2.ms) < 400 ? { big: big2, mini } : null;
}
__name(readUpload, "readUpload");
function readAnim(b, min = 2) {
  if (b.length < 60 || b.length > AB_MAX || tag(b, 0) !== "RIFF" || tag(b, 8) !== "WEBP" || tag(b, 12) !== "VP8X") return null;
  const end = Math.min(b.length, u32(b, 4) + 8), w = u24(b, 24) + 1, h = u24(b, 27) + 1;
  if (!(b[20] & 2) || w < W_MIN || w > W_MAX || Math.abs(w / h - 4) > 0.06) return null;
  const frames = [];
  let ms = 0;
  for (let i = 30; i + 8 <= end; ) {
    const t = tag(b, i), n = u32(b, i + 4), s = i + 8;
    if (s + n > end) return null;
    if (t === "ANMF") {
      if (n < 34 || u24(b, s) || u24(b, s + 3) || u24(b, s + 6) + 1 !== w || u24(b, s + 9) + 1 !== h || tag(b, s + 16) !== "VP8 ") return null;
      const len = u32(b, s + 20), v = s + 24, d = u24(b, s + 12);
      if (v + len > s + n || len < 12 || d < 20 || d > 3e3) return null;
      if (b[v] & 1 || b[v + 3] !== 157 || b[v + 4] !== 1 || b[v + 5] !== 42 || ((b[v + 6] | b[v + 7] << 8) & 16383) !== w || ((b[v + 8] | b[v + 9] << 8) & 16383) !== h) return null;
      frames.push({ vp8: b.slice(v, v + len), ms: d });
      ms += d;
    } else if (t !== "ANIM") return null;
    i = s + n + (n & 1);
  }
  return frames.length >= min && frames.length <= N_MAX && ms <= MS_MAX ? { w, h, ms, frames } : null;
}
__name(readAnim, "readAnim");
function riff(parts) {
  const size = parts.reduce((a, p) => a + 8 + p.d.length + (p.d.length & 1), 4), o = new Uint8Array(size + 8), v = new DataView(o.buffer);
  const put = /* @__PURE__ */ __name((i2, s) => {
    for (let k = 0; k < 4; k++) o[i2 + k] = s.charCodeAt(k);
  }, "put");
  put(0, "RIFF");
  v.setUint32(4, size, true);
  put(8, "WEBP");
  let i = 12;
  for (const p of parts) {
    put(i, p.t);
    v.setUint32(i + 4, p.d.length, true);
    o.set(p.d, i + 8);
    i += 8 + p.d.length + (p.d.length & 1);
  }
  return o;
}
__name(riff, "riff");
var w24 = /* @__PURE__ */ __name((o, i, n) => {
  o[i] = n & 255;
  o[i + 1] = n >> 8 & 255;
  o[i + 2] = n >> 16 & 255;
}, "w24");
var stillOf = /* @__PURE__ */ __name((vp8) => riff([{ t: "VP8 ", d: vp8 }]), "stillOf");
function writeAnim(a) {
  const x = new Uint8Array(10);
  x[0] = 2;
  w24(x, 4, a.w - 1);
  w24(x, 7, a.h - 1);
  return riff([{ t: "VP8X", d: x }, { t: "ANIM", d: new Uint8Array(6) }, ...a.frames.map((f) => {
    const d = new Uint8Array(24 + f.vp8.length + (f.vp8.length & 1));
    w24(d, 6, a.w - 1);
    w24(d, 9, a.h - 1);
    w24(d, 12, f.ms);
    d[15] = 2;
    d.set([86, 80, 56, 32], 16);
    new DataView(d.buffer).setUint32(20, f.vp8.length, true);
    d.set(f.vp8, 24);
    return { t: "ANMF", d };
  })]);
}
__name(writeAnim, "writeAnim");
var packOf = /* @__PURE__ */ __name((a) => a.frames.length > 1 ? writeAnim(a) : stillOf(a.frames[0].vp8), "packOf");
var coverOf = /* @__PURE__ */ __name((a) => stillOf(a.frames.reduce((x, f) => f.vp8.length > x.vp8.length ? f : x).vp8), "coverOf");
var bannerUrl = /* @__PURE__ */ __name((host, i) => i >= AB ? `https://${host}/api/bn/${i - AB}s` : `https://${host}/img/banner${i}.webp`, "bannerUrl");
var SHEET = { width: 1e3, height: 600, scale: 1.2 };
function sheetHtml(host, id, still = false) {
  const pic = /* @__PURE__ */ __name((w, h) => `<img src="https://${host}/api/bn/${id}${w}" style="height:${h}px">`, "pic");
  const L = still ? `<div>${pic("", 245)}</div><div style="margin-top:10px;width:480px">${pic("m", 120)}</div>` : `<div style="grid-template-columns:1fr 1fr">${Array.from({ length: 8 }, (_, k) => pic("f" + k, 120)).join("")}</div><div style="grid-template-columns:repeat(4,1fr);margin-top:10px">${Array.from({ length: 4 }, (_, k) => pic("g" + k, 60)).join("")}</div>`;
  return `<!doctype html><html><body style="margin:0;width:${SHEET.width}px;height:${SHEET.height}px;background:#0B0B0C;padding:10px;box-sizing:border-box"><style>img{display:block;width:100%;border-radius:10px;object-fit:cover}div{display:grid;gap:10px}</style>${L}</body></html>`;
}
__name(sheetHtml, "sheetHtml");
var BAN_RULE = "\u0443\u0436\u0435 \u0432\u0438\u0434\u0435\u043D \u0432\u0441\u0435\u043C. \u0415\u0441\u043B\u0438 \u043D\u0430 \u043D\u0451\u043C 18+, \u0440\u0435\u043A\u043B\u0430\u043C\u0430 \u0438\u043B\u0438 \u043E\u0441\u043A\u043E\u0440\u0431\u043B\u0435\u043D\u0438\u044F, \u0436\u043C\u0438 \xAB\u0421\u043D\u044F\u0442\u044C\xBB.";
var bannerHead = /* @__PURE__ */ __name((clan) => head(clan ? "\u{1F3F0} <b>\u0411\u0430\u043D\u043D\u0435\u0440 \u043A\u043B\u0430\u043D\u0430</b>" : "\u{1F3AC} <b>\u0410\u043D\u0438\u043C\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0439 \u0431\u0430\u043D\u043D\u0435\u0440</b>"), "bannerHead");
var bannerText = /* @__PURE__ */ __name((j) => bannerHead(j.tg < 0) + (j.tg < 0 ? `<blockquote>\u{1F3F0} <b>\u041A\u043B\u0430\u043D:</b> ${esc(j.nick)}
\u{1F464} <b>\u041F\u043E\u0441\u0442\u0430\u0432\u0438\u043B:</b> ${j.by ? who(j.by.nick, j.by.tg, j.by.user ?? void 0) : "\u2014"}
\u{1F3AC} <b>\u0427\u0442\u043E \u044D\u0442\u043E:</b> ${j.ms ? `\u0432\u0438\u0434\u0435\u043E \u0438\u043B\u0438 \u0433\u0438\u0444\u043A\u0430, ${(j.ms / 1e3).toFixed(1).replace(".", ",")} \u0441` : "\u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0430"}
\u0411\u0430\u043D\u043D\u0435\u0440 ${BAN_RULE}</blockquote>` : `<blockquote>\u{1F464} <b>\u0418\u0433\u0440\u043E\u043A:</b> ${who(j.nick, j.tg, j.user ?? void 0)}
\u23F1 <b>\u0414\u043B\u0438\u043D\u0430:</b> ${(j.ms / 1e3).toFixed(1).replace(".", ",")} \u0441
\u0411\u0430\u043D\u043D\u0435\u0440 ${BAN_RULE}</blockquote>`), "bannerText");
async function postClanAvatar(env, h, clan, by, dataUrl) {
  const t = await staffTopic(h, "logs"), m = /^data:(image\/(jpeg|png|webp));base64,(.+)$/.exec(dataUrl);
  if (!t || !env.BOT_TOKEN || !m) return;
  const text = head("\u{1F3F0} <b>\u0410\u0432\u0430\u0442\u0430\u0440\u043A\u0430 \u043A\u043B\u0430\u043D\u0430</b>") + `<blockquote>\u{1F3F0} <b>\u041A\u043B\u0430\u043D:</b> ${esc(clan.name)}
\u{1F464} <b>\u041F\u043E\u0441\u0442\u0430\u0432\u0438\u043B:</b> ${who(by.nick, by.tg, by.user)}
\u041A\u0430\u0440\u0442\u0438\u043D\u043A\u0430 \u0443\u0436\u0435 \u0432\u0438\u0434\u043D\u0430 \u0432\u0441\u0435\u043C. \u0415\u0441\u043B\u0438 \u043D\u0430 \u043D\u0435\u0439 18+, \u0440\u0435\u043A\u043B\u0430\u043C\u0430 \u0438\u043B\u0438 \u043E\u0441\u043A\u043E\u0440\u0431\u043B\u0435\u043D\u0438\u044F, \u0436\u043C\u0438 \xAB\u0421\u043D\u044F\u0442\u044C\xBB.</blockquote>`;
  const r = await botApiForm(
    env.BOT_TOKEN,
    "sendPhoto",
    { chat_id: t.chat, message_thread_id: String(t.topic), caption: text, parse_mode: "HTML", reply_markup: JSON.stringify({ inline_keyboard: [[{ text: "\u274C \u0421\u043D\u044F\u0442\u044C", callback_data: `bn:c${clan.id}:${clan.av}` }]] }) },
    { field: "photo", name: "clan." + (m[2] === "jpeg" ? "jpg" : m[2]), type: m[1], data: Uint8Array.from(atob(m[3]), (c) => c.charCodeAt(0)) }
  );
  if (!r.ok) console.warn("clan avatar log", r.description);
}
__name(postClanAvatar, "postClanAvatar");
async function postBanner(env, h, host, j, img) {
  const t = await staffTopic(h, "logs");
  if (!t || !env.BOT_TOKEN) return null;
  const markup = { inline_keyboard: [[{ text: "\u25B6\uFE0F \u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C", url: `https://${host}/api/bn/${j.id}` }, { text: "\u274C \u0421\u043D\u044F\u0442\u044C", callback_data: "bn:" + j.id }]] };
  if (img) {
    const r2 = await botApiForm(env.BOT_TOKEN, "sendPhoto", { chat_id: t.chat, message_thread_id: String(t.topic), caption: bannerText(j), parse_mode: "HTML", reply_markup: JSON.stringify(markup) }, { field: "photo", name: "banner.jpg", type: "image/jpeg", data: img });
    if (r2.ok) return { chat: t.chat, msg: r2.result.message_id };
    console.warn("banner sheet", r2.description);
  }
  const r = await botApi(env.BOT_TOKEN, "sendMessage", { chat_id: t.chat, message_thread_id: t.topic, text: bannerText(j), parse_mode: "HTML", link_preview_options: { is_disabled: true }, reply_markup: markup });
  if (!r.ok) throw new Error("banner log: " + r.description);
  return { chat: t.chat, msg: r.result.message_id, text: true };
}
__name(postBanner, "postBanner");
async function onBannerButton(env, h, host, cb, allowed, by) {
  const token = env.BOT_TOKEN, say3 = /* @__PURE__ */ __name((text, show_alert = false) => botApi(token, "answerCallbackQuery", { callback_query_id: cb.id, text, show_alert }), "say");
  if (!allowed) {
    await say3("\u0421\u043D\u0438\u043C\u0430\u0442\u044C \u0431\u0430\u043D\u043D\u0435\u0440\u044B \u043C\u043E\u0433\u0443\u0442 \u0432\u043B\u0430\u0434\u0435\u043B\u0435\u0446 \u0438 \u0430\u0434\u043C\u0438\u043D\u044B.", true);
    return;
  }
  const edit = /* @__PURE__ */ __name(async (text) => {
    if (cb.message) await botApi(token, cb.message.photo ? "editMessageCaption" : "editMessageText", { chat_id: cb.message.chat.id, message_id: cb.message.message_id, [cb.message.photo ? "caption" : "text"]: text, parse_mode: "HTML", link_preview_options: { is_disabled: true } });
  }, "edit");
  const av = /^bn:c(\d+):(\d+)$/.exec(String(cb.data));
  if (av) {
    const r2 = await h.clanAvOff(Number(av[1]), Number(av[2]), by.nick, by.tg), done = /* @__PURE__ */ __name((line2) => edit(head("\u{1F3F0} <b>\u0410\u0432\u0430\u0442\u0430\u0440\u043A\u0430 \u043A\u043B\u0430\u043D\u0430</b>") + `<blockquote>${line2}</blockquote>`), "done");
    if (!r2.ok) {
      await say3("\u042D\u0442\u043E\u0439 \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0438 \u0443\u0436\u0435 \u043D\u0435\u0442: \u0435\u0451 \u0441\u043D\u044F\u043B\u0438 \u0438\u043B\u0438 \u043A\u043B\u0430\u043D \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u043B \u0434\u0440\u0443\u0433\u0443\u044E.", true);
      await done("\u041A\u0430\u0440\u0442\u0438\u043D\u043A\u0438 \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435\u0442: \u0435\u0451 \u0443\u0436\u0435 \u0441\u043D\u044F\u043B\u0438, \u0438\u043B\u0438 \u043A\u043B\u0430\u043D \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u043B \u0434\u0440\u0443\u0433\u0443\u044E.");
      return;
    }
    await say3("\u041A\u0430\u0440\u0442\u0438\u043D\u043A\u0430 \u0441\u043D\u044F\u0442\u0430, \u043B\u0438\u0434\u0435\u0440\u0443 \u043D\u0430\u043F\u0438\u0441\u0430\u043B.");
    await done(`\u{1F3F0} <b>\u041A\u043B\u0430\u043D:</b> ${esc(r2.clan)}
\u274C <b>\u0421\u043D\u044F\u043B:</b> ${actor(by)}`);
    return;
  }
  const id = Math.floor(Number(String(cb.data).slice(3))), r = await h.abOff(id, by.nick, by.tg, "");
  if (!r.ok) {
    await say3("\u042D\u0442\u043E\u0433\u043E \u0431\u0430\u043D\u043D\u0435\u0440\u0430 \u0443\u0436\u0435 \u043D\u0435\u0442: \u0435\u0433\u043E \u0441\u043D\u044F\u043B\u0438 \u0438\u043B\u0438 \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u043B\u0438 \u0434\u0440\u0443\u0433\u043E\u0439.", true);
    await edit(bannerHead(false) + "<blockquote>\u0411\u0430\u043D\u043D\u0435\u0440\u0430 \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435\u0442: \u0435\u0433\u043E \u0443\u0436\u0435 \u0441\u043D\u044F\u043B\u0438, \u0438\u043B\u0438 \u0441\u0442\u043E\u0438\u0442 \u0434\u0440\u0443\u0433\u043E\u0439.</blockquote>");
    return;
  }
  const clan = r.tg < 0;
  await say3(clan ? "\u0411\u0430\u043D\u043D\u0435\u0440 \u0441\u043D\u044F\u0442, \u043B\u0438\u0434\u0435\u0440\u0443 \u043D\u0430\u043F\u0438\u0441\u0430\u043B." : "\u0411\u0430\u043D\u043D\u0435\u0440 \u0441\u043D\u044F\u0442, \u0438\u0433\u0440\u043E\u043A\u0443 \u043D\u0430\u043F\u0438\u0441\u0430\u043B.");
  await edit(bannerHead(clan) + `<blockquote>${clan ? `\u{1F3F0} <b>\u041A\u043B\u0430\u043D:</b> ${esc(r.nick)}` : `\u{1F464} <b>\u0418\u0433\u0440\u043E\u043A:</b> ${who(r.nick, r.tg, r.user ?? void 0)}`}
\u274C <b>\u0421\u043D\u044F\u043B:</b> ${actor(by)}
\u041D\u043E\u0432\u044B\u0439 \u0431\u0430\u043D\u043D\u0435\u0440 ${clan ? "\u043A\u043B\u0430\u043D" : "\u0438\u0433\u0440\u043E\u043A"} \u0441\u043C\u043E\u0436\u0435\u0442 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0447\u0435\u0440\u0435\u0437 \u0441\u0443\u0442\u043A\u0438.</blockquote>`);
  if (!clan) await tellOff(token, host, r.tg, "");
}
__name(onBannerButton, "onBannerButton");
async function tellOff(token, host, tg, reason) {
  await dm(token, host, tg, `${em("shield")} <b>\u0410\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F \u0441\u043D\u044F\u043B\u0430 \u0442\u0432\u043E\u0439 \u0430\u043D\u0438\u043C\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0439 \u0431\u0430\u043D\u043D\u0435\u0440</b>
${reason ? `\u041F\u0440\u0438\u0447\u0438\u043D\u0430: ${esc(reason)}` : "\u041D\u0430 \u0431\u0430\u043D\u043D\u0435\u0440\u0435 \u043D\u0435\u043B\u044C\u0437\u044F 18+, \u0440\u0435\u043A\u043B\u0430\u043C\u0443 \u0438 \u043E\u0441\u043A\u043E\u0440\u0431\u043B\u0435\u043D\u0438\u044F."}
\u041D\u043E\u0432\u044B\u0439 \u043C\u043E\u0436\u043D\u043E \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0447\u0435\u0440\u0435\u0437 24 \u0447\u0430\u0441\u0430.`, { text: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch", icon: "game" });
}
__name(tellOff, "tellOff");

// src/hubposts.ts
var TOPICS = [
  { kind: "ranked", name: "Ranked", icons: ["\u26A1", "\u26A1\uFE0F", "\u{1F525}"] },
  { kind: "history", name: "\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u0438\u0433\u0440", icons: ["\u{1F310}", "\u{1F3C6}", "\u{1F4CA}", "\u{1F4C8}"] },
  { kind: "wins", name: "\u0412\u044B\u0438\u0433\u0440\u044B\u0448\u0438", icons: ["\u{1F389}", "\u{1F381}", "\u{1F48E}"] },
  { kind: "punish", name: "\u041D\u0430\u043A\u0430\u0437\u0430\u043D\u0438\u0435", icons: ["\u203C\uFE0F", "\u2757", "\u26A0\uFE0F"] }
];
var KIND_ARG = { ranked: "ranked", history: "history", \u0438\u0441\u0442\u043E\u0440\u0438\u044F: "history", wins: "wins", \u0432\u044B\u0438\u0433\u0440\u044B\u0448\u0438: "wins", punish: "punish", \u043D\u0430\u043A\u0430\u0437\u0430\u043D\u0438\u0435: "punish", \u043D\u0430\u043A\u0430\u0437\u0430\u043D\u0438\u044F: "punish" };
var POST_GAP_MS = 11e3;
var DAILY_RENDERS = 110;
async function appHost(h) {
  return await h.getSetting("app_host") || "app.clutchfaceit.com";
}
__name(appHost, "appHost");
var MAP_EMOJI = {
  sandstone: "5854948646822357601",
  province: "5854754140638421616",
  rust: "5857458587055433968",
  breeze: "5855196586694418823",
  sakura: "5855076250300718717",
  zone7: "5857139054373510335",
  dune: "5857094244979712532"
};
var WIN_EMOJI = { drop: "5461151367559141950", box: "5445221832074483553" };
function mapEm(name2) {
  const id = MAP_EMOJI[mapSlug(name2)];
  return id ? `<tg-emoji emoji-id="${id}">\u{1F5FA}</tg-emoji>` : em("map");
}
__name(mapEm, "mapEm");
function readyText(id, map, host, sid) {
  const t = /* @__PURE__ */ __name((v, n = 24) => esc(String(v || "").slice(0, n)), "t");
  return `<blockquote>${em("swords")} <b>\u041C\u0410\u0422\u0427 #${id} \xB7 \u0413\u041E\u0422\u041E\u0412 \u041A \u0418\u0413\u0420\u0415</b></blockquote>
${mapEm(map)} \u041A\u0430\u0440\u0442\u0430: <b>${t(map)}</b>
${em("user")} \u0425\u043E\u0441\u0442: <b>${t(host)}</b> \xB7 WalkerX ID <code>${t(sid, 16) || "\u2014"}</code>
${em("hourglass")} \u0417\u0430\u0439\u0434\u0438 \u0432 \u043B\u043E\u0431\u0431\u0438 \u0437\u0430 <b>5 \u043C\u0438\u043D\u0443\u0442</b>

\u041F\u043E\u0441\u043B\u0435 \u0438\u0433\u0440\u044B \u043E\u0442\u043F\u0440\u0430\u0432\u044C \u0441\u043A\u0440\u0438\u043D \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u0430 \u0432 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0438 ${em("down")}`;
}
__name(readyText, "readyText");
function achDmText(list) {
  const TR = { c: "\u043E\u0431\u044B\u0447\u043D\u043E\u0435", r: "\u0440\u0435\u0434\u043A\u043E\u0435", e: "\u044D\u043F\u0438\u0447\u0435\u0441\u043A\u043E\u0435", l: "\u043B\u0435\u0433\u0435\u043D\u0434\u0430\u0440\u043D\u043E\u0435" };
  const n = /* @__PURE__ */ __name((v) => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, " "), "n");
  if (list.length === 1) {
    const a = list[0];
    const extra = a.bn != null ? ` \u0438 \u0431\u0430\u043D\u043D\u0435\u0440 \xAB${esc(a.t)}\xBB` : a.pt ? " \u0438 \u043D\u0430\u0448\u0438\u0432\u043A\u0430 \u0432 \u043F\u0440\u043E\u0444\u0438\u043B\u044C" : "";
    const note = a.rw === "lvl10" ? `
${em("rocket")} \u0411\u0430\u043D\u043D\u0435\u0440 10 \u0443\u0440\u043E\u0432\u043D\u044F \u0442\u0435\u043F\u0435\u0440\u044C \u0442\u0432\u043E\u0439 \u043D\u0430\u0432\u0441\u0435\u0433\u0434\u0430` : a.rw === "lvl" ? `
${em("rocket")} \u0411\u0430\u043D\u043D\u0435\u0440 \u0442\u0432\u043E\u0435\u0433\u043E \u0443\u0440\u043E\u0432\u043D\u044F \u0443\u0436\u0435 \u0432 \u043F\u0440\u043E\u0444\u0438\u043B\u0435` : "";
    return `<blockquote>${em("trophy")} <b>\u0414\u041E\u0421\u0422\u0418\u0416\u0415\u041D\u0418\u0415 \u0412\u042B\u041F\u041E\u041B\u041D\u0415\u041D\u041E</b></blockquote>
<b>\xAB${esc(a.t)}\xBB</b> \xB7 ${TR[a.tier] || ""}
${esc(a.c)}

${em("yes")} \u041D\u0430\u0433\u0440\u0430\u0434\u0430: <b>+${n(a.coins)} Clutch Coins</b>${extra}${note}

\u0417\u0430\u0431\u0435\u0440\u0438 \u0435\u0451 \u0432 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0438 ${em("down")}`;
  }
  const show = list.slice(0, 8), more = list.length - show.length;
  const sum = list.reduce((x, a) => x + a.coins, 0), nb = list.filter((a) => a.bn != null).length;
  const bw = nb % 10 === 1 && nb % 100 !== 11 ? "\u0431\u0430\u043D\u043D\u0435\u0440" : nb % 10 >= 2 && nb % 10 <= 4 && (nb % 100 < 12 || nb % 100 > 14) ? "\u0431\u0430\u043D\u043D\u0435\u0440\u0430" : "\u0431\u0430\u043D\u043D\u0435\u0440\u043E\u0432";
  return `<blockquote>${em("trophy")} <b>\u0414\u041E\u0421\u0422\u0418\u0416\u0415\u041D\u0418\u042F \u0412\u042B\u041F\u041E\u041B\u041D\u0415\u041D\u042B \xB7 ${list.length}</b></blockquote>
` + show.map((a) => `${em("yes")} \xAB${esc(a.t)}\xBB \u2014 +${n(a.coins)}`).join("\n") + (more > 0 ? `
\u2026\u0438 \u0435\u0449\u0451 ${more}` : "") + `

\u0412\u0441\u0435\u0433\u043E: <b>+${n(sum)} Clutch Coins</b>${nb ? ` \u0438 ${nb} ${bw}` : ""}

\u0417\u0430\u0431\u0435\u0440\u0438 \u0432 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0438 ${em("down")}`;
}
__name(achDmText, "achDmText");
function inviteText(text) {
  const nick = text.replace(/ зовёт тебя в пати$/, "");
  return `<blockquote>${em("invite")} <b>\u041F\u0420\u0418\u0413\u041B\u0410\u0428\u0415\u041D\u0418\u0415 \u0412 \u041F\u0410\u0422\u0418</b></blockquote>
<b>${esc(nick)}</b> \u0437\u043E\u0432\u0451\u0442 \u0442\u0435\u0431\u044F \u0432 \u043F\u0430\u0442\u0438. \u041F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435 \u0436\u0438\u0432\u0451\u0442 2 \u043C\u0438\u043D\u0443\u0442\u044B ${em("down")}`;
}
__name(inviteText, "inviteText");
function foundText() {
  return `<blockquote>${em("bell")} <b>\u041C\u0410\u0422\u0427 \u041D\u0410\u0419\u0414\u0415\u041D</b></blockquote>
${em("timer")} \u0423 \u0442\u0435\u0431\u044F <b>1 \u043C\u0438\u043D\u0443\u0442\u0430</b>, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u0438\u043D\u044F\u0442\u044C \u043C\u0430\u0442\u0447, \u0438\u043D\u0430\u0447\u0435 \u043C\u0435\u0441\u0442\u043E \u0443\u0439\u0434\u0451\u0442 \u0434\u0440\u0443\u0433\u043E\u043C\u0443.

${em("right")} \u0416\u043C\u0438 \xAB\u041F\u0440\u0438\u043D\u044F\u0442\u044C \u043C\u0430\u0442\u0447\xBB`;
}
__name(foundText, "foundText");
var tgLink = /* @__PURE__ */ __name((chat2, id) => `https://t.me/c/${String(chat2).replace(/^-100/, "")}/${id}`, "tgLink");
function kindByName(name2) {
  const n = name2.toLowerCase();
  if (n.includes("ranked") || n.includes("\u0440\u0430\u043D\u043A\u0435\u0434")) return "ranked";
  if (n.includes("\u0438\u0441\u0442\u043E\u0440\u0438") || n.includes("history")) return "history";
  if (n.includes("\u0432\u044B\u0438\u0433\u0440") || n.includes("win")) return "wins";
  if (n.includes("\u043D\u0430\u043A\u0430\u0437") || n.includes("punish") || n.includes("\u0431\u0430\u043D")) return "punish";
  return null;
}
__name(kindByName, "kindByName");
async function hubCommand(env, h, host, m) {
  const token = env.BOT_TOKEN, chat2 = m.chat.id;
  const reply = /* @__PURE__ */ __name((text) => botApi(token, "sendMessage", {
    chat_id: chat2,
    text,
    parse_mode: "HTML",
    message_thread_id: m.message_thread_id,
    reply_parameters: { message_id: m.message_id, allow_sending_without_reply: true }
  }), "reply");
  const who2 = await botApi(token, "getChatMember", { chat_id: chat2, user_id: m.from.id });
  if (!who2.ok || !["creator", "administrator"].includes(who2.result.status)) {
    await reply("\u041D\u0430\u0441\u0442\u0440\u043E\u0438\u0442\u044C \u0433\u0440\u0443\u043F\u043F\u0443 \u043C\u043E\u0436\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0430\u0434\u043C\u0438\u043D.");
    return;
  }
  const arg = ((m.text || "").trim().split(/\s+/)[1] || "").toLowerCase();
  if (arg === "status") {
    await reply(await hubStatus(h));
    return;
  }
  if (arg === "off") {
    for (const k of ["hub_chat", ...TOPICS.map((t) => "hub_" + t.kind)]) await h.setSetting(k, null);
    await reply("\u0413\u0440\u0443\u043F\u043F\u0430 \u043E\u0442\u0432\u044F\u0437\u0430\u043D\u0430: \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438 \u043C\u0430\u0442\u0447\u0435\u0439 \u0441\u044E\u0434\u0430 \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435 \u043F\u0440\u0438\u0445\u043E\u0434\u044F\u0442.");
    return;
  }
  if (!m.chat.is_forum) {
    await reply("\u0412\u043A\u043B\u044E\u0447\u0438 \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445 \u0433\u0440\u0443\u043F\u043F\u044B \xAB\u0422\u0435\u043C\u044B\xBB (Topics), \u043F\u043E\u0442\u043E\u043C \u0441\u043D\u043E\u0432\u0430 \u043D\u0430\u043F\u0438\u0448\u0438 /hub.");
    return;
  }
  const me = await botApi(token, "getMe", {});
  const rights = me.ok ? await botApi(token, "getChatMember", { chat_id: chat2, user_id: me.result.id }) : null;
  if (!rights || !rights.ok || rights.result.status !== "administrator" || !rights.result.can_manage_topics) {
    await reply("\u0421\u0434\u0435\u043B\u0430\u0439 \u0431\u043E\u0442\u0430 \u0430\u0434\u043C\u0438\u043D\u043E\u043C \u0441 \u043F\u0440\u0430\u0432\u043E\u043C \xAB\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0442\u0435\u043C\u0430\u043C\u0438\xBB, \u043F\u043E\u0442\u043E\u043C \u0441\u043D\u043E\u0432\u0430 \u043D\u0430\u043F\u0438\u0448\u0438 /hub.");
    return;
  }
  await h.setSetting("app_host", host);
  const prevChat = await h.getSetting("hub_chat");
  if (prevChat !== String(chat2)) for (const t of TOPICS) await h.setSetting("hub_" + t.kind, null);
  await h.setSetting("hub_chat", String(chat2));
  if (m.message_thread_id) {
    const kind = KIND_ARG[arg] || kindByName(m.reply_to_message?.forum_topic_created?.name || "");
    if (!kind) {
      await reply("\u041D\u0435 \u043F\u043E\u043D\u044F\u043B, \u0447\u0442\u043E \u044D\u0442\u043E \u0437\u0430 \u0442\u0435\u043C\u0430. \u041D\u0430\u043F\u0438\u0448\u0438 \u0437\u0434\u0435\u0441\u044C <code>/hub ranked</code>, <code>/hub history</code>, <code>/hub wins</code> \u0438\u043B\u0438 <code>/hub punish</code>.");
      return;
    }
    await h.setSetting("hub_" + kind, String(m.message_thread_id));
    await reply(kind === "punish" ? "\u2705 \u0421\u044E\u0434\u0430 \u0431\u0443\u0434\u0443\u0442 \u043F\u0440\u0438\u0445\u043E\u0434\u0438\u0442\u044C \u043D\u0430\u043A\u0430\u0437\u0430\u043D\u0438\u044F: \u0432\u0430\u0440\u043D\u044B, \u043C\u0443\u0442\u044B \u0438 \u0431\u0430\u043D\u044B." : `\u2705 \u0421\u044E\u0434\u0430 \u0431\u0443\u0434\u0443\u0442 \u043F\u0440\u0438\u0445\u043E\u0434\u0438\u0442\u044C \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438 \xAB${TOPICS.find((t) => t.kind === kind).name}\xBB.`);
    return;
  }
  if (KIND_ARG[arg]) {
    await reply("\u041D\u0430\u043F\u0438\u0448\u0438 \u044D\u0442\u0443 \u043A\u043E\u043C\u0430\u043D\u0434\u0443 \u0432\u043D\u0443\u0442\u0440\u0438 \u043D\u0443\u0436\u043D\u043E\u0439 \u0442\u0435\u043C\u044B.");
    return;
  }
  const icons = await botApi(token, "getForumTopicIconStickers", {});
  const pick2 = /* @__PURE__ */ __name((want) => {
    for (const w of want) {
      const s = (icons.result || []).find((x) => x.emoji && x.emoji.replace(/\uFE0F/g, "") === w.replace(/\uFE0F/g, ""));
      if (s && s.custom_emoji_id) return s.custom_emoji_id;
    }
    return void 0;
  }, "pick");
  const lines = [];
  for (const t of TOPICS) {
    if (await h.getSetting("hub_" + t.kind)) {
      lines.push(`\u2022 ${t.name} \u2014 \u0443\u0436\u0435 \u0435\u0441\u0442\u044C`);
      continue;
    }
    const made = await botApi(token, "createForumTopic", { chat_id: chat2, name: t.name, icon_custom_emoji_id: pick2(t.icons) });
    if (!made.ok) {
      lines.push(`\u2022 ${t.name} \u2014 \u043D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C: ${esc(made.description || "?")}`);
      continue;
    }
    await h.setSetting("hub_" + t.kind, String(made.result.message_thread_id));
    await botApi(token, "closeForumTopic", { chat_id: chat2, message_thread_id: made.result.message_thread_id });
    lines.push(`\u2022 ${t.name} \u2014 \u0441\u043E\u0437\u0434\u0430\u043D\u0430`);
  }
  await reply(`\u2705 \u0413\u0440\u0443\u043F\u043F\u0430 <b>${esc(m.chat.title || "")}</b> \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0430.
${lines.join("\n")}

\u0422\u0435\u043C\u044B \u0437\u0430\u043A\u0440\u044B\u0442\u044B: \u043F\u0438\u0441\u0430\u0442\u044C \u0432 \u043D\u0438\u0445 \u043C\u043E\u0433\u0443\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0430\u0434\u043C\u0438\u043D\u044B \u0438 \u0431\u043E\u0442.`);
}
__name(hubCommand, "hubCommand");
async function hubStatus(h) {
  const chat2 = await h.getSetting("hub_chat");
  if (!chat2) return "\u0413\u0440\u0443\u043F\u043F\u0430 \u043D\u0435 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0430. \u041D\u0430\u043F\u0438\u0448\u0438 /hub.";
  const lines = [];
  for (const t of TOPICS) {
    const id = await h.getSetting("hub_" + t.kind);
    lines.push(`\u2022 ${t.name}: ${id ? `<a href="${tgLink(chat2, id)}">\u0442\u0435\u043C\u0430 #${id}</a>` : "\u043D\u0435 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D\u0430"}`);
  }
  const st = await h.postStatus();
  const log = st.log.map((l) => `${l.ok ? "\u2705" : "\u26A0\uFE0F"} ${l.kind} \xB7 ${l.link ? `<a href="${l.link}">\u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435</a>` : esc(l.info)}`).join("\n");
  return `\u{1F4CB} <b>\u0413\u0440\u0443\u043F\u043F\u0430 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0430</b>
${lines.join("\n")}

\u0412 \u043E\u0447\u0435\u0440\u0435\u0434\u0438: ${st.queue} \xB7 \u043A\u0430\u0440\u0442\u0438\u043D\u043E\u043A \u0441\u0435\u0433\u043E\u0434\u043D\u044F: ${st.renders}/${DAILY_RENDERS}` + (log ? `

\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438:
${log}` : "");
}
__name(hubStatus, "hubStatus");
var clampInt = /* @__PURE__ */ __name((v, lo, hi, def) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : def;
}, "clampInt");
var cleanNick = /* @__PURE__ */ __name((v) => String(v ?? "").replace(/[\u0000-\u001f<>[\]]/g, "").trim().slice(0, 24) || "\u2014", "cleanNick");
var numStr = /* @__PURE__ */ __name((v, re2) => {
  const s = String(v ?? "").trim();
  return re2.test(s) ? s : "\u2014";
}, "numStr");
var tagNick = /* @__PURE__ */ __name((nick, tag2) => (tag2 ? `[${tag2}] ` : "") + nick, "tagNick");
function buildRanked(host, user, me, b) {
  const id = Math.floor(Number(b.id));
  if (!Number.isSafeInteger(id) || id <= 0) return null;
  const map = MAPS[mapSlug(String(b.map || ""))] || "";
  let wrSum = { ct: 0, t: 0 };
  const side = /* @__PURE__ */ __name((s) => (Array.isArray(b[s]) ? b[s].slice(0, 5) : []).map((p) => {
    if (p && p.me) {
      wrSum[s] += me.sp ? Math.round(me.wins / me.sp * 100) : 0;
      return {
        nick: me.nick,
        elo: me.elo,
        calib: me.played < 10,
        played: me.played,
        nc: me.nc || void 0,
        tag: me.tag || void 0,
        tc: me.tc || void 0,
        kd: me.kills || me.deaths ? (me.kills / Math.max(1, me.deaths)).toFixed(2) : "\u2014",
        avg: me.sp ? (me.kills / me.sp).toFixed(1) : "\u2014",
        banner: seenBanner(me.banner) ? bannerUrl(host, me.banner) : null,
        bpos: focusOf(me.banner),
        cap: !!p.cap
      };
    }
    const nick = cleanNick(p?.nick);
    wrSum[s] += clampInt(p?.wr, 0, 100, 50);
    const played = clampInt(p?.played, 0, 1e6, 0), bn = clampInt(p?.bEq, -1, BANNERS_TOTAL - 1, -1);
    return {
      nick,
      elo: clampInt(p?.elo, 100, 5e3, 1e3),
      calib: played < 10,
      played,
      kd: numStr(p?.kd, /^\d{1,2}\.\d{1,2}$/),
      avg: numStr(p?.avg, /^\d{1,3}(\.\d)?$/),
      banner: bn >= 0 ? `https://${host}/img/banner${bn}.webp` : null,
      bpos: BANNER_FOCUS[bn] ?? bannerFocus(bn) ?? 70,
      cap: !!p?.cap,
      // live lobbies send the other real players' clan tag and gradient nick too
      tag: /^[A-Za-z0-9]{2,5}$/.test(String(p?.tag ?? "")) ? String(p.tag) : void 0,
      tc: p?.tc && ncById(String(p.tc)) ? String(p.tc) : void 0,
      nc: p?.nc && ncById(String(p.nc)) ? String(p.nc) : void 0
    };
  }), "side");
  const ct = side("ct"), t = side("t");
  if (!ct.length || !t.length) return null;
  const hostNick = cleanNick(b.host);
  const hostIsMe = Array.isArray(b.ct) && Array.isArray(b.t) && [...b.ct, ...b.t].some((p) => p && p.me && cleanNick(p.nick) === hostNick);
  void user;
  return {
    id,
    league: leagueName(String(b.lg ?? "")),
    map,
    ct,
    t,
    ctWr: Math.round(wrSum.ct / ct.length),
    tWr: Math.round(wrSum.t / t.length),
    host: { nick: hostIsMe ? me.nick : hostNick, avatar: hostIsMe && me.avatar ? `https://${host}/api/av/u${user.id}` : null, nc: hostIsMe && me.nc ? me.nc : void 0, tag: hostIsMe && me.tag ? me.tag : void 0, tc: hostIsMe && me.tc ? me.tc : void 0 }
  };
}
__name(buildRanked, "buildRanked");
function buildResult(m, changes, nc = {}, banners = {}, tags = {}) {
  const byKey = new Map(changes.map((c) => [c.key, c]));
  const stats = m.stats || {};
  const sc = m.score && m.score.length === 2 ? [m.score[0], m.score[1]] : null;
  const rounds = sc ? sc[0] + sc[1] : 24;
  const winner = m.winner || "ct";
  const players = m.roster.map((p) => {
    const s = stats[p.key] || [0, 0, 0];
    const c = byKey.get(p.key);
    return {
      nick: p.nick,
      side: p.side,
      k: s[0],
      a: s[1],
      d: s[2],
      rating: ratingOf(s[0], s[1], s[2], rounds),
      elo: c ? c.after : p.elo ?? 1e3,
      calib: c ? c.calib : false,
      delta: c ? c.delta : null,
      mvp: false,
      nc: p.tg ? nc[p.tg] : void 0,
      tag: p.tg && tags[p.tg] ? tags[p.tg].t : void 0,
      tc: p.tg && tags[p.tg] ? tags[p.tg].c || void 0 : void 0,
      banner: p.tg && seenBanner(banners[p.tg]) ? banners[p.tg] : void 0,
      bpos: p.tg ? focusOf(banners[p.tg]) : 70
    };
  });
  const mvp = mvpOf(players.map((p, i) => ({ key: String(i), k: p.k, a: p.a, d: p.d })), rounds);
  if (mvp !== null) players[Number(mvp)].mvp = true;
  return { id: m.id, league: leagueName(m.lg), map: MAPS[mapSlug(m.map)] || m.map || "", winner, score: sc, players };
}
__name(buildResult, "buildResult");
var BANNER_FOCUS = C.bannerFocus;
var seenBanner = /* @__PURE__ */ __name((i) => i >= 0 && i < BANNERS_TOTAL || i >= AB, "seenBanner");
var focusOf = /* @__PURE__ */ __name((i) => i >= AB ? 50 : BANNER_FOCUS[i] ?? bannerFocus(i) ?? 70, "focusOf");
var SKINS = [["Butterfly \xABLegacy\xBB", "legend", "butterfly"], ["M4A1 \xABBubblegum\xBB", "epic", "m4"], ["Karambit \xABScratch\xBB", "legend", "karambit"], ["AKR \xABNecromancer\xBB", "epic", "akr"]];
var CASE_NAMES = ["Crimson", "Emerald", "Cobalt", "Violet", "Onyx", "Ember", "Gold", "Jack", "WTFBOB", "\u043D\u0435\u0434\u0435\u043B\u0438"];
function buildWin(user, nick, b) {
  const kind = String(b.kind);
  const idx = Math.floor(Number(b.idx));
  const src = b.src === "wheel" ? "wheel" : "case";
  const caseName = src === "wheel" ? "\u041A\u043E\u043B\u0435\u0441\u043E \u043F\u0440\u0438\u0437\u043E\u0432" : CASE_NAMES[Math.floor(Number(b.ci))];
  if (!caseName) return null;
  const base = { nick, tg: user.id, caseName, amount: 0, src };
  if (kind === "coin") {
    const amt = Math.floor(Number(b.amt));
    if (!Number.isSafeInteger(amt) || amt < 1 || amt > 1e5) return null;
    const rar = ["common", "rare", "epic", "legend"].find((r) => r === b.rar) || "common";
    return { ...base, amount: amt, kind: "coin", rarity: rar, title: `${amt} Clutch Coins`, sub: "Coins \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B \u043D\u0430 \u0431\u0430\u043B\u0430\u043D\u0441", img: "card/coins.png" };
  }
  const fr = C.frames[idx], bn = bannerInfo(idx);
  if (kind === "prem") return { ...base, kind: "frame", rarity: "legend", title: `Premium \u043D\u0430 ${idx} \u0434\u043D\u0435\u0439`, sub: "\u0423\u0436\u0435 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442", img: "img/premcrown.webp" };
  if (kind === "frame" && fr && !goneFrame(idx)) return { ...base, kind: "frame", rarity: fr[1], title: `\u0420\u0430\u043C\u043A\u0430 \xAB${fr[0]}\xBB`, sub: idx === WCASE.frame ? "\u042D\u043A\u0441\u043A\u043B\u044E\u0437\u0438\u0432: \u0442\u043E\u043B\u044C\u043A\u043E \u0438\u0437 \u043A\u0435\u0439\u0441\u0430 \u043D\u0435\u0434\u0435\u043B\u0438" : "\u041D\u0430\u0433\u0440\u0430\u0434\u0430 \u0436\u0434\u0451\u0442 \u0442\u0435\u0431\u044F \u0432 \u0438\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u0435", img: `img/frame${idx}.webp` };
  if (kind === "banner" && bn) return { ...base, kind: "banner", rarity: bn.rarity, title: `\u0411\u0430\u043D\u043D\u0435\u0440 \xAB${bn.name}\xBB`, sub: idx === WHEEL_BANNER ? "\u042D\u043A\u0441\u043A\u043B\u044E\u0437\u0438\u0432: \u0442\u043E\u043B\u044C\u043A\u043E \u0438\u0437 \u0440\u0443\u043B\u0435\u0442\u043A\u0438" : idx === WCASE.banner ? "\u042D\u043A\u0441\u043A\u043B\u044E\u0437\u0438\u0432: \u0442\u043E\u043B\u044C\u043A\u043E \u0438\u0437 \u043A\u0435\u0439\u0441\u0430 \u043D\u0435\u0434\u0435\u043B\u0438" : "\u041D\u0430\u0433\u0440\u0430\u0434\u0430 \u0436\u0434\u0451\u0442 \u0442\u0435\u0431\u044F \u0432 \u0438\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u0435", img: `img/banner${idx}.webp`, pos: BANNER_FOCUS[idx] ?? bannerFocus(idx) ?? 70 };
  if (kind === "skin" && SKINS[idx]) return { ...base, kind: "skin", rarity: SKINS[idx][1], title: SKINS[idx][0], sub: "\u041D\u0430\u0433\u0440\u0430\u0434\u0430 \u0436\u0434\u0451\u0442 \u0442\u0435\u0431\u044F \u0432 \u0438\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u0435", img: `card/${SKINS[idx][2]}.webp` };
  return null;
}
__name(buildWin, "buildWin");
function captionOf2(kind, d) {
  if (kind === "ranked") {
    const r = d;
    return `${em("game")} <b>\u041C\u0430\u0442\u0447:</b> #${r.id}
${em("shield")} <b>\u041B\u0438\u0433\u0430:</b> ${esc(r.league)}
${mapEm(r.map)} <b>\u041A\u0430\u0440\u0442\u0430:</b> ${esc(r.map || "\u2014")}
${em("user")} <b>\u0425\u043E\u0441\u0442:</b> ${esc(tagNick(r.host.nick, r.host.tag))}

${em("timer")} \u0418\u0433\u0440\u0430 \u0438\u0434\u0451\u0442 \u0434\u043E 13 \u0440\u0430\u0443\u043D\u0434\u043E\u0432.`;
  }
  if (kind === "history") {
    const r = d;
    const mvp = r.players.find((p) => p.mvp);
    const winH2 = r.winner === "ct" ? "t" : "ct";
    const sc = r.score ? `${winH2 === "ct" ? r.score[0] : r.score[1]}:${winH2 === "t" ? r.score[0] : r.score[1]}` : "\u2014";
    return `${em("shield")} <b>\u041B\u0438\u0433\u0430:</b> ${esc(r.league)}
${em("game")} <b>\u041C\u0430\u0442\u0447:</b> #${r.id}
${em("mvp")} <b>MVP:</b> ${esc(mvp ? tagNick(mvp.nick, mvp.tag) : "\u2014")}
${mapEm(r.map)} <b>\u041A\u0430\u0440\u0442\u0430:</b> ${esc(r.map || "\u2014")}
${em("chart")} <b>\u0421\u0447\u0451\u0442 CT:T:</b> ${sc}
<i>\u0421\u0442\u043E\u0440\u043E\u043D\u044B \u0432\u0442\u043E\u0440\u043E\u0439 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u044B</i>`;
  }
  const w = d;
  const who2 = `<a href="tg://user?id=${w.tg}">${esc(w.nick)}</a>`;
  const what = w.kind === "coin" ? `<b>${w.amount}</b> Clutch Coins` : `<b>${esc(w.title)}</b>`;
  return `${ownId("gift") ? em("gift") : `<tg-emoji emoji-id="${WIN_EMOJI.drop}">\u{1F4AB}</tg-emoji>`} ${who2} \u0432\u044B\u0431\u0438\u043B ${what} \xB7 ${RARITY[w.rarity][0].toLowerCase()}
` + (w.src === "wheel" ? "\u{1F3A1} \u041A\u043E\u043B\u0435\u0441\u043E \u043F\u0440\u0438\u0437\u043E\u0432" : `${ownId("case") ? em("case") : `<tg-emoji emoji-id="${WIN_EMOJI.box}">\u{1F4E6}</tg-emoji>`} ${w.caseName === "\u043D\u0435\u0434\u0435\u043B\u0438" ? "\u041A\u0435\u0439\u0441 \u043D\u0435\u0434\u0435\u043B\u0438" : `\u041A\u0435\u0439\u0441 \xAB${esc(w.caseName)}\xBB`}`);
}
__name(captionOf2, "captionOf");
function cardOf(kind, base, d) {
  if (kind === "ranked") return { html: rankedCard(base, d), size: RANKED_SIZE };
  if (kind === "history") return { html: resultCard(base, d), size: RESULT_SIZE };
  const w = d;
  return { html: winCard(base, { ...w, img: base + w.img }), size: WIN_SIZE };
}
__name(cardOf, "cardOf");
var plain5 = /* @__PURE__ */ __name((html) => html.replace(/<tg-emoji emoji-id="\d+">([^<]*)<\/tg-emoji>/g, "$1"), "plain");
async function draw(env, h, page4) {
  const day2 = new Date(Date.now() + 3 * 36e5).toISOString().slice(0, 10), used = await h.getSetting("render_day") === day2 ? Number(await h.getSetting("render_n") || 0) : 0;
  if (!env.BROWSER || used >= DAILY_RENDERS) return null;
  const { html, size } = page4();
  await h.setSetting("render_day", day2);
  await h.setSetting("render_n", String(used + 1));
  const res = await env.BROWSER.quickAction("screenshot", {
    html,
    viewport: { width: size.width, height: size.height, deviceScaleFactor: size.scale },
    gotoOptions: { waitUntil: "networkidle0", timeout: 25e3 },
    screenshotOptions: { type: "jpeg", quality: 92 }
  });
  if (!res.ok) throw new Error(`screenshot ${res.status}: ${(await res.text()).slice(0, 300)}`);
  return new Uint8Array(await res.arrayBuffer());
}
__name(draw, "draw");
async function runBanner(env, h, j, textOnly) {
  const host = await h.getSetting("app_host") || "app.clutchfaceit.com";
  return postBanner(env, h, host, j, textOnly ? null : await draw(env, h, () => ({ html: sheetHtml(host, j.id, !j.ms), size: SHEET })));
}
__name(runBanner, "runBanner");
async function runPost(env, h, kind, raw, textOnly = false) {
  const job = raw && typeof raw === "object" && "card" in raw ? raw : { card: raw };
  const data = job.card;
  const dms = job.dms || [];
  const token = env.BOT_TOKEN;
  const chat2 = await h.getSetting("hub_chat");
  const topic = chat2 ? await h.getSetting("hub_" + kind) : null;
  const host = await h.getSetting("app_host") || job.host || "app.clutchfaceit.com";
  if (!token || (!chat2 || !topic) && !dms.length) return null;
  const caption = captionOf2(kind, data);
  const where2 = { chat_id: chat2, message_thread_id: topic, parse_mode: "HTML" };
  const img = textOnly ? null : await draw(env, h, () => cardOf(kind, `https://${host}/`, data));
  let posted = null;
  let fileId = null;
  if (chat2 && topic) {
    if (img) {
      const send = /* @__PURE__ */ __name((cap) => botApiForm(
        token,
        "sendPhoto",
        { ...where2, caption: cap },
        { field: "photo", name: kind + ".jpg", type: "image/jpeg", data: img }
      ), "send");
      let r = await send(caption);
      if (!r.ok && /emoji|entit/i.test(r.description || "")) r = await send(plain5(caption));
      if (!r.ok) throw new Error("sendPhoto: " + r.description);
      posted = { chat: chat2, msg: r.result.message_id };
      const big2 = (r.result.photo || []).reduce((x, p) => !x || p.width > x.width ? p : x, null);
      fileId = big2 ? big2.file_id : null;
    } else {
      let r = await botApi(token, "sendMessage", { ...where2, text: caption });
      if (!r.ok) r = await botApi(token, "sendMessage", { ...where2, text: plain5(caption) });
      if (!r.ok) throw new Error("sendMessage: " + r.description);
      posted = { chat: chat2, msg: r.result.message_id, text: true };
    }
  }
  for (const d of dms) {
    if (img) {
      const r = await dmPhoto(token, host, d.tg, fileId || img, d.text, d.button);
      if (r.ok) {
        if (!fileId && r.fileId) fileId = r.fileId;
        continue;
      }
    }
    await dm(token, host, d.tg, d.text, d.button);
  }
  return posted || (dms.length ? { chat: "", msg: 0, dmOnly: true } : null);
}
__name(runPost, "runPost");

// src/emojipack.ts
var GAP = 3e3;
var GAP_MAX = 24e3;
var readAt = 0;
async function loadOwn(h) {
  if (Date.now() - readAt < 6e4) return;
  readAt = Date.now();
  setOwn(await h.getSetting("emoji_own"));
}
__name(loadOwn, "loadOwn");
var row = /* @__PURE__ */ __name((key) => PACK.find((p) => p[0] === key), "row");
var sticker = /* @__PURE__ */ __name((key) => ({ sticker: "attach://" + key, format: /\.webm$/.test(row(key)[1]) ? "video" : "animated", emoji_list: [row(key)[2]] }), "sticker");
async function fileOf(env, origin, key) {
  const f = row(key)[1], name2 = f.includes(".") ? f : f + ".tgs", r = await env.ASSETS.fetch(new Request(`${origin}/card/emoji/${name2}`));
  if (!r.ok) throw new Error("no file " + name2);
  return { name: name2, type: /\.webm$/.test(name2) ? "video/webm" : "application/x-tgsticker", data: new Uint8Array(await r.arrayBuffer()) };
}
__name(fileOf, "fileOf");
var readSet = /* @__PURE__ */ __name((token, name2) => botApi(token, "getStickerSet", { name: name2 }), "readSet");
var say2 = /* @__PURE__ */ __name((token, to, text, kb) => botApi(token, "sendMessage", { chat_id: to, text, parse_mode: "HTML", link_preview_options: { is_disabled: true }, ...kb ? { reply_markup: kb } : {} }), "say");
var progress = /* @__PURE__ */ __name((j) => {
  const w = Math.ceil((j.at - Date.now()) / 6e4), head2 = `${j.redo ? "\u041E\u0431\u043D\u043E\u0432\u043B\u044F\u044E" : "\u0421\u043E\u0431\u0438\u0440\u0430\u044E"} \u043D\u0430\u0431\u043E\u0440: <b>${j.n - j.left.length} \u0438\u0437 ${j.n}</b>
`;
  return head2 + (j.at - Date.now() > 45e3 ? `Telegram \u043F\u0440\u043E\u0441\u0438\u0442 \u043F\u043E\u0434\u043E\u0436\u0434\u0430\u0442\u044C ${w} \u043C\u0438\u043D: \u0443 \u043D\u0435\u0433\u043E \u043B\u0438\u043C\u0438\u0442 \u043D\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0443. \u0414\u0430\u043B\u044C\u0448\u0435 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0443 \u0441\u0430\u043C, \u043D\u0430\u0436\u0438\u043C\u0430\u0442\u044C \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043D\u0430\u0434\u043E.` : "\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u044E \u043F\u043E \u043E\u0434\u043D\u043E\u043C\u0443, \u044D\u0442\u043E \u0437\u0430\u0439\u043C\u0451\u0442 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u043C\u0438\u043D\u0443\u0442, \u0447\u0430\u0442 \u043C\u043E\u0436\u043D\u043E \u0437\u0430\u043A\u0440\u044B\u0442\u044C. \u041D\u0430\u043F\u0438\u0448\u0443, \u043A\u043E\u0433\u0434\u0430 \u0432\u0441\u0451 \u0431\u0443\u0434\u0435\u0442 \u0433\u043E\u0442\u043E\u0432\u043E.");
}, "progress");
async function keep(h, set) {
  const ids = {};
  for (const s of set?.stickers || []) {
    const k = packKey(s.emoji || "");
    if (k && s.custom_emoji_id && !ids[k]) ids[k] = s.custom_emoji_id;
  }
  if (Object.keys(ids).length) {
    const json3 = JSON.stringify(ids);
    await h.setSetting("emoji_own", json3);
    setOwn(json3);
    readAt = Date.now();
  }
  return ids;
}
__name(keep, "keep");
async function finish(token, h, to, name2, made, fail) {
  const ids = await keep(h, (await readSet(token, name2)).result), link = `https://t.me/addemoji/${name2}`;
  if (!Object.keys(ids).length) {
    await say2(token, to, "\u041D\u0430\u0431\u043E\u0440 \u0435\u0441\u0442\u044C, \u043D\u043E Telegram \u043F\u043E\u043A\u0430 \u043D\u0435 \u043E\u0442\u0434\u0430\u043B \u0435\u0433\u043E \u044D\u043C\u043E\u0434\u0437\u0438. \u041E\u0442\u043F\u0440\u0430\u0432\u044C /emoji \u0435\u0449\u0451 \u0440\u0430\u0437 \u0447\u0435\u0440\u0435\u0437 \u043C\u0438\u043D\u0443\u0442\u0443.");
    return false;
  }
  const has = PACK.filter(([k]) => ids[k]).map(([k]) => k), lv = has.filter((k) => /^(lv|ql)\d/.test(k)), rest = has.filter((k) => !lv.includes(k));
  await say2(
    token,
    to,
    `${em("logo")} <b>${made ? "\u041D\u0430\u0431\u043E\u0440 \u0433\u043E\u0442\u043E\u0432" : "\u041D\u0430\u0431\u043E\u0440 Clutch Faceit"} \xB7 ${has.length} \u044D\u043C\u043E\u0434\u0437\u0438</b>

${rest.map(em).join(" ")}` + (lv.length ? `

<b>\u0423\u0440\u043E\u0432\u043D\u0438</b>
${lv.map(em).join(" ")}` : "") + `

\u0411\u043E\u0442 \u0443\u0436\u0435 \u0441\u0442\u0430\u0432\u0438\u0442 \u0438\u0445 \u0432 \u0441\u0432\u043E\u0438 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F. \u0414\u043E\u0431\u0430\u0432\u044C \u043D\u0430\u0431\u043E\u0440 \u0438 \u0441\u0435\u0431\u0435, \u043A\u043D\u043E\u043F\u043A\u0430 \u043D\u0438\u0436\u0435.

\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F: <code>/emoji \u043F\u0440\u0438\u043C\u0435\u0440</code>
\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0438: <code>/emoji \u043E\u0431\u043D\u043E\u0432\u0438\u0442\u044C</code>
\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u043F\u0440\u0435\u0436\u043D\u0438\u0435 \u044D\u043C\u043E\u0434\u0437\u0438: <code>/emoji \u0432\u044B\u043A\u043B</code>` + (fail.length ? `

Telegram \u043D\u0435 \u043F\u0440\u0438\u043D\u044F\u043B: ${esc(fail.join("; ").slice(0, 700))}` : ""),
    { inline_keyboard: [[{ text: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u044D\u043C\u043E\u0434\u0437\u0438", url: link }], [{ text: "\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F \u043D\u0430\u0431\u043E\u0440\u043E\u043C", url: `https://t.me/share/url?url=${encodeURIComponent(link)}` }]] }
  );
  return true;
}
__name(finish, "finish");
async function emojiCommand(env, h, origin, owner, arg) {
  const token = env.BOT_TOKEN;
  if (/^(off|выкл)/i.test(arg)) {
    await h.emojiJob(null);
    await h.setSetting("emoji_own", null);
    setOwn(null);
    readAt = Date.now();
    await say2(token, owner, "\u0413\u043E\u0442\u043E\u0432\u043E: \u0431\u043E\u0442 \u0441\u043D\u043E\u0432\u0430 \u0441\u0442\u0430\u0432\u0438\u0442 \u043F\u0440\u0435\u0436\u043D\u0438\u0435 \u044D\u043C\u043E\u0434\u0437\u0438. \u041D\u0430\u0431\u043E\u0440 \u043E\u0441\u0442\u0430\u043B\u0441\u044F \u0443 \u0442\u0435\u0431\u044F, \u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0435\u0433\u043E \u0432 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F: /emoji");
    return;
  }
  if (/^(пример|demo)/i.test(arg)) {
    await samples(env, h, owner);
    return;
  }
  const busy2 = await h.emojiBusy();
  if (busy2) {
    await say2(token, owner, progress(busy2));
    return;
  }
  const me = await botApi(token, "getMe", {});
  const bot = me.result?.username;
  if (!bot) {
    await say2(token, owner, "Telegram \u043D\u0435 \u043E\u0442\u0432\u0435\u0442\u0438\u043B, \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437 \u0447\u0435\u0440\u0435\u0437 \u043C\u0438\u043D\u0443\u0442\u0443.");
    return;
  }
  const name2 = `clutch_by_${bot}`, all = PACK.map(([k]) => k), set = await readSet(token, name2), redo = /^(new|обнов)/i.test(arg) && set.ok;
  if (!set.ok && !/STICKERSET_INVALID|not found/i.test(set.description || "")) {
    await say2(token, owner, `Telegram \u043D\u0435 \u043E\u0442\u0432\u0435\u0442\u0438\u043B: <code>${esc(set.description || "")}</code>. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437 \u0447\u0435\u0440\u0435\u0437 \u043C\u0438\u043D\u0443\u0442\u0443.`);
    return;
  }
  const there = new Set((set.result?.stickers || []).map((s) => packKey(s.emoji || "")));
  const left2 = redo ? all : all.filter((k) => !there.has(k));
  if (!left2.length) {
    await finish(token, h, owner, name2, false, []);
    return;
  }
  const job = { to: owner, name: name2, origin, left: left2, n: left2.length, redo, made: !set.ok, fail: [], msg: 0, at: Date.now(), gap: GAP, try: 0, flood: 0 };
  job.msg = (await say2(token, owner, progress(job))).result?.message_id || 0;
  await h.emojiJob(job);
}
__name(emojiCommand, "emojiCommand");
async function emojiStep(env, h, j) {
  const token = env.BOT_TOKEN, tell2 = /* @__PURE__ */ __name(() => j.msg ? botApi(token, "editMessageText", { chat_id: j.to, message_id: j.msg, text: progress(j), parse_mode: "HTML" }) : null, "tell");
  const stop = /* @__PURE__ */ __name(async (why = "") => {
    await say2(token, j.to, `\u041D\u0435 \u0432\u044B\u0448\u043B\u043E \u0441\u043E\u0431\u0440\u0430\u0442\u044C \u043D\u0430\u0431\u043E\u0440 \u0434\u043E \u043A\u043E\u043D\u0446\u0430: <code>${esc(why || "\u0431\u0435\u0437 \u043F\u0440\u0438\u0447\u0438\u043D\u044B")}</code>. \u041E\u0442\u043F\u0440\u0430\u0432\u044C /emoji \u043F\u043E\u0437\u0436\u0435, \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0443 \u0441 \u0442\u043E\u0433\u043E \u0436\u0435 \u043C\u0435\u0441\u0442\u0430.`);
    return null;
  }, "stop");
  const again = /* @__PURE__ */ __name(async (r, set2) => {
    const wait = waitAsked(r);
    if (wait) {
      if (++j.flood > 30) return stop(r.description);
      j.gap = Math.min(j.gap * 2, GAP_MAX);
    } else if (++j.try > 5) return stop(r.description);
    j.at = Date.now() + (wait ? wait * 1e3 + 2e3 : 1e4);
    if (wait > 45) {
      await keep(h, set2);
      await tell2();
    }
    return j;
  }, "again");
  const now = await readSet(token, j.name), none = !now.ok && /STICKERSET_INVALID|not found/i.test(now.description || ""), set = now.result;
  if (!now.ok && !none) return again(now);
  const old = new Map((set?.stickers || []).map((s) => [packKey(s.emoji || ""), s.file_id]));
  if (!j.redo) j.left = j.left.filter((k) => !old.has(k));
  if (j.left.length) {
    const k = j.left[0], was = old.get(k), F = { [k]: await fileOf(env, j.origin, k) }, f = { user_id: String(j.to), name: j.name };
    const r = none ? await botApiFiles(token, "createNewStickerSet", { ...f, title: "Clutch Faceit", sticker_type: "custom_emoji", stickers: JSON.stringify([sticker(k)]) }, F) : was ? await botApiFiles(token, "replaceStickerInSet", { ...f, old_sticker: was, sticker: JSON.stringify(sticker(k)) }, F) : await botApiFiles(token, "addStickerToSet", { ...f, sticker: JSON.stringify(sticker(k)) }, F);
    if (r.ok) {
      j.left.shift();
      j.try = j.flood = 0;
    } else if (waitAsked(r) || !r.error_code || r.error_code >= 500 || none) return again(r, set);
    else {
      j.fail.push(`${row(k)[2]} ${r.description || ""}`);
      j.left.shift();
      j.try = 0;
    }
  }
  if (j.left.length) {
    j.at = Date.now() + j.gap;
    if ((j.n - j.left.length) % 5 === 0) await tell2();
    return j;
  }
  if (j.msg) await botApi(token, "deleteMessage", { chat_id: j.to, message_id: j.msg });
  await finish(token, h, j.to, j.name, j.made, j.fail);
  return null;
}
__name(emojiStep, "emojiStep");
async function samples(env, h, to) {
  const token = env.BOT_TOKEN, host = await appHost(h), m = { id: 128, map: "Sandstone", score: [13, 9], lg: "" };
  const L = [
    [inviteText("Player \u0437\u043E\u0432\u0451\u0442 \u0442\u0435\u0431\u044F \u0432 \u043F\u0430\u0442\u0438"), { text: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u0430\u0442\u0438", icon: "party" }],
    [foundText(), { text: "\u041F\u0440\u0438\u043D\u044F\u0442\u044C \u043C\u0430\u0442\u0447", icon: "yes" }],
    [readyText(128, "Sandstone", "Player", "1024"), { text: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043C\u0430\u0442\u0447", icon: "game" }],
    [resultText(m, { win: true, calib: false, before: 1188, after: 1213, delta: 25, kad: [21, 4, 13], played: 34, coins: 41, prem: false }), { text: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch", icon: "game" }],
    [resultText({ ...m, id: 129, lg: "q" }, { win: false, calib: false, before: 1759, after: 1738, delta: -21, kad: [12, 6, 17], played: 12, coins: 32, prem: false, std: { games: 12, need: 20, rate: 0.97, min: 0.9 } }), { text: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch", icon: "game" }]
  ];
  await say2(token, to, `${em("eyes")} <b>\u041F\u0440\u0438\u043C\u0435\u0440\u044B</b>
\u0422\u0430\u043A \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u0431\u043E\u0442\u0430 \u0432\u0438\u0434\u044F\u0442 \u0438\u0433\u0440\u043E\u043A\u0438. \u041C\u0430\u0442\u0447\u0438 \u0438 \u0446\u0438\u0444\u0440\u044B \u0432\u044B\u0434\u0443\u043C\u0430\u043D\u043D\u044B\u0435.`);
  for (const [t, b] of L) await dm(token, host, to, t, b);
}
__name(samples, "samples");

// src/live.ts
var LV = {
  party: 3,
  size: 10,
  shown: 5,
  accMs: 6e4,
  capMs: 9e3,
  pickMs: 2e4,
  teamsMs: 3600,
  banMs: 25e3,
  loadMs: 4600,
  botAcc: [700, 6e3],
  botPick: [1500, 3500],
  botBan: [2500, 6e3],
  invTtl: 12e4,
  roomTtl: 3 * 36e5,
  chat: 40,
  cancelVotes: 7,
  chatGap: 3e3,
  chatMax: 5,
  chatWin: 25e3,
  // one player: a message every 3 s, 5 in 25 s (30.12, owner; the app counts down on the button)
  etaWin: 20 * 6e4,
  etaMin: 3
  // «≈ N min to the match» needs 3 players who joined within 20 minutes
};
var CANCEL_WHY = ["\u0418\u0433\u0440\u043E\u043A \u043D\u0435 \u0437\u0430\u0448\u0451\u043B \u0432 \u043B\u043E\u0431\u0431\u0438", "\u0425\u043E\u0441\u0442 \u043D\u0435 \u0441\u043E\u0437\u0434\u0430\u043B \u043B\u043E\u0431\u0431\u0438", "\u041F\u0440\u043E\u0431\u043B\u0435\u043C\u044B \u0441 \u0438\u0433\u0440\u043E\u0439 \u0438\u043B\u0438 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C", "\u0414\u0440\u0443\u0433\u043E\u0435"];
var MAPS2 = ["Sandstone", "Rust", "Province", "Zone 7", "Dune", "Breeze", "Sakura"];
var BOT_NAMES = [
  "Halcyon",
  "Feelz",
  "Nova",
  "Ferox",
  "Rexa",
  "NeoN",
  "Hex",
  "Oldfrager",
  "Raze",
  "Kira",
  "Volt",
  "Myth",
  "Toxa",
  "Saint",
  "Rush",
  "Draco",
  "Lumen",
  "Zephyr",
  "Krait",
  "Vexa",
  "Onyx",
  "Pulse",
  "Sable",
  "Tempo",
  "Wraith",
  "Axel",
  "Blitz",
  "Cobra",
  "Dusk",
  "Ember"
];
function newLive() {
  return { v: 1, pSeq: 0, lSeq: 0, bSeq: 0, parties: [], lobbies: [], bots: {} };
}
__name(newLive, "newLive");
var isBot = /* @__PURE__ */ __name((k) => k[0] === "b", "isBot");
var rnd2 = /* @__PURE__ */ __name((a, b) => a + Math.floor(Math.random() * (b - a + 1)), "rnd");
var BOT_FRAMES = [0, 1, 2, 3, 4, 6, 7, 8, 9];
var shuf = /* @__PURE__ */ __name((a) => a.map((x) => [Math.random(), x]).sort((p, q2) => p[0] - q2[0]).map((p) => p[1]), "shuf");
function partyOf(L, k) {
  return L.parties.find((p) => p.mem.includes(k));
}
__name(partyOf, "partyOf");
function lobbyOf(L, k) {
  return L.lobbies.find((l) => l.pl.includes(k) && !l.left.includes(k));
}
__name(lobbyOf, "lobbyOf");
function unitOf(L, k) {
  const p = partyOf(L, k);
  return p ? p.mem.slice() : [k];
}
__name(unitOf, "unitOf");
function makeBot(L) {
  const used = new Set(Object.values(L.bots).map((b) => b.nick));
  const free = BOT_NAMES.filter((n) => !used.has(n));
  const nick = free.length ? free[rnd2(0, free.length - 1)] : "Bot" + (L.bSeq + 1);
  const k = "b" + ++L.bSeq, elo2 = rnd2(850, 2250), played = rnd2(25, 400);
  const bot = { k, nick, elo: elo2, played, kd: (0.75 + Math.random() * 0.8).toFixed(2), avg: (11 + Math.random() * 12).toFixed(1), wr: rnd2(38, 66), fEq: Math.random() < 0.5 ? BOT_FRAMES[rnd2(0, BOT_FRAMES.length - 1)] : -1, bEq: Math.random() < 0.6 ? rnd2(0, 12) : -1 };
  L.bots[k] = bot;
  return bot;
}
__name(makeBot, "makeBot");
var no = /* @__PURE__ */ __name((error) => ({ ok: false, error }), "no");
var OK = { ok: true };
function leadParty(L, k) {
  let p = partyOf(L, k);
  if (!p) {
    p = { id: ++L.pSeq, lead: k, mem: [k], inv: [] };
    L.parties.push(p);
  }
  return p;
}
__name(leadParty, "leadParty");
function busy(L, k) {
  const l = lobbyOf(L, k);
  return !!l && l.st !== "wait" && !l.done;
}
__name(busy, "busy");
function freeDone(L, ks) {
  for (const l of L.lobbies) if (l.st === "room" && l.done) {
    for (const k of ks) if (l.pl.includes(k) && !l.left.includes(k)) l.left.push(k);
  }
}
__name(freeDone, "freeDone");
function invite(L, me, who2, now, nick) {
  if (me === who2) return no("self");
  if (busy(L, me)) return no("in_match");
  const p = leadParty(L, me);
  if (p.lead !== me) return no("not_lead");
  if (p.mem.includes(who2)) return no("in_party");
  p.inv = p.inv.filter((i) => now - i.at < LV.invTtl);
  if (p.inv.some((i) => i.k === who2)) return OK;
  if (p.mem.length + p.inv.length >= LV.party) return no("party_full");
  p.inv.push({ k: who2, at: now });
  return { ok: true, notify: [{ k: who2, text: nick + " \u0437\u043E\u0432\u0451\u0442 \u0442\u0435\u0431\u044F \u0432 \u043F\u0430\u0442\u0438", inv: p.id }] };
}
__name(invite, "invite");
function addBotToParty(L, me, now) {
  if (busy(L, me)) return no("in_match");
  const p = leadParty(L, me);
  if (p.lead !== me) return no("not_lead");
  if (p.mem.length + p.inv.length >= LV.party) return no("party_full");
  const l = lobbyOf(L, me);
  if (l && l.pl.length >= LV.size) return no("lobby_full");
  const b = makeBot(L);
  p.mem.push(b.k);
  if (l) {
    l.pl.push(b.k);
    regroup(L, l);
    if (l.pl.length >= LV.size) startAccept(l, now);
  }
  return OK;
}
__name(addBotToParty, "addBotToParty");
function acceptInvite(L, me, id, now, can2 = anyone) {
  const p = L.parties.find((x) => x.id === id);
  if (!p || !p.lead || !p.mem.includes(p.lead) || !p.inv.some((i) => i.k === me && now - i.at < LV.invTtl)) return no("no_invite");
  if (busy(L, me)) return no("in_match");
  freeDone(L, [me]);
  if (p.mem.length >= LV.party) return no("party_full");
  const lob = lobbyOf(L, p.lead);
  if (lob && lob.st !== "wait") return no("in_match");
  if (lob && !lob.pl.includes(me) && lob.pl.length >= LV.size) return no("lobby_full");
  if (lob && !mayPlay(lob, [me], can2)) return no("no_qual");
  leave(L, me);
  p.inv = p.inv.filter((i) => i.k !== me);
  p.mem.push(me);
  if (lob && !lob.pl.includes(me)) {
    lob.pl.push(me);
    joined(L, lob, 1, now);
  }
  if (lob) {
    regroup(L, lob);
    if (lob.pl.length >= LV.size) startAccept(lob, now);
  }
  return { ok: true, notify: [{ k: p.lead, text: "joined" }] };
}
__name(acceptInvite, "acceptInvite");
function declineInvite(L, me, id) {
  const p = L.parties.find((x) => x.id === id);
  if (p) p.inv = p.inv.filter((i) => i.k !== me);
  return OK;
}
__name(declineInvite, "declineInvite");
function kick(L, me, who2) {
  const p = partyOf(L, me);
  if (!p || p.lead !== me || who2 === me) return no("not_lead");
  if (busy(L, me)) return no("in_match");
  if (!p.mem.includes(who2)) {
    p.inv = p.inv.filter((i) => i.k !== who2);
    return OK;
  }
  p.mem = p.mem.filter((k) => k !== who2);
  const l = lobbyOf(L, me);
  if (l) {
    l.pl = l.pl.filter((k) => k !== who2);
    regroup(L, l);
  }
  return OK;
}
__name(kick, "kick");
function leave(L, me) {
  const p = partyOf(L, me);
  const l = lobbyOf(L, me);
  if (l && l.st !== "wait") return no("in_match");
  if (p) {
    p.mem = p.mem.filter((k) => k !== me);
    if (p.lead === me) p.lead = p.mem.find((k) => !isBot(k)) || "";
    if (!p.lead) {
      if (l) l.pl = l.pl.filter((k) => !p.mem.includes(k));
      p.mem = [];
      p.inv = [];
    }
  }
  if (l) {
    l.pl = l.pl.filter((k) => k !== me);
    regroup(L, l);
  }
  return OK;
}
__name(leave, "leave");
function newLobby(L, now, lg = "") {
  const l = { id: ++L.lSeq, ...lg === "q" ? { lg: "q" } : {}, st: "wait", due: 0, at: now, pl: [], acc: [], botAt: {}, grp: {}, caps: [], tA: [], tB: [], picks: [], bans: [], map: -1, host: "", sid: "", match: 0, chat: [], cv: [], left: [], done: "" };
  L.lobbies.push(l);
  return l;
}
__name(newLobby, "newLobby");
var lgOf = /* @__PURE__ */ __name((l) => l.lg ?? "", "lgOf");
var anyone = /* @__PURE__ */ __name(() => true, "anyone");
var mayPlay = /* @__PURE__ */ __name((l, ks, can2) => !l.lg || ks.every((k) => isBot(k) || can2(k)), "mayPlay");
function keepOpen(L, now) {
  for (const lg of ["", "q"]) if (!L.lobbies.some((l) => lgOf(l) === lg && l.st === "wait" && l.pl.length === 0)) newLobby(L, now, lg);
}
__name(keepOpen, "keepOpen");
function regroup(L, l) {
  l.grp = {};
  for (const k of l.pl) {
    const p = partyOf(L, k);
    if (p && p.mem.length > 1) l.grp[k] = p.id;
  }
}
__name(regroup, "regroup");
function join(L, me, id, now, can2 = anyone) {
  const p = partyOf(L, me);
  if (p && p.lead !== me) return no("not_lead");
  freeDone(L, unitOf(L, me));
  const cur = lobbyOf(L, me);
  if (cur && cur.st !== "wait") return no("in_match");
  const l = id ? L.lobbies.find((x) => x.id === id) : L.lobbies.find((x) => !x.lg && x.st === "wait" && x.pl.length === 0);
  if (!l || l.st !== "wait") return no("started");
  const unit = unitOf(L, me);
  if (cur === l) return OK;
  if (!mayPlay(l, [me], can2)) return no("no_qual");
  if (!mayPlay(l, unit, can2)) return no("mate_qual");
  if (l.pl.length + unit.length > LV.size) return no("lobby_full");
  if (cur) cur.pl = cur.pl.filter((k) => !unit.includes(k));
  l.pl.push(...unit);
  if (!cur) joined(L, l, unit.filter((k) => !isBot(k)).length, now);
  regroup(L, l);
  keepOpen(L, now);
  if (l.pl.length >= LV.size) startAccept(l, now);
  return { ok: true, joined: l.id };
}
__name(join, "join");
function joined(L, l, n, now) {
  const a = (L.jn || []).filter((x) => now - x[0] < LV.etaWin);
  for (let i = 0; i < n; i++) a.push([now, lgOf(l)]);
  L.jn = a.slice(-60);
}
__name(joined, "joined");
function eta(L, l, now) {
  const a = (L.jn || []).filter((x) => x[1] === lgOf(l) && now - x[0] < LV.etaWin), need = LV.size - l.pl.length;
  if (l.st !== "wait" || a.length < LV.etaMin || need <= 0) return 0;
  const span2 = Math.max(6e4, now - a[0][0]);
  return Math.min(60, Math.max(1, Math.ceil(need * span2 / a.length / 6e4)));
}
__name(eta, "eta");
function leaveLobby(L, me) {
  const l = lobbyOf(L, me);
  if (!l) return OK;
  if (l.st !== "wait") return no("in_match");
  const p = partyOf(L, me);
  if (p && p.lead !== me) return leave(L, me);
  const unit = unitOf(L, me);
  l.pl = l.pl.filter((k) => !unit.includes(k));
  regroup(L, l);
  return OK;
}
__name(leaveLobby, "leaveLobby");
function fillBots(L, me, now) {
  const l = lobbyOf(L, me);
  if (!l || l.st !== "wait") return no("no_lobby");
  while (l.pl.length < LV.size) l.pl.push(makeBot(L).k);
  regroup(L, l);
  startAccept(l, now);
  return OK;
}
__name(fillBots, "fillBots");
function startAccept(l, now) {
  l.st = "acc";
  l.due = now + LV.accMs;
  l.acc = [];
  l.botAt = {};
  for (const k of l.pl) if (isBot(k)) l.botAt[k] = now + rnd2(LV.botAcc[0], LV.botAcc[1]);
}
__name(startAccept, "startAccept");
function acceptMatch(L, me, now, info = () => null) {
  const l = lobbyOf(L, me);
  if (!l || l.st !== "acc") return no("no_match");
  if (!l.acc.includes(me)) l.acc.push(me);
  if (l.acc.length >= l.pl.length) toCap(L, l, now, info);
  return OK;
}
__name(acceptMatch, "acceptMatch");
function units(l, ks) {
  const U = [], by = {};
  for (const k of ks) {
    const g = l.grp[k];
    if (g) {
      if (!by[g]) {
        by[g] = [];
        U.push(by[g]);
      }
      by[g].push(k);
    } else U.push([k]);
  }
  return U;
}
__name(units, "units");
function fits(U, a, b) {
  if (a < 0 || b < 0) return false;
  const n = U.length;
  if (n > 16) return true;
  for (let m = 0; m < 1 << n; m++) {
    let x = 0, y = 0;
    for (let q2 = 0; q2 < n; q2++) m >> q2 & 1 ? x += U[q2].length : y += U[q2].length;
    if (x === a && y === b) return true;
  }
  return false;
}
__name(fits, "fits");
var grpOf = /* @__PURE__ */ __name((l, k) => {
  const g = l.grp[k];
  return g ? l.pl.filter((q2) => l.grp[q2] === g) : [k];
}, "grpOf");
function splitOk(l, c0, c1) {
  const g0 = grpOf(l, c0), g1 = grpOf(l, c1);
  if (g0.includes(c1) || g0.length > 5 || g1.length > 5) return false;
  const rest = l.pl.filter((k) => !g0.includes(k) && !g1.includes(k));
  return fits(units(l, rest), 5 - g0.length, 5 - g1.length);
}
__name(splitOk, "splitOk");
function elo(L, info, k, lg = "") {
  return isBot(k) ? L.bots[k]?.elo ?? 1e3 : info(k, lg)?.elo ?? 1e3;
}
__name(elo, "elo");
function toCap(L, l, now, info) {
  const pr = /* @__PURE__ */ __name((k) => info(k)?.prem ? 1 : 0, "pr");
  const top = shuf(l.pl).sort((a, b) => pr(b) - pr(a) || elo(L, info, b, l.lg) - elo(L, info, a, l.lg));
  let caps = null;
  for (let i = 0; i < top.length && !caps; i++) {
    const c1 = top.slice(i + 1).find((k) => splitOk(l, top[i], k));
    if (c1) caps = [top[i], c1];
  }
  if (!caps) {
    l.grp = {};
    caps = top.slice(0, 2);
  }
  caps = shuf(caps);
  l.caps = caps;
  l.st = "cap";
  l.due = now + LV.capMs;
  l.tA = [];
  l.tB = [];
  l.picks = [];
  l.bans = [];
  l.botAt = {};
}
__name(toCap, "toCap");
function toDraft(l, now) {
  l.tA = grpOf(l, l.caps[0]).sort((a, b) => a === l.caps[0] ? -1 : b === l.caps[0] ? 1 : 0);
  l.tB = grpOf(l, l.caps[1]).sort((a, b) => a === l.caps[1] ? -1 : b === l.caps[1] ? 1 : 0);
  l.st = "draft";
  nextPick(l, now);
}
__name(toDraft, "toDraft");
function dueTeam(l) {
  const a = l.tA.length, b = l.tB.length;
  if (a !== b) return a < b ? "A" : "B";
  return l.picks.length ? l.picks[l.picks.length - 1][1] === "A" ? "B" : "A" : "A";
}
__name(dueTeam, "dueTeam");
function left(l) {
  const s = /* @__PURE__ */ new Set([...l.tA, ...l.tB]);
  return l.pl.filter((k) => !s.has(k));
}
__name(left, "left");
function nextPick(l, now) {
  if (!left(l).length) {
    l.st = "teams";
    l.due = now + LV.teamsMs;
    return;
  }
  const cap = l.caps[dueTeam(l) === "A" ? 0 : 1];
  l.due = now + (isBot(cap) ? rnd2(LV.botPick[0], LV.botPick[1]) : LV.pickMs);
}
__name(nextPick, "nextPick");
function canPick(l, unit, team) {
  const rA = 5 - l.tA.length, rB = 5 - l.tB.length, U = units(l, left(l)).filter((u) => u.join() !== unit.join());
  return unit.length <= (team === "A" ? rA : rB) && fits(U, team === "A" ? rA - unit.length : rA, team === "B" ? rB - unit.length : rB);
}
__name(canPick, "canPick");
function applyPick(l, unit, team, now) {
  (team === "A" ? l.tA : l.tB).push(...unit);
  l.picks.push(...unit.map((k) => [k, team]));
  nextPick(l, now);
}
__name(applyPick, "applyPick");
function autoPick(L, info, l, now) {
  let team = dueTeam(l);
  const U = units(l, left(l));
  let cand = U.filter((u) => canPick(l, u, team));
  if (!cand.length) {
    const o = team === "A" ? "B" : "A";
    cand = U.filter((u) => canPick(l, u, o));
    if (cand.length) team = o;
  }
  if (!cand.length) {
    team = l.tA.length <= l.tB.length ? "A" : "B";
    cand = U.filter((u) => u.length <= 5 - (team === "A" ? l.tA : l.tB).length);
    if (!cand.length) cand = [U[0]];
  }
  const avg = /* @__PURE__ */ __name((u) => u.reduce((x, k) => x + elo(L, info, k, l.lg), 0) / u.length, "avg");
  cand.sort((a, b) => avg(b) - avg(a));
  applyPick(l, cand[Math.random() < 0.7 ? 0 : rnd2(0, Math.min(2, cand.length - 1))], team, now);
}
__name(autoPick, "autoPick");
function pick(L, me, who2, now) {
  const l = lobbyOf(L, me);
  if (!l || l.st !== "draft") return no("no_draft");
  const team = dueTeam(l);
  if (l.caps[team === "A" ? 0 : 1] !== me) return no("not_turn");
  const unit = units(l, left(l)).find((u) => u.includes(who2));
  if (!unit) return no("taken");
  if (!canPick(l, unit, team)) return no("no_room");
  applyPick(l, unit, team, now);
  return OK;
}
__name(pick, "pick");
function toBan(l, now) {
  l.st = "ban";
  l.bans = [];
  nextBan(l, now);
}
__name(toBan, "toBan");
function nextBan(l, now) {
  if (l.bans.length >= 6) {
    l.map = MAPS2.map((_, i) => i).find((m) => !l.bans.some((b) => b[0] === m)) ?? 5;
    l.st = "load";
    l.due = now + LV.loadMs;
    return;
  }
  const cap = l.caps[l.bans.length % 2];
  l.due = now + (isBot(cap) ? rnd2(LV.botBan[0], LV.botBan[1]) : LV.banMs);
}
__name(nextBan, "nextBan");
function doBan(l, m, now) {
  l.bans.push([m, l.bans.length % 2]);
  nextBan(l, now);
}
__name(doBan, "doBan");
var freeMaps = /* @__PURE__ */ __name((l) => MAPS2.map((_, i) => i).filter((m) => !l.bans.some((b) => b[0] === m)), "freeMaps");
function ban(L, me, m, now) {
  const l = lobbyOf(L, me);
  if (!l || l.st !== "ban") return no("no_ban");
  if (l.caps[l.bans.length % 2] !== me) return no("not_turn");
  if (!freeMaps(l).includes(m)) return no("taken");
  doBan(l, m, now);
  return OK;
}
__name(ban, "ban");
function toRoom(l, now) {
  const real = /* @__PURE__ */ __name((t) => t.filter((k) => !isBot(k)), "real");
  l.host = !isBot(l.caps[0]) ? l.caps[0] : real(l.tA)[0] || real(l.tB)[0] || l.caps[0];
  l.sid = String(rnd2(1e7, 99999999));
  l.st = "room";
  l.rs = now;
  l.due = now + LV.roomTtl;
  l.chat = [];
  l.cv = [];
  l.left = [];
}
__name(toRoom, "toRoom");
function chat(L, me, text, now, img = "") {
  const l = lobbyOf(L, me);
  if (!l || l.st !== "room") return no("no_room");
  const t = String(text || "").replace(/\s+/g, " ").trim().slice(0, 200);
  if (!t && !img) return no("empty");
  const mine = l.chat.filter((c) => c[0] === me && now - c[2] < LV.chatWin);
  const wait = mine.length >= LV.chatMax ? mine[mine.length - LV.chatMax][2] + LV.chatWin - now : mine.length ? mine[mine.length - 1][2] + LV.chatGap - now : 0;
  if (wait > 0) return { ...no("chat_fast"), wait };
  l.chat.push(img ? [me, t, now, img] : [me, t, now]);
  if (l.chat.length > LV.chat) l.chat.splice(0, l.chat.length - LV.chat);
  return OK;
}
__name(chat, "chat");
function cancelVote(L, me, on, why = 3) {
  const l = lobbyOf(L, me);
  if (!l || l.st !== "room" || l.done) return no("no_room");
  l.cv = l.cv.filter((k) => k !== me);
  const cr = l.cr = l.cr || {};
  delete cr[me];
  if (on) {
    l.cv.push(me);
    cr[me] = CANCEL_WHY[why] ? why : 3;
    for (const k of l.pl) if (isBot(k) && !l.cv.includes(k)) l.cv.push(k);
  } else if (!l.cv.some((k) => !isBot(k))) l.cv = [];
  if (l.cv.length >= LV.cancelVotes) l.done = "cancel";
  return OK;
}
__name(cancelVote, "cancelVote");
function cancelReasons(l) {
  const n = CANCEL_WHY.map(() => 0);
  for (const k of l.cv) if (l.cr && l.cr[k] !== void 0) n[l.cr[k]]++;
  return n.map((c, i) => [c, i]).filter((x) => x[0]).sort((a, b) => b[0] - a[0]).map(([c, i]) => CANCEL_WHY[i] + (c > 1 ? ` \xD7${c}` : "")).join(" \xB7 ");
}
__name(cancelReasons, "cancelReasons");
function leaveRoom(L, me) {
  const l = lobbyOf(L, me) || L.lobbies.find((x) => x.pl.includes(me));
  if (!l || l.st !== "room") return no("no_room");
  if (!l.done && !l.left.includes(me)) return no("use_skip");
  if (!l.left.includes(me)) l.left.push(me);
  return OK;
}
__name(leaveRoom, "leaveRoom");
var roomStart = /* @__PURE__ */ __name((l) => l.due - LV.roomTtl, "roomStart");
var RESULT_AFTER = 5 * 6e4;
function skipRoom(L, me, now) {
  const l = lobbyOf(L, me);
  if (!l || l.st !== "room") return no("no_room");
  if (!l.done && now < roomStart(l) + RESULT_AFTER) return no("too_early");
  l.left.push(me);
  return OK;
}
__name(skipRoom, "skipRoom");
function matchSent(L, matchNo, me) {
  const l = L.lobbies.find((x) => x.st === "room" && x.match === matchNo);
  if (l && l.pl.includes(me) && !l.left.includes(me)) l.left.push(me);
  return l;
}
__name(matchSent, "matchSent");
function expel(L, me, blocked) {
  const p = partyOf(L, me), l = lobbyOf(L, me);
  for (const x of L.parties) x.inv = x.inv.filter((i) => i.k !== me);
  if (!l || l.st === "wait") {
    if (!p && !l) return false;
    leave(L, me);
    return true;
  }
  if (l.st === "acc") l.acc = l.acc.filter((k) => k !== me);
  if (l.st === "room" && blocked) l.left.push(me);
  return true;
}
__name(expel, "expel");
async function tick(L, info, now, hooks) {
  let changed = false;
  for (let guard = 0; guard < 50; guard++) {
    let moved = false;
    for (const l of L.lobbies.slice()) {
      if (l.st === "acc") {
        for (const k of Object.keys(l.botAt)) if (l.botAt[k] <= now && !l.acc.includes(k)) {
          l.acc.push(k);
          moved = true;
        }
        if (l.acc.length >= l.pl.length) {
          toCap(L, l, now, info);
          moved = true;
          continue;
        }
        if (l.due <= now) {
          const out = /* @__PURE__ */ new Set();
          for (const k of l.pl) if (!l.acc.includes(k)) for (const q2 of unitOf(L, k)) out.add(q2);
          l.pl = l.pl.filter((k) => !out.has(k) && !isBot(k) || isBot(k) && !out.has(k) && partyOf(L, k));
          l.st = "wait";
          l.acc = [];
          l.botAt = {};
          l.due = 0;
          regroup(L, l);
          moved = true;
        }
        continue;
      }
      if (!l.due || l.due > now) continue;
      moved = true;
      if (l.st === "cap") toDraft(l, now);
      else if (l.st === "draft") autoPick(L, info, l, now);
      else if (l.st === "teams") toBan(l, now);
      else if (l.st === "ban") {
        const f = freeMaps(l);
        doBan(l, f[rnd2(0, f.length - 1)], now);
      } else if (l.st === "load") {
        toRoom(l, now);
        await hooks.room(l);
      } else if (l.st === "room") l.done = l.done || "timeout", l.due = 0;
    }
    if (!moved) break;
    changed = true;
  }
  if (cleanup(L, now)) changed = true;
  return changed;
}
__name(tick, "tick");
function nextDue(L) {
  let t = Infinity;
  for (const l of L.lobbies) {
    if (l.due) t = Math.min(t, l.due);
    if (l.st === "acc") {
      for (const k of Object.keys(l.botAt)) if (!l.acc.includes(k)) t = Math.min(t, l.botAt[k]);
    }
  }
  for (const p of L.parties) for (const i of p.inv) t = Math.min(t, i.at + LV.invTtl + 200);
  return t;
}
__name(nextDue, "nextDue");
function cleanup(L, now) {
  const sum = /* @__PURE__ */ __name(() => JSON.stringify([L.parties.length, L.lobbies.length, Object.keys(L.bots).length, L.parties.reduce((n, p) => n + p.inv.length, 0)]), "sum");
  const before = sum();
  L.lobbies = L.lobbies.filter((l) => {
    if (l.st === "room") return l.pl.some((k) => !isBot(k) && !l.left.includes(k)) && now - (l.rs ?? l.at) < LV.roomTtl + 36e5;
    if (l.st === "wait") {
      l.pl = l.pl.filter((k) => !isBot(k) || l.pl.some((q2) => !isBot(q2)));
      return true;
    }
    return l.pl.some((k) => !isBot(k));
  });
  for (const p of L.parties) {
    p.inv = p.inv.filter((i) => now - i.at < LV.invTtl);
    if (!p.mem.some((k) => !isBot(k))) p.mem = [];
  }
  L.parties = L.parties.filter((p) => p.mem.length > 1 || p.inv.length > 0);
  const used = /* @__PURE__ */ new Set();
  for (const p of L.parties) p.mem.forEach((k) => used.add(k));
  for (const l of L.lobbies) l.pl.forEach((k) => used.add(k));
  for (const k of Object.keys(L.bots)) if (!used.has(k)) delete L.bots[k];
  for (const lg of ["", "q"]) {
    const empty = L.lobbies.filter((l) => lgOf(l) === lg && l.st === "wait" && !l.pl.length);
    if (empty.length > 1) {
      const keep2 = empty[empty.length - 1];
      L.lobbies = L.lobbies.filter((l) => !empty.includes(l) || l === keep2);
    }
  }
  keepOpen(L, now);
  return before !== sum();
}
__name(cleanup, "cleanup");

// src/clans.ts
var CLAN = {
  create: 2500,
  // creating a clan
  slot: 250,
  // one more place
  startSlots: 10,
  maxSlots: 50,
  rename: 1e3,
  // each change of the name or the tag
  color: 1500,
  // one gradient for the tag, the clan keeps it forever
  descrMax: 120,
  maxReqs: 5,
  // open requests one player may have
  deputies: 3,
  // 30.12: helpers of the leader, they answer requests and invite
  invDays: 7,
  // an invitation waits this long
  invPerDay: 40,
  // invitations a clan may send in 24 hours
  invAgain: 3 * 24 * 36e5
  // after a refusal the same clan may not call him again for this long
};
var clanHelps = /* @__PURE__ */ __name((role) => role === "leader" || role === "deputy", "clanHelps");
var clanCode = /* @__PURE__ */ __name(() => {
  const b = crypto.getRandomValues(new Uint8Array(9));
  return btoa(String.fromCharCode(...b)).replace(/\+/g, "A").replace(/\//g, "B");
}, "clanCode");
var TAG_RE = /^[A-Za-z0-9]{2,5}$/;
function cleanTag(v) {
  if (typeof v !== "string") return null;
  const t = v.trim();
  return TAG_RE.test(t) ? t : null;
}
__name(cleanTag, "cleanTag");
function cleanClanName(v) {
  if (typeof v !== "string") return null;
  const s = v.replace(/\s+/g, " ").trim();
  if (s.length < 3 || s.length > 20) return null;
  return /^[\p{L}\p{N} _.\-]+$/u.test(s) ? s : null;
}
__name(cleanClanName, "cleanClanName");
function cleanDescr(v) {
  if (typeof v !== "string") return null;
  const s = v.replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, "").replace(/\n{3,}/g, "\n\n").trim();
  return s.length <= CLAN.descrMax ? s : null;
}
__name(cleanDescr, "cleanDescr");
function cleanColor(v) {
  if (v === "" || v == null) return "";
  return typeof v === "string" && ncById(v) ? v : null;
}
__name(cleanColor, "cleanColor");
var clanKey = /* @__PURE__ */ __name((s) => s.normalize("NFKC").toLowerCase(), "clanKey");

// src/guard.ts
async function pass(l, key) {
  if (!l) return true;
  try {
    return (await l.limit({ key })).success;
  } catch {
    return true;
  }
}
__name(pass, "pass");
var ipOf = /* @__PURE__ */ __name((req) => req.headers.get("CF-Connecting-IP") || "0", "ipOf");
var MIN2 = 6e4;
var HOUR2 = 36e5;
var RULES = {
  any: { n: 60, win: MIN2 },
  // every POST without a rule of its own
  read: { n: 120, win: MIN2 },
  // lists that come by POST
  up: { gap: 2e3, n: 10, win: MIN2 },
  // files
  reg: { gap: 1e3, n: 12, win: MIN2 },
  wear: { n: 30, win: MIN2 },
  // frames, banners, themes on and off
  friend: { gap: 250, n: 40, win: MIN2 },
  clanIo: { gap: 500, n: 10, win: 10 * MIN2 },
  // in and out of clans: the leader is told every time
  clanMan: { gap: 300, n: 60, win: 10 * MIN2 },
  clanSet: { gap: 400, n: 30, win: MIN2 },
  clanNew: { gap: 1e3, n: 10, win: 10 * MIN2 },
  pay: { gap: 1e3, n: 20, win: 10 * MIN2 },
  // every order is an invoice from Telegram
  luck: { gap: 500, n: 60, win: MIN2 },
  // cases and the wheel
  promo: { gap: 1e3, n: 20, win: 10 * MIN2 },
  ticket: { gap: 3e3, n: 8, win: HOUR2 },
  // writes to the staff
  say: { gap: 2e3, n: 30, win: HOUR2 },
  report: { gap: 1e3, n: 20, win: 10 * MIN2 },
  check: { gap: 1e3, n: 30, win: 10 * MIN2 },
  site: { gap: 1e3, n: 10, win: 10 * MIN2 },
  // passwords of the site: every one is PBKDF2 in the Hub
  // the live socket
  ws: { n: 60, win: 1e4 },
  // every message of a player
  dial: { n: 15, win: MIN2 },
  // new connections
  lobby: { gap: 300, n: 15, win: MIN2 },
  // in and out of lobbies and parties: everybody online gets it
  vote: { gap: 500, n: 12, win: MIN2 }
};
var R = {
  avatar: "up",
  banner: "up",
  "clan/banner": "up",
  "match/result": "up",
  "match/img": "up",
  register: "reg",
  "gid/claim": "reg",
  progress: "wear",
  "friends/add": "friend",
  "friends/accept": "friend",
  "friends/decline": "friend",
  "friends/cancel": "friend",
  "friends/remove": "friend",
  block: "friend",
  "clan/list": "read",
  "clan/get": "read",
  "clan/join": "clanIo",
  "clan/unask": "clanIo",
  "clan/leave": "clanIo",
  "clan/member": "clanMan",
  "clan/invite": "clanMan",
  "clan/link": "clanMan",
  "clan/answer": "clanMan",
  "clan/set": "clanSet",
  "clan/create": "clanNew",
  "clan/delete": "clanNew",
  "shop/buy": "pay",
  "econ/case": "luck",
  "econ/spin": "luck",
  "promo/activate": "promo",
  "site/setpass": "site",
  "site/outall": "site",
  ticket: "ticket",
  "ticket/say": "say",
  "match/report": "report",
  "check/seen": "check",
  "check/ready": "check",
  "check/later": "check",
  "check/join": "check"
};
var ruleOf = /* @__PURE__ */ __name((route) => R[route] ?? "any", "ruleOf");
var LIVE_RULE = { l_join: "lobby", l_leave: "lobby", l_bots: "lobby", p_acc: "lobby", p_leave: "lobby", p_bot: "lobby", p_inv: "lobby", m_cancel: "vote", m_voice: "vote" };
var TURNS = { gap: MIN2, avatar: 10, clanAvatar: 6 };
var FLOOD = 40;
var Cool = class {
  static {
    __name(this, "Cool");
  }
  hits = /* @__PURE__ */ new Map();
  no = /* @__PURE__ */ new Map();
  /** 0 = go on (and it is counted), otherwise ms to wait. */
  take(tg, rule, now = Date.now()) {
    const r = RULES[rule] ?? RULES.any, key = tg + ":" + rule, L = (this.hits.get(key) ?? []).filter((t) => now - t < r.win);
    const last = L[L.length - 1];
    const wait = L.length >= r.n ? L[L.length - r.n] + r.win - now : r.gap && last !== void 0 && now - last < r.gap ? last + r.gap - now : 0;
    if (wait > 0) return wait;
    L.push(now);
    this.hits.set(key, L);
    if (this.hits.size > 2e4) {
      for (const [k, v] of this.hits) if (now - v[v.length - 1] > HOUR2) this.hits.delete(k);
    }
    return 0;
  }
  /** A refusal; true once when the player has become a flood. */
  refused(tg, now = Date.now()) {
    const L = (this.no.get(tg) ?? []).filter((t) => now - t < MIN2);
    L.push(now);
    this.no.set(tg, L.slice(-FLOOD * 2));
    if (this.no.size > 5e3) {
      for (const [k, v] of this.no) if (now - v[v.length - 1] > MIN2) this.no.delete(k);
    }
    return L.length === FLOOD;
  }
  flooding(tg, now = Date.now()) {
    return (this.no.get(tg) ?? []).filter((t) => now - t < MIN2).length >= FLOOD;
  }
};
var secs = /* @__PURE__ */ __name((ms) => Math.max(1, Math.ceil(ms / 1e3)), "secs");

// src/names.ts
var LOOK = {
  \u0430: "a",
  \u0432: "b",
  \u0435: "e",
  \u0451: "e",
  \u044D: "3",
  \u0437: "3",
  \u043A: "k",
  \u043C: "m",
  \u043D: "h",
  \u043E: "o",
  \u0440: "p",
  \u0441: "c",
  \u0442: "t",
  \u0443: "y",
  \u045E: "y",
  \u0445: "x",
  \u0431: "6",
  \u0447: "4",
  \u0456: "i",
  \u0457: "i",
  \u0458: "j",
  \u0455: "s",
  "\u0501": "d",
  "\u04CF": "l",
  \u0493: "f",
  "\u050D": "g",
  "\u051B": "q",
  "\u051D": "w",
  \u04AF: "y",
  \u04BB: "h",
  \u044C: "b",
  \u03B1: "a",
  \u03B2: "b",
  \u03B5: "e",
  \u03B7: "n",
  \u03B9: "i",
  \u03BA: "k",
  \u03BD: "v",
  \u03BF: "o",
  \u03C1: "p",
  \u03C4: "t",
  \u03C5: "u",
  \u03C7: "x",
  \u03C9: "w",
  \u0131: "i",
  \u0142: "l",
  \u00F8: "o",
  \u0111: "d",
  \u00DF: "b",
  "0": "o",
  "1": "l",
  "|": "l",
  "!": "l",
  $: "s",
  "@": "a"
};
function nickKey(n) {
  return n.normalize("NFKC").toLowerCase();
}
__name(nickKey, "nickKey");
function skeleton(n) {
  const s = n.normalize("NFKC").replace(/(?<=\S)I/g, "l");
  return [...s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").normalize("NFC")].map((c) => LOOK[c] ?? c).join("");
}
__name(skeleton, "skeleton");
var deep = /* @__PURE__ */ __name((s) => skeleton(s).replace(/[^\p{L}\p{N}]/gu, "").replace(/i/g, "l"), "deep");
var RESERVED = new Set([
  "admin",
  "administrator",
  "\u0430\u0434\u043C\u0438\u043D",
  "\u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440",
  "\u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F",
  "moder",
  "moderator",
  "\u043C\u043E\u0434\u0435\u0440",
  "\u043C\u043E\u0434\u0435\u0440\u0430\u0442\u043E\u0440",
  "support",
  "\u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430",
  "\u0442\u0435\u0445\u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430",
  "clutch",
  "faceit",
  "\u0444\u0435\u0439\u0441\u0438\u0442",
  "owner",
  "\u0432\u043B\u0430\u0434\u0435\u043B\u0435\u0446",
  "official",
  "official clutch",
  "system",
  "\u0441\u0438\u0441\u0442\u0435\u043C\u0430",
  "staff",
  "\u0441\u0442\u0430\u0444\u0444",
  "game reg",
  "\u0433\u0435\u0439\u043C \u0440\u0435\u0433",
  "game support",
  "anti cheat",
  "\u0430\u043D\u0442\u0438\u0447\u0438\u0442",
  "clutch bot",
  "clutch support",
  "clutch admin",
  "walkerx",
  "walkerx admin"
].map(deep));
var STARTS = ["admin", "\u0430\u0434\u043C\u0438\u043D", "clutch admin", "clutch support"].map(deep);
var INSIDE = ["clutch faceit", "moderator", "\u043C\u043E\u0434\u0435\u0440\u0430\u0442\u043E\u0440"].map(deep);
var CYR = { a: "\u0430", b: "\u0432", c: "\u0441", e: "\u0435", h: "\u043D", k: "\u043A", m: "\u043C", o: "\u043E", p: "\u0440", t: "\u0442", x: "\u0445", y: "\u0443", u: "\u0438", n: "\u043F", i: "\u0456", "0": "\u043E", "1": "\u0438", "3": "\u0437", "4": "\u0447", "6": "\u0431", "@": "\u0430", \u0451: "\u0435" };
var RUDE_RU = /(^|[^а-яі])(за|вы|на|по|у|от|до|об|про|раз|разъ|съ|въ|подъ|не|о|ни|при|пере)?(ху[йияеюл]|пизд|пезд|[её]б(ан|ат|ал|ащ|уч|уш|ну|ло|ла|ыр|и[ст]|ёт|ет|у$|у[^а-яі])|бля(д|т|$|[^а-яі])|муда(к|ч|ц|ш)|муди[лс]|п[иеі]д[оаеі]р|педик|гандон|гондон|шлюх|шалав|залуп|дроч|манд[ауе]?($|[^а-яі])|минет|долбо[её]б|долба[её]б|уеб|выбляд)|порн[оу]|(гитлер|фашист|нацист|холокост|свастик)/u;
var RUDE_EN = /(^|[^a-z])(na|po|o|za|ni)?(hu[yi]($|[^a-z]|n|l|e|a|s)|huesos|pizd|ebat|eban|ebal|eblan|blya|suk[ai]($|[^a-z])|mudak|pid[oa]r|gandon|gondon|shluh|zalup|dolboeb|dolbaeb)|fuck|fvck|nigg(er|a)|cunt|faggot|whore|bitch|porn|hitler|(^|[^a-z])(dick|penis|nazi|cock)($|[^a-z])|(^|\D)1488($|\D)/;
function isRude(n) {
  const low = nickKey(n).normalize("NFC");
  const glued = low.replace(/[\s._\-*'"`~|/\\]+/g, "");
  const ru = /* @__PURE__ */ __name((s) => RUDE_RU.test([...s].map((c) => CYR[c] ?? c).join("")), "ru");
  const cyr = /[а-яё]/.test(low);
  return cyr && (ru(low) || ru(glued) || RUDE_RU.test(low) || RUDE_RU.test(glued)) || RUDE_EN.test(low) || glued.length > 3 && /(pizd|pidor|gandon|fuck|nigger|hitler)/.test(glued);
}
__name(isRude, "isRude");
function isReserved(n) {
  const d = deep(n);
  return RESERVED.has(d) || STARTS.some((w) => d.startsWith(w)) || INSIDE.some((w) => d.includes(w));
}
__name(isReserved, "isReserved");
function cleanNick2(raw) {
  if (typeof raw !== "string") return null;
  let n = raw.normalize("NFKC").replace(/[\p{C}\u115F\u1160\u3164\uFFA0\u2800\u034F\u17B4\u17B5\u180B-\u180F\uFE00-\uFE0F]|[\u{E0100}-\u{E01EF}]/gu, "");
  if ((n.match(/\p{M}/gu) || []).length > 2) n = n.replace(/\p{M}/gu, "");
  n = n.replace(/\s+/g, " ").trim();
  const len = [...n].length;
  if (len < 2 || len > 20) return null;
  if (/[<>]/.test(n)) return null;
  if ((n.match(/[\p{L}\p{N}]/gu) || []).length < 2) return null;
  return n;
}
__name(cleanNick2, "cleanNick");
function nickProblem(n) {
  if (/[[\]【】〔〕〖〗⟦⟧「」『』]/.test(n)) return "nick_tag";
  if (isReserved(n)) return "nick_reserved";
  if (isRude(n)) return "nick_rude";
  return "";
}
__name(nickProblem, "nickProblem");

// src/discord.ts
var API = "https://discord.com/api/v10";
var P = { invite: 1n, channels: 1n << 4n, server: 1n << 5n, view: 1n << 10n, stream: 1n << 9n, send: 1n << 11n, clean: 1n << 13n, embed: 1n << 14n, files: 1n << 15n, history: 1n << 16n, connect: 1n << 20n, speak: 1n << 21n, vad: 1n << 25n, roles: 1n << 28n, admin: 1n << 3n };
var BOT_RIGHTS = P.invite | P.channels | P.server | P.view | P.stream | P.send | P.clean | P.embed | P.files | P.history | P.connect | P.speak | P.vad | P.roles;
var addLink = /* @__PURE__ */ __name((bot) => `https://discord.com/oauth2/authorize?client_id=${bot}&scope=bot&permissions=${BOT_RIGHTS}`, "addLink");
var DC_ERR = {
  no_token: "\u0412 Cloudflare \u043D\u0435\u0442 \u0441\u0435\u043A\u0440\u0435\u0442\u0430 DISCORD_TOKEN",
  bad_token: "Discord \u043D\u0435 \u043F\u0440\u0438\u043D\u044F\u043B \u0442\u043E\u043A\u0435\u043D. \u0421\u0434\u0435\u043B\u0430\u0439 Reset Token \u0438 \u043E\u0431\u043D\u043E\u0432\u0438 DISCORD_TOKEN \u0432 Cloudflare",
  no_guild: "\u0411\u043E\u0442 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D \u043D\u0438 \u043D\u0430 \u043E\u0434\u0438\u043D \u0441\u0435\u0440\u0432\u0435\u0440 Discord",
  many_guilds: "\u0411\u043E\u0442 \u0441\u0442\u043E\u0438\u0442 \u043D\u0430 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u0438\u0445 \u0441\u0435\u0440\u0432\u0435\u0440\u0430\u0445, \u0432\u044B\u0431\u0435\u0440\u0438 \u043D\u0443\u0436\u043D\u044B\u0439",
  no_rights: "\u0411\u043E\u0442\u0443 \u043D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u043F\u0440\u0430\u0432 \u0432 Discord: \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u043A\u0430\u043D\u0430\u043B\u0430\u043C\u0438, \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0440\u043E\u043B\u044F\u043C\u0438, \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u043F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0439",
  limit: "\u041D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435 Discord \u043A\u043E\u043D\u0447\u0438\u043B\u043E\u0441\u044C \u043C\u0435\u0441\u0442\u043E \u0434\u043B\u044F \u043A\u0430\u043D\u0430\u043B\u043E\u0432 \u0438\u043B\u0438 \u0440\u043E\u043B\u0435\u0439",
  blocked: "Discord \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E \u043D\u0435 \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0435\u0442 \u0437\u0430\u043F\u0440\u043E\u0441\u044B \u0441 \u043D\u0430\u0448\u0435\u0433\u043E \u0441\u0435\u0440\u0432\u0435\u0440\u0430",
  rate: "Discord \u043F\u0440\u043E\u0441\u0438\u0442 \u043F\u043E\u0434\u043E\u0436\u0434\u0430\u0442\u044C: \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u043D\u043E\u0433\u043E \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u0432",
  net: "Discord \u043D\u0435 \u043E\u0442\u0432\u0435\u0442\u0438\u043B"
};
var FATAL = ["no_token", "bad_token", "no_guild", "many_guilds", "no_rights", "limit"];
var fatal = /* @__PURE__ */ __name((err) => FATAL.includes(err), "fatal");
async function dc(token, method, path, body, why) {
  let r;
  try {
    r = await fetch(API + path, {
      method,
      signal: AbortSignal.timeout(1e4),
      headers: { Authorization: "Bot " + token, "User-Agent": "DiscordBot (https://clutchfaceit.com, 1.0)", ...body === void 0 || body instanceof FormData ? {} : { "Content-Type": "application/json" }, ...why ? { "X-Audit-Log-Reason": encodeURIComponent(why) } : {} },
      body: body === void 0 ? void 0 : body instanceof FormData ? body : JSON.stringify(body)
    });
  } catch {
    return { ok: false, err: "net" };
  }
  if (r.status === 204) return { ok: true, data: void 0 };
  let j = null;
  try {
    j = await r.json();
  } catch {
  }
  if (r.ok && j) return { ok: true, data: j };
  const code = Number(j?.code ?? 0);
  console.warn("discord", method, path.replace(/\d{6,}/g, "#"), r.status, code || (j ? "" : "not json"));
  if (r.status === 429) return j ? { ok: false, err: "rate", wait: Math.ceil(Number(j.retry_after ?? r.headers.get("Retry-After") ?? 5) * 1e3) } : { ok: false, err: "blocked", wait: 3e4 };
  if (!j) return { ok: false, err: r.status === 403 ? "blocked" : "net" };
  if (r.status === 401) return { ok: false, err: "bad_token" };
  if (r.status === 404 || code === 10003 || code === 10011 || code === 10004 || code === 10007) return { ok: false, err: "gone" };
  if (code === 30013 || code === 30005 || code === 30016) return { ok: false, err: "limit" };
  if (code === 50001 || code === 50013 || r.status === 403) return { ok: false, err: "no_rights" };
  if (r.status === 400 && j.errors && "parent_id" in j.errors) return { ok: false, err: "parent" };
  return { ok: false, err: r.status >= 500 ? "net" : "refused" };
}
__name(dc, "dc");
async function findServer(token, want = "") {
  const me = await dc(token, "GET", "/users/@me");
  if (!me.ok) return me;
  const gs = await dc(token, "GET", "/users/@me/guilds");
  if (!gs.ok) return gs;
  const all = gs.data.map((g2) => ({ id: String(g2.id), name: String(g2.name) }));
  const g = all.find((x) => x.id === want) ?? (all.length === 1 ? all[0] : null);
  return { ok: true, srv: g ? { bot: String(me.data.id), guild: g.id, name: g.name } : null, all };
}
__name(findServer, "findServer");

// src/voice.ts
var SIDE = { A: "CT", B: "T" };
var TEAM = { A: "\u0421\u043F\u0435\u0446\u043D\u0430\u0437", B: "\u0422\u0435\u0440\u0440\u043E\u0440\u0438\u0441\u0442\u044B" };
var VOICE = {
  seats: 5,
  uses: 10,
  invSec: 4 * 3600,
  keep: 15 * 6e4,
  // a voice goes 15 minutes after the match is over
  test: 10 * 6e4,
  back: [2e3, 4e3, 8e3, 15e3, 3e4, 6e4, 9e4],
  // pauses between the tries when Discord does not answer
  killTries: 30
};
var SIDES = ["A", "B"];
async function makeVoice(token, srv, no2, d, save) {
  const title = d.test ? "\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0432\u043E\u0439\u0441\u0430" : `\u041C\u0430\u0442\u0447 #${no2}`, why = "Clutch: " + title, all = `/guilds/${srv.guild}/channels`;
  if (srv.cat) {
    const r = await dc(token, "DELETE", "/channels/" + srv.cat, void 0, "Clutch: \u0443 \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u043C\u0430\u0442\u0447\u0430 \u0441\u0432\u043E\u044F \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F");
    if (r.ok || r.err === "gone") {
      srv.cat = void 0;
      save();
    }
  }
  for (const s of SIDES) {
    const t = d[s];
    if (!t || t.role || d.mode !== "hid" || d.cat) continue;
    const r = await dc(token, "POST", `/guilds/${srv.guild}/roles`, { name: `${title} ${SIDE[s]}`, permissions: "0", hoist: false, mentionable: false }, why);
    if (r.ok) {
      t.role = String(r.data.id);
      save();
    } else if (r.err === "rate" && (r.wait ?? 0) > 6e4) {
      d.mode = "open";
      save();
    } else return r;
  }
  const hid = d.mode === "hid", deny = { id: srv.guild, type: 0, deny: String(P.view | P.connect) }, me = { id: srv.bot, type: 1, allow: String(P.view | P.connect | P.invite) };
  const open = /* @__PURE__ */ __name((role) => ({ id: role, type: 0, allow: String(P.view | P.connect | P.speak | P.vad | P.stream) }), "open");
  if (!d.cat) {
    const r = await dc(token, "POST", all, { name: title, type: 4, ...hid ? { permission_overwrites: [deny, ...SIDES.filter((s) => d[s]?.role).map((s) => ({ id: d[s].role, type: 0, allow: String(P.view) })), me] } : {} }, why);
    if (!r.ok) return r;
    d.cat = String(r.data.id);
    save();
  }
  for (const s of SIDES) {
    const t = d[s];
    if (!t || t.url) continue;
    if (!t.ch) {
      const r2 = await dc(token, "POST", all, { name: SIDE[s], type: 2, user_limit: VOICE.seats, parent_id: d.cat, ...hid && t.role ? { permission_overwrites: [deny, open(t.role), me] } : {} }, why);
      if (!r2.ok) {
        if (r2.err === "parent") {
          d.cat = void 0;
          save();
          return { ok: false, err: "net" };
        }
        return r2;
      }
      t.ch = String(r2.data.id);
      save();
    }
    const r = await dc(token, "POST", `/channels/${t.ch}/invites`, { max_age: VOICE.invSec, max_uses: VOICE.uses, unique: true, ...hid && t.role ? { role_ids: [t.role] } : {} }, why);
    if (!r.ok) {
      if (r.err === "gone") {
        t.ch = void 0;
        save();
      }
      return r;
    }
    t.url = "https://discord.gg/" + r.data.code;
    save();
  }
  return null;
}
__name(makeVoice, "makeVoice");
async function dropVoice(token, srv, d, save) {
  const del = /* @__PURE__ */ __name(async (path, done) => {
    const r = await dc(token, "DELETE", path);
    if (!r.ok && r.err !== "gone") return r;
    done();
    save();
    return null;
  }, "del");
  for (const s of SIDES) {
    const t = d[s];
    if (t?.ch) {
      const e = await del("/channels/" + t.ch, () => {
        t.ch = t.url = void 0;
      });
      if (e) return e;
    }
  }
  if (d.cat) {
    const e = await del("/channels/" + d.cat, () => {
      d.cat = void 0;
    });
    if (e) return e;
  }
  for (const s of SIDES) {
    const t = d[s];
    if (t?.role && srv) {
      const e = await del(`/guilds/${srv.guild}/roles/${t.role}`, () => {
        t.role = void 0;
      });
      if (e) return e;
    }
  }
  return null;
}
__name(dropVoice, "dropVoice");
function voiceText(no2, side) {
  return `<blockquote>${em("support")} <b>\u0412\u041E\u0419\u0421 \u041A\u041E\u041C\u0410\u041D\u0414\u042B \xB7 \u041C\u0410\u0422\u0427 #${no2}</b></blockquote>
\u0412\u043E\u0439\u0441 <b>${SIDE[side]}</b> \u0434\u043B\u044F \u043A\u043E\u043C\u0430\u043D\u0434\u044B \xAB${TEAM[side]}\xBB \u0433\u043E\u0442\u043E\u0432 \u0432 \u043D\u0430\u0448\u0435\u043C Discord. \u0417\u0430\u0445\u043E\u0434\u0438, \u043F\u043E\u043A\u0430 \u0441\u043E\u0431\u0438\u0440\u0430\u0435\u0442\u0441\u044F \u043B\u043E\u0431\u0431\u0438.

\u0421\u0441\u044B\u043B\u043A\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u0434\u043B\u044F \u0442\u0432\u043E\u0435\u0439 \u043A\u043E\u043C\u0430\u043D\u0434\u044B, \u043D\u0435 \u043A\u0438\u0434\u0430\u0439 \u0435\u0451 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430\u043C.`;
}
__name(voiceText, "voiceText");

// src/hello.ts
var HELLO = { poll: 12e3, run: 5e4, draws: 35, line: 3, again: 864e5, tries: 6 };
var CHANNEL = "\u043F\u0440\u0438\u0432";
var ROLE = "player clutch faceit";
var PLAY_URL = "https://t.me/clutchfaceit_bot";
var plain6 = /* @__PURE__ */ __name((s) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim(), "plain");
var best = /* @__PURE__ */ __name((L, want) => L.find((x) => plain6(x.name) === want) ?? L.find((x) => plain6(x.name).startsWith(want)) ?? L.find((x) => plain6(x.name).includes(want)), "best");
async function helloSetup(token, srv) {
  const G = "/guilds/" + srv.guild, why = "Clutch: \u043F\u0440\u0438\u0432\u0435\u0442\u0441\u0442\u0432\u0438\u0435 \u043D\u043E\u0432\u0438\u0447\u043A\u043E\u0432";
  const roles = await dc(token, "GET", G + "/roles");
  if (!roles.ok) return roles;
  const me = await dc(token, "GET", `${G}/members/${srv.bot}`);
  if (!me.ok) return me;
  const chans = await dc(token, "GET", G + "/channels");
  if (!chans.ok) return chans;
  const g = await dc(token, "GET", G);
  if (!g.ok) return g;
  const mine = roles.data.filter((r) => me.data.roles.includes(r.id)), every = roles.data.find((r) => r.id === srv.guild);
  const has = [every, ...mine].reduce((n, r) => n | BigInt(r?.permissions ?? 0), 0n), all = (has & P.admin) !== 0n, may = /* @__PURE__ */ __name((p) => all || (has & p) === p, "may");
  const NEED = [[P.roles, "\u0440\u043E\u043B\u0438"], [P.server, "\u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C"], [P.send, "\u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F"], [P.files, "\u0444\u0430\u0439\u043B\u044B"], [P.history, "\u0438\u0441\u0442\u043E\u0440\u0438\u044F \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439"], [P.clean, "\u0443\u0434\u0430\u043B\u0435\u043D\u0438\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439"]];
  const miss = NEED.filter(([p]) => !may(p)).map((x) => x[1]), list = [];
  list.push(miss.length ? { ok: false, t: "\u0411\u043E\u0442\u0443 \u043D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u043F\u0440\u0430\u0432: " + miss.join(", ") } : { ok: true, t: "\u041F\u0440\u0430\u0432\u0430 \u0443 \u0431\u043E\u0442\u0430 \u0435\u0441\u0442\u044C" });
  const ch = best(chans.data.filter((c) => c.type === 0 || c.type === 5), CHANNEL);
  list.push(ch ? { ok: true, t: `\u041A\u0430\u043D\u0430\u043B #${ch.name}` } : { ok: false, t: "\u041D\u0435 \u0432\u0438\u0436\u0443 \u043A\u0430\u043D\u0430\u043B \xAB\u043F\u0440\u0438\u0432\xBB. \u0415\u0441\u043B\u0438 \u043E\u043D \u0437\u0430\u043A\u0440\u044B\u0442\u044B\u0439, \u0434\u043E\u0431\u0430\u0432\u044C \u0431\u043E\u0442\u0430 \u0432 \u0435\u0433\u043E \u043F\u0440\u0430\u0432\u0430" });
  const role = best(roles.data.filter((r) => r.id !== srv.guild && !mine.includes(r)), ROLE);
  const top = mine.reduce((a, r) => !a || r.position > a.position || r.position === a.position && BigInt(r.id) < BigInt(a.id) ? r : a, null);
  const under = !!role && !!top && (role.position < top.position || role.position === top.position && BigInt(role.id) > BigInt(top.id));
  list.push(!role ? { ok: false, t: "\u041D\u0435 \u0432\u0438\u0436\u0443 \u0440\u043E\u043B\u044C \xABplayer clutch Faceit\xBB" } : !under ? { ok: false, t: `\u0420\u043E\u043B\u044C \u0431\u043E\u0442\u0430 \u0441\u0442\u043E\u0438\u0442 \u043D\u0438\u0436\u0435 \u0440\u043E\u043B\u0438 \xAB${role.name}\xBB. \u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0441\u0435\u0440\u0432\u0435\u0440\u0430 \u2192 \u0420\u043E\u043B\u0438: \u043F\u0435\u0440\u0435\u0442\u0430\u0449\u0438 \u0440\u043E\u043B\u044C \u0431\u043E\u0442\u0430 \u0432\u044B\u0448\u0435 \u043D\u0435\u0451` } : { ok: true, t: `\u0420\u043E\u043B\u044C \xAB${role.name}\xBB` });
  if (ch && !miss.length) {
    const o = ch.permission_overwrites ?? [], want = P.view | P.send | P.files | P.embed | P.history | P.clean;
    let r = has;
    const put = /* @__PURE__ */ __name((x) => {
      if (x) r = r & ~BigInt(x.deny) | BigInt(x.allow);
    }, "put");
    put(o.find((x) => x.id === srv.guild));
    const R2 = o.filter((x) => mine.some((m) => m.id === x.id));
    put(R2.length ? { id: "", type: 0, allow: String(R2.reduce((n, x) => n | BigInt(x.allow), 0n)), deny: String(R2.reduce((n, x) => n | BigInt(x.deny), 0n)) } : void 0);
    put(o.find((x) => x.id === srv.bot));
    if (!all && (r & want) !== want) {
      const w = await dc(token, "PUT", `/channels/${ch.id}/permissions/${srv.bot}`, { type: 1, allow: String(want), deny: "0" }, why);
      if (!w.ok) {
        if (w.err !== "no_rights") return w;
        list.push({ ok: false, t: `\u0411\u043E\u0442 \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u043F\u0438\u0441\u0430\u0442\u044C \u0432 #${ch.name}. \u0414\u043E\u0431\u0430\u0432\u044C \u0435\u0433\u043E \u0432 \u043F\u0440\u0430\u0432\u0430 \u043A\u0430\u043D\u0430\u043B\u0430` });
      }
    }
    if (g.data.system_channel_id !== ch.id || g.data.system_channel_flags & 1) {
      const w = await dc(token, "PATCH", G, { system_channel_id: ch.id, system_channel_flags: g.data.system_channel_flags & ~1 }, why);
      if (!w.ok) {
        if (w.err !== "no_rights") return w;
        list.push({ ok: false, t: "\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u043E \u043D\u043E\u0432\u0438\u0447\u043A\u0430\u0445" });
      }
    }
  }
  const good = list.every((x) => x.ok);
  return { ok: true, cfg: good && ch && role ? { guild: srv.guild, ch: ch.id, role: role.id } : null, list, rights: !miss.length };
}
__name(helloSetup, "helloSetup");
var avatarOf = /* @__PURE__ */ __name((u) => u.avatar ? `https://cdn.discordapp.com/avatars/${u.id}/${u.avatar}.png?size=256` : `https://cdn.discordapp.com/embed/avatars/${(BigInt(u.id) >> 22n) % 6n}.png`, "avatarOf");
async function newcomers(token, c) {
  const r = await dc(token, "GET", `/channels/${c.ch}/messages?limit=30`);
  if (!r.ok) return r;
  return { ok: true, list: r.data.filter((m) => m.type === 7 && !m.author.bot && Date.parse(m.timestamp) >= c.since).map((m) => ({ msg: m.id, id: m.author.id, nick: (m.author.global_name || m.author.username).slice(0, 32), av: avatarOf(m.author), at: Date.parse(m.timestamp) })).reverse() };
}
__name(newcomers, "newcomers");
async function giveRole(token, c, user) {
  const r = await dc(token, "PUT", `/guilds/${c.guild}/members/${user}/roles/${c.role}`, void 0, "Clutch: \u043D\u043E\u0432\u0438\u0447\u043E\u043A");
  return r.ok ? null : r;
}
__name(giveRole, "giveRole");
async function headCount(token, guild) {
  const r = await dc(token, "GET", `/guilds/${guild}?with_counts=true`);
  return r.ok ? Number(r.data.approximate_member_count ?? 0) : 0;
}
__name(headCount, "headCount");
async function postHello(token, ch, who2, nick, img) {
  const f = new FormData();
  f.append("payload_json", JSON.stringify({
    content: `${who2 ? `<@${who2}>` : `**${nick.replace(/([\\*_~`|>])/g, "\\$1")}**`}, \u0434\u043E\u0431\u0440\u043E \u043F\u043E\u0436\u0430\u043B\u043E\u0432\u0430\u0442\u044C \u0432 **Clutch Faceit**!`,
    allowed_mentions: { parse: [], users: who2 ? [who2] : [] },
    attachments: [{ id: 0, filename: "welcome.jpg", description: `${nick} \u0442\u0435\u043F\u0435\u0440\u044C \u0432 Clutch Faceit` }],
    components: [{ type: 1, components: [{ type: 2, style: 5, label: "\u0418\u0433\u0440\u0430\u0442\u044C", url: PLAY_URL }] }]
  }));
  f.append("files[0]", new Blob([img], { type: "image/jpeg" }), "welcome.jpg");
  const r = await dc(token, "POST", `/channels/${ch}/messages`, f);
  return r.ok ? null : r;
}
__name(postHello, "postHello");
async function dropLine(token, ch, msg) {
  await dc(token, "DELETE", `/channels/${ch}/messages/${msg}`, void 0, "Clutch: \u0432\u043C\u0435\u0441\u0442\u043E \u043D\u0435\u0451 \u0441\u0432\u043E\u0451 \u043F\u0440\u0438\u0432\u0435\u0442\u0441\u0442\u0432\u0438\u0435");
}
__name(dropLine, "dropLine");
var HELLO_SIZE = { width: 1200, height: 520, scale: 1 };
var W = HELLO_SIZE.width;
var H = HELLO_SIZE.height;
var ems = /* @__PURE__ */ __name((s) => [...s].reduce((n, c) => n + (/[\u2E80-\uFFEF]|\p{Extended_Pictographic}/u.test(c) ? 1.06 : /[MWМШЩЖЮФЫ@]/.test(c) ? 0.9 : /[ilI1jt.,'|!:;]/.test(c) ? 0.38 : /[A-ZА-ЯЁ0-9]/.test(c) ? 0.7 : 0.6), 0), "ems");
function embers(seed) {
  let s = seed % 2147483646 + 1, o = "";
  const r = /* @__PURE__ */ __name(() => (s = s * 16807 % 2147483647) / 2147483647, "r");
  for (let i = 0; i < 46; i++) {
    const x = r() * W, y = H - r() * r() * H * 0.95, z = 2 + r() * 4;
    o += `<i class="a" style="left:${x.toFixed(0)}px;top:${y.toFixed(0)}px;width:${z.toFixed(1)}px;height:${(z * (1 + r() * 2.6)).toFixed(1)}px;border-radius:4px;background:#FF9A4A;opacity:${(0.35 + r() * 0.6).toFixed(2)};transform:rotate(${(r() * 40 - 20).toFixed(0)}deg);box-shadow:0 0 12px 2px rgba(255,110,30,.55)"></i>`;
  }
  return o;
}
__name(embers, "embers");
function helloCard(base, p) {
  const nick = p ? p.nick : "\u041D\u043E\u0432\u044B\u0439 \u0438\u0433\u0440\u043E\u043A", size = Math.min(112, Math.floor(1080 / ems(nick)));
  const face2 = p ? `<img src="${esc2(p.av)}" alt="" style="width:196px;height:196px;border-radius:24px;object-fit:cover;display:block;border:5px solid #fff;background:#0B0B0C;box-shadow:0 18px 60px rgba(0,0,0,.65)">` : `<img src="${base}card/logo-w.png" alt="" style="width:210px;height:210px;display:block;margin:-7px 0">`;
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${fonts(base)}*{box-sizing:border-box;margin:0;padding:0}html,body{width:${W}px;height:${H}px;overflow:hidden;background:#0B0A0A}body{font-family:'ExoL','ExoC','Noto Sans CJK JP','Noto Color Emoji',sans-serif;color:#fff;position:relative;-webkit-font-smoothing:antialiased}.a{position:absolute}</style></head><body>
<div class="a" style="inset:0;background:radial-gradient(ellipse 74% 92% at 50% 118%,#FF5A10 0,rgba(214,66,8,.62) 34%,rgba(90,28,6,.34) 62%,transparent 84%),#0B0A0A"></div><img class="a" src="${base}card/logo-w.png" alt="" style="left:50%;top:-150px;width:820px;margin-left:-410px;opacity:.055">${embers(p ? p.seed : 77)}
<div class="a" style="left:0;right:0;top:0;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center">${face2}<div style="margin-top:20px;font-weight:900;font-style:italic;font-size:${size}px;line-height:1.08;letter-spacing:-.02em;white-space:nowrap">${esc2(nick)}</div><div style="font-size:32px;font-weight:600;margin-top:8px;color:rgba(255,255,255,.92)">${p ? "\u0442\u0435\u043F\u0435\u0440\u044C \u0432 Clutch Faceit" + (p.n ? `, \u2116${p.n}` : "") : "\u0442\u0435\u043F\u0435\u0440\u044C \u0432 Clutch Faceit"}</div></div></body></html>`;
}
__name(helloCard, "helloCard");

// src/hub.ts
var STATUS_NAME = { f: "FPL", q: "QUAL", p: "Premium", v: "Verification", y: "YouTube", t: "TikTok" };
var mskDay = /* @__PURE__ */ __name((ts) => new Date(ts + 3 * 36e5).toISOString().slice(0, 10), "mskDay");
var ncName = /* @__PURE__ */ __name((id) => ncById(id)?.name ?? id, "ncName");
function weekPrize(i) {
  const [k, v] = WCASE.prizes[i];
  return k === "coin" ? `${v} \u043C\u043E\u043D\u0435\u0442` : k === "prem" ? `Premium \u043D\u0430 ${v} \u0434\u043D\u0435\u0439` : k === "nc" ? `\u0446\u0432\u0435\u0442\u043D\u043E\u0439 \u043D\u0438\u043A \u043D\u0430 ${v} \u0434\u043D\u0435\u0439` : k === "case" ? "\u0435\u0449\u0451 \u043E\u0434\u043D\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u0435" : itemName(k, v);
}
__name(weekPrize, "weekPrize");
function cfgDiff(a, b) {
  const out = [];
  const RAR = { common: "\u043E\u0431\u044B\u0447\u043D\u0430\u044F", rare: "\u0440\u0435\u0434\u043A\u0430\u044F", epic: "\u044D\u043F\u0438\u0447\u0435\u0441\u043A\u0430\u044F", legend: "\u043B\u0435\u0433\u0435\u043D\u0434\u0430\u0440\u043D\u0430\u044F" };
  a.week.forEach((v, i) => {
    if (v !== b.week[i]) out.push(`\u041A\u0435\u0439\u0441 \u043D\u0435\u0434\u0435\u043B\u0438, ${weekPrize(i)}: ${v}% \u2192 ${b.week[i]}%`);
  });
  a.cases.forEach((v, i) => {
    if (v !== b.cases[i] && i !== WCASE.case) out.push(`\u041A\u0435\u0439\u0441 ${C.cases[i][1]}: ${v} \u2192 ${b.cases[i]}`);
  });
  a.themes.forEach((v, i) => {
    if (v !== b.themes[i]) out.push(`\u0426\u0432\u0435\u0442 \xAB${THEMES[i][1]}\xBB: ${v} \u2192 ${b.themes[i]}`);
  });
  a.frames.forEach((v, i) => {
    if (v !== b.frames[i] && i !== C.premFrame && i !== WCASE.frame && !goneFrame(i)) out.push(`\u0420\u0430\u043C\u043A\u0430 \xAB${C.frames[i][0]}\xBB: ${v} \u2192 ${b.frames[i]}`);
  });
  a.banners.forEach((v, i) => {
    if (v !== b.banners[i]) out.push(`\u0411\u0430\u043D\u043D\u0435\u0440 \xAB${C.banners[i][0]}\xBB: ${v} \u2192 ${b.banners[i]}`);
  });
  for (const k of Object.keys(a.weights)) if (a.weights[k] !== b.weights[k]) out.push(`\u0428\u0430\u043D\u0441 (${RAR[k]}): ${a.weights[k]}% \u2192 ${b.weights[k]}%`);
  a.daily.forEach((v, i) => {
    if (v !== b.daily[i]) out.push(`\u041D\u0430\u0433\u0440\u0430\u0434\u0430 \u0434\u043D\u044F ${i + 1}: ${v} \u2192 ${b.daily[i]}`);
  });
  const SV = { nick: "\u0421\u043C\u0435\u043D\u0430 \u043D\u0438\u043A\u0430", nc30: "\u0426\u0432\u0435\u0442\u043D\u043E\u0439 \u043D\u0438\u043A 30 \u0434\u043D.", nc90: "\u0426\u0432\u0435\u0442\u043D\u043E\u0439 \u043D\u0438\u043A 90 \u0434\u043D.", unwarn: "\u0421\u043D\u044F\u0442\u0438\u0435 \u0432\u0430\u0440\u043D\u0430", reset: "\u0421\u0431\u0440\u043E\u0441 \u0441\u0442\u0430\u0442\u044B", pr30: "Premium 30 \u0434\u043D.", pr90: "Premium 90 \u0434\u043D.", pr180: "Premium 180 \u0434\u043D.", ql30: "QUAL \u041B\u0438\u0433\u0430" };
  for (const k of Object.keys(a.stars)) if (a.stars[k] !== b.stars[k]) out.push(`${SV[k]}: ${a.stars[k]}\u2B50 \u2192 ${b.stars[k]}\u2B50`);
  a.packs.forEach((p, i) => {
    const q2 = b.packs[i];
    if (p[0] !== q2[0] || p[1] !== q2[1]) out.push(`\u041F\u0430\u043A\u0435\u0442 ${i + 1}: ${p[0]} \u0437\u0430 ${p[1]}\u2B50 \u2192 ${q2[0]} \u0437\u0430 ${q2[1]}\u2B50`);
  });
  if (a.dupCoins !== b.dupCoins) out.push(`\u041C\u043E\u043D\u0435\u0442 \u0437\u0430 \u043F\u043E\u0432\u0442\u043E\u0440: ${a.dupCoins} \u2192 ${b.dupCoins}`);
  if (a.startBal !== b.startBal) out.push(`\u0421\u0442\u0430\u0440\u0442\u043E\u0432\u044B\u0439 \u0431\u0430\u043B\u0430\u043D\u0441: ${a.startBal} \u2192 ${b.startBal}`);
  if (a.matchCoins !== b.matchCoins) out.push(`\u041C\u043E\u043D\u0435\u0442 \u0437\u0430 \u043C\u0430\u0442\u0447: ${a.matchCoins} \u2192 ${b.matchCoins}`);
  if (a.killCoins !== b.killCoins) out.push(`\u041C\u043E\u043D\u0435\u0442 \u0437\u0430 \u043A\u0438\u043B\u043B: ${a.killCoins} \u2192 ${b.killCoins}`);
  if (a.weekP !== b.weekP) out.push(`\u0418\u0433\u0440\u043E\u043A\u0443 \u043D\u0435\u0434\u0435\u043B\u0438: ${a.weekP} \u2192 ${b.weekP}`);
  if (a.weekT !== b.weekT) out.push(`\u041A\u0430\u0436\u0434\u043E\u043C\u0443 \u0438\u0437 \u043F\u0430\u0442\u0438 \u043D\u0435\u0434\u0435\u043B\u0438: ${a.weekT} \u2192 ${b.weekT}`);
  return out;
}
__name(cfgDiff, "cfgDiff");
var MAX_AVATAR = 22e4;
var MAX_PROGRESS = 4e3;
var ONLINE_MS = 3 * 6e4;
var MAX_FRIENDS = 100;
var MAX_INCOMING = 200;
var REQ_HOUR = 30;
var REQ_DM_MS = 864e5;
var WINS_QUEUE = 20;
var TICKETS_OPEN = 3;
var WARN_LIMIT = 3;
var AUTO_MUTE_MS = 2 * 36e5;
var SYSTEM_NICK = "System (Bot)";
var REF_COINS = 2e3;
var REF_MATCHES = 10;
var REPORT_REASONS = { cheat: "\u0427\u0438\u0442\u044B (\u043F. 2.3)", ruin: "\u0420\u0443\u0438\u043D \u0438\u0433\u0440\u044B (\u043F. 3.3)", noshow: "\u041D\u0435 \u0437\u0430\u0448\u0451\u043B \u0432 \u043B\u043E\u0431\u0431\u0438 (\u043F. 3.1)", toxic: "\u041E\u0441\u043A\u043E\u0440\u0431\u043B\u0435\u043D\u0438\u044F (\u043F. 5.1)", other: "\u0414\u0440\u0443\u0433\u043E\u0435" };
var REPORT_DAYS = 7;
var spOf = /* @__PURE__ */ __name((r) => Math.max(0, Number(r.played ?? 0) - Number(r.base_played ?? 0)), "spOf");
var winsOf = /* @__PURE__ */ __name((r) => Math.max(0, Number(r.wins ?? 0) - Number(r.base_wins ?? 0)), "winsOf");
var ncPaid = /* @__PURE__ */ __name((r) => Number(r.nc_until ?? 0) > Date.now(), "ncPaid");
var ncOf = /* @__PURE__ */ __name((r) => ncPaid(r) ? ncById(r.nc) ? String(r.nc) : "" : Number(r.st_pr ?? 0) > Date.now() && ncById(r.pr_nc) ? String(r.pr_nc) : "", "ncOf");
var premOn = /* @__PURE__ */ __name((r) => Number(r.st_pr ?? 0) > Date.now(), "premOn");
var qualOn = /* @__PURE__ */ __name((r) => !!Number(r.st_fpl ?? 0) || Number(r.st_ql ?? 0) > Date.now(), "qualOn");
var vsBase = /* @__PURE__ */ __name((r) => {
  const f = !!Number(r.st_fpl ?? 0);
  return (f ? "f" : "") + (f || Number(r.st_ql ?? 0) > Date.now() ? "q" : "") + (premOn(r) ? "p" : "") + (Number(r.st_v ?? 0) ? "v" : "") + (r.st_yt ? "y" : "") + (r.st_tt ? "t" : "");
}, "vsBase");
var escHtml = /* @__PURE__ */ __name((t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), "escHtml");
function cleanGid(raw) {
  if (typeof raw !== "string") return null;
  const g = raw.normalize("NFKC").trim();
  return /^[\p{L}\p{N}]{4,16}$/u.test(g) && new Set(g.toLowerCase()).size > 1 ? g : null;
}
__name(cleanGid, "cleanGid");
function cleanProgress(raw) {
  if (!raw || typeof raw !== "object") return null;
  const p = raw;
  const out = {};
  const int2 = /* @__PURE__ */ __name((v, lo, hi) => typeof v === "number" && Number.isFinite(v) ? Math.max(lo, Math.min(hi, Math.round(v))) : void 0, "int");
  const arr = /* @__PURE__ */ __name((v, max, bool) => Array.isArray(v) && v.length <= max ? v.map((x) => bool ? !!x : int2(x, 0, 1e6) ?? 0) : void 0, "arr");
  const set = /* @__PURE__ */ __name((k, v) => {
    if (v !== void 0) out[k] = v;
  }, "set");
  set("bal", int2(p.bal, 0, 1e9));
  set("sOwn", arr(p.sOwn, 32, false));
  set("fOwn", arr(p.fOwn, 64, true));
  set("bOwn", arr(p.bOwn, 512, true));
  set("fEq", int2(p.fEq, -1, 63));
  set("bEq", int2(p.bEq, -1, 1e9));
  set("tEq", int2(p.tEq, 0, 63));
  set("freeOpen", int2(p.freeOpen, 0, 1e3));
  set("spins", int2(p.spins, 0, 1e3));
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
    ctx.blockConcurrencyWhile(async () => {
      this.migrate();
      await this.armAlarm();
    });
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
    const mcols = new Set(this.sql.exec("PRAGMA table_info(matches)").toArray().map((c) => String(c.name)));
    if (!mcols.has("score")) this.sql.exec("ALTER TABLE matches ADD COLUMN score TEXT");
    this.sql.exec("CREATE TABLE IF NOT EXISTS match_issued (id INTEGER PRIMARY KEY, tg_id INTEGER NOT NULL, at INTEGER NOT NULL)");
    this.sql.exec("CREATE TABLE IF NOT EXISTS post_queue (id INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT NOT NULL, data TEXT NOT NULL, key TEXT, tries INTEGER NOT NULL DEFAULT 0, at INTEGER NOT NULL)");
    this.sql.exec("CREATE TABLE IF NOT EXISTS hub_posts (key TEXT PRIMARY KEY, chat TEXT, msg INTEGER, at INTEGER NOT NULL)");
    this.sql.exec("CREATE TABLE IF NOT EXISTS post_log (id INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT NOT NULL, ok INTEGER NOT NULL, info TEXT, link TEXT, at INTEGER NOT NULL)");
    const pcols = new Set(this.sql.exec("PRAGMA table_info(players)").toArray().map((c) => String(c.name)));
    for (const [c, def] of [
      ["nc", "TEXT"],
      ["nc_until", "INTEGER NOT NULL DEFAULT 0"],
      ["base_played", "INTEGER NOT NULL DEFAULT 0"],
      ["base_wins", "INTEGER NOT NULL DEFAULT 0"],
      ["st_fpl", "INTEGER NOT NULL DEFAULT 0"],
      ["st_ql", "INTEGER NOT NULL DEFAULT 0"],
      ["st_pr", "INTEGER NOT NULL DEFAULT 0"],
      ["st_v", "INTEGER NOT NULL DEFAULT 0"],
      ["st_yt", "TEXT"],
      ["st_tt", "TEXT"],
      ["pr_nc", "TEXT"],
      ["pr_day", "TEXT"],
      ["wk", "TEXT NOT NULL DEFAULT ''"]
    ])
      if (!pcols.has(c)) this.sql.exec(`ALTER TABLE players ADD COLUMN ${c} ${def}`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT, tg_id INTEGER NOT NULL, item TEXT NOT NULL, arg TEXT, stars INTEGER NOT NULL,
      status TEXT NOT NULL, charge TEXT, note TEXT, at INTEGER NOT NULL, paid_at INTEGER)`);
    this.sql.exec("CREATE INDEX IF NOT EXISTS orders_tg ON orders (tg_id, id)");
    this.sql.exec("CREATE TABLE IF NOT EXISTS once_keys (k TEXT PRIMARY KEY, at INTEGER NOT NULL)");
    const ecols = new Set(this.sql.exec("PRAGMA table_info(players)").toArray().map((c) => String(c.name)));
    for (const c of ["bal", "spins", "free_open", "daily_n", "econ_init", "spin_at"])
      if (!ecols.has(c)) this.sql.exec(`ALTER TABLE players ADD COLUMN ${c} INTEGER NOT NULL DEFAULT 0`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS items (
      id INTEGER PRIMARY KEY AUTOINCREMENT, tg_id INTEGER NOT NULL, kind TEXT NOT NULL, idx INTEGER NOT NULL, src TEXT,
      legacy INTEGER NOT NULL DEFAULT 0, status TEXT NOT NULL DEFAULT 'own', at INTEGER NOT NULL,
      done_at INTEGER, done_by TEXT, pay_chat TEXT, pay_msg INTEGER)`);
    this.sql.exec("CREATE INDEX IF NOT EXISTS items_tg ON items (tg_id, kind)");
    const xcols = new Set(this.sql.exec("PRAGMA table_info(players)").toArray().map((c) => String(c.name)));
    for (const c of ["ckeys", "vouch"]) if (!xcols.has(c)) this.sql.exec(`ALTER TABLE players ADD COLUMN ${c} TEXT`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS promos (
      id INTEGER PRIMARY KEY AUTOINCREMENT, code TEXT NOT NULL UNIQUE, rewards TEXT NOT NULL, max_uses INTEGER, used INTEGER NOT NULL DEFAULT 0,
      until INTEGER, active INTEGER NOT NULL DEFAULT 1, by INTEGER, by_nick TEXT, at INTEGER NOT NULL)`);
    this.sql.exec("CREATE TABLE IF NOT EXISTS promo_uses (promo_id INTEGER NOT NULL, tg_id INTEGER NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (promo_id, tg_id))");
    this.sql.exec("CREATE TABLE IF NOT EXISTS promo_fails (tg_id INTEGER NOT NULL, at INTEGER NOT NULL)");
    this.sql.exec(`CREATE TABLE IF NOT EXISTS airdrops (
      id INTEGER PRIMARY KEY AUTOINCREMENT, rewards TEXT NOT NULL, max_uses INTEGER NOT NULL, used INTEGER NOT NULL DEFAULT 0, st TEXT NOT NULL DEFAULT 'new',
      chat TEXT, msg INTEGER, by INTEGER, by_nick TEXT, at INTEGER NOT NULL, done_at INTEGER, paint INTEGER, painted INTEGER NOT NULL DEFAULT 0)`);
    this.sql.exec("CREATE TABLE IF NOT EXISTS airdrop_uses (drop_id INTEGER NOT NULL, tg_id INTEGER NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (drop_id, tg_id))");
    this.sql.exec("CREATE TABLE IF NOT EXISTS weeks (key TEXT PRIMARY KEY, data TEXT NOT NULL, at INTEGER NOT NULL, img0 BLOB, img1 BLOB, chat TEXT, msg INTEGER)");
    if (!this.sql.exec("SELECT 1 FROM settings WHERE k = 'week_next'").toArray().length) this.sql.exec("INSERT INTO settings (k, v) VALUES ('week_next', ?)", String(weekStart(Date.now())));
    this.sql.exec("CREATE TABLE IF NOT EXISTS econ_log (id INTEGER PRIMARY KEY AUTOINCREMENT, tg_id INTEGER NOT NULL, kind TEXT NOT NULL, coins INTEGER NOT NULL DEFAULT 0, detail TEXT, at INTEGER NOT NULL)");
    this.sql.exec("CREATE INDEX IF NOT EXISTS econ_log_tg ON econ_log (tg_id, id)");
    this.sql.exec("CREATE INDEX IF NOT EXISTS econ_log_at ON econ_log (at)");
    this.sql.exec("CREATE TABLE IF NOT EXISTS activity (day TEXT NOT NULL, tg_id INTEGER NOT NULL, PRIMARY KEY (day, tg_id))");
    this.clanSchema();
    this.sql.exec("CREATE TABLE IF NOT EXISTS live_kv (k TEXT PRIMARY KEY, v TEXT NOT NULL)");
    this.sql.exec("CREATE TABLE IF NOT EXISTS voices (match_id INTEGER PRIMARY KEY, st TEXT NOT NULL, data TEXT NOT NULL, tries INTEGER NOT NULL DEFAULT 0, next_at INTEGER NOT NULL DEFAULT 0, kill_at INTEGER, err TEXT, at INTEGER NOT NULL)");
    this.sql.exec("CREATE TABLE IF NOT EXISTS dc_joins (msg TEXT PRIMARY KEY, id TEXT NOT NULL, nick TEXT NOT NULL, av TEXT NOT NULL, role INTEGER NOT NULL DEFAULT 0, post INTEGER NOT NULL DEFAULT 0, tries INTEGER NOT NULL DEFAULT 0, next_at INTEGER NOT NULL DEFAULT 0, at INTEGER NOT NULL)");
    this.sql.exec("CREATE TABLE IF NOT EXISTS ach_claims (tg_id INTEGER NOT NULL, id TEXT NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (tg_id, id))");
    this.sql.exec("CREATE TABLE IF NOT EXISTS match_meta (match_id INTEGER NOT NULL, tg_id INTEGER NOT NULL, host INTEGER NOT NULL DEFAULT 0, cap INTEGER NOT NULL DEFAULT 0, party INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (match_id, tg_id))");
    this.sql.exec("CREATE INDEX IF NOT EXISTS elo_log_tg ON elo_log (tg_id, created_at)");
    const acols = new Set(this.sql.exec("PRAGMA table_info(players)").toArray().map((c) => String(c.name)));
    if (!acols.has("ach_maxelo")) this.sql.exec("ALTER TABLE players ADD COLUMN ach_maxelo INTEGER NOT NULL DEFAULT 0");
    if (!acols.has("ach_seeded")) this.sql.exec("ALTER TABLE players ADD COLUMN ach_seeded INTEGER NOT NULL DEFAULT 0");
    this.sql.exec("CREATE TABLE IF NOT EXISTS match_shots (match_id INTEGER NOT NULL, n INTEGER NOT NULL, tg_id INTEGER, file_id TEXT NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (match_id, n))");
    if (!acols.has("ref_paid")) this.sql.exec("ALTER TABLE players ADD COLUMN ref_paid INTEGER NOT NULL DEFAULT 0");
    this.sql.exec("CREATE TABLE IF NOT EXISTS chat_imgs (id TEXT PRIMARY KEY, match_id INTEGER NOT NULL, tg_id INTEGER NOT NULL, data TEXT NOT NULL, at INTEGER NOT NULL)");
    this.sql.exec("CREATE TABLE IF NOT EXISTS match_skips (match_id INTEGER NOT NULL, tg_id INTEGER NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (match_id, tg_id))");
    this.sql.exec("CREATE TABLE IF NOT EXISTS inv_log (from_id INTEGER NOT NULL, to_id INTEGER NOT NULL, at INTEGER NOT NULL, dm INTEGER NOT NULL DEFAULT 0, no INTEGER NOT NULL DEFAULT 0)");
    this.sql.exec("CREATE INDEX IF NOT EXISTS inv_log_from ON inv_log (from_id, at)");
    const mc = new Set(this.sql.exec("PRAGMA table_info(matches)").toArray().map((c) => String(c.name)));
    if (!mc.has("cancelled")) this.sql.exec("ALTER TABLE matches ADD COLUMN cancelled INTEGER NOT NULL DEFAULT 0");
    if (!this.sql.exec("PRAGMA table_info(elo_log)").toArray().some((c) => c.name === "coins")) this.sql.exec("ALTER TABLE elo_log ADD COLUMN coins INTEGER NOT NULL DEFAULT 0");
    const qcols = new Set(this.sql.exec("PRAGMA table_info(players)").toArray().map((c) => String(c.name)));
    for (const [c, def] of [["q_elo", 1e3], ["q_played", 0], ["q_wins", 0], ["q_kills", 0], ["q_assists", 0], ["q_deaths", 0], ["ql_from", 0], ["ql_end", 0], ["ql_warn", 0]])
      if (!qcols.has(c)) this.sql.exec(`ALTER TABLE players ADD COLUMN ${c} INTEGER NOT NULL DEFAULT ${def}`);
    if (!this.sql.exec("PRAGMA table_info(matches)").toArray().some((c) => c.name === "lg")) this.sql.exec("ALTER TABLE matches ADD COLUMN lg TEXT NOT NULL DEFAULT ''");
    const lcols = new Set(this.sql.exec("PRAGMA table_info(elo_log)").toArray().map((c) => String(c.name)));
    if (!lcols.has("lg")) this.sql.exec("ALTER TABLE elo_log ADD COLUMN lg TEXT NOT NULL DEFAULT ''");
    if (!lcols.has("rt")) this.sql.exec("ALTER TABLE elo_log ADD COLUMN rt REAL");
    this.sql.exec("UPDATE players SET ql_from = ?, ql_end = st_ql WHERE st_ql > ? AND ql_end = 0", Date.now(), Date.now());
    this.sql.exec("CREATE TABLE IF NOT EXISTS ach_seen (tg_id INTEGER NOT NULL, id TEXT NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (tg_id, id))");
    this.sql.exec("CREATE TABLE IF NOT EXISTS mlog (id INTEGER PRIMARY KEY, lg TEXT NOT NULL DEFAULT '', map TEXT, roster TEXT NOT NULL, st TEXT NOT NULL, note TEXT, at INTEGER NOT NULL)");
    this.sql.exec("CREATE INDEX IF NOT EXISTS match_meta_tg ON match_meta (tg_id, match_id)");
    this.sql.exec("CREATE TABLE IF NOT EXISTS abanners (id INTEGER PRIMARY KEY AUTOINCREMENT, tg_id INTEGER NOT NULL, data BLOB NOT NULL, still BLOB NOT NULL, ms INTEGER NOT NULL, at INTEGER NOT NULL, mini BLOB)");
    if (!this.sql.exec("PRAGMA table_info(abanners)").toArray().some((c) => c.name === "mini")) this.sql.exec("ALTER TABLE abanners ADD COLUMN mini BLOB");
    this.sql.exec("CREATE INDEX IF NOT EXISTS abanners_tg ON abanners (tg_id)");
    this.sql.exec("CREATE TABLE IF NOT EXISTS ab_meta (tg_id INTEGER PRIMARY KEY, day TEXT NOT NULL DEFAULT '', n INTEGER NOT NULL DEFAULT 0, off_until INTEGER NOT NULL DEFAULT 0)");
    this.sql.exec("CREATE TABLE IF NOT EXISTS match_rej (match_id INTEGER NOT NULL, tg_id INTEGER NOT NULL, why TEXT NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (match_id, tg_id))");
    const m2 = new Set(this.sql.exec("PRAGMA table_info(matches)").toArray().map((c) => String(c.name)));
    for (const [c, def] of [["sender", "INTEGER"], ["rem", "INTEGER NOT NULL DEFAULT 0"], ["fwait", "INTEGER NOT NULL DEFAULT 0"]]) if (!m2.has(c)) this.sql.exec(`ALTER TABLE matches ADD COLUMN ${c} ${def}`);
    this.sql.exec("CREATE TABLE IF NOT EXISTS tgq (id INTEGER PRIMARY KEY AUTOINCREMENT, chat TEXT NOT NULL, method TEXT NOT NULL, body TEXT NOT NULL, after TEXT NOT NULL DEFAULT '', tries INTEGER NOT NULL DEFAULT 0, at INTEGER NOT NULL, due INTEGER NOT NULL)");
    this.sql.exec("CREATE TABLE IF NOT EXISTS bcasts (id INTEGER PRIMARY KEY AUTOINCREMENT, text TEXT NOT NULL, host TEXT NOT NULL, by_nick TEXT, total INTEGER NOT NULL, sent INTEGER NOT NULL DEFAULT 0, failed INTEGER NOT NULL DEFAULT 0, cur INTEGER NOT NULL DEFAULT 0, at INTEGER NOT NULL, done_at INTEGER)");
    this.sql.exec("CREATE TABLE IF NOT EXISTS site_login (id TEXT PRIMARY KEY, key TEXT NOT NULL, num INTEGER NOT NULL, nums TEXT NOT NULL, ua TEXT NOT NULL, place TEXT NOT NULL, st TEXT NOT NULL DEFAULT 'w', at INTEGER NOT NULL, tg_id INTEGER, usr TEXT)");
    this.sql.exec("CREATE TABLE IF NOT EXISTS site_sess (sid TEXT PRIMARY KEY, tg_id INTEGER NOT NULL, usr TEXT NOT NULL, ua TEXT NOT NULL, place TEXT NOT NULL, via TEXT NOT NULL, at INTEGER NOT NULL, seen INTEGER NOT NULL)");
    this.sql.exec("CREATE INDEX IF NOT EXISTS site_sess_tg ON site_sess (tg_id)");
    this.sql.exec("CREATE TABLE IF NOT EXISTS site_pass (tg_id INTEGER PRIMARY KEY, salt TEXT NOT NULL, hash TEXT NOT NULL, at INTEGER NOT NULL, fails INTEGER NOT NULL DEFAULT 0, till INTEGER NOT NULL DEFAULT 0)");
    this.sql.exec("CREATE TABLE IF NOT EXISTS site_fail (k TEXT NOT NULL, at INTEGER NOT NULL)");
    this.sql.exec("CREATE TABLE IF NOT EXISTS blocks (a INTEGER NOT NULL, b INTEGER NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (a, b))");
    this.sql.exec("CREATE TABLE IF NOT EXISTS turns (k TEXT PRIMARY KEY, day TEXT NOT NULL, n INTEGER NOT NULL, at INTEGER NOT NULL)");
    this.sql.exec("CREATE TABLE IF NOT EXISTS req_log (from_id INTEGER NOT NULL, to_id INTEGER NOT NULL, at INTEGER NOT NULL, dm INTEGER NOT NULL DEFAULT 0)");
    this.sql.exec("CREATE INDEX IF NOT EXISTS req_log_from ON req_log (from_id, at)");
    this.sql.exec(`CREATE TABLE IF NOT EXISTS checks (id INTEGER PRIMARY KEY AUTOINCREMENT, tg_id INTEGER NOT NULL, st TEXT NOT NULL, by_id INTEGER, by_nick TEXT, by_user TEXT, why TEXT NOT NULL, note TEXT, match_id INTEGER, at INTEGER NOT NULL,
      sent_at INTEGER, seen_at INTEGER, due INTEGER NOT NULL DEFAULT 0, warned INTEGER NOT NULL DEFAULT 0, ready_at INTEGER, taker INTEGER, taker_nick TEXT, taker_user TEXT, link TEXT, call_at INTEGER, later INTEGER NOT NULL DEFAULT 0, ask INTEGER NOT NULL DEFAULT 0,
      joined INTEGER, chat TEXT, msg INTEGER, proof TEXT, ban_id INTEGER, nodm INTEGER NOT NULL DEFAULT 0, verdict TEXT, done_at INTEGER, done_by TEXT)`);
    this.sql.exec("CREATE INDEX IF NOT EXISTS checks_tg ON checks (tg_id, st)");
    this.sql.exec("CREATE INDEX IF NOT EXISTS checks_st ON checks (st)");
    this.sql.exec("CREATE TABLE IF NOT EXISTS check_msgs (chat TEXT NOT NULL, msg INTEGER NOT NULL, check_id INTEGER NOT NULL, kind TEXT NOT NULL, PRIMARY KEY (chat, msg))");
    this.sql.exec("CREATE TABLE IF NOT EXISTS cheat_reps (id INTEGER PRIMARY KEY AUTOINCREMENT, tg_id INTEGER NOT NULL, by_id INTEGER NOT NULL, match_id INTEGER, kind TEXT NOT NULL, note TEXT, at INTEGER NOT NULL, done INTEGER NOT NULL DEFAULT 0)");
    this.sql.exec("CREATE INDEX IF NOT EXISTS cheat_reps_tg ON cheat_reps (tg_id, done, at)");
    this.sql.exec("CREATE TABLE IF NOT EXISTS elo_back (match_id INTEGER NOT NULL, tg_id INTEGER NOT NULL, n INTEGER NOT NULL, lg TEXT NOT NULL DEFAULT '', at INTEGER NOT NULL, PRIMARY KEY (match_id, tg_id))");
    if (!this.sql.exec("PRAGMA table_info(tickets)").toArray().some((c) => c.name === "auto")) {
      this.sql.exec("ALTER TABLE tickets ADD COLUMN auto INTEGER NOT NULL DEFAULT 0");
      this.sql.exec("UPDATE tickets SET auto = 1 WHERE topic = 'player' AND id IN (SELECT ticket_id FROM ticket_msgs WHERE text LIKE '\u0416\u0430\u043B\u043E\u0431\u0430 \u043D\u0430 %WalkerX ID%')");
    }
    if (!this.sql.exec("PRAGMA table_info(players)").toArray().some((c) => c.name === "nick_sk")) this.sql.exec("ALTER TABLE players ADD COLUMN nick_sk TEXT");
    this.sql.exec("CREATE INDEX IF NOT EXISTS players_sk ON players (nick_sk)");
    for (const r of this.sql.exec("SELECT tg_id, nick FROM players WHERE nick_sk IS NULL").toArray()) this.sql.exec("UPDATE players SET nick_sk = ? WHERE tg_id = ?", skeleton(String(r.nick)), Number(r.tg_id));
    this.dropGone();
    this.achHarder();
    setOwn(this.sql.exec("SELECT v FROM settings WHERE k = 'emoji_own'").toArray().map((x) => String(x.v))[0] ?? null);
  }
  /** 30.12, the owner: the tasks became harder. What was claimed stays; whoever had only reached an old goal gets the bot's message again when he reaches the new one. */
  achHarder() {
    const key = "ach:harder1";
    if (this.sql.exec("SELECT 1 FROM once_keys WHERE k = ?", key).toArray().length) return;
    this.ctx.storage.transactionSync(() => {
      this.sql.exec("INSERT INTO once_keys (k, at) VALUES (?, ?)", key, Date.now());
      this.sql.exec("DELETE FROM ach_seen WHERE NOT EXISTS (SELECT 1 FROM ach_claims c WHERE c.tg_id = ach_seen.tg_id AND c.id = ach_seen.id)");
    });
  }
  /** Frames taken out of the project (catalog.json «gone»; owner, 27.12: «Пламя»): once for each, the owners get its shop price back,
   *  whoever wears it takes it off, promo codes give the coins instead. */
  dropGone() {
    for (const i of C.gone && C.gone.frames || []) {
      const key = "gone:frame" + i, now = Date.now(), [name2, , price] = C.frames[i];
      if (this.sql.exec("SELECT 1 FROM once_keys WHERE k = ?", key).toArray().length) continue;
      this.ctx.storage.transactionSync(() => {
        this.sql.exec("INSERT INTO once_keys (k, at) VALUES (?, ?)", key, now);
        for (const it of this.sql.exec("SELECT DISTINCT tg_id FROM items WHERE kind = 'frame' AND idx = ? AND status IN ('own', 'pending')", i).toArray()) {
          const tg = Number(it.tg_id);
          this.sql.exec("UPDATE items SET status = 'gone', done_at = ? WHERE tg_id = ? AND kind = 'frame' AND idx = ? AND status IN ('own', 'pending')", now, tg, i);
          if (!this.row(tg)) continue;
          this.sql.exec("UPDATE players SET bal = bal + ? WHERE tg_id = ?", price, tg);
          this.elog(tg, "admin", price, `\u0420\u0430\u043C\u043A\u0430 \xAB${name2}\xBB \u0443\u0431\u0440\u0430\u043D\u0430 \u0438\u0437 \u0438\u0433\u0440\u044B: \u043C\u043E\u043D\u0435\u0442\u044B \u0432\u0435\u0440\u043D\u0443\u043B\u0438\u0441\u044C`);
          this.sql.exec("INSERT INTO notifs (tg_id, kind, title, body, at) VALUES (?, ?, ?, ?, ?)", tg, "shop", `\u0420\u0430\u043C\u043A\u0438 \xAB${name2}\xBB \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435\u0442`, `\u041C\u044B \u0443\u0431\u0440\u0430\u043B\u0438 \u0435\u0451 \u0438\u0437 Clutch \u0438 \u0432\u0435\u0440\u043D\u0443\u043B\u0438 \u0442\u0435\u0431\u0435 ${price} \u043C\u043E\u043D\u0435\u0442.`, now);
        }
        for (const p of this.sql.exec("SELECT tg_id, progress FROM players WHERE progress LIKE ?", `%"fEq":${i}%`).toArray()) {
          try {
            const g = JSON.parse(String(p.progress));
            if (g.fEq === i) this.sql.exec("UPDATE players SET progress = ? WHERE tg_id = ?", JSON.stringify({ ...g, fEq: -1 }), Number(p.tg_id));
          } catch {
          }
        }
        for (const p of this.sql.exec("SELECT id, rewards FROM promos").toArray()) {
          try {
            const R2 = JSON.parse(String(p.rewards)), N = R2.map((x) => x.t === "frame" && x.i === i ? { t: "coins", n: price } : x);
            if (JSON.stringify(N) !== JSON.stringify(R2)) this.sql.exec("UPDATE promos SET rewards = ? WHERE id = ?", JSON.stringify(N), Number(p.id));
          } catch {
          }
        }
      });
    }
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
      wins: winsOf(r),
      kills: Number(r.kills ?? 0),
      deaths: Number(r.deaths ?? 0),
      assists: Number(r.assists ?? 0),
      hist: this.hist(Number(r.tg_id)),
      ...this.pstats(Number(r.tg_id)),
      sp: spOf(r),
      nc: ncOf(r),
      ncSel: ncById(r.nc) ? String(r.nc) : "",
      ncUntil: Number(r.nc_until ?? 0),
      st: this.stOf(r),
      q: qualOn(r) ? this.qualOf(r) : null,
      ...this.rankOf(Number(r.elo ?? 1e3), Number(r.played ?? 0))
    };
  }
  /** Players whose account is blocked now (kept until a punishment changes): they leave the rating for that time. */
  banMap = null;
  isBanned(tg) {
    if (!this.banMap) {
      this.banMap = /* @__PURE__ */ new Map();
      for (const r of this.sql.exec("SELECT tg_id, until FROM punishments WHERE type = 'ban' AND lifted_at IS NULL").toArray()) {
        const id = Number(r.tg_id), cur = this.banMap.get(id), u2 = r.until == null ? null : Number(r.until);
        if (cur === void 0 || cur !== null && (u2 === null || u2 > cur)) this.banMap.set(id, u2);
      }
    }
    const u = this.banMap.get(tg);
    return u !== void 0 && (u === null || u > Date.now());
  }
  outSql() {
    this.isBanned(0);
    const ids = [...this.banMap.keys()].filter((x) => this.isBanned(x));
    return ids.length ? ` AND tg_id NOT IN (${ids.join(",")})` : "";
  }
  rankOf(elo2, played) {
    const out = this.outSql();
    const ranked = Number(this.sql.exec(`SELECT COUNT(*) AS n FROM players WHERE played >= 10${out}`).one().n);
    if (played < 10) return { rank: null, ranked, toNext: null };
    const above = this.sql.exec(`SELECT COUNT(*) AS n, MIN(elo) AS next FROM players WHERE played >= 10 AND elo > ?${out}`, elo2).one();
    return { rank: Number(above.n) + 1, ranked, toNext: above.next == null ? null : Number(above.next) - elo2 };
  }
  /** Profile after calibration: ELO after every match from the end of calibration (oldest first, last 300) and per-map numbers. */
  pstats(tgId, lg = "") {
    const all = this.sql.exec("SELECT after, created_at FROM elo_log WHERE tg_id = ? AND lg = ? ORDER BY created_at, match_id", tgId, lg).toArray();
    const played = this.playedOf(tgId, lg), skip = Math.max(0, CALIB_MATCHES - 1 - Math.max(0, played - all.length));
    const chart2 = all.slice(skip).slice(-300).map((x) => [Number(x.created_at), Number(x.after)]);
    if (played < CALIB_MATCHES) chart2.length = 0;
    const maps = this.sql.exec(`SELECT m.map AS m, COUNT(*) AS n, SUM(l.win) AS w, SUM(l.k) AS k, SUM(l.d) AS d
      FROM elo_log l JOIN matches m ON m.id = l.match_id WHERE l.tg_id = ? AND l.lg = ? AND m.map IS NOT NULL AND m.map != '' GROUP BY m.map ORDER BY n DESC, w DESC`, tgId, lg).toArray().map((x) => ({ m: String(x.m), n: Number(x.n), w: Number(x.w ?? 0), k: Number(x.k ?? 0), d: Number(x.d ?? 0) }));
    return { chart: chart2, maps };
  }
  /** Registered matches of a player in a league: fewer than 10 = he is calibrating there. */
  playedOf(tg, lg = "") {
    const r = this.row(tg);
    return Number((lg ? r?.q_played : r?.played) ?? 0);
  }
  hist(tgId, lg = "") {
    const played = this.playedOf(tgId, lg);
    return this.sql.exec(`SELECT l.match_id, l.win, l.k, l.a, l.d, l.before, l.after, l.created_at, m.map
      FROM elo_log l LEFT JOIN matches m ON m.id = l.match_id WHERE l.tg_id = ? AND l.lg = ? ORDER BY l.created_at DESC LIMIT 10`, tgId, lg).toArray().map((x, i) => ({
      id: Number(x.match_id),
      map: String(x.map ?? ""),
      win: !!Number(x.win),
      k: Number(x.k),
      a: Number(x.a),
      d: Number(x.d),
      before: Number(x.before),
      after: Number(x.after),
      at: Number(x.created_at),
      cal: played - i <= CALIB_MATCHES
    }));
  }
  /* ---------- the Qual League (src/qual.ts) ---------- */
  hasQual(tg) {
    const r = this.row(tg);
    return !!r && qualOn(r);
  }
  qualStd(r) {
    const end = Number(r.ql_end ?? 0);
    if (!end) return null;
    const from = stdFrom(Number(r.ql_from ?? 0), end);
    const x = this.sql.exec(`SELECT COUNT(*) AS n, AVG(l.rt) AS rt FROM elo_log l LEFT JOIN matches m ON m.id = l.match_id
      WHERE l.tg_id = ? AND l.lg = 'q' AND COALESCE(m.created_at, l.created_at) >= ? AND COALESCE(m.created_at, l.created_at) < ?`, Number(r.tg_id), from, end).one();
    const games = Number(x.n), rate = Math.round(Number(x.rt ?? 0) * 100) / 100;
    return { from, end, games, need: QUAL.games, rate, min: QUAL.rate, ok: stdOk(games, rate) };
  }
  qualOf(r) {
    const tg = Number(r.tg_id), now = Date.now(), elo2 = Number(r.q_elo), played = Number(r.q_played), fpl = !!Number(r.st_fpl ?? 0);
    const cal = played < CALIB_MATCHES, IN = `(st_fpl > 0 OR st_ql > ?) AND q_played >= ${CALIB_MATCHES}` + this.outSql();
    const ranked = Number(this.sql.exec(`SELECT COUNT(*) AS n FROM players WHERE ${IN}`, now).one().n);
    const above = this.sql.exec(`SELECT COUNT(*) AS n, MIN(q_elo) AS next FROM players WHERE ${IN} AND q_elo > ?`, now, elo2).one();
    const avg = this.sql.exec("SELECT AVG(rt) AS rt FROM elo_log WHERE tg_id = ? AND lg = 'q'", tg).one().rt;
    return {
      on: qualOn(r),
      fpl,
      until: Number(r.st_ql ?? 0) > now ? Number(r.st_ql) : 0,
      std: fpl ? null : this.qualStd(r),
      elo: elo2,
      played,
      wins: Number(r.q_wins),
      kills: Number(r.q_kills),
      deaths: Number(r.q_deaths),
      assists: Number(r.q_assists),
      rate: Math.round(Number(avg ?? 0) * 100) / 100,
      rank: cal ? null : Number(above.n) + 1,
      ranked,
      toNext: !cal && above.next != null ? Number(above.next) - elo2 : null,
      hist: this.hist(tg, "q"),
      ...this.pstats(tg, "q")
    };
  }
  /** The standard of each player, for the message after a match. */
  async qualStds(ids) {
    const out = {};
    for (const id of ids) {
      const r = this.row(id), s = r && !Number(r.st_fpl ?? 0) ? this.qualStd(r) : null;
      if (s) out[id] = s;
    }
    return out;
  }
  /** A league match of the term that is still played or waits for a registrar. */
  qualPending(tg, from, end) {
    const l = lobbyOf(this.liveGet(), "u" + tg);
    if (l && l.lg && l.st !== "wait") return true;
    return this.sql.exec("SELECT roster FROM matches WHERE lg = 'q' AND status != 'done' AND cancelled = 0 AND created_at >= ? AND created_at < ?", from, end + QUAL.grace).toArray().some((m) => {
      try {
        return JSON.parse(String(m.roster)).some((p) => p.tg === tg);
      } catch {
        return false;
      }
    });
  }
  /** The end of the term: the standard is done → 30 more days for free, else the league closes. A match that is not registered yet is waited for (2 days at most). */
  qualCheck(tg) {
    const r = this.row(tg), now = Date.now(), end = Number(r?.ql_end ?? 0);
    if (!r || !end) return;
    const std = this.qualStd(r), fpl = !!Number(r.st_fpl ?? 0), rate = std.rate.toFixed(2);
    if (now < end) {
      if (Number(r.ql_warn) || now < end - QUAL.warn) return;
      this.sql.exec("UPDATE players SET ql_warn = 1 WHERE tg_id = ?", tg);
      if (!fpl && !std.ok) this.qualTell(tg, "QUAL: \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442 \u0435\u0449\u0451 \u043D\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D", `\u0421\u0440\u043E\u043A \u0434\u043E ${msk(end)}. \u0421\u0435\u0439\u0447\u0430\u0441: \u0438\u0433\u0440 ${std.games} \u0438\u0437 ${std.need}, \u0441\u0440\u0435\u0434\u043D\u0438\u0439 \u0440\u0435\u0439\u0442\u0438\u043D\u0433 ${rate} (\u043D\u0443\u0436\u043D\u043E \u043E\u0442 ${std.min.toFixed(2)}).`, "\u23F3");
      return;
    }
    if (std.ok) {
      let next = end + QUAL.days * DAY;
      while (next <= now) next += QUAL.days * DAY;
      this.sql.exec("UPDATE players SET ql_from = ?, ql_end = ?, st_ql = ?, ql_warn = 0 WHERE tg_id = ?", next - QUAL.days * DAY, next, next, tg);
      if (!fpl) this.qualTell(tg, "QUAL \u043F\u0440\u043E\u0434\u043B\u0435\u043D\u0430 \u0431\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E", `\u0421\u0442\u0430\u043D\u0434\u0430\u0440\u0442 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D: \u0438\u0433\u0440 ${std.games}, \u0440\u0435\u0439\u0442\u0438\u043D\u0433 ${rate}. \u041B\u0438\u0433\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u0430 \u0434\u043E ${msk(next)}, \u043D\u043E\u0432\u044B\u0439 \u043E\u0442\u0441\u0447\u0451\u0442 \u0443\u0436\u0435 \u0438\u0434\u0451\u0442.`, "\u{1F3C6}");
      return;
    }
    if (now < end + QUAL.grace && this.qualPending(tg, std.from, end)) {
      this.sql.exec("UPDATE players SET st_ql = ? WHERE tg_id = ?", Math.min(end + QUAL.grace, now + 6 * 36e5), tg);
      return;
    }
    this.sql.exec("UPDATE players SET st_ql = 0, ql_from = 0, ql_end = 0, ql_warn = 0 WHERE tg_id = ?", tg);
    if (fpl) return;
    const L = this.liveGet(), l = lobbyOf(L, "u" + tg);
    if (l && l.lg && l.st === "wait") {
      expel(L, "u" + tg, false);
      cleanup(L, now);
      this.liveSave();
    }
    this.liveBroadcast();
    this.qualTell(tg, "QUAL \u0437\u0430\u043A\u0440\u044B\u0442\u0430", `\u0421\u0442\u0430\u043D\u0434\u0430\u0440\u0442 \u043D\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D: \u0438\u0433\u0440 ${std.games} \u0438\u0437 ${std.need}, \u0440\u0435\u0439\u0442\u0438\u043D\u0433 ${rate} (\u043D\u0443\u0436\u043D\u043E \u043E\u0442 ${std.min.toFixed(2)}). \u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043C\u043E\u0436\u043D\u043E \u0447\u0435\u0440\u0435\u0437 \u043C\u0430\u0433\u0430\u0437\u0438\u043D, ELO \u0438 \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u043B\u0438\u0433\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B.`, "\u{1F512}");
  }
  qualTell(tg, title, text, icon) {
    this.ctx.waitUntil((async () => {
      await this.notify(tg, "match", title, text);
      if (this.env.BOT_TOKEN) await dm(this.env.BOT_TOKEN, await appHost(this), tg, `${icon} <b>${escHtml(title)}</b>
${escHtml(text)}`, { text: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch", icon: "game" });
    })().catch((e) => console.error("qual dm", String(e))));
  }
  /** Everybody whose term ended or is about to. */
  qualSweep() {
    const now = Date.now();
    for (const x of this.sql.exec("SELECT tg_id FROM players WHERE ql_end > 0 AND ((ql_end <= ? AND st_ql <= ?) OR (ql_warn = 0 AND ql_end - ? <= ?))", now, now, QUAL.warn, now).toArray()) this.qualCheck(Number(x.tg_id));
  }
  qualDue() {
    const t = this.sql.exec("SELECT MIN(CASE WHEN ql_warn = 0 THEN ql_end - ? ELSE MAX(st_ql, ql_end) END) AS t FROM players WHERE ql_end > 0", QUAL.warn).one().t;
    return t == null ? Infinity : Number(t);
  }
  /** Opens the league or adds days to the term that runs. */
  qualAdd(tg, days) {
    const r = this.row(tg), now = Date.now(), run = Number(r.st_ql ?? 0) > now && Number(r.ql_end) > now;
    const until = Math.max(now, Number(r.st_ql ?? 0)) + days * DAY;
    this.sql.exec("UPDATE players SET st_ql = ?, ql_from = ?, ql_end = ?, ql_warn = 0 WHERE tg_id = ?", until, run ? Number(r.ql_from) : now, until, tg);
    this.ctx.waitUntil(this.armAlarm());
    return until;
  }
  async me(user) {
    if (!this.row(user.id)) return { ok: true, profile: null, progress: null };
    this.qualCheck(user.id);
    const r = this.row(user.id);
    this.achSync(user.id);
    this.sql.exec(
      "UPDATE players SET seen_at = ?, tg_username = ?, tg_name = ? WHERE tg_id = ?",
      Date.now(),
      user.username ?? null,
      tgName(user),
      user.id
    );
    this.sql.exec("INSERT OR IGNORE INTO activity (day, tg_id) VALUES (?, ?)", mskDay(Date.now()), user.id);
    let progress2 = null;
    try {
      const r2 = this.row(user.id);
      progress2 = r2 && r2.progress ? JSON.parse(String(r2.progress)) : null;
      if (progress2 && typeof progress2.bEq === "number") progress2 = { ...progress2, bEq: wornBanner(progress2, r) };
    } catch {
      progress2 = null;
    }
    const A = this.achState(user.id, false);
    if (A && !Number(r.ach_seeded)) this.achFresh(user.id, A);
    const pend = this.sql.exec(`SELECT m.id, m.map, m.lg, j.why FROM match_meta x JOIN matches m ON m.id = x.match_id LEFT JOIN match_rej j ON j.match_id = m.id AND j.tg_id = x.tg_id
      WHERE x.tg_id = ? AND m.status != 'done' AND m.cancelled = 0 AND m.created_at > ? ORDER BY j.why IS NULL, m.id DESC LIMIT 4`, user.id, Date.now() - 3 * DAY).toArray().map((x) => ({ id: Number(x.id), map: String(x.map ?? ""), lg: String(x.lg ?? ""), why: x.why == null ? "" : String(x.why) }));
    return { ok: true, pend, check: this.checkMe(user.id), ach: A ? { done: A.done, total: A.total, ready: A.ready } : void 0, profile: this.profileOf(r), progress: progress2, pt: this.patchesOf(user.id), unread: this.unread(user.id), prefs: await this.prefsOf(user.id), daily: String(r.daily_at ?? ""), punish: await this.activePunish(user.id), role: await this.roleOf(user.id), econ: this.econState(user.id), ab: this.abOf(user.id), cfg: this.cfgFor(r), clan: this.myClan(user.id), clanCfg: CLAN, liveBots: await this.liveBotsOn() };
  }
  async register(user, body) {
    const mine = this.row(user.id);
    if (mine) return { ok: true, profile: this.profileOf(mine), fresh: false };
    const nick = cleanNick2(body.nick);
    if (!nick) return { ok: false, error: "bad_nick" };
    const bad = nickProblem(nick);
    if (bad) return { ok: false, error: bad };
    const gid = cleanGid(body.gid);
    if (!gid) return { ok: false, error: "bad_gid" };
    const device = body.device === "pc" ? "pc" : body.device === "mobile" ? "mobile" : null;
    if (!device) return { ok: false, error: "bad_device" };
    const nk = nickKey(nick), gk = gid.toLowerCase();
    if (this.nickUsed(nick, user.id)) return { ok: false, error: "nick_taken" };
    if (this.sql.exec("SELECT 1 FROM players WHERE gid_key = ? AND tg_id != ?", gk, user.id).toArray().length)
      return { ok: false, error: "gid_taken" };
    const now = Date.now();
    const fresh = !this.row(user.id);
    this.sql.exec(
      `INSERT INTO players (tg_id, nick, nick_key, nick_sk, gid, gid_key, device, tg_username, tg_name, created_at, updated_at, seen_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      user.id,
      nick,
      nk,
      skeleton(nick),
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
    return { ok: true, profile: this.profileOf(this.row(user.id)), fresh };
  }
  /** The nick, or one that looks the same, belongs to somebody else. */
  nickUsed(nick, tg) {
    return this.sql.exec("SELECT 1 FROM players WHERE (nick_key = ? OR nick_sk = ?) AND tg_id != ?", nickKey(nick), skeleton(nick), tg).toArray().length > 0;
  }
  /** «Это мой ID»: somebody else has this WalkerX ID. Returns who has it, once a day per person. */
  async gidClaim(user, raw) {
    const gid = cleanGid(raw);
    if (!gid) return { ok: false, error: "bad_gid" };
    const o = this.sql.exec("SELECT tg_id FROM players WHERE gid_key = ? AND tg_id != ?", gid.toLowerCase(), user.id).toArray()[0];
    if (!o) return { ok: false, error: "gid_free" };
    if (!await this.once(`gidclaim:${user.id}:${mskDay(Date.now())}`)) return { ok: false, error: "already" };
    return { ok: true, gid, owner: Number(o.tg_id) };
  }
  async setAvatar(user, av) {
    if (typeof av !== "string" || !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(av) || av.length > MAX_AVATAR)
      return { ok: false, error: "bad_avatar" };
    if (!this.row(user.id)) return { ok: false, error: "not_registered" };
    const w = this.turnWait("av:" + user.id, TURNS.avatar);
    if (w) return w < 0 ? { ok: false, error: "av_day" } : { ok: false, error: "cool", wait: secs(w) };
    this.sql.exec("UPDATE players SET avatar = ?, updated_at = ? WHERE tg_id = ?", av, Date.now(), user.id);
    this.turnDone("av:" + user.id);
    return { ok: true };
  }
  async setProgress(user, raw) {
    const all = cleanProgress(raw);
    if (!all) return { ok: false, error: "bad_progress" };
    if (!this.row(user.id)) return { ok: false, error: "not_registered" };
    this.econEnsure(user.id);
    const owns = /* @__PURE__ */ __name((kind, i) => typeof i === "number" && i >= 0 && (kind === "frame" && i === C.premFrame ? premOn(this.row(user.id)) : !!this.sql.exec("SELECT 1 FROM items WHERE tg_id = ? AND kind = ? AND idx = ? AND status = 'own'", user.id, kind, i).toArray().length), "owns");
    const was = this.progOf(this.row(user.id)), anim = typeof all.bEq === "number" && all.bEq >= AB;
    let bEq = anim ? this.abMine(user.id, all.bEq) && premOn(this.row(user.id)) ? all.bEq : wornBanner(was, this.row(user.id)) : owns("banner", all.bEq) ? all.bEq : -1;
    if (bEq < 0 && typeof all.bEq === "number" && isLevelBanner(all.bEq)) bEq = this.achSync(user.id).cur ?? -1;
    const p = { fEq: owns("frame", all.fEq) ? all.fEq : -1, bEq, tEq: all.tEq && owns("theme", all.tEq) ? all.tEq : 0, ...bEq >= AB ? { pB: underOf(was) } : {} };
    const json3 = JSON.stringify(p);
    if (json3.length > MAX_PROGRESS) return { ok: false, error: "bad_progress" };
    if (!this.row(user.id)) return { ok: false, error: "not_registered" };
    this.sql.exec("UPDATE players SET progress = ?, updated_at = ? WHERE tg_id = ?", json3, Date.now(), user.id);
    return { ok: true };
  }
  /* ---------- animated banners (abanner.ts) ---------- */
  progOf(r) {
    try {
      const p = r.progress ? JSON.parse(String(r.progress)) : {};
      return p && typeof p === "object" ? p : {};
    } catch {
      return {};
    }
  }
  abMine(tg, i) {
    return this.sql.exec("SELECT 1 FROM abanners WHERE id = ? AND tg_id = ?", i - AB, tg).toArray().length > 0;
  }
  async abIdOf(tg) {
    return this.abOf(tg).id;
  }
  /** Mine: its number (0 = none) and until when nothing can be uploaded. */
  abOf(tg) {
    const b = this.sql.exec("SELECT id FROM abanners WHERE tg_id = ? ORDER BY id DESC LIMIT 1", tg).toArray()[0], m = this.sql.exec("SELECT off_until FROM ab_meta WHERE tg_id = ?", tg).toArray()[0];
    const off = m ? Number(m.off_until) : 0;
    return { id: b ? Number(b.id) : 0, off: off > Date.now() ? off : 0 };
  }
  /** A new animated banner: checked, written again, worn at once; the one before it goes. */
  async abSet(user, raw) {
    const r = this.row(user.id), now = Date.now(), day2 = mskDay(now);
    if (!r) return { ok: false, error: "not_registered" };
    if (!premOn(r)) return { ok: false, error: "no_prem" };
    const m = this.sql.exec("SELECT day, n, off_until FROM ab_meta WHERE tg_id = ?", user.id).toArray()[0];
    if (m && Number(m.off_until) > now) return { ok: false, error: "ab_off" };
    const n = m && String(m.day) === day2 ? Number(m.n) : 0;
    if (n >= AB_DAY) return { ok: false, error: "ab_day" };
    const w = this.turnWait("bn:" + user.id, Infinity);
    if (w > 0) return { ok: false, error: "cool", wait: secs(w) };
    const f = readUpload(raw);
    if (!f) return { ok: false, error: "bad_banner" };
    this.turnDone("bn:" + user.id);
    const a = f.big;
    const buf = /* @__PURE__ */ __name((x) => x.buffer.slice(x.byteOffset, x.byteOffset + x.byteLength), "buf");
    const again = this.abOf(user.id).id > 0, prog = this.progOf(r);
    let id = 0;
    this.ctx.storage.transactionSync(() => {
      this.sql.exec("DELETE FROM abanners WHERE tg_id = ?", user.id);
      id = Number(this.sql.exec("INSERT INTO abanners (tg_id, data, still, mini, ms, at) VALUES (?, ?, ?, ?, ?, ?) RETURNING id", user.id, buf(writeAnim(a)), buf(coverOf(a)), f.mini ? buf(writeAnim(f.mini)) : null, a.ms, now).one().id);
      this.sql.exec("INSERT INTO ab_meta (tg_id, day, n) VALUES (?, ?, 1) ON CONFLICT(tg_id) DO UPDATE SET day = excluded.day, n = ?", user.id, day2, n + 1);
      this.sql.exec("UPDATE players SET progress = ?, updated_at = ? WHERE tg_id = ?", JSON.stringify({ fEq: -1, tEq: 0, ...prog, bEq: AB + id, pB: underOf(prog) }), now, user.id);
    });
    const job = { id, tg: user.id, nick: String(r.nick), user: user.username ?? null, ms: a.ms, again };
    this.sql.exec("DELETE FROM post_queue WHERE kind = 'banner' AND data LIKE ?", `%"tg":${user.id},%`);
    if (await this.getSetting("staff_logs")) this.sql.exec("INSERT INTO post_queue (kind, data, key, at) VALUES (?, ?, NULL, ?)", "banner", JSON.stringify(job), now);
    this.liveBroadcast();
    await this.armAlarm();
    return { ok: true, id, job };
  }
  /** The file: '' = moving, 'm' = its light copy for lists, 's' = the still picture, for the staff 'f0'…'f7' = eight pictures of it and 'g0'…'g3' = four of the light copy. */
  async abGet(id, what) {
    const col = what === "s" ? "still" : what === "m" || what[0] === "g" ? "COALESCE(mini, data)" : "data", of = what[0] === "g" ? 4 : 8, x = this.sql.exec(`SELECT ${col} AS b FROM abanners WHERE id = ?`, id).toArray()[0];
    if (!x) return null;
    const b = new Uint8Array(x.b);
    if (what[0] !== "f" && what[0] !== "g") return b;
    const a = readAnim(b);
    if (!a) return b;
    return a ? stillOf(a.frames[Math.min(a.frames.length - 1, Math.floor((Number(what.slice(1)) + 0.5) / of * a.frames.length))].vp8) : null;
  }
  /** The staff takes one off: the file is deleted, what was worn before comes back, no uploads for a day. */
  async abOff(id, byNick, by, reason) {
    const x = this.sql.exec("SELECT tg_id FROM abanners WHERE id = ?", id).toArray()[0];
    if (x && Number(x.tg_id) < 0) {
      const cid = -Number(x.tg_id), b = this.clanBrief(cid), name2 = b ? `[${b.tag}] ${b.name}` : `#${cid}`;
      this.ctx.storage.transactionSync(() => {
        this.sql.exec("DELETE FROM abanners WHERE tg_id = ?", -cid);
        this.sql.exec("INSERT INTO ab_meta (tg_id, off_until) VALUES (?, ?) ON CONFLICT(tg_id) DO UPDATE SET off_until = excluded.off_until", -cid, Date.now() + AB_PAUSE);
        this.sql.exec("UPDATE clans SET bn = -1 WHERE id = ? AND bn >= ?", cid, AB);
        this.sql.exec("DELETE FROM post_queue WHERE kind = 'banner' AND data LIKE ?", `%"tg":${-cid},%`);
      });
      this.logAction(by, byNick, "clan", null, `${name2}: \u0431\u0430\u043D\u043D\u0435\u0440 \u0441\u043D\u044F\u0442`);
      if (b) {
        await this.notify(b.leader, "clan", `\u0411\u0430\u043D\u043D\u0435\u0440 \u043A\u043B\u0430\u043D\u0430 ${name2} \u0441\u043D\u044F\u0442`, "\u041D\u0430 \u043D\u0451\u043C \u043D\u0435\u043B\u044C\u0437\u044F 18+, \u0440\u0435\u043A\u043B\u0430\u043C\u0443 \u0438 \u043E\u0441\u043A\u043E\u0440\u0431\u043B\u0435\u043D\u0438\u044F. \u0421\u0432\u043E\u0439 \u043D\u043E\u0432\u044B\u0439 \u043C\u043E\u0436\u043D\u043E \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0447\u0435\u0440\u0435\u0437 24 \u0447\u0430\u0441\u0430.");
        this.liveTell(b.leader);
      }
      return { ok: true, tg: -cid, nick: name2, user: null };
    }
    const r = x ? this.row(Number(x.tg_id)) : null;
    if (!x || !r) return { ok: false, error: "no_banner" };
    const tg = Number(x.tg_id), p = this.progOf(r), now = Date.now();
    this.ctx.storage.transactionSync(() => {
      this.sql.exec("DELETE FROM abanners WHERE tg_id = ?", tg);
      this.sql.exec("INSERT INTO ab_meta (tg_id, off_until) VALUES (?, ?) ON CONFLICT(tg_id) DO UPDATE SET off_until = excluded.off_until", tg, now + AB_PAUSE);
      if (typeof p.bEq === "number" && p.bEq >= AB) this.sql.exec("UPDATE players SET progress = ?, updated_at = ? WHERE tg_id = ?", JSON.stringify({ ...p, bEq: underOf(p), pB: void 0 }), now, tg);
      this.sql.exec("DELETE FROM post_queue WHERE kind = 'banner' AND data LIKE ?", `%"tg":${tg},%`);
    });
    this.logAction(by, byNick, "edit", tg, `\u0410\u043D\u0438\u043C\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0439 \u0431\u0430\u043D\u043D\u0435\u0440 \u0441\u043D\u044F\u0442${reason ? " \xB7 " + reason : ""}`);
    await this.notify(tg, "role", "\u0410\u043D\u0438\u043C\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0439 \u0431\u0430\u043D\u043D\u0435\u0440 \u0441\u043D\u044F\u0442", reason ? `\u041F\u0440\u0438\u0447\u0438\u043D\u0430: ${reason}. \u041D\u043E\u0432\u044B\u0439 \u043C\u043E\u0436\u043D\u043E \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0447\u0435\u0440\u0435\u0437 24 \u0447\u0430\u0441\u0430.` : "\u041D\u0430 \u0431\u0430\u043D\u043D\u0435\u0440\u0435 \u043D\u0435\u043B\u044C\u0437\u044F 18+, \u0440\u0435\u043A\u043B\u0430\u043C\u0443 \u0438 \u043E\u0441\u043A\u043E\u0440\u0431\u043B\u0435\u043D\u0438\u044F. \u041D\u043E\u0432\u044B\u0439 \u043C\u043E\u0436\u043D\u043E \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0447\u0435\u0440\u0435\u0437 24 \u0447\u0430\u0441\u0430.");
    this.liveTell(tg);
    this.liveBroadcast();
    return { ok: true, tg, nick: String(r.nick), user: r.tg_username == null ? null : String(r.tg_username) };
  }
  /* ---------- the site in a browser (site.ts) ---------- */
  siteHash = [];
  async siteStart(m) {
    const now = Date.now();
    this.sql.exec("DELETE FROM site_login WHERE at < ?", now - 2 * SITE.wait);
    const id = rnd(16), key = rnd(24), set = /* @__PURE__ */ new Set();
    while (set.size < 3) set.add(10 + crypto.getRandomValues(new Uint32Array(1))[0] % 90);
    const nums = [...set], num3 = nums[crypto.getRandomValues(new Uint32Array(1))[0] % 3];
    this.sql.exec("INSERT INTO site_login (id, key, num, nums, ua, place, at) VALUES (?, ?, ?, ?, ?, ?, ?)", id, key, num3, JSON.stringify(nums), m.ua, m.place, now);
    return { id, key, num: num3 };
  }
  siteLogin(id) {
    const r = this.sql.exec("SELECT * FROM site_login WHERE id = ?", id).toArray()[0];
    return r && Date.now() - Number(r.at) < SITE.wait ? r : null;
  }
  /** The bot asks: what to show to the player. The first who opens the link takes it, nobody else can answer. */
  async siteLook(id, u) {
    const r = this.siteLogin(id);
    if (!r || r.st !== "w" || r.tg_id != null && Number(r.tg_id) !== u.id) return null;
    this.sql.exec("UPDATE site_login SET tg_id = ? WHERE id = ?", u.id, id);
    return { ua: String(r.ua), place: String(r.place), nums: JSON.parse(String(r.nums)) };
  }
  /** num 0 = «Это не я». One answer for one login. */
  async siteAnswer(id, u, num3) {
    const r = this.siteLogin(id);
    if (!r || r.st !== "w" || Number(r.tg_id) !== u.id) return "gone";
    const ok = num3 > 0 && num3 === Number(r.num);
    this.sql.exec("UPDATE site_login SET st = ?, usr = ? WHERE id = ?", ok ? "y" : "n", siteUsr(u), id);
    return ok ? "ok" : num3 > 0 ? "wrong" : "no";
  }
  /** The browser asks every few seconds; a confirmed login turns into a session once. */
  async sitePoll(id, key) {
    const r = this.siteLogin(id);
    if (!r || String(r.key) !== key) return { st: "gone" };
    if (r.st === "w") return { st: "w" };
    this.sql.exec("DELETE FROM site_login WHERE id = ?", id);
    if (r.st !== "y") return { st: "n" };
    return { st: "ok", sid: this.siteOpen(Number(r.tg_id), String(r.usr), { ua: String(r.ua), place: String(r.place) }, "t") };
  }
  siteOpen(tg, usr, m, via) {
    const sid = rnd(32), now = Date.now();
    this.sql.exec("DELETE FROM site_sess WHERE seen < ?", now - SITE.days * 864e5);
    this.sql.exec("INSERT INTO site_sess (sid, tg_id, usr, ua, place, via, at, seen) VALUES (?, ?, ?, ?, ?, ?, ?, ?)", sid, tg, usr, m.ua, m.place, via, now, now);
    this.sql.exec("DELETE FROM site_sess WHERE tg_id = ? AND sid NOT IN (SELECT sid FROM site_sess WHERE tg_id = ? ORDER BY seen DESC, at DESC LIMIT ?)", tg, tg, SITE.sess);
    return sid;
  }
  async siteUser(sid) {
    const r = this.sql.exec("SELECT * FROM site_sess WHERE sid = ?", sid).toArray()[0], now = Date.now();
    if (!r || now - Number(r.seen) > SITE.days * 864e5) return null;
    if (now - Number(r.seen) > 36e5) this.sql.exec("UPDATE site_sess SET seen = ? WHERE sid = ?", now, sid);
    return { user: { ...JSON.parse(String(r.usr)), id: Number(r.tg_id) }, sid, via: r.via === "p" ? "p" : "t", at: Number(r.at) };
  }
  /** WalkerX ID and password. A wrong ID and a wrong password sound the same and take the same time. */
  async sitePass(gid, pass2, m, ip) {
    const now = Date.now(), k = "ip:" + ip;
    this.sql.exec("DELETE FROM site_fail WHERE at < ?", now - SITE.ipWin);
    const f = this.sql.exec("SELECT COUNT(*) AS n, MIN(at) AS a FROM site_fail WHERE k = ?", k).one();
    if (Number(f.n) >= SITE.ipTries) return { ok: false, error: "cool", wait: Math.ceil((Number(f.a) + SITE.ipWin - now) / 1e3) };
    const p = this.sql.exec("SELECT tg_id, tg_username, tg_name FROM players WHERE gid_key = ?", gid.trim().toLowerCase()).toArray()[0];
    const w = p ? this.sql.exec("SELECT * FROM site_pass WHERE tg_id = ?", Number(p.tg_id)).toArray()[0] : void 0;
    if (w && Number(w.till) > now) return { ok: false, error: "locked", wait: Math.ceil((Number(w.till) - now) / 1e3) };
    this.siteHash = this.siteHash.filter((t) => now - t < 6e4);
    if (this.siteHash.length >= SITE.perMin) return { ok: false, error: "cool", wait: 30 };
    this.siteHash.push(now);
    const got = await passHash(this.env.BOT_TOKEN, w ? String(w.salt) : "nobody", pass2);
    if (!p || !w || !passSame(got, String(w.hash))) {
      this.sql.exec("INSERT INTO site_fail (k, at) VALUES (?, ?)", k, now);
      if (!w) return { ok: false, error: "bad_login" };
      const n = Number(this.sql.exec("SELECT fails FROM site_pass WHERE tg_id = ?", Number(w.tg_id)).one().fails) + 1, lock = n >= SITE.tries;
      this.sql.exec("UPDATE site_pass SET fails = ?, till = ? WHERE tg_id = ?", lock ? 0 : n, lock ? now + SITE.lock : 0, Number(w.tg_id));
      return lock ? { ok: false, error: "locked", wait: SITE.lock / 1e3, guess: Number(w.tg_id) } : { ok: false, error: "bad_login" };
    }
    this.sql.exec("UPDATE site_pass SET fails = 0, till = 0 WHERE tg_id = ?", Number(w.tg_id));
    const u = { id: Number(p.tg_id), first_name: String(p.tg_name ?? ""), username: p.tg_username ? String(p.tg_username) : void 0 };
    return { ok: true, sid: this.siteOpen(u.id, siteUsr(u), m, "p"), tg: u.id };
  }
  async siteInfo(tg, sid) {
    const w = this.sql.exec("SELECT at FROM site_pass WHERE tg_id = ?", tg).toArray()[0];
    const L = this.sql.exec("SELECT * FROM site_sess WHERE tg_id = ? AND seen > ? ORDER BY seen DESC", tg, Date.now() - SITE.days * 864e5).toArray();
    return { pass: !!w, passAt: Number(w?.at ?? 0), list: L.map((r) => ({ id: String(r.sid).slice(0, 10), ua: String(r.ua), place: String(r.place), via: String(r.via), at: Number(r.at), seen: Number(r.seen), me: String(r.sid) === sid })) };
  }
  /** A new password closes the other sessions. The old one is asked, unless he has just come through Telegram. */
  async siteSetPass(tg, sid, trusted, old, pass2) {
    const r = this.row(tg);
    if (!r) return { ok: false, error: "not_registered" };
    const bad = passBad(pass2, String(r.gid), String(r.nick));
    if (bad) return { ok: false, error: bad };
    const w = this.sql.exec("SELECT * FROM site_pass WHERE tg_id = ?", tg).toArray()[0], now = Date.now();
    if (w && !trusted) {
      if (Number(w.till) > now) return { ok: false, error: "locked", wait: Math.ceil((Number(w.till) - now) / 1e3) };
      if (typeof old !== "string" || !old) return { ok: false, error: "need_old" };
      if (!passSame(await passHash(this.env.BOT_TOKEN, String(w.salt), old.slice(0, SITE.passMax)), String(w.hash))) {
        const n = Number(w.fails) + 1, lock = n >= SITE.tries;
        this.sql.exec("UPDATE site_pass SET fails = ?, till = ? WHERE tg_id = ?", lock ? 0 : n, lock ? now + SITE.lock : 0, tg);
        return { ok: false, error: lock ? "locked" : "bad_old", wait: lock ? SITE.lock / 1e3 : void 0 };
      }
    }
    const salt = rnd(16), hash = await passHash(this.env.BOT_TOKEN, salt, pass2);
    this.sql.exec("INSERT INTO site_pass (tg_id, salt, hash, at) VALUES (?, ?, ?, ?) ON CONFLICT(tg_id) DO UPDATE SET salt = excluded.salt, hash = excluded.hash, at = excluded.at, fails = 0, till = 0", tg, salt, hash, now);
    this.sql.exec("DELETE FROM site_sess WHERE tg_id = ? AND sid != ?", tg, sid);
    return { ok: true };
  }
  async siteOut(sid) {
    this.sql.exec("DELETE FROM site_sess WHERE sid = ?", sid);
  }
  /** Everything but this session ('' = everything); a login that waits goes too. */
  async siteOutAll(tg, sid) {
    this.sql.exec("DELETE FROM site_sess WHERE tg_id = ? AND sid != ?", tg, sid);
    this.sql.exec("DELETE FROM site_login WHERE tg_id = ?", tg);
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
    const seen2 = Number(r.seen_at);
    return {
      key: "u" + r.tg_id,
      nick: String(r.nick),
      gid: String(r.gid),
      device: r.device === "pc" ? "pc" : "mobile",
      av: !!r.avatar,
      fEq: typeof prog.fEq === "number" && !goneFrame(prog.fEq) && (prog.fEq !== C.premFrame || premOn(r)) ? prog.fEq : -1,
      bEq: wornBanner(prog, r),
      online: Date.now() - seen2 < ONLINE_MS,
      seen: seen2,
      elo: Number(r.played ?? 0) < CALIB_MATCHES ? START_ELO : Number(r.elo ?? 1e3),
      // hidden during calibration
      played: Number(r.played ?? 0),
      wins: winsOf(r),
      sp: spOf(r),
      kd: kdOf(Number(r.kills ?? 0), Number(r.deaths ?? 0)),
      nc: ncOf(r),
      vs: this.vs(r),
      ...this.isBanned(Number(r.tg_id)) ? { bn: true } : {},
      ...r.st_yt ? { yt: String(r.st_yt) } : {},
      ...r.st_tt ? { tt: String(r.st_tt) } : {}
    };
  }
  players(ids) {
    if (!ids.length) return [];
    const tags = this.clanTags(ids), out = /* @__PURE__ */ new Map();
    for (const part of chunks(ids))
      for (const r of this.sql.exec(`SELECT tg_id, nick, gid, device, avatar IS NOT NULL AS avatar, progress, seen_at, elo, played, wins, kills, deaths, nc, nc_until, base_played, base_wins, st_fpl, st_ql, st_pr, st_v, st_yt, st_tt, pr_nc, wk FROM players WHERE tg_id IN (${part.map(() => "?").join(",")})`, ...part).toArray()) {
        const p = this.pub(r), t = tags.get(Number(r.tg_id));
        out.set(Number(r.tg_id), t ? { ...p, ct: t.t, cc: t.c } : p);
      }
    return ids.map((x) => out.get(x)).filter((x) => !!x);
  }
  async ping(user) {
    this.sql.exec("UPDATE players SET seen_at = ? WHERE tg_id = ?", Date.now(), user.id);
  }
  async friends(user) {
    if (!this.row(user.id)) return { ok: false, error: "not_registered" };
    this.sql.exec("UPDATE players SET seen_at = ? WHERE tg_id = ?", Date.now(), user.id);
    const col = /* @__PURE__ */ __name((q2) => this.sql.exec(q2, user.id).toArray().map((r) => Number(r.id)), "col");
    return {
      ok: true,
      friends: this.players(col("SELECT b AS id FROM friends WHERE a = ?")),
      incoming: this.players(col(`SELECT from_id AS id FROM friend_reqs WHERE to_id = ? ORDER BY created_at DESC LIMIT ${MAX_INCOMING}`)),
      outgoing: this.players(col("SELECT to_id AS id FROM friend_reqs WHERE from_id = ? ORDER BY created_at DESC LIMIT 200")),
      blocked: this.players(col("SELECT b AS id FROM blocks WHERE a = ? ORDER BY at DESC LIMIT 200")),
      inAll: Number(this.sql.exec("SELECT COUNT(*) AS n FROM friend_reqs WHERE to_id = ?", user.id).one().n)
    };
  }
  async search(user, raw) {
    const q2 = String(raw || "").normalize("NFKC").trim().replace(/^#/, "").toLowerCase().slice(0, 24);
    if (q2.length < 2) return { ok: true, players: [] };
    const like = q2.replace(/[\\%_]/g, (c) => "\\" + c);
    const rows = this.sql.exec(
      `SELECT tg_id, nick, gid, device, avatar IS NOT NULL AS avatar, progress, seen_at, elo, played, wins, kills, deaths, nc, nc_until, base_played, base_wins, st_fpl, st_ql, st_pr, st_v, st_yt, st_tt, pr_nc, wk FROM players
       WHERE tg_id != ? AND (gid_key = ? OR gid_key LIKE ? ESCAPE '\\' OR nick_key LIKE ? ESCAPE '\\')
       ORDER BY (gid_key = ?) DESC, (nick_key = ?) DESC, (nick_key LIKE ? ESCAPE '\\') DESC, seen_at DESC LIMIT 8`,
      user.id,
      q2,
      like + "%",
      "%" + like + "%",
      q2,
      q2,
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
    if (this.blockedBy(user.id, to)) return { ok: false, error: "you_blocked" };
    if (this.blockedBy(to, user.id)) return { ok: false, error: "closed_reqs" };
    if (this.sql.exec("SELECT 1 FROM friend_reqs WHERE from_id = ? AND to_id = ?", to, user.id).toArray().length) {
      this.makeFriends(user.id, to);
      return { ok: true, state: "friends" };
    }
    if (Number(this.sql.exec("SELECT COUNT(*) AS n FROM friends WHERE a = ?", user.id).one().n) >= MAX_FRIENDS) return { ok: false, error: "friends_full" };
    const fresh = !this.sql.exec("SELECT 1 FROM friend_reqs WHERE from_id = ? AND to_id = ?", user.id, to).toArray().length;
    if (!fresh) return { ok: true, state: "sent" };
    const now = Date.now();
    this.sql.exec("DELETE FROM req_log WHERE at < ?", now - REQ_DM_MS);
    if (Number(this.sql.exec("SELECT COUNT(*) AS n FROM req_log WHERE from_id = ? AND at > ?", user.id, now - 36e5).one().n) >= REQ_HOUR) return { ok: false, error: "req_many" };
    const told = this.sql.exec("SELECT 1 FROM req_log WHERE from_id = ? AND to_id = ?", user.id, to).toArray().length > 0;
    this.sql.exec("INSERT INTO req_log (from_id, to_id, at) VALUES (?, ?, ?)", user.id, to, now);
    this.sql.exec("INSERT OR IGNORE INTO friend_reqs (from_id, to_id, created_at) VALUES (?, ?, ?)", user.id, to, now);
    return { ok: true, state: "sent", notify: told ? void 0 : { tgId: to, nick: String(me.nick) } };
  }
  /* ---------- players blocked by a player: no friend requests and no party invitations from them ---------- */
  blockedBy(a, b) {
    return this.sql.exec("SELECT 1 FROM blocks WHERE a = ? AND b = ?", a, b).toArray().length > 0;
  }
  async blockSet(user, key, on) {
    const to = this.targetOf(key);
    if (!this.row(user.id)) return { ok: false, error: "not_registered" };
    if (!to || to === user.id || !this.row(to)) return { ok: false, error: "no_player" };
    if (!on) {
      this.sql.exec("DELETE FROM blocks WHERE a = ? AND b = ?", user.id, to);
      return { ok: true };
    }
    if (Number(this.sql.exec("SELECT COUNT(*) AS n FROM blocks WHERE a = ?", user.id).one().n) >= 200) return { ok: false, error: "blocks_full" };
    this.sql.exec("INSERT OR IGNORE INTO blocks (a, b, at) VALUES (?, ?, ?)", user.id, to, Date.now());
    this.sql.exec("DELETE FROM friends WHERE (a = ? AND b = ?) OR (a = ? AND b = ?)", user.id, to, to, user.id);
    this.sql.exec("DELETE FROM friend_reqs WHERE (from_id = ? AND to_id = ?) OR (from_id = ? AND to_id = ?)", user.id, to, to, user.id);
    const L = this.liveGet(), p = L.parties.find((x) => x.lead === "u" + to && x.inv.some((i) => i.k === "u" + user.id));
    if (p) {
      declineInvite(L, "u" + user.id, p.id);
      cleanup(L, Date.now());
      this.liveSave();
      this.liveBroadcast();
    }
    return { ok: true };
  }
  makeFriends(a, b) {
    const now = Date.now();
    this.sql.exec("DELETE FROM friend_reqs WHERE (from_id = ? AND to_id = ?) OR (from_id = ? AND to_id = ?)", a, b, b, a);
    this.sql.exec("INSERT OR IGNORE INTO friends (a, b, created_at) VALUES (?, ?, ?)", a, b, now);
    this.sql.exec("INSERT OR IGNORE INTO friends (a, b, created_at) VALUES (?, ?, ?)", b, a, now);
    this.achKick(a);
    this.achKick(b);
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
    if (k === "owner_id") this.staffIds = null;
    if (k === "emoji_own") setOwn(v);
    if (v === null) this.sql.exec("DELETE FROM settings WHERE k = ?", k);
    else this.sql.exec("INSERT INTO settings (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v", k, v);
  }
  async reporter(user) {
    const r = this.row(user.id);
    return r ? { nick: String(r.nick), gid: String(r.gid) } : null;
  }
  /** One report per player per match; returns false if this player already sent one. */
  /** Who sent screenshots of a match (first sender first). */
  async matchReporters(matchId) {
    return this.sql.exec("SELECT tg_id FROM match_reports WHERE match_id = ? ORDER BY created_at", matchId).toArray().map((r) => Number(r.tg_id));
  }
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
  async matchIssue(id, tgId) {
    this.sql.exec("INSERT OR REPLACE INTO match_issued (id, tg_id, at) VALUES (?, ?, ?)", id, tgId, Date.now());
  }
  async matchIssuedTo(id) {
    const r = this.sql.exec("SELECT tg_id FROM match_issued WHERE id = ?", id).toArray()[0];
    return r ? Number(r.tg_id) : null;
  }
  /** Equipped banners of real players (for the result card). */
  async bannersOf(ids) {
    const out = {};
    for (const id of ids.slice(0, 20)) {
      const r = this.row(id);
      if (!r) continue;
      const b = wornBanner(this.progOf(r), r);
      if (b >= 0) out[id] = b;
    }
    return out;
  }
  /** What a card shows about a real player. */
  async cardStats(tgId, lg = "") {
    const r = this.row(tgId);
    if (!r) return null;
    const banner = wornBanner(this.progOf(r), r);
    if (lg) return { nick: String(r.nick), elo: Number(r.q_elo), played: Number(r.q_played), sp: Number(r.q_played), wins: Number(r.q_wins), kills: Number(r.q_kills), deaths: Number(r.q_deaths), avatar: !!r.avatar, banner, nc: ncOf(r), ...this.tagOf(tgId) };
    return { nick: String(r.nick), elo: Number(r.elo), played: Number(r.played), sp: spOf(r), wins: winsOf(r), kills: Number(r.kills), deaths: Number(r.deaths), avatar: !!r.avatar, banner, nc: ncOf(r), ...this.tagOf(tgId) };
  }
  tagOf(tg) {
    const t = this.clanTags([tg]).get(tg);
    return { tag: t ? t.t : "", tc: t ? t.c : "" };
  }
  /* ---------- cards for the public group ---------- */
  winAt = /* @__PURE__ */ new Map();
  /** One drop card per player every 4 seconds at most (stops scripted spam; real openings take longer). */
  async winAllowed(tgId) {
    const now = Date.now();
    if (now - (this.winAt.get(tgId) || 0) < 4e3) return false;
    this.winAt.set(tgId, now);
    return true;
  }
  /** Queues a card. A key makes it once-only (ranked:12, history:12). */
  async postAdd(kind, data, key) {
    const dms = data?.dms;
    if (!await this.getSetting("hub_chat") && !(Array.isArray(dms) && dms.length)) return false;
    if (key) {
      if (this.sql.exec("SELECT 1 FROM hub_posts WHERE key = ?", key).toArray().length) return false;
      this.sql.exec("INSERT INTO hub_posts (key, at) VALUES (?, ?)", key, Date.now());
    }
    if (kind === "wins") this.sql.exec("DELETE FROM post_queue WHERE kind = 'wins' AND id NOT IN (SELECT id FROM post_queue WHERE kind = 'wins' ORDER BY id DESC LIMIT ?)", WINS_QUEUE - 1);
    this.sql.exec("INSERT INTO post_queue (kind, data, key, at) VALUES (?, ?, ?, ?)", kind, JSON.stringify(data), key, Date.now());
    await this.armAlarm();
    return true;
  }
  /** Forgets a posted card (registration undone) and returns where it was, to delete it. */
  async postForget(key) {
    const r = this.sql.exec("SELECT chat, msg FROM hub_posts WHERE key = ?", key).toArray()[0];
    this.sql.exec("DELETE FROM hub_posts WHERE key = ?", key);
    this.sql.exec("DELETE FROM post_queue WHERE key = ?", key);
    return r && r.msg != null ? { chat: String(r.chat), msg: Number(r.msg) } : null;
  }
  postLog(kind, ok, info, link) {
    this.sql.exec("INSERT INTO post_log (kind, ok, info, link, at) VALUES (?, ?, ?, ?, ?)", kind, ok ? 1 : 0, info, link, Date.now());
    this.sql.exec("DELETE FROM post_log WHERE id <= (SELECT MAX(id) - 50 FROM post_log)");
  }
  async postStatus() {
    const day2 = new Date(Date.now() + 3 * 36e5).toISOString().slice(0, 10);
    const renders = await this.getSetting("render_day") === day2 ? Number(await this.getSetting("render_n") || 0) : 0;
    const queue = Number(this.sql.exec("SELECT COUNT(*) AS n FROM post_queue").one().n);
    const log = this.sql.exec("SELECT * FROM post_log ORDER BY id DESC LIMIT 6").toArray().map((r) => ({ kind: String(r.kind), ok: !!r.ok, info: String(r.info ?? ""), link: r.link == null ? null : String(r.link) }));
    return { queue, renders, log };
  }
  async alarm() {
    await this.liveTick();
    this.qualSweep();
    if (this.regDue() <= Date.now() + 100) this.beside("reg", () => regSweep(this.env, this));
    if (this.checkDue() <= Date.now() + 100) this.beside("check", () => checkSweep(this.env, this));
    if (this.tgDue() <= Date.now() + 100) this.beside("tg", () => this.tgStep());
    if (this.bcastDue() <= Date.now() + 100) this.beside("bcast", () => this.bcastStep());
    if (this.dropDue() <= Date.now() + 100) this.beside("drop", () => this.dropStep());
    if (this.weekDue() <= Date.now() + 100) this.weekTick();
    if (this.voiceDue() <= Date.now() + 100) this.beside("voice", () => this.voiceStep());
    if (this.helloDue() <= Date.now() + 100) this.beside("hello", () => this.helloStep());
    if ((this.emojiNow()?.at ?? Infinity) <= Date.now() + 100) this.beside("emoji", () => this.emojiTick());
    if (Date.now() + 300 >= Number(await this.getSetting("post_next") || 0)) this.beside("post", () => this.postStep());
    await this.armAlarm();
  }
  busyWith = /* @__PURE__ */ new Set();
  beside(what, job) {
    if (this.busyWith.has(what)) return;
    this.busyWith.add(what);
    this.ctx.waitUntil(job().catch((e) => console.error("hub job", what, String(e))).then(() => {
      this.busyWith.delete(what);
      return this.armAlarm();
    }));
  }
  // the owner's emoji pack, a few pictures at a time (emojipack.ts)
  emojiNow() {
    const r = this.sql.exec("SELECT v FROM settings WHERE k = 'emoji_job'").toArray()[0];
    return r?.v ? JSON.parse(String(r.v)) : null;
  }
  async emojiBusy() {
    return this.emojiNow();
  }
  async emojiJob(j) {
    await this.setSetting("emoji_job", j && JSON.stringify(j));
    await this.armAlarm();
  }
  async emojiTick() {
    const j = this.emojiNow();
    if (!j) return;
    let next;
    try {
      next = await emojiStep(this.env, this, j);
    } catch (e) {
      console.error("emoji step", String(e));
      next = ++j.try > 5 ? null : { ...j, at: Date.now() + 1e4 };
    }
    if (this.emojiNow()) await this.setSetting("emoji_job", next && JSON.stringify(next));
  }
  /** One alarm for every clock: lobby timers, QUAL terms, matches left by a registrar, held-back messages, broadcasts, group cards (one every POST_GAP_MS). */
  async armAlarm() {
    const w = /* @__PURE__ */ __name((what, due) => this.busyWith.has(what) ? Infinity : due(), "w");
    let t = Math.min(nextDue(this.liveGet()), this.qualDue(), w("reg", () => this.regDue()), w("check", () => this.checkDue()), w("tg", () => this.tgDue()), w("bcast", () => this.bcastDue()), w("drop", () => this.dropDue()), this.weekDue(), w("voice", () => this.voiceDue()), w("hello", () => this.helloDue()), w("emoji", () => this.emojiNow()?.at ?? Infinity));
    if (!this.busyWith.has("post") && this.sql.exec("SELECT 1 FROM post_queue LIMIT 1").toArray().length) {
      const next = Number(await this.getSetting("post_next") || 0) || Number(await this.getSetting("post_last") || 0) + POST_GAP_MS;
      t = Math.min(t, Math.max(Date.now() + 200, next));
    }
    if (t === Infinity) return;
    const cur = await this.ctx.storage.getAlarm();
    if (cur == null || cur > t + 50 || cur < Date.now() - 1e3) await this.ctx.storage.setAlarm(Math.max(Date.now() + 50, t));
  }
  async postStep() {
    const job = this.sql.exec("SELECT * FROM post_queue ORDER BY CASE kind WHEN 'ranked' THEN 0 WHEN 'history' THEN 1 WHEN 'banner' THEN 2 WHEN 'week' THEN 2 WHEN 'hello' THEN 2 ELSE 3 END, id LIMIT 1").toArray()[0];
    if (!job) return;
    const id = Number(job.id), key = job.key == null ? null : String(job.key);
    let done = false;
    try {
      if (String(job.kind) === "week") {
        await this.weekStep(JSON.parse(String(job.data)), Number(job.tries) >= 2);
        done = true;
      } else if (String(job.kind) === "hello") {
        await this.helloPost(JSON.parse(String(job.data)), Number(job.tries) < 2);
        done = true;
      } else {
        const sent = await (String(job.kind) === "banner" ? runBanner(this.env, this, JSON.parse(String(job.data)), Number(job.tries) >= 2) : runPost(this.env, this, String(job.kind), JSON.parse(String(job.data)), Number(job.tries) >= 2));
        if (sent && !sent.dmOnly && key) this.sql.exec("UPDATE hub_posts SET chat = ?, msg = ? WHERE key = ?", sent.chat, sent.msg, key);
        const link = sent && !sent.dmOnly ? tgLink(sent.chat, sent.msg) : null;
        console.log("group card", job.kind, key, link ? "posted " + link : sent ? "private messages only" : "dropped: group or topic not set");
        this.postLog(String(job.kind), !!sent, sent ? sent.dmOnly ? "\u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u043B\u0438\u0447\u043A\u0443 (\u0442\u0435\u043C\u0430 \u043D\u0435 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D\u0430)" : sent.text ? "\u0442\u0435\u043A\u0441\u0442\u043E\u043C" : "" : "\u0442\u0435\u043C\u0430 \u043D\u0435 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D\u0430", link);
        done = true;
      }
    } catch (e) {
      console.error("group card failed", job.kind, key, String(e));
      this.postLog(String(job.kind), false, String(e).slice(0, 160), null);
      done = Number(job.tries) >= 3;
      if (!done) this.sql.exec("UPDATE post_queue SET tries = tries + 1 WHERE id = ?", id);
    }
    if (done) this.sql.exec("DELETE FROM post_queue WHERE id = ?", id);
    if (done && String(job.kind) === "week") this.weekNext(JSON.parse(String(job.data)));
    await this.setSetting("post_last", String(Date.now()));
    await this.setSetting("post_next", String(Date.now() + POST_GAP_MS + (done ? 0 : 1e4)));
  }
  /** A free match number (test matches are numbered by each player's own app, so they collide). */
  async matchFreeId(want) {
    const max = Number(this.sql.exec("SELECT COALESCE(MAX(id), 0) AS n FROM matches").one().n);
    return Math.max(want, max + 1);
  }
  async matchByTopic(chat2, topic) {
    const r = this.sql.exec("SELECT * FROM matches WHERE chat = ? AND topic = ?", chat2, topic).toArray()[0];
    return r ? toMatch(r) : null;
  }
  async matchCreate(m) {
    if (this.sql.exec("SELECT 1 FROM matches WHERE id = ?", m.id).toArray().length) return false;
    const now = Date.now();
    this.sql.exec(
      "INSERT INTO matches (id, chat, topic, msg, caption, roster, map, lg, file_id, sender, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      m.id,
      m.chat,
      m.topic,
      m.msg,
      m.caption,
      JSON.stringify(m.roster),
      m.map,
      m.lg,
      m.fileId,
      m.sender ?? null,
      "new",
      now,
      now
    );
    this.ctx.waitUntil(this.armAlarm());
    return true;
  }
  /* ---------- screenshots turned down, matches left without a registrar ---------- */
  /** A registrar turned a screenshot down (n = 0: the first one, else match_shots): its sender may send another. */
  async shotReject(id, n, why) {
    const m = this.sql.exec("SELECT sender, file_id, status FROM matches WHERE id = ?", id).toArray()[0];
    if (!m || m.status === "done") return null;
    const s = n ? this.sql.exec("SELECT tg_id, file_id FROM match_shots WHERE match_id = ? AND n = ?", id, n).toArray()[0] : null;
    if (n && !s) return null;
    const main = !n || s && s.file_id === m.file_id;
    const tg = Number((n ? s.tg_id : m.sender) ?? this.sql.exec("SELECT tg_id FROM match_reports WHERE match_id = ? ORDER BY created_at LIMIT 1", id).toArray()[0]?.tg_id ?? 0);
    if (!tg) return null;
    const now = Date.now();
    this.sql.exec("DELETE FROM match_reports WHERE match_id = ? AND tg_id = ?", id, tg);
    this.sql.exec("INSERT INTO match_rej (match_id, tg_id, why, at) VALUES (?, ?, ?, ?) ON CONFLICT(match_id, tg_id) DO UPDATE SET why = excluded.why, at = excluded.at", id, tg, why, now);
    if (main) this.sql.exec("UPDATE matches SET fwait = 1, status = CASE WHEN status = 'new' THEN 'new' ELSE 'taken' END, stats = NULL, winner = NULL, score = NULL, tmpl_msg = NULL, updated_at = ? WHERE id = ?", now, id);
    const r = this.row(tg);
    return { tg, nick: String(r?.nick ?? tg), m: await this.matchGet(id) };
  }
  /** Why my screenshot of this match was turned down ('' = it was not). */
  async rejOf(id, tg) {
    const r = this.sql.exec("SELECT why FROM match_rej WHERE match_id = ? AND tg_id = ?", id, tg).toArray()[0];
    return r ? String(r.why) : "";
  }
  /** The new screenshot came: it becomes the one the bot reads when the first was turned down. */
  async rejDone(id, tg, fileId) {
    this.sql.exec("DELETE FROM match_rej WHERE match_id = ? AND tg_id = ?", id, tg);
    const m = this.sql.exec("SELECT fwait, taker, taker_name FROM matches WHERE id = ?", id).toArray()[0];
    const main = !!Number(m?.fwait ?? 0);
    if (main) this.sql.exec("UPDATE matches SET file_id = ?, fwait = 0, updated_at = ?, rem = 0 WHERE id = ?", fileId, Date.now(), id);
    return { main, taker: m?.taker == null ? null : Number(m.taker), takerName: String(m?.taker_name ?? "") };
  }
  /** Closed by the staff without ELO (nobody could send a good screenshot). */
  async matchVoid(id) {
    const m = await this.matchGet(id);
    if (!m || m.status === "done" || m.closed) return null;
    this.sql.exec("UPDATE matches SET cancelled = 2, fwait = 0, status = 'new', taker = NULL, taker_name = NULL, tmpl_msg = NULL, stats = NULL, winner = NULL, score = NULL, updated_at = ? WHERE id = ?", Date.now(), id);
    this.sql.exec("DELETE FROM match_rej WHERE match_id = ?", id);
    this.liveFinish(id, "void");
    return this.matchGet(id);
  }
  /** The match is over for the staff (registered, closed): whoever still sits in its room is let out. */
  liveFinish(match, why) {
    const l = this.liveGet().lobbies.find((x) => x.st === "room" && x.match === match);
    if (l && !l.done) {
      l.done = why;
      this.liveSave();
      this.liveBroadcast();
    }
  }
  /** What the registrars' clock has to do now: remind about a match nobody took, warn the registrar, give the match back. */
  async regJobs() {
    const now = Date.now(), out = [];
    for (const r of this.sql.exec("SELECT * FROM matches WHERE status != 'done' AND cancelled = 0 AND fwait = 0 AND updated_at > ?", now - DAY).toArray()) {
      const at = regStep(r);
      if (!at || at.at > now) continue;
      const m = toMatch(r);
      if (at.what === "free") this.sql.exec("UPDATE matches SET status = 'new', taker = NULL, taker_name = NULL, tmpl_msg = NULL, stats = NULL, winner = NULL, score = NULL, rem = 0, updated_at = ? WHERE id = ?", now, m.id);
      else this.sql.exec("UPDATE matches SET rem = rem + 1 WHERE id = ?", m.id);
      out.push({ what: at.what, m, min: Math.round((now - (at.what === "nobody" ? Number(r.created_at) : Number(r.updated_at))) / 6e4) });
    }
    return out;
  }
  regDue() {
    let t = Infinity;
    for (const r of this.sql.exec("SELECT status, updated_at, rem FROM matches WHERE status != 'done' AND cancelled = 0 AND fwait = 0 AND updated_at > ?", Date.now() - DAY).toArray()) {
      const s = regStep(r);
      if (s) t = Math.min(t, s.at);
    }
    return t;
  }
  /** Game registrars (and admins when there are none), to call them to a match. */
  async regPeople() {
    const all = await this.staff(), g = all.filter((x) => x.role === "game_reg" && !this.isBanned(x.id));
    return (g.length ? g : all.filter((x) => x.role === "admin")).slice(0, 8).map((x) => ({ tg: x.id, nick: x.nick }));
  }
  /** Changes a match only if it is still in one of the given states (so two registrars can't race). */
  async matchUpdate(id, from, set) {
    const cur = await this.matchGet(id);
    if (!cur || !from.includes(cur.status)) return null;
    const cols = { status: "status", taker: "taker", takerName: "taker_name", tmplMsg: "tmpl_msg", stats: "stats", winner: "winner", score: "score", fileId: "file_id" };
    const parts = [], vals = [];
    for (const [k, v] of Object.entries(set)) {
      parts.push(cols[k] + " = ?");
      vals.push(k === "stats" || k === "score" ? v === null ? null : JSON.stringify(v) : v);
    }
    this.sql.exec(`UPDATE matches SET ${parts.join(", ")}, rem = 0, updated_at = ? WHERE id = ?`, ...vals, Date.now(), id);
    this.ctx.waitUntil(this.armAlarm());
    return this.matchGet(id);
  }
  /** ELO and match count before a match in its league. Both leagues start with a calibration (Qual since 30.12). */
  async ratingOf(ids, lg = "") {
    const out = {};
    for (const id of ids) {
      const r = this.row(id);
      if (r) out[id] = { elo: Number(lg ? r.q_elo : r.elo), played: Number(lg ? r.q_played : r.played), nick: String(r.nick), nc: ncOf(r) };
    }
    return out;
  }
  /* ---------- paid services (Stars) ---------- */
  orderProblem(tg, item, arg) {
    const r = this.row(tg);
    if (!r) return "not_registered";
    if (item === "nick") {
      const nick = cleanNick2(arg);
      if (!nick) return "bad_nick";
      if (nick === String(r.nick)) return "same_nick";
      const bad = nickProblem(nick);
      if (bad) return bad;
      if (this.nickUsed(nick, tg)) return "nick_taken";
      if (this.qualWaits(tg)) return "nick_wait";
    }
    if (item === "unwarn" && !this.sql.exec("SELECT 1 FROM punishments WHERE tg_id = ? AND type = 'warn' AND lifted_at IS NULL", tg).toArray().length) return "no_warns";
    if (item === "reset" && !Number(r.kills) && !Number(r.deaths) && !Number(r.assists) && spOf(r) === 0) return "nothing_to_reset";
    if ((item === "nc30" || item === "nc90") && !ncById(arg)) return "bad_color";
    if (item.startsWith("pr") && arg && !ncById(arg)) return "bad_color";
    if (item === "ql30" && qualOn(r)) return "has_qual";
    return null;
  }
  /** A QUAL match of the last 48 hours that is not registered yet. */
  qualWaits(tg) {
    return this.sql.exec("SELECT roster FROM matches WHERE lg = 'q' AND status != 'done' AND cancelled = 0 AND created_at > ?", Date.now() - 2 * DAY).toArray().some((m) => {
      try {
        return JSON.parse(String(m.roster)).some((p) => p.tg === tg);
      } catch {
        return false;
      }
    });
  }
  async orderNew(tg, item, rawArg, stars) {
    if (!isItem(item)) return { ok: false, error: "bad_item" };
    const arg = item === "nick" ? cleanNick2(rawArg) ?? "" : rawArg.slice(0, 24);
    const bad = this.orderProblem(tg, item, arg);
    if (bad) return { ok: false, error: bad };
    this.sql.exec("UPDATE orders SET status = 'stale' WHERE tg_id = ? AND status = 'new'", tg);
    this.sql.exec("INSERT INTO orders (tg_id, item, arg, stars, status, at) VALUES (?, ?, ?, ?, 'new', ?)", tg, item, arg, stars, Date.now());
    return { ok: true, id: Number(this.sql.exec("SELECT last_insert_rowid() AS id").one().id), arg };
  }
  order(id) {
    return this.sql.exec("SELECT * FROM orders WHERE id = ?", id).toArray()[0] ?? null;
  }
  /** pre_checkout_query: the order is still this user's, unpaid, at this price, and can still be applied. */
  async orderCheck(id, tg, amount) {
    const o = this.order(id);
    if (!o || Number(o.tg_id) !== tg) return { ok: false, error: "no_order" };
    if (o.status === "done") return { ok: false, error: "paid_already" };
    if (o.status !== "new" || Number(o.stars) !== amount) return { ok: false, error: "no_order" };
    const bad = this.orderProblem(tg, String(o.item), String(o.arg ?? ""));
    return bad ? { ok: false, error: bad } : { ok: true };
  }
  /** successful_payment: applies the order once. A repeat of the same payment is answered with dup. */
  async orderPay(id, tg, amount, charge) {
    const o = this.order(id);
    if (!o) return { ok: false, error: "no_order" };
    if (o.status === "done" || o.status === "refunded") return { ok: true, dup: true, text: "", title: "" };
    this.sql.exec("UPDATE orders SET charge = ?, paid_at = COALESCE(paid_at, ?) WHERE id = ?", charge, Date.now(), id);
    const item = String(o.item), arg = String(o.arg ?? "");
    const bad = o.status === "refund" ? String(o.note || "no_order") : Number(o.tg_id) !== tg || Number(o.stars) !== amount ? "no_order" : this.orderProblem(tg, item, arg);
    if (bad) {
      this.sql.exec("UPDATE orders SET status = 'refund', note = ? WHERE id = ?", bad, id);
      return { ok: false, error: bad };
    }
    let out = { text: "", title: "" };
    this.ctx.storage.transactionSync(() => {
      out = this.applyService(tg, item, arg, `${o.stars}\u2B50`);
      this.sql.exec("UPDATE orders SET status = 'done' WHERE id = ?", id);
    });
    return { ok: true, ...out };
  }
  /** Paid orders that were neither applied nor given back (the server failed in the middle): the cron finishes them. */
  async ordersStuck() {
    return this.sql.exec("SELECT id, tg_id, stars, charge FROM orders WHERE charge IS NOT NULL AND status NOT IN ('done', 'refunded') AND paid_at < ? ORDER BY id LIMIT 20", Date.now() - 10 * 6e4).toArray().map((o) => ({ id: Number(o.id), tg: Number(o.tg_id), stars: Number(o.stars), charge: String(o.charge) }));
  }
  /** What a player bought for Stars, newest first (admin panel). */
  async orderList(tg) {
    return this.sql.exec("SELECT * FROM orders WHERE tg_id = ? AND charge IS NOT NULL ORDER BY id DESC LIMIT 40", tg).toArray().map((o) => ({ id: Number(o.id), title: ITEMS[String(o.item)]?.title ?? String(o.item), arg: String(o.item) === "nick" ? String(o.arg ?? "") : "", stars: Number(o.stars), status: String(o.status), at: Number(o.paid_at ?? o.at) }));
  }
  async orderGet(id) {
    const o = this.order(id);
    return o ? { id, tg: Number(o.tg_id), stars: Number(o.stars), status: String(o.status), charge: String(o.charge ?? ""), title: ITEMS[String(o.item)]?.title ?? String(o.item) } : null;
  }
  /** The Stars went back: what the order gave is taken away again (a new nick, an unwarn and a stats reset stay). Returns what was taken. */
  async orderReturned(by, byNick, id) {
    const o = this.order(id);
    if (!o || o.status === "refunded") return "";
    const tg = Number(o.tg_id), item = String(o.item), r = this.row(tg), now = Date.now();
    let took2 = "";
    this.ctx.storage.transactionSync(() => {
      if (r && o.status === "done") {
        if (item.startsWith("pack")) {
          const n = Math.min(Number(o.arg) || 0, Number(r.bal));
          this.sql.exec("UPDATE players SET bal = bal - ? WHERE tg_id = ?", n, tg);
          this.elog(tg, "admin", -n, `\u0412\u043E\u0437\u0432\u0440\u0430\u0442 \u0437\u0432\u0451\u0437\u0434, \u0437\u0430\u043A\u0430\u0437 #${id}`);
          took2 = `${n} Clutch Coins`;
        } else if (item.startsWith("pr")) {
          this.sql.exec("UPDATE players SET st_pr = MAX(0, st_pr - ?) WHERE tg_id = ?", ITEMS[item].days * DAY, tg);
          took2 = `${ITEMS[item].days} \u0434\u043D. Premium`;
        } else if (item === "nc30" || item === "nc90") {
          this.sql.exec("UPDATE players SET nc_until = MAX(0, nc_until - ?) WHERE tg_id = ?", ITEMS[item].days * DAY, tg);
          took2 = `${ITEMS[item].days} \u0434\u043D. \u0446\u0432\u0435\u0442\u043D\u043E\u0433\u043E \u043D\u0438\u043A\u0430`;
        } else if (item === "ql30") {
          const until = Math.max(0, Number(r.st_ql ?? 0) - QUAL.days * DAY), on = until > now;
          this.sql.exec("UPDATE players SET st_ql = ?, ql_from = ?, ql_end = ?, ql_warn = 0 WHERE tg_id = ?", on ? until : 0, on ? Number(r.ql_from) : 0, on ? until : 0, tg);
          took2 = "QUAL \u041B\u0438\u0433\u0430";
        }
      }
      this.sql.exec("UPDATE orders SET status = 'refunded', note = ? WHERE id = ?", `\u0412\u043E\u0437\u0432\u0440\u0430\u0442: ${byNick}`.slice(0, 200), id);
      this.logAction(by, byNick, "refund", tg, `\u0417\u0430\u043A\u0430\u0437 #${id} \xB7 ${o.stars}\u2B50${took2 ? " \xB7 \u0437\u0430\u0431\u0440\u0430\u043D\u043E: " + took2 : ""}`);
    });
    this.liveBroadcast();
    return took2;
  }
  /** Applies a paid or free («купон») service. Runs inside a transaction; the caller has checked orderProblem. */
  applyService(tg, item, arg, paid) {
    const now = Date.now(), r = this.row(tg);
    let text = "", log = "", title = ITEMS[item].title;
    if (item === "nick") {
      const nick = cleanNick2(arg);
      this.sql.exec("UPDATE players SET nick = ?, nick_key = ?, nick_sk = ?, updated_at = ? WHERE tg_id = ?", nick, nickKey(nick), skeleton(nick), now, tg);
      text = `\u2705 \u041D\u0438\u043A \u0438\u0437\u043C\u0435\u043D\u0451\u043D: <b>${escHtml(String(r.nick))}</b> \u2192 <b>${escHtml(nick)}</b>`;
      log = `${r.nick} \u2192 ${nick}`;
    } else if (item === "unwarn") {
      const w = this.sql.exec("SELECT id FROM punishments WHERE tg_id = ? AND type = 'warn' AND lifted_at IS NULL ORDER BY id DESC LIMIT 1", tg).one();
      this.sql.exec("UPDATE punishments SET lifted_at = ?, lifted_by = '\u041C\u0430\u0433\u0430\u0437\u0438\u043D' WHERE id = ?", now, Number(w.id));
      const left2 = Number(this.sql.exec("SELECT COUNT(*) AS n FROM punishments WHERE tg_id = ? AND type = 'warn' AND lifted_at IS NULL", tg).one().n);
      text = `\u2705 \u041F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435 \u0441\u043D\u044F\u0442\u043E. \u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C \u0430\u043A\u0442\u0438\u0432\u043D\u044B\u0445: <b>${left2}</b>`;
      log = `warn #${w.id}`;
    } else if (item.startsWith("pack")) {
      const coins = Number(arg) || itemsFor(this.econCfg())[item].coins;
      this.econEnsure(tg);
      this.sql.exec("UPDATE players SET bal = bal + ? WHERE tg_id = ?", coins, tg);
      this.elog(tg, "pack", coins, `\u041F\u0430\u043A\u0435\u0442 \u043C\u043E\u043D\u0435\u0442 \u0437\u0430 ${paid}`);
      title = `${String(coins).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} Clutch Coins`;
      text = `${em("coin")} \u041D\u0430 \u0431\u0430\u043B\u0430\u043D\u0441 \u0437\u0430\u0447\u0438\u0441\u043B\u0435\u043D\u043E <b>${coins}</b> Clutch Coins.`;
      log = `+${coins} coins`;
    } else if (item === "reset") {
      this.sql.exec("UPDATE players SET kills = 0, deaths = 0, assists = 0, base_played = played, base_wins = wins, updated_at = ? WHERE tg_id = ?", now, tg);
      text = "\u2705 \u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u0441\u0431\u0440\u043E\u0448\u0435\u043D\u0430: K/D, AVG, \u043F\u043E\u0431\u0435\u0434\u044B \u0438 \u0432\u0438\u043D\u0440\u0435\u0439\u0442 \u0441\u0447\u0438\u0442\u0430\u044E\u0442\u0441\u044F \u0437\u0430\u043D\u043E\u0432\u043E. \u041C\u0430\u0442\u0447\u0438, \u0438\u0441\u0442\u043E\u0440\u0438\u044F \u0438 ELO \u043D\u0430 \u043C\u0435\u0441\u0442\u0435.";
      log = `played ${r.played}, wins ${r.wins}, K/D ${kdOf(Number(r.kills), Number(r.deaths))}`;
    } else if (item === "ql30") {
      const until = this.qualAdd(tg, ITEMS[item].days);
      text = `${em("medal")} <b>QUAL \u041B\u0438\u0433\u0430</b> \u043E\u0442\u043A\u0440\u044B\u0442\u0430 \u0434\u043E <b>${msk(until)}</b>. \u0421\u0442\u0430\u043D\u0434\u0430\u0440\u0442: ${QUAL.games} \u0438\u0433\u0440 \u0441\u043E \u0441\u0440\u0435\u0434\u043D\u0438\u043C \u0440\u0435\u0439\u0442\u0438\u043D\u0433\u043E\u043C \u043E\u0442 ${QUAL.rate.toFixed(2)}. \u0412\u044B\u043F\u043E\u043B\u043D\u0438\u0448\u044C, \u0438 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u043C\u0435\u0441\u044F\u0446 \u0431\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u044B\u0439.`;
      log = `\u2192 ${msk(until)}`;
      this.liveBroadcast();
    } else if (item.startsWith("pr")) {
      const days = ITEMS[item].days, until = Math.max(now, Number(r.st_pr ?? 0)) + days * 864e5;
      const nc = arg || (premOn(r) ? String(r.pr_nc ?? "") : "");
      this.sql.exec("UPDATE players SET st_pr = ?, pr_nc = ?, updated_at = ? WHERE tg_id = ?", until, nc || null, now, tg);
      text = `${em("crown")} <b>Premium</b> \u0432\u043A\u043B\u044E\u0447\u0451\u043D \u0434\u043E <b>${msk(until)}</b>. \u041C\u043E\u043D\u0435\u0442\u044B \u0437\u0430 \u043C\u0430\u0442\u0447 \u0438 \u043D\u0430\u0433\u0440\u0430\u0434\u0430 \u0434\u043D\u044F \xD72, \u221210% \u0432 \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u0435, \u043F\u0440\u043E\u043A\u0440\u0443\u0442\u043A\u0430 \u0440\u0443\u043B\u0435\u0442\u043A\u0438 \u043A\u0430\u0436\u0434\u044B\u0439 \u0434\u0435\u043D\u044C \u0438 \u043A\u0430\u043F\u0438\u0442\u0430\u043D \u043F\u0435\u0440\u0432\u044B\u043C.`;
      log = `${nc || "\u0431\u0435\u0437 \u0446\u0432\u0435\u0442\u0430"} +${days}\u0434 \u2192 ${msk(until)}`;
      this.liveBroadcast();
    } else {
      const days = ITEMS[item].days, until = Math.max(now, Number(r.nc_until ?? 0)) + days * 864e5;
      this.sql.exec("UPDATE players SET nc = ?, nc_until = ?, updated_at = ? WHERE tg_id = ?", arg, until, now, tg);
      text = `\u2705 \u0426\u0432\u0435\u0442\u043D\u043E\u0439 \u043D\u0438\u043A \xAB${escHtml(ncById(arg).name)}\xBB \u0432\u043A\u043B\u044E\u0447\u0451\u043D \u0434\u043E <b>${msk(until)}</b>. \u0426\u0432\u0435\u0442 \u043C\u043E\u0436\u043D\u043E \u043C\u0435\u043D\u044F\u0442\u044C \u0432 \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u0435 \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0443\u0433\u043E\u0434\u043D\u043E, \u043F\u043E\u043A\u0430 \u0438\u0434\u0451\u0442 \u0441\u0440\u043E\u043A.`;
      log = `${arg} +${days}\u0434 \u2192 ${msk(until)}`;
    }
    this.logAction(tg, String(r.nick), "shop", null, `${title} \xB7 ${paid} \xB7 ${log}`);
    this.sql.exec("INSERT INTO notifs (tg_id, kind, title, body, at) VALUES (?, ?, ?, ?, ?)", tg, "shop", title, text.replace(/<[^>]+>/g, "").replace(/^✅ /, ""), now);
    return { text, title };
  }
  /** The one nick colour of Premium, when it was not picked with the purchase (or Premium came from the staff). */
  async premNc(tg, id) {
    const r = this.row(tg);
    if (!r || !premOn(r)) return { ok: false, error: "no_prem" };
    if (r.pr_nc) return { ok: false, error: "nc_set" };
    if (!ncById(id)) return { ok: false, error: "bad_color" };
    this.sql.exec("UPDATE players SET pr_nc = ? WHERE tg_id = ?", id, tg);
    return { ok: true };
  }
  /** A free service use from a promo code (nick change, unwarn, stats reset). */
  async voucherUse(tg, item, rawArg) {
    const r = this.row(tg);
    if (!r) return { ok: false, error: "not_registered" };
    const v = this.vouchOf(r);
    if (!(v[item] > 0)) return { ok: false, error: "no_voucher" };
    const arg = item === "nick" ? cleanNick2(rawArg) ?? "" : rawArg;
    const bad = this.orderProblem(tg, item, arg);
    if (bad) return { ok: false, error: bad };
    let text = "";
    this.ctx.storage.transactionSync(() => {
      v[item]--;
      this.sql.exec("UPDATE players SET vouch = ? WHERE tg_id = ?", JSON.stringify(v), tg);
      text = this.applyService(tg, item, arg, "\u043A\u0443\u043F\u043E\u043D").text;
    });
    return { ok: true, text };
  }
  async orderMark(id, status2, note) {
    this.sql.exec("UPDATE orders SET status = ?, note = ? WHERE id = ?", status2, note.slice(0, 200), id);
  }
  async orderStatus(id, tg) {
    const o = this.order(id);
    if (!o || Number(o.tg_id) !== tg) return { ok: false, error: "no_order" };
    return { ok: true, status: String(o.status), item: String(o.item) };
  }
  /** Changing the colour is free while the term runs ('' = plain nick for now). */
  async ncPick(tg, id) {
    const r = this.row(tg);
    if (!r) return { ok: false, error: "not_registered" };
    if (Number(r.nc_until ?? 0) <= Date.now()) return { ok: false, error: "nc_expired" };
    if (id !== "" && !ncById(id)) return { ok: false, error: "bad_color" };
    this.sql.exec("UPDATE players SET nc = ? WHERE tg_id = ?", id || null, tg);
    return { ok: true, nc: id };
  }
  async nickColors(ids) {
    const out = {};
    for (const id of ids) {
      const r = this.row(id);
      const c = r ? ncOf(r) : "";
      if (c) out[id] = c;
    }
    return out;
  }
  /** Writes a registered match: ELO, counters and the log used to undo it. */
  async matchApply(id, changes) {
    const cur = await this.matchGet(id);
    if (!cur || cur.status !== "confirm") return false;
    const now = Date.now(), q2 = cur.lg === "q", rounds = cur.score && cur.score.length === 2 ? cur.score[0] + cur.score[1] : 24;
    this.ctx.storage.transactionSync(() => {
      for (const c of changes) {
        if (!this.row(c.tg)) continue;
        this.econEnsure(c.tg);
        this.sql.exec(
          q2 ? "UPDATE players SET q_elo = ?, q_played = q_played + 1, q_wins = q_wins + ?, q_kills = q_kills + ?, q_assists = q_assists + ?, q_deaths = q_deaths + ? WHERE tg_id = ?" : "UPDATE players SET elo = ?, played = played + 1, wins = wins + ?, kills = kills + ?, assists = assists + ?, deaths = deaths + ? WHERE tg_id = ?",
          c.after,
          c.win ? 1 : 0,
          c.k,
          c.a,
          c.d,
          c.tg
        );
        const cf = this.econCfg(), pr = premOn(this.row(c.tg)), coins = (cf.matchCoins + cf.killCoins * c.k) * (pr ? PREM.mult : 1);
        if (coins) {
          this.sql.exec("UPDATE players SET bal = bal + ? WHERE tg_id = ?", coins, c.tg);
          this.elog(c.tg, "match", coins, `\u041C\u0430\u0442\u0447 #${id}: ${cf.matchCoins} + ${c.k} \xD7 ${cf.killCoins}${pr ? " \xB7 Premium \xD7" + PREM.mult : ""}`);
        }
        this.sql.exec(
          "INSERT OR REPLACE INTO elo_log (match_id, tg_id, win, k, a, d, before, after, created_at, coins, lg, rt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
          id,
          c.tg,
          c.win ? 1 : 0,
          c.k,
          c.a,
          c.d,
          c.before,
          c.after,
          now,
          coins,
          cur.lg,
          ratingOf(c.k, c.a, c.d, rounds)
        );
      }
      this.sql.exec("UPDATE matches SET status = 'done', updated_at = ? WHERE id = ?", now, id);
    });
    this.liveFinish(id, "reg");
    for (const c of changes) if (this.row(c.tg)) {
      this.achSync(c.tg);
      this.achKick(c.tg);
      this.refPay(c.tg);
      if (q2) this.qualCheck(c.tg);
    }
    this.ctx.waitUntil(this.cheatSignals({ ...cur, roster: cur.roster }, changes).catch((e) => console.error("cheat signal", String(e))));
    return true;
  }
  /** Coins the players got for a registered match. */
  async matchCoinsOf(id) {
    const out = {};
    for (const l of this.sql.exec("SELECT tg_id, coins FROM elo_log WHERE match_id = ?", id).toArray()) {
      const r = this.row(Number(l.tg_id));
      if (r) out[Number(l.tg_id)] = { n: Number(l.coins ?? 0), prem: premOn(r) };
    }
    return out;
  }
  /** Takes a registered match back: every player gets the ELO change reversed. */
  async matchUndo(id) {
    const cur = await this.matchGet(id);
    if (!cur || cur.status !== "done") return null;
    const logs = this.sql.exec("SELECT * FROM elo_log WHERE match_id = ?", id).toArray();
    const out = [], lg = cur.lg;
    const people = logs.map((l) => Number(l.tg_id)).filter((x) => this.row(x));
    const had = new Map(people.map((x) => [x, this.achReached(x)]));
    this.ctx.storage.transactionSync(() => {
      for (const l of logs) {
        const back = Number(this.sql.exec("SELECT n FROM elo_back WHERE match_id = ? AND tg_id = ?", id, Number(l.tg_id)).toArray()[0]?.n ?? 0), delta = Number(l.after) - Number(l.before) + back;
        this.sql.exec(
          String(l.lg ?? "") === "q" ? "UPDATE players SET q_elo = MAX(100, q_elo - ?), q_played = MAX(0, q_played - 1), q_wins = MAX(0, q_wins - ?), q_kills = MAX(0, q_kills - ?), q_assists = MAX(0, q_assists - ?), q_deaths = MAX(0, q_deaths - ?) WHERE tg_id = ?" : "UPDATE players SET elo = MAX(100, elo - ?), played = MAX(0, played - 1), wins = MAX(0, wins - ?), kills = MAX(0, kills - ?), assists = MAX(0, assists - ?), deaths = MAX(0, deaths - ?) WHERE tg_id = ?",
          delta,
          Number(l.win),
          Number(l.k),
          Number(l.a),
          Number(l.d),
          Number(l.tg_id)
        );
        if (Number(l.coins ?? 0) && this.row(Number(l.tg_id))) {
          this.sql.exec("UPDATE players SET bal = MAX(0, bal - ?) WHERE tg_id = ?", Number(l.coins), Number(l.tg_id));
          this.elog(Number(l.tg_id), "match", -Number(l.coins), `\u041C\u0430\u0442\u0447 #${id}: \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F \u043E\u0442\u043C\u0435\u043D\u0435\u043D\u0430`);
        }
        const r = this.row(Number(l.tg_id));
        if (r && !lg && Number(r.ach_maxelo) === Number(l.after)) this.sql.exec("UPDATE players SET ach_maxelo = 0 WHERE tg_id = ?", Number(l.tg_id));
        out.push({ tg: Number(l.tg_id), delta, coins: Number(l.coins ?? 0), cal: !!r && Number(lg ? r.q_played : r.played) < CALIB_MATCHES, played: Number((lg ? r?.q_played : r?.played) ?? 0), took: [] });
      }
      this.sql.exec("DELETE FROM elo_log WHERE match_id = ?", id);
      this.sql.exec("DELETE FROM elo_back WHERE match_id = ?", id);
      this.sql.exec("UPDATE matches SET status = 'taken', stats = NULL, winner = NULL, tmpl_msg = NULL, updated_at = ? WHERE id = ?", Date.now(), id);
    });
    for (const o of out) if (this.row(o.tg)) {
      o.took = this.achTakeBack(o.tg, had.get(o.tg), id);
      this.achSync(o.tg);
    }
    return out;
  }
  /** Tasks whose goal is reached now, claimed or not. */
  achReached(tg) {
    const S = this.achStats(tg);
    return new Set(S ? achList(S, /* @__PURE__ */ new Map()).filter((a) => a.st === "ready").map((a) => a.id) : []);
  }
  /** After an undone match: the coins and banners of the tasks only that match had finished go back. */
  achTakeBack(tg, had, match) {
    const now = this.achReached(tg), names = [];
    const claimed = new Set(this.sql.exec("SELECT id FROM ach_claims WHERE tg_id = ?", tg).toArray().map((x) => String(x.id)));
    const S = this.achStats(tg);
    if (!S) return [];
    for (const a of achList(S, /* @__PURE__ */ new Map())) {
      if (!had.has(a.id) || now.has(a.id)) continue;
      this.sql.exec("DELETE FROM ach_seen WHERE tg_id = ? AND id = ?", tg, a.id);
      if (!claimed.has(a.id)) continue;
      this.ctx.storage.transactionSync(() => {
        this.sql.exec("DELETE FROM ach_claims WHERE tg_id = ? AND id = ?", tg, a.id);
        this.sql.exec("UPDATE players SET bal = MAX(0, bal - ?) WHERE tg_id = ?", a.coins, tg);
        this.elog(tg, "ach", -a.coins, `\u0414\u043E\u0441\u0442\u0438\u0436\u0435\u043D\u0438\u0435 \xAB${a.t}\xBB \u0441\u043D\u044F\u0442\u043E: \u043C\u0430\u0442\u0447 #${match} \u043E\u0442\u043C\u0435\u043D\u0451\u043D`);
        if (a.bn != null) {
          this.sql.exec("UPDATE items SET status = 'gone', done_at = ? WHERE tg_id = ? AND kind = 'banner' AND idx = ? AND src = '\u0414\u043E\u0441\u0442\u0438\u0436\u0435\u043D\u0438\u0435' AND status = 'own'", Date.now(), tg, a.bn);
          const r = this.row(tg);
          try {
            const p = r && r.progress ? JSON.parse(String(r.progress)) : {};
            const k = p.bEq >= AB ? "pB" : "bEq";
            if (p[k] === a.bn) {
              p[k] = -1;
              this.sql.exec("UPDATE players SET progress = ? WHERE tg_id = ?", JSON.stringify(p), tg);
            }
          } catch {
          }
        }
      });
      names.push(a.t);
    }
    return names;
  }
  /* ---------- roles, punishments, notifications, tickets ---------- */
  /** Everybody with a role in the project, the owner included: the red «Staff» badge. */
  staffIds = null;
  vs(r) {
    if (!this.staffIds) {
      this.staffIds = new Set(this.sql.exec("SELECT tg_id FROM roles").toArray().map((x) => Number(x.tg_id)));
      const own3 = this.sql.exec("SELECT v FROM settings WHERE k = 'owner_id'").toArray()[0];
      if (own3) this.staffIds.add(Number(own3.v));
    }
    return vsBase(r) + (this.staffIds.has(Number(r.tg_id)) ? "s" : "") + String(r.wk ?? "");
  }
  stOf(r) {
    const now = Date.now(), t = /* @__PURE__ */ __name((x) => Number(x ?? 0) > now ? Number(x) : 0, "t");
    return { vs: this.vs(r), fpl: !!Number(r.st_fpl ?? 0), ql: t(r.st_ql), pr: t(r.st_pr), nc: t(r.st_pr) && ncById(r.pr_nc) ? String(r.pr_nc) : "", v: !!Number(r.st_v ?? 0), y: String(r.st_yt ?? ""), t: String(r.st_tt ?? "") };
  }
  async roleOf(tgId) {
    const r = this.sql.exec("SELECT role FROM roles WHERE tg_id = ?", tgId).toArray()[0];
    return r ? String(r.role) : null;
  }
  /** The role that works now: a blocked member of the staff has none. */
  async roleActive(tgId) {
    return this.isBanned(tgId) ? null : this.roleOf(tgId);
  }
  async setRole(by, byNick, target, role) {
    if (!this.row(target)) return { ok: false, error: "no_player" };
    if (await this.roleOf(target) === role) return { ok: true, same: true };
    if (role === null) this.sql.exec("DELETE FROM roles WHERE tg_id = ?", target);
    else this.sql.exec("INSERT INTO roles (tg_id, role, by, at) VALUES (?, ?, ?, ?) ON CONFLICT(tg_id) DO UPDATE SET role = excluded.role, by = excluded.by, at = excluded.at", target, role, by, Date.now());
    this.staffIds = null;
    this.logAction(by, byNick, role ? "role" : "unrole", target, role ?? "");
    this.liveBroadcast();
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
  async punish(by, byNick, target, type, until, reason, fromCheck = false) {
    const t = this.row(target);
    if (!t) return { ok: false, error: "no_player" };
    if (type === "qwarn" && !qualOn(t)) return { ok: false, error: "no_qual" };
    const now = Date.now();
    this.sql.exec("INSERT INTO punishments (tg_id, type, reason, until, by, by_nick, at) VALUES (?, ?, ?, ?, ?, ?, ?)", target, type, reason, until, by, byNick, now);
    const id = Number(this.sql.exec("SELECT last_insert_rowid() AS id").one().id);
    this.logAction(by, byNick, "punish", target, `${PUNISH_NAME[type] || type} \xB7 ${until ? "\u0434\u043E " + msk(until) : type === "warn" || type === "qwarn" ? "warn" : "\u043D\u0430\u0432\u0441\u0435\u0433\u0434\u0430"} \xB7 ${reason}`);
    const p = this.punRow(this.sql.exec("SELECT * FROM punishments WHERE id = ?", id).one());
    if (type === "ban") {
      this.banMap = null;
      this.liveBroadcast();
    }
    if (type === "ban" && !fromCheck) {
      const c = this.checkNow(target);
      if (c && (c.st !== "ref" || until === null)) await this.checkDone(c.id, [c.st], "ban", by, byNick);
    }
    if (type === "ban" || type === "mm") await this.liveExpel(target, type === "ban");
    if (type === "qwarn") {
      const n = this.activeWarns(target, "qwarn");
      if (n < WARN_LIMIT) return { ok: true, p, nick: String(t.nick), warns: n };
      this.sql.exec("UPDATE punishments SET lifted_at = ?, lifted_by = '\u0410\u0432\u0442\u043E: 3/3' WHERE tg_id = ? AND type = 'qwarn' AND lifted_at IS NULL", now, target);
      this.sql.exec("UPDATE players SET st_ql = 0, ql_from = 0, ql_end = 0, ql_warn = 0 WHERE tg_id = ?", target);
      this.logAction(0, SYSTEM_NICK, "punish", target, `QUAL \u0437\u0430\u043A\u0440\u044B\u0442\u0430: ${WARN_LIMIT}/${WARN_LIMIT} \u0432\u0430\u0440\u043D\u043E\u0432 \u043B\u0438\u0433\u0438`);
      const fpl = !!Number(t.st_fpl ?? 0);
      if (!fpl) {
        const L = this.liveGet(), l = lobbyOf(L, "u" + target);
        if (l && l.lg && l.st === "wait") {
          expel(L, "u" + target, false);
          cleanup(L, now);
          this.liveSave();
        }
      }
      this.liveBroadcast();
      return { ok: true, p, nick: String(t.nick), warns: n, qual: fpl ? "fpl" : "closed" };
    }
    if (type !== "warn") return { ok: true, p, nick: String(t.nick) };
    const warns = this.activeWarns(target);
    if (warns < WARN_LIMIT) return { ok: true, p, nick: String(t.nick), warns };
    const muteUntil = now + AUTO_MUTE_MS, why = `${reason} (${WARN_LIMIT}/${WARN_LIMIT} \u0432\u0430\u0440\u043D\u043E\u0432)`;
    this.sql.exec("UPDATE punishments SET lifted_at = ?, lifted_by = '\u0410\u0432\u0442\u043E: 3/3' WHERE tg_id = ? AND type = 'warn' AND lifted_at IS NULL", now, target);
    this.sql.exec("INSERT INTO punishments (tg_id, type, reason, until, by, by_nick, at) VALUES (?, 'mm', ?, ?, 0, ?, ?)", target, why, muteUntil, SYSTEM_NICK, now);
    const mid = Number(this.sql.exec("SELECT last_insert_rowid() AS id").one().id);
    await this.liveExpel(target, false);
    this.logAction(0, SYSTEM_NICK, "punish", target, `${PUNISH_NAME.mm} \xB7 \u0434\u043E ${msk(muteUntil)} \xB7 ${why}`);
    return { ok: true, p, nick: String(t.nick), warns, auto: this.punRow(this.sql.exec("SELECT * FROM punishments WHERE id = ?", mid).one()) };
  }
  activeWarns(tg, type = "warn") {
    return Number(this.sql.exec("SELECT COUNT(*) AS n FROM punishments WHERE tg_id = ? AND type = ? AND lifted_at IS NULL", tg, type).one().n);
  }
  /** Name, @username and Telegram name of players, for the staff group's logs. */
  async brief(ids) {
    const out = {};
    for (const id of ids) {
      const r = this.row(id);
      if (r) out[id] = { nick: String(r.nick), user: String(r.tg_username ?? ""), name: String(r.tg_name ?? ""), gid: String(r.gid) };
    }
    return out;
  }
  /** A registration that was undone goes back to the registrars: new topic, status «new». */
  async matchReopen(id, chat2, topic, msg) {
    const cur = await this.matchGet(id);
    if (!cur || cur.status === "done") return null;
    this.sql.exec(
      "UPDATE matches SET chat = ?, topic = ?, msg = ?, status = 'new', taker = NULL, taker_name = NULL, tmpl_msg = NULL, stats = NULL, winner = NULL, score = NULL, cancelled = 0, fwait = 0, rem = 0, updated_at = ? WHERE id = ?",
      chat2,
      topic,
      msg,
      Date.now(),
      id
    );
    this.ctx.waitUntil(this.armAlarm());
    return this.matchGet(id);
  }
  /* ---------- economy ---------- */
  /** First touch of the server economy: what the app kept so far is taken over once (coins capped). */
  econEnsure(tg) {
    const r = this.row(tg);
    if (!r || Number(r.econ_init)) return;
    let p = {};
    try {
      p = r.progress ? JSON.parse(String(r.progress)) : {};
    } catch {
      p = {};
    }
    const num3 = /* @__PURE__ */ __name((v, d, hi) => typeof v === "number" && Number.isFinite(v) ? Math.max(0, Math.min(hi, Math.round(v))) : d, "num");
    const had = r.progress != null;
    const now = Date.now();
    this.ctx.storage.transactionSync(() => {
      this.sql.exec(
        "UPDATE players SET bal = ?, spins = ?, free_open = ?, econ_init = 1 WHERE tg_id = ?",
        had ? num3(p.bal, this.econCfg().startBal, C.importCap) : this.econCfg().startBal,
        had ? num3(p.spins, C.startSpins, 20) : C.startSpins,
        num3(p.freeOpen, 0, 10),
        tg
      );
      const own3 = /* @__PURE__ */ __name((key, kind, max) => (Array.isArray(p[key]) ? p[key] : []).forEach((v, i) => {
        if (v && kind === "frame" && goneFrame(i)) this.sql.exec("UPDATE players SET bal = bal + ? WHERE tg_id = ?", C.frames[i][2], tg);
        else if (v && i < max) this.sql.exec("INSERT INTO items (tg_id, kind, idx, src, legacy, at) VALUES (?, ?, ?, '\u041F\u0435\u0440\u0435\u043D\u0435\u0441\u0435\u043D\u043E \u0438\u0437 \u0441\u0442\u0430\u0440\u043E\u0439 \u0432\u0435\u0440\u0441\u0438\u0438', 1, ?)", tg, kind, i, now);
      }), "own");
      own3("fOwn", "frame", C.frames.length);
      own3("bOwn", "banner", C.banners.length);
      (Array.isArray(p.sOwn) ? p.sOwn : []).forEach((v, i) => {
        for (let k = 0; k < Math.min(3, num3(v, 0, 3)) && i < C.skins.length; k++)
          this.sql.exec("INSERT INTO items (tg_id, kind, idx, src, legacy, at) VALUES (?, 'skin', ?, '\u041F\u0435\u0440\u0435\u043D\u0435\u0441\u0435\u043D\u043E \u0438\u0437 \u0441\u0442\u0430\u0440\u043E\u0439 \u0432\u0435\u0440\u0441\u0438\u0438', 1, ?)", tg, i, now);
      });
    });
  }
  ownsItem(tg, kind, idx) {
    return !!this.sql.exec("SELECT 1 FROM items WHERE tg_id = ? AND kind = ? AND idx = ? AND status IN ('own', 'pending')", tg, kind, idx).toArray().length;
  }
  /** ms until the free spin (one per 24 hours, counted from the last free one); 0 = ready. */
  spinIn(r) {
    return Math.max(0, Number(r.spin_at || 0) + SPIN_FREE_MS - Date.now());
  }
  /** Premium: one wheel spin a day, given when the player opens the app that day (Moscow time). */
  premSpin(tg) {
    const r = this.row(tg), today = mskDay(Date.now());
    if (!r || !premOn(r) || String(r.pr_day ?? "") === today) return;
    this.sql.exec("UPDATE players SET spins = spins + 1, pr_day = ? WHERE tg_id = ?", today, tg);
    this.elog(tg, "prem", 0, "Premium: \u043F\u0440\u043E\u043A\u0440\u0443\u0442\u043A\u0430 \u0440\u0443\u043B\u0435\u0442\u043A\u0438 \u043D\u0430 \u0441\u0435\u0433\u043E\u0434\u043D\u044F");
  }
  /** Two spins for the project's owner, once (he asked for them on 25.12 to try the new wheel). */
  ownerGift(tg) {
    const own3 = this.sql.exec("SELECT v FROM settings WHERE k = 'owner_id'").toArray()[0], key = "gift:spins2512";
    if (!own3 || Number(own3.v) !== tg || this.sql.exec("SELECT 1 FROM once_keys WHERE k = ?", key).toArray().length) return;
    this.sql.exec("INSERT INTO once_keys (k, at) VALUES (?, ?)", key, Date.now());
    this.sql.exec("UPDATE players SET spins = spins + 2 WHERE tg_id = ?", tg);
    this.elog(tg, "admin", 0, "\u041F\u043E\u0434\u0430\u0440\u043E\u043A \u0432\u043B\u0430\u0434\u0435\u043B\u044C\u0446\u0443: 2 \u043F\u0440\u043E\u043A\u0440\u0443\u0442\u043A\u0438 \u0440\u0443\u043B\u0435\u0442\u043A\u0438");
  }
  econState(tg) {
    this.econEnsure(tg);
    this.premSpin(tg);
    this.ownerGift(tg);
    const r = this.row(tg);
    if (!r) return void 0;
    const today = mskDay(Date.now()), yesterday = mskDay(Date.now() - 864e5);
    const items = this.sql.exec("SELECT * FROM items WHERE tg_id = ? AND status IN ('own', 'pending', 'paid') ORDER BY id DESC", tg).toArray();
    const fOwn = C.frames.map(() => false), bOwn = new Array(BANNERS_TOTAL).fill(false), sOwn = C.skins.map(() => 0), tOwn = THEMES.map((_, i) => i === 0);
    const inv = [];
    for (const it of items) {
      const i = Number(it.idx), st = String(it.status);
      if (it.kind === "frame" && i < fOwn.length) fOwn[i] = true;
      else if (it.kind === "banner" && i < bOwn.length) bOwn[i] = true;
      else if (it.kind === "theme" && i < tOwn.length) tOwn[i] = true;
      else if (it.kind === "skin" && i < sOwn.length) {
        if (st !== "paid") sOwn[i]++;
        inv.push({ id: Number(it.id), idx: i, src: String(it.src ?? ""), at: Number(it.at), status: st, legacy: !!Number(it.legacy) });
      }
    }
    const at = String(r.daily_at ?? ""), n = Number(r.daily_n || 0);
    const daily = at === today ? { n: Math.max(1, n), claimed: true } : { n: at === yesterday && n ? n % 7 + 1 : 1, claimed: false };
    const keys = this.keysOf(r);
    if (premOn(r)) fOwn[C.premFrame] = true;
    const spinIn = this.spinIn(r);
    return { bal: Number(r.bal), spins: Number(r.spins) + (spinIn ? 0 : 1), spinIn, freeOpen: keys[0], keys, tOwn, vouch: this.vouchOf(r), fOwn, bOwn, sOwn, inv: [...inv.filter((x) => x.status !== "paid"), ...inv.filter((x) => x.status === "paid").slice(0, 30)].slice(0, 300), daily };
  }
  /** Gives a drop: coins, an item (a frame/banner already owned turns into coins), a free case. Returns the coins it added. */
  give(tg, d, src) {
    const [kind, v] = d;
    if (kind === "coin") {
      this.sql.exec("UPDATE players SET bal = bal + ? WHERE tg_id = ?", v, tg);
      return { dup: false, credit: v };
    }
    if (kind === "case") {
      if (v) this.setKeys(tg, (a) => {
        a[v]++;
      });
      else this.sql.exec("UPDATE players SET free_open = free_open + 1 WHERE tg_id = ?", tg);
      return { dup: false, credit: 0 };
    }
    if (kind === "prem") {
      const now = Date.now(), was = Number(this.row(tg).st_pr ?? 0), until = Math.max(now, was) + v * 864e5;
      this.sql.exec("UPDATE players SET st_pr = ?, updated_at = ? WHERE tg_id = ?", until, now, tg);
      if (was <= now) this.sql.exec("UPDATE players SET pr_nc = NULL WHERE tg_id = ?", tg);
      this.sql.exec("INSERT INTO notifs (tg_id, kind, title, body, at) VALUES (?, 'shop', ?, ?, ?)", tg, `Premium \u043D\u0430 ${v} \u0434\u043D\u0435\u0439`, `${src}. \u0420\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u0434\u043E ${msk(until)}.`, now);
      return { dup: false, credit: 0 };
    }
    if (kind === "nc") {
      this.ncAdd(tg, v);
      return { dup: false, credit: 0 };
    }
    if ((kind === "frame" || kind === "banner") && this.ownsItem(tg, kind, v)) {
      const dup = this.econCfg().dupCoins;
      this.sql.exec("UPDATE players SET bal = bal + ? WHERE tg_id = ?", dup, tg);
      return { dup: true, credit: dup };
    }
    if (kind === "frame" || kind === "banner" || kind === "skin") {
      this.sql.exec("INSERT INTO items (tg_id, kind, idx, src, at) VALUES (?, ?, ?, ?, ?)", tg, kind, v, src, Date.now());
      return { dup: false, credit: 0, item: Number(this.sql.exec("SELECT last_insert_rowid() AS id").one().id) };
    }
    if (kind === "spins") this.sql.exec("UPDATE players SET spins = spins + ? WHERE tg_id = ?", v, tg);
    return { dup: false, credit: 0 };
  }
  async econCase(tg, ci) {
    if (!Number.isInteger(ci) || !C.cases[ci]) return { ok: false, error: "bad_case" };
    this.econEnsure(tg);
    const r = this.row(tg);
    if (!r) return { ok: false, error: "not_registered" };
    const cfg = this.econCfg(), name2 = C.cases[ci][1], price = this.cfgFor(r).cases[ci];
    const keys = this.keysOf(r), free = keys[ci] > 0;
    if (!free && ci === WCASE.case) return { ok: false, error: "week_key" };
    if (!free && Number(r.bal) < price) return { ok: false, error: "no_coins" };
    const drop = rollCase(ci, cfg);
    let got = { dup: false, credit: 0 };
    this.ctx.storage.transactionSync(() => {
      if (free) this.useKey(tg, ci);
      else this.sql.exec("UPDATE players SET bal = bal - ? WHERE tg_id = ?", price, tg);
      got = this.give(tg, drop, `\u041A\u0435\u0439\u0441 ${name2}`);
      if (drop[2] === "legend" && drop[0] !== "coin") this.sql.exec("INSERT OR IGNORE INTO once_keys (k, at) VALUES (?, ?)", "achlg:" + tg, Date.now());
      this.elog(tg, "case", (free ? 0 : -price) + got.credit, `\u041A\u0435\u0439\u0441 ${name2}${free ? " (\u0431\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E)" : ""} \u2192 ${this.dropText(drop, got.dup)}`);
    });
    this.achKick(tg);
    if (drop[0] === "prem" || drop[0] === "nc") this.liveBroadcast();
    return { ok: true, drop, dup: got.dup, credit: got.credit, free, state: this.econState(tg) };
  }
  async econSpin(tg) {
    this.econEnsure(tg);
    const r = this.row(tg);
    if (!r) return { ok: false, error: "not_registered" };
    const st = this.econState(tg), free = !st.spinIn;
    if (st.spins <= 0) return { ok: false, error: "no_spins" };
    const { k, drop } = rollWheel();
    let got = { dup: false, credit: 0 };
    this.ctx.storage.transactionSync(() => {
      if (free) this.sql.exec("UPDATE players SET spin_at = ? WHERE tg_id = ?", Date.now(), tg);
      else this.sql.exec("UPDATE players SET spins = spins - 1 WHERE tg_id = ?", tg);
      got = this.give(tg, drop, "\u041A\u043E\u043B\u0435\u0441\u043E \u043F\u0440\u0438\u0437\u043E\u0432");
      this.elog(tg, "spin", got.credit, `\u0420\u0443\u043B\u0435\u0442\u043A\u0430 \u2192 ${this.dropText(drop, got.dup)}`);
    });
    this.achKick(tg);
    return { ok: true, k, drop, dup: got.dup, credit: got.credit, state: this.econState(tg) };
  }
  async econBuy(tg, kind, idx) {
    const list = kind === "frame" ? C.frames : kind === "banner" ? C.banners : kind === "theme" ? THEMES : null;
    if (!list || !Number.isInteger(idx) || !list[idx] || kind === "theme" && idx === 0 || kind === "frame" && goneFrame(idx)) return { ok: false, error: "bad_item" };
    this.econEnsure(tg);
    const r = this.row(tg);
    if (!r) return { ok: false, error: "not_registered" };
    if (kind === "frame" && idx === C.premFrame) return { ok: false, error: "prem_only" };
    if (kind === "frame" && idx === WCASE.frame) return { ok: false, error: "week_only" };
    if (this.ownsItem(tg, kind, idx)) return { ok: false, error: "owned" };
    const price = (kind === "frame" ? this.cfgFor(r).frames : kind === "banner" ? this.cfgFor(r).banners : this.cfgFor(r).themes)[idx];
    if (Number(r.bal) < price) return { ok: false, error: "no_coins" };
    this.ctx.storage.transactionSync(() => {
      this.sql.exec("UPDATE players SET bal = bal - ? WHERE tg_id = ?", price, tg);
      this.sql.exec("INSERT INTO items (tg_id, kind, idx, src, at) VALUES (?, ?, ?, '\u041C\u0430\u0433\u0430\u0437\u0438\u043D', ?)", tg, kind, idx, Date.now());
      this.elog(tg, "buy", -price, `\u041F\u043E\u043A\u0443\u043F\u043A\u0430: ${itemName(kind, idx)}`);
    });
    return { ok: true, state: this.econState(tg) };
  }
  /** Daily reward: day n of the 7-day cycle; missing a day starts again from day 1. */
  async econDaily(tg) {
    this.econEnsure(tg);
    const st = this.econState(tg);
    if (!st) return { ok: false, error: "not_registered" };
    if (st.daily.claimed) return { ok: false, error: "already" };
    const n = st.daily.n, drop = dailyReward(n, this.cfgFor(this.row(tg)));
    let got = { dup: false, credit: 0 };
    this.ctx.storage.transactionSync(() => {
      this.sql.exec("UPDATE players SET daily_at = ?, daily_n = ? WHERE tg_id = ?", mskDay(Date.now()), n, tg);
      got = this.give(tg, drop, "\u041D\u0430\u0433\u0440\u0430\u0434\u0430 \u0434\u043D\u044F");
      this.elog(tg, "daily", got.credit, `\u041D\u0430\u0433\u0440\u0430\u0434\u0430 \u0434\u043D\u044F \xB7 \u0434\u0435\u043D\u044C ${n}`);
    });
    this.achKick(tg);
    return { ok: true, n, drop, credit: got.credit, state: this.econState(tg) };
  }
  /** Coins bought for Stars. */
  econAddCoins(tg, amount) {
    this.econEnsure(tg);
    this.sql.exec("UPDATE players SET bal = bal + ? WHERE tg_id = ?", amount, tg);
  }
  /** A skin goes to «На выводе»: the staff hands it out in the game, then marks it. */
  async econWithdraw(tg, id) {
    const it = this.sql.exec("SELECT * FROM items WHERE id = ? AND tg_id = ? AND kind = 'skin'", id, tg).toArray()[0];
    if (!it) return { ok: false, error: "no_item" };
    if (it.status !== "own") return { ok: false, error: it.status === "pending" ? "pending" : "no_item" };
    this.sql.exec("UPDATE items SET status = 'pending' WHERE id = ?", id);
    this.elog(tg, "withdraw", 0, `\u0417\u0430\u044F\u0432\u043A\u0430 \u043D\u0430 \u0432\u044B\u0432\u043E\u0434: ${itemName("skin", Number(it.idx))} (#${id})`);
    return { ok: true, item: { id, idx: Number(it.idx), src: String(it.src ?? ""), at: Number(it.at), legacy: !!Number(it.legacy) }, state: this.econState(tg) };
  }
  async econPayMsg(id, chat2, msg) {
    this.sql.exec("UPDATE items SET pay_chat = ?, pay_msg = ? WHERE id = ?", chat2, msg, id);
  }
  /** Staff answer to a withdrawal: paid (the skin leaves the inventory) or declined (it comes back). */
  async econPayout(id, ok, by) {
    const it = this.sql.exec("SELECT * FROM items WHERE id = ? AND kind = 'skin'", id).toArray()[0];
    if (!it || it.status !== "pending") return { ok: false, error: "not_pending" };
    this.sql.exec("UPDATE items SET status = ?, done_at = ?, done_by = ? WHERE id = ?", ok ? "paid" : "own", Date.now(), by, id);
    this.elog(Number(it.tg_id), "payout", 0, `${ok ? "\u0412\u044B\u0434\u0430\u043D" : "\u0412\u044B\u0432\u043E\u0434 \u043E\u0442\u043A\u043B\u043E\u043D\u0451\u043D"}: ${itemName("skin", Number(it.idx))} (#${id}) \xB7 ${by}`);
    return { ok: true, tg: Number(it.tg_id), idx: Number(it.idx) };
  }
  /* ---------- project settings (admin panel) ---------- */
  cfgCache = null;
  /** Prices, chances and rewards: the defaults from catalog.json with the owner's changes on top. */
  /** The settings as this player sees them: with Premium everything for coins is 10% off, the daily reward is doubled. */
  cfgFor(r) {
    return premOn(r) ? premCfg(this.econCfg()) : this.econCfg();
  }
  econCfg() {
    if (this.cfgCache) return this.cfgCache;
    const raw = this.sql.exec("SELECT v FROM settings WHERE k = 'econ_cfg'").toArray()[0];
    let stored = null;
    try {
      stored = raw ? JSON.parse(String(raw.v)) : null;
    } catch {
      stored = null;
    }
    this.cfgCache = stored ? mergeCfg(stored) : defaultCfg();
    return this.cfgCache;
  }
  async getEconCfg() {
    return { cfg: this.econCfg(), def: defaultCfg() };
  }
  /** Saves new settings (whole object, checked) or the defaults (null). Returns what changed, for the logs. */
  async setEconCfg(raw, by, byNick) {
    const before = this.econCfg();
    let next;
    if (raw === null) next = defaultCfg();
    else {
      const v = validateCfg(raw);
      if (!v.ok) return { ok: false, error: v.error };
      next = v.cfg;
    }
    const changes = cfgDiff(before, next);
    if (raw === null) this.sql.exec("DELETE FROM settings WHERE k = 'econ_cfg'");
    else this.sql.exec("INSERT INTO settings (k, v) VALUES ('econ_cfg', ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v", JSON.stringify(next));
    this.cfgCache = null;
    if (changes.length) this.logAction(by, byNick, "cfg", null, changes.join("; ").slice(0, 290));
    return { ok: true, cfg: this.econCfg(), changes };
  }
  /* ---------- free case opens, free service uses, the economy log ---------- */
  keysOf(r) {
    let k = null;
    try {
      k = r.ckeys ? JSON.parse(String(r.ckeys)) : null;
    } catch {
      k = null;
    }
    const a = Array.isArray(k) ? k : [];
    return C.cases.map((_, i) => Math.max(0, Math.floor(Number(a[i]) || 0)) + (i === 0 ? Number(r.free_open || 0) : 0));
  }
  setKeys(tg, change) {
    const r = this.row(tg);
    let k = null;
    try {
      k = r.ckeys ? JSON.parse(String(r.ckeys)) : null;
    } catch {
      k = null;
    }
    const a = C.cases.map((_, i) => Math.max(0, Math.floor(Number((Array.isArray(k) ? k : [])[i]) || 0)));
    change(a);
    this.sql.exec("UPDATE players SET ckeys = ? WHERE tg_id = ?", JSON.stringify(a.map((x) => Math.max(0, x))), tg);
  }
  /** One free open of case ci: the old daily-reward opens (free_open, case 0) go first. */
  useKey(tg, ci) {
    const r = this.row(tg);
    if (ci === 0 && Number(r.free_open) > 0) {
      this.sql.exec("UPDATE players SET free_open = free_open - 1 WHERE tg_id = ?", tg);
      return;
    }
    this.setKeys(tg, (a) => {
      a[ci]--;
    });
  }
  vouchOf(r) {
    let v = null;
    try {
      v = r.vouch ? JSON.parse(String(r.vouch)) : null;
    } catch {
      v = null;
    }
    const o = v && typeof v === "object" ? v : {};
    return { nick: Math.max(0, Number(o.nick) || 0), unwarn: Math.max(0, Number(o.unwarn) || 0), reset: Math.max(0, Number(o.reset) || 0) };
  }
  elog(tg, kind, coins, detail) {
    this.sql.exec("INSERT INTO econ_log (tg_id, kind, coins, detail, at) VALUES (?, ?, ?, ?, ?)", tg, kind, Math.round(coins), detail.slice(0, 200), Date.now());
  }
  /** Days of the coloured nick: they add up; without a colour the old one stays (the player changes it in the shop for free). */
  ncAdd(tg, days, g) {
    const p = this.row(tg), now = Date.now(), id = g && ncById(g) ? g : ncById(p.nc) ? String(p.nc) : NICK_COLORS[0].id;
    const until = Math.max(now, Number(p.nc_until ?? 0)) + days * 864e5;
    this.sql.exec("UPDATE players SET nc = ?, nc_until = ?, updated_at = ? WHERE tg_id = ?", id, until, now, tg);
    return { id, until };
  }
  dropText(d, dup) {
    const [k, v] = d;
    if (k === "prem") return `Premium \u043D\u0430 ${v} \u0434\u043D\u0435\u0439`;
    if (k === "nc") return `\u0446\u0432\u0435\u0442\u043D\u043E\u0439 \u043D\u0438\u043A \u043D\u0430 ${v} \u0434\u043D\u0435\u0439`;
    if (k === "case" && v === WCASE.case) return "\u0435\u0449\u0451 \u043E\u0434\u043D\u043E \u0431\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E\u0435 \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u0435";
    if (k === "coin") return `${v} \u043C\u043E\u043D\u0435\u0442`;
    if (k === "case") return "\u0431\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u044B\u0439 \u043A\u0435\u0439\u0441";
    if (k === "spins") return `${v} \u043F\u0440\u043E\u043A\u0440\u0443\u0442\u043A\u0438 \u0440\u0443\u043B\u0435\u0442\u043A\u0438`;
    return itemName(k, v) + (dup ? ` (\u043F\u043E\u0432\u0442\u043E\u0440 \u2192 ${this.econCfg().dupCoins} \u043C\u043E\u043D\u0435\u0442)` : "");
  }
  /** Gives a list of rewards (promo code, admin). Runs inside a transaction. Returns what each line became. */
  grantRewards(tg, rewards, src) {
    this.econEnsure(tg);
    const out = [];
    const now = Date.now();
    let coins = 0;
    for (const r of rewards) {
      if (r.t === "coins") {
        this.sql.exec("UPDATE players SET bal = bal + ? WHERE tg_id = ?", r.n, tg);
        coins += r.n;
        out.push({ r });
      } else if (r.t === "spins") {
        this.sql.exec("UPDATE players SET spins = spins + ? WHERE tg_id = ?", r.n, tg);
        out.push({ r });
      } else if (r.t === "case") {
        this.setKeys(tg, (a) => {
          a[r.ci] += r.n;
        });
        out.push({ r });
      } else if (r.t === "frame" || r.t === "banner" || r.t === "skin") {
        const g = this.give(tg, [r.t, r.i, "common"], src);
        coins += g.credit;
        out.push({ r, dup: g.dup });
      } else if (r.t === "nc") {
        out.push({ r, nc: this.ncAdd(tg, r.days, r.g) });
      } else if (r.t in VOUCHERS) {
        const p = this.row(tg), v = this.vouchOf(p), k = VOUCHERS[r.t];
        v[k] = (v[k] || 0) + r.n;
        this.sql.exec("UPDATE players SET vouch = ? WHERE tg_id = ?", JSON.stringify(v), tg);
        out.push({ r });
      }
    }
    this.elog(tg, src.startsWith("\u041F\u0440\u043E\u043C\u043E\u043A\u043E\u0434") ? "promo" : src.startsWith("\u0410\u0438\u0440\u0434\u0440\u043E\u043F") ? "drop" : "admin", coins, `${src}: ${rewards.map((x) => rewardText(x, ncName)).join(", ")}`);
    return out;
  }
  /* ---------- promo codes ---------- */
  promoRow(r) {
    let rewards = [];
    try {
      rewards = JSON.parse(String(r.rewards));
    } catch {
      rewards = [];
    }
    const until = r.until == null ? null : Number(r.until), max = r.max_uses == null ? null : Number(r.max_uses), used = Number(r.used);
    const status2 = !Number(r.active) ? "off" : until && until <= Date.now() ? "expired" : max && used >= max ? "spent" : "on";
    return { id: Number(r.id), code: String(r.code), rewards, max, used, until, active: !!Number(r.active), status: status2, by: String(r.by_nick ?? ""), at: Number(r.at) };
  }
  async promoCreate(by, byNick, body) {
    const code = String(body.code ?? "").trim().toUpperCase();
    if (!/^[A-Z0-9_-]{3,24}$/.test(code)) return { ok: false, error: "bad_code" };
    const list = Array.isArray(body.rewards) ? body.rewards : [];
    const rewards = list.map((x) => cleanReward(x, (id) => !!ncById(id)));
    if (!rewards.length || rewards.length > 12 || rewards.some((x) => !x)) return { ok: false, error: "bad_rewards" };
    const max = body.max == null || body.max === "" ? null : Math.floor(Number(body.max));
    if (max !== null && !(max >= 1 && max <= 1e6)) return { ok: false, error: "bad_max" };
    const until = body.until == null || body.until === "" ? null : Math.floor(Number(body.until));
    if (until !== null && !(until > Date.now() && until < Date.now() + 3 * 365 * 864e5)) return { ok: false, error: "bad_until" };
    if (this.sql.exec("SELECT 1 FROM promos WHERE code = ?", code).toArray().length) return { ok: false, error: "code_taken" };
    this.sql.exec("INSERT INTO promos (code, rewards, max_uses, until, by, by_nick, at) VALUES (?, ?, ?, ?, ?, ?, ?)", code, JSON.stringify(rewards), max, until, by, byNick, Date.now());
    const row2 = this.sql.exec("SELECT * FROM promos WHERE code = ?", code).one();
    const p = this.promoRow(row2);
    this.logAction(by, byNick, "promo", null, `${code}: ${p.rewards.map((x) => rewardText(x, ncName)).join(", ")} \xB7 ${max ? "\u043B\u0438\u043C\u0438\u0442 " + max : "\u0431\u0435\u0437 \u043B\u0438\u043C\u0438\u0442\u0430"} \xB7 ${until ? "\u0434\u043E " + msk(until) : "\u0431\u0435\u0441\u0441\u0440\u043E\u0447\u043D\u043E"}`);
    return { ok: true, promo: p };
  }
  async promoList() {
    return this.sql.exec("SELECT * FROM promos ORDER BY id DESC LIMIT 100").toArray().map((r) => this.promoRow(r));
  }
  async promoSet(by, byNick, id, action) {
    const r = this.sql.exec("SELECT * FROM promos WHERE id = ?", id).toArray()[0];
    if (!r) return { ok: false, error: "no_promo" };
    if (action === "delete") {
      this.sql.exec("DELETE FROM promos WHERE id = ?", id);
      this.sql.exec("DELETE FROM promo_uses WHERE promo_id = ?", id);
    } else this.sql.exec("UPDATE promos SET active = ? WHERE id = ?", action === "on" ? 1 : 0, id);
    this.logAction(by, byNick, "promo_" + action, null, String(r.code));
    return { ok: true, code: String(r.code) };
  }
  async promoUses(id) {
    return this.sql.exec("SELECT u.tg_id, u.at, p.nick FROM promo_uses u LEFT JOIN players p ON p.tg_id = u.tg_id WHERE u.promo_id = ? ORDER BY u.at DESC LIMIT 200", id).toArray().map((x) => ({ tg: Number(x.tg_id), nick: String(x.nick ?? "\u2014"), at: Number(x.at) }));
  }
  /** A player enters a code: checks it, gives the rewards once. 10 wrong codes an hour, then a pause. */
  async promoActivate(tg, rawCode) {
    const r = this.row(tg);
    if (!r) return { ok: false, error: "not_registered" };
    const now = Date.now();
    this.sql.exec("DELETE FROM promo_fails WHERE at < ?", now - 36e5);
    if (Number(this.sql.exec("SELECT COUNT(*) AS n FROM promo_fails WHERE tg_id = ?", tg).one().n) >= 10) return { ok: false, error: "too_many" };
    const code = String(rawCode ?? "").trim().toUpperCase().replace(/\s+/g, "");
    const row2 = /^[A-Z0-9_-]{3,24}$/.test(code) ? this.sql.exec("SELECT * FROM promos WHERE code = ?", code).toArray()[0] : void 0;
    const fail = /* @__PURE__ */ __name((error) => {
      this.sql.exec("INSERT INTO promo_fails (tg_id, at) VALUES (?, ?)", tg, now);
      return { ok: false, error };
    }, "fail");
    if (!row2) return fail("promo_not_found");
    const p = this.promoRow(row2);
    if (p.status === "off") return fail("promo_not_found");
    if (p.status === "expired") return { ok: false, error: "promo_expired" };
    if (p.status === "spent") return { ok: false, error: "promo_spent" };
    if (this.sql.exec("SELECT 1 FROM promo_uses WHERE promo_id = ? AND tg_id = ?", p.id, tg).toArray().length) return { ok: false, error: "promo_used" };
    let got = [];
    this.ctx.storage.transactionSync(() => {
      this.sql.exec("INSERT INTO promo_uses (promo_id, tg_id, at) VALUES (?, ?, ?)", p.id, tg, now);
      this.sql.exec("UPDATE promos SET used = used + 1 WHERE id = ?", p.id);
      got = this.grantRewards(tg, p.rewards, `\u041F\u0440\u043E\u043C\u043E\u043A\u043E\u0434 ${p.code}`);
      this.sql.exec("INSERT INTO notifs (tg_id, kind, title, body, at) VALUES (?, ?, ?, ?, ?)", tg, "shop", `\u041F\u0440\u043E\u043C\u043E\u043A\u043E\u0434 ${p.code} \u0430\u043A\u0442\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D`, p.rewards.map((x) => rewardText(x, ncName)).join("\n"), now);
    });
    return { ok: true, code: p.code, got, text: p.rewards.map((x) => rewardText(x, ncName)), used: p.used + 1, max: p.max, state: this.econState(tg) };
  }
  /* ---------- airdrops (airdrop.ts): one post in the group's chat, the first N players take the prize ---------- */
  dropRow(r) {
    let rewards = [];
    try {
      rewards = JSON.parse(String(r.rewards));
    } catch {
      rewards = [];
    }
    return { id: Number(r.id), rewards, max: Number(r.max_uses), used: Number(r.used), st: String(r.st), by: String(r.by_nick ?? ""), at: Number(r.at), done: r.done_at == null ? null : Number(r.done_at), chat: String(r.chat ?? ""), msg: Number(r.msg ?? 0) };
  }
  dropGet(id) {
    return this.sql.exec("SELECT * FROM airdrops WHERE id = ?", id).toArray()[0];
  }
  /** The row first, the post after it (admin.ts): a failed post takes the row away again. */
  async dropCreate(by, byNick, body) {
    const list = Array.isArray(body.rewards) ? body.rewards : [];
    const rewards = list.map((x) => cleanReward(x, (id) => !!ncById(id)));
    if (!rewards.length || rewards.length > 12 || rewards.some((x) => !x)) return { ok: false, error: "bad_rewards" };
    const max = Math.floor(Number(body.max)), now = Date.now();
    if (!(max >= 1 && max <= 1e5)) return { ok: false, error: "bad_max" };
    if (!await this.getSetting("hub_chat")) return { ok: false, error: "no_hub" };
    if (this.sql.exec("SELECT 1 FROM airdrops WHERE at > ?", now - 5e3).toArray().length) return { ok: false, error: "wait" };
    this.sql.exec("INSERT INTO airdrops (rewards, max_uses, by, by_nick, at) VALUES (?, ?, ?, ?, ?)", JSON.stringify(rewards), max, by, byNick, now);
    return { ok: true, drop: this.dropRow(this.sql.exec("SELECT * FROM airdrops ORDER BY id DESC LIMIT 1").one()) };
  }
  async dropPosted(by, byNick, id, chat2, msg) {
    this.sql.exec("UPDATE airdrops SET chat = ?, msg = ?, st = CASE st WHEN 'new' THEN 'live' ELSE st END, painted = ? WHERE id = ?", chat2, msg, Date.now(), id);
    const r = this.dropGet(id);
    if (!r) return;
    const d = this.dropRow(r);
    this.logAction(by, byNick, "drop", null, `#${id}: ${d.rewards.map((x) => rewardText(x, ncName)).join(", ")} \xB7 \u0430\u043A\u0442\u0438\u0432\u0430\u0446\u0438\u0439 ${d.max}`);
    if (d.used) this.dropPaint(id);
    await this.armAlarm();
  }
  async dropFail(id) {
    this.sql.exec("DELETE FROM airdrops WHERE id = ? AND used = 0 AND msg IS NULL", id);
  }
  async dropList() {
    return this.sql.exec("SELECT * FROM airdrops ORDER BY id DESC LIMIT 60").toArray().map((r) => {
      const d = this.dropRow(r);
      return { ...d, link: d.chat && d.msg ? tgLink(d.chat, d.msg) : "" };
    });
  }
  async dropUses(id) {
    return this.sql.exec("SELECT u.tg_id, u.at, p.nick FROM airdrop_uses u LEFT JOIN players p ON p.tg_id = u.tg_id WHERE u.drop_id = ? ORDER BY u.at DESC LIMIT 200", id).toArray().map((x) => ({ tg: Number(x.tg_id), nick: String(x.nick ?? "\u2014"), at: Number(x.at) }));
  }
  async dropStop(by, byNick, id) {
    const r = this.dropGet(id);
    if (!r) return { ok: false, error: "no_drop" };
    if (String(r.st) !== "live" && String(r.st) !== "new") return { ok: false, error: "over" };
    this.sql.exec("UPDATE airdrops SET st = 'stop', done_at = ? WHERE id = ?", Date.now(), id);
    this.logAction(by, byNick, "drop_stop", null, `#${id}: \u0437\u0430\u0431\u0440\u0430\u043B\u0438 ${Number(r.used)} \u0438\u0437 ${Number(r.max_uses)}`);
    this.dropPaint(id, true);
    await this.armAlarm();
    return { ok: true, drop: this.dropRow(this.dropGet(id)) };
  }
  /** «Получить»: once per player, no more than max. The whole claim is one transaction. */
  async dropClaim(id, tg) {
    const row2 = this.dropGet(id);
    if (!row2) return { ok: false, error: "over" };
    const d = this.dropRow(row2), now = Date.now();
    if (this.sql.exec("SELECT 1 FROM airdrop_uses WHERE drop_id = ? AND tg_id = ?", id, tg).toArray().length) return { ok: false, error: "used" };
    if (d.st === "done" || d.used >= d.max) return { ok: false, error: "spent" };
    if (d.st === "stop") return { ok: false, error: "over" };
    if (!this.row(tg)) return { ok: false, error: "not_registered" };
    const used = d.used + 1, last = used >= d.max, dupCoins = this.econCfg().dupCoins;
    let text = [];
    this.ctx.storage.transactionSync(() => {
      this.sql.exec("INSERT INTO airdrop_uses (drop_id, tg_id, at) VALUES (?, ?, ?)", id, tg, now);
      this.sql.exec("UPDATE airdrops SET used = ?, st = CASE WHEN ? THEN 'done' ELSE st END, done_at = CASE WHEN ? THEN ? ELSE done_at END WHERE id = ?", used, last ? 1 : 0, last ? 1 : 0, now, id);
      text = this.grantRewards(tg, d.rewards, `\u0410\u0438\u0440\u0434\u0440\u043E\u043F #${id}`).map((g) => rewardText(g.r, ncName) + (g.dup ? ` (\u0443\u0436\u0435 \u0435\u0441\u0442\u044C, \u0432\u043C\u0435\u0441\u0442\u043E \u043D\u0435\u0433\u043E ${dupCoins} \u043C\u043E\u043D\u0435\u0442)` : ""));
      this.sql.exec("INSERT INTO notifs (tg_id, kind, title, body, at) VALUES (?, ?, ?, ?, ?)", tg, "shop", "\u0410\u0438\u0440\u0434\u0440\u043E\u043F \u043F\u043E\u043B\u0443\u0447\u0435\u043D", text.join("\n"), now);
    });
    this.dropPaint(id, last);
    this.liveTell(tg);
    await this.armAlarm();
    return { ok: true, text, used, max: d.max };
  }
  dropPaint(id, now = false) {
    this.sql.exec("UPDATE airdrops SET paint = MAX(?, painted + ?) WHERE id = ?", Date.now(), now ? 0 : PAINT_GAP, id);
  }
  dropDue() {
    const r = this.sql.exec("SELECT MIN(paint) AS t FROM airdrops WHERE paint IS NOT NULL AND msg IS NOT NULL").one();
    return r.t == null ? Infinity : Number(r.t);
  }
  async dropStep() {
    const r = this.sql.exec("SELECT * FROM airdrops WHERE paint IS NOT NULL AND msg IS NOT NULL ORDER BY paint LIMIT 1").toArray()[0];
    if (!r || !this.env.BOT_TOKEN) return;
    const d = this.dropRow(r), over = d.st === "done" || d.st === "stop";
    this.sql.exec("UPDATE airdrops SET paint = NULL, painted = ? WHERE id = ?", Date.now(), d.id);
    const names = over ? this.sql.exec("SELECT p.nick FROM airdrop_uses u JOIN players p ON p.tg_id = u.tg_id WHERE u.drop_id = ? ORDER BY u.at, u.rowid LIMIT 10", d.id).toArray().map((x) => String(x.nick)) : [];
    if (over && !this.botUser) {
      const me = await botApi(this.env.BOT_TOKEN, "getMe", {});
      if (me.ok) this.botUser = me.result.username;
    }
    const w = await paintDrop(this.env, d, names, this.botUser);
    if (w) this.sql.exec("UPDATE airdrops SET paint = ? WHERE id = ? AND paint IS NULL", Date.now() + (w > 0 ? w * 1e3 + 300 : 5e3), d.id);
  }
  botUser = "";
  /* ---------- «Игрок недели» and «Пати недели» (weekly.ts) ---------- */
  setting(k) {
    return String(this.sql.exec("SELECT v FROM settings WHERE k = ?", k).toArray()[0]?.v ?? "");
  }
  weekDue() {
    const f = Number(this.setting("week_next"));
    return f ? weekOut(f) : Infinity;
  }
  weekFace(tg, host) {
    const r = this.row(tg), cal = Number(r.played) < CALIB_MATCHES, q2 = cal && Number(r.q_played) >= CALIB_MATCHES;
    return { ...cal && !q2 ? { cal: true } : {}, nick: String(r.nick), nc: ncOf(r), ...this.tagOf(tg), avatar: r.avatar ? `https://${host}/api/av/u${tg}` : null, elo: q2 ? Number(r.q_elo) : cal ? START_ELO : Number(r.elo) };
  }
  /** The week from Monday `from`: who won the most ELO, alone and as a party. Matches with test bots count only while the bots are switched on. */
  weekCount(from, min, minParty, to = null) {
    const bots = this.setting("live_bots") === "1", host = this.setting("app_host") || "app.clutchfaceit.com", cf = this.econCfg();
    const skip = /* @__PURE__ */ new Map(), cals = /* @__PURE__ */ new Map(), rows = [], cal = /* @__PURE__ */ new Set();
    for (const x of this.sql.exec(`SELECT l.match_id, l.tg_id, l.win, l.k, l.a, l.d, l.before, l.after, l.lg, m.map, m.roster, m.created_at, y.party FROM matches m JOIN elo_log l ON l.match_id = m.id
      LEFT JOIN match_meta y ON y.match_id = l.match_id AND y.tg_id = l.tg_id WHERE m.created_at >= ? AND m.created_at < ? AND m.status = 'done' AND m.cancelled = 0`, from, from + 7 * DAY)) {
      const id = Number(x.match_id), tg = Number(x.tg_id);
      if (!skip.has(id)) {
        let b = false;
        try {
          b = !bots && JSON.parse(String(x.roster)).some((p2) => !p2.tg);
        } catch {
          b = true;
        }
        skip.set(id, b);
      }
      if (skip.get(id) || !this.row(tg) || this.isBanned(tg)) continue;
      const lg = x.lg === "q" ? "q" : "", ck = tg + ":" + lg;
      if (!cals.has(ck)) cals.set(ck, this.calSet(tg, lg));
      if (cals.get(ck).has(id)) {
        cal.add(id + ":" + Number(x.party ?? 0));
        continue;
      }
      rows.push({ id, tg, win: Number(x.win), k: Number(x.k), a: Number(x.a), d: Number(x.d), e: Number(x.after) - Number(x.before), map: mapSlug(String(x.map ?? "")), at: Number(x.created_at), party: Number(x.party ?? 0) });
    }
    const sum = /* @__PURE__ */ __name((L, f) => L.reduce((n, r) => n + f(r), 0), "sum");
    const best2 = /* @__PURE__ */ __name((L) => {
      const M = /* @__PURE__ */ new Map();
      for (const r of L) if (r.map) M.set(r.map, (M.get(r.map) ?? 0) + r.e + 0.01);
      return [...M].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "";
    }, "best");
    const avg = /* @__PURE__ */ __name((L) => (sum(L, (r) => r.k) / Math.max(1, L.length)).toFixed(1), "avg"), kd = /* @__PURE__ */ __name((L) => (sum(L, (r) => r.k) / Math.max(1, sum(L, (r) => r.d))).toFixed(2), "kd");
    const by = /* @__PURE__ */ new Map();
    for (const r of rows) by.set(r.tg, [...by.get(r.tg) ?? [], r]);
    const P2 = [...by].map(([tg, L]) => ({ tg, L, d: sum(L, (r) => r.e), w: sum(L, (r) => r.win) })).filter((x) => x.L.length >= min && x.d > 0).sort((a, b) => b.d - a.d || b.w - a.w || a.L.length - b.L.length);
    const g = /* @__PURE__ */ new Map();
    for (const r of rows) if (r.party > 1 && !cal.has(r.id + ":" + r.party)) g.set(r.id + ":" + r.party, [...g.get(r.id + ":" + r.party) ?? [], r]);
    const teams = /* @__PURE__ */ new Map();
    for (const L of g.values()) if (L.length > 1) {
      const k = L.map((r) => r.tg).sort((a, b) => a - b).join(",");
      teams.set(k, [...teams.get(k) ?? [], L]);
    }
    const T = [...teams].map(([k, M]) => {
      const tgs = k.split(",").map(Number), w = M.filter((L) => L[0].win).length;
      return { tgs, M, w, l: M.length - w, each: Math.round(sum(M.flat(), (r) => r.e) / tgs.length) };
    }).filter((x) => x.M.length >= minParty && x.each > 0).sort((a, b) => b.each - a.each || b.w - b.l - (a.w - a.l));
    const p = P2[0], t = T[0], dates = weekDates(from), soon2 = weekSoon(from);
    const days = /* @__PURE__ */ __name((L) => Array.from({ length: 7 }, (_, i) => {
      const D = L.filter((r) => dayOf(from, r.at) === i);
      return D.length ? sum(D, (r) => r.e) : null;
    }), "days");
    const mem = t ? t.tgs.map((tg) => ({ tg, L: t.M.flat().filter((r) => r.tg === tg) })).map((x) => ({ ...x, d: sum(x.L, (r) => r.e) })).sort((a, b) => b.d - a.d) : [];
    const t2 = t && T.find((x) => x !== t && !x.tgs.some((tg) => t.tgs.includes(tg)));
    return {
      from,
      to,
      coins: { p: cf.weekP, t: cf.weekT },
      player: p ? { tg: p.tg, dates, soon: soon2, ...to && Date.now() < from + 7 * DAY ? { till: dayOf(from, Date.now()) } : {}, p: this.weekFace(p.tg, host), d: p.d, days: days(p.L), map: best2(p.L), n: p.L.length, w: p.w, kd: kd(p.L), avg: avg(p.L), next: P2.slice(1, 3).map((x) => ({ p: this.weekFace(x.tg, host), d: x.d })) } : null,
      party: t ? {
        tgs: mem.map((x) => x.tg),
        dates,
        soon: soon2,
        m: mem.map((x) => ({ p: this.weekFace(x.tg, host), kd: kd(x.L), avg: avg(x.L), d: x.d })),
        w: t.w,
        l: t.l,
        each: t.each,
        map: best2(t.M.flat()),
        next: t2 ? [{ p: t2.tgs.map((tg) => this.weekFace(tg, host)), w: t2.w, l: t2.l, each: t2.each }] : []
      } : null
    };
  }
  /** Monday 18:00: count, pay, move the badges, and leave the pictures to the post queue. */
  weekTick() {
    const now = Date.now();
    let from = Number(this.setting("week_next"));
    if (!from || weekOut(from) > now + 100) return;
    while (weekOut(from + 7 * DAY) <= now) from += 7 * DAY;
    const d = this.weekCount(from, WEEK.minMatches, WEEK.minParty), key = weekKey(from), P2 = d.player, T = d.party;
    this.ctx.storage.transactionSync(() => {
      this.sql.exec("UPDATE settings SET v = ? WHERE k = 'week_next'", String(from + 7 * DAY));
      if (this.sql.exec("SELECT 1 FROM weeks WHERE key = ?", key).toArray().length) return;
      this.sql.exec("INSERT INTO weeks (key, data, at) VALUES (?, ?, ?)", key, JSON.stringify(d), now);
      this.sql.exec("UPDATE players SET wk = '' WHERE wk != ''");
      const pay = /* @__PURE__ */ __name((tg, n, what, title) => {
        this.econEnsure(tg);
        if (n) {
          this.sql.exec("UPDATE players SET bal = bal + ? WHERE tg_id = ?", n, tg);
          this.elog(tg, "week", n, `${what} \xB7 ${weekDates(from)}`);
        }
        this.sql.exec("INSERT INTO notifs (tg_id, kind, title, body, at) VALUES (?, ?, ?, ?, ?)", tg, "shop", title, `${n ? `+${n} Clutch Coins \u0438 \u0437\u043D\u0430\u0447\u043E\u043A` : "\u0417\u043D\u0430\u0447\u043E\u043A"} \u0443 \u043D\u0438\u043A\u0430 \u0434\u043E \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0445 \u0438\u0442\u043E\u0433\u043E\u0432`, now);
      }, "pay");
      if (T) {
        for (const tg of T.tgs) pay(tg, d.coins.t, "\u041F\u0430\u0442\u0438 \u043D\u0435\u0434\u0435\u043B\u0438", "\u0412\u044B \u043F\u0430\u0442\u0438 \u043D\u0435\u0434\u0435\u043B\u0438");
        this.sql.exec(`UPDATE players SET wk = 'u' WHERE tg_id IN (${T.tgs.map(() => "?").join(",")})`, ...T.tgs);
      }
      if (P2) {
        pay(P2.tg, d.coins.p, "\u0418\u0433\u0440\u043E\u043A \u043D\u0435\u0434\u0435\u043B\u0438", "\u0422\u044B \u0438\u0433\u0440\u043E\u043A \u043D\u0435\u0434\u0435\u043B\u0438");
        this.sql.exec("UPDATE players SET wk = 'w' WHERE tg_id = ?", P2.tg);
      }
      if (P2 || T) this.sql.exec("INSERT INTO post_queue (kind, data, key, at) VALUES ('week', ?, NULL, ?)", JSON.stringify({ key, step: P2 ? 0 : 1 }), now);
    });
    for (const tg of /* @__PURE__ */ new Set([...P2 ? [P2.tg] : [], ...T ? T.tgs : []])) this.liveTell(tg);
    this.liveBroadcast();
    this.ctx.waitUntil(logWeek(this.env, this, d).catch((e) => console.error("week log", String(e))));
  }
  /** One step of the post queue: a picture, the post, a picture with the private messages. */
  async weekStep(j, textOnly) {
    const x = this.sql.exec("SELECT data, img0, img1 FROM weeks WHERE key = ?", j.key).toArray()[0];
    if (!x || !this.env.BOT_TOKEN) return;
    const d = JSON.parse(String(x.data)), host = await appHost(this), pg = weekPage(`https://${host}/`, d, j.step);
    if (j.step === 2) {
      const chat2 = d.to ? String(d.to) : await this.getSetting("hub_chat");
      if (!chat2) {
        this.postLog("week", false, "\u0433\u0440\u0443\u043F\u043F\u0430 \u043D\u0435 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D\u0430", null);
        return;
      }
      const p = await postWeek(this.env, chat2, d, [x.img0, x.img1].filter((b) => b != null).map((b) => new Uint8Array(b)));
      this.sql.exec("UPDATE weeks SET chat = ?, msg = ?, img0 = NULL, img1 = NULL WHERE key = ?", p.chat, p.msg, j.key);
      this.postLog("week", true, d.to ? "\u043F\u0440\u0438\u043C\u0435\u0440" : p.text ? "\u0442\u0435\u043A\u0441\u0442\u043E\u043C" : "", d.to ? null : tgLink(p.chat, p.msg));
      return;
    }
    const pic = pg && !textOnly ? await draw(this.env, this, () => pg) : null;
    if (j.step < 2) {
      if (pic) this.sql.exec(`UPDATE weeks SET img${j.step} = ? WHERE key = ?`, pic.buffer.slice(pic.byteOffset, pic.byteOffset + pic.byteLength), j.key);
    } else await weekDm(this.env, host, d, j.step, pic);
  }
  weekNext(j) {
    const x = this.sql.exec("SELECT data FROM weeks WHERE key = ?", j.key).toArray()[0];
    if (!x) return;
    const d = JSON.parse(String(x.data));
    let n = j.step + 1;
    while (n < WEEK_STEPS && n !== 2 && !weekPage("", d, n)) n++;
    if (n < WEEK_STEPS) this.sql.exec("INSERT INTO post_queue (kind, data, key, at) VALUES ('week', ?, NULL, ?)", JSON.stringify({ key: j.key, step: n }), Date.now());
    else if (d.to) this.sql.exec("DELETE FROM weeks WHERE key = ?", j.key);
  }
  /** The owner looks at the posts before the first results: this week so far (or the last one), sent only to him. */
  async weekTest(tg) {
    if (this.sql.exec("SELECT 1 FROM post_queue WHERE kind = 'week' LIMIT 1").toArray().length) return { ok: false, error: "busy" };
    const from = weekStart(Date.now());
    let d = this.weekCount(from, 1, 1, tg);
    if (!d.player && !d.party) d = this.weekCount(from - 7 * DAY, 1, 1, tg);
    if (!d.player && !d.party) return { ok: false, error: "no_matches" };
    const key = `test:${tg}:${Date.now()}`;
    this.sql.exec("INSERT INTO weeks (key, data, at) VALUES (?, ?, ?)", key, JSON.stringify(d), Date.now());
    this.sql.exec("INSERT INTO post_queue (kind, data, key, at) VALUES ('week', ?, NULL, ?)", JSON.stringify({ key, step: d.player ? 0 : 1 }), Date.now());
    await this.armAlarm();
    return { ok: true, player: d.player?.p.nick ?? "", party: d.party ? d.party.m.map((x) => x.p.nick).join(" + ") : "" };
  }
  /* ---------- player economy in the admin panel ---------- */
  async adminEcon(tg) {
    const st = this.econState(tg);
    if (!st) return { ok: false, error: "not_registered" };
    const r = this.row(tg);
    const log = this.sql.exec("SELECT kind, coins, detail, at FROM econ_log WHERE tg_id = ? ORDER BY id DESC LIMIT 40", tg).toArray().map((x) => ({ kind: String(x.kind), coins: Number(x.coins), detail: String(x.detail ?? ""), at: Number(x.at) }));
    const promos = this.sql.exec("SELECT p.code, u.at FROM promo_uses u JOIN promos p ON p.id = u.promo_id WHERE u.tg_id = ? ORDER BY u.at DESC LIMIT 20", tg).toArray().map((x) => ({ code: String(x.code), at: Number(x.at) }));
    const items = this.sql.exec("SELECT id, kind, idx, src, status, at FROM items WHERE tg_id = ? AND status IN ('own', 'pending') ORDER BY id DESC LIMIT 100", tg).toArray().map((x) => ({ id: Number(x.id), kind: String(x.kind), idx: Number(x.idx), src: String(x.src ?? ""), at: Number(x.at), status: String(x.status) }));
    return { ok: true, state: st, items, nc: Number(r.nc_until ?? 0) > Date.now() ? String(r.nc ?? "") : "", ncUntil: Number(r.nc_until ?? 0), log, promos };
  }
  async adminGive(by, byNick, tg, raw, reason) {
    if (!this.row(tg)) return { ok: false, error: "not_registered" };
    const r = cleanReward(raw, (id) => !!ncById(id));
    if (!r) return { ok: false, error: "bad_reward" };
    if ((r.t === "frame" || r.t === "banner") && this.ownsItem(tg, r.t, r.i)) return { ok: false, error: "owned" };
    const text = rewardText(r, ncName);
    this.ctx.storage.transactionSync(() => {
      this.grantRewards(tg, [r], `\u0410\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F (${byNick}) \xB7 ${reason}`);
      this.logAction(by, byNick, "give", tg, `${text} \xB7 ${reason}`);
      this.sql.exec("INSERT INTO notifs (tg_id, kind, title, body, at) VALUES (?, ?, ?, ?, ?)", tg, "shop", `\u0410\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F \u0432\u044B\u0434\u0430\u043B\u0430: ${text}`, `\u041F\u0440\u0438\u0447\u0438\u043D\u0430: ${reason}`, Date.now());
    });
    return { ok: true, text };
  }
  /** Takes coins, spins, free case opens, «купоны», the colour nick or one frame/banner/skin away. */
  async adminTake(by, byNick, tg, body, reason) {
    const p = this.row(tg);
    if (!p) return { ok: false, error: "not_registered" };
    this.econEnsure(tg);
    const t = String(body.t ?? ""), n = Math.floor(Number(body.n));
    let text = "";
    this.ctx.storage.transactionSync(() => {
      const r = this.row(tg);
      if (t === "coins" && n > 0) {
        const take = Math.min(n, Number(r.bal));
        if (!take) return;
        this.sql.exec("UPDATE players SET bal = bal - ? WHERE tg_id = ?", take, tg);
        this.elog(tg, "admin", -take, `\u0421\u043F\u0438\u0441\u0430\u043D\u043E \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0435\u0439 (${byNick}) \xB7 ${reason}`);
        text = `${take} Clutch Coins`;
      } else if (t === "spins" && n > 0) {
        const take = Math.min(n, Number(r.spins));
        if (!take) return;
        this.sql.exec("UPDATE players SET spins = spins - ? WHERE tg_id = ?", take, tg);
        text = `${take} \u043F\u043E\u043F\u044B\u0442. \u0440\u0443\u043B\u0435\u0442\u043A\u0438`;
      } else if (t === "case" && n > 0) {
        const ci = Math.floor(Number(body.ci));
        if (!C.cases[ci]) return;
        const have = this.keysOf(r)[ci], take = Math.min(n, have);
        if (!take) return;
        for (let k = 0; k < take; k++) this.useKey(tg, ci);
        text = `\u041A\u0435\u0439\u0441 ${C.cases[ci][1]} \xD7${take}`;
      } else if (t === "item") {
        const it = this.sql.exec("SELECT * FROM items WHERE id = ? AND tg_id = ? AND status IN ('own', 'pending')", Math.floor(Number(body.id)), tg).toArray()[0];
        if (!it) return;
        this.sql.exec("UPDATE items SET status = 'revoked', done_at = ?, done_by = ? WHERE id = ?", Date.now(), byNick, Number(it.id));
        text = itemName(String(it.kind), Number(it.idx));
      } else if (t in VOUCHERS && n > 0) {
        const v = this.vouchOf(r), k = VOUCHERS[t], take = Math.min(n, v[k] || 0);
        if (!take) return;
        v[k] = (v[k] || 0) - take;
        this.sql.exec("UPDATE players SET vouch = ? WHERE tg_id = ?", JSON.stringify(v), tg);
        text = `${rewardText({ t, n: take })} (\u043A\u0443\u043F\u043E\u043D)`;
      } else if (t === "nc") {
        this.sql.exec("UPDATE players SET nc_until = 0 WHERE tg_id = ?", tg);
        text = "\u0426\u0432\u0435\u0442\u043D\u043E\u0439 \u043D\u0438\u043A";
      }
      if (!text) return;
      if (t !== "coins") this.elog(tg, "admin", 0, `\u0417\u0430\u0431\u0440\u0430\u043D\u043E \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0435\u0439 (${byNick}): ${text} \xB7 ${reason}`);
      this.logAction(by, byNick, "take", tg, `${text} \xB7 ${reason}`);
      this.sql.exec("INSERT INTO notifs (tg_id, kind, title, body, at) VALUES (?, ?, ?, ?, ?)", tg, "shop", `\u0410\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F \u0437\u0430\u0431\u0440\u0430\u043B\u0430: ${text}`, `\u041F\u0440\u0438\u0447\u0438\u043D\u0430: ${reason}`, Date.now());
    });
    return text ? { ok: true, text } : { ok: false, error: "nothing" };
  }
  /* ---------- statistics for the admin panel ---------- */
  async adminStats(days) {
    const n = Math.max(1, Math.min(90, Math.floor(days) || 7));
    const one = /* @__PURE__ */ __name((q2, ...a) => Number(this.sql.exec(q2, ...a).one().n ?? 0), "one");
    const dayStart = /* @__PURE__ */ __name((ts) => Date.parse(mskDay(ts) + "T00:00:00+03:00"), "dayStart");
    const today = dayStart(Date.now());
    const series = [];
    for (let i = n - 1; i >= 0; i--) {
      const from2 = today - i * 864e5, to = from2 + 864e5, day2 = mskDay(from2);
      series.push({
        day: day2,
        regs: one("SELECT COUNT(*) AS n FROM players WHERE created_at >= ? AND created_at < ?", from2, to),
        active: one("SELECT COUNT(*) AS n FROM activity WHERE day = ?", day2),
        matches: one("SELECT COUNT(DISTINCT match_id) AS n FROM elo_log WHERE created_at >= ? AND created_at < ?", from2, to),
        stars: one("SELECT COALESCE(SUM(stars), 0) AS n FROM orders WHERE status = 'done' AND paid_at >= ? AND paid_at < ?", from2, to),
        coinsIn: one("SELECT COALESCE(SUM(coins), 0) AS n FROM econ_log WHERE coins > 0 AND at >= ? AND at < ?", from2, to),
        coinsOut: -one("SELECT COALESCE(SUM(coins), 0) AS n FROM econ_log WHERE coins < 0 AND at >= ? AND at < ?", from2, to),
        cases: one("SELECT COUNT(*) AS n FROM econ_log WHERE kind = 'case' AND at >= ? AND at < ?", from2, to),
        promo: one("SELECT COUNT(*) AS n FROM promo_uses WHERE at >= ? AND at < ?", from2, to)
      });
    }
    const from = today - (n - 1) * 864e5, prevFrom = from - n * 864e5;
    return {
      days: n,
      series,
      totals: {
        players: one("SELECT COUNT(*) AS n FROM players"),
        botUsers: one("SELECT COUNT(*) AS n FROM bot_users"),
        online: one("SELECT COUNT(*) AS n FROM players WHERE seen_at > ?", Date.now() - ONLINE_MS),
        ranked: one("SELECT COUNT(*) AS n FROM players WHERE played >= 10"),
        coins: one("SELECT COALESCE(SUM(bal), 0) AS n FROM players"),
        withdrawals: one("SELECT COUNT(*) AS n FROM items WHERE kind = 'skin' AND status = 'pending'"),
        starsAll: one("SELECT COALESCE(SUM(stars), 0) AS n FROM orders WHERE status = 'done'"),
        matchesAll: one("SELECT COUNT(*) AS n FROM matches WHERE status = 'done'"),
        promosOn: this.sql.exec("SELECT * FROM promos WHERE active = 1").toArray().filter((r) => this.promoRow(r).status === "on").length
      },
      prev: {
        regs: one("SELECT COUNT(*) AS n FROM players WHERE created_at >= ? AND created_at < ?", prevFrom, from),
        matches: one("SELECT COUNT(DISTINCT match_id) AS n FROM elo_log WHERE created_at >= ? AND created_at < ?", prevFrom, from),
        stars: one("SELECT COALESCE(SUM(stars), 0) AS n FROM orders WHERE status = 'done' AND paid_at >= ? AND paid_at < ?", prevFrom, from),
        active: one("SELECT COUNT(DISTINCT tg_id) AS n FROM activity WHERE day >= ? AND day < ?", mskDay(prevFrom), mskDay(from))
      },
      activeAll: one("SELECT COUNT(DISTINCT tg_id) AS n FROM activity WHERE day >= ?", mskDay(from)),
      topCoins: this.sql.exec("SELECT tg_id, nick, bal FROM players ORDER BY bal DESC LIMIT 5").toArray().map((x) => ({ id: Number(x.tg_id), nick: String(x.nick), n: Number(x.bal) }))
    };
  }
  /** True only the first time a key is seen (one staff post per match and so on). */
  async once(key) {
    this.sql.exec("INSERT OR IGNORE INTO once_keys (k, at) VALUES (?, ?)", key, Date.now());
    return Number(this.sql.exec("SELECT changes() AS n").one().n) > 0;
  }
  /** Numbers for the daily and weekly report in the staff group. */
  async reportData(from, to, last) {
    const one = /* @__PURE__ */ __name((q2, ...a) => Number(this.sql.exec(q2, ...a).one().n ?? 0), "one");
    return {
      regs: one("SELECT COUNT(*) AS n FROM players WHERE created_at >= ? AND created_at < ?", from, to),
      matches: one("SELECT COUNT(DISTINCT match_id) AS n FROM elo_log WHERE created_at >= ? AND created_at < ?", from, to),
      orders: one("SELECT COUNT(*) AS n FROM orders WHERE status = 'done' AND paid_at >= ? AND paid_at < ?", from, to),
      stars: one("SELECT COALESCE(SUM(stars), 0) AS n FROM orders WHERE status = 'done' AND paid_at >= ? AND paid_at < ?", from, to),
      players: one("SELECT COUNT(*) AS n FROM players"),
      total: one("SELECT COUNT(*) AS n FROM matches WHERE status = 'done'"),
      recent: this.sql.exec("SELECT nick, created_at FROM players WHERE created_at >= ? AND created_at < ? ORDER BY created_at DESC LIMIT ?", from, to, last).toArray().map((r) => ({ nick: String(r.nick), at: Number(r.created_at) }))
    };
  }
  async unpunish(by, byNick, id, owner = false) {
    const r = this.sql.exec("SELECT * FROM punishments WHERE id = ?", id).toArray()[0];
    if (!r || r.lifted_at != null) return { ok: false, error: "no_punishment" };
    if (Number(r.tg_id) === by && !owner) return { ok: false, error: "self" };
    this.sql.exec("UPDATE punishments SET lifted_at = ?, lifted_by = ? WHERE id = ?", Date.now(), byNick, id);
    if (r.type === "ban") {
      this.banMap = null;
      this.liveBroadcast();
      const c = this.checkRows("c.ban_id = ? AND c.st != 'done'", id)[0];
      if (c) await this.checkDone(c.id, [c.st], "void", by, byNick);
    }
    this.logAction(by, byNick, "unpunish", Number(r.tg_id), `${r.type} #${id}`);
    return { ok: true, p: this.punRow(this.sql.exec("SELECT * FROM punishments WHERE id = ?", id).one()) };
  }
  /** Punishments that still act now (warns always count, they have no end). */
  /* ---------- limits against spam and floods (guard.ts) ---------- */
  cool = new Cool();
  /** Every POST of a player: is he banned, and how long he has to wait (ms, 0 = go on). */
  async gate(tg, route) {
    const wait = this.cool.take(tg, ruleOf(route));
    if (wait) {
      this.refused(tg, route);
      return { ban: false, wait };
    }
    return { ban: !!(await this.activePunish(tg)).ban, wait: 0 };
  }
  /** Counts a refusal; a flood is told to the staff, once in six hours about one player. */
  refused(tg, what) {
    if (!this.cool.refused(tg)) return;
    console.warn("flood", tg, what);
    this.ctx.waitUntil((async () => {
      if (!await this.once(`flood:${tg}:${Math.floor(Date.now() / 216e5)}`)) return;
      const r = this.row(tg);
      await staffSend(this.env, this, "logs", `\u{1F6A8} <b>\u041F\u043E\u0445\u043E\u0436\u0435 \u043D\u0430 \u0441\u043F\u0430\u043C-\u0441\u043A\u0440\u0438\u043F\u0442</b>
${r ? `\u0418\u0433\u0440\u043E\u043A <b>${escHtml(String(r.nick))}</b>, ` : ""}Telegram ID <code>${tg}</code>
\u0417\u0430 \u043C\u0438\u043D\u0443\u0442\u0443 \u0431\u043E\u043B\u044C\u0448\u0435 ${FLOOD} \u043B\u0438\u0448\u043D\u0438\u0445 \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u0432 \u043F\u043E\u0434\u0440\u044F\u0434 (${escHtml(what)}). \u0421\u0435\u0440\u0432\u0435\u0440 \u0438\u0445 \u043D\u0435 \u043F\u0440\u043E\u043F\u0443\u0441\u043A\u0430\u0435\u0442. \u0415\u0441\u043B\u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0441\u044F, \u0437\u0430\u0431\u0430\u043D\u044C \u0432 \u0430\u0434\u043C\u0438\u043D-\u043F\u0430\u043D\u0435\u043B\u0438.`);
    })().catch((e) => console.error("flood note", String(e))));
  }
  /** What others see (avatars, banners): 0 = go on, otherwise ms to wait; -1 = enough for today. Counted by turnDone after a success. */
  turnWait(k, day2, now = Date.now()) {
    const x = this.sql.exec("SELECT day, n, at FROM turns WHERE k = ?", k).toArray()[0];
    if (!x) return 0;
    if (now - Number(x.at) < TURNS.gap) return Number(x.at) + TURNS.gap - now;
    return String(x.day) === mskDay(now) && Number(x.n) >= day2 ? -1 : 0;
  }
  turnDone(k, now = Date.now()) {
    const d = mskDay(now);
    this.sql.exec("INSERT INTO turns (k, day, n, at) VALUES (?, ?, 1, ?) ON CONFLICT(k) DO UPDATE SET n = CASE WHEN day = excluded.day THEN n + 1 ELSE 1 END, day = excluded.day, at = excluded.at", k, d, now);
  }
  async activePunish(tgId) {
    const now = Date.now();
    const act = this.sql.exec("SELECT * FROM punishments WHERE tg_id = ? AND lifted_at IS NULL AND (until IS NULL OR until > ?) ORDER BY id DESC", tgId, now).toArray().map((r) => this.punRow(r));
    const last = /* @__PURE__ */ __name((type) => act.filter((p) => p.type === type).sort((a, b) => (b.until ?? Infinity) - (a.until ?? Infinity) || b.id - a.id)[0] ?? null, "last");
    return { ban: last("ban"), mm: last("mm"), warns: act.filter((p) => p.type === "warn").length, qw: act.filter((p) => p.type === "qwarn").length };
  }
  async punishList(tgId) {
    return this.sql.exec("SELECT * FROM punishments WHERE tg_id = ? ORDER BY id DESC LIMIT 30", tgId).toArray().map((r) => this.punRow(r));
  }
  async activeBans() {
    return this.sql.exec(`SELECT p.*, pl.nick FROM punishments p LEFT JOIN players pl ON pl.tg_id = p.tg_id
      WHERE p.lifted_at IS NULL AND p.type IN ('ban', 'mm') AND (p.until IS NULL OR p.until > ?) ORDER BY p.id DESC LIMIT 100`, Date.now()).toArray().map((r) => ({ ...this.punRow(r), nick: String(r.nick ?? r.tg_id) }));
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
    const open = Number(this.sql.exec("SELECT COUNT(*) AS n FROM tickets WHERE tg_id = ? AND status = 'open' AND auto = 0", tgId).one().n);
    if (open >= TICKETS_OPEN) return { ok: false, error: "too_many_tickets" };
    const now = Date.now();
    this.sql.exec("INSERT INTO tickets (tg_id, topic, match_id, status, at, updated) VALUES (?, ?, ?, 'open', ?, ?)", tgId, topic, matchId, now, now);
    const id = Number(this.sql.exec("SELECT last_insert_rowid() AS id").one().id);
    this.sql.exec("INSERT INTO ticket_msgs (ticket_id, tg_id, staff, text, at) VALUES (?, ?, 0, ?, ?)", id, tgId, text, now);
    return { ok: true, id };
  }
  /** The player writes on in an own ticket: it waits for the staff again (a closed one opens for a week). */
  async ticketSay(tgId, id, text) {
    const t = this.sql.exec("SELECT * FROM tickets WHERE id = ? AND tg_id = ?", id, tgId).toArray()[0], now = Date.now();
    if (!t) return { ok: false, error: "no_ticket" };
    if (t.status === "closed" && now - Number(t.updated) > 7 * DAY) return { ok: false, error: "ticket_old" };
    let run = 0;
    for (const m of this.sql.exec("SELECT staff FROM ticket_msgs WHERE ticket_id = ? ORDER BY id DESC LIMIT 6", id).toArray()) {
      if (Number(m.staff)) break;
      run++;
    }
    if (run >= 5) return { ok: false, error: "ticket_wait" };
    this.sql.exec("INSERT INTO ticket_msgs (ticket_id, tg_id, staff, text, at) VALUES (?, ?, 0, ?, ?)", id, tgId, text, now);
    this.sql.exec("UPDATE tickets SET status = 'open', updated = ? WHERE id = ?", now, id);
    return { ok: true };
  }
  async ticketClose(tgId, id) {
    const t = this.sql.exec("SELECT status FROM tickets WHERE id = ? AND tg_id = ?", id, tgId).toArray()[0];
    if (!t) return { ok: false, error: "no_ticket" };
    this.sql.exec("UPDATE tickets SET status = 'closed', updated = ? WHERE id = ?", Date.now(), id);
    return { ok: true };
  }
  ticketOut(r) {
    const msgs = this.sql.exec("SELECT m.*, p.nick FROM ticket_msgs m LEFT JOIN players p ON p.tg_id = m.tg_id WHERE ticket_id = ? ORDER BY m.id", Number(r.id)).toArray().map((m) => ({ staff: !!Number(m.staff), nick: String(m.nick ?? ""), text: String(m.text), at: Number(m.at) }));
    return { id: Number(r.id), tg: Number(r.tg_id), nick: String(r.nick ?? ""), topic: String(r.topic), match: r.match_id == null ? null : Number(r.match_id), status: String(r.status), at: Number(r.at), updated: Number(r.updated), msgs };
  }
  async myTickets(tgId) {
    return this.sql.exec("SELECT t.*, p.nick FROM tickets t LEFT JOIN players p ON p.tg_id = t.tg_id WHERE t.tg_id = ? ORDER BY t.updated DESC LIMIT 20", tgId).toArray().map((r) => this.ticketOut(r));
  }
  async staffTickets(status2) {
    const q2 = status2 === "all" ? "" : status2 === "closed" ? "WHERE t.status = 'closed'" : "WHERE t.status != 'closed'";
    return this.sql.exec(`SELECT t.*, p.nick FROM tickets t LEFT JOIN players p ON p.tg_id = t.tg_id ${q2} ORDER BY t.updated DESC LIMIT 40`).toArray().map((r) => this.ticketOut(r));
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
    const q2 = String(raw || "").normalize("NFKC").trim().replace(/^[#@]/, "").toLowerCase().slice(0, 32);
    const like = q2.replace(/[\\%_]/g, (c) => "\\" + c);
    const rows = q2 ? this.sql.exec(`SELECT p.*, r.role FROM players p LEFT JOIN roles r ON r.tg_id = p.tg_id
          WHERE CAST(p.tg_id AS TEXT) = ? OR p.gid_key LIKE ? ESCAPE '\\' OR p.nick_key LIKE ? ESCAPE '\\' OR LOWER(COALESCE(p.tg_username, '')) LIKE ? ESCAPE '\\'
          ORDER BY p.seen_at DESC LIMIT 30`, q2, like + "%", "%" + like + "%", like + "%").toArray() : this.sql.exec("SELECT p.*, r.role FROM players p LEFT JOIN roles r ON r.tg_id = p.tg_id ORDER BY p.seen_at DESC LIMIT 30").toArray();
    const now = Date.now();
    return rows.map((r) => {
      const act = this.sql.exec("SELECT type FROM punishments WHERE tg_id = ? AND lifted_at IS NULL AND type IN ('ban', 'mm') AND (until IS NULL OR until > ?)", Number(r.tg_id), now).toArray().map((x) => String(x.type));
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
    const [row2] = await this.adminFind(String(id));
    const m = this.memberOf(id), c = m ? this.clanBrief(m.clan) : null;
    return {
      ok: true,
      clan: c ? { id: c.id, name: c.name, tag: c.tag, lead: c.leader === id, av: !!c.av || c.bn >= 0 } : null,
      q: { on: qualOn(r), elo: Number(r.q_elo ?? 1e3), played: Number(r.q_played ?? 0), warns: this.activeWarns(id, "qwarn") },
      player: {
        ...row2,
        st: this.stOf(r),
        ab: this.abOf(id).id,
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
      check: this.checkNow(id),
      checks: this.checkRows("c.tg_id = ? AND c.st = 'done' AND c.verdict != 'void' ORDER BY c.id DESC LIMIT 5", id),
      reps: this.repSum(id),
      hist: this.hist(id)
    };
  }
  /** Gives or takes a status. days: 0 takes it away; QUAL and Premium add the days to a term that still runs; FPL has no term. */
  async setStatus(by, byNick, id, st, days, url = "") {
    const r = this.row(id);
    if (!r) return { ok: false, error: "no_player" };
    const now = Date.now();
    const has = st === "f" ? !!Number(r.st_fpl) : st === "v" ? !!Number(r.st_v) : st === "y" ? !!r.st_yt : st === "t" ? !!r.st_tt : Number((st === "q" ? r.st_ql : r.st_pr) ?? 0) > now;
    if (days ? has && (st === "f" || st === "v" || (st === "y" || st === "t") && String(st === "y" ? r.st_yt : r.st_tt) === url) : !has) return { ok: true, st: this.stOf(r), until: 0, same: true };
    let until = 0;
    if (st === "f") this.sql.exec("UPDATE players SET st_fpl = ? WHERE tg_id = ?", days ? now : 0, id);
    else if (st === "v") this.sql.exec("UPDATE players SET st_v = ? WHERE tg_id = ?", days ? now : 0, id);
    else if (st === "y" || st === "t") this.sql.exec(`UPDATE players SET ${st === "y" ? "st_yt" : "st_tt"} = ? WHERE tg_id = ?`, days ? url : null, id);
    else if (st === "q") {
      if (days) until = this.qualAdd(id, days);
      else this.sql.exec("UPDATE players SET st_ql = 0, ql_from = 0, ql_end = 0, ql_warn = 0 WHERE tg_id = ?", id);
    } else {
      until = days ? Math.max(now, Number(r.st_pr ?? 0)) + days * 864e5 : 0;
      this.sql.exec("UPDATE players SET st_pr = ? WHERE tg_id = ?", until, id);
      if (!(Number(r.st_pr ?? 0) > now && days)) this.sql.exec("UPDATE players SET pr_nc = NULL WHERE tg_id = ?", id);
    }
    this.logAction(by, byNick, days ? "status" : "unstatus", id, STATUS_NAME[st] + (until ? " \xB7 \u0434\u043E " + msk(until) : "") + (url ? " \xB7 " + url : ""));
    this.liveBroadcast();
    return { ok: true, st: this.stOf(this.row(id)), until };
  }
  async setElo(by, byNick, id, elo2, reason, lg = "") {
    const r = this.row(id);
    if (!r) return { ok: false, error: "no_player" };
    if (lg) {
      this.sql.exec("UPDATE players SET q_elo = ? WHERE tg_id = ?", elo2, id);
      this.logAction(by, byNick, "elo", id, `QUAL: ${r.q_elo} \u2192 ${elo2} \xB7 ${reason}`);
      return { ok: true, before: Number(r.q_elo) };
    }
    this.sql.exec("UPDATE players SET elo = ? WHERE tg_id = ?", elo2, id);
    this.achSync(id);
    this.achKick(id);
    this.logAction(by, byNick, "elo", id, `${r.elo} \u2192 ${elo2} \xB7 ${reason}`);
    return { ok: true, before: Number(r.elo) };
  }
  async recentMatches() {
    const list = this.sql.exec("SELECT * FROM matches ORDER BY created_at DESC LIMIT 60").toArray().map((r) => {
      const roster = JSON.parse(String(r.roster)), c = Number(r.cancelled ?? 0);
      return {
        id: Number(r.id),
        status: String(r.status) === "done" ? "done" : c === 1 ? "cancel" : c === 2 ? "void" : String(r.status),
        taker: String(r.taker_name ?? ""),
        map: String(r.map ?? ""),
        at: Number(r.created_at),
        players: roster.length,
        real: roster.filter((p) => p.tg).length,
        lg: String(r.lg ?? ""),
        url: String(r.status) === "done" ? "" : tgLink(String(r.chat), Number(r.topic)),
        wait: !!Number(r.fwait ?? 0)
      };
    });
    const more = this.sql.exec("SELECT * FROM mlog WHERE st IN ('cancel', 'noshot') AND id NOT IN (SELECT id FROM matches) ORDER BY id DESC LIMIT 30").toArray().map((r) => {
      const roster = JSON.parse(String(r.roster));
      return { id: Number(r.id), status: String(r.st), taker: "", map: String(r.map ?? ""), at: Number(r.at), players: roster.length, real: roster.filter((p) => p.tg).length, lg: String(r.lg ?? ""), url: "", wait: false };
    });
    return [...list, ...more].sort((a, b) => b.at - a.at).slice(0, 60);
  }
  async overview() {
    const one = /* @__PURE__ */ __name((q2, ...a) => Number(this.sql.exec(q2, ...a).one().n), "one");
    const day2 = Date.now() - 864e5;
    return {
      players: one("SELECT COUNT(*) AS n FROM players"),
      online: one("SELECT COUNT(*) AS n FROM players WHERE seen_at > ?", Date.now() - ONLINE_MS),
      newDay: one("SELECT COUNT(*) AS n FROM players WHERE created_at > ?", day2),
      botUsers: one("SELECT COUNT(*) AS n FROM bot_users"),
      matches: one("SELECT COUNT(*) AS n FROM matches"),
      matchesWait: one("SELECT COUNT(*) AS n FROM matches WHERE status != 'done' AND cancelled = 0"),
      tickets: one("SELECT COUNT(*) AS n FROM tickets WHERE status = 'open'"),
      bans: one("SELECT COUNT(*) AS n FROM punishments WHERE lifted_at IS NULL AND type IN ('ban', 'mm') AND (until IS NULL OR until > ?)", Date.now())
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
  /** The invited player finished their matches: coins for the one who invited them, once. */
  refPay(tg) {
    const r = this.row(tg);
    if (!r || r.ref_by == null || Number(r.ref_paid) || Number(r.played) + Number(r.q_played) < REF_MATCHES) return;
    const by = Number(r.ref_by);
    if (!this.row(by)) return;
    this.econEnsure(by);
    this.sql.exec("UPDATE players SET ref_paid = 1 WHERE tg_id = ?", tg);
    this.sql.exec("UPDATE players SET bal = bal + ? WHERE tg_id = ?", REF_COINS, by);
    this.elog(by, "ref", REF_COINS, `\u0417\u0430 \u0434\u0440\u0443\u0433\u0430 ${String(r.nick)}: \u0441\u044B\u0433\u0440\u0430\u043B ${REF_MATCHES} \u043C\u0430\u0442\u0447\u0435\u0439`);
    this.ctx.waitUntil((async () => {
      await this.notify(by, "shop", `+${REF_COINS} \u043C\u043E\u043D\u0435\u0442 \u0437\u0430 \u0434\u0440\u0443\u0433\u0430`, `${String(r.nick)} \u0441\u044B\u0433\u0440\u0430\u043B ${REF_MATCHES} \u043C\u0430\u0442\u0447\u0435\u0439. \u0421\u043F\u0430\u0441\u0438\u0431\u043E, \u0447\u0442\u043E \u0437\u043E\u0432\u0451\u0448\u044C \u0434\u0440\u0443\u0437\u0435\u0439!`);
      if (this.env.BOT_TOKEN && (await this.prefsOf(by)).ntfFriends)
        await dm(this.env.BOT_TOKEN, await appHost(this), by, `\u{1F381} <b>+${REF_COINS} Clutch Coins \u0437\u0430 \u0434\u0440\u0443\u0433\u0430</b>
${escHtml(String(r.nick))} \u0441\u044B\u0433\u0440\u0430\u043B ${REF_MATCHES} \u043C\u0430\u0442\u0447\u0435\u0439.`, { text: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch", icon: "game" });
    })().catch(() => void 0));
  }
  async refInfo(tgId) {
    return { coins: REF_COINS, matches: REF_MATCHES, invited: this.sql.exec("SELECT nick, played, created_at, ref_paid FROM players WHERE ref_by = ? ORDER BY created_at DESC LIMIT 50", tgId).toArray().map((r) => ({ nick: String(r.nick), played: Number(r.played), at: Number(r.created_at), paid: !!Number(r.ref_paid) })) };
  }
  /** One daily reward per calendar day (Moscow time). */
  async dailyClaim(tgId, today) {
    const r = this.row(tgId);
    if (!r) return { ok: false, error: "not_registered" };
    if (String(r.daily_at ?? "") === today) return { ok: false, error: "already" };
    this.sql.exec("UPDATE players SET daily_at = ? WHERE tg_id = ?", today, tgId);
    return { ok: true };
  }
  /* ---------- clans ---------- */
  clanSchema() {
    this.sql.exec(`CREATE TABLE IF NOT EXISTS clans (
      id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, name_key TEXT NOT NULL UNIQUE, tag TEXT NOT NULL, tag_key TEXT NOT NULL UNIQUE,
      leader INTEGER NOT NULL, descr TEXT NOT NULL DEFAULT '', avatar TEXT, av_ver INTEGER NOT NULL DEFAULT 0, slots INTEGER NOT NULL,
      open INTEGER NOT NULL DEFAULT 1, min_elo INTEGER NOT NULL DEFAULT 0, color TEXT NOT NULL DEFAULT '', colors TEXT NOT NULL DEFAULT '[]', created_at INTEGER NOT NULL)`);
    this.sql.exec("CREATE TABLE IF NOT EXISTS clan_members (tg_id INTEGER PRIMARY KEY, clan_id INTEGER NOT NULL, role TEXT NOT NULL, joined_at INTEGER NOT NULL)");
    this.sql.exec("CREATE INDEX IF NOT EXISTS clan_members_clan ON clan_members (clan_id)");
    this.sql.exec("CREATE TABLE IF NOT EXISTS clan_reqs (clan_id INTEGER NOT NULL, tg_id INTEGER NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (clan_id, tg_id))");
    const cols = new Set(this.sql.exec("PRAGMA table_info(clans)").toArray().map((c) => String(c.name)));
    if (!cols.has("bn")) this.sql.exec("ALTER TABLE clans ADD COLUMN bn INTEGER NOT NULL DEFAULT -1");
    this.sql.exec("UPDATE clans SET bn = -1 WHERE bn >= 0 AND bn < ?", AB);
    if (!cols.has("code")) this.sql.exec("ALTER TABLE clans ADD COLUMN code TEXT");
    this.sql.exec("CREATE TABLE IF NOT EXISTS clan_invs (clan_id INTEGER NOT NULL, tg_id INTEGER NOT NULL, by_id INTEGER NOT NULL, st TEXT NOT NULL DEFAULT 'w', at INTEGER NOT NULL, PRIMARY KEY (clan_id, tg_id))");
    this.sql.exec("CREATE INDEX IF NOT EXISTS clan_invs_tg ON clan_invs (tg_id)");
  }
  /** Every clan with its members' ELO sum, best first (the clan top). */
  clanRows() {
    return this.sql.exec(`SELECT c.id, c.name, c.tag, c.color, c.av_ver, c.slots, c.open, c.min_elo, c.leader, c.bn,
        COUNT(m.tg_id) AS n, COALESCE(SUM(p.elo), 0) AS s, MAX(CASE WHEN p.tg_id = c.leader THEN p.st_pr ELSE 0 END) AS st_pr
      FROM clans c LEFT JOIN clan_members m ON m.clan_id = c.id LEFT JOIN players p ON p.tg_id = m.tg_id
      GROUP BY c.id ORDER BY s DESC, c.id ASC`).toArray().map((r, i) => ({
      id: Number(r.id),
      name: String(r.name),
      tag: String(r.tag),
      color: String(r.color ?? ""),
      av: Number(r.av_ver ?? 0),
      members: Number(r.n),
      slots: Number(r.slots),
      elo: Number(r.s),
      open: !!Number(r.open),
      minElo: Number(r.min_elo),
      rank: i + 1,
      leader: Number(r.leader),
      bn: Number(r.bn ?? -1),
      mv: premOn(r)
    }));
  }
  clanBrief(id) {
    return this.clanRows().find((c) => c.id === id) ?? null;
  }
  memberOf(tg) {
    const r = this.sql.exec("SELECT clan_id, role FROM clan_members WHERE tg_id = ?", tg).toArray()[0];
    return r ? { clan: Number(r.clan_id), role: String(r.role) } : null;
  }
  /** Tag and colour of each player's clan (lists of players). */
  clanTags(ids) {
    const out = /* @__PURE__ */ new Map();
    if (!ids.length) return out;
    for (const part of chunks(ids)) this.sql.exec(`SELECT m.tg_id, c.tag, c.color FROM clan_members m JOIN clans c ON c.id = m.clan_id WHERE m.tg_id IN (${part.map(() => "?").join(",")})`, ...part).toArray().forEach((r) => out.set(Number(r.tg_id), { t: String(r.tag), c: String(r.color ?? "") }));
    return out;
  }
  /** Clan tags of players, for cards and captions: { tgId: { t: tag, c: colour id } }. */
  async clanTagMap(ids) {
    const out = {};
    this.clanTags(ids.filter((x) => Number.isSafeInteger(x))).forEach((v, k) => {
      out[k] = v;
    });
    return out;
  }
  /** My clan for the profile: the clan, my role, how many requests wait (leader and deputies), where I asked to join, who calls me. */
  myClan(tg) {
    const m = this.memberOf(tg);
    const asked = this.sql.exec("SELECT clan_id FROM clan_reqs WHERE tg_id = ?", tg).toArray().map((r) => Number(r.clan_id));
    if (!m) return { clan: null, role: "", reqs: 0, asked, invs: this.clanInvs(tg) };
    const reqs = clanHelps(m.role) ? Number(this.sql.exec("SELECT COUNT(*) AS n FROM clan_reqs WHERE clan_id = ?", m.clan).one().n) : 0;
    return { clan: this.clanBrief(m.clan), role: m.role, reqs, asked, invs: [] };
  }
  /* invitations: from the page of a player (leader, deputies) or by the clan's link; both let in past the requests and the minimum ELO */
  clanInvs(tg) {
    const L = this.sql.exec("SELECT i.clan_id, i.by_id, p.nick FROM clan_invs i LEFT JOIN players p ON p.tg_id = i.by_id WHERE i.tg_id = ? AND i.st = 'w' AND i.at > ? ORDER BY i.at DESC LIMIT 10", tg, Date.now() - CLAN.invDays * DAY).toArray();
    if (!L.length) return [];
    const all = this.clanRows();
    return L.flatMap((x) => {
      const c = all.find((y) => y.id === Number(x.clan_id));
      return c ? [{ id: c.id, name: c.name, tag: c.tag, color: c.color, av: c.av, bn: c.bn, members: c.members, slots: c.slots, elo: c.elo, rank: c.rank, by: x.nick == null ? "" : String(x.nick) }] : [];
    });
  }
  clanInvited(clan, tg) {
    return this.sql.exec("SELECT 1 FROM clan_invs WHERE clan_id = ? AND tg_id = ? AND st = 'w' AND at > ?", clan, tg, Date.now() - CLAN.invDays * DAY).toArray().length > 0;
  }
  /** The leader and the deputies hear about requests and newcomers. */
  async clanTell(clan, title, text, but = 0) {
    for (const r of this.sql.exec("SELECT tg_id FROM clan_members WHERE clan_id = ? AND role IN ('leader', 'deputy') AND tg_id != ?", clan, but).toArray()) {
      await this.notify(Number(r.tg_id), "clan", title, text);
      this.liveTell(Number(r.tg_id));
    }
  }
  /** Puts a player into the clan: requests and invitations of his are over. */
  clanAdd(clan, tg) {
    this.sql.exec("INSERT INTO clan_members (tg_id, clan_id, role, joined_at) VALUES (?, ?, 'member', ?)", tg, clan, Date.now());
    this.sql.exec("DELETE FROM clan_reqs WHERE tg_id = ?", tg);
    this.sql.exec("DELETE FROM clan_invs WHERE tg_id = ?", tg);
    this.achKick(tg);
  }
  /** Everything a clan leaves behind. */
  clanWipe(id) {
    this.ctx.storage.transactionSync(() => {
      for (const q2 of ["DELETE FROM clan_members WHERE clan_id = ?", "DELETE FROM clan_reqs WHERE clan_id = ?", "DELETE FROM clan_invs WHERE clan_id = ?", "DELETE FROM clans WHERE id = ?"]) this.sql.exec(q2, id);
      for (const q2 of ["DELETE FROM abanners WHERE tg_id = ?", "DELETE FROM ab_meta WHERE tg_id = ?"]) this.sql.exec(q2, -id);
    });
  }
  async clanInvite(user, key) {
    const m = this.memberOf(user.id);
    if (!m || !clanHelps(m.role)) return { ok: false, error: "not_helper" };
    const tg = this.targetOf(key), who2 = tg ? this.row(tg) : null, b = this.clanBrief(m.clan), now = Date.now();
    if (!tg || !who2 || tg === user.id) return { ok: false, error: "no_player" };
    const tm = this.memberOf(tg);
    if (tm) return { ok: false, error: tm.clan === b.id ? "in_this_clan" : "in_other_clan" };
    if (this.blockedBy(tg, user.id)) return { ok: false, error: "inv_closed" };
    if (b.members >= b.slots) return { ok: false, error: "clan_full" };
    const nick = String(this.row(user.id)?.nick ?? ""), name2 = `[${b.tag}] ${b.name}`;
    if (this.sql.exec("SELECT 1 FROM clan_reqs WHERE clan_id = ? AND tg_id = ?", b.id, tg).toArray().length) {
      this.clanAdd(b.id, tg);
      await this.notify(tg, "clan", "\u0422\u044B \u0432 \u043A\u043B\u0430\u043D\u0435", `\u0422\u0435\u0431\u044F \u043F\u0440\u0438\u043D\u044F\u043B\u0438 \u0432 ${name2}.`);
      this.liveTell(tg);
      return { ok: true, joined: true, tell: null };
    }
    const old = this.sql.exec("SELECT st, at FROM clan_invs WHERE clan_id = ? AND tg_id = ?", b.id, tg).toArray()[0];
    if (old && String(old.st) === "w" && Number(old.at) > now - CLAN.invDays * DAY) return { ok: false, error: "inv_waits" };
    if (old && String(old.st) === "n" && Number(old.at) > now - CLAN.invAgain) return { ok: false, error: "inv_refused" };
    if (Number(this.sql.exec("SELECT COUNT(*) AS n FROM clan_invs WHERE clan_id = ? AND by_id > 0 AND at > ?", b.id, now - DAY).one().n) >= CLAN.invPerDay) return { ok: false, error: "inv_day" };
    this.sql.exec("INSERT INTO clan_invs (clan_id, tg_id, by_id, st, at) VALUES (?, ?, ?, 'w', ?) ON CONFLICT(clan_id, tg_id) DO UPDATE SET by_id = excluded.by_id, st = 'w', at = excluded.at", b.id, tg, user.id, now);
    await this.notify(tg, "clan", "\u0422\u0435\u0431\u044F \u0437\u043E\u0432\u0443\u0442 \u0432 \u043A\u043B\u0430\u043D", `${nick} \u0437\u043E\u0432\u0451\u0442 \u0442\u0435\u0431\u044F \u0432 ${name2}. \u041E\u0442\u0432\u0435\u0442\u0438\u0442\u044C \u043C\u043E\u0436\u043D\u043E \u0432 \u0440\u0430\u0437\u0434\u0435\u043B\u0435 \xAB\u041A\u043B\u0430\u043D\xBB.`);
    this.liveTell(tg);
    return { ok: true, joined: false, tell: (await this.prefsOf(tg)).ntfFriends ? { tg, by: nick, clan: b } : null };
  }
  /** The invited player answers: in the app or under the bot's message. */
  async clanAnswer(tg, id, yes) {
    const cid = Number(id), b = Number.isSafeInteger(cid) ? this.clanBrief(cid) : null, r = this.row(tg);
    if (!r) return { ok: false, error: "not_registered" };
    if (!b) return { ok: false, error: "no_clan" };
    const name2 = `[${b.tag}] ${b.name}`, m = this.memberOf(tg);
    if (yes && m) return m.clan === b.id ? { ok: true, clan: name2 } : { ok: false, error: "in_clan" };
    if (!this.clanInvited(b.id, tg)) return { ok: false, error: "no_inv" };
    if (!yes) {
      this.sql.exec("UPDATE clan_invs SET st = 'n', at = ? WHERE clan_id = ? AND tg_id = ?", Date.now(), b.id, tg);
      return { ok: true, clan: name2 };
    }
    if (b.members >= b.slots) return { ok: false, error: "clan_full" };
    this.clanAdd(b.id, tg);
    await this.clanTell(b.id, "\u041D\u043E\u0432\u044B\u0439 \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A \u043A\u043B\u0430\u043D\u0430", `${String(r.nick)} \u0432\u0441\u0442\u0443\u043F\u0438\u043B \u0432 ${name2} \u043F\u043E \u043F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u044E.`);
    this.liveTell(tg);
    return { ok: true, clan: name2 };
  }
  /** The code of the clan's link; reset = a new one, the old link stops working. */
  async clanLink(tg, reset) {
    const m = this.memberOf(tg);
    if (!m || !clanHelps(m.role)) return { ok: false, error: "not_helper" };
    let code = String(this.sql.exec("SELECT code FROM clans WHERE id = ?", m.clan).one().code ?? "");
    if (!code || reset) {
      code = clanCode();
      this.sql.exec("UPDATE clans SET code = ? WHERE id = ?", code, m.clan);
    }
    return { ok: true, code };
  }
  /** Somebody opened the clan's link in the bot: an invitation waits for him, also before he has registered. */
  async clanByCode(tg, code) {
    const c = this.sql.exec("SELECT id FROM clans WHERE code = ?", code).toArray()[0], b = c ? this.clanBrief(Number(c.id)) : null;
    if (!b) return { ok: false, error: "bad_link" };
    const m = this.memberOf(tg);
    if (m) return { ok: false, error: m.clan === b.id ? "in_this_clan" : "in_clan" };
    if (b.members >= b.slots) return { ok: false, error: "clan_full" };
    this.sql.exec("INSERT INTO clan_invs (clan_id, tg_id, by_id, st, at) VALUES (?, ?, 0, 'w', ?) ON CONFLICT(clan_id, tg_id) DO UPDATE SET st = 'w', at = excluded.at", b.id, tg, Date.now());
    this.liveTell(tg);
    return { ok: true, clan: b, reg: !!this.row(tg) };
  }
  /** What every member has won for the clan since Monday (МСК), counted from the day he joined. Calibration: matches, no ELO. */
  clanWork(clan) {
    const from = weekStart(Date.now()), out = {}, cal = /* @__PURE__ */ new Map();
    for (const x of this.sql.exec("SELECT m.tg_id, (SELECT MAX(l.created_at) FROM elo_log l WHERE l.tg_id = m.tg_id) AS last FROM clan_members m WHERE m.clan_id = ?", clan).toArray()) out["u" + Number(x.tg_id)] = { d: 0, n: 0, w: 0, last: Number(x.last ?? 0) };
    for (const x of this.sql.exec("SELECT l.tg_id, l.match_id, l.win, l.before, l.after, l.lg FROM clan_members m JOIN elo_log l ON l.tg_id = m.tg_id WHERE m.clan_id = ? AND l.created_at >= ? AND l.created_at >= m.joined_at", clan, from).toArray()) {
      const tg = Number(x.tg_id), w = out["u" + tg];
      w.n++;
      w.w += Number(x.win);
      const lg = x.lg === "q" ? "q" : "", ck = tg + ":" + lg;
      if (!cal.has(ck)) cal.set(ck, this.calSet(tg, lg));
      if (cal.get(ck).has(Number(x.match_id))) continue;
      w.d += Number(x.after) - Number(x.before);
    }
    return out;
  }
  async clanList(tg, q2) {
    const s = typeof q2 === "string" ? clanKey(q2.trim()).slice(0, 20) : "";
    let list = this.clanRows();
    if (s) list = list.filter((c) => clanKey(c.name).includes(s) || clanKey(c.tag).includes(s));
    return { ok: true, list: list.slice(0, 100), cfg: CLAN, mine: this.myClan(tg) };
  }
  async clanGet(tg, id) {
    const cid = Number(id);
    const b = Number.isSafeInteger(cid) ? this.clanBrief(cid) : null;
    if (!b) return { ok: false, error: "no_clan" };
    const r = this.sql.exec("SELECT descr, colors FROM clans WHERE id = ?", cid).one();
    let colors = [];
    try {
      colors = JSON.parse(String(r.colors ?? "[]"));
    } catch {
      colors = [];
    }
    const mem = this.sql.exec("SELECT tg_id, role, joined_at FROM clan_members WHERE clan_id = ?", cid).toArray();
    const info = new Map(mem.map((x) => [Number(x.tg_id), { role: String(x.role), joined: Number(x.joined_at) }]));
    const members = this.players([...info.keys()]).map((p) => ({ ...p, ...info.get(Number(p.key.slice(1))) })).sort((a, b2) => b2.elo - a.elo);
    const my = info.get(tg);
    const leader = my?.role === "leader";
    const reqs = clanHelps(my?.role) ? this.players(this.sql.exec("SELECT tg_id FROM clan_reqs WHERE clan_id = ? ORDER BY at", cid).toArray().map((x) => Number(x.tg_id))) : [];
    const asked = !!this.sql.exec("SELECT 1 FROM clan_reqs WHERE clan_id = ? AND tg_id = ?", cid, tg).toArray().length;
    return {
      ok: true,
      clan: { ...b, descr: String(r.descr ?? ""), colors: leader ? colors : [] },
      members,
      reqs,
      me: { role: my?.role ?? "", asked, inv: !my && this.clanInvited(cid, tg), key: "u" + tg },
      work: my ? this.clanWork(cid) : null,
      week: weekStart(Date.now()),
      cfg: CLAN,
      state: this.econState(tg) ?? void 0
    };
  }
  /** Takes coins for a clan action (inside a transaction). */
  clanPay(tg, price, detail) {
    this.econEnsure(tg);
    const r = this.row(tg);
    if (!r || Number(r.bal) < price) return false;
    if (price > 0) {
      this.sql.exec("UPDATE players SET bal = bal - ? WHERE tg_id = ?", price, tg);
      this.elog(tg, "clan", -price, detail);
    }
    return true;
  }
  async clanCreate(user, b) {
    const r = this.row(user.id);
    if (!r) return { ok: false, error: "not_registered" };
    if (this.memberOf(user.id)) return { ok: false, error: "in_clan" };
    const name2 = cleanClanName(b.name), tag2 = cleanTag(b.tag), color = cleanColor(b.color);
    if (!name2) return { ok: false, error: "bad_clan_name" };
    if (!tag2) return { ok: false, error: "bad_tag" };
    if (color === null) return { ok: false, error: "bad_color" };
    if (this.sql.exec("SELECT 1 FROM clans WHERE name_key = ?", clanKey(name2)).toArray().length) return { ok: false, error: "clan_name_taken" };
    if (this.sql.exec("SELECT 1 FROM clans WHERE tag_key = ?", clanKey(tag2)).toArray().length) return { ok: false, error: "tag_taken" };
    const price = CLAN.create + (color ? CLAN.color : 0);
    let id = 0, paid = false;
    this.ctx.storage.transactionSync(() => {
      if (!this.clanPay(user.id, price, `\u0421\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u043A\u043B\u0430\u043D\u0430 [${tag2}] ${name2}${color ? " \u0441 \u0446\u0432\u0435\u0442\u043D\u044B\u043C \u0442\u0435\u0433\u043E\u043C" : ""}`)) return;
      paid = true;
      const now = Date.now();
      id = Number(this.sql.exec(
        `INSERT INTO clans (name, name_key, tag, tag_key, leader, slots, color, colors, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING id`,
        name2,
        clanKey(name2),
        tag2,
        clanKey(tag2),
        user.id,
        CLAN.startSlots,
        color,
        JSON.stringify(color ? [color] : []),
        now
      ).one().id);
      this.sql.exec("INSERT INTO clan_members (tg_id, clan_id, role, joined_at) VALUES (?, ?, ?, ?)", user.id, id, "leader", now);
      this.sql.exec("DELETE FROM clan_reqs WHERE tg_id = ?", user.id);
      this.sql.exec("DELETE FROM clan_invs WHERE tg_id = ?", user.id);
    });
    if (paid) this.achKick(user.id);
    if (!paid) return { ok: false, error: "no_coins" };
    return { ok: true, id, state: this.econState(user.id) };
  }
  /** Open recruiting or an invitation: joins at once; closed: leaves a request for the leader and the deputies. */
  async clanJoin(user, id) {
    const r = this.row(user.id);
    if (!r) return { ok: false, error: "not_registered" };
    if (this.memberOf(user.id)) return { ok: false, error: "in_clan" };
    const b = this.clanBrief(Number(id));
    if (!b) return { ok: false, error: "no_clan" };
    const inv = this.clanInvited(b.id, user.id);
    if (!inv && Number(r.elo ?? 1e3) < b.minElo) return { ok: false, error: "low_elo" };
    if (b.members >= b.slots) return { ok: false, error: "clan_full" };
    const nick = String(r.nick);
    if (b.open || inv) {
      this.clanAdd(b.id, user.id);
      await this.clanTell(b.id, "\u041D\u043E\u0432\u044B\u0439 \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A \u043A\u043B\u0430\u043D\u0430", `${nick} \u0432\u0441\u0442\u0443\u043F\u0438\u043B \u0432 [${b.tag}] ${b.name}${inv ? " \u043F\u043E \u043F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u044E" : ""}.`);
      return { ok: true, joined: true };
    }
    if (this.sql.exec("SELECT 1 FROM clan_reqs WHERE clan_id = ? AND tg_id = ?", b.id, user.id).toArray().length) return { ok: true, joined: false };
    if (Number(this.sql.exec("SELECT COUNT(*) AS n FROM clan_reqs WHERE tg_id = ?", user.id).one().n) >= CLAN.maxReqs) return { ok: false, error: "too_many_reqs" };
    this.sql.exec("INSERT INTO clan_reqs (clan_id, tg_id, at) VALUES (?, ?, ?)", b.id, user.id, Date.now());
    await this.clanTell(b.id, "\u0417\u0430\u044F\u0432\u043A\u0430 \u0432 \u043A\u043B\u0430\u043D", `${nick} \u0445\u043E\u0447\u0435\u0442 \u0432\u0441\u0442\u0443\u043F\u0438\u0442\u044C \u0432 [${b.tag}] ${b.name}. \u041E\u0442\u0432\u0435\u0442\u044C \u0432 \u043A\u043B\u0430\u043D\u0435 \u2192 \xAB\u0417\u0430\u044F\u0432\u043A\u0438\xBB.`);
    return { ok: true, joined: false };
  }
  async clanUnask(user, id) {
    this.sql.exec("DELETE FROM clan_reqs WHERE clan_id = ? AND tg_id = ?", Number(id), user.id);
    return { ok: true };
  }
  async clanLeave(user) {
    const m = this.memberOf(user.id);
    if (!m) return { ok: false, error: "no_clan" };
    if (m.role === "leader") {
      const n = Number(this.sql.exec("SELECT COUNT(*) AS n FROM clan_members WHERE clan_id = ?", m.clan).one().n);
      if (n > 1) return { ok: false, error: "leader_leave" };
      return this.clanDelete(user);
    }
    const b = this.clanBrief(m.clan);
    this.sql.exec("DELETE FROM clan_members WHERE tg_id = ?", user.id);
    const nick = String(this.row(user.id)?.nick ?? "");
    if (b) await this.clanTell(b.id, "\u0423\u0447\u0430\u0441\u0442\u043D\u0438\u043A \u043F\u043E\u043A\u0438\u043D\u0443\u043B \u043A\u043B\u0430\u043D", `${nick} \u0432\u044B\u0448\u0435\u043B \u0438\u0437 [${b.tag}] ${b.name}.`);
    return { ok: true };
  }
  /** Actions on one player. The leader and the deputies: accept / decline a request. The leader alone: kick, a deputy (dep / undep), the leadership. */
  async clanMember(user, act, key) {
    const m = this.memberOf(user.id);
    if (!m || !clanHelps(m.role)) return { ok: false, error: "not_leader" };
    const tg = this.targetOf(key);
    const b = this.clanBrief(m.clan);
    if (!tg || tg === user.id) return { ok: false, error: "no_player" };
    const who2 = this.row(tg);
    if (!who2) return { ok: false, error: "no_player" };
    const tagName = `[${b.tag}] ${b.name}`;
    if (act === "accept" || act === "decline") {
      if (!this.sql.exec("SELECT 1 FROM clan_reqs WHERE clan_id = ? AND tg_id = ?", b.id, tg).toArray().length) return { ok: false, error: "no_req" };
      if (act === "decline") {
        this.sql.exec("DELETE FROM clan_reqs WHERE clan_id = ? AND tg_id = ?", b.id, tg);
        await this.notify(tg, "clan", "\u0417\u0430\u044F\u0432\u043A\u0430 \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0430", `\u041A\u043B\u0430\u043D ${tagName} \u043E\u0442\u043A\u043B\u043E\u043D\u0438\u043B \u0442\u0432\u043E\u044E \u0437\u0430\u044F\u0432\u043A\u0443.`);
        return { ok: true };
      }
      if (this.memberOf(tg)) {
        this.sql.exec("DELETE FROM clan_reqs WHERE tg_id = ?", tg);
        return { ok: false, error: "in_other_clan" };
      }
      if (b.members >= b.slots) return { ok: false, error: "clan_full" };
      this.clanAdd(b.id, tg);
      await this.notify(tg, "clan", "\u0422\u044B \u0432 \u043A\u043B\u0430\u043D\u0435", `\u0422\u0435\u0431\u044F \u043F\u0440\u0438\u043D\u044F\u043B\u0438 \u0432 ${tagName}.`);
      this.liveTell(tg);
      return { ok: true };
    }
    if (m.role !== "leader") return { ok: false, error: "not_leader" };
    const tm = this.memberOf(tg);
    if (!tm || tm.clan !== b.id) return { ok: false, error: "not_member" };
    if (act === "kick") {
      this.sql.exec("DELETE FROM clan_members WHERE tg_id = ?", tg);
      await this.notify(tg, "clan", "\u0422\u044B \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435 \u0432 \u043A\u043B\u0430\u043D\u0435", `\u041B\u0438\u0434\u0435\u0440 \u0438\u0441\u043A\u043B\u044E\u0447\u0438\u043B \u0442\u0435\u0431\u044F \u0438\u0437 ${tagName}.`);
      this.liveTell(tg);
      return { ok: true };
    }
    if (act === "dep" || act === "undep") {
      const on = act === "dep";
      if (tm.role === "deputy" === on) return { ok: false, error: "same" };
      if (on && Number(this.sql.exec("SELECT COUNT(*) AS n FROM clan_members WHERE clan_id = ? AND role = 'deputy'", b.id).one().n) >= CLAN.deputies) return { ok: false, error: "many_deputies" };
      this.sql.exec("UPDATE clan_members SET role = ? WHERE tg_id = ?", on ? "deputy" : "member", tg);
      await this.notify(tg, "clan", on ? "\u0422\u044B \u0437\u0430\u043C\u0435\u0441\u0442\u0438\u0442\u0435\u043B\u044C \u043B\u0438\u0434\u0435\u0440\u0430" : "\u0422\u044B \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435 \u0437\u0430\u043C\u0435\u0441\u0442\u0438\u0442\u0435\u043B\u044C", on ? `\u0422\u0435\u043F\u0435\u0440\u044C \u0442\u044B \u043C\u043E\u0436\u0435\u0448\u044C \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0442\u044C \u0437\u0430\u044F\u0432\u043A\u0438 \u0438 \u0437\u0432\u0430\u0442\u044C \u0438\u0433\u0440\u043E\u043A\u043E\u0432 \u0432 ${tagName}.` : `\u0412 \u043A\u043B\u0430\u043D\u0435 ${tagName} \u0442\u044B \u0441\u043D\u043E\u0432\u0430 \u043E\u0431\u044B\u0447\u043D\u044B\u0439 \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A.`);
      this.liveTell(tg);
      return { ok: true };
    }
    if (act === "lead") {
      this.ctx.storage.transactionSync(() => {
        this.sql.exec("UPDATE clan_members SET role = 'member' WHERE tg_id = ?", user.id);
        this.sql.exec("UPDATE clan_members SET role = 'leader' WHERE tg_id = ?", tg);
        this.sql.exec("UPDATE clans SET leader = ? WHERE id = ?", tg, b.id);
      });
      await this.notify(tg, "clan", "\u0422\u044B \u043B\u0438\u0434\u0435\u0440 \u043A\u043B\u0430\u043D\u0430", `\u0422\u0435\u0431\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u043B\u0438 \u043B\u0438\u0434\u0435\u0440\u0441\u0442\u0432\u043E \u0432 ${tagName}.`);
      this.liveTell(tg);
      return { ok: true };
    }
    return { ok: false, error: "bad_act" };
  }
  /** Leader changes one setting. Free: avatar, taking the banner off (the file comes to clanBanner), description, recruiting, minimum ELO, an owned tag colour.
   *  Paid: name, tag (CLAN.rename each), a new tag colour (CLAN.color), places (CLAN.slot each). */
  async clanSet(user, b) {
    const m = this.memberOf(user.id);
    if (!m || m.role !== "leader") return { ok: false, error: "not_leader" };
    const id = m.clan, c = this.sql.exec("SELECT name, tag, slots, colors FROM clans WHERE id = ?", id).one();
    const f = b.f, v = b.v;
    let err = "";
    const paid = /* @__PURE__ */ __name((price, detail, apply) => {
      this.ctx.storage.transactionSync(() => {
        if (!this.clanPay(user.id, price, detail)) {
          err = "no_coins";
          return;
        }
        apply();
      });
    }, "paid");
    if (f === "descr") {
      const d = cleanDescr(v);
      if (d === null) return { ok: false, error: "bad_descr" };
      this.sql.exec("UPDATE clans SET descr = ? WHERE id = ?", d, id);
    } else if (f === "open") this.sql.exec("UPDATE clans SET open = ? WHERE id = ?", v ? 1 : 0, id);
    else if (f === "minElo") {
      const n = Math.floor(Number(v));
      if (!Number.isFinite(n) || n < 0 || n > 5e3) return { ok: false, error: "bad_elo" };
      this.sql.exec("UPDATE clans SET min_elo = ? WHERE id = ?", n, id);
    } else if (f === "avatar") {
      if (v === "" || v == null) this.sql.exec("UPDATE clans SET avatar = NULL, av_ver = 0 WHERE id = ?", id);
      else {
        if (typeof v !== "string" || !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(v) || v.length > MAX_AVATAR) return { ok: false, error: "bad_avatar" };
        const w = this.turnWait("av:c" + id, TURNS.clanAvatar);
        if (w) return w < 0 ? { ok: false, error: "av_day" } : { ok: false, error: "cool", wait: secs(w) };
        this.turnDone("av:c" + id);
        this.sql.exec("UPDATE clans SET avatar = ?, av_ver = MAX(av_ver + 1, ?) WHERE id = ?", v, Math.floor(Date.now() / 1e3) - 179e7, id);
      }
    } else if (f === "bn") {
      if (Number(v) !== -1) return { ok: false, error: "bad_banner" };
      this.sql.exec("UPDATE clans SET bn = -1 WHERE id = ?", id);
      this.sql.exec("DELETE FROM abanners WHERE tg_id = ?", -id);
    } else if (f === "name") {
      const n = cleanClanName(v);
      if (!n) return { ok: false, error: "bad_clan_name" };
      if (n === String(c.name)) return { ok: false, error: "same" };
      if (this.sql.exec("SELECT 1 FROM clans WHERE name_key = ? AND id != ?", clanKey(n), id).toArray().length) return { ok: false, error: "clan_name_taken" };
      paid(CLAN.rename, `\u041A\u043B\u0430\u043D: \u043D\u043E\u0432\u043E\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \xAB${n}\xBB`, () => this.sql.exec("UPDATE clans SET name = ?, name_key = ? WHERE id = ?", n, clanKey(n), id));
    } else if (f === "tag") {
      const t = cleanTag(v);
      if (!t) return { ok: false, error: "bad_tag" };
      if (t === String(c.tag)) return { ok: false, error: "same" };
      if (this.sql.exec("SELECT 1 FROM clans WHERE tag_key = ? AND id != ?", clanKey(t), id).toArray().length) return { ok: false, error: "tag_taken" };
      paid(CLAN.rename, `\u041A\u043B\u0430\u043D: \u043D\u043E\u0432\u044B\u0439 \u0442\u0435\u0433 [${t}]`, () => this.sql.exec("UPDATE clans SET tag = ?, tag_key = ? WHERE id = ?", t, clanKey(t), id));
    } else if (f === "color") {
      const col = cleanColor(v);
      if (col === null) return { ok: false, error: "bad_color" };
      let owned = [];
      try {
        owned = JSON.parse(String(c.colors ?? "[]"));
      } catch {
        owned = [];
      }
      if (!col || owned.includes(col)) this.sql.exec("UPDATE clans SET color = ? WHERE id = ?", col, id);
      else paid(CLAN.color, `\u041A\u043B\u0430\u043D: \u0446\u0432\u0435\u0442 \u0442\u0435\u0433\u0430 \xAB${ncById(col)?.name ?? col}\xBB`, () => this.sql.exec("UPDATE clans SET color = ?, colors = ? WHERE id = ?", col, JSON.stringify([...owned, col]), id));
    } else if (f === "slots") {
      const n = Math.floor(Number(v)), cur = Number(c.slots);
      if (!Number.isFinite(n) || n < 1 || cur + n > CLAN.maxSlots) return { ok: false, error: "bad_slots" };
      paid(CLAN.slot * n, `\u041A\u043B\u0430\u043D: +${n} \u043C\u0435\u0441\u0442 (${cur + n})`, () => this.sql.exec("UPDATE clans SET slots = slots + ? WHERE id = ?", n, id));
    } else return { ok: false, error: "bad_field" };
    if (err) return { ok: false, error: err };
    return { ok: true, state: this.econState(user.id) };
  }
  async clanDelete(user) {
    const m = this.memberOf(user.id);
    if (!m || m.role !== "leader") return { ok: false, error: "not_leader" };
    const b = this.clanBrief(m.clan);
    const others = this.sql.exec("SELECT tg_id FROM clan_members WHERE clan_id = ? AND tg_id != ?", m.clan, user.id).toArray().map((r) => Number(r.tg_id));
    this.clanWipe(m.clan);
    for (const tg of others) await this.notify(tg, "clan", "\u041A\u043B\u0430\u043D \u0440\u0430\u0441\u043F\u0443\u0449\u0435\u043D", `\u041B\u0438\u0434\u0435\u0440 \u0440\u0430\u0441\u043F\u0443\u0441\u0442\u0438\u043B \u043A\u043B\u0430\u043D${b ? ` [${b.tag}] ${b.name}` : ""}.`);
    return { ok: true };
  }
  /** The clan's own banner: a picture for everybody, a GIF or a video while the leader has Premium (without it the others see the still picture: ClanBrief.mv). The file comes from the app like a player's one (abanner.ts). */
  async clanBanner(user, raw) {
    const m = this.memberOf(user.id), now = Date.now(), day2 = mskDay(now);
    if (!m || m.role !== "leader") return { ok: false, error: "not_leader" };
    const own3 = -m.clan, x = this.sql.exec("SELECT day, n, off_until FROM ab_meta WHERE tg_id = ?", own3).toArray()[0];
    if (x && Number(x.off_until) > now) return { ok: false, error: "ab_off" };
    const n = x && String(x.day) === day2 ? Number(x.n) : 0;
    if (n >= AB_DAY) return { ok: false, error: "ab_day" };
    const w = this.turnWait("bn:c" + m.clan, Infinity);
    if (w > 0) return { ok: false, error: "cool", wait: secs(w) };
    const f = readUpload(raw, 1);
    if (!f) return { ok: false, error: "bad_banner" };
    if (f.big.frames.length > 1 && !premOn(this.row(user.id))) return { ok: false, error: "no_prem" };
    this.turnDone("bn:c" + m.clan);
    const a = f.big, ms = a.frames.length > 1 ? a.ms : 0, buf = /* @__PURE__ */ __name((u) => u.buffer.slice(u.byteOffset, u.byteOffset + u.byteLength), "buf");
    let id = 0;
    this.ctx.storage.transactionSync(() => {
      this.sql.exec("DELETE FROM abanners WHERE tg_id = ?", own3);
      id = Number(this.sql.exec("INSERT INTO abanners (tg_id, data, still, mini, ms, at) VALUES (?, ?, ?, ?, ?, ?) RETURNING id", own3, buf(packOf(a)), buf(coverOf(a)), f.mini ? buf(packOf(f.mini)) : null, ms, now).one().id);
      this.sql.exec("INSERT INTO ab_meta (tg_id, day, n) VALUES (?, ?, 1) ON CONFLICT(tg_id) DO UPDATE SET day = excluded.day, n = ?", own3, day2, n + 1);
      this.sql.exec("UPDATE clans SET bn = ? WHERE id = ?", AB + id, m.clan);
    });
    const b = this.clanBrief(m.clan), job = { id, tg: own3, nick: `[${b.tag}] ${b.name}`, user: null, ms, again: false, by: { nick: String(this.row(user.id)?.nick ?? ""), tg: user.id, user: user.username ?? null } };
    this.sql.exec("DELETE FROM post_queue WHERE kind = 'banner' AND data LIKE ?", `%"tg":${own3},%`);
    if (await this.getSetting("staff_logs")) this.sql.exec("INSERT INTO post_queue (kind, data, key, at) VALUES (?, ?, NULL, ?)", "banner", JSON.stringify(job), now);
    await this.armAlarm();
    return { ok: true, id };
  }
  /** «Снять» under the picture in the staff's logs. ver = the version that was posted: a newer picture is not touched. */
  async clanAvOff(id, ver, byNick, by) {
    const b = this.clanBrief(id);
    if (!b || !b.av || b.av !== ver) return { ok: false, error: "no_avatar" };
    this.sql.exec("UPDATE clans SET avatar = NULL WHERE id = ?", id);
    this.sql.exec("UPDATE clans SET av_ver = 0 WHERE id = ?", id);
    const name2 = `[${b.tag}] ${b.name}`;
    this.logAction(by, byNick, "clan", null, `${name2}: \u0430\u0432\u0430\u0442\u0430\u0440\u043A\u0430 \u0441\u043D\u044F\u0442\u0430`);
    await this.notify(b.leader, "clan", `\u0410\u0432\u0430\u0442\u0430\u0440\u043A\u0430 \u043A\u043B\u0430\u043D\u0430 ${name2} \u0441\u043D\u044F\u0442\u0430`, "\u041D\u0430 \u043D\u0435\u0439 \u043D\u0435\u043B\u044C\u0437\u044F 18+, \u0440\u0435\u043A\u043B\u0430\u043C\u0443 \u0438 \u043E\u0441\u043A\u043E\u0440\u0431\u043B\u0435\u043D\u0438\u044F. \u041C\u043E\u0436\u0435\u0448\u044C \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0434\u0440\u0443\u0433\u0443\u044E.");
    this.liveTell(b.leader);
    return { ok: true, clan: name2 };
  }
  clanAvatar(id) {
    const r = this.sql.exec("SELECT avatar FROM clans WHERE id = ?", id).toArray()[0];
    return r && r.avatar ? String(r.avatar) : null;
  }
  /* ================= live parties and lobbies (src/live.ts) ================= */
  liveS;
  liveGet() {
    if (!this.liveS) {
      const r = this.sql.exec("SELECT v FROM live_kv WHERE k = 'state'").toArray()[0];
      try {
        this.liveS = r ? JSON.parse(String(r.v)) : newLive();
      } catch {
        this.liveS = newLive();
      }
    }
    return this.liveS;
  }
  liveSave() {
    this.sql.exec("INSERT OR REPLACE INTO live_kv (k, v) VALUES ('state', ?)", JSON.stringify(this.liveGet()));
    this.voiceSync();
  }
  async liveBotsOn() {
    return await this.getSetting("live_bots") === "1";
  }
  async liveBotsSet(on) {
    await this.setSetting("live_bots", on ? "1" : null);
    this.liveBroadcast();
  }
  /** Everything the app shows about one player of a lobby or a party. */
  livePeople(keys, qual = /* @__PURE__ */ new Set()) {
    const L = this.liveGet(), out = {};
    const ids = [...new Set(keys.filter((k) => !isBot(k)).map((k) => Number(k.slice(1))).filter((x) => Number.isSafeInteger(x)))];
    const avg = {}, Q = {};
    for (const part of chunks(ids)) for (const r of this.sql.exec(`SELECT tg_id, kills, played, base_played, q_elo, q_played, q_wins, q_kills, q_deaths FROM players WHERE tg_id IN (${part.map(() => "?").join(",")})`, ...part).toArray()) {
      const n = Number(r.q_played), sp = spOf(r);
      avg[Number(r.tg_id)] = sp ? (Number(r.kills) / sp).toFixed(1) : "\u2014";
      Q[Number(r.tg_id)] = { elo: n < CALIB_MATCHES ? START_ELO : Number(r.q_elo), played: n, kd: n ? kdOf(Number(r.q_kills), Number(r.q_deaths)) : "\u2014", avg: n ? (Number(r.q_kills) / n).toFixed(1) : "\u2014", wr: n ? Math.round(Number(r.q_wins) / n * 100) : 0 };
    }
    for (const p of this.players(ids)) {
      const tg = Number(p.key.slice(1));
      out[p.key] = { k: p.key, nick: p.nick, elo: p.elo, played: p.played, kd: p.kd, avg: avg[tg] ?? "\u2014", wr: p.sp ? Math.round(p.wins / p.sp * 100) : 0, ct: p.ct || "", cc: p.cc || "", nc: p.nc || "", vs: p.vs, yt: p.yt, tt: p.tt, av: p.av, fEq: p.fEq, bEq: p.bEq, on: this.liveOnline(tg), bot: false, q: Q[tg], ...qual.has(p.key) ? Q[tg] : {} };
    }
    for (const k of keys) if (isBot(k) && L.bots[k]) {
      const b = L.bots[k];
      out[k] = { k, nick: b.nick, elo: b.elo, played: b.played, kd: b.kd, avg: b.avg, wr: b.wr, ct: "BOT", cc: "", nc: "", av: false, fEq: b.fEq, bEq: b.bEq, on: true, bot: true };
    }
    return out;
  }
  /** The ban screen: average kills and winrate of each team on every map, from the registered matches of the players there. */
  mapStats(l) {
    const slug = /* @__PURE__ */ __name((s) => s.toLowerCase().replace(/\s+/g, ""), "slug");
    const of = /* @__PURE__ */ __name((team) => {
      const ids = team.filter((k) => !isBot(k)).map((k) => Number(k.slice(1))), out = /* @__PURE__ */ new Map();
      if (!ids.length) return out;
      for (const r of this.sql.exec(`SELECT m.map AS m, COUNT(*) AS n, SUM(l.win) AS w, SUM(l.k) AS k FROM elo_log l JOIN matches m ON m.id = l.match_id
        WHERE l.tg_id IN (${ids.map(() => "?").join(",")}) AND l.lg = ? AND m.map IS NOT NULL GROUP BY m.map`, ...ids, l.lg ?? "").toArray()) out.set(slug(String(r.m)), [Math.round(Number(r.k) / Number(r.n) * 10) / 10, Math.round(Number(r.w) / Number(r.n) * 100)]);
      return out;
    }, "of");
    const a = of(l.tA), b = of(l.tB);
    return MAPS2.map((m) => ({ a: a.get(slug(m)) ?? null, b: b.get(slug(m)) ?? null }));
  }
  liveOnline(tg) {
    return this.ctx.getWebSockets("u" + tg).length > 0;
  }
  /** What one player sees: the party, invites to them, the lobby list and their lobby. */
  liveSnap(tg, bots) {
    const L = this.liveGet(), me = "u" + tg, now = Date.now();
    const party = partyOf(L, me), lob = lobbyOf(L, me);
    const keys = /* @__PURE__ */ new Set([me]);
    party?.mem.forEach((k) => keys.add(k));
    party?.inv.forEach((i) => keys.add(i.k));
    const list = L.lobbies.filter((l) => l.st !== "room").sort((a, b) => (a.st === "wait" ? 0 : 1) - (b.st === "wait" ? 0 : 1) || b.pl.length - a.pl.length || a.id - b.id);
    const ql = this.hasQual(tg), shown = [...list.filter((l) => !l.lg).slice(0, LV.shown), ...ql ? list.filter((l) => l.lg).slice(0, LV.shown) : []];
    const inQ = /* @__PURE__ */ new Set();
    for (const l of [...shown, ...lob ? [lob] : []]) if (l.lg) l.pl.forEach((k) => inQ.add(k));
    shown.forEach((l) => l.pl.forEach((k) => keys.add(k)));
    lob?.pl.forEach((k) => keys.add(k));
    const invites = L.parties.filter((p) => p.lead && p.inv.some((i) => i.k === me && now - i.at < LV.invTtl)).map((p) => {
      keys.add(p.lead);
      return { id: p.id, from: p.lead, till: p.inv.find((i) => i.k === me).at + LV.invTtl };
    });
    if (lob && lob.st === "ban" && !lob.ms) lob.ms = this.mapStats(lob);
    lob?.chat.forEach((c) => keys.add(c[0]));
    return {
      now,
      me,
      bots,
      ql,
      people: this.livePeople([...keys], inQ),
      party: party ? { id: party.id, lead: party.lead, mem: party.mem, inv: party.inv.map((i) => i.k) } : null,
      invites,
      lobbies: shown.map((l) => ({ id: l.id, st: l.st, pl: l.pl, ...l.lg ? { lg: l.lg } : {} })),
      lobby: lob ? { id: lob.id, lg: lob.lg ?? "", st: lob.st, due: lob.due, at: lob.at, pl: lob.pl, acc: lob.acc, grp: lob.grp, caps: lob.caps, tA: lob.tA, tB: lob.tB, picks: lob.picks, bans: lob.bans, map: lob.map, host: lob.host, sid: lob.sid, match: lob.match, chat: lob.chat, cv: lob.cv, cr: lob.cr ?? {}, done: lob.done, due2: lob.st === "draft" ? dueTeam(lob) : "", eta: eta(L, lob, now), ...lob.st === "ban" ? { ms: lob.ms } : {}, ...lob.st === "room" && lob.lg ? { vc: this.voiceOf(lob, me) } : {} } : null
    };
  }
  liveBroadcast() {
    const socks = this.ctx.getWebSockets();
    if (!socks.length) return;
    this.getSetting("live_bots").then((v) => {
      const bots = v === "1", cache = /* @__PURE__ */ new Map();
      for (const ws of socks) {
        const a = ws.deserializeAttachment();
        if (!a?.tg) continue;
        let msg = cache.get(a.tg);
        if (!msg) {
          msg = JSON.stringify({ t: "s", v: this.liveSnap(a.tg, bots) });
          cache.set(a.tg, msg);
        }
        try {
          ws.send(msg);
        } catch {
        }
      }
    });
  }
  /** WebSocket from the app (the Worker checked the Telegram login and passes the user). */
  async fetch(req) {
    const tg = Number(req.headers.get("X-Live-User"));
    if (req.headers.get("Upgrade") !== "websocket" || !Number.isSafeInteger(tg) || tg <= 0) return new Response("expected websocket", { status: 426 });
    if (!this.sql.exec("SELECT 1 FROM players WHERE tg_id = ?", tg).toArray().length) return new Response("not registered", { status: 403 });
    if (this.cool.flooding(tg) || this.cool.take(tg, "dial")) {
      this.refused(tg, "\u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F");
      return new Response("slow down", { status: 429 });
    }
    const open = this.ctx.getWebSockets("u" + tg);
    if (open.length >= 6) for (const old of open.slice(0, open.length - 5)) {
      try {
        old.close(4008, "too many");
      } catch {
      }
    }
    const pair = new WebSocketPair();
    this.ctx.acceptWebSocket(pair[1], ["u" + tg]);
    pair[1].serializeAttachment({ tg, host: req.headers.get("X-Live-Host") || "" });
    const L = this.liveGet();
    keepOpen(L, Date.now());
    this.liveSave();
    pair[1].send(JSON.stringify({ t: "s", v: this.liveSnap(tg, await this.liveBotsOn()) }));
    this.liveBroadcast();
    return new Response(null, { status: 101, webSocket: pair[0] });
  }
  async webSocketMessage(ws, raw) {
    const a = ws.deserializeAttachment();
    if (!a?.tg) return;
    const busy2 = this.cool.take(a.tg, "ws");
    if (busy2) {
      this.refused(a.tg, "\u043B\u043E\u0431\u0431\u0438 \u0438 \u0447\u0430\u0442");
      if (this.cool.flooding(a.tg)) {
        try {
          ws.close(4008, "flood");
        } catch {
        }
      }
    }
    if (typeof raw !== "string" || raw.length > 2e3) return;
    let m;
    try {
      m = JSON.parse(raw);
    } catch {
      return;
    }
    if (busy2) {
      ws.send(JSON.stringify({ t: "err", e: "cool", w: secs(busy2), q: m.q ?? null }));
      return;
    }
    if (m.a === "ping") {
      ws.send('{"t":"pong"}');
      return;
    }
    const rule = LIVE_RULE[String(m.a)], hold = rule ? this.cool.take(a.tg, rule) : 0;
    if (hold) {
      this.refused(a.tg, "\u043B\u043E\u0431\u0431\u0438 \u0438 \u043F\u0430\u0442\u0438");
      ws.send(JSON.stringify({ t: "err", e: "cool", w: secs(hold), q: m.q ?? null }));
      return;
    }
    const L = this.liveGet(), me = "u" + a.tg, now = Date.now(), bots = await this.liveBotsOn();
    const key = /* @__PURE__ */ __name((v) => String(v ?? "").slice(0, 24), "key"), num3 = /* @__PURE__ */ __name((v) => Math.floor(Number(v)) || 0, "num");
    const nickOf = /* @__PURE__ */ __name(() => String(this.sql.exec("SELECT nick FROM players WHERE tg_id = ?", a.tg).toArray()[0]?.nick ?? "\u0418\u0433\u0440\u043E\u043A"), "nickOf");
    const err = /* @__PURE__ */ __name((e) => ws.send(JSON.stringify({ t: "err", e, q: m.q ?? null })), "err");
    const pun = await this.activePunish(a.tg);
    if (pun.ban) {
      err("banned");
      try {
        ws.send('{"t":"bye","e":"banned"}');
        ws.close(4003, "banned");
      } catch {
      }
      return;
    }
    if (pun.mm && ["l_join", "l_bots", "p_acc", "m_acc"].includes(String(m.a))) {
      err("mm_ban");
      return;
    }
    if (["l_join", "l_bots", "p_acc"].includes(String(m.a)) && this.checkBlocks(a.tg)) {
      err("check");
      return;
    }
    if (m.a === "l_join") {
      for (const k of partyOf(L, me)?.mem || []) if (k !== me && !isBot(k)) {
        const q2 = await this.activePunish(Number(k.slice(1)));
        if (q2.mm || q2.ban || this.checkBlocks(Number(k.slice(1)))) {
          err("mate_ban");
          return;
        }
      }
    }
    const had = partyOf(L, me), was = had && { id: had.id, lead: had.lead, mem: had.mem.slice() };
    let r;
    const can2 = /* @__PURE__ */ __name((k) => this.hasQual(Number(k.slice(1))), "can");
    switch (m.a) {
      case "p_inv": {
        const who2 = key(m.k), lim = this.invLimit(a.tg, Number(who2.slice(1)));
        if (lim) {
          r = { ok: false, error: lim };
          break;
        }
        if (!/^u\d+$/.test(who2) || !this.sql.exec("SELECT 1 FROM players WHERE tg_id = ?", Number(who2.slice(1))).toArray().length) {
          r = { ok: false, error: "no_player" };
          break;
        }
        if (this.blockedBy(Number(who2.slice(1)), a.tg)) {
          r = { ok: false, error: "inv_closed" };
          break;
        }
        if (this.blockedBy(a.tg, Number(who2.slice(1)))) {
          r = { ok: false, error: "you_blocked" };
          break;
        }
        r = invite(L, me, who2, now, nickOf());
        if (r.ok && r.notify) this.sql.exec("INSERT INTO inv_log (from_id, to_id, at) VALUES (?, ?, ?)", a.tg, Number(who2.slice(1)), now);
        break;
      }
      case "p_bot":
        r = bots ? addBotToParty(L, me, now) : { ok: false, error: "bots_off" };
        break;
      case "p_acc":
        r = acceptInvite(L, me, num3(m.id), now, can2);
        break;
      case "p_dec": {
        const lead2 = L.parties.find((x) => x.id === num3(m.id) && x.inv.some((i) => i.k === me))?.lead;
        if (lead2) this.sql.exec("UPDATE inv_log SET no = ? WHERE from_id = ? AND to_id = ? AND at > ?", now, Number(lead2.slice(1)), a.tg, now - LV.invTtl - 5e3);
        r = declineInvite(L, me, num3(m.id));
        break;
      }
      case "p_kick":
        r = kick(L, me, key(m.k));
        break;
      case "p_leave":
        r = leave(L, me);
        break;
      case "l_join":
        r = join(L, me, num3(m.id), now, can2);
        break;
      case "l_leave":
        r = leaveLobby(L, me);
        break;
      case "l_bots":
        r = bots ? fillBots(L, me, now) : { ok: false, error: "bots_off" };
        break;
      case "m_acc":
        r = acceptMatch(L, me, now, (k, lg) => this.liveElo(k, lg));
        break;
      case "m_pick":
        r = pick(L, me, key(m.k), now);
        break;
      case "m_ban":
        r = ban(L, me, num3(m.m), now);
        break;
      case "m_chat":
        r = chat(L, me, String(m.t ?? ""), now);
        break;
      case "m_cancel": {
        const lob = lobbyOf(L, me);
        if (lob?.match && (await this.matchGet(lob.match))?.status === "done") {
          r = { ok: false, error: "registered" };
          break;
        }
        r = cancelVote(L, me, !!m.on, num3(m.r));
        if (r.ok && lob?.done === "cancel") this.ctx.waitUntil(this.liveCancelNote(lob.match, cancelReasons(lob)).catch((e) => console.error("cancel note", String(e))));
        break;
      }
      case "m_voice":
        r = this.voiceAgain(lobbyOf(L, me));
        break;
      case "m_leave":
        r = leaveRoom(L, me);
        break;
      case "m_skip": {
        const lob = lobbyOf(L, me);
        r = skipRoom(L, me, now);
        if (r.ok && lob && !lob.done) {
          const over = !lob.pl.some((k) => !isBot(k) && !lob.left.includes(k));
          this.ctx.waitUntil(this.liveSkipNote(lob.match, a.tg, over).catch((e) => console.error("skip note", String(e))));
        }
        break;
      }
      default:
        return;
    }
    if (r.ok && (m.a === "m_acc" || m.a === "m_pick" || m.a === "m_ban")) await tick(L, (k, lg) => this.liveElo(k, lg), now, { room: /* @__PURE__ */ __name((l) => this.liveRoom(l, a.host), "room") });
    if (r.ok) {
      cleanup(L, now);
      this.liveSave();
      await this.armAlarm();
      this.liveBroadcast();
    }
    if (r.ok) this.partyNews(String(m.a), L, me, nickOf, was, key(m.k));
    ws.send(JSON.stringify({ t: "r", q: m.q ?? null, ok: r.ok, e: r.error ?? null, w: r.wait ? secs(r.wait) : void 0, joined: r.joined ?? null }));
    if (r.ok && ["l_join", "l_bots", "p_acc", "p_bot"].includes(String(m.a))) await this.liveFound(a.host);
    for (const n of r.notify || []) if (n.inv) {
      const tg = Number(n.k.slice(1));
      if (this.sql.exec("SELECT 1 FROM inv_log WHERE from_id = ? AND to_id = ? AND dm > ?", a.tg, tg, now - 6e5).toArray().length) continue;
      this.sql.exec("UPDATE inv_log SET dm = ? WHERE from_id = ? AND to_id = ? AND at = ?", now, a.tg, tg, now);
      await this.notify(tg, "friend", n.text, "");
      if (this.env.BOT_TOKEN && a.host && (await this.prefsOf(tg)).ntfFriends) await dm(this.env.BOT_TOKEN, a.host, tg, inviteText(n.text), { text: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u0430\u0442\u0438", icon: "party" }).catch(() => false);
    }
  }
  /** A line on the screens of the others in the party: who came, who left, who leads now. */
  partyNews(a, L, me, nickOf, was, who2) {
    const say3 = /* @__PURE__ */ __name((k, m) => {
      if (!isBot(k)) for (const ws of this.ctx.getWebSockets("u" + k.slice(1))) {
        try {
          ws.send(JSON.stringify({ t: "say", m }));
        } catch {
        }
      }
    }, "say");
    const nick = /* @__PURE__ */ __name((k) => (isBot(k) ? L.bots[k]?.nick : String(this.sql.exec("SELECT nick FROM players WHERE tg_id = ?", Number(k.slice(1))).toArray()[0]?.nick ?? "")) || "\u0418\u0433\u0440\u043E\u043A", "nick");
    if (a === "p_kick") {
      if (!was || !was.mem.includes(who2)) return;
      say3(who2, "\u041B\u0438\u0434\u0435\u0440 \u0443\u0431\u0440\u0430\u043B \u0442\u0435\u0431\u044F \u0438\u0437 \u043F\u0430\u0442\u0438");
      for (const k of was.mem) if (k !== me && k !== who2) say3(k, nick(who2) + " \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435 \u0432 \u043F\u0430\u0442\u0438");
      return;
    }
    const now = partyOf(L, me), out = was && was.mem.length > 1 && now?.id !== was.id;
    if (out) {
      const left2 = L.parties.find((p) => p.id === was.id), rest = was.mem.filter((k) => k !== me), lead2 = left2 && left2.mem.length > 1 && left2.lead !== was.lead ? left2.lead : "";
      for (const k of rest) say3(k, nickOf() + " \u0432\u044B\u0448\u0435\u043B \u0438\u0437 \u043F\u0430\u0442\u0438" + (!lead2 ? "" : lead2 === k ? ". \u0422\u0435\u043F\u0435\u0440\u044C \u043B\u0438\u0434\u0435\u0440 \u0442\u044B" : ". \u041D\u043E\u0432\u044B\u0439 \u043B\u0438\u0434\u0435\u0440: " + nick(lead2)));
    }
    if (a === "p_acc" && now) {
      for (const k of now.mem) if (k !== me) say3(k, nickOf() + " \u0437\u0430\u0448\u0451\u043B \u0432 \u043F\u0430\u0442\u0438");
    }
  }
  async webSocketClose() {
    this.liveBroadcast();
  }
  async webSocketError() {
    this.liveBroadcast();
  }
  liveElo(k, lg = "") {
    if (isBot(k)) return null;
    const r = this.sql.exec("SELECT elo, q_elo, st_pr FROM players WHERE tg_id = ?", Number(k.slice(1))).toArray()[0];
    return r ? { elo: Number(lg ? r.q_elo : r.elo), prem: premOn(r) } : null;
  }
  async liveTick() {
    const L = this.liveGet();
    const host = this.ctx.getWebSockets()[0]?.deserializeAttachment()?.host || await appHost(this);
    const late = L.lobbies.filter((l) => l.st === "room" && l.due && l.due <= Date.now() && !l.done).map((l) => l.match);
    if (await tick(L, (k, lg) => this.liveElo(k, lg), Date.now(), { room: /* @__PURE__ */ __name((l) => this.liveRoom(l, host), "room") })) {
      this.liveSave();
      this.liveBroadcast();
      await this.liveFound(host);
    }
    for (const id of late) if (!await this.matchGet(id)) await this.liveNoShot(id, "\u0432\u0440\u0435\u043C\u044F \u043C\u0430\u0442\u0447\u0430 \u0432\u044B\u0448\u043B\u043E").catch(() => void 0);
  }
  /** «Матч найден» from the bot when a live lobby fills (the app may be minimised): once per fill, real players who haven't accepted. */
  foundSent = /* @__PURE__ */ new Set();
  async liveFound(host) {
    if (!this.env.BOT_TOKEN) return;
    host = host || await appHost(this);
    for (const l of this.liveGet().lobbies) {
      if (l.st !== "acc") continue;
      const key = l.id + ":" + l.due;
      if (this.foundSent.has(key)) continue;
      this.foundSent.add(key);
      for (const k of l.pl) {
        if (isBot(k) || l.acc.includes(k)) continue;
        const tg = Number(k.slice(1));
        if (!(await this.prefsOf(tg)).ntfMatch) continue;
        await dm(this.env.BOT_TOKEN, host, tg, foundText(), { text: "\u041F\u0440\u0438\u043D\u044F\u0442\u044C \u043C\u0430\u0442\u0447", icon: "yes" }).catch(() => false);
      }
    }
    if (this.foundSent.size > 500) this.foundSent.clear();
  }
  /** The room starts: a match number, the Ranked card in the public group and «Пики» for the staff. */
  async liveRoom(l, host) {
    l.match = await this.nextMatchNo();
    const hostTg = Number(l.host.slice(1));
    if (!isBot(l.host)) {
      await this.matchIssue(l.match, hostTg);
      const g = this.sql.exec("SELECT gid FROM players WHERE tg_id = ?", hostTg).toArray()[0]?.gid;
      if (g) l.sid = String(g);
    }
    const P2 = this.livePeople(l.pl, new Set(l.lg ? l.pl : []));
    for (const k of l.pl) {
      if (isBot(k)) continue;
      const g = l.grp[k], party = g != null && l.pl.filter((x) => x !== k && !isBot(x) && l.grp[x] === g).length > 0;
      this.sql.exec("INSERT OR REPLACE INTO match_meta (match_id, tg_id, host, cap, party) VALUES (?, ?, ?, ?, ?)", l.match, Number(k.slice(1)), k === l.host ? 1 : 0, l.caps.includes(k) ? 1 : 0, party ? g + 1 : 0);
    }
    let demo = 0;
    const seat = /* @__PURE__ */ __name((k, q2, side) => ({ key: isBot(k) ? "d" + ++demo : k.slice(1), tg: isBot(k) ? null : Number(k.slice(1)), nick: String(P2[k]?.nick ?? "\u2014"), side, cap: l.caps[q2] === k, ...k === l.host ? { host: true } : {}, ...isBot(k) ? { elo: Number(P2[k]?.elo ?? 1e3) } : {} }), "seat");
    this.sql.exec("INSERT OR REPLACE INTO mlog (id, lg, map, roster, st, at) VALUES (?, ?, ?, ?, 'live', ?)", l.match, l.lg ?? "", MAPS2[l.map] || "", JSON.stringify([...l.tA.map((k) => seat(k, 0, "ct")), ...l.tB.map((k) => seat(k, 1, "t"))]), Date.now());
    await this.voiceNew(l);
    const row2 = /* @__PURE__ */ __name((k, q2) => {
      const p = P2[k] || {};
      return { nick: p.nick, me: k === l.host, cap: l.caps[q2] === k, elo: p.elo, played: p.played, kd: p.kd, avg: p.avg, wr: p.wr, tag: p.ct, tc: p.cc, nc: p.nc, bEq: p.bEq };
    }, "row");
    const body = { id: l.match, lg: l.lg ?? "", map: MAPS2[l.map] || "", host: String(P2[l.host]?.nick ?? ""), sid: l.sid, ct: l.tA.map((k) => row2(k, 0)), t: l.tB.map((k) => row2(k, 1)) };
    if (isBot(l.host)) return;
    host = host || await appHost(this);
    const me = await this.cardStats(hostTg, l.lg ?? "");
    const card = me && buildRanked(host, { id: hostTg }, me, body);
    const dms = [];
    if (card) for (const k of l.pl) {
      if (isBot(k)) continue;
      const tg = Number(k.slice(1));
      if ((await this.prefsOf(tg)).ntfMatch) dms.push({ tg, text: readyText(l.match, body.map, body.host, l.sid), button: { text: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043C\u0430\u0442\u0447", icon: "game" } });
    }
    if (card) await this.postAdd("ranked", { card, dms, host }, "ranked:" + l.match);
    if (await this.once("picks:" + l.match)) {
      const rows = /* @__PURE__ */ __name((t, q2) => t.map((k) => {
        const p = P2[k] || {};
        return { nick: String(p.nick ?? "\u2014"), tg: isBot(k) ? null : Number(k.slice(1)), elo: Number(p.elo ?? 1e3), played: isBot(k) ? null : Number(p.played ?? 0), cap: l.caps[q2] === k };
      }), "rows");
      await postPicks(this.env, this, l.match, MAPS2[l.map] || "", rows(l.tA, 0), rows(l.tB, 1), String(P2[l.host]?.nick ?? ""), l.sid, l.lg ?? "").catch((e) => console.error("picks", String(e)));
    }
  }
  /* ---------- team voice in Discord for the Qual League (voice.ts) ---------- */
  voiceMode() {
    const m = this.setting("voice_mode");
    return m === "off" || m === "open" ? m : "hid";
  }
  dcGet() {
    const s = this.setting("dc_srv");
    return s ? JSON.parse(s) : null;
  }
  dcPut(s) {
    if (s) this.sql.exec("INSERT INTO settings (k, v) VALUES ('dc_srv', ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v", JSON.stringify(s));
    else this.sql.exec("DELETE FROM settings WHERE k = 'dc_srv'");
  }
  /** The bot's server, found by itself while the bot stands on one server only. */
  async dcServer() {
    if (!this.env.DISCORD_TOKEN) return { ok: false, err: "no_token" };
    const have = this.dcGet();
    if (have) return { ok: true, srv: have };
    const r = await findServer(this.env.DISCORD_TOKEN, this.setting("dc_want") || "");
    if (!r.ok) return r;
    if (!r.srv) return { ok: false, err: r.all.length ? "many_guilds" : "no_guild" };
    this.dcPut(r.srv);
    return { ok: true, srv: r.srv };
  }
  /** The room of a Qual match has opened: its own category with the channels CT and T. */
  async voiceNew(l) {
    const mode = this.voiceMode();
    if (!l.lg || !this.env.DISCORD_TOKEN || mode === "off") return;
    const n = /* @__PURE__ */ __name((t) => t.filter((k) => !isBot(k)).length, "n"), d = { mode, A: { n: n(l.tA) }, B: { n: n(l.tB) } };
    this.sql.exec("INSERT OR IGNORE INTO voices (match_id, st, data, next_at, at) VALUES (?, 'make', ?, ?, ?)", l.match, JSON.stringify(d), Date.now(), Date.now());
    await this.armAlarm();
  }
  /** What a player sees in the room: only the link of the own team. */
  voiceOf(l, me) {
    const r = this.sql.exec("SELECT st, data FROM voices WHERE match_id = ?", l.match).toArray()[0];
    if (!r) return null;
    const t = JSON.parse(String(r.data))[l.tA.includes(me) ? "A" : "B"], st = String(r.st);
    if (!t) return null;
    return t.url ? { s: "on", u: t.url } : { s: st === "make" ? "make" : "fail", u: "" };
  }
  voiceAgain(l) {
    if (!l || l.st !== "room" || l.done) return { ok: false, error: "no_room" };
    this.sql.exec("UPDATE voices SET st = 'make', tries = 0, next_at = ? WHERE match_id = ? AND st = 'fail' AND kill_at IS NULL", Date.now(), l.match);
    return { ok: true };
  }
  /** Matches that are over: their channels go in VOICE.keep. Runs with every change of the live state. */
  voiceSync() {
    const rows = this.sql.exec("SELECT match_id, st FROM voices WHERE kill_at IS NULL").toArray();
    if (!rows.length) return;
    const now = Date.now(), L = this.liveGet();
    for (const r of rows) {
      const l = L.lobbies.find((x) => x.st === "room" && x.match === Number(r.match_id));
      if (l && !l.done && l.pl.some((k) => !isBot(k) && !l.left.includes(k))) continue;
      if (r.st === "on") this.sql.exec("UPDATE voices SET kill_at = ? WHERE match_id = ?", now + VOICE.keep, r.match_id);
      else this.sql.exec("UPDATE voices SET st = 'stop', kill_at = ? WHERE match_id = ?", now, r.match_id);
      this.ctx.waitUntil(this.armAlarm());
    }
  }
  voiceDue() {
    const r = this.sql.exec("SELECT MIN(CASE WHEN st = 'make' THEN next_at END) AS a, MIN(kill_at) AS b FROM voices").one();
    return Math.min(r.a == null ? Infinity : Number(r.a), r.b == null ? Infinity : Number(r.b));
  }
  async voiceStep() {
    const now = Date.now() + 100;
    const r = this.sql.exec("SELECT * FROM voices WHERE kill_at <= ? OR (st = 'make' AND next_at <= ?) ORDER BY CASE WHEN st = 'make' AND kill_at IS NULL THEN 0 ELSE 1 END, at LIMIT 1", now, now).toArray()[0];
    if (!r) return;
    const no2 = Number(r.match_id);
    if (r.kill_at != null && Number(r.kill_at) <= now) return this.voiceDrop(no2, JSON.parse(String(r.data)), Number(r.tries));
    const d = JSON.parse(String(r.data)), e = await this.voiceMake(no2, d);
    if (!e) {
      await this.voiceTell(no2, d);
      return;
    }
    const tries = Number(r.tries) + 1, dead = fatal(e.err) || tries > VOICE.back.length;
    this.sql.exec("UPDATE voices SET st = CASE WHEN st = 'make' THEN ? ELSE st END, tries = ?, next_at = ?, err = ? WHERE match_id = ?", dead ? "fail" : "make", tries, Date.now() + Math.max(e.wait ?? 0, VOICE.back[Math.min(tries, VOICE.back.length) - 1]), e.err, no2);
    if (!dead) return;
    this.liveBroadcast();
    if (await this.once("voicefail:" + no2)) await staffSend(this.env, this, "logs", `\u{1F3A7} <b>\u0412\u043E\u0439\u0441 \u0434\u043B\u044F \u043C\u0430\u0442\u0447\u0430 #${no2} \u043D\u0435 \u0441\u043E\u0437\u0434\u0430\u043B\u0441\u044F</b>
${escHtml(DC_ERR[e.err] || "Discord \u043E\u0442\u043A\u0430\u0437\u0430\u043B")}
\u0418\u0433\u0440\u043E\u043A\u0438 \u0432\u0438\u0434\u044F\u0442 \u043A\u043D\u043E\u043F\u043A\u0443 \xAB\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u0435\u0449\u0451 \u0440\u0430\u0437\xBB.`);
  }
  /** Asks Discord for everything the match still lacks. null = ready. */
  async voiceMake(no2, d) {
    const s = await this.dcServer();
    if (!s.ok) return s;
    const save = /* @__PURE__ */ __name(() => {
      this.dcPut(s.srv);
      this.sql.exec("UPDATE voices SET data = ? WHERE match_id = ?", JSON.stringify(d), no2);
    }, "save");
    const e = await makeVoice(this.env.DISCORD_TOKEN, s.srv, no2, d, save);
    if (e) {
      if (e.err !== "gone" && e.err !== "no_rights") return e;
      const f = await findServer(this.env.DISCORD_TOKEN, s.srv.guild);
      if (!f.ok || f.srv?.guild === s.srv.guild) return e;
      this.dcPut(f.srv);
      return f.srv ? { err: "net", wait: 500 } : { err: f.all.length ? "many_guilds" : "no_guild" };
    }
    this.sql.exec("UPDATE voices SET st = CASE WHEN st = 'make' THEN 'on' ELSE st END, err = NULL WHERE match_id = ?", no2);
    this.liveBroadcast();
    return null;
  }
  async voiceDrop(no2, d, tries) {
    const e = this.env.DISCORD_TOKEN ? await dropVoice(this.env.DISCORD_TOKEN, this.dcGet(), d, () => this.sql.exec("UPDATE voices SET data = ? WHERE match_id = ?", JSON.stringify(d), no2)) : null;
    if (!e) {
      this.sql.exec("DELETE FROM voices WHERE match_id = ?", no2);
      return;
    }
    if (tries < VOICE.killTries && e.err !== "bad_token") {
      this.sql.exec("UPDATE voices SET st = 'stop', tries = ?, kill_at = ? WHERE match_id = ?", tries + 1, Date.now() + Math.max(e.wait ?? 0, Math.min(10 * 6e4, 5e3 * 2 ** Math.min(tries, 7))), no2);
      return;
    }
    this.sql.exec("DELETE FROM voices WHERE match_id = ?", no2);
    await staffSend(this.env, this, "logs", `\u{1F3A7} <b>\u0412\u043E\u0439\u0441 \u043C\u0430\u0442\u0447\u0430 #${no2} \u043D\u0435 \u0443\u0434\u0430\u043B\u0438\u043B\u0441\u044F \u0441\u0430\u043C</b>
${escHtml(DC_ERR[e.err] || "Discord \u043E\u0442\u043A\u0430\u0437\u0430\u043B")}
\u0423\u0434\u0430\u043B\u0438 \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044E \u0438 \u0440\u043E\u043B\u0438 \xAB\u041C\u0430\u0442\u0447 #${no2}\xBB \u0432 Discord \u0440\u0443\u043A\u0430\u043C\u0438.`);
  }
  /** The link of the own team in a private message, to the players who are still in the room. */
  async voiceTell(no2, d) {
    const l = this.liveGet().lobbies.find((x) => x.st === "room" && x.match === no2);
    if (!l || l.done || !this.env.BOT_TOKEN || !await this.once("voice:" + no2)) return;
    const host = await appHost(this);
    for (const s of ["A", "B"]) for (const k of s === "A" ? l.tA : l.tB) {
      const url = d[s]?.url, tg = Number(k.slice(1));
      if (!url || isBot(k) || l.left.includes(k) || !(await this.prefsOf(tg)).ntfMatch) continue;
      await dm(this.env.BOT_TOKEN, host, tg, voiceText(no2, s), { text: "\u0417\u0430\u0439\u0442\u0438 \u0432 \u0432\u043E\u0439\u0441", icon: "support", url }).catch(() => false);
    }
  }
  /* the owner's page */
  async voiceInfo() {
    const base = { mode: this.voiceMode(), token: !!this.env.DISCORD_TOKEN, now: Number(this.sql.exec("SELECT COUNT(*) AS n FROM voices WHERE st = 'on'").one().n) };
    if (!this.env.DISCORD_TOKEN) return { ...base, srv: null, all: [], err: DC_ERR.no_token };
    const r = await findServer(this.env.DISCORD_TOKEN, this.dcGet()?.guild || this.setting("dc_want") || "");
    if (!r.ok) return { ...base, srv: null, all: [], err: DC_ERR[r.err] || "Discord \u043E\u0442\u043A\u0430\u0437\u0430\u043B" };
    const old = this.dcGet();
    if (r.srv && old?.guild !== r.srv.guild) this.dcPut(r.srv);
    if (!r.srv && old) this.dcPut(null);
    return { ...base, srv: r.srv ? { id: r.srv.guild, name: r.srv.name } : null, all: r.all, err: r.srv ? "" : DC_ERR[r.all.length ? "many_guilds" : "no_guild"] };
  }
  async voiceSet(p) {
    if (p.mode !== void 0) {
      if (!["hid", "open", "off"].includes(p.mode)) return { ok: false, error: "bad" };
      await this.setSetting("voice_mode", p.mode);
    }
    if (p.guild !== void 0) {
      if (!/^\d{5,25}$/.test(p.guild)) return { ok: false, error: "bad" };
      await this.setSetting("dc_want", p.guild);
      this.dcPut(null);
    }
    return { ok: true };
  }
  /** «Проверить»: a channel exactly like the one of a match, for the owner alone, gone in ten minutes. */
  async voiceTest(tg) {
    if (this.busyWith.has("voice")) return { ok: false, error: "busy", text: "Discord \u0437\u0430\u043D\u044F\u0442, \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0447\u0435\u0440\u0435\u0437 \u043C\u0438\u043D\u0443\u0442\u0443" };
    const mode = this.voiceMode() === "open" ? "open" : "hid", no2 = -Math.floor(Date.now() / 1e3), d = { mode, A: { n: 1 }, test: tg };
    this.busyWith.add("voice");
    try {
      this.sql.exec("INSERT INTO voices (match_id, st, data, next_at, kill_at, at) VALUES (?, 'test', ?, 0, ?, ?)", no2, JSON.stringify(d), Date.now() + VOICE.test, Date.now());
      const e = await this.voiceMake(no2, d);
      if (!e) return { ok: true, url: d.A.url };
      this.sql.exec("UPDATE voices SET kill_at = ? WHERE match_id = ?", Date.now(), no2);
      return { ok: false, error: e.err, text: DC_ERR[e.err] || "Discord \u043E\u0442\u043A\u0430\u0437\u0430\u043B" };
    } finally {
      this.busyWith.delete("voice");
      await this.armAlarm();
    }
  }
  /* ---------- the welcome in Discord (hello.ts): the role «player clutch Faceit» and a picture in «прив» ---------- */
  helloOn() {
    return this.setting("hello_mode") !== "off";
  }
  helloAt = 0;
  // when the server was last looked over
  /** For the Worker's one-minute cron: where to look for newcomers. null = off or something is missing. */
  async helloCfg() {
    if (!this.env.DISCORD_TOKEN || !this.helloOn()) return null;
    const c = this.setting("hello_cfg");
    if (c) return JSON.parse(c);
    if (Date.now() - this.helloAt < 5 * 6e4) return null;
    return (await this.helloLook()).cfg;
  }
  /** Finds the channel and the role by their names, checks the rights. */
  async helloLook() {
    this.helloAt = Date.now();
    const s = await this.dcServer();
    if (!s.ok) return { cfg: null, list: [{ ok: false, t: DC_ERR[s.err] || "Discord \u043E\u0442\u043A\u0430\u0437\u0430\u043B" }], rights: true, bot: "" };
    const r = await helloSetup(this.env.DISCORD_TOKEN, s.srv), old = this.setting("hello_cfg");
    if (!r.ok) return { cfg: null, list: [{ ok: false, t: DC_ERR[r.err] || "Discord \u043E\u0442\u043A\u0430\u0437\u0430\u043B" }], rights: true, bot: s.srv.bot };
    if (!r.cfg) {
      await this.setSetting("hello_cfg", null);
      return { cfg: null, list: r.list, rights: r.rights, bot: s.srv.bot };
    }
    const o = old ? JSON.parse(old) : null, cfg = { ...r.cfg, since: o && o.ch === r.cfg.ch ? o.since : Date.now() };
    await this.setSetting("hello_cfg", JSON.stringify(cfg));
    return { cfg, list: r.list, rights: r.rights, bot: s.srv.bot };
  }
  /** The cron could not read the channel: the server is looked over again (a renamed channel, rights taken away). */
  async helloLost() {
    if (Date.now() - this.helloAt > 5 * 6e4) {
      await this.setSetting("hello_cfg", null);
      await this.helloLook();
    }
  }
  async helloJoin(list) {
    const now = Date.now();
    this.sql.exec("DELETE FROM dc_joins WHERE at < ?", now - 2 * HELLO.again);
    for (const j of list) this.sql.exec("INSERT OR IGNORE INTO dc_joins (msg, id, nick, av, at) VALUES (?, ?, ?, ?, ?)", j.msg, j.id, j.nick, j.av, now);
    if (this.helloDue() <= now) this.beside("hello", () => this.helloStep());
  }
  helloDue() {
    const r = this.sql.exec("SELECT MIN(next_at) AS a FROM dc_joins WHERE role = 0 OR post = 0").one();
    return r.a == null ? Infinity : Number(r.a);
  }
  async helloStep() {
    const c = await this.helloCfg(), token = this.env.DISCORD_TOKEN;
    for (let i = 0; i < 20; i++) {
      const r = this.sql.exec("SELECT * FROM dc_joins WHERE (role = 0 OR post = 0) AND next_at <= ? ORDER BY role, at, msg LIMIT 1", Date.now() + 100).toArray()[0];
      if (!r) return;
      const msg = String(r.msg), id = String(r.id);
      if (!c || !token) {
        this.sql.exec("UPDATE dc_joins SET role = 2, post = 2 WHERE msg = ?", msg);
        continue;
      }
      const later = /* @__PURE__ */ __name((wait2) => this.sql.exec("UPDATE dc_joins SET tries = tries + 1, next_at = ? WHERE msg = ?", Date.now() + wait2, msg), "later");
      if (!Number(r.role)) {
        const e2 = await giveRole(token, c, id);
        if (e2 && e2.err === "gone") {
          this.sql.exec("UPDATE dc_joins SET role = 2, post = 2 WHERE msg = ?", msg);
          await dropLine(token, c.ch, msg);
          continue;
        }
        if (e2 && !fatal(e2.err) && Number(r.tries) < HELLO.tries) {
          later(e2.wait ?? 3e3);
          continue;
        }
        this.sql.exec("UPDATE dc_joins SET role = ?, tries = 0 WHERE msg = ?", e2 ? 2 : 1, msg);
        if (e2) {
          console.error("discord role", e2.err);
          if (await this.once("dcrole:" + mskDayNo(Date.now()))) await staffSend(this.env, this, "logs", `\u{1F44B} <b>\u0420\u043E\u043B\u044C \u043D\u043E\u0432\u0438\u0447\u043A\u0443 \u0432 Discord \u043D\u0435 \u0432\u044B\u0434\u0430\u043B\u0430\u0441\u044C</b>
${escHtml(DC_ERR[e2.err] || "Discord \u043E\u0442\u043A\u0430\u0437\u0430\u043B")}
\u041F\u0440\u043E\u0432\u0435\u0440\u044C: \u0410\u0434\u043C\u0438\u043D-\u043F\u0430\u043D\u0435\u043B\u044C \u2192 \u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u2192 \xAB\u041D\u043E\u0432\u0438\u0447\u043A\u0438 \u0432 Discord\xBB.`);
        }
        continue;
      }
      if (this.sql.exec("SELECT 1 FROM dc_joins WHERE id = ? AND msg <> ? AND post = 1", id, msg).toArray().length) {
        this.sql.exec("UPDATE dc_joins SET post = 2 WHERE msg = ?", msg);
        await dropLine(token, c.ch, msg);
        continue;
      }
      const day2 = String(mskDayNo(Date.now())), used = this.setting("hello_day").startsWith(day2 + ":") ? Number(this.setting("hello_day").split(":")[1]) : 0;
      const wait = Number(this.sql.exec("SELECT COUNT(*) AS n FROM post_queue WHERE kind = 'hello'").one().n);
      if (used < HELLO.draws && wait < HELLO.line) {
        this.sql.exec("INSERT INTO post_queue (kind, data, key, at) VALUES ('hello', ?, ?, ?)", JSON.stringify({ msg, id, nick: String(r.nick), av: String(r.av) }), "hello:" + msg, Date.now());
        await this.setSetting("hello_day", `${day2}:${used + 1}`);
        this.sql.exec("UPDATE dc_joins SET post = 1 WHERE msg = ?", msg);
        continue;
      }
      const e = await postHello(token, c.ch, id, String(r.nick), await this.helloFile());
      if (e && !fatal(e.err) && Number(r.tries) < HELLO.tries) {
        later(e.wait ?? 3e3);
        continue;
      }
      this.sql.exec("UPDATE dc_joins SET post = ? WHERE msg = ?", e ? 2 : 1, msg);
      if (!e) await dropLine(token, c.ch, msg);
    }
  }
  /** The same picture for everybody: when many come at once or the day's drawings are over. */
  async helloFile() {
    const r = await this.env.ASSETS.fetch(new Request("https://app.clutchfaceit.com/card/hello.jpg"));
    if (!r.ok) throw new Error("no hello.jpg");
    return new Uint8Array(await r.arrayBuffer());
  }
  /** From the queue of cards: draws and posts one welcome. An empty id = the owner's example. */
  async helloPost(j, drawIt) {
    const c = await this.helloCfg(), token = this.env.DISCORD_TOKEN;
    if (!c || !token) return;
    const n = await headCount(token, c.guild), host = await appHost(this), seed = [...j.id || j.nick].reduce((a, x) => (a * 31 + x.charCodeAt(0)) % 2147483647, 7);
    const img = (drawIt ? await draw(this.env, this, () => ({ html: helloCard(`https://${host}/`, { nick: j.nick, av: j.av, n, seed }), size: HELLO_SIZE })) : null) ?? await this.helloFile();
    const e = await postHello(token, c.ch, j.id, j.nick, img);
    if (e) throw new Error("discord welcome: " + e.err);
    if (j.msg) await dropLine(token, c.ch, j.msg);
  }
  /* the owner's section */
  async helloInfo() {
    const on = this.helloOn(), n = Number(this.sql.exec("SELECT COUNT(*) AS n FROM dc_joins WHERE role = 1 AND at > ?", Date.now() - 864e5).one().n);
    const r = await this.helloLook();
    return { on, good: !!r.cfg, list: r.list, add: r.rights || !r.bot ? "" : addLink(r.bot), n };
  }
  async helloSet(on) {
    await this.setSetting("hello_mode", on ? "on" : "off");
    if (on) {
      await this.setSetting("hello_cfg", null);
      this.helloAt = 0;
    }
  }
  async helloTest(tg) {
    const c = await this.helloCfg();
    if (!c) return { ok: false, error: "not_ready" };
    if (this.sql.exec("SELECT 1 FROM post_queue WHERE kind = 'hello' AND key LIKE 'hello:test%'").toArray().length) return { ok: false, error: "busy" };
    const r = this.sql.exec("SELECT nick, avatar IS NOT NULL AS a FROM players WHERE tg_id = ?", tg).toArray()[0], host = await appHost(this);
    this.sql.exec("INSERT INTO post_queue (kind, data, key, at) VALUES ('hello', ?, ?, ?)", JSON.stringify({ msg: "", id: "", nick: String(r?.nick ?? "\u0418\u0433\u0440\u043E\u043A"), av: r?.a ? `https://${host}/api/av/u${tg}` : `https://${host}/card/logo-w.png` }), "hello:test" + Date.now(), Date.now());
    await this.armAlarm();
    return { ok: true };
  }
  /** The teams of a live match, for the result the players send (real players linked by Telegram id). */
  async liveRoster(match) {
    const l = this.liveGet().lobbies.find((x) => x.match === match && x.st === "room");
    if (!l) {
      const g = this.sql.exec("SELECT * FROM mlog WHERE id = ? AND st IN ('live', 'noshot') AND at > ? AND NOT EXISTS (SELECT 1 FROM matches WHERE id = mlog.id)", match, Date.now() - DAY).toArray()[0];
      if (!g) return null;
      const R2 = JSON.parse(String(g.roster)), of = /* @__PURE__ */ __name((s) => R2.filter((p) => p.side === s).map((p) => ({ tg: p.tg, nick: p.nick, cap: p.cap, elo: p.elo ?? START_ELO })), "of");
      return { ct: of("ct"), t: of("t"), map: String(g.map ?? ""), lg: g.lg === "q" ? "q" : "" };
    }
    const P2 = this.livePeople(l.pl, new Set(l.lg ? l.pl : []));
    const side = /* @__PURE__ */ __name((t, q2) => t.map((k) => ({ tg: isBot(k) ? null : Number(k.slice(1)), nick: String(P2[k]?.nick ?? "\u2014"), cap: l.caps[q2] === k, elo: Number(P2[k]?.elo ?? 1e3) })), "side");
    return { ct: side(l.tA, 0), t: side(l.tB, 1), map: MAPS2[l.map] || "", lg: l.lg ?? "" };
  }
  async liveSent(match, tg) {
    if (matchSent(this.liveGet(), match, "u" + tg)) {
      this.liveSave();
      this.liveBroadcast();
    }
  }
  /** «Без скрина»: a line in the match's topic in the registrars' group (when the topic is there). */
  async liveSkipNote(match, tg, over) {
    const m = await this.matchGet(match), r = this.row(tg);
    if (!m) {
      this.sql.exec("INSERT OR IGNORE INTO match_skips (match_id, tg_id, at) VALUES (?, ?, ?)", match, tg, Date.now());
      if (over) await this.liveNoShot(match, "\u0432\u0441\u0435 \u0432\u044B\u0448\u043B\u0438 \u0431\u0435\u0437 \u0441\u043A\u0440\u0438\u043D\u0430");
      return;
    }
    if (!this.env.BOT_TOKEN) return;
    const nick = String(r?.nick ?? tg).replace(/[<>&]/g, "");
    await botApi(this.env.BOT_TOKEN, "sendMessage", { chat_id: m.chat, message_thread_id: m.topic, parse_mode: "HTML", text: `\u{1F6AA} <b>${nick}</b> [<code>${tg}</code>] \u0432\u044B\u0448\u0435\u043B \u0438\u0437 \u043C\u0430\u0442\u0447\u0430 \u0431\u0435\u0437 \u0441\u043A\u0440\u0438\u043D\u0430` });
  }
  /** Who left the match without a screenshot before its topic appeared. */
  async liveSkips(match) {
    return this.sql.exec("SELECT s.tg_id, p.nick FROM match_skips s LEFT JOIN players p ON p.tg_id = s.tg_id WHERE s.match_id = ? ORDER BY s.at", match).toArray().map((x) => ({ tg: Number(x.tg_id), nick: String(x.nick ?? x.tg_id) }));
  }
  /** A match that ended with no screenshot at all: one line for the staff (or for the registrars' chat). */
  async liveNoShot(match, why) {
    if (!await this.once("noshot:" + match)) return;
    this.sql.exec("UPDATE mlog SET st = 'noshot', note = ? WHERE id = ? AND st = 'live'", why, match);
    const people = this.sql.exec("SELECT m.tg_id, p.nick FROM match_meta m LEFT JOIN players p ON p.tg_id = m.tg_id WHERE m.match_id = ?", match).toArray();
    const text = `\u{1F6AA} <b>\u041C\u0430\u0442\u0447 #${match} \u0437\u0430\u043A\u0440\u044B\u0442 \u0431\u0435\u0437 \u0441\u043A\u0440\u0438\u043D\u0430</b> \xB7 ${why}
ELO \u043D\u0435 \u043D\u0430\u0447\u0438\u0441\u043B\u0435\u043D. \u0416\u0438\u0432\u044B\u0435 \u0438\u0433\u0440\u043E\u043A\u0438:
` + people.map((p) => `\u2022 ${escHtml(String(p.nick ?? "\u2014"))} [<code>${p.tg_id}</code>]`).join("\n");
    if (await staffSend(this.env, this, "cancelled", text)) return;
    const chat2 = await this.getSetting("games_chat");
    if (chat2 && this.env.BOT_TOKEN) await botApi(this.env.BOT_TOKEN, "sendMessage", { chat_id: chat2, parse_mode: "HTML", text });
  }
  /** The players voted the game off (7/10): a screenshot that already came must not turn into ELO. */
  async liveCancelNote(match, why) {
    await this.once("mcancel:" + match);
    this.sql.exec("UPDATE mlog SET st = 'cancel', note = ? WHERE id = ?", why, match);
    const m = await this.matchGet(match), g = this.sql.exec("SELECT * FROM mlog WHERE id = ?", match).toArray()[0];
    if (m && m.status === "done") return;
    const R2 = g ? JSON.parse(String(g.roster)) : m?.roster ?? [], line2 = /* @__PURE__ */ __name((p) => `\u2022 ${escHtml(p.nick)}${p.host ? " (\u0445\u043E\u0441\u0442)" : ""}${p.tg ? ` [<code>${p.tg}</code>]` : " [\u0431\u043E\u0442]"}`, "line");
    await staffSend(this.env, this, "cancelled", `\u26D4 <b>\u041C\u0430\u0442\u0447 #${match} \u043E\u0442\u043C\u0435\u043D\u0451\u043D \u0433\u043E\u043B\u043E\u0441\u043E\u0432\u0430\u043D\u0438\u0435\u043C</b> \xB7 7 \u0438\u0437 10
\u{1F3AE} \u041B\u0438\u0433\u0430: ${g?.lg === "q" || m?.lg === "q" ? "Qual League" : "Default"} \xB7 \u041A\u0430\u0440\u0442\u0430: ${escHtml(String(g?.map ?? m?.map ?? "\u2014"))}
\u{1F4DD} \u041F\u0440\u0438\u0447\u0438\u043D\u044B: <b>${escHtml(why || "\u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D\u044B")}</b>

\u{1F535} CT
${R2.filter((p) => p.side === "ct").map(line2).join("\n")}
\u{1F534} T
${R2.filter((p) => p.side === "t").map(line2).join("\n")}

ELO \u043D\u0435 \u043C\u0435\u043D\u044F\u043B\u0441\u044F.`);
    if (!m) return;
    this.sql.exec("UPDATE matches SET cancelled = 1, updated_at = ? WHERE id = ?", Date.now(), match);
    const token = this.env.BOT_TOKEN;
    if (!token) return;
    await botApi(token, "editForumTopic", { chat_id: m.chat, message_thread_id: m.topic, name: `\u26D4 \u041C\u0430\u0442\u0447 #${match} \u043E\u0442\u043C\u0435\u043D\u0451\u043D` });
    await botApi(token, "sendMessage", { chat_id: m.chat, message_thread_id: m.topic, parse_mode: "HTML", text: `\u26D4 <b>\u0418\u0433\u0440\u043E\u043A\u0438 \u043E\u0442\u043C\u0435\u043D\u0438\u043B\u0438 \u043C\u0430\u0442\u0447 \u0433\u043E\u043B\u043E\u0441\u043E\u0432\u0430\u043D\u0438\u0435\u043C (7 \u0438\u0437 10).</b>
\u041F\u0440\u0438\u0447\u0438\u043D\u044B: ${escHtml(why || "\u043D\u0435 \u0443\u043A\u0430\u0437\u0430\u043D\u044B")}
ELO \u043D\u0435 \u043D\u0430\u0447\u0438\u0441\u043B\u044F\u0435\u0442\u0441\u044F. \u0415\u0441\u043B\u0438 \u043E\u0442\u043C\u0435\u043D\u0430 \u043D\u0435\u0447\u0435\u0441\u0442\u043D\u0430\u044F, \u0437\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043C\u0430\u0442\u0447 \u043C\u043E\u0436\u0435\u0442 \u0430\u0434\u043C\u0438\u043D \u0438\u043B\u0438 \u0432\u043B\u0430\u0434\u0435\u043B\u0435\u0446.` });
  }
  async isOnce(key) {
    return this.sql.exec("SELECT 1 FROM once_keys WHERE k = ?", key).toArray().length > 0;
  }
  /** Punished: out of the party and the lobby now; a blocked player's app is cut off too. */
  async liveExpel(tg, blocked) {
    const L = this.liveGet();
    if (expel(L, "u" + tg, blocked)) {
      cleanup(L, Date.now());
      this.liveSave();
      await this.armAlarm();
    }
    if (blocked) for (const ws of this.ctx.getWebSockets("u" + tg)) {
      try {
        ws.send('{"t":"bye","e":"banned"}');
        ws.close(4003, "banned");
      } catch {
      }
    }
    this.liveBroadcast();
  }
  /** Party invitations: 20 an hour from one player, and a minute of rest after a refusal. */
  invLimit(from, to) {
    const now = Date.now();
    this.sql.exec("DELETE FROM inv_log WHERE at < ?", now - 864e5);
    if (Number(this.sql.exec("SELECT COUNT(*) AS n FROM inv_log WHERE from_id = ? AND at > ?", from, now - 36e5).one().n) >= 20) return "inv_many";
    if (this.sql.exec("SELECT 1 FROM inv_log WHERE from_id = ? AND to_id = ? AND no > ?", from, to, now - 6e4).toArray().length) return "inv_no";
    return "";
  }
  /** A picture in the match chat: kept for a day, the chat carries only its id. */
  async chatImg(tg, data) {
    if (typeof data !== "string" || !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(data) || data.length > 7e5) return { ok: false, error: "bad_image" };
    const L = this.liveGet(), me = "u" + tg, l = lobbyOf(L, me), now = Date.now();
    if (!l || l.st !== "room") return { ok: false, error: "no_room" };
    this.sql.exec("DELETE FROM chat_imgs WHERE at < ?", now - 864e5);
    if (Number(this.sql.exec("SELECT COUNT(*) AS n FROM chat_imgs WHERE match_id = ? AND tg_id = ?", l.match, tg).one().n) >= 10) return { ok: false, error: "img_many" };
    const id = [...crypto.getRandomValues(new Uint8Array(12))].map((x) => x.toString(16).padStart(2, "0")).join("");
    const sent = chat(L, me, "", now, id);
    if (!sent.ok) return sent.wait ? { ok: false, error: "cool", wait: secs(sent.wait) } : { ok: false, error: sent.error || "no_room" };
    this.sql.exec("INSERT INTO chat_imgs (id, match_id, tg_id, data, at) VALUES (?, ?, ?, ?, ?)", id, l.match, tg, data, now);
    this.liveSave();
    this.liveBroadcast();
    return { ok: true };
  }
  async chatImgGet(id) {
    const r = this.sql.exec("SELECT data FROM chat_imgs WHERE id = ?", id).toArray()[0];
    return r ? String(r.data) : null;
  }
  /** A complaint from the match room: a ticket for the admins, one per player and match. */
  /** match = 0: from the room of the match that goes on now; otherwise from the page of a played match (its players, a week after it). */
  async matchReport(tg, key, reason, note, match = 0) {
    const why = REPORT_REASONS[reason];
    if (!why) return { ok: false, error: "bad_reason" };
    let no2 = 0, map = "";
    if (match) {
      const x = this.matchRow(match);
      if (!x) return { ok: false, error: "no_match" };
      if (!x.R.some((p) => p.tg === tg)) return { ok: false, error: "not_yours" };
      if (Date.now() - x.at > REPORT_DAYS * DAY) return { ok: false, error: "late" };
      if (key === "u" + tg || !x.R.some((p) => p.tg && "u" + p.tg === key)) return { ok: false, error: "bot" };
      no2 = match;
      map = x.map;
    } else {
      const l = lobbyOf(this.liveGet(), "u" + tg);
      if (!l || l.st !== "room" || !l.pl.includes(key) || key === "u" + tg) return { ok: false, error: "no_room" };
      if (isBot(key)) return { ok: false, error: "bot" };
      no2 = l.match;
      map = MAPS2[l.map] || "";
    }
    const who2 = Number(key.slice(1)), r = this.row(who2);
    if (!r) return { ok: false, error: "no_player" };
    if (!await this.once(`rep:${no2}:${tg}:${who2}`)) return { ok: false, error: "already" };
    if (reason === "cheat") {
      const n = await this.repAdd(who2, tg, no2, "cheat", note);
      if (await this.getSetting("staff_chat")) return { ok: true, id: 0, text: "", rep: { tg: who2, match: no2, note, ...n } };
    }
    const text = `\u0416\u0430\u043B\u043E\u0431\u0430 \u043D\u0430 ${String(r.nick)} [${who2}] \xB7 WalkerX ID ${String(r.gid)}
\u041C\u0430\u0442\u0447 #${no2} \xB7 ${map || "\u2014"}
\u041F\u0440\u0438\u0447\u0438\u043D\u0430: ${why}` + (note ? `
\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0439: ${note}` : "");
    const now = Date.now();
    this.sql.exec("INSERT INTO tickets (tg_id, topic, match_id, status, at, updated, auto) VALUES (?, 'player', ?, 'open', ?, ?, 1)", tg, no2, now, now);
    const id = Number(this.sql.exec("SELECT last_insert_rowid() AS id").one().id);
    this.sql.exec("INSERT INTO ticket_msgs (ticket_id, tg_id, staff, text, at) VALUES (?, ?, 0, ?, ?)", id, tg, text, now);
    return { ok: true, id, text };
  }
  /* ---------- match history and the page of a match ---------- */
  /** Matches of the player's calibration: their ELO stays «?» for good. */
  calSet(tg, lg = "") {
    const played = this.playedOf(tg, lg);
    const ids = this.sql.exec("SELECT match_id FROM elo_log WHERE tg_id = ? AND lg = ? ORDER BY created_at, match_id", tg, lg).toArray().map((x) => Number(x.match_id));
    return new Set(ids.slice(0, Math.max(0, CALIB_MATCHES - Math.max(0, played - ids.length))));
  }
  /** What became of a match, from its rows in «matches» and «mlog». */
  matchSt(m, g, rejected) {
    if (m && m.status != null) return m.status === "done" ? "done" : Number(m.cancelled) === 1 ? "cancel" : Number(m.cancelled) === 2 ? "void" : rejected ? "rej" : "wait";
    if (g && g.st === "live") return this.liveGet().lobbies.some((l) => l.st === "room" && !l.done && l.match === Number(g.id)) ? "live" : "noshot";
    return g && g.st === "cancel" ? "cancel" : "noshot";
  }
  /** Every match of a player in one league, newest first, 20 at a time (before = the last id the app has). */
  async matchList(viewer, key, lg, before) {
    const tg = key ? this.targetOf(key) : viewer, r0 = tg ? this.row(tg) : null;
    if (!tg || !r0) return { ok: false, error: "no_player" };
    const cal = this.calSet(tg, lg), mine = tg === viewer;
    const rows = this.sql.exec(`SELECT x.id, COALESCE(m.map, g.map) AS map, m.status, m.cancelled, m.score, m.created_at AS mat, g.id AS gid, g.st, g.at AS gat, e.win, e.k, e.a, e.d, e.before, e.after, e.rt, e.created_at AS eat, j.why
      FROM (SELECT match_id AS id FROM match_meta WHERE tg_id = ? UNION SELECT match_id FROM elo_log WHERE tg_id = ?) x
      LEFT JOIN matches m ON m.id = x.id LEFT JOIN mlog g ON g.id = x.id LEFT JOIN elo_log e ON e.match_id = x.id AND e.tg_id = ? LEFT JOIN match_rej j ON j.match_id = x.id AND j.tg_id = ?
      WHERE x.id < ? AND (m.id IS NOT NULL OR g.id IS NOT NULL) AND COALESCE(m.lg, g.lg, '') = ? ORDER BY x.id DESC LIMIT 21`, tg, tg, tg, tg, before > 0 ? before : 1e12, lg).toArray();
    const list = rows.slice(0, 20).map((r) => {
      const has = r.win != null, win = !!Number(r.win), c = cal.has(Number(r.id)), s = scoreOf(r.score);
      return {
        id: Number(r.id),
        map: String(r.map ?? ""),
        lg,
        st: this.matchSt(r, { st: r.st, id: r.gid }, mine && r.why != null),
        win,
        k: Number(r.k ?? 0),
        a: Number(r.a ?? 0),
        d: Number(r.d ?? 0),
        delta: has && !c ? Number(r.after) - Number(r.before) : null,
        cal: c,
        score: s && has ? win ? s : [s[1], s[0]] : null,
        rt: r.rt == null ? null : Math.round(Number(r.rt) * 100) / 100,
        at: Number(r.mat ?? r.gat ?? r.eat ?? 0)
      };
    });
    return { ok: true, list, more: rows.length > 20, nick: String(r0.nick) };
  }
  /** One player's registered matches on one map: the totals and the rows, newest first, 20 at a time. */
  async mapList(key, viewer, lg, map, before) {
    const tg = key ? this.targetOf(key) : viewer, r0 = tg ? this.row(tg) : null;
    if (!tg || !r0) return { ok: false, error: "no_player" };
    if (!map) return { ok: false, error: "no_map" };
    const cal = this.calSet(tg, lg);
    const all = this.sql.exec("SELECT e.match_id AS id, e.win, e.k, e.a, e.d, e.before, e.after FROM elo_log e JOIN matches m ON m.id = e.match_id WHERE e.tg_id = ? AND e.lg = ? AND m.map = ?", tg, lg, map).toArray();
    const sum = { n: 0, w: 0, k: 0, a: 0, d: 0, elo: null };
    for (const x of all) {
      sum.n++;
      sum.w += Number(x.win) ? 1 : 0;
      sum.k += Number(x.k);
      sum.a += Number(x.a);
      sum.d += Number(x.d);
      if (!cal.has(Number(x.id))) sum.elo = (sum.elo ?? 0) + Number(x.after) - Number(x.before);
    }
    const rows = this.sql.exec(`SELECT e.match_id AS id, e.win, e.k, e.a, e.d, e.before, e.after, e.created_at AS eat, m.roster, m.stats, m.score, m.winner, m.created_at AS mat
      FROM elo_log e JOIN matches m ON m.id = e.match_id WHERE e.tg_id = ? AND e.lg = ? AND m.map = ? AND e.match_id < ? ORDER BY e.match_id DESC LIMIT 21`, tg, lg, map, before > 0 ? before : 1e12).toArray();
    const list = rows.slice(0, 20).map((r) => {
      const id = Number(r.id), win = !!Number(r.win), c = cal.has(id), s = scoreOf(r.score);
      let R2 = [], st = {};
      try {
        R2 = JSON.parse(String(r.roster));
        st = r.stats ? JSON.parse(String(r.stats)) : {};
      } catch {
      }
      const side = R2.find((p) => p.tg === tg)?.side ?? "";
      return { id, side, win, k: Number(r.k), a: Number(r.a), d: Number(r.d), delta: c ? null : Number(r.after) - Number(r.before), mvp: !!r.winner && mvpTg(R2, st, s ? s[0] + s[1] : 24) === tg, at: Number(r.mat ?? r.eat ?? 0) };
    });
    return { ok: true, nick: String(r0.nick), sum, list, more: rows.length > 20 };
  }
  /** Who played a match, whatever became of it. */
  matchRow(id) {
    const m = this.sql.exec("SELECT roster, map, created_at AS at FROM matches WHERE id = ?", id).toArray()[0] ?? this.sql.exec("SELECT roster, map, at FROM mlog WHERE id = ?", id).toArray()[0];
    return m ? { R: JSON.parse(String(m.roster)), map: String(m.map ?? ""), at: Number(m.at) } : null;
  }
  /** One match: the score, both teams with their numbers, or what it waits for. */
  async matchPage(viewer, id) {
    const m = this.sql.exec("SELECT * FROM matches WHERE id = ?", id).toArray()[0] ?? null, g = this.sql.exec("SELECT * FROM mlog WHERE id = ?", id).toArray()[0] ?? null;
    if (!m && !g) return { ok: false, error: "no_match" };
    const R2 = JSON.parse(String((m ?? g).roster)), done = !!m && m.status === "done", lg = (m ?? g).lg === "q" ? "q" : "";
    const stats = done && m.stats ? JSON.parse(String(m.stats)) : {}, s = done ? scoreOf(m.score) : null, winner = done && m.winner ? m.winner : "";
    const log = new Map(this.sql.exec("SELECT * FROM elo_log WHERE match_id = ?", id).toArray().map((x) => [Number(x.tg_id), x]));
    const P2 = new Map(this.players(R2.filter((p) => p.tg).map((p) => p.tg)).map((p) => [p.key, p]));
    const hostTg = g ? JSON.parse(String(g.roster)).find((p) => p.host)?.key : void 0;
    const at = Number(m?.created_at ?? g?.at ?? 0), can2 = R2.some((p) => p.tg === viewer) && Date.now() - at <= REPORT_DAYS * DAY, pre = `rep:${id}:${viewer}:`;
    const sentReps = can2 ? new Set(this.sql.exec("SELECT k FROM once_keys WHERE k >= ? AND k < ?", pre, pre + ";").toArray().map((x) => String(x.k).slice(pre.length))) : /* @__PURE__ */ new Set();
    const seat = /* @__PURE__ */ __name((p) => {
      const u = p.tg ? P2.get("u" + p.tg) : void 0, l = p.tg ? log.get(p.tg) : void 0, st2 = stats[p.key], now = !done && !lg && u ? u : null, cal = !p.tg ? false : done ? this.calSet(p.tg, lg).has(id) : this.playedOf(p.tg, lg) < CALIB_MATCHES;
      const kad = st2 && st2.length === 3 ? [st2[0], st2[1], st2[2]] : null;
      return {
        k: u ? u.key : "",
        nick: u?.nick ?? p.nick,
        tag: u?.ct ?? "",
        tc: u?.cc ?? "",
        nc: u?.nc ?? "",
        av: !!u?.av,
        cap: p.cap,
        host: hostTg !== void 0 && p.key === hostTg,
        bot: !p.tg,
        kad,
        rt: kad ? Math.round(ratingOf(kad[0], kad[1], kad[2], s ? s[0] + s[1] : 24) * 100) / 100 : null,
        elo: cal ? null : l ? Number(l.after) : now ? now.elo : p.tg ? null : p.elo ?? null,
        delta: l && !cal ? Number(l.after) - Number(l.before) : null,
        cal,
        mvp: false,
        fEq: u?.fEq ?? -1,
        bEq: u?.bEq ?? -1,
        vs: u?.vs ?? "",
        bn: !!u?.bn,
        rep: !can2 || !u || p.tg === viewer ? 0 : sentReps.has(String(p.tg)) ? 2 : 1
      };
    }, "seat");
    const ct = R2.filter((p) => p.side === "ct").map(seat), t = R2.filter((p) => p.side === "t").map(seat);
    const all = [...ct, ...t], mv = winner ? mvpOf(all.flatMap((p, i) => p.kad ? [{ key: String(i), k: p.kad[0], a: p.kad[1], d: p.kad[2] }] : []), s ? s[0] + s[1] : 24) : null;
    if (mv !== null) all[Number(mv)].mvp = true;
    const me = R2.find((p) => p.tg === viewer), why = me ? await this.rejOf(id, viewer) : "", st = this.matchSt(m, g, !!why && !done);
    const sent = this.sql.exec("SELECT 1 FROM match_reports WHERE match_id = ? AND tg_id = ?", id, viewer).toArray().length > 0;
    const send = !!me && !sent && (st === "rej" || st === "wait" && !!m || st === "noshot" && !!g && Number(g.at) > Date.now() - DAY);
    return { ok: true, m: { id, map: String((m ?? g).map ?? ""), lg, st, why: st === "rej" ? why : st === "cancel" ? String(g?.note ?? "") : "", at, score: s && winner ? winner === "ct" ? s : [s[1], s[0]] : null, winner, mine: me ? me.side : "", ct, t, send, rep: can2 } };
  }
  /* ---------- messages held back by Telegram's limits ---------- */
  /** True while older messages to this chat still wait: a new one gets in line behind them. */
  async tgWaiting(chat2) {
    return this.sql.exec("SELECT 1 FROM tgq WHERE chat = ? LIMIT 1", chat2).toArray().length > 0;
  }
  async tgPush(chat2, method, body, after, sec = 0) {
    const now = Date.now(), last = Number(this.sql.exec("SELECT MAX(due) AS d FROM tgq WHERE chat = ?", chat2).one().d ?? 0);
    this.sql.exec("INSERT INTO tgq (chat, method, body, after, at, due) VALUES (?, ?, ?, ?, ?, ?)", chat2, method, JSON.stringify(body), after, now, Math.max(last, now + sec * 1e3 + 200));
    this.sql.exec("DELETE FROM tgq WHERE id <= (SELECT MAX(id) - 2000 FROM tgq)");
    await this.armAlarm();
  }
  tgDue() {
    const d = this.sql.exec("SELECT MIN(due) AS d FROM tgq").one().d;
    return d == null ? Infinity : Number(d);
  }
  /** One message to each chat that is due; a group takes about 20 a minute, so the next one goes 3 seconds later. */
  async tgStep() {
    const token = this.env.BOT_TOKEN, seen2 = /* @__PURE__ */ new Set();
    for (const q2 of this.sql.exec("SELECT * FROM tgq WHERE due <= ? ORDER BY id LIMIT 200", Date.now() + 100).toArray()) {
      const chat2 = String(q2.chat), id = Number(q2.id);
      if (seen2.has(chat2)) continue;
      seen2.add(chat2);
      if (!token) {
        this.sql.exec("DELETE FROM tgq WHERE id = ?", id);
        continue;
      }
      const body = JSON.parse(String(q2.body));
      let r = await botApi(token, String(q2.method), body);
      let wait = waitAsked(r) || (!r.ok && /^network|HTTP 5/.test(r.description || "") ? 5 : 0);
      if (!r.ok && !wait) {
        for (const k of ["text", "caption"]) if (typeof body[k] === "string") body[k] = plainHtml(body[k]);
        r = await botApi(token, String(q2.method), body);
        wait = waitAsked(r);
      }
      if (wait && Number(q2.tries) < 30) {
        this.sql.exec("UPDATE tgq SET tries = tries + 1 WHERE id = ?", id);
        this.sql.exec("UPDATE tgq SET due = ? WHERE chat = ?", Date.now() + wait * 1e3 + 300, chat2);
        continue;
      }
      this.sql.exec("DELETE FROM tgq WHERE id = ?", id);
      this.sql.exec("UPDATE tgq SET due = ? WHERE chat = ?", Date.now() + 3100, chat2);
      if (!r.ok) {
        console.warn("held message refused", q2.method, r.description);
        continue;
      }
      const [what, arg] = String(q2.after).split(":");
      if (what === "pay") await this.econPayMsg(Number(arg), chat2, r.result.message_id);
      else if (what === "chk") await this.checkMsg(chat2, r.result.message_id, Number(arg), "card");
      else if (what === "shot") await this.setSetting("shot_msg:" + arg, `${chat2}:${r.result.message_id}`);
    }
  }
  /* ---------- broadcasts: a dozen people a second, from the alarm ---------- */
  async bcastNew(text, host, byNick) {
    const count = (await this.botUserIds()).length, now = Date.now();
    this.sql.exec("INSERT INTO bcasts (text, host, by_nick, total, at) VALUES (?, ?, ?, ?, ?)", text, host, byNick, count, now);
    this.sql.exec("INSERT INTO notifs (tg_id, kind, title, body, at) SELECT tg_id, 'news', '\u041D\u043E\u0432\u043E\u0441\u0442\u0438 Clutch', ?, ? FROM players", text.slice(0, 600), now);
    this.liveBroadcast();
    await this.armAlarm();
    return { count };
  }
  async bcastLast() {
    const b = this.sql.exec("SELECT * FROM bcasts ORDER BY id DESC LIMIT 1").toArray()[0];
    return b ? { total: Number(b.total), sent: Number(b.sent), failed: Number(b.failed), done: b.done_at != null, at: Number(b.at), text: String(b.text).slice(0, 120) } : null;
  }
  bcastNext = 0;
  bcastDue() {
    return this.sql.exec("SELECT 1 FROM bcasts WHERE done_at IS NULL LIMIT 1").toArray().length ? this.bcastNext : Infinity;
  }
  async bcastStep() {
    const b = this.sql.exec("SELECT * FROM bcasts WHERE done_at IS NULL ORDER BY id LIMIT 1").toArray()[0], token = this.env.BOT_TOKEN;
    if (!b) return;
    const id = Number(b.id), ids = this.sql.exec("SELECT tg_id FROM bot_users WHERE tg_id > ? ORDER BY tg_id LIMIT 12", Number(b.cur)).toArray().map((x) => Number(x.tg_id));
    if (!ids.length || !token) {
      this.sql.exec("UPDATE bcasts SET done_at = ? WHERE id = ?", Date.now(), id);
      await logBroadcastDone(this.env, this, String(b.by_nick ?? ""), Number(b.sent), Number(b.failed), String(b.text)).catch(() => void 0);
      return;
    }
    this.sql.exec("UPDATE bcasts SET cur = ? WHERE id = ?", ids[ids.length - 1], id);
    const want = [];
    for (const x of ids) if ((await this.prefsOf(x)).ntfNews !== false) want.push(x);
    const got = await Promise.all(want.map((x) => dm(token, String(b.host), x, `<blockquote>${em("mega")} <b>CLUTCH FACEIT</b></blockquote>
${escHtml(String(b.text))}`, { text: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch", icon: "game" }).catch(() => false)));
    const n = got.filter(Boolean).length;
    this.sql.exec("UPDATE bcasts SET sent = sent + ?, failed = failed + ? WHERE id = ?", n, got.length - n, id);
    this.bcastNext = Date.now() + 1e3;
  }
  /* ---------- the staff changes a player, a clan ---------- */
  /** A new nick or WalkerX ID, no avatar. The lists of forbidden words do not bind the staff, somebody else's nick does. */
  async adminEdit(by, byNick, tg, f, v, reason) {
    const r = this.row(tg), now = Date.now();
    if (!r) return { ok: false, error: "no_player" };
    let before = "", after = "";
    if (f === "nick") {
      const nick = cleanNick2(v);
      if (!nick) return { ok: false, error: "bad_nick" };
      if (nick === String(r.nick)) return { ok: false, error: "same_nick" };
      if (this.nickUsed(nick, tg)) return { ok: false, error: "nick_taken" };
      this.sql.exec("UPDATE players SET nick = ?, nick_key = ?, nick_sk = ?, updated_at = ? WHERE tg_id = ?", nick, nickKey(nick), skeleton(nick), now, tg);
      before = String(r.nick);
      after = nick;
    } else if (f === "gid") {
      const gid = cleanGid(v);
      if (!gid) return { ok: false, error: "bad_gid" };
      if (gid === String(r.gid)) return { ok: false, error: "same" };
      if (this.sql.exec("SELECT 1 FROM players WHERE gid_key = ? AND tg_id != ?", gid.toLowerCase(), tg).toArray().length) return { ok: false, error: "gid_taken" };
      this.sql.exec("UPDATE players SET gid = ?, gid_key = ?, updated_at = ? WHERE tg_id = ?", gid, gid.toLowerCase(), now, tg);
      before = String(r.gid);
      after = gid;
    } else if (f === "avatar") {
      if (!r.avatar) return { ok: false, error: "no_avatar" };
      this.sql.exec("UPDATE players SET avatar = NULL, updated_at = ? WHERE tg_id = ?", now, tg);
      before = "\u0441\u0432\u043E\u044F \u0430\u0432\u0430\u0442\u0430\u0440\u043A\u0430";
      after = "\u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u043D\u0430\u044F";
    } else return { ok: false, error: "bad_field" };
    this.logAction(by, byNick, "edit", tg, `${EDIT_NAME[f]}: ${before} \u2192 ${after} \xB7 ${reason}`);
    this.liveBroadcast();
    return { ok: true, before, after };
  }
  /** Deletes an account: the person can register again from zero. Matches keep the nick, punishments stay with the Telegram id. */
  async adminDelete(by, byNick, tg, reason) {
    const r = this.row(tg);
    if (!r) return { ok: false, error: "no_player" };
    const own3 = await this.getSetting("owner_id");
    if (own3 && Number(own3) === tg) return { ok: false, error: "owner" };
    const l = lobbyOf(this.liveGet(), "u" + tg);
    if (l && l.st !== "wait") return { ok: false, error: "in_match" };
    await this.liveExpel(tg, false);
    const m = this.memberOf(tg);
    if (m && m.role === "leader") {
      const next = this.sql.exec("SELECT m.tg_id FROM clan_members m JOIN players p ON p.tg_id = m.tg_id WHERE m.clan_id = ? AND m.tg_id != ? ORDER BY m.role = 'deputy' DESC, p.elo DESC LIMIT 1", m.clan, tg).toArray()[0];
      if (next) {
        this.clanLead(m.clan, Number(next.tg_id));
        await this.notify(Number(next.tg_id), "clan", "\u0422\u044B \u043B\u0438\u0434\u0435\u0440 \u043A\u043B\u0430\u043D\u0430", "\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u043F\u0440\u0435\u0436\u043D\u0435\u0433\u043E \u043B\u0438\u0434\u0435\u0440\u0430 \u0443\u0434\u0430\u043B\u0451\u043D, \u043B\u0438\u0434\u0435\u0440\u0441\u0442\u0432\u043E \u043F\u0435\u0440\u0435\u0448\u043B\u043E \u043A \u0442\u0435\u0431\u0435.");
      } else this.clanWipe(m.clan);
    }
    this.ctx.storage.transactionSync(() => {
      for (const [t, c] of [
        ["site_sess", "tg_id"],
        ["site_pass", "tg_id"],
        ["friends", "a"],
        ["friends", "b"],
        ["friend_reqs", "from_id"],
        ["friend_reqs", "to_id"],
        ["blocks", "a"],
        ["blocks", "b"],
        ["clan_members", "tg_id"],
        ["clan_reqs", "tg_id"],
        ["clan_invs", "tg_id"],
        ["items", "tg_id"],
        ["notifs", "tg_id"],
        ["ach_claims", "tg_id"],
        ["ach_seen", "tg_id"],
        ["elo_log", "tg_id"],
        ["match_meta", "tg_id"],
        ["match_rej", "tg_id"],
        ["roles", "tg_id"],
        ["econ_log", "tg_id"],
        ["checks", "tg_id"],
        ["cheat_reps", "tg_id"],
        ["abanners", "tg_id"],
        ["ab_meta", "tg_id"],
        ["players", "tg_id"]
      ]) this.sql.exec(`DELETE FROM ${t} WHERE ${c} = ?`, tg);
      this.sql.exec("UPDATE tickets SET status = 'closed' WHERE tg_id = ?", tg);
      this.sql.exec("UPDATE players SET ref_by = NULL WHERE ref_by = ?", tg);
    });
    this.staffIds = null;
    this.logAction(by, byNick, "delete", tg, `${r.nick} \xB7 WalkerX ID ${r.gid} \xB7 ${r.elo} ELO, \u043C\u0430\u0442\u0447\u0435\u0439 ${r.played} \xB7 ${reason}`);
    for (const ws of this.ctx.getWebSockets("u" + tg)) {
      try {
        ws.close(4004, "deleted");
      } catch {
      }
    }
    this.liveBroadcast();
    return { ok: true, nick: String(r.nick) };
  }
  clanLead(clan, tg) {
    this.sql.exec("UPDATE clan_members SET role = 'member' WHERE clan_id = ? AND role = 'leader'", clan);
    this.sql.exec("UPDATE clan_members SET role = 'leader' WHERE tg_id = ? AND clan_id = ?", tg, clan);
    this.sql.exec("UPDATE clans SET leader = ? WHERE id = ?", tg, clan);
  }
  /** The staff and a clan: another name or tag, no avatar, another leader (the old one is blocked or gone), delete. Costs nothing. */
  async clanAdmin(by, byNick, id, act, v, reason) {
    const b = this.clanBrief(id);
    if (!b) return { ok: false, error: "no_clan" };
    const name2 = `[${b.tag}] ${b.name}`, all = this.sql.exec("SELECT tg_id FROM clan_members WHERE clan_id = ?", id).toArray().map((x) => Number(x.tg_id));
    let text = "", tell2 = [b.leader];
    if (act === "name") {
      const n = cleanClanName(v);
      if (!n) return { ok: false, error: "bad_clan_name" };
      if (this.sql.exec("SELECT 1 FROM clans WHERE name_key = ? AND id != ?", clanKey(n), id).toArray().length) return { ok: false, error: "clan_name_taken" };
      this.sql.exec("UPDATE clans SET name = ?, name_key = ? WHERE id = ?", n, clanKey(n), id);
      text = `\u041D\u043E\u0432\u043E\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435: ${n}`;
    } else if (act === "tag") {
      const t = cleanTag(v);
      if (!t) return { ok: false, error: "bad_tag" };
      if (this.sql.exec("SELECT 1 FROM clans WHERE tag_key = ? AND id != ?", clanKey(t), id).toArray().length) return { ok: false, error: "tag_taken" };
      this.sql.exec("UPDATE clans SET tag = ?, tag_key = ? WHERE id = ?", t, clanKey(t), id);
      text = `\u041D\u043E\u0432\u044B\u0439 \u0442\u0435\u0433: [${t}]`;
    } else if (act === "avatar") {
      this.sql.exec("UPDATE clans SET avatar = NULL, av_ver = 0, descr = '' WHERE id = ?", id);
      this.sql.exec("UPDATE clans SET bn = -1 WHERE id = ?", id);
      this.sql.exec("DELETE FROM abanners WHERE tg_id = ?", -id);
      text = "\u0410\u0432\u0430\u0442\u0430\u0440\u043A\u0430, \u0431\u0430\u043D\u043D\u0435\u0440 \u0438 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u0443\u0431\u0440\u0430\u043D\u044B";
    } else if (act === "leader") {
      const tg = this.targetOf(v);
      if (!tg || !all.includes(tg)) return { ok: false, error: "not_member" };
      if (tg === b.leader) return { ok: false, error: "same" };
      this.clanLead(id, tg);
      text = `\u041D\u043E\u0432\u044B\u0439 \u043B\u0438\u0434\u0435\u0440: ${String(this.row(tg)?.nick ?? tg)}`;
      tell2 = [b.leader, tg];
    } else if (act === "delete") {
      this.clanWipe(id);
      text = "\u041A\u043B\u0430\u043D \u0443\u0434\u0430\u043B\u0451\u043D";
      tell2 = all;
    } else return { ok: false, error: "bad_act" };
    this.logAction(by, byNick, "clan", null, `${name2}: ${text} \xB7 ${reason}`);
    for (const tg of tell2) await this.notify(tg, "clan", `\u041A\u043B\u0430\u043D ${name2}: \u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0438`, `${text}.
\u041F\u0440\u0438\u0447\u0438\u043D\u0430: ${reason}`);
    this.liveBroadcast();
    return { ok: true, clan: name2, text, tell: tell2 };
  }
  /* ---------- player rating ---------- */
  avgOf(tg) {
    const r = this.sql.exec("SELECT kills, played, base_played FROM players WHERE tg_id = ?", tg).one(), sp = Number(r.played) - Number(r.base_played ?? 0);
    return sp > 0 ? (Number(r.kills) / sp).toFixed(1) : "\u2014";
  }
  topRow(p, n, me, lg = "") {
    if (lg) {
      const r = this.row(Number(p.key.slice(1))), m = Number(r.q_played);
      return { ...p, base: p, n, me, elo: Number(r.q_elo), played: m, sp: m, wins: Number(r.q_wins), kd: kdOf(Number(r.q_kills), Number(r.q_deaths)), avg: m ? (Number(r.q_kills) / m).toFixed(1) : "\u2014", wr: m ? Math.round(Number(r.q_wins) / m * 100) : 0 };
    }
    return { ...p, n, me, avg: this.avgOf(Number(p.key.slice(1))), wr: p.sp ? Math.round(p.wins / p.sp * 100) : 0 };
  }
  /** Top 100 calibrated players by ELO; my neighbours when I am further down. Same ELO = same place, like in the profile. */
  async top(tg, lg = "") {
    const out = this.outSql();
    const rows = (lg ? this.sql.exec(`SELECT tg_id, q_elo AS elo FROM players WHERE (st_fpl > 0 OR st_ql > ?) AND q_played >= ?${out} ORDER BY q_elo DESC, q_wins DESC, tg_id`, Date.now(), CALIB_MATCHES) : this.sql.exec(`SELECT tg_id, elo FROM players WHERE played >= ?${out} ORDER BY elo DESC, wins DESC, tg_id`, CALIB_MATCHES)).toArray().map((r) => ({ tg: Number(r.tg_id), elo: Number(r.elo) }));
    const place = [];
    rows.forEach((r, i) => {
      place[i] = i && rows[i - 1].elo === r.elo ? place[i - 1] : i + 1;
    });
    const cut = /* @__PURE__ */ __name((a, b) => {
      const part = rows.slice(a, b), P2 = /* @__PURE__ */ new Map();
      for (let i = 0; i < part.length; i += 50) for (const p of this.players(part.slice(i, i + 50).map((x) => x.tg))) P2.set(p.key, p);
      return part.map((x, i) => {
        const p = P2.get("u" + x.tg);
        return p ? this.topRow(p, place[a + i], x.tg === tg, lg) : null;
      }).filter((x) => !!x);
    }, "cut");
    const at = rows.findIndex((r) => r.tg === tg);
    return { list: cut(0, 100), near: at >= 100 ? cut(at - 1, at + 2) : [], total: rows.length };
  }
  /** Another player's page: the last matches. During calibration only won or lost, never the numbers. */
  /** Letters of the patches the player claimed, in the profile order. */
  patchesOf(tg) {
    const got = new Set(this.sql.exec("SELECT id FROM ach_claims WHERE tg_id = ? AND id LIKE 'pt!_%' ESCAPE '!'", tg).toArray().map((x) => String(x.id)));
    return PATCHES.filter(([id]) => got.has(id)).map(([, l]) => l).join("");
  }
  async playerPage(key, viewer = 0) {
    const tg = /^u\d+$/.test(key) ? Number(key.slice(1)) : 0, p = tg ? this.players([tg])[0] : null;
    if (!p) return { ok: false, error: "no_player" };
    const r = this.row(tg), q2 = qualOn(r) ? this.hideCal({ ...this.qualOf(r), std: null, until: 0 }) : null, S = this.achStats(tg), pts = {};
    if (S) {
      for (const a of achList(S, /* @__PURE__ */ new Map())) if (a.pt) pts[a.pt] = [a.have, a.goal];
    }
    return { ok: true, q: q2, pts, maps: p.played < CALIB_MATCHES ? [] : this.pstats(tg).maps, blocked: this.blockedBy(viewer, tg), player: { ...p, pt: this.patchesOf(tg) }, avg: this.avgOf(tg), hist: this.hist(tg).map(hideMatch) };
  }
  /** What others see of a league profile while its owner is calibrating: matches won or lost, no ELO, no maps. */
  hideCal(q2) {
    return { ...q2, hist: q2.hist.map(hideMatch), ...q2.played < CALIB_MATCHES ? { elo: START_ELO, maps: [], chart: [] } : {} };
  }
  /** Extra screenshots of a match (the first one is matches.file_id): the registrar can pick which one the bot reads. */
  async shotAdd(match, tg, fileId) {
    const n = Number(this.sql.exec("SELECT COUNT(*) AS n FROM match_shots WHERE match_id = ?", match).one().n) + 1;
    this.sql.exec("INSERT INTO match_shots (match_id, n, tg_id, file_id, at) VALUES (?, ?, ?, ?, ?)", match, n, tg, fileId, Date.now());
    return n;
  }
  async shotGet(match, n) {
    const r = this.sql.exec("SELECT file_id FROM match_shots WHERE match_id = ? AND n = ?", match, n).toArray()[0];
    return r ? String(r.file_id) : null;
  }
  async onceDel(key) {
    this.sql.exec("DELETE FROM once_keys WHERE k = ?", key);
  }
  /* ================= achievements (src/ach.ts, src/achievements.json) ================= */
  /** Keeps the level banner in step with the level: the banner of the current level (current season set),
   *  plus every level 10 banner ever reached. A worn level banner that goes is replaced by the new one. */
  achSync(tg) {
    const r = this.row(tg);
    if (!r) return { cur: null };
    this.econEnsure(tg);
    const cur = levelBanner(Number(r.elo), Number(r.played));
    if (cur != null && Number(r.elo) > Number(r.ach_maxelo ?? 0)) this.sql.exec("UPDATE players SET ach_maxelo = ? WHERE tg_id = ?", Number(r.elo), tg);
    const lv = [...LEVEL_ALL];
    const rows = this.sql.exec(`SELECT id, idx, status FROM items WHERE tg_id = ? AND kind = 'banner' AND idx IN (${lv.map(() => "?").join(",")})`, tg, ...lv).toArray();
    const own3 = rows.filter((x) => x.status === "own"), first = !rows.length;
    const drop = own3.filter((x) => Number(x.idx) !== cur && !LEVEL_TEN.has(Number(x.idx)));
    const has = own3.some((x) => Number(x.idx) === cur);
    if (!drop.length && (cur == null || has)) return { cur };
    let p = {};
    try {
      p = r.progress ? JSON.parse(String(r.progress)) : {};
    } catch {
      p = {};
    }
    const key = typeof p.bEq === "number" && p.bEq >= AB ? "pB" : "bEq";
    const worn = typeof p[key] === "number" ? p[key] : -1;
    const now = Date.now();
    this.ctx.storage.transactionSync(() => {
      for (const x of drop) this.sql.exec("UPDATE items SET status = 'gone', done_at = ? WHERE id = ?", now, Number(x.id));
      if (cur != null && !has) {
        const old = rows.find((x) => Number(x.idx) === cur);
        if (old) this.sql.exec("UPDATE items SET status = 'own', done_at = NULL, at = ? WHERE id = ?", now, Number(old.id));
        else this.sql.exec("INSERT INTO items (tg_id, kind, idx, src, at) VALUES (?, 'banner', ?, '\u0423\u0440\u043E\u0432\u0435\u043D\u044C', ?)", tg, cur, now);
      }
      const wornGone = drop.some((x) => Number(x.idx) === worn);
      if (cur != null && (wornGone || first && worn < 0)) p[key] = cur;
      else if (wornGone) p[key] = -1;
      if (p[key] !== worn) this.sql.exec("UPDATE players SET progress = ? WHERE tg_id = ?", JSON.stringify(p), tg);
    });
    return { cur };
  }
  /** Every counter the achievements look at, from the match log and the other tables (counts the past too). */
  achStats(tg) {
    const r = this.row(tg);
    if (!r) return null;
    const played = Number(r.played), elo2 = Number(r.elo);
    const rows = this.sql.exec(`SELECT e.match_id AS id, e.win, e.k, e.a, e.d, e.after, e.lg, e.created_at AS at, m.map, m.score, m.roster, m.stats, m.winner, m.created_at AS mat
      FROM elo_log e LEFT JOIN matches m ON m.id = e.match_id WHERE e.tg_id = ? ORDER BY e.created_at, e.match_id`, tg).toArray();
    const meta = new Map(this.sql.exec("SELECT match_id, host, party FROM match_meta WHERE tg_id = ?", tg).toArray().map((x) => [Number(x.match_id), x]));
    const off = Math.max(0, played - rows.filter((x) => !x.lg).length);
    const S = {
      played: Math.max(played + Number(r.q_played), rows.length),
      wins: 0,
      calibrated: played >= 10,
      calWins: 0,
      calFail: off > 0,
      maxElo: played >= 10 ? Math.max(elo2, Number(r.ach_maxelo ?? 0)) : 0,
      streak: 0,
      kills: 0,
      assists: 0,
      maxK: 0,
      k30: 0,
      kd2: 0,
      kd3: 0,
      zen: false,
      mvp: 0,
      maps: 0,
      close: 0,
      clean: 0,
      day: 0,
      week: 0,
      night: 0,
      friends: 0,
      clan: 0,
      party: 0,
      mates: 0,
      cap: 0,
      host: 0,
      cases: 0,
      lucky: false,
      daily: 0,
      spins: 0
    };
    const pun = Number(this.sql.exec("SELECT MAX(at) AS t FROM punishments WHERE tg_id = ? AND lifted_at IS NULL", tg).one().t ?? 0);
    const maps = /* @__PURE__ */ new Map(), perDay = /* @__PURE__ */ new Map();
    let run = 0, dn = off;
    rows.forEach((x) => {
      const win = !!Number(x.win), k = Number(x.k), d = Number(x.d), t = Number(x.mat ?? x.at) || Number(x.at);
      const n = x.lg ? 0 : ++dn;
      if (n && n <= 10 && !off) {
        if (win) S.calWins++;
        else S.calFail = true;
      }
      if (n >= 10) S.maxElo = Math.max(S.maxElo, Number(x.after));
      if (win) S.wins++;
      run = win ? run + 1 : 0;
      S.streak = Math.max(S.streak, run);
      S.kills += k;
      S.assists += Number(x.a);
      S.maxK = Math.max(S.maxK, k);
      if (k >= 30) S.k30++;
      if (k >= 15 && k >= 2 * Math.max(1, d)) S.kd2++;
      if (k >= 20 && k >= 3 * Math.max(1, d)) S.kd3++;
      if (win && d === 0 && k >= 10) S.zen = true;
      if (Number(x.at) > pun) S.clean++;
      const day2 = mskDayNo(t);
      perDay.set(day2, (perDay.get(day2) ?? 0) + 1);
      if (win && mskHour(t) < 6) S.night++;
      const mm = meta.get(Number(x.id));
      if (mm && Number(mm.host)) S.host++;
      if (win && mm && Number(mm.party)) S.party++;
      let sc = null;
      try {
        sc = x.score ? JSON.parse(String(x.score)) : null;
      } catch {
        sc = null;
      }
      let roster = [], stats = {};
      try {
        roster = x.roster ? JSON.parse(String(x.roster)) : [];
        stats = x.stats ? JSON.parse(String(x.stats)) : {};
      } catch {
        roster = [];
      }
      if (mvpTg(roster, stats, sc && sc.length === 2 ? sc[0] + sc[1] : 24) === tg) S.mvp++;
      if (!win) return;
      if (x.map) {
        const sl = String(x.map).toLowerCase().replace(/\s+/g, "");
        if (sl) maps.set(sl, (maps.get(sl) ?? 0) + 1);
      }
      if (sc && sc.length === 2 && Math.min(sc[0], sc[1]) >= 11) S.close++;
      const me = roster.find((p) => p.tg === tg);
      if (me && me.cap) S.cap++;
    });
    for (const n of maps.values()) S.maps += Math.min(5, n);
    S.day = Math.max(0, ...perDay.values());
    S.week = longestRun([...perDay.keys()].sort((a, b) => a - b));
    const one = /* @__PURE__ */ __name((q2, ...a) => Number(this.sql.exec(q2, ...a).one().n ?? 0), "one");
    S.friends = one("SELECT COUNT(*) AS n FROM friends WHERE a = ?", tg);
    const since = one("SELECT MAX(joined_at) AS n FROM clan_members WHERE tg_id = ?", tg);
    S.clan = since ? Math.max(0, Math.floor((Date.now() - since) / DAY)) : 0;
    S.mates = this.partyMates(tg, rows.length);
    S.cases = one("SELECT COUNT(*) AS n FROM econ_log WHERE tg_id = ? AND kind = 'case'", tg);
    S.spins = one("SELECT COUNT(*) AS n FROM econ_log WHERE tg_id = ? AND kind = 'spin'", tg);
    S.daily = longestRun([...new Set(this.sql.exec("SELECT at FROM econ_log WHERE tg_id = ? AND kind = 'daily'", tg).toArray().map((x) => mskDayNo(Number(x.at))))].sort((a, b) => a - b));
    S.lucky = one("SELECT COUNT(*) AS n FROM once_keys WHERE k = ?", "achlg:" + tg) > 0 || this.sql.exec("SELECT kind, idx FROM items WHERE tg_id = ? AND src LIKE '\u041A\u0435\u0439\u0441%'", tg).toArray().some((it) => {
      const L = it.kind === "frame" ? C.frames : it.kind === "banner" ? C.banners : it.kind === "skin" ? C.skins : null;
      return !!L && L[Number(it.idx)]?.[1] === "legend";
    });
    return S;
  }
  /** Different people from my parties in registered matches. Kept until my number of matches changes: /api/me asks every half a minute. */
  mates = /* @__PURE__ */ new Map();
  partyMates(tg, n) {
    const c = this.mates.get(tg);
    if (c && c[0] === n) return c[1];
    const v = Number(this.sql.exec(`SELECT COUNT(DISTINCT y.tg_id) AS n FROM match_meta x JOIN elo_log e ON e.match_id = x.match_id AND e.tg_id = x.tg_id
      JOIN match_meta y ON y.match_id = x.match_id AND y.party = x.party AND y.tg_id != x.tg_id WHERE x.tg_id = ? AND x.party > 1`, tg).one().n);
    this.mates.set(tg, [n, v]);
    return v;
  }
  /** The achievements page: every task with its progress, and the level banner. */
  achState(tg, sync = true) {
    if (sync) this.achSync(tg);
    const r = this.row(tg), S = this.achStats(tg);
    if (!r || !S) return null;
    const claimed = new Map(this.sql.exec("SELECT id, at FROM ach_claims WHERE tg_id = ?", tg).toArray().map((x) => [String(x.id), Number(x.at)]));
    const list = achList(S, claimed);
    const got = list.filter((a) => a.st === "got");
    const cur = levelBanner(Number(r.elo), Number(r.played));
    const ten = LEVEL_TEN.size ? !!this.sql.exec(`SELECT 1 FROM items WHERE tg_id = ? AND kind = 'banner' AND status = 'own' AND idx IN (${[...LEVEL_TEN].map(() => "?").join(",")})`, tg, ...LEVEL_TEN).toArray().length : false;
    return {
      list,
      done: got.length,
      total: list.length,
      ready: list.filter((a) => a.st === "ready").length,
      coins: got.reduce((n, a) => n + a.coins, 0),
      lv: { cur: cur ?? -1, level: S.calibrated ? levelOf(Number(r.elo)) : 0, set: LEVEL_SET, ten }
    };
  }
  /** Finished tasks nobody was told about yet; marks them told. The first time for a player everything done so far is marked silently. */
  achFresh(tg, A) {
    const r = this.row(tg);
    if (!r) return [];
    const seen2 = new Set(this.sql.exec("SELECT id FROM ach_seen WHERE tg_id = ?", tg).toArray().map((x) => String(x.id)));
    const fresh = A.list.filter((a) => (a.st === "ready" || a.st === "got") && !seen2.has(a.id));
    const first = !Number(r.ach_seeded);
    if (!fresh.length && !first) return [];
    const now = Date.now();
    for (const a of fresh) this.sql.exec("INSERT OR IGNORE INTO ach_seen (tg_id, id, at) VALUES (?, ?, ?)", tg, a.id, now);
    if (first) {
      this.sql.exec("UPDATE players SET ach_seeded = 1 WHERE tg_id = ?", tg);
      return [];
    }
    return fresh;
  }
  achKick(tg) {
    this.ctx.waitUntil(this.achAnnounce(tg).catch((e) => console.error("ach dm", String(e))));
  }
  /** The bot tells the player about newly finished tasks: the picture of the best one (design/assets/card/ach) and the list. */
  async achAnnounce(tg) {
    const A = this.achState(tg);
    if (!A) return { sent: [] };
    const fresh = this.achFresh(tg, A);
    if (!fresh.length) return { sent: [] };
    const ids = fresh.map((a) => a.id);
    if (!(await this.prefsOf(tg)).ntfResult) return { sent: [] };
    const host = await appHost(this);
    console.log("ach dm", tg, ids.join(","));
    if (!this.env.BOT_TOKEN) return { sent: ids };
    for (const a of fresh) {
      const img = a.id === "cal" ? "cal_" + Math.max(1, A.lv.level) : a.id;
      const key = "achimg:" + ACH_IMG_V + ":" + img, fileId = await this.getSetting(key);
      const r = await dmPhoto(this.env.BOT_TOKEN, host, tg, fileId || `https://${host}/card/ach/${img}.jpg?v=${ACH_IMG_V}`, achDmText([a]), { text: "\u0417\u0430\u0431\u0440\u0430\u0442\u044C \u043D\u0430\u0433\u0440\u0430\u0434\u0443", icon: "trophy" });
      if (r.ok && r.fileId && !fileId) await this.setSetting(key, r.fileId);
      if (!r.ok) break;
      await new Promise((res) => setTimeout(res, 400));
    }
    return { sent: ids };
  }
  /** Takes the reward of one finished task (or of all of them): coins, and the banner if it has one. */
  async achClaim(tg, id) {
    const A = this.achState(tg);
    if (!A) return { ok: false, error: "not_registered" };
    const take = A.list.filter((a) => a.st === "ready" && (id === "all" || a.id === id));
    if (!take.length) return { ok: false, error: A.list.some((a) => a.id === id && a.st === "got") ? "already" : "not_ready" };
    const now = Date.now();
    let coins = 0;
    this.ctx.storage.transactionSync(() => {
      for (const a of take) {
        this.sql.exec("INSERT OR IGNORE INTO ach_claims (tg_id, id, at) VALUES (?, ?, ?)", tg, a.id, now);
        if (!Number(this.sql.exec("SELECT changes() AS n").one().n)) continue;
        coins += a.coins;
        this.sql.exec("UPDATE players SET bal = bal + ? WHERE tg_id = ?", a.coins, tg);
        if (a.bn != null && !this.ownsItem(tg, "banner", a.bn)) this.sql.exec("INSERT INTO items (tg_id, kind, idx, src, at) VALUES (?, 'banner', ?, '\u0414\u043E\u0441\u0442\u0438\u0436\u0435\u043D\u0438\u0435', ?)", tg, a.bn, now);
        this.elog(tg, "ach", a.coins, `\u0414\u043E\u0441\u0442\u0438\u0436\u0435\u043D\u0438\u0435 \xAB${a.t}\xBB${a.bn != null ? " + \u0431\u0430\u043D\u043D\u0435\u0440" : a.pt ? " + \u043D\u0430\u0448\u0438\u0432\u043A\u0430" : ""}`);
      }
    });
    return { ok: true, got: take.map((a) => ({ id: a.id, t: a.t, tier: a.tier, coins: a.coins, bn: a.bn })), coins, state: this.econState(tg), ach: this.achState(tg, false) };
  }
  /* ---------- anti-cheat: checks by a call with screen sharing (anticheat.ts) ---------- */
  checkRows(where2, ...a) {
    return this.sql.exec(`SELECT c.*, p.nick, p.gid, p.device, p.tg_username, p.tg_name FROM checks c LEFT JOIN players p ON p.tg_id = c.tg_id WHERE ${where2}`, ...a).toArray().map(toCheck);
  }
  async checkGet(id) {
    return this.checkRows("c.id = ?", id)[0] ?? null;
  }
  /** The player's check that is not over yet (also the one behind a ban «до проверки»). */
  checkNow(tg) {
    return this.checkRows("c.tg_id = ? AND c.st != 'done' ORDER BY c.id DESC LIMIT 1", tg)[0] ?? null;
  }
  async checkOf(tg) {
    return this.checkNow(tg);
  }
  /** Called for a check: no matches until it is over. «hold» is not told to the player: the call comes after the match. */
  checkBlocks(tg) {
    return this.sql.exec("SELECT 1 FROM checks WHERE tg_id = ? AND st IN ('wait', 'seen', 'later', 'ready', 'call') LIMIT 1", tg).toArray().length > 0;
  }
  inMatch(tg) {
    const l = lobbyOf(this.liveGet(), "u" + tg);
    return !!l && l.st !== "wait";
  }
  /** What the app shows to the player. */
  checkMe(tg) {
    const c = this.checkNow(tg);
    if (!c || c.st === "hold") return void 0;
    return { id: c.id, st: c.st, why: CHECK_WHY[c.why] ?? CHECK_WHY.sus, match: c.match, left: c.due && c.st !== "call" ? Math.max(0, c.due - Date.now()) : 0, link: c.st === "call" ? c.link : "", later: c.later, ask: c.ask, ban: c.ban };
  }
  /** The player's app asks for /api/me again right now. */
  liveTell(tg) {
    for (const ws of this.ctx.getWebSockets("u" + tg)) {
      try {
        ws.send('{"t":"re"}');
      } catch {
      }
    }
  }
  async checkMsg(chat2, msg, id, kind) {
    this.sql.exec("INSERT OR REPLACE INTO check_msgs (chat, msg, check_id, kind) VALUES (?, ?, ?, ?)", chat2, msg, id, kind);
    if (kind === "card") this.sql.exec("UPDATE checks SET chat = ?, msg = ? WHERE id = ?", chat2, msg, id);
  }
  async checkByMsg(chat2, msg) {
    const r = this.sql.exec("SELECT check_id, kind FROM check_msgs WHERE chat = ? AND msg = ?", chat2, msg).toArray()[0];
    const c = r ? await this.checkGet(Number(r.check_id)) : null;
    return c ? { c, kind: String(r.kind) } : null;
  }
  /** The only check that waits for a link (somebody sent it without «Ответить»). */
  async checkWaiting() {
    const L = this.checkRows("c.st = 'ready'");
    return L.length === 1 ? L[0] : null;
  }
  async checkNew(p) {
    if (!this.row(p.tg)) return { ok: false, error: "no_player" };
    if (p.tg === p.by) return { ok: false, error: "self" };
    const role = await this.roleOf(p.tg), own3 = Number(await this.getSetting("owner_id") || 0);
    if (p.tg === own3 || role === "admin" && p.byRole !== "owner" || role && p.byRole === "anticheat") return { ok: false, error: "ck_staff" };
    if (this.checkNow(p.tg)) return { ok: false, error: "ck_active" };
    if (this.isBanned(p.tg)) return { ok: false, error: "ck_banned" };
    const now = Date.now(), last = this.sql.exec("SELECT done_at FROM checks WHERE tg_id = ? AND verdict = 'clean' ORDER BY id DESC LIMIT 1", p.tg).toArray()[0];
    if (last && Number(last.done_at) > now - CK.clean && p.byRole === "anticheat" && !this.sql.exec("SELECT 1 FROM cheat_reps WHERE tg_id = ? AND done = 0 LIMIT 1", p.tg).toArray().length) return { ok: false, error: "ck_clean" };
    const hold = this.inMatch(p.tg);
    this.sql.exec(
      "INSERT INTO checks (tg_id, st, by_id, by_nick, by_user, why, note, match_id, at, sent_at, due) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      p.tg,
      hold ? "hold" : "wait",
      p.by,
      p.byNick,
      p.byUser,
      CHECK_WHY[p.why] ? p.why : "sus",
      p.note.slice(0, 200),
      p.match,
      now,
      hold ? null : now,
      hold ? now + CK.poll : 0
    );
    const id = Number(this.sql.exec("SELECT last_insert_rowid() AS id").one().id);
    this.logAction(p.by, p.byNick, "check", p.tg, `\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 #${id} \xB7 ${CHECK_WHY[p.why] ?? CHECK_WHY.sus}${p.note ? " \xB7 " + p.note : ""}`);
    if (!hold) {
      await this.liveExpel(p.tg, false);
      this.liveTell(p.tg);
    }
    await this.armAlarm();
    return { ok: true, c: await this.checkGet(id) };
  }
  /** Moves a check on, only from the states given: two people can press at once. */
  async checkSet(id, from, set) {
    const cur = await this.checkGet(id);
    if (!cur || !from.includes(cur.st)) return null;
    const col = { st: "st", due: "due", warned: "warned", seen: "seen_at", ready: "ready_at", taker: "taker", takerNick: "taker_nick", takerUser: "taker_user", link: "link", callAt: "call_at", later: "later", ask: "ask", joined: "joined", proof: "proof", nodm: "nodm", verdict: "verdict", done: "done_at" };
    const ks = Object.keys(set);
    if (ks.length) this.sql.exec(`UPDATE checks SET ${ks.map((k) => col[k] + " = ?").join(", ")} WHERE id = ?`, ...ks.map((k) => set[k] ?? null), id);
    this.liveTell(cur.tg);
    await this.armAlarm();
    return this.checkGet(id);
  }
  /** Did not answer, refused or left: a ban that ends with the check itself. */
  async checkRefuse(id, by, byNick) {
    const c = await this.checkGet(id);
    if (!c || !["wait", "seen", "later", "ready", "call"].includes(c.st)) return null;
    if (c.ban) {
      const n = await this.checkSet(id, [c.st], { st: "ref", due: 0, warned: 0, link: "" });
      return n ? { c: n, p: this.punRow(this.sql.exec("SELECT * FROM punishments WHERE id = ?", c.ban).one()) } : null;
    }
    this.sql.exec("UPDATE checks SET st = 'ref', due = 0, warned = 0, link = '' WHERE id = ?", id);
    const r = await this.punish(by, byNick, c.tg, "ban", null, checkBanText(id), true);
    if (!r.ok) return null;
    this.sql.exec("UPDATE checks SET ban_id = ? WHERE id = ?", r.p.id, id);
    this.liveTell(c.tg);
    return { c: await this.checkGet(id), p: r.p };
  }
  /** The check is over. clean and void open everything again, cheat takes the ban «до проверки» away because a real one follows. */
  async checkDone(id, from, verdict, by, byNick) {
    const c = await this.checkGet(id);
    if (!c || !from.includes(c.st)) return null;
    if (c.ban) {
      this.sql.exec("UPDATE punishments SET lifted_at = ?, lifted_by = ? WHERE id = ? AND lifted_at IS NULL", Date.now(), verdict === "cheat" ? "\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 #" + id : byNick, c.ban);
      this.banMap = null;
    }
    this.sql.exec("UPDATE checks SET st = 'done', verdict = ?, due = 0, link = '', done_at = ?, done_by = ? WHERE id = ?", verdict, Date.now(), byNick, id);
    if (verdict === "clean") this.sql.exec("UPDATE cheat_reps SET done = 1 WHERE tg_id = ?", c.tg);
    if (by || verdict !== "void") this.logAction(by, byNick, "check_" + verdict, c.tg, `\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 #${id}`);
    this.liveTell(c.tg);
    this.liveBroadcast();
    return this.checkGet(id);
  }
  /** What the clock of the checks has to do now (hub alarm). */
  async checkJobs() {
    const now = Date.now(), out = [];
    for (const c of this.checkRows("c.st IN ('hold', 'seen', 'later', 'ready', 'call')")) {
      const n = checkStep(c);
      if (!n || n.at > now) continue;
      let what = n.what;
      if (what === "start") {
        if (this.inMatch(c.tg)) {
          this.sql.exec("UPDATE checks SET due = ? WHERE id = ?", now + CK.poll, c.id);
          what = null;
        } else {
          this.sql.exec("UPDATE checks SET st = 'wait', sent_at = ?, due = 0 WHERE id = ?", now, c.id);
          await this.liveExpel(c.tg, false);
          this.liveTell(c.tg);
        }
      } else if (what === "time") {
        this.sql.exec("UPDATE checks SET st = 'seen', due = ?, warned = 0 WHERE id = ?", now + CK.answer, c.id);
        this.liveTell(c.tg);
      } else if (what === "warn" || what === "ping" || what === "long") this.sql.exec("UPDATE checks SET warned = 1 WHERE id = ?", c.id);
      if (what) out.push({ what, c: await this.checkGet(c.id) });
    }
    return out;
  }
  checkDue() {
    let t = Infinity;
    for (const r of this.sql.exec("SELECT st, due, warned, ready_at, call_at FROM checks WHERE st IN ('hold', 'seen', 'later', 'ready', 'call')").toArray()) {
      const n = checkStep({ st: String(r.st), due: Number(r.due), warned: !!Number(r.warned), ready: Number(r.ready_at ?? 0), callAt: Number(r.call_at ?? 0) });
      if (n) t = Math.min(t, n.at);
    }
    return t;
  }
  /** A complaint about cheats or a suspicious result. Returns how many different players complained in the last 7 days. */
  async repAdd(tg, by, match, kind, note) {
    this.sql.exec("INSERT INTO cheat_reps (tg_id, by_id, match_id, kind, note, at) VALUES (?, ?, ?, ?, ?, ?)", tg, by, match, kind, note.slice(0, 300), Date.now());
    const id = Number(this.sql.exec("SELECT last_insert_rowid() AS id").one().id);
    return { id, ...this.repSum(tg) };
  }
  repSum(tg) {
    const r = this.sql.exec("SELECT COUNT(DISTINCT by_id) AS p, COUNT(*) AS n FROM cheat_reps WHERE tg_id = ? AND kind = 'cheat' AND done = 0 AND at > ?", tg, Date.now() - 7 * DAY).one();
    return { people: Number(r.p), total: Number(r.n) };
  }
  /** The staff looked and calls nobody: these complaints don't count any more. */
  async repClose(tg) {
    this.sql.exec("UPDATE cheat_reps SET done = 1 WHERE tg_id = ? AND done = 0", tg);
    return Number(this.sql.exec("SELECT changes() AS n").one().n);
  }
  /** Whoever complained about this player and was right. */
  async repAuthors(tg) {
    const L = this.sql.exec("SELECT DISTINCT by_id FROM cheat_reps WHERE tg_id = ? AND kind = 'cheat' AND done = 0 AND at > ?", tg, Date.now() - 30 * DAY).toArray().map((x) => Number(x.by_id)).filter((x) => x > 0 && this.row(x));
    this.sql.exec("UPDATE cheat_reps SET done = 1 WHERE tg_id = ?", tg);
    return L;
  }
  /** Everything the inspector wants to see before the call. */
  async checkCard(tg) {
    const r = this.row(tg);
    if (!r) return null;
    const sp = spOf(r), k = Number(r.kills), d = Number(r.deaths), now = Date.now();
    const pun = this.sql.exec("SELECT type, COUNT(*) AS n FROM punishments WHERE tg_id = ? GROUP BY type", tg).toArray();
    return {
      tg,
      nick: String(r.nick),
      gid: String(r.gid),
      user: String(r.tg_username ?? ""),
      device: String(r.device),
      elo: Number(r.elo),
      played: Number(r.played),
      kd: kdOf(k, d),
      avg: sp ? (k / sp).toFixed(1) : "\u2014",
      wr: sp ? Math.round(winsOf(r) / sp * 100) : 0,
      created: Number(r.created_at),
      online: now - Number(r.seen_at) < ONLINE_MS,
      busy: this.inMatch(tg),
      banned: this.isBanned(tg),
      ...this.repSum(tg),
      past: this.sql.exec("SELECT id, verdict, done_at FROM checks WHERE tg_id = ? AND st = 'done' AND verdict != 'void' ORDER BY id DESC LIMIT 3", tg).toArray().map((x) => ({ id: Number(x.id), verdict: String(x.verdict), at: Number(x.done_at) })),
      // party numbers are kept from 27.12 on (before that only «was in a party» = 1)
      mates: this.sql.exec(`SELECT y.tg_id, p.nick, COUNT(*) AS n FROM match_meta x JOIN match_meta y ON y.match_id = x.match_id AND y.party = x.party AND y.tg_id != x.tg_id JOIN players p ON p.tg_id = y.tg_id
        WHERE x.tg_id = ? AND x.party > 1 GROUP BY y.tg_id ORDER BY n DESC LIMIT 3`, tg).toArray().map((x) => ({ tg: Number(x.tg_id), nick: String(x.nick), n: Number(x.n) })),
      warns: Number(pun.find((x) => x.type === "warn")?.n ?? 0),
      bans: Number(pun.find((x) => x.type === "ban")?.n ?? 0)
    };
  }
  /** The last match of the past 3 days where these two played against each other (0 = none): the inspector may want revenge. */
  async checkFaced(a, b) {
    const r = this.sql.exec("SELECT x.match_id FROM elo_log x JOIN elo_log y ON y.match_id = x.match_id AND y.tg_id = ? WHERE x.tg_id = ? AND x.win != y.win AND x.created_at > ? ORDER BY x.created_at DESC LIMIT 1", b, a, Date.now() - 3 * DAY).toArray()[0];
    return r ? Number(r.match_id) : 0;
  }
  /** A cheater is caught: whoever lost to them in the last 7 days gets the lost ELO back, once per match. Their teammates keep what they won. */
  async checkRefund(tg) {
    const now = Date.now(), out = /* @__PURE__ */ new Map();
    this.ctx.storage.transactionSync(() => {
      for (const m of this.sql.exec("SELECT match_id, lg FROM elo_log WHERE tg_id = ? AND win = 1 AND created_at > ?", tg, now - 7 * DAY).toArray()) {
        const id = Number(m.match_id), lg = m.lg === "q" ? "q" : "";
        for (const l of this.sql.exec("SELECT tg_id, before, after FROM elo_log WHERE match_id = ? AND win = 0 AND after < before", id).toArray()) {
          const who2 = Number(l.tg_id), n = Number(l.before) - Number(l.after), r = this.row(who2);
          if (!r || this.isBanned(who2)) continue;
          this.sql.exec("INSERT OR IGNORE INTO elo_back (match_id, tg_id, n, lg, at) VALUES (?, ?, ?, ?, ?)", id, who2, n, lg, now);
          if (!Number(this.sql.exec("SELECT changes() AS n").one().n)) continue;
          this.sql.exec(`UPDATE players SET ${lg ? "q_elo = q_elo" : "elo = elo"} + ? WHERE tg_id = ?`, n, who2);
          const key = who2 + ":" + lg, o = out.get(key) ?? { tg: who2, sum: 0, lg, matches: [], cal: Number(lg ? r.q_played : r.played) < CALIB_MATCHES };
          o.sum += n;
          o.matches.push(id);
          out.set(key, o);
        }
      }
    });
    for (const o of out.values()) {
      this.achSync(o.tg);
      this.achKick(o.tg);
      this.liveTell(o.tg);
    }
    if (out.size) this.liveBroadcast();
    return [...out.values()];
  }
  /** After a registered match: results far above what people play are shown to the anti-cheat, once a week per player. Matches with test bots don't count. */
  async cheatSignals(m, changes) {
    if (m.roster.some((p) => !p.tg)) return;
    const rounds = m.score && m.score.length === 2 ? m.score[0] + m.score[1] : 24, now = Date.now();
    for (const c of changes) {
      const r = this.row(c.tg);
      if (!r) continue;
      const lvl2 = levelOf(Number(m.lg ? r.q_elo : r.elo)), top = lvl2 >= 8 ? 1.3 : 1, kd = c.k / Math.max(1, c.d);
      const L = this.sql.exec("SELECT k, d FROM elo_log WHERE tg_id = ? ORDER BY created_at DESC LIMIT 5", c.tg).toArray(), sk = L.reduce((x, y) => x + Number(y.k), 0), sd = L.reduce((x, y) => x + Number(y.d), 0);
      const one = c.k >= 25 && kd >= 3 * top && c.k / rounds >= 1.2, run = L.length === 5 && sk / 5 >= 18 && sk / Math.max(1, sd) >= 2.5 * top;
      if (!one && !run || this.checkNow(c.tg)) continue;
      if (this.sql.exec("SELECT 1 FROM cheat_reps WHERE tg_id = ? AND kind = 'stat' AND at > ? LIMIT 1", c.tg, now - 7 * DAY).toArray().length) continue;
      if (this.sql.exec("SELECT 1 FROM checks WHERE tg_id = ? AND verdict = 'clean' AND done_at > ? LIMIT 1", c.tg, now - CK.clean).toArray().length) continue;
      const text = one ? `\u041C\u0430\u0442\u0447 #${m.id}: ${c.k}/${c.a}/${c.d}, K/D ${kd.toFixed(2)} \u0437\u0430 ${rounds} \u0440\u0430\u0443\u043D\u0434\u043E\u0432` : `\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 5 \u043C\u0430\u0442\u0447\u0435\u0439: K/D ${(sk / Math.max(1, sd)).toFixed(2)}, \u0432 \u0441\u0440\u0435\u0434\u043D\u0435\u043C ${(sk / 5).toFixed(1)} \u0443\u0431\u0438\u0439\u0441\u0442\u0432`;
      await this.repAdd(c.tg, 0, m.id, "stat", text);
      await postSignal(this.env, this, c.tg, text, m.id);
    }
  }
  /** The admin panel: checks that go on, the last ones, and whom people complain about. */
  async checkList() {
    const reps = this.sql.exec(`SELECT r.tg_id, p.nick, COUNT(DISTINCT CASE WHEN r.kind = 'cheat' THEN r.by_id END) AS n, SUM(r.kind = 'cheat') AS t, MAX(CASE WHEN r.kind = 'stat' THEN r.note END) AS s, MAX(r.at) AS at FROM cheat_reps r JOIN players p ON p.tg_id = r.tg_id
      WHERE r.done = 0 AND r.at > ? GROUP BY r.tg_id ORDER BY n DESC, at DESC LIMIT 30`, Date.now() - 7 * DAY).toArray().map((r) => ({ tg: Number(r.tg_id), nick: String(r.nick), people: Number(r.n), total: Number(r.t), stat: String(r.s ?? ""), at: Number(r.at) })).filter((r) => !this.isBanned(r.tg) && !this.checkNow(r.tg));
    return { act: this.checkRows("c.st != 'done' ORDER BY c.id DESC LIMIT 40"), past: this.checkRows("c.st = 'done' ORDER BY c.done_at DESC LIMIT 30"), reps };
  }
  /** Who runs checks: the Anti-Cheat role (admins if nobody has it). */
  async checkPeople() {
    const all = await this.staff(), g = all.filter((x) => x.role === "anticheat" && !this.isBanned(x.id));
    return (g.length ? g : all.filter((x) => x.role === "admin")).slice(0, 8).map((x) => ({ tg: x.id, nick: x.nick }));
  }
  /** One player by nick, WalkerX ID, Telegram id or @username (the /check command). */
  async checkFind(raw) {
    const q2 = String(raw || "").normalize("NFKC").trim().replace(/^[#@]/, "").toLowerCase().slice(0, 32);
    if (!q2) return 0;
    const r = this.sql.exec("SELECT tg_id FROM players WHERE nick_key = ? OR gid_key = ? OR CAST(tg_id AS TEXT) = ? OR LOWER(COALESCE(tg_username, '')) = ? ORDER BY nick_key = ? DESC LIMIT 1", nickKey(q2) || q2, q2, q2, q2, nickKey(q2) || q2).toArray()[0];
    return r ? Number(r.tg_id) : 0;
  }
  async stats() {
    const one = /* @__PURE__ */ __name((q2) => Number(this.sql.exec(q2).one().n), "one");
    return {
      players: one("SELECT COUNT(*) AS n FROM players"),
      botUsers: one("SELECT COUNT(*) AS n FROM bot_users"),
      errors: one("SELECT COUNT(*) AS n FROM client_errors")
    };
  }
};
var ACH_IMG_V = 4;
var DEFAULT_PREFS = { ntfMatch: true, ntfResult: true, ntfFriends: true, ntfNews: true, sound: true, vibro: true };
var hideMatch = /* @__PURE__ */ __name((m) => m.cal ? { ...m, before: 0, after: Math.sign(m.after - m.before) } : m, "hideMatch");
function regStep(r) {
  const at = Number(r.updated_at), rem = Number(r.rem ?? 0), min = 6e4;
  if (r.status === "new") return rem >= 2 ? null : { what: "nobody", at: at + (rem ? 180 : 30) * min };
  return rem ? { what: "free", at: at + 30 * min } : { what: "warn", at: at + 20 * min };
}
__name(regStep, "regStep");
function wornBanner(p, r) {
  const b = typeof p.bEq === "number" && Number.isInteger(p.bEq) ? p.bEq : -1;
  return b < AB || premOn(r) ? b : underOf(p);
}
__name(wornBanner, "wornBanner");
var underOf = /* @__PURE__ */ __name((p) => {
  const b = Number(p.bEq), u = Number(p.pB);
  return Number.isInteger(b) && b < AB ? b : p.pB != null && Number.isInteger(u) && u < AB ? u : -1;
}, "underOf");
function mvpTg(roster, stats, rounds) {
  const key = mvpOf(roster.flatMap((p) => {
    const st = stats[p.key];
    return st ? [{ key: p.key, k: st[0], a: st[1], d: st[2] }] : [];
  }), rounds);
  return key === null ? null : roster.find((p) => p.key === key)?.tg ?? null;
}
__name(mvpTg, "mvpTg");
function toCheck(r) {
  const n = /* @__PURE__ */ __name((v) => v == null ? 0 : Number(v), "n"), t = /* @__PURE__ */ __name((v) => v == null ? "" : String(v), "t");
  return {
    id: n(r.id),
    tg: n(r.tg_id),
    nick: t(r.nick) || String(r.tg_id),
    gid: t(r.gid),
    user: t(r.tg_username),
    device: t(r.device),
    st: String(r.st),
    by: n(r.by_id),
    byNick: t(r.by_nick),
    byUser: t(r.by_user),
    why: t(r.why),
    note: t(r.note),
    match: n(r.match_id),
    at: n(r.at),
    sent: n(r.sent_at),
    seen: n(r.seen_at),
    due: n(r.due),
    warned: !!n(r.warned),
    ready: n(r.ready_at),
    taker: n(r.taker),
    takerNick: t(r.taker_nick),
    takerUser: t(r.taker_user),
    link: t(r.link),
    callAt: n(r.call_at),
    later: n(r.later),
    ask: n(r.ask),
    joined: n(r.joined),
    chat: t(r.chat),
    msg: n(r.msg),
    proof: t(r.proof),
    ban: n(r.ban_id),
    nodm: !!n(r.nodm),
    verdict: t(r.verdict),
    done: n(r.done_at),
    doneBy: t(r.done_by)
  };
}
__name(toCheck, "toCheck");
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
    winner: r.winner ?? null,
    score: r.score ? JSON.parse(String(r.score)) : null,
    cancelled: Number(r.cancelled ?? 0) === 1,
    closed: Number(r.cancelled ?? 0) === 2,
    wait: !!Number(r.fwait ?? 0),
    sender: r.sender == null ? null : Number(r.sender),
    lg: r.lg === "q" ? "q" : ""
  };
}
__name(toMatch, "toMatch");
var EDIT_NAME = { nick: "\u041D\u0438\u043A", gid: "WalkerX ID", avatar: "\u0410\u0432\u0430\u0442\u0430\u0440\u043A\u0430" };
function scoreOf(v) {
  try {
    const a = v ? JSON.parse(String(v)) : null;
    return Array.isArray(a) && a.length === 2 ? [Number(a[0]), Number(a[1])] : null;
  } catch {
    return null;
  }
}
__name(scoreOf, "scoreOf");
function chunks(a, n = 90) {
  const out = [];
  for (let i = 0; i < a.length; i += n) out.push(a.slice(i, i + n));
  return out;
}
__name(chunks, "chunks");
function kdOf(k, d) {
  if (!k && !d) return "\u2014";
  return (k / Math.max(1, d)).toFixed(2);
}
__name(kdOf, "kdOf");
var siteUsr = /* @__PURE__ */ __name((u) => JSON.stringify({ id: u.id, first_name: u.first_name, last_name: u.last_name, username: u.username }), "siteUsr");
function tgName(u) {
  return [u.first_name, u.last_name].filter(Boolean).join(" ").slice(0, 64);
}
__name(tgName, "tgName");

// src/clanbot.ts
var num2 = /* @__PURE__ */ __name((n) => String(n).replace(/\B(?=(\d{3})+$)/g, " "), "num");
var nameOf2 = /* @__PURE__ */ __name((c) => `<b>[${esc(c.tag)}] ${esc(c.name)}</b>`, "nameOf");
function clanInvText(c, by) {
  return `<blockquote>${em("clan")} <b>\u041F\u0420\u0418\u0413\u041B\u0410\u0428\u0415\u041D\u0418\u0415 \u0412 \u041A\u041B\u0410\u041D</b></blockquote>
${by ? `<b>${esc(by)}</b> \u0437\u043E\u0432\u0451\u0442 \u0442\u0435\u0431\u044F \u0432 ${nameOf2(c)}` : `\u0422\u0435\u0431\u044F \u0437\u043E\u0432\u0443\u0442 \u0432 ${nameOf2(c)}`}

${em("party")} \u0421\u043E\u0441\u0442\u0430\u0432: <b>${c.members} \u0438\u0437 ${c.slots}</b>
${em("trophy")} \u041C\u0435\u0441\u0442\u043E \u0432 \u0442\u043E\u043F\u0435: <b>#${c.rank}</b>, <b>${num2(c.elo)}</b> ELO`;
}
__name(clanInvText, "clanInvText");
async function sendClanInv(env, host, tg, c, by) {
  const icon = /* @__PURE__ */ __name((k) => emId(k) ? { icon_custom_emoji_id: emId(k) } : {}, "icon");
  const body = { chat_id: tg, text: clanInvText(c, by), parse_mode: "HTML", link_preview_options: { is_disabled: true } };
  const kb = /* @__PURE__ */ __name((fancy) => ({ inline_keyboard: [
    [{ text: "\u0412\u0441\u0442\u0443\u043F\u0438\u0442\u044C", callback_data: "ci:y:" + c.id, ...fancy ? icon("yes") : {} }, { text: "\u041E\u0442\u043A\u0430\u0437\u0430\u0442\u044C\u0441\u044F", callback_data: "ci:n:" + c.id, ...fancy ? icon("no") : {} }],
    [{ text: "\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043A\u043B\u0430\u043D", web_app: { url: appUrl(host) }, ...fancy ? icon("clan") : {} }]
  ] }), "kb");
  const r = await botApi(env.BOT_TOKEN, "sendMessage", { ...body, reply_markup: kb(true) });
  if (!r.ok && !/blocked|deactivated|chat not found/i.test(r.description || "")) await botApi(env.BOT_TOKEN, "sendMessage", { ...body, text: body.text.replace(/<\/?tg-emoji[^>]*>/g, ""), reply_markup: kb(false) });
}
__name(sendClanInv, "sendClanInv");
var ERR = {
  not_registered: "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u0440\u043E\u0439\u0434\u0438 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044E \u0432 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0438, \u043F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435 \u043F\u043E\u0434\u043E\u0436\u0434\u0451\u0442.",
  no_clan: "\u042D\u0442\u043E\u0433\u043E \u043A\u043B\u0430\u043D\u0430 \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435\u0442.",
  in_clan: "\u0422\u044B \u0443\u0436\u0435 \u0432 \u0434\u0440\u0443\u0433\u043E\u043C \u043A\u043B\u0430\u043D\u0435. \u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0432\u044B\u0439\u0434\u0438 \u0438\u0437 \u043D\u0435\u0433\u043E.",
  no_inv: "\u041F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435 \u0443\u0436\u0435 \u043D\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442.",
  clan_full: "\u0412 \u043A\u043B\u0430\u043D\u0435 \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435\u0442 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0445 \u043C\u0435\u0441\u0442. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u043F\u043E\u0437\u0436\u0435."
};
async function onClanButton(env, h, host, cb) {
  const token = env.BOT_TOKEN, m = /^ci:([yn]):(\d+)$/.exec(String(cb.data)), yes = m?.[1] === "y";
  const say3 = /* @__PURE__ */ __name((text, show_alert = false) => botApi(token, "answerCallbackQuery", { callback_query_id: cb.id, text, show_alert }), "say");
  if (!m) {
    await say3("\u041A\u043D\u043E\u043F\u043A\u0430 \u0443\u0441\u0442\u0430\u0440\u0435\u043B\u0430");
    return;
  }
  const r = await h.clanAnswer(cb.from.id, Number(m[2]), yes);
  const over = /* @__PURE__ */ __name(async (text) => {
    if (cb.message) await botApi(token, "editMessageText", { chat_id: cb.message.chat.id, message_id: cb.message.message_id, text, parse_mode: "HTML", reply_markup: { inline_keyboard: [[{ text: yes && r.ok ? "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u043B\u0430\u043D" : "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch", web_app: { url: appUrl(host) } }]] } });
  }, "over");
  if (!r.ok) {
    await say3(ERR[r.error] || "\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C, \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.", true);
    if (r.error === "no_inv" || r.error === "no_clan") await over(`${em("hourglass")} ${ERR[r.error]}`);
    return;
  }
  await say3(yes ? "\u0422\u044B \u0432 \u043A\u043B\u0430\u043D\u0435!" : "\u041F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435 \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u043E");
  await over(yes ? `${em("yes")} \u0422\u044B \u0432\u0441\u0442\u0443\u043F\u0438\u043B \u0432 \u043A\u043B\u0430\u043D <b>${esc(r.clan)}</b>. \u0423\u0434\u0430\u0447\u043D\u044B\u0445 \u0438\u0433\u0440!` : `${em("no")} \u0422\u044B \u043E\u0442\u043A\u0430\u0437\u0430\u043B\u0441\u044F \u043E\u0442 \u043F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u044F \u0432 <b>${esc(r.clan)}</b>.`);
}
__name(onClanButton, "onClanButton");
async function clanStart(env, h, host, from, code) {
  const r = await h.clanByCode(from.id, code), token = env.BOT_TOKEN;
  if (!r.ok) {
    const T = { bad_link: "\u042D\u0442\u0430 \u0441\u0441\u044B\u043B\u043A\u0430 \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442. \u041F\u043E\u043F\u0440\u043E\u0441\u0438 \u0432 \u043A\u043B\u0430\u043D\u0435 \u043D\u043E\u0432\u0443\u044E.", in_this_clan: "\u0422\u044B \u0443\u0436\u0435 \u0432 \u044D\u0442\u043E\u043C \u043A\u043B\u0430\u043D\u0435." };
    await dm(token, host, from.id, `${em("clan")} ${T[r.error] || ERR[r.error] || "\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C, \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437."}`, { text: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch", icon: "game" });
    return;
  }
  if (r.reg) {
    await sendClanInv(env, host, from.id, r.clan, "");
    return;
  }
  await dm(token, host, from.id, clanInvText(r.clan, "") + `

\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u0440\u043E\u0439\u0434\u0438 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044E, \u044D\u0442\u043E \u043F\u0430\u0440\u0430 \u043C\u0438\u043D\u0443\u0442. \u041F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435 \u043F\u043E\u0434\u043E\u0436\u0434\u0451\u0442 \u0442\u0435\u0431\u044F \u0432 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0438 ${em("down")}`, { text: "\u041F\u0440\u043E\u0439\u0442\u0438 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044E", icon: "shield" });
}
__name(clanStart, "clanStart");

// src/worker.ts
var MAX_BODY = 3e5;
var SUB_CHATS = ["@clutchfaceit", "@clutchhubwx"];
var subsOk = /* @__PURE__ */ new Map();
async function subsOf(env, userId) {
  const now = Date.now();
  if ((subsOk.get(userId) ?? 0) > now) return SUB_CHATS.map(() => true);
  const r = await subsAsk(env, userId);
  if (subsOk.size > 5e3) subsOk.clear();
  if (r.every(Boolean)) subsOk.set(userId, now + 6e4);
  return r;
}
__name(subsOf, "subsOf");
async function subsAsk(env, userId) {
  return Promise.all(SUB_CHATS.map(async (chat2) => {
    const r = await botApi(env.BOT_TOKEN, "getChatMember", { chat_id: chat2, user_id: userId });
    if (!r.ok) {
      console.warn("getChatMember failed", chat2, r.description);
      return true;
    }
    const st = r.result.status;
    return st === "creator" || st === "administrator" || st === "member" || st === "restricted" && !!r.result.is_member;
  }));
}
__name(subsAsk, "subsAsk");
function json2(data, status2 = 200) {
  return new Response(JSON.stringify(data), {
    status: status2,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
  });
}
__name(json2, "json");
var slow = /* @__PURE__ */ __name((wait = 10) => json2({ ok: false, error: "cool", wait }, 429), "slow");
async function cached(req, env, key, keep2, make) {
  const c = caches.default, k = new Request(key);
  const hit = await c.match(k).catch(() => void 0);
  if (hit) return hit;
  if (!await pass(env.RL_IP, "img:" + ipOf(req))) return new Response("slow down", { status: 429, headers: { "Retry-After": "10", "Cache-Control": "no-store" } });
  const r = await make();
  const copy = new Response(r.clone().body, r);
  copy.headers.set("Cache-Control", "public, max-age=" + (r.status === 200 ? keep2 : 30));
  await c.put(k, copy).catch(() => {
  });
  return r;
}
__name(cached, "cached");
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
async function siteIn(req, env, url, ctx, route) {
  const h = hub(env), ip = ipOf(req), withCookie = /* @__PURE__ */ __name((data, c) => {
    const r2 = json2(data);
    r2.headers.append("Set-Cookie", c);
    return r2;
  }, "withCookie");
  if (route === "site/poll" && req.method === "GET") {
    const r2 = await h.sitePoll(url.searchParams.get("id") || "", url.searchParams.get("key") || "");
    return r2.st === "ok" ? withCookie({ ok: true, st: "ok" }, await cookieOf(env.BOT_TOKEN, url, r2.sid)) : json2({ ok: true, st: r2.st });
  }
  if (req.method !== "POST" || !["site/start", "site/pass", "site/out"].includes(route)) return null;
  const o = req.headers.get("Origin");
  if (req.headers.get("X-Site") !== "1" || o && o !== url.origin) return json2({ ok: false, error: "origin" }, 403);
  if (!await pass(env.RL_BOT, route + ":" + ip)) return slow(30);
  if (route === "site/out") {
    const w = await whoIs(req, env, url, () => h, "");
    if (w?.site) {
      await h.siteOut(w.site.sid);
      forget(w.site.sid);
    }
    return withCookie({ ok: true }, noCookie(url));
  }
  if (route === "site/start") {
    const bot = await botName(env);
    if (!bot) return json2({ ok: false, error: "network" });
    const r2 = await h.siteStart(metaOf(req));
    return json2({ ok: true, ...r2, link: `https://t.me/${bot}?start=login_${r2.id}`, left: SITE.wait / 1e3 });
  }
  const b = await readJson(req, 2e3);
  if (!b || typeof b.gid !== "string" || typeof b.pass !== "string" || !b.gid.trim() || !b.pass || b.gid.length > 40 || b.pass.length > SITE.passMax) return json2({ ok: false, error: "bad_login" });
  const m = metaOf(req), r = await h.sitePass(b.gid, b.pass, m, ip);
  if (!r.ok) {
    if (r.guess) ctx.waitUntil(siteNote(env, r.guess, "guess", m).catch(() => {
    }));
    return json2({ ok: false, error: r.error, wait: r.wait });
  }
  ctx.waitUntil(siteNote(env, r.tg, "in", m).catch(() => {
  }));
  return withCookie({ ok: true }, await cookieOf(env.BOT_TOKEN, url, r.sid));
}
__name(siteIn, "siteIn");
async function handleApi(req, env, url, ctx) {
  const route = url.pathname.slice("/api/".length);
  if (route === "health") return json2({ ok: true, token: !!env.BOT_TOKEN });
  if ((route.startsWith("av/") || route.startsWith("cimg/")) && req.method === "GET") {
    const k = route.slice(route.indexOf("/") + 1), v = /^\d{1,12}$/.exec(url.searchParams.get("v") || "")?.[0];
    if (!/^([uc]\d{1,16}|[0-9a-f]{24})$/.test(k)) return new Response("no avatar", { status: 404 });
    return cached(req, env, url.origin + url.pathname + (v ? "?v=" + v : ""), 60, async () => {
      const data = route.startsWith("cimg/") ? /^[0-9a-f]{24}$/.test(k) ? await hub(env).chatImgGet(k) : null : /^c\d+$/.test(k) ? await hub(env).clanAvatar(Number(k.slice(1))) : await hub(env).avatarOf(k);
      const m = data && /^data:(image\/[a-z]+);base64,(.+)$/.exec(data);
      if (!m) return new Response("no avatar", { status: 404 });
      const bin = Uint8Array.from(atob(m[2]), (c) => c.charCodeAt(0));
      return new Response(bin, { headers: { "Content-Type": m[1], "Cache-Control": "public, max-age=300" } });
    });
  }
  if (route.startsWith("bn/") && req.method === "GET") {
    const m = /^bn\/(\d{1,9})(s|m|f[0-7]|g[0-3])?$/.exec(route);
    if (!m) return new Response("no banner", { status: 404, headers: { "Cache-Control": "no-store" } });
    return cached(req, env, url.origin + url.pathname, 60, async () => {
      const b = await hub(env).abGet(Number(m[1]), m[2] || "");
      if (!b) return new Response("no banner", { status: 404, headers: { "Cache-Control": "no-store" } });
      return new Response(b, { headers: { "Content-Type": "image/webp", "Cache-Control": "public, max-age=604800, immutable", "X-Content-Type-Options": "nosniff", "Content-Security-Policy": "default-src 'none'" } });
    });
  }
  if (!env.BOT_TOKEN) return json2({ ok: false, error: "no_token" }, 503);
  if (!await pass(env.RL_IP, "api:" + ipOf(req))) return slow();
  if (route === "live") {
    if (req.headers.get("Upgrade") !== "websocket") return json2({ ok: false, error: "websocket" }, 426);
    const u = (await whoIs(req, env, url, () => hub(env), url.searchParams.get("init") || "", true))?.user;
    if (!u) return new Response("auth", { status: 401 });
    if (!await pass(env.RL_BOT, "live:" + u.id)) return new Response("slow down", { status: 429 });
    const pun = await hub(env).activePunish(u.id);
    if (pun.ban) return new Response("banned", { status: 403 });
    const fwd = new Request(req.url, { headers: { Upgrade: "websocket", "X-Live-User": String(u.id), "X-Live-Host": url.host } });
    return hub(env).fetch(fwd);
  }
  if (route.startsWith("site/")) {
    const r = await siteIn(req, env, url, ctx, route);
    if (r) return r;
  }
  const w = await whoIs(req, env, url, () => hub(env), req.headers.get("X-Init-Data") || ""), user = w?.user ?? null;
  if (route === "log" && req.method === "POST") {
    if (!user || !await pass(env.RL_BOT, "log:" + user.id)) return json2({ ok: true });
    const b = await readJson(req, 8e3);
    if (b) await hub(env).logError(user.id, String(b.msg ?? ""), String(b.build ?? ""), String(b.ua ?? ""));
    return json2({ ok: true });
  }
  if (!user) return json2({ ok: false, error: "auth" }, 401);
  if (!await pass(env.RL_USER, "u" + user.id) || req.method === "GET" && !await pass(env.RL_READ, "u" + user.id)) return slow();
  const h = hub(env);
  if (route === "me" && req.method === "GET") {
    const role = await roleFor(env, h, user.id);
    const extra = { role, perms: perms(role) };
    if (url.searchParams.get("lite")) return json2({ ...await h.me(user), ...extra });
    const [me, subs] = await Promise.all([h.me(user), subsOf(env, user.id)]);
    return json2({ ...me, ...extra, subs });
  }
  if (route === "site/info" && req.method === "GET") return json2({ ok: true, ...await h.siteInfo(user.id, w.site?.sid ?? "") });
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
  if (route === "top" && req.method === "GET") return json2({ ok: true, ...await h.top(user.id, url.searchParams.get("lg") === "q" ? "q" : "") });
  if (route === "player" && req.method === "GET") return json2(await h.playerPage(url.searchParams.get("key") || "", user.id));
  if (route === "matches" && req.method === "GET") return json2(await h.matchList(user.id, url.searchParams.get("key") || "", url.searchParams.get("lg") === "q" ? "q" : "", Number(url.searchParams.get("before")) || 0));
  if (route === "mapmatches" && req.method === "GET") return json2(await h.mapList(url.searchParams.get("key") || "", user.id, url.searchParams.get("lg") === "q" ? "q" : "", (url.searchParams.get("map") || "").slice(0, 40), Number(url.searchParams.get("before")) || 0));
  if (route === "match" && req.method === "GET") return json2(await h.matchPage(user.id, Math.floor(Number(url.searchParams.get("id"))) || 0));
  if (route === "subs" && req.method === "GET") return json2({ ok: true, subs: await subsOf(env, user.id) });
  if (route === "friends" && req.method === "GET") return json2(await h.friends(user));
  if (route === "search" && req.method === "GET") return json2(await h.search(user, url.searchParams.get("q") || ""));
  if (route === "shop" && req.method === "GET") return json2({ ok: true, prices: prices((await h.getEconCfg()).cfg) });
  if (route === "econ" && req.method === "GET") return json2({ ok: true, state: await h.econState(user.id) });
  if (route === "ach" && req.method === "GET") {
    const st = await h.achState(user.id);
    return json2(st ? { ok: true, ...st } : { ok: false, error: "not_registered" });
  }
  if (route === "shop/order" && req.method === "GET") return json2(await h.orderStatus(Number(url.searchParams.get("id")), user.id));
  if (req.method !== "POST") return json2({ ok: false, error: "not_found" }, 404);
  const { ban: ban2, wait } = await h.gate(user.id, route);
  if (wait) return slow(secs(wait));
  if (ban2 && !["ticket", "ticket/say", "ticket/close", "notifs/read", "prefs", "check/ready", "check/join"].includes(route)) return json2({ ok: false, error: "banned" }, 403);
  if (route === "banner" || route === "clan/banner") {
    if (Number(req.headers.get("Content-Length") || 0) > AB_MAX + AB_MINI) return json2({ ok: false, error: "bad_banner" }, 413);
    const raw = new Uint8Array(await req.arrayBuffer());
    const r = raw.length > AB_MAX + AB_MINI ? { ok: false, error: "bad_banner" } : route === "banner" ? await h.abSet(user, raw) : await h.clanBanner(user, raw);
    return json2(r.ok ? { ok: true, id: r.id } : r);
  }
  if (route === "match/result") {
    const b = await readJson(req, 4e6);
    if (!b) return json2({ ok: false, error: "bad_body" }, 400);
    return json2(await sendMatchResult(env, url, user, b));
  }
  const body = await readJson(req, route === "match/img" ? 8e5 : void 0);
  if (!body) return json2({ ok: false, error: "bad_body" }, 400);
  if (route === "dev/report" && env.DEV_OWNER && String(user.id) === env.DEV_OWNER) {
    await onCron(env, h, Date.now());
    return json2({ ok: true });
  }
  if (route === "dev/setting" && env.DEV_OWNER && String(user.id) === env.DEV_OWNER) {
    await h.setSetting(String(body.k), body.v == null ? null : String(body.v));
    return json2({ ok: true });
  }
  switch (route) {
    case "shop/buy":
      return json2(await shopBuy(env, h, user, body));
    case "shop/nc":
      return json2(await h.ncPick(user.id, String(body.id ?? "")));
    case "shop/prnc":
      return json2(await h.premNc(user.id, String(body.id ?? "")));
    case "register": {
      const subs = await subsOf(env, user.id);
      if (!subs[0] || !subs[1]) return json2({ ok: false, error: "not_subscribed", subs });
      const r = await h.register(user, body);
      if (r.ok && r.fresh) ctx.waitUntil(postRegistration(env, h, user, r.profile));
      return json2(r);
    }
    // «Это мой ID»: another account has it; the staff looks into it (also before registration)
    case "gid/claim": {
      const r = await h.gidClaim(user, body.gid);
      if (!r.ok) return json2(r);
      ctx.waitUntil((async () => {
        await logGidClaim(env, h, user, r.gid, r.owner);
        await dm(env.BOT_TOKEN, url.host, user.id, `\u{1F194} <b>\u0417\u0430\u044F\u0432\u043A\u0430 \u043D\u0430 WalkerX ID \u043F\u0440\u0438\u043D\u044F\u0442\u0430</b>
\u0422\u044B \u043F\u0438\u0448\u0435\u0448\u044C, \u0447\u0442\u043E ID <code>${esc(r.gid)}</code> \u0442\u0432\u043E\u0439. \u0410\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442 \u0438 \u043D\u0430\u043F\u0438\u0448\u0435\u0442 \u0442\u0435\u0431\u0435 \u0441\u044E\u0434\u0430. \u041F\u0440\u0438\u0433\u043E\u0442\u043E\u0432\u044C \u0441\u043A\u0440\u0438\u043D \u0441\u0432\u043E\u0435\u0433\u043E \u043F\u0440\u043E\u0444\u0438\u043B\u044F \u0432 \u0438\u0433\u0440\u0435.`);
      })());
      return json2({ ok: true });
    }
    case "avatar":
      return json2(await h.setAvatar(user, body.av));
    // The site: a password, all the other devices out (site.ts)
    case "site/setpass": {
      const s = w.site, r = await h.siteSetPass(user.id, s?.sid ?? "", !s || s.via === "t" && Date.now() - s.at < SITE.fresh, body.old, body.pass);
      if (r.ok) {
        forget();
        ctx.waitUntil(siteNote(env, user.id, "pass", metaOf(req)).catch(() => {
        }));
      }
      return json2(r);
    }
    case "site/outall":
      await h.siteOutAll(user.id, w.site?.sid ?? "");
      forget();
      return json2({ ok: true });
    // Clans (hub.ts «clans», prices and limits in clans.ts)
    case "clan/list":
      return json2(await h.clanList(user.id, body.q));
    case "clan/get":
      return json2(await h.clanGet(user.id, body.id));
    case "clan/create":
      return json2(await h.clanCreate(user, body));
    case "clan/join":
      return json2(await h.clanJoin(user, body.id));
    case "clan/unask":
      return json2(await h.clanUnask(user, body.id));
    case "clan/leave":
      return json2(await h.clanLeave(user));
    case "clan/member":
      return json2(await h.clanMember(user, body.act, body.key));
    case "clan/invite": {
      const r = await h.clanInvite(user, body.key), t = r.ok ? r.tell : null;
      if (t) ctx.waitUntil(sendClanInv(env, url.host, t.tg, t.clan, t.by).catch((e) => console.error("clan invite", String(e))));
      return json2(r.ok ? { ok: true, joined: r.joined } : r);
    }
    case "clan/answer":
      return json2(await h.clanAnswer(user.id, body.id, body.yes === true));
    case "clan/link": {
      const r = await h.clanLink(user.id, body.reset === true), bot = r.ok ? await botName(env) : "";
      return json2(r.ok ? { ok: !!bot, link: `https://t.me/${bot}?start=clan_${r.code}`, error: bot ? void 0 : "network" } : r);
    }
    case "clan/set": {
      const r = await h.clanSet(user, body);
      if (r.ok && body.f === "avatar" && body.v) ctx.waitUntil((async () => {
        const mine = await h.myClan(user.id), c = mine.clan, me = await h.reporter(user);
        if (c) await postClanAvatar(env, h, { id: c.id, name: `[${c.tag}] ${c.name}`, av: c.av }, { nick: me?.nick || String(user.id), tg: user.id, user: user.username }, String(body.v));
      })().catch((e) => console.error("clan avatar log", String(e))));
      return json2(r);
    }
    case "clan/delete":
      return json2(await h.clanDelete(user));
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
    case "block":
      return json2(await h.blockSet(user, body.key, body.on !== false));
    // Matches live only on the server now; old app versions that simulated them have to be reopened.
    case "match/new":
    case "match/start":
    case "notify/match":
      return json2({ ok: false, error: "old_app" });
    case "match/report": {
      const r = await h.matchReport(user.id, String(body.k ?? "").slice(0, 24), String(body.reason ?? ""), String(body.text ?? "").replace(/\s+/g, " ").trim().slice(0, 300), Math.max(0, Math.floor(Number(body.match)) || 0));
      if (r.ok && r.rep) {
        const rep = r.rep, me = await h.reporter(user);
        ctx.waitUntil(postComplaint(env, h, rep, { nick: me ? me.nick : String(user.id), tg: user.id, user: user.username }).catch((e) => console.error("complaint", String(e))));
        return json2({ ok: true, id: 0, ac: true });
      }
      if (r.ok) ctx.waitUntil(supportAlert(env, h, r.id, "player", r.text, user));
      return json2(r);
    }
    /* ---------- anti-cheat: the player's side of a check ---------- */
    case "check/seen":
      await seenCheck(env, h, user.id);
      return json2({ ok: true });
    case "check/ready":
      return json2(await readyCheck(env, h, user.id) ? { ok: true } : { ok: false, error: "ck_state" });
    case "check/later":
      return json2(await askLater(env, h, user.id, Math.floor(Number(body.min))));
    case "check/join":
      await joinCheck(env, h, user.id);
      return json2({ ok: true });
    case "match/img":
      return json2(await h.chatImg(user.id, body.img));
    case "win":
      return json2({ ok: true, queued: false });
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
    case "ticket/say": {
      const text = String(body.text || "").trim().slice(0, 1e3), tid = Math.floor(Number(body.id)) || 0;
      if (text.length < 2) return json2({ ok: false, error: "short_text" });
      const r = await h.ticketSay(user.id, tid, text);
      if (r.ok) ctx.waitUntil(supportAlert(env, h, tid, "more", text, user));
      return json2(r);
    }
    case "ticket/close":
      return json2(await h.ticketClose(user.id, Math.floor(Number(body.id)) || 0));
    case "daily/claim":
      return json2(await h.econDaily(user.id));
    case "promo/activate": {
      const r = await h.promoActivate(user.id, String(body.code ?? ""));
      if (r.ok) ctx.waitUntil(logPromoUse(env, h, user.id, r.code, r.text, r.used, r.max, "\u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435"));
      return json2(r);
    }
    case "econ/case": {
      const r = await h.econCase(user.id, Math.floor(Number(body.ci)));
      if (r.ok) ctx.waitUntil(postWin(env, h, user, "case", r.drop, Math.floor(Number(body.ci))));
      return json2(r);
    }
    case "econ/spin": {
      const r = await h.econSpin(user.id);
      if (r.ok) ctx.waitUntil(postWin(env, h, user, "wheel", r.drop, 0));
      return json2(r);
    }
    case "ach/claim":
      return json2(await h.achClaim(user.id, String(body.id ?? "")));
    case "econ/buy":
      return json2(await h.econBuy(user.id, String(body.kind), Math.floor(Number(body.idx))));
    case "econ/withdraw": {
      const r = await h.econWithdraw(user.id, Math.floor(Number(body.id)));
      if (r.ok) ctx.waitUntil(postPayout(env, h, user, r.item));
      return json2(r);
    }
    case "progress":
      return json2(await h.setProgress(user, body.progress));
  }
  return json2({ ok: false, error: "not_found" }, 404);
}
__name(handleApi, "handleApi");
async function postWin(env, h, user, src, drop, ci) {
  if (!["coin", "frame", "banner", "skin", "prem"].includes(drop[0])) return;
  const me = await h.cardStats(user.id);
  const card = me && buildWin(user, tagNick(me.nick, me.tag), { src, kind: drop[0], idx: drop[0] === "coin" ? 0 : drop[1], amt: drop[0] === "coin" ? drop[1] : 0, rar: drop[2], ci });
  if (!card || !await h.winAllowed(user.id)) return;
  await h.postAdd("wins", card, null);
}
__name(postWin, "postWin");
async function postPayout(env, h, user, it) {
  const b = (await h.brief([user.id]))[user.id];
  const skin = C.skins[it.idx];
  const html = `\u{1F6D2} <b>\u0417\u0410\u042F\u0412\u041A\u0410 \u041D\u0410 \u0412\u042B\u0412\u041E\u0414 \u0421\u041A\u0418\u041D\u0410</b>

<blockquote>\u{1F464} <b>\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C:</b> ${user.username ? "@" + esc(user.username) : personLink(b?.name || b?.nick || "\u043F\u0440\u043E\u0444\u0438\u043B\u044C", user.id)}
\u{1F194} <b>Telegram ID:</b> <code>${user.id}</code>
\u{1F3AD} <b>\u041D\u0438\u043A:</b> <code>${esc(b?.nick || "\u2014")}</code> \xB7 WalkerX ID <code>${esc(b?.gid || "\u2014")}</code>

\u{1F3AE} <b>\u0421\u043A\u0438\u043D:</b> ${esc(skin ? skin[0] : "?")} (${skin ? RARITY_RU[skin[1]] : "?"})
\u{1F4E6} <b>\u041E\u0442\u043A\u0443\u0434\u0430:</b> ${esc(it.src || "\u2014")} \xB7 ${mskFull(it.at)}${it.legacy ? "\n\u26A0\uFE0F <b>\u0412\u044B\u0431\u0438\u0442 \u0434\u043E \u0441\u0435\u0440\u0432\u0435\u0440\u043D\u043E\u0439 \u044D\u043A\u043E\u043D\u043E\u043C\u0438\u043A\u0438</b> \u2014 \u043F\u0440\u043E\u0432\u0435\u0440\u044C \u0447\u0435\u0441\u0442\u043D\u043E\u0441\u0442\u044C" : ""}
\u{1F9FE} <b>\u0417\u0430\u044F\u0432\u043A\u0430:</b> #${it.id}</blockquote>

\u26A0\uFE0F <b>\u0422\u0420\u0415\u0411\u0423\u0415\u0422\u0421\u042F \u0412\u042B\u0412\u041E\u0414 \u0421\u041A\u0418\u041D\u0410</b>
\u0421\u0432\u044F\u0436\u0438\u0442\u0435\u0441\u044C \u0441 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0435\u043C \u0438 \u0432\u044B\u0434\u0430\u0439\u0442\u0435 \u043D\u0430\u0433\u0440\u0430\u0434\u0443 \u0447\u0435\u0440\u0435\u0437 \u0433\u043E\u043B\u0434\u0443 \u0432 \u0438\u0433\u0440\u0435 \u0438\u043B\u0438 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0435\u0439 \u0441\u0430\u043C\u043E\u0433\u043E \u0441\u043A\u0438\u043D\u0430.`;
  const r = await staffSend(env, h, "payouts", html, { inline_keyboard: [[{ text: "\u2705 \u0412\u044B\u0434\u0430\u043D\u043E", callback_data: `po:ok:${it.id}` }, { text: "\u274C \u041E\u0442\u043A\u043B\u043E\u043D\u0438\u0442\u044C", callback_data: `po:no:${it.id}` }]] }, "pay:" + it.id);
  if (r) {
    if (r.msg) await h.econPayMsg(it.id, r.chat, r.msg);
  } else await botApi(env.BOT_TOKEN, "sendMessage", { chat_id: user.id, text: "\u0417\u0430\u044F\u0432\u043A\u0430 \u043D\u0430 \u0432\u044B\u0432\u043E\u0434 \u043F\u0440\u0438\u043D\u044F\u0442\u0430. \u0410\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F \u0441\u0432\u044F\u0436\u0435\u0442\u0441\u044F \u0441 \u0442\u043E\u0431\u043E\u0439 \u0432 Telegram." });
}
__name(postPayout, "postPayout");
async function payoutAction(env, h, cb) {
  const token = env.BOT_TOKEN;
  const answer = /* @__PURE__ */ __name((text, alert = false) => botApi(token, "answerCallbackQuery", { callback_query_id: cb.id, text, show_alert: alert }), "answer");
  const [, act, idStr] = String(cb.data).split(":");
  const role = await roleFor(env, h, cb.from.id);
  if (!role || !["owner", "admin"].includes(role)) {
    await answer("\u0412\u044B\u0432\u043E\u0434\u044B \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0430\u0435\u0442 \u0432\u043B\u0430\u0434\u0435\u043B\u0435\u0446 \u0438\u043B\u0438 \u0430\u0434\u043C\u0438\u043D.", true);
    return;
  }
  const by = cb.from.username ? "@" + cb.from.username : cb.from.first_name || String(cb.from.id);
  const r = await h.econPayout(Number(idStr), act === "ok", by);
  if (!r.ok) {
    await answer("\u0417\u0430\u044F\u0432\u043A\u0430 \u0443\u0436\u0435 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u0430", true);
    return;
  }
  await answer(act === "ok" ? "\u041E\u0442\u043C\u0435\u0447\u0435\u043D\u043E: \u0432\u044B\u0434\u0430\u043D\u043E" : "\u0417\u0430\u044F\u0432\u043A\u0430 \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0430, \u0441\u043A\u0438\u043D \u0432\u0435\u0440\u043D\u0443\u043B\u0441\u044F \u0438\u0433\u0440\u043E\u043A\u0443");
  const skin = C.skins[r.idx]?.[0] || "\u0441\u043A\u0438\u043D";
  if (act === "ok" && r.tg === cb.from.id) await logOwnPay(env, h, skin, Number(idStr), { nick: by, tg: cb.from.id, user: cb.from.username });
  if (cb.message) await botApi(token, "editMessageReplyMarkup", {
    chat_id: cb.message.chat.id,
    message_id: cb.message.message_id,
    reply_markup: { inline_keyboard: [[{ text: (act === "ok" ? `\u2705 \u0412\u044B\u0434\u0430\u043D\u043E \xB7 ${by}` : `\u274C \u041E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u043E \xB7 ${by}`).slice(0, 60), callback_data: "noop" }]] }
  });
  await h.notify(r.tg, "shop", act === "ok" ? `\u0421\u043A\u0438\u043D \u0432\u044B\u0434\u0430\u043D: ${skin}` : `\u0412\u044B\u0432\u043E\u0434 \u043E\u0442\u043A\u043B\u043E\u043D\u0451\u043D: ${skin}`, act === "ok" ? "\u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0438\u0433\u0440\u0443 \u2014 \u043D\u0430\u0433\u0440\u0430\u0434\u0430 \u0443 \u0442\u0435\u0431\u044F." : "\u0421\u043A\u0438\u043D \u0432\u0435\u0440\u043D\u0443\u043B\u0441\u044F \u0432 \u0438\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u044C. \u0412\u043E\u043F\u0440\u043E\u0441\u044B \u2014 \u0432 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0443.");
  await dm(token, await appHost(h), r.tg, act === "ok" ? `<blockquote>${em("yes")} <b>\u0421\u041A\u0418\u041D \u0412\u042B\u0414\u0410\u041D</b></blockquote>
${esc(skin)} \u2014 \u043D\u0430\u0433\u0440\u0430\u0434\u0430 \u0443 \u0442\u0435\u0431\u044F \u0432 \u0438\u0433\u0440\u0435. \u0423\u0434\u0430\u0447\u043D\u043E\u0439 \u0438\u0433\u0440\u044B!` : `<blockquote>${em("no")} <b>\u0412\u042B\u0412\u041E\u0414 \u041E\u0422\u041A\u041B\u041E\u041D\u0401\u041D</b></blockquote>
${esc(skin)} \u0432\u0435\u0440\u043D\u0443\u043B\u0441\u044F \u0432 \u0438\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u044C. \u0412\u043E\u043F\u0440\u043E\u0441\u044B \u2014 \xAB\u0415\u0449\u0451\xBB \u2192 \xAB\u041F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430\xBB.`, { text: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch", icon: "game" });
}
__name(payoutAction, "payoutAction");
async function sendMatchResult(env, url, user, b) {
  const h = hub(env), token = env.BOT_TOKEN;
  const chat2 = await h.getSetting("games_chat");
  if (!chat2) return { ok: false, error: "no_group", text: "\u0411\u0435\u0441\u0435\u0434\u0430 \u043C\u043E\u0434\u0435\u0440\u0430\u0442\u043E\u0440\u043E\u0432 \u0435\u0449\u0451 \u043D\u0435 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D\u0430" };
  const me = await h.reporter(user);
  if (!me) return { ok: false, error: "not_registered" };
  const id = Math.floor(Number(b.id));
  if (!Number.isSafeInteger(id) || id <= 0) return { ok: false, error: "bad_match" };
  const m = /^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/.exec(String(b.img || ""));
  if (!m || m[2].length > 35e5) return { ok: false, error: "bad_image", text: "\u0421\u043A\u0440\u0438\u043D\u0448\u043E\u0442 \u043D\u0435 \u043F\u043E\u0434\u043E\u0448\u0451\u043B, \u0432\u044B\u0431\u0435\u0440\u0438 \u0434\u0440\u0443\u0433\u043E\u0439" };
  const live = await h.liveRoster(id), old = await h.matchGet(id);
  if (live ? ![...live.ct, ...live.t].some((p) => p.tg === user.id) : !old || !old.roster.some((p) => p.tg === user.id)) return { ok: false, error: "bad_match", text: "\u041C\u0430\u0442\u0447 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D \u0438\u043B\u0438 \u0443\u0436\u0435 \u0437\u0430\u043A\u0440\u044B\u0442" };
  if (await h.isOnce("mcancel:" + id)) return { ok: false, error: "cancelled", text: "\u0418\u0433\u0440\u043E\u043A\u0438 \u043E\u0442\u043C\u0435\u043D\u0438\u043B\u0438 \u044D\u0442\u043E\u0442 \u043C\u0430\u0442\u0447" };
  if (old && (old.closed || old.cancelled)) return { ok: false, error: "closed", text: "\u042D\u0442\u043E\u0442 \u043C\u0430\u0442\u0447 \u0443\u0436\u0435 \u0437\u0430\u043A\u0440\u044B\u0442" };
  const redo = await h.rejOf(id, user.id);
  if (!await h.reportOnce(id, user.id)) return { ok: false, error: "already", text: "\u0422\u044B \u0443\u0436\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u043B \u0441\u043A\u0440\u0438\u043D \u044D\u0442\u043E\u0433\u043E \u043C\u0430\u0442\u0447\u0430" };
  const roster = [];
  let demo = 0;
  if (live) for (const [sd, list] of [["ct", live.ct], ["t", live.t]])
    for (const p of list) roster.push(p.tg ? { key: String(p.tg), tg: p.tg, nick: p.nick, side: sd, cap: p.cap } : { key: "d" + ++demo, tg: null, nick: p.nick, side: sd, cap: p.cap, elo: p.elo });
  const line2 = /* @__PURE__ */ __name((p) => `${p.cap ? "\u{1F451} " : ""}${p.tg ? `<b>${esc(p.nick)}</b> \u2014 [<code>${p.tg}</code>]` : `${esc(p.nick)} \u2014 [\u0434\u0435\u043C\u043E-\u0438\u0433\u0440\u043E\u043A]`}`, "line");
  const map = live ? live.map : old.map;
  const lg = live ? live.lg : old.lg, title = `\u041C\u0430\u0442\u0447 #${id} \xB7 ${leagueName(lg)}`;
  const caption = `<b>${demo ? "[\u0422\u0415\u0421\u0422] " : ""}${esc(title)}</b>
\u041A\u0430\u0440\u0442\u0430: <b>${esc(map || "\u2014")}</b>

\u{1F535} <b>CT</b> (\u043D\u0430\u0447\u0438\u043D\u0430\u043B\u0438 \u0437\u0430 \u0441\u043F\u0435\u0446\u043D\u0430\u0437)
${roster.filter((p) => p.side === "ct").map(line2).join("\n")}

\u{1F534} <b>T</b> (\u043D\u0430\u0447\u0438\u043D\u0430\u043B\u0438 \u0437\u0430 \u0430\u0442\u0430\u043A\u0443)
${roster.filter((p) => p.side === "t").map(line2).join("\n")}

\u{1F4F8} \u041E\u0442\u043F\u0440\u0430\u0432\u0438\u043B: <b>${esc(me.nick)}</b> \xB7 WalkerX ID <code>${esc(me.gid)}</code>`;
  const bin = Uint8Array.from(atob(m[2]), (c) => c.charCodeAt(0));
  const file = { field: "photo", name: "result." + (m[1] === "jpeg" ? "jpg" : m[1]), type: "image/" + m[1], data: bin };
  let known = await h.matchGet(id);
  let mine = false;
  if (!known) {
    mine = await h.once("mtopic:" + id);
    for (let i = 0; i < 30 && !mine && !known; i++) {
      await new Promise((r) => setTimeout(r, 500));
      known = await h.matchGet(id);
    }
    if (!mine && !known) {
      await h.reportUndo(id, user.id);
      return { ok: false, error: "busy", text: "\u0421\u043A\u0440\u0438\u043D \u0443\u0436\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u044E\u0442 \u2014 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0447\u0435\u0440\u0435\u0437 \u043F\u0430\u0440\u0443 \u0441\u0435\u043A\u0443\u043D\u0434" };
    }
  }
  if (known && known.status === "done") {
    await h.reportUndo(id, user.id);
    return { ok: false, error: "done", text: "\u042D\u0442\u043E\u0442 \u043C\u0430\u0442\u0447 \u0443\u0436\u0435 \u0437\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D" };
  }
  if (known) {
    const more = await botApiForm(token, "sendPhoto", {
      chat_id: known.chat,
      message_thread_id: String(known.topic),
      parse_mode: "HTML",
      caption: redo ? `\u{1F195} <b>\u041D\u043E\u0432\u044B\u0439 \u0441\u043A\u0440\u0438\u043D</b> \u043E\u0442 <b>${esc(me.nick)}</b> [<code>${user.id}</code>] \xB7 WalkerX ID <code>${esc(me.gid)}</code>
\u041F\u0440\u043E\u0448\u043B\u044B\u0439 \u043D\u0435 \u043F\u043E\u0434\u043E\u0448\u0451\u043B: ${esc(redo)}.` : `\u{1F4F8} \u0415\u0449\u0451 \u0441\u043A\u0440\u0438\u043D \u043E\u0442 <b>${esc(me.nick)}</b> [<code>${user.id}</code>] \xB7 WalkerX ID <code>${esc(me.gid)}</code>
\u0421\u0432\u0435\u0440\u044C \u0441 \u043F\u0435\u0440\u0432\u044B\u043C \u0441\u043A\u0440\u0438\u043D\u043E\u043C. \u0411\u043E\u0442 \u0447\u0438\u0442\u0430\u0435\u0442 \u043F\u0435\u0440\u0432\u044B\u0439 \u2014 \u0435\u0441\u043B\u0438 \u044D\u0442\u043E\u0442 \u043B\u0443\u0447\u0448\u0435, \u043D\u0430\u0436\u043C\u0438 \u043A\u043D\u043E\u043F\u043A\u0443 \u043D\u0438\u0436\u0435.`
    }, file);
    if (!more.ok) {
      await h.reportUndo(id, user.id);
      return { ok: false, error: "tg", text: "\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0441\u043A\u0440\u0438\u043D \u043C\u043E\u0434\u0435\u0440\u0430\u0442\u043E\u0440\u0430\u043C" };
    }
    const ph = (more.result.photo || []).reduce((x, p) => !x || p.width > x.width ? p : x, null);
    if (ph) {
      const n = await h.shotAdd(id, user.id, ph.file_id);
      await botApi(token, "editMessageReplyMarkup", { chat_id: known.chat, message_id: more.result.message_id, reply_markup: shotButtons(id, n) });
      if (redo) {
        const d = await h.rejDone(id, user.id, ph.file_id);
        await botApi(token, "sendMessage", { chat_id: known.chat, message_thread_id: known.topic, parse_mode: "HTML", text: `${d.taker ? personLink(d.takerName, d.taker) + ", \u043D" : "\u041D"}\u043E\u0432\u044B\u0439 \u0441\u043A\u0440\u0438\u043D \u043D\u0430 \u043C\u0435\u0441\u0442\u0435${d.main ? ", \u0431\u043E\u0442 \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0435\u0442 \u0435\u0433\u043E, \u043A\u043E\u0433\u0434\u0430 \u043D\u0430\u0436\u043C\u0451\u0448\u044C \xAB\u0417\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u0442\u044C\xBB \u043F\u043E\u0434 \u043F\u0435\u0440\u0432\u044B\u043C \u0441\u043A\u0440\u0438\u043D\u043E\u043C" : ""}.` });
      }
    }
    if (live) await h.liveSent(id, user.id);
    return { ok: true };
  }
  const topic = await botApi(token, "createForumTopic", { chat_id: chat2, name: title.slice(0, 128), icon_color: 16478047 });
  if (!topic.ok) {
    await h.reportUndo(id, user.id);
    await h.onceDel("mtopic:" + id);
    console.error("createForumTopic", topic.description);
    const own3 = Number(await h.getSetting("owner_id") || 0);
    if (own3 && !waitAsked(topic) && await h.once("topicfail:" + (/* @__PURE__ */ new Date()).toISOString().slice(0, 13))) await h.notify(own3, "ticket", "\u0411\u043E\u0442 \u043D\u0435 \u0441\u043C\u043E\u0433 \u0441\u043E\u0437\u0434\u0430\u0442\u044C \u0432\u0435\u0442\u043A\u0443 \u043C\u0430\u0442\u0447\u0430", `\u041F\u0440\u043E\u0432\u0435\u0440\u044C, \u0447\u0442\u043E \u0431\u043E\u0442 \u0430\u0434\u043C\u0438\u043D \u0431\u0435\u0441\u0435\u0434\u044B \u0433\u0435\u0439\u043C-\u0440\u0435\u0433\u043E\u0432 \u0441 \u043F\u0440\u0430\u0432\u043E\u043C \xAB\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0442\u0435\u043C\u0430\u043C\u0438\xBB. Telegram \u043E\u0442\u0432\u0435\u0442\u0438\u043B: ${topic.description || "?"}`);
    return { ok: false, error: "tg", text: waitAsked(topic) ? "Telegram \u043F\u0440\u043E\u0441\u0438\u0442 \u043F\u043E\u0434\u043E\u0436\u0434\u0430\u0442\u044C, \u043E\u0442\u043F\u0440\u0430\u0432\u044C \u0441\u043A\u0440\u0438\u043D \u0435\u0449\u0451 \u0440\u0430\u0437 \u0447\u0435\u0440\u0435\u0437 \u043C\u0438\u043D\u0443\u0442\u0443" : "\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0441\u043A\u0440\u0438\u043D \u043C\u043E\u0434\u0435\u0440\u0430\u0442\u043E\u0440\u0430\u043C, \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437 \u0447\u0435\u0440\u0435\u0437 \u043F\u0430\u0440\u0443 \u043C\u0438\u043D\u0443\u0442" };
  }
  const thread = topic.result.message_thread_id;
  const sent = await botApiForm(token, "sendPhoto", {
    chat_id: chat2,
    message_thread_id: String(thread),
    caption,
    parse_mode: "HTML",
    reply_markup: JSON.stringify(firstButtons(id))
  }, file);
  if (!sent.ok) {
    await h.reportUndo(id, user.id);
    await h.onceDel("mtopic:" + id);
    console.error("sendPhoto", sent.description);
    return { ok: false, error: "tg", text: "\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0441\u043A\u0440\u0438\u043D \u043C\u043E\u0434\u0435\u0440\u0430\u0442\u043E\u0440\u0430\u043C" };
  }
  const photos = sent.result.photo || [];
  const big2 = photos.reduce((x, p) => !x || p.width > x.width ? p : x, null);
  await h.matchCreate({ id, chat: chat2, topic: thread, msg: sent.result.message_id, caption, roster, map, lg, fileId: big2 ? big2.file_id : null, sender: user.id });
  if (live) await h.liveSent(id, user.id);
  const skips = await h.liveSkips(id);
  if (skips.length) await botApi(token, "sendMessage", { chat_id: chat2, message_thread_id: thread, parse_mode: "HTML", text: "\u{1F6AA} \u0412\u044B\u0448\u043B\u0438 \u0438\u0437 \u043C\u0430\u0442\u0447\u0430 \u0431\u0435\u0437 \u0441\u043A\u0440\u0438\u043D\u0430: " + skips.map((p) => `<b>${esc(p.nick)}</b> [<code>${p.tg}</code>]`).join(", ") });
  return { ok: true };
}
__name(sendMatchResult, "sendMatchResult");
async function friendNotice(env, url, h, tgId, title, html, button2) {
  await h.notify(tgId, "friend", title, "");
  if ((await h.prefsOf(tgId)).ntfFriends) await dm(env.BOT_TOKEN, url.host, tgId, html, { text: button2, icon: "party" });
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
function welcomeText(name2, profile) {
  const head2 = /* @__PURE__ */ __name((n) => `<blockquote>${em("wave")} \u041F\u0440\u0438\u0432\u0435\u0442, <b>${esc(n)}</b></blockquote>
`, "head");
  if (!profile) {
    return {
      text: head2(name2) + `\u0414\u043B\u044F \u043D\u0430\u0447\u0430\u043B\u0430 \u0442\u0435\u0431\u0435 \u043D\u0443\u0436\u043D\u043E \u043F\u0440\u043E\u0439\u0442\u0438 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044E: \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u043F\u0440\u0430\u0432\u0438\u043B\u0430 \u0438 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u0442\u044C \u0441\u0432\u043E\u0439 WalkerX ID.

\u0416\u043C\u0438 \u043A\u043D\u043E\u043F\u043A\u0443 \u043D\u0438\u0436\u0435 ${em("down")}`,
      button: "\u041F\u0440\u043E\u0439\u0442\u0438 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044E",
      icon: emId("shield")
    };
  }
  return {
    text: head2(profile.nick) + ((profile.played ?? 0) < CALIB_MATCHES ? `${em("lv0")} \u041A\u0430\u043B\u0438\u0431\u0440\u043E\u0432\u043A\u0430 <b>${profile.played ?? 0}/${CALIB_MATCHES}</b> \u2014 \u0441\u044B\u0433\u0440\u0430\u0439 ${CALIB_MATCHES} \u043C\u0430\u0442\u0447\u0435\u0439, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u0438 ELO.

` : `${lvEm(profile.elo ?? 1e3)} \u0423\u0440\u043E\u0432\u0435\u043D\u044C <b>${levelOf(profile.elo ?? 1e3)}</b> \xB7 <b>${profile.elo}</b> ELO

`) + `\u0416\u043C\u0438 \xAB\u0418\u0433\u0440\u0430\u0442\u044C\xBB, \u0447\u0442\u043E\u0431\u044B \u043D\u0430\u0439\u0442\u0438 \u043C\u0430\u0442\u0447 ${em("down")}`,
    button: "\u0418\u0433\u0440\u0430\u0442\u044C",
    icon: emId("game")
  };
}
__name(welcomeText, "welcomeText");
async function sendWelcome(env, url, chatId, from) {
  const token = env.BOT_TOKEN;
  const me = await hub(env).me(from);
  const profile = me.ok && "profile" in me ? me.profile : null;
  const name2 = from.first_name || from.username || "\u0438\u0433\u0440\u043E\u043A";
  const { text, button: button2, icon } = welcomeText(name2, profile);
  const reply_markup = { inline_keyboard: [[{ text: button2, web_app: { url: appUrl2(url) }, icon_custom_emoji_id: icon }]] };
  const body = { chat_id: chatId, text, parse_mode: "HTML", reply_markup, link_preview_options: { is_disabled: true } };
  const r = await botApi(token, "sendMessage", body);
  if (!r.ok) {
    console.warn("welcome with animated emoji refused", r.description);
    const plain7 = text.replace(/<tg-emoji emoji-id="\d+">([^<]*)<\/tg-emoji>/g, "$1");
    await botApi(token, "sendMessage", { ...body, text: plain7, reply_markup: { inline_keyboard: [[{ text: button2, web_app: { url: appUrl2(url) } }]] } });
  }
}
__name(sendWelcome, "sendWelcome");
async function handleWebhook(req, env, url, ctx) {
  if (req.method !== "POST" || !env.BOT_TOKEN) return new Response("no", { status: 404 });
  if (req.headers.get("X-Telegram-Bot-Api-Secret-Token") !== await webhookSecret(env.BOT_TOKEN))
    return new Response("forbidden", { status: 403 });
  const upd = await readJson(req);
  const who2 = upd?.callback_query?.from?.id ?? upd?.message?.from?.id;
  if (who2 && !upd?.pre_checkout_query && !upd?.message?.successful_payment && !await pass(env.RL_BOT, "tg:" + who2)) return new Response("ok");
  if (upd?.pre_checkout_query) {
    try {
      await onPreCheckout(env, hub(env), upd.pre_checkout_query);
    } catch (e) {
      console.error("pre_checkout failed", e);
    }
    return new Response("ok");
  }
  const paid = upd?.message?.successful_payment;
  if (paid && upd?.message?.from) {
    try {
      await onPaid(env, hub(env), url.host, upd.message.from, paid);
    } catch (e) {
      console.error("payment failed", e);
      return new Response("try again", { status: 500 });
    }
    return new Response("ok");
  }
  const cb = upd?.callback_query;
  if (cb && String(cb.data || "").startsWith("po:")) {
    try {
      await payoutAction(env, hub(env), cb);
    } catch (e) {
      console.error("payout failed", e);
    }
    return new Response("ok");
  }
  if (cb && String(cb.data || "").startsWith("ad:")) {
    try {
      await onDropButton(env, hub(env), url.host, cb);
    } catch (e) {
      console.error("airdrop button failed", cb.data, String(e));
    }
    return new Response("ok");
  }
  if (cb && String(cb.data || "").startsWith("bn:")) {
    try {
      const h = hub(env), me = await h.reporter(cb.from), role = await roleFor(env, h, cb.from.id);
      await onBannerButton(env, h, url.host, cb, can(role, "edit"), { nick: me ? me.nick : cb.from.first_name || String(cb.from.id), tg: cb.from.id, user: cb.from.username });
    } catch (e) {
      console.error("banner button failed", cb.data, String(e));
    }
    return new Response("ok");
  }
  if (cb && /^s[lo]:/.test(String(cb.data || ""))) {
    try {
      await onLoginButton(env, hub(env), cb);
    } catch (e) {
      console.error("login button failed", String(e));
    }
    return new Response("ok");
  }
  if (cb && String(cb.data || "").startsWith("ci:")) {
    try {
      await onClanButton(env, hub(env), url.host, cb);
    } catch (e) {
      console.error("clan button failed", cb.data, String(e));
    }
    return new Response("ok");
  }
  if (cb && /^c[kp]:/.test(String(cb.data || ""))) {
    try {
      await (String(cb.data).startsWith("ck:") ? onCheckButton : onPlayerButton)(env, hub(env), cb);
    } catch (e) {
      console.error("check button failed", cb.data, String(e));
    }
    return new Response("ok");
  }
  if (cb) {
    try {
      await onCallback(env, hub(env), cb);
    } catch (e) {
      console.error("callback failed", cb.data, e);
    }
    return new Response("ok");
  }
  const gm = upd?.message;
  if (gm && (gm.chat.type === "supergroup" || gm.chat.type === "group") && gm.from && /^\/hub(@\w+)?(\s|$)/.test(gm.text || "")) {
    const from = gm.from;
    ctx.waitUntil((async () => {
      const role = await roleFor(env, hub(env), from.id);
      if (!role || !["owner", "admin"].includes(role)) {
        await botApi(env.BOT_TOKEN, "sendMessage", { chat_id: gm.chat.id, message_thread_id: gm.message_thread_id, text: "\u041D\u0430\u0441\u0442\u0440\u043E\u0438\u0442\u044C \u0433\u0440\u0443\u043F\u043F\u0443 \u043C\u043E\u0436\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0432\u043B\u0430\u0434\u0435\u043B\u0435\u0446 \u0438\u043B\u0438 \u0430\u0434\u043C\u0438\u043D \u043F\u0440\u043E\u0435\u043A\u0442\u0430.", reply_parameters: { message_id: gm.message_id, allow_sending_without_reply: true } });
        return;
      }
      await hubCommand(env, hub(env), url.host, gm);
    })().catch((e) => console.error("hub command failed", e)));
    return new Response("ok");
  }
  if (gm && (gm.chat.type === "supergroup" || gm.chat.type === "group") && gm.from && /^\/staff(@\w+)?(\s|$)/.test(gm.text || "")) {
    const from = gm.from;
    ctx.waitUntil((async () => staffCommand(env, hub(env), gm, await roleFor(env, hub(env), from.id)))().catch((e) => console.error("staff command failed", e)));
    return new Response("ok");
  }
  if (gm && (gm.chat.type === "supergroup" || gm.chat.type === "group") && gm.from && /^\/(bind|unbind)(@\w+)?\b/.test(gm.text || "")) {
    ctx.waitUntil(groupCommand(env, gm));
    return new Response("ok");
  }
  if (gm && gm.chat.type === "supergroup" && gm.message_thread_id && gm.from) {
    try {
      if (await onCheckText(env, hub(env), gm)) return new Response("ok");
    } catch (e) {
      console.error("check text failed", String(e));
    }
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
      ctx.waitUntil(setCommands(env).catch((e) => console.error("setMyCommands failed", String(e))));
      const text = (msg.text || "").trim();
      const emojis = (msg.entities || []).filter((e) => e.type === "custom_emoji" && e.custom_emoji_id);
      if ((msg.sticker || emojis.length) && await roleFor(env, hub(env), from.id)) {
        await sendEmojiIds(env, msg.chat.id, msg.text || "", emojis, msg.sticker);
        return;
      }
      const ref = /^\/start\s+ref_(\d+)/.exec(text);
      if (ref) await hub(env).botRef(from.id, Number(ref[1]));
      const promo = /^\/start\s+promo_([A-Za-z0-9_-]{3,24})/.exec(text);
      if (promo) {
        await promoFromBot(env, url, from, promo[1]);
        return;
      }
      const cl = /^\/start\s+clan_([A-Za-z0-9]{8,20})/.exec(text);
      if (cl) {
        await clanStart(env, hub(env), url.host, from, cl[1]);
        return;
      }
      const lg = /^\/start\s+login_([A-Za-z0-9_-]{16,40})/.exec(text);
      if (lg) {
        await loginStart(env, hub(env), url.host, from, lg[1]);
        return;
      }
      const emo = /^\/emoji(?:@\w+)?(?:\s+(.*))?$/i.exec(text);
      if (emo && await roleFor(env, hub(env), from.id) === "owner") {
        await emojiCommand(env, hub(env), url.origin, from.id, emo[1] || "");
        return;
      }
      if (await botInfo(env, url, from, text)) return;
      if (text.startsWith("/start") || text.startsWith("/play")) {
        await sendWelcome(env, url, msg.chat.id, from);
        return;
      }
      if (msg.successful_payment) return;
      if (!text.startsWith("/") && await relayFromPlayer(env, hub(env), msg)) return;
      const reg = await hub(env).reporter(from);
      if (!reg) {
        await sendWelcome(env, url, msg.chat.id, from);
        return;
      }
      await dm(env.BOT_TOKEN, url.host, from.id, `${em("support")} \u0417\u0434\u0435\u0441\u044C \u043E\u0442\u0432\u0435\u0447\u0430\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0431\u043E\u0442.
\u0415\u0441\u043B\u0438 \u0435\u0441\u0442\u044C \u0432\u043E\u043F\u0440\u043E\u0441 \u0438\u043B\u0438 \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u0430, \u043D\u0430\u043F\u0438\u0448\u0438 \u0432 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0443: \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435, \xAB\u0415\u0449\u0451\xBB \u2192 \xAB\u041F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430\xBB. \u041E\u0442\u0432\u0435\u0442 \u043F\u0440\u0438\u0434\u0451\u0442 \u0441\u044E\u0434\u0430 \u0436\u0435.`, { text: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch", icon: "support" });
    })().catch((e) => console.error("private message failed", String(e))));
  }
  return new Response("ok");
}
__name(handleWebhook, "handleWebhook");
async function botInfo(env, url, from, text) {
  const cmd = /^\/(help|support|paysupport|terms)(@\w+)?(\s|$)/.exec(text)?.[1];
  if (!cmd) return false;
  const T = {
    help: `<blockquote>${em("game")} <b>CLUTCH FACEIT</b></blockquote>
\u041C\u0430\u0442\u0447\u0438 5\xD75, \u0440\u0435\u0439\u0442\u0438\u043D\u0433 ELO \u0438 \u043D\u0430\u0433\u0440\u0430\u0434\u044B \u0434\u043B\u044F WalkerX. \u0412\u0441\u0451 \u043F\u0440\u043E\u0438\u0441\u0445\u043E\u0434\u0438\u0442 \u0432 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0438, \u0430 \u0431\u043E\u0442 \u043F\u0440\u0438\u0441\u044B\u043B\u0430\u0435\u0442 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u043E \u043C\u0430\u0442\u0447\u0430\u0445 \u0438 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u0430\u0445.

/start \u2014 \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435
/support \u2014 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430
/paysupport \u2014 \u0432\u043E\u043F\u0440\u043E\u0441\u044B \u043F\u043E \u043E\u043F\u043B\u0430\u0442\u0435 \u0437\u0432\u0451\u0437\u0434\u0430\u043C\u0438
/terms \u2014 \u0443\u0441\u043B\u043E\u0432\u0438\u044F \u043F\u043E\u043A\u0443\u043F\u043E\u043A`,
    support: `<blockquote>${em("support")} <b>\u041F\u041E\u0414\u0414\u0415\u0420\u0416\u041A\u0410</b></blockquote>
\u041D\u0430\u043F\u0438\u0448\u0438 \u0432 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0438: \xAB\u0415\u0449\u0451\xBB \u2192 \xAB\u041F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430\xBB \u2192 \xAB\u041D\u043E\u0432\u043E\u0435 \u043E\u0431\u0440\u0430\u0449\u0435\u043D\u0438\u0435\xBB. \u041E\u0442\u0432\u0435\u0442 \u043F\u0440\u0438\u0434\u0451\u0442 \u0432 \u044D\u0442\u043E\u0442 \u0447\u0430\u0442 \u0438 \u0432 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435.`,
    paysupport: `<blockquote>\u2B50 <b>\u041E\u041F\u041B\u0410\u0422\u0410 \u0417\u0412\u0401\u0417\u0414\u0410\u041C\u0418</b></blockquote>
\u0415\u0441\u043B\u0438 \u0437\u0432\u0451\u0437\u0434\u044B \u0441\u043F\u0438\u0441\u0430\u043B\u0438\u0441\u044C, \u0430 \u043F\u043E\u043A\u0443\u043F\u043A\u0430 \u043D\u0435 \u043F\u0440\u0438\u0448\u043B\u0430, \u043F\u043E\u0434\u043E\u0436\u0434\u0438 \u043F\u0430\u0440\u0443 \u043C\u0438\u043D\u0443\u0442: \u0431\u043E\u0442 \u0441\u0430\u043C \u043F\u0440\u0438\u043C\u0435\u043D\u0438\u0442 \u0435\u0451 \u0438\u043B\u0438 \u0432\u0435\u0440\u043D\u0451\u0442 \u0437\u0432\u0451\u0437\u0434\u044B.
\u041D\u0435 \u043F\u043E\u043C\u043E\u0433\u043B\u043E? \u041D\u0430\u043F\u0438\u0448\u0438 \u0432 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0438: \xAB\u0415\u0449\u0451\xBB \u2192 \xAB\u041F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430\xBB, \u0442\u0435\u043C\u0430 \xAB\u0414\u0440\u0443\u0433\u043E\u0435\xBB. \u0423\u043A\u0430\u0436\u0438, \u0447\u0442\u043E \u043A\u0443\u043F\u0438\u043B \u0438 \u043A\u043E\u0433\u0434\u0430. \u041F\u0440\u043E\u0432\u0435\u0440\u0438\u043C \u0437\u0430\u043A\u0430\u0437 \u0438 \u0432\u0435\u0440\u043D\u0451\u043C \u0437\u0432\u0451\u0437\u0434\u044B, \u0435\u0441\u043B\u0438 \u043F\u043E\u043A\u0443\u043F\u043A\u0430 \u043D\u0435 \u0441\u0440\u0430\u0431\u043E\u0442\u0430\u043B\u0430.

\u041F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430 Telegram \u043D\u0435 \u0440\u0435\u0448\u0430\u0435\u0442 \u0432\u043E\u043F\u0440\u043E\u0441\u044B \u043F\u043E \u043F\u043E\u043A\u0443\u043F\u043A\u0430\u043C \u0432 \u044D\u0442\u043E\u043C \u0431\u043E\u0442\u0435.`,
    terms: `<blockquote>\u{1F4C4} <b>\u0423\u0421\u041B\u041E\u0412\u0418\u042F \u041F\u041E\u041A\u0423\u041F\u041E\u041A</b></blockquote>
\u2022 \u0417\u0430 \u0437\u0432\u0451\u0437\u0434\u044B \u043F\u0440\u043E\u0434\u0430\u044E\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u0446\u0438\u0444\u0440\u043E\u0432\u044B\u0435 \u0443\u0441\u043B\u0443\u0433\u0438 Clutch Faceit: Premium, QUAL \u041B\u0438\u0433\u0430, \u0446\u0432\u0435\u0442\u043D\u043E\u0439 \u043D\u0438\u043A, \u0441\u043C\u0435\u043D\u0430 \u043D\u0438\u043A\u0430, \u0441\u043D\u044F\u0442\u0438\u0435 \u043F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F, \u0441\u0431\u0440\u043E\u0441 \u0441\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0438 \u0438 \u043F\u0430\u043A\u0435\u0442\u044B Clutch Coins.
\u2022 \u041F\u043E\u043A\u0443\u043F\u043A\u0430 \u0432\u043A\u043B\u044E\u0447\u0430\u0435\u0442\u0441\u044F \u0441\u0440\u0430\u0437\u0443 \u043F\u043E\u0441\u043B\u0435 \u043E\u043F\u043B\u0430\u0442\u044B.
\u2022 \u0415\u0441\u043B\u0438 \u043F\u043E\u043A\u0443\u043F\u043A\u0443 \u043D\u0435\u043B\u044C\u0437\u044F \u043F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C, \u0437\u0432\u0451\u0437\u0434\u044B \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u044E\u0442\u0441\u044F \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438.
\u2022 \u041F\u0440\u0438 \u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0435 \u0437\u0430 \u043D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u0435 \u043F\u0440\u0430\u0432\u0438\u043B \u0437\u0432\u0451\u0437\u0434\u044B \u043D\u0435 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u044E\u0442\u0441\u044F.
\u2022 \u0412\u043E\u043F\u0440\u043E\u0441\u044B \u043F\u043E \u043E\u043F\u043B\u0430\u0442\u0435: /paysupport.

\u041F\u043E\u043B\u043D\u044B\u0435 \u043F\u0440\u0430\u0432\u0438\u043B\u0430 \u0435\u0441\u0442\u044C \u0432 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0438: \xAB\u0415\u0449\u0451\xBB \u2192 \xAB\u041F\u0440\u0430\u0432\u0438\u043B\u0430\xBB.`
  };
  await dm(env.BOT_TOKEN, url.host, from.id, T[cmd], { text: cmd === "help" ? "\u0418\u0433\u0440\u0430\u0442\u044C" : "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch", icon: cmd === "help" ? "game" : "support" });
  return true;
}
__name(botInfo, "botInfo");
var COMMANDS = [{ command: "start", description: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch Faceit" }, { command: "support", description: "\u041F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0430" }, { command: "paysupport", description: "\u0412\u043E\u043F\u0440\u043E\u0441\u044B \u043F\u043E \u043E\u043F\u043B\u0430\u0442\u0435" }, { command: "terms", description: "\u0423\u0441\u043B\u043E\u0432\u0438\u044F \u043F\u043E\u043A\u0443\u043F\u043E\u043A" }];
async function setCommands(env) {
  if (env.BOT_TOKEN && await hub(env).once("cmds:2")) await botApi(env.BOT_TOKEN, "setMyCommands", { commands: COMMANDS });
}
__name(setCommands, "setCommands");
var PROMO_ERR = {
  promo_not_found: "\u0422\u0430\u043A\u043E\u0433\u043E \u043F\u0440\u043E\u043C\u043E\u043A\u043E\u0434\u0430 \u043D\u0435\u0442 \u2014 \u043F\u0440\u043E\u0432\u0435\u0440\u044C, \u043A\u0430\u043A \u043E\u043D \u043D\u0430\u043F\u0438\u0441\u0430\u043D",
  promo_expired: "\u0421\u0440\u043E\u043A \u044D\u0442\u043E\u0433\u043E \u043F\u0440\u043E\u043C\u043E\u043A\u043E\u0434\u0430 \u0437\u0430\u043A\u043E\u043D\u0447\u0438\u043B\u0441\u044F",
  promo_spent: "\u041F\u0440\u043E\u043C\u043E\u043A\u043E\u0434 \u0437\u0430\u043A\u043E\u043D\u0447\u0438\u043B\u0441\u044F \u2014 \u0435\u0433\u043E \u0443\u0436\u0435 \u0430\u043A\u0442\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043B\u0438 \u0432\u0441\u0435",
  promo_used: "\u0422\u044B \u0443\u0436\u0435 \u0430\u043A\u0442\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043B \u044D\u0442\u043E\u0442 \u043F\u0440\u043E\u043C\u043E\u043A\u043E\u0434",
  too_many: "\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u043D\u043E\u0433\u043E \u043F\u043E\u043F\u044B\u0442\u043E\u043A \u2014 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0447\u0435\u0440\u0435\u0437 \u0447\u0430\u0441",
  not_registered: "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u0440\u043E\u0439\u0434\u0438 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044E \u0432 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0438, \u043F\u043E\u0442\u043E\u043C \u0430\u043A\u0442\u0438\u0432\u0438\u0440\u0443\u0439 \u043A\u043E\u0434",
  banned: "\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D"
};
async function promoFromBot(env, url, from, code) {
  const h = hub(env), token = env.BOT_TOKEN;
  const pun = await h.activePunish(from.id);
  const r = pun.ban ? { ok: false, error: "banned" } : await h.promoActivate(from.id, code);
  const text = r.ok ? `<blockquote>${em("gift")} <b>\u041F\u0420\u041E\u041C\u041E\u041A\u041E\u0414 \u0410\u041A\u0422\u0418\u0412\u0418\u0420\u041E\u0412\u0410\u041D</b></blockquote>
\u041A\u043E\u0434 <code>${esc(r.code)}</code>

${r.text.map((t) => "\u{1F381} " + esc(t)).join("\n")}

${em("right")} \u0412\u0441\u0451 \u0443\u0436\u0435 \u043D\u0430 \u0442\u0432\u043E\u0451\u043C \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0435.` : `<blockquote>${em("no")} <b>\u041F\u0420\u041E\u041C\u041E\u041A\u041E\u0414 \u041D\u0415 \u0421\u0420\u0410\u0411\u041E\u0422\u0410\u041B</b></blockquote>
${esc(PROMO_ERR[r.error] || "\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C, \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437")}`;
  await dm(token, url.host, from.id, text, { text: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch", icon: "game" });
  if (r.ok) await logPromoUse(env, h, from.id, r.code, r.text, r.used, r.max, "\u0441\u0441\u044B\u043B\u043A\u0430 \u0432 \u0431\u043E\u0442\u0435");
}
__name(promoFromBot, "promoFromBot");
async function sendEmojiIds(env, chat2, text, emojis, sticker2) {
  const lines = [];
  if (sticker2) {
    if (sticker2.custom_emoji_id) lines.push(`<tg-emoji emoji-id="${sticker2.custom_emoji_id}">${esc(sticker2.emoji || "\u2B50")}</tg-emoji> <code>${sticker2.custom_emoji_id}</code>`);
    else lines.push(`\u042D\u0442\u043E \u043E\u0431\u044B\u0447\u043D\u044B\u0439 \u0441\u0442\u0438\u043A\u0435\u0440${sticker2.set_name ? ` (\u043D\u0430\u0431\u043E\u0440 <code>${esc(sticker2.set_name)}</code>)` : ""}. ID \u0435\u0441\u0442\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u0443 \u044D\u043C\u043E\u0434\u0437\u0438 \u0438\u0437 \u043D\u0430\u0431\u043E\u0440\u0430 \u044D\u043C\u043E\u0434\u0437\u0438 \u2014 \u043F\u0440\u0438\u0448\u043B\u0438 \u0441\u0430\u043C \u044D\u043C\u043E\u0434\u0437\u0438 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435\u043C.`);
  }
  for (const e of emojis) {
    const ch = Array.from(text.slice(e.offset, e.offset + e.length)).join("") || "\u2B50";
    lines.push(`${lines.length + 1}. <tg-emoji emoji-id="${e.custom_emoji_id}">${esc(ch)}</tg-emoji> <code>${e.custom_emoji_id}</code>`);
  }
  const head2 = "\u{1F194} <b>ID \u044D\u043C\u043E\u0434\u0437\u0438</b> (\u043D\u0430\u0436\u043C\u0438, \u0447\u0442\u043E\u0431\u044B \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C):\n";
  const r = await botApi(env.BOT_TOKEN, "sendMessage", { chat_id: chat2, text: head2 + lines.join("\n"), parse_mode: "HTML" });
  if (!r.ok) await botApi(env.BOT_TOKEN, "sendMessage", { chat_id: chat2, text: head2 + lines.join("\n").replace(/<tg-emoji emoji-id="\d+">([^<]*)<\/tg-emoji>/g, "$1"), parse_mode: "HTML" });
}
__name(sendEmojiIds, "sendEmojiIds");
async function groupCommand(env, m) {
  const token = env.BOT_TOKEN, chat2 = m.chat.id;
  const reply = /* @__PURE__ */ __name((text) => botApi(token, "sendMessage", { chat_id: chat2, text, parse_mode: "HTML", message_thread_id: m.message_thread_id, reply_parameters: { message_id: m.message_id, allow_sending_without_reply: true } }), "reply");
  const h = hub(env), bound = await h.getSetting("games_chat");
  if (bound || await h.getSetting("owner_id")) {
    const role = await roleFor(env, h, m.from.id);
    if (!role || !["owner", "admin"].includes(role)) {
      await reply("\u041F\u0440\u0438\u0432\u044F\u0437\u0430\u0442\u044C \u0431\u0435\u0441\u0435\u0434\u0443 \u043C\u043E\u0436\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0432\u043B\u0430\u0434\u0435\u043B\u0435\u0446 \u0438\u043B\u0438 \u0430\u0434\u043C\u0438\u043D \u043F\u0440\u043E\u0435\u043A\u0442\u0430.");
      return;
    }
  }
  const who2 = await botApi(token, "getChatMember", { chat_id: chat2, user_id: m.from.id });
  if (!who2.ok || !["creator", "administrator"].includes(who2.result.status)) {
    await reply("\u041F\u0440\u0438\u0432\u044F\u0437\u0430\u0442\u044C \u0431\u0435\u0441\u0435\u0434\u0443 \u043C\u043E\u0436\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0430\u0434\u043C\u0438\u043D \u044D\u0442\u043E\u0439 \u0433\u0440\u0443\u043F\u043F\u044B.");
    return;
  }
  if ((m.text || "").startsWith("/unbind")) {
    if (bound !== String(chat2)) {
      await reply("\u042D\u0442\u0430 \u0431\u0435\u0441\u0435\u0434\u0430 \u0438 \u0442\u0430\u043A \u043D\u0435 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D\u0430.");
      return;
    }
    await hub(env).setSetting("games_chat", null);
    await reply("\u0411\u0435\u0441\u0435\u0434\u0430 \u043E\u0442\u0432\u044F\u0437\u0430\u043D\u0430: \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B \u043C\u0430\u0442\u0447\u0435\u0439 \u0441\u044E\u0434\u0430 \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435 \u043F\u0440\u0438\u0445\u043E\u0434\u044F\u0442.");
    return;
  }
  if (!m.chat.is_forum) {
    await reply("\u0412\u043A\u043B\u044E\u0447\u0438 \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445 \u0433\u0440\u0443\u043F\u043F\u044B \xAB\u0422\u0435\u043C\u044B\xBB (Topics) \u2014 \u0431\u043E\u0442 \u0441\u043E\u0437\u0434\u0430\u0451\u0442 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u0443\u044E \u0432\u0435\u0442\u043A\u0443 \u043D\u0430 \u043A\u0430\u0436\u0434\u044B\u0439 \u043C\u0430\u0442\u0447. \u041F\u043E\u0442\u043E\u043C \u0441\u043D\u043E\u0432\u0430 \u043D\u0430\u043F\u0438\u0448\u0438 /bind.");
    return;
  }
  const me = await botApi(token, "getMe", {});
  const rights = me.ok ? await botApi(token, "getChatMember", { chat_id: chat2, user_id: me.result.id }) : null;
  if (!rights || !rights.ok || rights.result.status !== "administrator" || !rights.result.can_manage_topics) {
    await reply("\u0421\u0434\u0435\u043B\u0430\u0439 \u0431\u043E\u0442\u0430 \u0430\u0434\u043C\u0438\u043D\u043E\u043C \u0441 \u043F\u0440\u0430\u0432\u043E\u043C \xAB\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0442\u0435\u043C\u0430\u043C\u0438\xBB, \u043F\u043E\u0442\u043E\u043C \u0441\u043D\u043E\u0432\u0430 \u043D\u0430\u043F\u0438\u0448\u0438 /bind.");
    return;
  }
  await hub(env).setSetting("games_chat", String(chat2));
  await reply(`\u2705 \u0411\u0435\u0441\u0435\u0434\u0430 <b>${esc(m.chat.title || "")}</b> \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D\u0430. \u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B \u043C\u0430\u0442\u0447\u0435\u0439 \u0431\u0443\u0434\u0443\u0442 \u043F\u0440\u0438\u0445\u043E\u0434\u0438\u0442\u044C \u0441\u044E\u0434\u0430 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u043C\u0438 \u0432\u0435\u0442\u043A\u0430\u043C\u0438.`);
}
__name(groupCommand, "groupCommand");
function page3(title, body) {
  return new Response(
    `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><body style="margin:0;padding:24px;background:#0B0B0C;color:#fff;font:16px/1.5 system-ui,sans-serif"><h2 style="color:#FF5500;margin-top:0">${title}</h2>${body}</body>`,
    { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } }
  );
}
__name(page3, "page");
async function handleSetup(env, url) {
  if (!env.BOT_TOKEN)
    return page3("\u0422\u043E\u043A\u0435\u043D \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D", "<p>\u0414\u043E\u0431\u0430\u0432\u044C \u0441\u0435\u043A\u0440\u0435\u0442 <b>BOT_TOKEN</b> \u0432 Cloudflare: Worker \u2192 Settings \u2192 Variables and Secrets \u2192 Add \u2192 \u0442\u0438\u043F Secret. \u041F\u043E\u0442\u043E\u043C \u043E\u0442\u043A\u0440\u043E\u0439 \u044D\u0442\u0443 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0441\u043D\u043E\u0432\u0430.</p>");
  const token = env.BOT_TOKEN;
  const app = appUrl2(url);
  const me = await botApi(token, "getMe", {});
  if (!me.ok) {
    if ((me.description || "").startsWith("network"))
      return page3("Telegram \u043D\u0435 \u043E\u0442\u0432\u0435\u0442\u0438\u043B", "<p>\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u0432\u044F\u0437\u0430\u0442\u044C\u0441\u044F \u0441 Telegram. \u041E\u0431\u043D\u043E\u0432\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0447\u0435\u0440\u0435\u0437 \u043C\u0438\u043D\u0443\u0442\u0443.</p>");
    return page3("\u0422\u043E\u043A\u0435\u043D \u043D\u0435 \u043F\u043E\u0434\u043E\u0448\u0451\u043B", `<p>Telegram \u043E\u0442\u0432\u0435\u0442\u0438\u043B: ${esc(me.description || "?")}. \u041F\u0440\u043E\u0432\u0435\u0440\u044C BOT_TOKEN \u0432 Cloudflare.</p>`);
  }
  const steps = [];
  steps.push(["Webhook", await botApi(token, "setWebhook", {
    url: "https://" + url.host + "/tg/webhook",
    secret_token: await webhookSecret(token),
    allowed_updates: ["message", "callback_query", "pre_checkout_query"],
    max_connections: 40
  })]);
  steps.push(["\u041A\u043D\u043E\u043F\u043A\u0430 \u043C\u0435\u043D\u044E \xAB\u0418\u0433\u0440\u0430\u0442\u044C\xBB", await botApi(token, "setChatMenuButton", {
    menu_button: { type: "web_app", text: "\u0418\u0433\u0440\u0430\u0442\u044C", web_app: { url: app } }
  })]);
  steps.push(["\u041A\u043E\u043C\u0430\u043D\u0434\u044B", await botApi(token, "setMyCommands", {
    commands: COMMANDS
  })]);
  const stats = await hub(env).stats();
  const rows = steps.map(([n, r]) => `<li>${r.ok ? "\u2705" : "\u274C"} ${n}${r.ok ? "" : " \u2014 " + esc(r.description || "?")}</li>`).join("");
  const bot = esc(me.result.username);
  return page3("\u0411\u043E\u0442 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0451\u043D", `<p>\u0411\u043E\u0442 <b>@${bot}</b> \u0442\u0435\u043F\u0435\u0440\u044C \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u0447\u0435\u0440\u0435\u0437 <b>${esc(url.host)}</b>.</p><ul>${rows}</ul><p>\u041C\u0438\u043D\u0438\u0430\u043F\u043F: <a style="color:#FF7A33" href="${esc(app)}">${esc(app)}</a></p><p>\u0418\u0433\u0440\u043E\u043A\u043E\u0432: ${stats.players} \xB7 \u043F\u0438\u0441\u0430\u043B\u0438 \u0431\u043E\u0442\u0443: ${stats.botUsers}</p><p><a style="color:#FF7A33" href="https://t.me/${bot}">\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0431\u043E\u0442\u0430</a></p>`);
}
__name(handleSetup, "handleSetup");
var EVERY_MINUTE = "* * * * *";
async function helloWatch(env, h) {
  if (!env.DISCORD_TOKEN) return;
  const c = await h.helloCfg(), end = Date.now() + HELLO.run;
  while (c) {
    const r = await newcomers(env.DISCORD_TOKEN, c);
    if (r.ok) {
      if (r.list.length) await h.helloJoin(r.list);
    } else if (r.err === "gone" || r.err === "no_rights") {
      await h.helloLost();
      return;
    } else if (r.err !== "net") return;
    if (Date.now() + HELLO.poll > end) return;
    await new Promise((x) => setTimeout(x, HELLO.poll));
  }
}
__name(helloWatch, "helloWatch");
var worker_default = {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    try {
      if (url.pathname.startsWith("/api/")) {
        ctx.waitUntil(loadOwn(hub(env)).catch(() => {
        }));
        return await handleApi(req, env, url, ctx);
      }
      if (url.pathname === "/tg/webhook") await loadOwn(hub(env)).catch(() => {
      });
      if (url.pathname === "/tg/webhook") return await handleWebhook(req, env, url, ctx);
      if (url.pathname === "/tg/setup") return await handleSetup(env, url);
    } catch (e) {
      console.error("request failed", url.pathname, e);
      return json2({ ok: false, error: "server" }, 500);
    }
    return env.ASSETS.fetch(req);
  },
  // Cron 21:00 UTC (00:00 МСК): reports for the staff group.
  async scheduled(ev, env, ctx) {
    if (ev.cron === EVERY_MINUTE) {
      await helloWatch(env, hub(env));
      return;
    }
    await loadOwn(hub(env)).catch(() => {
    });
    ctx.waitUntil(onCron(env, hub(env), ev.scheduledTime).catch((e) => console.error("cron failed", e)));
    ctx.waitUntil((async () => {
      await sweepOrders(env, hub(env), await appHost(hub(env)));
      await setCommands(env);
    })().catch((e) => console.error("orders sweep failed", String(e))));
  }
};
export {
  Hub,
  PROMO_ERR,
  worker_default as default,
  welcomeText
};
//# sourceMappingURL=worker.js.map
