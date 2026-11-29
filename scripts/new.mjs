#!/usr/bin/env node
/**
 * Start a new library piece with valid frontmatter.
 *
 *   npm run new -- article "How to read a cereal label"
 *   npm run new -- recipe "Lentil soup"
 *   npm run new -- cheatsheet "Carbs in fast food"
 *   npm run new -- glossary "Fiber"
 *   npm run new -- path "Prediabetes: 5 first steps"
 *
 * The file is created as a draft. Nothing goes live until `draft` is set to false.
 */
import fs from 'node:fs';
import path from 'node:path';
import { LIBRARY, TYPES, RESERVED, slugify, today, q } from './content-rules.mjs';

const [type, ...rest] = process.argv.slice(2);
const title = rest.join(' ').trim();
if (!TYPES.includes(type) || !title) {
  console.error(`Usage: npm run new -- <${TYPES.join('|')}> "Title"`);
  process.exit(1);
}
const id = slugify(title);
if (RESERVED.includes(id)) {
  console.error(`"${id}" is reserved. Choose a different title.`);
  process.exit(1);
}
const file = path.join(LIBRARY, `${id}.mdx`);
if (fs.existsSync(file)) {
  console.error(`Already exists: ${path.relative(process.cwd(), file)}`);
  process.exit(1);
}

const extra = {
  article: '',
  recipe: `servings: 2
servingSize: "1 bowl"
prepMinutes: 10
cookMinutes: 20
carbsPerServing: 0
fiberPerServing: 0
ingredients:
  - "First ingredient with its amount"
  - "Second ingredient with its amount"
steps:
  - "First step."
  - "Second step."
`,
  cheatsheet: '',
  glossary: `term: ${q(title)}
definition: "One or two plain sentences that say what the term means."
alsoCalled: []
`,
  path: `steps:
  - first-piece-id
  - second-piece-id
`,
};
const needsSources = type !== 'path';
const body = {
  article: `Open with two or three plain sentences that say what the reader will learn.

## First heading

Write here. Keep sentences short.

<AppCard />

## Second heading

Write here.
`,
  recipe: `## Where the carbs come from

<CarbTable
  rows={[
    { food: 'Ingredient', portion: '1 cup', carbs: 0, fiber: 0 },
  ]}
/>
`,
  cheatsheet: `## First group

<CarbTable
  rows={[
    { food: 'Food', portion: '½ cup', carbs: 15 },
  ]}
/>
`,
  glossary: `A short example that shows the term in use.
`,
  path: `Two or three sentences about who this path is for.
`,
};

const text = `---
type: ${type}
title: ${q(type === 'glossary' ? `${title}: what the term means` : title)}
description: "Write 50 to 160 characters that say what this page covers. It shows in search results."
category: start-here
tags: []
author: placeholder-author
publishedAt: ${today()}
updatedAt: ${today()}
summary: "One or two sentences shown under the title and on cards."
${extra[type]}keyTakeaways:
  - "First thing to remember."
faq: []
${needsSources ? `sources:
  - title: "Title of the source page"
    url: "https://example.org/replace-me"
    publisher: "Who published it"
` : ''}draft: true
---

${body[type]}`;

fs.writeFileSync(file, text);
console.log(`Created ${path.relative(process.cwd(), file)}`);
console.log('It is a draft. Fill in the frontmatter, write the piece, then run: npm run lint:content');
