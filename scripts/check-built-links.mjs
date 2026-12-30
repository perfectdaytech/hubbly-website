// Fails the build if a link or image in dist/ still holds a placeholder.
// Markdown link targets do not run JSX, so `[x](mailto:{CONTACT.privacy})`
// ships the braces as written; use <a href={...}> in .mdx instead.
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
const ATTR = /\b(?:href|src)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;

const files = (await readdir(DIST, { recursive: true })).filter((f) => f.endsWith('.html'));
if (files.length === 0) throw new Error(`No HTML found in ${DIST}. Build the site first.`);

const bad = [];
for (const file of files) {
  const html = await readFile(join(DIST, file), 'utf8');
  for (const [, dq, sq] of html.matchAll(ATTR)) {
    const value = dq ?? sq;
    if (/[{}]|%7B|%7D/i.test(value)) bad.push(`${file}: ${value}`);
  }
}

if (bad.length) {
  console.error(`Unfilled placeholder in ${bad.length} link(s):\n${bad.join('\n')}`);
  process.exit(1);
}
console.log(`Links checked: ${files.length} pages, no unfilled placeholders.`);
