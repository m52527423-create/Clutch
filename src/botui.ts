// Shared bot helpers: animated (premium) emoji, HTML escaping, private messages with an app button.
import { botApi, botApiForm, pause, waitAsked } from './telegram';
import { ownId } from './ownemoji';
import { CALIB_MATCHES, levelOf } from './elo';

export const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

// Premium emoji ids from the owner's list; the character inside shows if Telegram can't animate it.
export const E = {
  logo: ['5251232538864668189', '⚡'],
  wave: ['5472055112702629499', '👋'],
  down: ['5470177992950946662', '👇'],
  right: ['5471978009449731768', '👉'],
  target: ['5310278924616356636', '🎯'],
  game: ['5309950797704865693', '🎮'],
  shield: ['5017108172138087141', '🛡'],
  rocket: ['5837194806798848080', '🚀'],
  trophy: ['5312315739842026755', '🏆'],
  swords: ['5408935401442267103', '⚔️'],
  timer: ['5458640241915084025', '⏱️'],
  hourglass: ['5451732530048802485', '⏳'],
  warn: ['5447644880824181073', '⚠️'],
  no: ['5467587238613252216', '❌'],
  yes: ['5206607081334906820', '✅'],
  user: ['5373012449597335010', '👤'],
  support: ['5201662526005195587', '🎧'],
  chart: ['5231200819986047254', '📊'],
  calendar: ['5274055917766202507', '🗓'],
  link: ['5271604874419647061', '🔗'],
  vote: ['5350387571199319521', '🗳'],
  // only in our own pack: a plain emoji until the owner has made it with /emoji
  coin: ['', '🪙'], fire: ['', '🔥'], ban: ['', '🔨'], mega: ['', '📢'], gift: ['', '🎁'], case: ['', '💼'], elo: ['', '📈'], mvp: ['', '🥇'], live: ['', '🔴'],
  win: ['', '🏆'], lose: ['', '💀'], party: ['', '👥'], invite: ['', '👥'], bell: ['', '🔔'], map: ['', '🗺'], star: ['', '⭐'], crown: ['', '👑'], lock: ['', '🔒'], unlock: ['', '🔓'], stop: ['', '⛔'], drop: ['', '🪂'],
  wheel: ['', '🎡'], clan: ['', '🏰'], camera: ['', '📸'], note: ['', '📝'], id: ['', '🆔'], cart: ['', '🛒'], chat: ['', '💬'], bot: ['', '🤖'], eyes: ['', '👀'], door: ['', '🚪'], back: ['', '↩️'], skull: ['', '💀'],
  medal: ['', '🎖'], ticket: ['', '🎟'], gear: ['', '⚙️'], trash: ['', '🗑'], phone: ['', '📱'], flag: ['', '🚩'], ct: ['', '🔵'], t: ['', '🔴'], new: ['', '🆕'], mute: ['', '🤐'], fall: ['', '📉'],
  // the level badges (use lvEm below)
  lv0: ['', '🔒'], lv1: ['', '1️⃣'], lv2: ['', '2️⃣'], lv3: ['', '3️⃣'], lv4: ['', '4️⃣'], lv5: ['', '5️⃣'], lv6: ['', '6️⃣'], lv7: ['', '7️⃣'], lv8: ['', '8️⃣'], lv9: ['', '9️⃣'], lv10: ['', '🔟'],
  ql1: ['', '1️⃣'], ql2: ['', '2️⃣'], ql3: ['', '3️⃣'], ql4: ['', '4️⃣'], ql5: ['', '5️⃣'], ql6: ['', '6️⃣'], ql7: ['', '7️⃣'], ql8: ['', '8️⃣'], ql9: ['', '9️⃣'], ql10: ['', '🔟'],
} as const;
export type EmojiKey = keyof typeof E;
/** Our own emoji if the pack is made (ownemoji.ts), else the one from the list above. */
export const emId = (k: EmojiKey): string => ownId(k) || E[k][0];
export const em = (k: EmojiKey) => { const id = emId(k); return id ? `<tg-emoji emoji-id="${id}">${E[k][1]}</tg-emoji>` : E[k][1]; };
/** The player's level badge: the lock while he is calibrating in that league (played null = never mind), the league's own badges in QUAL. */
export const lvEm = (elo: number, played: number | null = null, lg = '') => em((played !== null && played < CALIB_MATCHES ? 'lv0' : (lg === 'q' ? 'ql' : 'lv') + levelOf(elo)) as EmojiKey);
const plain = (html: string) => html.replace(/<tg-emoji emoji-id="\d+">([^<]*)<\/tg-emoji>/g, '$1');

export function appUrl(host: string): string {
  return 'https://' + host + '/';
}

/** "21.12 18:00 МСК" — players are mostly in Moscow time. */
export function msk(ts: number): string {
  const d = new Date(ts + 3 * 3600_000);
  const p = (n: number) => String(n).padStart(2, '0');
  return `${p(d.getUTCDate())}.${p(d.getUTCMonth() + 1)} ${p(d.getUTCHours())}:${p(d.getUTCMinutes())} МСК`;
}

/** Private message with an "open the app" button. Falls back to plain emoji if Telegram refuses the animated ones. */
export async function dm(token: string, host: string, chatId: number, html: string, button?: { text: string; icon?: EmojiKey; url?: string }): Promise<boolean> {
  const kb = (withIcon: boolean) => button
    ? { inline_keyboard: [[{ text: button.text, ...(button.url ? { url: button.url } : { web_app: { url: appUrl(host) } }), ...(withIcon && button.icon && emId(button.icon) ? { icon_custom_emoji_id: emId(button.icon) } : {}) }]] }
    : undefined;
  const body = { chat_id: chatId, text: html, parse_mode: 'HTML', link_preview_options: { is_disabled: true }, reply_markup: kb(true) };
  let r = await botApi(token, 'sendMessage', body);
  const wait = waitAsked(r); // Telegram's limit: one more try after the time it names
  if (wait && wait <= 15) { await pause(wait * 1000 + 300); r = await botApi(token, 'sendMessage', body); }
  if (r.ok) return true;
  if (/blocked|deactivated|chat not found/i.test(r.description || '')) return false;
  const r2 = await botApi(token, 'sendMessage', { ...body, text: plain(html), reply_markup: kb(false) });
  return !!r2.ok;
}

/** Private message with a picture: a Telegram file_id (already uploaded) or the image bytes. Same fallbacks as dm(). */
export async function dmPhoto(token: string, host: string, chatId: number, photo: string | Uint8Array, html: string, button?: { text: string; icon?: EmojiKey }): Promise<{ ok: boolean; fileId?: string }> {
  const kb = (withIcon: boolean) => button
    ? JSON.stringify({ inline_keyboard: [[{ text: button.text, web_app: { url: appUrl(host) }, ...(withIcon && button.icon && emId(button.icon) ? { icon_custom_emoji_id: emId(button.icon) } : {}) }]] })
    : '';
  type Sent = { photo?: { file_id: string; width: number }[] };
  const send = (caption: string, withIcon: boolean) => {
    const fields: Record<string, string> = { chat_id: String(chatId), caption, parse_mode: 'HTML' };
    const k = kb(withIcon); if (k) fields.reply_markup = k;
    if (typeof photo === 'string') return botApiForm<Sent>(token, 'sendPhoto', { ...fields, photo });
    return botApiForm<Sent>(token, 'sendPhoto', fields, { field: 'photo', name: 'card.jpg', type: 'image/jpeg', data: photo });
  };
  let r = await send(html, true);
  const wait = waitAsked(r);
  if (wait && wait <= 15) { await pause(wait * 1000 + 300); r = await send(html, true); }
  if (!r.ok && !/blocked|deactivated|chat not found/i.test(r.description || '')) r = await send(plain(html), false);
  if (!r.ok) return { ok: false };
  const big = (r.result?.photo || []).reduce<{ file_id: string; width: number } | null>((x, ph) => (!x || ph.width > x.width ? ph : x), null);
  return { ok: true, fileId: big?.file_id };
}

export const PUNISH_NAME: Record<string, string> = {
  warn: 'Предупреждение',
  mm: 'Мут',
  ban: 'Блокировка аккаунта',
  qwarn: 'Варн QUAL',
};

export function termText(until: number | null, type: string): string {
  if (type === 'warn' || type === 'qwarn') return 'бессрочно (остаётся в истории)';
  if (!until) return 'навсегда';
  const left = until - Date.now();
  const h = Math.round(left / 3600_000);
  const span = h < 24 ? `${Math.max(1, h)} ч` : `${Math.round(h / 24)} д`;
  return `до ${msk(until)} (${span})`;
}
