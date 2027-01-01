import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pages } from '../src/seo.mjs';
import { render } from '../.prerender/entry-prerender.js';

// Vite splits out the lazy project route's CSS. Load it on direct visits too.
const assets = await readdir('dist/assets');
const projectCss = assets.find(file => /^ProjectDetail-.*\.css$/.test(file));

for (const path of Object.keys(pages)) {
  const filename = join('dist', path.slice(1), 'index.html');
  let html = await readFile(filename, 'utf8');
  if (projectCss && path.startsWith('/projects/')) {
    html = html.replace('</head>', '<link rel="stylesheet" crossorigin href="/assets/' + projectCss + '" />\n  </head>');
  }
  const root = '<div id="root"></div>';
  if (!html.includes(root)) throw new Error('Missing app root in ' + filename);
  const content = render(path);
  if (!content || !/<h[1-3][\s>]/.test(content)) {
    throw new Error('Missing rendered page content for ' + path);
  }
  await writeFile(filename, html.replace(root, () => '<div id="root">' + content + '</div>'));
  console.log('Prerendered', path);
}
