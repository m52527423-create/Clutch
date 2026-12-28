// «Игрок недели» and «Пати недели» (owner, 28.12). A week = Monday 00:00 … Sunday 24:00 Moscow time, by the time a match was sent in; the results come out on
// Monday at 18:00, so the matches of the last night get registered. Player: the most ELO won in the week (both leagues, calibration does not count).
// Party: the most ELO per member in the matches played together. Prizes: coins (settings weekP / weekT) and a badge by the nick until the next results.
// The Hub counts and pays (weekTick), then its post queue draws the pictures one by one (Browser Run: one in 10 s) and posts them: lying ones to the
// group's common chat, tall ones to the winners (for stories).
import type { Env } from './worker';
import { weekPartyCard, weekPartyWide, weekPlayerCard, weekPlayerWide, signed, WEEK_SIZE, WEEK_WIDE, type WeekParty, type WeekPlayer } from './weekcard';
import type { CardSize } from './cards';
import { tagNick } from './hubposts';
import { botApi, botApiFiles, pause, waitAsked, type TgAnswer } from './telegram';
import { dm, dmPhoto, em, esc } from './botui';

export const WEEK = { minMatches: 5, minParty: 3 };
const HOUR = 3_600_000, DAY = 24 * HOUR, MSK = 3 * HOUR;
const MONTHS = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];

/** The Monday 00:00 (Moscow time) of the week that `ts` belongs to. 1970-01-05 was a Monday. */
export const weekStart = (ts: number) => Math.floor((ts + MSK - 4 * DAY) / (7 * DAY)) * 7 * DAY + 4 * DAY - MSK;
/** When the results of the week that began at `from` come out. */
export const weekOut = (from: number) => from + 7 * DAY + 18 * HOUR;
export const weekKey = (from: number) => new Date(from + MSK).toISOString().slice(0, 10);
export const dayOf = (from: number, ts: number) => Math.min(6, Math.max(0, Math.floor((ts - from) / DAY)));
const dm_ = (ts: number) => { const d = new Date(ts + MSK); return [d.getUTCDate(), MONTHS[d.getUTCMonth()]] as const; };
export function weekDates(from: number): string {
  const [a, am] = dm_(from), [b, bm] = dm_(from + 6 * DAY);
  return am === bm ? `${a}–${b} ${bm}` : `${a} ${am} – ${b} ${bm}`;
}
export function weekSoon(from: number): string { const [d, m] = dm_(weekOut(from + 7 * DAY)); return `${d} ${m}, 18:00 МСК`; }

export interface WeekData {
  from: number; to: number | null; // to = a preview for this person, nothing is paid and nothing goes to the group
  player: (WeekPlayer & { tg: number }) | null; party: (WeekParty & { tgs: number[] }) | null;
  coins: { p: number; t: number };
}
/** 0, 1 = the lying pictures; 2 = the post; 3, 4 = the tall ones with the private messages. */
export const WEEK_STEPS = 5;
export function weekPage(base: string, d: WeekData, step: number): { html: string; size: CardSize } | null {
  if (step === 0) return d.player && { html: weekPlayerWide(base, d.player), size: WEEK_WIDE };
  if (step === 1) return d.party && { html: weekPartyWide(base, d.party), size: WEEK_WIDE };
  if (step === 3) return d.player && { html: weekPlayerCard(base, d.player), size: WEEK_SIZE };
  if (step === 4) return d.party && { html: weekPartyCard(base, d.party), size: WEEK_SIZE };
  return null;
}

const person = (tg: number, f: { nick: string; tag?: string }) => `<a href="tg://user?id=${tg}">${esc(tagNick(f.nick, f.tag))}</a>`;
const num = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
const plain = (html: string) => html.replace(/<tg-emoji emoji-id="\d+">([^<]*)<\/tg-emoji>/g, '$1');

export function weekCaption(d: WeekData): string {
  const P = d.player, T = d.party, L: string[] = [];
  if (P) L.push(`${em('mvp')} <b>Игрок недели:</b> ${person(P.tg, P.p)}\n${signed(P.d)} ELO, побед ${P.w} из ${P.n}`);
  if (T) L.push(`${em('swords')} <b>Пати недели:</b> ${T.m.map((x, i) => person(T.tgs[i], x.p)).join(' + ')}\n${T.w}–${T.l} вместе, ${signed(T.each)} ELO на каждого`);
  const g: string[] = [];
  if (P && d.coins.p) g.push(`игроку ${num(d.coins.p)}`);
  if (T && d.coins.t) g.push(`каждому из пати по ${num(d.coins.t)}`);
  L.push(`${em('coin')} ${g.length ? `<b>Награда:</b> ${g.join(', ')} Clutch Coins и значок` : '<b>Награда:</b> значок'} у ника до следующих итогов`);
  L.push(`${em('timer')} Новая неделя уже идёт, следующие итоги ${weekSoon(d.from)}`);
  return `<blockquote>${em('trophy')} <b>ИТОГИ НЕДЕЛИ</b> · ${weekDates(d.from)}</blockquote>\n${L.join('\n\n')}`;
}

/** Both pictures in one post (an album), one picture, or only the text. */
export async function postWeek(env: Env, chat: string | number, d: WeekData, pics: Uint8Array[]): Promise<{ chat: string; msg: number; text: boolean }> {
  type Sent = { message_id: number };
  const token = env.BOT_TOKEN!, cap = (d.to ? '👁 <b>Пример.</b> Так пост выглядел бы сейчас, монеты никому не начислены.\n\n' : '') + weekCaption(d);
  const send = async (caption: string): Promise<TgAnswer<Sent | Sent[]>> => {
    if (!pics.length) return botApi<Sent>(token, 'sendMessage', { chat_id: chat, text: caption, parse_mode: 'HTML', link_preview_options: { is_disabled: true } });
    const files = Object.fromEntries(pics.map((data, i) => ['p' + i, { name: `week${i}.jpg`, type: 'image/jpeg', data }]));
    if (pics.length === 1) return botApiFiles<Sent>(token, 'sendPhoto', { chat_id: String(chat), photo: 'attach://p0', caption, parse_mode: 'HTML' }, files);
    return botApiFiles<Sent[]>(token, 'sendMediaGroup', { chat_id: String(chat), media: JSON.stringify(pics.map((_, i) => ({ type: 'photo', media: 'attach://p' + i, ...(i ? {} : { caption, parse_mode: 'HTML' }) }))) }, files);
  };
  let r = await send(cap);
  const wait = waitAsked(r);
  if (wait && wait <= 15) { await pause(wait * 1000 + 300); r = await send(cap); }
  if (!r.ok && /emoji|entit/i.test(r.description || '')) r = await send(plain(cap));
  if (!r.ok) throw new Error('week post: ' + r.description);
  const m = Array.isArray(r.result) ? r.result[0] : r.result!;
  return { chat: String(chat), msg: m.message_id, text: !pics.length };
}

/** To the winners: the tall picture, ready for stories. */
export async function weekDm(env: Env, host: string, d: WeekData, step: number, pic: Uint8Array | null): Promise<void> {
  const P = d.player, T = d.party, token = env.BOT_TOKEN!, btn = { text: 'Открыть Clutch', icon: 'game' as const };
  const tail = (n: number) => (n ? `\n\n${em('coin')} <b>+${num(n)}</b> Clutch Coins уже на балансе, а у ника появился значок до следующих итогов.` : `\n\nУ ника появился значок до следующих итогов.`) + (pic ? '\nКартинку можно выложить в сторис.' : '');
  const jobs: [number, string][] = step === 3 && P ? [[P.tg, `<blockquote>${em('mvp')} <b>ТЫ ИГРОК НЕДЕЛИ</b></blockquote>\n${signed(P.d)} ELO за неделю, больше всех на Clutch.${tail(d.coins.p)}`]]
    : step === 4 && T ? T.tgs.map((tg) => [tg, `<blockquote>${em('swords')} <b>ВЫ ПАТИ НЕДЕЛИ</b></blockquote>\n${T.w}–${T.l} вместе, ${signed(T.each)} ELO на каждого.${tail(d.coins.t)}`] as [number, string]) : [];
  let file = '';
  for (const [tg, text] of d.to ? [] : jobs) {
    if (pic) { const r = await dmPhoto(token, host, tg, file || pic, text, btn); if (r.ok) { file = file || r.fileId || ''; continue; } }
    await dm(token, host, tg, text, btn);
  }
  if (d.to && pic) await dmPhoto(token, host, d.to, pic, step === 3 ? '👁 Пример: эту картинку получит игрок недели.' : '👁 Пример: эту картинку получит каждый из пати недели.');
}
