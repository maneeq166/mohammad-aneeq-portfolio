import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pages } from '../src/seo.mjs';
import { render } from '../.prerender/entry-prerender.js';

for (const path of Object.keys(pages)) {
  const filename = join('dist', path.slice(1), 'index.html');
  const html = await readFile(filename, 'utf8');
  const root = '<div id="root"></div>';
  if (!html.includes(root)) throw new Error('Missing app root in ' + filename);
  const content = render(path);
  if (!content || !/<h[1-3][\s>]/.test(content)) {
    throw new Error('Missing rendered page content for ' + path);
  }
  await writeFile(filename, html.replace(root, () => '<div id="root">' + content + '</div>'));
  console.log('Prerendered', path);
}
