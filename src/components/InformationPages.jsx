
import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { category, fromCategory, cataloguePath, email, findProduct, forms, info, origin, productPath, whatsappLink } from '../catalogue';

const birthstones = [
  ['January', 'Garnet', 'garnet'],
  ['February', 'Amethyst', 'amethyst'],
  ['March', 'Aquamarine', 'aquamarine'],
  ['April', 'Diamond', 'diamond'],
  ['May', 'Emerald', 'emerald'],
  ['June', 'Pearl, Moonstone & Alexandrite', 'alexandrite'],
  ['July', 'Ruby', 'rubies'],
  ['August', 'Peridot', 'peridot'],
  ['September', 'Sapphire', 'sapphire'],
  ['October', 'Tourmaline & Opal', 'opals', 'paraiba-tourmalin'],
  ['November', 'Citrine', 'citrine'],
  ['December', 'Tanzanite, Zircon & Turquoise', 'tanzanite'],
];

const policyTitles = {
  'privacy-policy': 'Privacy Policy',
  'terms-conditions': 'Terms & Conditions',
  'shipping-policy': 'Shipping Details',
  refund_returns: 'Return Policy',
};

function Field({ label, name, type = 'text', required = true, maxLength = 150, autoComplete }) {
  return <label>{label}<input name={name} type={type} required={required} maxLength={maxLength} autoComplete={autoComplete} /></label>;
}

function MessageForm({ item, kind = 'enquire' }) {
  const [state, setState] = useState({ status: 'idle', text: '' });
  const warranty = kind === 'warranty';
  const bespoke = kind === 'bespoke';
  const title = warranty ? 'Submit your registration' : bespoke ? 'Tell us about your design' : 'Send an enquiry';
  async function submit(event) {
    event.preventDefault();
    if (state.status === 'sending') return;
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    setState({ status: 'sending', text: '' });
    try {
      const response = await fetch('/api/' + kind, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...fields, productSlug: item?.slug,
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.error || 'The message could not be sent.');
      setState({ status: 'sent', text: result.message });
    } catch (error) {
      setState({ status: 'error', text: error instanceof SyntaxError || error instanceof TypeError ? 'The form is unavailable right now. Please email info@siagems.com.' : error.message });
    }
  }

  if (state.status === 'sent') return <div className="form-success" role="status"><Check size={24} /><h2>Thank you.</h2><p>{state.text}</p><a href="/collections/" className="text-link">Return to the collections <ArrowRight size={15} /></a></div>;
  return <form className="enquiry-form" onSubmit={submit}>
    {item && <a href={productPath(item)} className="form-piece"><img src={item.images[0].card} alt="" width="70" height="70" /><div><span className="eyebrow">Selected piece</span><strong>{item.title}</strong>{item.reference && <small>{item.reference}</small>}</div><ArrowUpRight size={16} /></a>}
    <div className="form-fields">
      {warranty || bespoke
        ? <><Field label="First name" name="firstName" autoComplete="given-name" /><Field label="Last name" name="lastName" autoComplete="family-name" /></>
        : <Field label="Full name" name="name" autoComplete="name" />}
      <Field label="Email address" name="email" type="email" autoComplete="email" maxLength={254} />
      <Field label="Phone or WhatsApp (optional)" name="phone" type="tel" required={false} autoComplete="tel" maxLength={35} />
      {warranty ? <>
        <Field label="Reference number" name="referenceNumber" />
        <Field label="Place of purchase" name="placeOfPurchase" />
        <Field label="Date of purchase" name="dateOfPurchase" type="date" />
        <Field label="Street address (optional)" name="address" required={false} autoComplete="street-address" />
        <Field label="City (optional)" name="city" required={false} autoComplete="address-level2" />
        <Field label="State or region (optional)" name="state" required={false} autoComplete="address-level1" />
        <Field label="Postal code (optional)" name="zipCode" required={false} autoComplete="postal-code" />
      </> : bespoke ? <>
        <Field label="Jewellery type (optional)" name="jewelryType" required={false} />
        <Field label="Metal preference (optional)" name="metalPreference" required={false} />
        <Field label="Budget (optional)" name="budget" required={false} />
      </> : <label>Preferred contact method (optional)<select name="contactMethod"><option value="">Any method</option><option>Email</option><option>Phone</option>{whatsappLink() && <option>WhatsApp</option>}</select></label>}
      {!warranty && <>
        {!bespoke && !item && <label className="field-wide">Gemstone or piece (optional)<input name="interest" maxLength={160} /></label>}
        <label className="field-wide">{bespoke ? 'Describe your idea' : 'Your message'}<textarea name={bespoke ? 'visionDescription' : 'message'} rows={5} maxLength={3000} required /></label>
      </>}
    </div>
    {state.status === 'error' && <p className="form-error" role="alert">{state.text}</p>}
    <button className="button" type="submit" disabled={state.status === 'sending'}>{state.status === 'sending' ? 'Sending…' : title} <ArrowUpRight size={15} /></button>
  </form>;
}

export function Contact({ path, search }) {
  const item = findProduct(new URLSearchParams(search).get('product'));
  const copy = forms[path];
  const whatsapp = whatsappLink(item);
  const mail = 'mailto:' + email + (item ? '?subject=' + encodeURIComponent('Enquiry about ' + item.title) + '&body=' + encodeURIComponent(origin + productPath(item)) : '');
  return <section className="shell form-page">
    <div className="form-intro"><p className="eyebrow">{copy.kicker}</p><h1>{copy.title}</h1><p>{copy.intro}</p>
      <a href={mail} className="text-link">{email} <ArrowUpRight size={15} /></a>
      {whatsapp && <a href={whatsapp} className="text-link" target="_blank" rel="noopener noreferrer">WhatsApp <ArrowUpRight size={15} /></a>}
    </div>
    <MessageForm item={item} />
  </section>;
}

function About() {
  const sections = info.about.blocks;
  return <>
    <section className="shell feature-layout">
      <div className="feature-copy"><p className="eyebrow">The house</p><h1>Where timeless craft meets <em>modern elegance.</em></h1><p>{sections.find((line) => line.startsWith('Sia Gems is an independent'))}</p><a href="/services/" className="text-link">Discover bespoke design <ArrowRight size={15} /></a></div>
      <div className="feature-image"><img src={info.about.images[0]} alt="A jeweller at a workbench with loose gemstones" /></div>
    </section>
    <section className="shell text-panel"><p className="eyebrow">Our story</p><div><h2>Made to hold <em>a memory.</em></h2><p>{sections.find((line) => line.startsWith('At Sia Gems, we are passionate'))}</p><p>{sections.find((line) => line.startsWith('Every piece we create'))}</p><a href="/birthstones/" className="text-link">Explore birthstones <ArrowUpRight size={15} /></a></div></section>
  </>;
}

function Services() {
  const steps = [
    ['Sketching', 'We begin with your ideas, style and the story behind the piece. Our designers bring the first concepts to life through sketches.'],
    ['3D modelling', 'Once the sketch is approved, our CAD specialists refine the proportions, setting and details in a three-dimensional model.'],
    ['Rendering & production', 'See how the materials and stones look together in a photorealistic rendering before giving the go-ahead for production.'],
  ];
  return <>
    <section className="shell feature-layout"><div className="feature-copy"><p className="eyebrow">Bespoke design</p><h1>A piece <em>of your own.</em></h1><p>Work with Sia Gems from the first sketch to the finished design.</p><a href="#design-enquiry" className="text-link">Discuss your design <ArrowRight size={15} /></a></div>
      <div className="feature-image"><img src={info.services.images[3]} alt="A jeweller setting a stone by hand" /></div></section>
    <section className="shell process"><div className="section-heading"><h2>The design <em>process.</em></h2></div><div className="process-grid">{steps.map(([title, description], index) => <div key={title}><p className="eyebrow">Step {index + 1}</p><h3>{title}</h3><p>{description}</p></div>)}</div></section>
    <section id="design-enquiry" className="shell form-page inner-form"><div className="form-intro"><p className="eyebrow">Private consultation</p><h2>Bring us <em>your idea.</em></h2></div><MessageForm kind="bespoke" /></section>
  </>;
}

function Warranty() {
  return <>
    <section className="page-intro shell"><p className="eyebrow">Client services</p><h1>Limited lifetime <em>guarantee</em></h1><p>Keep a copy of your certificate and receipt. Write to Sia Gems if you need help finding your certificate or arranging a repair.</p></section>
    <section className="shell warranty-terms">
      <h2>Coverage</h2><p>Sia Gems offers a limited lifetime guarantee for manufacturing defects. All repairs must be carried out by Sia Gems. The guarantee covers manufacturing defects and repairs to the manufactured part of the jewellery and excludes damage or loss of gemstones due to negligence or impact.</p>
      <a className="text-link" href="/contact/">Contact client services <ArrowUpRight size={15} /></a>
    </section>
    <section className="shell form-page inner-form"><div className="form-intro"><p className="eyebrow">Aftercare</p><h2>Register <em>your piece.</em></h2></div><MessageForm kind="warranty" /></section>
  </>;
}


function Birthstones() {
  return <>
    <section className="page-intro shell birthstone-intro">
      <p className="eyebrow">The gemstone guide</p>
      <h1>A year in <em>birthstones.</em></h1>
      <p>Find the stones associated with your birth month and explore pieces from the collection.</p>
    </section>
    <section className="shell birthstone-gallery" aria-label="Birthstones by month">
      {birthstones.map(([month, name, slug, second]) => {
        const pieces = fromCategory(slug);
        const piece = pieces.find((item) => item.specifications.some((line) => line.toLowerCase() === 'gemstone: ' + (slug === 'rubies' ? 'ruby' : slug))) || pieces[0];
        const photo = piece.images[0];
        return <article key={month} id={month.toLowerCase()} className={'birthstone-card birthstone-' + slug}>
          <a href={cataloguePath(slug)} className="birthstone-photo" aria-label={'Explore ' + category(slug).name + ' pieces'}>
            <img src={photo.card} alt={photo.alt || piece.title} width="600" height="600" loading="lazy" decoding="async" />
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <div className="birthstone-caption"><p className="eyebrow">{month}</p><h2>{name}</h2>
            <div className="birthstone-links"><a href={cataloguePath(slug)}>{second ? 'Opal' : name.includes(',') ? category(slug).name : 'View pieces'}</a>{second && <a href={cataloguePath(second)}>Tourmaline</a>}</div>
          </div>
        </article>;
      })}
    </section>
  </>;
}

export function Information({ slug }) {
  if (slug === 'about') return <About />;
  if (slug === 'services') return <Services />;
  if (slug === 'warranty') return <Warranty />;
  if (slug === 'birthstones') return <Birthstones />;
  return <article className="shell policy"><div className="page-intro"><p className="eyebrow">Client services</p><h1>{policyTitles[slug]}</h1></div>
    {info[slug].blocks.filter((line) => line.toLowerCase() !== policyTitles[slug].toLowerCase()).map((line, index) => <p key={index}>{line}</p>)}
    <a href="/contact/" className="text-link">Contact Sia Gems <ArrowUpRight size={15} /></a>
  </article>;
}

