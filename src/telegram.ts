// Telegram helpers: mini app initData check and Bot API calls.
import { dress, dressKb } from './ownemoji';

export interface TgUser {
  id: number;
  first_name?: string;
  last_name?: string;
  username?: string;
  language_code?: string;
  photo_url?: string;
}

const enc = new TextEncoder();

async function hmac(key: ArrayBuffer | Uint8Array, data: string): Promise<ArrayBuffer> {
  const k = await crypto.subtle.importKey('raw', key, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return crypto.subtle.sign('HMAC', k, enc.encode(data));
}

function hex(buf: ArrayBuffer): string {
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function sha256Hex(s: string): Promise<string> {
  return hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));
}

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

/**
 * Checks Telegram.WebApp.initData as described in the Telegram docs:
 * secret = HMAC_SHA256("WebAppData", botToken); hash = HMAC_SHA256(secret, data_check_string).
 * Returns the user, or null if the data is forged or older than maxAgeSec.
 */
export async function checkInitData(initData: string, botToken: string, maxAgeSec = 7 * 24 * 3600): Promise<TgUser | null> {
  if (!initData || !botToken) return null;
  const params = new URLSearchParams(initData);
  const hash = params.get('hash');
  if (!hash) return null;
  const pairs: string[] = [];
  params.forEach((v, k) => { if (k !== 'hash') pairs.push(k + '=' + v); });
  pairs.sort();
  const secret = await hmac(enc.encode('WebAppData'), botToken);
  const calc = hex(await hmac(secret, pairs.join('\n')));
  if (!safeEqual(calc, hash)) return null;
  const authDate = Number(params.get('auth_date') || 0);
  if (!authDate || Date.now() / 1000 - authDate > maxAgeSec) return null;
  try {
    const user = JSON.parse(params.get('user') || 'null') as TgUser | null;
    if (!user || typeof user.id !== 'number') return null;
    return user;
  } catch {
    return null;
  }
}

/** Secret Telegram sends back in X-Telegram-Bot-Api-Secret-Token on every webhook call. */
export async function webhookSecret(botToken: string): Promise<string> {
  return (await sha256Hex('clutch-webhook:' + botToken)).slice(0, 48);
}

export interface TgAnswer<T = unknown> { ok: boolean; result?: T; description?: string; error_code?: number; parameters?: { retry_after?: number } }
/** Seconds Telegram asks to wait (its limit was hit), 0 = another kind of answer. */
export const waitAsked = (r: TgAnswer): number => (r.ok ? 0 : r.error_code === 429 || /too many requests/i.test(r.description || '') ? Math.max(1, Number(r.parameters?.retry_after) || Number(/retry after (\d+)/i.exec(r.description || '')?.[1]) || 3) : 0);
export const pause = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/** A refusal that has nothing to do with our emoji: sending the plain text again would not help. */
const notEmoji = (r: TgAnswer<unknown>) => r.ok || r.error_code !== 400 || /not modified|chat not found|thread not found|to be replied|to edit/i.test(r.description || '');

/** Every HTML text and every button the bot sends gets our own emoji (ownemoji.ts). If Telegram turns the dressed message down, it goes out as it was. */
export async function botApi<T = unknown>(token: string, method: string, body: Record<string, unknown>): Promise<TgAnswer<T>> {
  const now = { ...body };
  if (body.parse_mode === 'HTML') for (const f of ['text', 'caption']) if (typeof body[f] === 'string') now[f] = dress(body[f] as string);
  if (body.reply_markup && typeof body.reply_markup === 'object') now.reply_markup = dressKb(body.reply_markup);
  if (!Object.keys(now).some((k) => now[k] !== body[k])) return call<T>(token, method, body);
  const r = await call<T>(token, method, now);
  return notEmoji(r) ? r : call<T>(token, method, body);
}

async function call<T>(token: string, method: string, body: Record<string, unknown>): Promise<TgAnswer<T>> {
  let r: Response;
  try {
    r = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch (e) {
    return { ok: false, description: 'network: ' + String(e) };
  }
  try {
    return (await r.json()) as TgAnswer<T>;
  } catch {
    return { ok: false, description: 'HTTP ' + r.status };
  }
}

/** Bot API call with a file (multipart). Dressed the same way. */
export async function botApiForm<T = unknown>(token: string, method: string, fields: Record<string, string>, file?: { field: string; name: string; type: string; data: Uint8Array }): Promise<TgAnswer<T>> {
  const now = { ...fields }, go = (f: Record<string, string>) => botApiFiles<T>(token, method, f, file ? { [file.field]: file } : {});
  if (fields.parse_mode === 'HTML' && fields.caption) now.caption = dress(fields.caption);
  if (fields.reply_markup) { try { const m = JSON.parse(fields.reply_markup) as unknown, d = dressKb(m); if (d !== m) now.reply_markup = JSON.stringify(d); } catch { /* as it is */ } }
  const r = await go(now);
  return notEmoji(r) || !Object.keys(now).some((k) => now[k] !== fields[k]) ? r : go(fields);
}

/** The same with several files: { field: file }. */
export async function botApiFiles<T = unknown>(token: string, method: string, fields: Record<string, string>, files: Record<string, { name: string; type: string; data: Uint8Array }>): Promise<TgAnswer<T>> {
  const form = new FormData();
  for (const [k, v] of Object.entries(fields)) form.append(k, v);
  for (const [k, f] of Object.entries(files)) form.append(k, new Blob([f.data], { type: f.type }), f.name);
  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/${method}`, { method: 'POST', body: form });
    return (await r.json()) as TgAnswer<T>;
  } catch (e) {
    return { ok: false, description: 'network: ' + String(e) };
  }
}
