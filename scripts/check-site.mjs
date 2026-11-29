/**
 * Checks the built site in dist/:  npm run check:site   (run it after `npm run build`)
 *
 * Errors stop the deploy:
 *   - a page without a title, a description, a canonical link or exactly one main heading
 *   - a description over 160 characters, or two pages with the same title or description
 *   - a picture without a text description
 *   - structured data that is not valid JSON
 *   - an internal link to a page that does not exist
 *   - more than 90 KB of script on an article page
 *   - any advertising tracker
 *   - words the brand never uses, on any page outside the library
 *   - the dietitian claim while rdSignOff is false, or Ecologi while the real-trees feature is hidden
 *   - a TODO(owner) on a page that search engines may index
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const DIST = path.join(ROOT, process.argv[2] ?? 'dist');
const JS_BUDGET = 90 * 1024;

const siteTs = fs.readFileSync(path.join(ROOT, 'src/config/site.ts'), 'utf8');
const rdSignOff = /rdSignOff:\s*true/.test(siteTs);
const features = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/features.json'), 'utf8')).features;
const realTrees = ['live', 'coming'].includes(features.find((f) => f.id === 'real-trees')?.status);

const TRACKERS = ['connect.facebook.net', 'facebook.com/tr', 'analytics.tiktok.com', 'googletagmanager.com', 'google-analytics.com', 'googleadservices.com', 'doubleclick.net', 'googlesyndication.com', 'snap.licdn.com', 'bat.bing.com', 'ads-twitter.com', 'hotjar.com', 'clarity.ms'];
const BANNED = [/\bunhealthy\b/i, /\bhealth(y|ier|iest)\b/i, /\bjunk\b/i, /\bcheat(s|ing|ed)?\b(?![\s-]?sheets?)/i, /\bguilt[- ]free\b/i, /\bforbidden\b/i, /\bbad foods?\b/i, /\bAI[- ]powered\b/i];
/** Pages that quote the banned words on purpose, to explain the rule. */
const QUOTES_RULES = ['/editorial-standards/', '/styleguide/'];
const RESERVED = ['glossary', 'paths', 'topics', 'tags', 'authors', 'latest'];

const errors = [];
const warnings = [];
const err = (page, msg) => errors.push(`${page}  ${msg}`);
const warn = (page, msg) => warnings.push(`${page}  ${msg}`);

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? (e.name === 'pagefind' ? [] : walk(path.join(dir, e.name))) : [path.join(dir, e.name)]));
}
const exists = (url) => {
  const p = path.join(DIST, decodeURIComponent(url));
  return fs.existsSync(p) && (fs.statSync(p).isFile() || fs.existsSync(path.join(p, 'index.html')));
};
const attr = (tag, name) => tag.match(new RegExp(`${name}="([^"]*)"`))?.[1];
const visibleText = (html) =>
  html
    .replace(/<(script|style|svg|noscript)\b[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/g, ' ')
    .replace(/\s+/g, ' ');

const files = walk(DIST).filter((f) => f.endsWith('.html'));
const titles = new Map();
const descriptions = new Map();
let pages = 0;
let links = 0;

for (const file of files) {
  const html = fs.readFileSync(file, 'utf8');
  const page = '/' + path.relative(DIST, file).replace(/index\.html$/, '');
  if (/http-equiv="refresh"/.test(html)) continue; // a forwarding page from redirects.json
  pages++;
  const noindex = /<meta name="robots" content="noindex/.test(html);
  const text = visibleText(html);

  // Head
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const desc = attr(html.match(/<meta name="description"[^>]*>/)?.[0] ?? '', 'content');
  if (!title) err(page, 'has no title');
  if (!desc) err(page, 'has no description');
  else if (desc.length > 160) err(page, `description is ${desc.length} characters (max 160)`);
  if (!/<link rel="canonical"/.test(html)) err(page, 'has no canonical link');
  if (!/<html lang="/.test(html)) err(page, 'has no language');
  if (!noindex) {
    if (title) titles.set(title, [...(titles.get(title) ?? []), page]);
    // Numbered list pages (page 2, 3…) may share a description with page 1.
    if (desc && !/\/\d+\/$/.test(page)) descriptions.set(desc, [...(descriptions.get(desc) ?? []), page]);
  }

  // Body
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) err(page, `has ${h1} main headings (h1); a page needs exactly one`);
  for (const img of html.match(/<img\b[^>]*>/g) ?? []) if (!/\balt="/.test(img)) err(page, 'has an <img> without alt text');
  for (const svg of html.match(/<svg\b[^>]*role="img"[^>]*>/g) ?? []) if (!/aria-label(ledby)?="/.test(svg)) err(page, 'has a picture (svg role="img") without a label');
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(m[1]);
    } catch {
      err(page, 'has structured data that is not valid JSON');
    }
  }

  // Links
  for (const m of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    if (m[1].startsWith('//')) continue;
    links++;
    if (!exists(m[1])) err(page, `links to ${m[1]}, which does not exist`);
  }

  // Script weight on article pages: /learn/<slug>/
  const article = page.match(/^\/learn\/([^/]+)\/$/);
  if (article && !RESERVED.includes(article[1])) {
    const srcs = new Set([...html.matchAll(/<script[^>]*src="(\/_astro\/[^"]+\.js)"/g)].map((m) => m[1]));
    for (const s of [...srcs]) {
      const js = fs.readFileSync(path.join(DIST, s), 'utf8');
      for (const i of js.matchAll(/from"\.\/([^"]+\.js)"/g)) srcs.add(`/_astro/${i[1]}`);
    }
    let bytes = [...srcs].reduce((n, s) => n + fs.statSync(path.join(DIST, s)).size, 0);
    for (const m of html.matchAll(/<script(?![^>]*ld\+json)[^>]*>([\s\S]*?)<\/script>/g)) bytes += Buffer.byteLength(m[1]);
    if (bytes > JS_BUDGET) err(page, `loads ${Math.round(bytes / 1024)} KB of script (budget 90 KB)`);
  }

  // Trust rules
  for (const t of TRACKERS) if (html.includes(t)) err(page, `loads an advertising or session tracker (${t}). None is allowed on this site`);
  if (!rdSignOff && /reviewed by a registered dietitian/i.test(text)) err(page, 'shows the dietitian claim while rdSignOff is false');
  if (!realTrees && /ecologi/i.test(text)) err(page, 'mentions Ecologi while the real-trees feature is hidden');
  if (/TODO\(owner\)/.test(text)) (noindex ? warn : err)(page, 'shows a TODO(owner) placeholder to readers');
  const isLibrary = page.startsWith('/learn/') || page.startsWith('/foods/'); // the content linter covers these
  if (!isLibrary && !QUOTES_RULES.includes(page)) {
    for (const re of BANNED) {
      const m = text.match(re);
      if (m) err(page, `uses "${m[0]}", a word the brand never uses`);
    }
  }
}

for (const [t, where] of titles) if (where.length > 1) err(where.join(', '), `share the title "${t}"`);
for (const [d, where] of descriptions) if (where.length > 1) err(where.join(', '), `share the description "${d.slice(0, 60)}…"`);

for (const f of ['CNAME', 'robots.txt', 'sitemap-index.xml', 'rss.xml', 'feed.json', '404.html']) if (!fs.existsSync(path.join(DIST, f))) err('/' + f, 'is missing from the build');

for (const w of warnings) console.log(`warning  ${w}`);
for (const e of errors) console.log(`error    ${e}`);
console.log(`\nSite check: ${pages} pages and ${links} internal links checked. ${errors.length} error${errors.length === 1 ? '' : 's'}, ${warnings.length} warning${warnings.length === 1 ? '' : 's'}.`);
process.exit(errors.length ? 1 : 0);
