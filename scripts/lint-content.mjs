#!/usr/bin/env node
/**
 * Content linter:  npm run lint:content
 *
 * Errors stop the CI build. Warnings are printed and do not.
 *  - voice rules: banned words, and claim words in any sentence about Sopiva
 *  - sources: every piece except a learning path needs at least one
 *  - descriptions over 160 characters
 *  - missing alt text on figures and images
 *  - broken internal links, unknown categories, authors, path steps and related ids
 *  - a placeholder author on a piece that is not a draft
 */
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { ROOT, LIBRARY, AUTHORS, FOODS, RESERVED, STATIC_ROUTES, BANNED, categoryIds } from './content-rules.mjs';

const errors = [];
const warnings = [];
const rel = (f) => path.relative(ROOT, f);
const err = (file, line, msg) => errors.push(`${rel(file)}${line ? `:${line}` : ''}  ${msg}`);
const warn = (file, line, msg) => warnings.push(`${rel(file)}${line ? `:${line}` : ''}  ${msg}`);

const categories = categoryIds();
const authors = Object.fromEntries(
  fs.readdirSync(AUTHORS).filter((f) => f.endsWith('.json')).map((f) => [f.replace(/\.json$/, ''), JSON.parse(fs.readFileSync(path.join(AUTHORS, f), 'utf8'))]),
);
const files = fs.readdirSync(LIBRARY).filter((f) => f.endsWith('.mdx'));
const pieces = files.map((f) => {
  const file = path.join(LIBRARY, f);
  const raw = fs.readFileSync(file, 'utf8');
  const parsed = matter(raw);
  // Line in the file where the body starts, so messages point at the right line.
  const bodyStart = raw.split('\n').length - parsed.content.split('\n').length + 1;
  return { id: f.replace(/\.mdx$/, ''), file, data: parsed.data, body: parsed.content, bodyStart: Math.max(1, bodyStart) };
});
const foods = fs.existsSync(FOODS)
  ? fs.readdirSync(FOODS).filter((f) => f.endsWith('.json')).map((f) => ({ id: f.replace(/\.json$/, ''), file: path.join(FOODS, f), data: JSON.parse(fs.readFileSync(path.join(FOODS, f), 'utf8')) }))
  : [];

/* Every address that exists, so links can be checked. */
const urlOf = (p) => (p.data.type === 'glossary' ? `/learn/glossary/${p.id}/` : p.data.type === 'path' ? `/learn/paths/${p.id}/` : `/learn/${p.id}/`);
const routes = new Set([
  ...STATIC_ROUTES,
  ...pieces.map(urlOf),
  ...categories.map((c) => `/learn/topics/${c}/`),
  ...pieces.flatMap((p) => (p.data.tags ?? []).map((t) => `/learn/tags/${t}/`)),
  ...Object.keys(authors).map((a) => `/learn/authors/${a}/`),
  ...foods.map((f) => `/foods/${f.id}/`),
]);

function checkVoice(file, text, line, label) {
  if (!text) return;
  for (const rule of BANNED.always) {
    if (rule.re.test(text)) err(file, line, `banned word "${rule.word}" in ${label} (${rule.hint})`);
  }
  for (const sentence of String(text).split(/(?<=[.!?])\s+/)) {
    if (!/\bSopiva\b/.test(sentence)) continue;
    for (const re of BANNED.aboutSopiva) {
      const m = sentence.match(re);
      if (m) err(file, line, `"${m[0]}" is used in a sentence about Sopiva in ${label}. Sopiva makes no claim to control, manage, treat, reverse, prevent or cure anything.`);
    }
  }
  if (BANNED.personFirst.test(text)) warn(file, line, `use person-first language in ${label} ("people with diabetes")`);
}

const ids = new Set();
for (const p of pieces) {
  const d = p.data;
  if (ids.has(p.id)) err(p.file, 0, `two pieces share the id "${p.id}"`);
  ids.add(p.id);
  if (RESERVED.includes(p.id)) err(p.file, 0, `"${p.id}" is a reserved id; rename the file`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.id)) err(p.file, 0, 'file name must be lower-case letters, numbers and hyphens');

  if (typeof d.description === 'string' && d.description.length > 160) err(p.file, 0, `description is ${d.description.length} characters; the limit is 160`);
  if (d.type !== 'path' && !(Array.isArray(d.sources) && d.sources.length > 0)) err(p.file, 0, 'no sources. Add at least one, with a full link');
  for (const s of d.sources ?? []) if (!/^https:\/\//.test(s.url ?? '')) err(p.file, 0, `source "${s.title}" needs a link that starts with https://`);
  if (!categories.includes(d.category)) err(p.file, 0, `unknown category "${d.category}"`);
  if (!authors[d.author]) err(p.file, 0, `unknown author "${d.author}"`);
  else if (authors[d.author].placeholder && d.draft !== true) err(p.file, 0, 'the placeholder author may only sign drafts. Name a real author before publishing');
  if (d.reviewer && !authors[d.reviewer]) err(p.file, 0, `unknown reviewer "${d.reviewer}"`);
  if (d.reviewer && !d.reviewedAt) warn(p.file, 0, 'reviewer is set but reviewedAt is not');
  if (d.draft !== true && !d.reviewer) warn(p.file, 0, 'published without a reviewer');
  for (const id of d.relatedOverride ?? []) if (!pieces.some((x) => x.id === id)) err(p.file, 0, `relatedOverride points to "${id}", which does not exist`);
  if (d.type === 'path') for (const id of d.steps ?? []) if (!pieces.some((x) => x.id === id)) err(p.file, 0, `path step "${id}" does not exist`);

  // Voice: frontmatter text (never the sources: a source title is someone else's words)
  for (const key of ['title', 'description', 'summary', 'definition', 'term']) checkVoice(p.file, d[key], 0, key);
  for (const t of d.keyTakeaways ?? []) checkVoice(p.file, t, 0, 'keyTakeaways');
  for (const f of d.faq ?? []) checkVoice(p.file, `${f.q} ${f.a}`, 0, 'faq');
  for (const t of [...(d.ingredients ?? []), ...(d.steps ?? [])]) if (d.type === 'recipe') checkVoice(p.file, t, 0, 'recipe');

  // Body, line by line
  let inCode = false;
  p.body.split('\n').forEach((text, i) => {
    const line = p.bodyStart + i;
    if (/^```/.test(text.trim())) inCode = !inCode;
    if (inCode) return;
    checkVoice(p.file, text.replace(/https?:\/\/\S+/g, ''), line, 'the body');
    if (/!\[\s*\]\(/.test(text)) err(p.file, line, 'image with no alt text');
    if (/<img\b(?![^>]*\balt=)/.test(text)) err(p.file, line, '<img> with no alt text');
    for (const m of text.matchAll(/\]\((\/[^)\s]*)\)|href="(\/[^"]*)"/g)) {
      const target = (m[1] ?? m[2]).split('#')[0].split('?')[0];
      const fixed = target.endsWith('/') || /\.[a-z0-9]+$/.test(target) ? target : `${target}/`;
      if (!routes.has(fixed)) err(p.file, line, `broken internal link: ${target}`);
      else if (fixed !== target) warn(p.file, line, `link should end with a slash: ${target}/`);
    }
  });
  // <Figure> may span lines
  for (const m of p.body.matchAll(/<Figure\b[^>]*>/g)) {
    if (!/\balt="[^"]{4,}"/.test(m[0])) err(p.file, p.bodyStart + p.body.slice(0, m.index).split('\n').length - 1, '<Figure> needs alt text that describes the drawing');
  }
}

for (const f of foods) {
  const d = f.data;
  if (typeof d.description === 'string' && d.description.length > 160) err(f.file, 0, `description is ${d.description.length} characters; the limit is 160`);
  if (!(Array.isArray(d.sources) && d.sources.length)) err(f.file, 0, 'no sources');
  for (const t of [d.name, d.description, ...(d.notes ?? []), ...(d.swaps ?? []).flatMap((s) => [s.to, s.why])]) checkVoice(f.file, t, 0, 'the food data');
  if (!(d.notes ?? []).length || !(d.swaps ?? []).length) warn(f.file, 0, 'no notes or no swaps yet: this page will be kept out of search engines until both are filled in');
  for (const p of d.portions ?? []) if (p.fiber > p.carbs) err(f.file, 0, `portion "${p.label}" has more fiber than carbs`);
}

if (warnings.length) {
  console.log(`\n${warnings.length} ${warnings.length === 1 ? 'warning' : 'warnings'}`);
  warnings.forEach((w) => console.log(`  ${w}`));
}
if (errors.length) {
  console.error(`\n${errors.length} ${errors.length === 1 ? 'error' : 'errors'}`);
  errors.forEach((e) => console.error(`  ${e}`));
  console.error('\nContent lint failed.');
  process.exit(1);
}
console.log(`\nContent lint passed: ${pieces.length} library pieces and ${foods.length} foods checked.`);
