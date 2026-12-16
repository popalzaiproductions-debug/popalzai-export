import Reveal from '../components/Reveal'
import Section from '../components/Section'
import Eyebrow from '../components/Eyebrow'
import NumberedList from '../components/NumberedList'
import { process } from '../data/site'
import { leadTag, type HeadingLevel } from '../components/Heading'

type Props = {
  level?: HeadingLevel
  /** Homepage: five short steps side by side. The /process page keeps the full write-up. */
  compact?: boolean
  index?: string
}

export default function Process({ level = 2, compact = false, index }: Props) {
  const H = leadTag(level)

  if (compact) {
    return (
      <section id="process" style={{ background: 'var(--paper-dim)', borderTop: '1px solid var(--black)' }}>
        <div className="container" style={{ paddingBlock: 'clamp(4.5rem, 8vw, 6rem)' }}>
          <Reveal>
            <Eyebrow index={index}>Process</Eyebrow>
            <H className="display-l">Measurement to final press.</H>
          </Reveal>

          <ol
            className="grid sm:grid-cols-2 lg:grid-cols-5"
            style={{ listStyle: 'none', marginTop: '3rem', borderTop: '2px solid var(--black)', columnGap: '1.5rem' }}
          >
            {process.map((step, i) => (
              <Reveal key={step.num} as="li" delay={i * 0.05}>
                <div className="flex flex-col" style={{ gap: '0.625rem', paddingBlock: '1.5rem 0.5rem' }}>
                  <span className="display" style={{ fontSize: '2.5rem', lineHeight: 1, color: 'var(--accent)' }}>{step.num}</span>
                  <h3 style={{ fontSize: '1.3125rem' }}>{step.title}</h3>
                  <span className="spec">{step.tag}</span>
                  <p className="prose-body" style={{ fontSize: '0.9375rem' }}>{step.short}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    )
  }

  return (
    <Section tone="black">
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
        <div className="lg:col-span-4">
          <div className="sticky-col">
            <Reveal>
              {level === 1 ? null : <Eyebrow index={index}>Process · {process.length} steps</Eyebrow>}
              <H className="h-section" style={{ marginBottom: '1.5rem' }}>
                {level === 1 && <><Eyebrow as="span">How made-to-measure uniforms are made · {process.length} steps</Eyebrow>{' '}</>}
                Measurement to final press.
              </H>
              <p className="prose-body" style={{ fontSize: '1rem', maxWidth: '32ch' }}>
                Built around operational reality. We work around service hours and keep disruption to
                daily trading close to zero.
              </p>
            </Reveal>
          </div>
        </div>

        <NumberedList
          titleTag={level === 1 ? 'h2' : 'h3'}
          items={process.map(step => ({
            num: step.num,
            title: step.title,
            body: (
              <>
                <p className="prose-body" style={{ fontSize: '1rem', marginBottom: '1rem' }}>
                  {step.description}
                </p>
                <p className="label label-strong">{step.note}</p>
              </>
            ),
          }))}
        />
      </div>
    </Section>
  )
}
