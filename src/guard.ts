// Limits against spam and floods (30.12, the owner: «кулдаун везде, где недоброжелатели могут задудосить»). Four walls, from the outside in:
//  1. Cloudflare, before the Worker: the zone's rate limiting rule for /api/* (tools/edge_rule.json, per IP). The address workers.dev
//     has to be closed, otherwise it goes round the rule.
//  2. The Worker's own limiters (bindings RL_*, approximate, per Cloudflare location): all requests of a player, his heavy reads, pictures
//     and strangers per IP, the bot's private chat. A request stopped here never reaches the Hub.
//  3. The Hub's exact cooldowns by action (RULES, in memory) for POST requests and for the live socket.
//  4. What other people see or what writes to the staff (avatars, banners) has a pause and a number a day in the table «turns».
// The app is told {error: 'cool', wait: seconds}; app.js shows it itself, whatever the screen makes of the error.

export interface Limiter { limit(o: { key: string }): Promise<{ success: boolean }> }
export interface GuardEnv { RL_USER?: Limiter; RL_READ?: Limiter; RL_IP?: Limiter; RL_BOT?: Limiter }

/** true = go on. No binding (an old deploy) or a failed limiter never stops anybody. */
export async function pass(l: Limiter | undefined, key: string): Promise<boolean> {
  if (!l) return true;
  try { return (await l.limit({ key })).success; } catch { return true; }
}
export const ipOf = (req: Request): string => req.headers.get('CF-Connecting-IP') || '0';

/** gap = the least pause between two, n = at most so many in win ms. */
export interface Rule { gap?: number; n: number; win: number }
const MIN = 60_000, HOUR = 3_600_000;
export const RULES: Record<string, Rule> = {
  any: { n: 60, win: MIN }, // every POST without a rule of its own
  read: { n: 120, win: MIN }, // lists that come by POST
  up: { gap: 2000, n: 10, win: MIN }, // files
  reg: { gap: 1000, n: 12, win: MIN },
  wear: { n: 30, win: MIN }, // frames, banners, themes on and off
  friend: { gap: 250, n: 40, win: MIN },
  clanIo: { gap: 500, n: 10, win: 10 * MIN }, // in and out of clans: the leader is told every time
  clanMan: { gap: 300, n: 60, win: 10 * MIN },
  clanSet: { gap: 400, n: 30, win: MIN },
  clanNew: { gap: 1000, n: 10, win: 10 * MIN },
  pay: { gap: 1000, n: 20, win: 10 * MIN }, // every order is an invoice from Telegram
  luck: { gap: 500, n: 60, win: MIN }, // cases and the wheel
  promo: { gap: 1000, n: 20, win: 10 * MIN },
  ticket: { gap: 3000, n: 8, win: HOUR }, // writes to the staff
  say: { gap: 2000, n: 30, win: HOUR },
  report: { gap: 1000, n: 20, win: 10 * MIN },
  check: { gap: 1000, n: 30, win: 10 * MIN },
  site: { gap: 1000, n: 10, win: 10 * MIN }, // passwords of the site: every one is PBKDF2 in the Hub
  // the live socket
  ws: { n: 60, win: 10_000 }, // every message of a player
  dial: { n: 15, win: MIN }, // new connections
  lobby: { gap: 300, n: 15, win: MIN }, // in and out of lobbies and parties: everybody online gets it
  vote: { gap: 500, n: 12, win: MIN },
};
const R: Record<string, string> = {
  avatar: 'up', banner: 'up', 'clan/banner': 'up', 'match/result': 'up', 'match/img': 'up', register: 'reg', 'gid/claim': 'reg', progress: 'wear',
  'friends/add': 'friend', 'friends/accept': 'friend', 'friends/decline': 'friend', 'friends/cancel': 'friend', 'friends/remove': 'friend', block: 'friend',
  'clan/list': 'read', 'clan/get': 'read', 'clan/join': 'clanIo', 'clan/unask': 'clanIo', 'clan/leave': 'clanIo', 'clan/member': 'clanMan', 'clan/invite': 'clanMan', 'clan/link': 'clanMan', 'clan/answer': 'clanMan',
  'clan/set': 'clanSet', 'clan/create': 'clanNew', 'clan/delete': 'clanNew', 'shop/buy': 'pay', 'econ/case': 'luck', 'econ/spin': 'luck', 'promo/activate': 'promo',
  'tour/apply': 'clanNew', 'tour/edit': 'clanSet', 'tour/leave': 'clanIo', 'tour/shot': 'up', 'site/setpass': 'site', 'site/outall': 'site', ticket: 'ticket', 'ticket/say': 'say', 'match/report': 'report', 'check/seen': 'check', 'check/ready': 'check', 'check/later': 'check', 'check/join': 'check',
};
export const ruleOf = (route: string): string => R[route] ?? 'any';
export const LIVE_RULE: Record<string, string> = { l_join: 'lobby', l_leave: 'lobby', l_bots: 'lobby', p_acc: 'lobby', p_leave: 'lobby', p_bot: 'lobby', p_inv: 'lobby', m_cancel: 'vote', m_voice: 'vote' };

/** What other people see: the pause and the number a day. The players' and the clans' banners have their own number a day (AB_DAY). */
export const TURNS = { gap: MIN, avatar: 10, clanAvatar: 6 };
/** So many refusals in a minute = a script, not a finger: the staff is told, the socket is closed. */
export const FLOOD = 40;

/** The exact counter of the Hub. */
export class Cool {
  private hits = new Map<string, number[]>();
  private no = new Map<number, number[]>();
  /** 0 = go on (and it is counted), otherwise ms to wait. */
  take(tg: number, rule: string, now = Date.now()): number {
    const r = RULES[rule] ?? RULES.any, key = tg + ':' + rule, L = (this.hits.get(key) ?? []).filter((t) => now - t < r.win);
    const last = L[L.length - 1];
    const wait = L.length >= r.n ? L[L.length - r.n] + r.win - now : r.gap && last !== undefined && now - last < r.gap ? last + r.gap - now : 0;
    if (wait > 0) return wait;
    L.push(now); this.hits.set(key, L);
    if (this.hits.size > 20_000) for (const [k, v] of this.hits) if (now - v[v.length - 1] > HOUR) this.hits.delete(k);
    return 0;
  }
  /** A refusal; true once when the player has become a flood. */
  refused(tg: number, now = Date.now()): boolean {
    const L = (this.no.get(tg) ?? []).filter((t) => now - t < MIN); L.push(now); this.no.set(tg, L.slice(-FLOOD * 2));
    if (this.no.size > 5000) for (const [k, v] of this.no) if (now - v[v.length - 1] > MIN) this.no.delete(k);
    return L.length === FLOOD;
  }
  flooding(tg: number, now = Date.now()): boolean { return (this.no.get(tg) ?? []).filter((t) => now - t < MIN).length >= FLOOD; }
}
export const secs = (ms: number): number => Math.max(1, Math.ceil(ms / 1000));
