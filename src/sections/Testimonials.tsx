import Reveal from '../components/Reveal'
import Section from '../components/Section'
import SectionHead from '../components/SectionHead'
import { GOOGLE_PROFILE, testimonials } from '../data/site'
import type { Tone } from '../components/Section'

/**
 * Clients' words, quoted exactly from Google reviews, with a link to the
 * reviews themselves so anyone can check them. Copy lives in `testimonials`
 * in site.ts.
 */
export default function Testimonials({ tone = 'paper' }: { tone?: Tone }) {
  if (!testimonials.length) return null
  return (
    <Section tone={tone} pad="5rem">
      <SectionHead label="In clients’ words" meta={`${testimonials.length} Google reviews`} />

      <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.06} className={i === 0 ? 'lg:col-span-12' : 'lg:col-span-6'}>
            <figure className={'testimonial' + (i === 0 ? ' testimonial-lead' : '')}>
              <blockquote cite={t.url}>
                <p>“{t.quote}”</p>
              </blockquote>
              <figcaption className="label" style={{ marginTop: '1.25rem' }}>
                <span className="label-strong">{t.name}</span> · {t.context} ·{' '}
                <a href={t.url} target="_blank" rel="noopener" className="prose-link">
                  Google review, {t.date}
                </a>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>

      <p className="label" style={{ marginTop: '3rem' }}>
        <a href={GOOGLE_PROFILE} target="_blank" rel="noopener" className="prose-link">
          Read all our reviews on Google
        </a>
      </p>
    </Section>
  )
}
