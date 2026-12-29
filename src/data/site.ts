/**
 * Single source of truth for site content.
 *
 * The client list used to live in both Hero.tsx and Work.tsx, and three
 * different email addresses were scattered across Footer/Contact. Anything
 * appearing in more than one place now lives here.
 */

/* ------------------------------------------------------------------ *
 * Contact
 *
 * One address, used everywhere — footer text, mailto: links, the inquiry
 * page and the JSON-LD in index.html. The old site displayed one address
 * while linking to another; change this constant and it changes sitewide.
 * ------------------------------------------------------------------ */
export const EMAIL = 'majid@popalzaiproduction.com'
export const SITE_DOMAIN = 'popalzaiproduction.com'
export const INSTAGRAM = 'https://www.instagram.com/popalzaiproduction/'
export const INSTAGRAM_HANDLE = '@popalzaiproduction'
export const LOCATION = 'United Arab Emirates'

/**
 * City / area and phone, shown in the footer and the business schema.
 * Both stay hidden while empty — fill them in and they appear sitewide.
 * PHONE in international format, e.g. '+971 50 123 4567'.
 */
export const CITY: string = 'Sharjah'
/**
 * The district on the trade licence (SEDD, Sharjah), for directory listings. Not used
 * in the business schema, which names the city only (see schema.ts). The street address is used for Google/Bing verification only and
 * is deliberately not published on the site.
 */
export const AREA: string = 'Al Musalla'
export const PHONE: string = '+971 50 569 3732'
/** wa.me link built from PHONE, or '' while PHONE is empty. */
export const WHATSAPP = PHONE ? `https://wa.me/${PHONE.replace(/[^0-9]/g, '')}` : ''

/** The proof line used on the homepage. */
export const CLIENT_LINE = { lead: '50+ companies dressed.', close: 'Most come back.' }

/**
 * The business's public Google profile (Google Maps). The reviews quoted on the
 * site live here, so this is the link a reader follows to check them.
 */
export const GOOGLE_PROFILE = 'https://www.google.com/maps?cid=6326038972147655373'

/**
 * Opening hours, for the business schema. Must match the Google Business
 * Profile (9 AM – 10 PM, every day, as of Dec 2026): if the two disagree,
 * Google trusts neither. Change them in both places at once.
 */
export const HOURS = { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '09:00', closes: '22:00' }

/**
 * Clients' own words, quoted exactly from public Google reviews of the business.
 *
 * Quote, never paraphrase or tidy: trim only with an ellipsis, and only where
 * the cut doesn't change the meaning. Add new reviews here as they come in.
 * Quotations from credible sources were the single strongest change in the
 * GEO study (Aggarwal et al., KDD 2024) for being cited in AI answers.
 */
export type Testimonial = {
  quote: string
  name: string
  context: string
  date: string
  /** Direct link to this review on Google Maps, so anyone can check it. */
  url: string
}

/** A direct link to one review on the Google profile, built from its review id. */
const review = (id: string, inner: string) =>
  `https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1s${id}!2m1!1s0x0:0x57ca9aedaa2362cd!3m1!1s2@1:${inner}%7C%7C?hl=en`

/** The first one is shown large; keep the strongest, most specific review there. */
export const testimonials: Testimonial[] = [
  {
    quote:
      'Excellent quality, great service and, most importantly, incredible attention to detail. They even spent hours trimming loose threads from the garments to make sure everything was finished properly. … After dealing with the long drives to Ajman, miscommunication and production errors with other clothing manufacturers, finding Popalzai has been a godsend for my clothing company.',
    name: 'Clothing brand owner',
    context: 'Brand production',
    date: 'December 2026',
    url: review('Ci9DQUlRQUNvZENodHljRjlvT2tnNVRXSm9WMHRaWlV0SGFtWTNSMEpWZWxsT1NFRRAB', 'CAIQACodChtycF9oOkg5TWJoV0tZZUtHamY3R0JVellOSEE'),
  },
  {
    quote:
      'Best customer service, great quality, you can clearly tell that the people at popalzai understand how clothes and production works. I asked them to make a design for my order and it was genuinely beautiful. Loved it!',
    name: 'Khizar S.',
    context: 'Design and production',
    date: 'December 2026',
    url: review('Ci9DQUlRQUNvZENodHljRjlvT21adFNGTTBSbVpSVm5aSWFFdDRlWEpDVkVKM1VGRRAB', 'CAIQACodChtycF9oOmZtSFM0RmZRVnZIaEt4eXJCVEJ3UFE'),
  },
  {
    quote: 'Had custom made jerseys for my football teams. Super detailed, fast and made with love.',
    name: 'Yasin N.',
    context: 'Custom team jerseys',
    date: 'December 2026',
    url: review('Ci9DQUlRQUNvZENodHljRjlvT210MlducHJRMWM0YjJ4UGJtOVpOME5yVTIxWVdWRRAB', 'CAIQACodChtycF9oOmt2WnprQ1c4b2xPbm9ZN0NrU21YWVE'),
  },
]

/**
 * Outside sources the site cites. Each is a primary or official source, linked
 * where the fact is used. Check the link still says what we say it says
 * before reusing one.
 */
export const SOURCES = {
  foodCode: {
    title: 'Food Code, clause 5.3(d)',
    publisher: 'Dubai Municipality',
    url: 'https://dmpmedia.dm.gov.ae/uploads/2024/10/Food-Code-2013-English.pdf',
  },
  middayBreak: {
    title: 'MoHRE announces return of Midday Work Ban (15 June – 15 September 2026)',
    publisher: 'Dubai Media Office',
    url: 'https://www.dmi.gov.ae/content/dubaione/en-ae/programs/181/MoHREannouncesreturnofMiddayWorkBan.html',
  },
  hiVis: {
    title: 'Protective clothing — reflective clothing (EN ISO 20471)',
    publisher: 'EU-OSHA OSHwiki',
    url: 'https://oshwiki.osha.europa.eu/en/themes/protective-clothing-reflective-clothing',
  },
} as const

export type SourceKey = keyof typeof SOURCES

/**
 * The "all in one place" pitch on the homepage. Clothing production in the
 * UAE is usually split between a pattern maker, a fabric shop, a factory and
 * an embroidery shop; Popalzai runs every step with one point of contact.
 * Every step listed is a claim made elsewhere on the site — keep them in step.
 */
export const onePlace = {
  label: 'All in one place',
  heading: 'Clothing production, in one place.',
  paragraphs: [
    'Producing clothing in the UAE usually means a pattern maker in one place, fabric from another, a factory in a third and an embroidery shop in a fourth, with a lot of driving and messages in between. The mistakes tend to happen in the handoffs.',
    'We run every step ourselves, with one point of contact from the first spec to delivery. Our own tailors cut, sew and finish every order here in the UAE, from a single sample to runs of 10,000+ pieces.',
  ],
  steps: [
    { title: 'Specification', body: 'From your tech pack, or from the Sample Maker.' },
    { title: 'Patterns', body: 'Drafted by hand and archived for every reorder.' },
    { title: 'Fabric', body: 'Chosen from our in-house fabric library.' },
    { title: 'Sample and fitting', body: 'Approval samples and fittings before the full run.' },
    { title: 'Production', body: 'Cut, sewn and finished in the UAE by our own tailors, from one piece to 10,000+.' },
    { title: 'Embroidery and printing', body: 'Logo embroidery, screen and DTF printing.' },
    { title: 'Packaging and delivery', body: 'Individually packaged and labelled, delivered to all seven emirates.' },
    { title: 'Aftercare', body: 'Free alterations for life on made-to-measure, and reorders from your archived pattern.' },
  ],
  close: 'One brief. One contact. One place.',
}

/** The same point as a question, for the FAQs (and so for AI answer engines). */
const allInOneFaq = {
  q: 'Do you handle everything, from design to delivery?',
  a: 'Yes. We are a full-service production house: specification, patterns, fabric, samples and fitting, production, embroidery and printing, packaging and delivery, with one point of contact throughout. Every order is cut, sewn and finished in the UAE by our own tailors. You don’t have to coordinate a pattern maker, a fabric shop, a factory and an embroidery shop yourself.',
}

/** Formspree endpoint — submissions land at formspree.io/forms/xvzvwgla/submissions */
export const FORM_ENDPOINT = 'https://formspree.io/f/xvzvwgla'

/**
 * Google Sheet web app that collects sample maker entries — see
 * tools/google-sheet/README.md. Paste the deployment's /exec URL here. While
 * this is empty, entries keep going to Formspree above.
 */
export const ENTRY_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbzd1cHbA5IfUiIjAdaE8H4pCCPPQ09Ylgy_Q5rIY_Ldh30K1FObHSmY5lM8quwquCcQEQ/exec'

/**
 * Every link here shows in the footer.
 * `header: true` also puts it in the desktop header row.
 * `menu` places it in the slide-down menu: 'main' is a large link, 'more' is a
 * small one underneath, and null keeps it in the footer only.
 */
export const nav = [
  { to: '/about',    label: 'About', header: false, menu: 'more' },
  { to: '/services', label: 'Services', header: true, menu: 'main' },
  { to: '/on-site',  label: 'On-Site', header: true, menu: 'main' },
  { to: '/sample-maker', label: 'Sample Maker', header: true, menu: 'main' },
  { to: '/work',     label: 'Work', header: true, menu: 'main' },
  { to: '/process',  label: 'Process', header: true, menu: 'more' },
  { to: '/produce',  label: 'For brands', header: true, menu: 'main' },
  { to: '/faq',      label: 'FAQ', header: true, menu: 'more' },
  { to: '/uniforms-dubai', label: 'Uniforms in Dubai', header: false, menu: null },
  { to: '/clothing-manufacturer-uae', label: 'Clothing manufacturing', header: false, menu: null },
  { to: '/uniform-suppliers-uae', label: 'Uniform supply', header: false, menu: null },
  { to: '/merchandise-printing-dubai', label: 'Merch & printing', header: false, menu: null },
  { to: '/choose-clothing-manufacturer-uae', label: 'Choosing a manufacturer', header: false, menu: null },
] as const

/** "Sharjah, United Arab Emirates" — or just the country while CITY is empty. */
export const PLACE = CITY ? `${CITY}, ${LOCATION}` : LOCATION

/* ------------------------------------------------------------------ *
 * Popalzai On-Site
 *
 * A separate line of business from made-to-measure production: master
 * tailors brought into the UAE, sponsored, equipped, and placed full time
 * inside a property on a monthly subscription.
 *
 * No prices are published — the rate is quoted per engagement.
 * ------------------------------------------------------------------ */
export const ONSITE_NAME = 'Popalzai On-Site'

/** What the subscription covers. */
export const onSiteProvided = [
  {
    term: 'The tailor',
    short: 'Full time',
    value: 'An experienced master tailor, recruited and brought into the country for the placement.',
  },
  {
    term: 'Visa & sponsorship',
    short: 'Handled',
    value: 'Entry, residency and sponsorship handled end to end. You do not process paperwork.',
  },
  {
    term: 'Machinery',
    short: 'Supplied',
    value: 'Industrial machine and the equipment needed to produce and alter on site.',
  },
  {
    term: 'Materials',
    short: 'Supplied',
    value: 'Cloth, trims and consumables for uniform production, up to an agreed monthly allowance.',
  },
  {
    term: 'Ongoing support',
    short: 'Included',
    value: 'We remain the tailor’s employer of record and manage cover, replacement and escalation.',
  },
]

/** What the property is responsible for. Deliberately short — it is the whole ask. */
export const onSiteRequired = [
  {
    term: 'A workspace',
    value: 'A room on the property for the tailor to work in, with power for the machine.',
  },
  {
    term: 'Accommodation',
    value: 'Housing for the tailor for the duration of the placement.',
  },
]

/** Day-to-day scope once the tailor is installed. */
export const onSiteScope = [
  'Uniform production on the property, to your specification',
  'Alterations and repairs as they arise, same day',
  'Fittings and measurement for new hires',
  'Maintenance of the existing uniform stock',
]

export const onSiteSteps = [
  {
    num: '01',
    title: 'Scope',
    description:
      'We look at your headcount, your uniform programme and your turnover of staff, and work out whether a resident tailor is worth it — and if so, how many.',
    note: 'No charge',
  },
  {
    num: '02',
    title: 'Matching',
    description:
      'We select a tailor against the work: hospitality shirting and tailoring are not the same skill as heavy kitchen wear or front-of-house formal. You approve the placement before we mobilise.',
    note: 'You approve before mobilisation',
  },
  {
    num: '03',
    title: 'Visa & mobilisation',
    description:
      'We handle recruitment, entry, residency and sponsorship, and ship the machine and initial materials to the property.',
    note: 'Handled entirely by us',
  },
  {
    num: '04',
    title: 'Installation',
    description:
      'The tailor is set up in the space you have provided, introduced to your team, and briefed on the uniform standard they are maintaining.',
    note: 'On your premises',
  },
  {
    num: '05',
    title: 'Running',
    description:
      'The tailor works your hours, full time, on your floor. Materials are replenished against the monthly allowance. We handle cover for leave and replacement if a placement is not working.',
    note: 'Monthly subscription',
  },
]

export const onSiteFaqs = [
  {
    q: 'Who employs the tailor?',
    a: 'We do. We sponsor the visa and remain the employer of record. The tailor works full time at your property, but payroll, sponsorship and the employment relationship sit with us.',
  },
  {
    q: 'What does the property have to provide?',
    a: 'Two things: a room for the tailor to work in with power for the machine, and accommodation for the duration of the placement. Everything else — the tailor, the visa, the machine, the materials — comes from us.',
  },
  {
    q: 'What happens if the tailor is not the right fit?',
    a: 'We replace them. Matching a tailor to a property is a judgement call and it does not always land first time; the subscription covers replacement rather than leaving you to manage it.',
  },
  {
    q: 'Is there a limit on materials?',
    a: 'Yes. The subscription includes cloth, trims and consumables up to an agreed monthly allowance, set against your expected production. Anything beyond that is quoted separately.',
  },
  {
    q: 'Can we take more than one tailor?',
    a: 'Yes. Larger properties and groups typically need more than one, and the placement is priced per tailor.',
  },
  {
    q: 'How is it priced?',
    a: 'A flat monthly subscription per tailor, covering everything listed above. The rate depends on the skill level required and the materials allowance, so it is quoted per engagement rather than published.',
  },
]

/**
 * Clients.
 *
 * `featured` clients get a card on the homepage and the Work page, in the
 * order they appear here; the rest form the plain index underneath. The index
 * is unnumbered on purpose — a numbered list reads as a ranking.
 *
 * `work` is one line on what was made. Leave it out rather than guess.
 * `photo` is a path under public/ (e.g. '/work/radisson.jpg'). Until a client
 * has one, their card shows a pattern-file drawing instead.
 */
export type Client = {
  name: string
  /** Short form for the homepage name strip, when the full name is long. */
  short?: string
  /** Optional — leave it out to show the name alone. */
  sector?: string
  /**
   * Where the work was for: a city or emirate, as the client confirmed it. Shown
   * beside the name, and in llms.txt, so "uniforms for VICC in Dubai" is on the
   * page in plain text. Leave it out rather than guess.
   */
  location?: string
  featured?: boolean
  isNew?: boolean
  work?: string
  photo?: string
  photoAlt?: string
}

export const clients: Client[] = [
  {
    name: 'VICC — Venco Imtiaz Contracting',
    short: 'VICC',
    featured: true,
    location: 'Dubai',
  },
  { name: 'Radisson Hotel', short: 'Radisson', featured: true, location: 'All seven emirates' },
  { name: 'The Karak', featured: true, location: 'Dubai' },
  {
    name: 'Internaut',
    featured: true,
    location: 'Dubai',
  },
  { name: 'Proptefi', location: 'All seven emirates' },
  { name: 'Planet Entertainment', location: 'Dubai' },
  { name: 'Anti-Doomscroll Stroll Club', location: 'Dubai' },
  { name: '8 Studios Barbershop', location: 'Dubai' },
  { name: 'No Cap Barbershop', location: 'Dubai' },
  { name: 'Lostboys Studios', location: 'Abu Dhabi' },
  { name: 'WIP Workinprogress', location: 'Dubai' },
  { name: 'Bad Berry Club', location: 'Dubai' },
  { name: 'Naqs e Akhlaq', location: 'Sharjah' },
  { name: 'Losing Dog Company', location: 'Sharjah' },
]

/**
 * The at-a-glance strip under the hero. Each line restates a commitment made
 * elsewhere on the site — keep them in step with the FAQ and the process.
 */
export const glance = [
  { value: 'None',    label: 'Minimum order' },
  { value: '10,000+', label: 'Pieces per order · from a single sample up' },
  { value: '2–3 wks', label: 'Most made-to-measure orders · bulk quoted per run' },
  { value: 'Free',    label: 'Alterations for life on made-to-measure' },
  { value: '7 / 7',   label: 'Emirates covered' },
]

export type Service = {
  num: string
  title: string
  description: string
  /** One-line spec shown under the card on the homepage. */
  tag: string
  features: string[]
}

export const services: Service[] = [
  {
    num: '01',
    title: 'Uniform Programmes',
    tag: 'Made to measure or standard sizes',
    description:
      'Complete uniform programmes for hospitality, corporate, medical and industrial teams — new openings or existing staff. Made to measure from individual sessions, or in standard sizes for large crews, with sample approval and individual labelling.',
    features: [
      'Individual 26-point measurement, or S–XXL size runs',
      'Pattern drafting & indefinite storage',
      '2–3 weeks for most made-to-measure orders',
      'No minimum order',
    ],
  },
  {
    num: '02',
    title: 'Brand & Private-Label Production',
    tag: 'Sample to 10,000+ pieces',
    description:
      'Clothing production for brands — independent labels, retailers, first-time founders and growing names. Specification, sampling, fitting and production runs under your own label, with no minimum order.',
    features: [
      'Start from a tech pack or the Sample Maker',
      'Custom pattern drafting',
      'Sample prototyping and fitting',
      'No minimum order',
      'Your design stays yours',
    ],
  },
  {
    num: '03',
    title: 'Bulk Production',
    tag: 'Up to 10,000+ pieces',
    description:
      'Standard-size runs for workwear, merch and retail, made in the UAE by our own tailors. One point of contact from specification and approval sample to delivery. For the lowest unit price on very large runs, production through our partner factories overseas is also an option.',
    features: [
      'S–XXL size runs',
      'Orders of 10,000+ pieces',
      'Made in the UAE',
      'Approval sample before the run',
    ],
  },
  {
    num: '04',
    title: 'Merch, Embroidery & Printing',
    tag: 'Tees · hoodies · totes · caps',
    description:
      'Branded merchandise for companies, events and brands, with logos embroidered or printed — screen printing for volume, DTF for full colour and short runs.',
    features: [
      'Logo embroidery',
      'Screen & DTF printing',
      'Event & corporate merch',
      'No minimum order',
    ],
  },
  {
    num: '05',
    title: 'Private Client Tailoring',
    tag: 'By appointment',
    description:
      'Individual commissions for clients who require precise fit and personal oversight. From a single garment to seasonal wardrobe development.',
    features: [
      'Dedicated fitting sessions',
      'Pattern archive for life',
      'Seasonal wardrobe planning',
      'Discreet, personal service',
    ],
  },
  {
    num: '06',
    title: 'New Hire & Team Onboarding',
    tag: 'Additions in 2 weeks',
    description:
      'We hold your pattern library for ongoing staffing needs. Two-week turnaround for additions, consistent with your existing programme.',
    features: [
      '2-week turnaround for additions',
      'Consistent with existing programme',
      'Direct delivery to property',
      'Size record maintenance',
    ],
  },
  {
    num: '07',
    title: 'Alterations & Maintenance',
    tag: 'Free for life',
    description:
      'Lifetime alterations on every made-to-measure garment we produce. Pattern adjustments stored indefinitely — weight changes, comfort refinements, wear-test feedback.',
    features: [
      'Free alterations for life',
      'Pattern adjustments stored',
      'Individual garment replacement',
      'Same-fabric matching',
    ],
  },
  {
    num: '08',
    title: 'Material Sourcing & Development',
    tag: 'Pre-washed · shrink-tested',
    description:
      'In-house fabric library spanning technical hospitality cloths to premium shirtings. Industrial-tested and climate-appropriate for UAE conditions.',
    features: [
      'Pre-washed, shrink-tested fabrics',
      'Industrial laundry certified',
      'Climate-specific weights',
      'Stain-resistant options available',
    ],
  },
]

export type Step = {
  num: string
  title: string
  description: string
  note: string
  /** Homepage versions: one sentence and one spec. */
  short: string
  tag: string
}

export const process: Step[] = [
  {
    num: '01',
    title: 'Consultation',
    short: 'Your environment, brand, timeline and design.',
    tag: '1–2 hours · free',
    description:
      'We meet to understand your environment, your brand, or your personal requirements. A kitchen demands different durability than a concierge desk; a private client demands different discretion than a group rollout. We discuss timeline, proportion, and design direction.',
    note: '1–2 hours · No charge',
  },
  {
    num: '02',
    title: 'Measurement',
    short: 'Portable kit, at your site or in our studio.',
    tag: '26 points per person',
    description:
      'Individual sessions using portable fitting equipment. We record 26 measurements per person, scheduled around your service hours. Available across all seven emirates.',
    note: 'On-site or in-studio',
  },
  {
    num: '03',
    title: 'Pattern & Sampling',
    short: 'Hand-drafted patterns. A sample to approve on any order.',
    tag: '3–6 days',
    description:
      'Patterns drafted by hand in our UAE studio. You can approve a sample before full production, whatever the size of your order. All patterns are digitised and archived indefinitely.',
    note: '3–6 days · Patterns archived indefinitely',
  },
  {
    num: '04',
    title: 'Production & Quality Control',
    short: 'Single-layer cutting and three-stage quality control.',
    tag: '2–3 weeks',
    description:
      'Single-layer cutting for grain alignment. Three-stage QC: after cutting, after construction, after pressing. Weekly progress updates throughout.',
    note: '2–3 weeks · In-house production',
  },
  {
    num: '05',
    title: 'Delivery & Fitting',
    short: 'Individually packaged, with an optional on-site fitting.',
    tag: 'All seven emirates',
    description:
      'Individually packaged with labelling and care instructions. Optional on-site fitting session for final adjustments. Delivery across all seven emirates.',
    note: 'All emirates · Optional on-site fitting',
  },
]

export const faqs = [
  {
    q: 'What is your minimum order?',
    a: 'There is no minimum — for uniforms or for brands. We regularly produce single garments for individual new hires and single samples for new labels, and at the other end take runs of 10,000+ pieces.',
  },
  {
    q: 'What is the largest order you can take?',
    a: 'Single orders of 10,000+ pieces, made in the UAE by our own tailors. We manage the order end to end — specification, approval sample, production and delivery.',
  },
  {
    q: 'Do you make standard sizes, or only made to measure?',
    a: 'Both. Made to measure is our signature — 26 measurements per person, patterns archived for every reorder. For large crews, merch and retail runs we produce in standard S–XXL sizes.',
  },
  {
    q: 'What kinds of uniforms do you make?',
    a: 'Hospitality and F&B uniforms, corporate office wear, medical scrubs, and industrial workwear and coveralls for construction and contracting crews — plus team uniforms for barbershops, salons, events and venues.',
  },
  {
    q: 'Do you produce clothing for brands?',
    a: 'Yes. Alongside uniforms, we produce for independent labels, retailers and first-time founders — from a single sample to private-label and bulk runs, with no minimum order. You don’t need a tech pack to start: the Sample Maker produces a workable spec from a garment choice and your artwork. Your design stays yours.',
  },
  {
    q: 'Do you do embroidery, printing and merch?',
    a: 'Yes. Logo embroidery, screen and DTF printing, and branded merch for companies and events — t-shirts, hoodies, polos, caps and tote bags.',
  },
  allInOneFaq,
  {
    q: 'How long does the process take?',
    a: 'Measurement sessions can usually be scheduled within a week. Production takes 2–3 weeks from measurement for most made-to-measure orders, and up to 6 weeks for large programmes. Rush orders for single replacements can be accommodated in about a week. Bulk runs are scheduled per order and confirmed with the quote.',
  },
  {
    q: 'Do you serve all of the UAE?',
    a: 'Yes. We are based in Sharjah with production operated in the UAE. We conduct on-site measurements and deliver finished garments to all seven emirates — Abu Dhabi, Dubai, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah and Fujairah.',
  },
  {
    q: 'What happens when we hire new staff?',
    a: 'We keep every pattern archived indefinitely. New team members are measured and their garments produced to the exact specifications of your existing programme, so the look stays consistent. Turnaround for additions is two weeks.',
  },
  {
    q: 'Are alterations really included?',
    a: 'Yes, on every made-to-measure garment. Weight fluctuations, adjustments for comfort, and refinements after wear-testing are all covered. We adjust both the pattern and the garment at no additional cost.',
  },
  {
    q: 'Do you produce in the UAE or overseas?',
    a: 'In the UAE. Our own tailors cut, sew and finish every order here, from a single sample to runs of 10,000+ pieces — that is what lets us offer no minimums, lifetime alterations and a pattern archive. If the lowest unit price matters more than where it’s made, very large standard-size runs can also go through our partner factories overseas, managed by us from spec to delivery.',
  },
]

/** Looks up an FAQ by its question, so a page can repeat it word for word. Fails the build on a typo. */
const faqByQ = (q: string) => {
  const f = faqs.find(x => x.q === q)
  if (!f) throw new Error(`site.ts: no FAQ asks "${q}"`)
  return f
}

/** Repeated under the steps on /process: timing, sizing, and what happens after delivery. */
export const processFaqs = [
  'How long does the process take?',
  'Do you make standard sizes, or only made to measure?',
  'What happens when we hire new staff?',
  'Are alterations really included?',
  'Do you produce in the UAE or overseas?',
].map(faqByQ)

/* ------------------------------------------------------------------ *
 * /produce — How to produce your clothing line in the UAE
 *
 * A guide page aimed at independent brands and first-time founders.
 *
 * FOUR THINGS ARE DELIBERATELY MISSING. The source copy carried four
 * [confirm] placeholders — sample turnaround, whether "no minimums" extends
 * to brand production, the end-to-end timeline, and the position on
 * international clients and shipping. None of them are rendered, because a
 * wrong number on a page like this is worse than no number. They are listed
 * in `producePending` below; fill those in and add them back.
 * ------------------------------------------------------------------ */

/**
 * A run of copy that mixes plain text with real in-app links.
 *
 * Prose on this page links to /sample-maker and /inquiry mid-sentence, and
 * those have to be router links rather than anchors or the SPA does a full
 * page load. Storing the paragraph as segments keeps the words here in the
 * data rather than hardcoded around a <Link> in the component.
 */
export type Segment = string | { text: string; to: string }
export type Para = Segment[]

export const produceMeta = {
  title: 'Clothing Production in the UAE',
  description:
    'Clothing production in the UAE for brands: how it works from sample to bulk run, and what affects cost. No minimum order, made here by our own tailors.',
}

export const produceLead = {
  heading: 'Clothing production in the UAE: how to produce your clothing line',
  paragraphs: [
    'Popalzai handles clothing production in the UAE from first sample to bulk run: one piece or 10,000+, with no minimum order, all cut, sewn and finished here by our own tailors. This page explains how a design becomes a real garment, what affects the cost, and where to start.',
    'It is written for independent brands and first-time founders, but the process is the same whether you need one sample or a full uniform program.',
  ],
}

/** What a production order covers. Each line restates a commitment made elsewhere on the site. */
export const produceIncluded = {
  label: 'What we handle',
  heading: 'What clothing production with us includes',
  items: [
    { term: 'Garments', value: 'T-shirts, tanks, long sleeves, polos, shirts, hoodies, caps, uniforms and workwear.' },
    { term: 'Quantity', value: 'A single sample, a first drop of a few dozen pieces, or a bulk run of 10,000+.' },
    { term: 'Patterns & sampling', value: 'Patterns drafted for your garment, then a physical sample to fit and revise.' },
    { term: 'Print & embroidery', value: 'Screen printing, DTF printing and embroidery, handled with the order.' },
    { term: 'Private label', value: 'Made under your own label. Your design stays yours, and we don’t resell it.' },
    { term: 'Quality checks', value: 'Every garment checked three times: after cutting, after construction and after pressing.' },
  ],
}

export const produceSummary = {
  heading: 'The short version',
  body: 'Production happens in four stages: specification, sample, fitting, production. Everything else — fabric sourcing, grading, finishing — hangs off those four. You do not need a finished tech pack to start. You need a clear idea and one conversation.',
}

export type ProduceStage = {
  num: string
  title: string
  paragraphs: Para[]
}

export const produceStages: ProduceStage[] = [
  {
    num: '01',
    title: 'Specification',
    paragraphs: [
      [
        'A specification is the garment described precisely: the cut, the fabric, the measurements, the artwork and where it sits. This is the document production works from.',
      ],
      [
        'If you already have a tech pack, we work from that. If you don’t, the ',
        { text: 'Sample Maker', to: '/sample-maker' },
        ' exists for exactly this: pick a garment, place your artwork on it, and it produces a written spec with real dimensions in centimetres. That spec is enough to open a conversation.',
      ],
    ],
  },
  {
    num: '02',
    title: 'Sample',
    paragraphs: [
      [
        'The sample is the first physical garment. It exists to answer questions a drawing can’t: how the fabric falls, whether the proportions work, how the print or embroidery sits on cloth.',
      ],
      [
        'Expect the sample to be imperfect. That is its job. A sample that comes back with three things to change is a successful sample — those three things would otherwise have been wrong across the whole run.',
      ],
    ],
  },
  {
    num: '03',
    title: 'Fitting and revision',
    paragraphs: [
      [
        'You wear it, or your fit model does. We measure what needs to move and revise. Because everything is made to measure rather than cut to standard sizes, this stage is where the garment becomes yours: the block is adjusted to real bodies, not a size chart.',
      ],
      [
        'One round of revision is normal. Two happens. More than that usually means the spec, not the sewing, needs another look — and we’ll say so.',
      ],
    ],
  },
  {
    num: '04',
    title: 'Production',
    paragraphs: [
      [
        'Once the sample is approved, production is repetition with discipline: the same garment, made to the same standard, at quantity.',
      ],
      [
        'There is no minimum order, and no ceiling that should worry a growing brand: runs go from a handful of pieces to 10,000+, all made here in the UAE by our own tailors. ',
        { text: 'More on manufacturing at volume', to: '/clothing-manufacturer-uae' },
        '.',
      ],
    ],
  },
]

export const produceCost = {
  heading: 'What actually affects the cost',
  intro:
    'No two garments price the same, which is why nothing on this site carries a price. But the levers are consistent:',
  body: 'Fabric is usually the largest single variable — both the cloth itself and how much of it the cut consumes. Construction complexity is second: a lined blazer is a different job from a t-shirt. Decoration — embroidery, print, appliqué — prices by size and technique. Quantity matters less than people expect at small runs and more at large ones.',
  close: [
    'The honest answer to “what will it cost” is a quote against your spec, which is free and does not commit you to anything. ',
    { text: 'Start with the Sample Maker', to: '/sample-maker' },
    ' or ',
    { text: 'send an inquiry', to: '/inquiry' },
    '.',
  ] as Para,
}

export const produceTiming = {
  heading: 'How long it takes',
  paragraphs: [
    'The slowest stage is almost always waiting on decisions, not sewing. A client who reviews the sample the week it’s ready moves twice as fast as one who doesn’t.',
  ],
}

export const produceFaqs = [
  {
    q: 'Where are the clothes produced?',
    a: 'In the UAE. Samples, small batches and bulk runs of 10,000+ pieces are cut, sewn and finished here by our own tailors. We are based in Sharjah and work with brands in Dubai, Abu Dhabi and all seven emirates.',
  },
  {
    q: 'How much does clothing production cost in the UAE?',
    a: 'It depends on the fabric, how complex the garment is, any print or embroidery, and the quantity. We quote against your spec. The quote is free and does not commit you to anything.',
  },
  {
    q: 'Do I need a tech pack to start?',
    a: 'No. A tech pack helps, but a clear description and reference images are enough. The Sample Maker produces a workable spec from a garment choice and your artwork.',
  },
  {
    q: 'Can you produce just one piece?',
    a: 'Yes. Single garments, small batches and full production runs are all normal work here.',
  },
  {
    q: 'Is there a minimum order for brands?',
    a: 'No. Start with a single sample, then scale to a small batch or a bulk run of 10,000+ pieces when you are ready.',
  },
  {
    q: 'Do you do private label?',
    a: 'Yes. We produce under your brand — your design, your artwork, your label.',
  },
  {
    q: 'Who owns my design?',
    a: 'You do. Your artwork, your spec, your garment. We produce it; we don’t resell it.',
  },
]

export const produceClose = {
  heading: 'Ready when you are',
  links: [
    { text: 'Sample Maker', to: '/sample-maker' },
    { text: 'Inquiry', to: '/inquiry' },
    { text: 'How to choose a manufacturer', to: '/choose-clothing-manufacturer-uae' },
  ],
}

/**
 * Awaiting real numbers from Majid. Not rendered anywhere — this is a to-do
 * list in the data, so it travels with the copy instead of living in a commit
 * message nobody reads again.
 */
export const producePending = [
  {
    where: 'Stage 02 — Sample',
    question: 'Typical sample turnaround from an approved spec.',
  },
  {
    where: 'How long it takes',
    question: 'End-to-end range from approved spec to delivered production run.',
  },
  {
    where: 'Frequently asked',
    question:
      'Position on clients outside the UAE, and shipping. The whole Q&A is omitted until this is settled.',
  },
]

/* ------------------------------------------------------------------ *
 * /uniforms-dubai — the Dubai page
 *
 * For people searching "uniforms Dubai", "uniform supplier Dubai" and the
 * like. Every commitment on it restates one made elsewhere on the site (the
 * FAQ, the process, the glance strip) — keep them in step, and don't add a
 * claim here that the rest of the site doesn't make.
 * ------------------------------------------------------------------ */

export const dubaiLead = {
  heading: 'Made-to-measure uniforms in Dubai',
  paragraphs: [
    'Popalzai is a uniform and clothing production house based in Sharjah, working across Dubai. We measure your team at your property and draft patterns by hand for fitted programmes, or supply standard-size runs for large crews — no minimum order, and up to 10,000+ pieces.',
    'For hotels, restaurants and cafés, offices, clinics, construction and contracting crews, barbershops and event teams across Dubai — and for brands making their first collection.',
  ],
}

export const dubaiSectors: CategoryItem[] = [
  {
    num: '01',
    title: 'Hotels & hospitality',
    body: 'Front of house, housekeeping, kitchen and F&B — full programmes for new openings and existing teams. For enough volume, a resident tailor with Popalzai On-Site.',
    link: { text: 'How On-Site works', to: '/on-site' },
  },
  {
    num: '02',
    title: 'Restaurants & cafés',
    body: 'Kitchen and floor uniforms in climate-appropriate, pre-washed cloth, cut to each person so they hold up through service.',
  },
  {
    num: '03',
    title: 'Offices & corporate',
    body: 'Shirts, blazers and staff wear for offices, reception and client-facing teams, in your colours and with your logo.',
  },
  {
    num: '04',
    title: 'Clinics & medical',
    body: 'Scrubs and staff uniforms for clinics, hospitals and healthcare teams.',
  },
  {
    num: '05',
    title: 'Construction & contracting',
    body: 'Workwear and coveralls for site crews and supervisors — standard sizes at volume for large crews, or made to measure.',
    link: { text: 'Industrial workwear', to: '/uniform-suppliers-uae' },
  },
  {
    num: '06',
    title: 'Barbershops & salons',
    body: 'Team uniforms that carry your brand — from one new barber to the whole shop, with no minimum order.',
  },
  {
    num: '07',
    title: 'Events & entertainment',
    body: 'Uniforms and merch for event and venue teams, scheduled back from your opening date.',
    link: { text: 'Merch & printing', to: '/merchandise-printing-dubai' },
  },
  {
    num: '08',
    title: 'Clothing brands',
    body: 'Independent labels and first-time founders in Dubai: specification, sample, fitting and production, from one piece to bulk runs.',
    link: { text: 'How clothing production works', to: '/produce' },
  },
]

/**
 * The kinds of client on /work: the same lines as /uniforms-dubai. Sectors
 * only — which client sits in which sector stays off the page unless the
 * client confirms it (see Client.sector).
 */
export const workSectors: CategoryItem[] = [
  'Hotels & hospitality',
  'Restaurants & cafés',
  'Construction & contracting',
  'Barbershops & salons',
  'Events & entertainment',
  'Clothing brands',
].map((title, i) => {
  const item = dubaiSectors.find(s => s.title === title)
  if (!item) throw new Error(`site.ts: no Dubai sector "${title}"`)
  return { ...item, num: String(i + 1).padStart(2, '0') }
})

/** What every Dubai programme includes. Each line is a commitment made sitewide. */
export const dubaiIncluded = [
  { term: 'Measured on site', value: '26 measurements per person, at your property in Dubai, scheduled around your service hours.' },
  { term: 'No minimum', value: 'A single garment for one new hire, or 10,000+ pieces for a full workforce.' },
  { term: '2–3 weeks', value: 'From measurement for most made-to-measure orders; up to 6 for large programmes.' },
  { term: 'New hires', value: 'Added to your programme in two weeks, matched to what the team already wears.' },
  { term: 'Alterations', value: 'Free for the life of the garment.' },
  { term: 'Delivery', value: 'Individually packaged, with an optional fitting at your property.' },
]

export const dubaiFaqs = [
  {
    q: 'Do you come to us in Dubai?',
    a: 'Yes. Measurement happens at your property with portable fitting equipment, scheduled around your service hours, and most sessions can be booked within a week. Delivery and an optional fitting happen on site too.',
  },
  {
    q: 'How quickly can you make uniforms in Dubai?',
    a: 'Production takes 2–3 weeks from measurement for most orders, and up to 6 weeks for large programmes. A single rush replacement can be turned round in about a week.',
  },
  {
    q: 'Is there a minimum order?',
    a: 'No. A single garment for one new hire is normal work here, as is a full staff complement for a new opening — and orders of 10,000+ pieces for large crews.',
  },
  {
    q: 'How much do uniforms cost in Dubai?',
    a: 'Every project is quoted against a specification — the garment, the fabric, any embroidery or print, and the quantity. The quote is free and does not commit you to anything.',
  },
  {
    q: 'How many uniforms does each kitchen staff member need?',
    a: 'Dubai Municipality’s Food Code (clause 5.3(d)) says food handlers should have at least four sets of uniforms each, so a kitchen team of 12 needs 48 sets. Tell us the team size and we quote the full set count.',
  },
  {
    q: 'Do you work outside Dubai?',
    a: 'Yes. We measure and deliver in all seven emirates — Abu Dhabi, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah and Fujairah as well as Dubai.',
  },
  {
    q: 'Do you produce in Dubai or overseas?',
    a: 'In the UAE. Fitted programmes are measured in Dubai and made by our own tailors in the UAE, which is what makes lifetime alterations and a pattern archive possible. Large standard-size runs — coveralls and workwear for big crews — are made here too, up to 10,000+ pieces.',
  },
]

/** Project types offered in the inquiry form's select. */
export const projectTypes = [
  'On-site tailor placement (Popalzai On-Site)',
  'Uniform programme — new opening',
  'Uniform programme — existing team',
  'Brand production / small batch',
  'Bulk or private-label production',
  'Corporate, medical or industrial uniforms',
  'Merch, embroidery & printing',
  'Private client commission',
  'New hire additions',
  'Something else',
]

/* ------------------------------------------------------------------ *
 * Category pages — one layout, one entry per search people make.
 *
 * Google's AI answers sort UAE garment makers into buckets: bulk
 * manufacturers, private-label and small-batch factories, corporate and
 * industrial uniform suppliers, merch and printing. Each page below puts
 * Popalzai squarely in one bucket, in the words people search with.
 *
 * Every claim here was confirmed by Majid (Dec 2026): no minimum for
 * uniforms or brands, single orders of 10,000+ pieces, standard S–XXL runs
 * as well as made to measure, everything made in the UAE by Popalzai's own
 * tailors (overseas partner factories only as an optional lower-price route),
 * embroidery / screen / DTF printing, corporate and event merch, and
 * hospitality, corporate, medical and industrial uniforms. Don't add a
 * claim the rest of the site doesn't make.
 * ------------------------------------------------------------------ */

export type CategoryItem = {
  num: string
  title: string
  body: string
  /** An in-site link appended to the body. */
  link?: { text: string; to: string }
}

export type CategoryPageData = {
  path: string
  label: string
  meta: string
  heading: string
  paragraphs: [string, string]
  secondary: { text: string; to: string }
  includedLabel: string
  included: { term: string; value: string }[]
  listLabel: string
  listHeading: string
  items: CategoryItem[]
  /**
   * A side-by-side comparison, rendered as a real table so people and AI
   * answer engines can read the trade-off at a glance. First column is the
   * row label; use only claims the rest of the site already makes.
   */
  compare?: { label: string; heading: string; columns: string[]; rows: string[][] }
  /** Outside facts worth knowing before ordering, each tied to a source in SOURCES. */
  notes?: { heading: string; items: { text: string; source: SourceKey }[] }
  faqHeading: string
  faqs: { q: string; a: string }[]
  close: { heading: string; links: { text: string; to: string }[] }
  /** For the page's Service structured data. */
  service: { name: string; serviceType: string; description: string }
}

export const categoryPages: Record<string, CategoryPageData> = {
  '/clothing-manufacturer-uae': {
    path: '/clothing-manufacturer-uae',
    label: 'Manufacturing',
    meta: 'Sharjah · all seven emirates',
    heading: 'Clothing manufacturer in Dubai — from one sample to 10,000+ pieces',
    paragraphs: [
      'Popalzai is a clothing manufacturer based in Sharjah, serving Dubai and the rest of the UAE. We take a garment from specification and sample to a production run of any size — a single piece, a first drop for a new label, or a bulk order of 10,000+ pieces. There is no minimum order.',
      'Every order is cut, sewn and finished in the UAE by our own tailors: samples, made to measure, small batch and bulk runs of 10,000+. One maker, whatever the volume.',
    ],
    secondary: { text: 'Services', to: '/services' },
    includedLabel: 'Every order',
    included: [
      { term: 'No minimum', value: 'One sample, a first drop of a few dozen pieces, or a full collection.' },
      { term: '10,000+ pieces', value: 'Bulk standard-size runs for brands, retailers, companies and events.' },
      { term: 'Any sizing', value: 'Standard S–XXL size runs, or made to measure from 26 measurements per person.' },
      { term: 'Made in the UAE', value: 'Cut, sewn and finished by our own tailors in the UAE, from one piece to 10,000+.' },
      { term: 'Decoration', value: 'Embroidery, screen printing and DTF printing, handled with the order.' },
      { term: 'Your design', value: 'Your artwork, spec and label stay yours. We produce it; we don’t resell it.' },
    ],
    compare: {
      label: 'Run size',
      heading: 'Small runs or bulk — both made in the UAE',
      columns: ['', 'Samples & small runs', 'Bulk runs'],
      rows: [
        ['Best for', 'Samples, made to measure and first drops', 'Standard-size runs for brands, retailers, companies and events'],
        ['Quantity', 'From a single piece', 'Up to 10,000+ pieces per order'],
        ['Made by', 'Our own tailors in the UAE', 'Our own tailors in the UAE'],
        ['Before production', 'Sample and fitting', 'Approval sample before the run'],
        ['Why choose it', 'Lifetime alterations and a pattern archive on made-to-measure', 'One maker and one standard, at volume'],
      ],
    },
    listLabel: 'What we manufacture',
    listHeading: 'One maker, from the first sample to the bulk run.',
    items: [
      {
        num: '01',
        title: 'Samples & prototypes',
        body: 'A single piece to test fit, fabric and print before you commit. Start from a tech pack, or from the Sample Maker.',
        link: { text: 'Try the Sample Maker', to: '/sample-maker' },
      },
      {
        num: '02',
        title: 'Private label & small batch',
        body: 'Clothing for independent labels, retailers and first-time founders, under your own label. No minimum, so a first drop of a few dozen pieces is normal work.',
        link: { text: 'How clothing production works', to: '/produce' },
      },
      {
        num: '03',
        title: 'Bulk production',
        body: 'Standard-size runs of 10,000+ pieces — t-shirts, hoodies, polos, shirts and workwear — made in the UAE, with an approval sample before the run starts.',
      },
      {
        num: '04',
        title: 'Uniforms & workwear',
        body: 'Hospitality, corporate, medical and industrial uniforms, including coveralls for construction and contracting crews.',
        link: { text: 'Uniform supply', to: '/uniform-suppliers-uae' },
      },
      {
        num: '05',
        title: 'Merch, embroidery & printing',
        body: 'Branded tees, hoodies, totes and caps for companies and events, with logos embroidered, screen printed or DTF printed.',
        link: { text: 'Merch & printing', to: '/merchandise-printing-dubai' },
      },
      {
        num: '06',
        title: 'Made to measure',
        body: 'Individually measured garments for teams and private clients, with every pattern archived so each reorder matches.',
        link: { text: 'Why measure', to: '/process' },
      },
    ],
    faqHeading: 'Manufacturing, answered.',
    faqs: [
      {
        q: 'Are you a clothing manufacturer or a tailoring studio?',
        a: 'Both. Made to measure is where Popalzai started and it is still our signature, but we are a full clothing manufacturer: private label and small batch for brands, bulk runs of 10,000+ pieces, uniforms and workwear of every kind, and branded merch.',
      },
      {
        q: 'What is your minimum order?',
        a: 'There is none — for brands as well as uniforms. Start with a single sample and scale to a small batch or a bulk run when you are ready.',
      },
      {
        q: 'What is the largest order you can take?',
        a: 'Single orders of 10,000+ pieces, made in the UAE by our own tailors. We manage the order end to end — specification, approval sample, production and delivery.',
      },
      {
        q: 'Do you manufacture in the UAE or overseas?',
        a: 'In the UAE. Samples, made to measure, small batch and bulk runs of 10,000+ are all cut, sewn and finished by our own tailors here. If the lowest unit price matters more than where it’s made, very large standard-size runs can also go through our partner factories overseas — and you still deal with one maker.',
      },
      {
        q: 'Do you do private label?',
        a: 'Yes. We produce under your brand — your design, your artwork, your label. We don’t resell what we make for you.',
      },
      allInOneFaq,
      {
        q: 'How do you check quality?',
        a: 'Every garment is checked three times by our tailors in the UAE: after cutting, after construction and after pressing. You can approve a sample before production on any order, and bulk runs always get an approval sample before the run starts.',
      },
      {
        q: 'How much does it cost, and how long does it take?',
        a: 'Every order is quoted against a specification — garment, fabric, decoration and quantity. The quote is free and commits you to nothing. Timing is confirmed with the quote and depends mostly on volume and where the run is produced.',
      },
    ],
    close: {
      heading: 'One sample, or ten thousand pieces.',
      links: [
        { text: 'Start a project', to: '/inquiry' },
        { text: 'Sample Maker', to: '/sample-maker' },
        { text: 'How to choose a manufacturer', to: '/choose-clothing-manufacturer-uae' },
      ],
    },
    service: {
      name: 'Clothing manufacturing in Dubai and the UAE',
      serviceType: 'Clothing manufacturing',
      description:
        'Clothing manufacturer in Dubai: samples, private label and small batch, and bulk standard-size runs of 10,000+ pieces, with no minimum order. Made in the UAE by our own tailors, with embroidery, screen and DTF printing.',
    },
  },

  '/uniform-suppliers-uae': {
    path: '/uniform-suppliers-uae',
    label: 'Uniform supply',
    meta: 'Corporate · hospitality · medical · industrial',
    heading: 'Uniform supplier in Dubai — corporate, hospitality, medical and industrial',
    paragraphs: [
      'Popalzai supplies uniforms to businesses across Dubai and the UAE: hotels and restaurants, offices, clinics, and construction and contracting crews. Made to measure for a fitted team, or in standard sizes for a large crew — from one new hire to 10,000+ pieces.',
      'Measured at your site, branded with your logo and delivered to all seven emirates. Every uniform is made in the UAE by our own tailors, large runs of workwear and coveralls included.',
    ],
    secondary: { text: 'Uniforms in Dubai', to: '/uniforms-dubai' },
    includedLabel: 'Every uniform order',
    included: [
      { term: 'Made to measure or S–XXL', value: '26 measurements per person for a fitted programme, or standard size runs for large crews.' },
      { term: 'No minimum', value: 'A single garment for one new hire, or 10,000+ pieces for a full workforce.' },
      { term: 'Your logo', value: 'Embroidered or printed on every piece.' },
      { term: 'New hires', value: 'Added to your programme in two weeks, matched to what the team already wears.' },
      { term: 'Measured on site', value: 'At your property with portable fitting equipment, scheduled around your hours.' },
      { term: 'Delivery', value: 'Individually packaged and delivered across all seven emirates.' },
    ],
    compare: {
      label: 'Two ways to dress a team',
      heading: 'Made to measure or standard sizes?',
      columns: ['', 'Made to measure', 'Standard sizes'],
      rows: [
        ['Sizing', '26 measurements per person', 'S–XXL size runs'],
        ['Best for', 'Client-facing staff and fitted programmes', 'Large crews and fast rollouts'],
        ['Quantity', 'From a single garment', 'Up to 10,000+ pieces'],
        ['Where it’s made', 'In the UAE, by our own tailors', 'In the UAE, by our own tailors'],
        ['Timing', '2–3 weeks for most orders, up to 6 for large programmes', 'Scheduled per run and confirmed with the quote'],
        ['Your logo', 'Embroidered or printed', 'Embroidered or printed'],
      ],
    },
    notes: {
      heading: 'Worth knowing before you order',
      items: [
        { text: 'Dubai Municipality’s Food Code says food handlers should wear clean, preferably light-coloured outer clothing or protective overalls, and have at least four sets of uniforms each. A kitchen team of 12 needs 48 sets.', source: 'foodCode' },
        { text: 'MoHRE bans outdoor work in direct sun from 12:30 pm to 3 pm every day between 15 June and 15 September. Site crews still work through the hottest months of the year, so cloth weight and breathability matter as much as durability.', source: 'middayBreak' },
        { text: 'High-visibility clothing is graded in three classes under EN ISO 20471, set by the minimum area of fluorescent and reflective material on the garment. Class 3 needs the most: 0.80 m² of fluorescent and 0.20 m² of reflective material. If your site’s safety plan names a class, put it in your inquiry.', source: 'hiVis' },
      ],
    },
    listLabel: 'What we supply',
    listHeading: 'Uniforms for every kind of team.',
    items: [
      {
        num: '01',
        title: 'Hospitality & F&B',
        body: 'Front of house, housekeeping, kitchen and service uniforms for hotels, restaurants and cafés — full programmes for new openings and existing teams.',
        link: { text: 'Resident tailors with On-Site', to: '/on-site' },
      },
      {
        num: '02',
        title: 'Corporate & office wear',
        body: 'Shirts, blazers and staff wear for offices, reception and client-facing teams, in your colours and with your logo.',
      },
      {
        num: '03',
        title: 'Medical & healthcare',
        body: 'Scrubs and staff uniforms for clinics, hospitals and healthcare teams.',
      },
      {
        num: '04',
        title: 'Industrial workwear & coveralls',
        body: 'Coveralls, hi-vis and site wear for construction and contracting crews — in standard sizes at volume, or made to measure for supervisors and camp staff.',
      },
      {
        num: '05',
        title: 'Barbershops, salons & retail',
        body: 'Team uniforms that carry your brand, from one new hire to the whole shop floor.',
      },
      {
        num: '06',
        title: 'Events & venues',
        body: 'Staff uniforms and merch for events, venues and activations, scheduled back from your opening date.',
        link: { text: 'Merch & printing', to: '/merchandise-printing-dubai' },
      },
    ],
    faqHeading: 'Uniform supply, answered.',
    faqs: [
      {
        q: 'What kinds of uniforms do you supply?',
        a: 'Hospitality and F&B uniforms, corporate office wear, medical scrubs, and industrial workwear and coveralls for construction and contracting crews — plus team uniforms for barbershops, salons, retail, events and venues.',
      },
      {
        q: 'Can you supply a large workforce?',
        a: 'Yes. We take orders of 10,000+ pieces, made in the UAE by our own tailors. Large standard-size runs — coveralls and workwear especially — get an approval sample before the run.',
      },
      {
        q: 'Made to measure or standard sizes?',
        a: 'Whichever suits the team. Made to measure — 26 measurements per person — suits client-facing staff; standard S–XXL runs suit large crews and fast rollouts.',
      },
      {
        q: 'Can you add our logo?',
        a: 'Yes — embroidered or printed, on every piece.',
      },
      {
        q: 'How do you check quality?',
        a: 'Every garment is checked three times by our tailors in the UAE: after cutting, after construction and after pressing. You can approve a sample before production on any order, and bulk runs always get an approval sample before the run starts.',
      },
      {
        q: 'Is there a minimum order?',
        a: 'No. A single garment for one new hire is normal work, as is a full workforce.',
      },
      {
        q: 'Do you supply outside Dubai?',
        a: 'Yes. We measure and deliver in all seven emirates — Abu Dhabi, Dubai, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah and Fujairah.',
      },
    ],
    close: {
      heading: 'Dressed for the job, whatever the job.',
      links: [
        { text: 'Start a project', to: '/inquiry' },
        { text: 'How it works', to: '/process' },
      ],
    },
    service: {
      name: 'Uniform supply in Dubai and the UAE',
      serviceType: 'Uniform supplier',
      description:
        'Uniform supplier in Dubai for hospitality and F&B, corporate offices, clinics and hospitals, and construction and contracting crews: hospitality uniforms, corporate office wear, medical scrubs, industrial workwear and coveralls. Made to measure or in standard sizes, logo embroidery or print, no minimum order, orders of 10,000+ pieces, all seven emirates.',
    },
  },

  '/merchandise-printing-dubai': {
    path: '/merchandise-printing-dubai',
    label: 'Merch & printing',
    meta: 'Embroidery · screen · DTF',
    heading: 'Custom merch, embroidery and printing in Dubai',
    paragraphs: [
      'Branded t-shirts, hoodies, polos, totes and caps for companies, events and brands — with your logo embroidered or printed. No minimum order, and runs of 10,000+ pieces when you need volume.',
      'Send us the artwork, or place it yourself in the free Sample Maker. We handle the garments, the decoration and delivery across all seven emirates.',
    ],
    secondary: { text: 'Sample Maker', to: '/sample-maker' },
    includedLabel: 'Every merch order',
    included: [
      { term: 'No minimum', value: 'A handful of pieces for a small team, or a giveaway run for a whole event.' },
      { term: '10,000+ pieces', value: 'Bulk runs for whole companies and events, made in the UAE.' },
      { term: 'Every garment', value: 'T-shirts, tanks, long sleeves, polos, shirts, hoodies, caps and tote bags.' },
      { term: 'Your artwork', value: 'Send the file, or place it in the Sample Maker and get its size in centimetres.' },
      { term: 'Sample first', value: 'A sample to approve before the run, so colour and placement are right.' },
      { term: 'Delivery', value: 'Packed and delivered to your office or venue in any emirate.' },
    ],
    compare: {
      label: 'Decoration',
      heading: 'Embroidery, screen printing or DTF?',
      columns: ['', 'Embroidery', 'Screen printing', 'DTF printing'],
      rows: [
        ['Suits', 'Logos and names on polos, shirts, caps and workwear', 'Large runs — economical at volume', 'Full-colour and detailed artwork, and short runs'],
        ['You approve', 'A stitch-out, after we digitise your file', 'A sample, before the run', 'A sample, before the run'],
        ['Minimum order', 'None', 'None', 'None'],
      ],
    },
    listLabel: 'What we make',
    listHeading: 'Branded merch, made properly.',
    items: [
      {
        num: '01',
        title: 'Event merch & giveaways',
        body: 'Tees, totes and caps for launches, conferences and activations, scheduled back from your event date.',
      },
      {
        num: '02',
        title: 'Corporate & team merch',
        body: 'Branded hoodies, polos and tees for staff, onboarding kits and client gifts.',
      },
      {
        num: '03',
        title: 'Brand merch & drops',
        body: 'Merch for creators, venues and labels — from a first drop to repeat runs.',
        link: { text: 'Clothing manufacturing', to: '/clothing-manufacturer-uae' },
      },
      {
        num: '04',
        title: 'Logo embroidery',
        body: 'Stitched logos and names on polos, shirts, caps and workwear. Send the file; we digitise it and come back with a stitch-out to approve.',
      },
      {
        num: '05',
        title: 'Screen & DTF printing',
        body: 'Screen printing for large runs; DTF for full-colour artwork and short runs.',
      },
    ],
    faqHeading: 'Merch & printing, answered.',
    faqs: [
      {
        q: 'What merch can you make?',
        a: 'T-shirts, tanks, long sleeves, polos, shirts, hoodies, caps and tote bags, with your logo embroidered or printed.',
      },
      {
        q: 'Is there a minimum order?',
        a: 'No. A few pieces for a small team is fine; so is a 10,000-piece giveaway run.',
      },
      {
        q: 'Embroidery or print?',
        a: 'Embroidery suits logos and names on polos, caps and workwear. Print handles detailed and full-colour artwork: screen printing is economical at volume, DTF suits short runs and full colour.',
      },
      {
        q: 'Can you deliver in time for our event?',
        a: 'Tell us the event date when you get in touch. We schedule production back from it and confirm the timing with the quote.',
      },
      {
        q: 'How do I send artwork?',
        a: 'Email or WhatsApp the file, or use the Sample Maker to place it on the garment and send us the spec.',
      },
    ],
    close: {
      heading: 'Your logo, on everything you hand out.',
      links: [
        { text: 'Sample Maker', to: '/sample-maker' },
        { text: 'Start a project', to: '/inquiry' },
      ],
    },
    service: {
      name: 'Custom merchandise, embroidery and printing in Dubai',
      serviceType: 'Custom merchandise and garment printing',
      description:
        'Branded t-shirts, hoodies, polos, caps and tote bags for companies, events and brands in Dubai, with logo embroidery, screen printing and DTF printing. No minimum order, runs of 10,000+ pieces, delivery across all seven emirates.',
    },
  },

  '/uniforms-dubai': {
    path: '/uniforms-dubai',
    label: 'Dubai',
    meta: 'Serving Dubai · all seven emirates',
    heading: dubaiLead.heading,
    paragraphs: [dubaiLead.paragraphs[0], dubaiLead.paragraphs[1]],
    secondary: { text: 'Services', to: '/services' },
    includedLabel: 'Every programme',
    included: dubaiIncluded,
    notes: {
      heading: 'Worth knowing before you order',
      items: [
        { text: 'Dubai Municipality’s Food Code says food handlers should wear clean, preferably light-coloured outer clothing or protective overalls, and have at least four sets of uniforms each. A kitchen team of 12 needs 48 sets.', source: 'foodCode' },
        { text: 'MoHRE bans outdoor work in direct sun from 12:30 pm to 3 pm every day between 15 June and 15 September. Site crews still work through the hottest months of the year, so cloth weight and breathability matter as much as durability.', source: 'middayBreak' },
      ],
    },
    listLabel: 'Who we dress in Dubai',
    listHeading: 'Uniforms for the teams that keep Dubai running.',
    items: dubaiSectors,
    faqHeading: 'Uniforms in Dubai, answered.',
    faqs: dubaiFaqs,
    close: {
      heading: 'Measured in Dubai. Made for the person.',
      links: [
        { text: 'Start a project', to: '/inquiry' },
        { text: 'How it works', to: '/process' },
      ],
    },
    service: {
      name: 'Uniforms in Dubai',
      serviceType: 'Uniform production',
      description:
        'Uniforms for ' +
        dubaiSectors.map(s => s.title.toLowerCase()).join(', ') +
        ' in Dubai. Made to measure at your property or in standard sizes for large crews, no minimum order, up to 10,000+ pieces, free alterations for life on made-to-measure.',
    },
  },
}
