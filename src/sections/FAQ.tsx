import { useState, useId } from 'react'
import Reveal from '../components/Reveal'
import Eyebrow from '../components/Eyebrow'
import { faqs } from '../data/site'
import { leadTag, type HeadingLevel } from '../components/Heading'

export default function FAQ({ level = 2, index }: { level?: HeadingLevel; index?: string }) {
  const H = leadTag(level)
  // Under the page's <h1> the questions are <h2>s; under the homepage block's <h2>, <h3>s.
  const QH = level === 1 ? 'h2' : 'h3'
  const [open, setOpen] = useState<number | null>(0)
  const uid = useId()

  return (
    <section id="faq" style={{ borderTop: level === 1 ? undefined : '1px solid var(--black)' }}>
      <div className="container" style={{ paddingBlock: 'clamp(4.5rem, 8vw, 6rem)' }}>
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-4">
          <Reveal>
            {level === 1 ? null : <Eyebrow index={index}>FAQ</Eyebrow>}
            <H className={level === 1 ? 'display-page' : 'display-l'}>
              {level === 1 && <><Eyebrow as="span">FAQ · Uniforms &amp; clothing production in the UAE</Eyebrow>{' '}</>}
              The things people ask first.
            </H>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          {faqs.map((faq, i) => {
            const isOpen = open === i
            const panelId = `${uid}-panel-${i}`
            const buttonId = `${uid}-button-${i}`

            return (
              <div
                key={faq.q}
                style={{
                  borderTop: i === 0 ? '1px solid var(--black)' : '1px solid var(--rule)',
                  borderBottom: i === faqs.length - 1 ? '1px solid var(--black)' : undefined,
                }}
              >
                <QH className="card-title" style={{ margin: 0 }}>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="faq-q"
                  >
                    {faq.q}
                    <span
                      aria-hidden="true"
                      style={{
                        flexShrink: 0,
                        fontFamily: 'var(--mono)',
                        fontSize: '1.375rem',
                        fontWeight: 400,
                        lineHeight: 1,
                        color: 'var(--black)',
                        transition: 'transform 0.25s ease',
                        transform: isOpen ? 'rotate(45deg)' : 'none',
                      }}
                    >
                      +
                    </span>
                  </button>
                </QH>

                {/* grid-rows 0fr → 1fr animates to the content's real height,
                    so long answers are never clipped the way a max-height cap clips them */}
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  style={{
                    display: 'grid',
                    gridTemplateRows: isOpen ? '1fr' : '0fr',
                    transition: 'grid-template-rows 0.32s cubic-bezier(0.22,0.61,0.36,1)',
                  }}
                >
                  <div style={{ overflow: 'hidden' }}>
                    <p
                      className="prose-body"
                      style={{ fontSize: '1.0625rem', paddingBottom: '1.5rem', maxWidth: '62ch' }}
                      // keep it out of the a11y tree and tab order while collapsed
                      {...(!isOpen ? { 'aria-hidden': true } : {})}
                    >
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
      </div>
    </section>
  )
}
