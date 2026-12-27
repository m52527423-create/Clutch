// The project's own animated emoji (design/emoji → /card/emoji/*.tgs). The owner sends /emoji to the bot: it makes the pack
// t.me/addemoji/clutch_by_<bot>, keeps the ids in the setting «emoji_own», and from then on every message of the bot uses them.
// No imports here: telegram.ts dresses each outgoing text, botui.ts asks for single ids.

/** key in botui.ts E, file, the plain emoji it stands for, other plain emoji of the same meaning in our texts */
export const PACK: [key: string, file: string, char: string, also?: string[]][] = [
  ['logo', '01_logo', '⚡'], ['coin', '02_coin', '🪙'], ['fire', '03_fire', '🔥'], ['game', '04_gamepad', '🎮'], ['swords', '05_swords', '⚔️'],
  ['target', '06_target', '🎯'], ['trophy', '07_trophy', '🏆'], ['shield', '08_shield', '🛡'], ['timer', '09_timer', '⏱'], ['rocket', '10_rocket', '🚀'],
  ['warn', '11_warn', '⚠️'], ['ban', '12_ban', '🔨'], ['mega', '13_megaphone', '📢', ['📣']], ['gift', '14_gift', '🎁'], ['case', '15_case', '💼', ['📦']],
  ['chart', '16_chart', '📈', ['📊']], ['support', '17_support', '🎧'], ['bell', '18_bell', '🔔'], ['down', '19_down', '👇'], ['live', '20_live', '🔴'],
];
const bare = (c: string) => c.replace(/\uFE0F/g, '');
/** Telegram gives a sticker's emoji back with or without the variation mark: compare without it. */
export const packKey = (c: string): string | null => PACK.find((p) => bare(p[2]) === bare(c))?.[0] ?? null;

let own: Record<string, string> = {}, chars: Record<string, string> = {}, re: RegExp | null = null;
export const ownId = (key: string): string | undefined => own[key];
export function setOwn(json: string | null): void {
  own = {}; chars = {}; re = null;
  try { for (const [k, v] of Object.entries(JSON.parse(json || '{}') as Record<string, unknown>)) if (/^\d{5,25}$/.test(String(v))) own[k] = String(v); } catch { /* a broken setting = no own emoji */ }
  // 🔴 marks the terrorists in the registrars' texts, ⚡ stands inside names of things: these two only where the code asks for them
  for (const [k, , c, also] of PACK) if (own[k] && k !== 'live' && k !== 'logo') for (const x of [c, ...(also || [])]) chars[bare(x)] = own[k];
  const L = Object.keys(chars); if (L.length) re = new RegExp(`(?:${L.join('|')})\uFE0F?`, 'gu');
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
