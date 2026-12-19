import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import Section from '../components/Section'
import SectionHead from '../components/SectionHead'
import NumberedList from '../components/NumberedList'
import { workSectors } from '../data/site'

/** On /work, under the client list: the kinds of team and brand the work is for. */
export default function WorkSectors() {
  return (
    <Section tone="black">
      <SectionHead label="Sectors" meta={`${workSectors.length} sectors`} />
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
        <div className="lg:col-span-4">
          <div className="sticky-col">
            <Reveal>
              <h2 className="h-section" style={{ marginBottom: '1.5rem' }}>
                Who we make for
              </h2>
              <p className="prose-body" style={{ fontSize: '0.9375rem' }}>
                Uniform programmes and clothing production across the UAE, made to measure or in
                standard sizes, with no minimum order.{' '}
                <Link to="/services" className="prose-link">All services</Link>.
              </p>
            </Reveal>
          </div>
        </div>

        <NumberedList
          items={workSectors.map(s => ({
            num: s.num,
            title: s.title,
            body: (
              <p className="prose-body" style={{ fontSize: '0.9375rem' }}>
                {s.body}
                {s.link && (
                  <>
                    {' '}
                    <Link to={s.link.to} className="prose-link">{s.link.text}</Link>.
                  </>
                )}
              </p>
            ),
          }))}
        />
      </div>
    </Section>
  )
}
