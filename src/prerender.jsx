
import { renderToString } from 'react-dom/server';
import App from './App';
import { categories, cataloguePath, editions, info, origin, productPath, products, routeFor, seoPath } from './catalogue';

const editorial = ['/', '/collections/', '/journal/', ...editions.map((item) => '/journal/' + item.slug + '/'), ...Object.keys(info).map((slug) => '/' + slug + '/')];
const aliases = ['/home/', ...categories.map((item) => item.path), ...Array.from({ length: 9 }, (_, i) => '/collections/page/' + (i + 2) + '/')];
const routes = [...new Set([...editorial, ...categories.map((item) => cataloguePath(item.slug)), ...products.map(productPath)])];
const utility = ['/enquiry/', '/saved/', '/404/'];
const deploymentPaths = [...new Set([...routes, ...aliases, ...utility])];

export function getPages() {
  return deploymentPaths.map((url) => {
    const meta = routeFor(url);
    const canonical = seoPath(url);
    const structured = meta.type === 'product' ? {
      '@context': 'https://schema.org', '@type': 'Product', name: meta.item.title, image: meta.item.images.map((pic) => origin + pic.full), description: meta.item.description.join(' '), sku: meta.item.reference || undefined, brand: { '@type': 'Brand', name: 'Sia Gems' },
    } : { '@context': 'https://schema.org', '@type': 'Organization', name: 'Sia Gems', url: origin, email: 'info@siagems.com' };
    return {
      url, canonical: origin + canonical, body: renderToString(<App initialPath={url} />),
      title: meta.title + ' | Sia Gems', description: meta.description || '',
      image: origin + (meta.image || '/media/editorial/zultanite-1400.webp'), structured,
      index: routes.includes(url),
    };
  });
}

