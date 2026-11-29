import { site } from '@/config/site';
import { getLibrary, isReadable, urlFor, categoryOf } from '@/lib/library';

/** JSON Feed 1.1: https://www.jsonfeed.org/version/1.1/ */
export async function GET() {
  const pieces = (await getLibrary()).filter(isReadable).slice(0, 50);
  const feed = {
    version: 'https://jsonfeed.org/version/1.1',
    title: `${site.name} library`,
    home_page_url: `${site.url}/learn/`,
    feed_url: `${site.url}/feed.json`,
    description: 'Plain guides about food and diabetes, each with its sources.',
    language: 'en-US',
    items: pieces.map((p) => ({
      id: new URL(urlFor(p), site.url).href,
      url: new URL(urlFor(p), site.url).href,
      title: p.data.title,
      summary: p.data.summary,
      image: `${site.url}/og/${p.id}.png`,
      date_published: p.data.publishedAt.toISOString(),
      date_modified: p.data.updatedAt.toISOString(),
      tags: [categoryOf(p.data.category).title, ...p.data.tags],
    })),
  };
  return new Response(JSON.stringify(feed, null, 2), { headers: { 'Content-Type': 'application/feed+json; charset=utf-8' } });
}
