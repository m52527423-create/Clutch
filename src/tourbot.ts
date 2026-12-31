// The bot's part of the tournaments: the texts, the private messages with buttons, the topic «Турниры» in the public group (announcement,
// check-in, results, the winner) and the one in the staff group (applications with buttons, screenshots, «пора начинать»).
import type { Env } from './worker';
import type { Hub } from './hub';
import type { PublicPlayer } from './hub';
import type { CbQuery } from './matchreg';
import { tourApi, type Team, type Tour } from './tourhub';
import * as T from './tour';
import type { TMatch } from './tour';
import { botApi, botApiForm, pause, waitAsked, type TgAnswer, type TgUser } from './telegram';
import { em, emId, esc, msk, dm, type EmojiKey } from './botui';
import { appHost, draw, mapEm } from './hubposts';
import { levelOf, CALIB_MATCHES } from './elo';
import { lineUp, personLink, plainHtml } from './staff';
import { gridCard, openCard, winCard, TOUR_SIZE, type CardTour } from './tourcard';

type HubStub = DurableObjectStub<Hub>;
/** app: the mini app at this address (private chats only); url: a page, '/…' = on our site; start: the bot with this word; data: a button of the bot. */
export interface Btn { text: string; icon?: EmojiKey; app?: string; url?: string; start?: string; data?: string }
export type TMsg =
  | { k: 'dm'; tg: number; html: string; kb: Btn[][] }
  | { k: 'hub'; html: string; kb?: Btn[][] }
  | { k: 'staff'; html: string; kb?: Btn[][]; img?: string; team?: number; shot?: string }
  | { k: 'edit'; chat: string; msg: number; html: string; kb?: Btn[][] };

export const link = (id: number, n = 0) => `/t/${id}${n ? `?m=${n}` : ''}`;
export const icon = em;
const q = (t: string) => `<blockquote>${t}</blockquote>\n`, b = (t: string | number) => `<b>${esc(String(t))}</b>`;
const pl = (n: number, a: string, c: string, d: string) => { const m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 12 || h > 14) ? c : d; };
const teamsN = (n: number) => `${n} ${pl(n, 'команда', 'команды', 'команд')}`;
const NM = (N: Map<number, string>, id: number) => N.get(id) ?? '—', MP = (i: number) => T.TOUR_MAPS[i] ?? '—';
const hm = (ts: number) => msk(ts).slice(6);
/** «1/4» is a page's word; in a sentence it is «1/4 финала». */
const rn = (t: Tour, m: TMatch) => T.roundName(t.S!, m).replace(/^1\/\d+$/, '$& финала');
const boText = (t: Tour) => { const c = t.cfg, L = [`все матчи BO${c.bo}`]; if (c.fmt === 'rr') return L[0]; if (c.boS !== c.bo) L.push(`полуфиналы BO${c.boS}`); if (c.boF !== c.bo || c.boS !== c.bo) L.push(`финал BO${c.boF}`); return L.length === 1 ? L[0] : L.join(', '); };

/* ---------------- the staff ---------------- */
export function appText(t: Tour, x: Team, P: PublicPlayer[], user: (tg: number) => string): string {
  const F = new Map(P.map((p) => [Number(p.key.slice(1)), p]));
  return q(`${em('ticket')} <b>ЗАЯВКА НА ТУРНИР</b>`) + `${em('trophy')} ${b(t.cfg.title)}\n${em('party')} Команда ${b(x.name)}\n\n` +
    x.mem.map((m) => { const p = F.get(m.tg); return `${m.tg === x.cap ? em('crown') : em('user')} ${personLink(p?.nick ?? '?', m.tg, user(m.tg))}, ID <code>${esc(p?.gid ?? '—')}</code>, ${!p || p.played < CALIB_MATCHES ? 'калибровка' : `${levelOf(p.elo)} уровень`}${m.sub ? ', запасной' : ''}`; }).join('\n');
}
export const appKb = (t: Tour, team: number): Btn[][] => [[{ text: 'Принять', icon: 'yes', data: `to:y:${team}` }, { text: 'В запас', icon: 'hourglass', data: `to:r:${team}` }, { text: 'Отказать', icon: 'no', data: `to:n:${team}` }], [{ text: 'Открыть турнир', icon: 'trophy', start: `tour_${t.id}` }]];
export const decided = (st: string, by: string, why: string) => (st === 'ok' ? `${em('yes')} Принял ${b(by)}.` : st === 'res' ? `${em('hourglass')} В запас отправил ${b(by)}.` : `${em('no')} Отказал ${b(by)}.${why ? ` Причина: ${esc(why)}` : ''}`);
export const leftText = (t: Tour, team: string, what: string) => q(`${em('door')} <b>ТУРНИР</b>`) + `${b(t.cfg.title)}: ${b(team)}, ${esc(what)}`;
export const waitText = (t: Tour, n: number) => q(`${em('ticket')} <b>ОСТАЛИСЬ ЗАЯВКИ</b>`) + `Приём заявок на ${b(t.cfg.title)} закончился, без ответа ${b(n)}. До начала их ещё можно принять.`;
export function goText(t: Tour, L: Team[]): string {
  const ok = L.filter((x) => x.st === 'ok'), res = L.filter((x) => x.st === 'res'), late = ok.filter((x) => !x.ci);
  return q(`${em('rocket')} <b>ПОРА НАЧИНАТЬ</b>`) + `${em('trophy')} ${b(t.cfg.title)}\n${em('yes')} Отметились: ${b(ok.length - late.length)} из ${b(ok.length)}, в запасе отметились ${b(res.filter((x) => x.ci).length)}` +
    (late.length ? `\n${em('hourglass')} Не отметились: ${late.map((x) => esc(x.name)).join(', ')}` : '') + '\n\nОткрой турнир и нажми «Начать»: сетка соберётся сама, вместо тех, кто не отметился, встанут команды из запаса.';
}
const scoreText = (m: TMatch) => (m.tech ? 'техническая победа' : m.bo === 1 && m.maps.some((x) => x.a >= 0) ? m.maps.filter((x) => x.a >= 0).map((x) => `${x.a}:${x.b}`)[0] : m.s.join(':'));
export const shotText = (t: Tour, m: TMatch, N: Map<number, string>, team: string, nick: string, tg: number, user: string) => q(`${em('camera')} <b>СКРИН ТУРНИРА</b>`) + `${em('trophy')} ${b(t.cfg.title)}, ${esc(rn(t, m))}\n${b(NM(N, m.t[0]))} и ${b(NM(N, m.t[1]))}\n${em('map')} ${m.maps.map((x) => MP(x.m)).join(', ') || '—'}\n${em('user')} Прислал ${personLink(nick, tg, user)}, ${b(team)}\n\n${em('note')} Счёт можно внести ответом на это сообщение: <code>13:7</code>${m.bo > 1 ? ', несколько карт через пробел: <code>13:7 9:13 13:11</code>' : ''}. Первым идёт счёт команды ${b(NM(N, m.t[0]))}.`;

/* ---------------- the players ---------------- */
export const calledText = (t: Tour, team: string, by: string) => q(`${em('invite')} <b>ТЕБЯ ЗАПИСАЛИ НА ТУРНИР</b>`) + `${b(by)} взял тебя в команду ${b(team)}.\n\n${em('trophy')} ${b(t.cfg.title)}\n${em('calendar')} Начало ${b(msk(t.cfg.start))}\n\nНе сможешь сыграть? Выйди из команды до начала, капитан позовёт другого.`;
export const goneText = (t: Tour, team: string, all = false) => `${em('door')} ${all ? `Капитан снял команду ${b(team)} с турнира ${b(t.cfg.title)}.` : `Тебя больше нет в команде ${b(team)}, турнир ${b(t.cfg.title)}. Можешь собрать свою.`}`;
export const leftDm = (t: Tour, team: string, nick: string) => q(`${em('door')} <b>ИГРОК ВЫШЕЛ ИЗ КОМАНДЫ</b>`) + `${b(nick)} вышел из команды ${b(team)}, турнир ${b(t.cfg.title)}. Поставь замену до чек-ина, иначе команда не попадёт в сетку.`;
export function verdictText(t: Tour, team: string, st: 'ok' | 'res' | 'no', why: string, till: number): string {
  if (st === 'ok') return q(`${em('yes')} <b>КОМАНДА ПРИНЯТА</b>`) + `${b(team)} играет на турнире ${b(t.cfg.title)}.\n\n${em('calendar')} Начало ${b(msk(t.cfg.start))}\n${em('timer')} ${t.st === 'check' ? 'Чек-ин уже идёт: открой турнир и нажми «Мы здесь».' : `С ${b(hm(till))} до начала нажми «Мы здесь», иначе место уйдёт команде из запаса.`}`;
  if (st === 'res') return q(`${em('hourglass')} <b>КОМАНДА В ЗАПАСЕ</b>`) + `Все места на ${b(t.cfg.title)} заняты, ${b(team)} первая в очереди на замену.\n\nОтметься на чек-ине вместе со всеми: если кто-то не придёт, сыграете вы.`;
  return q(`${em('no')} <b>ЗАЯВКА ОТКЛОНЕНА</b>`) + `${b(team)}, турнир ${b(t.cfg.title)}.${why ? `\nПричина: ${esc(why)}` : ''}\n\nМожешь исправить и подать новую, пока открыт приём.`;
}
/** The staff's own words to the players. */
export const sayText = (t: Tour, s: string) => q(`${em('mega')} <b>СООБЩЕНИЕ ОТ АДМИНИСТРАЦИИ</b>`) + `${b(t.cfg.title)}\n\n${esc(s)}`;
export const movedText = (t: Tour) => q(`${em('calendar')} <b>ВРЕМЯ ТУРНИРА ПОМЕНЯЛОСЬ</b>`) + `${b(t.cfg.title)} начнётся ${b(msk(t.cfg.start))}. Предупреди свою команду.`;
export const checkText = (t: Tour, team: string, res: boolean) => q(`${em('bell')} <b>ЧЕК-ИН ОТКРЫТ</b>`) + `${em('trophy')} ${b(t.cfg.title)}, начало в ${b(hm(t.cfg.start))}\n\nСобери ${b(team)} и нажми «Мы здесь».${res ? ' Вы в запасе: сыграете, если кто-то не отметится.' : ' Кто не нажмёт до начала, уступит место запасу.'}`;
export const pingText = (t: Tour, team: string) => q(`${em('warn')} <b>ВЫ ЕЩЁ НЕ ОТМЕТИЛИСЬ</b>`) + `${b(t.cfg.title)} начинается в ${b(hm(t.cfg.start))}. Нажми «Мы здесь», иначе место ${b(team)} уйдёт запасу.`;
export const startedText = (t: Tour, n: number) => q(`${em('rocket')} <b>ТУРНИР НАЧАЛСЯ</b>`) + `${b(t.cfg.title)}, ${teamsN(n)}. Сетка готова.\n\nКогда дойдёт очередь твоего матча, бот напишет сюда. Не уходи далеко.`;
export const notInText = (t: Tour) => `${em('hourglass')} ${b(t.cfg.title)} начался без твоей команды: все места заняты или вы не отметились на чек-ине. Ждём на следующем.`;
export const cancelText = (t: Tour, why: string) => q(`${em('stop')} <b>ТУРНИР ОТМЕНЁН</b>`) + `${b(t.cfg.title)}${why ? `\nПричина: ${esc(why)}` : ''}`;
export const outText = (t: Tour, team: string, why: string) => q(`${em('stop')} <b>КОМАНДА СНЯТА С ТУРНИРА</b>`) + `${b(team)}, ${b(t.cfg.title)}\nПричина: ${esc(why)}`;
const vs = (t: Tour, m: TMatch, N: Map<number, string>, i: 0 | 1) => `${em('trophy')} ${b(t.cfg.title)}, ${esc(rn(t, m))}\n${em('swords')} Соперник ${b(NM(N, m.t[i ? 0 : 1]))}, BO${m.bo}`;
export const banText = (t: Tour, m: TMatch, N: Map<number, string>, i: 0 | 1) => q(`${em('swords')} <b>ТВОЙ МАТЧ</b>`) + `${vs(t, m, N, i)}\n\n${m.f === i ? `${em('timer')} Ты банишь первым, на это ${b('5 минут')}. Потом по минуте на карту.` : `${em('timer')} Первым банит соперник, следи за очередью: на карту ${b('минута')}.`} Не успеешь, карту выберет система.`;
export const readyText = (t: Tour, m: TMatch, N: Map<number, string>, i: 0 | 1, host: { nick: string; gid: string } | null) => q(`${em('game')} <b>КАРТЫ ВЫБРАНЫ, ИГРАЕМ</b>`) + `${vs(t, m, N, i)}\n${m.maps.map((x) => `${mapEm(MP(x.m))} ${b(MP(x.m))}, вы начинаете за ${x.ct === i ? 'CT' : 'T'}`).join('\n')}\n\n` +
  (host ? (i === 0 ? `${em('crown')} Лобби создаёт твой капитан, соперники добавятся по ID <code>${esc(host.gid)}</code>.` : `${em('user')} Лобби создаёт ${b(host.nick)}, его ID <code>${esc(host.gid)}</code>.`) : '') + '\nПосле игры пришлите скрин результата, счёт внесёт администрация.';
export const timeText = (t: Tour, m: TMatch, N: Map<number, string>) => q(`${em('calendar')} <b>ВРЕМЯ МАТЧА</b>`) + `${em('trophy')} ${b(t.cfg.title)}, ${esc(rn(t, m))}\n${b(NM(N, m.t[0]))} и ${b(NM(N, m.t[1]))}\n${em('timer')} ${b(msk(m.at))}`;
export const soonText = (t: Tour, m: TMatch, N: Map<number, string>) => q(`${em('bell')} <b>МАТЧ ЧЕРЕЗ 15 МИНУТ</b>`) + `${em('trophy')} ${b(t.cfg.title)}, ${esc(rn(t, m))}\n${b(NM(N, m.t[0]))} и ${b(NM(N, m.t[1]))}\n${em('timer')} Начало в ${b(hm(m.at))}`;
/** «дальше 1/4», «дальше нижняя сетка» … */
function next(t: Tour, m: TMatch, won: boolean): string {
  const S = t.S!, to = won ? m.to : m.lo, x = to ? T.byN(S, to[0]) : undefined;
  if (m.b === 'g') return S.fmt === 'gr' && S.ms.every((z) => z.b !== 'g' || z.g !== m.g || z.st === 'done') ? 'Группа сыграна, смотри таблицу.' : '';
  if (x) return won ? `Дальше ${rn(t, x).replace(/^Ф/, 'ф').replace(/^В/, 'в').replace(/^Н/, 'н')}.` : x.b === '3' ? 'Впереди матч за 3 место.' : 'Ещё не всё: дальше нижняя сетка.';
  return won ? '' : m.b === 'f' || m.b === '3' ? '' : 'Турнир для вас закончен, спасибо за игру.';
}
export function overText(t: Tour, m: TMatch, N: Map<number, string>, i: 0 | 1, fix: boolean): string {
  const won = m.w === i, sc = m.tech ? (won ? 'соперник не сыграл' : 'техническое поражение') : i ? scoreText(m).split(':').reverse().join(':') : scoreText(m);
  return q(`${em(won ? 'win' : 'lose')} <b>${won ? 'ПОБЕДА' : 'ПОРАЖЕНИЕ'}</b>`) + `${em('trophy')} ${b(t.cfg.title)}, ${esc(rn(t, m))}\n${b(NM(N, m.t[i]))} против ${b(NM(N, m.t[i ? 0 : 1]))}: ${b(sc)}${fix ? '\nСчёт исправлен администрацией.' : ''}${next(t, m, won) ? `\n\n${next(t, m, won)}` : ''}`;
}
export const placeText = (t: Tour, team: string, p: number) => q(p === 1 ? `${em('trophy')} <b>ВЫ ЧЕМПИОНЫ</b>` : `${em('medal')} <b>${p} МЕСТО</b>`) + `${b(team)}, ${b(t.cfg.title)}.${p === 1 && t.cfg.prize ? `\n${em('gift')} Приз: ${b(t.cfg.prize)}. Администрация напишет тебе.` : ''}`;

/* ---------------- the public group ---------------- */
export const openPost = (t: Tour, till: number) => q(`${em('trophy')} <b>ОТКРЫТА ЗАПИСЬ НА ТУРНИР</b>`) + `${b(t.cfg.title)}\n\n${em('party')} ${t.cfg.size}×${t.cfg.size}, ${teamsN(t.cfg.slots)}\n${em('swords')} ${T.FMT_NAME[t.cfg.fmt]}, ${boText(t)}\n${em('calendar')} Начало ${b(msk(t.cfg.start))}\n${em('timer')} Заявки до ${b(msk(till))}${t.cfg.prize ? `\n${em('gift')} Приз: ${b(t.cfg.prize)}` : ''}\n\nЗаявку подаёт капитан: название команды и ники тиммейтов.`;
export const checkPost = (t: Tour, n: number) => q(`${em('bell')} <b>ЧЕК-ИН НА ТУРНИР</b>`) + `${b(t.cfg.title)}, начало в ${b(hm(t.cfg.start))}. Принято ${teamsN(n)}.\nКапитаны, жмите «Мы здесь»: кто не отметится, уступит место запасу.`;
export const gridPost = (t: Tour, n: number) => q(`${em('rocket')} <b>ТУРНИР НАЧАЛСЯ</b>`) + `${b(t.cfg.title)}, ${teamsN(n)}. Сетка и счёт обновляются по ссылке, вход не нужен.`;
export const resultPost = (t: Tour, m: TMatch, N: Map<number, string>, fix: boolean) => `${em('trophy')} ${b(t.cfg.title)}, ${esc(rn(t, m))}${fix ? ' (счёт исправлен)' : ''}\n${m.w === 0 ? b(NM(N, m.t[0])) : esc(NM(N, m.t[0]))} ${b(m.tech ? 'тех.' : scoreText(m))} ${m.w === 1 ? b(NM(N, m.t[1])) : esc(NM(N, m.t[1]))}${m.maps.some((x) => x.a >= 0) ? `\n${m.maps.filter((x) => x.a >= 0).map((x) => `${mapEm(MP(x.m))} ${MP(x.m)}${m.bo > 1 ? ` ${x.a}:${x.b}` : ''}`).join(', ')}` : ''}`;
export const winPost = (t: Tour, top: number[], N: Map<number, string>, who: string[]) => q(`${em('trophy')} <b>ТУРНИР ЗАВЕРШЁН</b>`) + `${b(t.cfg.title)}\n\n${em('mvp')} Чемпион: ${b(NM(N, top[0]))}${who.length ? ` (${who.map(esc).join(', ')})` : ''}${top[1] ? `\n${em('medal')} 2 место: ${b(NM(N, top[1]))}` : ''}${top[2] ? `\n${em('medal')} 3 место: ${b(NM(N, top[2]))}` : ''}${t.cfg.prize ? `\n${em('gift')} Приз: ${b(t.cfg.prize)}` : ''}`;

/* ---------------- sending (runs in the Hub's alarm) ---------------- */
type HubLike = Pick<Hub, 'getSetting' | 'setSetting' | 'tgPush' | 'tgWaiting' | 'once' | 'chatImgGet'>;
let bot = '';
export async function botUser(env: Env): Promise<string> { if (!bot && env.BOT_TOKEN) { const r = await botApi<{ username: string }>(env.BOT_TOKEN, 'getMe', {}); if (r.ok) bot = r.result!.username; } return bot; }
async function keys(env: Env, host: string, kb: Btn[][] | undefined, plain: boolean): Promise<{ inline_keyboard: Record<string, unknown>[][] } | undefined> {
  if (!kb) return undefined;
  const me = kb.flat().some((x) => x.start) ? await botUser(env) : '';
  return { inline_keyboard: kb.map((r) => r.filter((x) => !x.start || me).map((x) => ({ text: x.text, ...(x.icon && !plain && emId(x.icon) ? { icon_custom_emoji_id: emId(x.icon) } : {}), ...(x.app ? { web_app: { url: 'https://' + host + x.app } } : x.start ? { url: `https://t.me/${me}?start=${x.start}` } : x.data ? { callback_data: x.data } : { url: x.url![0] === '/' ? 'https://' + host + x.url : x.url }) }))).filter((r) => r.length) };
}
/** The topic «Турниры» of the public or of the staff group, made on the first need; only the bot writes there. */
async function topic(env: Env, h: HubLike, where: 'hub' | 'staff', fresh = false): Promise<{ chat: string; topic: number } | null> {
  const key = where + '_tour', chat = await h.getSetting(where + '_chat'), token = env.BOT_TOKEN; if (!chat || !token) return null;
  if (fresh) await h.setSetting(key, null);
  const have = await h.getSetting(key); if (have) return { chat, topic: Number(have) };
  if (!(await h.once(`tourtopic:${chat}:${Math.floor(Date.now() / 30_000)}`))) return null; // refused a moment ago: not again and again
  const icons = await botApi<{ emoji?: string; custom_emoji_id?: string }[]>(token, 'getForumTopicIconStickers', {}), bare = (s?: string) => (s || '').replace(/\uFE0F/g, ''), ic = (icons.result || []).find((x) => bare(x.emoji) === '🏆')?.custom_emoji_id;
  const made = await botApi<{ message_thread_id: number }>(token, 'createForumTopic', { chat_id: chat, name: 'Турниры', ...(ic ? { icon_custom_emoji_id: ic } : {}) });
  if (!made.ok) { console.warn('tour topic', where, made.description); return null; }
  await h.setSetting(key, String(made.result!.message_thread_id));
  await botApi(token, 'closeForumTopic', { chat_id: chat, message_thread_id: made.result!.message_thread_id });
  return { chat, topic: made.result!.message_thread_id };
}
const gone = (r: TgAnswer) => !r.ok && /thread not found|TOPIC_DELETED|TOPIC_ID_INVALID/i.test(r.description || '');
/** One message. Returns ms to wait if it has to go once more. */
export async function sendTour(env: Env, h: HubLike, m: TMsg, mark: (team: number, chat: string, msg: number) => void, markShot: (id: string, chat: string, msg: number) => void): Promise<number> {
  const token = env.BOT_TOKEN; if (!token) return 0;
  const host = await appHost(h), base = { parse_mode: 'HTML', link_preview_options: { is_disabled: true } };
  if (m.k === 'dm') {
    let r = await botApi(token, 'sendMessage', { ...base, chat_id: m.tg, text: m.html, reply_markup: await keys(env, host, m.kb, false) }); const w = waitAsked(r); if (w) return w * 1000 + 500;
    if (!r.ok && !/blocked|deactivated|chat not found/i.test(r.description || '')) { if (/^network|HTTP 5/.test(r.description || '')) return 5000; r = await botApi(token, 'sendMessage', { ...base, chat_id: m.tg, text: plainHtml(m.html), reply_markup: await keys(env, host, m.kb, true) }); if (!r.ok) console.warn('tour message', r.description); }
    return 0;
  }
  if (m.k === 'edit') { const r = await botApi(token, 'editMessageText', { ...base, chat_id: m.chat, message_id: m.msg, text: m.html, reply_markup: (await keys(env, host, m.kb, false)) ?? { inline_keyboard: [] } }), w = waitAsked(r); return w ? w * 1000 + 500 : 0; }
  let t = await topic(env, h, m.k);
  for (let go = 0; t && go < 2; go++) {
    const kb = await keys(env, host, m.kb, false), at = { chat_id: t.chat, message_thread_id: t.topic };
    const img = m.k === 'staff' && m.img ? await h.chatImgGet(m.img) : null, d = img && /^data:(image\/[a-z]+);base64,(.+)$/.exec(img);
    if (d) {
      const r = await botApiForm<{ message_id: number }>(token, 'sendPhoto', { ...Object.fromEntries(Object.entries(at).map(([k, v]) => [k, String(v)])), caption: m.html, parse_mode: 'HTML', ...(kb ? { reply_markup: JSON.stringify(kb) } : {}) }, { field: 'photo', name: 'shot.jpg', type: d[1], data: Uint8Array.from(atob(d[2]), (c) => c.charCodeAt(0)) });
      const w = waitAsked(r); if (w) return w * 1000 + 500; if (gone(r)) { t = await topic(env, h, m.k, true); continue; } if (r.ok) { if (m.k === 'staff' && m.shot && r.result) markShot(m.shot, t.chat, r.result.message_id); return 0; }
    }
    const body = { ...base, ...at, text: m.html, reply_markup: kb };
    let r = await lineUp(env, h, t.chat, 'sendMessage', body);
    if (gone(r)) { t = await topic(env, h, m.k, true); continue; }
    if (!r.ok) r = await lineUp(env, h, t.chat, 'sendMessage', { ...body, text: plainHtml(m.html), reply_markup: await keys(env, host, m.kb, true) });
    if (r.ok && r.result && m.k === 'staff' && m.team) mark(m.team, t.chat, r.result.message_id);
    if (!r.ok) console.warn('tour post', m.k, r.description);
    return 0;
  }
  return 0;
}

/** The pictures of the group: the poster of the announcement, the bracket when it begins, the champion. Without a picture the same text goes out. */
export async function postTour(env: Env, h: HubLike, what: 'open' | 'grid' | 'win', t: Tour, d: CardTour, textOnly: boolean): Promise<boolean> {
  const token = env.BOT_TOKEN, host = await appHost(h); let at = await topic(env, h, 'hub'); if (!token || !at) return false;
  const N = new Map(d.teams.map((x) => [x.id, x.name])), html = what === 'open' ? openPost(t, t.cfg.start - t.ck) : what === 'grid' ? gridPost(t, d.teams.length) : winPost(t, d.top, N, d.teams.find((x) => x.id === d.top[0])?.who.map((x) => x.nick) ?? []);
  const kb = await keys(env, host, what === 'open' ? [[{ text: 'Подать заявку', icon: 'ticket', start: `tour_${t.id}` }], [{ text: 'Открыть турнир', icon: 'trophy', url: link(t.id) }]] : [[{ text: 'Открыть сетку', icon: 'trophy', url: link(t.id) }]], false);
  const img = textOnly ? null : await draw(env, h, () => ({ html: (what === 'open' ? openCard : what === 'grid' ? gridCard : winCard)(`https://${host}/`, t, d), size: TOUR_SIZE }));
  for (let go = 0; go < 2 && at; go++) {
    const send = (text: string): Promise<TgAnswer> => (img ? botApiForm(token, 'sendPhoto', { chat_id: at!.chat, message_thread_id: String(at!.topic), caption: text, parse_mode: 'HTML', reply_markup: JSON.stringify(kb) }, { field: 'photo', name: 'tour.jpg', type: 'image/jpeg', data: img }) : botApi(token, 'sendMessage', { chat_id: at!.chat, message_thread_id: at!.topic, text, parse_mode: 'HTML', reply_markup: kb, link_preview_options: { is_disabled: true } }));
    let r = await send(html); const w = waitAsked(r); if (w && w <= 15) { await pause(w * 1000 + 300); r = await send(html); }
    if (gone(r)) { at = await topic(env, h, 'hub', true); continue; }
    if (!r.ok) r = await send(plainHtml(html)); if (!r.ok) throw new Error('tour picture: ' + r.description);
    return true;
  }
  return false;
}

/* ---------------- the webhook ---------------- */
export const TOUR_ERR: Record<string, string> = { not_found: 'Этого турнира больше нет.', no_team: 'Ты уже не в этой команде.', is_cap: 'Ты капитан. Снять команду можно на странице турнира.', started: 'Турнир уже начался.', early: 'Чек-ин ещё не открыт.', not_full: 'В команде не хватает игроков. Поставь замену на странице турнира.', not_ok: 'Заявку ещё не приняли.', not_cap: 'Отметиться может только капитан.', mate_in_team: 'Игрок уже играет в другой команде этого турнира.', bad_state: 'Сейчас так нельзя.' };
export async function onTourButton(env: Env, h: HubStub, host: string, cb: CbQuery, staff: () => Promise<boolean>): Promise<void> {
  const token = env.BOT_TOKEN!, m = /^to:([lcyrn]):(\d+)$/.exec(String(cb.data)), say = (text: string, show_alert = false) => botApi(token, 'answerCallbackQuery', { callback_query_id: cb.id, text: text.slice(0, 200), show_alert });
  if (!m) { await say('Кнопка устарела'); return; }
  const team = Number(m[2]), me = await h.reporter(cb.from as TgUser), who = { tg: cb.from.id, nick: me?.nick ?? cb.from.first_name ?? String(cb.from.id) };
  if ('yrn'.includes(m[1])) {
    if (!(await staff())) { await say('Решать может владелец или админ', true); return; }
    const r = await tourApi(h).tourAdminTeam(who, team, m[1] === 'y' ? 'ok' : m[1] === 'r' ? 'res' : 'no');
    await say(r.ok ? (r.st === 'ok' ? 'Команда принята' : r.st === 'res' ? (m[1] === 'y' ? 'Мест нет, команда в запасе' : 'Команда в запасе') : 'Заявка отклонена') : r.error === 'mate_in_team' ? `${r.nick} уже играет в другой команде` : TOUR_ERR[r.error ?? ''] || 'Не получилось', !r.ok);
    return;
  }
  const r = await tourApi(h).tourTap(who, m[1], team);
  if (!r.ok) { await say(TOUR_ERR[r.error ?? ''] || 'Не получилось, открой турнир в приложении.', true); if (r.error !== 'no_team') return; }
  else await say(m[1] === 'l' ? 'Ты вышел из команды' : 'Отметил, вы в деле');
  if (cb.message) { const kb = await keys(env, host, [[{ text: 'Открыть турнир', icon: 'trophy', app: '/' }]], false); await botApi(token, 'editMessageReplyMarkup', { chat_id: cb.message.chat.id, message_id: cb.message.message_id, reply_markup: kb }); }
  if (r.ok) await dm(token, host, cb.from.id, m[1] === 'l' ? `${em('door')} Ты вышел из команды ${b(String(r.team ?? ''))}. Капитан уже знает.` : `${em('yes')} Команда ${b(String(r.team ?? ''))} отметилась. Жди начала, бот напишет, когда играть.`);
}
/** An answer to a screenshot in the staff's topic: the score. true = it was ours. */
export async function onTourText(env: Env, h: HubStub, m: { message_id: number; message_thread_id?: number; chat: { id: number }; from?: TgUser; text?: string; reply_to_message?: { message_id: number } }, staff: () => Promise<boolean>): Promise<boolean> {
  const re = /(\d{1,2})\s*[:\-–—]\s*(\d{1,2})/g, text = m.text || ''; if (!m.reply_to_message || !m.from || !/^\s*(\d{1,2}\s*[:\-–—]\s*\d{1,2}[\s,;]*){1,5}$/.test(text)) return false;
  const nums = [...text.matchAll(re)].map((x) => [Number(x[1]), Number(x[2])] as [number, number]);
  if (!(await staff())) return false;
  const me = await h.reporter(m.from), r = await tourApi(h).tourReply({ tg: m.from.id, nick: me?.nick ?? m.from.first_name ?? String(m.from.id) }, String(m.chat.id), m.reply_to_message.message_id, nums); if (!r) return false;
  const E: Record<string, string> = { bad_score: 'Проверь счёт: ничьей быть не может, а в BO3 нужны карты до двух побед.', extra_map: 'Матч решился раньше, лишняя карта.', next_done: 'Следующий матч уже сыгран. Сначала сними его результат на странице турнира.', not_open: 'Соперники ещё не известны.' };
  await botApi(env.BOT_TOKEN!, 'sendMessage', { chat_id: m.chat.id, message_thread_id: m.message_thread_id, parse_mode: 'HTML', reply_parameters: { message_id: m.message_id, allow_sending_without_reply: true }, text: r.ok ? `${em('yes')} Записал: ${b(String(r.a))} ${b(nums.length > 1 ? String(r.s) : String(r.maps))} ${b(String(r.b))}${nums.length > 1 ? ` (${esc(String(r.maps))})` : ''}.${r.over ? '' : ' Матч ещё не закончен, жду остальные карты.'}` : `${em('no')} ${E[r.error ?? ''] ?? 'Не получилось, внеси счёт на странице матча.'}` });
  return true;
}
/** /start tour_<id>[_<match>]: from a post to the page of the tournament. */
export async function tourStart(env: Env, h: HubStub, host: string, from: TgUser, id: number, n = 0): Promise<void> {
  const t = await tourApi(h).tourPub(id) as { ok: boolean; st?: T.TSt; cfg?: T.TCfg; regTill?: number }, reg = await h.reporter(from);
  if (!t.ok || !t.cfg) { await dm(env.BOT_TOKEN!, host, from.id, `${em('trophy')} Этого турнира больше нет.`, { text: 'Открыть Clutch', icon: 'game' }); return; }
  const text = q(`${em('trophy')} <b>${esc(t.cfg.title.toUpperCase())}</b>`) + `${em('calendar')} Начало ${b(msk(t.cfg.start))}${t.cfg.prize ? `\n${em('gift')} Приз: ${b(t.cfg.prize)}` : ''}\n\n` +
    (!reg ? 'Сначала пройди регистрацию, это пара минут. Потом открой «Ещё» → «Турниры» и подай заявку.' : t.st === 'reg' ? `Заявки до ${b(msk(t.regTill ?? 0))}. Нужны название команды и ники тиммейтов.` : t.st === 'live' || t.st === 'check' ? 'Приём заявок закончился, но за сеткой можно следить.' : 'Турнир закончился, результаты на странице.');
  await botApi(env.BOT_TOKEN!, 'sendMessage', { chat_id: from.id, text, parse_mode: 'HTML', reply_markup: await keys(env, host, [[{ text: !reg ? 'Пройти регистрацию' : n ? 'Открыть матч' : t.st === 'reg' ? 'Открыть и подать заявку' : 'Открыть турнир', icon: reg ? 'trophy' : 'shield', app: reg ? link(id, n) : '/' }]], false) });
}
