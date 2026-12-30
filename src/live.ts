// Live parties and lobbies: real players and bots in one flow (test mode turns bots on).
// Pure logic over one JSON state; the Hub keeps it in SQLite, runs the timers on its alarm and
// pushes every change to the players over WebSocket.

export const LV = {
  party: 3, size: 10, shown: 5,
  accMs: 60_000, capMs: 9_000, pickMs: 20_000, teamsMs: 3_600, banMs: 25_000, loadMs: 4_600,
  botAcc: [700, 6_000] as const, botPick: [1_500, 3_500] as const, botBan: [2_500, 6_000] as const,
  invTtl: 120_000, roomTtl: 3 * 3600_000, chat: 40, cancelVotes: 7,
  chatGap: 3000, chatMax: 5, chatWin: 25_000, // one player: a message every 3 s, 5 in 25 s (30.12, owner; the app counts down on the button)
  etaWin: 20 * 60_000, etaMin: 3, // «≈ N min to the match» needs 3 players who joined within 20 minutes
};
/** Why the players want to cancel the game (the app sends the index). */
export const CANCEL_WHY = ['Игрок не зашёл в лобби', 'Хост не создал лобби', 'Проблемы с игрой или сервером', 'Другое'];
/** Map pool of WalkerX 0.28.0, in the order the app shows them. */
export const MAPS = ['Sandstone', 'Rust', 'Province', 'Zone 7', 'Dune', 'Breeze', 'Sakura'];
const BOT_NAMES = ['Halcyon', 'Feelz', 'Nova', 'Ferox', 'Rexa', 'NeoN', 'Hex', 'Oldfrager', 'Raze', 'Kira', 'Volt', 'Myth', 'Toxa', 'Saint', 'Rush',
  'Draco', 'Lumen', 'Zephyr', 'Krait', 'Vexa', 'Onyx', 'Pulse', 'Sable', 'Tempo', 'Wraith', 'Axel', 'Blitz', 'Cobra', 'Dusk', 'Ember'];

export type Key = string; // 'u<tg>' a real player, 'b<n>' a bot
export interface Bot { k: Key; nick: string; elo: number; played: number; kd: string; avg: string; wr: number; fEq: number; bEq: number }
export interface Party { id: number; lead: Key; mem: Key[]; inv: { k: Key; at: number }[] }
export type Stage = 'wait' | 'acc' | 'cap' | 'draft' | 'teams' | 'ban' | 'load' | 'room';
export interface Lobby {
  id: number; lg?: 'q'; st: Stage; due: number; at: number; pl: Key[];
  acc: Key[]; botAt: Record<Key, number>;
  grp: Record<Key, number>; caps: Key[]; tA: Key[]; tB: Key[]; picks: [Key, 'A' | 'B'][];
  bans: [number, number][]; map: number;
  host: Key; sid: string; match: number;
  chat: [Key, string, number, string?][]; cv: Key[]; left: Key[]; done: string; // chat: who, text, when, picture id
  rs?: number; // when the room started (the lobby itself may have waited for hours before)
  cr?: Record<Key, number>; // cancel votes: the reason each player picked (index of CANCEL_WHY)
  ms?: MapStat[]; // ban screen: how the two teams play each map (set by the Hub)
}
/** One map on the ban screen: average kills and winrate of team A and team B there (null = nobody has played it). */
export interface MapStat { a: [number, number] | null; b: [number, number] | null }
export interface Live { v: 1; pSeq: number; lSeq: number; bSeq: number; parties: Party[]; lobbies: Lobby[]; bots: Record<Key, Bot>; jn?: [number, string][] } // jn: when real players joined a lobby, by league

export function newLive(): Live { return { v: 1, pSeq: 0, lSeq: 0, bSeq: 0, parties: [], lobbies: [], bots: {} }; }
export const isBot = (k: Key) => k[0] === 'b';
const rnd = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
/** What test bots may wear: the frames of the shop (not Premium, not the ones taken out of the project). */
const BOT_FRAMES = [0, 1, 2, 3, 4, 6, 7, 8, 9];
const shuf = <T>(a: T[]) => a.map((x) => [Math.random(), x] as [number, T]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);

export function partyOf(L: Live, k: Key): Party | undefined { return L.parties.find((p) => p.mem.includes(k)); }
export function lobbyOf(L: Live, k: Key): Lobby | undefined { return L.lobbies.find((l) => l.pl.includes(k) && !l.left.includes(k)); }
function unitOf(L: Live, k: Key): Key[] { const p = partyOf(L, k); return p ? p.mem.slice() : [k]; }

export function makeBot(L: Live): Bot {
  const used = new Set(Object.values(L.bots).map((b) => b.nick));
  const free = BOT_NAMES.filter((n) => !used.has(n));
  const nick = free.length ? free[rnd(0, free.length - 1)] : 'Bot' + (L.bSeq + 1);
  const k = 'b' + ++L.bSeq, elo = rnd(850, 2250), played = rnd(25, 400);
  const bot: Bot = { k, nick, elo, played, kd: (0.75 + Math.random() * 0.8).toFixed(2), avg: (11 + Math.random() * 12).toFixed(1), wr: rnd(38, 66), fEq: Math.random() < 0.5 ? BOT_FRAMES[rnd(0, BOT_FRAMES.length - 1)] : -1, bEq: Math.random() < 0.6 ? rnd(0, 12) : -1 };
  L.bots[k] = bot;
  return bot;
}

export interface Res { ok: boolean; error?: string; notify?: { k: Key; text: string; inv?: number }[]; joined?: number; wait?: number }
const no = (error: string): Res => ({ ok: false, error });
const OK: Res = { ok: true };

/* ---------- parties ---------- */
function leadParty(L: Live, k: Key): Party {
  let p = partyOf(L, k);
  if (!p) { p = { id: ++L.pSeq, lead: k, mem: [k], inv: [] }; L.parties.push(p); }
  return p;
}
function busy(L: Live, k: Key): boolean { const l = lobbyOf(L, k); return !!l && l.st !== 'wait' && !l.done; }
/** A room that is over (cancelled, registered) holds nobody: whoever has not closed it yet is let out when they move on. */
function freeDone(L: Live, ks: Key[]): void { for (const l of L.lobbies) if (l.st === 'room' && l.done) for (const k of ks) if (l.pl.includes(k) && !l.left.includes(k)) l.left.push(k); }

export function invite(L: Live, me: Key, who: Key, now: number, nick: string): Res {
  if (me === who) return no('self');
  if (busy(L, me)) return no('in_match');
  const p = leadParty(L, me);
  if (p.lead !== me) return no('not_lead');
  if (p.mem.includes(who)) return no('in_party');
  p.inv = p.inv.filter((i) => now - i.at < LV.invTtl);
  if (p.inv.some((i) => i.k === who)) return OK; // still waiting for the answer
  if (p.mem.length + p.inv.length >= LV.party) return no('party_full');
  p.inv.push({ k: who, at: now });
  return { ok: true, notify: [{ k: who, text: nick + ' зовёт тебя в пати', inv: p.id }] };
}

export function addBotToParty(L: Live, me: Key, now: number): Res {
  if (busy(L, me)) return no('in_match');
  const p = leadParty(L, me);
  if (p.lead !== me) return no('not_lead');
  if (p.mem.length + p.inv.length >= LV.party) return no('party_full');
  const l = lobbyOf(L, me);
  if (l && l.pl.length >= LV.size) return no('lobby_full');
  const b = makeBot(L);
  p.mem.push(b.k);
  if (l) { l.pl.push(b.k); regroup(L, l); if (l.pl.length >= LV.size) startAccept(l, now); }
  return OK;
}

export function acceptInvite(L: Live, me: Key, id: number, now: number, can: Can = anyone): Res {
  const p = L.parties.find((x) => x.id === id);
  if (!p || !p.lead || !p.mem.includes(p.lead) || !p.inv.some((i) => i.k === me && now - i.at < LV.invTtl)) return no('no_invite');
  if (busy(L, me)) return no('in_match');
  freeDone(L, [me]);
  if (p.mem.length >= LV.party) return no('party_full');
  const lob = lobbyOf(L, p.lead);
  if (lob && lob.st !== 'wait') return no('in_match');
  if (lob && !lob.pl.includes(me) && lob.pl.length >= LV.size) return no('lobby_full');
  if (lob && !mayPlay(lob, [me], can)) return no('no_qual');
  leave(L, me);
  p.inv = p.inv.filter((i) => i.k !== me);
  p.mem.push(me);
  if (lob && !lob.pl.includes(me)) { lob.pl.push(me); joined(L, lob, 1, now); }
  if (lob) { regroup(L, lob); if (lob.pl.length >= LV.size) startAccept(lob, now); } // the 10th player came by an invitation
  return { ok: true, notify: [{ k: p.lead, text: 'joined' }] };
}

export function declineInvite(L: Live, me: Key, id: number): Res {
  const p = L.parties.find((x) => x.id === id);
  if (p) p.inv = p.inv.filter((i) => i.k !== me);
  return OK;
}

export function kick(L: Live, me: Key, who: Key): Res {
  const p = partyOf(L, me);
  if (!p || p.lead !== me || who === me) return no('not_lead');
  if (busy(L, me)) return no('in_match');
  if (!p.mem.includes(who)) { p.inv = p.inv.filter((i) => i.k !== who); return OK; }
  p.mem = p.mem.filter((k) => k !== who);
  const l = lobbyOf(L, me);
  if (l) { l.pl = l.pl.filter((k) => k !== who); regroup(L, l); }
  return OK;
}

/** Leaves the party (and the waiting lobby with it). A party left with only bots goes away. */
export function leave(L: Live, me: Key): Res {
  const p = partyOf(L, me);
  const l = lobbyOf(L, me);
  if (l && l.st !== 'wait') return no('in_match');
  if (p) {
    p.mem = p.mem.filter((k) => k !== me);
    if (p.lead === me) p.lead = p.mem.find((k) => !isBot(k)) || '';
    if (!p.lead) { if (l) l.pl = l.pl.filter((k) => !p.mem.includes(k)); p.mem = []; p.inv = []; } // nobody left to lead it: the invitations go too
  }
  if (l) { l.pl = l.pl.filter((k) => k !== me); regroup(L, l); }
  return OK;
}

/* ---------- lobbies ---------- */
function newLobby(L: Live, now: number, lg = ''): Lobby {
  const l: Lobby = { id: ++L.lSeq, ...(lg === 'q' ? { lg: 'q' as const } : {}), st: 'wait', due: 0, at: now, pl: [], acc: [], botAt: {}, grp: {}, caps: [], tA: [], tB: [], picks: [], bans: [], map: -1, host: '', sid: '', match: 0, chat: [], cv: [], left: [], done: '' };
  L.lobbies.push(l);
  return l;
}
export const lgOf = (l: Lobby): '' | 'q' => l.lg ?? '';
/** Who may play in the Qual League (real players; bots go anywhere). */
export type Can = (k: Key) => boolean;
const anyone: Can = () => true;
const mayPlay = (l: Lobby, ks: Key[], can: Can) => !l.lg || ks.every((k) => isBot(k) || can(k));
/** Always one empty waiting lobby in each league to join, like rooms on a server list. */
export function keepOpen(L: Live, now: number): void {
  for (const lg of ['', 'q']) if (!L.lobbies.some((l) => lgOf(l) === lg && l.st === 'wait' && l.pl.length === 0)) newLobby(L, now, lg);
}
function regroup(L: Live, l: Lobby): void {
  l.grp = {};
  for (const k of l.pl) { const p = partyOf(L, k); if (p && p.mem.length > 1) l.grp[k] = p.id; }
}

export function join(L: Live, me: Key, id: number, now: number, can: Can = anyone): Res {
  const p = partyOf(L, me);
  if (p && p.lead !== me) return no('not_lead');
  freeDone(L, unitOf(L, me));
  const cur = lobbyOf(L, me);
  if (cur && cur.st !== 'wait') return no('in_match');
  const l = id ? L.lobbies.find((x) => x.id === id) : L.lobbies.find((x) => !x.lg && x.st === 'wait' && x.pl.length === 0);
  if (!l || l.st !== 'wait') return no('started');
  const unit = unitOf(L, me);
  if (cur === l) return OK;
  if (!mayPlay(l, [me], can)) return no('no_qual');
  if (!mayPlay(l, unit, can)) return no('mate_qual');
  if (l.pl.length + unit.length > LV.size) return no('lobby_full');
  if (cur) cur.pl = cur.pl.filter((k) => !unit.includes(k));
  l.pl.push(...unit);
  if (!cur) joined(L, l, unit.filter((k) => !isBot(k)).length, now);
  regroup(L, l);
  keepOpen(L, now);
  if (l.pl.length >= LV.size) startAccept(l, now);
  return { ok: true, joined: l.id };
}

function joined(L: Live, l: Lobby, n: number, now: number): void {
  const a = (L.jn || []).filter((x) => now - x[0] < LV.etaWin);
  for (let i = 0; i < n; i++) a.push([now, lgOf(l)]);
  L.jn = a.slice(-60);
}
/** Minutes until a waiting lobby fills at the pace players joined lately; 0 = too few of them to say. */
export function eta(L: Live, l: Lobby, now: number): number {
  const a = (L.jn || []).filter((x) => x[1] === lgOf(l) && now - x[0] < LV.etaWin), need = LV.size - l.pl.length;
  if (l.st !== 'wait' || a.length < LV.etaMin || need <= 0) return 0;
  const span = Math.max(60_000, now - a[0][0]);
  return Math.min(60, Math.max(1, Math.ceil((need * span) / a.length / 60_000)));
}

export function leaveLobby(L: Live, me: Key): Res {
  const l = lobbyOf(L, me);
  if (!l) return OK;
  if (l.st !== 'wait') return no('in_match');
  const p = partyOf(L, me);
  if (p && p.lead !== me) return leave(L, me); // a member who leaves the lobby leaves the party too
  const unit = unitOf(L, me);
  l.pl = l.pl.filter((k) => !unit.includes(k));
  regroup(L, l);
  return OK;
}

export function fillBots(L: Live, me: Key, now: number): Res {
  const l = lobbyOf(L, me);
  if (!l || l.st !== 'wait') return no('no_lobby');
  while (l.pl.length < LV.size) l.pl.push(makeBot(L).k);
  regroup(L, l);
  startAccept(l, now);
  return OK;
}

function startAccept(l: Lobby, now: number): void {
  l.st = 'acc'; l.due = now + LV.accMs; l.acc = []; l.botAt = {};
  for (const k of l.pl) if (isBot(k)) l.botAt[k] = now + rnd(LV.botAcc[0], LV.botAcc[1]);
}

export function acceptMatch(L: Live, me: Key, now: number, info: Info = () => null): Res {
  const l = lobbyOf(L, me);
  if (!l || l.st !== 'acc') return no('no_match');
  if (!l.acc.includes(me)) l.acc.push(me);
  if (l.acc.length >= l.pl.length) toCap(L, l, now, info);
  return OK;
}

/* draft: parties stay together; the captains pick in turn (ABBA-like by team size) */
function units(l: Lobby, ks: Key[]): Key[][] {
  const U: Key[][] = [], by: Record<number, Key[]> = {};
  for (const k of ks) { const g = l.grp[k]; if (g) { if (!by[g]) { by[g] = []; U.push(by[g]); } by[g].push(k); } else U.push([k]); }
  return U;
}
function fits(U: Key[][], a: number, b: number): boolean {
  if (a < 0 || b < 0) return false;
  const n = U.length;
  if (n > 16) return true;
  for (let m = 0; m < 1 << n; m++) { let x = 0, y = 0; for (let q = 0; q < n; q++) (m >> q) & 1 ? (x += U[q].length) : (y += U[q].length); if (x === a && y === b) return true; }
  return false;
}
const grpOf = (l: Lobby, k: Key) => { const g = l.grp[k]; return g ? l.pl.filter((q) => l.grp[q] === g) : [k]; };
function splitOk(l: Lobby, c0: Key, c1: Key): boolean {
  const g0 = grpOf(l, c0), g1 = grpOf(l, c1);
  if (g0.includes(c1) || g0.length > 5 || g1.length > 5) return false;
  const rest = l.pl.filter((k) => !g0.includes(k) && !g1.includes(k));
  return fits(units(l, rest), 5 - g0.length, 5 - g1.length);
}
function elo(L: Live, info: Info, k: Key, lg = ''): number { return isBot(k) ? L.bots[k]?.elo ?? 1000 : info(k, lg)?.elo ?? 1000; }
export type Info = (k: Key, lg?: string) => { elo: number; prem?: boolean } | null;

/** Captains: the two highest ELO of the lobby that can lead different teams (not from one party); who picks first is random. */
function toCap(L: Live, l: Lobby, now: number, info: Info): void {
  const pr = (k: Key) => (info(k)?.prem ? 1 : 0);
  const top = shuf(l.pl).sort((a, b) => pr(b) - pr(a) || elo(L, info, b, l.lg) - elo(L, info, a, l.lg)); // Premium first, then ELO
  let caps: Key[] | null = null;
  for (let i = 0; i < top.length && !caps; i++) { const c1 = top.slice(i + 1).find((k) => splitOk(l, top[i], k)); if (c1) caps = [top[i], c1]; }
  if (!caps) { l.grp = {}; caps = top.slice(0, 2); }
  caps = shuf(caps);
  l.caps = caps; l.st = 'cap'; l.due = now + LV.capMs; l.tA = []; l.tB = []; l.picks = []; l.bans = []; l.botAt = {};
}
function toDraft(l: Lobby, now: number): void {
  l.tA = grpOf(l, l.caps[0]).sort((a, b) => (a === l.caps[0] ? -1 : b === l.caps[0] ? 1 : 0));
  l.tB = grpOf(l, l.caps[1]).sort((a, b) => (a === l.caps[1] ? -1 : b === l.caps[1] ? 1 : 0));
  l.st = 'draft';
  nextPick(l, now);
}
export function dueTeam(l: Lobby): 'A' | 'B' {
  const a = l.tA.length, b = l.tB.length;
  if (a !== b) return a < b ? 'A' : 'B';
  return l.picks.length ? (l.picks[l.picks.length - 1][1] === 'A' ? 'B' : 'A') : 'A';
}
function left(l: Lobby): Key[] { const s = new Set([...l.tA, ...l.tB]); return l.pl.filter((k) => !s.has(k)); }
function nextPick(l: Lobby, now: number): void {
  if (!left(l).length) { l.st = 'teams'; l.due = now + LV.teamsMs; return; }
  const cap = l.caps[dueTeam(l) === 'A' ? 0 : 1];
  l.due = now + (isBot(cap) ? rnd(LV.botPick[0], LV.botPick[1]) : LV.pickMs);
}
function canPick(l: Lobby, unit: Key[], team: 'A' | 'B'): boolean {
  const rA = 5 - l.tA.length, rB = 5 - l.tB.length, U = units(l, left(l)).filter((u) => u.join() !== unit.join());
  return unit.length <= (team === 'A' ? rA : rB) && fits(U, team === 'A' ? rA - unit.length : rA, team === 'B' ? rB - unit.length : rB);
}
function applyPick(l: Lobby, unit: Key[], team: 'A' | 'B', now: number): void {
  (team === 'A' ? l.tA : l.tB).push(...unit);
  l.picks.push(...unit.map((k) => [k, team] as [Key, 'A' | 'B']));
  nextPick(l, now);
}
function autoPick(L: Live, info: Info, l: Lobby, now: number): void {
  let team = dueTeam(l);
  const U = units(l, left(l));
  let cand = U.filter((u) => canPick(l, u, team));
  if (!cand.length) { const o = team === 'A' ? 'B' : 'A'; cand = U.filter((u) => canPick(l, u, o)); if (cand.length) team = o; }
  if (!cand.length) { team = l.tA.length <= l.tB.length ? 'A' : 'B'; cand = U.filter((u) => u.length <= 5 - (team === 'A' ? l.tA : l.tB).length); if (!cand.length) cand = [U[0]]; }
  const avg = (u: Key[]) => u.reduce((x, k) => x + elo(L, info, k, l.lg), 0) / u.length;
  cand.sort((a, b) => avg(b) - avg(a));
  applyPick(l, cand[Math.random() < 0.7 ? 0 : rnd(0, Math.min(2, cand.length - 1))], team, now);
}
export function pick(L: Live, me: Key, who: Key, now: number): Res {
  const l = lobbyOf(L, me);
  if (!l || l.st !== 'draft') return no('no_draft');
  const team = dueTeam(l);
  if (l.caps[team === 'A' ? 0 : 1] !== me) return no('not_turn');
  const unit = units(l, left(l)).find((u) => u.includes(who));
  if (!unit) return no('taken');
  if (!canPick(l, unit, team)) return no('no_room');
  applyPick(l, unit, team, now);
  return OK;
}

function toBan(l: Lobby, now: number): void { l.st = 'ban'; l.bans = []; nextBan(l, now); }
function nextBan(l: Lobby, now: number): void {
  if (l.bans.length >= 6) {
    l.map = MAPS.map((_, i) => i).find((m) => !l.bans.some((b) => b[0] === m)) ?? 5;
    l.st = 'load'; l.due = now + LV.loadMs; return;
  }
  const cap = l.caps[l.bans.length % 2];
  l.due = now + (isBot(cap) ? rnd(LV.botBan[0], LV.botBan[1]) : LV.banMs);
}
function doBan(l: Lobby, m: number, now: number): void { l.bans.push([m, l.bans.length % 2]); nextBan(l, now); }
const freeMaps = (l: Lobby) => MAPS.map((_, i) => i).filter((m) => !l.bans.some((b) => b[0] === m));
export function ban(L: Live, me: Key, m: number, now: number): Res {
  const l = lobbyOf(L, me);
  if (!l || l.st !== 'ban') return no('no_ban');
  if (l.caps[l.bans.length % 2] !== me) return no('not_turn');
  if (!freeMaps(l).includes(m)) return no('taken');
  doBan(l, m, now);
  return OK;
}

function toRoom(l: Lobby, now: number): void {
  const real = (t: Key[]) => t.filter((k) => !isBot(k));
  l.host = !isBot(l.caps[0]) ? l.caps[0] : real(l.tA)[0] || real(l.tB)[0] || l.caps[0];
  l.sid = String(rnd(10_000_000, 99_999_999));
  l.st = 'room'; l.rs = now; l.due = now + LV.roomTtl; l.chat = []; l.cv = []; l.left = [];
}

export function chat(L: Live, me: Key, text: string, now: number, img = ''): Res {
  const l = lobbyOf(L, me);
  if (!l || l.st !== 'room') return no('no_room');
  const t = String(text || '').replace(/\s+/g, ' ').trim().slice(0, 200);
  if (!t && !img) return no('empty');
  const mine = l.chat.filter((c) => c[0] === me && now - c[2] < LV.chatWin);
  const wait = mine.length >= LV.chatMax ? mine[mine.length - LV.chatMax][2] + LV.chatWin - now : mine.length ? mine[mine.length - 1][2] + LV.chatGap - now : 0;
  if (wait > 0) return { ...no('chat_fast'), wait };
  l.chat.push(img ? [me, t, now, img] : [me, t, now]);
  if (l.chat.length > LV.chat) l.chat.splice(0, l.chat.length - LV.chat);
  return OK;
}

/** A vote to cancel the game; bots vote together with the first real player. 7 of 10 cancel it. */
export function cancelVote(L: Live, me: Key, on: boolean, why = 3): Res {
  const l = lobbyOf(L, me);
  if (!l || l.st !== 'room' || l.done) return no('no_room');
  l.cv = l.cv.filter((k) => k !== me);
  const cr = (l.cr = l.cr || {}); delete cr[me];
  if (on) { l.cv.push(me); cr[me] = CANCEL_WHY[why] ? why : 3; for (const k of l.pl) if (isBot(k) && !l.cv.includes(k)) l.cv.push(k); }
  else if (!l.cv.some((k) => !isBot(k))) l.cv = [];
  if (l.cv.length >= LV.cancelVotes) l.done = 'cancel';
  return OK;
}

/** «Игрок не зашёл в лобби ×5 · Другое ×2»: the reasons of the cancel votes, the most named first. */
export function cancelReasons(l: Lobby): string {
  const n: number[] = CANCEL_WHY.map(() => 0);
  for (const k of l.cv) if (l.cr && l.cr[k] !== undefined) n[l.cr[k]]++;
  return n.map((c, i) => [c, i]).filter((x) => x[0]).sort((a, b) => b[0] - a[0]).map(([c, i]) => CANCEL_WHY[i] + (c > 1 ? ` ×${c}` : '')).join(' · ');
}

/** Closes the room for me once the game is over for everyone (cancelled, time out). While it runs a player
 *  leaves only by sending a screenshot (matchSent) or with «без скрина» (skipRoom). The lobby goes when every real player has left. */
export function leaveRoom(L: Live, me: Key): Res {
  const l = lobbyOf(L, me) || L.lobbies.find((x) => x.pl.includes(me));
  if (!l || l.st !== 'room') return no('no_room');
  if (!l.done && !l.left.includes(me)) return no('use_skip');
  if (!l.left.includes(me)) l.left.push(me);
  return OK;
}

/** The room's start: the 5 minutes to gather count from here (room due = start + roomTtl). */
export const roomStart = (l: Lobby) => l.due - LV.roomTtl;
export const RESULT_AFTER = 5 * 60_000;

/** «Без скрина»: I leave the room without sending anything; allowed once the 5 minutes are over. */
export function skipRoom(L: Live, me: Key, now: number): Res {
  const l = lobbyOf(L, me);
  if (!l || l.st !== 'room') return no('no_room');
  if (!l.done && now < roomStart(l) + RESULT_AFTER) return no('too_early');
  l.left.push(me);
  return OK;
}

/** A player sent the screenshot of a live match: only their match screen closes, the others go on. */
export function matchSent(L: Live, matchNo: number, me: Key): Lobby | undefined {
  const l = L.lobbies.find((x) => x.st === 'room' && x.match === matchNo);
  if (l && l.pl.includes(me) && !l.left.includes(me)) l.left.push(me);
  return l;
}

/** A punished player: out of the party and of a waiting lobby at once; while the match is being accepted their «принял»
 *  goes, so the lobby drops them. Once the captains are chosen the match goes on (the timers play for them); a blocked
 *  player's room closes for them. */
export function expel(L: Live, me: Key, blocked: boolean): boolean {
  const p = partyOf(L, me), l = lobbyOf(L, me);
  for (const x of L.parties) x.inv = x.inv.filter((i) => i.k !== me);
  if (!l || l.st === 'wait') { if (!p && !l) return false; leave(L, me); return true; }
  if (l.st === 'acc') l.acc = l.acc.filter((k) => k !== me);
  if (l.st === 'room' && blocked) l.left.push(me);
  return true;
}

/* ---------- timers ---------- */
export interface Hooks { room(l: Lobby): Promise<void> }
/** Moves every lobby whose time has come; returns true if anything changed. */
export async function tick(L: Live, info: Info, now: number, hooks: Hooks): Promise<boolean> {
  let changed = false;
  for (let guard = 0; guard < 50; guard++) {
    let moved = false;
    for (const l of L.lobbies.slice()) {
      if (l.st === 'acc') {
        for (const k of Object.keys(l.botAt)) if (l.botAt[k] <= now && !l.acc.includes(k)) { l.acc.push(k); moved = true; }
        if (l.acc.length >= l.pl.length) { toCap(L, l, now, info); moved = true; continue; }
        if (l.due <= now) {
          // not everyone accepted: those who didn't (with their parties) drop out, the lobby waits again
          const out = new Set<Key>();
          for (const k of l.pl) if (!l.acc.includes(k)) for (const q of unitOf(L, k)) out.add(q);
          l.pl = l.pl.filter((k) => !out.has(k) && !isBot(k) || (isBot(k) && !out.has(k) && partyOf(L, k)));
          l.st = 'wait'; l.acc = []; l.botAt = {}; l.due = 0; regroup(L, l); moved = true;
        }
        continue;
      }
      if (!l.due || l.due > now) continue;
      moved = true;
      if (l.st === 'cap') toDraft(l, now);
      else if (l.st === 'draft') autoPick(L, info, l, now);
      else if (l.st === 'teams') toBan(l, now);
      else if (l.st === 'ban') { const f = freeMaps(l); doBan(l, f[rnd(0, f.length - 1)], now); }
      else if (l.st === 'load') { toRoom(l, now); await hooks.room(l); }
      else if (l.st === 'room') l.done = l.done || 'timeout', l.due = 0;
    }
    if (!moved) break;
    changed = true;
  }
  if (cleanup(L, now)) changed = true;
  return changed;
}

/** Earliest moment a timer needs the Hub again. */
export function nextDue(L: Live): number {
  let t = Infinity;
  for (const l of L.lobbies) {
    if (l.due) t = Math.min(t, l.due);
    if (l.st === 'acc') for (const k of Object.keys(l.botAt)) if (!l.acc.includes(k)) t = Math.min(t, l.botAt[k]);
  }
  for (const p of L.parties) for (const i of p.inv) t = Math.min(t, i.at + LV.invTtl + 200); // the card of an old invitation goes by itself
  return t;
}

/** Drops finished rooms, empty parties and bots nobody uses. */
export function cleanup(L: Live, now: number): boolean {
  const sum = () => JSON.stringify([L.parties.length, L.lobbies.length, Object.keys(L.bots).length, L.parties.reduce((n, p) => n + p.inv.length, 0)]);
  const before = sum();
  L.lobbies = L.lobbies.filter((l) => {
    if (l.st === 'room') return l.pl.some((k) => !isBot(k) && !l.left.includes(k)) && now - (l.rs ?? l.at) < LV.roomTtl + 3600_000;
    if (l.st === 'wait') { l.pl = l.pl.filter((k) => !isBot(k) || l.pl.some((q) => !isBot(q))); return true; }
    return l.pl.some((k) => !isBot(k));
  });
  for (const p of L.parties) {
    p.inv = p.inv.filter((i) => now - i.at < LV.invTtl);
    if (!p.mem.some((k) => !isBot(k))) p.mem = [];
  }
  L.parties = L.parties.filter((p) => p.mem.length > 1 || p.inv.length > 0);
  // a waiting lobby keeps only players that are real or belong to someone's party / were filled in
  const used = new Set<Key>();
  for (const p of L.parties) p.mem.forEach((k) => used.add(k));
  for (const l of L.lobbies) l.pl.forEach((k) => used.add(k));
  for (const k of Object.keys(L.bots)) if (!used.has(k)) delete L.bots[k];
  // waiting lobbies that emptied go, except one to join
  for (const lg of ['', 'q']) {
    const empty = L.lobbies.filter((l) => lgOf(l) === lg && l.st === 'wait' && !l.pl.length);
    if (empty.length > 1) { const keep = empty[empty.length - 1]; L.lobbies = L.lobbies.filter((l) => !empty.includes(l) || l === keep); }
  }
  keepOpen(L, now);
  return before !== sum();
}
