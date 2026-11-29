#!/usr/bin/env node
/**
 * Turn a CSV or JSON file into library pieces, one .mdx file per row.
 *
 *   npm run import -- content.csv
 *   npm run import -- content.json
 *   npm run import -- content.csv --overwrite     (replace files that already exist)
 *
 * Columns (CSV) or keys (JSON). Only type, title, description, category, summary and body are needed:
 *   type          article | recipe | cheatsheet | glossary | path
 *   title, description, summary, category, body
 *   slug          optional; made from the title when empty
 *   tags          separated by ; in CSV            e.g. carbs;basics
 *   keyTakeaways  separated by | in CSV
 *   faq           question :: answer, pairs separated by |
 *   sources       title :: url :: publisher :: year, sources separated by |   (year may be empty)
 *   author        optional; defaults to placeholder-author
 *   publishedAt   optional; defaults to today
 *   Recipes also: servings, servingSize, prepMinutes, cookMinutes, carbsPerServing, fiberPerServing,
 *                 ingredients (|), steps (|)
 *   Glossary also: term, definition.   Paths also: steps (ids separated by |)
 *
 * Every imported piece is a draft. The build still checks each file, and `npm run lint:content`
 * checks the voice rules, sources and links.
 */
import fs from 'node:fs';
import path from 'node:path';
import { LIBRARY, TYPES, RESERVED, slugify, today, q } from './content-rules.mjs';

const args = process.argv.slice(2);
const input = args.find((a) => !a.startsWith('--'));
const overwrite = args.includes('--overwrite');
if (!input || !fs.existsSync(input)) {
  console.error('Usage: npm run import -- <file.csv|file.json> [--overwrite]');
  process.exit(1);
}

/** A small CSV reader: quoted fields, doubled quotes, commas and new lines inside quotes. */
function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') {
      row.push(cell);
      cell = '';
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(cell);
      cell = '';
      if (row.some((v) => v.trim() !== '')) rows.push(row);
      row = [];
    } else cell += c;
  }
  row.push(cell);
  if (row.some((v) => v.trim() !== '')) rows.push(row);
  const [head, ...data] = rows;
  const keys = head.map((h) => h.trim().replace(/^﻿/, ''));
  return data.map((r) => Object.fromEntries(keys.map((k, i) => [k, (r[i] ?? '').trim()])));
}

const raw = fs.readFileSync(input, 'utf8');
const records = input.endsWith('.json') ? JSON.parse(raw) : parseCsv(raw);
const list = (v, sep = '|') => (Array.isArray(v) ? v : String(v ?? '').split(sep).map((s) => s.trim()).filter(Boolean));
const yamlList = (key, items) => (items.length ? `${key}:\n${items.map((i) => `  - ${q(i)}`).join('\n')}\n` : `${key}: []\n`);

let made = 0;
let skipped = 0;
const problems = [];
records.forEach((r, n) => {
  const where = `row ${n + 2}`;
  const type = (r.type || 'article').trim();
  if (!TYPES.includes(type)) return problems.push(`${where}: unknown type "${type}"`);
  for (const need of ['title', 'description', 'category', 'summary']) if (!r[need]) return problems.push(`${where}: missing ${need}`);
  const id = r.slug ? slugify(r.slug) : slugify(r.title);
  if (RESERVED.includes(id)) return problems.push(`${where}: "${id}" is a reserved id`);
  const file = path.join(LIBRARY, `${id}.mdx`);
  if (fs.existsSync(file) && !overwrite) {
    skipped++;
    return;
  }

  const faq = list(r.faq).map((pair) => (typeof pair === 'object' ? pair : { q: pair.split('::')[0]?.trim(), a: pair.split('::')[1]?.trim() }));
  const sources = list(r.sources).map((s) => {
    if (typeof s === 'object') return s;
    const [title, url, publisher, year] = s.split('::').map((x) => x.trim());
    return { title, url, publisher, year };
  });

  let fm = `type: ${type}\ntitle: ${q(r.title)}\ndescription: ${q(r.description)}\ncategory: ${r.category}\n`;
  fm += `tags: [${list(r.tags, ';').map(slugify).join(', ')}]\n`;
  fm += `author: ${r.author || 'placeholder-author'}\npublishedAt: ${r.publishedAt || today()}\nupdatedAt: ${r.updatedAt || r.publishedAt || today()}\nsummary: ${q(r.summary)}\n`;
  if (type === 'recipe') {
    fm += `servings: ${Number(r.servings) || 1}\nservingSize: ${q(r.servingSize || '1 serving')}\nprepMinutes: ${Number(r.prepMinutes) || 0}\ncookMinutes: ${Number(r.cookMinutes) || 0}\n`;
    fm += `carbsPerServing: ${Number(r.carbsPerServing) || 0}\nfiberPerServing: ${Number(r.fiberPerServing) || 0}\n`;
    fm += yamlList('ingredients', list(r.ingredients)) + yamlList('steps', list(r.steps));
  }
  if (type === 'glossary') fm += `term: ${q(r.term || r.title)}\ndefinition: ${q(r.definition || r.summary)}\n`;
  if (type === 'path') fm += `steps:\n${list(r.steps).map((s) => `  - ${slugify(s)}`).join('\n')}\n`;
  fm += yamlList('keyTakeaways', list(r.keyTakeaways));
  fm += faq.length ? `faq:\n${faq.map((f) => `  - q: ${q(f.q)}\n    a: ${q(f.a)}`).join('\n')}\n` : 'faq: []\n';
  if (sources.length) {
    fm += `sources:\n${sources.map((s) => `  - title: ${q(s.title)}\n    url: ${q(s.url)}\n    publisher: ${q(s.publisher)}${s.year ? `\n    year: ${Number(s.year)}` : ''}`).join('\n')}\n`;
  }
  fm += 'draft: true\n';

  fs.writeFileSync(file, `---\n${fm}---\n\n${String(r.body ?? '').replace(/\\n/g, '\n').trim()}\n`);
  made++;
});

console.log(`Imported ${made} ${made === 1 ? 'piece' : 'pieces'} as drafts.${skipped ? ` Skipped ${skipped} that already exist (use --overwrite to replace).` : ''}`);
if (problems.length) {
  console.error(`\n${problems.length} ${problems.length === 1 ? 'row was' : 'rows were'} not imported:`);
  problems.forEach((p) => console.error(`  ${p}`));
  process.exit(1);
}
console.log('Next: npm run lint:content');
