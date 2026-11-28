
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { getPages } from '../.prerender/prerender.js';

const output = path.resolve('dist');
const template = await readFile(path.join(output, 'index.html'), 'utf8');
const encode = (value) => value.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
const pages = getPages();
for (const page of pages) {
  const preloadTags = page.body.match(/<link rel="preload"[^>]*\/>/g) || [];
  const app = page.body.replace(/<link rel="preload"[^>]*\/>/g, '');
  const body = template
    .replace('</head>', () => preloadTags.join('') + '</head>')
    .replace(/<title>.*?<\/title>/, () => '<title>' + encode(page.title) + '</title>')
    .replace(/(<meta name="description" content=")[^"]+/, (_, start) => start + encode(page.description))
    .replace(/(<meta name="robots" content=")[^"]+/, (_, start) => start + (page.index ? 'index,follow' : 'noindex,follow'))
    .replace(/(<link rel="canonical" href=")[^"]+/, (_, start) => start + encode(page.canonical))
    .replace(/(<meta property="og:title" content=")[^"]+/, (_, start) => start + encode(page.title))
    .replace(/(<meta property="og:description" content=")[^"]+/, (_, start) => start + encode(page.description))
    .replace(/(<meta property="og:url" content=")[^"]+/, (_, start) => start + encode(page.canonical))
    .replace(/(<meta property="og:image" content=")[^"]+/, (_, start) => start + encode(page.image))
    .replace('<script id="structured-data" type="application/ld+json"></script>', () => '<script id="structured-data" type="application/ld+json">' + JSON.stringify(page.structured).replace(/</g, '\\u003c') + '</script>')
    .replace('<div id="root"></div>', () => '<div id="root">' + app + '</div>');
  const dir = path.join(output, page.url);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, 'index.html'), body);
  if (page.url === '/404/') await writeFile(path.join(output, '404.html'), body);
}
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + pages.filter((page) => page.index).map((page) => '  <url><loc>' + encode(page.canonical) + '</loc></url>').join('\n') + '\n</urlset>\n';
await writeFile(path.join(output, 'sitemap.xml'), sitemap);
console.log('Generated ' + pages.length + ' HTML pages and ' + pages.filter((page) => page.index).length + ' sitemap URLs.');

