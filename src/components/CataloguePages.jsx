
import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Bookmark, Maximize2, Search, X, ZoomIn, ZoomOut } from 'lucide-react';
import { categories, category, cataloguePath, enquiryPath, productPath, products, whatsappLink } from '../catalogue';

const styles = ['earrings', 'rings', 'bracelets', 'pendants', 'mens'];
const groups = [
  { label: 'Style', field: 'style', values: styles.map(category) },
  { label: 'Gemstone', field: 'gem', values: categories.filter((item) => item.parent === 38) },
  { label: 'Metal', field: 'metal', values: categories.filter((item) => item.parent === 39) },
];

function mainCategory(item) {
  return styles.find((slug) => item.categories.includes(slug));
}

export function ProductCard({ item, saved, onSave }) {
  const image = item.images[0];
  return <article className="product-card">
    <a className="card-link" href={productPath(item)}>
      <div className="product-card-image"><img src={image.card} alt={image.alt || item.title} width="600" height="600" loading="lazy" decoding="async" /></div>
      <div className="product-card-caption">
        <p className="eyebrow">{category(mainCategory(item))?.name || 'Fine jewellery'}</p>
        <h3>{item.title}</h3>
      </div>
    </a>
    <button type="button" className="save-button" aria-pressed={saved} aria-label={(saved ? 'Remove from saved pieces: ' : 'Save ') + item.title} onClick={() => onSave(item.id)}><Bookmark size={17} fill={saved ? 'currentColor' : 'none'} /></button>
  </article>;
}

export function Collection({ selected, saved, onSave, search }) {
  const params = new URLSearchParams(search);
  const [query, setQuery] = useState(params.get('q') || '');
  const [filters, setFilters] = useState(() => Object.fromEntries(groups.map(({ field }) => [field, params.get(field) || ''])));
  const [limit, setLimit] = useState(18);
  const results = useMemo(() => {
    const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return products.filter((item) => {
      if (selected && !item.categories.includes(selected.slug)) return false;
      if (Object.values(filters).some((value) => value && !item.categories.includes(value))) return false;
      const label = [item.title, item.reference, ...item.specifications, ...item.categories.map((slug) => category(slug)?.name)].join(' ').toLowerCase();
      return terms.every((term) => label.includes(term));
    });
  }, [filters, query, selected]);

  return <>
    <section className="page-intro shell collection-intro">
      <p className="eyebrow">Fine jewellery</p>
      <h1>{selected?.name || <>The <em>Collections</em></>}</h1>
      <p>{selected ? 'Explore ' + selected.name.toLowerCase() + ' pieces from Sia Gems.' : 'Find a piece by gemstone, metal or style, and enquire directly with Sia Gems.'}</p>
      <nav className="collection-categories" aria-label="Jewellery styles">
        <a aria-current={!selected ? 'page' : undefined} href="/collections/">All pieces</a>
        {styles.map((slug) => <a key={slug} href={cataloguePath(slug)} aria-current={selected?.slug === slug ? 'page' : undefined}>{slug === 'mens' ? 'Men’s' : category(slug)?.name}</a>)}
      </nav>
    </section>
    <section className="shell collection-body" aria-labelledby="collection-results">
      <h2 className="sr-only" id="collection-results">Collection results</h2>
      <div className="catalogue-controls">
        <label className="search-field"><Search size={18} /><span className="sr-only">Search the catalogue</span><input type="search" value={query} onChange={(event) => { setQuery(event.target.value); setLimit(18); }} placeholder="Search the collection" /></label>
        {groups.map(({ label, field, values }) => <label className="filter-field" key={field}><span className="sr-only">{label}</span><select aria-label={label} value={filters[field]} onChange={(event) => { setFilters({ ...filters, [field]: event.target.value }); setLimit(18); }}>
          <option value="">All {label === 'Metal' ? 'metals' : label.toLowerCase() + 's'}</option>
          {values.map((item) => <option key={item.id} value={item.slug}>{item.slug === 'mens' ? 'Men’s' : item.name}</option>)}
        </select></label>)}
      </div>
      <div className="results-summary">
        <p role="status">{results.length} {results.length === 1 ? 'piece' : 'pieces'}</p>
        {(query || Object.values(filters).some(Boolean)) && <button type="button" className="text-link" onClick={() => { setQuery(''); setFilters({ style: '', gem: '', metal: '' }); setLimit(18); }}>Clear filters <X size={14} /></button>}
      </div>
      {results.length ? <div key={query + JSON.stringify(filters)} className="product-grid filtered-grid">
        {results.slice(0, limit).map((item) => <ProductCard key={item.id} item={item} saved={saved.includes(item.id)} onSave={onSave} />)}
      </div> : <div className="empty-state"><h2>No pieces match your search.</h2><p>Try another gemstone, style or reference number.</p></div>}
      {limit < results.length && <div className="load-more"><button type="button" className="button button-quiet" onClick={() => setLimit(limit + 18)}>Show more pieces <ArrowRight size={16} /></button></div>}
    </section>
  </>;
}

function Gallery({ item }) {
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const dialog = useRef(null);
  const trigger = useRef(null);
  const touch = useRef(null);
  const image = item.images[index];
  const count = item.images.length;
  function move(amount) {
    setIndex((current) => (current + count + amount) % count);
    setZoom(false);
  }
  function swap(slide) {
    setIndex(slide);
    setZoom(false);
  }
  useEffect(() => () => { document.body.classList.remove('gallery-open'); }, []);

  return <div className="gallery"
    onTouchStart={(event) => { if (!zoom && event.touches.length === 1) touch.current = [event.touches[0].clientX, event.touches[0].clientY]; }}
    onTouchEnd={(event) => {
      if (!touch.current || zoom || count < 2) return;
      const dx = event.changedTouches[0].clientX - touch.current[0];
      const dy = event.changedTouches[0].clientY - touch.current[1];
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? -1 : 1);
      touch.current = null;
    }}>
    <button ref={trigger} type="button" className="gallery-main" aria-label="Open full-screen product gallery" onClick={() => { dialog.current.showModal(); document.body.classList.add('gallery-open'); }}>
      <img src={image.full} key={index} alt={image.alt || item.title} width="1000" height="1000" />
      <span className="gallery-expand"><Maximize2 size={18} /></span>
    </button>
    {count > 1 && <div className="gallery-thumbnails" aria-label="Product images">
      {item.images.map((entry, slide) => <button type="button" key={entry.card} aria-label={'View image ' + (slide + 1)} aria-pressed={slide === index} onClick={() => swap(slide)}><img src={entry.card} alt="" width="88" height="70" /></button>)}
    </div>}
    <dialog className="gallery-dialog" aria-label={item.title + ' images'} ref={dialog}
      onClose={() => { setZoom(false); document.body.classList.remove('gallery-open'); trigger.current?.focus(); }}
      onKeyDown={(event) => { if (event.key === 'ArrowLeft') move(-1); if (event.key === 'ArrowRight') move(1); }}
      onClick={(event) => { if (event.target === event.currentTarget) dialog.current.close(); }}>
      <div className="gallery-dialog-inner">
        <div className="lightbox-toolbar">
          <span aria-live="polite">{index + 1} / {count}</span>
          <div><button className="icon-button" type="button" aria-label={zoom ? 'Zoom out' : 'Zoom in'} onClick={() => setZoom(!zoom)}>{zoom ? <ZoomOut size={21} /> : <ZoomIn size={21} />}</button>
            <button className="icon-button" type="button" aria-label="Close gallery" onClick={() => dialog.current.close()}><X size={22} /></button></div>
        </div>
        <div className={'lightbox-image' + (zoom ? ' zoomed' : '')}><img src={image.full} alt={image.alt || item.title} /></div>
        {count > 1 && <div className="gallery-controls">
          <button className="icon-button" type="button" aria-label="Previous image" onClick={() => move(-1)}><ArrowLeft size={20} /></button>
          <button className="icon-button" type="button" aria-label="Next image" onClick={() => move(1)}><ArrowRight size={20} /></button>
        </div>}
      </div>
    </dialog>
  </div>;
}

export function Product({ item, saved, onSave }) {
  const style = mainCategory(item);
  const gem = item.categories.find((slug) => category(slug)?.parent === 38 && slug !== 'diamond');
  const related = products.filter((entry) => entry.id !== item.id).map((entry) => ({
    entry, score: Number(entry.categories.includes(gem)) * 2 + Number(entry.categories.includes(style)),
  })).sort((a, b) => b.score - a.score).slice(0, 3).map(({ entry }) => entry);
  const contact = whatsappLink(item);
  return <>
    <article className="shell product-detail">
      <nav className="breadcrumb" aria-label="Breadcrumb"><a href="/collections/">Collections</a>{style && <><span>/</span><a href={cataloguePath(style)}>{style === 'mens' ? 'Men’s' : category(style).name}</a></>}</nav>
      <div className="product-layout">
        <Gallery item={item} />
        <div className="product-copy">
          <p className="eyebrow">{gem ? category(gem).name : 'Fine jewellery'}</p>
          <h1>{item.title}</h1>
          {item.specifications.length > 0 && <dl className="specifications">{item.specifications.map((line, index) => {
            const divider = line.indexOf(':');
            return divider >= 0 ? <div key={index}><dt>{line.slice(0, divider)}</dt><dd>{line.slice(divider + 1).trim()}</dd></div> : <div key={index}><dt>Detail</dt><dd>{line}</dd></div>;
          })}</dl>}
          <div className="product-actions">
            <a className="button" href={enquiryPath(item)}>Enquire about this piece <ArrowUpRight size={16} /></a>
            <button type="button" className="icon-button product-save" aria-pressed={saved.includes(item.id)} aria-label={saved.includes(item.id) ? 'Remove from saved pieces' : 'Save this piece'} onClick={() => onSave(item.id)}><Bookmark size={19} fill={saved.includes(item.id) ? 'currentColor' : 'none'} /></button>
          </div>
          {contact && <a className="text-link whatsapp-link" href={contact} target="_blank" rel="noopener noreferrer">Enquire on WhatsApp <ArrowUpRight size={15} /></a>}
        </div>
      </div>
      {item.description.length > 0 && <section className="product-story"><p className="eyebrow">About this piece</p><div>{item.description.map((line, index) => <p key={index}>{line}</p>)}</div></section>}
    </article>
    <section className="shell related"><div className="section-heading"><h2>Discover <em>more pieces.</em></h2><a href="/collections/" className="text-link">View the collections <ArrowRight size={15} /></a></div>
      <div className="product-grid home-grid">{related.map((entry) => <ProductCard key={entry.id} item={entry} saved={saved.includes(entry.id)} onSave={onSave} />)}</div>
    </section>
    <div className="sticky-enquiry"><a className="button" href={enquiryPath(item)}>Enquire about this piece <ArrowUpRight size={16} /></a></div>
  </>;
}

export function Saved({ saved, onSave }) {
  const items = products.filter((item) => saved.includes(item.id));
  return <section className="shell saved-page">
    <div className="page-intro"><p className="eyebrow">Your selection</p><h1>Saved <em>Pieces</em></h1>{!items.length && <p>Save pieces from the collection to return to them on this device.</p>}</div>
    {items.length > 0 ? <div className="product-grid"><h2 className="sr-only">Your saved selection</h2>{items.map((item) => <ProductCard key={item.id} item={item} saved onSave={onSave} />)}</div> : <a href="/collections/" className="button">Explore the collections <ArrowRight size={15} /></a>}
  </section>;
}

