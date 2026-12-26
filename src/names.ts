// Nicknames: what a nick may contain, reserved and rude words, look-alikes (Latin «a» and Cyrillic «а» are the same picture).

/** Characters that look like a Latin letter or a digit. Applied to a lower-case NFKC string. */
const LOOK: Record<string, string> = {
  а: 'a', в: 'b', е: 'e', ё: 'e', э: '3', з: '3', к: 'k', м: 'm', н: 'h', о: 'o', р: 'p', с: 'c', т: 't', у: 'y', ў: 'y', х: 'x', б: '6', ч: '4',
  і: 'i', ї: 'i', ј: 'j', ѕ: 's', ԁ: 'd', ӏ: 'l', ғ: 'f', ԍ: 'g', ԛ: 'q', ԝ: 'w', ү: 'y', һ: 'h', ь: 'b',
  α: 'a', β: 'b', ε: 'e', η: 'n', ι: 'i', κ: 'k', ν: 'v', ο: 'o', ρ: 'p', τ: 't', υ: 'u', χ: 'x', ω: 'w', ı: 'i', ł: 'l', ø: 'o', đ: 'd', ß: 'b',
  '0': 'o', '1': 'l', '|': 'l', '!': 'l', $: 's', '@': 'a',
};

export function nickKey(n: string): string {
  return n.normalize('NFKC').toLowerCase();
}

/** What a nick looks like: the same string for «Alpha», «Аlpha» (Cyrillic А), «AIpha» (capital i) and «A1pha». */
export function skeleton(n: string): string {
  const s = n.normalize('NFKC').replace(/(?<=\S)I/g, 'l'); // a capital i inside a word reads as l
  return [...s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').normalize('NFC')].map((c) => LOOK[c] ?? c).join('');
}

/** Only the letters and digits of the look, i and l as one: for the word lists. */
const deep = (s: string) => skeleton(s).replace(/[^\p{L}\p{N}]/gu, '').replace(/i/g, 'l');

const RESERVED = new Set(['admin', 'administrator', 'админ', 'администратор', 'администрация', 'moder', 'moderator', 'модер', 'модератор', 'support', 'поддержка', 'техподдержка',
  'clutch', 'faceit', 'фейсит', 'owner', 'владелец', 'official', 'official clutch', 'system', 'система', 'staff', 'стафф', 'game reg', 'гейм рег', 'game support', 'anti cheat', 'античит', 'clutch bot', 'clutch support', 'clutch admin', 'walkerx', 'walkerx admin'].map(deep));
const STARTS = ['admin', 'админ', 'clutch admin', 'clutch support'].map(deep);
const INSIDE = ['clutch faceit', 'moderator', 'модератор'].map(deep);

/** Cyrillic reading of a nick (Latin look-alikes and leet digits turned into Cyrillic letters). */
const CYR: Record<string, string> = { a: 'а', b: 'в', c: 'с', e: 'е', h: 'н', k: 'к', m: 'м', o: 'о', p: 'р', t: 'т', x: 'х', y: 'у', u: 'и', n: 'п', i: 'і', '0': 'о', '1': 'и', '3': 'з', '4': 'ч', '6': 'б', '@': 'а', ё: 'е' };
// The roots stand at the start of a word or after a usual prefix, so «хлеба», «требую» or «Sebastian» pass.
const RUDE_RU = /(^|[^а-яі])(за|вы|на|по|у|от|до|об|про|раз|разъ|съ|въ|подъ|не|о|ни|при|пере)?(ху[йияеюл]|пизд|пезд|[её]б(ан|ат|ал|ащ|уч|уш|ну|ло|ла|ыр|и[ст]|ёт|ет|у$|у[^а-яі])|бля(д|т|$|[^а-яі])|муда(к|ч|ц|ш)|муди[лс]|п[иеі]д[оаеі]р|педик|гандон|гондон|шлюх|шалав|залуп|дроч|манд[ауе]?($|[^а-яі])|минет|долбо[её]б|долба[её]б|уеб|выбляд)|порн[оу]|(гитлер|фашист|нацист|холокост|свастик)/u;
const RUDE_EN = /(^|[^a-z])(na|po|o|za|ni)?(hu[yi]($|[^a-z]|n|l|e|a|s)|huesos|pizd|ebat|eban|ebal|eblan|blya|suk[ai]($|[^a-z])|mudak|pid[oa]r|gandon|gondon|shluh|zalup|dolboeb|dolbaeb)|fuck|fvck|nigg(er|a)|cunt|faggot|whore|bitch|porn|hitler|(^|[^a-z])(dick|penis|nazi|cock)($|[^a-z])|(^|\D)1488($|\D)/;

export function isRude(n: string): boolean {
  const low = nickKey(n).normalize('NFC');
  const glued = low.replace(/[\s._\-*'"`~|/\\]+/g, ''); // «п.и.з.д…» with dots between the letters
  const ru = (s: string) => RUDE_RU.test([...s].map((c) => CYR[c] ?? c).join(''));
  // The Cyrillic reading is only for nicks that have Cyrillic letters: «hub», «ebay» and the like stay Latin.
  const cyr = /[а-яё]/.test(low);
  return (cyr && (ru(low) || ru(glued) || RUDE_RU.test(low) || RUDE_RU.test(glued))) || RUDE_EN.test(low) || (glued.length > 3 && /(pizd|pidor|gandon|fuck|nigger|hitler)/.test(glued));
}

export function isReserved(n: string): boolean {
  const d = deep(n);
  return RESERVED.has(d) || STARTS.some((w) => d.startsWith(w)) || INSIDE.some((w) => d.includes(w));
}

/** The nick as it will be stored, or null: 2–20 characters, at least two letters or digits, nothing invisible. */
export function cleanNick(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  // zero-width, control, private and filler characters show nothing: they go away
  let n = raw.normalize('NFKC').replace(/[\p{C}\u115F\u1160\u3164\uFFA0\u2800\u034F\u17B4\u17B5\u180B-\u180F\uFE00-\uFE0F]|[\u{E0100}-\u{E01EF}]/gu, '');
  if ((n.match(/\p{M}/gu) || []).length > 2) n = n.replace(/\p{M}/gu, ''); // letters buried under signs
  n = n.replace(/\s+/g, ' ').trim();
  const len = [...n].length;
  if (len < 2 || len > 20) return null;
  if (/[<>]/.test(n)) return null;
  if ((n.match(/[\p{L}\p{N}]/gu) || []).length < 2) return null;
  return n;
}

/** Why a clean nick can't be taken by a player ('' = it can). The staff may set any nick. */
export function nickProblem(n: string): '' | 'nick_tag' | 'nick_reserved' | 'nick_rude' {
  if (/[[\]【】〔〕〖〗⟦⟧「」『』]/.test(n)) return 'nick_tag'; // looks like a clan tag
  if (isReserved(n)) return 'nick_reserved';
  if (isRude(n)) return 'nick_rude';
  return '';
}
