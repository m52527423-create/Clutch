// Gradient nick colours (paid, see shop.ts). The same list feeds the app (tools/build_web.py → generator).
import NC from './nickcolors.json';

export interface NickColor { id: string; name: string; c: string[] }
export const NICK_COLORS = NC as NickColor[];
export const ncById = (id: unknown): NickColor | undefined => NICK_COLORS.find((x) => x.id === id);

/** CSS gradient of a colour (the first colour repeats at the end, so the moving gradient loops). */
export function ncGradient(id: unknown): string | null {
  const n = ncById(id);
  return n ? `linear-gradient(90deg, ${[...n.c, n.c[0]].join(', ')})` : null;
}
