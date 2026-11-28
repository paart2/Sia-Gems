
import { writeFile, mkdir, stat } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import path from 'node:path';

const origin = 'https://siagems.com';
const endpoints = {
  products: '/wp-json/wc/store/v1/products?per_page=100&page=',
  categories: '/wp-json/wc/store/v1/products/categories?per_page=100',
  pages: '/wp-json/wp/v2/pages?per_page=100&_fields=slug,title,content',
};
const curl = promisify(execFile);
const binary = process.platform === 'win32' ? 'curl.exe' : 'curl';
const fetchJson = async (url) => JSON.parse((await curl(binary, ['-fsSL', '--retry', '2', '--max-time', '65', origin + url], { maxBuffer: 25_000_000 })).stdout);
const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', hellip: '…', deg: '°', times: '×', copy: '©' };
const decode = (value = '') => value.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (whole, code) => {
  if (code.startsWith('#')) {
    const number = code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : Number(code.slice(1));
    return number > 0 && number <= 0x10ffff ? String.fromCodePoint(number) : whole;
  }
  return entities[code] ?? whole;
});
const clean = (html) => decode(html.replace(/<!--[\s\S]*?-->|<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
const blocks = (html) => html
  .replace(/<(script|style|select|textarea|form)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
  .replace(/<\/(?:p|div|li|h[1-6]|blockquote|tr)>|<br\b[^>]*>/gi, '\n')
  .split('\n').map(clean).filter(Boolean);

const assets = new Map();
function collectMedia(source, name) {
  const extension = new URL(source).pathname.split('.').pop().toLowerCase();
  const local = '/media/catalogue/' + name + '.' + extension;
  assets.set(local, source);
  return local;
}
function productImage(image) {
  const sizes = image.srcset.split(',').map((part) => {
    const [url, width] = part.trim().split(/\s+/);
    return { url, width: parseInt(width) };
  }).filter((part) => part.width).sort((a, b) => a.width - b.width);
  const card = sizes.find((part) => part.width >= 530)?.url || image.src;
  const full = sizes.find((part) => part.width >= 980)?.url || image.src;
  return {
    card: collectMedia(card, image.id + '-card'),
    full: collectMedia(full, image.id + '-detail'),
    alt: decode(image.alt || image.name),
  };
}
async function fetchProducts() {
  const { stdout } = await curl(binary, [
    '-fsSL', '--retry', '2', '--max-time', '65', '--write-out', '\n%header{x-wp-totalpages},%header{x-wp-total}',
    origin + endpoints.products + '1',
  ], { maxBuffer: 25_000_000 });
  const divider = stdout.lastIndexOf('\n');
  const [pageCount, itemCount] = stdout.slice(divider + 1).split(',').map(Number);
  if (!pageCount || !itemCount) throw new Error('The catalogue API did not provide pagination totals.');
  const first = JSON.parse(stdout.slice(0, divider));
  const rest = await Promise.all(Array.from({ length: pageCount - 1 }, (_, index) => fetchJson(endpoints.products + (index + 2))));
  const records = first.concat(...rest);
  if (records.length !== itemCount) throw new Error('The downloaded catalogue does not match the published item count.');
  return records;
}

const [records, categories, pages] = await Promise.all([fetchProducts(), fetchJson(endpoints.categories), fetchJson(endpoints.pages)]);
const products = records.map((p) => {
  const specifications = blocks(p.short_description);
  return {
    id: p.id, slug: p.slug, title: decode(p.name), categories: p.categories.map((item) => item.slug),
    specifications, description: blocks(p.description), images: p.images.map(productImage),
    reference: specifications.find((line) => /^reference\b/i.test(line))?.split(':').slice(1).join(':').trim() || '',
  };
});
if (new Set(products.map((p) => p.slug)).size !== products.length || products.some((p) => !p.images.length)) {
  throw new Error('The catalogue contains duplicate slugs or a product without photographs.');
}
const info = {};
for (const page of pages) {
  if (!['about', 'services', 'warranty', 'contact', 'birthstones', 'privacy-policy', 'terms-conditions', 'shipping-policy', 'refund_returns'].includes(page.slug)) continue;
  const html = page.content.rendered;
  info[page.slug] = { title: decode(page.title.rendered), blocks: blocks(html) };
  if (['about', 'services'].includes(page.slug)) {
    const images = [...html.matchAll(/<img[^>]*\bsrc="([^"]+)"/g)].map((match) => decode(match[1])).filter((url) => url.startsWith(origin + '/wp-content/uploads/'));
    info[page.slug].images = [...new Set(images)].slice(0, 4).map((source, i) => collectMedia(source, page.slug + '-' + (i + 1)));
  }
}
const output = { products, categories: categories.map((c) => ({ id: c.id, name: decode(c.name), slug: c.slug, path: new URL(c.permalink).pathname, parent: c.parent, count: c.count })), info };
await mkdir('public/media/catalogue', { recursive: true });
await writeFile('src/data/catalogue.json', JSON.stringify(output, null, 2) + '\n');
const pending = [...assets];
const failures = [];
await Promise.all(Array.from({ length: 12 }, async () => {
  while (pending.length) {
    const [local, source] = pending.pop();
    const target = path.join('public', local);
    try {
      if (!(await stat(target).catch(() => null))?.size) {
        await curl(binary, ['-fsSL', '--retry', '2', '--max-time', '45', source, '-o', target]);
      }
    } catch {
      failures.push([local, source]);
    }
  }
}));
console.log(products.length + ' products, ' + categories.length + ' categories, ' + assets.size + ' local images');
if (failures.length) throw new Error(JSON.stringify(failures));

