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
async function dmPhoto(token, host, chatId, photo, html, button) {
  const kb = /* @__PURE__ */ __name((withIcon) => button ? JSON.stringify({ inline_keyboard: [[{ text: button.text, web_app: { url: appUrl(host) }, ...withIcon && button.icon ? { icon_custom_emoji_id: E[button.icon][0] } : {} }]] }) : "", "kb");
  const send = /* @__PURE__ */ __name((caption, withIcon) => {
    const fields = { chat_id: String(chatId), caption, parse_mode: "HTML" };
    const k = kb(withIcon);
    if (k) fields.reply_markup = k;
    if (typeof photo === "string") return botApiForm(token, "sendPhoto", { ...fields, photo });
    return botApiForm(token, "sendPhoto", fields, { field: "photo", name: "card.jpg", type: "image/jpeg", data: photo });
  }, "send");
  let r = await send(html, true);
  if (!r.ok && !/blocked|deactivated|chat not found/i.test(r.description || "")) r = await send(plain(html), false);
  if (!r.ok) return { ok: false };
  const big = (r.result?.photo || []).reduce((x, ph) => !x || ph.width > x.width ? ph : x, null);
  return { ok: true, fileId: big?.file_id };
}
__name(dmPhoto, "dmPhoto");
var PUNISH_NAME = {
  warn: "\u041F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435",
  mm: "\u0411\u0430\u043D \u043F\u043E\u0438\u0441\u043A\u0430 \u043C\u0430\u0442\u0447\u0435\u0439",
  ban: "\u0411\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0430 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430"
};
function termText(until, type) {
  if (type === "warn") return "\u0431\u0435\u0441\u0441\u0440\u043E\u0447\u043D\u043E (\u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u0432 \u0438\u0441\u0442\u043E\u0440\u0438\u0438)";
  if (!until) return "\u043D\u0430\u0432\u0441\u0435\u0433\u0434\u0430";
  const left2 = until - Date.now();
  const h = Math.round(left2 / 36e5);
  const span2 = h < 24 ? `${Math.max(1, h)} \u0447` : `${Math.round(h / 24)} \u0434`;
  return `\u0434\u043E ${msk(until)} (${span2})`;
}
__name(termText, "termText");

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
  _: "Achievements: the list, tiers and the banners they give. Banner indexes go on after the shop banners (catalog.json). levelSets: the level banners of each season, levels 1..10; the last set is the current one, a level 10 banner of any season stays forever.",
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
      "\u041F\u0435\u0440\u0432\u0430\u044F \u0441\u043E\u0442\u043D\u044F",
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
      "\u041F\u0435\u0440\u0432\u0430\u044F \u043F\u043E\u0431\u0435\u0434\u0430",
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
      "\u041D\u0435\u0434\u0435\u043B\u044F \u0432 \u0441\u0442\u0440\u043E\u044E",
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
      "\u041F\u0435\u0440\u0432\u044B\u0439 \u0432\u044B\u0441\u0442\u0440\u0435\u043B",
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
      t: "\u041F\u044F\u0442\u044B\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C",
      c: "\u0414\u043E\u0441\u0442\u0438\u0433\u043D\u0438 5 \u0443\u0440\u043E\u0432\u043D\u044F",
      goal: 1051
    },
    {
      id: "lv8",
      cat: "rank",
      tier: "e",
      bn: null,
      rw: "",
      t: "\u0412\u043E\u0441\u044C\u043C\u043E\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C",
      c: "\u0414\u043E\u0441\u0442\u0438\u0433\u043D\u0438 8 \u0443\u0440\u043E\u0432\u043D\u044F",
      goal: 1531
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
      t: "\u041F\u0435\u0440\u0432\u044B\u0439 \u0432\u044B\u0441\u0442\u0440\u0435\u043B",
      c: "\u0421\u044B\u0433\u0440\u0430\u0439 \u043F\u0435\u0440\u0432\u044B\u0439 \u043C\u0430\u0442\u0447",
      goal: 1
    },
    {
      id: "w1",
      cat: "match",
      tier: "c",
      bn: 28,
      rw: "",
      t: "\u041F\u0435\u0440\u0432\u0430\u044F \u043F\u043E\u0431\u0435\u0434\u0430",
      c: "\u0412\u044B\u0438\u0433\u0440\u0430\u0439 \u043C\u0430\u0442\u0447",
      goal: 1
    },
    {
      id: "m25",
      cat: "match",
      tier: "r",
      bn: 34,
      rw: "",
      t: "\u0412 \u0434\u0435\u043B\u0435",
      c: "\u0421\u044B\u0433\u0440\u0430\u0439 25 \u043C\u0430\u0442\u0447\u0435\u0439",
      goal: 25
    },
    {
      id: "m100",
      cat: "match",
      tier: "e",
      bn: 39,
      rw: "",
      t: "\u0412\u0435\u0442\u0435\u0440\u0430\u043D",
      c: "\u0421\u044B\u0433\u0440\u0430\u0439 100 \u043C\u0430\u0442\u0447\u0435\u0439",
      goal: 100
    },
    {
      id: "m500",
      cat: "match",
      tier: "l",
      bn: 49,
      rw: "",
      t: "\u041B\u0435\u0433\u0435\u043D\u0434\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0430",
      c: "\u0421\u044B\u0433\u0440\u0430\u0439 500 \u043C\u0430\u0442\u0447\u0435\u0439",
      goal: 500
    },
    {
      id: "w100",
      cat: "match",
      tier: "e",
      bn: 26,
      rw: "",
      t: "\u0427\u0435\u043C\u043F\u0438\u043E\u043D",
      c: "\u0412\u044B\u0438\u0433\u0440\u0430\u0439 100 \u043C\u0430\u0442\u0447\u0435\u0439",
      goal: 100
    },
    {
      id: "s5",
      cat: "match",
      tier: "r",
      bn: 18,
      rw: "",
      t: "\u0420\u0430\u0437\u0433\u043E\u043D",
      c: "\u0412\u044B\u0438\u0433\u0440\u0430\u0439 5 \u043C\u0430\u0442\u0447\u0435\u0439 \u043F\u043E\u0434\u0440\u044F\u0434",
      goal: 5
    },
    {
      id: "s10",
      cat: "match",
      tier: "l",
      bn: 24,
      rw: "",
      t: "\u041D\u0435\u0443\u0434\u0435\u0440\u0436\u0438\u043C\u044B\u0439",
      c: "\u0412\u044B\u0438\u0433\u0440\u0430\u0439 10 \u043C\u0430\u0442\u0447\u0435\u0439 \u043F\u043E\u0434\u0440\u044F\u0434",
      goal: 10
    },
    {
      id: "maps",
      cat: "match",
      tier: "e",
      bn: 30,
      rw: "",
      t: "\u041A\u0430\u0440\u0442\u043E\u0433\u0440\u0430\u0444",
      c: "\u041F\u043E\u0431\u0435\u0434\u0438 \u043D\u0430 \u0432\u0441\u0435\u0445 7 \u043A\u0430\u0440\u0442\u0430\u0445",
      goal: 7
    },
    {
      id: "close",
      cat: "match",
      tier: "r",
      bn: 47,
      rw: "",
      t: "\u041D\u0430 \u043B\u0435\u0437\u0432\u0438\u0438",
      c: "\u0412\u044B\u0438\u0433\u0440\u0430\u0439 \u0441\u043E \u0441\u0447\u0451\u0442\u043E\u043C 13:11 \u0438\u043B\u0438 13:12",
      goal: 1
    },
    {
      id: "clean",
      cat: "match",
      tier: "r",
      bn: 38,
      rw: "",
      t: "\u0427\u0438\u0441\u0442\u0430\u044F \u0440\u0435\u043F\u0443\u0442\u0430\u0446\u0438\u044F",
      c: "\u0421\u044B\u0433\u0440\u0430\u0439 50 \u043C\u0430\u0442\u0447\u0435\u0439 \u0431\u0435\u0437 \u043D\u0430\u043A\u0430\u0437\u0430\u043D\u0438\u0439",
      goal: 50
    },
    {
      id: "day5",
      cat: "match",
      tier: "r",
      bn: 37,
      rw: "",
      t: "\u041C\u0430\u0440\u0430\u0444\u043E\u043D",
      c: "\u0421\u044B\u0433\u0440\u0430\u0439 5 \u043C\u0430\u0442\u0447\u0435\u0439 \u0437\u0430 \u043E\u0434\u0438\u043D \u0434\u0435\u043D\u044C",
      goal: 5
    },
    {
      id: "week7",
      cat: "match",
      tier: "r",
      bn: 33,
      rw: "",
      t: "\u041D\u0435\u0434\u0435\u043B\u044F \u0432 \u0441\u0442\u0440\u043E\u044E",
      c: "\u0418\u0433\u0440\u0430\u0439 \u043A\u0430\u0436\u0434\u044B\u0439 \u0434\u0435\u043D\u044C 7 \u0434\u043D\u0435\u0439 \u043F\u043E\u0434\u0440\u044F\u0434",
      goal: 7
    },
    {
      id: "night",
      cat: "match",
      tier: "e",
      bn: 25,
      rw: "",
      t: "\u041D\u043E\u0447\u043D\u0430\u044F \u0441\u043C\u0435\u043D\u0430",
      c: "\u0412\u044B\u0438\u0433\u0440\u0430\u0439 10 \u043C\u0430\u0442\u0447\u0435\u0439 \u0441 00:00 \u0434\u043E 06:00 \u041C\u0421\u041A",
      goal: 10
    },
    {
      id: "k100",
      cat: "shoot",
      tier: "c",
      bn: 15,
      rw: "",
      t: "\u041F\u0435\u0440\u0432\u0430\u044F \u0441\u043E\u0442\u043D\u044F",
      c: "\u041D\u0430\u0431\u0435\u0440\u0438 100 \u0443\u0431\u0438\u0439\u0441\u0442\u0432",
      goal: 100
    },
    {
      id: "k500",
      cat: "shoot",
      tier: "r",
      bn: 16,
      rw: "",
      t: "\u041E\u0445\u043E\u0442\u043D\u0438\u043A",
      c: "\u041D\u0430\u0431\u0435\u0440\u0438 500 \u0443\u0431\u0438\u0439\u0441\u0442\u0432",
      goal: 500
    },
    {
      id: "k1000",
      cat: "shoot",
      tier: "e",
      bn: 19,
      rw: "",
      t: "\u041C\u044F\u0441\u043D\u0438\u043A",
      c: "\u041D\u0430\u0431\u0435\u0440\u0438 1 000 \u0443\u0431\u0438\u0439\u0441\u0442\u0432",
      goal: 1e3
    },
    {
      id: "k2500",
      cat: "shoot",
      tier: "e",
      bn: 20,
      rw: "",
      t: "\u0416\u043D\u0435\u0446",
      c: "\u041D\u0430\u0431\u0435\u0440\u0438 2 500 \u0443\u0431\u0438\u0439\u0441\u0442\u0432",
      goal: 2500
    },
    {
      id: "k5000",
      cat: "shoot",
      tier: "l",
      bn: 21,
      rw: "",
      t: "\u0417\u043E\u043B\u043E\u0442\u0430\u044F \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F",
      c: "\u041D\u0430\u0431\u0435\u0440\u0438 5 000 \u0443\u0431\u0438\u0439\u0441\u0442\u0432",
      goal: 5e3
    },
    {
      id: "k30",
      cat: "shoot",
      tier: "e",
      bn: 17,
      rw: "",
      t: "\u0420\u0435\u0437\u043D\u044F",
      c: "30+ \u0443\u0431\u0438\u0439\u0441\u0442\u0432 \u0437\u0430 \u043E\u0434\u0438\u043D \u043C\u0430\u0442\u0447",
      goal: 30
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
      c: "K/D 2.0+ \u0437\u0430 \u043C\u0430\u0442\u0447 (\u043E\u0442 15 \u0443\u0431\u0438\u0439\u0441\u0442\u0432)",
      goal: 1
    },
    {
      id: "kd3",
      cat: "shoot",
      tier: "e",
      bn: 50,
      rw: "",
      t: "\u0414\u0435\u043C\u043E\u043D",
      c: "K/D 3.0+ \u0437\u0430 \u043C\u0430\u0442\u0447 (\u043E\u0442 20 \u0443\u0431\u0438\u0439\u0441\u0442\u0432)",
      goal: 1
    },
    {
      id: "zen",
      cat: "shoot",
      tier: "l",
      bn: 48,
      rw: "",
      t: "\u0414\u0437\u0435\u043D",
      c: "\u0412\u044B\u0438\u0433\u0440\u0430\u0439 \u043C\u0430\u0442\u0447, \u043D\u0438 \u0440\u0430\u0437\u0443 \u043D\u0435 \u0443\u043C\u0435\u0440\u0435\u0432",
      goal: 1
    },
    {
      id: "mvp1",
      cat: "shoot",
      tier: "c",
      bn: 42,
      rw: "",
      t: "\u0417\u0432\u0435\u0437\u0434\u0430 \u043C\u0430\u0442\u0447\u0430",
      c: "\u0421\u0442\u0430\u043D\u044C MVP \u043C\u0430\u0442\u0447\u0430",
      goal: 1
    },
    {
      id: "mvp10",
      cat: "shoot",
      tier: "r",
      bn: 45,
      rw: "",
      t: "\u0421\u043E\u0437\u0432\u0435\u0437\u0434\u0438\u0435",
      c: "\u0421\u0442\u0430\u043D\u044C MVP 10 \u0440\u0430\u0437",
      goal: 10
    },
    {
      id: "mvp50",
      cat: "shoot",
      tier: "e",
      bn: 29,
      rw: "",
      t: "\u0421\u0430\u043C\u0443\u0440\u0430\u0439",
      c: "\u0421\u0442\u0430\u043D\u044C MVP 50 \u0440\u0430\u0437",
      goal: 50
    },
    {
      id: "fr5",
      cat: "team",
      tier: "c",
      bn: 41,
      rw: "",
      t: "\u0421\u0432\u043E\u044F \u0441\u0435\u0442\u044C",
      c: "\u0414\u043E\u0431\u0430\u0432\u044C 5 \u0434\u0440\u0443\u0437\u0435\u0439",
      goal: 5
    },
    {
      id: "clan",
      cat: "team",
      tier: "c",
      bn: 40,
      rw: "",
      t: "\u041A\u043E\u0440\u043D\u0438",
      c: "\u0412\u0441\u0442\u0443\u043F\u0438 \u0432 \u043A\u043B\u0430\u043D",
      goal: 1
    },
    {
      id: "party",
      cat: "team",
      tier: "r",
      bn: 22,
      rw: "",
      t: "\u0420\u0443\u043A\u0430 \u043E\u0431 \u0440\u0443\u043A\u0443",
      c: "\u0412\u044B\u0438\u0433\u0440\u0430\u0439 10 \u043C\u0430\u0442\u0447\u0435\u0439 \u0432 \u043F\u0430\u0442\u0438 \u0441 \u0434\u0440\u0443\u0437\u044C\u044F\u043C\u0438",
      goal: 10
    },
    {
      id: "cap",
      cat: "team",
      tier: "e",
      bn: 14,
      rw: "",
      t: "\u041A\u043E\u0440\u043E\u043D\u0430",
      c: "\u0412\u044B\u0438\u0433\u0440\u0430\u0439 10 \u043C\u0430\u0442\u0447\u0435\u0439 \u043A\u0430\u043F\u0438\u0442\u0430\u043D\u043E\u043C",
      goal: 10
    },
    {
      id: "host",
      cat: "team",
      tier: "r",
      bn: 31,
      rw: "",
      t: "\u0425\u043E\u0437\u044F\u0438\u043D \u043B\u043E\u0431\u0431\u0438",
      c: "\u0411\u0443\u0434\u044C \u0445\u043E\u0441\u0442\u043E\u043C 10 \u043C\u0430\u0442\u0447\u0435\u0439",
      goal: 10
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
      c: "\u0417\u0430\u0431\u0438\u0440\u0430\u0439 \u0435\u0436\u0435\u0434\u043D\u0435\u0432\u043D\u0443\u044E \u043D\u0430\u0433\u0440\u0430\u0434\u0443 7 \u0434\u043D\u0435\u0439 \u043F\u043E\u0434\u0440\u044F\u0434",
      goal: 7
    },
    {
      id: "spin25",
      cat: "econ",
      tier: "r",
      bn: 46,
      rw: "",
      t: "\u0412\u0441\u0435\u0432\u0438\u0434\u044F\u0449\u0435\u0435 \u043E\u043A\u043E",
      c: "\u041A\u0440\u0443\u0442\u0438 \u043A\u043E\u043B\u0435\u0441\u043E \u043F\u0440\u0438\u0437\u043E\u0432 25 \u0440\u0430\u0437",
      goal: 25
    },
    { id: "pt_k", cat: "shoot", tier: "e", bn: null, rw: "", pt: "k", t: "\u0427\u0435\u0440\u0435\u043F", c: "\u041D\u0430\u0431\u0435\u0440\u0438 1 000 \u0443\u0431\u0438\u0439\u0441\u0442\u0432", goal: 1e3 },
    { id: "pt_h", cat: "team", tier: "e", bn: null, rw: "", pt: "h", t: "\u0420\u0443\u043A\u0430 \u043F\u043E\u043C\u043E\u0449\u0438", c: "\u0421\u0434\u0435\u043B\u0430\u0439 250 \u0430\u0441\u0441\u0438\u0441\u0442\u043E\u0432", goal: 250 },
    { id: "pt_t", cat: "team", tier: "r", bn: null, rw: "", pt: "t", t: "\u041A\u043E\u043C\u0430\u043D\u0434\u0430", c: "\u0412\u044B\u0438\u0433\u0440\u0430\u0439 25 \u043C\u0430\u0442\u0447\u0435\u0439 \u0432 \u043F\u0430\u0442\u0438", goal: 25 },
    { id: "pt_l", cat: "team", tier: "r", bn: null, rw: "", pt: "l", t: "\u0421\u0435\u0440\u0434\u0446\u0430", c: "\u0414\u043E\u0431\u0430\u0432\u044C 10 \u0434\u0440\u0443\u0437\u0435\u0439", goal: 10 },
    { id: "pt_w", cat: "econ", tier: "r", bn: null, rw: "", pt: "w", t: "\u041A\u043E\u043B\u0435\u0441\u043E", c: "\u041A\u0440\u0443\u0442\u0438 \u043A\u043E\u043B\u0435\u0441\u043E \u043F\u0440\u0438\u0437\u043E\u0432 50 \u0440\u0430\u0437", goal: 50 }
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
      "\u0413\u0443\u043B\u044C",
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
    ]
  ],
  named: [
    "jack",
    "wtfbob"
  ],
  noCase: {
    frames: [
      10,
      11
    ]
  },
  premFrame: 11,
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
        50,
        "common"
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
        "boost",
        0,
        "rare"
      ],
      [
        "coin",
        25,
        "common"
      ],
      [
        "frame",
        -1,
        "rare"
      ],
      [
        "coin",
        200,
        "rare"
      ],
      [
        "coin",
        500,
        "epic"
      ]
    ],
    weights: [
      25,
      1,
      18,
      10,
      30,
      5,
      8,
      3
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
  startSpins: 1,
  importCap: 1e5
};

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
    case "k40":
      return S.maxK;
    case "kd2":
      return b(S.kd2);
    case "kd3":
      return b(S.kd3);
    case "zen":
      return b(S.zen);
    case "mvp1":
    case "mvp10":
    case "mvp50":
      return S.mvp;
    case "fr5":
      return S.friends;
    case "clan":
      return b(S.clan);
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
      return S.friends;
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
  let best = 0, run = 0, prev = NaN;
  for (const d of days) {
    run = d === prev + 1 ? run + 1 : 1;
    prev = d;
    if (run > best) best = run;
  }
  return best;
}
__name(longestRun, "longestRun");
var MSK = 3 * 36e5;
var mskDayNo = /* @__PURE__ */ __name((t) => Math.floor((t + MSK) / 864e5), "mskDayNo");
var mskHour = /* @__PURE__ */ __name((t) => new Date(t + MSK).getUTCHours(), "mskHour");

// src/cardstyle.ts
function cardStyle(base) {
  return `@font-face{font-family:'Unb';src:url(${base}card/fonts/unbounded-cyrillic-600-normal.woff2) format('woff2');font-weight:600;font-style:normal;unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}
@font-face{font-family:'Unb';src:url(${base}card/fonts/unbounded-latin-600-normal.woff2) format('woff2');font-weight:600;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215}
@font-face{font-family:'Unb';src:url(${base}card/fonts/unbounded-cyrillic-700-normal.woff2) format('woff2');font-weight:700;font-style:normal;unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}
@font-face{font-family:'Unb';src:url(${base}card/fonts/unbounded-latin-700-normal.woff2) format('woff2');font-weight:700;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215}
@font-face{font-family:'Unb';src:url(${base}card/fonts/unbounded-cyrillic-800-normal.woff2) format('woff2');font-weight:800;font-style:normal;unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}
@font-face{font-family:'Unb';src:url(${base}card/fonts/unbounded-latin-800-normal.woff2) format('woff2');font-weight:800;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215}@font-face{font-family:'Onest';src:url(${base}card/fonts/onest-cyrillic-400-normal.woff2) format('woff2');font-weight:400;font-style:normal;unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}
@font-face{font-family:'Onest';src:url(${base}card/fonts/onest-latin-400-normal.woff2) format('woff2');font-weight:400;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215}
@font-face{font-family:'Onest';src:url(${base}card/fonts/onest-cyrillic-500-normal.woff2) format('woff2');font-weight:500;font-style:normal;unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}
@font-face{font-family:'Onest';src:url(${base}card/fonts/onest-latin-500-normal.woff2) format('woff2');font-weight:500;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215}
@font-face{font-family:'Onest';src:url(${base}card/fonts/onest-cyrillic-600-normal.woff2) format('woff2');font-weight:600;font-style:normal;unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}
@font-face{font-family:'Onest';src:url(${base}card/fonts/onest-latin-600-normal.woff2) format('woff2');font-weight:600;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215}
@font-face{font-family:'Onest';src:url(${base}card/fonts/onest-cyrillic-700-normal.woff2) format('woff2');font-weight:700;font-style:normal;unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}
@font-face{font-family:'Onest';src:url(${base}card/fonts/onest-latin-700-normal.woff2) format('woff2');font-weight:700;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215}
@font-face{font-family:'Onest';src:url(${base}card/fonts/onest-cyrillic-800-normal.woff2) format('woff2');font-weight:800;font-style:normal;unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}
@font-face{font-family:'Onest';src:url(${base}card/fonts/onest-latin-800-normal.woff2) format('woff2');font-weight:800;font-style:normal;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215}
body{font-family:'Onest',sans-serif}
.title,.nick,.ta em,.pe em,.mname,.er,.sc .tn,.score .mid b,.bp .big,.mvs b,.brand b{font-family:'Unb','Onest',sans-serif;font-style:normal}
.lab,.chip,.brand i,.foot b,.cap,.ts,.kick,.ps small,.pe small,.ta small,.ch small,.score .mid small,.tr.hd,.mvs small,.bp small{font-family:'Onest','Onest',sans-serif;font-style:normal}
.ps b,.nums,.pe em,.ta em,.score .mid b,.mvs b{font-family:'Onest','Unb',sans-serif;font-style:normal}
.title span{font-style:normal}

.nick,.pe em,.ta em,.er,.mvs b{font-family:'Onest',sans-serif}

html,body{background:#0D0D0F}
.bg{background:#0E0E11}
.bg:after{background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");opacity:.07;mix-blend-mode:screen}
.bg:before{content:'';position:absolute;left:24px;right:24px;top:0;height:3px;background:#FF5500}
.panel,.pc,.row{background:#16161A;border:1px solid #232328;box-shadow:none}
.ps{background:#121215;border-top:1px solid #232328}
.title{font-weight:800;font-size:40px;letter-spacing:-.02em;text-transform:uppercase}
.title span{color:#FF5500}
.kick{color:rgba(255,255,255,.5);letter-spacing:.24em;font-weight:600}
.nick{font-weight:700;letter-spacing:-.01em}
.pn{font-size:18px}
.ta em{font-weight:800;font-size:28px}
.pe em{font-weight:700;font-size:19px}
.mname{font-weight:800;font-size:30px;text-transform:uppercase}
.sc .tn{font-weight:800;font-size:21px;text-transform:uppercase}
.score .mid b{font-weight:800;font-size:46px}
.score .mid b i{font-style:normal}
.bp .big{font-weight:800;font-size:26px;text-transform:uppercase}
.mvs b{font-weight:700;font-size:22px}
.brand b{font-weight:800;font-size:22px;letter-spacing:.02em}
.er{font-weight:700}
.sc.l{background:#17223A}.sc.r{background:#2A1C12}
.score .mid{background:linear-gradient(90deg,#17223A,#2A1C12)}
.score{border-color:#232328}
`;
}
__name(cardStyle, "cardStyle");

// src/cards.ts
var esc2 = /* @__PURE__ */ __name((s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]), "esc");
var MAPS = { sandstone: "Sandstone", rust: "Rust", province: "Province", zone7: "Zone 7", dune: "Dune", breeze: "Breeze", sakura: "Sakura" };
var mapSlug = /* @__PURE__ */ __name((name) => {
  const k = String(name || "").toLowerCase().replace(/\s+/g, "");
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
function nickHtml(nick, nc, tag, tc) {
  let pre = "";
  if (tag) {
    const tg = tc ? ncGradient(tc) : null;
    pre = (tg ? `<span style="background-image:${tg};-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent;padding-right:.08em">[${esc2(tag)}]</span>` : `<span style="color:#FFFFFF">[${esc2(tag)}]</span>`) + " ";
  }
  return pre + nickOnly(nick, nc);
}
__name(nickHtml, "nickHtml");
function nickOnly(nick, nc) {
  const g = nc ? ncGradient(nc) : null;
  return g ? `<span style="background-image:${g};-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent;padding-right:.08em">${esc2(nick)}</span>` : esc2(nick);
}
__name(nickOnly, "nickOnly");
var RANKED_SIZE = { width: 1e3, height: 760, scale: 2 };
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
.pban{position:absolute;right:0;top:0;width:62%;height:58%;background-size:cover;background-position:center;opacity:.72;-webkit-mask-image:linear-gradient(90deg,transparent,#000 60%);mask-image:linear-gradient(90deg,transparent,#000 60%)}
.pt{position:relative;display:flex;align-items:center;gap:8px;padding:2px 10px 0 6px;flex:1.25;min-height:0}
.pnw{flex:1;min-width:0}
.pn{font-size:20px;line-height:1.1}
.cap{display:inline-block;font-family:'ExoL','ExoC',sans-serif;font-weight:700;font-size:9px;border:1px solid;border-radius:5px;padding:1px 5px;letter-spacing:.08em;margin-top:2px}
.pe{text-align:right;line-height:1}.pe small{display:block;font-size:9px;color:rgba(255,255,255,.5);letter-spacing:.1em;margin-bottom:3px}
.pe em{font-weight:900;font-style:italic;font-size:21px;color:${ORANGE}}.pe em.cal{font-size:12.5px}
.ps{position:relative;display:grid;grid-template-columns:1fr 1fr 1fr;flex:1;min-height:0;background:rgba(0,0,0,.3);border-top:1px solid rgba(255,255,255,.06)}
.ps div{padding:4px 10px 0;border-left:1px solid rgba(255,255,255,.07);line-height:1.15}.ps div:first-child{border-left:0}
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
  return page(base, RANKED_SIZE, css + cardStyle(base), body);
}
__name(rankedCard, "rankedCard");
var RESULT_SIZE = { width: 1e3, height: 760, scale: 2 };
function ratingOf(k, a, d, rounds) {
  const r = Math.max(1, rounds);
  const v = k / r / 0.68 * 0.6 + a / r / 0.2 * 0.1 + Math.max(0, r - d) / r / 0.32 * 0.3;
  return Math.round(v * 100) / 100;
}
__name(ratingOf, "ratingOf");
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
      ${list.map((p) => `<div class="tr row${p.mvp ? " mv" : ""}">${p.banner != null && p.banner >= 0 ? `<div class="rban" style="background-image:url(${base}img/banner${p.banner}.webp);background-position:${Math.round(p.bpos ?? 70)}% center"></div>` : ""}<div class="pl">${lvlImg(base, p.elo, hidden(p), 52, d.league)}<div class="pn"><div class="nick">${nickHtml(p.nick, p.nc, p.tag, p.tc)}${p.mvp ? ' <i class="st">\u2605</i>' : ""}</div><div class="ps">${sub(p)}</div></div></div>
        <div class="nums" style="background:${tint}"><div style="color:#9DBBFF">${p.k}</div><div>${p.a}</div><div style="color:#FF7F8E">${p.d}</div><div>${(p.k / Math.max(1, p.d)).toFixed(2)}</div><div class="rt">${p.rating.toFixed(2)}</div></div></div>`).join("")}</div>`;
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
.score{margin:16px 20px 0;height:84px;border-radius:14px;display:grid;grid-template-columns:1fr 190px 1fr;overflow:hidden;border:1px solid rgba(255,255,255,.09)}
.sc{display:flex;align-items:center;gap:12px;padding:0 18px}
.sc.l{background:linear-gradient(90deg,rgba(111,162,255,.22),rgba(111,162,255,.04))}
.sc.r{justify-content:flex-end;text-align:right;background:linear-gradient(270deg,rgba(255,154,74,.22),rgba(255,154,74,.04))}
.chip{font-family:'Chakra',sans-serif;font-weight:700;font-size:13px;border:1px solid rgba(255,255,255,.25);border-radius:7px;padding:4px 8px;letter-spacing:.06em;background:rgba(0,0,0,.25)}
.tn{font-weight:900;font-style:italic;font-size:23px;letter-spacing:.01em;white-space:nowrap}
.ts{font-family:'ExoL','ExoC',sans-serif;font-weight:700;font-size:12px;letter-spacing:.12em;margin-top:4px;white-space:nowrap}
.mid{display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(0,0,0,.38)}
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
.pl{display:flex;align-items:center;gap:8px;padding-left:6px;min-width:0}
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
  <div class="bp panel">${mvp ? `${lvlImg(base, mvp.elo, hidden(mvp), 74, d.league)}<div style="min-width:0"><small class="lab" style="color:#FFC53D">\u2605 MVP \u043C\u0430\u0442\u0447\u0430${mvp.tag ? `<br>${nickHtml("", void 0, mvp.tag, mvp.tc).trim()}` : ""}</small><div class="big nick" style="max-width:150px">${nickOnly(mvp.nick, mvp.nc)}</div></div>
    <div class="mvs"><div><small class="lab">RTG</small><b>${mvp.rating.toFixed(2)}</b></div><div><small class="lab">K/D</small><b>${(mvp.k / Math.max(1, mvp.d)).toFixed(2)}</b></div><div><small class="lab">K/A/D</small><b>${mvp.k}/${mvp.a}/${mvp.d}</b></div></div>` : ""}</div>
</div>
<div class="foot"><span>\u0421\u0442\u043E\u0440\u043E\u043D\u044B \u0432\u0442\u043E\u0440\u043E\u0439 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u044B \xB7 K / A / D \xB7 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 ELO</span>${FOOT_BRAND}</div>`;
  return page(base, RESULT_SIZE, css + cardStyle(base), body);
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
function mapEm(name) {
  const id = MAP_EMOJI[mapSlug(name)];
  return id ? `<tg-emoji emoji-id="${id}">\u{1F5FA}</tg-emoji>` : "\u{1F5FA}";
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
function foundText() {
  return `<blockquote>${em("game")} <b>\u041C\u0410\u0422\u0427 \u041D\u0410\u0419\u0414\u0415\u041D</b></blockquote>
${em("timer")} \u0423 \u0442\u0435\u0431\u044F <b>15 \u0441\u0435\u043A\u0443\u043D\u0434</b>, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u0438\u043D\u044F\u0442\u044C \u043C\u0430\u0442\u0447 \u2014 \u0438\u043D\u0430\u0447\u0435 \u043C\u0435\u0441\u0442\u043E \u0443\u0439\u0434\u0451\u0442 \u0434\u0440\u0443\u0433\u043E\u043C\u0443.

${em("right")} \u0416\u043C\u0438 \xAB\u041F\u0440\u0438\u043D\u044F\u0442\u044C \u043C\u0430\u0442\u0447\xBB`;
}
__name(foundText, "foundText");
var tgLink = /* @__PURE__ */ __name((chat2, id) => `https://t.me/c/${String(chat2).replace(/^-100/, "")}/${id}`, "tgLink");
function kindByName(name) {
  const n = name.toLowerCase();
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
var numStr = /* @__PURE__ */ __name((v, re) => {
  const s = String(v ?? "").trim();
  return re.test(s) ? s : "\u2014";
}, "numStr");
var hashOf = /* @__PURE__ */ __name((s) => {
  let x = 7;
  for (const c of s) x = x * 31 + c.charCodeAt(0) >>> 0;
  return x;
}, "hashOf");
var tagNick = /* @__PURE__ */ __name((nick, tag) => (tag ? `[${tag}] ` : "") + nick, "tagNick");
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
        banner: me.banner >= 0 && me.banner < BANNERS_TOTAL ? `https://${host}/img/banner${me.banner}.webp` : null,
        bpos: BANNER_FOCUS[me.banner] ?? bannerFocus(me.banner) ?? 70,
        cap: !!p.cap
      };
    }
    const nick = cleanNick(p?.nick);
    wrSum[s] += clampInt(p?.wr, 0, 100, 50);
    return {
      nick,
      elo: clampInt(p?.elo, 100, 5e3, 1e3),
      calib: false,
      played: 20 + hashOf(nick) % 140,
      kd: numStr(p?.kd, /^\d{1,2}\.\d{1,2}$/),
      avg: numStr(p?.avg, /^\d{1,3}(\.\d)?$/),
      banner: null,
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
      banner: p.tg && banners[p.tg] >= 0 && banners[p.tg] < BANNERS_TOTAL ? banners[p.tg] : void 0,
      bpos: p.tg ? BANNER_FOCUS[banners[p.tg]] ?? bannerFocus(banners[p.tg]) ?? 70 : 70
    };
  });
  const best = players.filter((p) => p.side === winner).sort((x, y) => y.rating - x.rating || y.k - x.k)[0];
  if (best) best.mvp = true;
  return { id: m.id, league: leagueName(m.lg), map: MAPS[mapSlug(m.map)] || m.map || "", winner, score: sc, players };
}
__name(buildResult, "buildResult");
var FRAMES = [["\u041B\u0435\u0434\u044F\u043D\u043E\u0439 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u043B", "epic"], ["\u0410\u043C\u0435\u0442\u0438\u0441\u0442", "rare"], ["\u0420\u0443\u0431\u0438\u043D\u043E\u0432\u043E\u0435 \u0437\u043E\u043B\u043E\u0442\u043E", "legend"], ["\u0418\u043D\u0435\u0439", "rare"], ["\u041D\u0435\u043A\u0440\u043E\u043C\u0430\u043D\u0442", "legend"], ["\u041F\u043B\u0430\u043C\u044F", "common"], ["\xD3\u043D\u0438", "legend"], ["\u0421\u0438\u043D\u0435\u0435 \u043F\u043B\u0430\u043C\u044F", "epic"], ["\u041B\u0430\u0437\u0443\u0440\u044C", "epic"], ["\u041D\u0435\u043E\u043D", "rare"]];
var BANNERS = [
  ["\u0413\u043B\u0443\u0431\u0438\u043D\u0430", "rare"],
  ["\u041A\u0438\u0446\u0443\u043D\u044D", "epic"],
  ["\u041F\u043E\u0437\u044B\u0432\u043D\u043E\u0439", "epic"],
  ["\u0412\u0437\u0433\u043B\u044F\u0434", "rare"],
  ["\u0421\u0430\u043C\u043E\u0446\u0432\u0435\u0442", "legend"],
  ["\u0421\u043A\u0443\u043B\u044C\u043F\u0442\u043E\u0440", "common"],
  ["\u041F\u0440\u043E\u043A\u043B\u044F\u0442\u0438\u0435", "epic"],
  ["\u041F\u0440\u0438\u0433\u043E\u0432\u043E\u0440", "legend"],
  ["\u0422\u0435\u043D\u044C", "rare"],
  ["\u0413\u0443\u043B\u044C", "epic"],
  ["\u0411\u0435\u043D\u0437\u043E\u043F\u0438\u043B\u0430", "legend"],
  ["\u0421\u0442\u0440\u0430\u043D\u043D\u0438\u043A", "rare"],
  ["\u0417\u043C\u0435\u0439", "epic"]
];
var BANNER_FOCUS = [75, 75, 55, 70, 65, 45, 65, 85, 60, 80, 70, 85, 80];
var SKINS = [["Butterfly \xABLegacy\xBB", "legend", "butterfly"], ["M4A1 \xABBubblegum\xBB", "epic", "m4"], ["Karambit \xABScratch\xBB", "legend", "karambit"], ["AKR \xABNecromancer\xBB", "epic", "akr"]];
var CASE_NAMES = ["Crimson", "Emerald", "Cobalt", "Violet", "Onyx", "Ember", "Gold", "Jack", "WTFBOB"];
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
  if (kind === "frame" && FRAMES[idx]) return { ...base, kind: "frame", rarity: FRAMES[idx][1], title: `\u0420\u0430\u043C\u043A\u0430 \xAB${FRAMES[idx][0]}\xBB`, sub: "\u041D\u0430\u0433\u0440\u0430\u0434\u0430 \u0436\u0434\u0451\u0442 \u0442\u0435\u0431\u044F \u0432 \u0438\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u0435", img: `img/frame${idx}.webp` };
  if (kind === "banner" && BANNERS[idx]) return { ...base, kind: "banner", rarity: BANNERS[idx][1], title: `\u0411\u0430\u043D\u043D\u0435\u0440 \xAB${BANNERS[idx][0]}\xBB`, sub: "\u041D\u0430\u0433\u0440\u0430\u0434\u0430 \u0436\u0434\u0451\u0442 \u0442\u0435\u0431\u044F \u0432 \u0438\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u0435", img: `img/banner${idx}.webp`, pos: BANNER_FOCUS[idx] };
  if (kind === "skin" && SKINS[idx]) return { ...base, kind: "skin", rarity: SKINS[idx][1], title: SKINS[idx][0], sub: "\u041D\u0430\u0433\u0440\u0430\u0434\u0430 \u0436\u0434\u0451\u0442 \u0442\u0435\u0431\u044F \u0432 \u0438\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u0435", img: `card/${SKINS[idx][2]}.webp` };
  return null;
}
__name(buildWin, "buildWin");
function captionOf(kind, d) {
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
${em("trophy")} <b>MVP:</b> ${esc(mvp ? tagNick(mvp.nick, mvp.tag) : "\u2014")}
${mapEm(r.map)} <b>\u041A\u0430\u0440\u0442\u0430:</b> ${esc(r.map || "\u2014")}
${em("chart")} <b>\u0421\u0447\u0451\u0442 CT:T:</b> ${sc}
<i>\u0421\u0442\u043E\u0440\u043E\u043D\u044B \u0432\u0442\u043E\u0440\u043E\u0439 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u044B</i>`;
  }
  const w = d;
  const who2 = `<a href="tg://user?id=${w.tg}">${esc(w.nick)}</a>`;
  const what = w.kind === "coin" ? `<b>${w.amount}</b> Clutch Coins` : `<b>${esc(w.title)}</b>`;
  return `<tg-emoji emoji-id="${WIN_EMOJI.drop}">\u{1F4AB}</tg-emoji> ${who2} \u0432\u044B\u0431\u0438\u043B ${what} \xB7 ${RARITY[w.rarity][0].toLowerCase()}
` + (w.src === "wheel" ? "\u{1F3A1} \u041A\u043E\u043B\u0435\u0441\u043E \u043F\u0440\u0438\u0437\u043E\u0432" : `<tg-emoji emoji-id="${WIN_EMOJI.box}">\u{1F4E6}</tg-emoji> \u041A\u0435\u0439\u0441 \xAB${esc(w.caseName)}\xBB`);
}
__name(captionOf, "captionOf");
function cardOf(kind, base, d) {
  if (kind === "ranked") return { html: rankedCard(base, d), size: RANKED_SIZE };
  if (kind === "history") return { html: resultCard(base, d), size: RESULT_SIZE };
  const w = d;
  return { html: winCard(base, { ...w, img: base + w.img }), size: WIN_SIZE };
}
__name(cardOf, "cardOf");
var plain2 = /* @__PURE__ */ __name((html) => html.replace(/<tg-emoji emoji-id="\d+">([^<]*)<\/tg-emoji>/g, "$1"), "plain");
async function runPost(env, h, kind, raw, textOnly = false) {
  const job = raw && typeof raw === "object" && "card" in raw ? raw : { card: raw };
  const data = job.card;
  const dms = job.dms || [];
  const token = env.BOT_TOKEN;
  const chat2 = await h.getSetting("hub_chat");
  const topic = chat2 ? await h.getSetting("hub_" + kind) : null;
  const host = await h.getSetting("app_host") || job.host || "app.clutchfaceit.com";
  if (!token || (!chat2 || !topic) && !dms.length) return null;
  const caption = captionOf(kind, data);
  const where = { chat_id: chat2, message_thread_id: topic, parse_mode: "HTML" };
  const day = new Date(Date.now() + 3 * 36e5).toISOString().slice(0, 10);
  let used = await h.getSetting("render_day") === day ? Number(await h.getSetting("render_n") || 0) : 0;
  let img = null;
  if (env.BROWSER && !textOnly && used < DAILY_RENDERS) {
    const { html, size } = cardOf(kind, `https://${host}/`, data);
    await h.setSetting("render_day", day);
    await h.setSetting("render_n", String(++used));
    const res = await env.BROWSER.quickAction("screenshot", {
      html,
      viewport: { width: size.width, height: size.height, deviceScaleFactor: size.scale },
      gotoOptions: { waitUntil: "networkidle0", timeout: 25e3 },
      screenshotOptions: { type: "jpeg", quality: 92 }
    });
    if (!res.ok) throw new Error(`screenshot ${res.status}: ${(await res.text()).slice(0, 300)}`);
    img = new Uint8Array(await res.arrayBuffer());
  }
  let posted = null;
  let fileId = null;
  if (chat2 && topic) {
    if (img) {
      const send = /* @__PURE__ */ __name((cap) => botApiForm(
        token,
        "sendPhoto",
        { ...where, caption: cap },
        { field: "photo", name: kind + ".jpg", type: "image/jpeg", data: img }
      ), "send");
      let r = await send(caption);
      if (!r.ok && /emoji|entit/i.test(r.description || "")) r = await send(plain2(caption));
      if (!r.ok) throw new Error("sendPhoto: " + r.description);
      posted = { chat: chat2, msg: r.result.message_id };
      const big = (r.result.photo || []).reduce((x, p) => !x || p.width > x.width ? p : x, null);
      fileId = big ? big.file_id : null;
    } else {
      let r = await botApi(token, "sendMessage", { ...where, text: caption });
      if (!r.ok) r = await botApi(token, "sendMessage", { ...where, text: plain2(caption) });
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

// src/staff.ts
var STAFF_TOPICS = [
  { kind: "logs", name: "logs", icons: ["\u2699\uFE0F", "\u2699", "\u{1F6E0}", "\u{1F527}"] },
  { kind: "payouts", name: "\u0412\u044B\u043F\u043B\u0430\u0442\u0430 \u0433\u043E\u043B\u0434\u044B / \u0441\u043A\u0438\u043D\u043E\u0432", icons: ["\u{1F4B2}", "\u{1F4B5}", "\u{1F4B0}", "\u{1F4B8}"] },
  { kind: "regs", name: "\u0427\u0435\u043B\u044B \u0440\u0435\u0433\u0430\u044E\u0442\u0441\u044F", icons: ["\u{1F525}"] },
  { kind: "picks", name: "\u041F\u0438\u043A\u0438", icons: ["\u{1F440}", "\u{1F441}"] },
  { kind: "report", name: "\u041E\u0442\u0447\u0435\u0442", icons: ["\u{1F310}", "\u{1F4CA}", "\u{1F4C8}"] },
  { kind: "shots", name: "\u0421\u043A\u0440\u0438\u043D\u044B \u043C\u0430\u0442\u0447\u0435\u0439", icons: ["\u{1F4E5}", "\u{1F4F8}", "\u{1F4F7}"] },
  { kind: "cancelled", name: "\u041E\u0442\u043C\u0435\u043D\u0451\u043D\u043D\u044B\u0435 \u043C\u0430\u0442\u0447\u0438", icons: ["\u{1F6AB}", "\u26D4", "\u274C"] }
];
var LINE = "\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501";
var plain3 = /* @__PURE__ */ __name((html) => html.replace(/<tg-emoji emoji-id="\d+">([^<]*)<\/tg-emoji>/g, "$1"), "plain");
var KEYCAP = ["", "1\uFE0F\u20E3", "2\uFE0F\u20E3", "3\uFE0F\u20E3", "4\uFE0F\u20E3", "5\uFE0F\u20E3", "6\uFE0F\u20E3", "7\uFE0F\u20E3", "8\uFE0F\u20E3", "9\uFE0F\u20E3", "\u{1F51F}"];
function lvlBadge(elo2, played) {
  if (played !== null && played < CALIB_MATCHES) return "\u{1F512}";
  return KEYCAP[levelOf(elo2)] || "\u25AB\uFE0F";
}
__name(lvlBadge, "lvlBadge");
function personLink(name, tg, user) {
  const n = esc(name || "\u2014");
  if (user) return `<a href="https://t.me/${esc(user)}">${n}</a>`;
  return tg ? `<a href="tg://user?id=${tg}">${n}</a>` : n;
}
__name(personLink, "personLink");
function who(nick, tg, user) {
  const name = personLink(nick, tg, user);
  return tg ? `${name} (<code>${tg}</code>)` : `${name} (\u0434\u0435\u043C\u043E)`;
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
async function staffSend(env, h, kind, html, markup) {
  const t = await staffTopic(h, kind);
  if (!t || !env.BOT_TOKEN) return null;
  const body = { chat_id: t.chat, message_thread_id: t.topic, text: html, parse_mode: "HTML", link_preview_options: { is_disabled: true }, reply_markup: markup };
  let r = await botApi(env.BOT_TOKEN, "sendMessage", body);
  if (!r.ok) r = await botApi(env.BOT_TOKEN, "sendMessage", { ...body, text: plain3(html) });
  if (!r.ok) {
    console.warn("staff send failed", kind, r.description);
    return null;
  }
  return { chat: t.chat, msg: r.result.message_id };
}
__name(staffSend, "staffSend");
async function staffPhoto(env, h, kind, fileId, html, markup) {
  const t = await staffTopic(h, kind);
  if (!t || !env.BOT_TOKEN) return null;
  const body = { chat_id: t.chat, message_thread_id: t.topic, photo: fileId, caption: html, parse_mode: "HTML", reply_markup: markup };
  let r = await botApi(env.BOT_TOKEN, "sendPhoto", body);
  if (!r.ok) r = await botApi(env.BOT_TOKEN, "sendPhoto", { ...body, caption: plain3(html) });
  if (!r.ok) {
    console.warn("staff photo failed", kind, r.description);
    return staffSend(env, h, kind, html, markup);
  }
  return { chat: t.chat, msg: r.result.message_id };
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
    await botApi(token, "closeForumTopic", { chat_id: chat2, message_thread_id: made.result.message_thread_id });
    lines.push(`\u2022 ${esc(t.name)} \u2014 \u0441\u043E\u0437\u0434\u0430\u043D\u0430`);
  }
  await reply(`<b>\u0421\u0442\u0430\u0444\u0444-\u0433\u0440\u0443\u043F\u043F\u0430 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0430</b>
${lines.join("\n")}

\u0422\u0435\u043C\u044B \u0437\u0430\u043A\u0440\u044B\u0442\u044B: \u043F\u0438\u0448\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0431\u043E\u0442. \u041E\u0442\u0447\u0451\u0442\u044B \u2014 \u043A\u0430\u0436\u0434\u044B\u0439 \u0434\u0435\u043D\u044C \u0432 00:00 \u041C\u0421\u041A.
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
var PUNISH_TITLE = { warn: "\u26A0\uFE0F <b>\u0412\u044B\u0434\u0430\u0447\u0430 \u0432\u0430\u0440\u043D\u0430</b>", mm: "\u{1F910} <b>\u0412\u044B\u0434\u0430\u0447\u0430 \u043C\u0443\u0442\u0430</b>", ban: "\u26D4 <b>\u0412\u044B\u0434\u0430\u0447\u0430 \u0431\u0430\u043D\u0430</b>" };
function span(until, from) {
  if (!until) return "\u043D\u0430\u0432\u0441\u0435\u0433\u0434\u0430";
  const h = Math.round((until - from) / 36e5);
  return h < 24 ? `${Math.max(1, h)} \u0447.` : `${Math.round(h / 24)} \u0434.`;
}
__name(span, "span");
function punishHtml(p, b, by, warns) {
  const rows = [`\u{1F464} <b>\u0418\u0433\u0440\u043E\u043A:</b> ${who(b.nick, p.tg, b.user)}`];
  if (p.type === "warn") rows.push(`\u26A0\uFE0F <b>\u0412\u0430\u0440\u043D\u044B:</b> ${warns ?? "?"}/3`);
  else rows.push(`\u23F3 <b>\u0414\u043B\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C:</b> ${span(p.until, p.at)}`);
  if (p.type === "mm") rows.push("\u{1F3AE} <b>\u0417\u0430\u043F\u0440\u0435\u0442:</b> \u043F\u043E\u0438\u0441\u043A \u043C\u0430\u0442\u0447\u0435\u0439");
  rows.push(`\u{1F4DD} <b>\u041F\u0440\u0438\u0447\u0438\u043D\u0430:</b> ${esc(p.reason)}`, `\u{1F916} <b>\u0418\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C:</b> ${actor(by)}`);
  return head(PUNISH_TITLE[p.type] || esc(p.type)) + `<blockquote>${rows.join("\n")}</blockquote>`;
}
__name(punishHtml, "punishHtml");
async function hubPunish(env, h, html) {
  const chat2 = await h.getSetting("hub_chat"), topic = await h.getSetting("hub_punish");
  if (!chat2 || !topic || !env.BOT_TOKEN) return;
  const body = { chat_id: chat2, message_thread_id: Number(topic), text: html, parse_mode: "HTML", link_preview_options: { is_disabled: true } };
  const r = await botApi(env.BOT_TOKEN, "sendMessage", body);
  if (!r.ok) await botApi(env.BOT_TOKEN, "sendMessage", { ...body, text: plain3(html) });
}
__name(hubPunish, "hubPunish");
async function logPunish(env, h, p, by, warns) {
  const html = punishHtml(p, await briefOf(h, p.tg), by, warns);
  await staffSend(env, h, "logs", html);
  await hubPunish(env, h, html);
}
__name(logPunish, "logPunish");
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
async function logStatus(env, h, target, name, given, till, by) {
  const b = await briefOf(h, target);
  await staffSend(env, h, "logs", head(given ? "\u{1F396} <b>\u0412\u044B\u0434\u0430\u0447\u0430 \u0441\u0442\u0430\u0442\u0443\u0441\u0430</b>" : "\u{1F396} <b>\u0421\u043D\u044F\u0442\u0438\u0435 \u0441\u0442\u0430\u0442\u0443\u0441\u0430</b>") + `<blockquote>\u{1F464} <b>\u0418\u0433\u0440\u043E\u043A:</b> ${who(b.nick, target, b.user)}
\u{1F396} <b>\u0421\u0442\u0430\u0442\u0443\u0441:</b> ${esc(name)}${given ? `
\u23F3 <b>\u0421\u0440\u043E\u043A:</b> ${esc(till)}` : ""}
\u{1F916} <b>\u0418\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C:</b> ${actor(by)}</blockquote>`);
}
__name(logStatus, "logStatus");
async function logElo(env, h, target, before, after, reason, by) {
  const b = await briefOf(h, target);
  await staffSend(env, h, "logs", head("\u{1F4C8} <b>\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 ELO</b>") + `<blockquote>\u{1F464} <b>\u0418\u0433\u0440\u043E\u043A:</b> ${who(b.nick, target, b.user)}
\u{1F4CA} <b>ELO:</b> ${before} \u2192 <b>${after}</b> (${after - before > 0 ? "+" : ""}${after - before})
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
  await staffSend(env, h, "logs", head("\u{1F4E3} <b>\u0420\u0430\u0441\u0441\u044B\u043B\u043A\u0430</b>") + `<blockquote>\u{1F465} <b>\u041F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u0435\u0439:</b> ${count}
\u{1F4AC} ${esc(text.slice(0, 300))}
\u{1F916} <b>\u0418\u0441\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C:</b> ${actor(by)}</blockquote>`);
}
__name(logBroadcast, "logBroadcast");
async function postRegistration(env, h, user, p) {
  const name = [user.first_name, user.last_name].filter(Boolean).join(" ") || "\u2014";
  await staffSend(
    env,
    h,
    "regs",
    `${em("yes")} <b>\u041D\u041E\u0412\u0410\u042F \u0420\u0415\u0413\u0418\u0421\u0422\u0420\u0410\u0426\u0418\u042F</b>
${LINE}
\u{1F464} <b>\u0418\u043C\u044F \u0432 TG:</b> ${esc(name)}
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
  const row = /* @__PURE__ */ __name((p) => `${lvlBadge(p.elo, p.played)} ${p.cap ? "\u{1F451} " : ""}${esc(p.nick)} \u2014 ID: ${p.tg ? `<code>${p.tg}</code>` : "\u0434\u0435\u043C\u043E"} \u2014 <b>${p.played !== null && p.played < CALIB_MATCHES ? "\u043A\u0430\u043B\u0438\u0431\u0440\u043E\u0432\u043A\u0430" : p.elo + " ELO"}</b>`, "row");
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
${ct.map(row).join("\n")}
${LINE}
\u{1F9E1} <b>\u041A\u043E\u043C\u0430\u043D\u0434\u0430 2 \u2014 T</b>
${t.map(row).join("\n")}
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
    return `${p.cap ? "\u{1F451} " : ""}${esc(p.nick)} \xB7 <code>${s.join("/")}</code> \xB7 ${tail}`;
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
  const row = /* @__PURE__ */ __name((p) => {
    const r = p.tg ? players[p.tg] : void 0;
    return `${r ? lvlBadge(r.elo, r.played) : "\u25AB\uFE0F"} ${esc(p.nick)} \u2014 ID: ${p.tg ? `<code>${p.tg}</code>` : "\u0434\u0435\u043C\u043E"} \u2014 <b>${r ? r.played < CALIB_MATCHES ? "\u043A\u0430\u043B\u0438\u0431\u0440\u043E\u0432\u043A\u0430" : r.elo + " ELO" : (p.elo ?? 1e3) + " ELO"}</b>`;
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
${m.roster.filter((p) => p.side === "ct").map(row).join("\n")}
${LINE}
\u{1F9E1} <b>\u041A\u043E\u043C\u0430\u043D\u0434\u0430 2 \u2014 T</b>
${m.roster.filter((p) => p.side === "t").map(row).join("\n")}`;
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

// src/econ.ts
var C = catalog_default;
var pickWeighted = /* @__PURE__ */ __name((weights, rnd2) => {
  let r = rnd2() * weights.reduce((a, b) => a + b, 0);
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
    daily: C.daily.slice(),
    dupCoins: C.dupCoins,
    startBal: C.startBal,
    spinEvery: 3,
    matchCoins: 20,
    killCoins: 1,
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
      const n = a ? int(a[i], lo, hi) : null;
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
    return { ok: true, cfg: { frames, banners, cases, themes, weights, daily, dupCoins: one("dupCoins", 0, 1e6), startBal: one("startBal", 0, 1e6), spinEvery: one("spinEvery", 1, 100), matchCoins: one("matchCoins", 0, 1e5), killCoins: one("killCoins", 0, 1e4), stars, packs } };
  } catch (e) {
    return { ok: false, error: "bad_" + String(e) };
  }
}
__name(validateCfg, "validateCfg");
function rollCase(ci, cfg, rnd2 = Math.random) {
  const [key] = C.cases[ci], price = cfg.cases[ci];
  const named = C.named.includes(key);
  const rars = ["common", "rare", "epic", "legend"];
  const rar = rars[pickWeighted(rars.map((r) => cfg.weights[r]), rnd2)];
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
  if (rar === "common" || !pool.length || rnd2() < 0.35) return ["coin", Math.round(price * C.coinMult[rar] / 100) * 100, rar];
  const p = pool[Math.floor(rnd2() * pool.length)];
  return [p[0], p[1], rar];
}
__name(rollCase, "rollCase");
function rollWheel(fOwn, rnd2 = Math.random) {
  const k = pickWeighted(C.wheel.weights, rnd2);
  let drop = C.wheel.prizes[k].slice();
  if (drop[0] === "frame") {
    const cand = C.frames.map((_, i) => i).filter((i) => !fOwn[i] && C.frames[i][1] === "rare");
    drop = ["frame", cand.length ? cand[Math.floor(rnd2() * cand.length)] : C.frames.findIndex((f) => f[1] === "rare"), "rare"];
  }
  return { k, drop };
}
__name(rollWheel, "rollWheel");
function dailyReward(n, cfg) {
  return n >= 7 ? ["case", 0, "epic"] : ["coin", cfg.daily[Math.max(1, n) - 1], "common"];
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
    return i === null || t === "frame" && i === C.premFrame ? null : { t, i };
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
  bad_nick: "\u041D\u0438\u043A: \u043E\u0442 2 \u0434\u043E 20 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432",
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
async function onPreCheckout(env, h, q) {
  const r = q.currency === "XTR" ? await h.orderCheck(orderId(q.invoice_payload), q.from.id, q.total_amount) : { ok: false, error: "bad_currency" };
  await botApi(env.BOT_TOKEN, "answerPreCheckoutQuery", r.ok ? { pre_checkout_query_id: q.id, ok: true } : { pre_checkout_query_id: q.id, ok: false, error_message: SHOP_ERR[r.error] || "\u0417\u0430\u043A\u0430\u0437 \u0443\u0441\u0442\u0430\u0440\u0435\u043B, \u043E\u0442\u043A\u0440\u043E\u0439 \u043C\u0430\u0433\u0430\u0437\u0438\u043D \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0441\u043D\u043E\u0432\u0430" });
}
__name(onPreCheckout, "onPreCheckout");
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
  const back = await botApi(token, "refundStarPayment", { user_id: from.id, telegram_payment_charge_id: p.telegram_payment_charge_id });
  await h.orderMark(id, back.ok ? "refunded" : "refund_failed", r.error);
  await dm(token, host, from.id, back.ok ? `\u26A0\uFE0F \u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u043E\u043A\u0443\u043F\u043A\u0443 (${SHOP_ERR[r.error] || r.error}). \u0417\u0432\u0451\u0437\u0434\u044B \u0432\u0435\u0440\u043D\u0443\u043B\u0438\u0441\u044C \u043D\u0430 \u0442\u0432\u043E\u0439 \u0441\u0447\u0451\u0442.` : `\u26A0\uFE0F \u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u043E\u043A\u0443\u043F\u043A\u0443 (${SHOP_ERR[r.error] || r.error}). \u041D\u0430\u043F\u0438\u0448\u0438 \u0432 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0443 \u2014 \u0432\u0435\u0440\u043D\u0451\u043C \u0437\u0432\u0451\u0437\u0434\u044B \u0432\u0440\u0443\u0447\u043D\u0443\u044E. \u0417\u0430\u043A\u0430\u0437 #${id}.`);
}
__name(onPaid, "onPaid");

// src/live.ts
var LV = {
  party: 3,
  size: 10,
  shown: 5,
  accMs: 15e3,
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
  cancelVotes: 7
};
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
var rnd = /* @__PURE__ */ __name((a, b) => a + Math.floor(Math.random() * (b - a + 1)), "rnd");
var shuf = /* @__PURE__ */ __name((a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((p) => p[1]), "shuf");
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
  const nick = free.length ? free[rnd(0, free.length - 1)] : "Bot" + (L.bSeq + 1);
  const k = "b" + ++L.bSeq, elo2 = rnd(850, 2250), played = rnd(25, 400);
  const bot = { k, nick, elo: elo2, played, kd: (0.75 + Math.random() * 0.8).toFixed(2), avg: (11 + Math.random() * 12).toFixed(1), wr: rnd(38, 66), fEq: Math.random() < 0.5 ? rnd(0, 9) : -1, bEq: Math.random() < 0.6 ? rnd(0, 12) : -1 };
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
  return !!l && l.st !== "wait";
}
__name(busy, "busy");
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
  if (!p || !p.inv.some((i) => i.k === me && now - i.at < LV.invTtl)) return no("no_invite");
  if (busy(L, me)) return no("in_match");
  if (p.mem.length >= LV.party) return no("party_full");
  const lob = lobbyOf(L, p.lead);
  if (lob && lob.st !== "wait") return no("in_match");
  if (lob && !lob.pl.includes(me) && lob.pl.length >= LV.size) return no("lobby_full");
  if (lob && !mayPlay(lob, [me], can2)) return no("no_qual");
  leave(L, me);
  p.inv = p.inv.filter((i) => i.k !== me);
  p.mem.push(me);
  if (lob && !lob.pl.includes(me)) lob.pl.push(me);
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
  regroup(L, l);
  keepOpen(L, now);
  if (l.pl.length >= LV.size) startAccept(l, now);
  return { ok: true, joined: l.id };
}
__name(join, "join");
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
  for (const k of l.pl) if (isBot(k)) l.botAt[k] = now + rnd(LV.botAcc[0], LV.botAcc[1]);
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
    for (let q = 0; q < n; q++) m >> q & 1 ? x += U[q].length : y += U[q].length;
    if (x === a && y === b) return true;
  }
  return false;
}
__name(fits, "fits");
var grpOf = /* @__PURE__ */ __name((l, k) => {
  const g = l.grp[k];
  return g ? l.pl.filter((q) => l.grp[q] === g) : [k];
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
  l.due = now + (isBot(cap) ? rnd(LV.botPick[0], LV.botPick[1]) : LV.pickMs);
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
  applyPick(l, cand[Math.random() < 0.7 ? 0 : rnd(0, Math.min(2, cand.length - 1))], team, now);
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
  l.due = now + (isBot(cap) ? rnd(LV.botBan[0], LV.botBan[1]) : LV.banMs);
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
  l.sid = String(rnd(1e7, 99999999));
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
  l.chat.push(img ? [me, t, now, img] : [me, t, now]);
  if (l.chat.length > LV.chat) l.chat.splice(0, l.chat.length - LV.chat);
  return OK;
}
__name(chat, "chat");
function cancelVote(L, me, on) {
  const l = lobbyOf(L, me);
  if (!l || l.st !== "room" || l.done) return no("no_room");
  l.cv = l.cv.filter((k) => k !== me);
  if (on) {
    l.cv.push(me);
    for (const k of l.pl) if (isBot(k) && !l.cv.includes(k)) l.cv.push(k);
  } else if (!l.cv.some((k) => !isBot(k))) l.cv = [];
  if (l.cv.length >= LV.cancelVotes) l.done = "cancel";
  return OK;
}
__name(cancelVote, "cancelVote");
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
          for (const k of l.pl) if (!l.acc.includes(k)) for (const q of unitOf(L, k)) out.add(q);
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
        doBan(l, f[rnd(0, f.length - 1)], now);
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
  return t;
}
__name(nextDue, "nextDue");
function cleanup(L, now) {
  const before = JSON.stringify([L.parties.length, L.lobbies.length, Object.keys(L.bots).length]);
  L.lobbies = L.lobbies.filter((l) => {
    if (l.st === "room") return l.pl.some((k) => !isBot(k) && !l.left.includes(k)) && now - (l.rs ?? l.at) < LV.roomTtl + 36e5;
    if (l.st === "wait") {
      l.pl = l.pl.filter((k) => !isBot(k) || l.pl.some((q) => !isBot(q)));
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
      const keep = empty[empty.length - 1];
      L.lobbies = L.lobbies.filter((l) => !empty.includes(l) || l === keep);
    }
  }
  keepOpen(L, now);
  return before !== JSON.stringify([L.parties.length, L.lobbies.length, Object.keys(L.bots).length]);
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
  maxReqs: 5
  // open requests one player may have
};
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

// src/hub.ts
var STATUS_NAME = { f: "FPL", q: "QUAL", p: "Premium", v: "Verification", y: "YouTube", t: "TikTok" };
var mskDay = /* @__PURE__ */ __name((ts) => new Date(ts + 3 * 36e5).toISOString().slice(0, 10), "mskDay");
var ncName = /* @__PURE__ */ __name((id) => ncById(id)?.name ?? id, "ncName");
function cfgDiff(a, b) {
  const out = [];
  const RAR = { common: "\u043E\u0431\u044B\u0447\u043D\u0430\u044F", rare: "\u0440\u0435\u0434\u043A\u0430\u044F", epic: "\u044D\u043F\u0438\u0447\u0435\u0441\u043A\u0430\u044F", legend: "\u043B\u0435\u0433\u0435\u043D\u0434\u0430\u0440\u043D\u0430\u044F" };
  a.cases.forEach((v, i) => {
    if (v !== b.cases[i]) out.push(`\u041A\u0435\u0439\u0441 ${C.cases[i][1]}: ${v} \u2192 ${b.cases[i]}`);
  });
  a.themes.forEach((v, i) => {
    if (v !== b.themes[i]) out.push(`\u0426\u0432\u0435\u0442 \xAB${THEMES[i][1]}\xBB: ${v} \u2192 ${b.themes[i]}`);
  });
  a.frames.forEach((v, i) => {
    if (v !== b.frames[i] && i !== C.premFrame) out.push(`\u0420\u0430\u043C\u043A\u0430 \xAB${C.frames[i][0]}\xBB: ${v} \u2192 ${b.frames[i]}`);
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
    const q = b.packs[i];
    if (p[0] !== q[0] || p[1] !== q[1]) out.push(`\u041F\u0430\u043A\u0435\u0442 ${i + 1}: ${p[0]} \u0437\u0430 ${p[1]}\u2B50 \u2192 ${q[0]} \u0437\u0430 ${q[1]}\u2B50`);
  });
  if (a.dupCoins !== b.dupCoins) out.push(`\u041C\u043E\u043D\u0435\u0442 \u0437\u0430 \u043F\u043E\u0432\u0442\u043E\u0440: ${a.dupCoins} \u2192 ${b.dupCoins}`);
  if (a.startBal !== b.startBal) out.push(`\u0421\u0442\u0430\u0440\u0442\u043E\u0432\u044B\u0439 \u0431\u0430\u043B\u0430\u043D\u0441: ${a.startBal} \u2192 ${b.startBal}`);
  if (a.matchCoins !== b.matchCoins) out.push(`\u041C\u043E\u043D\u0435\u0442 \u0437\u0430 \u043C\u0430\u0442\u0447: ${a.matchCoins} \u2192 ${b.matchCoins}`);
  if (a.killCoins !== b.killCoins) out.push(`\u041C\u043E\u043D\u0435\u0442 \u0437\u0430 \u043A\u0438\u043B\u043B: ${a.killCoins} \u2192 ${b.killCoins}`);
  if (a.spinEvery !== b.spinEvery) out.push(`\u041C\u0430\u0442\u0447\u0435\u0439 \u043D\u0430 \u043F\u043E\u043F\u044B\u0442\u043A\u0443 \u0440\u0443\u043B\u0435\u0442\u043A\u0438: ${a.spinEvery} \u2192 ${b.spinEvery}`);
  return out;
}
__name(cfgDiff, "cfgDiff");
var MAX_AVATAR = 22e4;
var MAX_PROGRESS = 4e3;
var ONLINE_MS = 3 * 6e4;
var MAX_FRIENDS = 100;
var WARN_LIMIT = 3;
var AUTO_MUTE_MS = 2 * 36e5;
var SYSTEM_NICK = "System (Bot)";
var REF_COINS = 2e3;
var REF_MATCHES = 10;
var REPORT_REASONS = { cheat: "\u0427\u0438\u0442\u044B (\u043F. 2.3)", ruin: "\u0420\u0443\u0438\u043D \u0438\u0433\u0440\u044B (\u043F. 3.3)", noshow: "\u041D\u0435 \u0437\u0430\u0448\u0451\u043B \u0432 \u043B\u043E\u0431\u0431\u0438 (\u043F. 3.1)", toxic: "\u041E\u0441\u043A\u043E\u0440\u0431\u043B\u0435\u043D\u0438\u044F (\u043F. 5.1)", other: "\u0414\u0440\u0443\u0433\u043E\u0435" };
function nickKey(n) {
  return n.normalize("NFKC").toLowerCase();
}
__name(nickKey, "nickKey");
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
function cleanNick2(raw) {
  if (typeof raw !== "string") return null;
  const n = raw.normalize("NFKC").replace(/\s+/g, " ").trim();
  const len = [...n].length;
  if (len < 2 || len > 20) return null;
  if (/[\u0000-\u001f\u007f<>]/.test(n)) return null;
  return n;
}
__name(cleanNick2, "cleanNick");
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
  set("bEq", int2(p.bEq, -1, 511));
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
      ["pr_day", "TEXT"]
    ])
      if (!pcols.has(c)) this.sql.exec(`ALTER TABLE players ADD COLUMN ${c} ${def}`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT, tg_id INTEGER NOT NULL, item TEXT NOT NULL, arg TEXT, stars INTEGER NOT NULL,
      status TEXT NOT NULL, charge TEXT, note TEXT, at INTEGER NOT NULL, paid_at INTEGER)`);
    this.sql.exec("CREATE INDEX IF NOT EXISTS orders_tg ON orders (tg_id, id)");
    this.sql.exec("CREATE TABLE IF NOT EXISTS once_keys (k TEXT PRIMARY KEY, at INTEGER NOT NULL)");
    const ecols = new Set(this.sql.exec("PRAGMA table_info(players)").toArray().map((c) => String(c.name)));
    for (const c of ["bal", "spins", "free_open", "daily_n", "econ_init"])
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
    this.sql.exec("CREATE TABLE IF NOT EXISTS econ_log (id INTEGER PRIMARY KEY AUTOINCREMENT, tg_id INTEGER NOT NULL, kind TEXT NOT NULL, coins INTEGER NOT NULL DEFAULT 0, detail TEXT, at INTEGER NOT NULL)");
    this.sql.exec("CREATE INDEX IF NOT EXISTS econ_log_tg ON econ_log (tg_id, id)");
    this.sql.exec("CREATE INDEX IF NOT EXISTS econ_log_at ON econ_log (at)");
    this.sql.exec("CREATE TABLE IF NOT EXISTS activity (day TEXT NOT NULL, tg_id INTEGER NOT NULL, PRIMARY KEY (day, tg_id))");
    this.clanSchema();
    this.sql.exec("CREATE TABLE IF NOT EXISTS live_kv (k TEXT PRIMARY KEY, v TEXT NOT NULL)");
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
  rankOf(elo2, played) {
    const ranked = Number(this.sql.exec("SELECT COUNT(*) AS n FROM players WHERE played >= 10").one().n);
    if (played < 10) return { rank: null, ranked, toNext: null };
    const above = this.sql.exec("SELECT COUNT(*) AS n, MIN(elo) AS next FROM players WHERE played >= 10 AND elo > ?", elo2).one();
    return { rank: Number(above.n) + 1, ranked, toNext: above.next == null ? null : Number(above.next) - elo2 };
  }
  /** Profile after calibration: ELO after every match from the end of calibration (oldest first, last 300) and per-map numbers. */
  pstats(tgId, lg = "") {
    const all = this.sql.exec("SELECT after, created_at FROM elo_log WHERE tg_id = ? AND lg = ? ORDER BY created_at, match_id", tgId, lg).toArray();
    const played = lg ? 1e6 : Number(this.row(tgId)?.played ?? 0), skip = Math.max(0, lg ? 0 : CALIB_MATCHES - 1 - Math.max(0, played - all.length));
    const chart = all.slice(skip).slice(-300).map((x) => [Number(x.created_at), Number(x.after)]);
    if (played < CALIB_MATCHES) chart.length = 0;
    const maps = this.sql.exec(`SELECT m.map AS m, COUNT(*) AS n, SUM(l.win) AS w, SUM(l.k) AS k, SUM(l.d) AS d
      FROM elo_log l JOIN matches m ON m.id = l.match_id WHERE l.tg_id = ? AND l.lg = ? AND m.map IS NOT NULL AND m.map != '' GROUP BY m.map ORDER BY n DESC, w DESC`, tgId, lg).toArray().map((x) => ({ m: String(x.m), n: Number(x.n), w: Number(x.w ?? 0), k: Number(x.k ?? 0), d: Number(x.d ?? 0) }));
    return { chart, maps };
  }
  hist(tgId, lg = "") {
    const played = Number(this.row(tgId)?.played ?? 0);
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
      cal: !lg && played - i <= CALIB_MATCHES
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
    const IN = "(st_fpl > 0 OR st_ql > ?) AND q_played > 0";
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
      rank: played ? Number(above.n) + 1 : null,
      ranked,
      toNext: played && above.next != null ? Number(above.next) - elo2 : null,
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
    let progress = null;
    try {
      const r2 = this.row(user.id);
      progress = r2 && r2.progress ? JSON.parse(String(r2.progress)) : null;
    } catch {
      progress = null;
    }
    const A = this.achState(user.id, false);
    if (A && !Number(r.ach_seeded)) this.achFresh(user.id, A);
    return { ok: true, ach: A ? { done: A.done, total: A.total, ready: A.ready } : void 0, profile: this.profileOf(r), progress, pt: this.patchesOf(user.id), unread: this.unread(user.id), prefs: await this.prefsOf(user.id), daily: String(r.daily_at ?? ""), punish: await this.activePunish(user.id), role: await this.roleOf(user.id), econ: this.econState(user.id), cfg: this.cfgFor(r), clan: this.myClan(user.id), clanCfg: CLAN, liveBots: await this.liveBotsOn() };
  }
  async register(user, body) {
    const mine = this.row(user.id);
    if (mine) return { ok: true, profile: this.profileOf(mine), fresh: false };
    const nick = cleanNick2(body.nick);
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
    const fresh = !this.row(user.id);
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
    return { ok: true, profile: this.profileOf(this.row(user.id)), fresh };
  }
  async setAvatar(user, av) {
    if (typeof av !== "string" || !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(av) || av.length > MAX_AVATAR)
      return { ok: false, error: "bad_avatar" };
    if (!this.row(user.id)) return { ok: false, error: "not_registered" };
    this.sql.exec("UPDATE players SET avatar = ?, updated_at = ? WHERE tg_id = ?", av, Date.now(), user.id);
    return { ok: true };
  }
  async setProgress(user, raw) {
    const all = cleanProgress(raw);
    if (!all) return { ok: false, error: "bad_progress" };
    if (!this.row(user.id)) return { ok: false, error: "not_registered" };
    this.econEnsure(user.id);
    const owns = /* @__PURE__ */ __name((kind, i) => typeof i === "number" && i >= 0 && (kind === "frame" && i === C.premFrame ? premOn(this.row(user.id)) : !!this.sql.exec("SELECT 1 FROM items WHERE tg_id = ? AND kind = ? AND idx = ? AND status = 'own'", user.id, kind, i).toArray().length), "owns");
    let bEq = owns("banner", all.bEq) ? all.bEq : -1;
    if (bEq < 0 && typeof all.bEq === "number" && isLevelBanner(all.bEq)) bEq = this.achSync(user.id).cur ?? -1;
    const p = { fEq: owns("frame", all.fEq) ? all.fEq : -1, bEq, tEq: all.tEq && owns("theme", all.tEq) ? all.tEq : 0 };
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
      fEq: typeof prog.fEq === "number" && (prog.fEq !== C.premFrame || premOn(r)) ? prog.fEq : -1,
      bEq: typeof prog.bEq === "number" ? prog.bEq : -1,
      online: Date.now() - seen < ONLINE_MS,
      seen,
      elo: Number(r.elo ?? 1e3),
      played: Number(r.played ?? 0),
      wins: winsOf(r),
      sp: spOf(r),
      kd: kdOf(Number(r.kills ?? 0), Number(r.deaths ?? 0)),
      nc: ncOf(r),
      vs: this.vs(r),
      ...r.st_yt ? { yt: String(r.st_yt) } : {},
      ...r.st_tt ? { tt: String(r.st_tt) } : {}
    };
  }
  players(ids) {
    if (!ids.length) return [];
    const rows = this.sql.exec(`SELECT tg_id, nick, gid, device, avatar IS NOT NULL AS avatar, progress, seen_at, elo, played, wins, kills, deaths, nc, nc_until, base_played, base_wins, st_fpl, st_ql, st_pr, st_v, st_yt, st_tt, pr_nc FROM players WHERE tg_id IN (${ids.map(() => "?").join(",")})`, ...ids).toArray();
    const tags = this.clanTags(ids);
    return rows.map((r) => {
      const p = this.pub(r), t = tags.get(Number(r.tg_id));
      return t ? { ...p, ct: t.t, cc: t.c } : p;
    });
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
      `SELECT tg_id, nick, gid, device, avatar IS NOT NULL AS avatar, progress, seen_at, elo, played, wins, kills, deaths, nc, nc_until, base_played, base_wins, st_fpl, st_ql, st_pr, st_v, st_yt, st_tt, pr_nc FROM players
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
      try {
        const p = JSON.parse(String(r.progress || "{}"));
        if (Number.isInteger(p.bEq) && p.bEq >= 0) out[id] = p.bEq;
      } catch {
      }
    }
    return out;
  }
  /** What a card shows about a real player. */
  async cardStats(tgId, lg = "") {
    const r = this.row(tgId);
    if (!r) return null;
    let banner = -1;
    try {
      const p = JSON.parse(String(r.progress || "{}"));
      if (Number.isInteger(p.bEq)) banner = p.bEq;
    } catch {
    }
    if (lg) return { nick: String(r.nick), elo: Number(r.q_elo), played: 100 + Number(r.q_played), sp: Number(r.q_played), wins: Number(r.q_wins), kills: Number(r.q_kills), deaths: Number(r.q_deaths), avatar: !!r.avatar, banner, nc: ncOf(r), ...this.tagOf(tgId) };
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
    if (Number(this.sql.exec("SELECT COUNT(*) AS n FROM post_queue").one().n) >= 200) return false;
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
    const day = new Date(Date.now() + 3 * 36e5).toISOString().slice(0, 10);
    const renders = await this.getSetting("render_day") === day ? Number(await this.getSetting("render_n") || 0) : 0;
    const queue = Number(this.sql.exec("SELECT COUNT(*) AS n FROM post_queue").one().n);
    const log = this.sql.exec("SELECT * FROM post_log ORDER BY id DESC LIMIT 6").toArray().map((r) => ({ kind: String(r.kind), ok: !!r.ok, info: String(r.info ?? ""), link: r.link == null ? null : String(r.link) }));
    return { queue, renders, log };
  }
  async alarm() {
    await this.liveTick();
    this.qualSweep();
    const now = Date.now();
    if (now + 300 < Number(await this.getSetting("post_next") || 0)) {
      await this.armAlarm();
      return;
    }
    await this.postStep();
    await this.armAlarm();
  }
  /** One alarm for two clocks: live lobby timers and the group card queue (one card every POST_GAP_MS). */
  async armAlarm() {
    let t = Math.min(nextDue(this.liveGet()), this.qualDue());
    if (this.sql.exec("SELECT 1 FROM post_queue LIMIT 1").toArray().length) {
      const next = Number(await this.getSetting("post_next") || 0) || Number(await this.getSetting("post_last") || 0) + POST_GAP_MS;
      t = Math.min(t, Math.max(Date.now() + 200, next));
    }
    if (t === Infinity) return;
    const cur = await this.ctx.storage.getAlarm();
    if (cur == null || cur > t + 50 || cur < Date.now() - 1e3) await this.ctx.storage.setAlarm(Math.max(Date.now() + 50, t));
  }
  async postStep() {
    const job = this.sql.exec("SELECT * FROM post_queue ORDER BY id LIMIT 1").toArray()[0];
    if (!job) return;
    const id = Number(job.id), key = job.key == null ? null : String(job.key);
    let done = false;
    try {
      const sent = await runPost(this.env, this, String(job.kind), JSON.parse(String(job.data)), Number(job.tries) >= 2);
      if (sent && !sent.dmOnly && key) this.sql.exec("UPDATE hub_posts SET chat = ?, msg = ? WHERE key = ?", sent.chat, sent.msg, key);
      const link = sent && !sent.dmOnly ? tgLink(sent.chat, sent.msg) : null;
      console.log("group card", job.kind, key, link ? "posted " + link : sent ? "private messages only" : "dropped: group or topic not set");
      this.postLog(String(job.kind), !!sent, sent ? sent.dmOnly ? "\u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u043B\u0438\u0447\u043A\u0443 (\u0442\u0435\u043C\u0430 \u043D\u0435 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D\u0430)" : sent.text ? "\u0442\u0435\u043A\u0441\u0442\u043E\u043C" : "" : "\u0442\u0435\u043C\u0430 \u043D\u0435 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D\u0430", link);
      done = true;
    } catch (e) {
      console.error("group card failed", job.kind, key, String(e));
      this.postLog(String(job.kind), false, String(e).slice(0, 160), null);
      done = Number(job.tries) >= 3;
      if (!done) this.sql.exec("UPDATE post_queue SET tries = tries + 1 WHERE id = ?", id);
    }
    if (done) this.sql.exec("DELETE FROM post_queue WHERE id = ?", id);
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
      "INSERT INTO matches (id, chat, topic, msg, caption, roster, map, lg, file_id, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      m.id,
      m.chat,
      m.topic,
      m.msg,
      m.caption,
      JSON.stringify(m.roster),
      m.map,
      m.lg,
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
    const cols = { status: "status", taker: "taker", takerName: "taker_name", tmplMsg: "tmpl_msg", stats: "stats", winner: "winner", score: "score", fileId: "file_id" };
    const parts = [], vals = [];
    for (const [k, v] of Object.entries(set)) {
      parts.push(cols[k] + " = ?");
      vals.push(k === "stats" || k === "score" ? v === null ? null : JSON.stringify(v) : v);
    }
    this.sql.exec(`UPDATE matches SET ${parts.join(", ")}, updated_at = ? WHERE id = ?`, ...vals, Date.now(), id);
    return this.matchGet(id);
  }
  /** ELO before a match in its league. The Qual League has no calibration: its match count comes as 100 + n. */
  async ratingOf(ids, lg = "") {
    const out = {};
    for (const id of ids) {
      const r = this.row(id);
      if (r) out[id] = { elo: Number(lg ? r.q_elo : r.elo), played: lg ? 100 + Number(r.q_played) : Number(r.played), nick: String(r.nick), nc: ncOf(r) };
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
      const nk = nickKey(nick);
      if (nk === String(r.nick_key) && nick === String(r.nick)) return "same_nick";
      if (this.sql.exec("SELECT 1 FROM players WHERE nick_key = ? AND tg_id != ?", nk, tg).toArray().length) return "nick_taken";
    }
    if (item === "unwarn" && !this.sql.exec("SELECT 1 FROM punishments WHERE tg_id = ? AND type = 'warn' AND lifted_at IS NULL", tg).toArray().length) return "no_warns";
    if (item === "reset" && !Number(r.kills) && !Number(r.deaths) && !Number(r.assists) && spOf(r) === 0) return "nothing_to_reset";
    if ((item === "nc30" || item === "nc90") && !ncById(arg)) return "bad_color";
    if (item.startsWith("pr") && arg && !ncById(arg)) return "bad_color";
    if (item === "ql30" && qualOn(r)) return "has_qual";
    return null;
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
    if (o.status === "done") return { ok: true, dup: true, text: "", title: "" };
    this.sql.exec("UPDATE orders SET charge = ?, paid_at = ? WHERE id = ?", charge, Date.now(), id);
    if (Number(o.tg_id) !== tg || Number(o.stars) !== amount) return { ok: false, error: "no_order" };
    const item = String(o.item), arg = String(o.arg ?? "");
    const bad = this.orderProblem(tg, item, arg);
    if (bad) return { ok: false, error: bad };
    let out = { text: "", title: "" };
    this.ctx.storage.transactionSync(() => {
      out = this.applyService(tg, item, arg, `${o.stars}\u2B50`);
      this.sql.exec("UPDATE orders SET status = 'done' WHERE id = ?", id);
    });
    return { ok: true, ...out };
  }
  /** Applies a paid or free («купон») service. Runs inside a transaction; the caller has checked orderProblem. */
  applyService(tg, item, arg, paid) {
    const now = Date.now(), r = this.row(tg);
    let text = "", log = "", title = ITEMS[item].title;
    if (item === "nick") {
      const nick = cleanNick2(arg);
      this.sql.exec("UPDATE players SET nick = ?, nick_key = ?, updated_at = ? WHERE tg_id = ?", nick, nickKey(nick), now, tg);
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
      text = `\u2705 \u041D\u0430 \u0431\u0430\u043B\u0430\u043D\u0441 \u0437\u0430\u0447\u0438\u0441\u043B\u0435\u043D\u043E <b>${coins}</b> Clutch Coins.`;
      log = `+${coins} coins`;
    } else if (item === "reset") {
      this.sql.exec("UPDATE players SET kills = 0, deaths = 0, assists = 0, base_played = played, base_wins = wins, updated_at = ? WHERE tg_id = ?", now, tg);
      text = "\u2705 \u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u0441\u0431\u0440\u043E\u0448\u0435\u043D\u0430: K/D, AVG, \u043F\u043E\u0431\u0435\u0434\u044B \u0438 \u0432\u0438\u043D\u0440\u0435\u0439\u0442 \u0441\u0447\u0438\u0442\u0430\u044E\u0442\u0441\u044F \u0437\u0430\u043D\u043E\u0432\u043E. \u041C\u0430\u0442\u0447\u0438, \u0438\u0441\u0442\u043E\u0440\u0438\u044F \u0438 ELO \u043D\u0430 \u043C\u0435\u0441\u0442\u0435.";
      log = `played ${r.played}, wins ${r.wins}, K/D ${kdOf(Number(r.kills), Number(r.deaths))}`;
    } else if (item === "ql30") {
      const until = this.qualAdd(tg, ITEMS[item].days);
      text = `\u2705 <b>QUAL \u041B\u0438\u0433\u0430</b> \u043E\u0442\u043A\u0440\u044B\u0442\u0430 \u0434\u043E <b>${msk(until)}</b>. \u0421\u0442\u0430\u043D\u0434\u0430\u0440\u0442: ${QUAL.games} \u0438\u0433\u0440 \u0441\u043E \u0441\u0440\u0435\u0434\u043D\u0438\u043C \u0440\u0435\u0439\u0442\u0438\u043D\u0433\u043E\u043C \u043E\u0442 ${QUAL.rate.toFixed(2)}. \u0412\u044B\u043F\u043E\u043B\u043D\u0438\u0448\u044C, \u0438 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u043C\u0435\u0441\u044F\u0446 \u0431\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u044B\u0439.`;
      log = `\u2192 ${msk(until)}`;
      this.liveBroadcast();
    } else if (item.startsWith("pr")) {
      const days = ITEMS[item].days, until = Math.max(now, Number(r.st_pr ?? 0)) + days * 864e5;
      const nc = arg || (premOn(r) ? String(r.pr_nc ?? "") : "");
      this.sql.exec("UPDATE players SET st_pr = ?, pr_nc = ?, updated_at = ? WHERE tg_id = ?", until, nc || null, now, tg);
      text = `\u2705 <b>Premium</b> \u0432\u043A\u043B\u044E\u0447\u0451\u043D \u0434\u043E <b>${msk(until)}</b>. \u041C\u043E\u043D\u0435\u0442\u044B \u0437\u0430 \u043C\u0430\u0442\u0447 \u0438 \u043D\u0430\u0433\u0440\u0430\u0434\u0430 \u0434\u043D\u044F \xD72, \u221210% \u0432 \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u0435, \u043F\u0440\u043E\u043A\u0440\u0443\u0442\u043A\u0430 \u0440\u0443\u043B\u0435\u0442\u043A\u0438 \u043A\u0430\u0436\u0434\u044B\u0439 \u0434\u0435\u043D\u044C \u0438 \u043A\u0430\u043F\u0438\u0442\u0430\u043D \u043F\u0435\u0440\u0432\u044B\u043C.`;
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
  async orderMark(id, status, note) {
    this.sql.exec("UPDATE orders SET status = ?, note = ? WHERE id = ?", status, note.slice(0, 200), id);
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
    const now = Date.now(), q = cur.lg === "q", rounds = cur.score && cur.score.length === 2 ? cur.score[0] + cur.score[1] : 24;
    this.ctx.storage.transactionSync(() => {
      for (const c of changes) {
        if (!this.row(c.tg)) continue;
        this.econEnsure(c.tg);
        this.sql.exec(
          q ? "UPDATE players SET q_elo = ?, q_played = q_played + 1, q_wins = q_wins + ?, q_kills = q_kills + ?, q_assists = q_assists + ?, q_deaths = q_deaths + ? WHERE tg_id = ?" : "UPDATE players SET elo = ?, played = played + 1, wins = wins + ?, kills = kills + ?, assists = assists + ?, deaths = deaths + ? WHERE tg_id = ?",
          c.after,
          c.win ? 1 : 0,
          c.k,
          c.a,
          c.d,
          c.tg
        );
        this.sql.exec("UPDATE players SET spins = spins + 1 WHERE tg_id = ? AND (played + q_played) % ? = 0", c.tg, this.econCfg().spinEvery);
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
    for (const c of changes) if (this.row(c.tg)) {
      this.achSync(c.tg);
      this.achKick(c.tg);
      this.refPay(c.tg);
      if (q) this.qualCheck(c.tg);
    }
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
    const out = [];
    this.ctx.storage.transactionSync(() => {
      for (const l of logs) {
        const delta = Number(l.after) - Number(l.before);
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
        out.push({ tg: Number(l.tg_id), delta });
      }
      this.sql.exec("DELETE FROM elo_log WHERE match_id = ?", id);
      this.sql.exec("UPDATE matches SET status = 'taken', stats = NULL, winner = NULL, tmpl_msg = NULL, updated_at = ? WHERE id = ?", Date.now(), id);
    });
    for (const o of out) if (this.row(o.tg)) this.achSync(o.tg);
    return out;
  }
  /* ---------- roles, punishments, notifications, tickets ---------- */
  /** Everybody with a role in the project, the owner included: the red «Staff» badge. */
  staffIds = null;
  vs(r) {
    if (!this.staffIds) {
      this.staffIds = new Set(this.sql.exec("SELECT tg_id FROM roles").toArray().map((x) => Number(x.tg_id)));
      const own = this.sql.exec("SELECT v FROM settings WHERE k = 'owner_id'").toArray()[0];
      if (own) this.staffIds.add(Number(own.v));
    }
    return vsBase(r) + (this.staffIds.has(Number(r.tg_id)) ? "s" : "");
  }
  stOf(r) {
    const now = Date.now(), t = /* @__PURE__ */ __name((x) => Number(x ?? 0) > now ? Number(x) : 0, "t");
    return { vs: this.vs(r), fpl: !!Number(r.st_fpl ?? 0), ql: t(r.st_ql), pr: t(r.st_pr), nc: t(r.st_pr) && ncById(r.pr_nc) ? String(r.pr_nc) : "", v: !!Number(r.st_v ?? 0), y: String(r.st_yt ?? ""), t: String(r.st_tt ?? "") };
  }
  async roleOf(tgId) {
    const r = this.sql.exec("SELECT role FROM roles WHERE tg_id = ?", tgId).toArray()[0];
    return r ? String(r.role) : null;
  }
  async setRole(by, byNick, target, role) {
    if (!this.row(target)) return { ok: false, error: "no_player" };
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
  async punish(by, byNick, target, type, until, reason) {
    const t = this.row(target);
    if (!t) return { ok: false, error: "no_player" };
    const now = Date.now();
    this.sql.exec("INSERT INTO punishments (tg_id, type, reason, until, by, by_nick, at) VALUES (?, ?, ?, ?, ?, ?, ?)", target, type, reason, until, by, byNick, now);
    const id = Number(this.sql.exec("SELECT last_insert_rowid() AS id").one().id);
    this.logAction(by, byNick, "punish", target, `${PUNISH_NAME[type] || type} \xB7 ${until ? "\u0434\u043E " + msk(until) : type === "warn" ? "warn" : "\u043D\u0430\u0432\u0441\u0435\u0433\u0434\u0430"} \xB7 ${reason}`);
    const p = this.punRow(this.sql.exec("SELECT * FROM punishments WHERE id = ?", id).one());
    if (type === "ban" || type === "mm") await this.liveExpel(target, type === "ban");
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
  activeWarns(tg) {
    return Number(this.sql.exec("SELECT COUNT(*) AS n FROM punishments WHERE tg_id = ? AND type = 'warn' AND lifted_at IS NULL", tg).one().n);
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
      "UPDATE matches SET chat = ?, topic = ?, msg = ?, status = 'new', taker = NULL, taker_name = NULL, tmpl_msg = NULL, stats = NULL, winner = NULL, score = NULL, updated_at = ? WHERE id = ?",
      chat2,
      topic,
      msg,
      Date.now(),
      id
    );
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
    const num = /* @__PURE__ */ __name((v, d, hi) => typeof v === "number" && Number.isFinite(v) ? Math.max(0, Math.min(hi, Math.round(v))) : d, "num");
    const had = r.progress != null;
    const now = Date.now();
    this.ctx.storage.transactionSync(() => {
      this.sql.exec(
        "UPDATE players SET bal = ?, spins = ?, free_open = ?, econ_init = 1 WHERE tg_id = ?",
        had ? num(p.bal, this.econCfg().startBal, C.importCap) : this.econCfg().startBal,
        had ? num(p.spins, C.startSpins, 20) : C.startSpins,
        num(p.freeOpen, 0, 10),
        tg
      );
      const own = /* @__PURE__ */ __name((key, kind, max) => (Array.isArray(p[key]) ? p[key] : []).forEach((v, i) => {
        if (v && i < max) this.sql.exec("INSERT INTO items (tg_id, kind, idx, src, legacy, at) VALUES (?, ?, ?, '\u041F\u0435\u0440\u0435\u043D\u0435\u0441\u0435\u043D\u043E \u0438\u0437 \u0441\u0442\u0430\u0440\u043E\u0439 \u0432\u0435\u0440\u0441\u0438\u0438', 1, ?)", tg, kind, i, now);
      }), "own");
      own("fOwn", "frame", C.frames.length);
      own("bOwn", "banner", C.banners.length);
      (Array.isArray(p.sOwn) ? p.sOwn : []).forEach((v, i) => {
        for (let k = 0; k < Math.min(3, num(v, 0, 3)) && i < C.skins.length; k++)
          this.sql.exec("INSERT INTO items (tg_id, kind, idx, src, legacy, at) VALUES (?, 'skin', ?, '\u041F\u0435\u0440\u0435\u043D\u0435\u0441\u0435\u043D\u043E \u0438\u0437 \u0441\u0442\u0430\u0440\u043E\u0439 \u0432\u0435\u0440\u0441\u0438\u0438', 1, ?)", tg, i, now);
      });
    });
  }
  ownsItem(tg, kind, idx) {
    return !!this.sql.exec("SELECT 1 FROM items WHERE tg_id = ? AND kind = ? AND idx = ? AND status IN ('own', 'pending')", tg, kind, idx).toArray().length;
  }
  /** Premium: one wheel spin a day, given when the player opens the app that day (Moscow time). */
  premSpin(tg) {
    const r = this.row(tg), today = mskDay(Date.now());
    if (!r || !premOn(r) || String(r.pr_day ?? "") === today) return;
    this.sql.exec("UPDATE players SET spins = spins + 1, pr_day = ? WHERE tg_id = ?", today, tg);
    this.elog(tg, "prem", 0, "Premium: \u043F\u0440\u043E\u043A\u0440\u0443\u0442\u043A\u0430 \u0440\u0443\u043B\u0435\u0442\u043A\u0438 \u043D\u0430 \u0441\u0435\u0433\u043E\u0434\u043D\u044F");
  }
  econState(tg) {
    this.econEnsure(tg);
    this.premSpin(tg);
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
    return { bal: Number(r.bal), spins: Number(r.spins), freeOpen: keys[0], keys, tOwn, vouch: this.vouchOf(r), fOwn, bOwn, sOwn, inv: inv.slice(0, 60), daily };
  }
  /** Gives a drop: coins, an item (a frame/banner already owned turns into coins), a free case. Returns the coins it added. */
  give(tg, d, src) {
    const [kind, v] = d;
    if (kind === "coin") {
      this.sql.exec("UPDATE players SET bal = bal + ? WHERE tg_id = ?", v, tg);
      return { dup: false, credit: v };
    }
    if (kind === "case") {
      this.sql.exec("UPDATE players SET free_open = free_open + 1 WHERE tg_id = ?", tg);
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
    return { dup: false, credit: 0 };
  }
  async econCase(tg, ci) {
    if (!Number.isInteger(ci) || !C.cases[ci]) return { ok: false, error: "bad_case" };
    this.econEnsure(tg);
    const r = this.row(tg);
    if (!r) return { ok: false, error: "not_registered" };
    const cfg = this.econCfg(), name = C.cases[ci][1], price = this.cfgFor(r).cases[ci];
    const keys = this.keysOf(r), free = keys[ci] > 0;
    if (!free && Number(r.bal) < price) return { ok: false, error: "no_coins" };
    const drop = rollCase(ci, cfg);
    let got = { dup: false, credit: 0 };
    this.ctx.storage.transactionSync(() => {
      if (free) this.useKey(tg, ci);
      else this.sql.exec("UPDATE players SET bal = bal - ? WHERE tg_id = ?", price, tg);
      got = this.give(tg, drop, `\u041A\u0435\u0439\u0441 ${name}`);
      if (drop[2] === "legend" && drop[0] !== "coin") this.sql.exec("INSERT OR IGNORE INTO once_keys (k, at) VALUES (?, ?)", "achlg:" + tg, Date.now());
      this.elog(tg, "case", (free ? 0 : -price) + got.credit, `\u041A\u0435\u0439\u0441 ${name}${free ? " (\u0431\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E)" : ""} \u2192 ${this.dropText(drop, got.dup)}`);
    });
    this.achKick(tg);
    return { ok: true, drop, dup: got.dup, credit: got.credit, free, state: this.econState(tg) };
  }
  async econSpin(tg) {
    this.econEnsure(tg);
    const r = this.row(tg);
    if (!r) return { ok: false, error: "not_registered" };
    if (Number(r.spins) <= 0) return { ok: false, error: "no_spins" };
    const st = this.econState(tg);
    const { k, drop } = rollWheel(st.fOwn);
    let got = { dup: false, credit: 0 };
    this.ctx.storage.transactionSync(() => {
      this.sql.exec("UPDATE players SET spins = spins - 1 WHERE tg_id = ?", tg);
      got = this.give(tg, drop, "\u041A\u043E\u043B\u0435\u0441\u043E \u043F\u0440\u0438\u0437\u043E\u0432");
      this.elog(tg, "spin", got.credit, `\u0420\u0443\u043B\u0435\u0442\u043A\u0430 \u2192 ${this.dropText(drop, got.dup)}`);
    });
    this.achKick(tg);
    return { ok: true, k, drop, dup: got.dup, credit: got.credit, state: this.econState(tg) };
  }
  async econBuy(tg, kind, idx) {
    const list = kind === "frame" ? C.frames : kind === "banner" ? C.banners : kind === "theme" ? THEMES : null;
    if (!list || !Number.isInteger(idx) || !list[idx] || kind === "theme" && idx === 0) return { ok: false, error: "bad_item" };
    this.econEnsure(tg);
    const r = this.row(tg);
    if (!r) return { ok: false, error: "not_registered" };
    if (kind === "frame" && idx === C.premFrame) return { ok: false, error: "prem_only" };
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
  dropText(d, dup) {
    const [k, v] = d;
    if (k === "coin") return `${v} \u043C\u043E\u043D\u0435\u0442`;
    if (k === "case") return "\u0431\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u044B\u0439 \u043A\u0435\u0439\u0441";
    if (k === "boost") return "\u0431\u0443\u0441\u0442";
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
        const p = this.row(tg);
        const active = Number(p.nc_until ?? 0) > now;
        const id = r.g && ncById(r.g) ? r.g : active && ncById(p.nc) ? String(p.nc) : ncById(p.nc) ? String(p.nc) : NICK_COLORS[0].id;
        const until = Math.max(now, Number(p.nc_until ?? 0)) + r.days * 864e5;
        this.sql.exec("UPDATE players SET nc = ?, nc_until = ?, updated_at = ? WHERE tg_id = ?", id, until, now, tg);
        out.push({ r, nc: { id, until } });
      } else if (r.t in VOUCHERS) {
        const p = this.row(tg), v = this.vouchOf(p), k = VOUCHERS[r.t];
        v[k] = (v[k] || 0) + r.n;
        this.sql.exec("UPDATE players SET vouch = ? WHERE tg_id = ?", JSON.stringify(v), tg);
        out.push({ r });
      }
    }
    this.elog(tg, src.startsWith("\u041F\u0440\u043E\u043C\u043E\u043A\u043E\u0434") ? "promo" : "admin", coins, `${src}: ${rewards.map((x) => rewardText(x, ncName)).join(", ")}`);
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
    const status = !Number(r.active) ? "off" : until && until <= Date.now() ? "expired" : max && used >= max ? "spent" : "on";
    return { id: Number(r.id), code: String(r.code), rewards, max, used, until, active: !!Number(r.active), status, by: String(r.by_nick ?? ""), at: Number(r.at) };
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
    const row = this.sql.exec("SELECT * FROM promos WHERE code = ?", code).one();
    const p = this.promoRow(row);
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
    const row = /^[A-Z0-9_-]{3,24}$/.test(code) ? this.sql.exec("SELECT * FROM promos WHERE code = ?", code).toArray()[0] : void 0;
    const fail = /* @__PURE__ */ __name((error) => {
      this.sql.exec("INSERT INTO promo_fails (tg_id, at) VALUES (?, ?)", tg, now);
      return { ok: false, error };
    }, "fail");
    if (!row) return fail("promo_not_found");
    const p = this.promoRow(row);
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
    const one = /* @__PURE__ */ __name((q, ...a) => Number(this.sql.exec(q, ...a).one().n ?? 0), "one");
    const dayStart = /* @__PURE__ */ __name((ts) => Date.parse(mskDay(ts) + "T00:00:00+03:00"), "dayStart");
    const today = dayStart(Date.now());
    const series = [];
    for (let i = n - 1; i >= 0; i--) {
      const from2 = today - i * 864e5, to = from2 + 864e5, day = mskDay(from2);
      series.push({
        day,
        regs: one("SELECT COUNT(*) AS n FROM players WHERE created_at >= ? AND created_at < ?", from2, to),
        active: one("SELECT COUNT(*) AS n FROM activity WHERE day = ?", day),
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
    const one = /* @__PURE__ */ __name((q, ...a) => Number(this.sql.exec(q, ...a).one().n ?? 0), "one");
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
        st: this.stOf(r),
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
  /** Gives or takes a status. days: 0 takes it away; QUAL and Premium add the days to a term that still runs; FPL has no term. */
  async setStatus(by, byNick, id, st, days, url = "") {
    const r = this.row(id);
    if (!r) return { ok: false, error: "no_player" };
    const now = Date.now();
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
  async setElo(by, byNick, id, elo2, reason) {
    const r = this.row(id);
    if (!r) return { ok: false, error: "no_player" };
    this.sql.exec("UPDATE players SET elo = ? WHERE tg_id = ?", elo2, id);
    this.achSync(id);
    this.achKick(id);
    this.logAction(by, byNick, "elo", id, `${r.elo} \u2192 ${elo2} \xB7 ${reason}`);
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
  }
  /** Every clan with its members' ELO sum, best first (the clan top). */
  clanRows() {
    return this.sql.exec(`SELECT c.id, c.name, c.tag, c.color, c.av_ver, c.slots, c.open, c.min_elo, c.leader,
        COUNT(m.tg_id) AS n, COALESCE(SUM(p.elo), 0) AS s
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
      leader: Number(r.leader)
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
    this.sql.exec(`SELECT m.tg_id, c.tag, c.color FROM clan_members m JOIN clans c ON c.id = m.clan_id WHERE m.tg_id IN (${ids.map(() => "?").join(",")})`, ...ids).toArray().forEach((r) => out.set(Number(r.tg_id), { t: String(r.tag), c: String(r.color ?? "") }));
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
  /** My clan for the profile: the clan, my role, how many requests wait (leader), where I asked to join. */
  myClan(tg) {
    const m = this.memberOf(tg);
    const asked = this.sql.exec("SELECT clan_id FROM clan_reqs WHERE tg_id = ?", tg).toArray().map((r) => Number(r.clan_id));
    if (!m) return { clan: null, role: "", reqs: 0, asked };
    const reqs = m.role === "leader" ? Number(this.sql.exec("SELECT COUNT(*) AS n FROM clan_reqs WHERE clan_id = ?", m.clan).one().n) : 0;
    return { clan: this.clanBrief(m.clan), role: m.role, reqs, asked };
  }
  async clanList(tg, q) {
    const s = typeof q === "string" ? clanKey(q.trim()).slice(0, 20) : "";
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
    const reqs = leader ? this.players(this.sql.exec("SELECT tg_id FROM clan_reqs WHERE clan_id = ? ORDER BY at", cid).toArray().map((x) => Number(x.tg_id))) : [];
    const asked = !!this.sql.exec("SELECT 1 FROM clan_reqs WHERE clan_id = ? AND tg_id = ?", cid, tg).toArray().length;
    return { ok: true, clan: { ...b, descr: String(r.descr ?? ""), colors: leader ? colors : [] }, members, reqs, me: { role: my?.role ?? "", asked, key: "u" + tg }, cfg: CLAN, state: this.econState(tg) ?? void 0 };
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
    const name = cleanClanName(b.name), tag = cleanTag(b.tag), color = cleanColor(b.color);
    if (!name) return { ok: false, error: "bad_clan_name" };
    if (!tag) return { ok: false, error: "bad_tag" };
    if (color === null) return { ok: false, error: "bad_color" };
    if (this.sql.exec("SELECT 1 FROM clans WHERE name_key = ?", clanKey(name)).toArray().length) return { ok: false, error: "clan_name_taken" };
    if (this.sql.exec("SELECT 1 FROM clans WHERE tag_key = ?", clanKey(tag)).toArray().length) return { ok: false, error: "tag_taken" };
    const price = CLAN.create + (color ? CLAN.color : 0);
    let id = 0, paid = false;
    this.ctx.storage.transactionSync(() => {
      if (!this.clanPay(user.id, price, `\u0421\u043E\u0437\u0434\u0430\u043D\u0438\u0435 \u043A\u043B\u0430\u043D\u0430 [${tag}] ${name}${color ? " \u0441 \u0446\u0432\u0435\u0442\u043D\u044B\u043C \u0442\u0435\u0433\u043E\u043C" : ""}`)) return;
      paid = true;
      const now = Date.now();
      id = Number(this.sql.exec(
        `INSERT INTO clans (name, name_key, tag, tag_key, leader, slots, color, colors, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING id`,
        name,
        clanKey(name),
        tag,
        clanKey(tag),
        user.id,
        CLAN.startSlots,
        color,
        JSON.stringify(color ? [color] : []),
        now
      ).one().id);
      this.sql.exec("INSERT INTO clan_members (tg_id, clan_id, role, joined_at) VALUES (?, ?, ?, ?)", user.id, id, "leader", now);
      this.sql.exec("DELETE FROM clan_reqs WHERE tg_id = ?", user.id);
    });
    if (paid) this.achKick(user.id);
    if (!paid) return { ok: false, error: "no_coins" };
    return { ok: true, id, state: this.econState(user.id) };
  }
  /** Open recruiting: joins at once; closed: leaves a request for the leader. */
  async clanJoin(user, id) {
    const r = this.row(user.id);
    if (!r) return { ok: false, error: "not_registered" };
    if (this.memberOf(user.id)) return { ok: false, error: "in_clan" };
    const b = this.clanBrief(Number(id));
    if (!b) return { ok: false, error: "no_clan" };
    if (Number(r.elo ?? 1e3) < b.minElo) return { ok: false, error: "low_elo" };
    if (b.members >= b.slots) return { ok: false, error: "clan_full" };
    const nick = String(r.nick);
    if (b.open) {
      const now = Date.now();
      this.sql.exec("INSERT INTO clan_members (tg_id, clan_id, role, joined_at) VALUES (?, ?, ?, ?)", user.id, b.id, "member", now);
      this.sql.exec("DELETE FROM clan_reqs WHERE tg_id = ?", user.id);
      this.achKick(user.id);
      await this.notify(b.leader, "clan", "\u041D\u043E\u0432\u044B\u0439 \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A \u043A\u043B\u0430\u043D\u0430", `${nick} \u0432\u0441\u0442\u0443\u043F\u0438\u043B \u0432 [${b.tag}] ${b.name}.`);
      return { ok: true, joined: true };
    }
    if (this.sql.exec("SELECT 1 FROM clan_reqs WHERE clan_id = ? AND tg_id = ?", b.id, user.id).toArray().length) return { ok: true, joined: false };
    if (Number(this.sql.exec("SELECT COUNT(*) AS n FROM clan_reqs WHERE tg_id = ?", user.id).one().n) >= CLAN.maxReqs) return { ok: false, error: "too_many_reqs" };
    this.sql.exec("INSERT INTO clan_reqs (clan_id, tg_id, at) VALUES (?, ?, ?)", b.id, user.id, Date.now());
    await this.notify(b.leader, "clan", "\u0417\u0430\u044F\u0432\u043A\u0430 \u0432 \u043A\u043B\u0430\u043D", `${nick} \u0445\u043E\u0447\u0435\u0442 \u0432\u0441\u0442\u0443\u043F\u0438\u0442\u044C \u0432 [${b.tag}] ${b.name}. \u041E\u0442\u0432\u0435\u0442\u044C \u0432 \u043A\u043B\u0430\u043D\u0435 \u2192 \xAB\u0417\u0430\u044F\u0432\u043A\u0438\xBB.`);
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
    if (b) await this.notify(b.leader, "clan", "\u0423\u0447\u0430\u0441\u0442\u043D\u0438\u043A \u043F\u043E\u043A\u0438\u043D\u0443\u043B \u043A\u043B\u0430\u043D", `${nick} \u0432\u044B\u0448\u0435\u043B \u0438\u0437 [${b.tag}] ${b.name}.`);
    return { ok: true };
  }
  /** Leader-only actions on one player: accept / decline a request, kick, give the leadership. */
  async clanMember(user, act, key) {
    const m = this.memberOf(user.id);
    if (!m || m.role !== "leader") return { ok: false, error: "not_leader" };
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
      this.sql.exec("INSERT INTO clan_members (tg_id, clan_id, role, joined_at) VALUES (?, ?, ?, ?)", tg, b.id, "member", Date.now());
      this.sql.exec("DELETE FROM clan_reqs WHERE tg_id = ?", tg);
      this.achKick(tg);
      await this.notify(tg, "clan", "\u0422\u044B \u0432 \u043A\u043B\u0430\u043D\u0435", `\u0422\u0435\u0431\u044F \u043F\u0440\u0438\u043D\u044F\u043B\u0438 \u0432 ${tagName}.`);
      return { ok: true };
    }
    const tm = this.memberOf(tg);
    if (!tm || tm.clan !== b.id) return { ok: false, error: "not_member" };
    if (act === "kick") {
      this.sql.exec("DELETE FROM clan_members WHERE tg_id = ?", tg);
      await this.notify(tg, "clan", "\u0422\u044B \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435 \u0432 \u043A\u043B\u0430\u043D\u0435", `\u041B\u0438\u0434\u0435\u0440 \u0438\u0441\u043A\u043B\u044E\u0447\u0438\u043B \u0442\u0435\u0431\u044F \u0438\u0437 ${tagName}.`);
      return { ok: true };
    }
    if (act === "lead") {
      this.ctx.storage.transactionSync(() => {
        this.sql.exec("UPDATE clan_members SET role = 'member' WHERE tg_id = ?", user.id);
        this.sql.exec("UPDATE clan_members SET role = 'leader' WHERE tg_id = ?", tg);
        this.sql.exec("UPDATE clans SET leader = ? WHERE id = ?", tg, b.id);
      });
      await this.notify(tg, "clan", "\u0422\u044B \u043B\u0438\u0434\u0435\u0440 \u043A\u043B\u0430\u043D\u0430", `\u0422\u0435\u0431\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u043B\u0438 \u043B\u0438\u0434\u0435\u0440\u0441\u0442\u0432\u043E \u0432 ${tagName}.`);
      return { ok: true };
    }
    return { ok: false, error: "bad_act" };
  }
  /** Leader changes one setting. Free: avatar, description, recruiting, minimum ELO, an owned tag colour.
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
        this.sql.exec("UPDATE clans SET avatar = ?, av_ver = av_ver + 1 WHERE id = ?", v, id);
      }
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
    this.ctx.storage.transactionSync(() => {
      this.sql.exec("DELETE FROM clan_members WHERE clan_id = ?", m.clan);
      this.sql.exec("DELETE FROM clan_reqs WHERE clan_id = ?", m.clan);
      this.sql.exec("DELETE FROM clans WHERE id = ?", m.clan);
    });
    for (const tg of others) await this.notify(tg, "clan", "\u041A\u043B\u0430\u043D \u0440\u0430\u0441\u043F\u0443\u0449\u0435\u043D", `\u041B\u0438\u0434\u0435\u0440 \u0440\u0430\u0441\u043F\u0443\u0441\u0442\u0438\u043B \u043A\u043B\u0430\u043D${b ? ` [${b.tag}] ${b.name}` : ""}.`);
    return { ok: true };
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
    if (ids.length) for (const r of this.sql.exec(`SELECT tg_id, kills, played, q_elo, q_played, q_wins, q_kills, q_deaths FROM players WHERE tg_id IN (${ids.map(() => "?").join(",")})`, ...ids).toArray()) {
      const n = Number(r.q_played);
      avg[Number(r.tg_id)] = Number(r.played) ? (Number(r.kills) / Number(r.played)).toFixed(1) : "\u2014";
      Q[Number(r.tg_id)] = { elo: Number(r.q_elo), played: 100 + n, kd: n ? kdOf(Number(r.q_kills), Number(r.q_deaths)) : "\u2014", avg: n ? (Number(r.q_kills) / n).toFixed(1) : "\u2014", wr: n ? Math.round(Number(r.q_wins) / n * 100) : 0 };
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
    const invites = L.parties.filter((p) => p.inv.some((i) => i.k === me && now - i.at < LV.invTtl)).map((p) => {
      keys.add(p.lead);
      return { id: p.id, from: p.lead };
    });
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
      lobby: lob ? { id: lob.id, lg: lob.lg ?? "", st: lob.st, due: lob.due, at: lob.at, pl: lob.pl, acc: lob.acc, grp: lob.grp, caps: lob.caps, tA: lob.tA, tB: lob.tB, picks: lob.picks, bans: lob.bans, map: lob.map, host: lob.host, sid: lob.sid, match: lob.match, chat: lob.chat, cv: lob.cv, done: lob.done, due2: lob.st === "draft" ? dueTeam(lob) : "" } : null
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
    if (!a?.tg || typeof raw !== "string" || raw.length > 2e3) return;
    let m;
    try {
      m = JSON.parse(raw);
    } catch {
      return;
    }
    if (m.a === "ping") {
      ws.send('{"t":"pong"}');
      return;
    }
    const L = this.liveGet(), me = "u" + a.tg, now = Date.now(), bots = await this.liveBotsOn();
    const key = /* @__PURE__ */ __name((v) => String(v ?? "").slice(0, 24), "key"), num = /* @__PURE__ */ __name((v) => Math.floor(Number(v)) || 0, "num");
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
    if (m.a === "l_join") {
      for (const k of partyOf(L, me)?.mem || []) if (k !== me && !isBot(k)) {
        const q = await this.activePunish(Number(k.slice(1)));
        if (q.mm || q.ban) {
          err("mate_ban");
          return;
        }
      }
    }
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
        r = invite(L, me, who2, now, nickOf());
        if (r.ok && r.notify) this.sql.exec("INSERT INTO inv_log (from_id, to_id, at) VALUES (?, ?, ?)", a.tg, Number(who2.slice(1)), now);
        break;
      }
      case "p_bot":
        r = bots ? addBotToParty(L, me, now) : { ok: false, error: "bots_off" };
        break;
      case "p_acc":
        r = acceptInvite(L, me, num(m.id), now, can2);
        break;
      case "p_dec": {
        const lead = L.parties.find((x) => x.id === num(m.id) && x.inv.some((i) => i.k === me))?.lead;
        if (lead) this.sql.exec("UPDATE inv_log SET no = ? WHERE from_id = ? AND to_id = ? AND at > ?", now, Number(lead.slice(1)), a.tg, now - LV.invTtl - 5e3);
        r = declineInvite(L, me, num(m.id));
        break;
      }
      case "p_kick":
        r = kick(L, me, key(m.k));
        break;
      case "p_leave":
        r = leave(L, me);
        break;
      case "l_join":
        r = join(L, me, num(m.id), now, can2);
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
        r = ban(L, me, num(m.m), now);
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
        r = cancelVote(L, me, !!m.on);
        if (r.ok && lob?.done === "cancel") this.ctx.waitUntil(this.liveCancelNote(lob.match).catch((e) => console.error("cancel note", String(e))));
        break;
      }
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
    ws.send(JSON.stringify({ t: "r", q: m.q ?? null, ok: r.ok, e: r.error ?? null, joined: r.joined ?? null }));
    if (r.ok && ["l_join", "l_bots", "p_acc", "p_bot"].includes(String(m.a))) await this.liveFound(a.host);
    for (const n of r.notify || []) if (n.inv) {
      const tg = Number(n.k.slice(1));
      if (this.sql.exec("SELECT 1 FROM inv_log WHERE from_id = ? AND to_id = ? AND dm > ?", a.tg, tg, now - 6e5).toArray().length) continue;
      this.sql.exec("UPDATE inv_log SET dm = ? WHERE from_id = ? AND to_id = ? AND at = ?", now, a.tg, tg, now);
      await this.notify(tg, "friend", n.text, "");
      if (this.env.BOT_TOKEN && a.host && (await this.prefsOf(tg)).ntfFriends) await dm(this.env.BOT_TOKEN, a.host, tg, `\u{1F465} <b>${n.text.replace(/[<>&]/g, "")}</b>`, { text: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u0430\u0442\u0438", icon: "user" }).catch(() => false);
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
    const P = this.livePeople(l.pl, new Set(l.lg ? l.pl : []));
    for (const k of l.pl) {
      if (isBot(k)) continue;
      const g = l.grp[k], party = g != null && l.pl.filter((x) => x !== k && !isBot(x) && l.grp[x] === g).length > 0;
      this.sql.exec("INSERT OR REPLACE INTO match_meta (match_id, tg_id, host, cap, party) VALUES (?, ?, ?, ?, ?)", l.match, Number(k.slice(1)), k === l.host ? 1 : 0, l.caps.includes(k) ? 1 : 0, party ? 1 : 0);
    }
    const row = /* @__PURE__ */ __name((k, q) => {
      const p = P[k] || {};
      return { nick: p.nick, me: k === l.host, cap: l.caps[q] === k, elo: p.elo, kd: p.kd, avg: p.avg, wr: p.wr, tag: p.ct, tc: p.cc, nc: p.nc };
    }, "row");
    const body = { id: l.match, lg: l.lg ?? "", map: MAPS2[l.map] || "", host: String(P[l.host]?.nick ?? ""), sid: l.sid, ct: l.tA.map((k) => row(k, 0)), t: l.tB.map((k) => row(k, 1)) };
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
      const rows = /* @__PURE__ */ __name((t, q) => t.map((k) => {
        const p = P[k] || {};
        return { nick: String(p.nick ?? "\u2014"), tg: isBot(k) ? null : Number(k.slice(1)), elo: Number(p.elo ?? 1e3), played: isBot(k) ? null : Number(p.played ?? 0), cap: l.caps[q] === k };
      }), "rows");
      await postPicks(this.env, this, l.match, MAPS2[l.map] || "", rows(l.tA, 0), rows(l.tB, 1), String(P[l.host]?.nick ?? ""), l.sid, l.lg ?? "").catch((e) => console.error("picks", String(e)));
    }
  }
  /** The teams of a live match, for the result the players send (real players linked by Telegram id). */
  async liveRoster(match) {
    const l = this.liveGet().lobbies.find((x) => x.match === match && x.st === "room");
    if (!l) return null;
    const P = this.livePeople(l.pl, new Set(l.lg ? l.pl : []));
    const side = /* @__PURE__ */ __name((t, q) => t.map((k) => ({ tg: isBot(k) ? null : Number(k.slice(1)), nick: String(P[k]?.nick ?? "\u2014"), cap: l.caps[q] === k, elo: Number(P[k]?.elo ?? 1e3) })), "side");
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
    const people = this.sql.exec("SELECT m.tg_id, p.nick FROM match_meta m LEFT JOIN players p ON p.tg_id = m.tg_id WHERE m.match_id = ?", match).toArray();
    const text = `\u{1F6AA} <b>\u041C\u0430\u0442\u0447 #${match} \u0437\u0430\u043A\u0440\u044B\u0442 \u0431\u0435\u0437 \u0441\u043A\u0440\u0438\u043D\u0430</b> \xB7 ${why}
ELO \u043D\u0435 \u043D\u0430\u0447\u0438\u0441\u043B\u0435\u043D. \u0416\u0438\u0432\u044B\u0435 \u0438\u0433\u0440\u043E\u043A\u0438:
` + people.map((p) => `\u2022 ${escHtml(String(p.nick ?? "\u2014"))} [<code>${p.tg_id}</code>]`).join("\n");
    if (await staffSend(this.env, this, "cancelled", text)) return;
    const chat2 = await this.getSetting("games_chat");
    if (chat2 && this.env.BOT_TOKEN) await botApi(this.env.BOT_TOKEN, "sendMessage", { chat_id: chat2, parse_mode: "HTML", text });
  }
  /** The players voted the game off (7/10): a screenshot that already came must not turn into ELO. */
  async liveCancelNote(match) {
    await this.once("mcancel:" + match);
    const m = await this.matchGet(match);
    if (!m || m.status === "done") return;
    this.sql.exec("UPDATE matches SET cancelled = 1, updated_at = ? WHERE id = ?", Date.now(), match);
    const token = this.env.BOT_TOKEN;
    if (!token) return;
    await botApi(token, "editForumTopic", { chat_id: m.chat, message_thread_id: m.topic, name: `\u26D4 \u041C\u0430\u0442\u0447 #${match} \u043E\u0442\u043C\u0435\u043D\u0451\u043D` });
    await botApi(token, "sendMessage", { chat_id: m.chat, message_thread_id: m.topic, parse_mode: "HTML", text: "\u26D4 <b>\u0418\u0433\u0440\u043E\u043A\u0438 \u043E\u0442\u043C\u0435\u043D\u0438\u043B\u0438 \u043C\u0430\u0442\u0447 \u0433\u043E\u043B\u043E\u0441\u043E\u0432\u0430\u043D\u0438\u0435\u043C (7 \u0438\u0437 10).</b>\nELO \u043D\u0435 \u043D\u0430\u0447\u0438\u0441\u043B\u044F\u0435\u0442\u0441\u044F. \u0415\u0441\u043B\u0438 \u043E\u0442\u043C\u0435\u043D\u0430 \u043D\u0435\u0447\u0435\u0441\u0442\u043D\u0430\u044F, \u0437\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043C\u0430\u0442\u0447 \u043C\u043E\u0436\u0435\u0442 \u0430\u0434\u043C\u0438\u043D \u0438\u043B\u0438 \u0432\u043B\u0430\u0434\u0435\u043B\u0435\u0446." });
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
    this.sql.exec("INSERT INTO chat_imgs (id, match_id, tg_id, data, at) VALUES (?, ?, ?, ?, ?)", id, l.match, tg, data, now);
    chat(L, me, "", now, id);
    this.liveSave();
    this.liveBroadcast();
    return { ok: true };
  }
  async chatImgGet(id) {
    const r = this.sql.exec("SELECT data FROM chat_imgs WHERE id = ?", id).toArray()[0];
    return r ? String(r.data) : null;
  }
  /** A complaint from the match room: a ticket for the admins, one per player and match. */
  async matchReport(tg, key, reason, note) {
    const why = REPORT_REASONS[reason];
    if (!why) return { ok: false, error: "bad_reason" };
    const L = this.liveGet(), l = lobbyOf(L, "u" + tg);
    if (!l || l.st !== "room" || !l.pl.includes(key) || key === "u" + tg) return { ok: false, error: "no_room" };
    if (isBot(key)) return { ok: false, error: "bot" };
    const who2 = Number(key.slice(1)), r = this.row(who2);
    if (!r) return { ok: false, error: "no_player" };
    if (!await this.once(`rep:${l.match}:${tg}:${who2}`)) return { ok: false, error: "already" };
    const text = `\u0416\u0430\u043B\u043E\u0431\u0430 \u043D\u0430 ${String(r.nick)} [${who2}] \xB7 WalkerX ID ${String(r.gid)}
\u041C\u0430\u0442\u0447 #${l.match} \xB7 ${MAPS2[l.map] || "\u2014"}
\u041F\u0440\u0438\u0447\u0438\u043D\u0430: ${why}` + (note ? `
\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0439: ${note}` : "");
    const now = Date.now();
    this.sql.exec("INSERT INTO tickets (tg_id, topic, match_id, status, at, updated) VALUES (?, 'player', ?, 'open', ?, ?)", tg, l.match, now, now);
    const id = Number(this.sql.exec("SELECT last_insert_rowid() AS id").one().id);
    this.sql.exec("INSERT INTO ticket_msgs (ticket_id, tg_id, staff, text, at) VALUES (?, ?, 0, ?, ?)", id, tg, text, now);
    return { ok: true, id, text };
  }
  /* ---------- player rating ---------- */
  avgOf(tg) {
    const r = this.sql.exec("SELECT kills, played, base_played FROM players WHERE tg_id = ?", tg).one(), sp = Number(r.played) - Number(r.base_played ?? 0);
    return sp > 0 ? (Number(r.kills) / sp).toFixed(1) : "\u2014";
  }
  topRow(p, n, me, lg = "") {
    if (lg) {
      const r = this.row(Number(p.key.slice(1))), m = Number(r.q_played);
      return { ...p, base: p, n, me, elo: Number(r.q_elo), played: 100 + m, sp: m, wins: Number(r.q_wins), kd: kdOf(Number(r.q_kills), Number(r.q_deaths)), avg: m ? (Number(r.q_kills) / m).toFixed(1) : "\u2014", wr: m ? Math.round(Number(r.q_wins) / m * 100) : 0 };
    }
    return { ...p, n, me, avg: this.avgOf(Number(p.key.slice(1))), wr: p.sp ? Math.round(p.wins / p.sp * 100) : 0 };
  }
  /** Top 100 calibrated players by ELO; my neighbours when I am further down. Same ELO = same place, like in the profile. */
  async top(tg, lg = "") {
    const rows = (lg ? this.sql.exec("SELECT tg_id, q_elo AS elo FROM players WHERE (st_fpl > 0 OR st_ql > ?) AND q_played > 0 ORDER BY q_elo DESC, q_wins DESC, tg_id", Date.now()) : this.sql.exec("SELECT tg_id, elo FROM players WHERE played >= ? ORDER BY elo DESC, wins DESC, tg_id", CALIB_MATCHES)).toArray().map((r) => ({ tg: Number(r.tg_id), elo: Number(r.elo) }));
    const place = [];
    rows.forEach((r, i) => {
      place[i] = i && rows[i - 1].elo === r.elo ? place[i - 1] : i + 1;
    });
    const cut = /* @__PURE__ */ __name((a, b) => {
      const part = rows.slice(a, b), P = /* @__PURE__ */ new Map();
      for (let i = 0; i < part.length; i += 50) for (const p of this.players(part.slice(i, i + 50).map((x) => x.tg))) P.set(p.key, p);
      return part.map((x, i) => {
        const p = P.get("u" + x.tg);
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
  async playerPage(key) {
    const tg = /^u\d+$/.test(key) ? Number(key.slice(1)) : 0, p = tg ? this.players([tg])[0] : null;
    if (!p) return { ok: false, error: "no_player" };
    const r = this.row(tg), q = qualOn(r) ? { ...this.qualOf(r), std: null, until: 0 } : null, S = this.achStats(tg), pts = {};
    if (S) {
      for (const a of achList(S, /* @__PURE__ */ new Map())) if (a.pt) pts[a.pt] = [a.have, a.goal];
    }
    return { ok: true, q, pts, player: { ...p, pt: this.patchesOf(tg) }, avg: this.avgOf(tg), hist: this.hist(tg).map((m) => m.cal ? { ...m, before: 0, after: Math.sign(m.after - m.before) } : m) };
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
    const own = rows.filter((x) => x.status === "own"), first = !rows.length;
    const drop = own.filter((x) => Number(x.idx) !== cur && !LEVEL_TEN.has(Number(x.idx)));
    const has = own.some((x) => Number(x.idx) === cur);
    if (!drop.length && (cur == null || has)) return { cur };
    let p = {};
    try {
      p = r.progress ? JSON.parse(String(r.progress)) : {};
    } catch {
      p = {};
    }
    const worn = typeof p.bEq === "number" ? p.bEq : -1;
    const now = Date.now();
    this.ctx.storage.transactionSync(() => {
      for (const x of drop) this.sql.exec("UPDATE items SET status = 'gone', done_at = ? WHERE id = ?", now, Number(x.id));
      if (cur != null && !has) {
        const old = rows.find((x) => Number(x.idx) === cur);
        if (old) this.sql.exec("UPDATE items SET status = 'own', done_at = NULL, at = ? WHERE id = ?", now, Number(old.id));
        else this.sql.exec("INSERT INTO items (tg_id, kind, idx, src, at) VALUES (?, 'banner', ?, '\u0423\u0440\u043E\u0432\u0435\u043D\u044C', ?)", tg, cur, now);
      }
      const wornGone = drop.some((x) => Number(x.idx) === worn);
      if (cur != null && (wornGone || first && worn < 0)) p.bEq = cur;
      else if (wornGone) p.bEq = -1;
      if (p.bEq !== worn) this.sql.exec("UPDATE players SET progress = ? WHERE tg_id = ?", JSON.stringify(p), tg);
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
      kd2: false,
      kd3: false,
      zen: false,
      mvp: 0,
      maps: 0,
      close: 0,
      clean: 0,
      day: 0,
      week: 0,
      night: 0,
      friends: 0,
      clan: false,
      party: 0,
      cap: 0,
      host: 0,
      cases: 0,
      lucky: false,
      daily: 0,
      spins: 0
    };
    const pun = Number(this.sql.exec("SELECT MAX(at) AS t FROM punishments WHERE tg_id = ? AND lifted_at IS NULL", tg).one().t ?? 0);
    const maps = /* @__PURE__ */ new Set(), perDay = /* @__PURE__ */ new Map();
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
      if (k >= 15 && k >= 2 * Math.max(1, d)) S.kd2 = true;
      if (k >= 20 && k >= 3 * Math.max(1, d)) S.kd3 = true;
      if (win && d === 0) S.zen = true;
      if (Number(x.at) > pun) S.clean++;
      const day = mskDayNo(t);
      perDay.set(day, (perDay.get(day) ?? 0) + 1);
      if (win && mskHour(t) < 6) S.night++;
      const mm = meta.get(Number(x.id));
      if (mm && Number(mm.host)) S.host++;
      if (win && mm && Number(mm.party)) S.party++;
      if (!win) return;
      if (x.map) {
        const sl = String(x.map).toLowerCase().replace(/\s+/g, "");
        if (sl) maps.add(sl);
      }
      let sc = null;
      try {
        sc = x.score ? JSON.parse(String(x.score)) : null;
      } catch {
        sc = null;
      }
      if (sc && sc.length === 2 && Math.min(sc[0], sc[1]) >= 11) S.close++;
      let roster = [], stats = {};
      try {
        roster = x.roster ? JSON.parse(String(x.roster)) : [];
        stats = x.stats ? JSON.parse(String(x.stats)) : {};
      } catch {
        roster = [];
      }
      const me = roster.find((p) => p.tg === tg);
      if (me && me.cap) S.cap++;
      const rounds = sc && sc.length === 2 ? sc[0] + sc[1] : 24, side = x.winner ? String(x.winner) : me?.side;
      const best = roster.filter((p) => p.side === side).map((p) => {
        const st2 = stats[p.key] || [0, 0, 0];
        return { tg: p.tg, k: st2[0], r: ratingOf(st2[0], st2[1], st2[2], rounds) };
      }).sort((a, b) => b.r - a.r || b.k - a.k)[0];
      if (best && best.tg === tg) S.mvp++;
    });
    S.maps = maps.size;
    S.day = Math.max(0, ...perDay.values());
    S.week = longestRun([...perDay.keys()].sort((a, b) => a - b));
    const one = /* @__PURE__ */ __name((q, ...a) => Number(this.sql.exec(q, ...a).one().n ?? 0), "one");
    S.friends = one("SELECT COUNT(*) AS n FROM friends WHERE a = ?", tg);
    S.clan = one("SELECT COUNT(*) AS n FROM clan_members WHERE tg_id = ?", tg) > 0;
    S.cases = one("SELECT COUNT(*) AS n FROM econ_log WHERE tg_id = ? AND kind = 'case'", tg);
    S.spins = one("SELECT COUNT(*) AS n FROM econ_log WHERE tg_id = ? AND kind = 'spin'", tg);
    const st = this.econState(tg);
    S.daily = one("SELECT COUNT(*) AS n FROM econ_log WHERE tg_id = ? AND kind = 'daily' AND detail LIKE '%\u0434\u0435\u043D\u044C 7'", tg) ? 7 : st && st.daily.claimed ? st.daily.n : st ? st.daily.n - 1 : 0;
    S.lucky = one("SELECT COUNT(*) AS n FROM once_keys WHERE k = ?", "achlg:" + tg) > 0 || this.sql.exec("SELECT kind, idx FROM items WHERE tg_id = ? AND src LIKE '\u041A\u0435\u0439\u0441%'", tg).toArray().some((it) => {
      const L = it.kind === "frame" ? C.frames : it.kind === "banner" ? C.banners : it.kind === "skin" ? C.skins : null;
      return !!L && L[Number(it.idx)]?.[1] === "legend";
    });
    return S;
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
    const seen = new Set(this.sql.exec("SELECT id FROM ach_seen WHERE tg_id = ?", tg).toArray().map((x) => String(x.id)));
    const fresh = A.list.filter((a) => (a.st === "ready" || a.st === "got") && !seen.has(a.id));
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
  async stats() {
    const one = /* @__PURE__ */ __name((q) => Number(this.sql.exec(q).one().n), "one");
    return {
      players: one("SELECT COUNT(*) AS n FROM players"),
      botUsers: one("SELECT COUNT(*) AS n FROM bot_users"),
      errors: one("SELECT COUNT(*) AS n FROM client_errors")
    };
  }
};
var ACH_IMG_V = 2;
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
    winner: r.winner ?? null,
    score: r.score ? JSON.parse(String(r.score)) : null,
    cancelled: !!Number(r.cancelled ?? 0),
    lg: r.lg === "q" ? "q" : ""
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
  broadcast: ["owner"],
  stats: ["owner", "admin"],
  promo: ["owner", "admin"],
  economy: ["owner", "admin"],
  settings: ["owner"]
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
      if (r.ok) {
        const text = newRole ? `\u0422\u0435\u0431\u0435 \u0432\u044B\u0434\u0430\u043D\u0430 \u0440\u043E\u043B\u044C ${ROLE_NAME[newRole]}` : "\u0422\u0432\u043E\u044F \u0440\u043E\u043B\u044C \u0432 \u043A\u043E\u043C\u0430\u043D\u0434\u0435 \u043F\u0440\u043E\u0435\u043A\u0442\u0430 \u0441\u043D\u044F\u0442\u0430";
        await h.notify(target, "role", text, newRole ? "\u0410\u0434\u043C\u0438\u043D-\u043F\u0430\u043D\u0435\u043B\u044C \u2014 \u0432 \u0440\u0430\u0437\u0434\u0435\u043B\u0435 \xAB\u0415\u0449\u0451\xBB." : "");
        ctx.waitUntil(logRole(env, h, target, newRole ? ROLE_NAME[newRole] : null, meAct));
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
      if (r.ok) ctx.waitUntil((async () => {
        await punishNotice(env, h, url.host, target, type, until, reason);
        await logPunish(env, h, r.p, meAct, r.warns);
        if (r.auto) {
          await punishNotice(env, h, url.host, target, "mm", r.auto.until, r.auto.reason);
          await logPunish(env, h, r.auto, SYSTEM_NICK);
        }
      })());
      return json(r);
    }
    case "admin/unpunish": {
      if (!can(role, "punish") || !body) return deny();
      const r = await h.unpunish(user.id, myNick, id(body.pid));
      if (r.ok) ctx.waitUntil(logUnpunish(env, h, r.p, meAct));
      if (r.ok && r.p.type !== "warn") {
        await h.notify(r.p.tg, "punish", `${PUNISH_NAME[r.p.type]} \u0441\u043D\u044F\u0442`, "\u041D\u0430\u043A\u0430\u0437\u0430\u043D\u0438\u0435 \u0441\u043D\u044F\u0442\u043E \u0434\u043E\u0441\u0440\u043E\u0447\u043D\u043E.");
        ctx.waitUntil(dm(env.BOT_TOKEN, url.host, r.p.tg, `<blockquote>${em("yes")} <b>\u041D\u0410\u041A\u0410\u0417\u0410\u041D\u0418\u0415 \u0421\u041D\u042F\u0422\u041E</b></blockquote>
${esc(PUNISH_NAME[r.p.type])} \u0441\u043D\u044F\u0442 \u0434\u043E\u0441\u0440\u043E\u0447\u043D\u043E. \u0423\u0434\u0430\u0447\u043D\u043E\u0439 \u0438\u0433\u0440\u044B!`, { text: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch", icon: "game" }));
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
      if (r.ok) {
        const name = STATUS_NAME[st], till = r.until ? "\u0434\u043E " + msk(r.until) : "\u043D\u0430\u0432\u0441\u0435\u0433\u0434\u0430";
        const title = days ? `\u0422\u0435\u0431\u0435 \u0432\u044B\u0434\u0430\u043D \u0441\u0442\u0430\u0442\u0443\u0441 ${name}` : `\u0421\u0442\u0430\u0442\u0443\u0441 ${name} \u0441\u043D\u044F\u0442`, more = days ? badge ? st === "v" ? "\u0421\u0438\u043D\u044F\u044F \u0433\u0430\u043B\u043E\u0447\u043A\u0430: \u0442\u0432\u043E\u0439 \u0430\u043A\u043A\u0430\u0443\u043D\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u0435\u043D." : "\u0417\u043D\u0430\u0447\u043E\u043A \u0432\u0435\u0434\u0451\u0442 \u043D\u0430 \u0442\u0432\u043E\u0439 \u043A\u0430\u043D\u0430\u043B." : st === "f" ? "\u041D\u0430\u0432\u0441\u0435\u0433\u0434\u0430. \u0412\u043C\u0435\u0441\u0442\u0435 \u0441 \u043D\u0438\u043C \u043E\u0442\u043A\u0440\u044B\u0442\u0430 QUAL." : "\u0414\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 " + till + "." : "";
        await h.notify(target, "role", title, more);
        ctx.waitUntil(logStatus(env, h, target, name, !!days, till, meAct));
        if (env.BOT_TOKEN) ctx.waitUntil(dm(env.BOT_TOKEN, url.host, target, days ? `<blockquote>${em("trophy")} <b>\u041D\u041E\u0412\u042B\u0419 \u0421\u0422\u0410\u0422\u0423\u0421: ${name.toUpperCase()}</b></blockquote>
${esc(more)} ${badge ? "\u0417\u043D\u0430\u0447\u043E\u043A \u0443\u0436\u0435 \u0441\u0442\u043E\u0438\u0442 \u0440\u044F\u0434\u043E\u043C \u0441 \u0442\u0432\u043E\u0438\u043C \u043D\u0438\u043A\u043E\u043C." : st === "p" ? "\u041A\u043E\u0440\u043E\u043D\u0430 \u0443\u0436\u0435 \u0441\u0442\u043E\u0438\u0442 \u0440\u044F\u0434\u043E\u043C \u0441 \u0442\u0432\u043E\u0438\u043C \u043D\u0438\u043A\u043E\u043C." : "\u041F\u043B\u0430\u0448\u043A\u0430 \u0443\u0436\u0435 \u0441\u0442\u043E\u0438\u0442 \u0432 \u0442\u0432\u043E\u0451\u043C \u043F\u0440\u043E\u0444\u0438\u043B\u0435."}` : `${em("shield")} <b>${esc(title)}</b>`, { text: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u0440\u043E\u0444\u0438\u043B\u044C", icon: "game" }));
      }
      return json(r);
    }
    case "admin/elo": {
      if (!can(role, "elo") || !body) return deny();
      const target = id(body.id), elo2 = Math.round(Number(body.elo)), reason = String(body.reason || "").trim().slice(0, 200);
      if (!target || !Number.isFinite(elo2) || elo2 < 100 || elo2 > 5e3) return json({ ok: false, error: "bad_elo" });
      if (reason.length < 3) return json({ ok: false, error: "bad_reason" });
      const r = await h.setElo(user.id, myNick, target, elo2, reason);
      if (r.ok) {
        await h.notify(target, "elo", `ELO \u0438\u0437\u043C\u0435\u043D\u0451\u043D: ${r.before} \u2192 ${elo2}`, `\u041F\u0440\u0438\u0447\u0438\u043D\u0430: ${reason}`);
        ctx.waitUntil(logElo(env, h, target, r.before, elo2, reason, meAct));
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
        ctx.waitUntil(dm(env.BOT_TOKEN, url.host, target, `<blockquote>${em("rocket")} <b>\u041F\u041E\u0414\u0410\u0420\u041E\u041A \u041E\u0422 \u0410\u0414\u041C\u0418\u041D\u0418\u0421\u0422\u0420\u0410\u0426\u0418\u0418</b></blockquote>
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
    case "admin/broadcast": {
      if (!can(role, "broadcast") || !body) return deny();
      const text = String(body.text || "").trim().slice(0, 2e3);
      if (text.length < 5) return json({ ok: false, error: "empty" });
      const ids = await h.botUserIds();
      await h.logAction(user.id, myNick, "broadcast", null, `${ids.length} \u043F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u0435\u0439 \xB7 ${text.slice(0, 120)}`);
      ctx.waitUntil(logBroadcast(env, h, meAct, ids.length, text));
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
var ncText = /* @__PURE__ */ __name((id) => ncById(id)?.name ?? id, "ncText");

// src/matchreg.ts
var esc3 = /* @__PURE__ */ __name((s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]), "esc");
var OCR_MODEL = "@cf/qwen/qwen3.8-27b";
function nameOf(u) {
  return u.username ? "@" + u.username : [u.first_name, u.last_name].filter(Boolean).join(" ") || String(u.id);
}
__name(nameOf, "nameOf");
function captionOf2(m) {
  let tail = "";
  if (m.status === "done") tail = `

\u2705 \u0417\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043B: <b>${esc3(m.takerName)}</b>`;
  else if (m.status !== "new") tail = `

\u{1F64B} \u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u0443\u0435\u0442: <b>${esc3(m.takerName)}</b>`;
  return m.caption + tail;
}
__name(captionOf2, "captionOf");
function buttonsOf(m) {
  if (m.status === "new") return { inline_keyboard: [[{ text: "\u{1F64B} \u0411\u0435\u0440\u0443", callback_data: "take:" + m.id }]] };
  if (m.status === "done") return { inline_keyboard: [[{ text: "\u21A9\uFE0F \u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044E", callback_data: "undo:" + m.id }]] };
  return { inline_keyboard: [[{ text: "\u{1F4DD} \u0417\u0430\u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u0442\u044C", callback_data: "reg:" + m.id }], [{ text: "\u21A9\uFE0F \u041E\u0442\u043A\u0430\u0437\u0430\u0442\u044C\u0441\u044F", callback_data: "rel:" + m.id }]] };
}
__name(buttonsOf, "buttonsOf");
async function refreshPhoto(token, m) {
  await botApi(token, "editMessageCaption", { chat_id: m.chat, message_id: m.msg, caption: captionOf2(m), parse_mode: "HTML", reply_markup: buttonsOf(m) });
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
async function isOwner(token, chat2, userId) {
  const r = await botApi(token, "getChatMember", { chat_id: chat2, user_id: userId });
  return !!r.ok && r.result.status === "creator";
}
__name(isOwner, "isOwner");
async function onCallback(env, h, cb) {
  const token = env.BOT_TOKEN;
  const answer = /* @__PURE__ */ __name((text, alert = false) => botApi(token, "answerCallbackQuery", { callback_query_id: cb.id, text, show_alert: alert }), "answer");
  const [act, idStr, arg] = String(cb.data || "").split(":");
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
  const allowed = m.taker === cb.from.id || await isOwner(token, m.chat, cb.from.id);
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
    await answer("\u0422\u044B \u043E\u0442\u043A\u0430\u0437\u0430\u043B\u0441\u044F \u043E\u0442 \u0438\u0433\u0440\u044B");
    await refreshPhoto(token, t);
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
    const posted = await staffTopic(h, "shots") ? await postShot(env, h, done, changes) : false;
    if (posted) {
      const del = await botApi(token, "deleteForumTopic", { chat_id: m.chat, message_thread_id: m.topic });
      if (!del.ok) {
        console.warn("deleteForumTopic", del.description);
        await botApi(token, "editMessageText", { chat_id: m.chat, message_id: cb.message?.message_id, parse_mode: "HTML", text: doneText(done, changes) + "\n\n\u{1F4F8} \u041C\u0430\u0442\u0447 \u0432 \u0441\u0442\u0430\u0444\u0444-\u0433\u0440\u0443\u043F\u043F\u0435 (\xAB\u0421\u043A\u0440\u0438\u043D\u044B \u043C\u0430\u0442\u0447\u0435\u0439\xBB). \u0412\u0435\u0442\u043A\u0443 \u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0443\u0434\u0430\u043B\u0438\u0442\u044C: \u0434\u0430\u0439 \u0431\u043E\u0442\u0443 \u043F\u0440\u0430\u0432\u043E \xAB\u0423\u0434\u0430\u043B\u044F\u0442\u044C \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F\xBB." });
        await botApi(token, "editMessageCaption", { chat_id: m.chat, message_id: m.msg, caption: captionOf2(done), parse_mode: "HTML" });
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
    for (const b of back) {
      await botApi(token, "sendMessage", { chat_id: b.tg, parse_mode: "HTML", text: `\u21A9\uFE0F \u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F \u043C\u0430\u0442\u0447\u0430 <b>#${id}</b> \u043E\u0442\u043C\u0435\u043D\u0435\u043D\u0430 \u043C\u043E\u0434\u0435\u0440\u0430\u0442\u043E\u0440\u043E\u043C. ELO \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0451\u043D (${b.delta > 0 ? "\u2212" + b.delta : "+" + -b.delta}).` });
    }
    return;
  }
  await answer("?");
}
__name(onCallback, "onCallback");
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
  const num = /* @__PURE__ */ __name((v) => {
    const n = Math.round(Number(v));
    return Number.isFinite(n) && n >= 0 && n < 200 ? n : -1;
  }, "num");
  const rows = players.map((p) => p).map((p) => ({ name: String(p.name ?? ""), k: num(p.k), a: num(p.a), d: num(p.d) })).filter((p) => p.name && p.k >= 0 && p.a >= 0 && p.d >= 0);
  const sc = raw?.score;
  const score = Array.isArray(sc) && sc.length === 2 ? sc.map((v) => num(v)) : null;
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
  let score = null;
  for (const line of text.split("\n")) {
    const sc = /^\s*сч[её]т\D*?(\d{1,2})\D+(\d{1,2})\s*$/i.exec(line);
    if (sc) {
      const a = Number(sc[1]), b = Number(sc[2]);
      score = [Math.max(a, b), Math.min(a, b)];
      continue;
    }
    const r = /\[([^\]\s]+)\]\s*(\d{1,3})\s+(\d{1,3})\s+(\d{1,3})\s*$/.exec(line.trim());
    if (r) stats[r[1]] = [Number(r[2]), Number(r[3]), Number(r[4])];
  }
  const missing = roster.filter((p) => !stats[p.key]).map((p) => p.nick);
  for (const k of Object.keys(stats)) if (!roster.some((p) => p.key === k)) delete stats[k];
  return { stats, missing, score };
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
  const { stats, missing, score } = parseStats(msg.text, m.roster);
  if (missing.length) {
    await reply(`\u26A0\uFE0F \u041D\u0435 \u0432\u0438\u0436\u0443 \u0446\u0438\u0444\u0440 \u0443: <b>${missing.map(esc3).join(", ")}</b>.
\u0423 \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0438\u0433\u0440\u043E\u043A\u0430 \u0432 \u043A\u043E\u043D\u0446\u0435 \u0441\u0442\u0440\u043E\u043A\u0438 \u0434\u043E\u043B\u0436\u043D\u043E \u0431\u044B\u0442\u044C \u0442\u0440\u0438 \u0447\u0438\u0441\u043B\u0430: <b>K A D</b>, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 <code>[123456] 12 3 8</code>.`);
    return true;
  }
  const t = await h.matchUpdate(m.id, ["reg", "side", "confirm"], { status: "side", stats, score, winner: null });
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
  const rating = await h.ratingOf(ids, m.lg);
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
    return `${esc3(p.nick)} \xB7 ${s.join("/")} \xB7 ${tail}`;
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
async function notifyPlayers(h, m, changes) {
  const dms = [];
  const ids = changes.map((c) => Number(c.key));
  const rating = await h.ratingOf(ids, m.lg);
  const coins = await h.matchCoinsOf(m.id), std = m.lg === "q" ? await h.qualStds(ids) : {};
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
      `K/A/D ${s.join("/")}` + (c.calib ? "" : ` \xB7 ELO ${c.delta > 0 ? "+" : ""}${c.delta}`)
    );
    if (!(await h.prefsOf(Number(c.key))).ntfResult) continue;
    dms.push({
      tg: Number(c.key),
      text: `${c.win ? "\u{1F3C6} <b>\u041F\u043E\u0431\u0435\u0434\u0430</b>" : "\u{1F480} <b>\u041F\u043E\u0440\u0430\u0436\u0435\u043D\u0438\u0435</b>"} \xB7 \u043C\u0430\u0442\u0447 #${m.id}${m.map ? " \xB7 " + esc3(m.map) : ""}
K/A/D: <b>${s.join("/")}</b>
` + (coins[Number(c.key)]?.n ? `\u{1FA99} +<b>${coins[Number(c.key)].n}</b> Clutch Coins${coins[Number(c.key)].prem ? " (Premium \xD72)" : ""}
` : "") + (c.calib ? "" : `ELO${m.lg === "q" ? " QUAL" : ""}: ${c.before} \u2192 <b>${c.after}</b> (${sign(c.delta)})
`) + tail + (std[c.key] ? `
\u{1F396} \u0421\u0442\u0430\u043D\u0434\u0430\u0440\u0442 QUAL: <b>${std[c.key].games}/${std[c.key].need}</b> \u0438\u0433\u0440 \xB7 \u0440\u0435\u0439\u0442\u0438\u043D\u0433 <b>${std[c.key].rate.toFixed(2)}</b> (\u043D\u0443\u0436\u043D\u043E \u043E\u0442 ${std[c.key].min.toFixed(2)})` : "")
    });
  }
  return dms;
}
__name(notifyPlayers, "notifyPlayers");
async function senderOf(h, m) {
  const ids = await h.matchReporters(m.id);
  const b = ids.length ? (await h.brief([ids[0]]))[ids[0]] : null;
  return b ? who(b.nick, ids[0], b.user) : "\u2014";
}
__name(senderOf, "senderOf");
async function postShot(env, h, m, changes) {
  const elo2 = {};
  for (const c of changes) elo2[c.key] = { after: c.after, delta: c.delta, calib: c.calib };
  const caption = shotCaption(m, await senderOf(h, m), elo2);
  const markup = { inline_keyboard: [[{ text: "\u21A9\uFE0F \u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044E", callback_data: "su:" + m.id }]] };
  const r = m.fileId ? await staffPhoto(env, h, "shots", m.fileId, caption, markup) : await staffSend(env, h, "shots", caption, markup);
  if (r) await h.setSetting("shot_msg:" + m.id, `${r.chat}:${r.msg}`);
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
    for (const b of back) {
      await botApi(token, "sendMessage", { chat_id: b.tg, parse_mode: "HTML", text: `\u21A9\uFE0F \u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F \u043C\u0430\u0442\u0447\u0430 <b>#${m.id}</b> \u043E\u0442\u043C\u0435\u043D\u0435\u043D\u0430 \u043C\u043E\u0434\u0435\u0440\u0430\u0442\u043E\u0440\u043E\u043C. ELO \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0451\u043D (${b.delta > 0 ? "\u2212" + b.delta : "+" + -b.delta}).` });
    }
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

// src/worker.ts
var MAX_BODY = 3e5;
var SUB_CHATS = ["@clutchfaceit", "@clutchhubwx"];
async function subsOf(env, userId) {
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
  if ((route.startsWith("av/") || route.startsWith("cimg/")) && req.method === "GET") {
    const k = route.slice(route.indexOf("/") + 1);
    const data = route.startsWith("cimg/") ? /^[0-9a-f]{24}$/.test(k) ? await hub(env).chatImgGet(k) : null : /^c\d+$/.test(k) ? await hub(env).clanAvatar(Number(k.slice(1))) : await hub(env).avatarOf(k);
    const m = data && /^data:(image\/[a-z]+);base64,(.+)$/.exec(data);
    if (!m) return new Response("no avatar", { status: 404 });
    const bin = Uint8Array.from(atob(m[2]), (c) => c.charCodeAt(0));
    return new Response(bin, { headers: { "Content-Type": m[1], "Cache-Control": "public, max-age=300" } });
  }
  if (!env.BOT_TOKEN) return json2({ ok: false, error: "no_token" }, 503);
  if (route === "live") {
    if (req.headers.get("Upgrade") !== "websocket") return json2({ ok: false, error: "websocket" }, 426);
    const u = await checkInitData(url.searchParams.get("init") || "", env.BOT_TOKEN);
    if (!u) return new Response("auth", { status: 401 });
    const pun2 = await hub(env).activePunish(u.id);
    if (pun2.ban) return new Response("banned", { status: 403 });
    const fwd = new Request(req.url, { headers: { Upgrade: "websocket", "X-Live-User": String(u.id), "X-Live-Host": url.host } });
    return hub(env).fetch(fwd);
  }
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
  if (route === "top" && req.method === "GET") return json2({ ok: true, ...await h.top(user.id, url.searchParams.get("lg") === "q" ? "q" : "") });
  if (route === "player" && req.method === "GET") return json2(await h.playerPage(url.searchParams.get("key") || ""));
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
  const pun = await h.activePunish(user.id);
  if (pun.ban && !["ticket", "notifs/read", "prefs"].includes(route)) return json2({ ok: false, error: "banned" }, 403);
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
    case "avatar":
      return json2(await h.setAvatar(user, body.av));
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
    case "clan/set":
      return json2(await h.clanSet(user, body));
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
    // Matches live only on the server now; old app versions that simulated them have to be reopened.
    case "match/new":
    case "match/start":
    case "notify/match":
      return json2({ ok: false, error: "old_app" });
    case "match/report": {
      const r = await h.matchReport(user.id, String(body.k ?? "").slice(0, 24), String(body.reason ?? ""), String(body.text ?? "").replace(/\s+/g, " ").trim().slice(0, 300));
      if (r.ok) ctx.waitUntil(supportAlert(env, h, r.id, "player", r.text, user));
      return json2(r);
    }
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
  if (!["coin", "frame", "banner", "skin"].includes(drop[0])) return;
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
  const r = await staffSend(env, h, "payouts", html, { inline_keyboard: [[{ text: "\u2705 \u0412\u044B\u0434\u0430\u043D\u043E", callback_data: `po:ok:${it.id}` }, { text: "\u274C \u041E\u0442\u043A\u043B\u043E\u043D\u0438\u0442\u044C", callback_data: `po:no:${it.id}` }]] });
  if (r) await h.econPayMsg(it.id, r.chat, r.msg);
  else await botApi(env.BOT_TOKEN, "sendMessage", { chat_id: user.id, text: "\u0417\u0430\u044F\u0432\u043A\u0430 \u043D\u0430 \u0432\u044B\u0432\u043E\u0434 \u043F\u0440\u0438\u043D\u044F\u0442\u0430. \u0410\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F \u0441\u0432\u044F\u0436\u0435\u0442\u0441\u044F \u0441 \u0442\u043E\u0431\u043E\u0439 \u0432 Telegram." });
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
  const live = await h.liveRoster(id), old = live ? null : await h.matchGet(id);
  if (live ? ![...live.ct, ...live.t].some((p) => p.tg === user.id) : !old || !old.roster.some((p) => p.tg === user.id)) return { ok: false, error: "bad_match", text: "\u041C\u0430\u0442\u0447 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D \u0438\u043B\u0438 \u0443\u0436\u0435 \u0437\u0430\u043A\u0440\u044B\u0442" };
  if (await h.isOnce("mcancel:" + id)) return { ok: false, error: "cancelled", text: "\u0418\u0433\u0440\u043E\u043A\u0438 \u043E\u0442\u043C\u0435\u043D\u0438\u043B\u0438 \u044D\u0442\u043E\u0442 \u043C\u0430\u0442\u0447" };
  if (!await h.reportOnce(id, user.id)) return { ok: false, error: "already" };
  const roster = [];
  let demo = 0;
  if (live) for (const [sd, list] of [["ct", live.ct], ["t", live.t]])
    for (const p of list) roster.push(p.tg ? { key: String(p.tg), tg: p.tg, nick: p.nick, side: sd, cap: p.cap } : { key: "d" + ++demo, tg: null, nick: p.nick, side: sd, cap: p.cap, elo: p.elo });
  const line = /* @__PURE__ */ __name((p) => `${p.cap ? "\u{1F451} " : ""}${p.tg ? `<b>${esc(p.nick)}</b> \u2014 [<code>${p.tg}</code>]` : `${esc(p.nick)} \u2014 [\u0434\u0435\u043C\u043E-\u0438\u0433\u0440\u043E\u043A]`}`, "line");
  const map = live ? live.map : old.map;
  const lg = live ? live.lg : old.lg, title = `\u041C\u0430\u0442\u0447 #${id} \xB7 ${leagueName(lg)}`;
  const caption = `<b>${demo ? "[\u0422\u0415\u0421\u0422] " : ""}${esc(title)}</b>
\u041A\u0430\u0440\u0442\u0430: <b>${esc(map || "\u2014")}</b>

\u{1F535} <b>CT</b> (\u043D\u0430\u0447\u0438\u043D\u0430\u043B\u0438 \u0437\u0430 \u0441\u043F\u0435\u0446\u043D\u0430\u0437)
${roster.filter((p) => p.side === "ct").map(line).join("\n")}

\u{1F534} <b>T</b> (\u043D\u0430\u0447\u0438\u043D\u0430\u043B\u0438 \u0437\u0430 \u0430\u0442\u0430\u043A\u0443)
${roster.filter((p) => p.side === "t").map(line).join("\n")}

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
      caption: `\u{1F4F8} \u0415\u0449\u0451 \u0441\u043A\u0440\u0438\u043D \u043E\u0442 <b>${esc(me.nick)}</b> [<code>${user.id}</code>] \xB7 WalkerX ID <code>${esc(me.gid)}</code>
\u0421\u0432\u0435\u0440\u044C \u0441 \u043F\u0435\u0440\u0432\u044B\u043C \u0441\u043A\u0440\u0438\u043D\u043E\u043C. \u0411\u043E\u0442 \u0447\u0438\u0442\u0430\u0435\u0442 \u043F\u0435\u0440\u0432\u044B\u0439 \u2014 \u0435\u0441\u043B\u0438 \u044D\u0442\u043E\u0442 \u043B\u0443\u0447\u0448\u0435, \u043D\u0430\u0436\u043C\u0438 \u043A\u043D\u043E\u043F\u043A\u0443 \u043D\u0438\u0436\u0435.`
    }, file);
    if (!more.ok) {
      await h.reportUndo(id, user.id);
      return { ok: false, error: "tg", text: "\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0441\u043A\u0440\u0438\u043D \u043C\u043E\u0434\u0435\u0440\u0430\u0442\u043E\u0440\u0430\u043C" };
    }
    const ph = (more.result.photo || []).reduce((x, p) => !x || p.width > x.width ? p : x, null);
    if (ph) {
      const n = await h.shotAdd(id, user.id, ph.file_id);
      await botApi(token, "editMessageReplyMarkup", { chat_id: known.chat, message_id: more.result.message_id, reply_markup: { inline_keyboard: [[{ text: "\u{1F916} \u0427\u0438\u0442\u0430\u0442\u044C \u044D\u0442\u043E\u0442 \u0441\u043A\u0440\u0438\u043D", callback_data: `shot:${id}:${n}` }]] } });
    }
    if (live) await h.liveSent(id, user.id);
    return { ok: true };
  }
  const topic = await botApi(token, "createForumTopic", { chat_id: chat2, name: title.slice(0, 128), icon_color: 16478047 });
  if (!topic.ok) {
    await h.reportUndo(id, user.id);
    await h.onceDel("mtopic:" + id);
    console.error("createForumTopic", topic.description);
    return { ok: false, error: "tg", text: "\u0411\u043E\u0442 \u043D\u0435 \u0441\u043C\u043E\u0433 \u0441\u043E\u0437\u0434\u0430\u0442\u044C \u0432\u0435\u0442\u043A\u0443: \u043F\u0440\u043E\u0432\u0435\u0440\u044C, \u0447\u0442\u043E \u043E\u043D \u0430\u0434\u043C\u0438\u043D \u0441 \u043F\u0440\u0430\u0432\u043E\u043C \xAB\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0442\u0435\u043C\u0430\u043C\u0438\xBB" };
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
  const big = photos.reduce((x, p) => !x || p.width > x.width ? p : x, null);
  await h.matchCreate({ id, chat: chat2, topic: thread, msg: sent.result.message_id, caption, roster, map, lg, fileId: big ? big.file_id : null });
  if (live) await h.liveSent(id, user.id);
  const skips = await h.liveSkips(id);
  if (skips.length) await botApi(token, "sendMessage", { chat_id: chat2, message_thread_id: thread, parse_mode: "HTML", text: "\u{1F6AA} \u0412\u044B\u0448\u043B\u0438 \u0438\u0437 \u043C\u0430\u0442\u0447\u0430 \u0431\u0435\u0437 \u0441\u043A\u0440\u0438\u043D\u0430: " + skips.map((p) => `<b>${esc(p.nick)}</b> [<code>${p.tg}</code>]`).join(", ") });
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
  const head2 = /* @__PURE__ */ __name((n) => `<blockquote>${em("wave")} \u041F\u0440\u0438\u0432\u0435\u0442, <b>${esc(n)}</b></blockquote>
`, "head");
  if (!profile) {
    return {
      text: head2(name) + `\u0414\u043B\u044F \u043D\u0430\u0447\u0430\u043B\u0430 \u0442\u0435\u0431\u0435 \u043D\u0443\u0436\u043D\u043E \u043F\u0440\u043E\u0439\u0442\u0438 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044E: \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u043F\u0440\u0430\u0432\u0438\u043B\u0430 \u0438 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u0442\u044C \u0441\u0432\u043E\u0439 WalkerX ID.

\u0416\u043C\u0438 \u043A\u043D\u043E\u043F\u043A\u0443 \u043D\u0438\u0436\u0435 ${em("down")}`,
      button: "\u041F\u0440\u043E\u0439\u0442\u0438 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044E",
      icon: E.shield[0]
    };
  }
  return {
    text: head2(profile.nick) + ((profile.played ?? 0) < CALIB_MATCHES ? `${em("target")} \u041A\u0430\u043B\u0438\u0431\u0440\u043E\u0432\u043A\u0430 <b>${profile.played ?? 0}/${CALIB_MATCHES}</b> \u2014 \u0441\u044B\u0433\u0440\u0430\u0439 ${CALIB_MATCHES} \u043C\u0430\u0442\u0447\u0435\u0439, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u0438 ELO.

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
    const plain4 = text.replace(/<tg-emoji emoji-id="\d+">([^<]*)<\/tg-emoji>/g, "$1");
    await botApi(token, "sendMessage", { ...body, text: plain4, reply_markup: { inline_keyboard: [[{ text: button, web_app: { url: appUrl2(url) } }]] } });
  }
}
__name(sendWelcome, "sendWelcome");
async function handleWebhook(req, env, url, ctx) {
  if (req.method !== "POST" || !env.BOT_TOKEN) return new Response("no", { status: 404 });
  if (req.headers.get("X-Telegram-Bot-Api-Secret-Token") !== await webhookSecret(env.BOT_TOKEN))
    return new Response("forbidden", { status: 403 });
  const upd = await readJson(req);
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
      if (text.startsWith("/start") || text.startsWith("/play") || text.startsWith("/help") || !text.startsWith("/"))
        await sendWelcome(env, url, msg.chat.id, from);
    })());
  }
  return new Response("ok");
}
__name(handleWebhook, "handleWebhook");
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
  const text = r.ok ? `<blockquote>${em("rocket")} <b>\u041F\u0420\u041E\u041C\u041E\u041A\u041E\u0414 \u0410\u041A\u0422\u0418\u0412\u0418\u0420\u041E\u0412\u0410\u041D</b></blockquote>
\u041A\u043E\u0434 <code>${esc(r.code)}</code>

${r.text.map((t) => "\u{1F381} " + esc(t)).join("\n")}

${em("right")} \u0412\u0441\u0451 \u0443\u0436\u0435 \u043D\u0430 \u0442\u0432\u043E\u0451\u043C \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0435.` : `<blockquote>${em("no")} <b>\u041F\u0420\u041E\u041C\u041E\u041A\u041E\u0414 \u041D\u0415 \u0421\u0420\u0410\u0411\u041E\u0422\u0410\u041B</b></blockquote>
${esc(PROMO_ERR[r.error] || "\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C, \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437")}`;
  await dm(token, url.host, from.id, text, { text: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch", icon: "game" });
  if (r.ok) await logPromoUse(env, h, from.id, r.code, r.text, r.used, r.max, "\u0441\u0441\u044B\u043B\u043A\u0430 \u0432 \u0431\u043E\u0442\u0435");
}
__name(promoFromBot, "promoFromBot");
async function sendEmojiIds(env, chat2, text, emojis, sticker) {
  const lines = [];
  if (sticker) {
    if (sticker.custom_emoji_id) lines.push(`<tg-emoji emoji-id="${sticker.custom_emoji_id}">${esc(sticker.emoji || "\u2B50")}</tg-emoji> <code>${sticker.custom_emoji_id}</code>`);
    else lines.push(`\u042D\u0442\u043E \u043E\u0431\u044B\u0447\u043D\u044B\u0439 \u0441\u0442\u0438\u043A\u0435\u0440${sticker.set_name ? ` (\u043D\u0430\u0431\u043E\u0440 <code>${esc(sticker.set_name)}</code>)` : ""}. ID \u0435\u0441\u0442\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u0443 \u044D\u043C\u043E\u0434\u0437\u0438 \u0438\u0437 \u043D\u0430\u0431\u043E\u0440\u0430 \u044D\u043C\u043E\u0434\u0437\u0438 \u2014 \u043F\u0440\u0438\u0448\u043B\u0438 \u0441\u0430\u043C \u044D\u043C\u043E\u0434\u0437\u0438 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435\u043C.`);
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
  const who2 = await botApi(token, "getChatMember", { chat_id: chat2, user_id: m.from.id });
  if (!who2.ok || !["creator", "administrator"].includes(who2.result.status)) {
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
  const rights = me.ok ? await botApi(token, "getChatMember", { chat_id: chat2, user_id: me.result.id }) : null;
  if (!rights || !rights.ok || rights.result.status !== "administrator" || !rights.result.can_manage_topics) {
    await reply("\u0421\u0434\u0435\u043B\u0430\u0439 \u0431\u043E\u0442\u0430 \u0430\u0434\u043C\u0438\u043D\u043E\u043C \u0441 \u043F\u0440\u0430\u0432\u043E\u043C \xAB\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0442\u0435\u043C\u0430\u043C\u0438\xBB, \u043F\u043E\u0442\u043E\u043C \u0441\u043D\u043E\u0432\u0430 \u043D\u0430\u043F\u0438\u0448\u0438 /bind.");
    return;
  }
  await hub(env).setSetting("games_chat", String(chat2));
  await reply(`\u2705 \u0411\u0435\u0441\u0435\u0434\u0430 <b>${esc(m.chat.title || "")}</b> \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D\u0430. \u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B \u043C\u0430\u0442\u0447\u0435\u0439 \u0431\u0443\u0434\u0443\u0442 \u043F\u0440\u0438\u0445\u043E\u0434\u0438\u0442\u044C \u0441\u044E\u0434\u0430 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u043C\u0438 \u0432\u0435\u0442\u043A\u0430\u043C\u0438.`);
}
__name(groupCommand, "groupCommand");
function page2(title, body) {
  return new Response(
    `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><body style="margin:0;padding:24px;background:#0B0B0C;color:#fff;font:16px/1.5 system-ui,sans-serif"><h2 style="color:#FF5500;margin-top:0">${title}</h2>${body}</body>`,
    { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } }
  );
}
__name(page2, "page");
async function handleSetup(env, url) {
  if (!env.BOT_TOKEN)
    return page2("\u0422\u043E\u043A\u0435\u043D \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D", "<p>\u0414\u043E\u0431\u0430\u0432\u044C \u0441\u0435\u043A\u0440\u0435\u0442 <b>BOT_TOKEN</b> \u0432 Cloudflare: Worker \u2192 Settings \u2192 Variables and Secrets \u2192 Add \u2192 \u0442\u0438\u043F Secret. \u041F\u043E\u0442\u043E\u043C \u043E\u0442\u043A\u0440\u043E\u0439 \u044D\u0442\u0443 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0441\u043D\u043E\u0432\u0430.</p>");
  const token = env.BOT_TOKEN;
  const app = appUrl2(url);
  const me = await botApi(token, "getMe", {});
  if (!me.ok) {
    if ((me.description || "").startsWith("network"))
      return page2("Telegram \u043D\u0435 \u043E\u0442\u0432\u0435\u0442\u0438\u043B", "<p>\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u0432\u044F\u0437\u0430\u0442\u044C\u0441\u044F \u0441 Telegram. \u041E\u0431\u043D\u043E\u0432\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0447\u0435\u0440\u0435\u0437 \u043C\u0438\u043D\u0443\u0442\u0443.</p>");
    return page2("\u0422\u043E\u043A\u0435\u043D \u043D\u0435 \u043F\u043E\u0434\u043E\u0448\u0451\u043B", `<p>Telegram \u043E\u0442\u0432\u0435\u0442\u0438\u043B: ${esc(me.description || "?")}. \u041F\u0440\u043E\u0432\u0435\u0440\u044C BOT_TOKEN \u0432 Cloudflare.</p>`);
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
    commands: [{ command: "start", description: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C Clutch Faceit" }]
  })]);
  const stats = await hub(env).stats();
  const rows = steps.map(([n, r]) => `<li>${r.ok ? "\u2705" : "\u274C"} ${n}${r.ok ? "" : " \u2014 " + esc(r.description || "?")}</li>`).join("");
  const bot = esc(me.result.username);
  return page2("\u0411\u043E\u0442 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0451\u043D", `<p>\u0411\u043E\u0442 <b>@${bot}</b> \u0442\u0435\u043F\u0435\u0440\u044C \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u0447\u0435\u0440\u0435\u0437 <b>${esc(url.host)}</b>.</p><ul>${rows}</ul><p>\u041C\u0438\u043D\u0438\u0430\u043F\u043F: <a style="color:#FF7A33" href="${esc(app)}">${esc(app)}</a></p><p>\u0418\u0433\u0440\u043E\u043A\u043E\u0432: ${stats.players} \xB7 \u043F\u0438\u0441\u0430\u043B\u0438 \u0431\u043E\u0442\u0443: ${stats.botUsers}</p><p><a style="color:#FF7A33" href="https://t.me/${bot}">\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0431\u043E\u0442\u0430</a></p>`);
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
  },
  // Cron 21:00 UTC (00:00 МСК): reports for the staff group.
  async scheduled(ev, env, ctx) {
    ctx.waitUntil(onCron(env, hub(env), ev.scheduledTime).catch((e) => console.error("cron failed", e)));
  }
};
export {
  Hub,
  PROMO_ERR,
  worker_default as default,
  welcomeText
};
//# sourceMappingURL=worker.js.map
