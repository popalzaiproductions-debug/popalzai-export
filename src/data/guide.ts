import { testimonials, type Para } from './site'

/* ------------------------------------------------------------------ *
 * /choose-clothing-manufacturer-uae — the buyer's guide
 *
 * For people comparing factories before they order. It teaches the reader
 * what to check; it never says other factories are bad.
 *
 * Every `us` line restates a commitment made elsewhere on the site (FAQ,
 * process, category pages). Defect and payment terms are not published
 * anywhere, so those two lines promise only a written answer. Don't add a
 * number there until Majid confirms one.
 * ------------------------------------------------------------------ */

export const GUIDE_PATH = '/choose-clothing-manufacturer-uae'
export const GUIDE_PUBLISHED = '2026-12-23'

export const guideLead = {
  heading: 'How to choose a clothing manufacturer in the UAE: 8 red flags',
  paragraphs: [
    'Most production problems show up before the first garment is cut. They are in the quote, in the answers you get, and in the questions nobody asked. These are the eight signs to look for before you pay a deposit.',
    'Use it on any manufacturer you are considering, including us.',
  ],
}

/** The end of the first Google review, word for word. Fails the build if that review is replaced. */
const lead = testimonials[0]
const cut = lead.quote.indexOf('After dealing with')
if (cut < 0) throw new Error('guide.ts: the first testimonial no longer has the line this page quotes')
export const guideQuote = { ...lead, quote: lead.quote.slice(cut) }

export type Flag = { num: string; title: string; risk: string; ask: string; us: Para }

export const guideFlags: Flag[] = [
  {
    num: '01',
    title: 'No sample before the bulk order',
    risk: 'Without a sample, the first time you see your garment is when all of it has been made. A collar that sits wrong or a print that is too small is then a problem on every piece.',
    ask: 'Can I approve a physical sample, in the final fabric, before you start the run?',
    us: ['Orders over 15 garments and all bulk runs get an approval sample first. For anything smaller, you can start with a single sample.'],
  },
  {
    num: '02',
    title: 'The quote doesn’t name the fabric',
    risk: '“Cotton t-shirt” can mean many different cloths. If the composition and weight (GSM) are not written down, two quotes can’t be compared, and a thinner fabric can be swapped in without breaking any promise.',
    ask: 'What is the exact composition and GSM, and will both be on the quote?',
    us: ['Every order is quoted against a specification: garment, fabric, decoration and quantity. Fabrics come from our in-house library, pre-washed and shrink-tested.'],
  },
  {
    num: '03',
    title: 'No measurements, only “S, M, L”',
    risk: 'One factory’s medium is another’s large. Without a size chart in centimetres, and an agreed tolerance for how far a finished garment may differ from it, you have nothing to check the delivery against.',
    ask: 'Can I have the finished measurements for each size, and what tolerance do you work to?',
    us: ['We make standard S–XXL runs, or made to measure from 26 measurements per person. Patterns are archived, so a reorder is cut from the same one.'],
  },
  {
    num: '04',
    title: 'They won’t say who sews it',
    risk: 'Some sellers take the order and pass it to a workshop you never hear about. That can work, but when something goes wrong, the person you are talking to may not be able to fix it.',
    ask: 'Who cuts and sews my order, and where?',
    us: ['Our own tailors cut, sew and finish orders here in the UAE. Overseas partner factories are an option for very large runs, and only if you choose it. ', { text: 'How manufacturing works', to: '/clothing-manufacturer-uae' }, '.'],
  },
  {
    num: '05',
    title: 'A big minimum on your first order',
    risk: 'Minimums are normal in large factories, because setting up a line costs money. The risk is yours, though: hundreds of pieces of a design you have never sold, from a maker you have never tested.',
    ask: 'What is the smallest first order you will take, and is the minimum per design, per colour or per size?',
    us: ['No minimum order, for brands or for uniforms. Start with one piece and go up to 10,000+ when you are ready.'],
  },
  {
    num: '06',
    title: 'No clear answer on quality checks',
    risk: '“We check everything” is not a process. If nobody can say when garments are checked and what for, faults are usually found by you, or by your customers.',
    ask: 'At which stages do you check, and what do you look for at each one?',
    us: ['Three checks: after cutting, after construction and after pressing. ', { text: 'See the full process', to: '/process' }, '.'],
  },
  {
    num: '07',
    title: 'Vague dates, and no plan for defects',
    risk: '“Soon” is hard to plan a launch around. The same goes for faults: if repairs and replacements were not agreed before the order, you will be negotiating them after you have paid.',
    ask: 'What is the delivery date, what could move it, and what happens to faulty pieces?',
    us: ['Most made-to-measure orders take 2–3 weeks and large programmes up to 6. Bulk dates are confirmed with the quote. Ask us how faults are handled and get the answer in writing before you order.'],
  },
  {
    num: '08',
    title: 'Full payment upfront on a large order',
    risk: 'A deposit is normal, because fabric has to be bought. Paying in full can be reasonable for a sample or a very small order. On a large run, it leaves you with little say if the work is late or wrong.',
    ask: 'How is payment split, and is part of it due only after I approve the sample or the finished goods?',
    us: ['Quotes are free and commit you to nothing. Agree the payment stages in writing before production starts, with us or with anyone.'],
  },
]

/** The same eight as a table to keep beside a quote: what to check, and what a good answer sounds like. */
export const guideChecklist = {
  label: 'Checklist',
  heading: 'What a good answer sounds like',
  columns: ['', 'Good answer', 'Walk away if'],
  rows: [
    ['Sample', 'A physical sample to approve first', 'You only get photos'],
    ['Fabric', 'Composition and GSM on the quote', '“Good quality cotton”'],
    ['Sizing', 'A chart in centimetres, with a tolerance', 'Only S, M, L, with no chart'],
    ['Maker', 'A named place, and who does the sewing', 'The question gets avoided'],
    ['Minimum', 'A number you could afford to get wrong', 'It changes after you agree'],
    ['Quality', 'Named stages, and what is checked', '“Don’t worry”'],
    ['Timing and defects', 'A date and a remedy, both in writing', 'Neither is written down'],
    ['Payment', 'Split into stages', 'All of a large order upfront, in cash, with no receipt'],
  ],
}

export const guideClose = {
  heading: 'Now ask us.',
  links: [
    { text: 'Get a quote', to: '/inquiry' },
    { text: 'Sample Maker', to: '/sample-maker' },
    { text: 'How to produce a clothing line', to: '/produce' },
  ],
}
