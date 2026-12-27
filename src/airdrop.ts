// «Аирдроп»: the staff puts a prize together in the admin panel (the same list as in a promo code) and says how many players can take it.
// The bot posts the film with the button «Получить» into the common chat of the public group (its General topic). A player takes a drop once:
// the prize goes to the account at once, the player gets a private message, the staff logs say who took it. The caption keeps count
// (the Hub's alarm redraws it, at most once in PAINT_GAP) and the button goes away when the box is empty or the staff stops the drop.
import type { Env } from './worker';
import type { Hub } from './hub';
import type { Reward } from './econ';
import type { CbQuery } from './matchreg';
import { dress } from './ownemoji';
import { botApi, botApiFiles, pause, waitAsked, type TgAnswer } from './telegram';
import { dm, em, emId, esc } from './botui';
import { logDropUse } from './staff';

type HubStub = DurableObjectStub<Hub>;
export type DropState = 'new' | 'live' | 'done' | 'stop'; // new = being posted
export interface Airdrop { id: number; rewards: Reward[]; max: number; used: number; st: DropState; by: string; at: number; done: number | null; chat: string; msg: number }

export const PAINT_GAP = 4000; // Telegram counts edits too: about 20 a minute in one group
const FILM = '1'; // another film = another number (the file_id Telegram gave is kept in the setting dropfilm:<n>)
const plain = (html: string) => html.replace(/<tg-emoji emoji-id="\d+">([^<]*)<\/tg-emoji>/g, '$1');
const took = (n: number) => `Приз ${n % 10 === 1 && n % 100 !== 11 ? 'получил' : 'получили'} <b>${n}</b> ${ppl(n)}.`;
const ppl = (n: number) => (n % 10 === 1 && n % 100 !== 11 ? 'игрок' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'игрока' : 'игроков');

/** The post's caption. The prize itself is not named: the player sees it when he takes it. */
export function dropCaption(d: Pick<Airdrop, 'st' | 'max' | 'used'>, names: string[] = []): string {
  if (d.st === 'new' || d.st === 'live')
    return `<blockquote>🪂 <b>АИРДРОП ПРИБЫЛ!</b></blockquote>\nЯщик Clutch упал на Sandstone. Внутри приз-сюрприз, и он уже ждёт тебя.\n\n` +
      `${em('case')} Осталось: <b>${Math.max(0, d.max - d.used)} из ${d.max}</b>\n${em('timer')} Кто успел, тот и забрал. Жми «Получить» ${em('down')}`;
  const more = d.used - names.length;
  const who = names.length ? `\n\n${em('user')} Забрали: ${names.map((n) => `<b>${esc(n)}</b>`).join(', ')}${more > 0 ? ` и ещё ${more}` : ''}` : '';
  return (d.st === 'done'
    ? `<blockquote>🪂 <b>АИРДРОП РАЗОБРАЛИ</b></blockquote>\nЯщик пуст. ${took(d.used)}${who}`
    : `<blockquote>🪂 <b>АИРДРОП ЗАВЕРШЁН</b></blockquote>\n${d.used ? took(d.used) : 'Ящик никто не забрал.'}${who}`) +
    `\n\nСледующий может упасть в любой момент, следи за чатом.`;
}

const button = (id: number, own = true) => ({ inline_keyboard: [[own && emId('gift') ? { text: 'Получить', callback_data: `ad:${id}`, icon_custom_emoji_id: emId('gift') } : { text: '🎁 Получить', callback_data: `ad:${id}` }]] });

/** Posts the film. The first time the file itself goes to Telegram, later its file_id. */
export async function postDrop(env: Env, h: HubStub, origin: string, d: Airdrop): Promise<{ ok: true; chat: string; msg: number } | { ok: false; error: string; info?: string }> {
  const token = env.BOT_TOKEN, chat = await h.getSetting('hub_chat');
  if (!token || !chat) return { ok: false, error: 'no_hub' };
  type Sent = { message_id: number; animation?: { file_id: string }; document?: { file_id: string }; video?: { file_id: string } };
  const key = 'dropfilm:' + FILM, cap = dropCaption(d);
  const byId = (fileId: string, caption: string, own: boolean) => botApi<Sent>(token, 'sendAnimation', { chat_id: chat, animation: fileId, caption, parse_mode: 'HTML', reply_markup: button(d.id, own) });
  const upload = async (caption: string, own: boolean): Promise<TgAnswer<Sent>> => {
    const get = async (f: string) => { const r = await env.ASSETS.fetch(new Request(`${origin}/card/drop/${f}`)); if (!r.ok) throw new Error('no file ' + f); return new Uint8Array(await r.arrayBuffer()); };
    const [film, thumb] = await Promise.all([get('airdrop.mp4'), get('thumb.jpg')]);
    return botApiFiles<Sent>(token, 'sendAnimation', { chat_id: chat, caption, parse_mode: 'HTML', width: '1280', height: '720', duration: '7', reply_markup: JSON.stringify(button(d.id, own)) },
      { animation: { name: 'airdrop.mp4', type: 'video/mp4', data: film }, thumbnail: { name: 'thumb.jpg', type: 'image/jpeg', data: thumb } });
  };
  const kept = await h.getSetting(key);
  const send = async (caption: string, own: boolean) => {
    if (kept) { const r = await byId(kept, caption, own); if (r.ok || !/file|animation/i.test(r.description || '')) return r; }
    return upload(caption, own);
  };
  let r = await send(dress(cap), true);
  const wait = waitAsked(r);
  if (wait && wait <= 15) { await pause(wait * 1000 + 300); r = await send(dress(cap), true); }
  if (!r.ok && r.error_code === 400 && !/chat not found|not enough rights|topic/i.test(r.description || '')) r = await send(plain(cap), false); // our emoji turned down
  if (!r.ok) return { ok: false, error: 'send', info: String(r.description || '').slice(0, 160) };
  const file = r.result!.animation || r.result!.video || r.result!.document;
  if (file && file.file_id !== kept) await h.setSetting(key, file.file_id);
  return { ok: true, chat, msg: r.result!.message_id };
}

/** The caption with today's count. Returns the seconds to wait if Telegram asks for it, -1 = try again soon, 0 = done or hopeless. */
export async function paintDrop(env: Env, d: Airdrop, names: string[], bot: string): Promise<number> {
  const on = d.st === 'new' || d.st === 'live', cap = dropCaption(d, names);
  const body = (caption: string, own: boolean) => ({ chat_id: d.chat, message_id: d.msg, caption, parse_mode: 'HTML', reply_markup: on ? button(d.id, own) : { inline_keyboard: bot ? [[{ text: '⚡ Открыть Clutch', url: 'https://t.me/' + bot }]] : [] } });
  let r = await botApi(env.BOT_TOKEN!, 'editMessageCaption', body(cap, true));
  if (r.ok || /not modified/i.test(r.description || '')) return 0;
  const wait = waitAsked(r);
  if (wait) return wait;
  if (r.error_code === 400 && !/not found|can't be edited/i.test(r.description || '')) r = await botApi(env.BOT_TOKEN!, 'editMessageCaption', body(plain(cap), false));
  if (r.ok) return 0;
  console.warn('airdrop caption', d.id, r.description);
  return /^network|HTTP 5/.test(r.description || '') ? -1 : 0;
}

const DROP_ERR: Record<string, string> = {
  not_registered: 'Сначала зарегистрируйся: открой бота Clutch Faceit, нажми «Старт» и пройди регистрацию. Потом вернись и жми «Получить» ещё раз.',
  banned: 'Аккаунт заблокирован, аирдроп получить нельзя.',
  used: 'Ты уже забрал этот аирдроп. Жди следующий!',
  spent: 'Не успел: ящик уже разобрали. Следующий может упасть в любой момент.',
  over: 'Этот аирдроп уже завершён.',
};

/** «Получить» under the post. */
export async function onDropButton(env: Env, h: HubStub, host: string, cb: CbQuery): Promise<void> {
  const token = env.BOT_TOKEN!, id = Math.floor(Number(String(cb.data).slice(3))), tg = cb.from.id;
  const say = (text: string) => botApi(token, 'answerCallbackQuery', { callback_query_id: cb.id, text: text.slice(0, 200), show_alert: true });
  if (!Number.isSafeInteger(id) || id < 1) { await say(DROP_ERR.over); return; }
  const r = (await h.activePunish(tg)).ban ? { ok: false as const, error: 'banned' } : await h.dropClaim(id, tg);
  if (!r.ok) { await say(DROP_ERR[r.error] || 'Не получилось, попробуй ещё раз.'); return; }
  const lines = r.text as string[]; // Telegram's window holds 200 characters
  let show = lines.length, win = '';
  do { win = '🎁 Ты забрал аирдроп!\n\n' + lines.slice(0, show).map((t) => '• ' + t).join('\n') + (show < lines.length ? `\n…и ещё ${lines.length - show}` : '') + '\n\nВсё уже на твоём аккаунте.'; } while (win.length > 200 && --show > 0);
  await say(win);
  await dm(token, host, tg, `<blockquote>🪂 <b>АИРДРОП ТВОЙ</b></blockquote>\nТы успел забрать ящик. Внутри:\n\n${lines.map((t) => em('gift') + ' ' + esc(t)).join('\n')}\n\n${em('right')} Всё уже на твоём аккаунте.`, { text: 'Открыть Clutch', icon: 'game' });
  await logDropUse(env, h, tg, id, lines, r.used, r.max);
}
