import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import Section from '../components/Section'
import SectionHead from '../components/SectionHead'
import NumberedList from '../components/NumberedList'
import {
  EMAIL,
  clients,
  dubaiLead,
  dubaiSectors,
  dubaiIncluded,
  dubaiFaqs,
} from '../data/site'

/**
 * /uniforms-dubai — the page for people searching for a uniform maker in
 * Dubai. Built from the same parts as /produce, so it reads as part of the
 * site rather than a bolted-on landing page. Copy lives in site.ts.
 */
export default function Dubai() {
  return (
    <>
      {/* Lead */}
      <Section>
        <SectionHead label="Dubai" meta="Based here · all seven emirates" />

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <h1 style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', lineHeight: 1.02, marginBottom: '2rem' }}>
                {dubaiLead.heading}
              </h1>
              <p className="prose-body" style={{ fontSize: '1.0625rem', maxWidth: '58ch' }}>
                {dubaiLead.paragraphs[0]}
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-4">
            <Reveal delay={0.1}>
              <p className="prose-body" style={{ fontSize: '0.9375rem', marginBottom: '1.5rem' }}>
                {dubaiLead.paragraphs[1]}
              </p>
              <div className="flex flex-wrap" style={{ gap: '0.75rem' }}>
                <Link to="/inquiry" className="btn">Start a project</Link>
                <Link to="/services" className="btn btn-outline">Services</Link>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* What's included */}
      <Section tone="dim" pad="5rem">
        <SectionHead label="Every programme" meta={`${dubaiIncluded.length} commitments`} />
        <dl
          className="grid md:grid-cols-2 lg:grid-cols-3"
          style={{ margin: 0, gap: '2rem 3rem' }}
        >
          {dubaiIncluded.map((item, i) => (
            <Reveal key={item.term} delay={(i % 3) * 0.05}>
              <dt className="mono" style={{ fontSize: '0.9375rem', letterSpacing: '-0.02em', marginBottom: '0.5rem' }}>
                {item.term}
              </dt>
              <dd className="prose-body" style={{ margin: 0, fontSize: '0.9375rem' }}>
                {item.value}
              </dd>
            </Reveal>
          ))}
        </dl>
      </Section>

      {/* Who we dress */}
      <Section tone="black">
        <SectionHead label="Who we dress in Dubai" meta={`${dubaiSectors.length} sectors`} />

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-4">
            <div className="sticky-col">
              <Reveal>
                <h2 className="h-section" style={{ marginBottom: '1.5rem' }}>
                  Uniforms for the teams that keep Dubai running.
                </h2>
                <p className="prose-body" style={{ fontSize: '0.9375rem' }}>
                  Clients include {clients.slice(0, 4).map(c => c.short ?? c.name).join(', ')} —{' '}
                  <Link to="/work" className="prose-link">50+ companies</Link> in all.
                </p>
              </Reveal>
            </div>
          </div>

          <NumberedList
            items={dubaiSectors.map(s => ({
              num: s.num,
              title: s.title,
              body: (
                <p className="prose-body" style={{ fontSize: '0.9375rem' }}>
                  {s.body}
                  {s.num === '01' && (
                    <>
                      {' '}
                      <Link to="/on-site" className="prose-link">How On-Site works</Link>.
                    </>
                  )}
                  {s.num === '06' && (
                    <>
                      {' '}
                      <Link to="/produce" className="prose-link">How production works</Link>.
                    </>
                  )}
                </p>
              ),
            }))}
          />
        </div>
      </Section>

      {/* Frequently asked */}
      <Section>
        <SectionHead label="Frequently asked" meta={`${dubaiFaqs.length} questions`} />

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-4">
            <Reveal>
              <h2 className="h-section">Uniforms in Dubai, answered.</h2>
            </Reveal>
          </div>

          <dl className="lg:col-span-8" style={{ margin: 0 }}>
            {dubaiFaqs.map((faq, i) => (
              <Reveal
                key={faq.q}
                delay={0.04}
                className={'rule-top' + (i === dubaiFaqs.length - 1 ? ' rule-bottom' : '')}
                style={{ paddingBlock: '1.75rem' }}
              >
                <dt
                  className="mono"
                  style={{ fontSize: '0.9375rem', letterSpacing: '-0.02em', marginBottom: '0.75rem' }}
                >
                  {faq.q}
                </dt>
                <dd className="prose-body" style={{ margin: 0, fontSize: '0.9375rem', maxWidth: '64ch' }}>
                  {faq.a}
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </Section>

      {/* Close */}
      <Section tone="black" pad="5rem">
        <Reveal>
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-6">
              <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}>Measured in Dubai. Made for the person.</h2>
            </div>
            <div className="lg:col-span-6 flex flex-wrap lg:justify-end items-center" style={{ gap: '1.5rem' }}>
              <Link to="/inquiry" className="link-underline">Start a project</Link>
              <Link to="/process" className="link-underline">How it works</Link>
              <a href={`mailto:${EMAIL}`} className="link-underline">{EMAIL}</a>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  )
}
