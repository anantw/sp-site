/** Press kit downloads (logo and icon, SVG and PNG), written when the site builds. */
import type { APIRoute, GetStaticPaths } from 'astro';
import sharp from 'sharp';
import { pressAssets, type PressAsset } from '@/lib/brand-svg';

export const getStaticPaths = (() => pressAssets.map((a) => ({ params: { file: a.file }, props: a }))) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const a = props as PressAsset;
  if (a.kind === 'svg') {
    return new Response(a.svg, { headers: { 'Content-Type': 'image/svg+xml' } });
  }
  const png = await sharp(Buffer.from(a.svg), { density: 300 }).resize({ width: a.width }).png({ compressionLevel: 9 }).toBuffer();
  return new Response(png as BodyInit, { headers: { 'Content-Type': 'image/png' } });
};
