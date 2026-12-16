import Reveal from '../components/Reveal'
import Section from '../components/Section'
import SectionHead from '../components/SectionHead'
import { leadTag, type HeadingLevel } from '../components/Heading'

const pillars = [
  { title: 'Local',      body: 'UAE-based production under direct oversight, with partner factories overseas for large runs.' },
  { title: 'Any scale',  body: 'From a single made-to-measure piece to standard-size runs of 10,000+.' },
  { title: 'Ongoing',    body: 'Patterns archived indefinitely, so new hires can be added at any time without drift.' },
]

export default function About({ level = 2 }: { level?: HeadingLevel }) {
  const H = leadTag(level)

  return (
    <Section>
      <SectionHead label="About" meta="Sharjah, United Arab Emirates" />

      <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
        <div className="lg:col-span-4">
          {/* sticky works now that overflow-x:hidden is off the root elements */}
          <div className="sticky-col">
            <Reveal>
              <H className="h-section" style={{ marginBottom: '1.5rem' }}>
                A clothing production house, at any scale.
              </H>
              <div style={{ width: '2.5rem', height: '1px', background: 'var(--black)' }} />
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-8">
          <Reveal>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <p className="prose-body">
                Popalzai Clothing Production works from a simple observation: most people —
                front-of-house staff, brand founders, private clients alike — are wearing garments
                graded from arbitrary size charts that ignore posture, movement, and individual
                proportion.
              </p>
              <p className="prose-body">
                We operate production in the UAE and keep direct oversight of every stage from first
                measurement to final pressing. That local presence is what makes individual pattern
                drafting, indefinite pattern archiving and lifetime alterations possible. For large
                standard-size runs we work with partner factories overseas and manage the order
                ourselves, so a 10,000-piece run goes through the same people as a single sample.
              </p>
              <p className="prose-body">
                The studio's earlier work was largely restaurants and hospitality groups across the
                Emirates. Returning from training in fashion and fabric science in Italy, the second
                generation has widened the practice: individual pattern drafting stays at the centre,
                alongside private-label and bulk production, corporate, medical and industrial
                uniforms, branded merch, and a growing mix of regional brands and creative
                companies.
              </p>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-3 gap-px mt-14" style={{ background: 'var(--rule)' }}>
            {pillars.map(({ title, body }, i) => (
              <Reveal key={title} delay={i * 0.07}>
                <div style={{ background: 'var(--paper)', padding: '2rem 1.5rem 1.5rem', height: '100%' }}>
                  <p className="label label-strong" style={{ marginBottom: '0.875rem' }}>{title}</p>
                  <p style={{ fontSize: '0.875rem', color: 'var(--ink-70)', lineHeight: 1.7 }}>{body}</p>
                </div>
              </Reveal>
            ))}
          </div>

        </div>
      </div>
    </Section>
  )
}
