// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';

// Old address -> new address. Edit redirects.json; no code change is needed.
const redirects = Object.fromEntries(
  Object.entries(JSON.parse(fs.readFileSync(new URL('./redirects.json', import.meta.url), 'utf8'))).filter(([from]) => from.startsWith('/')),
);

/*
 * The sitemap lists only pages that search engines may index. Each built page is read back:
 * a page marked "noindex" (drafts, placeholder legal pages, empty lists, search, 404) or a
 * forwarding page from redirects.json is left out. Nothing needs to be listed by hand.
 */
let outDir = new URL('./dist/', import.meta.url);
/** @type {import('astro').AstroIntegration} */
const rememberOutDir = { name: 'remember-out-dir', hooks: { 'astro:config:done': ({ config }) => void (outDir = config.outDir) } };
/** @param {string} page */
function indexable(page) {
  const path = new URL(page).pathname;
  if (path.startsWith('/styleguide/')) return false;
  try {
    const html = fs.readFileSync(new URL(`.${path}index.html`, outDir), 'utf8');
    return !/<meta name="robots" content="noindex/.test(html) && !/http-equiv="refresh"/.test(html);
  } catch {
    return false;
  }
}

// Static site for GitHub Pages at https://getsopiva.com
export default defineConfig({
  site: 'https://getsopiva.com',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
  redirects,
  integrations: [rememberOutDir, mdx(), sitemap({ filter: indexable })],
});
