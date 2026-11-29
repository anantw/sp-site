import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { site } from '@/config/site';
import { getLibrary, isReadable, urlFor, categoryOf } from '@/lib/library';

export async function GET(context: APIContext) {
  const pieces = (await getLibrary()).filter(isReadable).slice(0, 50);
  return rss({
    title: `${site.name} library`,
    description: 'Plain guides about food and diabetes, each with its sources.',
    site: context.site ?? site.url,
    items: pieces.map((p) => ({
      title: p.data.title,
      description: p.data.summary,
      pubDate: p.data.publishedAt,
      link: urlFor(p),
      categories: [categoryOf(p.data.category).title, ...p.data.tags],
    })),
    customData: '<language>en-us</language>',
  });
}
