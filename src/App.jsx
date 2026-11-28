
import legacySaved from './data/legacy-saved.json';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Bookmark, Menu, X } from 'lucide-react';
import HeroSection, { GemImage, GemTreatment, LightControl } from './components/HeroSection';
import { Collection, Product, ProductCard, Saved } from './components/CataloguePages';
import { Contact, Information } from './components/InformationPages';
import { canonicalPath, cataloguePath, editions, email, fromCategory, origin, routeFor, seoPath } from './catalogue';

const nav = [['Collections', '/collections/'], ['The House', '/about/'], ['Journal', '/journal/'], ['Birthstones', '/birthstones/'], ['Bespoke', '/services/']];
const footerLinks = [
  [['Collections', '/collections/'], ['The House', '/about/'], ['Gemstone Journal', '/journal/'], ['Birthstones', '/birthstones/']],
  [['Bespoke design', '/services/'], ['Contact', '/contact/'], ['Lifetime guarantee', '/warranty/'], ['Enquiries', '/enquiry/']],
];
const policies = [['Privacy', '/privacy-policy/'], ['Terms', '/terms-conditions/'], ['Shipping', '/shipping-policy/'], ['Returns', '/refund_returns/']];
const initialLocation = () => ({ pathname: window.location.pathname, search: window.location.search, hash: window.location.hash });

function useSiteNavigation(initialPath) {
  const [location, setLocation] = useState(() => initialPath ? { pathname: initialPath, search: '', hash: '' } : initialLocation());
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    function goBack() { setLocation(initialLocation()); }
    function navigate(event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target.closest('a[href]');
      if (!anchor || anchor.target || anchor.hasAttribute('download')) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin || !['http:', 'https:'].includes(url.protocol)) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search && url.hash) return;
      event.preventDefault();
      const next = url.pathname + url.search + url.hash;
      if (next === window.location.pathname + window.location.search + window.location.hash) {
        window.scrollTo(0, 0);
        return;
      }
      history.pushState(null, '', next);
      setLocation(initialLocation());
    }
    document.addEventListener('click', navigate);
    window.addEventListener('popstate', goBack);
    return () => {
      document.removeEventListener('click', navigate);
      window.removeEventListener('popstate', goBack);
    };
  }, []);
  return location;
}

function Wordmark() {
  return <a href="/" className="wordmark" aria-label="Sia Gems home">SIA<span aria-hidden="true">◇</span>GEMS</a>;
}

function Header({ path }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);
  useEffect(() => { setOpen(false); }, [path]);
  const close = () => setOpen(false);

  return <header className="site-header">
    <div className="header-inner">
      <button ref={trigger} type="button" className="menu-toggle" aria-expanded={open} aria-controls="site-navigation" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
      <Wordmark />
      <nav id="site-navigation" className={'main-nav ' + (open ? 'menu-open' : '')} aria-label="Main navigation" onKeyDown={(event) => { if (event.key === 'Escape' && open) { close(); trigger.current?.focus(); } }}>
        {nav.map(([label, href]) => <a key={href} href={href} aria-current={path.startsWith(href) ? 'page' : undefined} onClick={close}>{label}</a>)}
        <a className="mobile-nav-link" href="/contact/" onClick={close}>Contact</a>
        <a className="mobile-nav-link" href="/saved/" onClick={close}>Saved pieces</a>
      </nav>
      <div className="header-tools">
        <a className="saved-link" href="/saved/" aria-label="Saved pieces"><Bookmark size={17} /></a>
        <a className="header-enquire" href="/enquiry/">Enquire <ArrowUpRight size={14} /></a>
      </div>
    </div>
  </header>;
}

function Footer() {
  return <footer className="site-footer">
    <div className="shell footer-content">
      <div className="footer-brand"><Wordmark /><p>Fine gemstones and jewellery.</p><a href={'mailto:' + email}>{email}</a></div>
      {footerLinks.map((group, index) => <nav key={group[0][1]} aria-label={index ? 'Client services' : 'Discover Sia Gems'}>
        <p className="eyebrow">{index ? 'Client services' : 'Discover'}</p>
        {group.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
      </nav>)}
    </div>
    <div className="shell footer-bottom">
      <small>© {new Date().getFullYear()} Sia Gems</small>
      <nav aria-label="Policies">{policies.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
    </div>
  </footer>;
}

export function Consultation() {
  return <section className="consultation">
    <div className="shell consultation-inner">
      <div><p className="eyebrow">Private consultation</p><h2>Let’s find something<br /> <em>that feels like you.</em></h2></div>
      <div><p>Ask us about a gemstone, a piece in the collection or a design of your own.</p>
        <a href="/enquiry/" className="text-link">Speak with Sia Gems <ArrowUpRight size={16} /></a></div>
    </div>
  </section>;
}

function Home({ saved, onSave }) {
  const editorial = useRef(null);

  useEffect(() => {
    const image = editorial.current;
    if (!image || !window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    image.dataset.reveal = 'pending';
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        image.dataset.reveal = 'complete';
        observer.disconnect();
      }
    }, { threshold: .18 });
    observer.observe(image);
    return () => observer.disconnect();
  }, []);
  const features = [fromCategory('zultanite')[1], fromCategory('alexandrite')[0], fromCategory('tanzanite')[0]].filter(Boolean);
  return <>
    <HeroSection />
    <section className="shell home-collections" id="collection-edit">
      <div className="section-heading">
        <div><p className="eyebrow">The collections</p><h2>Drawn to <em>colour.</em></h2></div>
      </div>
      <div className="product-grid home-grid">
        {features.map((item) => <ProductCard key={item.id} item={item} saved={saved.includes(item.id)} onSave={onSave} />)}
      </div>
      <div className="collection-invitation">
        <a href="/collections/" className="collection-invitation-link">Explore the full collection <ArrowUpRight size={21} strokeWidth={1.3} /></a>
      </div>
    </section>
    <section className="editorial-band">
      <a href="/journal/alexandrite/" className="editorial-image" ref={editorial} aria-label="Read about alexandrite"><GemImage edition={editions[1]} /></a>
      <div className="editorial-copy">
        <p className="eyebrow">From the gemstone journal</p>
        <h2>When the<br /> <em>light changes.</em></h2>
        <p>Alexandrite can look blue-green in daylight and purplish red by lamplight. Zultanite takes on its own range of shades. See how each gemstone responds to light.</p>
        <a className="text-link" href="/journal/">Read the journal <ArrowRight size={15} /></a>
      </div>
    </section>
    <section className="shell atelier">
      <div><p className="eyebrow">The house</p><h2>Fine jewellery. <em>Personal by nature.</em></h2></div>
      <div><p>Sia Gems is an independent, family-owned jeweller. We work with you from the first conversation to the details of a finished piece.</p><a className="text-link" href="/about/">Meet Sia Gems <ArrowUpRight size={16} /></a></div>
    </section>
    <Consultation />
  </>;
}

function Journal({ edition }) {
  const [warm, setWarm] = useState(false);
  if (!edition) return <>
    <section className="page-intro shell"><p className="eyebrow">Gemstone education</p><h1>The Gemstone <em>Journal</em></h1><p>Explore how light and the structure of a crystal influence the colours we see.</p></section>
    <section className="shell journal-grid">
      {editions.map((item) => <a className="journal-tile" href={'/journal/' + item.slug + '/'} key={item.slug}><div><GemImage edition={item} /></div><h2>{item.name}</h2><span>{item.note} <ArrowUpRight size={15} /></span></a>)}
    </section>
  </>;
  return <article className="shell article">
    <a href="/journal/" className="back-link"><ArrowLeft size={15} /> Gemstone Journal</a>
    <header><p className="eyebrow">{edition.note}</p><h1>{edition.name}</h1><p>{edition.article}</p></header>
    <figure className={'article-image gem-visual ' + edition.slug + (warm ? ' is-warm' : '')}>
      <GemTreatment edition={edition} warm={warm} eager />
      {edition.tones && <figcaption><LightControl edition={edition} warm={warm} setWarm={setWarm} /></figcaption>}
    </figure>
    <div className="article-links"><a className="text-link" href={cataloguePath(edition.slug)}>Explore {edition.name} pieces <ArrowRight size={15} /></a>
    </div>
  </article>;
}

export default function App({ initialPath } = {}) {
  const location = useSiteNavigation(initialPath);
  const path = canonicalPath(location.pathname);
  const route = routeFor(path);
  const [saved, setSaved] = useState([]);
  const [loadedSaved, setLoadedSaved] = useState(false);
  const main = useRef(null);
  const previousUrl = useRef(path + location.search);

  useEffect(() => {
    try {
      const current = localStorage.getItem('sia_gems_saved');
      const previous = current === null ? JSON.parse(localStorage.getItem('sia_gems_wishlist')) : null;
      const items = Array.isArray(previous) ? previous.map((id) => legacySaved[id]).filter(Boolean) : JSON.parse(current);
      if (Array.isArray(items)) setSaved(items);
    } catch {
      // Saving is available for the current tab.
    }
    setLoadedSaved(true);
  }, []);

  function toggleSave(id) {
    setSaved((state) => state.includes(id) ? state.filter((item) => item !== id) : [...state, id]);
  }

  useEffect(() => {
    if (!loadedSaved) return;
    try { localStorage.setItem('sia_gems_saved', JSON.stringify(saved)); } catch { /* Saving remains available in this tab. */ }
  }, [loadedSaved, saved]);

  useEffect(() => {
    const currentUrl = path + location.search;
    if (previousUrl.current !== currentUrl) {
      main.current?.focus({ preventScroll: true });
      previousUrl.current = currentUrl;
    }
    if (!location.hash) {
      window.scrollTo(0, 0);
    } else {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    }
    for (const dialog of document.querySelectorAll('dialog[open]')) dialog.close();
    document.title = route.title + ' | Sia Gems';
    document.querySelector('meta[name="description"]')?.setAttribute('content', route.description || '');
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', origin + seoPath(path));
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', route.description || '');
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', origin + seoPath(path));
    document.querySelector('meta[property="og:image"]')?.setAttribute('content', origin + (route.image || '/media/editorial/zultanite-1400.webp'));
    document.querySelector('meta[name="robots"]')?.setAttribute('content', (seoPath(path) !== path || ['saved', 'missing', 'form'].includes(route.type)) && path !== '/contact/' ? 'noindex,follow' : 'index,follow');
    const structured = document.getElementById('structured-data');
    if (structured) {
      structured.textContent = JSON.stringify(route.type === 'product' ? {
        '@context': 'https://schema.org', '@type': 'Product', name: route.item.title, image: route.item.images.map((image) => origin + image.full),
        description: route.item.description.join(' '), sku: route.item.reference || undefined, brand: { '@type': 'Brand', name: 'Sia Gems' },
      } : { '@context': 'https://schema.org', '@type': 'Organization', name: 'Sia Gems', url: origin, email });
    }
  }, [path, location.search, location.hash, route.title, route.description, route.type, route.image]);

  let page;
  if (route.type === 'home') page = <Home saved={saved} onSave={toggleSave} />;
  if (route.type === 'collection') page = <Collection selected={route.selected} saved={saved} onSave={toggleSave} search={location.search} />;
  if (route.type === 'product') page = <Product item={route.item} saved={saved} onSave={toggleSave} />;
  if (route.type === 'form') page = <Contact path={path} search={location.search} />;
  if (route.type === 'journal' || route.type === 'article') page = <Journal edition={route.edition} />;
  if (route.type === 'info') page = <Information slug={route.slug} />;
  if (route.type === 'saved') page = <Saved saved={saved} onSave={toggleSave} />;
  if (route.type === 'missing') page = <section className="page-intro shell"><p className="eyebrow">Sia Gems</p><h1>Page unavailable</h1><a className="button" href="/collections/">Explore the collections <ArrowRight size={15} /></a></section>;

  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Header path={path} />
    <main className={route.type === 'home' ? undefined : 'page-enter'} id="main-content" ref={main} tabIndex={-1} key={path + location.search}>{page}</main>
    <Footer />
  </>;
}

