import Reveal from '../components/Reveal'
import Section from '../components/Section'
import SectionHead from '../components/SectionHead'
import { onePlace } from '../data/site'
import type { Tone } from '../components/Section'

/**
 * "Clothing production, in one place": the problem (production split across
 * several shops and factories) and every step Popalzai runs itself, as an
 * ordered list. Copy lives in `onePlace` in site.ts.
 */
export default function OnePlace({ tone = 'paper' }: { tone?: Tone }) {
  const { label, heading, paragraphs, steps, close } = onePlace
  return (
    <Section tone={tone} pad="5rem">
      <SectionHead label={label} meta={`${steps.length} steps · 1 contact`} />

      <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
        <div className="lg:col-span-5">
          <Reveal>
            <h2 className="h-section">{heading}</h2>
            {paragraphs.map(p => (
              <p key={p.slice(0, 24)} className="prose-body" style={{ marginTop: '1.5rem', fontSize: '1.0625rem', maxWidth: '46ch' }}>
                {p}
              </p>
            ))}
            <p className="label-strong" style={{ marginTop: '2rem' }}>{close}</p>
          </Reveal>
        </div>

        <ol className="lg:col-span-7" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {steps.map((s, i) => (
            <Reveal
              key={s.title}
              as="li"
              delay={i * 0.03}
              className={'grid grid-cols-12 gap-4 rule-top' + (i === steps.length - 1 ? ' rule-bottom' : '')}
              style={{ paddingBlock: '1.125rem', alignItems: 'baseline' }}
            >
              <span className="label col-span-2 sm:col-span-1">{String(i + 1).padStart(2, '0')}</span>
              <span className="col-span-10 sm:col-span-4" style={{ fontWeight: 600, color: 'var(--black)' }}>{s.title}<span className="sr-only">:</span></span>{' '}
              <span className="prose-body col-span-10 col-start-3 sm:col-span-7 sm:col-start-auto" style={{ fontSize: '0.9375rem' }}>
                {s.body}
              </span>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  )
}
