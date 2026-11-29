/**
 * Generative cover art.
 *
 * coverSvg({ category, seed }) composes a unique, on-brand illustration from the kit:
 * a category object on a soft disc, a dotted ring, a few leaves and exactly one sun dot.
 * The result depends only on the seed (use the article slug), so a page always gets
 * the same cover and thousands of pages each get their own.
 *
 * The same function will draw Open Graph images at build time (phase 3).
 */
import { piece, smallLeaf, LIGHT, DARK, PIECE_HALF_WIDTH, type Palette } from './kit';
import { categoryById, fallbackCategory, type CoverPiece } from '@/config/categories';

/* Deterministic random numbers from a string. */
function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function mulberry32(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Ground = 'cream' | 'tint' | 'sun' | 'forest';

const GROUNDS: Record<Ground, { fill: string; disc: string[]; palette: Palette }> = {
  cream: { fill: '#FBF6EC', disc: ['#FFFFFF', '#E3EFE6'], palette: LIGHT },
  tint: { fill: '#E3EFE6', disc: ['#FFFFFF', '#FBF6EC'], palette: LIGHT },
  sun: { fill: '#FCEBD3', disc: ['#FFFFFF', '#FBF6EC'], palette: LIGHT },
  forest: { fill: 'url(#GRAD)', disc: ['rgba(255,255,255,0.07)'], palette: DARK },
};

export interface CoverOptions {
  /** Category id from src/config/categories.ts. */
  category: string;
  /** Any stable string. Use the page slug. */
  seed: string;
  width?: number;
  height?: number;
  /** Float the leaves. Leave off for lists of covers. */
  animate?: boolean;
  /** Keep the art to the right, leaving room for a title on the left (Open Graph images). */
  align?: 'auto' | 'right';
  /** Unique prefix for gradient ids when several covers share a page. */
  idPrefix?: string;
  /** Where the main object sits, as a share of the width (0 to 1). Overrides the seeded position. */
  centerX?: number;
  /** Shrinks or grows the whole composition. 1 is the default size. */
  scale?: number;
}

export interface Cover {
  /** Inner SVG markup. */
  markup: string;
  viewBox: string;
  ground: Ground;
}

export function cover(o: CoverOptions): Cover {
  const W = o.width ?? 1200;
  const H = o.height ?? 630;
  const cat = categoryById.get(o.category) ?? fallbackCategory;
  const rand = mulberry32(hash(`${o.seed}|${cat.id}`));
  const pick = <T>(list: T[]): T => list[Math.floor(rand() * list.length)]!;
  const range = (a: number, b: number) => a + rand() * (b - a);

  // Ground: mostly cream and tint; forest is the rare one.
  const g = rand();
  const ground: Ground = g < 0.38 ? 'cream' : g < 0.72 ? 'tint' : g < 0.86 ? 'sun' : 'forest';
  const G = GROUNDS[ground];
  const p = G.palette;
  const gid = `${o.idPrefix ?? 'cv'}-${hash(o.seed).toString(36)}`;

  // Main object.
  const main: CoverPiece = pick(cat.cover);
  const slot = o.align === 'right' ? 2 : Math.floor(rand() * 3);
  const k = o.scale ?? 1;
  const mx = (o.centerX !== undefined ? W * o.centerX : [W * 0.36, W * 0.5, W * 0.64][slot]!) + range(-30, 30) * k;
  const my = H * 0.5 + range(-10, 14);
  const scale = (H / 630) * range(2.85, 3.2) * k;

  // Disc and ring.
  const discR = (H / 630) * range(205, 240) * k;
  const discX = mx + range(-26, 26);
  const discY = my + range(-18, 18);
  const discFill = pick(G.disc);
  const ringR = discR + range(24, 46);
  let out = '';

  if (ground === 'forest') {
    out += `<defs><radialGradient id="${gid}" cx="30%" cy="22%" r="90%"><stop offset="0" stop-color="#1F6B43"/><stop offset="1" stop-color="#0F3A24"/></radialGradient></defs>`;
  }
  out += `<rect width="${W}" height="${H}" fill="${G.fill.replace('GRAD', gid)}"/>`;

  // A second, smaller disc on the far side.
  const pinned = o.centerX !== undefined;
  const side = slot === 0 ? 1 : slot === 2 ? -1 : rand() < 0.5 ? -1 : 1;
  if (rand() < 0.62 && !pinned) {
    const r2 = (H / 630) * range(70, 120);
    const second = G.disc.length > 1 ? G.disc.find((c) => c !== discFill)! : discFill;
    out += `<circle cx="${(mx + side * range(360, 470)).toFixed(1)}" cy="${(my + range(-150, 150)).toFixed(1)}" r="${r2.toFixed(1)}" fill="${second}"/>`;
  }
  out += `<circle cx="${discX.toFixed(1)}" cy="${discY.toFixed(1)}" r="${discR.toFixed(1)}" fill="${discFill}"/>`;
  out += `<circle cx="${discX.toFixed(1)}" cy="${discY.toFixed(1)}" r="${ringR.toFixed(1)}" fill="none" stroke="${p.ring}" stroke-opacity="${p.ringOpacity}" stroke-width="3" stroke-dasharray="3 17" stroke-linecap="round"/>`;

  // Companion object, smaller and lower, beside the main one.
  const place = (cp: CoverPiece, x: number, y: number, s: number) =>
    `<g transform="translate(${(x - 100 * s).toFixed(1)} ${(y - 104 * s).toFixed(1)}) scale(${s.toFixed(3)})">${piece(cp.piece, p, { icon: cp.icon, label: cp.label, fill: cp.fill, plain: true })}</g>`;
  const hasCompanion = rand() < 0.7 && !pinned;
  if (hasCompanion) {
    const companion = pick(cat.sides.filter((s) => s.piece !== main.piece));
    const s2 = scale * range(0.56, 0.66);
    const gap = PIECE_HALF_WIDTH[main.piece] * scale + PIECE_HALF_WIDTH[companion.piece] * s2 + range(30, 58) * (H / 630);
    out += place(companion, mx + side * gap, my + 104 * (scale - s2) * 0.5, s2);
  }
  out += place(main, mx, my, scale);

  // Leaves, two small dots and exactly one sun dot, spread around the ring.
  // Nothing lands on the companion: angles near it are pushed aside.
  const companionAngle = side > 0 ? 0.28 : Math.PI - 0.28;
  const clear = (a: number): number => {
    if (!hasCompanion) return a;
    let d = ((a - companionAngle + Math.PI) % (Math.PI * 2)) - Math.PI;
    if (d < -Math.PI) d += Math.PI * 2;
    return Math.abs(d) < 0.62 ? companionAngle + (d < 0 ? -0.62 : 0.62) + d * 0.2 : a;
  };
  const count = 4 + Math.floor(rand() * 3);
  const start = range(0, Math.PI * 2);
  const dark = p === DARK;
  for (let i = 0; i < count; i++) {
    const a = clear(start + (i / count) * Math.PI * 2 + range(-0.25, 0.25));
    const r = ringR + range(-30, 26);
    const x = discX + Math.cos(a) * r;
    const y = discY + Math.sin(a) * r * 0.94;
    out += smallLeaf(p, +x.toFixed(1), +y.toFixed(1), +range(2.6, 4.4).toFixed(2), Math.round(range(-60, 100)), {
      animate: o.animate,
      delay: +(i * 0.7).toFixed(1),
      color: i % 2 ? p.line : p.leaf,
      opacity: dark ? (i % 2 ? 0.4 : 0.55) : 1,
    });
  }
  const sunA = clear(start + Math.PI / count + range(-0.2, 0.2));
  out += `<circle cx="${(discX + Math.cos(sunA) * ringR).toFixed(1)}" cy="${(discY + Math.sin(sunA) * ringR).toFixed(1)}" r="${range(13, 18).toFixed(1)}" fill="${p.sun}"/>`;
  for (let i = 0; i < 2; i++) {
    const a = clear(sunA + Math.PI * (0.7 + i * 0.55) + range(-0.2, 0.2));
    out += `<circle cx="${(discX + Math.cos(a) * (ringR + range(-8, 24))).toFixed(1)}" cy="${(discY + Math.sin(a) * ringR).toFixed(1)}" r="${range(5, 8).toFixed(1)}" fill="${p.line}"/>`;
  }

  return { markup: out, viewBox: `0 0 ${W} ${H}`, ground };
}

/** A complete standalone SVG document, for files and Open Graph rendering. */
export function coverSvg(o: CoverOptions): string {
  const c = cover(o);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${c.viewBox}" width="${o.width ?? 1200}" height="${o.height ?? 630}">${c.markup}</svg>`;
}
