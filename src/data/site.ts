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
export const CITY: string = 'Dubai'
/** The district, for directory listings and the business schema only — the studio is private, so no street address is published. */
export const AREA: string = 'Al Qusais'
export const PHONE: string = '+971 50 569 3732'
/** wa.me link built from PHONE, or '' while PHONE is empty. */
export const WHATSAPP = PHONE ? `https://wa.me/${PHONE.replace(/[^0-9]/g, '')}` : ''

/** The proof line used on the homepage. */
export const CLIENT_LINE = { lead: '50+ companies dressed.', close: 'Most come back.' }

/** Formspree endpoint — submissions land at formspree.io/forms/xvzvwgla/submissions */
export const FORM_ENDPOINT = 'https://formspree.io/f/xvzvwgla'

/**
 * Google Sheet web app that collects sample maker entries — see
 * tools/google-sheet/README.md. Paste the deployment's /exec URL here. While
 * this is empty, entries keep going to Formspree above.
 */
export const ENTRY_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbzd1cHbA5IfUiIjAdaE8H4pCCPPQ09Ylgy_Q5rIY_Ldh30K1FObHSmY5lM8quwquCcQEQ/exec'

/** `header: false` keeps a link in the footer and mobile menu only. */
export const nav = [
  { to: '/about',    label: 'About', header: false },
  { to: '/services', label: 'Services', header: true },
  { to: '/on-site',  label: 'On-Site', header: true },
  { to: '/sample-maker', label: 'Sample Maker', header: true },
  { to: '/work',     label: 'Work', header: true },
  { to: '/process',  label: 'Process', header: true },
  { to: '/produce',  label: 'For brands', header: true },
  { to: '/faq',      label: 'FAQ', header: true },
  { to: '/uniforms-dubai', label: 'Uniforms in Dubai', header: false },
] as const

/** "Dubai, United Arab Emirates" — or just the country while CITY is empty. */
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
  },
  { name: 'Radisson Hotel', short: 'Radisson', featured: true },
  { name: 'The Karak', featured: true },
  {
    name: 'Internaut',
    featured: true,
  },
  { name: 'Proptefi' },
  { name: 'Planet Entertainment' },
  { name: '8 Studios Barbershop' },
  { name: 'No Cap Barbershop' },
  { name: 'Lostboys Studios' },
  { name: 'WIP Workinprogress' },
  { name: 'Bad Berry Club' },
  { name: 'Naqs e Akhlaq' },
  { name: 'Losing Dog Company' },
]

/**
 * The at-a-glance strip under the hero. Each line restates a commitment made
 * elsewhere on the site — keep them in step with the FAQ and the process.
 */
export const glance = [
  { value: 'None',    label: 'Minimum order' },
  { value: '1 piece', label: 'Brands can start from a single sample' },
  { value: '2–3 wks', label: 'Most orders · up to 6 for large programmes' },
  { value: 'Free',    label: 'Alterations for life' },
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
    title: 'Made-to-Measure Programs',
    tag: '2–3 weeks · up to 6 for large programmes',
    description:
      'Complete garment programmes for new openings, brand launches, or private wardrobe builds. Individual measurement sessions, sample approvals, and full production with individual labelling.',
    features: [
      'Individual 26-point measurement',
      'Pattern drafting & indefinite storage',
      '2–3 weeks; up to 6 for large programmes',
      'No minimum order',
    ],
  },
  {
    num: '02',
    title: 'Brand Production',
    tag: 'Sample to production',
    description:
      'Clothing production for brands — independent labels, first-time founders and growing names. Specification, sampling, fitting and production runs, made here with consistent quality.',
    features: [
      'Start from a tech pack or the Sample Maker',
      'Custom pattern drafting',
      'Sample prototyping and fitting',
      'Function & wear testing',
      'Your design stays yours',
    ],
  },
  {
    num: '03',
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
    num: '04',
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
    num: '05',
    title: 'Alterations & Maintenance',
    tag: 'Free for life',
    description:
      'Lifetime alterations on every garment we produce. Pattern adjustments stored indefinitely — weight changes, comfort refinements, wear-test feedback.',
    features: [
      'Free alterations for life',
      'Pattern adjustments stored',
      'Individual garment replacement',
      'Same-fabric matching',
    ],
  },
  {
    num: '06',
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
    short: 'Hand-drafted patterns. Approval samples for orders over 15 garments.',
    tag: '3–6 days',
    description:
      'Patterns drafted by hand in our UAE studio. For orders over 15 garments or multi-piece private commissions, we produce approval samples before full production. All patterns are digitised and archived indefinitely.',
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
    a: 'There is no minimum. We regularly produce single garments for individual new hires at established clients, as well as full staff complements for new openings.',
  },
  {
    q: 'Do you produce clothing for brands?',
    a: 'Yes. Alongside uniforms, we produce for independent labels and first-time founders — specification, sample, fitting and production, all here in the UAE. You don’t need a tech pack to start: the Sample Maker produces a workable spec from a garment choice and your artwork. Your design stays yours.',
  },
  {
    q: 'How long does the process take?',
    a: 'Measurement sessions can usually be scheduled within a week. Production takes 2–3 weeks from measurement for most orders, and up to 6 weeks for large programmes. Rush orders for single replacements can be accommodated in about a week.',
  },
  {
    q: 'Do you serve all of the UAE?',
    a: 'Yes. We are based in the UAE with production operated locally. We conduct on-site measurements and deliver finished garments to all seven emirates — Abu Dhabi, Dubai, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah and Fujairah.',
  },
  {
    q: 'What happens when we hire new staff?',
    a: 'We keep every pattern archived indefinitely. New team members are measured and their garments produced to the exact specifications of your existing programme, so the look stays consistent. Turnaround for additions is two weeks.',
  },
  {
    q: 'Are alterations really included?',
    a: 'Yes. Weight fluctuations, adjustments for comfort, and refinements after wear-testing are all covered. We adjust both the pattern and the garment at no additional cost.',
  },
  {
    q: 'Why not just order from overseas?',
    a: 'Overseas manufacturing means long lead times, high minimums, and no recourse when a run comes back wrong. Local jobbing shops are quicker but inconsistent between batches. We produce locally under direct oversight, which is what lets us offer no minimums, lifetime alterations, and a pattern archive.',
  },
]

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
  title: 'How to Produce Your Clothing Line in Dubai & the UAE',
  description:
    'A plain guide to producing your first clothing collection in Dubai and the UAE — from concept to sample to production, and what actually affects cost and time.',
}

export const produceLead = {
  heading: 'How to produce your clothing line in the UAE',
  paragraphs: [
    'You have a design, or the beginning of one. This page explains how it becomes a real garment — what happens at each stage, what affects the cost, and where to start.',
    'It is written for independent brands and first-time founders, but the process is the same whether you need one sample or a full uniform program.',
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
    q: 'Do I need a tech pack to start?',
    a: 'No. A tech pack helps, but a clear description and reference images are enough. The Sample Maker produces a workable spec from a garment choice and your artwork.',
  },
  {
    q: 'Can you produce just one piece?',
    a: 'Yes. Made-to-measure is the core of what we do — single garments, small runs, and full programs are all normal work here.',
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
    where: 'Stage 04 — Production',
    question:
      'Does "no minimums" apply to brand production, or only to made-to-measure? The sitewide FAQ states no minimum; the source copy queried whether that holds for brand runs, so the claim is off this page until confirmed.',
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
    'Popalzai is a uniform and clothing production house based in Dubai. We measure your team at your property, draft every pattern by hand, and produce in-house in the UAE — no minimum order, no standard sizes.',
    'For hotels, restaurants and cafés, construction and contracting crews, barbershops and event teams across Dubai — and for brands making their first collection.',
  ],
}

export const dubaiSectors = [
  {
    num: '01',
    title: 'Hotels & hospitality',
    body: 'Front of house, housekeeping, kitchen and F&B — full programmes for new openings and existing teams. For enough volume, a resident tailor with Popalzai On-Site.',
  },
  {
    num: '02',
    title: 'Restaurants & cafés',
    body: 'Kitchen and floor uniforms in climate-appropriate, pre-washed cloth, cut to each person so they hold up through service.',
  },
  {
    num: '03',
    title: 'Construction & contracting',
    body: 'Workwear for site crews and supervisors, made to each person’s measurements rather than a size run.',
  },
  {
    num: '04',
    title: 'Barbershops & salons',
    body: 'Team uniforms that carry your brand — from one new barber to the whole shop, with no minimum order.',
  },
  {
    num: '05',
    title: 'Events & entertainment',
    body: 'Uniforms for event and venue teams, scheduled back from your opening date.',
  },
  {
    num: '06',
    title: 'Clothing brands',
    body: 'Independent labels and first-time founders in Dubai: specification, sample, fitting and production, under one roof.',
  },
]

/** What every Dubai programme includes. Each line is a commitment made sitewide. */
export const dubaiIncluded = [
  { term: 'Measured on site', value: '26 measurements per person, at your property in Dubai, scheduled around your service hours.' },
  { term: 'No minimum', value: 'A single garment for one new hire, or a full staff rollout.' },
  { term: '2–3 weeks', value: 'From measurement for most orders; up to 6 for large programmes.' },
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
    a: 'No. A single garment for one new hire is normal work here, as is a full staff complement for a new opening.',
  },
  {
    q: 'How much do uniforms cost in Dubai?',
    a: 'Every project is quoted against a specification — the garment, the fabric, any embroidery or print, and the quantity. The quote is free and does not commit you to anything.',
  },
  {
    q: 'Do you work outside Dubai?',
    a: 'Yes. We measure and deliver in all seven emirates — Abu Dhabi, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah and Fujairah as well as Dubai.',
  },
  {
    q: 'Why a local maker rather than ordering from overseas?',
    a: 'Overseas manufacturing means long lead times, high minimums and no recourse when a run comes back wrong. Producing locally under direct oversight is what lets us offer no minimums, lifetime alterations and a pattern archive your new hires are made from.',
  },
]

/** Project types offered in the inquiry form's select. */
export const projectTypes = [
  'On-site tailor placement (Popalzai On-Site)',
  'Uniform programme — new opening',
  'Uniform programme — existing team',
  'Brand production / small batch',
  'Private client commission',
  'New hire additions',
  'Something else',
]
