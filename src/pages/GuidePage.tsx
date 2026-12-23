import { Link } from 'react-router-dom'
import Meta from '../components/Meta'
import Reveal from '../components/Reveal'
import Section from '../components/Section'
import SectionHead from '../components/SectionHead'
import NumberedList from '../components/NumberedList'
import { EMAIL } from '../data/site'
import {
  GUIDE_PATH, guideLead, guideQuote, guideFlags, guideChecklist, guideClose,
} from '../data/guide'

const small = { fontSize: '0.9375rem' }

/** The buyer's guide: eight red flags when choosing a manufacturer. Copy lives in src/data/guide.ts. */
export default function GuidePage() {
  return (
    <>
      <Meta path={GUIDE_PATH} />

      {/* Lead */}
      <Section>
        <SectionHead label="Buyer’s guide" meta={`${guideFlags.length} red flags`} />
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <h1 style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', lineHeight: 1.02, marginBottom: '2rem' }}>
                {guideLead.heading}
              </h1>
              <p className="prose-body" style={{ fontSize: '1.0625rem', maxWidth: '58ch' }}>
                {guideLead.paragraphs[0]}
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-4">
            <Reveal delay={0.1}>
              <p className="prose-body" style={small}>{guideLead.paragraphs[1]}</p>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* A client's own experience */}
      <Section tone="dim" pad="5rem">
        <SectionHead label="Why it matters" meta="Google review" />
        <Reveal>
          <figure className="testimonial testimonial-lead">
            <blockquote cite={guideQuote.url}>
              <p>“… {guideQuote.quote}”</p>
            </blockquote>
            <figcaption className="label" style={{ marginTop: '1.25rem' }}>
              <span className="label-strong">{guideQuote.name}</span> ·{' '}
              <a href={guideQuote.url} target="_blank" rel="noopener" className="prose-link">
                Google review, {guideQuote.date}
              </a>
            </figcaption>
          </figure>
        </Reveal>
      </Section>

      {/* The red flags */}
      <Section tone="black">
        <SectionHead label="The red flags" meta="What to ask, and how we do it" />
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-4">
            <div className="sticky-col">
              <Reveal>
                <h2 className="h-section">Eight things to check before you order.</h2>
              </Reveal>
            </div>
          </div>
          <NumberedList
            items={guideFlags.map(f => ({
              num: f.num,
              title: f.title,
              body: (
                <>
                  <p className="prose-body" style={{ ...small, marginBottom: '1rem' }}>{f.risk}</p>
                  <p className="prose-body" style={{ ...small, marginBottom: '1rem' }}>
                    <strong style={{ color: 'var(--paper)' }}>Ask:</strong> “{f.ask}”
                  </p>
                  <p className="prose-body" style={small}>
                    <strong style={{ color: 'var(--paper)' }}>At Popalzai:</strong>{' '}
                    {f.us.map((seg, i) =>
                      typeof seg === 'string' ? seg : (
                        <Link key={i} to={seg.to} className="prose-link">{seg.text}</Link>
                      ),
                    )}
                  </p>
                </>
              ),
            }))}
          />
        </div>
      </Section>

      {/* Checklist */}
      <Section>
        <SectionHead label={guideChecklist.label} meta="Keep it beside the quote" />
        <Reveal>
          <h2 className="h-section" style={{ marginBottom: '2rem' }}>{guideChecklist.heading}</h2>
          <div className="compare-wrap">
            <table className="compare compare-3">
              <thead>
                <tr>
                  {guideChecklist.columns.map((c, i) =>
                    i === 0 ? <td key={i} /> : <th key={c} scope="col">{c}</th>,
                  )}
                </tr>
              </thead>
              <tbody>
                {guideChecklist.rows.map(([label, ...cells]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    {cells.map((c, i) => <td key={i}>{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </Section>

      {/* Close */}
      <Section tone="black" pad="5rem">
        <Reveal>
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-5">
              <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}>{guideClose.heading}</h2>
            </div>
            <div className="lg:col-span-7 flex flex-wrap lg:justify-end items-center" style={{ gap: '1.5rem' }}>
              {guideClose.links.map(l => (
                <Link key={l.to} to={l.to} className="link-underline">{l.text}</Link>
              ))}
              <a href={`mailto:${EMAIL}`} className="link-underline">{EMAIL}</a>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  )
}
