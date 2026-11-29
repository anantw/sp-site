/**
 * The Sopiva illustration kit.
 *
 * One style: 2.5px rounded strokes, soft fills, a white label with rounded corners that
 * carries a category icon. Every piece is drawn in a 200 x 200 box, centred near (100, 104),
 * so pieces can be swapped freely and composed by CoverArt.
 *
 * Pieces return SVG markup as strings so the same drawings work in Astro components,
 * in generated covers and in Open Graph images built at build time.
 */
import { ICONS, type IconName } from './icons';

export interface Palette {
  /** Stroke colour. */
  line: string;
  /** Soft body fill. */
  soft: string;
  /** Labels, lids, paper. */
  paper: string;
  /** Icon drawn on a label. */
  icon: string;
  /** Disc behind an object. */
  disc: string;
  /** Dotted ring. */
  ring: string;
  ringOpacity: number;
  /** Small leaves. */
  leaf: string;
  leafOpacity: number;
  /** Contents, such as what is in a measuring cup. */
  content: string;
  contentOpacity: number;
  /** The single accent. */
  sun: string;
}

/** Forest lines for cream, white and tint grounds. */
export const LIGHT: Palette = {
  line: '#14482E',
  soft: '#E3EFE6',
  paper: '#FFFFFF',
  icon: '#14482E',
  disc: '#FFFFFF',
  ring: '#14482E',
  ringOpacity: 0.38,
  leaf: '#1E7A3C',
  leafOpacity: 1,
  content: '#1E7A3C',
  contentOpacity: 0.26,
  sun: '#F2A33A',
};

/** Cream lines for forest grounds. Matches the app's result header art. */
export const DARK: Palette = {
  line: '#FBF6EC',
  soft: 'rgba(255,255,255,0.16)',
  paper: 'rgba(255,255,255,0.95)',
  icon: '#14482E',
  disc: 'rgba(255,255,255,0.07)',
  ring: '#FFFFFF',
  ringOpacity: 0.3,
  leaf: '#FFFFFF',
  leafOpacity: 0.5,
  content: '#FFFFFF',
  contentOpacity: 0.42,
  sun: '#F2A33A',
};

export interface PieceOptions {
  /** Category icon shown on the label of a pack. */
  icon?: IconName;
  /** Text on a measuring cup: "¼", "½" or "1". */
  label?: string;
  /** How full a cup or glass is, 0 to 1. */
  fill?: number;
  /** Adds the kit-scan class to the scan line of the barcode. */
  animate?: boolean;
  /** Draw without the sun accent (for example, the barcode's scan line), when the view already has its one sun dot. */
  plain?: boolean;
}

const sw = 2.5;
const st = (p: Palette, fill = 'none', width = sw) =>
  `fill="${fill}" stroke="${p.line}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"`;

/** A white label with rounded corners and an optional category icon. */
function label(p: Palette, x: number, y: number, size: number, r: number, icon?: IconName): string {
  const pad = size >= 46 ? 7 : 6;
  const scale = (size - pad * 2) / 24;
  const glyph = icon
    ? `<g transform="translate(${x + pad} ${y + pad}) scale(${scale.toFixed(4)})" fill="none" stroke="${p.icon}" stroke-width="${(2.2 / scale).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round">${ICONS[icon]}</g>`
    : `<path d="M${x + 11} ${y + size * 0.4}h${size - 22}M${x + 11} ${y + size * 0.62}h${(size - 22) * 0.6}" fill="none" stroke="${p.icon}" stroke-width="2.5" stroke-linecap="round" opacity="0.55"/>`;
  return `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="${r}" fill="${p.paper}"/>${glyph}`;
}

type Piece = (p: Palette, o: PieceOptions) => string;

/* ---------- Packs ---------- */

const bag: Piece = (p, o) =>
  `<g transform="rotate(-7 100 106)">` +
  `<rect x="62" y="48" width="76" height="14" rx="5" ${st(p, p.paper)}/>` +
  `<path d="M66 62h68v84a12 12 0 0 1-12 12H78a12 12 0 0 1-12-12z" ${st(p, p.soft)}/>` +
  label(p, 76, 86, 48, 12, o.icon) +
  `</g>`;

const bottle: Piece = (p, o) =>
  `<g transform="rotate(6 100 104)">` +
  `<rect x="89" y="34" width="22" height="13" rx="4" ${st(p, p.paper)}/>` +
  `<path d="M91 47h18v12c0 9 13 12 13 27v60a11 11 0 0 1-11 11H89a11 11 0 0 1-11-11V86c0-15 13-18 13-27z" ${st(p, p.soft)}/>` +
  label(p, 80, 96, 40, 10, o.icon) +
  `</g>`;

const box: Piece = (p, o) =>
  `<g transform="rotate(5 100 104)">` +
  `<path d="M124 52l11 7v86l-11 7z" ${st(p, p.paper)}/>` +
  `<rect x="60" y="46" width="64" height="112" rx="7" ${st(p, p.soft)}/>` +
  `<path d="M60 62h64" ${st(p)}/>` +
  label(p, 70, 84, 44, 11, o.icon) +
  `</g>`;

const can: Piece = (p, o) =>
  `<g transform="rotate(-4 100 104)">` +
  `<path d="M70 60v86c0 6.600 13.400 12 30 12s30-5.400 30-12V60z" ${st(p, p.soft)}/>` +
  `<ellipse cx="100" cy="60" rx="30" ry="10" ${st(p, p.paper)}/>` +
  `<ellipse cx="100" cy="59.500" rx="8" ry="2.600" ${st(p)}/>` +
  label(p, 78, 88, 44, 11, o.icon) +
  `</g>`;

const jar: Piece = (p, o) =>
  `<g transform="rotate(5 100 104)">` +
  `<rect x="72" y="44" width="56" height="16" rx="5" ${st(p, p.paper)}/>` +
  `<path d="M76 60h48v4a10 10 0 0 0 6 9v73a12 12 0 0 1-12 12H82a12 12 0 0 1-12-12V73a10 10 0 0 0 6-9z" ${st(p, p.soft)}/>` +
  label(p, 78, 90, 44, 11, o.icon) +
  `</g>`;

const carton: Piece = (p, o) =>
  `<g transform="rotate(-5 100 106)">` +
  `<rect x="82" y="40" width="36" height="9" rx="3" ${st(p, p.paper)}/>` +
  `<path d="M68 76l14-27h36l14 27z" ${st(p, p.paper)}/>` +
  `<path d="M68 76h64v74a8 8 0 0 1-8 8H76a8 8 0 0 1-8-8z" ${st(p, p.soft)}/>` +
  label(p, 78, 94, 44, 11, o.icon) +
  `</g>`;

/* ---------- Kitchen ---------- */

const bowl: Piece = (p) =>
  `<path d="M62 96a12 12 0 0 1 24 0zM84 96a16 16 0 0 1 32 0zM114 96a12 12 0 0 1 24 0z" ${st(p, p.paper)}/>` +
  `<path d="M46 96h108a54 54 0 0 1-108 0z" ${st(p, p.soft)}/>` +
  `<path d="M80 153h40" ${st(p)}/>`;

const plate: Piece = (p) =>
  `<circle cx="100" cy="104" r="58" ${st(p, p.paper)}/>` + `<circle cx="100" cy="104" r="40" ${st(p, p.soft)}/>`;

const cup: Piece = (p, o) => {
  const f = Math.max(0, Math.min(1, o.fill ?? 0));
  let content = '';
  if (f > 0) {
    const y = 148 - f * 60;
    const inset = ((y - 80) * 6) / 62;
    content =
      `<path d="M${(56 + inset).toFixed(1)} ${y.toFixed(1)}H${(132 - inset).toFixed(1)}L126 142a10 10 0 0 1-10 9H72a10 10 0 0 1-10-9z" fill="${p.content}" fill-opacity="${p.contentOpacity}"/>` +
      `<path d="M${(56 + inset).toFixed(1)} ${y.toFixed(1)}H${(132 - inset).toFixed(1)}" ${st(p)}/>`;
  }
  const text = o.label
    ? `<text x="94" y="${f > 0.55 ? 134 : 128}" text-anchor="middle" font-family="Outfit, 'Avenir Next', system-ui, sans-serif" font-weight="600" font-size="30" fill="${p.line}">${o.label}</text>`
    : '';
  return (
    `<path d="M131 90h27a6.500 6.500 0 0 1 0 13h-28.300" ${st(p, p.paper)}/>` +
    `<path d="M56 80h76l-6 62a10 10 0 0 1-10 9H72a10 10 0 0 1-10-9z" ${st(p, p.soft)}/>` +
    content +
    `<path d="M56 80h76l-6 62a10 10 0 0 1-10 9H72a10 10 0 0 1-10-9z" ${st(p)}/>` +
    text
  );
};

const spoon: Piece = (p) =>
  `<g transform="rotate(18 100 104)">` +
  `<rect x="96" y="86" width="8" height="76" rx="4" ${st(p, p.soft)}/>` +
  `<ellipse cx="100" cy="66" rx="17" ry="23" ${st(p, p.paper)}/>` +
  `</g>`;

const fork: Piece = (p) =>
  `<g transform="rotate(-12 100 104)">` +
  `<rect x="96" y="86" width="8" height="76" rx="4" ${st(p, p.soft)}/>` +
  `<path d="M84 44v26a16 16 0 0 0 32 0V44M94.700 44v24M105.300 44v24" ${st(p)}/>` +
  `</g>`;

const glass: Piece = (p, o) => {
  const f = Math.max(0.15, Math.min(0.9, o.fill ?? 0.55));
  const y = 149 - f * 92;
  const inset = ((y - 50) * 7) / 99;
  return (
    `<path d="M106 50l10-24h12" ${st(p)}/>` +
    `<path d="M70 50h60l-7 99a9 9 0 0 1-9 8H86a9 9 0 0 1-9-8z" ${st(p, p.paper)}/>` +
    `<path d="M${(70 + inset).toFixed(1)} ${y.toFixed(1)}H${(130 - inset).toFixed(1)}L123 149a9 9 0 0 1-9 8H86a9 9 0 0 1-9-8z" ${st(p, p.soft)}/>`
  );
};

/* ---------- Garden ---------- */

const leaf: Piece = (p) =>
  `<path d="M52 152c0-56 35-91 98-98 0 63-35 98-91 98z" ${st(p, p.soft)}/>` +
  `<path d="M52 152l54-54M80 124V98M80 124h26" ${st(p)}/>`;

const sprout: Piece = (p) =>
  `<path d="M70 156a30 13 0 0 1 60 0z" ${st(p, p.paper)}/>` +
  `<path d="M58 156h84M100 143v-39" ${st(p)}/>` +
  `<path d="M100 122c-6-20-20-30-40-28 0 18 16 30 40 28z" ${st(p, p.soft)}/>` +
  `<path d="M100 104c2-22 16-34 40-34 0 22-14 36-40 34z" ${st(p, p.soft)}/>`;

const tree1: Piece = (p) =>
  `<circle cx="100" cy="92" r="25" ${st(p, p.soft)}/>` + `<path d="M64 158h72M100 158V96M100 126l11-10" ${st(p)}/>`;

const tree2: Piece = (p) =>
  `<path d="M70 112a22 22 0 0 1 4-40 28 28 0 0 1 50-4 22 22 0 0 1 8 44z" ${st(p, p.soft)}/>` +
  `<path d="M58 158h84M100 158V92M100 128l15-14M100 114l-13-12" ${st(p)}/>`;

const tree3: Piece = (p) =>
  `<path d="M56 114a28 28 0 0 1 6-50 36 36 0 0 1 66-8 28 28 0 0 1 16 58z" ${st(p, p.soft)}/>` +
  `<path d="M50 160h100M100 160V84M100 134l19-17M100 118l-17-15M100 102l11-10" ${st(p)}/>` +
  `<circle cx="74" cy="84" r="3.500" fill="${p.leaf}" fill-opacity="${p.leafOpacity}"/><circle cx="128" cy="88" r="3.500" fill="${p.leaf}" fill-opacity="${p.leafOpacity}"/><circle cx="92" cy="62" r="3.500" fill="${p.leaf}" fill-opacity="${p.leafOpacity}"/>`;

/* ---------- App and scanning ---------- */

const barcode: Piece = (p, o) => {
  const widths = [3, 1.5, 4, 2, 1.5, 3.500, 2, 4, 1.5, 3, 2, 1.5, 4, 2, 3, 1.5, 3];
  let x = 58;
  let bars = '';
  for (const w of widths) {
    bars += `<rect x="${x}" y="72" width="${w}" height="50" rx="0.700" fill="${p.icon}"/>`;
    x += w + 2.600;
  }
  return (
    `<rect x="46" y="58" width="108" height="92" rx="14" ${st(p, p.paper)}/>` +
    bars +
    `<path d="M60 135h80" fill="none" stroke="${p.icon}" stroke-width="2.500" stroke-linecap="round" stroke-dasharray="7 6" opacity="0.55"/>` +
    `<path d="M30 66V48h18M152 48h18v18M170 142v18h-18M48 160H30v-18" ${st(p)}/>` +
    `<g${o.animate ? ' class="kit-scan" style="--scan-travel:56px"' : ''}><path d="M34 ${o.animate ? 70 : 97}h132" fill="none" stroke="${o.plain ? p.line : p.sun}" stroke-width="3.500" stroke-linecap="round"/></g>`
  );
};

const labelCard: Piece = (p, o) =>
  `<g transform="rotate(-5 100 104)">` +
  `<rect x="42" y="66" width="116" height="76" rx="14" ${st(p, p.paper)}/>` +
  `<rect x="54" y="78" width="52" height="52" rx="12" fill="#E3EFE6"/>` +
  `<g transform="translate(64 88) scale(1.3333)" fill="none" stroke="${p.icon}" stroke-width="1.650" stroke-linecap="round" stroke-linejoin="round">${ICONS[o.icon ?? 'cereal']}</g>` +
  `<path d="M118 92h26M118 104h18" fill="none" stroke="${p.icon}" stroke-width="2.500" stroke-linecap="round"/>` +
  `<path d="M118 118h24" fill="none" stroke="${p.icon}" stroke-width="2.500" stroke-linecap="round" opacity="0.45"/>` +
  `</g>`;

const nutrition: Piece = (p) => {
  const rows = [
    [82, 30, 12],
    [94, 22, 10],
    [106, 34, 14],
    [118, 20, 10],
    [130, 26, 12],
    [142, 18, 10],
  ];
  const lines = rows
    .map(([y, l, r]) => `M66 ${y}h${l}M${134 - r} ${y}h${r}`)
    .join('');
  return (
    `<rect x="54" y="38" width="92" height="130" rx="10" ${st(p, p.paper)}/>` +
    `<rect x="60" y="98" width="80" height="16" rx="5" fill="#E3EFE6"/>` +
    `<path d="M66 54h44" fill="none" stroke="${p.icon}" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M66 68h68M66 155h68" fill="none" stroke="${p.icon}" stroke-width="3.500" stroke-linecap="round"/>` +
    `<path d="${lines}" fill="none" stroke="${p.icon}" stroke-width="2.500" stroke-linecap="round"/>`
  );
};

const phone: Piece = (p) =>
  `<rect x="60" y="28" width="80" height="152" rx="17" ${st(p, p.paper)}/>` +
  `<path d="M66 45a11 11 0 0 1 11-11h46a11 11 0 0 1 11 11v43H66z" fill="${p.icon}"/>` +
  `<path d="M92 42h16" fill="none" stroke="#FBF6EC" stroke-width="4" stroke-linecap="round"/>` +
  `<circle cx="80" cy="66" r="7.500" fill="#FBF6EC"/>` +
  `<path d="M76.500 66l2.500 2.500 4.500-5" fill="none" stroke="${p.icon}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="M94 62h28M94 71h18" fill="none" stroke="#FBF6EC" stroke-width="2.500" stroke-linecap="round"/>` +
  `<rect x="72" y="98" width="56" height="24" rx="7" fill="#E3EFE6"/>` +
  `<rect x="72" y="130" width="16" height="16" rx="5" fill="none" stroke="${p.icon}" stroke-width="2"/>` +
  `<rect x="92" y="130" width="16" height="16" rx="5" fill="#E3EFE6" stroke="${p.icon}" stroke-width="2"/>` +
  `<rect x="112" y="130" width="16" height="16" rx="5" fill="none" stroke="${p.icon}" stroke-width="2"/>` +
  `<rect x="72" y="156" width="56" height="13" rx="6.500" fill="${p.icon}"/>`;

/* ---------- Grocery ---------- */

const cart: Piece = (p) =>
  `<g transform="rotate(-6 88 62)"><rect x="76" y="40" width="26" height="44" rx="5" ${st(p, p.soft)}/><path d="M76 52h26" ${st(p)}/></g>` +
  `<path d="M110 84V60c0-5 4-6 4-10v-7h10v7c0 4 4 5 4 10v24z" ${st(p, p.soft)}/>` +
  `<path d="M56 72h96l-12 46H66z" ${st(p, p.paper)}/>` +
  `<path d="M30 54h15l11 18M82 72l3 46M104 72v46M127 72l-4 46M61 95h85M66 118l-5 12h84" ${st(p)}/>` +
  `<circle cx="74" cy="144" r="7.500" ${st(p, p.paper)}/><circle cx="134" cy="144" r="7.500" ${st(p, p.paper)}/>`;

const tote: Piece = (p, o) =>
  `<path d="M118 82c0-22 8-34 26-40 2 20-4 34-20 40z" ${st(p, p.paper)}/>` +
  `<path d="M68 82V60l8-11h14l8 11v22z" ${st(p, p.paper)}/>` +
  `<path d="M56 80h88l6 73a6.500 6.500 0 0 1-6.500 7H56.500a6.500 6.500 0 0 1-6.500-7z" ${st(p, p.soft)}/>` +
  `<path d="M82 92V78M118 92V78" ${st(p)}/>` +
  label(p, 78, 100, 44, 11, o.icon ?? 'plant');

const shelf: Piece = (p) =>
  // top row
  `<rect x="46" y="52" width="28" height="40" rx="6" ${st(p, p.soft)}/><rect x="46" y="46" width="28" height="8" rx="3" ${st(p, p.paper)}/>` +
  `<path d="M88 92V66c0-5 4-6 4-10v-8h10v8c0 4 4 5 4 10v26z" ${st(p, p.paper)}/>` +
  `<rect x="120" y="44" width="30" height="48" rx="4" ${st(p, p.soft)}/><rect x="127" y="58" width="16" height="16" rx="5" fill="${p.paper}"/>` +
  // bottom row
  `<rect x="44" y="124" width="26" height="36" rx="7" ${st(p, p.paper)}/>` +
  `<rect x="84" y="128" width="34" height="32" rx="8" ${st(p, p.soft)}/><rect x="88" y="120" width="26" height="8" rx="3" ${st(p, p.paper)}/>` +
  `<path d="M130 160v-30l6-11h14l6 11v30z" ${st(p, p.soft)}/>` +
  `<path d="M32 93h136M32 161h136" ${st(p, 'none', 3.500)}/>`;

export const PIECES = {
  bag,
  bottle,
  box,
  can,
  jar,
  carton,
  bowl,
  plate,
  cup,
  spoon,
  fork,
  glass,
  leaf,
  sprout,
  tree1,
  tree2,
  tree3,
  barcode,
  'label-card': labelCard,
  nutrition,
  phone,
  cart,
  tote,
  shelf,
} satisfies Record<string, Piece>;

export type PieceName = keyof typeof PIECES;

/** Rough half-width of each piece in its 200 box, so compositions can keep pieces apart. */
export const PIECE_HALF_WIDTH: Record<PieceName, number> = {
  bag: 42, bottle: 28, box: 47, can: 34, jar: 34, carton: 36,
  bowl: 56, plate: 60, cup: 54, spoon: 30, fork: 30, glass: 34,
  leaf: 52, sprout: 44, tree1: 38, tree2: 44, tree3: 52,
  barcode: 72, 'label-card': 62, nutrition: 48, phone: 42,
  cart: 66, tote: 52, shelf: 70,
};
export const PIECE_NAMES = Object.keys(PIECES) as PieceName[];

export const PIECE_GROUPS: { title: string; pieces: PieceName[] }[] = [
  { title: 'Packs', pieces: ['bag', 'bottle', 'box', 'can', 'jar', 'carton'] },
  { title: 'Kitchen', pieces: ['bowl', 'plate', 'cup', 'spoon', 'fork', 'glass'] },
  { title: 'Garden', pieces: ['leaf', 'sprout', 'tree1', 'tree2', 'tree3'] },
  { title: 'App and scanning', pieces: ['barcode', 'label-card', 'nutrition', 'phone'] },
  { title: 'Grocery', pieces: ['cart', 'tote', 'shelf'] },
];

/** Draw one piece (inner SVG markup for a 200 x 200 box). */
export function piece(name: PieceName, p: Palette = LIGHT, o: PieceOptions = {}): string {
  return PIECES[name](p, o);
}

/* ---------- Backdrop: disc, dotted ring, floating leaves, one sun dot ---------- */

const LEAF = 'M0 10c0-6 4-10 10-10 0 6-4 10-10 10z';

export function smallLeaf(p: Palette, x: number, y: number, scale: number, rot: number, opts: { animate?: boolean; delay?: number; color?: string; opacity?: number } = {}): string {
  const inner = `<path d="${LEAF}" fill="${opts.color ?? p.leaf}" fill-opacity="${opts.opacity ?? p.leafOpacity}"/>`;
  const body = opts.animate ? `<g class="kit-float" style="animation-delay:${opts.delay ?? 0}s">${inner}</g>` : inner;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${scale})">${body}</g>`;
}

export interface BackdropOptions {
  animate?: boolean;
  /** Leave out the sun dot when the view already has its one accent. */
  sun?: boolean;
}

export function backdrop(p: Palette, o: BackdropOptions = {}): string {
  const sun = o.sun ?? true;
  return (
    `<circle cx="100" cy="104" r="86" fill="${p.disc}"/>` +
    `<circle cx="100" cy="104" r="96" fill="none" stroke="${p.ring}" stroke-opacity="${p.ringOpacity}" stroke-width="1.500" stroke-dasharray="2 9" stroke-linecap="round"/>` +
    smallLeaf(p, 18, 58, 1.5, -20, { animate: o.animate, delay: 0 }) +
    smallLeaf(p, 166, 30, 1, 30, { animate: o.animate, delay: 1.2, color: p.line, opacity: p === DARK ? 0.4 : 1 }) +
    smallLeaf(p, 172, 140, 1.2, 70, { animate: o.animate, delay: 2.1 }) +
    (sun ? `<circle cx="26" cy="142" r="5" fill="${p.sun}"/>` : '') +
    `<circle cx="160" cy="72" r="3" fill="${p.line}" fill-opacity="${p === DARK ? 0.85 : 1}"/>`
  );
}

/** A complete 200 x 200 scene: backdrop plus one piece. */
export function scene(name: PieceName, p: Palette = LIGHT, o: PieceOptions & BackdropOptions & { backdrop?: boolean } = {}): string {
  return (o.backdrop === false ? '' : backdrop(p, o)) + piece(name, p, o);
}
