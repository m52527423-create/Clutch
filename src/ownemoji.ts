// The project's own animated emoji (design/emoji → /card/emoji/*.tgs). The owner sends /emoji to the bot: it makes the pack
// t.me/addemoji/clutch_by_<bot>, keeps the ids in the setting «emoji_own», and from then on every message of the bot uses them.
// No imports here: telegram.ts dresses each outgoing text, botui.ts asks for single ids.

/** key in botui.ts E, file (.tgs, the levels are .webm), the plain emoji it stands for, other plain emoji of the same meaning in our texts,
 *  «quiet» = used only where the code asks for it by its key, never put in place of a plain emoji. Every char here must be unique. */
export const PACK: [key: string, file: string, char: string, also?: string[], quiet?: boolean][] = [
  ['logo', '01_logo', '⚡', , true], ['coin', '02_coin', '🪙', ['💰', '💵']], ['fire', '03_fire', '🔥'], ['game', '04_gamepad', '🎮'], ['swords', '05_swords', '⚔️'],
  ['target', '06_target', '🎯'], ['trophy', '07_trophy', '🏆'], ['shield', '08_shield', '🛡'], ['timer', '09_timer', '⏱', ['⏰', '🕒', '🕐']], ['rocket', '10_rocket', '🚀'],
  ['warn', '11_warn', '⚠️', ['‼️', '❗']], ['ban', '12_ban', '🔨'], ['mega', '13_megaphone', '📢', ['📣']], ['gift', '14_gift', '🎁'], ['case', '15_case', '💼', ['📦']],
  ['elo', '16_elo', '📈'], ['support', '17_support', '🎧'], ['mvp', '18_mvp', '🥇'], ['down', '19_down', '👇', ['⬇️']], ['live', '20_live', '🔴', , true],
  // 30.12: one for every kind of message (design/emoji/emoji63.py)
  ['win', '21_win', '🎉', , true], ['lose', '22_lose', '💔', , true], ['party', '23_party', '👥'], ['invite', '24_invite', '📨'], ['bell', '25_bell', '🔔'], ['yes', '26_yes', '✅'], ['no', '27_no', '❌'],
  ['user', '28_user', '👤', ['🎭']], ['hourglass', '29_hourglass', '⏳'], ['wave', '30_wave', '👋', ['🙋']], ['right', '31_right', '👉'], ['chart', '32_chart', '📊', ['🧮']], ['calendar', '33_calendar', '🗓', ['📅']],
  ['link', '34_link', '🔗', ['📎']], ['map', '35_map', '🗺'], ['star', '36_star', '⭐'], ['crown', '37_crown', '👑'], ['lock', '38_lock', '🔒'], ['unlock', '39_unlock', '🔓'], ['stop', '40_stop', '⛔', ['🚫']],
  ['drop', '41_drop', '🪂'], ['wheel', '42_wheel', '🎡'], ['clan', '43_clan', '🏰'], ['camera', '44_camera', '📸', ['📷', '🎬']], ['note', '45_note', '📝', ['📋', '✏️', '🧾', '📄', '🗂']], ['id', '46_id', '🆔', ['🔖']],
  ['cart', '47_cart', '🛒'], ['chat', '48_chat', '💬'], ['bot', '49_bot', '🤖'], ['eyes', '50_eyes', '👀', ['👁', '🔎']], ['door', '51_door', '🚪'], ['back', '52_back', '↩️', ['🔄', '🔁']], ['skull', '53_skull', '💀'],
  ['medal', '54_medal', '🎖'], ['ticket', '55_ticket', '🎟', ['🔑']], ['gear', '56_gear', '⚙️', ['🔧']], ['trash', '57_trash', '🗑'], ['phone', '58_phone', '📱', ['📞', '📲']], ['flag', '59_flag', '🚩'],
  ['ct', '60_ct', '🔵', ['💙']], ['t', '61_t', '🟠', ['🧡']], ['new', '62_new', '🆕'], ['mute', '63_mute', '🤐'], ['fall', '64_fall', '📉'],
  // the level badges, the project's own pictures with a light running round the rim (design/emoji/levels.py): calibration, Default 1–10, QUAL 1–10
  ['lv0', 'lv00.webm', '🔐', , true],
  ...['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'].map((c, i): [string, string, string] => ['lv' + (i + 1), `lv${String(i + 1).padStart(2, '0')}.webm`, c]),
  ...['🕜', '🕝', '🕞', '🕟', '🕠', '🕡', '🕢', '🕣', '🕤', '🕥'].map((c, i): [string, string, string, undefined, boolean] => ['ql' + (i + 1), `ql${String(i + 1).padStart(2, '0')}.webm`, c, undefined, true]),
];
const bare = (c: string) => c.replace(/\uFE0F/g, '');
/** Telegram gives a sticker's emoji back with or without the variation mark: compare without it. */
export const packKey = (c: string): string | null => PACK.find((p) => bare(p[2]) === bare(c))?.[0] ?? null;

let own: Record<string, string> = {}, chars: Record<string, string> = {}, re: RegExp | null = null, lead: RegExp | null = null;
export const ownId = (key: string): string | undefined => own[key];
export function setOwn(json: string | null): void {
  own = {}; chars = {}; re = lead = null;
  try { for (const [k, v] of Object.entries(JSON.parse(json || '{}') as Record<string, unknown>)) if (/^\d{5,25}$/.test(String(v))) own[k] = String(v); } catch { /* a broken setting = no own emoji */ }
  for (const [k, , c, also, quiet] of PACK) if (own[k] && !quiet) for (const x of [c, ...(also || [])]) chars[bare(x)] = own[k];
  const L = Object.keys(chars).map((c) => [...c].join('\uFE0F?')).join('|'); // the mark stands inside a keycap: 1️⃣
  if (L) { re = new RegExp(`(?:${L})\uFE0F?`, 'gu'); lead = new RegExp(`^(${L})\uFE0F?\\s+(?=\\S)`, 'u'); }
}

/** Puts our emoji in place of the plain ones in an HTML text. Leaves alone what is copied (code, pre) and what is animated already. */
export function dress(html: string): string {
  if (!re) return html;
  let shut = 0, n = (html.match(/<tg-emoji/g) || []).length;
  return html.split(/(<[^>]*>)/).map((s) => {
    if (s[0] === '<') { if (/^<(tg-emoji|code|pre)\b/i.test(s)) shut++; else if (/^<\/(tg-emoji|code|pre)>/i.test(s)) shut--; return s; }
    return shut > 0 ? s : s.replace(re!, (c) => (++n > 90 ? c : `<tg-emoji emoji-id="${chars[bare(c)]}">${c}</tg-emoji>`)); // Telegram animates up to 100 in a message
  }).join('');
}

/** The same for the buttons under a message: a plain emoji at the start of a button turns into its animated icon. */
export function dressKb<T>(markup: T): T {
  const m = markup as { inline_keyboard?: { text: string; icon_custom_emoji_id?: string }[][] } | undefined;
  if (!lead || !m?.inline_keyboard) return markup;
  let hit = false;
  const kb = m.inline_keyboard.map((row) => row.map((b) => {
    const x = b.icon_custom_emoji_id ? null : lead!.exec(b.text); if (!x) return b;
    hit = true; return { ...b, text: b.text.slice(x[0].length), icon_custom_emoji_id: chars[bare(x[1])] };
  }));
  return hit ? { ...m, inline_keyboard: kb } as T : markup;
}
