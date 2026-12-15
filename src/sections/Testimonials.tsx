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
      <SectionHead label="In clients’ words" meta="From Google reviews" />

      <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.06} className={i === 0 ? 'lg:col-span-7' : 'lg:col-span-5'}>
            <figure className="testimonial">
              <blockquote cite={GOOGLE_PROFILE}>
                <p>“{t.quote}”</p>
              </blockquote>
              <figcaption className="label" style={{ marginTop: '1.25rem' }}>
                <span className="label-strong">{t.name}</span> · {t.context} ·{' '}
                <a href={GOOGLE_PROFILE} target="_blank" rel="noopener" className="prose-link">
                  Google review, {t.date}
                </a>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
