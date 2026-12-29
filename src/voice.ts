// Team voice channels in the project's Discord for matches of the Qual League.
// The Hub asks Discord's HTTP API when a room opens: a category «Матч #N» with two voice channels, CT and T (the owner's
// wish of 29.12), each hidden from everybody but its team, and an invite per team. Everything goes after the match. The
// invite itself gives the role, also to somebody who is already on the server, and the role opens the channel, so no
// Discord account has to be linked to a profile.
import { em } from './botui';
import { P, dc, type DcFail, type DcServer } from './discord';

/** The channels are called CT and T; the app and the bot's message name the team the way the game does. */
export const SIDE = { A: 'CT', B: 'T' } as const;
const TEAM = { A: 'Спецназ', B: 'Террористы' } as const;
export type Side = keyof typeof SIDE;
/** hid = only the team sees its channel (role by the invite), open = everybody on the server sees it, off = no voice. */
export type VoiceMode = 'hid' | 'open' | 'off';
export const VOICE = {
  seats: 5, uses: 10, invSec: 4 * 3600,
  keep: 15 * 60_000, // a voice goes 15 minutes after the match is over
  test: 10 * 60_000,
  back: [2_000, 4_000, 8_000, 15_000, 30_000, 60_000, 90_000], // pauses between the tries when Discord does not answer
  killTries: 30,
};

export interface VoiceTeam { n: number; role?: string; ch?: string; url?: string }
export interface VoiceData { mode: 'hid' | 'open'; cat?: string; A?: VoiceTeam; B?: VoiceTeam; test?: number }
const SIDES: Side[] = ['A', 'B'];

/** Makes what the match still lacks; `save` is called after every step, so a retry goes on where it stopped. null = everything is there. */
export async function makeVoice(token: string, srv: DcServer, no: number, d: VoiceData, save: () => void): Promise<DcFail | null> {
  const title = d.test ? 'Проверка войса' : `Матч #${no}`, why = 'Clutch: ' + title, all = `/guilds/${srv.guild}/channels`;
  // the first version kept one category for all matches
  if (srv.cat) { const r = await dc(token, 'DELETE', '/channels/' + srv.cat, undefined, 'Clutch: у каждого матча своя категория'); if (r.ok || r.err === 'gone') { srv.cat = undefined; save(); } }
  // 1. a role per team; Discord's daily limit of new roles = open channels for this match
  for (const s of SIDES) {
    const t = d[s];
    if (!t || t.role || d.mode !== 'hid' || d.cat) continue;
    const r = await dc<{ id: string }>(token, 'POST', `/guilds/${srv.guild}/roles`, { name: `${title} ${SIDE[s]}`, permissions: '0', hoist: false, mentionable: false }, why);
    if (r.ok) { t.role = String(r.data.id); save(); }
    else if (r.err === 'rate' && (r.wait ?? 0) > 60_000) { d.mode = 'open'; save(); }
    else return r;
  }
  const hid = d.mode === 'hid', deny = { id: srv.guild, type: 0, deny: String(P.view | P.connect) }, me = { id: srv.bot, type: 1, allow: String(P.view | P.connect | P.invite) }; // or the bot itself could not make the invite
  const open = (role: string) => ({ id: role, type: 0, allow: String(P.view | P.connect | P.speak | P.vad | P.stream) });
  // 2. the match's own category
  if (!d.cat) {
    const r = await dc<{ id: string }>(token, 'POST', all, { name: title, type: 4, ...(hid ? { permission_overwrites: [deny, ...SIDES.filter((s) => d[s]?.role).map((s) => ({ id: d[s]!.role!, type: 0, allow: String(P.view) })), me] } : {}) }, why);
    if (!r.ok) return r;
    d.cat = String(r.data.id); save();
  }
  // 3. the channels and their links
  for (const s of SIDES) {
    const t = d[s];
    if (!t || t.url) continue;
    if (!t.ch) {
      const r = await dc<{ id: string }>(token, 'POST', all, { name: SIDE[s], type: 2, user_limit: VOICE.seats, parent_id: d.cat, ...(hid && t.role ? { permission_overwrites: [deny, open(t.role), me] } : {}) }, why);
      if (!r.ok) { if (r.err === 'parent') { d.cat = undefined; save(); return { ok: false, err: 'net' }; } return r; } // deleted by hand: a new one at the next try
      t.ch = String(r.data.id); save();
    }
    const r = await dc<{ code: string }>(token, 'POST', `/channels/${t.ch}/invites`, { max_age: VOICE.invSec, max_uses: VOICE.uses, unique: true, ...(hid && t.role ? { role_ids: [t.role] } : {}) }, why);
    if (!r.ok) { if (r.err === 'gone') { t.ch = undefined; save(); } return r; }
    t.url = 'https://discord.gg/' + r.data.code; save();
  }
  return null;
}

/** Takes the channels, the category and the roles down; what is gone already counts as done. */
export async function dropVoice(token: string, srv: DcServer | null, d: VoiceData, save: () => void): Promise<DcFail | null> {
  const del = async (path: string, done: () => void) => { const r = await dc(token, 'DELETE', path); if (!r.ok && r.err !== 'gone') return r; done(); save(); return null; };
  for (const s of SIDES) { const t = d[s]; if (t?.ch) { const e = await del('/channels/' + t.ch, () => { t.ch = t.url = undefined; }); if (e) return e; } }
  if (d.cat) { const e = await del('/channels/' + d.cat, () => { d.cat = undefined; }); if (e) return e; }
  for (const s of SIDES) { const t = d[s]; if (t?.role && srv) { const e = await del(`/guilds/${srv.guild}/roles/${t.role}`, () => { t.role = undefined; }); if (e) return e; } }
  return null;
}

/** The bot's message with the link of one's own team. */
export function voiceText(no: number, side: Side): string {
  return `<blockquote>${em('support')} <b>ВОЙС КОМАНДЫ · МАТЧ #${no}</b></blockquote>\n` +
    `Войс <b>${SIDE[side]}</b> для команды «${TEAM[side]}» готов в нашем Discord. Заходи, пока собирается лобби.\n\n` +
    `Ссылка только для твоей команды, не кидай её соперникам.`;
}
