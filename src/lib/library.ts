/** Helpers shared by the library pages: which pieces to show, their addresses, and how they relate. */
import { getCollection, type CollectionEntry } from 'astro:content';
import { categoryById, fallbackCategory } from '@/config/categories';

export type Piece = CollectionEntry<'library'>;
export type Food = CollectionEntry<'foods'>;

/**
 * Drafts show in `npm run dev` and when SHOW_DRAFTS=true is set for a build
 * (a private preview). A normal build never includes them.
 */
export const showDrafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === 'true';

export async function getLibrary(): Promise<Piece[]> {
  const all = await getCollection('library', (e) => showDrafts || !e.data.draft);
  return all.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}
export async function getFoods(): Promise<Food[]> {
  const all = await getCollection('foods', (e) => showDrafts || !e.data.draft);
  return all.sort((a, b) => a.data.name.localeCompare(b.data.name));
}

/** Pieces that read like articles and live at /learn/<id>/. */
export const isReadable = (p: Piece) => p.data.type === 'article' || p.data.type === 'recipe' || p.data.type === 'cheatsheet';

export function urlFor(p: Piece): string {
  if (p.data.type === 'glossary') return `/learn/glossary/${p.id}/`;
  if (p.data.type === 'path') return `/learn/paths/${p.id}/`;
  return `/learn/${p.id}/`;
}
export const topicUrl = (id: string) => `/learn/topics/${id}/`;
export const tagUrl = (tag: string) => `/learn/tags/${tag}/`;
export const authorUrl = (id: string) => `/learn/authors/${id}/`;
export const foodUrl = (id: string) => `/foods/${id}/`;

export const categoryOf = (id: string) => categoryById.get(id) ?? fallbackCategory;

export const TYPE_LABEL: Record<Piece['data']['type'], string> = {
  article: 'Guide',
  recipe: 'Recipe',
  cheatsheet: 'Cheat sheet',
  glossary: 'Glossary',
  path: 'Learning path',
};

export function readingMinutes(body: string | undefined): number {
  const words = (body ?? '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export const formatDate = (d: Date) => d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
export const tagLabel = (tag: string) => tag.replace(/-/g, ' ');

/** Related pieces: hand-picked first, then by shared tags and category. */
export function related(piece: Piece, all: Piece[], count = 3): Piece[] {
  const pool = all.filter((p) => p.id !== piece.id && isReadable(p));
  const picked = piece.data.relatedOverride.map((id) => pool.find((p) => p.id === id)).filter((p): p is Piece => Boolean(p));
  const scored = pool
    .filter((p) => !picked.includes(p))
    .map((p) => ({
      p,
      score: p.data.tags.filter((t) => piece.data.tags.includes(t)).length * 2 + (p.data.category === piece.data.category ? 1 : 0),
    }))
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score || b.p.data.updatedAt.getTime() - a.p.data.updatedAt.getTime())
    .map((s) => s.p);
  return [...picked, ...scored].slice(0, count);
}

/** The learning path a piece belongs to, and what comes next in it. */
export function pathContext(piece: Piece, all: Piece[]) {
  for (const path of all) {
    if (path.data.type !== 'path') continue;
    const i = path.data.steps.indexOf(piece.id);
    if (i === -1) continue;
    const nextId = path.data.steps[i + 1];
    const next = nextId ? all.find((p) => p.id === nextId) : undefined;
    return { path, index: i, total: path.data.steps.length, next };
  }
  return undefined;
}

/* Glycemic load: GI x available carbs / 100. Low is 10 or less, medium 11 to 19, high 20 or more. */
export const glycemicLoad = (gi: number, netCarbs: number) => Math.round((gi * netCarbs) / 100);
export const glTier = (gl: number): 'Low' | 'Medium' | 'High' => (gl <= 10 ? 'Low' : gl < 20 ? 'Medium' : 'High');
