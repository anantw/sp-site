# Sopiva content guide

How to add to the library, what each kind of piece needs, the voice rules, and the building blocks you can use inside a piece.

Everything you add starts as a **draft**. Drafts show in `npm run dev` and in `npm run build:preview`, with a "Draft" banner. They are never in the real build. A piece goes live when `draft` is `false`, it has a real author, and the linter passes.

## The short version

```bash
npm run new -- article "How many carbs are in a tortilla?"   # makes src/content/library/<slug>.mdx
npm run dev                                                   # write, and watch the page as you go
npm run lint:content                                          # voice rules, sources, links, alt text
```

To add many at once:

```bash
npm run import -- content.csv        # or content.json; see examples/import-sample.csv
```

## Where things live

| What | Where | Address on the site |
| --- | --- | --- |
| Articles, recipes, cheat sheets | `src/content/library/<slug>.mdx` | `/learn/<slug>/` |
| Glossary terms | `src/content/library/<slug>.mdx` with `type: glossary` | `/learn/glossary/<slug>/` |
| Learning paths | `src/content/library/<slug>.mdx` with `type: path` | `/learn/paths/<slug>/` |
| Foods | `src/data/foods/<slug>.json` | `/foods/<slug>/` |
| Authors and reviewers | `src/content/authors/<id>.json` | `/learn/authors/<id>/` |
| Topics (categories) | `src/config/categories.ts` | `/learn/topics/<id>/` |

The file name is the address. Use lower-case letters, numbers and hyphens. These names are taken: `glossary`, `paths`, `topics`, `tags`, `authors`, `latest`.

Covers and share images are drawn automatically from the topic and the file name. You never make one by hand.

## Frontmatter: fields every piece has

```yaml
---
type: article            # article | recipe | cheatsheet | glossary | path
title: "How to count carbs: the basics"          # up to 110 characters
description: "A step-by-step start to carb counting, with a worked breakfast."   # 50 to 160 characters; shown in search results
category: carb-counting  # an id from src/config/categories.ts
tags: [carb-counting, basics]        # lower-case, hyphens
author: placeholder-author           # an id from src/content/authors/
reviewer: jane-doe-rdn               # optional. "Reviewed by" shows only when this is set
reviewedAt: 2026-12-10               # optional, with reviewer
publishedAt: 2026-11-29
updatedAt: 2026-11-29                # change this whenever the facts change
summary: "One or two sentences shown under the title and on cards."   # up to 260 characters
keyTakeaways:                        # up to 6; shown in a box at the top
  - "Count grams of Total Carbohydrate."
faq:                                 # optional; also sent to search engines as FAQ data
  - q: "Do I need to weigh my food?"
    a: "Not for most meals."
sources:                             # at least one, except for learning paths
  - title: "Carb Counting"
    url: "https://www.cdc.gov/diabetes/healthy-eating/carb-counting-manage-blood-sugar.html"
    publisher: "Centers for Disease Control and Prevention"
    year: 2024                       # optional: only when the page shows its date
featured: false                      # true puts it in "Featured" on the hub and the home page
draft: true                          # false to publish
coverCategory: breakfast             # optional: draw the cover from a different topic
noindex: false                       # true keeps the page out of search engines
relatedOverride: [what-is-a-carb]    # optional: hand-pick "Keep reading"
---
```

If a field is wrong, the build stops and names the file and the field, for example: `description must be 160 characters or fewer`.

## The five kinds of piece, with a complete example of each

Each example below is a real file in `src/content/library/`. Open it and copy it.

### 1. Article: `how-to-count-carbs.mdx`

A guide or explainer. Needs the common fields and at least one source.

The page adds on its own: cover art, author line, "Updated" date, reading time, the Key takeaways box, a table of contents from your `##` headings, a reading progress bar, the FAQ, the numbered sources, tags, "Next in this path", related pieces and one app card at the end.

```mdx
---
type: article
title: "How to count carbs: the basics"
…common fields…
---

Carb counting is adding up the carbohydrate in a meal so you can compare it with your target.

## Two ways to count

**Grams.** Add up the grams of Total Carbohydrate in each food.

<AppCard />

## A worked breakfast

<CarbTable rows={[{ food: 'Cooked oatmeal', portion: '½ cup', carbs: 15 }]} />
```

Use `##` for sections and `###` under them. Never use `#`: the title is the page's only top heading.

### 2. Recipe: `overnight-oats-with-berries.mdx`

Adds these fields. The page turns them into the facts strip, the ingredient list, the method, and Recipe data for search engines.

```yaml
type: recipe
servings: 1
servingSize: "1 jar (about 1¼ cups)"
prepMinutes: 5
cookMinutes: 0
carbsPerServing: 37        # grams of total carbs
fiberPerServing: 9         # net carbs are worked out for you
caloriesPerServing: 290    # optional
ingredients:
  - "⅓ cup old-fashioned rolled oats (27 g)"
steps:
  - "Put the oats, chia seeds and cinnamon in a jar."
```

The body is for extras: where the carbs come from (a `<CarbTable>`), swaps and notes. Say where the carb numbers came from.

### 3. Cheat sheet: `15-gram-carb-portions.mdx`

A printable one-pager. Same fields as an article, plus an optional `pdf: "/downloads/name.pdf"`. The page shows a **Print this sheet** button and prints cleanly: no header, no footer, no app card. Keep it to tables, checklists and short notes.

### 4. Glossary term: `net-carbs.mdx`

```yaml
type: glossary
term: "Net carbs"
title: "Net carbs: what the term means"
definition: "Total carbohydrate minus dietary fiber. Some packages also subtract sugar alcohols."   # up to 300 characters
alsoCalled: ["impact carbs"]
```

The body is one or two short paragraphs with an example.

### 5. Learning path: `new-to-type-2.mdx`

An ordered list of pieces. No sources needed.

```yaml
type: path
title: "New to type 2: 7 short reads"
steps:
  - what-is-a-carb
  - how-to-count-carbs
```

Every step must be the file name of a real piece. Steps that are still drafts are left out of the public path. Readers see which steps they have opened; that is kept on their own device.

### Foods: `src/data/foods/oatmeal.json`

One JSON file per food. The page is built from the data.

```json
{
  "name": "Oatmeal (cooked rolled oats)",
  "description": "Carbs, fiber and net carbs in cooked oatmeal by the half cup and the cup.",
  "icon": "cereal",
  "coverCategory": "breakfast",
  "updatedAt": "2026-11-29",
  "draft": true,
  "portions": [
    { "label": "½ cup cooked", "grams": 117, "carbs": 14, "fiber": 2 },
    { "label": "1 cup cooked", "grams": 234, "carbs": 28, "fiber": 4 }
  ],
  "gi": { "value": 55, "note": "Average for porridge made from rolled oats in the 2008 international tables." },
  "notes": ["Oats swell as they cook. About ½ cup dry makes about 1 cup cooked."],
  "swaps": [{ "to": "½ cup of oatmeal with a boiled egg", "why": "Half the carbs of a full cup, with protein from the egg." }],
  "sources": [{ "title": "FoodData Central", "url": "https://fdc.nal.usda.gov/", "publisher": "U.S. Department of Agriculture" }]
}
```

`notes` and `swaps` are the page's own words. **A food with no notes or no swaps is kept out of search engines automatically** until both are filled in, so thin pages never reach Google. Leave `gi` out when no published value exists; never guess one.

## Building blocks you can use in a piece

No imports needed. Type them straight into the `.mdx` file.

| Block | What it does | Example |
| --- | --- | --- |
| `<Callout>` | A tinted box. `type` is `tip`, `note` or `caution` | `<Callout type="tip" title="A handy unit">One carb choice is about 15 g.</Callout>` |
| `<CarbTable>` | A carb table. Adds a Net carbs column when every row has `fiber` | `<CarbTable caption="Breakfast" rows={[{ food: 'Milk', portion: '1 cup', carbs: 12 }]} />` |
| `<PortionFit>` | A bar and one sentence: how a portion sits against a target | `<PortionFit food="cooked rice" carbs={30} per="⅔ cup" target={45} occasion="dinner" />` |
| `<GLTier>` | A glycemic load chip with its tier in words and bars | `<GLTier value={13} />` |
| `<Swap>` | An alternative, with the reason | `<Swap from="1 cup of juice" to="1 medium orange" why="About half the carbs, plus fiber." />` |
| `<Checklist>` | Empty tick boxes, good for printing | `<Checklist title="At the shelf" items={['Serving size', 'Total Carbohydrate']} />` |
| `<Steps>` | Big numbered steps. Wrap an ordinary numbered list | see below |
| `<Figure>` | A drawing from the illustration kit. `alt` is required | `<Figure name="plate" alt="A round dinner plate seen from above" caption="Start with a 9-inch plate." />` |
| `<AppCard>` | One quiet card about the app. Use once, mid-piece | `<AppCard />` or `<AppCard line="Your own sentence." />` |
| `<KeyTakeaways>` | A second takeaways box (the first comes from the frontmatter) | `<KeyTakeaways items={['…']} />` |
| `<FAQ>`, `<Sources>` | Extra question or source lists (the main ones come from the frontmatter) | `<FAQ items={[{ q: '…', a: '…' }]} />` |

```mdx
<Steps>

1. **Find the serving size.** It is at the top of the label.
2. **Find Total Carbohydrate.** This is the number to count.

</Steps>
```

Leave a blank line after `<Steps>` and before `</Steps>`.

`<Figure name="…">` takes any piece from the kit: `bag`, `bottle`, `box`, `can`, `jar`, `carton`, `bowl`, `plate`, `cup`, `spoon`, `fork`, `glass`, `leaf`, `sprout`, `tree1`, `tree2`, `tree3`, `barcode`, `label-card`, `nutrition`, `phone`, `cart`, `tote`, `shelf`. See them all at `/styleguide/`.

## Voice rules

Write for a tired adult in a grocery aisle. Plain, warm, direct, US English, about a 7th-grade reading level.

- Short sentences. One idea each.
- A food is not good or bad. A portion fits a target or it does not. Say "fits your target", "a portion that fits", "see alternatives".
- **Never use:** healthy, unhealthy, junk, cheat (as in "cheat meal"; "cheat sheet" is fine), guilt-free, forbidden, "bad food", AI-powered.
- **Never say Sopiva** controls, manages, treats, reverses, prevents or cures anything, and never promise anything about blood sugar or A1C. An article may explain blood sugar; the limit is on claims about the product.
- Never say anything negative about a brand or a product. Naming a brand as a plain fact is fine.
- Person-first in body text: "people with diabetes". "Diabetic" is fine in a title when it is the phrase people search for ("diabetic snacks").
- No fear, guilt or shame. No exclamation marks about risk.
- Numbers always carry a unit: "15 g", "½ cup".
- When the reader's medicine or dose could be affected, say so and point them to their care team. Never tell anyone how to dose.

The linter checks the banned words and the Sopiva claim words for you. It warns about "diabetics" in body text.

## Sources

- Every piece except a learning path needs at least one source, with a full `https://` link.
- Prefer primary sources: the ADA Standards of Care, CDC, NIDDK, FDA, USDA FoodData Central, and peer-reviewed tables for glycemic index.
- Add `year` only when the page shows a publication or review date. Do not guess a year.
- A number in the text should be traceable to one of the sources. If it is your own sum, show the sum.
- Cite in the frontmatter. The page numbers and lists them at the end.

## Authors and reviewers

Add a JSON file in `src/content/authors/`:

```json
{
  "name": "Jane Doe",
  "credentials": "RDN, CDCES",
  "role": "reviewer",
  "bio": "Two sentences about the person's background.",
  "avatar": "person",
  "photo": "/authors/jane-doe.jpg"
}
```

`photo` is optional; without it a drawn avatar is used. Real people only. The site ships with one placeholder author, and the linter will not let the placeholder sign a published piece.

"Reviewed by" appears on a page only when `reviewer` is set. The claim "Rules set and reviewed by a registered dietitian" is separate: it appears only when `rdSignOff` is `true` in `src/config/site.ts`.

## Before you publish a piece

1. A real author is set, and a reviewer if the piece gives health information.
2. Every number has a source.
3. `updatedAt` is today.
4. `npm run lint:content` passes.
5. `draft: false`.

## Bulk import

`npm run import -- file.csv` makes one draft per row. See `examples/import-sample.csv` for the columns. In CSV, separate tags with `;`, list items with `|`, and the parts of a source or FAQ pair with `::`. Use `\n` for a new line in the body. Existing files are skipped unless you add `--overwrite`.

After an import, run `npm run lint:content`, then read every piece. A script cannot check facts.
