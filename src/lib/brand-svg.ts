/** Stand-alone SVG files of the logo and the app icon, for the press kit downloads. */
import { WORDMARK_LETTERS, WORDMARK_DOT, WORDMARK_STROKE, ICON_S, ICON_DOT, ICON_STROKE } from '@/components/brand/outlines';

const FOREST = '#14482E';
const CREAM = '#FBF6EC';
const SUN = '#F2A33A';

/** The wordmark with a little clear space around it. Transparent ground. */
export function wordmarkSvg(tone: 'forest' | 'cream'): string {
  const ink = tone === 'forest' ? FOREST : CREAM;
  // The outlines sit in -1.7 69.3 932.5 299.3; a margin keeps the rounded stroke from touching the edge.
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-21.7 49.3 972.5 339.3" width="972.5" height="339.3" role="img" aria-label="Sopiva">` +
    `<title>Sopiva</title>` +
    `<g fill="${ink}" stroke="${ink}" stroke-width="${WORDMARK_STROKE}" stroke-linejoin="round">` +
    WORDMARK_LETTERS.map((d) => `<path d="${d}"/>`).join('') +
    `</g><circle cx="${WORDMARK_DOT.cx}" cy="${WORDMARK_DOT.cy}" r="${WORDMARK_DOT.r}" fill="${SUN}"/></svg>`
  );
}

/** The app icon, 1024 x 1024. Rounded like iOS shows it, or square for stores that round it themselves. */
export function appIconSvg(rounded = true): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024" role="img" aria-label="Sopiva app icon">` +
    `<title>Sopiva app icon</title>` +
    `<defs><radialGradient id="g" cx="30%" cy="22%" r="90%"><stop offset="0" stop-color="#1F6B43"/><stop offset="1" stop-color="#0F3A24"/></radialGradient></defs>` +
    `<rect width="1024" height="1024" rx="${rounded ? 229 : 0}" fill="url(#g)"/>` +
    `<path d="${ICON_S}" fill="${CREAM}" stroke="${CREAM}" stroke-width="${ICON_STROKE}" stroke-linejoin="round"/>` +
    `<circle cx="${ICON_DOT.cx}" cy="${ICON_DOT.cy}" r="${ICON_DOT.r}" fill="${SUN}"/></svg>`
  );
}

export type PressAsset = {
  file: string;
  kind: 'svg' | 'png';
  svg: string;
  /** Width in pixels for PNG files. */
  width?: number;
};

export const pressAssets: PressAsset[] = [
  { file: 'sopiva-wordmark-forest.svg', kind: 'svg', svg: wordmarkSvg('forest') },
  { file: 'sopiva-wordmark-forest.png', kind: 'png', svg: wordmarkSvg('forest'), width: 2000 },
  { file: 'sopiva-wordmark-cream.svg', kind: 'svg', svg: wordmarkSvg('cream') },
  { file: 'sopiva-wordmark-cream.png', kind: 'png', svg: wordmarkSvg('cream'), width: 2000 },
  { file: 'sopiva-app-icon.svg', kind: 'svg', svg: appIconSvg(true) },
  { file: 'sopiva-app-icon.png', kind: 'png', svg: appIconSvg(true), width: 1024 },
  { file: 'sopiva-app-icon-square.png', kind: 'png', svg: appIconSvg(false), width: 1024 },
];
