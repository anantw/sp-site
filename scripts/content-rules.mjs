/** Shared by the content scripts: where things live, which ids are taken, and the voice rules. */
import fs from 'node:fs';
import path from 'node:path';

export const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
export const LIBRARY = path.join(ROOT, 'src/content/library');
export const AUTHORS = path.join(ROOT, 'src/content/authors');
export const FOODS = path.join(ROOT, 'src/data/foods');

export const TYPES = ['article', 'recipe', 'cheatsheet', 'glossary', 'path'];

/** Ids that would collide with a page under /learn/. */
export const RESERVED = ['glossary', 'paths', 'topics', 'tags', 'authors', 'latest'];

/** Pages that exist outside the library, so links to them are not reported as broken. */
export const STATIC_ROUTES = [
  '/', '/learn/', '/learn/glossary/', '/learn/latest/', '/foods/', '/styleguide/', '/rss.xml', '/feed.json',
  '/how-it-works/', '/how-we-rate/', '/pricing/', '/about/', '/editorial-standards/', '/faq/', '/press/', '/contact/',
  '/privacy/', '/terms/', '/cookies/', '/medical-disclaimer/', '/search/', '/garden/',
  '/tools/', '/tools/net-carb-calculator/', '/tools/glycemic-load-calculator/', '/tools/carbs-per-portion/', '/tools/label-decoder/',
];

export function categoryIds() {
  const src = fs.readFileSync(path.join(ROOT, 'src/config/categories.ts'), 'utf8');
  return [...src.matchAll(/^\s{4}id: '([a-z0-9-]+)'/gm)].map((m) => m[1]);
}

export function slugify(text) {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[“”"'’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 70)
    .replace(/-+$/, '');
}

export const today = () => new Date().toISOString().slice(0, 10);

/** YAML-safe double-quoted string. */
export const q = (s) => `"${String(s ?? '').replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\s*\n\s*/g, ' ').trim()}"`;

/**
 * Voice rules from the brand kit.
 * `always` words are never used. `aboutSopiva` words are fine in general teaching
 * ("carb counting helps many people manage blood sugar") but never in a sentence about Sopiva.
 */
export const BANNED = {
  always: [
    { re: /\bunhealthy\b/i, word: 'unhealthy', hint: 'say what the numbers are, or "does not fit your target"' },
    { re: /\bhealth(y|ier|iest)\b/i, word: 'healthy', hint: 'say what makes it so: "more fiber", "fewer carbs"' },
    { re: /\bjunk\b/i, word: 'junk', hint: 'name the food' },
    { re: /\bcheat(s|ing|ed)?\b(?![\s-]?sheets?)/i, word: 'cheat', hint: '"cheat sheet" is fine; "cheat meal" is not' },
    { re: /\bguilt[- ]free\b/i, word: 'guilt-free', hint: 'no guilt words' },
    { re: /\bforbidden\b/i, word: 'forbidden', hint: 'no food is forbidden; talk about portions' },
    { re: /\bbad foods?\b/i, word: 'bad food', hint: 'a food is not good or bad; a portion fits or it does not' },
    { re: /\bAI[- ]powered\b/i, word: 'AI-powered', hint: 'never used in marketing copy' },
  ],
  aboutSopiva: [/\bcontrol(s|led|ling)?\b/i, /\bmanag(e|es|ed|ing)\b/i, /\btreat(s|ed|ing|ment)?\b/i, /\brevers(e|es|ed|ing)\b/i, /\bprevent(s|ed|ing)?\b/i, /\bcur(e|es|ed|ing)\b/i],
  personFirst: /\b(diabetics|a diabetic|the diabetic)\b/i,
};
