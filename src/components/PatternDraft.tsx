/**
 * Hand-drafted pattern drawings. Decorative: the site's argument is that
 * every garment starts as an individual pattern, so the pattern is the image.
 *
 * Colours come from CSS custom properties via `style`, not presentation
 * attributes — `fill="var(--x)"` is not reliable across browsers.
 */

const MONO = 'JetBrains Mono, ui-monospace, monospace'
const ink = { stroke: 'var(--black)' }
const accentStroke = { stroke: 'var(--accent)' }

/** The front bodice block, as a closed path in a 480 × 560 box. */
const BLOCK =
  'M70 120 C 120 120, 160 95, 172 40 L 340 78 C 322 140, 318 210, 382 250 L 374 510 Q 222 524 70 510 Z'
/** The same block with seam allowance, dashed in the accent colour. */
const ALLOWANCE =
  'M58 128 C 112 130, 160 104, 166 28 L 350 70 C 334 136, 330 200, 394 244 L 386 520 Q 222 536 58 520 Z'

/** Numbered measurement points along the block. */
const points = [
  { x: 172, y: 40,  lx: 184, ly: 30,  text: '01 NECK' },
  { x: 340, y: 78,  lx: 352, ly: 70,  text: '04 SHOULDER' },
  { x: 382, y: 250, lx: 392, ly: 242, text: '09 CHEST' },
  { x: 378, y: 370, lx: 390, ly: 362, text: '14 WAIST' },
  { x: 376, y: 470, lx: 388, ly: 462, text: '17 HIP' },
  { x: 70,  y: 510, lx: 78,  ly: 532, text: '22 LENGTH' },
]

/** The full drawing used in the hero. */
export function PatternDraft() {
  return (
    <svg viewBox="0 0 480 560" style={{ width: '100%', maxWidth: 480, height: 'auto', display: 'block' }} aria-hidden="true">
      <g style={ink} strokeWidth={0.75} strokeDasharray="4 4" fill="none" opacity={0.45}>
        <line x1={30} y1={250} x2={450} y2={250} />
        <line x1={30} y1={370} x2={450} y2={370} />
        <line x1={30} y1={470} x2={450} y2={470} />
        <line x1={70} y1={14} x2={70} y2={540} />
      </g>

      <path d={ALLOWANCE} fill="none" style={accentStroke} strokeWidth={1} strokeDasharray="6 5" />
      <path d={BLOCK} style={{ ...ink, fill: '#ffffff', fillOpacity: 0.7 }} strokeWidth={2} />

      {/* waist dart */}
      <path d="M206 470 L 220 300 L 234 470" fill="none" style={ink} strokeWidth={1.25} />

      {/* grain line */}
      <line x1={290} y1={150} x2={290} y2={430} style={ink} strokeWidth={1.25} />
      <path d="M284 162 L 290 150 L 296 162" fill="none" style={ink} strokeWidth={1.25} />
      <path d="M284 418 L 290 430 L 296 418" fill="none" style={ink} strokeWidth={1.25} />
      <text x={300} y={290} fontFamily={MONO} fontSize={10} letterSpacing={2} style={{ fill: 'var(--black)' }} transform="rotate(90 300 290)">
        GRAIN
      </text>

      <text x={96} y={196} fontFamily={MONO} fontSize={12} letterSpacing={1.5} style={{ fill: 'var(--black)' }}>
        FRONT · CUT 1 PAIR
      </text>
      <text x={96} y={214} fontFamily={MONO} fontSize={10} letterSpacing={1.5} style={{ fill: 'var(--ink-45)' }}>
        PCP · DRAFTED BY HAND
      </text>
      <text x={76} y={12} fontFamily={MONO} fontSize={10} letterSpacing={1.5} style={{ fill: 'var(--ink-45)' }}>
        CF
      </text>

      {points.map(p => (
        <g key={p.text}>
          <circle cx={p.x} cy={p.y} r={5} style={{ fill: 'var(--accent)' }} />
          <text x={p.lx} y={p.ly} fontFamily={MONO} fontSize={11} letterSpacing={1} style={{ fill: 'var(--accent)' }}>
            {p.text}
          </text>
        </g>
      ))}

      {/* hem width dimension */}
      <g style={ink} strokeWidth={1}>
        <line x1={70} y1={548} x2={374} y2={548} />
        <line x1={70} y1={541} x2={70} y2={555} />
        <line x1={374} y1={541} x2={374} y2={555} />
      </g>
      <text x={182} y={544} fontFamily={MONO} fontSize={10} letterSpacing={1.5} style={{ fill: 'var(--black)' }}>
        HEM WIDTH
      </text>
    </svg>
  )
}

/** Pattern pieces for the work cards: [outline, seam allowance, grain line]. */
const PIECES = {
  front: {
    label: 'Front bodice',
    view: '40 0 380 560',
    outline: BLOCK,
    allowance: ALLOWANCE,
    extra: 'M206 470 L 220 300 L 234 470',
    grain: [290, 170, 290, 410],
  },
  sleeve: {
    label: 'Sleeve',
    view: '20 20 440 540',
    outline: 'M60 200 C 120 200, 160 60, 240 60 C 320 60, 360 200, 420 200 L 360 520 L 120 520 Z',
    allowance: 'M46 210 C 110 212, 150 46, 240 46 C 330 46, 370 212, 434 210 L 372 532 L 108 532 Z',
    extra: 'M228 60 L 240 76 L 252 60',
    grain: [240, 150, 240, 460],
  },
  back: {
    label: 'Back bodice',
    view: '60 0 380 560',
    outline: 'M410 80 C 380 82, 330 70, 318 40 L 150 78 C 168 140, 172 210, 108 250 L 116 510 Q 268 524 410 510 Z',
    allowance: 'M422 70 C 380 72, 336 60, 324 28 L 140 70 C 156 136, 160 200, 96 244 L 104 520 Q 268 536 422 520 Z',
    extra: 'M246 470 L 260 300 L 274 470',
    grain: [190, 170, 190, 410],
  },
  trouser: {
    label: 'Trouser front',
    view: '60 0 400 570',
    outline: 'M140 30 L 320 30 L 330 150 C 335 175, 360 185, 385 190 L 345 540 L 175 540 Z',
    allowance: 'M128 20 L 332 20 L 342 146 C 348 168, 372 176, 398 180 L 356 552 L 164 552 Z',
    extra: 'M222 30 L 230 130 L 238 30',
    grain: [262, 170, 262, 480],
  },
} as const

export type Piece = keyof typeof PIECES
export const pieceOrder: Piece[] = ['front', 'sleeve', 'back', 'trouser']
export const pieceLabel = (p: Piece) => PIECES[p].label

/** A small, quiet pattern piece for the work cards. */
export function PatternBlock({ piece = 'front' }: { piece?: Piece }) {
  const p = PIECES[piece]
  const [x1, y1, x2, y2] = p.grain
  return (
    <svg viewBox={p.view} style={{ width: '62%', maxHeight: '100%', height: 'auto', display: 'block' }} aria-hidden="true">
      <path d={p.allowance} fill="none" style={accentStroke} strokeWidth={2} strokeDasharray="8 7" />
      <path d={p.outline} style={{ ...ink, fill: '#ffffff', fillOpacity: 0.75 }} strokeWidth={3} />
      <path d={p.extra} fill="none" style={ink} strokeWidth={2} />
      <line x1={x1} y1={y1} x2={x2} y2={y2} style={ink} strokeWidth={2} />
      <path d={`M${x1 - 8} ${y1 + 14} L ${x1} ${y1} L ${x1 + 8} ${y1 + 14}`} fill="none" style={ink} strokeWidth={2} />
      <path d={`M${x2 - 8} ${y2 - 14} L ${x2} ${y2} L ${x2 + 8} ${y2 - 14}`} fill="none" style={ink} strokeWidth={2} />
    </svg>
  )
}

/** The blank in the sample maker teaser: a tee with a chest print box. */
export function TeeBlank() {
  return (
    <svg viewBox="0 0 360 300" style={{ width: '100%', maxWidth: 380, height: 'auto', display: 'block' }} aria-hidden="true">
      <path
        d="M120 20 Q 180 48 240 20 L 330 62 L 300 120 L 268 104 L 268 284 L 92 284 L 92 104 L 60 120 L 30 62 Z"
        style={{ ...ink, fill: '#ffffff' }}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <path d="M120 20 Q 180 60 240 20" fill="none" style={ink} strokeWidth={1.25} />
      <rect x={196} y={84} width={42} height={42} fill="none" style={accentStroke} strokeWidth={1.5} strokeDasharray="4 3" />
      <rect x={203} y={91} width={28} height={28} style={{ fill: 'var(--accent)' }} opacity={0.85} />
      <line x1={196} y1={138} x2={238} y2={138} style={ink} strokeWidth={1} />
      <line x1={196} y1={134} x2={196} y2={142} style={ink} strokeWidth={1} />
      <line x1={238} y1={134} x2={238} y2={142} style={ink} strokeWidth={1} />
      <text x={217} y={154} textAnchor="middle" fontFamily={MONO} fontSize={9} letterSpacing={0.5} style={{ fill: 'var(--black)' }}>
        8.1 × 8.1 CM
      </text>
      <text x={217} y={168} textAnchor="middle" fontFamily={MONO} fontSize={9} letterSpacing={1.5} style={{ fill: 'var(--ink-45)' }}>
        LEFT CHEST
      </text>
    </svg>
  )
}
