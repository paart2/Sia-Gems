
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { cataloguePath } from '../catalogue';

const slideTime = 9000;

export function GemImage({ edition, eager = false, className = '', warm = false }) {
  const image = '/media/editorial/' + edition.slug + (warm ? '-warm' : '');
  return <img className={className} src={image + '-1400.webp'} srcSet={image + '-480.webp 480w, ' + image + '-800.webp 800w, ' + image + '-1400.webp 1400w'} sizes="(max-width: 850px) 100vw, 57vw" width="1400" height="1050" alt={edition.name + ' loose gemstone in ' + (warm ? 'warm light' : 'daylight') + ', editorial illustration'} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} />;
}

export function GemTreatment({ edition, warm = false, eager = false }) {
  const [hasWarmImage, setHasWarmImage] = useState(warm);
  useEffect(() => { if (warm) setHasWarmImage(true); }, [warm]);
  return <div className="gem-treatment">
    <div className="gem-layer" aria-hidden={warm}><GemImage edition={edition} eager={eager} /></div>
    {(warm || hasWarmImage) && <div className={'gem-layer gem-layer-warm' + (warm ? ' visible' : '')} aria-hidden={!warm}><GemImage edition={edition} warm /></div>}
  </div>;
}

export function LightControl({ edition, warm, setWarm }) {
  if (!edition.tones) return null;
  return <div className="light-control">
    <div className="light-options" role="group" aria-label="Illustrated lighting conditions">
      <button type="button" aria-pressed={!warm} onClick={() => setWarm(false)}>Daylight</button>
      <button type="button" aria-pressed={warm} onClick={() => setWarm(true)}>Warm light</button>
    </div>
    <small aria-live="polite">{edition.tones[Number(warm)]} · Illustration</small>
  </div>;
}


const campaign = [
  { slug: 'zultanite', name: 'Zultanite', line: 'A gemstone in two lights.', art: 'zultanite' },
  { slug: 'alexandrite', name: 'Alexandrite', line: 'Blue-green by day. Wine-red by lamplight.', art: 'alexandrite' },
  { slug: 'tanzanite', name: 'Tanzanite', line: 'Where blue gives way to violet.', art: 'tanzanite' },
  { slug: 'diamond', name: 'Diamonds', line: 'The brilliance of a fine-cut diamond.', art: 'diamond' },
  { slug: 'cognac-diamond', name: 'Cognac Diamonds', line: 'Amber, bronze and flashes of gold.', art: 'cognac' },
  { slug: 'emerald', name: 'Emeralds', line: 'A green that holds your gaze.', art: 'emerald' },
  { slug: 'morganite', name: 'Morganite', line: 'Blush tones with a quiet warmth.', art: 'morganite' },
  { slug: 'mens', name: 'Men’s Rings', line: 'Strong lines and distinctive stones.', art: 'mens' },
];

export default function HeroSection() {
  const [active, setActive] = useState(0);
  const [previous, setPrevious] = useState(null);
  const [paused, setPaused] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const touch = useRef(null);
  const slide = campaign[active];
  const playing = !paused && !hasFocus;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true);
  }, []);

  function go(index) {
    const next = (index + campaign.length) % campaign.length;
    if (next === active) return;
    setPrevious(active);
    setActive(next);
  }

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => go(active + 1), slideTime);
    return () => clearTimeout(timer);
  }, [active, playing]);

  function choose(index) {
    setPaused(true);
    go(index);
  }

  return <section className={'campaign' + (paused ? ' campaign-paused' : '')}
    aria-roledescription="carousel" aria-label="Featured collections"
    style={{ '--slide-time': slideTime + 'ms' }}
    onFocus={() => setHasFocus(true)}
    onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false); }}
    onTouchStart={(event) => { touch.current = [event.touches[0].clientX, event.touches[0].clientY]; }}
    onTouchEnd={(event) => {
      if (!touch.current) return;
      const dx = event.changedTouches[0].clientX - touch.current[0];
      const dy = event.changedTouches[0].clientY - touch.current[1];
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy)) choose(active + (dx < 0 ? 1 : -1));
      touch.current = null;
    }}>
    <div className="campaign-art" aria-hidden="true">
      {campaign.map((item, index) => (index === active || index === previous) && <div key={item.slug}
        className={'campaign-frame campaign-' + item.art + (index === active ? ' is-active' : ' is-exiting') + (previous === null ? ' is-first' : '')}>
        <img src={'/media/campaign/' + item.art + '-900.webp'}
          srcSet={'/media/campaign/' + item.art + '-520.webp 520w, /media/campaign/' + item.art + '-900.webp 900w'}
          sizes="(max-width: 680px) 100vw, 850px" width="900" height="675" alt=""
          fetchPriority={index === 0 ? 'high' : 'auto'} />
      </div>)}
    </div>
    <div className="campaign-top"><span /> Fine gemstones &amp; jewellery <span /></div>
    <div className="campaign-copy" key={slide.slug} aria-live={playing ? 'off' : 'polite'}>
      <h1>{slide.name}</h1>
      <p>{slide.line}</p>
      <div className="campaign-links">
        <a className="campaign-cta" href={cataloguePath(slide.slug)}>Explore the collection <ArrowUpRight size={16} /></a>
        {['zultanite', 'alexandrite'].includes(slide.slug) && <a className="campaign-story" href={'/journal/' + slide.slug + '/'}>See the colour change <ArrowRight size={13} /></a>}
      </div>
    </div>
    <button type="button" className="campaign-edge campaign-edge-prev" aria-label="Previous slide" onClick={() => choose(active - 1)}><ChevronLeft size={32} strokeWidth={1.15} /></button>
    <button type="button" className="campaign-edge campaign-edge-next" aria-label="Next slide" onClick={() => choose(active + 1)}><ChevronRight size={32} strokeWidth={1.15} /></button>
    <div className="campaign-controls">
      <div className="campaign-steps" role="group" aria-label="Choose a collection">
        {campaign.map((item, index) => <button type="button" key={item.slug} aria-label={'Show ' + item.name} aria-current={active === index ? 'true' : undefined}
          onClick={() => choose(index)}><span className={playing && active === index ? 'campaign-progress' : ''} /></button>)}
      </div>
    </div>
  </section>;
}
