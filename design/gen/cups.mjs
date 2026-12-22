// Trophy variants drawn as vectors (no AI picture): 4 styles × 4 tiers → svg strings.
export const PAL = {
  c: { hi: '#F4F6FA', lt: '#D3D9E2', md: '#A3ACB9', dk: '#646C79', dp: '#2E333B', gl: '#C9D2DE' },
  r: { hi: '#D8EBFF', lt: '#8DBEFF', md: '#4A8CFF', dk: '#2257C9', dp: '#0E2A66', gl: '#4A8CFF' },
  e: { hi: '#F2E3FF', lt: '#C99BFF', md: '#A35CFF', dk: '#6A2BC7', dp: '#33115E', gl: '#A35CFF' },
  l: { hi: '#FFF4C4', lt: '#FFD466', md: '#FFB020', dk: '#C27508', dp: '#5E3302', gl: '#FFB020' },
};
const star = (cx, cy, r, ri = r * 0.45) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? ri : r; d += (i ? 'L' : 'M') + (cx + q * Math.cos(a)).toFixed(2) + ' ' + (cy + q * Math.sin(a)).toFixed(2); } return d + 'Z'; };
const leaf = (x, y, ang, len, w, mir) => { const a = ang * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); const P = (u, v) => [x + (u * c - v * s) * (mir ? -1 : 1), y + (u * s + v * c)].map((n) => n.toFixed(2)).join(' ');
  return `M${P(0, 0)} Q${P(len * 0.5, -w)} ${P(len, 0)} Q${P(len * 0.5, w)} ${P(0, 0)}Z`; };
// laurel branch on the left (mir: the right one): a stem from the base up the side, almond leaves on it
const Q = (t, a, c, b) => (1 - t) * (1 - t) * a + 2 * (1 - t) * t * c + t * t * b;
const QD = (t, a, c, b) => 2 * (1 - t) * (c - a) + 2 * t * (b - c);
const ST = { a: [43, 74], c: [21, 72], b: [21, 46] };
const leafAt = (t, mir, len, w, side) => {
  let x = Q(t, ST.a[0], ST.c[0], ST.b[0]), y = Q(t, ST.a[1], ST.c[1], ST.b[1]);
  let dx = QD(t, ST.a[0], ST.c[0], ST.b[0]), dy = QD(t, ST.a[1], ST.c[1], ST.b[1]);
  const n = Math.hypot(dx, dy); dx /= n; dy /= n;
  const rot = side * 42 * Math.PI / 180; let ux = dx * Math.cos(rot) - dy * Math.sin(rot), uy = dx * Math.sin(rot) + dy * Math.cos(rot);
  if (mir) { x = 100 - x; ux = -ux; }
  const vx = -uy, vy = ux, P = (u, v) => (x + u * ux + v * vx).toFixed(2) + ' ' + (y + u * uy + v * vy).toFixed(2);
  return { d: `M${P(0, 0)} Q${P(len * 0.45, -w)} ${P(len, 0)} Q${P(len * 0.45, w)} ${P(0, 0)}Z`, k: `M${P(0, 0)} L${P(len * 0.42, -w * 0.85)} L${P(len, 0)} L${P(len * 0.42, w * 0.85)}Z` };
};
const stem = (mir) => { const f = (p) => mir ? [100 - p[0], p[1]] : p; const [a, c, b] = [ST.a, ST.c, ST.b].map(f); return `M${a[0]} ${a[1]} Q${c[0]} ${c[1]} ${b[0]} ${b[1]}`; };
// outer leaves (side -1 = away from the cup), a few inner ones, one at the tip
const LEAVES = [[0.12, 12, 4.4, -1], [0.38, 12.5, 4.6, -1], [0.64, 12, 4.4, -1], [0.88, 11, 4, -1], [0.27, 9, 3.4, 1], [0.53, 9, 3.4, 1], [0.78, 8.5, 3.2, 1], [1, 10, 3.6, 0]];
const laurelL = (mir, kite) => LEAVES.map(([t, l, w, sd]) => leafAt(t, mir, l, w, sd)).map((L) => kite ? L.k : L.d);
const laurel = (mir) => laurelL(mir, false).join('');
// A — flat game icon: two-tone split shading, crisp dark outline
function flat(P) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
<g stroke="${P.dp}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
<path d="M29 25 H17 C17 37 22 44 31 47" fill="none" stroke-width="7"/><path d="M71 25 H83 C83 37 78 44 69 47" fill="none" stroke-width="7"/>
<path d="M29 25 H17 C17 37 22 44 31 47" fill="none" stroke="${P.md}" stroke-width="2.6"/><path d="M71 25 H83 C83 37 78 44 69 47" fill="none" stroke="${P.dk}" stroke-width="2.6"/>
<path d="${stem(false)}" fill="none" stroke-width="4.2"/><path d="${stem(true)}" fill="none" stroke-width="4.2"/><path d="${laurel(false)}" fill="${P.md}" stroke-width="1.5"/><path d="${laurel(true)}" fill="${P.dk}" stroke-width="1.5"/>
<path d="M27 18 H73 V30 C73 47 63 57 50 59 C37 57 27 47 27 30 Z" fill="${P.md}"/>
<path d="M50 18 H73 V30 C73 47 63 57 50 59 Z" fill="${P.dk}" stroke="none"/>
<path d="M27 18 H73 V30 C73 47 63 57 50 59 C37 57 27 47 27 30 Z" fill="none"/>
<rect x="24" y="13" width="52" height="7" rx="2" fill="${P.lt}"/>
<path d="M45 59 H55 L54 68 H46 Z" fill="${P.dk}"/>
<rect x="38" y="68" width="24" height="6" rx="1.5" fill="${P.md}"/>
<path d="M32 74 H68 L72 86 H28 Z" fill="${P.dk}"/>
<path d="M32 74 H50 V86 H28 Z" fill="${P.md}" stroke="none"/><path d="M32 74 H68 L72 86 H28 Z" fill="none"/>
<path d="${star(50, 35, 9.5)}" fill="${P.hi}" stroke-width="2.2"/>
</g><rect x="27" y="15" width="20" height="2.2" rx="1" fill="#FFFFFF" opacity="0.55"/><path d="M31 23 C31 37 36 47 42 52" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity="0.35"/>
<rect x="45" y="78" width="10" height="4" rx="1" fill="${P.hi}" opacity="0.9"/></svg>`;
}

// B — faceted: the cup cut into flat facets, like the crystal level banners
function facet(P) {
  const f = (d, c) => `<path d="${d}" fill="${c}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><g stroke-linejoin="round">
<path d="M28 24 L16 24 L18 36 L24 43 L32 47" fill="none" stroke="${P.dp}" stroke-width="8"/><path d="M72 24 L84 24 L82 36 L76 43 L68 47" fill="none" stroke="${P.dp}" stroke-width="8"/>
<path d="M28 24 L16 24 L18 36 L24 43 L32 47" fill="none" stroke="${P.lt}" stroke-width="3.2"/><path d="M72 24 L84 24 L82 36 L76 43 L68 47" fill="none" stroke="${P.dk}" stroke-width="3.2"/>
<path d="${stem(false)}" fill="none" stroke="${P.dp}" stroke-width="3.6"/><path d="${stem(true)}" fill="none" stroke="${P.dp}" stroke-width="3.6"/><g stroke="${P.dp}" stroke-width="1.3">${laurelL(false, true).map((d, i) => f(d, i % 2 ? P.lt : P.md)).join('')}${laurelL(true, true).map((d, i) => f(d, i % 2 ? P.md : P.dk)).join('')}</g>
<path d="M26 18 L74 18 L72 34 L62 50 L50 58 L38 50 L28 34 Z" fill="${P.dp}" stroke="${P.dp}" stroke-width="4"/>
${f('M26 18 L40 18 L36 34 L28 34 Z', P.lt)}${f('M40 18 L50 18 L50 30 L36 34 Z', P.hi)}${f('M50 18 L62 18 L64 34 L50 30 Z', P.md)}${f('M62 18 L74 18 L72 34 L64 34 Z', P.dk)}
${f('M28 34 L36 34 L44 50 L38 50 Z', P.md)}${f('M36 34 L50 30 L50 46 L44 50 Z', P.lt)}${f('M50 30 L64 34 L56 50 L50 46 Z', P.dk)}${f('M64 34 L72 34 L62 50 L56 50 Z', P.dp)}
${f('M38 50 L44 50 L50 58 Z', P.dk)}${f('M44 50 L50 46 L56 50 L50 58 Z', P.md)}${f('M56 50 L62 50 L50 58 Z', P.dp)}
<path d="M24 13 L76 13 L74 19 L26 19 Z" fill="${P.hi}" stroke="${P.dp}" stroke-width="2.4"/>
<path d="M46 58 L54 58 L53 67 L47 67 Z" fill="${P.dk}" stroke="${P.dp}" stroke-width="2.4"/>
<path d="M36 67 L64 67 L66 73 L34 73 Z" fill="${P.md}" stroke="${P.dp}" stroke-width="2.4"/>
<path d="M32 73 L68 73 L72 87 L28 87 Z" fill="${P.dp}" stroke="${P.dp}" stroke-width="2.4"/>
${f('M33 74.5 L50 74.5 L50 85.5 L30 85.5 Z', P.md)}${f('M50 74.5 L67 74.5 L70 85.5 L50 85.5 Z', P.dk)}${f('M46 78 L54 78 L50 82.5 Z', P.hi)}
<path d="${star(50, 32, 8.5)}" fill="${P.hi}" stroke="${P.dp}" stroke-width="2"/></g></svg>`;
}

// C — hexagon badge like the level badges, a flat cup inside
function hexb(P) {
  const hx = (r) => { let d = ''; for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; d += (i ? 'L' : 'M') + (50 + r * Math.cos(a)).toFixed(2) + ' ' + (50 + r * Math.sin(a)).toFixed(2); } return d + 'Z'; };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
<path d="${hx(46)}" fill="${P.dp}"/><path d="${hx(42)}" fill="${P.md}"/><path d="${hx(42)}" fill="${P.dk}" clip-path="inset(0 0 0 50%)"/>
<path d="M50 8 L86.4 29 L86.4 71 L50 92 Z" fill="${P.dk}"/><path d="M50 8 L13.6 29 L13.6 71 L50 92 Z" fill="${P.md}"/>
<path d="${hx(34)}" fill="#0E0F12"/><path d="${hx(34)}" fill="none" stroke="${P.hi}" stroke-opacity="0.35" stroke-width="1.2"/>
<g fill="${P.lt}" stroke="none">
<path d="M35 31 H65 V38 C65 49 59 55 50 56 C41 55 35 49 35 38 Z"/><path d="M50 31 H65 V38 C65 49 59 55 50 56 Z" fill="${P.md}"/>
<path d="M35 34 H28 C28 42 32 46 38 48" fill="none" stroke="${P.lt}" stroke-width="3"/><path d="M65 34 H72 C72 42 68 46 62 48" fill="none" stroke="${P.md}" stroke-width="3"/>
<rect x="33" y="28" width="34" height="4.5" rx="1.2" fill="${P.hi}"/>
<path d="M47 56 H53 V62 H47 Z" fill="${P.md}"/><path d="M39 62 H61 L63 69 H37 Z" fill="${P.lt}"/><path d="M50 62 H61 L63 69 H50 Z" fill="${P.md}"/>
<path d="${star(50, 41, 5.5)}" fill="#0E0F12"/></g>
<path d="M50 6 L88 28" stroke="#FFFFFF" stroke-opacity="0.25" stroke-width="1.5"/></svg>`;
}

// D — clean line icon, the app's own icon style, a soft coloured glow
function line(P) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><g fill="none" stroke="${P.md}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
<path d="M30 20 H70 V32 C70 46 61 55 50 56 C39 55 30 46 30 32 Z" fill="${P.md}" fill-opacity="0.14"/>
<path d="M30 25 H19 C19 37 24 43 32 45"/><path d="M70 25 H81 C81 37 76 43 68 45"/>
<path d="M50 56 V68"/><path d="M38 80 H62 M42 68 H58 L62 80"/><path d="M42 68 L38 80"/>
<path d="${star(50, 34, 8)}" fill="${P.md}" stroke-width="2.5"/></g></svg>`;
}
function metal(P, id) {
  const g = (n, a, b, c) => `<linearGradient id="${id}${n}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${a}"/><stop offset="0.5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
  const L = laurelL(false, false), R = laurelL(true, false);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs>${g('b', P.lt, P.md, P.dk)}${g('r', P.hi, P.lt, P.md)}${g('s', P.md, P.lt, P.dk)}
<linearGradient id="${id}v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.28"/></linearGradient></defs>
<g stroke="${P.dp}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
<path d="${stem(false)}" fill="none" stroke-width="4.2"/><path d="${stem(true)}" fill="none" stroke-width="4.2"/><path d="${stem(false)}" fill="none" stroke="${P.md}" stroke-width="1.6"/><path d="${stem(true)}" fill="none" stroke="${P.dk}" stroke-width="1.6"/><g stroke-width="1.5">${L.map((d, i) => `<path d="${d}" fill="${i % 2 ? P.md : P.lt}"/>`).join('')}${R.map((d, i) => `<path d="${d}" fill="${i % 2 ? P.dk : P.md}"/>`).join('')}</g>
<path d="M30 24 H18 C18 37 23 44 32 47" fill="none" stroke-width="7.5"/><path d="M70 24 H82 C82 37 77 44 68 47" fill="none" stroke-width="7.5"/>
<path d="M30 24 H18 C18 37 23 44 32 47" fill="none" stroke="${P.lt}" stroke-width="3"/><path d="M70 24 H82 C82 37 77 44 68 47" fill="none" stroke="${P.md}" stroke-width="3"/>
<path d="M27 18 H73 V30 C73 47 63 57 50 59 C37 57 27 47 27 30 Z" fill="url(#${id}b)"/>
<path d="M27 18 H73 V30 C73 47 63 57 50 59 C37 57 27 47 27 30 Z" fill="url(#${id}v)" stroke="none"/>
<rect x="24" y="13" width="52" height="7" rx="2.2" fill="url(#${id}r)"/>
<path d="M45.5 59 H54.5 L53.5 67 H46.5 Z" fill="url(#${id}s)"/>
<rect x="37" y="67" width="26" height="6" rx="1.6" fill="url(#${id}b)"/>
<path d="M31 73 H69 L73 87 H27 Z" fill="url(#${id}s)"/>
<path d="${star(50, 35, 9.6)}" fill="${P.hi}" stroke-width="2.1"/>
<path d="M50 76 L54 80 L50 84 L46 80 Z" fill="${P.hi}" stroke-width="1.6"/></g>
<path d="M27.5 15.5 H52" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="1.6" stroke-linecap="round"/>
<path d="M31.5 24 C31.5 37 36 46.5 42.5 52" fill="none" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="2.4" stroke-linecap="round"/>
<path d="M33 75.5 H48" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="1.4" stroke-linecap="round"/></svg>`;
}
export const STYLES = { metal, flat, facet, hexb, line };
