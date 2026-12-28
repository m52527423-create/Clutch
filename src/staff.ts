// Staff group: a private forum where the bot writes everything the team needs to see.
//   logs                     — punishments, roles, ELO edits, Stars purchases, automatic punishments
//   Выплата голды / скинов   — skin withdrawal requests (buttons «Выдано» / «Отклонить»)
//   Челы регаются            — every new registration
//   Пики                     — teams, map and host when a match starts
//   Отчет                    — daily report at 00:00 МСК, weekly one on Mondays
//   Скрины матчей            — registered matches (screenshot + result, «Отменить регистрацию»)
//   Отменённые матчи         — undone registrations («Перерегистрировать»)
//   Проверки                 — anti-cheat (anticheat.ts): complaints, calls, verdicts; the only topic where people write, so it stays open
// `/staff` in the group (by the project owner or an admin) creates the topics and closes them: only the bot writes there.
import { weekDates, type WeekData } from './weekly';
import { leagueName } from './qual';
import type { Env } from './worker';
import type { Hub, MatchRow, RosterPlayer, Punishment } from './hub';
import { botApi, botApiForm, waitAsked, type TgAnswer, type TgUser } from './telegram';
import { em, esc, PUNISH_NAME } from './botui';
import { mapEm } from './hubposts';
import { levelOf, CALIB_MATCHES } from './elo';
import { isCheckBan, type Check } from './anticheat';

type HubStub = DurableObjectStub<Hub>;
export type StaffKind = 'logs' | 'payouts' | 'regs' | 'picks' | 'report' | 'shots' | 'cancelled' | 'checks';

export const STAFF_TOPICS: { kind: StaffKind; name: string; icons: string[] }[] = [
  { kind: 'logs', name: 'logs', icons: ['⚙️', '⚙', '🛠', '🔧'] },
  { kind: 'payouts', name: 'Выплата голды / скинов', icons: ['💲', '💵', '💰', '💸'] },
  { kind: 'regs', name: 'Челы регаются', icons: ['🔥'] },
  { kind: 'picks', name: 'Пики', icons: ['👀', '👁'] },
  { kind: 'report', name: 'Отчет', icons: ['🌐', '📊', '📈'] },
  { kind: 'shots', name: 'Скрины матчей', icons: ['📥', '📸', '📷'] },
  { kind: 'cancelled', name: 'Отменённые матчи', icons: ['🚫', '⛔', '❌'] },
  { kind: 'checks', name: 'Проверки', icons: ['👮‍♂️', '🔎', '🛃'] },
];

export const LINE = '━━━━━━━━━━━━━━';
export const plainHtml = (html: string) => html.replace(/<tg-emoji emoji-id="\d+">([^<]*)<\/tg-emoji>/g, '$1');
const plain = plainHtml;

/** Level badge before a nick: 🔒 while calibrating, then the level as a keycap. */
const KEYCAP = ['', '1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'];
export function lvlBadge(elo: number, played: number | null): string {
  if (played !== null && played < CALIB_MATCHES) return '🔒';
  return KEYCAP[levelOf(elo)] || '▫️';
}

/** A name that opens the person's Telegram chat: by @username, else by id. */
export function personLink(name: string, tg: number | null | undefined, user?: string): string {
  const n = esc(name || '—');
  if (user) return `<a href="https://t.me/${esc(user)}">${n}</a>`;
  return tg ? `<a href="tg://user?id=${tg}">${n}</a>` : n;
}

/** «nick (123)», the nick opens the player's chat. */
export function who(nick: string, tg: number | null, user?: string): string {
  const name = personLink(nick, tg, user);
  return tg ? `${name} (<code>${tg}</code>)` : `${name} (демо)`;
}

/** Who did it: a staff member (clickable) or the bot itself. */
export type Actor = string | { nick: string; tg: number; user?: string };
export function actor(by: Actor): string {
  return typeof by === 'string' ? esc(by) : personLink(by.nick, by.tg, by.user);
}

export function mskFull(ts: number): string {
  const d = new Date(ts + 3 * 3600_000), p = (n: number) => String(n).padStart(2, '0');
  return `${p(d.getUTCDate())}.${p(d.getUTCMonth() + 1)}.${d.getUTCFullYear()} ${p(d.getUTCHours())}:${p(d.getUTCMinutes())}`;
}
const mskShort = (ts: number) => mskFull(ts).replace(/\.\d{4}/, '');

/** Header of every log entry: the project, then what happened. */
export const head = (title: string) => `<blockquote>${em('shield')} <b>Clutch Faceit</b></blockquote>\n<blockquote>${title}</blockquote>\n`;

/* ---------------- sending ---------------- */

export async function staffTopic(h: Pick<Hub, 'getSetting'>, kind: StaffKind): Promise<{ chat: string; topic: number } | null> {
  const chat = await h.getSetting('staff_chat');
  const topic = await h.getSetting('staff_' + kind);
  return chat && topic ? { chat, topic: Number(topic) } : null;
}

type Line = Pick<Hub, 'getSetting' | 'tgPush' | 'tgWaiting'>;
/** Sends to a group in order. When Telegram's limit is hit (about 20 messages a minute to one group) the message waits in the Hub's line and goes out later:
 *  { queued: true }; `after` tells the Hub what to do with its id then («pay:<item>», «shot:<match>»). */
export async function lineUp(env: Env, h: Line, chat: string, method: string, body: Record<string, unknown>, after = ''): Promise<TgAnswer<{ message_id: number }> & { queued?: boolean }> {
  if (await h.tgWaiting(chat)) { await h.tgPush(chat, method, body, after); return { ok: true, queued: true }; }
  const r = await botApi<{ message_id: number }>(env.BOT_TOKEN!, method, body);
  const wait = waitAsked(r) || (!r.ok && /^network|HTTP 5/.test(r.description || '') ? 5 : 0);
  if (wait) { await h.tgPush(chat, method, body, after, wait); return { ok: true, queued: true }; }
  return r;
}

/** Text into a staff topic (plain emoji if Telegram refuses the animated ones). Returns the message id, 0 while it waits in line. */
export async function staffSend(env: Env, h: Line, kind: StaffKind, html: string, markup?: unknown, after = ''): Promise<{ chat: string; msg: number } | null> {
  const t = await staffTopic(h, kind);
  if (!t || !env.BOT_TOKEN) return null;
  const body = { chat_id: t.chat, message_thread_id: t.topic, text: html, parse_mode: 'HTML', link_preview_options: { is_disabled: true }, reply_markup: markup };
  let r = await lineUp(env, h, t.chat, 'sendMessage', body, after);
  if (!r.ok) r = await lineUp(env, h, t.chat, 'sendMessage', { ...body, text: plain(html) }, after);
  if (!r.ok) { console.warn('staff send failed', kind, r.description); return null; }
  return { chat: t.chat, msg: r.result?.message_id ?? 0 };
}

/** Photo (a Telegram file_id) with a caption into a staff topic. */
export async function staffPhoto(env: Env, h: Line, kind: StaffKind, fileId: string, html: string, markup?: unknown, after = ''): Promise<{ chat: string; msg: number } | null> {
  const t = await staffTopic(h, kind);
  if (!t || !env.BOT_TOKEN) return null;
  const body = { chat_id: t.chat, message_thread_id: t.topic, photo: fileId, caption: html, parse_mode: 'HTML', reply_markup: markup };
  let r = await lineUp(env, h, t.chat, 'sendPhoto', body, after);
  if (!r.ok) r = await lineUp(env, h, t.chat, 'sendPhoto', { ...body, caption: plain(html) }, after);
  if (!r.ok) { console.warn('staff photo failed', kind, r.description); return staffSend(env, h, kind, html, markup, after); }
  return { chat: t.chat, msg: r.result?.message_id ?? 0 };
}

/* ---------------- /staff ---------------- */

interface GroupMessage { message_id: number; message_thread_id?: number; chat: { id: number; is_forum?: boolean; title?: string }; from: TgUser; text?: string; reply_to_message?: { forum_topic_created?: { name?: string } } }

export async function staffCommand(env: Env, h: HubStub, m: GroupMessage, projectRole: string | null): Promise<void> {
  const token = env.BOT_TOKEN!, chat = m.chat.id;
  const reply = (text: string) => botApi(token, 'sendMessage', { chat_id: chat, text, parse_mode: 'HTML', message_thread_id: m.message_thread_id, reply_parameters: { message_id: m.message_id, allow_sending_without_reply: true } });
  if (!projectRole || !['owner', 'admin'].includes(projectRole)) { await reply('Привязать стафф-группу может только владелец или админ проекта.'); return; }
  const arg = ((m.text || '').trim().split(/\s+/)[1] || '').toLowerCase();
  if (arg === 'off') {
    for (const k of ['staff_chat', ...STAFF_TOPICS.map((t) => 'staff_' + t.kind)]) await h.setSetting(k, null);
    await reply('Стафф-группа отвязана: логи сюда больше не приходят.');
    return;
  }
  if (arg === 'status') { await reply(await staffStatus(h)); return; }
  if (!m.chat.is_forum) { await reply('Включи в настройках группы «Темы» (Topics), потом снова напиши /staff.'); return; }
  const me = await botApi<{ id: number }>(token, 'getMe', {});
  const rights = me.ok ? await botApi<{ status: string; can_manage_topics?: boolean }>(token, 'getChatMember', { chat_id: chat, user_id: me.result!.id }) : null;
  if (!rights || !rights.ok || rights.result!.status !== 'administrator' || !rights.result!.can_manage_topics) {
    await reply('Сделай бота админом с правом «Управление темами», потом снова напиши /staff.');
    return;
  }
  const prev = await h.getSetting('staff_chat');
  if (prev !== String(chat)) for (const t of STAFF_TOPICS) await h.setSetting('staff_' + t.kind, null);
  await h.setSetting('staff_chat', String(chat));

  // Inside an existing topic: "/staff logs|payouts|regs|picks|report|shots|cancelled" binds it.
  if (m.message_thread_id) {
    const t = STAFF_TOPICS.find((x) => x.kind === arg) || STAFF_TOPICS.find((x) => x.name.toLowerCase() === (m.reply_to_message?.forum_topic_created?.name || '').toLowerCase());
    if (!t) { await reply(`Напиши здесь <code>/staff</code> и тип темы: ${STAFF_TOPICS.map((x) => `<code>${x.kind}</code>`).join(', ')}.`); return; }
    await h.setSetting('staff_' + t.kind, String(m.message_thread_id));
    await reply(`✅ Сюда будет приходить «${esc(t.name)}».`);
    return;
  }
  const icons = await botApi<{ emoji?: string; custom_emoji_id?: string }[]>(token, 'getForumTopicIconStickers', {});
  const pick = (want: string[]) => {
    for (const w of want) {
      const s = (icons.result || []).find((x) => x.emoji && x.emoji.replace(/\uFE0F/g, '') === w.replace(/\uFE0F/g, ''));
      if (s && s.custom_emoji_id) return s.custom_emoji_id;
    }
    return undefined;
  };
  const lines: string[] = [];
  for (const t of STAFF_TOPICS) {
    if (await h.getSetting('staff_' + t.kind)) { lines.push(`• ${esc(t.name)} — уже есть`); continue; }
    const made = await botApi<{ message_thread_id: number }>(token, 'createForumTopic', { chat_id: chat, name: t.name, icon_custom_emoji_id: pick(t.icons) });
    if (!made.ok) { lines.push(`• ${esc(t.name)} — не получилось: ${esc(made.description || '?')}`); continue; }
    await h.setSetting('staff_' + t.kind, String(made.result!.message_thread_id));
    if (t.kind !== 'checks') await botApi(token, 'closeForumTopic', { chat_id: chat, message_thread_id: made.result!.message_thread_id });
    lines.push(`• ${esc(t.name)} — создана`);
  }
  await reply(`<b>Стафф-группа подключена</b>\n${lines.join('\n')}\n\nТемы закрыты: пишет только бот. Открыта только «Проверки», там работает античит. Отчёты — каждый день в 00:00 МСК.\n<code>/staff status</code> — проверить, <code>/staff off</code> — отвязать.`);
}

async function staffStatus(h: HubStub): Promise<string> {
  const chat = await h.getSetting('staff_chat');
  if (!chat) return 'Стафф-группа не подключена. Напиши /staff.';
  const lines = [];
  for (const t of STAFF_TOPICS) {
    const id = await h.getSetting('staff_' + t.kind);
    lines.push(`• ${esc(t.name)}: ${id ? `<a href="https://t.me/c/${chat.replace(/^-100/, '')}/${id}">тема #${id}</a>` : 'не привязана'}`);
  }
  return `📋 <b>Стафф-группа</b>\n${lines.join('\n')}`;
}

/* ---------------- logs ---------------- */

type Brief = { nick: string; user: string; name: string; gid: string };
async function briefOf(h: HubStub, tg: number): Promise<Brief> {
  return (await h.brief([tg]))[tg] || { nick: String(tg), user: '', name: '', gid: '' };
}

const PUNISH_TITLE: Record<string, string> = { warn: '⚠️ <b>Выдача варна</b>', mm: '🤐 <b>Выдача мута</b>', ban: '⛔ <b>Выдача бана</b>', qwarn: '⚠️ <b>Выдача варна QUAL</b>' };
function span(until: number | null, from: number): string {
  if (!until) return 'навсегда';
  const h = Math.round((until - from) / 3600_000);
  return h < 24 ? `${Math.max(1, h)} ч.` : `${Math.round(h / 24)} д.`;
}

/** Punishment post, the same in the staff logs and in the public «Наказание» topic. */
function punishHtml(p: Punishment, b: Brief, by: Actor, warns?: number): string {
  const rows = [`👤 <b>Игрок:</b> ${who(b.nick, p.tg, b.user)}`];
  if (p.type === 'warn' || p.type === 'qwarn') rows.push(`⚠️ <b>Варны${p.type === 'qwarn' ? ' QUAL' : ''}:</b> ${warns ?? '?'}/3`);
  else rows.push(`⏳ <b>Длительность:</b> ${isCheckBan(p.reason) ? 'до проверки' : span(p.until, p.at)}`);
  if (p.type === 'mm') rows.push('🎮 <b>Запрет:</b> играть матчи');
  rows.push(`📝 <b>Причина:</b> ${esc(p.reason)}`, `🤖 <b>Исполнитель:</b> ${actor(by)}`);
  return head(PUNISH_TITLE[p.type] || esc(p.type)) + `<blockquote>${rows.join('\n')}</blockquote>`;
}

/** Into the public group's «Наказание» topic (bound with /hub there). */
async function hubPunish(env: Env, h: HubStub, html: string): Promise<void> {
  const chat = await h.getSetting('hub_chat'), topic = await h.getSetting('hub_punish');
  if (!chat || !topic || !env.BOT_TOKEN) return;
  const body = { chat_id: chat, message_thread_id: Number(topic), text: html, parse_mode: 'HTML', link_preview_options: { is_disabled: true } };
  const r = await lineUp(env, h, chat, 'sendMessage', body);
  if (!r.ok) await lineUp(env, h, chat, 'sendMessage', { ...body, text: plain(html) });
}

export async function logPunish(env: Env, h: HubStub, p: Punishment, by: Actor, warns?: number, extra = '', pub = extra): Promise<void> {
  const base = punishHtml(p, await briefOf(h, p.tg), by, warns), more = (t: string) => (t ? `\n<blockquote>${t}</blockquote>` : '');
  await staffSend(env, h, 'logs', base + more(extra));
  await hubPunish(env, h, base + more(pub)); // pub: what the public group may see (no links into the staff group)
}

/** Anti-cheat: a call for a check, its end without a punishment (punishments go through logPunish). */
export async function logCheck(env: Env, h: HubStub, title: string, c: Check, by: Actor, more: string): Promise<void> {
  await staffSend(env, h, 'logs', checkHtml(title, c, by, more));
}
/** The same in the public «Наказание» topic: `more` holds only what everybody may read (no notes of the staff, no links into its group).
 *  Never for a player who is still in a match: the post would warn him before the call does. */
export async function pubCheck(env: Env, h: HubStub, title: string, c: Check, by: Actor, more: string): Promise<void> {
  await hubPunish(env, h, checkHtml(title, c, by, more));
}
function checkHtml(title: string, c: Check, by: Actor, more: string): string {
  return head(title) + `<blockquote>👤 <b>Игрок:</b> ${who(c.nick, c.tg, c.user)}\n🆔 <b>Проверка:</b> #${c.id}${c.match ? ` · матч #${c.match}` : ''}\n${more}\n🤖 <b>Исполнитель:</b> ${actor(by)}</blockquote>`;
}
/** A registrar registered a match they played in: allowed, but marked. */
export async function logOwnMatch(env: Env, h: HubStub, match: number, by: Actor, delta: number): Promise<void> {
  await staffSend(env, h, 'logs', head('⚠️ <b>Гейм-рег зарегистрировал свой матч</b>') +
    `<blockquote>🆔 <b>Матч:</b> #${match}\n${em('elo')} <b>Его ELO:</b> ${delta > 0 ? '+' : ''}${delta}\n🤖 <b>Исполнитель:</b> ${actor(by)}\nОн сам играл в этом матче, проверь результат в «Скрины матчей».</blockquote>`);
}
/** A withdrawal marked as paid by the person who asked for it. */
export async function logOwnPay(env: Env, h: HubStub, what: string, id: number, by: Actor): Promise<void> {
  await staffSend(env, h, 'logs', head('⚠️ <b>Выплата самому себе</b>') + `<blockquote>🎮 <b>Скин:</b> ${esc(what)}\n🧾 <b>Заявка:</b> #${id}\n🤖 <b>Исполнитель:</b> ${actor(by)}\nЗаявку подтвердил тот же человек, который её подал.</blockquote>`);
}
export async function logEdit(env: Env, h: HubStub, target: number, field: string, before: string, after: string, reason: string, by: Actor): Promise<void> {
  const b = await briefOf(h, target);
  await staffSend(env, h, 'logs', head('✏️ <b>Изменение аккаунта</b>') +
    `<blockquote>👤 <b>Игрок:</b> ${who(b.nick, target, b.user)}\n🔧 <b>${esc(field)}:</b> ${esc(before)} → <b>${esc(after)}</b>\n📝 <b>Причина:</b> ${esc(reason)}\n🤖 <b>Исполнитель:</b> ${actor(by)}</blockquote>`);
}
export async function logDelete(env: Env, h: HubStub, target: number, nick: string, reason: string, by: Actor): Promise<void> {
  await staffSend(env, h, 'logs', head('🗑 <b>Удаление аккаунта</b>') + `<blockquote>👤 <b>Игрок:</b> ${who(nick, target)}\n📝 <b>Причина:</b> ${esc(reason)}\n🤖 <b>Исполнитель:</b> ${actor(by)}</blockquote>`);
}
export async function logRefund(env: Env, h: HubStub, target: number, title: string, stars: number, order: number, took: string, reason: string, by: Actor): Promise<void> {
  const b = await briefOf(h, target);
  await staffSend(env, h, 'logs', head('↩️ <b>Возврат звёзд</b>') +
    `<blockquote>👤 <b>Игрок:</b> ${who(b.nick, target, b.user)}\n🛒 <b>Заказ #${order}:</b> ${esc(title)}\n💰 <b>Вернули:</b> ${stars} ⭐${took ? `\n➖ <b>Забрано:</b> ${esc(took)}` : ''}\n📝 <b>Причина:</b> ${esc(reason)}\n🤖 <b>Исполнитель:</b> ${actor(by)}</blockquote>`);
}
export async function logClan(env: Env, h: HubStub, clan: string, text: string, reason: string, by: Actor): Promise<void> {
  await staffSend(env, h, 'logs', head('🏰 <b>Решение по клану</b>') + `<blockquote>🏰 <b>Клан:</b> ${esc(clan)}\n🔧 ${esc(text)}\n📝 <b>Причина:</b> ${esc(reason)}\n🤖 <b>Исполнитель:</b> ${actor(by)}</blockquote>`);
}
/** Somebody says the WalkerX ID of another account is theirs. */
export async function logGidClaim(env: Env, h: HubStub, user: TgUser, gid: string, owner: number): Promise<boolean> {
  const b = await briefOf(h, owner), name = [user.first_name, user.last_name].filter(Boolean).join(' ') || String(user.id);
  return !!(await staffSend(env, h, 'logs', head('🆔 <b>Спор за WalkerX ID</b>') +
    `<blockquote>🎮 <b>WalkerX ID:</b> <code>${esc(gid)}</code>\n🙋 <b>Говорит, что его:</b> ${who(name, user.id, user.username)}\n👤 <b>Сейчас у:</b> ${who(b.nick, owner, b.user)}\n\nПроверь скрин профиля в игре. Если прав новый игрок, смени ID старому в админке: игрок → «Изменить» → WalkerX ID.</blockquote>`));
}
export async function logBroadcastDone(env: Env, h: Line, by: string, sent: number, failed: number, text: string): Promise<void> {
  await staffSend(env, h, 'logs', head('📣 <b>Рассылка закончена</b>') + `<blockquote>✅ <b>Дошло:</b> ${sent}\n🚫 <b>Не дошло:</b> ${failed}${failed ? ' (закрыли бота)' : ''}\n💬 ${esc(text.slice(0, 200))}\n🤖 <b>Исполнитель:</b> ${esc(by)}</blockquote>`);
}

export async function logUnpunish(env: Env, h: HubStub, p: Punishment, by: Actor): Promise<void> {
  const b = await briefOf(h, p.tg);
  await staffSend(env, h, 'logs', head('✅ <b>Снятие наказания</b>') +
    `<blockquote>👤 <b>Игрок:</b> ${who(b.nick, p.tg, b.user)}\n🔖 <b>Наказание:</b> ${esc(PUNISH_NAME[p.type] || p.type)}\n📝 <b>Было за:</b> ${esc(p.reason)}\n🤖 <b>Исполнитель:</b> ${actor(by)}</blockquote>`);
}

export async function logRole(env: Env, h: HubStub, target: number, roleName: string | null, by: Actor): Promise<void> {
  const b = await briefOf(h, target);
  await staffSend(env, h, 'logs', head(roleName ? '🛡 <b>Выдача роли</b>' : '🛡 <b>Снятие роли</b>') +
    `<blockquote>👤 <b>Игрок:</b> ${who(b.nick, target, b.user)}\n🎖 <b>Роль:</b> ${esc(roleName || 'без роли')}\n🤖 <b>Исполнитель:</b> ${actor(by)}</blockquote>`);
}

export async function logStatus(env: Env, h: HubStub, target: number, name: string, given: boolean, till: string, by: Actor): Promise<void> {
  const b = await briefOf(h, target);
  await staffSend(env, h, 'logs', head(given ? '🎖 <b>Выдача статуса</b>' : '🎖 <b>Снятие статуса</b>') +
    `<blockquote>👤 <b>Игрок:</b> ${who(b.nick, target, b.user)}\n🎖 <b>Статус:</b> ${esc(name)}${given ? `\n⏳ <b>Срок:</b> ${esc(till)}` : ''}\n🤖 <b>Исполнитель:</b> ${actor(by)}</blockquote>`);
}

export async function logElo(env: Env, h: HubStub, target: number, before: number, after: number, reason: string, by: Actor): Promise<void> {
  const b = await briefOf(h, target);
  await staffSend(env, h, 'logs', head('📈 <b>Изменение ELO</b>') +
    `<blockquote>👤 <b>Игрок:</b> ${who(b.nick, target, b.user)}\n${em('elo')} <b>ELO:</b> ${before} → <b>${after}</b> (${after - before > 0 ? '+' : ''}${after - before})\n📝 <b>Причина:</b> ${esc(reason)}\n🤖 <b>Исполнитель:</b> ${actor(by)}</blockquote>`);
}

export async function logPurchase(env: Env, h: HubStub, tg: number, title: string, stars: number, detail: string): Promise<void> {
  const b = await briefOf(h, tg);
  await staffSend(env, h, 'logs', head('⭐ <b>Покупка за Stars</b>') +
    `<blockquote>👤 <b>Игрок:</b> ${who(b.nick, tg, b.user)}\n🛒 <b>Товар:</b> ${esc(title)}\n💰 <b>Цена:</b> ${stars ? stars + ' ⭐' : 'купон из промокода'}${detail ? `\n📝 ${esc(detail)}` : ''}</blockquote>`);
}

export async function logPromo(env: Env, h: HubStub, action: 'create' | 'on' | 'off' | 'delete', code: string, by: Actor, lines: string[] = [], limit = '', until = ''): Promise<void> {
  const title = { create: '🎟 <b>Новый промокод</b>', on: '🎟 <b>Промокод включён</b>', off: '🎟 <b>Промокод выключен</b>', delete: '🗑 <b>Промокод удалён</b>' }[action];
  const body = [`🔑 <b>Код:</b> <code>${esc(code)}</code>`];
  if (lines.length) body.push(`🎁 <b>Награда:</b>\n${lines.map((l) => '• ' + esc(l)).join('\n')}`);
  if (limit) body.push(`👥 <b>Активаций:</b> ${esc(limit)}`);
  if (until) body.push(`⏳ <b>Срок:</b> ${esc(until)}`);
  body.push(`🤖 <b>Исполнитель:</b> ${actor(by)}`);
  await staffSend(env, h, 'logs', head(title) + `<blockquote>${body.join('\n')}</blockquote>`);
}

export async function logPromoUse(env: Env, h: HubStub, tg: number, code: string, lines: string[], used: number, max: number | null, via: string): Promise<void> {
  const b = await briefOf(h, tg);
  await staffSend(env, h, 'logs', head('🎟 <b>Активация промокода</b>') +
    `<blockquote>👤 <b>Игрок:</b> ${who(b.nick, tg, b.user)}\n🔑 <b>Код:</b> <code>${esc(code)}</code>\n🎁 <b>Получил:</b>\n${lines.map((l) => '• ' + esc(l)).join('\n')}\n👥 <b>Активаций:</b> ${used}${max ? ' из ' + max : ''}\n📲 <b>Через:</b> ${esc(via)}</blockquote>`);
}

export async function logDrop(env: Env, h: HubStub, action: 'create' | 'stop', d: { id: number; max: number; used: number }, by: Actor, lines: string[], link: string): Promise<void> {
  const post = link ? `\n🔗 <a href="${link}">Пост в чате</a>` : '';
  await staffSend(env, h, 'logs', head(action === 'create' ? '🪂 <b>Аирдроп вызван</b>' : '🪂 <b>Аирдроп остановлен</b>') +
    `<blockquote>📦 <b>Аирдроп:</b> #${d.id}\n🎁 <b>Приз:</b>\n${lines.map((l) => '• ' + esc(l)).join('\n')}\n👥 <b>${action === 'create' ? 'Активаций' : 'Забрали'}:</b> ${action === 'create' ? d.max : `${d.used} из ${d.max}`}${post}\n🤖 <b>Исполнитель:</b> ${actor(by)}</blockquote>`);
}

export async function logDropUse(env: Env, h: HubStub, tg: number, id: number, lines: string[], used: number, max: number): Promise<void> {
  const b = await briefOf(h, tg);
  await staffSend(env, h, 'logs', head('🪂 <b>Аирдроп активирован</b>') +
    `<blockquote>👤 <b>Игрок:</b> ${who(b.nick, tg, b.user)}\n📦 <b>Аирдроп:</b> #${id}\n🎁 <b>Получил:</b>\n${lines.map((l) => '• ' + esc(l)).join('\n')}\n👥 <b>Активаций:</b> ${used} из ${max}${used >= max ? ' · ящик пуст' : ''}</blockquote>`);
}

/** The results of the week: who won and what was paid. */
export async function logWeek(env: Env, h: Line, d: WeekData): Promise<void> {
  const P = d.player, T = d.party;
  await staffSend(env, h, 'logs', head('🏆 <b>Итоги недели</b>') + `<blockquote>🗓 <b>Неделя:</b> ${weekDates(d.from)}\n` +
    (P ? `👤 <b>Игрок:</b> ${who(P.p.nick, P.tg)}\n📈 ${P.d > 0 ? '+' : ''}${P.d} ELO, побед ${P.w} из ${P.n}, монет ${d.coins.p}` : '👤 <b>Игрок:</b> никто не сыграл 5 матчей в плюс') + '\n' +
    (T ? `👥 <b>Пати:</b> ${T.m.map((x, i) => who(x.p.nick, T.tgs[i])).join(', ')}\n⚔️ ${T.w}–${T.l} вместе, монет по ${d.coins.t}` : '👥 <b>Пати:</b> никто не сыграл вместе 3 матча в плюс') + '</blockquote>');
}

export async function logEcon(env: Env, h: HubStub, target: number, give: boolean, what: string, reason: string, by: Actor): Promise<void> {
  const b = await briefOf(h, target);
  await staffSend(env, h, 'logs', head(give ? '🎁 <b>Выдача администрацией</b>' : '➖ <b>Списание администрацией</b>') +
    `<blockquote>👤 <b>Игрок:</b> ${who(b.nick, target, b.user)}\n${give ? '🎁 <b>Выдано:</b>' : '➖ <b>Забрано:</b>'} ${esc(what)}\n📝 <b>Причина:</b> ${esc(reason)}\n🤖 <b>Исполнитель:</b> ${actor(by)}</blockquote>`);
}

export async function logCfg(env: Env, h: HubStub, changes: string[], by: Actor, reset: boolean): Promise<void> {
  if (!changes.length) return;
  const list = changes.slice(0, 25).map((c) => '• ' + esc(c)).join('\n') + (changes.length > 25 ? `\n… и ещё ${changes.length - 25}` : '');
  await staffSend(env, h, 'logs', head(reset ? '⚙️ <b>Настройки сброшены к стандартным</b>' : '⚙️ <b>Изменены настройки проекта</b>') +
    `<blockquote>${list}\n🤖 <b>Исполнитель:</b> ${actor(by)}</blockquote>`);
}

export async function logBroadcast(env: Env, h: HubStub, by: Actor, count: number, text: string): Promise<void> {
  await staffSend(env, h, 'logs', head('📣 <b>Рассылка началась</b>') +
    `<blockquote>👥 <b>Получателей:</b> ${count}\n💬 ${esc(text.slice(0, 300))}\n🤖 <b>Исполнитель:</b> ${actor(by)}</blockquote>`);
}

/* ---------------- registrations ---------------- */

export async function postRegistration(env: Env, h: HubStub, user: TgUser, p: { nick: string; gid: string; device: string; createdAt: number }): Promise<void> {
  const name = [user.first_name, user.last_name].filter(Boolean).join(' ') || '—';
  await staffSend(env, h, 'regs',
    `${em('yes')} <b>НОВАЯ РЕГИСТРАЦИЯ</b>\n${LINE}\n` +
    `👤 <b>Имя в TG:</b> ${esc(name)}\n` +
    `🔗 <b>Username:</b> ${user.username ? '@' + esc(user.username) : '—'}\n` +
    `🆔 <b>Telegram ID:</b> <code>${user.id}</code>\n${LINE}\n` +
    `🎭 <b>Никнейм:</b> <code>${esc(p.nick)}</code>\n` +
    `🎮 <b>WalkerX ID:</b> <code>${esc(p.gid)}</code>\n` +
    `${p.device === 'pc' ? '💻 PC' : '📱 Mobile'}\n${LINE}\n` +
    `🕐 <b>Время:</b> ${mskFull(p.createdAt)}`);
}

/* ---------------- picks (match start) ---------------- */

export interface PickRow { nick: string; tg: number | null; elo: number; played: number | null; cap?: boolean }
export async function postPicks(env: Env, h: HubStub, id: number, map: string, ct: PickRow[], t: PickRow[], host: string, sid: string, lg = ''): Promise<void> {
  const row = (p: PickRow) => `${lvlBadge(p.elo, p.played)} ${p.cap ? '👑 ' : ''}${esc(p.nick)} — ID: ${p.tg ? `<code>${p.tg}</code>` : 'демо'} — <b>${p.played !== null && p.played < CALIB_MATCHES ? 'калибровка' : p.elo + ' ELO'}</b>`;
  await staffSend(env, h, 'picks',
    `📋 <b>ПИКИ МАТЧА</b>\n${em('shield')} <b>Лига:</b> ${leagueName(lg)}\n${mapEm(map)} <b>Карта:</b> ${esc(map || '—')}\n🆔 <b>Match ID:</b> #${id}\n${LINE}\n` +
    `💙 <b>Команда 1 — CT</b>\n${ct.map(row).join('\n')}\n${LINE}\n` +
    `🧡 <b>Команда 2 — T</b>\n${t.map(row).join('\n')}\n${LINE}\n` +
    `👤 <b>Хост:</b> <code>${esc(host || '—')}</code>\n🆔 <b>WalkerX ID хоста:</b> <code>${esc(sid || '—')}</code>`);
}

/* ---------------- registered and cancelled matches ---------------- */

function teamBlock(m: MatchRow, side: 'ct' | 't', elo: Record<string, { after: number; delta: number; calib: boolean }>): string {
  const stats = m.stats || {};
  return m.roster.filter((p) => p.side === side).map((p: RosterPlayer) => {
    const s = stats[p.key] || [0, 0, 0], c = elo[p.key];
    const tail = c ? (c.calib ? 'калибровка' : `${c.after} ELO (${c.delta > 0 ? '+' : ''}${c.delta})`) : 'демо';
    return `${p.cap ? '👑 ' : ''}${esc(p.nick)} · <code>${s.join('/')}</code> · ${tail}`;
  }).join('\n');
}

/** `from` is ready HTML (who sent the result). */
export function shotCaption(m: MatchRow, from: string, elo: Record<string, { after: number; delta: number; calib: boolean }>): string {
  const won = m.winner || 'ct';
  return `📸 <b>МАТЧ ЗАРЕГИСТРИРОВАН</b>\n${LINE}\n` +
    `🆔 <b>Match:</b> #${m.id}\n${em('shield')} <b>Лига:</b> ${leagueName(m.lg)}\n${mapEm(m.map)} <b>Карта:</b> ${esc(m.map || '—')}\n` +
    `📊 <b>Счёт:</b> ${m.score ? m.score.join(':') : '—'}\n👤 <b>От:</b> ${from}\n✅ <b>Зарегистрировал:</b> ${m.takerName ? personLink(m.takerName, m.taker) : '—'}\n${LINE}\n` +
    `💙 <b>CT</b> (старт) ${won === 'ct' ? '🏆' : ''}\n${teamBlock(m, 'ct', elo)}\n\n🧡 <b>T</b> (старт) ${won === 't' ? '🏆' : ''}\n${teamBlock(m, 't', elo)}`;
}

export function cancelText(m: MatchRow, score: number[] | null, reason: string, by: Actor, players: Record<string, { elo: number; played: number }>): string {
  const row = (p: RosterPlayer) => {
    const r = p.tg ? players[p.tg] : undefined;
    return `${r ? lvlBadge(r.elo, r.played) : '▫️'} ${esc(p.nick)} — ID: ${p.tg ? `<code>${p.tg}</code>` : 'демо'} — <b>${r ? (r.played < CALIB_MATCHES ? 'калибровка' : r.elo + ' ELO') : (p.elo ?? 1000) + ' ELO'}</b>`;
  };
  return `${em('no')} <b>МАТЧ ОТМЕНЁН</b>\n\n${em('shield')} <b>Лига:</b> ${leagueName(m.lg)}\n🆔 <b>Match ID:</b> #${m.id}\n${mapEm(m.map)} <b>Карта:</b> ${esc(m.map || '—')}\n` +
    `📊 <b>Счёт:</b> ${score ? score.join(':') : '—'}\n📝 <b>Причина:</b> ${esc(reason)}\n👤 <b>Отменил:</b> ${actor(by)}\n${LINE}\n` +
    `💙 <b>Команда 1 — CT</b>\n${m.roster.filter((p) => p.side === 'ct').map(row).join('\n')}\n${LINE}\n` +
    `🧡 <b>Команда 2 — T</b>\n${m.roster.filter((p) => p.side === 't').map(row).join('\n')}`;
}

/* ---------------- reports ---------------- */

export async function postReport(env: Env, h: HubStub, kind: 'day' | 'week', now = Date.now()): Promise<void> {
  const span = kind === 'day' ? 86_400_000 : 7 * 86_400_000;
  const d = await h.reportData(now - span, now, kind === 'day' ? 5 : 10);
  const recent = d.recent.length ? d.recent.map((r) => `  • <b>${esc(r.nick)}</b> — ${mskShort(r.at)}`).join('\n') : '  • никого';
  await staffSend(env, h, 'report',
    `${em('calendar')} <b>${kind === 'day' ? 'ЕЖЕДНЕВНЫЙ' : 'ЕЖЕНЕДЕЛЬНЫЙ'} ОТЧЁТ</b>\n${em('calendar')} <i>За последние ${kind === 'day' ? '24 часа' : '7 дней'}</i>\n${LINE}\n\n` +
    `👥 <b>Новые регистрации:</b> +${d.regs}\n🎮 <b>Сыгранных матчей:</b> ${d.matches}\n⭐ <b>Покупок за Stars:</b> ${d.orders}${d.stars ? ` · ${d.stars} ⭐` : ''}\n\n${LINE}\n` +
    `${em('chart')} <b>Всего в боте:</b>\n   👤 Игроков: <b>${d.players}</b>\n   ${em('trophy')} Матчей: <b>${d.total}</b>\n\n${LINE}\n` +
    `🆕 <b>Последние регистрации:</b>\n${recent}\n\n${LINE}\n🤖 <i>Авто-отчёт | ${mskFull(now)}</i>`);
}

/** Cron at 21:00 UTC = 00:00 МСК: the daily report, and on Mondays the weekly one too. */
export async function onCron(env: Env, h: HubStub, at: number): Promise<void> {
  await postReport(env, h, 'day', at);
  if (new Date(at + 3 * 3600_000).getUTCDay() === 1) await postReport(env, h, 'week', at);
}
