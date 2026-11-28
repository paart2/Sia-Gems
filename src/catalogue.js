
import catalogue from './data/catalogue.json';

export const { products, categories, info } = catalogue;
export const origin = 'https://siagems.com';
export const email = 'info@siagems.com';
export const whatsapp = (import.meta.env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, '');
export const cataloguePath = (slug = '') => '/collections/' + (slug ? 'cf-' + slug + '/' : '');
export const productPath = (item) => '/product/' + item.slug + '/';
export const enquiryPath = (item) => '/enquiry/' + (item ? '?product=' + encodeURIComponent(item.slug) : '');
export const category = (slug) => categories.find((item) => item.slug === slug);
export const findProduct = (slug) => products.find((item) => item.slug === slug);
export const fromCategory = (slug) => products.filter((item) => item.categories.includes(slug));
export const forms = {
  '/contact/': { kicker: 'Client services', title: 'Contact the house', intro: 'For questions about a piece, our design services or an existing order, write to Sia Gems.' },
  '/enquiry/': { kicker: 'Private consultation', title: 'Let’s begin with a conversation', intro: 'Tell us what caught your eye or what you have in mind. We’ll guide you through the details personally.' },
};
export const editions = [
  {
    slug: 'zultanite', name: 'Zultanite', note: 'Colour-change diaspore',
    title: 'Gemstones in', italic: 'a different light.',
    intro: 'Discover fine jewellery and remarkable gemstones, chosen for the way they catch the light.',
    tones: ['Pale olive and champagne in daylight', 'Blush and warm rose under incandescent light'],
    article: 'Zultanite is a colour-changing variety of diaspore. A stone can appear yellowish green in daylight and take on a pinkish or warmer cast under incandescent light. The strength of the effect varies from stone to stone and with the light source.',
  },
  {
    slug: 'alexandrite', name: 'Alexandrite', note: 'Colour-change chrysoberyl',
    title: 'The poetry of', italic: 'changing light.',
    intro: 'Discover alexandrite in fine jewellery, a gemstone with a character that shifts with its surroundings.',
    tones: ['Blue-green in daylight', 'Reddish purple under incandescent light'],
    article: 'Alexandrite is a variety of chrysoberyl. It can appear green to bluish green in daylight and red to purplish red under incandescent light. The visible change depends on the particular stone and the spectrum of the light source.',
  },
  {
    slug: 'tanzanite', name: 'Tanzanite', note: 'Blue-violet zoisite',
    title: 'Where blue', italic: 'meets violet.',
    intro: 'Explore fine jewellery set with tanzanite, admired for its depth of blue and violet.',
    article: 'Tanzanite is a blue to violet variety of zoisite. Its pleochroism can bring different colours into view as the crystal is seen from different directions. The orientation of a finished stone influences its face-up colour.',
  },
];
export function canonicalPath(pathname) {
  return pathname.replace(/\/+$/, '') + '/';
}
export function seoPath(path) {
  if (path === '/home/') return '/';
  if (path.startsWith('/collections/page/')) return '/collections/';
  if (path.startsWith('/product-category/')) return cataloguePath(path.split('/').filter(Boolean).at(-1));
  return path;
}

export function routeFor(pathname) {
  const path = canonicalPath(pathname);
  const parts = path.split('/').filter(Boolean);
  if (!parts.length || path === '/home/') return { type: 'home', title: 'Fine Gemstones & Jewellery', description: 'Discover Sia Gems, an independent fine jewellery house and gemstone catalogue. Explore the collection and arrange a private enquiry.' };
  if (parts[0] === 'product' && parts.length === 2) {
    const item = findProduct(parts[1]);
    if (item) return { type: 'product', item, title: item.title, description: item.specifications.join(' · ').slice(0, 165), image: item.images[0].full };
  }
  if (parts[0] === 'product-category' || parts[0] === 'collections') {
    const segment = parts.at(-1).replace(/^cf-/, '');
    const selected = (parts[1] === 'page' || parts.length === 1) ? undefined : category(segment);
    if (selected || parts.length === 1 && parts[0] === 'collections' || parts[1] === 'page' && /^\d+$/.test(parts[2])) {
      return { type: 'collection', selected, title: selected?.name || 'The Collections', description: 'Explore the Sia Gems fine jewellery catalogue by gemstone, metal and style.' };
    }
  }
  if (path === '/saved/') return { type: 'saved', title: 'Saved Pieces', description: 'Revisit your saved pieces from Sia Gems.' };
  if (forms[path]) return { type: 'form', path, title: forms[path].title, description: forms[path].intro };
  if (path === '/journal/') return { type: 'journal', title: 'The Gemstone Journal', description: 'Explore the colours, character and stories of the gemstones at Sia Gems.' };
  if (parts[0] === 'journal' && parts.length === 2) {
    const edition = editions.find((item) => item.slug === parts[1]);
    if (edition) return { type: 'article', edition, title: edition.name, description: edition.article };
  }
  if (parts.length === 1 && info[parts[0]]) return { type: 'info', slug: parts[0], title: info[parts[0]].title, description: info[parts[0]].blocks.find((line) => line.length > 45)?.slice(0, 160) };
  return { type: 'missing', title: 'Page unavailable', description: 'Continue exploring the Sia Gems catalogue.' };
}
export function whatsappLink(item) {
  const detail = item ? ' about ' + item.title + (item.reference ? ' (' + item.reference + ')' : '') : '';
  const url = item ? '\n' + origin + productPath(item) : '';
  return whatsapp ? 'https://wa.me/' + whatsapp + '?text=' + encodeURIComponent('Hello Sia Gems, I’d like to enquire' + detail + '.' + url) : '';
}

