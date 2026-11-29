# Sopiva website (getsopiva.com)

Marketing site and diabetes nutrition library for **Sopiva**, built with [Astro](https://astro.build) as a fully static site and hosted on GitHub Pages.

**Status: all five build phases are done.** What is left is the owner's list: a real author and dietitian review for the seed pieces, the legal text, the App Store link, the email and analytics settings. See `TODO(owner)` in the code (`grep -rn "TODO(owner)" src`).

To add content, read **[CONTENT_GUIDE.md](CONTENT_GUIDE.md)**.

## Run it

```bash
npm install
npm run dev             # http://localhost:4321  (drafts are shown)
npm run build           # the real site in dist/, drafts left out, search index built
npm run build:preview   # the same, with drafts included, for a private look
npm run preview         # serve dist/ locally
npm run check           # type-check Astro and TypeScript
npm run lint:content    # voice rules, sources, links and alt text
npm run test:tools      # checks the arithmetic behind the free tools
npm run check:site      # checks the built site in dist/ (run after a build)
npm run lighthouse      # Lighthouse budgets on the built site (needs Chrome)
npm run new -- article "Title"      # start a new piece
npm run import -- content.csv       # bulk import (see examples/import-sample.csv)
```

Needs Node 22 or newer.

## Where things are

| Path | What |
| --- | --- |
| `src/config/site.ts` | Domain, App Store link, `appStoreLive`, email, analytics, contact, company details, social, `rdSignOff`, `legalFinal`, `cookieNotice`, `ecologiProfile`, privacy statements |
| `src/config/nav.ts` | Header, mobile menu and footer links |
| `src/config/tools.ts` | The list of free tools |
| `redirects.json` | Old address to new address. Edit and rebuild |
| `src/config/categories.ts` | Library categories, their icons and the pieces their covers may use |
| `src/data/features.json` | Every feature with a `status` of `live`, `coming` or `hidden` |
| `src/styles/tokens.css` | Colours, type, spacing, radius and motion. The only source of colour and type |
| `src/components/brand/` | Wordmark (with the intro animation), app icon, loader, App Store button |
| `src/components/illustrations/` | The illustration kit, category icons and `CoverArt` |
| `src/components/app/` | Drawings of the app: phone frame, scanner and result screen. The only place verdict colours may appear |
| `src/components/home/` | The home page sections, one file each |
| `src/data/sample-food.ts` | The invented sample foods and their numbers used in the demos |
| `src/content.config.ts` | The rules every content file is checked against |
| `src/content/library/` | Articles, recipes, cheat sheets, glossary terms and learning paths (`.mdx`) |
| `src/content/authors/` | Authors and reviewers |
| `src/data/foods/` | One JSON file per food page |
| `src/components/mdx/` | The building blocks writers use inside a piece |
| `src/pages/learn/`, `src/pages/foods/` | The library and food page templates |
| `src/lib/og.ts` | Share images, drawn when the site builds |
| `src/pages/*.astro` | The marketing pages, one file each |
| `src/pages/tools/` | The free tools. Their arithmetic is in `src/lib/tools.ts` |
| `src/pages/press/` | The press kit. Logo and icon files are made at build time from `src/lib/brand-svg.ts` |
| `src/data/faq.ts` | Questions and answers for `/faq/` and the pricing page |
| `src/data/social-proof.json` | Testimonials and press coverage. Empty, so nothing shows. Real entries only |
| `scripts/` | `new`, `import`, the content linter, the tool tests and the built-site check |
| `lighthouserc.cjs` | The Lighthouse budgets |
| `src/pages/styleguide.astro` | `/styleguide/`, which shows all of the above |
| `public/fonts/` | Self-hosted Outfit and Inter with their OFL licences |

## Common changes

- **App Store goes live:** in `src/config/site.ts`, set `appStoreUrl` and change `appStoreLive` to `true`. Every button switches from "Coming soon to the App Store".
- **Publish a piece:** set `draft: false` in its file once it has a real author and has been reviewed. The seed pieces are all drafts.
- **A feature ships:** in `src/data/features.json`, change its `status` from `coming` to `live`.
- **Dietitian sign-off is done:** set `rdSignOff: true`. Until then the dietitian claim is not shown anywhere. Re-read `/how-we-rate/` against the final rules first.
- **Legal pages:** Privacy, Terms, Cookies and the Medical disclaimer are written out, using the company details in `site.company` (taken from infilogicsystems.com). Before the app is released, re-read "The Sopiva app" on `/privacy/` against the build you ship and your App Store privacy answers, and change `legalUpdated` whenever the text changes. Setting `legalFinal: false` puts a "Draft" banner on all four and hides them from search engines.
- **Company details change:** edit `site.company` (name, address, phone, courts). The legal pages, contact page and footer follow.
- **Cookie notice:** the small notice on a first visit is on because `cookieNotice` is `true`. The site sets no cookies, so it is a notice, not a consent wall. If you ever add a cookie or a tracker, list it on `/cookies/` first.
- **Real trees go live:** set the `real-trees` feature to `live` in `src/data/features.json`. The home page, `/garden/`, pricing, questions, privacy and terms all switch from "Coming soon" wording to plain wording. `hidden` removes every mention. Put the public Ecologi page in `ecologiProfile` once it exists.
- **Turn on the meal plan sign-up:** paste the provider's form address into `email.action`. The form is plain HTML, so no provider script is loaded. Set the provider's "after sign-up" page to `https://getsopiva.com/thanks/`.
- **Turn on analytics:** set `analytics.provider` to `plausible` or `cloudflare` and fill in `id`. No ad tracker may ever be added to this site.
- **A page moves:** add the old and new address to `redirects.json`.
- **A real testimonial or press article arrives:** add it to `src/data/social-proof.json`. The sections appear by themselves.
- **Change the menu:** edit `src/config/nav.ts`.
- **Add a category icon:** add a key to `src/components/illustrations/kit/icons.ts`.
- **Add a library category:** add an entry to `src/config/categories.ts`.

## Illustrations

```astro
<Illustration name="bag" icon="snacks" />                          <!-- a pack with its backdrop -->
<Illustration name="cup" label="½" fill={0.5} backdrop={false} />  <!-- a measuring cup, no backdrop -->
<CategoryIcon name="cereal" size={32} />
<CoverArt category="breakfast" seed={slug} />                      <!-- unique per slug, always the same for one slug -->
```

Rules: the sun dot appears at most once per view (pass `sun={false}` when a view already has its accent); verdict colours stay inside `src/components/app/`.

## Deploy to GitHub Pages

1. Push this repository to GitHub. In **Settings > Pages**, set **Source** to **GitHub Actions**.
2. The workflow in `.github/workflows/deploy.yml` builds and deploys on every push to `main`.
3. `public/CNAME` already holds `getsopiva.com`. At your domain registrar, point the domain at GitHub Pages (four `A` records for the apex, and a `CNAME` for `www` to `<user>.github.io`), then tick **Enforce HTTPS** in the Pages settings.

## Preview before the domain is connected

Until getsopiva.com is set as the custom domain in Settings → Pages, GitHub serves the site at `https://<user>.github.io/<repo>/`. The workflow detects that and runs `scripts/apply-base.mjs`, which moves every link under that folder and marks every page `noindex`, so the preview works and search engines ignore it. Once the custom domain is set, the next deploy publishes the site at the root, unchanged. Pages must use **Source: GitHub Actions**, not "Deploy from a branch".

## Checks that run on every deploy

The workflow stops, and nothing is published, if any of these fail:

1. `lint:content`: voice rules, sources, descriptions, alt text and links in the library.
2. `test:tools`: the sums behind the free tools.
3. `check`: types.
4. `build`, then `check:site`: every built page has a unique title and description, one main heading, working links and valid structured data; article pages stay under 90 KB of script; no advertising tracker is present; no brand-banned word, dietitian claim or Ecologi mention has slipped in.
5. `lighthouse`: 95 or more in all four categories, largest element painted within 2.0 s, layout shift under 0.05, on seven fixed pages plus the first published article and food page.

The sitemap lists only pages that search engines may index; drafts, placeholder legal pages, empty lists and forwarding pages are left out automatically.

## Fonts

Outfit and Inter are self-hosted under the SIL Open Font License. The licence files sit beside the fonts in `public/fonts/`. Body text uses the system font first (San Francisco on Apple devices), with Inter as the fallback.
