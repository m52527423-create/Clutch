// Clutch Faceit Worker: mini app files, API for the mini app, Telegram bot webhook.
import { Hub } from './hub';
import { botApi, checkInitData, webhookSecret, type TgUser } from './telegram';

export { Hub };

export interface Env {
  HUB: DurableObjectNamespace<Hub>;
  ASSETS: Fetcher;
  BOT_TOKEN?: string;
}

const MAX_BODY = 300_000;

// Players must be in the project's channel and chat. The bot is an admin in both.
const SUB_CHATS = ['@clutchfaceit', '@chatclutchfaceit'];

async function subsOf(env: Env, userId: number): Promise<boolean[]> {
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

function hub(env: Env) {
  return env.HUB.get(env.HUB.idFromName('main'));
}

async function readJson(req: Request): Promise<Record<string, unknown> | null> {
  const text = await req.text();
  if (text.length > MAX_BODY) return null;
  try {
    const v = JSON.parse(text);
    return v && typeof v === 'object' ? (v as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

async function handleApi(req: Request, env: Env, url: URL, ctx: ExecutionContext): Promise<Response> {
  const route = url.pathname.slice('/api/'.length);
  if (route === 'health') return json({ ok: true, token: !!env.BOT_TOKEN });
  if (route.startsWith('av/') && req.method === 'GET') {
    const data = await hub(env).avatarOf(route.slice(3));
    const m = data && /^data:(image\/[a-z]+);base64,(.+)$/.exec(data);
    if (!m) return new Response('no avatar', { status: 404 });
    const bin = Uint8Array.from(atob(m[2]), (c) => c.charCodeAt(0));
    return new Response(bin, { headers: { 'Content-Type': m[1], 'Cache-Control': 'public, max-age=300' } });
  }
  if (!env.BOT_TOKEN) return json({ ok: false, error: 'no_token' }, 503);

  const user = await checkInitData(req.headers.get('X-Init-Data') || '', env.BOT_TOKEN);

  if (route === 'log' && req.method === 'POST') {
    const b = await readJson(req);
    if (b) await hub(env).logError(user?.id ?? null, String(b.msg ?? ''), String(b.build ?? ''), String(b.ua ?? ''));
    return json({ ok: true });
  }
  if (!user) return json({ ok: false, error: 'auth' }, 401);

  const h = hub(env);
  if (route === 'me' && req.method === 'GET') {
    const [me, subs] = await Promise.all([h.me(user), subsOf(env, user.id)]);
    return json({ ...me, subs });
  }
  if (route === 'subs' && req.method === 'GET') return json({ ok: true, subs: await subsOf(env, user.id) });
  if (route === 'friends' && req.method === 'GET') return json(await h.friends(user));
  if (route === 'search' && req.method === 'GET') return json(await h.search(user, url.searchParams.get('q') || ''));

  if (req.method !== 'POST') return json({ ok: false, error: 'not_found' }, 404);
  const body = await readJson(req);
  if (!body) return json({ ok: false, error: 'bad_body' }, 400);
  switch (route) {
    case 'register': {
      const subs = await subsOf(env, user.id);
      if (!subs[0] || !subs[1]) return json({ ok: false, error: 'not_subscribed', subs });
      return json(await h.register(user, body));
    }
    case 'avatar':
      return json(await h.setAvatar(user, body.av));
    case 'ping':
      await h.ping(user);
      return json({ ok: true });
    case 'friends/add': {
      const r = await h.friendAdd(user, body.key);
      if (r.ok && r.notify) ctx.waitUntil(notifyFriend(env, url, r.notify.tgId, `👋 <b>${esc(r.notify.nick)}</b> хочет добавить тебя в друзья`, 'Открыть заявки'));
      return json(r);
    }
    case 'friends/accept': {
      const r = await h.friendAccept(user, body.key);
      if (r.ok && r.notify) ctx.waitUntil(notifyFriend(env, url, r.notify.tgId, `🤝 <b>${esc(r.notify.nick)}</b> принял твою заявку в друзья`, 'Открыть Clutch'));
      return json(r);
    }
    case 'friends/decline':
      return json(await h.friendDecline(user, body.key));
    case 'friends/cancel':
      return json(await h.friendCancel(user, body.key));
    case 'friends/remove':
      return json(await h.friendRemove(user, body.key));
    case 'progress':
      return json(await h.setProgress(user, body.progress));
  }
  return json({ ok: false, error: 'not_found' }, 404);
}

/* ---------------- bot ---------------- */

async function notifyFriend(env: Env, url: URL, tgId: number, text: string, button: string): Promise<void> {
  await botApi(env.BOT_TOKEN!, 'sendMessage', {
    chat_id: tgId, text, parse_mode: 'HTML',
    reply_markup: { inline_keyboard: [[{ text: button, web_app: { url: appUrl(url) } }]] },
  });
}

interface TgUpdate {
  update_id: number;
  message?: { chat: { id: number; type: string }; from?: TgUser; text?: string };
}

function appUrl(url: URL): string {
  return 'https://' + url.host + '/';
}

// Premium (animated) emoji ids; the character inside is what shows if Telegram can't animate it.
const E = {
  logo: ['5251232538864668189', '⚡'],
  wave: ['5472055112702629499', '👋'],
  down: ['5470177992950946662', '👇'],
  target: ['5310278924616356636', '🎯'],
  game: ['5309950797704865693', '🎮'],
  shield: ['5017108172138087141', '🛡'],
  rocket: ['5837194806798848080', '🚀'],
  trophy: ['5312315739842026755', '🏆'],
} as const;
const em = (k: keyof typeof E) => `<tg-emoji emoji-id="${E[k][0]}">${E[k][1]}</tg-emoji>`;

export function welcomeText(name: string, profile: { nick: string } | null): { text: string; button: string } {
  const head = `<blockquote><b>CLUTCH FACEIT</b></blockquote>\n`;
  if (!profile) {
    return {
      text: head +
        `${em('wave')} Приветствую тебя, <b>${esc(name)}</b>!\n\n` +
        `Для начала тебе нужно пройти регистрацию: прочитать правила и привязать свой WalkerX ID.\n\n` +
        `Жми кнопку ниже ${em('down')}`,
      button: 'Пройти регистрацию',
    };
  }
  return {
    text: head +
      `${em('wave')} С возвращением, <b>${esc(profile.nick)}</b>!\n\n` +
      `${em('target')} Калибровка <b>0/10</b> — сыграй 10 матчей, чтобы получить уровень и ELO.\n\n` +
      `Жми «Играть», чтобы найти матч ${em('down')}`,
    button: 'Играть',
  };
}

async function sendWelcome(env: Env, url: URL, chatId: number, from: TgUser): Promise<void> {
  const token = env.BOT_TOKEN!;
  const me = await hub(env).me(from);
  const profile = me.ok && 'profile' in me ? (me.profile as { nick: string } | null) : null;
  const name = from.first_name || from.username || 'игрок';
  const { text, button } = welcomeText(name, profile);
  const reply_markup = { inline_keyboard: [[{ text: button, web_app: { url: appUrl(url) } }]] };
  const body = { chat_id: chatId, text, parse_mode: 'HTML', reply_markup, link_preview_options: { is_disabled: true } };
  const r = await botApi(token, 'sendMessage', body);
  if (!r.ok) {
    // If Telegram refuses the animated emoji, send the same text with plain emoji.
    const plain = text.replace(/<tg-emoji emoji-id="\d+">([^<]*)<\/tg-emoji>/g, '$1');
    await botApi(token, 'sendMessage', { ...body, text: plain });
  }
}

async function handleWebhook(req: Request, env: Env, url: URL, ctx: ExecutionContext): Promise<Response> {
  if (req.method !== 'POST' || !env.BOT_TOKEN) return new Response('no', { status: 404 });
  if (req.headers.get('X-Telegram-Bot-Api-Secret-Token') !== (await webhookSecret(env.BOT_TOKEN)))
    return new Response('forbidden', { status: 403 });
  const upd = (await readJson(req)) as TgUpdate | null;
  const msg = upd?.message;
  if (msg && msg.chat.type === 'private' && msg.from) {
    const from = msg.from;
    ctx.waitUntil((async () => {
      await hub(env).botSeen(from);
      const text = (msg.text || '').trim();
      if (text.startsWith('/start') || text.startsWith('/play') || text.startsWith('/help') || !text.startsWith('/'))
        await sendWelcome(env, url, msg.chat.id, from);
    })());
  }
  return new Response('ok');
}

function page(title: string, body: string): Response {
  return new Response(
    `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">` +
      `<title>${title}</title><body style="margin:0;padding:24px;background:#0B0B0C;color:#fff;font:16px/1.5 system-ui,sans-serif">` +
      `<h2 style="color:#FF5500;margin-top:0">${title}</h2>${body}</body>`,
    { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } },
  );
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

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
    allowed_updates: ['message'],
    max_connections: 40,
  })]);
  steps.push(['Кнопка меню «Играть»', await botApi(token, 'setChatMenuButton', {
    menu_button: { type: 'web_app', text: 'Играть', web_app: { url: app } },
  })]);
  steps.push(['Команды', await botApi(token, 'setMyCommands', {
    commands: [{ command: 'start', description: 'Открыть Clutch Faceit' }],
  })]);
  const stats = await hub(env).stats();
  const rows = steps.map(([n, r]) => `<li>${r.ok ? '✅' : '❌'} ${n}${r.ok ? '' : ' — ' + esc(r.description || '?')}</li>`).join('');
  const bot = esc(me.result!.username);
  return page('Бот подключён', `<p>Бот <b>@${bot}</b> теперь работает через <b>${esc(url.host)}</b>.</p><ul>${rows}</ul>` +
    `<p>Миниапп: <a style="color:#FF7A33" href="${esc(app)}">${esc(app)}</a></p>` +
    `<p>Игроков: ${stats.players} · писали боту: ${stats.botUsers}</p>` +
    `<p><a style="color:#FF7A33" href="https://t.me/${bot}">Открыть бота</a></p>`);
}

export default {
  async fetch(req: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(req.url);
    try {
      if (url.pathname.startsWith('/api/')) return await handleApi(req, env, url, ctx);
      if (url.pathname === '/tg/webhook') return await handleWebhook(req, env, url, ctx);
      if (url.pathname === '/tg/setup') return await handleSetup(env, url);
    } catch (e) {
      console.error('request failed', url.pathname, e);
      return json({ ok: false, error: 'server' }, 500);
    }
    return env.ASSETS.fetch(req);
  },
} satisfies ExportedHandler<Env>;
