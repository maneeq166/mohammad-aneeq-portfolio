import { readFile, stat } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { pages, getPageSeo, getStructuredData } from '../src/seo.mjs';
const base = 'https://mohammad-aneeq.netlify.app';
const read = file => readFile('dist/' + file, 'utf8');
const paths = Object.keys(pages);
const sitemap = await read('sitemap.xml');
const seenTitles = new Set(), seenDescriptions = new Set();
for (const path of paths) {
  const html = await read(path.slice(1) + (path === '/' ? '' : '/') + 'index.html');
  const metadata = getPageSeo(path);
  assert(html.includes('href="' + metadata.url + '"'), path + ' canonical');
  assert(sitemap.includes('<loc>' + metadata.url + '</loc>'), path + ' sitemap');
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert(title && !seenTitles.has(title), path + ' title');
  assert(description && !seenDescriptions.has(description), path + ' description');
  seenTitles.add(title); seenDescriptions.add(description);
  if (path.startsWith('/projects/')) {
    assert(html.includes('class="architecture"'), path + ' architecture diagram');
    assert.equal((html.match(/class="flow-stop"/g) || []).length, 6, path + ' diagram steps');
    const transcript = html.match(/<details class="flow-text">([\s\S]*?)<\/details>/)?.[1] || '';
    assert.equal((transcript.match(/<ol>/g) || []).length, 3, path + ' workflow count');
    assert.equal((transcript.match(/<li>/g) || []).length, 18, path + ' workflow descriptions');
  }
  const json = JSON.parse(html.match(/id="structured-data">([\s\S]*?)<\/script>/)[1]);
  assert.deepEqual(json, getStructuredData(path));
  assert(html.includes('<main>') && /<h[1-3][ >]/.test(html), path + ' prerender');
  assert(html.includes('property="og:title"') && html.includes('name="twitter:title"'));
  for (const match of html.matchAll(/(?:href|src)="(\/[^"#?]*)(?:#[^"]*)?"/g)) {
    const href = match[1].replace(/\/$/, '') || '/';
    if (paths.includes(href)) continue;
    if (href.startsWith('//')) continue;
    await stat('dist' + href).catch(() => { throw Error(path + ' missing internal file ' + href); });
  }
}
assert.equal((sitemap.match(/<loc>/g)||[]).length, 14);
assert((await read('robots.txt')).includes(base + '/sitemap.xml'));
const home = await read('index.html'), contact = await read('contact/index.html');
for (const term of ['Software Engineer', 'Discuss Your Project', 'View Resume', '/contact#enquiry', 'June 2026', 'Bachelor of Technology in Computer Science', '/media']) assert(home.includes(term), term);
assert(!home.includes('Cultural') && !home.includes('20-minute free consultation'));
assert(contact.includes('Send Enquiry') && contact.includes('name="project-enquiry"') && contact.includes('id="enquiry"'));
assert(!/free consultation/i.test(contact));
const skeleton = await read('__forms.html');
for (const field of ['name','email','service','message','bot-field','form-name']) assert(contact.includes('name="'+field+'"') && skeleton.includes('name="'+field+'"'));
assert((await read('404.html')).includes('noindex'));
assert((await read('_headers')).includes('Content-Security-Policy-Report-Only:'));
console.log('PASS: '+paths.length+' HTML routes, unique metadata, sitemap/robots, structured-data consistency, internal assets/links, enquiry schema, 404 and headers.');
