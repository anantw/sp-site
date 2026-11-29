/**
 * Content collections. Every file is checked against these schemas when the site builds.
 * A mistake stops the build with a message that names the file and the field.
 *
 *   library  src/content/library/*.mdx   articles, recipes, cheat sheets, glossary terms, learning paths
 *   authors  src/content/authors/*.json  authors and reviewers
 *   foods    src/data/foods/*.json       one file per food, for the /foods/ pages
 */
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categories } from './config/categories';

const categoryIds = categories.map((c) => c.id);
const category = z.string().refine((v) => categoryIds.includes(v), {
  message: `category must be one of: ${categoryIds.join(', ')}`,
});
const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'use lower-case letters, numbers and hyphens only');

const source = z.object({
  title: z.string().min(3),
  url: z.url('each source needs a full web address starting with https://'),
  publisher: z.string().min(2),
  /** The year the source was published or last reviewed. Leave it out when the page shows no date. */
  year: z.number().int().min(1990).max(2100).optional(),
});

const base = {
  title: z.string().min(8).max(110, 'title must be 110 characters or fewer'),
  description: z.string().min(50, 'description should be at least 50 characters').max(160, 'description must be 160 characters or fewer'),
  category,
  tags: z.array(slug).default([]),
  author: reference('authors'),
  reviewer: reference('authors').optional(),
  reviewedAt: z.coerce.date().optional(),
  publishedAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
  summary: z.string().min(20).max(260, 'summary must be 260 characters or fewer'),
  keyTakeaways: z.array(z.string()).max(6).default([]),
  faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  sources: z.array(source).default([]),
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
  coverCategory: category.optional(),
  noindex: z.boolean().default(false),
  relatedOverride: z.array(slug).default([]),
};
const needsSources = { sources: z.array(source).min(1, 'add at least one source') };

const library = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/library' }),
  schema: z.discriminatedUnion('type', [
    z.object({ type: z.literal('article'), ...base, ...needsSources }),
    z.object({
      type: z.literal('recipe'),
      ...base,
      ...needsSources,
      servings: z.number().int().positive(),
      servingSize: z.string(),
      prepMinutes: z.number().int().nonnegative(),
      cookMinutes: z.number().int().nonnegative().default(0),
      carbsPerServing: z.number().nonnegative(),
      fiberPerServing: z.number().nonnegative(),
      caloriesPerServing: z.number().nonnegative().optional(),
      ingredients: z.array(z.string()).min(2),
      steps: z.array(z.string()).min(1),
    }),
    z.object({ type: z.literal('cheatsheet'), ...base, ...needsSources, pdf: z.string().optional() }),
    z.object({
      type: z.literal('glossary'),
      ...base,
      ...needsSources,
      term: z.string(),
      definition: z.string().max(300, 'definition must be 300 characters or fewer'),
      alsoCalled: z.array(z.string()).default([]),
    }),
    z.object({
      type: z.literal('path'),
      ...base,
      /** Ordered ids of the pieces in this path. */
      steps: z.array(slug).min(2, 'a learning path needs at least two steps'),
    }),
  ]),
});

const authors = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/authors' }),
  schema: z.object({
    name: z.string(),
    credentials: z.string().default(''),
    role: z.enum(['author', 'reviewer', 'both']).default('author'),
    bio: z.string(),
    /** A drawn avatar from the illustration kit (a category icon name), or a photo path in /public. */
    avatar: z.string().default('person'),
    photo: z.string().optional(),
    /** True for the placeholder that ships with the site. A placeholder may only sign drafts. */
    placeholder: z.boolean().default(false),
  }),
});

const portion = z.object({
  label: z.string(),
  grams: z.number().positive(),
  carbs: z.number().nonnegative(),
  fiber: z.number().nonnegative(),
});

const foods = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/data/foods' }),
  schema: z.object({
    name: z.string(),
    description: z.string().max(160, 'description must be 160 characters or fewer'),
    icon: z.string().default('plant'),
    coverCategory: category.default('carb-counting'),
    updatedAt: z.coerce.date(),
    draft: z.boolean().default(false),
    /** Household portions, smallest first. Carbs and fiber in grams. */
    portions: z.array(portion).min(1),
    /** Glycemic index from a published table, with where it came from. */
    gi: z.object({ value: z.number().min(1).max(110), note: z.string() }).optional(),
    /** The page's own words about this food. A page with no notes or no swaps is kept out of search engines. */
    notes: z.array(z.string()).default([]),
    swaps: z.array(z.object({ to: z.string(), why: z.string() })).default([]),
    sources: z.array(source).min(1, 'add at least one source'),
  }),
});

export const collections = { library, authors, foods };
