/**
 * Lighthouse CI: the performance budgets from the build brief, checked on every deploy.
 *   npm run build && npm run lighthouse
 *
 * It tests the built site in dist/ on a simulated mid-range phone. The pages below are always
 * tested; the first published article and food page are added when they exist.
 * The deploy stops if any page scores under 95 in any category, if the largest element takes
 * longer than 2.0 s to appear, or if the layout shifts by more than 0.05.
 */
const fs = require('node:fs');
const path = require('node:path');

const dist = path.join(__dirname, 'dist');
const pages = ['/', '/how-it-works/', '/pricing/', '/tools/', '/tools/label-decoder/', '/learn/', '/faq/'];

// Add one published article and one published food page, if there are any.
const reserved = ['glossary', 'paths', 'topics', 'tags', 'authors', 'latest'];
const indexable = (rel) => {
  try {
    return !/<meta name="robots" content="noindex/.test(fs.readFileSync(path.join(dist, rel, 'index.html'), 'utf8'));
  } catch {
    return false;
  }
};
const firstIn = (dir, skip = []) => {
  try {
    const name = fs.readdirSync(path.join(dist, dir)).sort().find((n) => !skip.includes(n) && indexable(path.join(dir, n)));
    return name ? `/${dir}/${name}/` : undefined;
  } catch {
    return undefined;
  }
};
for (const extra of [firstIn('learn', reserved), firstIn('foods')]) if (extra) pages.push(extra);

module.exports = {
  ci: {
    collect: {
      staticDistDir: './dist',
      url: pages.map((p) => `http://localhost${p}`),
      numberOfRuns: 3,
      settings: { chromeFlags: '--headless=new --no-sandbox' },
    },
    assert: {
      aggregationMethod: 'median-run',
      assertions: {
        'categories:performance': ['error', { minScore: 0.95 }],
        'categories:accessibility': ['error', { minScore: 0.95 }],
        'categories:best-practices': ['error', { minScore: 0.95 }],
        'categories:seo': ['error', { minScore: 0.95 }],
        'largest-contentful-paint': ['error', { maxNumericValue: 2000 }],
        'cumulative-layout-shift': ['error', { maxNumericValue: 0.05 }],
      },
    },
    upload: { target: 'filesystem', outputDir: './.lighthouseci' },
  },
};
