// Staff side: roles, admin panel API, punishments with notices, support tickets, broadcast.
import type { Env } from './worker';
import type { Hub } from './hub';
import { botApi, type TgUser } from './telegram';
import { dm, em, esc, PUNISH_NAME, termText } from './botui';
import { type Actor, logBroadcast, logCfg, logEcon, logElo, logPromo, logPunish, logRole, logStatus, logUnpunish } from './staff';
import { rewardText, type EconCfg, type Reward } from './econ';
import { ncById } from './nickcolor';
import { msk } from './botui';
import { STATUS_NAME, SYSTEM_NICK } from './hub';

type HubStub = DurableObjectStub<Hub>;

export const ROLE_NAME: Record<string, string> = {
  owner: 'Владелец',
  admin: 'Admin',
  game_reg: 'Game Reg',
  anticheat: 'Anti-Cheat',
  support: 'Game Support',
};
export const ROLES = ['admin', 'game_reg', 'anticheat', 'support'];

const CAN: Record<string, string[]> = {
  view: ['owner', 'admin', 'anticheat', 'support', 'game_reg'],
  punish: ['owner', 'admin', 'anticheat'],
  roles: ['owner', 'admin'],
  elo: ['owner', 'admin'],
  tickets: ['owner', 'admin', 'support'],
  matches: ['owner', 'admin', 'game_reg'],
  log: ['owner', 'admin'],
  broadcast: ['owner'],
  stats: ['owner', 'admin'],
  promo: ['owner', 'admin'],
  economy: ['owner', 'admin'],
  settings: ['owner'],
};

export function can(role: string | null, what: string): boolean {
  return !!role && (CAN[what] || []).includes(role);
}

/**
 * The owner is the creator of the bound game-registrars' group (asked once, then remembered).
 * Everyone else gets the role from the roles table.
 */
export async function roleFor(env: Env, h: HubStub, userId: number): Promise<string | null> {
  if (env.DEV_OWNER && Number(env.DEV_OWNER) === userId) return 'owner';
  const owner = await h.getSetting('owner_id');
  if (owner && Number(owner) === userId) return 'owner';
  if (!owner) {
    const chat = await h.getSetting('games_chat');
    if (chat && env.BOT_TOKEN) {
      const r = await botApi<{ status: string }>(env.BOT_TOKEN, 'getChatMember', { chat_id: chat, user_id: userId });
      if (r.ok && r.result!.status === 'creator') { await h.setSetting('owner_id', String(userId)); return 'owner'; }
    }
  }
  return h.roleOf(userId);
}

export function perms(role: string | null): string[] {
  return Object.keys(CAN).filter((k) => can(role, k));
}

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
}

/** A channel link the staff typed: only youtube.com / youtu.be or tiktok.com, always https. */
function channelUrl(st: string, raw: string): string {
  try {
    const u = new URL(/^https?:\/\//i.test(raw.trim()) ? raw.trim() : 'https://' + raw.trim()), host = u.hostname.toLowerCase().replace(/^(www|m|vm|vt)\./, '');
    const good = st === 'y' ? host === 'youtube.com' || host === 'youtu.be' : host === 'tiktok.com';
    return good && u.pathname.length > 1 && u.href.length <= 200 ? 'https://' + u.host + u.pathname + u.search : '';
  } catch { return ''; }
}

const DUR: Record<string, number | null> = { '1h': 3600_000, '1d': 86_400_000, '3d': 3 * 86_400_000, '7d': 7 * 86_400_000, '30d': 30 * 86_400_000, 'forever': null };

/** Notice to a punished player: in the app and in a private message. */
async function punishNotice(env: Env, h: HubStub, host: string, tg: number, type: string, until: number | null, reason: string): Promise<void> {
  const name = PUNISH_NAME[type] || type;
  const term = termText(until, type);
  await h.notify(tg, 'punish', name, `Причина: ${reason}\nСрок: ${term}`);
  const extra = type === 'mm' ? 'Пока бан действует, искать матчи нельзя.' : type === 'ban' ? 'Пока блокировка действует, приложение закрыто.' : 'Предупреждения копятся — за повторные нарушения будет бан.';
  await dm(env.BOT_TOKEN!, host, tg,
    `<blockquote>${em('warn')} <b>${esc(name.toUpperCase())}</b></blockquote>\n` +
    `${em('no')} Причина: <b>${esc(reason)}</b>\n` +
    `${em('hourglass')} Срок: <b>${esc(term)}</b>\n\n` +
    `${extra}\nНе согласен — напиши в поддержку: «Ещё» → «Поддержка».`,
    { text: 'Открыть Clutch', icon: 'game' });
}

export async function handleAdmin(req: Request, env: Env, url: URL, ctx: ExecutionContext, h: HubStub, user: TgUser, route: string, body: Record<string, unknown> | null): Promise<Response> {
  const role = await roleFor(env, h, user.id);
  if (!can(role, 'view')) return json({ ok: false, error: 'forbidden' }, 403);
  const me = await h.reporter(user);
  const myNick = me ? me.nick : String(user.id);
  const meAct: Actor = { nick: myNick, tg: user.id, user: user.username };
  const deny = () => json({ ok: false, error: 'forbidden' }, 403);
  const id = (v: unknown) => { const n = Number(v); return Number.isSafeInteger(n) && n > 0 ? n : 0; };

  switch (route) {
    case 'admin/overview':
      return json({ ok: true, role, perms: perms(role), stats: await h.overview() });
    case 'admin/find':
      return json({ ok: true, players: await h.adminFind(url.searchParams.get('q') || '') });
    case 'admin/player': {
      const r = await h.adminPlayer(id(url.searchParams.get('id')));
      if (!r.ok) return json(r);
      const ownerId = Number((await h.getSetting('owner_id')) || 0);
      return json({ ...r, isOwner: r.player.id === ownerId });
    }
    case 'admin/staff': {
      const ownerId = Number((await h.getSetting('owner_id')) || 0);
      return json({ ok: true, ownerId, staff: await h.staff() });
    }
    case 'admin/bans':
      return json({ ok: true, bans: await h.activeBans() });
    case 'admin/role': {
      if (!can(role, 'roles') || !body) return deny();
      const target = id(body.id), newRole = body.role === null || body.role === '' ? null : String(body.role);
      if (!target || (newRole && !ROLES.includes(newRole))) return json({ ok: false, error: 'bad_role' });
      if (target === Number((await h.getSetting('owner_id')) || 0)) return json({ ok: false, error: 'owner' });
      const cur = await h.roleOf(target);
      // Only the owner hands out or takes away the admin role.
      if ((newRole === 'admin' || cur === 'admin') && role !== 'owner') return deny();
      const r = await h.setRole(user.id, myNick, target, newRole);
      if (r.ok) {
        const text = newRole ? `Тебе выдана роль ${ROLE_NAME[newRole]}` : 'Твоя роль в команде проекта снята';
        await h.notify(target, 'role', text, newRole ? 'Админ-панель — в разделе «Ещё».' : '');
        ctx.waitUntil(logRole(env, h, target, newRole ? ROLE_NAME[newRole] : null, meAct));
        ctx.waitUntil(dm(env.BOT_TOKEN!, url.host, target, newRole
          ? `<blockquote>${em('shield')} <b>НОВАЯ РОЛЬ</b></blockquote>\nТебе выдана роль <b>${esc(ROLE_NAME[newRole])}</b> в Clutch Faceit.\n\n${em('right')} Админ-панель — в разделе «Ещё».`
          : `<blockquote>${em('shield')} <b>РОЛЬ СНЯТА</b></blockquote>\nТвоя роль в команде Clutch Faceit снята.`, { text: 'Открыть Clutch', icon: 'game' }));
      }
      return json(r);
    }
    case 'admin/punish': {
      if (!can(role, 'punish') || !body) return deny();
      const target = id(body.id), type = String(body.type || ''), reason = String(body.reason || '').trim().slice(0, 200);
      if (!target || !PUNISH_NAME[type]) return json({ ok: false, error: 'bad_type' });
      if (reason.length < 3) return json({ ok: false, error: 'bad_reason' });
      const dur = type === 'warn' ? null : DUR[String(body.dur || '')];
      if (type !== 'warn' && dur === undefined) return json({ ok: false, error: 'bad_dur' });
      if (target === user.id) return json({ ok: false, error: 'self' });
      const ownerId = Number((await h.getSetting('owner_id')) || 0);
      const targetRole = await h.roleOf(target);
      if (target === ownerId || (targetRole === 'admin' && role !== 'owner')) return deny();
      const until = type === 'warn' || dur === null ? null : Date.now() + dur!;
      const r = await h.punish(user.id, myNick, target, type, until, reason);
      if (r.ok) ctx.waitUntil((async () => {
        await punishNotice(env, h, url.host, target, type, until, reason);
        await logPunish(env, h, r.p, meAct, r.warns);
        // 3/3 warns: the system's 2-hour search ban.
        if (r.auto) { await punishNotice(env, h, url.host, target, 'mm', r.auto.until, r.auto.reason); await logPunish(env, h, r.auto, SYSTEM_NICK); }
      })());
      return json(r);
    }
    case 'admin/unpunish': {
      if (!can(role, 'punish') || !body) return deny();
      const r = await h.unpunish(user.id, myNick, id(body.pid));
      if (r.ok) ctx.waitUntil(logUnpunish(env, h, r.p, meAct));
      if (r.ok && r.p.type !== 'warn') {
        await h.notify(r.p.tg, 'punish', `${PUNISH_NAME[r.p.type]} снят`, 'Наказание снято досрочно.');
        ctx.waitUntil(dm(env.BOT_TOKEN!, url.host, r.p.tg, `<blockquote>${em('yes')} <b>НАКАЗАНИЕ СНЯТО</b></blockquote>\n${esc(PUNISH_NAME[r.p.type])} снят досрочно. Удачной игры!`, { text: 'Открыть Clutch', icon: 'game' }));
      }
      return json(r);
    }
    // FPL (for good), QUAL and Premium (for a term): the owner and admins
    case 'admin/status': {
      if (!can(role, 'roles') || !body) return deny();
      const target = id(body.id), st = String(body.st ?? ''), days = Math.round(Number(body.days));
      if (!target || !STATUS_NAME[st] || ![0, 7, 30, 90].includes(days)) return json({ ok: false, error: 'bad_status' });
      const badge = 'vyt'.includes(st), link = st === 'y' || st === 't' ? channelUrl(st, String(body.url ?? '')) : '';
      if (days && (st === 'y' || st === 't') && !link) return json({ ok: false, error: 'bad_url' });
      const r = await h.setStatus(user.id, myNick, target, st, days, days ? link : '');
      if (r.ok) {
        const name = STATUS_NAME[st], till = r.until ? 'до ' + msk(r.until) : 'навсегда';
        const title = days ? `Тебе выдан статус ${name}` : `Статус ${name} снят`, more = days ? (badge ? (st === 'v' ? 'Синяя галочка: твой аккаунт проверен.' : 'Значок ведёт на твой канал.') : st === 'f' ? 'Навсегда. Вместе с ним открыта QUAL.' : 'Действует ' + till + '.') : '';
        await h.notify(target, 'role', title, more);
        ctx.waitUntil(logStatus(env, h, target, name, !!days, till, meAct));
        if (env.BOT_TOKEN) ctx.waitUntil(dm(env.BOT_TOKEN, url.host, target, days
          ? `<blockquote>${em('trophy')} <b>НОВЫЙ СТАТУС: ${name.toUpperCase()}</b></blockquote>\n${esc(more)} ${badge ? 'Значок уже стоит рядом с твоим ником.' : st === 'p' ? 'Корона уже стоит рядом с твоим ником.' : 'Плашка уже стоит в твоём профиле.'}`
          : `${em('shield')} <b>${esc(title)}</b>`, { text: 'Открыть профиль', icon: 'game' }));
      }
      return json(r);
    }
    case 'admin/elo': {
      if (!can(role, 'elo') || !body) return deny();
      const target = id(body.id), elo = Math.round(Number(body.elo)), reason = String(body.reason || '').trim().slice(0, 200);
      if (!target || !Number.isFinite(elo) || elo < 100 || elo > 5000) return json({ ok: false, error: 'bad_elo' });
      if (reason.length < 3) return json({ ok: false, error: 'bad_reason' });
      const r = await h.setElo(user.id, myNick, target, elo, reason);
      if (r.ok) { await h.notify(target, 'elo', `ELO изменён: ${r.before} → ${elo}`, `Причина: ${reason}`); ctx.waitUntil(logElo(env, h, target, r.before, elo, reason, meAct)); }
      return json(r);
    }
    case 'admin/tickets':
      if (!can(role, 'tickets')) return deny();
      return json({ ok: true, tickets: await h.staffTickets(url.searchParams.get('status') || 'open') });
    case 'admin/ticket': {
      if (!can(role, 'tickets') || !body) return deny();
      const text = String(body.text || '').trim().slice(0, 1000), close = !!body.close;
      if (!text && !close) return json({ ok: false, error: 'empty' });
      const r = await h.ticketReply(user.id, myNick, id(body.id), text, close);
      if (r.ok) {
        const t = `Обращение #${id(body.id)}`;
        await h.notify(r.owner, 'ticket', text ? `Ответ поддержки · ${t}` : `${t} закрыто`, text || 'Если вопрос остался — создай новое обращение.');
        if (text) ctx.waitUntil(dm(env.BOT_TOKEN!, url.host, r.owner,
          `<blockquote>${em('support')} <b>ОТВЕТ ПОДДЕРЖКИ</b></blockquote>\n${esc(t)}\n\n${esc(text)}`, { text: 'Открыть обращения', icon: 'support' }));
      }
      return json(r);
    }
    case 'admin/matches':
      if (!can(role, 'matches')) return deny();
      return json({ ok: true, matches: await h.recentMatches() });
    case 'admin/log':
      if (!can(role, 'log')) return deny();
      return json({ ok: true, log: await h.logs() });
    /* ---------- statistics ---------- */
    case 'admin/stats':
      if (!can(role, 'stats')) return deny();
      return json({ ok: true, ...((await h.adminStats(Number(url.searchParams.get('days') || 7))) as Record<string, unknown>) });
    /* ---------- promo codes ---------- */
    case 'admin/promos':
      if (!can(role, 'promo')) return deny();
      return json({ ok: true, promos: await h.promoList() });
    case 'admin/promo/uses':
      if (!can(role, 'promo')) return deny();
      return json({ ok: true, uses: await h.promoUses(id(url.searchParams.get('id'))) });
    case 'admin/promo/create': {
      if (!can(role, 'promo') || !body) return deny();
      const r = await h.promoCreate(user.id, myNick, body);
      if (r.ok) {
        const p = r.promo as { code: string; rewards: Reward[]; max: number | null; until: number | null };
        ctx.waitUntil(logPromo(env, h, 'create', p.code, meAct, p.rewards.map((x) => rewardText(x, ncText)), p.max ? String(p.max) : 'без лимита', p.until ? 'до ' + msk(p.until) : 'бессрочно'));
      }
      return json(r);
    }
    case 'admin/promo/set': {
      if (!can(role, 'promo') || !body) return deny();
      const action = String(body.action);
      if (!['on', 'off', 'delete'].includes(action)) return json({ ok: false, error: 'bad_action' });
      const r = await h.promoSet(user.id, myNick, id(body.id), action as 'on');
      if (r.ok) ctx.waitUntil(logPromo(env, h, action as 'on', r.code, meAct));
      return json(r);
    }
    /* ---------- player economy ---------- */
    case 'admin/econ':
      if (!can(role, 'economy')) return deny();
      return json(await h.adminEcon(id(url.searchParams.get('id'))));
    case 'admin/econ/give': {
      if (!can(role, 'economy') || !body) return deny();
      const target = id(body.id), reason = String(body.reason || '').trim().slice(0, 200);
      if (reason.length < 3) return json({ ok: false, error: 'bad_reason' });
      const r = await h.adminGive(user.id, myNick, target, body.reward, reason);
      if (r.ok) {
        ctx.waitUntil(logEcon(env, h, target, true, r.text, reason, meAct));
        ctx.waitUntil(dm(env.BOT_TOKEN!, url.host, target, `<blockquote>${em('rocket')} <b>ПОДАРОК ОТ АДМИНИСТРАЦИИ</b></blockquote>\n${esc(r.text)}\n\n${em('right')} Причина: ${esc(reason)}`, { text: 'Открыть Clutch', icon: 'game' }));
      }
      return json(r);
    }
    case 'admin/econ/take': {
      if (!can(role, 'economy') || !body) return deny();
      const target = id(body.id), reason = String(body.reason || '').trim().slice(0, 200);
      if (reason.length < 3) return json({ ok: false, error: 'bad_reason' });
      const r = await h.adminTake(user.id, myNick, target, { t: body.t, n: body.n, ci: body.ci, id: body.item }, reason);
      if (r.ok) ctx.waitUntil(logEcon(env, h, target, false, r.text, reason, meAct));
      return json(r);
    }
    /* ---------- test mode: bots in parties and lobbies ---------- */
    case 'admin/livebots':
      if (!body) return json({ ok: true, on: await h.liveBotsOn() });
      if (!can(role, 'settings') && !can(role, 'economy')) return deny();
      await h.liveBotsSet(!!body.on);
      return json({ ok: true, on: await h.liveBotsOn() });
    case 'admin/patchpos':
      if (!can(role, 'settings') && !can(role, 'economy')) return deny();
      if (body) await h.patchPosSet(Number(body.pos));
      return json({ ok: true, pos: await h.patchPos() });
    /* ---------- project settings ---------- */
    case 'admin/cfg':
      if (!can(role, 'settings')) return deny();
      if (!body) return json({ ok: true, ...(await h.getEconCfg()) });
      {
        const reset = body.reset === true;
        const r = await h.setEconCfg(reset ? null : body.cfg, user.id, myNick);
        if (r.ok) ctx.waitUntil(logCfg(env, h, r.changes, meAct, reset));
        return json(r.ok ? { ok: true, cfg: r.cfg as EconCfg, changes: r.changes } : r);
      }
    case 'admin/broadcast': {
      if (!can(role, 'broadcast') || !body) return deny();
      const text = String(body.text || '').trim().slice(0, 2000);
      if (text.length < 5) return json({ ok: false, error: 'empty' });
      const ids = await h.botUserIds();
      await h.logAction(user.id, myNick, 'broadcast', null, `${ids.length} получателей · ${text.slice(0, 120)}`);
      ctx.waitUntil(logBroadcast(env, h, meAct, ids.length, text));
      ctx.waitUntil((async () => {
        for (let i = 0; i < ids.length; i++) {
          await dm(env.BOT_TOKEN!, url.host, ids[i], `<blockquote>${em('rocket')} <b>CLUTCH FACEIT</b></blockquote>\n${esc(text)}`, { text: 'Открыть Clutch', icon: 'game' });
          if (i % 20 === 19) await new Promise((r) => setTimeout(r, 1100)); // stay under Telegram's ~30 messages a second
        }
      })());
      return json({ ok: true, count: ids.length });
    }
  }
  return json({ ok: false, error: 'not_found' }, 404);
}

const ncText = (id: string) => ncById(id)?.name ?? id;
