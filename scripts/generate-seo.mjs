import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pages, SITE_URL, getPageSeo, getStructuredData } from '../src/seo.mjs';

const escapeHtml = (value) => value.replace(/&/g, '&amp;')
  .replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function replaceRequired(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error('Missing SEO template element: ' + pattern);
  return html.replace(pattern, () => replacement);
}

export async function generateSeoPages(outDir) {
  const template = await readFile(join(outDir, 'index.html'), 'utf8');
  for (const path of Object.keys(pages)) {
    const { title, description, socialDescription, url } = getPageSeo(path);
    let html = replaceRequired(template, /<title>[^<]*<\/title>/, '<title>' + escapeHtml(title) + '</title>');
    const fields = [
      ['name', 'description', description],
      ['property', 'og:title', title],
      ['property', 'og:description', socialDescription],
      ['property', 'og:url', url],
      ['name', 'twitter:title', title],
      ['name', 'twitter:description', socialDescription],
    ];
    for (const [attribute, key, value] of fields) {
      const pattern = new RegExp('<meta\\s+' + attribute + '="' + key + '"\\s+content="[^"]*"\\s*/?>');
      html = replaceRequired(html, pattern, '<meta ' + attribute + '="' + key + '" content="' + escapeHtml(value) + '" />');
    }
    html = replaceRequired(html, /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/, '<link rel="canonical" href="' + url + '" />');
    html = replaceRequired(html, /<script type="application\/ld\+json" id="structured-data">[\s\S]*?<\/script>/,
      '<script type="application/ld+json" id="structured-data">' + JSON.stringify(getStructuredData(path)).replace(/</g, '\\u003c') + '</script>');
    const dir = join(outDir, path.slice(1));
    await mkdir(dir, { recursive: true });
    await writeFile(join(dir, 'index.html'), html);
  }

  const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n'
    + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + Object.keys(pages).map(path => '  <url><loc>' + getPageSeo(path).url + '</loc></url>').join('\n')
    + '\n</urlset>\n';

  await writeFile(join(outDir, 'sitemap.xml'), sitemap);
  await writeFile(join(outDir, 'robots.txt'), 'User-agent: *\nAllow: /\n\nSitemap: ' + SITE_URL + '/sitemap.xml\n');
  // Rewrite only defined routes; do not turn unknown URLs into soft 404s.
  await writeFile(join(outDir, '_redirects'), Object.keys(pages).filter(path => path !== '/')
    .map(path => path + ' ' + path + '/index.html 200').join('\n') + '\n');
}
