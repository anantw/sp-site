/** Open Graph images for every library piece and food page, made when the site builds. */
import type { APIRoute, GetStaticPaths } from 'astro';
import { ogPng } from '@/lib/og';
import { getLibrary, getFoods, categoryOf, TYPE_LABEL } from '@/lib/library';

export const getStaticPaths = (async () => {
  const pieces = (await getLibrary()).map((p) => ({
    params: { slug: p.id },
    props: {
      title: p.data.type === 'glossary' ? `What does “${p.data.term}” mean?` : p.data.title,
      kicker: `${TYPE_LABEL[p.data.type]} · ${categoryOf(p.data.category).title}`,
      category: p.data.coverCategory ?? p.data.category,
      seed: p.id,
    },
  }));
  const foods = (await getFoods()).map((f) => ({
    params: { slug: `foods/${f.id}` },
    props: { title: `${f.data.name}: carbs and portions`, kicker: 'Food', category: f.data.coverCategory, seed: `food-${f.id}` },
  }));
  // One general image for every page that has no picture of its own.
  const general = [{ params: { slug: 'default' }, props: { title: 'Scan a food. See the portion that fits you.', kicker: 'Diabetes carb scanner for iPhone', category: 'start-here', seed: 'sopiva' } }];
  return [...general, ...pieces, ...foods];
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const png = await ogPng(props as { title: string; kicker: string; category: string; seed: string });
  return new Response(png as BodyInit, { headers: { 'Content-Type': 'image/png' } });
};
