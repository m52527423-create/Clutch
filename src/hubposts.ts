import { leagueName } from './qual';
import { ncById } from './nickcolor';
// Public community group (t.me/clutchhubwx): the bot posts picture cards into three closed topics.
//   Ranked       — a match has started (teams, map, host)
//   История игр  — a registered result (score, K/A/D, rating, ELO, MVP)
//   Выигрыши     — a case drop
// Cards are queued in the Hub and posted one by one by its alarm: Browser Run on the Workers Free plan
// allows one screenshot every 10 seconds and 10 minutes of browser time a day.
import { BANNERS_TOTAL, bannerFocus, bannerInfo } from './ach';
import { AB, SHEET, bannerUrl, postBanner, sheetHtml, type BannerJob } from './abanner';
import { C, goneFrame, WCASE, WHEEL_BANNER } from './econ';
import type { Env } from './worker';
import type { Hub, RosterPlayer, MatchRow } from './hub';
import { botApi, botApiForm, type TgUser } from './telegram';
import { em, esc, dm, dmPhoto, type EmojiKey } from './botui';
import { ownId } from './ownemoji';
import type { EloChange } from './elo';
import {
  rankedCard, resultCard, winCard, mvpOf, ratingOf, mapSlug, MAPS, RANKED_SIZE, RESULT_SIZE, WIN_SIZE, RARITY,
  type RankedData, type ResultData, type ResultPlayer, type WinData, type CardPlayer, type CardSize,
} from './cards';

export type PostKind = 'ranked' | 'history' | 'wins' | 'punish' | 'tour'; // punish: text posts only, never queued; tour: tournaments (tourbot.ts)
const TOPICS: { kind: PostKind; name: string; icons: string[] }[] = [
  { kind: 'ranked', name: 'Ranked', icons: ['⚡', '⚡️', '🔥'] },
  { kind: 'history', name: 'История игр', icons: ['🌐', '🏆', '📊', '📈'] },
  { kind: 'wins', name: 'Выигрыши', icons: ['🎉', '🎁', '💎'] },
  { kind: 'punish', name: 'Наказание', icons: ['‼️', '❗', '⚠️'] },
  { kind: 'tour', name: 'Турниры', icons: ['🏆'] },
];
const KIND_ARG: Record<string, PostKind> = { ranked: 'ranked', history: 'history', история: 'history', wins: 'wins', выигрыши: 'wins', punish: 'punish', наказание: 'punish', наказания: 'punish', tour: 'tour', турнир: 'tour', турниры: 'tour' };

export const POST_GAP_MS = 11_000; // Browser Run Free: one quick action every 10 s
const DAILY_RENDERS = 110; // ≈ 10 minutes of browser time; after that cards go out as text

type HubLike = Pick<Hub, 'getSetting' | 'setSetting'>;

/** A private message that goes out with a card (the same picture, the player's own caption). */
export interface DmTarget { tg: number; text: string; button?: { text: string; icon?: EmojiKey } }
/** What is queued: the card's data, the private messages, the app's host for links and pictures. */
export interface PostJob { card: unknown; dms?: DmTarget[]; host?: string }

export async function appHost(h: Pick<Hub, 'getSetting'>): Promise<string> {
  return (await h.getSetting('app_host')) || 'app.clutchfaceit.com';
}

/** Animated emoji of each map, shown before «Карта:» in the bot's messages (the owner makes them from the map art).
 *  Empty id = plain 🗺 until the emoji is made. */
export const MAP_EMOJI: Record<string, string> = {
  sandstone: '5854948646822357601', province: '5854754140638421616', rust: '5857458587055433968', breeze: '5855196586694418823',
  sakura: '5855076250300718717', zone7: '5857139054373510335', dune: '5857094244979712532',
};
// Animated emoji of the «Выигрыши» caption: the drop and the case.
const WIN_EMOJI = { drop: '5461151367559141950', box: '5445221832074483553' };

export function mapEm(name: string): string {
  const id = MAP_EMOJI[mapSlug(name)];
  return id ? `<tg-emoji emoji-id="${id}">🗺</tg-emoji>` : em('map');
}

/** The bot's «match ready» message: map, host and how long to join. */
export function readyText(id: number, map: string, host: string, sid: string): string {
  const t = (v: string, n = 24) => esc(String(v || '').slice(0, n));
  return `<blockquote>${em('swords')} <b>МАТЧ #${id} · ГОТОВ К ИГРЕ</b></blockquote>\n` +
    `${mapEm(map)} Карта: <b>${t(map)}</b>\n` +
    `${em('user')} Хост: <b>${t(host)}</b> · WalkerX ID <code>${t(sid, 16) || '—'}</code>\n` +
    `${em('hourglass')} Зайди в лобби за <b>5 минут</b>\n\n` +
    `После игры отправь скрин результата в приложении ${em('down')}`;
}

/** The bot's message about finished achievements (the picture of the best one goes above it). */
export function achDmText(list: { t: string; c: string; tier: string; coins: number; bn: number | null; rw: string; pt?: string }[]): string {
  const TR: Record<string, string> = { c: 'обычное', r: 'редкое', e: 'эпическое', l: 'легендарное' };
  const n = (v: number) => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  if (list.length === 1) {
    const a = list[0];
    const extra = a.bn != null ? ` и баннер «${esc(a.t)}»` : a.pt ? ' и нашивка в профиль' : '';
    const note = a.rw === 'lvl10' ? `\n${em('rocket')} Баннер 10 уровня теперь твой навсегда` : a.rw === 'lvl' ? `\n${em('rocket')} Баннер твоего уровня уже в профиле` : '';
    return `<blockquote>${em('trophy')} <b>ДОСТИЖЕНИЕ ВЫПОЛНЕНО</b></blockquote>\n<b>«${esc(a.t)}»</b> · ${TR[a.tier] || ''}\n${esc(a.c)}\n\n` +
      `${em('yes')} Награда: <b>+${n(a.coins)} Clutch Coins</b>${extra}${note}\n\nЗабери её в приложении ${em('down')}`;
  }
  const show = list.slice(0, 8), more = list.length - show.length;
  const sum = list.reduce((x, a) => x + a.coins, 0), nb = list.filter((a) => a.bn != null).length;
  const bw = nb % 10 === 1 && nb % 100 !== 11 ? 'баннер' : nb % 10 >= 2 && nb % 10 <= 4 && (nb % 100 < 12 || nb % 100 > 14) ? 'баннера' : 'баннеров';
  return `<blockquote>${em('trophy')} <b>ДОСТИЖЕНИЯ ВЫПОЛНЕНЫ · ${list.length}</b></blockquote>\n` +
    show.map((a) => `${em('yes')} «${esc(a.t)}» — +${n(a.coins)}`).join('\n') + (more > 0 ? `\n…и ещё ${more}` : '') +
    `\n\nВсего: <b>+${n(sum)} Clutch Coins</b>${nb ? ` и ${nb} ${bw}` : ''}\n\nЗабери в приложении ${em('down')}`;
}

/** The bot's message about an invitation into a party: «Nick зовёт тебя в пати». */
export function inviteText(text: string): string {
  const nick = text.replace(/ зовёт тебя в пати$/, '');
  return `<blockquote>${em('invite')} <b>ПРИГЛАШЕНИЕ В ПАТИ</b></blockquote>\n<b>${esc(nick)}</b> зовёт тебя в пати. Приглашение живёт 2 минуты ${em('down')}`;
}

/** The bot's «match found» message: a minute to accept (LV.accMs). */
export function foundText(): string {
  return `<blockquote>${em('bell')} <b>МАТЧ НАЙДЕН</b></blockquote>\n` +
    `${em('timer')} У тебя <b>1 минута</b>, чтобы принять матч, иначе место уйдёт другому.\n\n` +
    `${em('right')} Жми «Принять матч»`;
}

/** Link to a topic or a message in a supergroup. */
export const tgLink = (chat: string, id: string | number) => `https://t.me/c/${String(chat).replace(/^-100/, '')}/${id}`;

function kindByName(name: string): PostKind | null {
  const n = name.toLowerCase();
  if (n.includes('ranked') || n.includes('ранкед')) return 'ranked';
  if (n.includes('истори') || n.includes('history')) return 'history';
  if (n.includes('выигр') || n.includes('win')) return 'wins';
  if (n.includes('турнир') || n.includes('tour')) return 'tour';
  if (n.includes('наказ') || n.includes('punish') || n.includes('бан')) return 'punish';
  return null;
}

/* ---------------- /hub: bind the group and its topics ---------------- */

interface GroupMessage {
  message_id: number; message_thread_id?: number; chat: { id: number; type: string; is_forum?: boolean; title?: string }; from: TgUser; text?: string;
  reply_to_message?: { forum_topic_created?: { name?: string } }; // in a topic: the topic's first (service) message
}

export async function hubCommand(env: Env, h: DurableObjectStub<Hub>, host: string, m: GroupMessage): Promise<void> {
  const token = env.BOT_TOKEN!, chat = m.chat.id;
  const reply = (text: string) => botApi(token, 'sendMessage', {
    chat_id: chat, text, parse_mode: 'HTML', message_thread_id: m.message_thread_id,
    reply_parameters: { message_id: m.message_id, allow_sending_without_reply: true },
  });
  const who = await botApi<{ status: string }>(token, 'getChatMember', { chat_id: chat, user_id: m.from.id });
  if (!who.ok || !['creator', 'administrator'].includes(who.result!.status)) { await reply('Настроить группу может только админ.'); return; }
  const arg = ((m.text || '').trim().split(/\s+/)[1] || '').toLowerCase();
  if (arg === 'status') { await reply(await hubStatus(h)); return; }
  if (arg === 'off') {
    for (const k of ['hub_chat', ...TOPICS.map((t) => 'hub_' + t.kind)]) await h.setSetting(k, null);
    await reply('Группа отвязана: карточки матчей сюда больше не приходят.');
    return;
  }
  if (!m.chat.is_forum) { await reply('Включи в настройках группы «Темы» (Topics), потом снова напиши /hub.'); return; }
  const me = await botApi<{ id: number }>(token, 'getMe', {});
  const rights = me.ok ? await botApi<{ status: string; can_manage_topics?: boolean }>(token, 'getChatMember', { chat_id: chat, user_id: me.result!.id }) : null;
  if (!rights || !rights.ok || rights.result!.status !== 'administrator' || !rights.result!.can_manage_topics) {
    await reply('Сделай бота админом с правом «Управление темами», потом снова напиши /hub.');
    return;
  }
  await h.setSetting('app_host', host);
  const prevChat = await h.getSetting('hub_chat');
  if (prevChat !== String(chat)) for (const t of TOPICS) await h.setSetting('hub_' + t.kind, null);
  await h.setSetting('hub_chat', String(chat));

  // Inside an existing topic: "/hub" (the topic is recognised by its name) or "/hub ranked|history|wins".
  if (m.message_thread_id) {
    const kind = KIND_ARG[arg] || kindByName(m.reply_to_message?.forum_topic_created?.name || '');
    if (!kind) { await reply('Не понял, что это за тема. Напиши здесь <code>/hub ranked</code>, <code>/hub history</code>, <code>/hub wins</code> или <code>/hub punish</code>.'); return; }
    await h.setSetting('hub_' + kind, String(m.message_thread_id));
    await reply(kind === 'punish' ? '✅ Сюда будут приходить наказания: варны, муты и баны.' : kind === 'tour' ? '✅ Сюда будут приходить турниры: запись, чек-ин, результаты.' : `✅ Сюда будут приходить карточки «${TOPICS.find((t) => t.kind === kind)!.name}».`);
    return;
  }
  if (KIND_ARG[arg]) { await reply('Напиши эту команду внутри нужной темы.'); return; }

  // "/hub": create the topics that are missing, then close them so only admins and the bot write there.
  const icons = await botApi<{ emoji?: string; custom_emoji_id?: string }[]>(token, 'getForumTopicIconStickers', {});
  const pick = (want: string[]) => {
    for (const w of want) {
      const s = (icons.result || []).find((x) => x.emoji && x.emoji.replace(/\uFE0F/g, '') === w.replace(/\uFE0F/g, ''));
      if (s && s.custom_emoji_id) return s.custom_emoji_id;
    }
    return undefined;
  };
  const lines: string[] = [];
  for (const t of TOPICS) {
    if (await h.getSetting('hub_' + t.kind)) { lines.push(`• ${t.name} — уже есть`); continue; }
    const made = await botApi<{ message_thread_id: number }>(token, 'createForumTopic', { chat_id: chat, name: t.name, icon_custom_emoji_id: pick(t.icons) });
    if (!made.ok) { lines.push(`• ${t.name} — не получилось: ${esc(made.description || '?')}`); continue; }
    await h.setSetting('hub_' + t.kind, String(made.result!.message_thread_id));
    await botApi(token, 'closeForumTopic', { chat_id: chat, message_thread_id: made.result!.message_thread_id });
    lines.push(`• ${t.name} — создана`);
  }
  await reply(`✅ Группа <b>${esc(m.chat.title || '')}</b> подключена.\n${lines.join('\n')}\n\nТемы закрыты: писать в них могут только админы и бот.`);
}

async function hubStatus(h: DurableObjectStub<Hub>): Promise<string> {
  const chat = await h.getSetting('hub_chat');
  if (!chat) return 'Группа не подключена. Напиши /hub.';
  const lines = [];
  for (const t of TOPICS) {
    const id = await h.getSetting('hub_' + t.kind);
    lines.push(`• ${t.name}: ${id ? `<a href="${tgLink(chat, id)}">тема #${id}</a>` : 'не привязана'}`);
  }
  const st = await h.postStatus();
  const log = st.log.map((l) => `${l.ok ? '✅' : '⚠️'} ${l.kind} · ${l.link ? `<a href="${l.link}">сообщение</a>` : esc(l.info)}`).join('\n');
  return `📋 <b>Группа подключена</b>\n${lines.join('\n')}\n\nВ очереди: ${st.queue} · картинок сегодня: ${st.renders}/${DAILY_RENDERS}` + (log ? `\n\nПоследние карточки:\n${log}` : '');
}

/* ---------------- building the jobs ---------------- */

const clampInt = (v: unknown, lo: number, hi: number, def: number) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : def;
};
const cleanNick = (v: unknown) => String(v ?? '').replace(/[\u0000-\u001f<>[\]]/g, '').trim().slice(0, 24) || '—';
const numStr = (v: unknown, re: RegExp) => { const s = String(v ?? '').trim(); return re.test(s) ? s : '—'; };

export interface CardStats { nick: string; elo: number; played: number; sp: number; wins: number; kills: number; deaths: number; avatar: boolean; banner: number; nc: string; tag?: string; tc?: string }

/** «[TAG] nick» for captions. */
export const tagNick = (nick: string, tag?: string) => (tag ? `[${tag}] ` : '') + nick;

/** Ranked card of a live match: the host's numbers come from cardStats, everybody else's from the lobby (livePeople). */
export function buildRanked(host: string, user: TgUser, me: CardStats, b: Record<string, unknown>): RankedData | null {
  const id = Math.floor(Number(b.id));
  if (!Number.isSafeInteger(id) || id <= 0) return null;
  const map = MAPS[mapSlug(String(b.map || ''))] || '';
  let wrSum = { ct: 0, t: 0 };
  const side = (s: 'ct' | 't'): CardPlayer[] => (Array.isArray(b[s]) ? (b[s] as Record<string, unknown>[]).slice(0, 5) : []).map((p) => {
    if (p && p.me) {
      wrSum[s] += me.sp ? Math.round((me.wins / me.sp) * 100) : 0;
      return {
        nick: me.nick, elo: me.elo, calib: me.played < 10, played: me.played, nc: me.nc || undefined, tag: me.tag || undefined, tc: me.tc || undefined,
        kd: me.kills || me.deaths ? (me.kills / Math.max(1, me.deaths)).toFixed(2) : '—',
        avg: me.sp ? (me.kills / me.sp).toFixed(1) : '—',
        banner: seenBanner(me.banner) ? bannerUrl(host, me.banner) : null, bpos: focusOf(me.banner), cap: !!p.cap,
      };
    }
    const nick = cleanNick(p?.nick);
    wrSum[s] += clampInt(p?.wr, 0, 100, 50);
    const played = clampInt(p?.played, 0, 1e6, 0), bn = clampInt(p?.bEq, -1, BANNERS_TOTAL - 1, -1);
    return {
      nick, elo: clampInt(p?.elo, 100, 5000, 1000), calib: played < 10, played,
      kd: numStr(p?.kd, /^\d{1,2}\.\d{1,2}$/), avg: numStr(p?.avg, /^\d{1,3}(\.\d)?$/), banner: bn >= 0 ? `https://${host}/img/banner${bn}.webp` : null, bpos: BANNER_FOCUS[bn] ?? bannerFocus(bn) ?? 70, cap: !!p?.cap,
      // live lobbies send the other real players' clan tag and gradient nick too
      tag: /^[A-Za-z0-9]{2,5}$/.test(String(p?.tag ?? '')) ? String(p!.tag) : undefined,
      tc: p?.tc && ncById(String(p.tc)) ? String(p.tc) : undefined, nc: p?.nc && ncById(String(p.nc)) ? String(p.nc) : undefined,
    };
  });
  const ct = side('ct'), t = side('t');
  if (!ct.length || !t.length) return null;
  const hostNick = cleanNick(b.host);
  const hostIsMe = Array.isArray(b.ct) && Array.isArray(b.t) && [...(b.ct as Record<string, unknown>[]), ...(b.t as Record<string, unknown>[])].some((p) => p && p.me && cleanNick(p.nick) === hostNick);
  void user;
  return {
    id, league: leagueName(String(b.lg ?? '')), map, ct, t,
    ctWr: Math.round(wrSum.ct / ct.length), tWr: Math.round(wrSum.t / t.length),
    host: { nick: hostIsMe ? me.nick : hostNick, avatar: hostIsMe && me.avatar ? `https://${host}/api/av/u${user.id}` : null, nc: hostIsMe && me.nc ? me.nc : undefined, tag: hostIsMe && me.tag ? me.tag : undefined, tc: hostIsMe && me.tc ? me.tc : undefined },
  };
}

/** Result card from a registered match. */
export function buildResult(m: MatchRow, changes: EloChange[], nc: Record<string, string> = {}, banners: Record<string, number> = {}, tags: Record<number, { t: string; c: string }> = {}): ResultData {
  const byKey = new Map(changes.map((c) => [c.key, c]));
  const stats = m.stats || {};
  const sc: [number, number] | null = m.score && m.score.length === 2 ? [m.score[0], m.score[1]] : null;
  const rounds = sc ? sc[0] + sc[1] : 24;
  const winner = m.winner || 'ct';
  const players: ResultPlayer[] = m.roster.map((p: RosterPlayer) => {
    const s = stats[p.key] || [0, 0, 0];
    const c = byKey.get(p.key);
    return {
      nick: p.nick, side: p.side, k: s[0], a: s[1], d: s[2], rating: ratingOf(s[0], s[1], s[2], rounds),
      elo: c ? c.after : p.elo ?? 1000, calib: c ? c.calib : false, delta: c ? c.delta : null, mvp: false, nc: p.tg ? nc[p.tg] : undefined, tag: p.tg && tags[p.tg] ? tags[p.tg].t : undefined, tc: p.tg && tags[p.tg] ? tags[p.tg].c || undefined : undefined,
      banner: p.tg && seenBanner(banners[p.tg]) ? banners[p.tg] : undefined, bpos: p.tg ? focusOf(banners[p.tg]) : 70,
    };
  });
  const mvp = mvpOf(players.map((p, i) => ({ key: String(i), k: p.k, a: p.a, d: p.d })), rounds);
  if (mvp !== null) players[Number(mvp)].mvp = true;
  return { id: m.id, league: leagueName(m.lg), map: MAPS[mapSlug(m.map)] || m.map || '', winner, score: sc, players };
}

// Items of the cases and the wheel come from the catalogue (src/catalog.json), like in the app.
// Horizontal focus (%) of each banner picture, same as the app's BFOC (catalog.py).
export const BANNER_FOCUS = C.bannerFocus;
const seenBanner = (i: number) => (i >= 0 && i < BANNERS_TOTAL) || i >= AB;
const focusOf = (i: number) => (i >= AB ? 50 : BANNER_FOCUS[i] ?? bannerFocus(i) ?? 70);
const SKINS: [string, WinData['rarity'], string][] = [['Butterfly «Legacy»', 'legend', 'butterfly'], ['M4A1 «Bubblegum»', 'epic', 'm4'], ['Karambit «Scratch»', 'legend', 'karambit'], ['AKR «Necromancer»', 'epic', 'akr']];
const CASE_NAMES = ['Crimson', 'Emerald', 'Cobalt', 'Violet', 'Onyx', 'Ember', 'Gold', 'Jack', 'WTFBOB', 'недели'];

export interface WinJob extends WinData { nick: string; tg: number; caseName: string; amount: number; src?: 'case' | 'wheel' }

export function buildWin(user: TgUser, nick: string, b: Record<string, unknown>): WinJob | null {
  const kind = String(b.kind);
  const idx = Math.floor(Number(b.idx));
  const src = b.src === 'wheel' ? 'wheel' as const : 'case' as const;
  const caseName = src === 'wheel' ? 'Колесо призов' : CASE_NAMES[Math.floor(Number(b.ci))];
  if (!caseName) return null;
  const base = { nick, tg: user.id, caseName, amount: 0, src };
  if (kind === 'coin') {
    const amt = Math.floor(Number(b.amt));
    if (!Number.isSafeInteger(amt) || amt < 1 || amt > 100_000) return null;
    const rar = (['common', 'rare', 'epic', 'legend'] as const).find((r) => r === b.rar) || 'common';
    return { ...base, amount: amt, kind: 'coin', rarity: rar, title: `${amt} Clutch Coins`, sub: 'Coins добавлены на баланс', img: 'card/coins.png' };
  }
  const fr = C.frames[idx], bn = bannerInfo(idx);
  if (kind === 'prem') return { ...base, kind: 'frame', rarity: 'legend', title: `Premium на ${idx} дней`, sub: 'Уже работает', img: 'img/premcrown.webp' };
  if (kind === 'frame' && fr && !goneFrame(idx)) return { ...base, kind: 'frame', rarity: fr[1], title: `Рамка «${fr[0]}»`, sub: idx === WCASE.frame ? 'Эксклюзив: только из кейса недели' : 'Награда ждёт тебя в инвентаре', img: `img/frame${idx}.webp` };
  if (kind === 'banner' && bn) return { ...base, kind: 'banner', rarity: bn.rarity as WinData['rarity'], title: `Баннер «${bn.name}»`, sub: idx === WHEEL_BANNER ? 'Эксклюзив: только из рулетки' : idx === WCASE.banner ? 'Эксклюзив: только из кейса недели' : 'Награда ждёт тебя в инвентаре', img: `img/banner${idx}.webp`, pos: BANNER_FOCUS[idx] ?? bannerFocus(idx) ?? 70 };
  if (kind === 'skin' && SKINS[idx]) return { ...base, kind: 'skin', rarity: SKINS[idx][1], title: SKINS[idx][0], sub: 'Награда ждёт тебя в инвентаре', img: `card/${SKINS[idx][2]}.webp` };
  return null;
}

/* ---------------- captions ---------------- */

function captionOf(kind: PostKind, d: unknown): string {
  if (kind === 'ranked') {
    const r = d as RankedData;
    return `${em('game')} <b>Матч:</b> #${r.id}\n${em('shield')} <b>Лига:</b> ${esc(r.league)}\n${mapEm(r.map)} <b>Карта:</b> ${esc(r.map || '—')}\n${em('user')} <b>Хост:</b> ${esc(tagNick(r.host.nick, r.host.tag))}\n\n${em('timer')} Игра идёт до 13 раундов.`;
  }
  if (kind === 'history') {
    const r = d as ResultData;
    const mvp = r.players.find((p) => p.mvp);
    const winH2 = r.winner === 'ct' ? 't' : 'ct';
    const sc = r.score ? `${winH2 === 'ct' ? r.score[0] : r.score[1]}:${winH2 === 't' ? r.score[0] : r.score[1]}` : '—';
    return `${em('shield')} <b>Лига:</b> ${esc(r.league)}\n${em('game')} <b>Матч:</b> #${r.id}\n${em('mvp')} <b>MVP:</b> ${esc(mvp ? tagNick(mvp.nick, mvp.tag) : '—')}\n${mapEm(r.map)} <b>Карта:</b> ${esc(r.map || '—')}\n${em('chart')} <b>Счёт CT:T:</b> ${sc}\n<i>Стороны второй половины</i>`;
  }
  const w = d as WinJob;
  const who = `<a href="tg://user?id=${w.tg}">${esc(w.nick)}</a>`;
  const what = w.kind === 'coin' ? `<b>${w.amount}</b> Clutch Coins` : `<b>${esc(w.title)}</b>`;
  return `${ownId('gift') ? em('gift') : `<tg-emoji emoji-id="${WIN_EMOJI.drop}">💫</tg-emoji>`} ${who} выбил ${what} · ${RARITY[w.rarity][0].toLowerCase()}\n` +
    (w.src === 'wheel' ? '🎡 Колесо призов' : `${ownId('case') ? em('case') : `<tg-emoji emoji-id="${WIN_EMOJI.box}">📦</tg-emoji>`} ${w.caseName === 'недели' ? 'Кейс недели' : `Кейс «${esc(w.caseName)}»`}`);
}

function cardOf(kind: PostKind, base: string, d: unknown): { html: string; size: CardSize } {
  if (kind === 'ranked') return { html: rankedCard(base, d as RankedData), size: RANKED_SIZE };
  if (kind === 'history') return { html: resultCard(base, d as ResultData), size: RESULT_SIZE };
  const w = d as WinJob;
  return { html: winCard(base, { ...w, img: base + w.img }), size: WIN_SIZE };
}

const plain = (html: string) => html.replace(/<tg-emoji emoji-id="\d+">([^<]*)<\/tg-emoji>/g, '$1');

/* ---------------- posting (runs in the Hub's alarm) ---------------- */

/** Browser Run draws a page. null = no browser here, or the day's budget is spent (Browser Run Free: 10 minutes a day). */
export async function draw(env: Env, h: HubLike, page: () => { html: string; size: CardSize }): Promise<Uint8Array | null> {
  const day = new Date(Date.now() + 3 * 3600_000).toISOString().slice(0, 10), used = (await h.getSetting('render_day')) === day ? Number((await h.getSetting('render_n')) || 0) : 0;
  if (!env.BROWSER || used >= DAILY_RENDERS) return null;
  const { html, size } = page();
  await h.setSetting('render_day', day);
  await h.setSetting('render_n', String(used + 1));
  const res = await env.BROWSER.quickAction('screenshot', {
    html,
    viewport: { width: size.width, height: size.height, deviceScaleFactor: size.scale },
    gotoOptions: { waitUntil: 'networkidle0', timeout: 25_000 },
    screenshotOptions: { type: 'jpeg', quality: 92 },
  });
  if (!res.ok) throw new Error(`screenshot ${res.status}: ${(await res.text()).slice(0, 300)}`);
  return new Uint8Array(await res.arrayBuffer());
}

/** A new animated banner for the staff: eight pictures of it and the button «Снять». */
export async function runBanner(env: Env, h: HubLike, j: BannerJob, textOnly: boolean): Promise<{ chat: string; msg: number; text?: boolean } | null> {
  const host = (await h.getSetting('app_host')) || 'app.clutchfaceit.com';
  return postBanner(env, h, host, j, textOnly ? null : await draw(env, h, () => ({ html: sheetHtml(host, j.id, !j.ms), size: SHEET })));
}

/** Posts one card. Returns the message id, or throws to be retried. */
export async function runPost(env: Env, h: HubLike, kind: PostKind, raw: unknown, textOnly = false): Promise<{ chat: string; msg: number; text?: boolean; dmOnly?: boolean } | null> {
  const job: PostJob = raw && typeof raw === 'object' && 'card' in raw ? raw as PostJob : { card: raw };
  const data = job.card;
  const dms = job.dms || [];
  const token = env.BOT_TOKEN;
  const chat = await h.getSetting('hub_chat');
  const topic = chat ? await h.getSetting('hub_' + kind) : null;
  const host = (await h.getSetting('app_host')) || job.host || 'app.clutchfaceit.com';
  if (!token || ((!chat || !topic) && !dms.length)) return null; // no group topic and nobody to message
  const caption = captionOf(kind, data);
  const where = { chat_id: chat, message_thread_id: topic, parse_mode: 'HTML' };

  const img = textOnly ? null : await draw(env, h, () => cardOf(kind, `https://${host}/`, data));
  // 1) the group topic
  let posted: { chat: string; msg: number; text?: boolean; dmOnly?: boolean } | null = null;
  let fileId: string | null = null;
  if (chat && topic) {
    if (img) {
      type Sent = { message_id: number; photo?: { file_id: string; width: number }[] };
      const send = (cap: string) => botApiForm<Sent>(token, 'sendPhoto', { ...where, caption: cap } as Record<string, string>,
        { field: 'photo', name: kind + '.jpg', type: 'image/jpeg', data: img! });
      let r = await send(caption);
      if (!r.ok && /emoji|entit/i.test(r.description || '')) r = await send(plain(caption));
      if (!r.ok) throw new Error('sendPhoto: ' + r.description);
      posted = { chat, msg: r.result!.message_id };
      const big = (r.result!.photo || []).reduce<{ file_id: string; width: number } | null>((x, p) => (!x || p.width > x.width ? p : x), null);
      fileId = big ? big.file_id : null;
    } else {
      let r = await botApi<{ message_id: number }>(token, 'sendMessage', { ...where, text: caption });
      if (!r.ok) r = await botApi<{ message_id: number }>(token, 'sendMessage', { ...where, text: plain(caption) });
      if (!r.ok) throw new Error('sendMessage: ' + r.description);
      posted = { chat, msg: r.result!.message_id, text: true };
    }
  }
  // 2) the players' private chats: the same picture (sent once, then by file_id) with their own caption
  for (const d of dms) {
    if (img) {
      const r = await dmPhoto(token, host, d.tg, fileId || img, d.text, d.button);
      if (r.ok) { if (!fileId && r.fileId) fileId = r.fileId; continue; }
    }
    await dm(token, host, d.tg, d.text, d.button);
  }
  return posted || (dms.length ? { chat: '', msg: 0, dmOnly: true } : null);
}
