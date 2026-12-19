import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import Section from '../components/Section'
import SectionHead from '../components/SectionHead'
import { processFaqs } from '../data/site'

/**
 * Under the steps on /process: the FAQ answers about timing and what happens
 * after delivery, word for word. Shown open (no accordion), so every answer is
 * in the page as plain text. The same items go into the page's FAQPage schema.
 */
export default function ProcessQuestions() {
  return (
    <Section tone="dim" pad="5rem">
      <SectionHead label="Questions" meta={`${processFaqs.length} answers`} />
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-4">
          <Reveal>
            <h2 className="h-section" style={{ marginBottom: '1.5rem' }}>
              Questions about the process
            </h2>
            <p className="prose-body" style={{ fontSize: '0.9375rem' }}>
              More in the <Link to="/faq" className="prose-link">FAQ</Link>, or{' '}
              <Link to="/inquiry" className="prose-link">start a project</Link> and we'll answer
              yours directly.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          {processFaqs.map((faq, i) => (
            <Reveal key={faq.q} delay={0.03}>
              <div
                style={{
                  paddingBlock: '1.75rem',
                  borderTop: i === 0 ? '1px solid var(--black)' : '1px solid var(--rule)',
                  borderBottom: i === processFaqs.length - 1 ? '1px solid var(--black)' : undefined,
                }}
              >
                <h3 className="card-title" style={{ fontSize: '1.125rem', marginBottom: '0.75rem' }}>{faq.q}</h3>
                <p className="prose-body" style={{ fontSize: '1rem', maxWidth: '62ch' }}>{faq.a}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
