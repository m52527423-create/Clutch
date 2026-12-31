// Clutch Faceit Worker: mini app files, API for the mini app, Telegram bot webhook.
import { leagueName } from './qual';
import { Hub } from './hub';
import { botApi, botApiForm, waitAsked, webhookSecret, type TgUser } from './telegram';
import { SITE, cookieOf, forget, loginStart, metaOf, noCookie, onLoginButton, siteNote, whoIs } from './site';
import { firstButtons, onCallback, onGroupText, shotButtons, type CbQuery, type GroupMsg } from './matchreg';
import type { RosterPlayer } from './hub';
import { CALIB_MATCHES, levelOf } from './elo';
import { em, emId, esc, dm, lvEm } from './botui';
import { emojiCommand, loadOwn } from './emojipack';
import { appHost, buildWin, hubCommand, tagNick } from './hubposts';
import { can, handleAdmin, perms, roleFor } from './admin';
import { onPaid, onPreCheckout, prices, shopBuy, sweepOrders, type Paid, type PreCheckout } from './shop';
import { HELLO, newcomers } from './hello';
import { onCron, postRegistration, staffCommand, staffSend, mskFull, personLink, logPromoUse, logOwnPay, logGidClaim } from './staff';
import { onDropButton } from './airdrop';
import { AB_MAX, AB_MINI, onBannerButton, postClanAvatar } from './abanner';
import { clanStart, onClanButton, sendClanInv } from './clanbot';
import { onTourButton, onTourText, tourStart } from './tourbot';
import { tourApi } from './tourhub';
import { ipOf, pass, secs, type GuardEnv } from './guard';
import { askLater, joinCheck, onCheckButton, onCheckText, onPlayerButton, postComplaint, readyCheck, relayFromPlayer, seenCheck, type AcMessage } from './anticheat';
import { C as ECON, RARITY_RU, type Drop, type EconCfg } from './econ';

export { Hub };

export interface Env extends GuardEnv {
  HUB: DurableObjectNamespace<Hub>;
  ASSETS: Fetcher;
  BOT_TOKEN?: string;
  AI?: Ai;
  BROWSER?: { quickAction(action: 'screenshot', options: Record<string, unknown>): Promise<Response> }; // Browser Run: group cards
  DISCORD_TOKEN?: string; // the Discord bot that makes the teams' voice channels (voice.ts)
  DEV_OWNER?: string; // local testing only (.dev.vars): this Telegram id acts as the owner
}

const MAX_BODY = 300_000;

// Players must be in the project's channel and chat. The bot is an admin in both.
const SUB_CHATS = ['@clutchfaceit', '@clutchhubwx'];

const subsOk = new Map<number, number>(); // subscribed to both a moment ago: Telegram is not asked at every start of the app
async function subsOf(env: Env, userId: number): Promise<boolean[]> {
  const now = Date.now();
  if ((subsOk.get(userId) ?? 0) > now) return SUB_CHATS.map(() => true);
  const r = await subsAsk(env, userId);
  if (subsOk.size > 5000) subsOk.clear();
  if (r.every(Boolean)) subsOk.set(userId, now + 60_000);
  return r;
}
async function subsAsk(env: Env, userId: number): Promise<boolean[]> {
  return Promise.all(SUB_CHATS.map(async (chat) => {
    const r = await botApi<{ status: string; is_member?: boolean }>(env.BOT_TOKEN!, 'getChatMember', { chat_id: chat, user_id: userId });
    if (!r.ok) {
      // Telegram refused (bot not admin yet, chat renamed): do not lock players out.
      console.warn('getChatMember failed', chat, r.description);
      return true;
    }
    const st = r.result!.status;
    return st === 'creator' || st === 'administrator' || st === 'member' || (st === 'restricted' && !!r.result!.is_member);
  }));
}

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

/** Too often: the app shows how long to wait (app.js). */
const slow = (wait = 10): Response => json({ ok: false, error: 'cool', wait }, 429);

/** Pictures go through Cloudflare's own cache, so the same one asked a thousand times is one request to the Hub. key = without what the app or a stranger adds after «?». */
async function cached(req: Request, env: Env, key: string, keep: number, make: () => Promise<Response>): Promise<Response> {
  const c = (caches as unknown as { default: Cache }).default, k = new Request(key);
  const hit = await c.match(k).catch(() => undefined);
  if (hit) return hit;
  if (!(await pass(env.RL_IP, 'img:' + ipOf(req)))) return new Response('slow down', { status: 429, headers: { 'Retry-After': '10', 'Cache-Control': 'no-store' } });
  const r = await make();
  if (r.headers.get('X-Keep') === '0') return r; // an answer that must not stay
  // the copy lives a short time, so a picture the staff took off goes for everybody; the phone keeps what the answer says
  const copy = new Response(r.clone().body, r); copy.headers.set('Cache-Control', 'public, max-age=' + (r.status === 200 ? keep : 30));
  await c.put(k, copy).catch(() => {});
  return r;
}

function hub(env: Env) {
  return env.HUB.get(env.HUB.idFromName('main'));
}

async function readJson(req: Request, max = MAX_BODY): Promise<Record<string, unknown> | null> {
  const text = await req.text();
  if (text.length > max) return null;
  try {
    const v = JSON.parse(text);
    return v && typeof v === 'object' ? (v as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

/** The ways in and out of the site, before anybody is known (site.ts). null = another route. */
async function siteIn(req: Request, env: Env, url: URL, ctx: ExecutionContext, route: string): Promise<Response | null> {
  const h = hub(env), ip = ipOf(req), withCookie = (data: unknown, c: string) => { const r = json(data); r.headers.append('Set-Cookie', c); return r; };
  if (route === 'site/poll' && req.method === 'GET') {
    const r = await h.sitePoll(url.searchParams.get('id') || '', url.searchParams.get('key') || '');
    return r.st === 'ok' ? withCookie({ ok: true, st: 'ok' }, await cookieOf(env.BOT_TOKEN!, url, r.sid)) : json({ ok: true, st: r.st });
  }
  if (req.method !== 'POST' || !['site/start', 'site/pass', 'site/out'].includes(route)) return null;
  const o = req.headers.get('Origin');
  if (req.headers.get('X-Site') !== '1' || (o && o !== url.origin)) return json({ ok: false, error: 'origin' }, 403);
  if (!(await pass(env.RL_BOT, route + ':' + ip))) return slow(30);
  if (route === 'site/out') {
    const w = await whoIs(req, env, url, () => h, '');
    if (w?.site) { await h.siteOut(w.site.sid); forget(w.site.sid); }
    return withCookie({ ok: true }, noCookie(url));
  }
  if (route === 'site/start') {
    const bot = await botName(env);
    if (!bot) return json({ ok: false, error: 'network' });
    const r = await h.siteStart(metaOf(req));
    return json({ ok: true, ...r, link: `https://t.me/${bot}?start=login_${r.id}`, left: SITE.wait / 1000 });
  }
  const b = await readJson(req, 2000);
  if (!b || typeof b.gid !== 'string' || typeof b.pass !== 'string' || !b.gid.trim() || !b.pass || b.gid.length > 40 || b.pass.length > SITE.passMax) return json({ ok: false, error: 'bad_login' });
  const m = metaOf(req), r = await h.sitePass(b.gid, b.pass, m, ip);
  if (!r.ok) {
    if (r.guess) ctx.waitUntil(siteNote(env, r.guess, 'guess', m).catch(() => {}));
    return json({ ok: false, error: r.error, wait: r.wait });
  }
  ctx.waitUntil(siteNote(env, r.tg, 'in', m).catch(() => {}));
  return withCookie({ ok: true }, await cookieOf(env.BOT_TOKEN!, url, r.sid));
}

async function handleApi(req: Request, env: Env, url: URL, ctx: ExecutionContext): Promise<Response> {
  const route = url.pathname.slice('/api/'.length);
  if (route === 'health') return json({ ok: true, token: !!env.BOT_TOKEN });
  if ((route.startsWith('av/') || route.startsWith('cimg/')) && req.method === 'GET') {
    const k = route.slice(route.indexOf('/') + 1), v = /^\d{1,12}$/.exec(url.searchParams.get('v') || '')?.[0];
    if (!/^([ucp]\d{1,16}|[0-9a-f]{24})$/.test(k)) return new Response('no avatar', { status: 404 });
    return cached(req, env, url.origin + url.pathname + (v ? '?v=' + v : ''), 60, async () => {
    const data = route.startsWith('cimg/') ? (/^[0-9a-f]{24}$/.test(k) ? await hub(env).chatImgGet(k) : null) : /^c\d+$/.test(k) ? await hub(env).clanAvatar(Number(k.slice(1))) : await hub(env).avatarOf(k);
    const m = data && /^data:(image\/[a-z]+);base64,(.+)$/.exec(data);
    if (!m) return new Response('no avatar', { status: 404 });
    const bin = Uint8Array.from(atob(m[2]), (c) => c.charCodeAt(0));
    return new Response(bin, { headers: { 'Content-Type': m[1], 'Cache-Control': 'public, max-age=300' } });
    });
  }
  // Players' animated banners: a number never changes its picture, so phones keep it.
  if (route.startsWith('bn/') && req.method === 'GET') {
    const m = /^bn\/(\d{1,9})(s|m|f[0-7]|g[0-3])?$/.exec(route);
    if (!m) return new Response('no banner', { status: 404, headers: { 'Cache-Control': 'no-store' } });
    return cached(req, env, url.origin + url.pathname, 60, async () => {
    const b = await hub(env).abGet(Number(m[1]), m[2] || '');
    if (!b) return new Response('no banner', { status: 404, headers: { 'Cache-Control': 'no-store' } });
    return new Response(b, { headers: { 'Content-Type': 'image/webp', 'Cache-Control': 'public, max-age=604800, immutable', 'X-Content-Type-Options': 'nosniff', 'Content-Security-Policy': "default-src 'none'" } });
    });
  }
  // Tournaments are open to everybody who has the link: the list and a page, a few seconds old for a stranger; ?v= is the version the Hub has just named.
  if ((route === 't' || /^t\/\d{1,9}$/.test(route)) && req.method === 'GET') {
    const v = /^\d{1,9}$/.exec(url.searchParams.get('v') || '')?.[0], id = Number(route.slice(2)) || 0;
    const r = await cached(req, env, url.origin + url.pathname + (v ? '?v=' + v : ''), v ? 120 : id ? 5 : 10, async () => { const d = id ? await tourApi(hub(env)).tourPub(id) : await tourApi(hub(env)).tourList(), a = json(d); if (v && Number(d.v ?? 0) < Number(v)) a.headers.set('X-Keep', '0'); return a; }); // a version that is not there yet: somebody guesses, or reads right after his own change
    return new Response(r.body, { status: r.status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
  }
  if (!env.BOT_TOKEN) return json({ ok: false, error: 'no_token' }, 503);
  if (!(await pass(env.RL_IP, 'api:' + ipOf(req)))) return slow(); // whoever it is: before the login is even checked

  // Live lobbies: a WebSocket to the Hub. Browsers can't set headers on it, so the login comes in the query.
  if (route === 'live') {
    if (req.headers.get('Upgrade') !== 'websocket') return json({ ok: false, error: 'websocket' }, 426);
    const u = (await whoIs(req, env, url, () => hub(env), url.searchParams.get('init') || '', true))?.user;
    if (!u) return new Response('auth', { status: 401 });
    if (!(await pass(env.RL_BOT, 'live:' + u.id))) return new Response('slow down', { status: 429 });
    const pun = await hub(env).activePunish(u.id);
    if (pun.ban) return new Response('banned', { status: 403 });
    const fwd = new Request(req.url, { headers: { Upgrade: 'websocket', 'X-Live-User': String(u.id), 'X-Live-Host': url.host } });
    return hub(env).fetch(fwd);
  }
  if (route.startsWith('site/')) { const r = await siteIn(req, env, url, ctx, route); if (r) return r; }
  const w = await whoIs(req, env, url, () => hub(env), req.headers.get('X-Init-Data') || ''), user = w?.user ?? null;

  if (route === 'log' && req.method === 'POST') {
    if (!user || !(await pass(env.RL_BOT, 'log:' + user.id))) return json({ ok: true });
    const b = await readJson(req, 8000);
    if (b) await hub(env).logError(user.id, String(b.msg ?? ''), String(b.build ?? ''), String(b.ua ?? ''));
    return json({ ok: true });
  }
  if (!user) return json({ ok: false, error: 'auth' }, 401);
  if (!(await pass(env.RL_USER, 'u' + user.id)) || (req.method === 'GET' && !(await pass(env.RL_READ, 'u' + user.id)))) return slow();

  const h = hub(env);
  if (route === 'me' && req.method === 'GET') {
    const role = await roleFor(env, h, user.id);
    const extra = { role, perms: perms(role) };
    if (url.searchParams.get('lite')) return json({ ...(await h.me(user)), ...extra });
    const [me, subs] = await Promise.all([h.me(user), subsOf(env, user.id)]);
    return json({ ...me, ...extra, subs });
  }
  if (route === 'site/info' && req.method === 'GET') return json({ ok: true, ...(await h.siteInfo(user.id, w!.site?.sid ?? '')) });
  if (route.startsWith('admin/')) {
    const b = req.method === 'POST' ? await readJson(req) : null;
    return handleAdmin(req, env, url, ctx, h, user, route, b);
  }
  if (route === 'tour/me' && req.method === 'GET') { const id = Math.floor(Number(url.searchParams.get('id'))) || 0; return json(await tourApi(h).tourMine(user.id, id, can(await roleFor(env, h, user.id), 'tour'))); }
  if (route === 'notifs' && req.method === 'GET') return json({ ok: true, list: await h.notifs(user.id) });
  if (route === 'tickets' && req.method === 'GET') return json({ ok: true, tickets: await h.myTickets(user.id) });
  if (route === 'ref' && req.method === 'GET') {
    const bot = await botName(env);
    return json({ ok: true, link: bot ? `https://t.me/${bot}?start=ref_${user.id}` : '', ...(await h.refInfo(user.id)) });
  }
  if (route === 'top' && req.method === 'GET') return json({ ok: true, ...((await h.top(user.id, url.searchParams.get('lg') === 'q' ? 'q' : '')) as object) });
  if (route === 'player' && req.method === 'GET') return json(await h.playerPage(url.searchParams.get('key') || '', user.id));
  if (route === 'matches' && req.method === 'GET') return json(await h.matchList(user.id, url.searchParams.get('key') || '', url.searchParams.get('lg') === 'q' ? 'q' : '', Number(url.searchParams.get('before')) || 0));
  if (route === 'mapmatches' && req.method === 'GET') return json(await h.mapList(url.searchParams.get('key') || '', user.id, url.searchParams.get('lg') === 'q' ? 'q' : '', (url.searchParams.get('map') || '').slice(0, 40), Number(url.searchParams.get('before')) || 0));
  if (route === 'match' && req.method === 'GET') return json(await h.matchPage(user.id, Math.floor(Number(url.searchParams.get('id'))) || 0));
  if (route === 'subs' && req.method === 'GET') return json({ ok: true, subs: await subsOf(env, user.id) });
  if (route === 'friends' && req.method === 'GET') return json(await h.friends(user));
  if (route === 'search' && req.method === 'GET') return json(await h.search(user, url.searchParams.get('q') || ''));
  if (route === 'shop' && req.method === 'GET') return json({ ok: true, prices: prices((await h.getEconCfg()).cfg as EconCfg) });
  if (route === 'econ' && req.method === 'GET') return json({ ok: true, state: await h.econState(user.id) });
  if (route === 'ach' && req.method === 'GET') { const st = await h.achState(user.id); return json(st ? { ok: true, ...st } : { ok: false, error: 'not_registered' }); }
  if (route === 'shop/order' && req.method === 'GET') return json(await h.orderStatus(Number(url.searchParams.get('id')), user.id));

  if (req.method !== 'POST') return json({ ok: false, error: 'not_found' }, 404);
  const { ban, wait } = await h.gate(user.id, route);
  if (wait) return slow(secs(wait));
  if (ban && !['ticket', 'ticket/say', 'ticket/close', 'notifs/read', 'prefs', 'check/ready', 'check/join'].includes(route)) return json({ ok: false, error: 'banned' }, 403);
  if (route === 'banner' || route === 'clan/banner') { // the picture itself, not JSON
    if (Number(req.headers.get('Content-Length') || 0) > AB_MAX + AB_MINI) return json({ ok: false, error: 'bad_banner' }, 413);
    const raw = new Uint8Array(await req.arrayBuffer());
    const r = raw.length > AB_MAX + AB_MINI ? { ok: false as const, error: 'bad_banner' } : route === 'banner' ? await h.abSet(user, raw) : await h.clanBanner(user, raw);
    return json(r.ok ? { ok: true, id: r.id } : r);
  }
  if (route === 'match/result') {
    const b = await readJson(req, 4_000_000);
    if (!b) return json({ ok: false, error: 'bad_body' }, 400);
    return json(await sendMatchResult(env, url, user, b));
  }
  const body = await readJson(req, route === 'match/img' || route === 'tour/shot' ? 800_000 : undefined);
  if (!body) return json({ ok: false, error: 'bad_body' }, 400);
  // Local testing only: DEV_OWNER exists only in .dev.vars, never in the deployed Worker.
  if (route === 'dev/report' && env.DEV_OWNER && String(user.id) === env.DEV_OWNER) {
    await onCron(env, h, Date.now());
    return json({ ok: true });
  }
  if (route === 'dev/setting' && env.DEV_OWNER && String(user.id) === env.DEV_OWNER) {
    await h.setSetting(String(body.k), body.v == null ? null : String(body.v));
    return json({ ok: true });
  }
  switch (route) {
    case 'shop/buy':
      return json(await shopBuy(env, h, user, body));
    case 'shop/nc':
      return json(await h.ncPick(user.id, String(body.id ?? '')));
    case 'shop/prnc':
      return json(await h.premNc(user.id, String(body.id ?? '')));
    case 'register': {
      const subs = await subsOf(env, user.id);
      if (!subs[0] || !subs[1]) return json({ ok: false, error: 'not_subscribed', subs });
      const r = await h.register(user, body);
      if (r.ok && r.fresh) ctx.waitUntil(postRegistration(env, h, user, r.profile));
      return json(r);
    }
    // «Это мой ID»: another account has it; the staff looks into it (also before registration)
    case 'gid/claim': {
      const r = await h.gidClaim(user, body.gid);
      if (!r.ok) return json(r);
      ctx.waitUntil((async () => {
        await logGidClaim(env, h, user, r.gid, r.owner);
        await dm(env.BOT_TOKEN!, url.host, user.id, `🆔 <b>Заявка на WalkerX ID принята</b>\nТы пишешь, что ID <code>${esc(r.gid)}</code> твой. Администрация проверит и напишет тебе сюда. Приготовь скрин своего профиля в игре.`);
      })());
      return json({ ok: true });
    }
    case 'avatar':
      return json(await h.setAvatar(user, body.av));
    // The site: a password, all the other devices out (site.ts)
    case 'site/setpass': {
      const s = w!.site, r = await h.siteSetPass(user.id, s?.sid ?? '', !s || (s.via === 't' && Date.now() - s.at < SITE.fresh), body.old, body.pass);
      if (r.ok) { forget(); ctx.waitUntil(siteNote(env, user.id, 'pass', metaOf(req)).catch(() => {})); }
      return json(r);
    }
    case 'site/outall':
      await h.siteOutAll(user.id, w!.site?.sid ?? ''); forget();
      return json({ ok: true });
    // Tournaments (tourhub.ts)
    case 'tour/apply': case 'tour/edit': case 'tour/leave': case 'tour/checkin': case 'tour/ban': case 'tour/shot': {
      const me = await h.reporter(user);
      return json(me ? await tourApi(h).tourAct({ tg: user.id, nick: me.nick }, route, body) : { ok: false, error: 'not_registered' });
    }
    // Clans (hub.ts «clans», prices and limits in clans.ts)
    case 'clan/list':
      return json(await h.clanList(user.id, body.q));
    case 'clan/get':
      return json(await h.clanGet(user.id, body.id));
    case 'clan/create':
      return json(await h.clanCreate(user, body));
    case 'clan/join':
      return json(await h.clanJoin(user, body.id));
    case 'clan/unask':
      return json(await h.clanUnask(user, body.id));
    case 'clan/leave':
      return json(await h.clanLeave(user));
    case 'clan/member':
      return json(await h.clanMember(user, body.act, body.key));
    case 'clan/invite': {
      const r = await h.clanInvite(user, body.key), t = r.ok ? r.tell : null;
      if (t) ctx.waitUntil(sendClanInv(env, url.host, t.tg, t.clan, t.by).catch((e) => console.error('clan invite', String(e))));
      return json(r.ok ? { ok: true, joined: r.joined } : r);
    }
    case 'clan/answer':
      return json(await h.clanAnswer(user.id, body.id, body.yes === true));
    case 'clan/link': {
      const r = await h.clanLink(user.id, body.reset === true), bot = r.ok ? await botName(env) : '';
      return json(r.ok ? { ok: !!bot, link: `https://t.me/${bot}?start=clan_${r.code}`, error: bot ? undefined : 'network' } : r);
    }
    case 'clan/set': {
      const r = await h.clanSet(user, body);
      if (r.ok && body.f === 'avatar' && body.v) ctx.waitUntil((async () => { const mine = await h.myClan(user.id), c = mine.clan, me = await h.reporter(user); if (c) await postClanAvatar(env, h, { id: c.id, name: `[${c.tag}] ${c.name}`, av: c.av }, { nick: me?.nick || String(user.id), tg: user.id, user: user.username }, String(body.v)); })().catch((e) => console.error('clan avatar log', String(e))));
      return json(r);
    }
    case 'clan/delete':
      return json(await h.clanDelete(user));
    case 'ping':
      await h.ping(user);
      return json({ ok: true });
    case 'friends/add': {
      const r = await h.friendAdd(user, body.key);
      if (r.ok && r.notify) ctx.waitUntil(friendNotice(env, url, h, r.notify.tgId, `${r.notify.nick} хочет добавить тебя в друзья`, `${em('wave')} <b>${esc(r.notify.nick)}</b> хочет добавить тебя в друзья`, 'Открыть заявки'));
      return json(r);
    }
    case 'friends/accept': {
      const r = await h.friendAccept(user, body.key);
      if (r.ok && r.notify) ctx.waitUntil(friendNotice(env, url, h, r.notify.tgId, `${r.notify.nick} принял твою заявку в друзья`, `${em('yes')} <b>${esc(r.notify.nick)}</b> принял твою заявку в друзья`, 'Открыть Clutch'));
      return json(r);
    }
    case 'friends/decline':
      return json(await h.friendDecline(user, body.key));
    case 'friends/cancel':
      return json(await h.friendCancel(user, body.key));
    case 'friends/remove':
      return json(await h.friendRemove(user, body.key));
    case 'block':
      return json(await h.blockSet(user, body.key, body.on !== false));
    // Matches live only on the server now; old app versions that simulated them have to be reopened.
    case 'match/new': case 'match/start': case 'notify/match':
      return json({ ok: false, error: 'old_app' });
    case 'match/report': {
      const r = await h.matchReport(user.id, String(body.k ?? '').slice(0, 24), String(body.reason ?? ''), String(body.text ?? '').replace(/\s+/g, ' ').trim().slice(0, 300), Math.max(0, Math.floor(Number(body.match)) || 0));
      if (r.ok && r.rep) {
        const rep = r.rep, me = await h.reporter(user);
        ctx.waitUntil(postComplaint(env, h, rep, { nick: me ? me.nick : String(user.id), tg: user.id, user: user.username }).catch((e) => console.error('complaint', String(e))));
        return json({ ok: true, id: 0, ac: true });
      }
      if (r.ok) ctx.waitUntil(supportAlert(env, h, r.id, 'player', r.text, user));
      return json(r);
    }
    /* ---------- anti-cheat: the player's side of a check ---------- */
    case 'check/seen':
      await seenCheck(env, h, user.id);
      return json({ ok: true });
    case 'check/ready':
      return json((await readyCheck(env, h, user.id)) ? { ok: true } : { ok: false, error: 'ck_state' });
    case 'check/later':
      return json(await askLater(env, h, user.id, Math.floor(Number(body.min))));
    case 'check/join':
      await joinCheck(env, h, user.id);
      return json({ ok: true });
    case 'match/img':
      return json(await h.chatImg(user.id, body.img));
    case 'win':
      // Old app versions reported drops themselves; the server decides drops now and posts the card itself.
      return json({ ok: true, queued: false });
    case 'notifs/read':
      await h.notifsRead(user.id);
      return json({ ok: true });
    case 'prefs':
      return json(await h.setPrefs(user.id, body.prefs));
    case 'ticket': {
      const topic = ['player', 'match', 'bug', 'other'].includes(String(body.topic)) ? String(body.topic) : '';
      const text = String(body.text || '').trim().slice(0, 1000);
      const mid = Math.floor(Number(body.match)) || null;
      if (!topic) return json({ ok: false, error: 'bad_topic' });
      if (text.length < 10) return json({ ok: false, error: 'short_text' });
      const r = await h.ticketCreate(user.id, topic, mid && mid > 0 ? mid : null, text);
      if (r.ok) ctx.waitUntil(supportAlert(env, h, r.id, topic, text, user));
      return json(r);
    }
    case 'ticket/say': {
      const text = String(body.text || '').trim().slice(0, 1000), tid = Math.floor(Number(body.id)) || 0;
      if (text.length < 2) return json({ ok: false, error: 'short_text' });
      const r = await h.ticketSay(user.id, tid, text);
      if (r.ok) ctx.waitUntil(supportAlert(env, h, tid, 'more', text, user));
      return json(r);
    }
    case 'ticket/close':
      return json(await h.ticketClose(user.id, Math.floor(Number(body.id)) || 0));
    case 'daily/claim':
      return json(await h.econDaily(user.id));
    case 'promo/activate': {
      const r = await h.promoActivate(user.id, String(body.code ?? ''));
      if (r.ok) ctx.waitUntil(logPromoUse(env, h, user.id, r.code, r.text as string[], r.used, r.max, 'приложение'));
      return json(r);
    }
    case 'econ/case': {
      const r = await h.econCase(user.id, Math.floor(Number(body.ci)));
      if (r.ok) ctx.waitUntil(postWin(env, h, user, 'case', r.drop as Drop, Math.floor(Number(body.ci))));
      return json(r);
    }
    case 'econ/spin': {
      const r = await h.econSpin(user.id);
      if (r.ok) ctx.waitUntil(postWin(env, h, user, 'wheel', r.drop as Drop, 0));
      return json(r);
    }
    case 'ach/claim':
      return json(await h.achClaim(user.id, String(body.id ?? '')));
    case 'econ/buy':
      return json(await h.econBuy(user.id, String(body.kind), Math.floor(Number(body.idx))));
    case 'econ/withdraw': {
      const r = await h.econWithdraw(user.id, Math.floor(Number(body.id)));
      if (r.ok) ctx.waitUntil(postPayout(env, h, user, r.item));
      return json(r);
    }
    case 'progress':
      return json(await h.setProgress(user, body.progress));
  }
  return json({ ok: false, error: 'not_found' }, 404);
}

/* ---------------- economy: drops to «Выигрыши», withdrawals to the staff group ---------------- */

async function postWin(env: Env, h: ReturnType<typeof hub>, user: TgUser, src: 'case' | 'wheel', drop: Drop, ci: number): Promise<void> {
  if (!['coin', 'frame', 'banner', 'skin', 'prem'].includes(drop[0])) return;
  const me = await h.cardStats(user.id);
  const card = me && buildWin(user, tagNick(me.nick, me.tag), { src, kind: drop[0], idx: drop[0] === 'coin' ? 0 : drop[1], amt: drop[0] === 'coin' ? drop[1] : 0, rar: drop[2], ci });
  if (!card || !(await h.winAllowed(user.id))) return;
  await h.postAdd('wins', card, null);
}

async function postPayout(env: Env, h: ReturnType<typeof hub>, user: TgUser, it: { id: number; idx: number; src: string; at: number; legacy: boolean }): Promise<void> {
  const b = (await h.brief([user.id]))[user.id];
  const skin = ECON.skins[it.idx];
  const html = `🛒 <b>ЗАЯВКА НА ВЫВОД СКИНА</b>\n\n<blockquote>👤 <b>Пользователь:</b> ${user.username ? '@' + esc(user.username) : personLink(b?.name || b?.nick || 'профиль', user.id)}\n🆔 <b>Telegram ID:</b> <code>${user.id}</code>\n🎭 <b>Ник:</b> <code>${esc(b?.nick || '—')}</code> · WalkerX ID <code>${esc(b?.gid || '—')}</code>\n\n` +
    `🎮 <b>Скин:</b> ${esc(skin ? skin[0] : '?')} (${skin ? RARITY_RU[skin[1]] : '?'})\n📦 <b>Откуда:</b> ${esc(it.src || '—')} · ${mskFull(it.at)}${it.legacy ? '\n⚠️ <b>Выбит до серверной экономики</b> — проверь честность' : ''}\n🧾 <b>Заявка:</b> #${it.id}</blockquote>\n\n` +
    `⚠️ <b>ТРЕБУЕТСЯ ВЫВОД СКИНА</b>\nСвяжитесь с пользователем и выдайте награду через голду в игре или передачей самого скина.`;
  const r = await staffSend(env, h, 'payouts', html, { inline_keyboard: [[{ text: '✅ Выдано', callback_data: `po:ok:${it.id}` }, { text: '❌ Отклонить', callback_data: `po:no:${it.id}` }]] }, 'pay:' + it.id);
  if (r) { if (r.msg) await h.econPayMsg(it.id, r.chat, r.msg); }
  else await botApi(env.BOT_TOKEN!, 'sendMessage', { chat_id: user.id, text: 'Заявка на вывод принята. Администрация свяжется с тобой в Telegram.' });
}

/** «Выдано» / «Отклонить» under a withdrawal request (owner and admins). */
async function payoutAction(env: Env, h: ReturnType<typeof hub>, cb: CbQuery): Promise<void> {
  const token = env.BOT_TOKEN!;
  const answer = (text: string, alert = false) => botApi(token, 'answerCallbackQuery', { callback_query_id: cb.id, text, show_alert: alert });
  const [, act, idStr] = String(cb.data).split(':');
  const role = await roleFor(env, h, cb.from.id);
  if (!role || !['owner', 'admin'].includes(role)) { await answer('Выводы подтверждает владелец или админ.', true); return; }
  const by = cb.from.username ? '@' + cb.from.username : cb.from.first_name || String(cb.from.id);
  const r = await h.econPayout(Number(idStr), act === 'ok', by);
  if (!r.ok) { await answer('Заявка уже обработана', true); return; }
  await answer(act === 'ok' ? 'Отмечено: выдано' : 'Заявка отклонена, скин вернулся игроку');
  const skin = ECON.skins[r.idx]?.[0] || 'скин';
  if (act === 'ok' && r.tg === cb.from.id) await logOwnPay(env, h, skin, Number(idStr), { nick: by, tg: cb.from.id, user: cb.from.username });
  if (cb.message) await botApi(token, 'editMessageReplyMarkup', { chat_id: cb.message.chat.id, message_id: cb.message.message_id,
    reply_markup: { inline_keyboard: [[{ text: (act === 'ok' ? `✅ Выдано · ${by}` : `❌ Отклонено · ${by}`).slice(0, 60), callback_data: 'noop' }]] } });
  await h.notify(r.tg, 'shop', act === 'ok' ? `Скин выдан: ${skin}` : `Вывод отклонён: ${skin}`, act === 'ok' ? 'Проверь игру — награда у тебя.' : 'Скин вернулся в инвентарь. Вопросы — в поддержку.');
  await dm(token, await appHost(h), r.tg, act === 'ok'
    ? `<blockquote>${em('yes')} <b>СКИН ВЫДАН</b></blockquote>\n${esc(skin)} — награда у тебя в игре. Удачной игры!`
    : `<blockquote>${em('no')} <b>ВЫВОД ОТКЛОНЁН</b></blockquote>\n${esc(skin)} вернулся в инвентарь. Вопросы — «Ещё» → «Поддержка».`, { text: 'Открыть Clutch', icon: 'game' });
}

/* ---------------- match results → game registrars' group ---------------- */

interface Side { nick?: unknown; me?: unknown; cap?: unknown; elo?: unknown }

async function sendMatchResult(env: Env, url: URL, user: TgUser, b: Record<string, unknown>): Promise<Record<string, unknown>> {
  const h = hub(env), token = env.BOT_TOKEN!;
  const chat = await h.getSetting('games_chat');
  if (!chat) return { ok: false, error: 'no_group', text: 'Беседа модераторов ещё не привязана' };
  const me = await h.reporter(user);
  if (!me) return { ok: false, error: 'not_registered' };
  const id = Math.floor(Number(b.id));
  if (!Number.isSafeInteger(id) || id <= 0) return { ok: false, error: 'bad_match' };
  const m = /^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/.exec(String(b.img || ''));
  if (!m || m[2].length > 3_500_000) return { ok: false, error: 'bad_image', text: 'Скриншот не подошёл, выбери другой' };
  // Only a match the server ran itself: from its room, or (the room is gone) one the registrars already have with this player in it.
  const live = await h.liveRoster(id), old = await h.matchGet(id);
  if (live ? ![...live.ct, ...live.t].some((p) => p.tg === user.id) : !old || !old.roster.some((p) => p.tg === user.id)) return { ok: false, error: 'bad_match', text: 'Матч не найден или уже закрыт' };
  if (await h.isOnce('mcancel:' + id)) return { ok: false, error: 'cancelled', text: 'Игроки отменили этот матч' };
  if (old && (old.closed || old.cancelled)) return { ok: false, error: 'closed', text: 'Этот матч уже закрыт' };
  const redo = await h.rejOf(id, user.id); // my last screenshot was turned down
  if (!(await h.reportOnce(id, user.id))) return { ok: false, error: 'already', text: 'Ты уже отправил скрин этого матча' };
  const roster: RosterPlayer[] = [];
  let demo = 0;
  // every real player is linked by Telegram id, test bots are «demo» players
  if (live) for (const [sd, list] of [['ct', live.ct], ['t', live.t]] as const)
    for (const p of list) roster.push(p.tg ? { key: String(p.tg), tg: p.tg, nick: p.nick, side: sd, cap: p.cap } : { key: 'd' + ++demo, tg: null, nick: p.nick, side: sd, cap: p.cap, elo: p.elo });
  const line = (p: RosterPlayer) => `${p.cap ? '👑 ' : ''}${p.tg ? `<b>${esc(p.nick)}</b> — [<code>${p.tg}</code>]` : `${esc(p.nick)} — [демо-игрок]`}`;
  const map = live ? live.map : old!.map;
  const lg = live ? live.lg : old!.lg, title = `Матч #${id} · ${leagueName(lg)}`;
  const caption =
    `<b>${demo ? '[ТЕСТ] ' : ''}${esc(title)}</b>\nКарта: <b>${esc(map || '—')}</b>\n\n` +
    `🔵 <b>CT</b> (начинали за спецназ)\n${roster.filter((p) => p.side === 'ct').map(line).join('\n')}\n\n` +
    `🔴 <b>T</b> (начинали за атаку)\n${roster.filter((p) => p.side === 't').map(line).join('\n')}\n\n` +
    `📸 Отправил: <b>${esc(me.nick)}</b> · WalkerX ID <code>${esc(me.gid)}</code>`;
  const bin = Uint8Array.from(atob(m[2]), (c) => c.charCodeAt(0));
  const file = { field: 'photo', name: 'result.' + (m[1] === 'jpeg' ? 'jpg' : m[1]), type: 'image/' + m[1], data: bin };

  // Every player of a live match may send a screenshot: all of them go into the same topic.
  // Two at once: the first makes the topic, the other waits for it and goes in as an extra screenshot.
  let known = await h.matchGet(id);
  let mine = false;
  if (!known) {
    mine = await h.once('mtopic:' + id);
    for (let i = 0; i < 30 && !mine && !known; i++) { await new Promise((r) => setTimeout(r, 500)); known = await h.matchGet(id); }
    if (!mine && !known) { await h.reportUndo(id, user.id); return { ok: false, error: 'busy', text: 'Скрин уже отправляют — попробуй через пару секунд' }; }
  }
  if (known && known.status === 'done') { await h.reportUndo(id, user.id); return { ok: false, error: 'done', text: 'Этот матч уже зарегистрирован' }; }
  if (known) {
    const more = await botApiForm<{ message_id: number; photo?: { file_id: string; width: number }[] }>(token, 'sendPhoto', {
      chat_id: known.chat, message_thread_id: String(known.topic), parse_mode: 'HTML',
      caption: redo
        ? `🆕 <b>Новый скрин</b> от <b>${esc(me.nick)}</b> [<code>${user.id}</code>] · WalkerX ID <code>${esc(me.gid)}</code>\nПрошлый не подошёл: ${esc(redo)}.`
        : `📸 Ещё скрин от <b>${esc(me.nick)}</b> [<code>${user.id}</code>] · WalkerX ID <code>${esc(me.gid)}</code>\nСверь с первым скрином. Бот читает первый — если этот лучше, нажми кнопку ниже.`,
    }, file);
    if (!more.ok) { await h.reportUndo(id, user.id); return { ok: false, error: 'tg', text: 'Не получилось отправить скрин модераторам' }; }
    const ph = (more.result!.photo || []).reduce<{ file_id: string; width: number } | null>((x, p) => (!x || p.width > x.width ? p : x), null);
    if (ph) {
      const n = await h.shotAdd(id, user.id, ph.file_id);
      await botApi(token, 'editMessageReplyMarkup', { chat_id: known.chat, message_id: more.result!.message_id, reply_markup: shotButtons(id, n) });
      if (redo) {
        const d = await h.rejDone(id, user.id, ph.file_id);
        await botApi(token, 'sendMessage', { chat_id: known.chat, message_thread_id: known.topic, parse_mode: 'HTML', text: `${d.taker ? personLink(d.takerName, d.taker) + ', н' : 'Н'}овый скрин на месте${d.main ? ', бот прочитает его, когда нажмёшь «Зарегистрировать» под первым скрином' : ''}.` });
      }
    }
    if (live) await h.liveSent(id, user.id);
    return { ok: true };
  }

  const topic = await botApi<{ message_thread_id: number }>(token, 'createForumTopic', { chat_id: chat, name: title.slice(0, 128), icon_color: 16478047 });
  if (!topic.ok) {
    await h.reportUndo(id, user.id); await h.onceDel('mtopic:' + id);
    console.error('createForumTopic', topic.description);
    // the player can do nothing about the group's rights or limits: that is for the owner
    const own = Number((await h.getSetting('owner_id')) || 0);
    if (own && !waitAsked(topic) && (await h.once('topicfail:' + new Date().toISOString().slice(0, 13)))) await h.notify(own, 'ticket', 'Бот не смог создать ветку матча', `Проверь, что бот админ беседы гейм-регов с правом «Управление темами». Telegram ответил: ${topic.description || '?'}`);
    return { ok: false, error: 'tg', text: waitAsked(topic) ? 'Telegram просит подождать, отправь скрин ещё раз через минуту' : 'Не получилось отправить скрин модераторам, попробуй ещё раз через пару минут' };
  }
  const thread = topic.result!.message_thread_id;
  const sent = await botApiForm<{ message_id: number; photo?: { file_id: string; width: number }[] }>(token, 'sendPhoto', {
    chat_id: chat,
    message_thread_id: String(thread),
    caption,
    parse_mode: 'HTML',
    reply_markup: JSON.stringify(firstButtons(id)),
  }, file);
  if (!sent.ok) {
    await h.reportUndo(id, user.id); await h.onceDel('mtopic:' + id);
    console.error('sendPhoto', sent.description);
    return { ok: false, error: 'tg', text: 'Не получилось отправить скрин модераторам' };
  }
  const photos = sent.result!.photo || [];
  const big = photos.reduce<{ file_id: string; width: number } | null>((x, p) => (!x || p.width > x.width ? p : x), null);
  await h.matchCreate({ id, chat, topic: thread, msg: sent.result!.message_id, caption, roster, map, lg, fileId: big ? big.file_id : null, sender: user.id });
  if (live) await h.liveSent(id, user.id); // only the sender's match screen closes
  const skips = await h.liveSkips(id);
  if (skips.length) await botApi(token, 'sendMessage', { chat_id: chat, message_thread_id: thread, parse_mode: 'HTML', text: '🚪 Вышли из матча без скрина: ' + skips.map((p) => `<b>${esc(p.nick)}</b> [<code>${p.tg}</code>]`).join(', ') });
  return { ok: true };
}

/* ---------------- bot ---------------- */

async function friendNotice(env: Env, url: URL, h: ReturnType<typeof hub>, tgId: number, title: string, html: string, button: string): Promise<void> {
  await h.notify(tgId, 'friend', title, '');
  if ((await h.prefsOf(tgId)).ntfFriends) await dm(env.BOT_TOKEN!, url.host, tgId, html, { text: button, icon: 'party' });
}

let botUser = '';
async function botName(env: Env): Promise<string> {
  if (!botUser && env.BOT_TOKEN) { const r = await botApi<{ username: string }>(env.BOT_TOKEN, 'getMe', {}); if (r.ok) botUser = r.result!.username; }
  return botUser;
}

async function supportAlert(env: Env, h: ReturnType<typeof hub>, id: number, topic: string, text: string, user: TgUser): Promise<void> {
  // New ticket: every support/admin gets an in-app notice.
  const staff = (await h.staff()).filter((s) => ['admin', 'support'].includes(s.role));
  const owner = Number((await h.getSetting('owner_id')) || 0);
  const ids = new Set(staff.map((s) => s.id)); if (owner) ids.add(owner);
  const me = await h.reporter(user);
  for (const sid of ids) await h.notify(sid, 'ticket', `Новое обращение #${id}`, `${me ? me.nick : user.id}: ${text.slice(0, 140)}`);
}

interface TgUpdate {
  update_id: number;
  message?: {
    message_id: number; message_thread_id?: number; chat: { id: number; type: string; is_forum?: boolean; title?: string }; from?: TgUser; text?: string;
    entities?: { type: string; offset: number; length: number; custom_emoji_id?: string }[];
    sticker?: { type?: string; emoji?: string; custom_emoji_id?: string; set_name?: string };
    successful_payment?: Paid;
  };
  pre_checkout_query?: PreCheckout;
  callback_query?: { id: string; from: TgUser; data?: string; message?: { message_id: number; message_thread_id?: number; chat: { id: number } } };
}

function appUrl(url: URL): string {
  return 'https://' + url.host + '/';
}


export function welcomeText(name: string, profile: { nick: string; elo?: number; played?: number } | null): { text: string; button: string; icon: string } {
  // Quote at the top: animated wave + the player's name (Telegram name before registration, nick after).
  const head = (n: string) => `<blockquote>${em('wave')} Привет, <b>${esc(n)}</b></blockquote>\n`;
  if (!profile) {
    return {
      text: head(name) +
        `Для начала тебе нужно пройти регистрацию: прочитать правила и привязать свой WalkerX ID.\n\n` +
        `Жми кнопку ниже ${em('down')}`,
      button: 'Пройти регистрацию',
      icon: emId('shield'),
    };
  }
  return {
    text: head(profile.nick) +
      ((profile.played ?? 0) < CALIB_MATCHES
        ? `${em('lv0')} Калибровка <b>${profile.played ?? 0}/${CALIB_MATCHES}</b> — сыграй ${CALIB_MATCHES} матчей, чтобы получить уровень и ELO.\n\n`
        : `${lvEm(profile.elo ?? 1000)} Уровень <b>${levelOf(profile.elo ?? 1000)}</b> · <b>${profile.elo}</b> ELO\n\n`) +
      `Жми «Играть», чтобы найти матч ${em('down')}`,
    button: 'Играть',
    icon: emId('game'),
  };
}

async function sendWelcome(env: Env, url: URL, chatId: number, from: TgUser): Promise<void> {
  const token = env.BOT_TOKEN!;
  const me = await hub(env).me(from);
  const profile = me.ok && 'profile' in me ? (me.profile as { nick: string; elo: number; played: number } | null) : null;
  const name = from.first_name || from.username || 'игрок';
  const { text, button, icon } = welcomeText(name, profile);
  const reply_markup = { inline_keyboard: [[{ text: button, web_app: { url: appUrl(url) }, icon_custom_emoji_id: icon }]] };
  const body = { chat_id: chatId, text, parse_mode: 'HTML', reply_markup, link_preview_options: { is_disabled: true } };
  const r = await botApi(token, 'sendMessage', body);
  if (!r.ok) {
    // If Telegram refuses the animated emoji, send the same text with plain emoji and a plain button.
    console.warn('welcome with animated emoji refused', r.description);
    const plain = text.replace(/<tg-emoji emoji-id="\d+">([^<]*)<\/tg-emoji>/g, '$1');
    await botApi(token, 'sendMessage', { ...body, text: plain, reply_markup: { inline_keyboard: [[{ text: button, web_app: { url: appUrl(url) } }]] } });
  }
}

async function handleWebhook(req: Request, env: Env, url: URL, ctx: ExecutionContext): Promise<Response> {
  if (req.method !== 'POST' || !env.BOT_TOKEN) return new Response('no', { status: 404 });
  if (req.headers.get('X-Telegram-Bot-Api-Secret-Token') !== (await webhookSecret(env.BOT_TOKEN)))
    return new Response('forbidden', { status: 403 });
  const upd = (await readJson(req)) as TgUpdate | null;
  // Somebody hammers the bot: his messages and taps are left without an answer until he stops (payments always go through).
  const who = upd?.callback_query?.from?.id ?? upd?.message?.from?.id;
  if (who && !upd?.pre_checkout_query && !upd?.message?.successful_payment && !(await pass(env.RL_BOT, 'tg:' + who))) return new Response('ok');
  // Stars: answered while Telegram waits (10 s), then the payment itself arrives as a message.
  if (upd?.pre_checkout_query) {
    try { await onPreCheckout(env, hub(env), upd.pre_checkout_query); } catch (e) { console.error('pre_checkout failed', e); }
    return new Response('ok');
  }
  const paid = upd?.message?.successful_payment;
  if (paid && upd?.message?.from) {
    // A failure in the middle: no «ok», so Telegram brings the payment again (applying it is safe to repeat; the cron finishes what is left).
    try { await onPaid(env, hub(env), url.host, upd.message.from, paid); } catch (e) { console.error('payment failed', e); return new Response('try again', { status: 500 }); }
    return new Response('ok');
  }
  const cb = upd?.callback_query;
  if (cb && String(cb.data || '').startsWith('po:')) {
    try { await payoutAction(env, hub(env), cb as CbQuery); } catch (e) { console.error('payout failed', e); }
    return new Response('ok');
  }
  if (cb && String(cb.data || '').startsWith('ad:')) {
    try { await onDropButton(env, hub(env), url.host, cb as CbQuery); } catch (e) { console.error('airdrop button failed', cb.data, String(e)); }
    return new Response('ok');
  }
  if (cb && String(cb.data || '').startsWith('bn:')) {
    try { const h = hub(env), me = await h.reporter(cb.from as TgUser), role = await roleFor(env, h, cb.from.id); await onBannerButton(env, h, url.host, cb as Parameters<typeof onBannerButton>[3], can(role, 'edit'), { nick: me ? me.nick : cb.from.first_name || String(cb.from.id), tg: cb.from.id, user: cb.from.username }); } catch (e) { console.error('banner button failed', cb.data, String(e)); }
    return new Response('ok');
  }
  if (cb && String(cb.data || '').startsWith('to:')) {
    try { await onTourButton(env, hub(env), url.host, cb as CbQuery, async () => can(await roleFor(env, hub(env), cb.from.id), 'tour')); } catch (e) { console.error('tournament button failed', cb.data, String(e)); }
    return new Response('ok');
  }
  if (cb && /^s[lo]:/.test(String(cb.data || ''))) {
    try { await onLoginButton(env, hub(env), cb as CbQuery); } catch (e) { console.error('login button failed', String(e)); }
    return new Response('ok');
  }
  if (cb && String(cb.data || '').startsWith('ci:')) {
    try { await onClanButton(env, hub(env), url.host, cb as CbQuery); } catch (e) { console.error('clan button failed', cb.data, String(e)); }
    return new Response('ok');
  }
  if (cb && /^c[kp]:/.test(String(cb.data || ''))) {
    try { await (String(cb.data).startsWith('ck:') ? onCheckButton : onPlayerButton)(env, hub(env), cb as CbQuery); } catch (e) { console.error('check button failed', cb.data, String(e)); }
    return new Response('ok');
  }
  if (cb) {
    // Awaited, not waitUntil: reading a screenshot can take longer than waitUntil allows.
    try { await onCallback(env, hub(env), cb as CbQuery); } catch (e) { console.error('callback failed', cb.data, e); }
    return new Response('ok');
  }
  const gm = upd?.message;
  if (gm && (gm.chat.type === 'supergroup' || gm.chat.type === 'group') && gm.from && /^\/hub(@\w+)?(\s|$)/.test(gm.text || '')) {
    const from = gm.from;
    ctx.waitUntil((async () => {
      const role = await roleFor(env, hub(env), from.id);
      if (!role || !['owner', 'admin'].includes(role)) {
        await botApi(env.BOT_TOKEN!, 'sendMessage', { chat_id: gm.chat.id, message_thread_id: gm.message_thread_id, text: 'Настроить группу может только владелец или админ проекта.', reply_parameters: { message_id: gm.message_id, allow_sending_without_reply: true } });
        return;
      }
      await hubCommand(env, hub(env), url.host, gm as Parameters<typeof hubCommand>[3]);
    })().catch((e) => console.error('hub command failed', e)));
    return new Response('ok');
  }
  if (gm && (gm.chat.type === 'supergroup' || gm.chat.type === 'group') && gm.from && /^\/staff(@\w+)?(\s|$)/.test(gm.text || '')) {
    const from = gm.from;
    ctx.waitUntil((async () => staffCommand(env, hub(env), gm as Parameters<typeof staffCommand>[2], await roleFor(env, hub(env), from.id)))().catch((e) => console.error('staff command failed', e)));
    return new Response('ok');
  }
  if (gm && (gm.chat.type === 'supergroup' || gm.chat.type === 'group') && gm.from && /^\/(bind|unbind)(@\w+)?\b/.test(gm.text || '')) {
    ctx.waitUntil(groupCommand(env, gm as Required<Pick<NonNullable<TgUpdate['message']>, 'chat' | 'from' | 'message_id'>> & NonNullable<TgUpdate['message']>));
    return new Response('ok');
  }
  if (gm && gm.chat.type === 'supergroup' && gm.message_thread_id && gm.from) {
    const from = gm.from;
    try { if (await onTourText(env, hub(env), gm as Parameters<typeof onTourText>[2], async () => can(await roleFor(env, hub(env), from.id), 'tour'))) return new Response('ok'); } catch (e) { console.error('tournament score failed', String(e)); }
    try { if (await onCheckText(env, hub(env), gm as AcMessage)) return new Response('ok'); } catch (e) { console.error('check text failed', String(e)); }
  }
  if (gm && gm.chat.type === 'supergroup' && gm.message_thread_id && gm.text) {
    try { await onGroupText(env, hub(env), gm as GroupMsg); } catch (e) { console.error('group text failed', e); }
    return new Response('ok');
  }
  const msg = upd?.message;
  if (msg && msg.chat.type === 'private' && msg.from) {
    const from = msg.from;
    ctx.waitUntil((async () => {
      await hub(env).botSeen(from);
      ctx.waitUntil(setCommands(env).catch((e) => console.error('setMyCommands failed', String(e))));
      const text = (msg.text || '').trim();
      // Staff send an emoji sticker or animated emoji → the bot answers with its id (for map emoji, buttons…).
      const emojis = (msg.entities || []).filter((e) => e.type === 'custom_emoji' && e.custom_emoji_id);
      if ((msg.sticker || emojis.length) && (await roleFor(env, hub(env), from.id))) {
        await sendEmojiIds(env, msg.chat.id, msg.text || '', emojis, msg.sticker);
        return;
      }
      const ref = /^\/start\s+ref_(\d+)/.exec(text);
      if (ref) await hub(env).botRef(from.id, Number(ref[1]));
      // t.me/<bot>?start=promo_CODE: the code is activated right in the chat.
      const promo = /^\/start\s+promo_([A-Za-z0-9_-]{3,24})/.exec(text);
      if (promo) { await promoFromBot(env, url, from, promo[1]); return; }
      const cl = /^\/start\s+clan_([A-Za-z0-9]{8,20})/.exec(text);
      if (cl) { await clanStart(env, hub(env), url.host, from, cl[1]); return; }
      const tr = /^\/start\s+tour_(\d{1,9})(?:_(\d{1,4}))?/.exec(text);
      if (tr) { await tourStart(env, hub(env), url.host, from, Number(tr[1]), Number(tr[2]) || 0); return; }
      const lg = /^\/start\s+login_([A-Za-z0-9_-]{16,40})/.exec(text);
      if (lg) { await loginStart(env, hub(env), url.host, from, lg[1]); return; }
      const emo = /^\/emoji(?:@\w+)?(?:\s+(.*))?$/i.exec(text);
      if (emo && (await roleFor(env, hub(env), from.id)) === 'owner') { await emojiCommand(env, hub(env), url.origin, from.id, emo[1] || ''); return; }
      if (await botInfo(env, url, from, text)) return;
      if (text.startsWith('/start') || text.startsWith('/play')) { await sendWelcome(env, url, msg.chat.id, from); return; }
      // anything else: the bot does not read letters, but it knows where they are read
      if (msg.successful_payment) return;
      if (!text.startsWith('/') && (await relayFromPlayer(env, hub(env), msg as AcMessage))) return;
      const reg = await hub(env).reporter(from);
      if (!reg) { await sendWelcome(env, url, msg.chat.id, from); return; }
      await dm(env.BOT_TOKEN!, url.host, from.id, `${em('support')} Здесь отвечает только бот.\nЕсли есть вопрос или проблема, напиши в поддержку: приложение, «Ещё» → «Поддержка». Ответ придёт сюда же.`, { text: 'Открыть Clutch', icon: 'support' });
    })().catch((e) => console.error('private message failed', String(e))));
  }
  return new Response('ok');
}

/** /help, /support, /paysupport, /terms. Telegram asks every bot that sells for Stars to answer /paysupport. */
async function botInfo(env: Env, url: URL, from: TgUser, text: string): Promise<boolean> {
  const cmd = /^\/(help|support|paysupport|terms)(@\w+)?(\s|$)/.exec(text)?.[1];
  if (!cmd) return false;
  const T: Record<string, string> = {
    help: `<blockquote>${em('game')} <b>CLUTCH FACEIT</b></blockquote>\nМатчи 5×5, рейтинг ELO и награды для WalkerX. Всё происходит в приложении, а бот присылает сообщения о матчах и результатах.\n\n/start — открыть приложение\n/support — поддержка\n/paysupport — вопросы по оплате звёздами\n/terms — условия покупок`,
    support: `<blockquote>${em('support')} <b>ПОДДЕРЖКА</b></blockquote>\nНапиши в приложении: «Ещё» → «Поддержка» → «Новое обращение». Ответ придёт в этот чат и в приложение.`,
    paysupport: `<blockquote>⭐ <b>ОПЛАТА ЗВЁЗДАМИ</b></blockquote>\nЕсли звёзды списались, а покупка не пришла, подожди пару минут: бот сам применит её или вернёт звёзды.\nНе помогло? Напиши в приложении: «Ещё» → «Поддержка», тема «Другое». Укажи, что купил и когда. Проверим заказ и вернём звёзды, если покупка не сработала.\n\nПоддержка Telegram не решает вопросы по покупкам в этом боте.`,
    terms: `<blockquote>📄 <b>УСЛОВИЯ ПОКУПОК</b></blockquote>\n• За звёзды продаются только цифровые услуги Clutch Faceit: Premium, QUAL Лига, цветной ник, смена ника, снятие предупреждения, сброс статистики и пакеты Clutch Coins.\n• Покупка включается сразу после оплаты.\n• Если покупку нельзя применить, звёзды возвращаются автоматически.\n• При блокировке за нарушение правил звёзды не возвращаются.\n• Вопросы по оплате: /paysupport.\n\nПолные правила есть в приложении: «Ещё» → «Правила».`,
  };
  await dm(env.BOT_TOKEN!, url.host, from.id, T[cmd], { text: cmd === 'help' ? 'Играть' : 'Открыть Clutch', icon: cmd === 'help' ? 'game' : 'support' });
  return true;
}
const COMMANDS = [{ command: 'start', description: 'Открыть Clutch Faceit' }, { command: 'support', description: 'Поддержка' }, { command: 'paysupport', description: 'Вопросы по оплате' }, { command: 'terms', description: 'Условия покупок' }];

/** The «/» menu of the bot. Once per version of the list: with the first private message or the nightly cron. */
async function setCommands(env: Env): Promise<void> {
  if (env.BOT_TOKEN && (await hub(env).once('cmds:2'))) await botApi(env.BOT_TOKEN, 'setMyCommands', { commands: COMMANDS });
}

export const PROMO_ERR: Record<string, string> = {
  promo_not_found: 'Такого промокода нет — проверь, как он написан',
  promo_expired: 'Срок этого промокода закончился',
  promo_spent: 'Промокод закончился — его уже активировали все',
  promo_used: 'Ты уже активировал этот промокод',
  too_many: 'Слишком много попыток — попробуй через час',
  not_registered: 'Сначала пройди регистрацию в приложении, потом активируй код',
  banned: 'Аккаунт заблокирован',
};

async function promoFromBot(env: Env, url: URL, from: TgUser, code: string): Promise<void> {
  const h = hub(env), token = env.BOT_TOKEN!;
  const pun = await h.activePunish(from.id);
  const r = pun.ban ? { ok: false as const, error: 'banned' } : await h.promoActivate(from.id, code);
  const text = r.ok
    ? `<blockquote>${em('gift')} <b>ПРОМОКОД АКТИВИРОВАН</b></blockquote>\nКод <code>${esc(r.code)}</code>\n\n${(r.text as string[]).map((t) => '🎁 ' + esc(t)).join('\n')}\n\n${em('right')} Всё уже на твоём аккаунте.`
    : `<blockquote>${em('no')} <b>ПРОМОКОД НЕ СРАБОТАЛ</b></blockquote>\n${esc(PROMO_ERR[r.error] || 'Не получилось, попробуй ещё раз')}`;
  await dm(token, url.host, from.id, text, { text: 'Открыть Clutch', icon: 'game' });
  if (r.ok) await logPromoUse(env, h, from.id, r.code, r.text as string[], r.used, r.max, 'ссылка в боте');
}

/** Replies with the ids of animated emoji (one line each, in the order they were sent). */
async function sendEmojiIds(env: Env, chat: number, text: string, emojis: { offset: number; length: number; custom_emoji_id?: string }[],
  sticker?: { type?: string; emoji?: string; custom_emoji_id?: string; set_name?: string }): Promise<void> {
  const lines: string[] = [];
  if (sticker) {
    if (sticker.custom_emoji_id) lines.push(`<tg-emoji emoji-id="${sticker.custom_emoji_id}">${esc(sticker.emoji || '⭐')}</tg-emoji> <code>${sticker.custom_emoji_id}</code>`);
    else lines.push(`Это обычный стикер${sticker.set_name ? ` (набор <code>${esc(sticker.set_name)}</code>)` : ''}. ID есть только у эмодзи из набора эмодзи — пришли сам эмодзи сообщением.`);
  }
  for (const e of emojis) {
    const ch = Array.from(text.slice(e.offset, e.offset + e.length)).join('') || '⭐'; // offsets are in UTF-16 units, like JS strings
    lines.push(`${lines.length + 1}. <tg-emoji emoji-id="${e.custom_emoji_id}">${esc(ch)}</tg-emoji> <code>${e.custom_emoji_id}</code>`);
  }
  const head = '🆔 <b>ID эмодзи</b> (нажми, чтобы скопировать):\n';
  const r = await botApi(env.BOT_TOKEN!, 'sendMessage', { chat_id: chat, text: head + lines.join('\n'), parse_mode: 'HTML' });
  if (!r.ok) await botApi(env.BOT_TOKEN!, 'sendMessage', { chat_id: chat, text: head + lines.join('\n').replace(/<tg-emoji emoji-id="\d+">([^<]*)<\/tg-emoji>/g, '$1'), parse_mode: 'HTML' });
}

async function groupCommand(env: Env, m: NonNullable<TgUpdate['message']> & { from: TgUser }): Promise<void> {
  const token = env.BOT_TOKEN!, chat = m.chat.id;
  const reply = (text: string) => botApi(token, 'sendMessage', { chat_id: chat, text, parse_mode: 'HTML', message_thread_id: m.message_thread_id, reply_parameters: { message_id: m.message_id, allow_sending_without_reply: true } });
  const h = hub(env), bound = await h.getSetting('games_chat');
  // Once the project has an owner, only the owner and the admins choose where the matches go (a stranger could take them to a group of theirs).
  if (bound || (await h.getSetting('owner_id'))) {
    const role = await roleFor(env, h, m.from.id);
    if (!role || !['owner', 'admin'].includes(role)) { await reply('Привязать беседу может только владелец или админ проекта.'); return; }
  }
  const who = await botApi<{ status: string }>(token, 'getChatMember', { chat_id: chat, user_id: m.from.id });
  if (!who.ok || !['creator', 'administrator'].includes(who.result!.status)) { await reply('Привязать беседу может только админ этой группы.'); return; }
  if ((m.text || '').startsWith('/unbind')) {
    if (bound !== String(chat)) { await reply('Эта беседа и так не привязана.'); return; }
    await hub(env).setSetting('games_chat', null);
    await reply('Беседа отвязана: результаты матчей сюда больше не приходят.');
    return;
  }
  if (!m.chat.is_forum) { await reply('Включи в настройках группы «Темы» (Topics) — бот создаёт отдельную ветку на каждый матч. Потом снова напиши /bind.'); return; }
  const me = await botApi<{ id: number }>(token, 'getMe', {});
  const rights = me.ok ? await botApi<{ status: string; can_manage_topics?: boolean }>(token, 'getChatMember', { chat_id: chat, user_id: me.result!.id }) : null;
  if (!rights || !rights.ok || rights.result!.status !== 'administrator' || !rights.result!.can_manage_topics) {
    await reply('Сделай бота админом с правом «Управление темами», потом снова напиши /bind.');
    return;
  }
  await hub(env).setSetting('games_chat', String(chat));
  await reply(`✅ Беседа <b>${esc(m.chat.title || '')}</b> привязана. Результаты матчей будут приходить сюда отдельными ветками.`);
}

function page(title: string, body: string): Response {
  return new Response(
    `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">` +
      `<title>${title}</title><body style="margin:0;padding:24px;background:#0B0B0C;color:#fff;font:16px/1.5 system-ui,sans-serif">` +
      `<h2 style="color:#FF5500;margin-top:0">${title}</h2>${body}</body>`,
    { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } },
  );
}


// Opened once by the owner after deploy: points the bot at this Worker.
async function handleSetup(env: Env, url: URL): Promise<Response> {
  if (!env.BOT_TOKEN)
    return page('Токен не найден', '<p>Добавь секрет <b>BOT_TOKEN</b> в Cloudflare: Worker → Settings → Variables and Secrets → Add → тип Secret. Потом открой эту страницу снова.</p>');
  const token = env.BOT_TOKEN;
  const app = appUrl(url);
  const me = await botApi<{ username: string; first_name: string }>(token, 'getMe', {});
  if (!me.ok) {
    if ((me.description || '').startsWith('network'))
      return page('Telegram не ответил', '<p>Не удалось связаться с Telegram. Обнови страницу через минуту.</p>');
    return page('Токен не подошёл', `<p>Telegram ответил: ${esc(me.description || '?')}. Проверь BOT_TOKEN в Cloudflare.</p>`);
  }
  const steps: [string, { ok: boolean; description?: string }][] = [];
  steps.push(['Webhook', await botApi(token, 'setWebhook', {
    url: 'https://' + url.host + '/tg/webhook',
    secret_token: await webhookSecret(token),
    allowed_updates: ['message', 'callback_query', 'pre_checkout_query'],
    max_connections: 40,
  })]);
  steps.push(['Кнопка меню «Играть»', await botApi(token, 'setChatMenuButton', {
    menu_button: { type: 'web_app', text: 'Играть', web_app: { url: app } },
  })]);
  steps.push(['Команды', await botApi(token, 'setMyCommands', {
    commands: COMMANDS,
  })]);
  const stats = await hub(env).stats();
  const rows = steps.map(([n, r]) => `<li>${r.ok ? '✅' : '❌'} ${n}${r.ok ? '' : ' — ' + esc(r.description || '?')}</li>`).join('');
  const bot = esc(me.result!.username);
  return page('Бот подключён', `<p>Бот <b>@${bot}</b> теперь работает через <b>${esc(url.host)}</b>.</p><ul>${rows}</ul>` +
    `<p>Миниапп: <a style="color:#FF7A33" href="${esc(app)}">${esc(app)}</a></p>` +
    `<p>Игроков: ${stats.players} · писали боту: ${stats.botUsers}</p>` +
    `<p><a style="color:#FF7A33" href="https://t.me/${bot}">Открыть бота</a></p>`);
}

/** Newcomers in Discord: the channel is looked at five times a minute (hello.ts). */
const EVERY_MINUTE = '* * * * *';
async function helloWatch(env: Env, h: DurableObjectStub<Hub>): Promise<void> {
  if (!env.DISCORD_TOKEN) return;
  const c = await h.helloCfg(), end = Date.now() + HELLO.run;
  while (c) {
    const r = await newcomers(env.DISCORD_TOKEN, c);
    if (r.ok) { if (r.list.length) await h.helloJoin(r.list); }
    else if (r.err === 'gone' || r.err === 'no_rights') { await h.helloLost(); return; }
    else if (r.err !== 'net') return; // told to wait: the next minute
    if (Date.now() + HELLO.poll > end) return;
    await new Promise((x) => setTimeout(x, HELLO.poll));
  }
}

/** /t/<id>: the same app, opened on a tournament. The link shows its name in a chat. */
async function tourPage(req: Request, env: Env, url: URL, id: number): Promise<Response> {
  const page = await env.ASSETS.fetch(new Request(url.origin + '/')).then((r) => r.text()), build = /data-build="(\w+)"/.exec(page)?.[1] ?? ''; // a new version of the app is never mixed with an old page
  return cached(req, env, `${url.origin}/t/${id}?b=${build}`, 60, async () => {
    const t = await tourApi(hub(env)).tourPub(id).catch(() => null);
    const c = t?.ok ? t.cfg as { title: string; size: number; map: number; prize: string } : null, title = esc(c ? c.title : 'Турнир'), text = esc(c ? `Турнир ${c.size}×${c.size} на Clutch Faceit: сетка, команды и счёт${c.prize ? `. Приз: ${c.prize}` : ''}` : 'Clutch Faceit');
    const meta = `<base href="/"><meta property="og:title" content="${title}"><meta property="og:description" content="${text}"><meta property="og:image" content="${url.origin}/maps/${['sandstone', 'rust', 'province', 'zone7', 'dune', 'breeze', 'sakura'][c?.map ?? 0]}.webp"><meta name="description" content="${text}">`;
    return new Response(page.replace('<head>', '<head>' + meta).replace(/<title>[^<]*<\/title>/, `<title>${title}, Clutch Faceit</title>`), { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' } });
  });
}

export default {
  async fetch(req: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(req.url);
    try {
      if (url.pathname.startsWith('/api/')) { ctx.waitUntil(loadOwn(hub(env)).catch(() => {})); return await handleApi(req, env, url, ctx); }
      if (url.pathname === '/tg/webhook') await loadOwn(hub(env)).catch(() => {});
      if (url.pathname === '/tg/webhook') return await handleWebhook(req, env, url, ctx);
      if (url.pathname === '/tg/setup') return await handleSetup(env, url);
      const tour = /^\/t\/(\d{1,9})\/?$/.exec(url.pathname);
      if (tour) return await tourPage(req, env, url, Number(tour[1]));
    } catch (e) {
      console.error('request failed', url.pathname, e);
      return json({ ok: false, error: 'server' }, 500);
    }
    return env.ASSETS.fetch(req);
  },
  // Cron 21:00 UTC (00:00 МСК): reports for the staff group.
  async scheduled(ev: ScheduledController, env: Env, ctx: ExecutionContext): Promise<void> {
    if (ev.cron === EVERY_MINUTE) { await helloWatch(env, hub(env)); return; }
    await loadOwn(hub(env)).catch(() => {});
    ctx.waitUntil(onCron(env, hub(env), ev.scheduledTime).catch((e) => console.error('cron failed', e)));
    ctx.waitUntil((async () => {
      await sweepOrders(env, hub(env), await appHost(hub(env)));
      await setCommands(env);
    })().catch((e) => console.error('orders sweep failed', String(e))));
  },
} satisfies ExportedHandler<Env>;
