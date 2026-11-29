/**
 * Open Graph images, drawn at build time: generated cover art on the right, the title and
 * the wordmark on the left, 1200 x 630. No fonts are needed on the build machine: every
 * letter is turned into an outline from the Outfit file kept in src/assets/fonts.
 */
import fs from 'node:fs';
import path from 'node:path';
import opentype, { type Font, type PathCommand } from 'opentype.js';
import sharp from 'sharp';
import { cover } from '@/components/illustrations/cover';
import { WORDMARK_LETTERS, WORDMARK_DOT, WORDMARK_STROKE } from '@/components/brand/outlines';

const W = 1200;
const H = 630;
let font: Font | undefined;
function outfit(): Font {
  if (!font) {
    // Read from the project folder: the build always runs from the project root.
    const file = fs.readFileSync(path.join(process.cwd(), 'src/assets/fonts/outfit-600.woff'));
    font = opentype.parse(file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength) as ArrayBuffer);
  }
  return font;
}

/* Glyph by glyph, because that needs no shaping engine. */
function width(text: string, size: number): number {
  const f = outfit();
  let w = 0;
  for (const ch of text) w += (f.charToGlyph(ch).advanceWidth ?? 0) * (size / f.unitsPerEm);
  return w;
}
/* Our own number formatting: opentype.js 2.0 can write "NaN" into rounded path data. */
const n1 = (v: number | undefined) => String(Math.round((v ?? 0) * 10) / 10);
function pathData(commands: PathCommand[]): string {
  return commands
    .map((c) =>
      c.type === 'M' || c.type === 'L'
        ? `${c.type}${n1(c.x)} ${n1(c.y)}`
        : c.type === 'Q'
          ? `Q${n1(c.x1)} ${n1(c.y1)} ${n1(c.x)} ${n1(c.y)}`
          : c.type === 'C'
            ? `C${n1(c.x1)} ${n1(c.y1)} ${n1(c.x2)} ${n1(c.y2)} ${n1(c.x)} ${n1(c.y)}`
            : 'Z',
    )
    .join('');
}
function textPath(text: string, x: number, y: number, size: number, fill: string, anchor: 'start' | 'middle' = 'start'): string {
  const f = outfit();
  let cx = anchor === 'middle' ? x - width(text, size) / 2 : x;
  let d = '';
  for (const ch of text) {
    const g = f.charToGlyph(ch);
    d += pathData(g.getPath(cx, y, size).commands);
    cx += (g.advanceWidth ?? 0) * (size / f.unitsPerEm);
  }
  return `<path d="${d}" fill="${fill}"/>`;
}
function wrap(text: string, size: number, max: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (line && width(next, size) > max) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export interface OgOptions {
  title: string;
  kicker: string;
  category: string;
  seed: string;
}

export function ogSvg(o: OgOptions): string {
  const art = cover({ category: o.category, seed: o.seed, align: 'right', centerX: 0.745, scale: 0.84, idPrefix: 'og' });
  const dark = art.ground === 'forest';
  const ink = dark ? '#FBF6EC' : '#14482E';
  const soft = dark ? '#FBF6EC' : '#4D5650';

  // Any <text> inside the art (the fraction on a measuring cup) becomes an outline too.
  const artMarkup = art.markup.replace(
    /<text x="([\d.]+)" y="([\d.]+)" text-anchor="middle"[^>]*font-size="([\d.]+)" fill="([^"]+)">([^<]+)<\/text>/g,
    (_m, x, y, size, fill, text) => textPath(text, Number(x), Number(y), Number(size), fill, 'middle'),
  );

  // Title: as large as fits in four lines.
  const maxW = 500;
  let size = 68;
  let lines = wrap(o.title, size, maxW);
  while (lines.length > 4 && size > 40) {
    size -= 4;
    lines = wrap(o.title, size, maxW);
  }
  const lead = size * 1.12;
  const blockH = lines.length * lead;
  const top = Math.max(190, (H - blockH) / 2 + 30);
  const title = lines.map((l, i) => textPath(l, 72, top + i * lead, size, ink)).join('');

  // Wordmark, 150px wide, bottom left. Its own viewBox is -1.7 69.3 932.5 299.3.
  const s = 150 / 932.5;
  const wordmark =
    `<g transform="translate(72 ${H - 72 - 299.3 * s}) scale(${s}) translate(1.7 -69.3)">` +
    `<g fill="${ink}" stroke="${ink}" stroke-width="${WORDMARK_STROKE}" stroke-linejoin="round">${WORDMARK_LETTERS.map((d) => `<path d="${d}"/>`).join('')}</g>` +
    `<circle cx="${WORDMARK_DOT.cx}" cy="${WORDMARK_DOT.cy}" r="${WORDMARK_DOT.r}" fill="#F2A33A"/></g>`;

  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">` +
    artMarkup +
    textPath(o.kicker, 72, 112, 28, soft) +
    title +
    wordmark +
    `</svg>`;
  // A bad number would silently cut a word short in the picture, so stop the build instead.
  if (svg.includes('NaN')) throw new Error(`Open Graph image for "${o.title}" has a broken outline`);
  return svg;
}

export async function ogPng(o: OgOptions): Promise<Uint8Array> {
  return sharp(Buffer.from(ogSvg(o))).png({ compressionLevel: 9 }).toBuffer();
}
