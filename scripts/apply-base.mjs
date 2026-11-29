/**
 * Makes the built site work from a sub-folder, for previews.
 *
 * The site is written to live at the root of its own domain (https://getsopiva.com/), so every
 * link starts with "/". Until that domain is connected, GitHub Pages serves the site from
 * https://<user>.github.io/<repo>/, where those links would point at the wrong place.
 *
 * The deploy workflow asks GitHub where the site will be served. If the answer is a sub-folder,
 * it runs this script on dist/ after the build and all checks:
 *
 *   BASE_PATH=/sp-site node scripts/apply-base.mjs
 *
 * It puts the folder in front of every root link in the HTML, CSS and scripts, and marks every
 * page "noindex" so search engines ignore the preview. With a custom domain GitHub reports no
 * sub-folder, this script is skipped, and the site is published exactly as built.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const DIST = path.join(ROOT, process.argv[2] ?? 'dist');
const base = (process.env.BASE_PATH ?? '').trim().replace(/\/+$/, '');

if (!base) {
  console.log('apply-base: no BASE_PATH, so the site stays at the root. Nothing to do.');
  process.exit(0);
}
if (!/^\/[\w.-]+(\/[\w.-]+)*$/.test(base)) {
  console.error(`apply-base: BASE_PATH must look like /folder, got "${base}"`);
  process.exit(1);
}
const marker = path.join(DIST, '.base-applied');
if (fs.existsSync(marker)) {
  console.error('apply-base: this build has already been moved to a sub-folder. Build again first.');
  process.exit(1);
}

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
}

const SEARCH_IMPORT = /import\(`\/pagefind\//g;
let pages = 0;
let changed = 0;

for (const file of walk(DIST)) {
  const inPagefind = file.includes(`${path.sep}pagefind${path.sep}`);
  let out;
  if (file.endsWith('.html')) {
    const html = fs.readFileSync(file, 'utf8');
    out = html
      // href="/…", src="/…", action="/…" but not "//host/…"
      .replace(/\b(href|src|action)="\/(?!\/)/g, `$1="${base}/`)
      // forwarding pages made from redirects.json
      .replace(/(http-equiv="refresh" content="[^"]*?url=)\/(?!\/)/gi, `$1${base}/`)
      .replace(SEARCH_IMPORT, `import(\`${base}/pagefind/`);
    if (!/<meta name="robots" content="noindex/.test(out)) out = out.replace(/<head>/, '<head><meta name="robots" content="noindex">');
    pages++;
  } else if (file.endsWith('.css') && !inPagefind) {
    out = fs.readFileSync(file, 'utf8').replace(/url\((['"]?)\/(?!\/)/g, `url($1${base}/`);
  } else if (file.endsWith('.js') && !inPagefind) {
    out = fs.readFileSync(file, 'utf8').replace(SEARCH_IMPORT, `import(\`${base}/pagefind/`);
  } else {
    continue;
  }
  if (out !== fs.readFileSync(file, 'utf8')) {
    fs.writeFileSync(file, out);
    changed++;
  }
}

fs.writeFileSync(marker, `${base}\n`);
console.log(`apply-base: moved the site under ${base}/ (${changed} files changed, ${pages} pages marked noindex).`);
