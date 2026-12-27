// Anti-cheat: a player is called for a check, a call with screen sharing (the owner's choice, 27.12).
//   called → the player sees it (15 minutes to answer) → «Я готов» → the inspector replies to the card with a Telegram call link
//   → verdict: «Чисто», «Читы» (needs a proof, ban for good, ELO back to whoever lost), «Ушёл» (ban until the check is passed).
// Everything happens in the staff group's topic «Проверки»: complaints, one card per check, the talk with the player through the bot.
import type { Env } from './worker';
import type { Hub, Punishment } from './hub';
import { botApi, waitAsked, type TgUser } from './telegram';
import { appUrl, em, esc, dm } from './botui';
import { appHost } from './hubposts';
import { actor, lineUp, logCheck, logPunish, mskFull, personLink, plainHtml, pubCheck, STAFF_TOPICS, staffTopic, type Actor } from './staff';
import { can, roleFor } from './admin';
import type { CbQuery } from './matchreg';

type HubStub = DurableObjectStub<Hub>;
const MIN = 60_000;

/** answer: from the moment the player saw the call; link: the inspector's time to send it; long / end: a call without a verdict; poll: is the match over; clean: not called again for old complaints. */
export const CK = { answer: 15 * MIN, warn: 5 * MIN, link: 15 * MIN, ping: 5 * MIN, long: 40 * MIN, end: 120 * MIN, poll: 15_000, clean: 7 * 86_400_000 };
/** What the player is told. */
export const CHECK_WHY: Record<string, string> = { rep: 'Жалобы на читы (п. 2.3)', stat: 'Подозрительная статистика', sus: 'Подозрение античита', plan: 'Плановая проверка' };

/** hold: in a match now, the call goes out after it; wait: sent, not seen; seen: the clock runs; later: moved; ready: waits for the link; call: the link is sent; ref: refused, banned until the check. */
export type CheckSt = 'hold' | 'wait' | 'seen' | 'later' | 'ready' | 'call' | 'ref' | 'done';
export type CheckVerdict = 'clean' | 'cheat' | 'void' | 'ban';
export type CheckJob = 'start' | 'warn' | 'miss' | 'time' | 'ping' | 'nolink' | 'long' | 'end';
export interface Check {
  id: number; tg: number; nick: string; gid: string; user: string; device: string; st: CheckSt; by: number; byNick: string; byUser: string; why: string; note: string; match: number;
  at: number; sent: number; seen: number; due: number; warned: boolean; ready: number; taker: number; takerNick: string; takerUser: string; link: string; callAt: number;
  later: number; // 0 not asked, 1 asked, 2 moved, 3 refused
  ask: number; // minutes asked for
  joined: number; chat: string; msg: number; proof: string; ban: number; nodm: boolean; verdict: CheckVerdict | ''; done: number; doneBy: string;
}
export type CheckPatch = Partial<{ st: CheckSt; due: number; warned: number; seen: number; ready: number; taker: number; takerNick: string; takerUser: string; link: string; callAt: number; later: number; ask: number; joined: number; proof: string; nodm: number; verdict: string; done: number }>;
export interface CheckMe { id: number; st: CheckSt; why: string; match: number; left: number; link: string; later: number; ask: number; ban: number }
export interface CheckCard {
  tg: number; nick: string; gid: string; user: string; device: string; elo: number; played: number; kd: string; avg: string; wr: number; created: number; online: boolean; busy: boolean; banned: boolean; people: number; total: number;
  past: { id: number; verdict: string; at: number }[]; mates: { tg: number; nick: string; n: number }[]; warns: number; bans: number;
}

/** The reason of a ban that ends with the check. Its text also tells the app and the logs that the term is «до проверки». */
export const checkBanText = (id: number) => `Отказ от проверки #${id} (п. 2.5)`;
export const isCheckBan = (reason: string) => /^Отказ от проверки #\d+/.test(reason);

/** The next thing the clock does with a check. */
export function checkStep(c: Pick<Check, 'st' | 'due' | 'warned' | 'ready' | 'callAt'>): { what: CheckJob; at: number } | null {
  switch (c.st) {
    case 'hold': return { what: 'start', at: c.due };
    case 'seen': return c.warned ? { what: 'miss', at: c.due } : { what: 'warn', at: c.due - CK.warn };
    case 'later': return { what: 'time', at: c.due };
    case 'ready': return c.warned ? { what: 'nolink', at: c.due } : { what: 'ping', at: c.ready + CK.ping };
    case 'call': return c.warned ? { what: 'end', at: c.callAt + CK.end } : { what: 'long', at: c.callAt + CK.long };
    default: return null;
  }
}

const hhmm = (ts: number) => mskFull(ts).slice(11);
const day = (ts: number) => mskFull(ts).slice(0, 5);
const q = (t: string) => `<blockquote>${t}</blockquote>\n`;
type Kb = { text: string; callback_data?: string; url?: string; web_app?: { url: string } }[][];
const VERDICT: Record<string, string> = { clean: 'чисто', cheat: 'читы', ban: 'забанен вручную', void: 'не состоялась' };

/* ---------------- the topic «Проверки» ---------------- */

/** The topic in the staff group, made on the first need. Unlike the others it stays open: the inspectors write there. */
async function acTopic(env: Env, h: HubStub, fresh = false): Promise<{ chat: string; topic: number } | null> {
  if (fresh) await h.setSetting('staff_checks', null);
  const have = await staffTopic(h, 'checks');
  if (have) return have;
  const chat = await h.getSetting('staff_chat'), token = env.BOT_TOKEN;
  if (!chat || !token) return null;
  const lock = 'actopic:' + chat + ':' + Math.floor(Date.now() / 30_000);
  if (!(await h.once(lock))) { // somebody else is making it now
    for (let i = 0; i < 12; i++) { await new Promise((r) => setTimeout(r, 400)); const t = await staffTopic(h, 'checks'); if (t) return t; }
    return null;
  }
  const T = STAFF_TOPICS.find((x) => x.kind === 'checks')!;
  const icons = await botApi<{ emoji?: string; custom_emoji_id?: string }[]>(token, 'getForumTopicIconStickers', {}), bare = (s?: string) => (s || '').replace(/\uFE0F/g, '');
  const icon = T.icons.map((w) => (icons.result || []).find((x) => bare(x.emoji) === bare(w))?.custom_emoji_id).find(Boolean);
  const made = await botApi<{ message_thread_id: number }>(token, 'createForumTopic', { chat_id: chat, name: T.name, ...(icon ? { icon_custom_emoji_id: icon } : {}) });
  if (!made.ok) {
    console.warn('check topic', made.description);
    const own = Number((await h.getSetting('owner_id')) || 0);
    if (own && (await h.once('actopicfail:' + new Date().toISOString().slice(0, 13)))) await h.notify(own, 'ticket', 'Бот не смог создать тему «Проверки»', `Проверь, что бот админ стафф-группы с правом «Управление темами». Telegram ответил: ${made.description || '?'}`);
    return null;
  }
  const t = { chat, topic: made.result!.message_thread_id };
  await h.setSetting('staff_checks', String(t.topic));
  await botApi(token, 'sendMessage', { chat_id: chat, message_thread_id: t.topic, parse_mode: 'HTML', text: helpText() });
  return t;
}

const helpText = () => q('🛡 <b>Проверки античита</b>') +
  'Сюда приходят жалобы на читы, подозрительная статистика и все вызовы.\n\n' +
  '<b>Вызвать игрока:</b> кнопка под жалобой, «Вызвать на проверку» в админке или <code>/check ник</code> прямо здесь.\n' +
  '<b>Когда игрок готов:</b> Telegram → «Звонки» → «Новый звонок» → ссылка на звонок. Ответь этой ссылкой на карточку проверки, игрок получит кнопку «Подключиться».\n' +
  '<b>Написать игроку:</b> ответь на карточку обычным текстом, бот передаст. Его ответы придут сюда же.\n' +
  '<b>Читы:</b> нажми «Читы» и пришли доказательство ответом, потом выбери пункт правил.\n\n' +
  'Не просите пароли, коды из СМС и удалённый доступ. Переписки игрока не читаем: в Telegram смотрим только подписки и поиск по слову «чит».';

/** A message into the topic, as an answer to the check's card if there is one. Returns its id (0 = it waits for Telegram's limit). */
async function acSend(env: Env, h: HubStub, html: string, kb?: Kb, opt: { c?: Check; kind?: 'card' | 'note' | 'proof'; reply?: number } = {}): Promise<number | null> {
  let t = await acTopic(env, h);
  for (let go = 0; t && go < 2; go++) {
    const re = opt.reply || (opt.c && opt.kind !== 'card' && opt.c.chat === t.chat ? opt.c.msg : 0);
    const body: Record<string, unknown> = { chat_id: t.chat, message_thread_id: t.topic, text: html, parse_mode: 'HTML', link_preview_options: { is_disabled: true }, ...(kb ? { reply_markup: { inline_keyboard: kb } } : {}), ...(re ? { reply_parameters: { message_id: re, allow_sending_without_reply: true } } : {}) };
    const after = opt.kind === 'card' && opt.c ? 'chk:' + opt.c.id : '';
    let r = await lineUp(env, h, t.chat, 'sendMessage', body, after);
    if (!r.ok && /thread not found|TOPIC_DELETED|TOPIC_ID_INVALID/i.test(r.description || '')) { t = await acTopic(env, h, true); continue; } // the topic was deleted: a new one
    if (!r.ok) r = await lineUp(env, h, t.chat, 'sendMessage', { ...body, text: plainHtml(html) }, after);
    if (!r.ok) { console.warn('check message refused', r.description); return null; }
    const id = r.result?.message_id ?? 0;
    if (id && opt.c) await h.checkMsg(t.chat, id, opt.c.id, opt.kind || 'note');
    return id;
  }
  return null;
}

/** 👍 on a message: «passed on», without one more line in the chat. */
async function react(env: Env, chat: string | number, msg: number): Promise<void> {
  await botApi(env.BOT_TOKEN!, 'setMessageReaction', { chat_id: chat, message_id: msg, reaction: [{ type: 'emoji', emoji: '👍' }] });
}

/* ---------------- the card of a check ---------------- */

function dossier(d: CheckCard): string {
  const rows = [`👤 ${personLink(d.nick, d.tg, d.user)} · <code>${d.tg}</code>`, `🎮 WalkerX ID <code>${esc(d.gid)}</code> · ${d.device === 'pc' ? '💻 ПК' : '📱 телефон'}`,
    `${em('elo')} ${d.played < 10 ? `Калибровка ${d.played}/10` : `<b>${d.elo}</b> ELO · матчей ${d.played}`} · K/D <b>${d.kd}</b> · AVG <b>${d.avg}</b> · побед ${d.wr}%`,
    `🚩 Жалоб на читы за 7 дней: <b>${d.total}</b>${d.total ? ` (от ${d.people} ${plural(d.people, 'игрока', 'игроков', 'игроков')})` : ''}`];
  rows.push(d.past.length ? `🗂 Прошлые проверки: ${d.past.map((p) => `#${p.id} ${VERDICT[p.verdict] || '?'} (${day(p.at)})`).join(', ')}` : '🗂 Раньше не проверяли');
  if (d.mates.length) rows.push(`👥 Играл в пати: ${d.mates.map((m) => `${personLink(m.nick, m.tg)} (${m.n})`).join(', ')}`);
  rows.push(`📅 В проекте с ${mskFull(d.created).slice(0, 10)}${d.warns || d.bans ? ` · варнов ${d.warns}, банов ${d.bans}` : ''}`);
  return rows.join('\n');
}
function plural(n: number, a: string, b: string, c: string): string { const x = n % 10, y = n % 100; return x === 1 && y !== 11 ? a : x > 1 && x < 5 && (y < 10 || y > 20) ? b : c; }

function status(c: Check): string {
  const nodm = c.nodm ? '\n⚠️ Бот не смог ему написать, вызов виден только в приложении.' : '';
  switch (c.st) {
    case 'hold': return '⏸ <b>Он сейчас в матче.</b> Вызов уйдёт сразу после игры. Не предупреждай его.';
    case 'wait': return `📨 <b>Вызов отправлен в ${hhmm(c.sent || c.at)}.</b> Игрок его ещё не видел, 15 минут пойдут, когда увидит.${nodm}`;
    case 'seen': return `👀 <b>Увидел вызов.</b> Должен ответить до <b>${hhmm(c.due)}</b> МСК.${c.later === 3 ? ' Перенос не разрешён.' : ''}`;
    case 'later': return `🕒 <b>Проверка перенесена на ${hhmm(c.due)} МСК.</b> Матчи ему закрыты.`;
    case 'ready': return `✅ <b>Готов к звонку с ${hhmm(c.ready)}.</b> Ответь на эту карточку ссылкой на звонок до <b>${hhmm(c.due)}</b> МСК.${c.ban ? '\nУже уходил от проверки, сейчас в бане.' : ''}`;
    case 'call': return `📞 <b>Звонок с ${hhmm(c.callAt)}.</b> Проверяет ${personLink(c.takerNick, c.taker, c.takerUser)}.${c.joined ? ` Игрок нажал «Подключиться» в ${hhmm(c.joined)}.` : ''}`;
    case 'ref': return '🚪 <b>Отказ от проверки.</b> Бан до проверки. Когда игрок захочет её пройти, сюда придёт сообщение.';
    default: return { clean: '✅ <b>Чисто.</b> Поиск матчей открыт.', cheat: '⛔ <b>Читы. Бан навсегда.</b>', ban: '⛔ <b>Игрока забанили вручную.</b> Проверка закрыта.', void: '🚫 <b>Проверка не состоялась.</b> Наказания нет.' }[c.verdict || 'void'] + (c.doneBy ? ` · ${esc(c.doneBy)}, ${hhmm(c.done)}` : '');
  }
}

const cardHtml = (c: Check, d: CheckCard | null) => q(`🛡 <b>Проверка #${c.id} · ${esc(c.nick)}</b>`) + (d ? dossier({ ...d, past: d.past.filter((x) => x.id !== c.id) }) + '\n' : '') +
  `📝 Причина: <b>${esc(CHECK_WHY[c.why] || CHECK_WHY.sus)}</b>${c.match ? ` · матч #${c.match}` : ''}${c.note ? `\n💬 ${esc(c.note)}` : ''}\n🙋 Вызвал: ${personLink(c.byNick, c.by, c.byUser)}\n\n${status(c)}`;

function cardKb(c: Check): Kb {
  const x = { text: '🚫 Отменить вызов', callback_data: `ck:q:x:${c.id}` };
  if (c.st === 'call') return [[{ text: '✅ Чисто', callback_data: `ck:q:ok:${c.id}` }, { text: '⛔ Читы', callback_data: `ck:bad:${c.id}` }], [{ text: '🚪 Ушёл с проверки', callback_data: `ck:q:ref:${c.id}` }, x]];
  if (c.st === 'ref') return [[{ text: '🚫 Снять бан без проверки', callback_data: `ck:q:x:${c.id}` }]];
  return c.st === 'done' ? [] : [[x]];
}

async function sendCard(env: Env, h: HubStub, c: Check): Promise<number | null> { return acSend(env, h, cardHtml(c, await h.checkCard(c.tg)), cardKb(c), { c, kind: 'card' }); }
/** The card always tells how things stand now. */
async function refreshCard(env: Env, h: HubStub, c: Check): Promise<void> {
  if (!c.msg || !c.chat) return;
  const body = { chat_id: c.chat, message_id: c.msg, text: cardHtml(c, await h.checkCard(c.tg)), parse_mode: 'HTML', link_preview_options: { is_disabled: true }, reply_markup: { inline_keyboard: cardKb(c) } };
  const r = await botApi(env.BOT_TOKEN!, 'editMessageText', body), wait = waitAsked(r);
  if (wait) await h.tgPush(c.chat, 'editMessageText', body, '', wait);
}

/* ---------------- what the player gets ---------------- */

/** Private message with any buttons; false = the player closed the chat with the bot. */
async function tell(env: Env, tg: number, html: string, kb?: Kb): Promise<boolean> {
  const body = { chat_id: tg, text: html, parse_mode: 'HTML', link_preview_options: { is_disabled: true }, ...(kb ? { reply_markup: { inline_keyboard: kb } } : {}) };
  let r = await botApi(env.BOT_TOKEN!, 'sendMessage', body);
  const wait = waitAsked(r);
  if (wait && wait <= 15) { await new Promise((x) => setTimeout(x, wait * 1000 + 300)); r = await botApi(env.BOT_TOKEN!, 'sendMessage', body); }
  if (!r.ok && !/blocked|deactivated|chat not found/i.test(r.description || '')) r = await botApi(env.BOT_TOKEN!, 'sendMessage', { ...body, text: plainHtml(html) });
  return !!r.ok;
}
const openApp = (host: string, text: string) => ({ text, web_app: { url: appUrl(host) } });

/** What the inspector looks at, by device. The app shows the same list. */
export const SHOW: Record<'mobile' | 'pc', string[]> = {
  mobile: ['Настройки телефона: «О телефоне» и список всех приложений', 'Файлы: «Загрузки» и папку игры', 'WalkerX: версию и свой профиль', 'Telegram: подписки и поиск по слову «чит», переписки не открываем'],
  pc: ['Диспетчер задач: что запущено и автозагрузку', 'Проводник: «Загрузки», корзину и папку игры', 'WalkerX: версию и свой профиль', 'Telegram: подписки и поиск по слову «чит», переписки не открываем'],
};
const SAFE = '🔒 Античит никогда не просит пароль, код из СМС и удалённый доступ. Если просят, это мошенник.';

async function callPlayer(env: Env, h: HubStub, c: Check): Promise<void> {
  const host = await appHost(h);
  await h.notify(c.tg, 'punish', 'Тебя вызвали на проверку', `Причина: ${CHECK_WHY[c.why] || CHECK_WHY.sus}. Открой приложение и ответь за 15 минут.`);
  const ok = await tell(env, c.tg, q(`${em('shield')} <b>ТЕБЯ ВЫЗВАЛИ НА ПРОВЕРКУ</b>`) +
    `<b>Проверка #${c.id}</b>${c.match ? ` · матч #${c.match}` : ''}\n${em('warn')} Причина: <b>${esc(CHECK_WHY[c.why] || CHECK_WHY.sus)}</b>\n\n` +
    'Проверка идёт в звонке Telegram с показом экрана, минут десять. Поиск матчей закрыт, пока она не закончится.\n\n' +
    `${em('timer')} Ответь за <b>15 минут</b>. Отказ или игнор = бан до проверки (п. 2.5).\nДо конца проверки не удаляй файлы и приложения.\n\n${SAFE}`,
    [[{ text: '✅ Я готов', callback_data: `cp:ok:${c.id}` }], [{ text: '🕒 Не могу сейчас', callback_data: `cp:late:${c.id}` }, openApp(host, 'Открыть Clutch')]]);
  if (!ok) { const n = await h.checkSet(c.id, [c.st], { nodm: 1 }); if (n) await refreshCard(env, h, n); }
}

/** The call in the public «Наказание» topic: goes out together with the call itself. */
async function postCall(env: Env, h: HubStub, c: Check): Promise<void> {
  await pubCheck(env, h, '🛡 <b>Вызов на проверку</b>', c, { nick: c.byNick, tg: c.by, user: c.byUser }, `📝 <b>Причина:</b> ${esc(CHECK_WHY[c.why] || CHECK_WHY.sus)}\n⏳ <b>Поиск матчей:</b> закрыт до конца проверки`);
}

/* ---------------- steps ---------------- */

/** Calls a player: from the admin panel, a complaint or /check. */
export async function startCheck(env: Env, h: HubStub, p: { by: TgUser; byNick: string; byRole: string; tg: number; why: string; note?: string; match?: number | null }): Promise<{ ok: true; c: Check } | { ok: false; error: string }> {
  if (!(await acTopic(env, h))) return { ok: false, error: 'ck_group' };
  const r = await h.checkNew({ by: p.by.id, byNick: p.byNick, byUser: p.by.username || '', byRole: p.byRole, tg: p.tg, why: p.why, note: (p.note || '').trim(), match: p.match || null });
  if (!r.ok) return r;
  const c = r.c;
  await sendCard(env, h, c);
  const cur = (await h.checkGet(c.id)) || c;
  if (cur.st === 'wait') { await callPlayer(env, h, cur); await postCall(env, h, cur); }
  const faced = await h.checkFaced(p.by.id, p.tg);
  await logCheck(env, h, '🛡 <b>Вызов на проверку</b>', cur, { nick: p.byNick, tg: p.by.id, user: p.by.username }, `📝 <b>Причина:</b> ${esc(CHECK_WHY[cur.why])}${cur.note ? ' · ' + esc(cur.note) : ''}${faced ? `\n⚠️ Проверяющий играл против него в матче #${faced}` : ''}`);
  return { ok: true, c: cur };
}
export const CHECK_ERR: Record<string, string> = {
  no_player: 'Игрок не найден', self: 'Себя вызвать нельзя', ck_staff: 'Стафф вызывает админ, админа только владелец', ck_active: 'Этот игрок уже вызван', ck_banned: 'Игрок и так в бане',
  ck_clean: 'Его проверили меньше недели назад, новых жалоб нет. Вызвать может админ', ck_group: 'Сначала подключи стафф-группу: напиши в ней /staff', ck_state: 'Проверка уже в другом состоянии', ck_admin: 'Это может только админ',
};

/** The player looks at the call: the 15 minutes start. */
export async function seenCheck(env: Env, h: HubStub, tg: number): Promise<Check | null> {
  const c = await h.checkOf(tg);
  if (!c || c.st !== 'wait') return c;
  const n = await h.checkSet(c.id, ['wait'], { st: 'seen', seen: Date.now(), due: Date.now() + CK.answer, warned: 0 });
  if (n) await refreshCard(env, h, n);
  return n ?? c;
}

/** «Я готов» (also from the ban screen, after a refusal). */
export async function readyCheck(env: Env, h: HubStub, tg: number): Promise<Check | null> {
  const c = await h.checkOf(tg), now = Date.now();
  if (!c) return null;
  const n = await h.checkSet(c.id, ['wait', 'seen', 'later', 'ref'], { st: 'ready', seen: c.seen || now, ready: now, due: now + CK.link, warned: 0 });
  if (!n) return c.st === 'ready' || c.st === 'call' ? c : null;
  await refreshCard(env, h, n);
  // the one who called is asked first; after a refusal, whoever is there
  const list = c.st === 'ref' || !n.by ? await h.checkPeople() : [{ tg: n.taker || n.by, nick: n.takerNick || n.byNick }];
  await acSend(env, h, `${list.map((p) => personLink(p.nick, p.tg)).join(', ')}${list.length ? ', ' : ''}<b>${esc(n.nick)} готов к звонку.</b>\nСоздай ссылку: Telegram → «Звонки» → «Новый звонок» → ссылка на звонок. Ответь ею на это сообщение до <b>${hhmm(n.due)}</b> МСК.` +
    (c.st === 'ref' ? `\n🚪 Он ушёл от проверки ${mskFull(c.seen || c.at).slice(0, 16)}, мог почистить телефон.` : ''), undefined, { c: n });
  for (const p of list) await h.notify(p.tg, 'ticket', `${n.nick} готов к проверке`, 'Кинь ссылку на звонок в тему «Проверки».');
  await tell(env, tg, q(`${em('yes')} <b>ЖДЁМ АНТИЧИТ</b>`) + `Сейчас придёт кнопка «Подключиться» к звонку. Обычно это пара минут.\n\n<b>В звонке:</b> включи показ экрана (кнопка камеры → «Экран телефона») и покажи:\n${SHOW[n.device === 'pc' ? 'pc' : 'mobile'].map((x, i) => `${i + 1}. ${x}`).join('\n')}\n\nЕсли надо что-то сказать античиту, просто напиши сюда.`);
  return n;
}

/** «Не могу сейчас»: once, up to 2 hours, the anti-cheat decides. */
export async function askLater(env: Env, h: HubStub, tg: number, min: number): Promise<{ ok: boolean; error?: string }> {
  const c = await h.checkOf(tg);
  if (!c || !['wait', 'seen'].includes(c.st)) return { ok: false, error: 'ck_state' };
  if (c.later) return { ok: false, error: c.later === 1 ? 'ck_asked' : 'ck_once' };
  if (![30, 60, 120].includes(min)) return { ok: false, error: 'bad_min' };
  const now = Date.now(), n = await h.checkSet(c.id, [c.st], { st: 'seen', later: 1, ask: min, ...(c.st === 'wait' ? { seen: now, due: now + CK.answer, warned: 0 } : {}) });
  if (!n) return { ok: false, error: 'ck_state' };
  await refreshCard(env, h, n);
  await acSend(env, h, `🕒 <b>${esc(n.nick)} просит перенести проверку на ${minText(min)}</b>, до ${hhmm(now + min * MIN)} МСК.\n${n.by ? personLink(n.byNick, n.by, n.byUser) + ', р' : 'Р'}ешай до ${hhmm(n.due)}: пока молчишь, его 15 минут идут.`, [[{ text: '✅ Разрешить', callback_data: `ck:lok:${n.id}` }, { text: '❌ Нельзя', callback_data: `ck:lno:${n.id}` }]], { c: n });
  return { ok: true };
}
const minText = (m: number) => (m < 60 ? m + ' минут' : m === 60 ? '1 час' : m / 60 + ' часа');

/** The player pressed «Подключиться». */
export async function joinCheck(env: Env, h: HubStub, tg: number): Promise<void> {
  const c = await h.checkOf(tg);
  if (!c || c.st !== 'call' || c.joined) return;
  const n = await h.checkSet(c.id, ['call'], { joined: Date.now() });
  if (n) await refreshCard(env, h, n);
}

async function linkCheck(env: Env, h: HubStub, c: Check, link: string, by: TgUser, nick: string): Promise<Check | null> {
  const now = Date.now(), n = await h.checkSet(c.id, ['ready', 'call'], { st: 'call', link, callAt: now, warned: 0, due: now + CK.end, joined: 0, taker: by.id, takerNick: nick, takerUser: by.username || '' });
  if (!n) return null;
  await refreshCard(env, h, n);
  await h.notify(n.tg, 'punish', 'Античит ждёт тебя в звонке', 'Открой приложение и нажми «Подключиться».');
  await tell(env, n.tg, q(`📞 <b>АНТИЧИТ ЖДЁТ В ЗВОНКЕ</b>`) + `Подключайся и сразу включи показ экрана: кнопка камеры → «Экран телефона».\nВыйти до конца проверки нельзя, это отказ (п. 2.5).\n\n${SAFE}`, [[{ text: '📞 Подключиться', url: link }], [openApp(await appHost(h), 'Открыть Clutch')]]);
  return n;
}

/** Refused, did not answer or left the call: banned until the check is passed. */
async function refuse(env: Env, h: HubStub, c: Check, by: Actor, byId: number, byNick: string, why: string): Promise<boolean> {
  const again = !!c.ban, r = await h.checkRefuse(c.id, byId, byNick);
  if (!r) return false;
  await refreshCard(env, h, r.c);
  if (!again) await logPunish(env, h, r.p, by, undefined, `🛡 Проверка #${c.id}: ${why}`);
  await h.notify(c.tg, 'punish', 'Бан до проверки', `${why}. Чтобы снять бан, открой приложение и пройди проверку.`);
  await tell(env, c.tg, q(`${em('ban')} <b>БАН ДО ПРОВЕРКИ</b>`) + `${esc(why)}: по правилу 2.5 это отказ.\n\nБан снимется, как только пройдёшь проверку. Когда будешь готов к звонку, нажми кнопку.`, [[{ text: '✅ Пройти проверку', callback_data: `cp:ok:${c.id}` }], [openApp(await appHost(h), 'Открыть Clutch')]]);
  return true;
}

async function clean(env: Env, h: HubStub, c: Check, by: TgUser, nick: string): Promise<boolean> {
  const n = await h.checkDone(c.id, ['call'], 'clean', by.id, nick);
  if (!n) return false;
  await refreshCard(env, h, n);
  await logCheck(env, h, '✅ <b>Проверка пройдена</b>', n, { nick, tg: by.id, user: by.username }, '🔎 <b>Итог:</b> чисто');
  await pubCheck(env, h, '✅ <b>Проверка пройдена</b>', n, { nick, tg: by.id, user: by.username }, `🔎 <b>Итог:</b> чисто, нарушений нет${c.ban ? '\n🔓 Бан до проверки снят' : ''}`);
  await h.notify(n.tg, 'role', 'Проверка пройдена', 'Нарушений нет, поиск матчей снова открыт.');
  await dm(env.BOT_TOKEN!, await appHost(h), n.tg, q(`${em('yes')} <b>ПРОВЕРКА ПРОЙДЕНА</b>`) + `Проверка #${n.id} закрыта, нарушений нет. Поиск матчей снова открыт.\nСпасибо, что играешь честно.`, { text: 'Играть', icon: 'game' });
  return true;
}

/** The call is taken back or came to nothing (the inspector did not come): no punishment. */
async function cancel(env: Env, h: HubStub, c: Check, by: TgUser | null, nick: string, why: string): Promise<boolean> {
  const n = await h.checkDone(c.id, [c.st], 'void', by?.id ?? 0, nick);
  if (!n) return false;
  await refreshCard(env, h, n);
  await logCheck(env, h, '🚫 <b>Проверка отменена</b>', n, by ? { nick, tg: by.id, user: by.username } : nick, `📝 ${esc(why)}`);
  if (c.st === 'hold') return true; // the player never knew
  await pubCheck(env, h, '🚫 <b>Проверка отменена</b>', n, by ? { nick, tg: by.id, user: by.username } : nick, `${by ? '' : `📝 <b>Причина:</b> ${esc(why)}\n`}🔎 <b>Итог:</b> без наказания${c.ban ? ', бан до проверки снят' : ''}`);
  await h.notify(n.tg, 'role', 'Проверка отменена', 'Поиск матчей снова открыт.');
  await dm(env.BOT_TOKEN!, await appHost(h), n.tg, q(`${em('yes')} <b>ПРОВЕРКА ОТМЕНЕНА</b>`) + `${by ? 'Античит отменил' : 'Античит не вышел на связь, поэтому отменяем'} проверку #${n.id}. Поиск матчей снова открыт.`, { text: 'Играть', icon: 'game' });
  return true;
}

/** «Отменить вызов» in the admin panel. Returns the error, '' = done. */
export async function cancelCheck(env: Env, h: HubStub, id: number, by: TgUser, nick: string, role: string): Promise<string> {
  const c = await h.checkGet(id);
  if (!c || c.st === 'done') return 'ck_state';
  if (role === 'anticheat' && (c.st === 'ref' || (c.st === 'call' && c.taker !== by.id))) return 'ck_admin';
  return (await cancel(env, h, c, by, nick, c.st === 'ref' ? 'Бан снят без проверки' : 'Вызов отменён')) ? '' : 'ck_state';
}

/** Rules a check can end with. */
export const CHEAT_RULE: Record<string, [string, string]> = { cheat: ['⛔ Читы · 2.3', 'Читы (п. 2.3)'], emu: ['🖥 Эмулятор · 2.2', 'Эмулятор (п. 2.2)'], root: ['🔓 Рут-права · 2.6', 'Рут-права (п. 2.6)'] };

async function cheater(env: Env, h: HubStub, c: Check, rule: string, by: TgUser, nick: string): Promise<boolean> {
  const why = CHEAT_RULE[rule]?.[1];
  if (!why || !(await h.checkDone(c.id, ['call'], 'cheat', by.id, nick))) return false;
  const act: Actor = { nick, tg: by.id, user: by.username }, reason = `${why}, проверка #${c.id}`, host = await appHost(h);
  const p = await h.punish(by.id, nick, c.tg, 'ban', null, reason, true);
  const n = (await h.checkGet(c.id))!;
  await refreshCard(env, h, n);
  const back = await h.checkRefund(c.tg), card = await h.checkCard(c.tg), authors = await h.repAuthors(c.tg);
  const people = new Set(back.map((x) => x.tg)).size, sum = back.reduce((a, x) => a + x.sum, 0);
  const gave = people ? `\n↩️ Вернули ELO тем, кто ему проиграл: ${sum} (${people} ${plural(people, 'игроку', 'игрокам', 'игрокам')})` : '';
  if (p.ok) await logPunish(env, h, p.p as Punishment, act, undefined, `🛡 Проверка #${c.id}${c.proof ? ` · <a href="${esc(c.proof)}">доказательство</a>` : ''}${gave}`, `🛡 Проверка #${c.id}${gave}`);
  await tell(env, c.tg, q(`${em('ban')} <b>АККАУНТ ЗАБЛОКИРОВАН</b>`) + `Причина: <b>${esc(reason)}</b>\nСрок: <b>навсегда</b>\n\nНе согласен? Напиши в поддержку: «Ещё» → «Поддержка».`, [[openApp(host, 'Открыть Clutch')]]);
  await h.notify(c.tg, 'punish', 'Блокировка', `Причина: ${reason}\nСрок: навсегда`);
  await acSend(env, h, `⛔ <b>${esc(c.nick)} забанен:</b> ${esc(why)}\n${people ? `↩️ Тем, кто проиграл ему за 7 дней, вернулось ELO: ${sum} (${people} ${plural(people, 'игроку', 'игрокам', 'игрокам')}).` : 'За 7 дней никто не терял из-за него ELO.'}` +
    (card?.mates.length ? '\n👥 С кем он играл в пати (п. 2.4), их тоже можно проверить:' : ''), card?.mates.length ? card.mates.map((m) => [{ text: `🛡 ${m.nick} · вместе ${m.n}`, callback_data: `ck:new:${m.tg}:sus` }]) : undefined, { c: n });
  for (const x of back.slice(0, 60)) {
    const lg = x.lg ? ' QUAL' : '', list = x.matches.slice(0, 3).map((m) => '#' + m).join(', ') + (x.matches.length > 3 ? ' и другие' : '');
    // while calibrating the ELO stays hidden
    await h.notify(x.tg, 'elo', x.cal ? 'Читер забанен, рейтинг вернулся' : `+${x.sum} ELO${lg}: читер забанен`, `${c.nick} играл против тебя с нарушением (матч ${list}). Потерянный рейтинг вернулся.`);
    if (back.length <= 25) await dm(env.BOT_TOKEN!, host, x.tg, q(`${em('shield')} <b>ЧИТЕР ЗАБАНЕН</b>`) + `<b>${esc(c.nick)}</b> играл против тебя с нарушением, матч ${list}.\n${x.cal ? 'Потерянный рейтинг вернулся.' : `Вернули тебе <b>+${x.sum} ELO${lg}</b>.`}`, { text: 'Открыть Clutch', icon: 'game' });
  }
  for (const a of authors.slice(0, 40)) if (!back.some((x) => x.tg === a)) await h.notify(a, 'ticket', `Твоя жалоба помогла: ${c.nick} забанен`, why + '. Спасибо, что следишь за честной игрой.');
  return true;
}

/* ---------------- complaints and signals ---------------- */

const repKb = (tg: number, why: string, match: number): Kb => [[{ text: '🛡 Вызвать на проверку', callback_data: `ck:new:${tg}:${why}:${match || 0}` }], [{ text: '👌 Не похоже на читы', callback_data: `ck:rno:${tg}` }]];

export async function postComplaint(env: Env, h: HubStub, r: { tg: number; match: number; note: string; people: number; total: number }, from: { nick: string; tg: number; user?: string }): Promise<boolean> {
  const d = await h.checkCard(r.tg), c = await h.checkOf(r.tg);
  if (!d) return false;
  const hot = r.people >= 3;
  const id = await acSend(env, h, q(`${hot ? '‼️' : '🚩'} <b>Жалоба на читы · ${esc(d.nick)}</b>`) + (hot ? `<b>Уже ${r.people} ${plural(r.people, 'игрок', 'игрока', 'игроков')} за 7 дней.</b>\n` : '') +
    `От: ${personLink(from.nick, from.tg, from.user)} · матч #${r.match}${r.note ? `\n💬 ${esc(r.note)}` : ''}\n\n${dossier(d)}` + (c ? `\n\n🛡 Уже вызван, проверка #${c.id}.` : ''), c || d.banned ? undefined : repKb(r.tg, 'rep', r.match), c ? { c } : {});
  if (hot && !c) for (const p of await h.checkPeople()) await h.notify(p.tg, 'ticket', `На ${d.nick} жалуются: ${r.people} за неделю`, 'Посмотри тему «Проверки» в стафф-группе.');
  return id !== null;
}

/** Results far above what people play (Hub.cheatSignals). */
export async function postSignal(env: Env, h: HubStub, tg: number, text: string, match: number): Promise<void> {
  const d = await h.checkCard(tg);
  if (d && (await h.getSetting('staff_chat'))) await acSend(env, h, q(`📈 <b>Подозрительная статистика · ${esc(d.nick)}</b>`) + `${esc(text)}\n\n${dossier(d)}`, repKb(tg, 'stat', match));
}

/* ---------------- buttons and messages in the topic ---------------- */

const ASK: Record<string, [string, string]> = { ok: ['Точно чисто? Ему снова откроется поиск', '✅ Да, чисто'], ref: ['Точно ушёл? Будет бан до проверки', '🚪 Да, бан до проверки'], x: ['Отменить без наказания?', '🚫 Да, отменить'] };

/** ck:… — the staff's buttons. */
export async function onCheckButton(env: Env, h: HubStub, cb: CbQuery): Promise<void> {
  const token = env.BOT_TOKEN!, answer = (text = '', alert = false) => botApi(token, 'answerCallbackQuery', { callback_query_id: cb.id, text, show_alert: alert });
  const [, act, a1, a2, a3] = String(cb.data).split(':');
  const role = await roleFor(env, h, cb.from.id);
  if (!can(role, 'check')) { await answer('Проверки ведёт Anti-Cheat. Роль выдаёт админ в админ-панели.', true); return; }
  const me = await h.reporter(cb.from), nick = me ? me.nick : cb.from.username || cb.from.first_name || String(cb.from.id);
  const markup = (kb: Kb) => cb.message ? botApi(token, 'editMessageReplyMarkup', { chat_id: cb.message.chat.id, message_id: cb.message.message_id, reply_markup: { inline_keyboard: kb } }) : Promise.resolve(null);
  const stamp = (t: string) => markup([[{ text: t.slice(0, 60), callback_data: 'noop' }]]);
  if (act === 'new') {
    const r = await startCheck(env, h, { by: cb.from, byNick: nick, byRole: role!, tg: Number(a1), why: a2, match: Number(a3) || null });
    if (!r.ok) { await answer(CHECK_ERR[r.error] || 'Не получилось', true); return; }
    await answer(r.c.st === 'hold' ? 'Он сейчас в матче. Вызов уйдёт сразу после игры' : 'Вызов отправлен');
    await stamp(`🛡 Проверка #${r.c.id} · ${nick}`);
    return;
  }
  if (act === 'rno') { const n = await h.repClose(Number(a1)); await answer(n ? 'Жалобы закрыты' : 'Уже закрыто'); await stamp(`👌 Не похоже на читы · ${nick}`); return; }
  const id = Number(act === 'q' ? a2 : a1), c = Number.isSafeInteger(id) ? await h.checkGet(id) : null;
  if (!c) { await answer('Проверка не найдена', true); return; }
  if (c.st === 'done') { await answer('Эта проверка уже закрыта', true); await refreshCard(env, h, c); return; }
  // a call is led by the one who sent the link; an admin may step in
  if (c.st === 'call' && c.taker && c.taker !== cb.from.id && role === 'anticheat') { await answer(`Эту проверку ведёт ${c.takerNick}`, true); return; }
  if (c.st === 'ref' && role === 'anticheat') { await answer('Бан за отказ снимает админ. Или пусть игрок пройдёт проверку.', true); return; }
  const old = () => answer('Уже в другом состоянии, смотри карточку', true);
  switch (act) {
    case 'q': { const w = ASK[a1]; if (!w) return; await answer(w[0]); await markup([[{ text: w[1], callback_data: `ck:${a1}:${id}` }], [{ text: '↩️ Назад', callback_data: `ck:b:${id}` }]]); return; }
    case 'b': await answer(); await markup(cardKb(c)); return;
    case 'ok': if (await clean(env, h, c, cb.from, nick)) await answer('Чисто. Игроку открыт поиск'); else await old(); return;
    case 'ref': if (c.st === 'call' && (await refuse(env, h, c, { nick, tg: cb.from.id, user: cb.from.username }, cb.from.id, nick, 'Ушёл с проверки'))) await answer('Бан до проверки'); else await old(); return;
    case 'x': if (await cancel(env, h, c, cb.from, nick, c.st === 'ref' ? 'Бан снят без проверки' : 'Вызов отменён')) await answer('Проверка отменена'); else await old(); return;
    case 'lok': case 'lno': {
      if (c.later !== 1 || c.st !== 'seen') { await answer('Уже решено'); await stamp('Уже решено'); return; }
      const yes = act === 'lok', n = await h.checkSet(id, ['seen'], yes ? { st: 'later', later: 2, due: Date.now() + c.ask * MIN, warned: 0 } : { later: 3 });
      if (!n) { await old(); return; }
      await answer(yes ? 'Перенесено' : 'Не разрешено'); await stamp(yes ? `✅ Перенёс на ${hhmm(n.due)} · ${nick}` : `❌ Нельзя · ${nick}`); await refreshCard(env, h, n);
      await tell(env, c.tg, yes ? `${em('timer')} <b>Проверку перенесли на ${hhmm(n.due)} МСК.</b>\nК этому времени будь онлайн. До проверки поиск матчей закрыт. Освободишься раньше, жми «Я готов».` : `${em('no')} <b>Перенести не получится.</b>\nОтветь до ${hhmm(n.due)} МСК, иначе будет бан до проверки.`, [[{ text: '✅ Я готов', callback_data: `cp:ok:${id}` }]]);
      return;
    }
    case 'bad':
      if (c.st !== 'call') { await old(); return; }
      await answer('Пришли доказательство');
      await acSend(env, h, `📎 <b>Проверка #${id}: нужно доказательство.</b>\nОтветь на это сообщение скрином, фото или записью. После этого выберешь пункт правил и бан уйдёт.`, undefined, { c, kind: 'proof' });
      return;
    case 'ban':
      if (!c.proof) { await answer('Сначала пришли доказательство ответом', true); return; }
      if (!CHEAT_RULE[a2]) return;
      await answer('Баним…'); await stamp(`⛔ ${CHEAT_RULE[a2][1]} · ${nick}`);
      if (!(await cheater(env, h, c, a2, cb.from, nick))) await acSend(env, h, 'Не получилось: проверка уже в другом состоянии.', undefined, { c });
      return;
  }
}

/** cp:… — the player's buttons in the private chat. */
export async function onPlayerButton(env: Env, h: HubStub, cb: CbQuery): Promise<void> {
  const token = env.BOT_TOKEN!, answer = (text = '', alert = false) => botApi(token, 'answerCallbackQuery', { callback_query_id: cb.id, text, show_alert: alert });
  const [, act, ids, arg] = String(cb.data).split(':'), c = await h.checkOf(cb.from.id);
  const drop = () => cb.message ? botApi(token, 'editMessageReplyMarkup', { chat_id: cb.message.chat.id, message_id: cb.message.message_id, reply_markup: { inline_keyboard: [] } }) : Promise.resolve(null);
  if (!c || c.id !== Number(ids) || c.st === 'hold') { await answer('Эта проверка уже закрыта'); await drop(); return; }
  if (act === 'ok') {
    if (c.st === 'ready' || c.st === 'call') { await answer(c.st === 'call' ? 'Античит уже ждёт в звонке' : 'Ждём ссылку от античита'); return; }
    await answer('Принято, ждём античит'); await drop(); await readyCheck(env, h, cb.from.id);
    return;
  }
  const cur = (await seenCheck(env, h, cb.from.id)) || c;
  if (act === 'late') {
    if (cur.later || cur.st !== 'seen') { await answer(cur.later === 1 ? 'Ты уже попросил, жди ответа' : 'Перенести можно только один раз', true); return; }
    await answer();
    await tell(env, cb.from.id, `🕒 <b>На сколько перенести?</b>\nПросить можно один раз, решает античит. До ответа 15 минут продолжают идти.`, [[30, 60, 120].map((m) => ({ text: minText(m), callback_data: `cp:t:${c.id}:${m}` }))]);
    return;
  }
  if (act === 't') {
    const r = await askLater(env, h, cb.from.id, Number(arg));
    if (!r.ok) { await answer(r.error === 'ck_asked' ? 'Ты уже попросил, жди ответа' : 'Перенести уже нельзя', true); await drop(); return; }
    await answer('Передали античиту'); await drop();
    await tell(env, cb.from.id, 'Передали античиту, ответ придёт сюда. Если передумаешь, жми «Я готов».', [[{ text: '✅ Я готов', callback_data: `cp:ok:${c.id}` }]]);
  }
}

export interface AcMessage { message_id: number; message_thread_id?: number; chat: { id: number }; from: TgUser; text?: string; caption?: string; photo?: unknown[]; video?: unknown; document?: unknown; animation?: unknown; video_note?: unknown; voice?: unknown; reply_to_message?: { message_id: number } }
const media = (m: AcMessage) => !!(m.photo || m.video || m.document || m.animation || m.video_note);
// Links of Telegram calls: a call by link, or the video chat of a group.
const CALL = /https?:\/\/t\.me\/(?:call\/[\w-]+|[\w+-]+\?(?:videochat|voicechat|livestream)(?:=[\w-]+)?)/i;

/** A message in the topic «Проверки». Returns false if it is not that topic. */
export async function onCheckText(env: Env, h: HubStub, m: AcMessage): Promise<boolean> {
  if (!m.message_thread_id) return false;
  const t = await staffTopic(h, 'checks');
  if (!t || t.chat !== String(m.chat.id) || t.topic !== m.message_thread_id) return false;
  const text = (m.text || m.caption || '').trim(), role = await roleFor(env, h, m.from.id);
  const say = (html: string, kb?: Kb, c?: Check) => acSend(env, h, html, kb, { reply: m.message_id, ...(c ? { c } : {}) });
  if (!can(role, 'check')) { if (/^\/check\b/i.test(text)) await say('Проверки ведёт Anti-Cheat. Роль выдаёт админ в админ-панели.'); return true; }
  const cmd = /^\/check(?:@\w+)?(?:\s+([\s\S]+))?$/i.exec(text);
  if (cmd) {
    if (!cmd[1]) { await say(helpText()); return true; }
    const tg = await h.checkFind(cmd[1]), d = tg ? await h.checkCard(tg) : null;
    if (!d) { await say(`Игрок «${esc(cmd[1].slice(0, 40))}» не найден. Напиши ник полностью, WalkerX ID, Telegram ID или @username.`); return true; }
    const c = await h.checkOf(tg);
    await say(dossier(d) + (d.banned ? '\n\n⛔ Игрок в бане.' : c ? `\n\n🛡 Уже вызван, проверка #${c.id}.` : `\n\n${d.busy ? '⏸ Сейчас в матче, вызов уйдёт после него.' : d.online ? '🟢 В сети.' : '⚪️ Не в сети.'} Причина вызова?`),
      d.banned || c ? undefined : [[{ text: '🚩 Жалобы', callback_data: `ck:new:${tg}:rep` }, { text: '📈 Статистика', callback_data: `ck:new:${tg}:stat` }], [{ text: '🕵️ Подозрение', callback_data: `ck:new:${tg}:sus` }, { text: '🗓 Плановая', callback_data: `ck:new:${tg}:plan` }]]);
    return true;
  }
  const link = CALL.exec(text)?.[0], hit = m.reply_to_message ? await h.checkByMsg(t.chat, m.reply_to_message.message_id) : null;
  const c = hit?.c ?? (link ? await h.checkWaiting() : null);
  if (!c) { if (link) await say('Непонятно, для какой проверки ссылка. Ответь ею на карточку нужного игрока.'); return true; }
  const me = await h.reporter(m.from), nick = me ? me.nick : m.from.username || m.from.first_name || String(m.from.id);
  if (c.st === 'done') { await say(`Проверка #${c.id} уже закрыта.`); return true; }
  if (link) {
    if (c.st === 'call' && c.taker !== m.from.id && role === 'anticheat') { await say(`Эту проверку ведёт ${esc(c.takerNick)}.`); return true; }
    if (!['ready', 'call'].includes(c.st)) { await say(c.st === 'ref' ? 'Игрок в бане до проверки. Кинь ссылку, когда он нажмёт «Пройти проверку».' : 'Рано: игрок ещё не нажал «Я готов». Кинь ссылку, когда придёт сообщение.'); return true; }
    if (await linkCheck(env, h, c, link, m.from, nick)) await react(env, t.chat, m.message_id);
    return true;
  }
  if (media(m) && c.st === 'call') {
    if (c.taker !== m.from.id && role === 'anticheat') { await say(`Эту проверку ведёт ${esc(c.takerNick)}.`); return true; }
    const n = await h.checkSet(c.id, ['call'], { proof: `https://t.me/c/${t.chat.replace(/^-100/, '')}/${t.topic}/${m.message_id}` });
    if (n) await say(`📎 <b>Доказательство сохранено.</b> За что баним ${esc(c.nick)}?`, Object.entries(CHEAT_RULE).map(([k, v]) => [{ text: v[0], callback_data: `ck:ban:${c.id}:${k}` }]), n);
    return true;
  }
  if (c.st === 'hold') { await say('Он в матче и не знает о вызове, поэтому сообщение не передаю.'); return true; }
  // anything else is for the player
  const body = text ? await tell(env, c.tg, `💬 <b>Античит:</b> ${esc(text.slice(0, 1500))}`) : (await botApi(env.BOT_TOKEN!, 'copyMessage', { chat_id: c.tg, from_chat_id: t.chat, message_id: m.message_id })).ok;
  if (body) await react(env, t.chat, m.message_id); else await say('Не дошло: игрок закрыл чат с ботом.');
  return true;
}

/** A private message of a player who is being checked goes to the topic. Returns false if there is no check. */
export async function relayFromPlayer(env: Env, h: HubStub, m: AcMessage): Promise<boolean> {
  const c = await h.checkOf(m.from.id);
  if (!c || c.st === 'hold') return false;
  const slot = `cksay:${c.id}:${Math.floor(Date.now() / 600_000)}:`;
  let free = false;
  for (let i = 0; i < 15 && !free; i++) free = await h.once(slot + i); // 15 messages in 10 minutes
  if (!free) { await tell(env, m.from.id, 'Слишком много сообщений, подожди несколько минут.'); return true; }
  const cur = (await seenCheck(env, h, m.from.id)) || c, head = `💬 <b>${esc(cur.nick)}:</b> `;
  let ok = false;
  if (m.text) ok = (await acSend(env, h, head + esc(m.text.slice(0, 1500)), undefined, { c: cur })) !== null;
  else {
    const t = await acTopic(env, h);
    if (t) {
      const r = await botApi<{ message_id: number }>(env.BOT_TOKEN!, 'copyMessage', { chat_id: t.chat, message_thread_id: t.topic, from_chat_id: m.chat.id, message_id: m.message_id, caption: `💬 ${cur.nick}${m.caption ? ': ' + m.caption : ''}`.slice(0, 1000), ...(cur.msg ? { reply_parameters: { message_id: cur.msg, allow_sending_without_reply: true } } : {}) });
      if (r.ok) { ok = true; await h.checkMsg(t.chat, r.result!.message_id, cur.id, 'note'); }
    }
  }
  if (ok) await react(env, m.chat.id, m.message_id); else await tell(env, m.from.id, 'Не получилось передать античиту, попробуй ещё раз.');
  return true;
}

/* ---------------- the clock (Hub alarm) ---------------- */

export async function checkSweep(env: Env, h: HubStub): Promise<void> {
  if (!env.BOT_TOKEN) return;
  for (const { what, c } of await h.checkJobs()) {
    try {
      if (what === 'start') { await refreshCard(env, h, c); await callPlayer(env, h, c); await postCall(env, h, c); }
      else if (what === 'warn') await tell(env, c.tg, `${em('hourglass')} <b>Осталось 5 минут, чтобы ответить на вызов.</b>\nНе ответишь до ${hhmm(c.due)} МСК, будет бан до проверки.`, [[{ text: '✅ Я готов', callback_data: `cp:ok:${c.id}` }]]);
      else if (what === 'miss') await refuse(env, h, c, 'System (Bot)', 0, 'System (Bot)', 'Не ответил на вызов за 15 минут');
      else if (what === 'time') {
        await refreshCard(env, h, c);
        await h.notify(c.tg, 'punish', 'Время проверки', 'Открой приложение и нажми «Я готов». На ответ 15 минут.');
        await tell(env, c.tg, q(`${em('shield')} <b>ВРЕМЯ ПРОВЕРКИ</b>`) + `Ты просил перенести проверку #${c.id}, время пришло.\n${em('timer')} Ответь до <b>${hhmm(c.due)}</b> МСК, второй раз перенести нельзя.`, [[{ text: '✅ Я готов', callback_data: `cp:ok:${c.id}` }]]);
      } else if (what === 'ping') await acSend(env, h, `⏰ ${(await h.checkPeople()).map((p) => personLink(p.nick, p.tg)).join(', ')}\n<b>${esc(c.nick)} ждёт звонка уже 5 минут.</b> Кинуть ссылку может любой античит. В ${hhmm(c.due)} МСК ${c.ban ? 'вызов закроется, бан останется' : 'проверка отменится'}.`, undefined, { c });
      else if (what === 'long') await acSend(env, h, `⏰ ${personLink(c.takerNick, c.taker, c.takerUser)}, проверка #${c.id} идёт уже 40 минут. Не забудь нажать итог под карточкой.`, undefined, { c });
      else if (what === 'nolink' || what === 'end') {
        const why = what === 'nolink' ? 'Античит не прислал ссылку на звонок' : 'Два часа без итога';
        if (!c.ban) { await cancel(env, h, c, null, 'System (Bot)', why); await acSend(env, h, `🚫 <b>Проверка #${c.id} отменена.</b> ${why}. Игрок не наказан.`, undefined, { c }); }
        else { // banned until the check: the ban stays, the player may ask again
          const n = await h.checkSet(c.id, [c.st], { st: 'ref', due: 0, warned: 0, link: '' });
          if (n) { await refreshCard(env, h, n); await tell(env, c.tg, `${em('hourglass')} <b>Сейчас никто из античита не смог.</b>\nПопробуй позже, лучше вечером по Москве.`, [[{ text: '✅ Пройти проверку', callback_data: `cp:ok:${c.id}` }]]); }
        }
      }
    } catch (e) { console.error('check step', what, c.id, String(e)); }
  }
}
