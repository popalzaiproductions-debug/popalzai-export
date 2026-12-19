import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import Reveal from '../components/Reveal'
import Section from '../components/Section'
import SectionHead from '../components/SectionHead'
import { CITY, LOCATION, EMAIL, PHONE, CLIENT_LINE } from '../data/site'

/*
 * The rest of /about: the facts a buyer checks first, and a way into each
 * service. Every line restates something said elsewhere on the site (the
 * glance strip, the FAQ, the services and landing pages): change it there and
 * here together.
 */

const facts: { term: string; value: ReactNode }[] = [
  { term: 'Company', value: 'Popalzai Clothing Production, a division of Wahat Al Zumord Clothes Trading' },
  { term: 'Based in', value: `${CITY}, ${LOCATION}` },
  { term: 'Serving', value: 'Dubai, Abu Dhabi, Sharjah and all seven emirates' },
  {
    term: 'Clients',
    value: <>{CLIENT_LINE.lead} {CLIENT_LINE.close} <Link to="/work" className="prose-link">See the client list</Link>.</>,
  },
  { term: 'Minimum order', value: 'None, for uniforms or for brands' },
  { term: 'Order size', value: 'A single sample to 10,000+ pieces' },
  { term: 'Production', value: 'In the UAE, with partner factories overseas for large standard-size runs' },
  { term: 'Turnaround', value: '2–3 weeks from measurement for most made-to-measure orders' },
  {
    term: 'Contact',
    value: (
      <>
        <a href={`mailto:${EMAIL}`} className="prose-link">{EMAIL}</a>
        {PHONE && <> · <a href={`tel:${PHONE.replace(/\s/g, '')}`} className="prose-link" style={{ whiteSpace: 'nowrap' }}>{PHONE}</a></>}
      </>
    ),
  },
]

const makes = [
  {
    to: '/uniforms-dubai',
    title: 'Made-to-measure uniforms',
    body: 'Your team measured at your property in Dubai and across the UAE, 26 measurements per person.',
  },
  {
    to: '/uniform-suppliers-uae',
    title: 'Uniforms for every sector',
    body: 'Hospitality and F&B, corporate office wear, medical scrubs, and industrial workwear and coveralls.',
  },
  {
    to: '/clothing-manufacturer-uae',
    title: 'Clothing production for brands',
    body: 'Private-label, small-batch and bulk runs for independent labels, retailers and first-time founders.',
  },
  {
    to: '/merchandise-printing-dubai',
    title: 'Merch, embroidery and printing',
    body: 'Logo embroidery, screen and DTF printing on t-shirts, hoodies, polos, caps and tote bags.',
  },
  {
    to: '/on-site',
    title: 'Popalzai On-Site',
    body: 'A master tailor placed full time inside your hotel, on a monthly subscription.',
  },
  {
    to: '/sample-maker',
    title: 'Sample Maker',
    body: 'Turn a garment choice and your artwork into a sample spec online. No tech pack needed.',
  },
]

export default function AboutMore() {
  return (
    <>
      <Section tone="dim" pad="5rem">
        <SectionHead label="At a glance" meta={`${facts.length} facts`} />
        <Reveal>
          <h2 className="h-section" style={{ marginBottom: '2rem' }}>Popalzai at a glance</h2>
        </Reveal>
        <dl className="grid md:grid-cols-2 lg:grid-cols-3" style={{ margin: 0, gap: '2rem 3rem' }}>
          {facts.map((f, i) => (
            <Reveal key={f.term} delay={(i % 3) * 0.05}>
              <dt className="mono" style={{ fontSize: '0.9375rem', letterSpacing: '-0.02em', marginBottom: '0.5rem' }}>
                {f.term}
              </dt>
              <dd className="prose-body" style={{ margin: 0, fontSize: '0.9375rem' }}>{f.value}</dd>
            </Reveal>
          ))}
        </dl>
      </Section>

      <Section pad="5rem">
        <SectionHead label="What we make" meta={`${makes.length} ways in`} />
        <Reveal>
          <h2 className="h-section" style={{ marginBottom: '2rem' }}>What we make</h2>
        </Reveal>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3" style={{ listStyle: 'none', gap: '1.5rem' }}>
          {makes.map((m, i) => (
            <Reveal key={m.to} as="li" delay={(i % 3) * 0.05}>
              <div style={{ borderTop: '1px solid var(--black)', paddingTop: '1.25rem', height: '100%' }}>
                <h3 className="card-title" style={{ fontSize: '1.25rem', marginBottom: '0.625rem' }}>
                  <Link to={m.to} className="link-underline">{m.title}</Link>
                </h3>
                <p className="prose-body" style={{ fontSize: '0.9375rem' }}>{m.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>
    </>
  )
}
